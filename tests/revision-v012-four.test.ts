import {describe, expect, it} from 'vitest';
import {LEVELS} from '../src/levels';
import {Simulation} from '../src/core/simulation';
import {solve} from '../tools/solution';
import {DELTAS,isCrawler,type LevelDefinition} from '../src/core/types';
import {portalTarget} from '../src/core/passages';
import {containmentDone} from '../src/core/beetles';
import {routesFour} from '../tools/routes-v012-four';

const cave=(id:string)=>LEVELS.find(l=>l.id===id)!;
// Deliberately grant free passage through loose rock, ore, earth and enemies.
// Only fixed terrain and current device states can disprove a bypass here.
function reachable(s:Simulation,grant:string[]=[]){
  const queue=[{x:s.state.player.x,y:s.state.player.y}],seen=new Set([queue[0].x+','+queue[0].y]);
  for(let i=0;i<queue.length;i++)for(const d of Object.values(DELTAS)){
    const x=queue[i].x+d.x,y=queue[i].y+d.y;
    if(!['earth','empty','exit',...grant].includes(s.terrainAt(x,y)))continue;
    const p=portalTarget(s.level,x,y)??{x,y},key=p.x+','+p.y;
    if(!seen.has(key)){seen.add(key);queue.push(p);}
  }
  return seen;
}
function replayWithout(level:LevelDefinition,omit:(s:Simulation,x:number,y:number,snap:boolean)=>boolean){
  const inputs=solve(level).inputs,sim=new Simulation(level);
  for(const f of inputs){
    const d=f.direction&&DELTAS[f.direction],{x,y}=sim.state.player;
    sim.step(d&&omit(sim,x+d.x,y+d.y,!!f.snap)?{}:f);
  }
  return sim;
}

describe('the last chapter gives the worker and the freight distinct jobs',()=>{
  for(const id of ['31','32','33','37'])it(id+' ends through its own mechanism',()=>{
    const level=LEVELS.find(l=>l.id===id)!;
    expect(level.keyCarriers??[]).toHaveLength(0);
    expect(level.passages?.doors??[]).toHaveLength(0);
    expect(solve(level).state.status).toBe('won');
  });
  it('32 shows the exit from the start and the only worker is finite',()=>{
    const s=new Simulation(LEVELS[31]);
    const y=s.level.map.findIndex(row=>row.includes('E'));
    expect(Math.abs(s.state.player.y-y)+Math.abs(s.state.player.x-s.level.map[y].indexOf('E'))).toBeLessThanOrEqual(3);
    expect(s.level.mining!.pits[0].stock).toBe(1);
  });
  it('38 spends its only key at the transfer that also releases the cargo',()=>{
    const level=LEVELS[37],doors=level.passages!.doors;
    const control=level.mechanisms!.levers.find(l=>l.id==='stop1')!;
    const sun=doors.find(d=>d.seal==='sun')!;
    expect(Math.abs(sun.x-control.x)+Math.abs(sun.y-control.y)).toBe(1);
    expect(doors).toHaveLength(1);
    expect(control.gates).toEqual(expect.arrayContaining(['PARK','FALL','BAY']));
  });
  for(const id of ['31','32'])it(id+' cannot reach the exit with unmined bedrock, even with all gates open and the quota fulfilled',()=>{
    const l=cave(id),s=new Simulation(l);
    for(const g of l.mechanisms!.gates)s.state.terrain[g.y][g.x]='empty';
    const y=l.map.findIndex(row=>row.includes('E')),exit=l.map[y].indexOf('E')+','+y;
    s.state.points=l.quota;
    expect(reachable(s).has(exit)).toBe(false);
    expect(reachable(s,['bedrock']).has(exit)).toBe(true);
    const v=l.mechanisms!.levers[0];
    if(v)expect(replayWithout(l,(_s,x,y,snap)=>snap&&x===v.x&&y===v.y).state.status).not.toBe('won');
  });
  it('31 permits extended observation before releasing the worker',()=>{
    const s=new Simulation(cave('31'));
    for(let i=0;i<100;i++)s.step();
    expect(s.state.beetles!.explosions).toBe(0);
    expect(s.state.mining!.excavated).toBe(0);
    expect(s.state.entities.filter(e=>isCrawler(e.kind))).toHaveLength(1);
  });
  it('32 makes the prepared recess usable and the eastern bend offers a second passage',()=>{
    const l=cave('32');
    for(const [route,usesBay] of [[l.route,true],[routesFour['32'].bend,false]] as const){
      for(const delay of [0,3,9]){
        const s=solve({...l,route},delay),trace=new Simulation(l);let inBay=false,throughSeam=false;
        for(const f of s.inputs){trace.step(f);const {x,y}=trace.state.player;inBay||=x===17&&y===5;throughSeam||=x===10&&y===4;}
        expect([inBay,throughSeam]).toEqual([usesBay,true]);
        expect(s.state.mining!.pits.P.spawned).toBe(1);
      }
    }
  });
  it('33 needs remote shutdown, and mining west first allows a second worker into the mine',()=>{
    const l=cave('33'),lever=l.mechanisms!.levers[0];
    const initial=new Simulation(l);expect(reachable(initial,['bedrock']).has('3,3')).toBe(false);
    expect(replayWithout(l,(_s,x,y,snap)=>snap&&x===lever.x&&y===lever.y).state.status).not.toBe('won');
    for(const [route,workers] of [[l.route,1],[routesFour['33'].western,2]] as const){
      for(const delay of [0,3,9]){
        const done=solve({...l,route},delay);expect(done.state.mining!.pits.P).toMatchObject({active:false,spawned:workers});
        expect(done.state.entities.filter(e=>e.originPit==='P'&&isCrawler(e.kind))).toHaveLength(workers);
        const s=new Simulation(l);let crossed=false;
        for(const frame of done.inputs){s.step(frame);crossed||=s.playerAt(18,23);}
        expect(crossed).toBe(true);
      }
    }
  });
  it('32 permits waiting at the start, but early loss of the finite worker leaves solid bedrock',()=>{
    const l=cave('32'),done=solve({...l,route:routesFour['32'].waitFirst}),s=new Simulation(l);
    expect(done.inputs.slice(0,30).every(f=>!f.direction)).toBe(true);
    while(!s.state.mining!.pits.P.spawned)s.step();
    s.state.entities=s.state.entities.filter(e=>!e.originPit);
    done.inputs.forEach(f=>s.step(f));
    expect(s.state.mining!.excavated).toBe(0);
    expect(s.state.mining!.pits.P.spawned).toBe(1);
    expect(reachable(s).has('4,4')).toBe(false);
    expect(s.state.status).not.toBe('won');
  });
  it('37 requires a continuously transported barrier, a living captive and ORE on the path back',()=>{
    const l=cave('37'),s=new Simulation(l);
    expect(reachable(s).has('23,10')).toBe(false);
    const noPush=replayWithout(l,(s,x,y,snap)=>!snap&&s.entityAt(x,y)?.kind==='rock');
    expect(noPush.state.status).not.toBe('won');
    const elsewhere=s.state.entities.filter(e=>e.x!==16||e.y!==10).reduce((n,e)=>n+(e.kind==='diamond'?3:e.kind==='emerald'?1:0),0);
    expect(elsewhere).toBeLessThan(l.quota);
    expect(()=>solve({...l,route:'walk 10 10; use up; quota 3 5 37 23; walk 23 10'})).toThrow();
    const skipPen=replayWithout(l,(_s,x,y,snap)=>snap&&x===10&&y===9);
    expect(skipPen.state.status).not.toBe('won');
    const solution=solve(l),stopped=new Simulation(l);
    for(const f of solution.inputs){if(stopped.playerAt(12,10)&&f.direction==='right')stopped.step({});stopped.step(f);}
    expect(stopped.state.status).not.toBe('won');
    expect(solution.entityAt(16,10)?.kind).toBe('rock');
    expect(containmentDone(l,solution.state)).toBe(true);
    solution.state.entities=solution.state.entities.filter(e=>!isCrawler(e.kind));
    expect(containmentDone(l,solution.state)).toBe(false);
  });
  it('38 requires both seams, the sun handover and RET2 even if loose objects disappear',()=>{
    const l=cave('38'),s=new Simulation(l);
    expect(reachable(s).has('38,9')).toBe(false);
    for(let x=16;x<=25;x++)s.state.terrain[12][x]='empty';
    expect(reachable(s).has('38,9')).toBe(true);
    expect(reachable(s).has('32,8')).toBe(false);
    expect(reachable(s).has('39,28')).toBe(false);
    for(let y=25;y<=29;y++)s.state.terrain[y][45]='empty';
    expect(reachable(s).has('39,28')).toBe(true);
    expect(reachable(s).has('22,35')).toBe(false);
    // Even a player returning to the upper workings cannot descend the
    // cargo shafts: their entrance closes whenever their floor opens.
    for(const g of l.mechanisms!.gates)if(['BAY','PARK','FALL','RET1'].includes(g.id))
      s.state.terrain[g.y][g.x]=g.open?'wall':'empty';
    expect(reachable(s).has('22,35')).toBe(false);
    s.state.terrain[33][25]='empty';expect(reachable(s).has('22,35')).toBe(true);
    for(const lever of l.mechanisms!.levers){
      expect(replayWithout(l,(_s,x,y,snap)=>snap&&x===lever.x&&y===lever.y).state.status).not.toBe('won');
    }
    const result=solve(l);expect(result.state.passages!.doors).toEqual(['sun-lock']);
    expect(result.state.mining!.pits.P2.spawned).toBe(1);
    expect(containmentDone(l,result.state)).toBe(true);
  });
  it('38 transfers the load from the first district and permits a two-stage repair at the exit',()=>{
    const l=cave('38'),rock=new Simulation(l).entityAt(23,30)!.id;
    for(const [route,parked] of [[l.route,false],[routesFour['38'].park,true]] as const){
      const game=new Simulation(l),shoves:string[]=[];
      for(const frame of solve({...l,route}).inputs){
        for(const e of game.step(frame))if(e.type==='push')shoves.push(e.x+','+e.y);
      }
      expect(shoves).toEqual(parked?['23,30']:['23,33','22,34']);
      expect(game.entityAt(parked?24:21,parked?31:34)?.id).toBe(rock);
      expect(game.state.status).toBe('won');
    }
    const blocked=solve({...l,route:l.route.split('; walk 24 33')[0]+'; walk 24 33'},0,false);
    expect(blocked.entityAt(23,33)?.id).toBe(rock);
    expect(blocked.terrainAt(23,34)).toBe('earth');
    expect(blocked.state.open).toBe(true);
  });
  it('39 needs the released harvest, while the two upper pushes are optional',()=>{
    const l=cave('39'),s=new Simulation(l);
    const area=reachable(s);
    const value=s.state.entities.filter(e=>area.has(e.x+','+e.y)).reduce((n,e)=>n+(e.kind==='diamond'?3:e.kind==='emerald'?1:0),0);
    expect(value).toBeLessThan(l.quota);
    expect(replayWithout(l,(_s,x,y,snap)=>snap&&x===7&&y===19).state.status).not.toBe('won');
    const lower=solve({...l,route:routesFour['39'].lower});
    expect(lower.state.entities.some(e=>e.kind==='emerald'||e.kind==='diamond')).toBe(false);
    expect(lower.entityAt(12,6)?.kind).toBe('rock');
    expect(lower.entityAt(24,6)?.kind).toBe('rock');
  });
});
