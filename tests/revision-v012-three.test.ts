import {describe, expect, it} from 'vitest';
import {DELTAS, type GameEvent, type Point} from '../src/core/types';
import {portalTarget} from '../src/core/passages';
import {hash, levelHash, runReplay, Simulation} from '../src/core/simulation';
import {LEVELS,LEVELS_V011} from '../src/levels';
import {reviseThree} from '../src/revision-v012-three';
import {ROUTES_V011} from '../tools/routes-v011';
import {routesThree} from '../tools/routes-v012-three';
import {solve} from '../tools/solution';

const original=(id:string)=>LEVELS_V011.find(l=>l.id===id)!;
const cave=(id:string)=>LEVELS.find(l=>l.id===id)!;
const routeFor=(id:string,name='main')=>(routesThree[id]??ROUTES_V011[id])[name];
const partial=(id:string,route:string)=>solve({...cave(id),route},0,false);
const cell=(p:Point)=>p.x+','+p.y;

/** Deliberately allow every door except those explicitly blocked, every enemy and every deposit.
 * Closed gates and boulders retain their current physical positions. */
function distances(s:Simulation, blocked:string[]=[], from:Point=s.state.player) {
  const obstacles=new Set([...blocked,...s.state.entities.filter(e=>e.kind==='rock').map(cell)]);
  const doors=new Set(s.level.passages!.doors.map(cell));
  const pass=(p:Point)=>!obstacles.has(cell(p))&&(doors.has(cell(p))||['earth','empty','exit'].includes(s.terrainAt(p.x,p.y)));
  const queue=[from], steps=new Map([[cell(from),0]]);
  for(let i=0;i<queue.length;i++) {
    const here=queue[i];
    for(const delta of Object.values(DELTAS)){
      const next={x:here.x+delta.x,y:here.y+delta.y};
      const landing=portalTarget(s.level,next.x,next.y)??next;
      if(!pass(next)||!pass(landing)||steps.has(cell(landing))) continue;
      steps.set(cell(landing),steps.get(cell(here))!+1);
      queue.push(landing);
    }
  }
  return steps;
}

// Count snap-accessible ore too, including a gem on the blocked side of a portal.
function available(s:Simulation, reachable:Map<string,number>){
  return s.state.entities.reduce((sum,e)=>{
    const adjacent=Object.values(DELTAS).some(d=>reachable.has(cell({x:e.x+d.x,y:e.y+d.y})));
    if(!adjacent&&!reachable.has(cell(e)))return sum;
    return sum+(e.kind==='emerald'?1:e.kind==='diamond'?3:0);
  },0);
}

const traces=new Map<string,{s:Simulation,events:GameEvent[]}>();
function played(id:string,name='main'){
  const key=id+name;
  if(!traces.has(key)){
    const l=cave(id),s=new Simulation(l),events:GameEvent[]=[];
    for(const frame of solve({...l,route:routeFor(id,name)}).inputs) events.push(...s.step(frame));
    traces.set(key,{s,events});
  }
  return traces.get(key)!;
}

describe('Torhallen 0.12',()=>{
  for(const id of ['21','22','23','24','25','26','27','28','29','30']){
    it(`${id} gewinnt auf allen benannten Wegen mit Zeitlimit und verschobener Startphase`,()=>{
      const l=cave(id);
      for(const route of Object.values(routesThree[id]??ROUTES_V011[id])){
        for(const phase of [0,2,8]){
          const s=solve({...l,route},phase);
          expect(s.state.status).toBe('won');
          expect(s.state.remainingTicks).toBeGreaterThan(0);
          if(phase)continue;
          const replay=s.exportReplay();
          expect(runReplay(l,replay).state.status).toBe('won');
          const resumed=new Simulation(l),split=Math.floor(replay.inputs.length/2);
          replay.inputs.slice(0,split).forEach(f=>resumed.step(f));
          resumed.state=JSON.parse(JSON.stringify(resumed.state));
          replay.inputs.slice(split).forEach(f=>resumed.step(f));
          expect(hash(resumed.state)).toBe(replay.expectedHash);
          resumed.reset();
          expect(resumed.state).toEqual(new Simulation(l).state);
        }
      }
    },120_000);
  }

  it('21 bindet beide Sonnen physisch und verkürzt den zweiten Ringumlauf',()=>{
    const s=new Simulation(cave('21'));
    expect(available(s,distances(s,['8,3','3,5']))).toBe(0);
    expect(distances(s,['8,3','3,5']).has('22,29')).toBe(false);
    expect(distances(s,['20,15']).has('20,14')).toBe(false);
    const west={x:14,y:15}, east='24,15';
    expect(distances(s,['20,15'],west).get(east)!).toBeGreaterThan(distances(s,[],west).get(east)!);
    expect(played('21').s.state.passages!.doors).toEqual(['door-first','door-link']);
    expect(played('21','westFirst').s.state.passages!.doors).toEqual(['door-west','door-link']);
    expect(played('21','westFirst').s.state.points).not.toBe(played('21').s.state.points);
  });

  it('22 benötigt beide Überfahrten und den westlichen Taschenfund auch nach vollständiger Ostsammlung',()=>{
    const s=new Simulation(cave('22'));
    for(const blocked of ['13,7','30,17','5,9']) expect(distances(s,[blocked]).has('4,7')).toBe(false);
    for(const required of ['5,9','4,21','9,12']){
      const allOther=s.state.entities.filter(e=>cell(e)!==required).reduce((n,e)=>n+(e.kind==='diamond'?3:1),0);
      expect(allOther).toBeLessThan(s.level.quota);
    }
    for(const name of ['main','lowerBank'])expect(played('22',name).events.filter(e=>e.type==='teleport').map(cell)).toEqual(['21,3','10,9']);
    expect(played('22').s.entityAt(29,22)?.kind).toBe('emerald');
    expect(played('22','lowerBank').s.entityAt(8,2)?.kind).toBe('emerald');
    expect(played('22','secondCrossing').events.filter(e=>e.type==='teleport').map(cell)).toEqual(['21,3','10,9','30,17','10,9']);
  });

  it('23 vergleicht denselben Heimweg mit belegter und geräumter Ankunft',()=>{
    const s=partial('23','walk 4 4; move right');
    expect(s.events.map(e=>e.type)).toContain('blocked');
    const checkA=partial('23','walk 5 3; move right');
    expect(checkA.events.map(e=>e.type)).toContain('blocked');
    const long=played('23','longReturn'),short=played('23');
    expect(long.s.entityAt(16,8)?.kind).toBe('rock');
    expect(short.s.entityAt(16,12)?.kind).toBe('rock');
    expect(short.events.some(e=>e.type==='teleport'&&cell(e)==='6,3')).toBe(true);
    expect(long.s.state.tick).toBeGreaterThan(short.s.state.tick);
    expect(long.s.state.points).toBe(short.s.state.points);
  });

  it('24 behält die beiden historischen, gegenseitig ausschließenden Ausgaben',()=>{
    const l=cave('24'),s=new Simulation(l);
    expect(levelHash(l)).toBe(levelHash(original('24')));
    expect(reviseThree(original('24'))).toBe(original('24'));
    const blocked=l.passages!.doors.filter(d=>d.seal==='sun').map(cell);
    expect(available(s,distances(s,blocked))).toBeLessThan(l.quota);
    expect(distances(s,['27,4']).has('27,3')).toBe(false);
    for(const [name,door] of [['main','door-west'],['east','door-east']]){
      const opened=played('24',name).s.state.passages!.doors;
      expect(opened.sort()).toEqual([door,'door-exit'].sort());
    }
  });

  it('25 hält die Ostader bis zur zweiten Reise getrennt und DW unabhängig vom Ausgang',()=>{
    const s=new Simulation(cave('25'));
    for(const blocked of ['4,14','22,5']) {
      const reachable=distances(s,[blocked]);
      expect(reachable.has('13,6')).toBe(false);
      expect(available(s,reachable)).toBeLessThan(s.level.quota);
    }
    expect(distances(s).has('20,17')).toBe(false);
    expect(played('25').s.state.mechanisms!.gates.DW).toBe(false);
    const discovery=played('25','discovery');
    expect(discovery.events.some(e=>e.type==='sealed')).toBe(true);
    expect(discovery.s.state.status).toBe('won');
  });

  it('26 verlangt den Fall, sperrt danach A auch von oben und lässt den Ersatzweg offen',()=>{
    const s=new Simulation(cave('26'));
    expect(distances(s).has('14,6')).toBe(false);
    const shove=partial('26','walk 12 6; move right');
    expect(shove.entityAt(13,6)?.kind).toBe('rock');
    const fallen=partial('26','walk 12 7; snap right; wait 6');
    expect(fallen.entityAt(13,12)?.kind).toBe('rock');
    expect(available(fallen,distances(fallen))).toBe(6);
    expect(distances(fallen).has('16,12')).toBe(false);
    const blocked=partial('26','walk 12 7; snap right; wait 6; walk 5 11; move right');
    expect(blocked.events.some(e=>e.type==='blocked')).toBe(true);
    expect(played('26').s.state.passages!.transfers).toBe(2);
    expect(played('26','upperFirst').s.state.passages!.transfers).toBe(0);
  });

  it('27 trennt die Fluchtankunft von der gesamten Patrouille und verhindert den Eintritt von hinten',()=>{
    const s=new Simulation(cave('27'));
    for(const stop of ['23,10','29,12']) expect(distances(s,[stop]).has('4,3')).toBe(false);
    const done=played('27');
    expect(done.s.state.passages!.doors).toEqual(['door-hunt']);
    expect(done.s.state.entities.some(e=>e.kind==='crawler'||e.kind==='purple-crawler')).toBe(true);
    expect(done.events.filter(e=>e.type==='teleport').map(cell)).toEqual(['7,3']);
  });

  it('27 makes the manner of harvesting the second diamond change the way to A',()=>{
    const l=cave('27'),start=new Simulation(l);
    expect(available(start,distances(start,['23,10']))).toBeLessThan(l.quota);
    const before=routeFor('27','outer').split('; snap right')[0];
    const side=partial('27',before+'; snap right');
    expect(side.entityAt(27,10)?.kind).toBe('rock');
    expect(distances(side,['25,13','29,13']).has('7,3')).toBe(false);
    const through=partial('27',before+'; move right; move right');
    expect(through.entityAt(27,10)?.kind).toBe('rock');
    expect(distances(through,['29,13']).has('7,3')).toBe(true);
    const inner=played('27'),outer=played('27','outer');
    expect(inner.s.state.points).toBe(8);
    expect(outer.s.state.points).toBe(10);
    expect(outer.events.some(e=>e.type==='diamond'&&cell(e)==='27,13')).toBe(true);
    expect(inner.s.state.tick).toBeLessThan(outer.s.state.tick);
  });

  it('28 trennt die oberen Anschlüsse nach dem Aufstieg und erlaubt eine Nachholrunde',()=>{
    const s=new Simulation(cave('28'));
    expect(distances(s).has('41,28')).toBe(false);
    expect(distances(s,['54,19']).has('54,5')).toBe(false);
    const below=partial('28','use left');
    expect(distances(below).has('54,5')).toBe(false);
    expect(available(below,distances(below))).toBeLessThan(s.level.quota);
    const miss=routeFor('28','catchUp').split('; walk 54 26; use left; walk 27 19')[0];
    const pending=partial('28',miss);
    expect(pending.state.open).toBe(false);
    expect(pending.state.player).toMatchObject({x:54,y:6});
    expect(distances(pending).has('10,10')).toBe(false);
    expect(played('28').events.filter(e=>e.type==='switch')).toHaveLength(2);
    expect(played('28','catchUp').events.filter(e=>e.type==='switch')).toHaveLength(6);
  });

  it('29 verhindert dritten Frontschub, einseitigen Einstieg, Rückreise nach dem Freiräumen und Erz von unten',()=>{
    const front='walk 20 20; move right; move right';
    const start=new Simulation(cave('29'));
    expect(distances(start).has('22,15')).toBe(false);
    expect(distances(start).has('20,30')).toBe(false);
    const stopped=partial('29',front+'; move right');
    expect(stopped.entityAt(23,20)?.kind).toBe('rock');
    expect(distances(stopped,['24,17','28,17']).has('24,20')).toBe(false);
    expect(distances(stopped).has('23,24')).toBe(false);
    const park=partial('29',front+'; walk 24 15; move down; move down; walk 30 17; walk 30 13; walk 27 13; walk 24 20');
    expect(park.entityAt(28,17)?.kind).toBe('rock');
    expect(distances(park).has('22,20')).toBe(false);
    expect(distances(park).has('20,30')).toBe(false);
    expect(played('29').events.filter(e=>e.type==='push').map(cell)).toEqual(['21,20','22,20','23,20']);
  });

  it('30 verknüpft beide Schlüssel, die notwendige Kernader und R mit dem belegten Portal',()=>{
    const s=new Simulation(cave('30'));
    const rim=s.level.lookouts!.find(v=>v.at.x===39&&v.at.y===11)!.room;
    for(const point of [{x:38,y:10},{x:38,y:16},{x:40,y:18}]){
      expect(point.x).toBeGreaterThanOrEqual(rim.x);
      expect(point.x).toBeLessThan(rim.x+rim.width);
      expect(point.y).toBeGreaterThanOrEqual(rim.y);
      expect(point.y).toBeLessThan(rim.y+rim.height);
    }
    expect(distances(s,['23,18']).has('21,18')).toBe(false);
    expect(distances(s,['4,4']).has('4,3')).toBe(false);
    // Even opening every lock and R cannot substitute for digging the core support.
    s.state.terrain[18][40]='empty';
    expect(available(s,distances(s,['38,11']))).toBeLessThan(s.level.quota);
    const omitR=partial('30','walk 22 6; move right; walk 42 16; walk 42 11; walk 37 11; wait 7');
    expect(omitR.entityAt(38,16)?.kind).toBe('rock');
    expect(distances(omitR).has('4,3')).toBe(false);
    expect(distances(omitR).has('21,18')).toBe(false);
    const scout=played('30','scoutFirst');
    expect(scout.events.find(e=>e.type==='teleport'||e.type==='key')?.type).toBe('teleport');
    expect(scout.s.state.passages!.doors.sort()).toEqual(['door-exit','door-prepare']);
  });
});
