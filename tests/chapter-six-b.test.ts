import {describe,expect,it} from 'vitest';
import {ALTERNATES_B,CAVES_B} from '../src/chapter-six-b';
import {runReplay,Simulation} from '../src/core/simulation';
import {arrivalFree,portalTarget} from '../src/core/passages';
import {DELTAS,isCrawler,type GameEvent,type LevelDefinition,type Point} from '../src/core/types';
import {solve} from '../tools/solution';

const cave=(id:string)=>CAVES_B.find(level=>level.id===id)!;
const cell=(p:Point)=>p.x+','+p.y;
const stage=(level:LevelDefinition,route:string)=>solve({...level,route},0,false);
const oreBudget=(s:Simulation)=>s.state.entities.reduce((total,e)=>total+(e.kind==='diamond'?3:e.kind==='emerald'?1:0),s.state.points);
function trace(level:LevelDefinition,route:string) {
  const full=solve({...level,route}),s=new Simulation(level);
  const events:Array<GameEvent & {tick:number}>=[],positions:Point[]=[];
  for(const input of full.inputs){
    for(const e of s.step(input))events.push({...e,tick:s.state.tick});
    positions.push({...s.state.player});
  }
  expect(s.state.status).toBe('won');
  return {s,events,positions};
}

// Overestimate movement by granting every movable entity and passing a locked
// exit. Keep structural barriers, the fixed lever faces and real portal edges.
function reachable(sim:Simulation,blocks:string[]=[],drained=false) {
  const blocked=new Set(blocks),queue:Point[]=[sim.state.player],seen=new Set(queue.map(cell));
  const open=(p:Point)=>!blocked.has(cell(p))&&(['empty','earth','exit'].includes(sim.terrainAt(p.x,p.y))||drained&&sim.terrainAt(p.x,p.y)==='water');
  for(let i=0;i<queue.length;i++)for(const d of Object.values(DELTAS)){
    const p={x:queue[i].x+d.x,y:queue[i].y+d.y};
    if(!open(p))continue;
    const dest=portalTarget(sim.level,p.x,p.y)??p;
    if(open(dest)&&!seen.has(cell(dest))){seen.add(cell(dest));queue.push(dest);}
  }
  return seen;
}

describe('timed cave routes 57–60',()=>{
  it('wins with each route from six input phases and plays back to the same final state',()=>{
    for(const level of CAVES_B.filter(c=>c.id!=='56'))for(const route of [level.route,...Object.values(ALTERNATES_B[level.id])]){
      for(let offset=0;offset<6;offset++){
        const s=solve({...level,route},offset);
        expect(s.state).toMatchObject({status:'won',practice:false});
        expect(runReplay(level,s.exportReplay()).state).toEqual(s.state);
      }
    }
  });
});

describe('57 · leading the crystal patrol',()=>{
  const level=cave('57');
  it('has no independent ore, no renewable ammunition and no alternative entrance to the patrol',()=>{
    const s=new Simulation(level);
    expect(oreBudget(s)).toBe(0);
    expect(s.state.entities.filter(e=>isCrawler(e.kind))).toHaveLength(1);
    expect(s.state.entities.filter(e=>e.kind==='rock')).toHaveLength(2);
    expect(level.mechanisms?.dispensers??[]).toHaveLength(0);
    const before=reachable(s);
    for(let x=7;x<=20;x++)expect(before.has(x+',8')).toBe(false);
    expect(before.has('10,10')).toBe(true);
    expect(stage(level,'walk 4 10; move left; wait 155').state).toMatchObject({status:'playing',open:false,points:0});
  });
  it('hits with one shot or loses the first in acid and hits with its replacement; the diamond remains safely on sand',()=>{
    for(const [name,route] of Object.entries({main:level.route,...ALTERNATES_B['57']})){
      const {events,s}=trace(level,route),shots=events.filter(e=>e.type==='push');
      expect(shots.map(cell)).toEqual(name==='main'?['10,3']:['10,3','12,3']);
      expect(events.filter(e=>e.type==='transmute').map(cell)).toEqual(['11,8']);
      expect(events.filter(e=>e.type==='impact'&&cell(e)==='11,12')).toHaveLength(name==='main'?0:1);
      expect(events.find(e=>e.type==='diamond')).toMatchObject({x:11,y:10});
      expect(s.state.entities.filter(e=>e.kind==='rock')).toHaveLength(name==='main'?1:0);
    }
    const waiting=stage(level,level.route.slice(0,level.route.indexOf('; snap right'))+'; wait 100');
    expect(waiting.entityAt(11,10)?.kind).toBe('diamond');
    expect(waiting.terrainAt(11,11)).toBe('quicksand');
    const missed=stage(level,'walk 9 3; until 10 8 crystal-crawler; move right; walk 13 3; until 17 8 crystal-crawler; move left; wait 60; walk 4 10; move left');
    expect(missed.state).toMatchObject({status:'playing',points:0,open:false});
    expect(missed.state.entities.filter(e=>e.kind==='rock')).toHaveLength(0);
  });
  it('frames both launch sites, patrol marker, outlet and collection window while the miner observes',()=>{
    for(const x of [9,13]){
      const room=level.lookouts!.find(p=>p.at.x===x&&p.at.y===3)!.room;
      for(const [tx,ty] of [[x,3],[11,7],[20,8],[11,10]]){
        expect(tx>=room.x&&tx<room.x+room.width&&ty>=room.y&&ty<room.y+room.height).toBe(true);
      }
    }
  });
});

describe('58 · two faces of one portal and sluice',()=>{
  const level=cave('58');
  const first='walk 9 8; move right; walk 23 8; snap right';
  it('the outward transfer removes the support, the return is blocked, and undrained water isolates the pushing side',()=>{
    const untouched=stage(level,'wait 45'),id=untouched.entityAt(10,7)!.id;
    expect(untouched.entityAt(10,8)?.kind).toBe('emerald');
    const s=stage(level,first);
    expect(s.state.passages!.transfers).toBe(1);
    expect(s.state.open).toBe(true);
    expect(s.entityAt(10,8)?.id).toBe(id);
    expect(arrivalFree(s.state,10,8)).toBe(false);
    expect(s.step({direction:'left'})).toContainEqual({type:'blocked',x:22,y:8});
    const flooded=reachable(s,['10,8']);
    expect(flooded.has('3,2')).toBe(true);
    expect(flooded.has('11,8')||flooded.has('8,4')).toBe(false);
    const drained=reachable(s,['10,8'],true);
    expect(drained.has('11,8')).toBe(true);
    expect(drained.has('8,4')).toBe(false);
    const snapped=stage(level,'walk 9 8; snap right; wait 10; move right');
    expect(snapped.entityAt(10,8)?.id).toBe(id);
    expect(snapped.state.passages!.transfers).toBe(0);
    expect(snapped.state.open).toBe(false);
  });
  it('opening S1 from the other face costs an actual trip along the outer gallery',()=>{
    const direct=trace(level,level.route),corrected=trace(level,ALTERNATES_B['58'].detour);
    for(const run of [direct,corrected]){
      expect(run.events.filter(e=>e.type==='push').map(cell)).toEqual(['10,8']);
      expect(run.s.entityAt(9,9)?.kind).toBe('rock');
      expect(run.s.state.passages!.transfers).toBe(3);
    }
    expect(direct.events.find(e=>e.type==='switch')!.tick).toBeLessThan(direct.events.find(e=>e.type==='teleport')!.tick);
    expect(corrected.events.find(e=>e.type==='switch')!.tick).toBeGreaterThan(corrected.events.find(e=>e.type==='teleport')!.tick);
    expect(direct.positions.some(p=>p.y===2)).toBe(false);
    expect(corrected.positions.some(p=>cell(p)==='3,2')).toBe(true);
  });
});

describe('59 · keeping the remaining supports',()=>{
  const level=cave('59');
  it('each crown is part of the full quota, the eastern root is its sole approach, and an abandoned release has no recovery ore',()=>{
    const s=new Simulation(level);
    expect(oreBudget(s)).toBe(level.quota);
    const root=reachable(s,['16,5']);
    for(const p of ['15,4','17,4','16,3','16,4'])expect(root.has(p)).toBe(false);
    for(const [route,value] of [['walk 5 5; snap right',3],['walk 10 5; snap right',1],['walk 15 5; snap right',3]] as const){
      const lost=stage(level,route+'; wait 10');
      expect(oreBudget(lost)).toBeLessThanOrEqual(level.quota-value);
      expect(lost.state.open).toBe(false);
    }
  });
  it('the lower route catches the western falling gem and preserves the middle root for its return over the eastern stairs',()=>{
    const upper=trace(level,level.route),lower=trace(level,ALTERNATES_B['59'].lowerFirst);
    for(const result of [upper,lower]) {
      expect(result.s.state.entities).toHaveLength(0);
      expect(result.events.find(e=>e.type==='dig'&&cell(e)==='16,5')!.tick).toBeLessThan(result.events.find(e=>e.type==='diamond'&&cell(e)==='16,5')!.tick);
      const cut=result.events.find(e=>e.type==='dig'&&cell(e)==='11,5');
      const middle=result.events.find(e=>e.type==='emerald'&&cell(e)==='11,4')!;
      expect(cut?.tick??Infinity).toBeGreaterThan(middle.tick);
    }
    expect(upper.events.filter(e=>e.type==='diamond').map(cell)).toContain('6,4');
    expect(lower.events.filter(e=>e.type==='diamond').map(cell)).toContain('6,5');
    expect(lower.positions.some(p=>cell(p)==='19,2')).toBe(true);
    expect(lower.events.find(e=>e.type==='emerald'&&cell(e)==='11,4')!.tick).toBeGreaterThan(lower.events.find(e=>e.type==='diamond'&&cell(e)==='16,5')!.tick);
  });
});

describe('60 · catching on the plug and moving the same rock out of the exit',()=>{
  const level=cave('60');
  const launch='walk 7 4; move right; walk 8 2; use up';
  const discharge='walk 13 8; use up';
  const drain='walk 3 10; use left; clear 18 17';
  it('initial rock, discharge hatch, water and final plug are independent physical cuts across their respective routes',()=>{
    const s=new Simulation(level);
    expect(oreBudget(s)).toBe(level.quota);
    expect(reachable(s,['8,4'],true).has('8,2')).toBe(false);
    expect(reachable(s,[],true).has('12,17')).toBe(false);
    const open=stage(level,discharge+'; wait 30');
    expect(reachable(open).has('15,17')).toBe(false);
    expect(reachable(open,[],true).has('15,17')).toBe(true);
    expect(reachable(open,['14,17'],true).has('12,17')).toBe(false);
    const toggled=open.step({direction:'up',snap:true});
    expect(toggled).toContainEqual({type:'blocked',x:13,y:7});
    expect(open.entityAt(15,15)?.kind).toBe('rock');
    expect(open.state.mechanisms!.gates.CATCH).toBe(true);
  });
  it('both loads stack directly on the same rock that is later pushed over the terminal acid pit',()=>{
    const id=new Simulation(level).entityAt(15,10)!.id;
    const charged=stage(level,launch+'; wait 25');
    expect(charged.entityAt(15,10)?.id).toBe(id);
    expect(charged.entityAt(15,9)?.kind).toBe('diamond');
    expect(charged.entityAt(15,8)?.kind).toBe('emerald');
    for(const [name,route] of Object.entries({main:level.route,...ALTERNATES_B['60']})){
      const full=solve({...level,route}),s=new Simulation(level);
      let catches=0,drainedAt=0,releasedAt=0,pushAt=0,enteredLowerSand=false;
      for(const frame of full.inputs){
        const emitted=s.step(frame);
        if(s.state.entities.find(e=>e.id===id)?.sandEnteredTick!==undefined)enteredLowerSand=true;
        for(const e of emitted){
          if(e.type==='switch'&&cell(e)==='2,10')drainedAt=s.state.tick;
          if(e.type==='switch'&&cell(e)==='8,1')releasedAt=s.state.tick;
          if(e.type==='diamond'||e.type==='emerald'){
            expect(s.entityAt(15,10)?.id).toBe(id);
            expect(cell(e)).toBe('15,9');
            expect(s.playerAt(14,9)).toBe(true);
            catches++;
          }
          if(e.type==='push'&&cell(e)==='14,17'){
            expect(catches).toBe(2);
            expect(enteredLowerSand).toBe(true);
            expect(s.entityAt(13,17)?.id).toBe(id);
            expect(s.playerAt(14,17)).toBe(true);
            expect(s.terrainAt(13,18)).toBe('acid');
            pushAt=s.state.tick;
          }
        }
      }
      expect(drainedAt<releasedAt).toBe(name==='earlyDrain');
      expect(pushAt).toBeGreaterThan(releasedAt);
      expect(s.state.entities.some(e=>e.id===id)).toBe(false);
    }
  });
  it('prematurely ejecting the plug leaves a permanent open chute and spills both unreleased gems into the opposite acid pocket',()=>{
    const s=stage(level,drain+'; '+discharge+'; walk 15 17; move left; wait 2; move left; move left; walk 7 4; move right; walk 8 2');
    expect(s.state.open).toBe(false);
    expect(s.state.entities.some(e=>e.id===new Simulation(level).entityAt(15,10)!.id)).toBe(false);
    const events=s.step({direction:'up',snap:true}).slice();
    for(let i=0;i<30;i++)events.push(...s.step());
    expect(events.filter(e=>e.type==='impact'&&cell(e)==='16,14')).toHaveLength(2);
    expect(oreBudget(s)).toBe(0);
    expect(s.state).toMatchObject({open:false,status:'playing'});
    expect(s.entityAt(15,15)?.kind).toBe('rock');
  });
  it('even an immediate sprint after H1 opens cannot cross the lower passage before the plug lodges there',()=>{
    const s=stage(level,drain+'; walk 13 8');
    const start=s.state.tick;
    s.step({direction:'up',snap:true});
    // Relax all movable blockers, all water, all earth and even the unopened
    // exit. This is a geometric lower bound on travel time to the plug.
    const frontier:Point[]=[{...s.state.player}],distance=new Map([[cell(s.state.player),0]]);
    for(let i=0;i<frontier.length;i++)for(const d of Object.values(DELTAS)){
      const p={x:frontier[i].x+d.x,y:frontier[i].y+d.y};
      if(distance.has(cell(p))||!['empty','earth','exit','water'].includes(s.terrainAt(p.x,p.y)))continue;
      distance.set(cell(p),distance.get(cell(frontier[i]))!+1);frontier.push(p);
    }
    const lever=level.mechanisms!.levers.find(l=>l.id==='H1')!;
    const leverFaces=Object.values(DELTAS).map(d=>({x:lever.x+d.x,y:lever.y+d.y})).filter(p=>distance.has(cell(p)));
    expect(leverFaces.map(cell)).toEqual(['13,8']);
    const id=s.entityAt(15,11)!.id;
    while(!s.entityAt(14,17)&&s.state.tick<start+50)s.step();
    expect(s.entityAt(14,17)?.id).toBe(id);
    expect(distance.get('14,17')).toBeGreaterThan(s.state.tick-start);
  });
});
