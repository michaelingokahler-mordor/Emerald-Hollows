import {describe,expect,it} from 'vitest';
import {containedBeetles,containmentDone} from '../src/core/beetles';
import {Simulation,levelHash} from '../src/core/simulation';
import {DELTAS,isCrawler,type InputFrame,type LevelDefinition,type Point} from '../src/core/types';
import {LEVELS_V011} from '../src/levels';
import {reviseTwo} from '../src/revision-v012-two';
import {routesTwo} from '../tools/routes-v012-two';
import {solve} from '../tools/solution';

const original=(id:string)=>LEVELS_V011.find(l=>l.id===id)!;
const cave=(id:string)=>reviseTwo(original(id));
const key=(p:Point)=>`${p.x},${p.y}`;
const cardinal=Object.values(DELTAS);

// Grant free mining, all ore and harmless patrols. A named obstruction can
// therefore prove disconnection even against freer movement than in the game.
function reach(s:Simulation,from:Point=s.state.player,blocked:string[]=[]){
  const queue=[from],seen=new Set([key(from)]);
  for(let i=0;i<queue.length;i++)for(const d of cardinal){
    const p={x:queue[i].x+d.x,y:queue[i].y+d.y},k=key(p);
    if(seen.has(k)||blocked.includes(k)||!['exit','earth','empty'].includes(s.terrainAt(p.x,p.y)))continue;
    seen.add(k);queue.push(p);
  }
  return seen;
}
function grantGates(s:Simulation,except:string[]=[]){
  for(const g of s.level.mechanisms!.gates)s.state.terrain[g.y][g.x]=except.includes(g.id)?'wall':'empty';
}
const proofs=new Map<string,InputFrame[]>();
function inputs(id:string,name='main'){
  const k=id+'-'+name;
  if(!proofs.has(k)){
    const l=cave(id),route=name==='main'?l.route:routesTwo[id][name];
    proofs.set(k,solve({...l,route}).inputs);
  }
  return proofs.get(k)!;
}
function trace(id:string,name='main',omit?:(s:Simulation,f:InputFrame)=>boolean){
  const l=cave(id),sim=new Simulation(l);
  const events:Array<{type:string;x:number;y:number;tick:number;points:number}>=[];
  const beetleSteps=new Set<string>();
  const lowerPatrolIds=new Set<number>();
  const captures:number[]=[];
  let wasCaught=false;
  for(const f of inputs(id,name)){
    for(const e of sim.step(omit?.(sim,f)?{}:f))events.push({...e,tick:sim.state.tick,points:sim.state.points});
    for(const e of sim.state.entities.filter(e=>isCrawler(e.kind))){
      beetleSteps.add(key(e));
      if(e.x===20&&e.y===16)lowerPatrolIds.add(e.id);
    }
    if(sim.state.objectiveDone&&!wasCaught)captures.push(sim.state.tick);
    wasCaught=!!sim.state.objectiveDone;
  }
  return {sim,events,beetleSteps,lowerPatrolIds,captures};
}
function aimingAt(s:Simulation,f:InputFrame,x:number,y:number){
  const d=f.direction&&DELTAS[f.direction];
  return !!d&&s.state.player.x+d.x===x&&s.state.player.y+d.y===y;
}
function denySwitch(id:string,lever:string){
  const at=cave(id).mechanisms!.levers.find(l=>l.id===lever)!;
  return trace(id,'main',(s,f)=>!!f.snap&&aimingAt(s,f,at.x,at.y)).sim;
}
function staticOre(l:LevelDefinition){
  return [...l.map.join('')].reduce((n,t)=>n+(t==='M'?1:t==='D'?3:0),0);
}
describe('chapter II campaign revision',{timeout:45_000},()=>{
  for(const id of ['11','14','18'])it(`${id} retains its competitive map`,()=>{
    expect(levelHash(cave(id))).toBe(levelHash(original(id)));
  });
  for(const id of ['12','13','15','16','17','19','20'])it(`${id} has a timed solution at offsets 0, 1, 2 and 7`,()=>{
    const l=cave(id);
    expect(levelHash(l)).not.toBe(levelHash(original(id)));
    for(const wait of [0,1,2,7]){
      const s=solve(l,wait);
      if(wait===0)proofs.set(id+'-main',s.inputs);
      expect(s.state.status).toBe('won');
      expect(s.state.tick).toBeLessThan(l.timeSeconds*10);
    }
  });
  it('11 frames both opposed gates at the actual operating position',()=>{
    const l=cave('11'),v=l.lookouts![0];
    expect(v.at).toEqual({x:5,y:8});
    for(const g of l.mechanisms!.gates)expect(g.x>=v.room.x&&g.x<v.room.x+v.room.width&&g.y>=v.room.y&&g.y<v.room.y+v.room.height).toBe(true);
    const s=new Simulation(l);expect(reach(s).has('17,8')).toBe(false);
    expect(denySwitch('11','A-lever').state.status).not.toBe('won');
  });
  it('12 lets a missed crossing pass in the bay and requires both track intersections',()=>{
    const l=cave('12'),s=solve({...l,route:'walk 14 5; wait 250'},0,false);
    expect(s.state.status).toBe('playing');
    expect(s.state.entities.filter(e=>isCrawler(e.kind))).toHaveLength(2);
    expect(reach(s).has('28,7')).toBe(false);
    grantGates(s);
    for(const cross of ['18,7','22,7'])expect(reach(s,s.state.player,[cross]).has('34,24')).toBe(false);
    const resumed=solve({...l,route:l.route.replace('use right','wait 60; use right')});
    expect(resumed.state.status).toBe('won');
    for(const phase of [0,1,2,7])expect(solve({...l,route:routesTwo['12'].eastFirst},phase).state.status).toBe('won');
    expect(denySwitch('12','F-lever').state.status).not.toBe('won');
  });
  it('13 isolates the first feed until A and has both controls protected from the track',()=>{
    const l=cave('13'),s=new Simulation(l);
    expect(reach(s,{x:13,y:9}).has('15,9')).toBe(false);
    grantGates(s);
    expect(reach(s,{x:13,y:9}).has('15,9')).toBe(true);
    const safe=solve({...l,route:'walk 11 8; use left; wait 250'},0,false);
    expect(safe.state.status).toBe('playing');
    expect(safe.state.mechanisms!.fusions).toBe(1);
    for(const lever of ['A-lever','S-lever']){
      const no=denySwitch('13',lever);
      expect(no.state.mechanisms!.transmuted).toBe(0);
      expect(no.state.status).not.toBe('won');
    }
  });
  it('15 physically orders A, B and C, both rock jobs, and the two mouths of the new gallery',()=>{
    const l=cave('15'),s=new Simulation(l);
    for(const [gates,target] of [[['A','B','BE','BW'],'28,3'],[['B'],'29,29'],[['C'],'13,35'],[['BW','BE'],'14,1']] as const){
      grantGates(s,[...gates]); expect(reach(s).has(target)).toBe(false);
      grantGates(s); expect(reach(s).has(target)).toBe(true);
    }
    // The second B-controlled mouth cannot be used to approach the controls
    // backwards. Model the entire actual B circuit in its initial state.
    grantGates(s,['A','B','BW','BE']);
    expect(reach(s).has('28,3')).toBe(false);
    grantGates(s,['B','BW','BE']);
    expect(reach(s,s.state.player,['35,11']).has('44,5')).toBe(false);
    expect(reach(s,s.state.player,['23,8']).has('28,3')).toBe(false);
    const run=trace('15'),switches=run.events.filter(e=>e.type==='switch');
    expect(switches.map(key)).toEqual(['8,7','44,4','28,2','29,28']);
    const high=run.events.filter(e=>e.type==='emerald'&&e.y===1);
    expect(high).toHaveLength(4);
    expect(high.every(e=>e.tick>switches[2].tick&&e.tick<switches[3].tick)).toBe(true);
    for(const lever of ['S-lever','A-control','B-control','C-control'])expect(denySwitch('15',lever).state.status).not.toBe('won');
    run.sim.state.entities=run.sim.state.entities.filter(e=>!isCrawler(e.kind));
    expect(containmentDone(l,run.sim.state)).toBe(false);
  });
  it('16 cannot gain patrol access from the service gallery or pocket by digging straight through',()=>{
    const l=cave('16'),s=new Simulation(l);
    grantGates(s);
    // Even an entirely excavated cave needs one of these two connections.
    const bypass=reach(s,{x:21,y:10},['14,10','30,11']);
    for(const dest of ['4,10','13,7','2,20'])expect(bypass.has(dest)).toBe(false);
    for(const skip of ['14,10','30,11']){
      expect(reach(s,{x:21,y:10},[skip]).has('4,10')).toBe(true);
    }
    const idle=solve({...l,route:'walk 12 7; use up; harvest 4 19 22 3; wait 120'},0,false);
    expect(idle.state.points).toBe(l.quota);
    expect(idle.state.open).toBe(false);
    expect(containmentDone(l,idle.state)).toBe(false);
    expect(idle.state.entities.filter(e=>isCrawler(e.kind))).toHaveLength(2);
    // After sealing the pen, even granting all diggable earth leaves a full
    // steel cell between the service routes and each snap position at the niche.
    for(const x of [26,28,30])for(const d of [...cardinal,{x:0,y:0}]){
      expect(reach(idle).has(key({x:x+d.x,y:7+d.y}))).toBe(false);
    }
  });
  it('16 carves different tracks, carries both beetles on the long U and takes the pocket before closing',()=>{
    const quick=trace('16'),long=trace('16','long');
    for(const run of [quick,long]){
      expect(run.sim.state.status).toBe('won');
      expect(containedBeetles(run.sim.level,run.sim.state)).toHaveLength(2);
    }
    const dug=(run:typeof quick)=>run.events.filter(e=>e.type==='dig').map(key);
    expect(dug(quick)).toContain('14,10'); expect(dug(quick)).not.toContain('30,11');
    expect(dug(long)).toContain('30,11'); expect(dug(long)).not.toContain('14,10');
    for(const x of [13,20,29]){
      expect(quick.beetleSteps.has(x+',16')).toBe(false);
      expect(long.beetleSteps.has(x+',16')).toBe(true);
    }
    expect(long.lowerPatrolIds.size).toBe(2);
    expect(quick.captures[0]).toBeLessThan(long.captures[0]);
    expect(quick.events.filter(e=>e.type==='diamond').every(e=>e.y===20&&e.tick>quick.captures[0])).toBe(true);
    expect(long.events.filter(e=>e.type==='diamond').every(e=>e.y===7&&e.tick<long.captures[0])).toBe(true);
    const observed=new Simulation(long.sim.level);
    let diverted=false;
    for(const f of inputs('16','long')){
      const step=observed.step(f);
      if(step.some(e=>e.type==='diamond')){expect(diverted).toBe(true);break;}
      if(observed.state.entities.some(e=>isCrawler(e.kind)&&e.y===16))diverted=true;
    }
    for(const phase of [1,2,7])expect(solve({...long.sim.level,route:routesTwo['16'].long},phase).state.status).toBe('won');
    const retry=trace('16','reopen');
    expect(retry.events.filter(e=>e.type==='switch'&&e.y===6)).toHaveLength(3);
    expect(retry.sim.state.status).toBe('won');
    // Both captives keep moving for two minutes in separate compartments,
    // including across several colour changes while the player is still out.
    const sealed=new Simulation(long.sim.level,true);
    for(const f of inputs('16','long')){sealed.step(f);if(sealed.state.objectiveDone)break;}
    for(let i=0;i<1200;i++)sealed.step();
    expect(sealed.state.status).toBe('playing');
    expect(containedBeetles(sealed.level,sealed.state)).toHaveLength(2);
    const captives=containedBeetles(long.sim.level,long.sim.state);
    long.sim.state.entities=long.sim.state.entities.filter(e=>e.id!==captives[0].id);
    expect(containmentDone(long.sim.level,long.sim.state)).toBe(false);
  });
  it('17 can reopen A after an unsuccessful return push and finish on its third lever pull',()=>{
    const l=cave('17'),attempt=routesTwo['17'].recovery.split('; walk 35 18; use up');
    const blocked=solve({...l,route:attempt.slice(0,2).join('; walk 35 18; use up')},0,false);
    expect(blocked.entityAt(18,12)?.kind).toBe('rock');
    expect(blocked.terrainAt(17,12)).toBe('earth');
    expect(reach(blocked,blocked.state.player,['18,12']).has('3,5')).toBe(false);
    const retry=trace('17','recovery');
    expect(retry.events.filter(e=>e.type==='switch')).toHaveLength(3);
    expect(retry.events.filter(e=>e.type==='push').map(key)).toEqual(['18,12']);
    expect(retry.sim.state.status).toBe('won');
    expect(denySwitch('17','AB').state.status).not.toBe('won');
  });
  it('19 physically isolates each release, collects ore while preparing both, and requires the only fusion diamond',()=>{
    const l=cave('19'),s=new Simulation(l);
    expect(staticOre(l)).toBe(38);expect(l.quota).toBe(41);
    for(const lock of ['L','R']){
      grantGates(s,[lock]);expect(reach(s,{x:9,y:10}).has('19,10')).toBe(false);
    }
    grantGates(s);expect(reach(s,{x:9,y:10}).has('19,10')).toBe(true);
    const done=trace('19'),controls=done.events.filter(e=>e.type==='switch');
    expect(controls[0].points).toBeGreaterThan(0);
    expect(controls[1].points).toBe(38);
    expect(done.sim.state.mechanisms).toMatchObject({fusions:1,transmuted:1,released:0});
    expect(done.sim.state.points).toBe(41);
    const diamond=done.events.filter(e=>e.type==='diamond').at(-1)!;
    expect(done.sim.state.tick-diamond.tick).toBeLessThan(20);
    for(const lever of ['left','right']){
      const no=denySwitch('19',lever);
      expect(no.state.mechanisms!.fusions).toBe(0);expect(no.state.open).toBe(false);
    }
    const early=solve({...l,route:'walk 13 7; snap right; wait 20'},0,false);
    expect(early.entityAt(14,10)?.kind).toBe('rock');
    expect(early.state.mechanisms!.transmuted).toBe(0);
    expect(l.mechanisms!.dispensers).toHaveLength(0);
  });
  it('20 uses a single projectile as a later physical obstruction to the eastern circuit',()=>{
    const l=cave('20'),done=trace('20'),hit=done.events.find(e=>e.type==='crush')!;
    const push=done.events.find(e=>e.type==='push')!;
    expect(key(hit)).toBe('26,10');expect(key(push)).toBe(key(hit));expect(push.tick).toBeGreaterThan(hit.tick);
    expect(new Simulation(l).state.entities.filter(e=>e.kind==='rock')).toHaveLength(1);
    const blocked=solve({...l,route:l.route.split('; move right')[0]},0,false);
    const east=reach(blocked,blocked.state.player,['26,10']);
    expect(east.has('42,16')).toBe(false);
    expect(reach(blocked).has('42,16')).toBe(true);
    for(const lever of ['drop','return'])expect(denySwitch('20',lever).state.status).not.toBe('won');
  });
});
