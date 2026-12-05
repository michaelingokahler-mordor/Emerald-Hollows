import {describe, expect, it} from 'vitest';
import {CAVES_A, ALTERNATES_A} from '../src/chapter-six-a';
import {runReplay, Simulation} from '../src/core/simulation';
import {DELTAS, type Entity, type GameEvent, type InputFrame, type Point} from '../src/core/types';
import {solve} from '../tools/solution';

const cave = (id: string) => CAVES_A.find(level => level.id === id)!;
const key = (p: Point) => `${p.x},${p.y}`;
const ore = (e: Entity) => e.kind === 'diamond' ? 3 : Number(e.kind === 'emerald');
const tryRoute = (id: string, route: string) => solve({...cave(id), route}, 0, false);

// Ignore all entities except explicit plugs and even allow traversal of locked
// exits. This overestimates access when testing the absence of a connection.
function reachable(sim: Simulation, plugs: string[] = []) {
  const queue: Point[] = [sim.state.player], seen = new Set([key(sim.state.player)]);
  for (let i=0; i<queue.length; i++) {
    for (const delta of Object.values(DELTAS)) {
      const p = {x:queue[i].x+delta.x,y:queue[i].y+delta.y};
      if (seen.has(key(p)) || plugs.includes(key(p)) || !['empty','earth','exit'].includes(sim.terrainAt(p.x,p.y))) continue;
      seen.add(key(p));
      queue.push(p);
    }
  }
  return seen;
}

function trace(id: string, name='main', wait=0) {
  const level=cave(id), route=name==='main' ? level.route : ALTERNATES_A[id][name];
  const solution=solve({...level,route},wait);
  const sim=new Simulation(level);
  const events:Array<GameEvent & {tick:number;water:boolean;miner:Point}>=[];
  const path:Array<Point & {tick:number}>=[];
  for (const input of solution.inputs) {
    const active=sim.step(input);
    path.push({...sim.state.player,tick:sim.state.tick});
    for (const e of active) events.push({...e,tick:sim.state.tick,water:sim.state.terrain.some(row=>row.includes('water')),miner:{...sim.state.player}});
  }
  return {sim,events,path};
}

describe('physical routes in caves 51–55', () => {
  it('replays every advertised route in timed mode across six starting phases, and resets cleanly', () => {
    for (const level of CAVES_A) {
      expect([1,2,3]).toContain(level.difficulty);
      expect(level.english?.name).toBeTruthy();
      expect(level.english?.hint).toBeTruthy();
      for (const route of [level.route,...Object.values(ALTERNATES_A[level.id])]) {
        for (const phase of [0,1,2,3,4,5]) {
          const sim=solve({...level,route},phase), replay=sim.exportReplay();
          expect(replay.practice).toBe(false);
          expect(runReplay(level,replay).state).toEqual(sim.state);
          expect(sim.state).toMatchObject({status:'won',open:true});
          expect(sim.state.remainingTicks).toBeGreaterThan(0);
          // A structured clone is the game's state boundary for resumed simulation.
          const resumed=new Simulation(level);
          const split=Math.floor(replay.inputs.length/2);
          for (const input of replay.inputs.slice(0,split)) resumed.step(input);
          resumed.state=JSON.parse(JSON.stringify(resumed.state));
          for (const input of replay.inputs.slice(split)) resumed.step(input);
          expect(resumed.state).toEqual(sim.state);
          resumed.reset();
          expect(resumed.state).toEqual(new Simulation(level).state);
        }
      }
    }
  });

  it('51 has one blockable entrance, one collecting side of the diamond, and needs all three emeralds', () => {
    const sim=new Simulation(cave('51')), locked=reachable(sim,['5,7']);
    expect(locked).toEqual(new Set(['2,7','3,7','4,7']));
    expect(sim.state.entities.filter(e=>locked.has(key(e))).reduce((sum,e)=>sum+ore(e),0)).toBe(0);
    expect(sim.level.map[7][14]).toBe('E');
    expect(sim.state.entities.reduce((sum,e)=>sum+ore(e),0)).toBe(sim.level.quota);
    const opened=tryRoute('51','walk 4 7; move right; wait 1');
    expect(opened.entityAt(6,7)).toBeUndefined();
    expect(opened.terrainAt(6,8)).toBe('acid');
    // The lower anvil cannot be pushed in either direction: its far side is stone.
    const accessible=reachable(opened,['10,5','10,4']);
    expect(Object.values(DELTAS).map(d=>({x:10+d.x,y:4+d.y})).filter(p=>accessible.has(key(p)))).toEqual([{x:9,y:4}]);
    expect(opened.terrainAt(11,5)).toBe('wall');
    const steady=trace('51'), slipping=trace('51','veinFirst');
    expect(steady.events.find(e=>e.type==='diamond')).toMatchObject({x:10,y:4,miner:{x:9,y:4}});
    expect(slipping.events.find(e=>e.type==='diamond')).toMatchObject({x:9,y:4,miner:{x:8,y:4}});
    for (const route of [steady,slipping]) expect(route.events.filter(e=>e.type==='push')).toHaveLength(1);
    const lost=tryRoute('51','walk 4 7; move right; wait 1; walk 8 4; snap right; wait 3; harvest 9 9 6 1; walk 13 7; move right');
    expect(lost.state).toMatchObject({status:'playing',open:false,points:3,player:{x:13,y:7}});
    expect(lost.state.entities.some(e=>e.kind==='diamond')).toBe(false);
  });

  it('52 keeps both banks dry but denies both deposits before the sluice, including snap attempts', () => {
    const dry=tryRoute('52','walk 13 3; move right; walk 7 5; snap down; move down; wait 35');
    const shore=reachable(dry);
    expect(dry.terrainAt(14,3)).toBe('exit');
    expect(shore.has('12,5')).toBe(true);
    expect(shore.has('4,6')).toBe(false);
    expect(shore.has('10,11')).toBe(false);
    expect(dry.entityAt(10,11)?.kind).toBe('diamond');
    expect(dry.terrainAt(10,11)).toBe('water');
    expect(dry.state).toMatchObject({points:0,open:false,player:{x:7,y:5}});
    const first=tryRoute('52','walk 7 3; use up; clear 7 6');
    expect(reachable(first).has('4,6')).toBe(true);
    expect(reachable(first).has('10,11')).toBe(false);
    expect(first.state.entities.reduce((sum,e)=>sum+ore(e),0)).toBe(first.level.quota);
    const harvesting=trace('52'),patient=trace('52','patient');
    expect(harvesting.events.filter(e=>e.type==='emerald').every(e=>e.water)).toBe(true);
    expect(patient.events.find(e=>e.type==='diamond')!.tick).toBeLessThan(patient.events.find(e=>e.type==='emerald')!.tick);
    expect(patient.events.find(e=>e.type==='diamond')!.water).toBe(false);
  });

  it('53 seals the observation well, the upper seam behind the second rock and the exit beyond its outlet', () => {
    const sim=new Simulation(cave('53'));
    const before=reachable(sim,['8,4']);
    expect(before.has('3,10')).toBe(false);
    expect(before.has('8,3')).toBe(false);
    expect(sim.state.entities.filter(e=>before.has(key(e))).reduce((sum,e)=>sum+ore(e),0)).toBe(1);
    expect(sim.level.quota).toBe(6);
    expect(reachable(sim,['9,7']).has('14,7')).toBe(false);
    const bypass=tryRoute('53','harvest 15 9 1 1; walk 13 7; move right');
    expect(bypass.state).toMatchObject({points:1,open:false,status:'playing',player:{x:13,y:7}});
    expect(bypass.entityAt(8,4)?.kind).toBe('rock');
    const early=trace('53'),late=trace('53','late');
    const timing=(run:typeof early) => {
      const enter=run.events.find(e=>e.type==='push')!.tick;
      const settle=run.events.find(e=>e.type==='impact' && key(e)==='9,9')!.tick;
      const cross=run.path.filter(p=>key(p)==='9,7').map(p=>p.tick);
      expect(settle-enter).toBeGreaterThanOrEqual(15);
      return {settle,cross};
    };
    const a=timing(early),b=timing(late);
    expect(a.cross[0]).toBeLessThan(a.settle);
    expect(a.cross.some(t=>t>a.settle)).toBe(true);
    expect(b.cross[0]).toBeGreaterThan(b.settle);
    expect(early.events.find(e=>e.type==='emerald')!.y).toBe(9);
    expect(late.events.find(e=>e.type==='emerald')!.y).toBe(2);
    const careless=tryRoute('53','walk 7 4; move right; walk 9 7');
    for (let i=0;i<30 && careless.state.status==='playing';i++) careless.step();
    expect(careless.state.status).toBe('dead');
  });

  it('54 physically separates dry and flooded ore, admits two pure routes and allows recovery after a real loss', () => {
    const sim=new Simulation(cave('54')), closed=reachable(sim);
    const dry=sim.state.entities.filter(e=>closed.has(key(e)) && ore(e)>0);
    expect(dry.map(key)).toEqual(['16,7','20,7']);
    expect(sim.state.entities.filter(e=>!closed.has(key(e))).reduce((sum,e)=>sum+ore(e),0)).toBe(7);
    const west=trace('54'),east=trace('54','east'),mix=trace('54','recovery');
    expect(west.events.filter(e=>e.type==='emerald')).toHaveLength(6);
    expect(west.events.some(e=>e.type==='emerald' && e.water)).toBe(true);
    expect(west.path.some(p=>p.x>14)).toBe(false);
    expect(east.events.some(e=>e.type==='switch')).toBe(false);
    expect(east.events.filter(e=>e.type==='diamond').map(key)).toEqual(['16,8','20,8']);
    expect(east.events.filter(e=>e.type==='dig' && e.y===8).map(e=>e.x)).toEqual([14,15,16,17,18,19,20]);
    expect(east.sim.state.tick).toBeLessThan(west.sim.state.tick);
    expect(mix.events.filter(e=>e.type==='diamond').map(key)).toEqual(['20,8']);
    expect(mix.events.filter(e=>e.type==='emerald')).toHaveLength(3);
    expect(mix.events.some(e=>e.type==='impact' && key(e)==='16,9')).toBe(true);
    expect(mix.sim.state.entities.some(e=>e.kind==='diamond')).toBe(false);
    // After losing the near diamond, even taking the entire remaining eastern
    // seam and walking up to the real exit leaves the miner three points short.
    const stranded=tryRoute('54','walk 15 8; snap right; wait 2; walk 17 8; snap right; wait 1; walk 19 8; snap right; snap right; walk 13 12; move right');
    expect(stranded.state).toMatchObject({status:'playing',open:false,points:3,player:{x:13,y:12}});
    // It is legal to stand inside a strut and take the far diamond overhead.
    // Waiting there after the pickup lets its cap stone crush the miner.
    const under=tryRoute('54','walk 15 8; snap right; snap right; walk 17 8; snap right; wait 1; walk 19 8; move right; snap up');
    expect(under.state.points).toBe(6);
    under.step();
    expect(under.state.status).toBe('dead');
  });

  it('55 feeds both sources through the same catch and permits either order', () => {
    for (const [name,first] of [['main','4,8'],['diamondsFirst','6,8']]) {
      const result=trace('55',name);
      expect(result.events.filter(e=>e.type==='switch' && ['4,8','6,8'].includes(key(e)))[0]).toMatchObject({x:Number(first[0]),y:8});
      expect(result.events.filter(e=>e.type==='diamond').map(key)).toEqual(['9,9','9,9']);
      expect(result.events.filter(e=>e.type==='impact' && key(e)==='9,11')).toHaveLength(2);
      expect(result.sim.state.entities.map(key).sort()).toEqual(['10,7','8,7']);
      expect(result.sim.state.points).toBe(result.sim.level.quota);
      expect(result.sim.state.player).toMatchObject({x:7,y:3});
    }
  });

  it('55 denies direct grabs with an open catch even with both magazines open', () => {
    const free=tryRoute('55','walk 4 9; use up; walk 6 9; use up; walk 7 9; snap right; wait 20');
    const access=reachable(free);
    for (const pos of ['10,2','10,3','9,6','9,7','9,9','9,10','8,9']) expect(access.has(pos)).toBe(false);
    for (const p of [{x:10,y:3},{x:9,y:6},{x:9,y:7},{x:9,y:9},{x:9,y:10}]) {
      expect(Object.values(DELTAS).some(d=>access.has(key({x:p.x+d.x,y:p.y+d.y})))).toBe(false);
    }
    expect(free.state.entities.some(e=>e.kind==='diamond')).toBe(false);
    expect(free.state).toMatchObject({points:0,open:false});
    expect(free.terrainAt(9,8)).toBe('water');
    const closed=tryRoute('55','walk 7 9; use down; walk 4 9; use up; wait 15; walk 6 9; use up; wait 15; walk 8 9; snap right; move right');
    expect(closed.entityAt(9,9)?.kind).toBe('rock');
    expect(closed.terrainAt(10,9)).toBe('wall');
    expect(closed.state.entities.filter(e=>e.kind==='diamond')).toHaveLength(2);
    expect(closed.state).toMatchObject({points:0,open:false,player:{x:8,y:9}});
  });

  it('55 physically blocks the exit with retained rubble even after the diamonds meet the quota', () => {
    const sim=tryRoute('55','walk 7 9; use down; walk 6 9; use up; wait 14; walk 8 9; snap right; wait 2; snap right; walk 7 9; use down; walk 8 1');
    expect(sim.state).toMatchObject({points:6,open:true});
    expect(sim.terrainAt(7,3)).toBe('exit');
    expect(sim.state.mechanisms!.gates.wayOut).toBe(true);
    expect(reachable(sim,['8,2','8,3']).has('7,3')).toBe(false);
    for (const y of [2,3]) {
      expect(sim.entityAt(8,y)?.kind).toBe('rock');
      expect(['wall','exit']).toContain(sim.terrainAt(7,y));
      expect(sim.terrainAt(9,y)).toBe('wall');
    }
    for (const input of [{direction:'down'},{direction:'down',snap:true},{direction:'down'}] satisfies InputFrame[]) sim.step(input);
    expect(sim.state).toMatchObject({status:'playing',player:{x:8,y:1}});
  });
});
