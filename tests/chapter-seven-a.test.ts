import {describe, expect, it} from 'vitest';
import {ROOT_ALTERNATES_A, ROOT_CAVES_A} from '../src/chapter-seven-a';
import {runReplay, Simulation} from '../src/core/simulation';
import {DELTAS, isCrawler, type GameEvent, type Point} from '../src/core/types';
import {solve} from '../tools/solution';

const cave=(id:string)=>ROOT_CAVES_A.find(level=>level.id===id)!;
const cell=(p:Point)=>p.x+','+p.y;
const run=(id:string,route:string)=>solve({...cave(id),route},0,false);
const wait=(sim:Simulation,ticks:number)=>{for(let i=0;i<ticks;i++)sim.step();};
const neighbors=(p:Point)=>Object.values(DELTAS).map(d=>({x:p.x+d.x,y:p.y+d.y}));

// Overestimate the miner's reach by admitting earth, ore and even locked exits.
// Only explicit plugs remain solid. An unreachable neighboring tile also rules out a snap.
function reach(sim:Simulation, start:Point=sim.state.player, plugs:string[]=[]) {
  const queue=[start],seen=new Set([cell(start)]);
  for(let i=0;i<queue.length;i++)for(const p of neighbors(queue[i])){
    const k=cell(p);
    if(seen.has(k)||plugs.includes(k)||!['empty','earth','exit'].includes(sim.terrainAt(p.x,p.y)))continue;
    seen.add(k);queue.push(p);
  }
  return seen;
}
function canSnap(area:Set<string>,p:Point){return neighbors(p).some(n=>area.has(cell(n)));}
function trace(id:string,variant='main'){
  const level=cave(id),route=variant==='main'?level.route:ROOT_ALTERNATES_A[id][variant];
  const solved=solve({...level,route}),sim=new Simulation(level);
  const events:Array<GameEvent&{tick:number;miner:Point}>=[];
  const path:Point[]=[];
  for(const input of solved.inputs){
    for(const e of sim.step(input))events.push({...e,tick:sim.state.tick,miner:{...sim.state.player}});
    path.push({...sim.state.player});
  }
  return {sim,events,path};
}

describe('the root chambers, caves 61–65',()=>{
  it('wins each timed route at three phases and reproduces its replay, mid-run state and restart',()=>{
    for(const level of ROOT_CAVES_A){
      expect(level.english?.hint).toBeTruthy();
      for(const route of [level.route,...Object.values(ROOT_ALTERNATES_A[level.id])]){
        for(const phase of [0,1,2]){
          const sim=solve({...level,route},phase),replay=sim.exportReplay();
          expect(sim.state.status).toBe('won');
          expect(sim.state.remainingTicks).toBeGreaterThan(0);
          expect(replay.practice).toBe(false);
          expect(runReplay(level,replay).state).toEqual(sim.state);
          const resumed=new Simulation(level);
          for(const input of replay.inputs){
            if(resumed.state.roots?.colonies.some(c=>c.nextPulse===resumed.state.tick+1)){
              resumed.state=JSON.parse(JSON.stringify(resumed.state));
            }
            resumed.step(input);
          }
          expect(resumed.state).toEqual(sim.state);
          resumed.reset();
          expect(resumed.state).toEqual(new Simulation(level).state);
        }
      }
      expect(solve(level).state.tick).toBe(level.parTicks);
    }
  });

  it('61 permits an intact bridge, an early breach with a real staircase escape, and a harmless late cut',()=>{
    const safe=trace('61'),breach=trace('61','outerStairs'),late=trace('61','lateCut');
    expect(safe.sim.terrainAt(8,5)).toBe('earth');
    expect(safe.path.filter(p=>cell(p)==='8,4')).toHaveLength(2);
    expect(breach.events.find(e=>e.type==='grow'&&cell(e)==='8,4')).toBeTruthy();
    expect(breach.path.some(p=>cell(p)==='12,9')).toBe(true);
    expect(breach.sim.terrainAt(8,4)).toBe('root');
    expect(late.events.find(e=>e.type==='dig'&&cell(e)==='8,5')!.tick)
      .toBeGreaterThan(late.events.find(e=>e.type==='petrify')!.tick);
    expect(late.sim.terrainAt(8,4)).toBe('empty');
    const end=run('61','walk 8 4; snap down; walk 14 4; walk 14 8; wait 28');
    expect(reach(end,end.state.player,['12,9']).has('3,4')).toBe(false);
    expect(reach(end).has('3,4')).toBe(true);
    const sealed=run('61','wait 65');
    expect(canSnap(reach(sealed),{x:7,y:6})).toBe(false);
    const pulse=run('61','walk 8 4; snap down; wait 31');
    pulse.step();
    expect(pulse.state).toMatchObject({status:'dead',player:{x:8,y:4}});
  });

  it('62 denies an early exit, a late shove, a lost load in the sand, and a harvest from the far bank',()=>{
    const s=new Simulation(cave('62'));
    expect(s.state.entities.filter(e=>e.kind==='emerald')).toHaveLength(3);
    expect(s.level.quota).toBe(4);
    const sprint=run('62','walk 10 6; walk 11 5; move right');
    expect(sprint.state.open).toBe(false);
    expect(sprint.state.player).toMatchObject({x:11,y:5});
    const short='walk 5 5; move right; move right; ';
    expect(run('62',short+'wait 12').state.entities.some(e=>e.kind==='rock')).toBe(false);
    expect(()=>run('62',short+'walk 7 3; until 9 3 diamond')).toThrow(/überwuchert/);
    {
      const cut=run('62','walk 7 3; until 9 3 diamond; walk 8 3; snap right');
      const rock=cut.state.entities.find(e=>e.kind==='rock')!;
      expect(cut.state.open).toBe(true);
      expect(cut.state.points).toBe(4);
      expect(reach(cut,cut.state.player,[cell(rock)]).has('12,5')).toBe(false);
      const far=reach(cut,{x:12,y:5},[cell(rock)]);
      expect(canSnap(far,{x:9,y:3})).toBe(false);
      expect(cut.terrainAt(10,5)).toBe('crust');
    }
    const back=run('62','walk 8 3; snap right; move left; wait 6');
    expect(back.state.open).toBe(false);
    expect(back.state.points).toBe(1);
    expect(back.terrainAt(8,3)).toBe('root');
    const loose=run('62','harvest 4 10 2 1; harvest 5 3 1 1');
    expect(loose.state).toMatchObject({points:3,open:false});
    const over=run('62','walk 5 5; move right; move right; move right; move right; walk 7 3; wait 45');
    expect(over.entityAt(10,8)?.kind).toBe('rock');
    expect(over.terrainAt(10,5)).toBe('root');
    expect(reach(over).has('12,5')).toBe(false);
    const late=run('62','walk 5 5; wait 40; move right; move right; move right');
    expect(late.entityAt(9,5)?.kind).not.toBe('rock');
    const correct=trace('62'),bonus=trace('62','lowerPocket');
    expect(correct.sim.entityAt(9,5)?.kind).toBe('rock');
    expect(correct.sim.terrainAt(10,5)).toBe('empty');
    expect(correct.events.filter(e=>e.type==='push')).toHaveLength(3);
    expect(correct.sim.state.points).toBe(4);
    expect(bonus.sim.state.points).toBe(6);
  });

  it('63 loses the early load to acid, stages both behind steel and catches one or both at the same tip',()=>{
    const recovered=trace('63','secondChance'),both=trace('63','bothLoads');
    expect(recovered.events.filter(e=>e.type==='impact'&&cell(e)==='9,11')).toHaveLength(1);
    expect(recovered.events.filter(e=>e.type==='diamond').map(cell)).toEqual(['9,9']);
    expect(both.events.filter(e=>e.type==='diamond').map(cell)).toEqual(['9,9','9,9']);
    expect(both.sim.terrainAt(9,10)).toBe('crust');
    expect(both.sim.entityAt(7,10)?.kind).toBe('diamond');
    expect(canSnap(reach(both.sim),{x:7,y:10})).toBe(false);
    // Even after the catch opens, the only side entrance is at row nine.
    const empty=run('63','walk 12 4; use up'),reachEmpty=reach(empty);
    for(const y of [2,3,4,5,6,7,8]){
      expect(empty.terrainAt(8,y)).toBe('wall');
      expect(empty.terrainAt(10,y)).toBe('wall');
    }
    expect(reachEmpty.has('10,9')).toBe(true);
    const loaded=run('63','walk 13 4; use up; walk 10 9; snap left');
    expect(loaded.entityAt(9,8)?.kind).toBe('diamond');
    expect(loaded.state.points).toBe(0);
    // All three switches are reachable exclusively from row four. A diamond
    // above the waiting cap takes three ticks from release to destruction.
    for(const lever of cave('63').mechanisms!.levers){
      expect(neighbors(lever).filter(p=>reachEmpty.has(cell(p)))).toEqual([{x:lever.x,y:4}]);
      expect(Math.abs(lever.x-10)+5).toBeGreaterThan(5);
    }
    const fast=run('63','walk 12 4; use up; walk 13 4; use up; walk 16 9; move left; wait 1; walk 10 9; snap left');
    expect(fast.state.points).toBe(0);
    expect(fast.state.entities.filter(e=>e.kind==='diamond')).toHaveLength(1);
    expect(fast.terrainAt(9,11)).toBe('acid');
  });

  it('64 makes the switch reachable only before the one-way drop, and admits two opposite mining districts',()=>{
    const untouched=run('64','walk 11 12; wait 20'),plug='11,11';
    expect(untouched.state.roots?.colonies[0].awakeAt).toBeUndefined();
    const outside=reach(untouched,untouched.state.player,[plug]);
    expect(untouched.state.entities.filter(e=>e.kind==='emerald'||e.kind==='diamond').some(e=>canSnap(outside,e))).toBe(false);
    const remote=run('64','walk 11 12; snap up; move left; wait 85; move right');
    expect(remote.entityAt(11,11)?.kind).toBe('rock');
    expect(remote.entityAt(11,12)?.kind).toBe('rock');
    expect(reach(remote,remote.state.player,['11,11','11,12']).has('16,2')).toBe(false);
    const through=run('64','walk 11 12; move up; move right; wait 3; move left');
    const returned=reach(through,through.state.player,['11,11','11,12']);
    expect(through.state.player.x).toBe(12);
    expect(canSnap(returned,{x:8,y:11})).toBe(false);
    expect(through.terrainAt(10,11)).toBe('wall');
    expect(through.terrainAt(12,12)).toBe('wall');
    const west=trace('64'),east=trace('64','eastVein');
    for(const [result,lost,oreCell] of [[west,'13,8','4,7'],[east,'11,6','17,7']] as const){
      const closure=result.events.find(e=>e.type==='grow'&&cell(e)===lost)!;
      const first=result.events.find(e=>(e.type==='emerald'||e.type==='diamond')&&cell(e)===oreCell)!;
      expect(closure.tick).toBeLessThan(first.tick);
      expect(result.sim.entityAt(10,9)?.kind).toBe('diamond');
      expect(canSnap(reach(result.sim),{x:10,y:9})).toBe(false);
    }
    expect(west.events.filter(e=>e.type==='diamond')).toHaveLength(0);
    expect(east.events.filter(e=>e.type==='diamond')).toHaveLength(2);
    expect(reach(west.sim).has('17,8')).toBe(false);
    expect(reach(east.sim).has('4,8')).toBe(false);
  });

  it('64 lets an early raider get back with one diamond but physically strands the miner with a full eastern haul',()=>{
    const mix=trace('64','earlyRaid');
    expect(mix.events.filter(e=>e.type==='diamond')).toHaveLength(1);
    expect(mix.events.filter(e=>e.type==='emerald')).toHaveLength(5);
    const greed=run('64','walk 11 12; move up; move right; walk 13 3; walk 13 8; walk 17 8; snap up; walk 19 8; snap up; snap right; snap right; move left; move left; move left; move left');
    expect(greed.state).toMatchObject({points:9,open:true,status:'playing'});
    expect(greed.terrainAt(13,8)).toBe('root');
    expect(reach(greed,greed.state.player,['11,11','11,12']).has('16,2')).toBe(false);
  });

  it('65 distinguishes a permanent deflection from closing and reopening the doors and a change of wall hand',()=>{
    const toggle='walk 14 4; use down',root='walk 11 5; snap left; move right; walk 13 4';
    const prepared=run('65',[toggle,root,'until 9 5 diamond',toggle].join('; '));
    const transient=run('65',toggle+'; wait 65; use down'),normal=new Simulation(cave('65'));
    function patrol(sim:Simulation,ticks:number){
      const tiles=new Set<string>();
      for(let i=0;i<ticks;i++){
        sim.step();const beetle=sim.state.entities.find(e=>isCrawler(e.kind))!;
        expect(beetle).toBeTruthy();tiles.add(cell(beetle));
      }
      return tiles;
    }
    const bare=patrol(normal,215);
    expect(bare.has('10,8')).toBe(true);
    expect(patrol(transient,197).has('10,7')).toBe(true);
    for(const sim of [prepared,run('65',[toggle,root,'until 9 5 diamond',toggle].join('; '))]){
      // Both handednesses must respect the same solid branch.
      if(sim!==prepared)sim.state.entities.find(e=>isCrawler(e.kind))!.kind='crawler';
      const track=patrol(sim,185);
      expect(track.has('10,7')).toBe(false);expect(track.has('10,8')).toBe(false);
      expect(track.has('10,2')||track.has('10,11')).toBe(true);
      expect(sim.state.mechanisms!.gates).toEqual({westDoor:true,eastDoor:true,bayDoor:true});
      expect(sim.terrainAt(10,7)).toBe('crust');
    }
    const nonPatrol=reach(new Simulation(cave('65')),undefined,[...bare]);
    for(const p of [{x:10,y:9},{x:11,y:12},{x:12,y:12}])expect(canSnap(nonPatrol,p)).toBe(false);
    const follow=trace('65','followGuard');
    expect(follow.events.some(e=>e.type==='switch'||e.type==='awaken')).toBe(false);
    expect(follow.events.find(e=>e.type==='diamond')?.miner).toMatchObject({x:10,y:8});
    const rerouted=trace('65');
    expect(rerouted.events.find(e=>e.type==='diamond')?.miner).toMatchObject({x:11,y:9});
    expect(rerouted.sim.state.beetles?.explosions).toBe(0);
  });

  it('65 can enclose a live guard without exploding; waking the root in that occupied pen starts a real explosion',()=>{
    const enclosure='walk 14 4; until 10 8 beetle; use down';
    const boxed=run('65',enclosure+'; wait 130');
    expect(boxed.state.beetles?.changes).toBeGreaterThan(0);
    expect(boxed.state.beetles?.explosions).toBe(0);
    expect(reach(boxed,boxed.state.player,['10,5']).has('10,8')).toBe(false);
    const blast=run('65',enclosure+'; walk 11 5; snap left; move right; walk 13 4');
    wait(blast,150);
    expect(blast.state.beetles?.explosions).toBe(1);
    expect(blast.terrainAt(10,7)).toBe('crust');
    expect(blast.state.points).toBe(0);
    expect(blast.entityAt(10,9)?.kind).toBe('diamond');
    expect(canSnap(reach(blast),{x:9,y:5})).toBe(false);
  });
});
