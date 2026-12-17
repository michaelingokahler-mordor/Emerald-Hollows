import {describe,expect,it} from 'vitest';
import {ROOT_ALTERNATES_B,ROOT_CAVES_B} from '../src/chapter-seven-b';
import {runReplay,Simulation} from '../src/core/simulation';
import {DELTAS,type GameEvent,type LevelDefinition,type Point} from '../src/core/types';
import {solve} from '../tools/solution';

const cave=(id:string)=>ROOT_CAVES_B.find(c=>c.id===id)!;
const stage=(level:LevelDefinition,route:string)=>solve({...level,route},0,false);
const key=(p:Point)=>p.x+','+p.y;
const adjacent=(p:Point)=>Object.values(DELTAS).map(d=>({x:p.x+d.x,y:p.y+d.y}));
const tile=(x:number,y:number)=>({x,y});

// Overestimate reach: grant traversal through every entity and every earth
// tile in the component. An exit never connects its two faces, even when open.
function reach(s:Simulation,from:Point=s.state.player,blocks:Point[]=[]) {
  const forbidden=new Set(blocks.map(key)),seen=new Set([key(from)]),q=[from];
  for(let i=0;i<q.length;i++)for(const p of adjacent(q[i])) {
    if(seen.has(key(p))||forbidden.has(key(p))||!['earth','empty'].includes(s.terrainAt(p.x,p.y)))continue;
    seen.add(key(p));q.push(p);
  }
  return seen;
}
function canHarvest(s:Simulation,from:Set<string>,p:Point) {
  return ['empty','earth'].includes(s.terrainAt(p.x,p.y))&&
    [p,...adjacent(p)].some(q=>from.has(key(q)));
}
function trace(level:LevelDefinition,route:string) {
  const result=solve({...level,route}),s=new Simulation(level);
  const events:Array<GameEvent & {tick:number}>=[],steps:Array<Point & {tick:number}>=[];
  for(const frame of result.inputs){
    for(const event of s.step(frame))events.push({...event,tick:s.state.tick});
    steps.push({...s.state.player,tick:s.state.tick});
  }
  return {s,events,steps};
}

describe('timed routes through the root chambers 66–70',()=>{
  it('wins, retains time and reproduces all final states from three starting phases',()=>{
    for(const level of ROOT_CAVES_B)for(const route of [level.route,...Object.values(ROOT_ALTERNATES_B[level.id])]){
      for(const phase of [0,1,2]){
        const s=solve({...level,route},phase);
        expect(s.state).toMatchObject({status:'won',practice:false});
        expect(s.state.remainingTicks).toBeGreaterThan(0);
        if(!phase&&route===level.route)expect(s.state.tick).toBe(level.parTicks);
        expect(runReplay(level,s.exportReplay()).state).toEqual(s.state);
      }
    }
  });
});

describe('66 · water as a root barrier',()=>{
  const level=cave('66');
  it('protects the sunken load against dry-side snaps in every partial drainage state',()=>{
    const s=stage(level,'walk 5 2; use down');
    for(let i=0;i<30;i++){
      const load=s.state.entities.find(e=>e.kind==='diamond'&&e.x===13)!;
      if(s.terrainAt(load.x,load.y)!=='water')break;
      expect(canHarvest(s,reach(s),load)).toBe(false);
      // Even granting a position at the side of the still flooded diamond:
      const snap=new Simulation(level);snap.state=structuredClone(s.state);
      snap.state.player={...snap.state.player,x:load.x-1,y:load.y};
      snap.step({direction:'right',snap:true});expect(snap.state.points).toBe(0);
      s.step();
    }
    expect(s.terrainAt(13,11)).toBe('empty');
    expect(canHarvest(s,reach(s),tile(13,11))).toBe(true);
    expect(level.map.join('').match(/M/g)).toHaveLength(2);
    const late=stage(level,'wait 38');
    expect(canHarvest(late,reach(late),tile(7,6))).toBe(false);
    expect(2).toBeLessThan(level.quota);
  });
  it('preserves the near stairs with water, forces the shielded descent east, and rewards an uncovered sprint',()=>{
    const direct=trace(level,level.route),far=trace(level,ROOT_ALTERNATES_B['66'].farBank);
    const rush=trace(level,ROOT_ALTERNATES_B['66'].rushFarBank);
    const tick=(r:typeof direct,type:string,x:number)=>r.events.find(e=>e.type===type&&e.x===x)!.tick;
    expect(tick(direct,'petrify',7)).toBeLessThan(tick(direct,'switch',5));
    expect(direct.steps.some(p=>key(p)==='10,4')).toBe(true);
    expect(tick(far,'switch',4)).toBeLessThan(tick(far,'switch',5));
    expect(tick(far,'switch',5)).toBeLessThan(tick(far,'petrify',7));
    expect(far.steps.some(p=>key(p)==='10,4')).toBe(false);
    expect(far.steps.some(p=>key(p)==='18,10')).toBe(true);
    expect(rush.events.filter(e=>e.type==='switch')).toHaveLength(1);
    expect(tick(rush,'diamond',13)).toBeLessThan(rush.s.state.tick);
    const lost=stage(level,'walk 5 2; use down; wait 265');
    expect(lost.entityAt(13,11)?.kind).toBe('diamond');
    for(const [x,y] of [[10,6],[12,11],[14,11],[18,10]])expect(lost.terrainAt(x,y)).toBe('crust');
    expect(lost.entityAt(13,10)?.kind).toBe('rock');
    expect(canHarvest(lost,reach(lost),tile(13,11))).toBe(false);
    expect(canHarvest(lost,reach(lost),tile(7,6))).toBe(false);
  });
});

describe('67 · the three bay airlocks',()=>{
  const level=cave('67');
  it('requires the waking plug, sufficient inner ore and an airlock switch accessible from the inside only',()=>{
    const start=new Simulation(level);
    expect([...reach(start,start.state.player,[tile(6,9)])]).toEqual(['6,10']);
    const outside=reach(start,tile(8,5));
    const surface=start.state.entities.filter(e=>canHarvest(start,outside,e));
    expect(surface.map(key).sort()).toEqual(['19,5','4,5']);
    expect(surface.length).toBeLessThan(level.quota);
    for(const [i,x] of [8,11,14].entries()){
      const handle=level.mechanisms!.levers[i];
      expect(adjacent(handle).filter(p=>start.terrainAt(p.x,p.y)==='empty')).toEqual([tile(x,7)]);
      expect(outside.has(x+',7')).toBe(false);
      const airlock=stage(level,'walk 6 9; walk '+x+' 7; use left; walk '+x+' 5');
      expect(airlock.terrainAt(x,8)).toBe('wall');
      expect(airlock.terrainAt(x,6)).toBe('empty');
      expect(airlock.state.points).toBe(0);
      expect(airlock.state.open).toBe(false);
      for(const other of [8,11,14].filter(v=>v!==x))expect(reach(airlock).has(other+',7')).toBe(false);
    }
  });
  it('measures the margin at each final mouth and loses the eastern bay when the return is four ticks later',()=>{
    for(const [route,x,returnsAt,margin] of [
      [level.route,8,32,5],[ROOT_ALTERNATES_B['67'].middleBay,11,47,26],[ROOT_ALTERNATES_B['67'].deepBay,14,105,4]
    ] as const){
      const run=trace(level,route),mouth=run.steps.filter(p=>p.x===x&&p.y===9).at(-1)!;
      const wake=run.events.find(e=>e.type==='awaken')!.tick;
      expect(mouth.tick).toBe(returnsAt);
      expect(wake+12*(x-5)-mouth.tick).toBe(margin);
      expect(run.events.filter(e=>e.type==='switch')).toHaveLength(1);
    }
    const beforeReturn=stage(level,'walk 6 9; walk 7 24; walk 21 25; wait 4');
    const fast=stage(level,'walk 6 9; walk 7 24; walk 21 25; walk 14 9');
    const waitsBefore=stage(level,'walk 6 9; walk 7 24; walk 21 25').inputs.length;
    for(const input of fast.inputs.slice(waitsBefore))beforeReturn.step(input);
    expect(beforeReturn.state).toMatchObject({status:'dead',tick:109,deathReason:'Die Corruption hat dich überwuchert.'});
    // A skip of all three bays unlocks an airlock but cannot open the exit.
    const empty=stage(level,'walk 6 9; walk 14 7; use left; walk 4 5; walk 19 5; move right');
    expect(empty.state).toMatchObject({open:false,points:2,status:'playing'});
  });
});

describe('68 · the worker chooses a second face',()=>{
  const level=cave('68');
  it('cannot cross the first seam or snap any load from either accessible approach with the pit idle',()=>{
    const idle=stage(level,'walk 7 5; snap right; wait 130');
    expect(idle.terrainAt(8,5)).toBe('bedrock');
    expect(idle.state.mining!.excavated).toBe(0);
    const before=reach(idle);
    expect(before.has('3,2')).toBe(true);expect(before.has('6,2')).toBe(false);
    expect(before.has('9,5')).toBe(false);
    expect(before.has('17,4')).toBe(false);
    expect(idle.state.entities.filter(e=>canHarvest(idle,before,e))).toEqual([]);
    expect(idle.state.roots!.colonies[0].awakeAt).toBeUndefined();
    expect(idle.state.points).toBe(0);
  });
  it('the straight bore cannot reach the deep diamond, even from the far turning loop',()=>{
    const rush=stage(level,'use right; clear 8 5; wait 16; walk 10 10; walk 8 10; walk 13 10; snap right');
    expect(rush.terrainAt(14,10)).toBe('bedrock');
    const deep=rush.entityAt(15,10)!;
    expect(canHarvest(rush,reach(rush),deep)).toBe(false);
    expect(canHarvest(rush,reach(rush,{x:20,y:12}),deep)).toBe(false);
    expect(rush.state.points).toBe(2);
    const oldRush=new Simulation(level);
    for(const frame of solve(level).inputs.slice(12))oldRush.step(frame);
    expect(oldRush.state.points).toBeLessThan(level.quota);
    expect(oldRush.state.status).not.toBe('won');
  });
  it('sends the real worker to two different second bores and cuts off the old tunnel even when its hatches reopen',()=>{
    const diverted=trace(level,level.route),released=trace(level,ROOT_ALTERNATES_B['68'].upperReturn);
    expect(diverted.events.filter(e=>e.type==='bore').map(key)).toEqual(['8,5','14,10']);
    expect(diverted.events.filter(e=>e.type==='diamond').map(key)).toEqual(['15,10']);
    expect(diverted.s.terrainAt(16,5)).toBe('bedrock');
    expect(diverted.s.state.roots!.colonies[0].awakeAt).toBeUndefined();
    expect(diverted.steps.filter(p=>key(p)==='8,5')).toHaveLength(2);
    expect(released.events.filter(e=>e.type==='bore').map(key)).toEqual(['8,5','16,5']);
    expect(released.events.find(e=>e.type==='awaken')!.tick).toBe(released.events.find(e=>e.type==='bore'&&e.x===16)!.tick);
    expect(released.events.filter(e=>e.type==='diamond').map(key)).toEqual(['17,5']);
    expect(released.s.terrainAt(8,5)).toBe('crust');
    expect(released.steps.filter(p=>key(p)==='8,5')).toHaveLength(1);
    const reopen=stage(level,ROOT_ALTERNATES_B['68'].upperReturn.replace('; walk 5 2','; walk 13 2; use up'));
    expect(reopen.state.mechanisms!.gates.H1).toBe(true);
    expect(reach(reopen).has('3,2')).toBe(false);
  });
});

describe('69 · a single-cell passage',()=>{
  const level=cave('69');
  it('keeps the approach pipe blind and the right plug beyond the only crossing',()=>{
    const fresh=new Simulation(level);
    expect(fresh.terrainAt(9,8)).toBe('steel');
    for(const s of [fresh,stage(level,'walk 6 3; use right'),stage(level,'walk 6 3; use right; until 9 7 diamond')]){
      const west=reach(s,s.state.player,[tile(9,7)]);
      expect(west.has('8,7')).toBe(true);expect(west.has('10,7')).toBe(false);
      for(const y of [3,4,5,6])expect(west.has('9,'+y)).toBe(false);
      expect(s.state.entities.filter(e=>e.x>9&&canHarvest(s,west,e))).toEqual([]);
    }
    const side=stage(level,'walk 7 7; snap right; wait 13');
    expect(side.terrainAt(8,7)).toBe('root');
    expect(reach(side).has('10,7')).toBe(false);
  });
  it('overgrows either plug opened just before petrification, and permits the same pick stroke just afterwards',()=>{
    for(const x of [7,11]){
      const dir=x===7?'right':'left',plug=x===7?8:10;
      const base=stage(level,'walk 6 3; use right; walk 7 7');
      // Deliberately grant access to the far side to test the other plug.
      base.state.player.x=x;base.state.player.y=7;
      while(base.state.tick<64)base.step();
      const late=new Simulation(level);late.state=structuredClone(base.state);
      base.step({direction:dir,snap:true});base.step();
      expect(base.terrainAt(plug,7)).toBe('root');
      late.step();late.step();
      expect(late.entityAt(9,7)?.kind).toBe('diamond');
      late.step({direction:dir,snap:true});
      expect(late.terrainAt(plug,7)).toBe('empty');
    }
    expect(trace(level,level.route).s.state.points).toBe(7);
    expect(trace(level,ROOT_ALTERNATES_B['69'].fullSeam).s.state.points).toBe(9);
  });
});

describe('70 · the rock must stay over the finished bridge',()=>{
  const level=cave('70');
  const late='walk 11 7; until 8 11 diamond; walk 12 7; use right';
  const early='walk 11 7; walk 12 7; use right';
  const push='walk 6 7; move right; move right; move right; move right; move right';
  it('requires removal of the lid even to reach the eastern pump, and isolates the far side if the crossing is occupied',()=>{
    const fresh=new Simulation(level);
    const intact=reach(fresh,fresh.state.player,[tile(12,7)]);
    expect(intact.has('9,9')).toBe(false);
    expect(adjacent(tile(13,7)).filter(p=>intact.has(key(p)))).toEqual([]);
    expect(intact.has('13,4')).toBe(false);
    expect(fresh.state.entities.filter(e=>e.kind==='emerald')).toHaveLength(3);
    expect(level.quota).toBeGreaterThan(3);
    const built=stage(level,late);
    expect(canHarvest(built,reach(built),tile(8,11))).toBe(false);
    built.step();expect(built.entityAt(8,11)).toBeUndefined();
    const cut=reach(built,tile(9,9),[tile(11,7)]);
    expect(cut.has('6,7')).toBe(false);
    expect(adjacent(tile(3,7)).every(p=>!cut.has(key(p)))).toBe(true);
    const short=stage(level,late+'; '+push.slice(0,push.lastIndexOf(';')));
    expect(short.entityAt(11,7)?.kind).toBe('rock');
    expect(reach(short,short.state.player,[tile(11,7)]).has('9,9')).toBe(false);
  });
  it('parks on crust through the entire eastern harvest for either pump order',()=>{
    for(const [name,route] of Object.entries({main:level.route,...ROOT_ALTERNATES_B['70']})){
      const s=new Simulation(level),run=solve({...level,route});
      let parked=0,awake=0,fruit=0;
      for(const input of run.inputs){
        const events=s.step(input);
        if(events.some(e=>e.type==='push'&&e.x===11))parked=s.state.tick;
        if(events.some(e=>e.type==='awaken'&&e.x===12))awake=s.state.tick;
        if(events.some(e=>e.type==='diamond'&&e.x===12))fruit=s.state.tick;
        if(parked){
          expect(s.entityAt(12,7)).toMatchObject({kind:'rock',falling:false});
          expect(s.terrainAt(12,8)).toBe('crust');
        }
      }
      expect(parked<awake).toBe(name==='main');
      expect(parked).toBeLessThan(fruit);
      expect(s.state.points).toBe(name==='main'?5:6);
    }
  });
  it('drops a continuously pushed rock on release, even if a miner briefly supports it, and offers no lift from below',()=>{
    const s=stage(level,early+'; '+push);
    expect(s.entityAt(12,7)).toMatchObject({kind:'rock',falling:false});
    expect(s.terrainAt(12,8)).toBe('empty');
    // Grant a second position under the rock for the support counterfactual.
    const support=new Simulation(level);support.state=structuredClone(s.state);
    support.state.player={...support.state.player,x:12,y:8};
    support.step();expect(support.entityAt(12,7)?.kind).toBe('rock');
    support.step({direction:'left'});expect(support.entityAt(12,8)?.kind).toBe('rock');
    s.step();expect(s.entityAt(12,8)?.falling).toBe(true);
    for(let i=0;i<10;i++)s.step();
    expect(s.entityAt(12,11)?.kind).toBe('rock');
    // No push can lift a rock. Neither face of the catch pit leads uphill.
    expect(s.terrainAt(13,11)).toBe('wall');expect(s.terrainAt(12,12)).toBe('wall');
    expect(s.terrainAt(11,11)).toBe('crust');
    const abandoned=stage(level,early+'; '+push+'; walk 9 9; use down; walk 16 4; wait 150');
    expect(abandoned.entityAt(12,11)?.kind).toBe('rock');
    expect(['root','crust']).toContain(abandoned.terrainAt(11,7));
    expect(reach(abandoned).has('4,7')).toBe(false);
  });
  it('can merge the two unshielded cores and loses the home junction even from the mining side',()=>{
    const s=stage(level,early+'; walk 9 9; use down; walk 6 14; wait 110');
    expect(s.state.roots!.colonies.some(c=>c.cores.length===2)).toBe(true);
    expect(s.terrainAt(11,7)).toBe('root');
    expect(reach(s).has('4,7')).toBe(false);
    expect(s.entityAt(7,7)?.kind).toBe('rock');
    const noPlug=stage(level,late+'; walk 9 9; use down; walk 16 4; wait 130');
    expect(['root','crust']).toContain(noPlug.terrainAt(11,7));
    expect(reach(noPlug).has('4,7')).toBe(false);
  });
});
