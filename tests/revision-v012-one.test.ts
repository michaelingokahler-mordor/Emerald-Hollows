import {describe, expect, it} from 'vitest';
import {LEVELS, LEVELS_V011} from '../src/levels';
import {Simulation, levelHash, runReplay} from '../src/core/simulation';
import {DELTAS, DIRECTIONS, type GameEvent, type InputFrame, type Point} from '../src/core/types';
import published from '../src/levels-v012-published.json';
import {ROUTES_V012} from '../tools/routes-v012';
import type {LevelDefinition} from '../src/core/types';
import {routesOne} from '../tools/routes-v012-one';
import {solve} from '../tools/solution';

const cave = (id:string) => LEVELS.find(l => l.id === id)!;
const key = (p:Point) => `${p.x},${p.y}`;
function trace(id:string, route:string, phase = 0) {
  const l = cave(id), frames = solve({...l,route},phase).inputs, s = new Simulation(l);
  const events:Array<GameEvent & {tick:number}> = [], visited = new Set<string>();
  const states:Array<{player:Point; beetle?:string}> = [];
  for (const f of frames) {
    events.push(...s.step(f).map(e => ({...e,tick:s.state.tick})));
    visited.add(key(s.state.player));
    const beetle = s.state.entities.find(e=>e.kind.includes('crawler'));
    states.push({player:{...s.state.player},beetle:beetle && key(beetle)+','+beetle.direction});
  }
  return {s,events,visited,states};
}

// Grant every dirt tile, collectible and even an open exit. A boulder stays
// where the current pile placed it. This handles snap separately at the edge.
function reachable(s:Simulation, blocked = new Set<string>()) {
  const queue:Point[] = [s.state.player], seen = new Set([key(s.state.player)]);
  for (const p of queue) for (const d of Object.values(DELTAS)) {
    const q = {x:p.x+d.x,y:p.y+d.y}, k = key(q);
    if (seen.has(k) || blocked.has(k) || s.entityAt(q.x,q.y)?.kind === 'rock') continue;
    if (!['empty','earth','exit'].includes(s.terrainAt(q.x,q.y))) continue;
    seen.add(k); queue.push(q);
  }
  return seen;
}

function canCollect(area:Set<string>, p:Point) {
  return Object.values(DELTAS).some(d=>area.has(key({x:p.x+d.x,y:p.y+d.y}))) || area.has(key(p));
}
function oreBudget(s:Simulation, area:Set<string>) {
  return s.state.entities.reduce((n,e)=>n+(canCollect(area,e)?e.kind==='emerald'?1:e.kind==='diamond'?3:0:0),0);
}

describe('chapter I decisions',()=>{
  it('keeps reference caves and camera-only revisions on their existing board and clock',()=>{
    for (const id of ['01','02','05']) {
      expect(levelHash(cave(id))).toBe(levelHash(LEVELS_V011.find(l=>l.id===id)!));
    }
    for(const id of ['07','08','10']) expect(levelHash(cave(id))).toBe(levelHash((published as LevelDefinition[]).find(l=>l.id===id)!));
    for (const id of ['03','04','06','09']) {
      expect(cave(id).map).not.toEqual(LEVELS_V011.find(l=>l.id===id)!.map);
      expect(cave(id).english?.hint).toBeTruthy();
    }
  });

  it('01 collects in place and 02 cannot reach the eastern ore while its rock stands',()=>{
    const l = cave('01'), s = new Simulation(l);
    s.step({direction:'right'}); const before = {...s.state.player};
    expect(s.step({direction:'right',snap:true})).toContainEqual({type:'emerald',x:4,y:2});
    expect(s.state.player).toEqual(before);
    const b = new Simulation(cave('02'));
    expect(oreBudget(b,reachable(b))).toBeLessThan(b.level.quota);
    expect(reachable(b).has('19,4')).toBe(false);
    const shove = solve({...b.level,route:'walk 9 4; move right; move right'},0,false);
    expect(shove.entityAt(10,4)?.kind).toBe('rock');
    expect(solve(b.level).entityAt(10,11)?.kind).toBe('rock');
  });

  it('03 requires opening the ascent; the early diamond and the west spur can each replace the other',()=>{
    const l = cave('03'), s = new Simulation(l);
    const before = reachable(s);
    expect(oreBudget(s,before)).toBe(3);
    expect(before.has('20,2')).toBe(false);
    expect(()=>solve({...l,route:l.route.replace('snap up; ','')})).toThrow();
    for (const [name,route] of Object.entries(routesOne['03'])) {
      const {s,events,visited} = trace('03',route);
      expect(events.filter(e=>e.type==='push')).toHaveLength(1);
      expect(s.entityAt(13,9)?.kind).toBe('rock');
      expect(events.some(e=>e.type==='diamond'&&key(e)==='15,9')).toBe(name==='pocket');
      expect(visited.has('9,4')).toBe(name==='upper');
      if (name==='upper') {
        expect(canCollect(reachable(s),{x:15,y:9})).toBe(false);
        expect(s.entityAt(15,9)?.kind).toBe('diamond');
      }
    }
  });

  it('04 keeps the northern ore behind the pile even granting both shoulder emeralds and snap',()=>{
    const s = new Simulation(cave('04'));
    const region = reachable(s);
    expect(region.has('13,5')).toBe(false);
    expect(oreBudget(s,region)).toBe(8);
    expect(oreBudget(s,region)).toBeLessThan(s.level.quota);
    expect(s.terrainAt(13,8)).toBe('wall');
  });

  it('04 cannot move the support first or shove the upper rock even with instant access to every outside work position',()=>{
    const l = cave('04'), s = new Simulation(l), upperId = s.entityAt(13,6)!.id;
    const lowerId = s.entityAt(13,7)!.id;
    const emeraldIds = s.state.entities.filter(e=>e.kind==='emerald').map(e=>e.id);
    const inside = (p:Point) => p.x>=12 && p.x<=14 && p.y>=6 && p.y<=7;
    const outside = [{x:11,y:7},{x:15,y:7},{x:12,y:8},{x:14,y:8},{x:12,y:9},{x:14,y:9},{x:11,y:8}];
    const inputs:InputFrame[] = [{},...DIRECTIONS.flatMap(direction=>[{direction},{direction,snap:true}])];
    const queue = [structuredClone(s.state)], seen = new Set<string>(), outcomes = new Set<string>();
    // Both shafts are straight and empty underneath the work cell. Once a
    // shoulder emerald falls below y=8 it can never rise back into the pile.
    // Outside walkers may instantly visit a work position, including holding
    // a falling emerald from below. This grants more approaches than walking.
    for (const state of queue) {
      const signature = [
        inside(state.player) ? key(state.player) : 'outside',
        state.terrain[7][12],state.terrain[7][14],
        ...emeraldIds.map(id=>{const e=state.entities.find(e=>e.id===id);return e&&e.y<=8?key(e)+Number(e.falling):'clear';}),
      ].join('/');
      if(seen.has(signature))continue;
      seen.add(signature);
      for(const pose of inside(state.player)?[state.player]:outside) {
        if(state.entities.some(e=>key(e)===key(pose)))continue;
        for(const input of inputs) {
          s.state=structuredClone(state); s.state.player={...pose,direction:'up'};
          s.step(input);
          if(s.state.status==='dead')continue;
          const upper=s.state.entities.find(e=>e.id===upperId)!, lower=s.state.entities.find(e=>e.id===lowerId)!;
          expect(key(lower)).toBe('13,7');
          if(key(upper)!=='13,6') {
            expect(upper.falling).toBe(true);
            expect(upper.y).toBe(6);
            expect(s.events.some(e=>e.type==='push')).toBe(false);
            outcomes.add(key(upper));
          } else {
            queue.push(s.state);
          }
        }
      }
    }
    expect(outcomes).toEqual(new Set(['12,6','14,6']));
  });

  it('04 resolves either landing and leaves a distinct accessible pocket and home passage',()=>{
    for (const [name,route] of Object.entries(routesOne['04'])) {
      const l = cave('04'), s = new Simulation(l), rock = s.entityAt(13,6)!;
      const events:Array<GameEvent & {tick:number}> = [];
      let rolled = 0, landing:Simulation|undefined;
      const path = new Set<string>();
      for (const f of solve({...l,route}).inputs) {
        events.push(...s.step(f).map(e=>({...e,tick:s.state.tick})));
        path.add(key(s.state.player));
        if (!rolled && rock.x!==13) {
          expect(rock.falling).toBe(true);
          expect(rock.x).toBe(name==='right'?14:12);
          expect(rock.y).toBe(6);
          rolled = s.state.tick;
        }
        if (rolled && !rock.falling && !landing) {
          landing = new Simulation(l); landing.state = structuredClone(s.state);
        }
      }
      expect(rolled).toBeGreaterThan(0);
      expect(s.state.status).toBe('won');
      expect(events.some(e=>e.type==='push')).toBe(false);
      expect(path.has('6,15')).toBe(name==='right');
      expect(path.has('19,5')).toBe(name==='recovery');
      const pocket = events.filter(e=>e.type==='diamond' && e.y===12);
      expect(pocket.length).toBe(name==='recovery'?0:2);
      if (pocket.length) expect(pocket.every(e=>e.tick<rolled)).toBe(name==='left');
      const area = reachable(landing!);
      expect(canCollect(area,{x:9,y:12})).toBe(name==='right');
      expect(reachable(landing!,new Set(['6,14'])).has('20,12')).toBe(name!=='right');
      if(name==='recovery') {
        const probe = landing!;
        probe.state.player = {x:12,y:10,direction:'down'};
        const points = probe.state.points;
        for(let i=0;i<4;i++)probe.step({direction:'down',snap:true});
        expect(probe.state.points).toBe(points);
        expect(probe.state.entities.filter(e=>e.kind==='diamond'&&e.y===12)).toHaveLength(2);
      }
    }
  });

  it('05 can observe a colour change and still cross, and 07 can wait through a full patrol before the natural drop',()=>{
    const a = trace('05',cave('05').route.replace('strike crawler right','wait 54'));
    expect(a.events.some(e=>e.type==='morph')).toBe(true);
    const b = trace('07',routesOne['07'].observed);
    const views = b.states.filter(p=>key(p.player)==='16,5').map(p=>p.beetle);
    expect(new Set(views.filter(Boolean)).size).toBeGreaterThan(15);
    expect(views.slice(6).includes(views[0])).toBe(true);
    expect(b.events.some(e=>e.type==='crush')).toBe(true);
    const miss = new Simulation(cave('07')); miss.state.points=miss.level.quota; miss.step();
    expect(miss.state.open).toBe(false);
  });

  it('06 places one recovery diamond inside the fuse window; masonry protects the rest even with free movement through the rock',()=>{
    const l=cave('06'), before = new Simulation(l);
    before.state.entities = before.state.entities.filter(e=>e.kind!=='rock');
    const region=reachable(before);
    expect(oreBudget(before,region)).toBe(3);
    expect(region.has('24,3')).toBe(false);
    const {events} = trace('06',l.route);
    const tick = (type:string,x?:number) => events.find(e=>e.type===type&&(x===undefined||e.x===x))!.tick;
    expect(tick('diamond',9)).toBeGreaterThan(tick('push'));
    expect(tick('diamond',9)).toBeLessThan(tick('explode'));
    expect(tick('diamond',17)).toBeGreaterThan(tick('explode'));
    // The undisturbed connected track has three open cells. The visitor can
    // remove earth, but standing in a doorway does not reduce a beetle pen.
    const noPush = solve({...l,route:'walk 10 8; snap left; walk 11 9; wait 150'},0,false);
    for (const [x,y] of [[13,9],[14,9],[14,8]]) expect(noPush.terrainAt(x,y)).toBe('empty');
    expect(noPush.state.points).toBe(3);
    expect(noPush.state.beetles?.explosions).toBe(0);
    expect(noPush.terrainAt(15,8)).toBe('wall');
  });

  it('08 permits changing banks midway through the excavation',()=>{
    const lower = solve(cave('08')), mixed = solve({...cave('08'),route:routesOne['08'].mixed});
    const remaining = (s:Simulation)=>s.state.entities.filter(e=>e.kind==='diamond').map(key).sort();
    expect(lower.state.status).toBe('won');
    expect(mixed.state.status).toBe('won');
    expect(lower.inputs).not.toEqual(mixed.inputs);
    expect(remaining(lower)).toEqual([]);
    expect(remaining(mixed)).toEqual([]);
  });

  it('09 needs the white target in one shot; the diamond comes before both return emeralds',()=>{
    const l=cave('09'), s=new Simulation(l);
    expect(oreBudget(s,reachable(s))).toBe(2);
    expect(l.mechanisms?.dispensers.map(d=>d.stock)).toEqual([1]);
    const {events,visited} = trace('09',l.route);
    expect(events.filter(e=>['transmute','diamond','emerald'].includes(e.type)).map(e=>e.type))
      .toEqual(['transmute','diamond','emerald','emerald']);
    expect(visited.has('13,9')).toBe(true);
    expect(visited.has('20,8')).toBe(false);
    const miss=solve({...l,route:'walk 13 8; wait 10; use right; wait 15'},0,false);
    expect(miss.state.mechanisms?.stocks.R1).toBe(0);
    expect(miss.state.mechanisms?.transmuted).toBe(0);
    expect(miss.state.open).toBe(false);
  });

  it('10 approaches the same exit by a blast or by pushing the fallen projectile',()=>{
    const blast = trace('10',cave('10').route);
    const crush = trace('10',ROUTES_V012['10'].crush);
    expect(blast.events.filter(e=>e.type==='explode')).toHaveLength(1);
    expect(crush.events.filter(e=>e.type==='explode')).toHaveLength(0);
    const hit = crush.events.find(e=>e.type==='crush')!;
    expect(crush.events.some(e=>e.type==='push'&&e.tick>hit.tick)).toBe(true);
    expect(blast.s.state.points).toBe(33);
    expect(crush.s.state.points).toBe(33);
    const allOre = cave('10').map.join('').split('').reduce((n,c)=>n+(c==='D'?3:c==='M'?1:0),0);
    expect(allOre-3).toBeLessThan(cave('10').quota);
  });

  for (const id of ['01','02','03','04','05','06','07','08','09','10']) {
    it(`${id} replays its timed plans in all three starting phases`,()=>{
      const l = cave(id);
      for (const route of new Set([l.route,...Object.values(routesOne[id]??{})])) {
        for (const phase of [0,1,2]) {
          const s = solve({...l,route},phase);
          expect(s.state.status).toBe('won');
          expect(s.state.practice).toBe(false);
          expect(runReplay(l,s.exportReplay()).state).toEqual(s.state);
        }
      }
    });
  }
});
