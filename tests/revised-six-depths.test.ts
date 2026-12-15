import {describe,expect,it} from 'vitest';
import {DEPTH_ALTERNATES,DEPTH_CAVES} from '../src/revised-six-depths';
import {Simulation,runReplay} from '../src/core/simulation';
import {portalTarget} from '../src/core/passages';
import {DELTAS,type GameEvent,type LevelDefinition} from '../src/core/types';
import {solve} from '../tools/solution';

const [landing,seams,plug]=DEPTH_CAVES;
const stage=(level:LevelDefinition,route:string)=>solve({...level,route},0,false);
function before(route:string,command:string){
  const at=route.indexOf('; '+command);
  if(at<0)throw Error('Missing stage '+command);
  return route.slice(0,at);
}
function budget(sim:Simulation){
  return sim.state.points+sim.state.entities.reduce((sum,e)=>sum+(e.kind==='diamond'?3:e.kind==='emerald'?1:0),0);
}
function trace(level:LevelDefinition,route=level.route){
  const result=solve({...level,route}),sim=new Simulation(level);
  const events:Array<GameEvent & {tick:number}>=[];
  for(const input of result.inputs)for(const e of sim.step(input))events.push({...e,tick:sim.state.tick});
  return events;
}
// Structural overestimate: all movable actors except the named obstacles can
// be removed, every visible ore can be collected, and an exit counts as open.
function region(sim:Simulation,obstacles:string[]){
  const blocked=new Set(obstacles),seen=new Set<string>(),queue=[sim.state.player];
  const open=(x:number,y:number)=>!blocked.has(x+','+y)&&['empty','earth','exit'].includes(sim.terrainAt(x,y));
  seen.add(queue[0].x+','+queue[0].y);
  for(let n=0;n<queue.length;n++)for(const d of Object.values(DELTAS)){
    const x=queue[n].x+d.x,y=queue[n].y+d.y;
    if(!open(x,y))continue;
    const dest=portalTarget(sim.level,x,y)??{x,y},key=dest.x+','+dest.y;
    if(open(dest.x,dest.y)&&!seen.has(key)){seen.add(key);queue.push({...dest,direction:'down'});}
  }
  return seen;
}

describe('new depth routes',()=>{
  for(const level of DEPTH_CAVES)for(const [name,route] of Object.entries({main:level.route,...DEPTH_ALTERNATES[level.id]})){
    it(level.id+' '+name+' wins without practice from six opening phases and survives replay',()=>{
      for(let offset=0;offset<6;offset++){
        const sim=solve({...level,route},offset);
        expect(sim.state).toMatchObject({status:'won',practice:false});
        expect(runReplay(level,sim.exportReplay()).state).toEqual(sim.state);
      }
    },60000);
  }
});

describe('58: the blocked landing and the exclusive mine concession',()=>{
  it('physically separates both faces of H1 after a premature collapse; a single recovery push still seals the turn',()=>{
    const early=before(DEPTH_ALTERNATES['58'].detour,'walk 12 3');
    const sim=stage(landing,early+'; until 10 8 rock');
    const first=sim.entityAt(10,8)!,second=sim.entityAt(13,3)!;
    expect(first.kind).toBe('rock');
    const frozen=region(sim,['10,8','13,3']);
    for(const point of ['11,8','17,5','19,5','22,9','38,9'])expect(frozen.has(point)).toBe(false);
    const once=stage(landing,early+'; walk 12 3; move right');
    expect(once.entityAt(14,3)?.id).toBe(second.id);
    expect(region(once,['10,8','14,3']).has('17,5')).toBe(false);
    const repaired=stage(landing,before(DEPTH_ALTERNATES['58'].detour,'until 10 8 rock'));
    expect(repaired.entityAt(15,6)?.id).toBe(second.id);
    expect(repaired.state.mechanisms?.gates.BACK).toBe(true);
    expect(region(repaired,['10,8']).has('11,8')).toBe(true);
    expect(region(repaired,['10,8']).has('22,9')).toBe(false);
  });
  it('preflight leaves the recovery rock alone and each sun door spends the only key',()=>{
    for(const [route,door] of [[landing.route,'CROWN'],[DEPTH_ALTERNATES['58'].detour,'SUMP']] as const){
      const ended=solve({...landing,route}),events=trace(landing,route);
      expect(ended.state.passages?.doors).toEqual([door]);
      expect(ended.state.passages?.inventory.sun).toBe(0);
      expect(ended.state.points).toBe(landing.quota);
      expect(ended.state.entities.filter(e=>e.kind==='diamond'||e.kind==='emerald')).toHaveLength(3);
      expect(events.filter(e=>e.type==='push'&&e.x===10&&e.y===8)).toHaveLength(1);
      expect(events.filter(e=>e.type==='push'&&e.y===3)).toHaveLength(door==='CROWN'?0:2);
      expect(ended.state.hydrology?.opened).toBe(door==='SUMP');
      const support=events.find(e=>e.type==='emerald'&&e.x===10)!.tick;
      const back=events.find(e=>e.type==='switch'&&e.x===18)!.tick;
      expect(back<support).toBe(door==='CROWN');
    }
    const blocked=stage(landing,before(landing.route,'walk 20 5')+'; walk 22 3; snap left; until 21 5 rock; walk 22 5; move left');
    expect(blocked.entityAt(20,5)?.kind).toBe('rock');
    expect(blocked.terrainAt(20,6)).toBe('earth');
    expect(region(blocked,['20,5']).has('19,5')).toBe(false);
  });
});

describe('59: the shared spill lip and eastern receiving pocket',()=>{
  it('crossing the western toe changes what an unattended release at the middle support costs',()=>{
    const intact=stage(seams,'walk 3 6; walk 8 6; snap right; wait 12');
    expect(intact.terrainAt(8,9)).toBe('earth');
    expect(budget(intact)).toBe(seams.quota);
    const cut='walk 6 6; snap right; snap right; snap right; walk 8 9; walk 7 9; walk 7 6; walk 8 6; snap right';
    const abandoned=stage(seams,cut+'; wait 12'),caught=stage(seams,cut+'; snap right; snap right');
    expect(abandoned.terrainAt(8,9)).toBe('empty');
    expect(budget(abandoned)).toBe(seams.quota-6);
    expect(budget(caught)).toBe(seams.quota);
  });
  it('the eastern crown cannot be approached from above or below with O closed',()=>{
    const initial=new Simulation(seams);
    // The cheeks pin the roof rock until O releases its intact stack.
    expect(initial.entityAt(20,3)?.kind).toBe('rock');
    for(const x of [19,21])expect(initial.terrainAt(x,3)).toBe('wall');
    const area=region(initial,['20,3']);
    for(const y of [4,5])for(const d of Object.values(DELTAS))
      expect(area.has((20+d.x)+','+(y+d.y))).toBe(false);
    expect(initial.terrainAt(20,7)).toBe('water');
    expect(budget(initial)-4).toBeLessThan(seams.quota);
    const closed=stage(seams,'walk 3 12; walk 24 12; walk 25 6; walk 21 6; snap left; wait 20');
    expect(closed.entityAt(20,5)?.kind).toBe('diamond');
    expect(closed.state.mechanisms!.gates.EAST).toBe(false);
  });
  it('opening the eastern acid side loses ore, but the prepared dry pocket and a direct catch both conserve the full seam',()=>{
    const damaged=stage(seams,'walk 3 12; walk 24 12; walk 24 9; walk 19 9; walk 21 9; snap up; walk 25 9; walk 21 6; use up; walk 25 6; wait 12');
    expect(budget(damaged)).toBeLessThan(seams.quota);
    const pocket=trace(seams),direct=trace(seams,DEPTH_ALTERNATES['59'].sideCatch);
    const harvested=(events:GameEvent[],x:number,y:number)=>events.filter(e=>(e.type==='diamond'||e.type==='emerald')&&e.x===x&&e.y===y);
    expect(harvested(pocket,21,9)).toHaveLength(2);
    expect(harvested(direct,20,6)).toHaveLength(2);
    expect(harvested(direct,21,9)).toHaveLength(0);
    for(const route of [seams.route,...Object.values(DEPTH_ALTERNATES['59'])]){
      const done=solve({...seams,route});
      expect(done.state.entities.filter(e=>e.kind!=='rock')).toHaveLength(0);
    }
    const lower=trace(seams,DEPTH_ALTERNATES['59'].lowerFirst);
    const center=lower.find(e=>e.type==='diamond'&&e.x===9&&e.y===4)!;
    expect(center.tick).toBeGreaterThan(lower.find(e=>e.type==='emerald'&&e.x===21&&e.y===9)!.tick);
    expect(lower.find(e=>e.type==='dig'&&e.x===9&&e.y===6)?.tick??Infinity).toBeGreaterThan(center.tick);
  });
});

describe('60: two shipments, one transported plug',()=>{
  const id=new Simulation(plug).entityAt(7,8)!.id;
  it('seals V2 even after granting all other gates, water drainage and excavation',()=>{
    const s=new Simulation(plug);
    for(const g of plug.mechanisms!.gates)if(g.id!=='SEAM2')s.state.terrain[g.y][g.x]='empty';
    for(const row of s.state.terrain)for(let x=0;x<row.length;x++)if(row[x]==='water')row[x]='empty';
    const area=region(s,[]);
    for(const y of [11,12])for(const d of Object.values(DELTAS))
      expect(area.has((19+d.x)+','+(y+d.y))).toBe(false);
    expect(area.has('19,9')).toBe(true);
    expect(budget(s)-4).toBeLessThan(plug.quota);
    for(const route of [plug.route,DEPTH_ALTERNATES['60'].earlyDrain]){
      const done=solve({...plug,route}),noReserve=new Simulation(plug);
      for(const input of done.inputs){
        const {x,y}=noReserve.state.player;
        noReserve.step(x===24&&y===13&&input.snap&&input.direction==='right'?{}:input);
      }
      expect(noReserve.state.status).not.toBe('won');
      expect(noReserve.state.points).toBeLessThanOrEqual(plug.quota-4);
    }
  });
  it('draining early connects the sizing controls to V2 before the second release',()=>{
    for(const [route,shortcut] of [[plug.route,false],[DEPTH_ALTERNATES['60'].earlyDrain,true]] as const){
      const s=new Simulation(plug);let crossed=false;
      for(const input of solve({...plug,route}).inputs){
        s.step(input);
        if(s.state.mechanisms!.levers.V2)break;
        if(s.state.player.x===23&&s.state.player.y===14)crossed=true;
      }
      expect(crossed).toBe(shortcut);
    }
  });
  it('loses the lead stone of either shipment in acid when released before the plug reaches its lip',()=>{
    for(const [route,x,y] of [['walk 6 4; use right; wait 16',10,7],['walk 9 15; use right; wait 16',16,17]] as const){
      const failed=stage(plug,route);
      expect(failed.terrainAt(x,y)).toBe('acid');
      expect(budget(failed)).toBe(plug.quota-3);
      expect(failed.state.open).toBe(false);
    }
    const early=stage(plug,before(plug.route,'walk 12 7; snap left; snap left')+'; walk 4 12; use up; wait 20');
    expect(budget(early)).toBeLessThan(plug.quota);
  });
  it('the waiting lead diamonds lock the reserve, sizing and transfer switches before either delivery; neither lead can be mined through a neighbouring wall',()=>{
    for(const [x,y,attempts] of [
      [11,5,['walk 14 7; use up','walk 17 3; use right','walk 4 12; use up']],
      [17,14,['walk 21 14; use up','walk 24 13; use right','walk 24 15; use right']],
    ] as const){
      const initial=stage(plug,'wait 10');
      expect(initial.entityAt(x,y)?.kind).toBe('diamond');
      const reachable=region(initial,[]);
      for(const d of Object.values(DELTAS))expect(reachable.has((x+d.x)+','+(y+d.y))).toBe(false);
      for(const attempt of attempts){
        const blocked=stage(plug,attempt);
        expect(Object.values(blocked.state.mechanisms!.levers)).not.toContain(true);
        expect(blocked.entityAt(x,y)?.kind).toBe('diamond');
      }
    }
  });
  it('occupied lips interlock the reserve gates, the sizing rocks block premature pushes, and both reserves physically rest on the same rock',()=>{
    for(const [cut,earlyControl,gate,x,y,release,collect] of [
      ['walk 14 7; use up','walk 17 3; use right','SEAM1',10,8,'walk 17 3; use right','walk 12 7; snap left; snap left'],
      ['walk 21 14; use up','walk 24 13; use right','SEAM2',16,18,'walk 24 13; use right','walk 18 16; snap left; walk 17 16; snap down; snap down'],
    ] as const){
      const prefix=before(plug.route,cut),interlocked=stage(plug,prefix+'; '+earlyControl);
      expect(interlocked.state.mechanisms?.gates[gate]).toBe(false);
      expect(interlocked.entityAt(x,y)?.id).toBe(id);
      const shoved=stage(plug,prefix+'; walk '+(x-1)+' '+y+'; move right');
      expect(shoved.entityAt(x,y)?.id).toBe(id);
      expect(shoved.entityAt(x+1,y)?.kind).toBe('rock');
      const active=stage(plug,before(plug.route,collect)+'; wait 12');
      expect(active.state.mechanisms?.gates[gate]).toBe(true);
      expect(active.entityAt(x+1,y)?.id).toBe(id);
      expect(['emerald','diamond']).toContain(active.entityAt(x+1,y-1)?.kind);
      expect(plug.route.includes(release)).toBe(true);
    }
  });
  it('uncleared earth stops the transport push and a flooded pushing side cuts off the final disposal',()=>{
    const blocked=stage(plug,before(plug.route,'walk 13 11; snap down')+'; walk 17 7; walk 18 10; walk 12 10; walk 12 11; walk 10 11; walk 10 10; walk 3 10; walk 4 12; use up; walk 9 12; until 10 12 rock; move right; move right; move right');
    expect(blocked.terrainAt(13,12)).toBe('earth');
    expect(blocked.entityAt(12,12)?.id).toBe(id);
    const lowered=stage(plug,before(plug.route,'walk 3 19; use left')+'; until 16 23 rock');
    expect(lowered.entityAt(16,23)?.id).toBe(id);
    expect(lowered.state.points).toBe(plug.quota);
    for(const point of ['17,23','14,23'])expect(region(lowered,['16,23']).has(point)).toBe(false);
    for(const route of [plug.route,DEPTH_ALTERNATES['60'].earlyDrain]){
      const sim=solve({...plug,route});
      expect(sim.state.entities.some(e=>e.id===id)).toBe(false);
      expect(sim.state.entities.filter(e=>e.kind==='rock')).toHaveLength(4);
      expect(trace(plug,route).some(e=>e.type==='impact'&&e.x===15&&e.y===24)).toBe(true);
    }
  });
});
