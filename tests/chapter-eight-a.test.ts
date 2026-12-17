import {describe,expect,it} from 'vitest';
import {RUNE_CAVES_A,RUNE_ROUTES_A} from '../src/chapter-eight-a';
import {Simulation,runReplay} from '../src/core/simulation';
import {DELTAS,type Point,type GameEvent} from '../src/core/types';
import {solve} from '../tools/solution';
const cave=(id:string)=>RUNE_CAVES_A.find(l=>l.id===id)!;
const run=(id:string,route:string)=>solve({...cave(id),route},0,false);
const key=(p:Point)=>`${p.x},${p.y}`;
const value=(kind:string)=>kind==='diamond'?3:Number(kind==='emerald');
// Deliberately overestimate access: ignore entities and permit locked exits.
// Portal edges are included, so a return shortcut cannot hide extra fixed ore.
function reachable(sim:Simulation,plugs:string[]=[]){
 const queue:Point[]=[sim.state.player],seen=new Set(queue.map(key));
 for(let i=0;i<queue.length;i++)for(const d of Object.values(DELTAS)){
  const p={x:queue[i].x+d.x,y:queue[i].y+d.y};
  if(seen.has(key(p))||plugs.includes(key(p))||!['empty','earth','exit'].includes(sim.terrainAt(p.x,p.y)))continue;
  seen.add(key(p));queue.push(p);
  const a=sim.level.passages?.portals.find(a=>key(a)===key(p));
  const b=a&&sim.level.passages!.portals.find(b=>b.pair===a.pair&&b.id!==a.id);
  if(b&&!seen.has(key(b))){seen.add(key(b));queue.push(b);}
 }
 return seen;
}
function trace(id:string,name='main'){
 const l=cave(id),route=name==='main'?l.route:RUNE_ROUTES_A[id][name],solution=solve({...l,route});
 const sim=new Simulation(l),events:Array<GameEvent&{tick:number;points:number}>=[],closings:Array<{tick:number;empty:boolean}>=[];
 for(const input of solution.inputs){
  const open=sim.state.mechanisms?.gates.feed,gateEmpty=!sim.entityAt(8,9);
  for(const e of sim.step(input))events.push({...e,tick:sim.state.tick,points:sim.state.points});
  if(open&&!sim.state.mechanisms?.gates.feed)closings.push({tick:sim.state.tick,empty:gateEmpty});
 }
 return {sim,events,closings};
}

describe('Runengalerien 71–75: physical collection routes',()=>{
 it('wins every advertised route in timed mode at six phases, replays and restores without changing the state',()=>{
  for(const l of RUNE_CAVES_A){
   expect(l.english?.hint).toBeTruthy();expect(l.magic?.groups.length).toBeGreaterThan(0);
   expect(solve(l).state.tick).toBe(l.parTicks);
   for(const route of [l.route,...Object.values(RUNE_ROUTES_A[l.id])])for(const phase of [0,1,2,3,4,5]){
    const completed=solve({...l,route},phase),replay=completed.exportReplay();
    expect(completed.state.status).toBe('won');expect(completed.state.remainingTicks).toBeGreaterThan(0);expect(replay.practice).toBe(false);
    expect(runReplay(l,replay).state).toEqual(completed.state);
    const resumed=new Simulation(l),split=Math.floor(replay.inputs.length/2);
    for(const input of replay.inputs.slice(0,split))resumed.step(input);
    resumed.state=structuredClone(resumed.state);
    for(const input of replay.inputs.slice(split))resumed.step(input);
    expect(resumed.state).toEqual(completed.state);
    resumed.reset();expect(resumed.state).toEqual(new Simulation(l).state);
   }
  }
 },30000);
 it('bounds every fixed-ore bypass and cages original rocks against horizontal diversion',()=>{
  const fixed=[2,3,2,5,2];
  for(const [index,l] of RUNE_CAVES_A.entries()){
   const sim=new Simulation(l),access=reachable(sim);
   expect(sim.state.entities.reduce((n,e)=>n+value(e.kind),0)).toBe(fixed[index]);
   expect(sim.state.entities.filter(e=>access.has(key(e))).reduce((n,e)=>n+value(e.kind),0)).toBeLessThan(l.quota);
   for(const rock of sim.state.entities.filter(e=>e.kind==='rock')){
    // A solid side blocks both a push into it and the stance for a push away.
    expect([sim.terrainAt(rock.x-1,rock.y),sim.terrainAt(rock.x+1,rock.y)].some(t=>['wall','bedrock','steel'].includes(t))).toBe(true);
   }
  }
 });
 it('71 loses both unprepared loads, but a real first-load loss can be recovered with the separate reserve',()=>{
  const bad=run('71','walk 6 3; snap right; walk 8 3; snap right; wait 4; walk 6 7; snap right; walk 10 7; snap left; walk 6 8; move left');
  expect(bad.state).toMatchObject({status:'playing',open:false,points:2,magic:{converted:0,lost:2}});
  expect(bad.state.entities).toHaveLength(0);
  const recovered=trace('71','reserve').sim;
  expect(recovered.state).toMatchObject({status:'won',points:3,magic:{converted:1,lost:1}});
  const fresh=new Simulation(cave('71'));
  expect(fresh.terrainAt(7,6)).toBe('earth');expect(fresh.terrainAt(9,6)).toBe('earth');
  for(const tile of cave('71').magic!.groups[0].tiles)expect(fresh.terrainAt(tile.x,tile.y)).toBe('magic-wall');
 });
 it('72 needs both arms even with all fixed ore; late second input rests unchanged above the expired shared wall',()=>{
  const preparation='walk 5 7; snap right; walk 19 7; snap left';
  for(const [release,harvest] of [['walk 5 4; use up','harvest 6 7 1 4'],['walk 19 4; use up','harvest 18 7 1 4']]){
   const one=run('72',[preparation,release,'wait 30',harvest,'harvest 5 12 15 1; walk 12 4; move down'].join('; '));
   expect(one.state).toMatchObject({status:'playing',open:false,points:6,magic:{converted:3,lost:0}});
  }
  expect(3+3).toBeLessThan(cave('72').quota);
  const late=run('72',preparation+'; walk 5 4; use up; wait 241; walk 19 4; use up; wait 10; harvest 6 7 1 4; harvest 5 12 15 1');
  expect(late.state.points).toBe(6);expect(late.entityAt(18,5)?.kind).toBe('rock');
  expect(late.state.magic?.groups.A.startedAt).toBe(80);
  expect(trace('72').sim.state.magic?.converted).toBe(6);expect(trace('72','eastFirst').sim.state.magic?.converted).toBe(6);
 });
 it('73 has a two-object buffer, closes in actual empty gate gaps, and supports a measured continuous-collection alternative',()=>{
  const sim=new Simulation(cave('73'));
  expect([sim.terrainAt(7,12),sim.terrainAt(9,12),sim.terrainAt(7,13),sim.terrainAt(8,14)]).toEqual(['wall','wall','wall','wall']);
  expect(sim.terrainAt(9,13)).toBe('earth');
  const paused=trace('73');expect(paused.closings).toHaveLength(2);expect(paused.closings.every(c=>c.empty)).toBe(true);
  expect(paused.sim.state.magic).toMatchObject({converted:4,lost:0});
  const streamed=trace('73','stream');expect(streamed.closings).toHaveLength(0);expect(streamed.sim.state.points).toBe(6);
  expect(streamed.sim.state.magic).toMatchObject({converted:6,lost:0});expect(streamed.sim.state.tick).toBeLessThan(paused.sim.state.tick);
  const neglect=run('73','walk 11 9; use up; wait 50; walk 9 13; harvest 8 12 1 2; harvest 11 15 2 1; walk 14 9; move down');
  expect(neglect.state).toMatchObject({status:'playing',open:false,points:4,magic:{converted:2,lost:4}});
  expect(neglect.state.entities).toHaveLength(0);
 });
 it('74 gives each workshop an independent complete solution, permits a mix and rescues expired western stock via the east',()=>{
  const west=trace('74').sim,east=trace('74','east').sim,mixed=trace('74','mixed').sim;
  expect(west.state.magic?.groups.O.startedAt).toBeUndefined();expect(west.state.magic?.converted).toBe(6);
  expect(east.state.magic?.groups.W.startedAt).toBeUndefined();expect(east.state.magic?.converted).toBe(6);
  expect(mixed.state.magic?.converted).toBe(8);
  const late=trace('74','lateSwitch').sim;
  expect(late.entityAt(10,10)?.kind).toBe('rock');expect(late.state.magic!.groups.O.startedAt!-late.state.magic!.groups.W.startedAt!).toBeGreaterThan(300);
  const noProduction=run('74','harvest 8 5 1 1; harvest 7 12 1 1; harvest 2 19 1 1; harvest 19 18 1 1; harvest 28 12 1 1; walk 15 5; move down');
  expect(noProduction.state).toMatchObject({status:'playing',open:false,points:5,magic:{converted:0,lost:0}});
  const eastern=run('74','walk 26 7; use up; wait 20');
  expect(eastern.state.magic).toMatchObject({converted:6,lost:0});
  expect(eastern.state.entities.filter(e=>e.kind==='emerald'&&e.x===24)).toHaveLength(6);
  // Recheck connectivity after opening the supply: the lower return is still
  // reachable and no new raw-rock horizontal exit is introduced above the rune.
  expect(reachable(eastern).has('19,18')).toBe(true);
 });
 it('75 blocks an occupied destination but collects on the source portal, keeps the secret sealed and leaves the outer return open',()=>{
  const start='walk 7 17; move right; walk 12 9; use up';
  const blocked=run('75',start+'; wait 12; walk 16 4; move right');
  expect(blocked.state.player).toMatchObject({x:16,y:4});expect(blocked.state.passages?.transfers).toBe(1);expect(blocked.entityAt(8,17)?.kind).toBe('emerald');
  expect(reachable(blocked,['8,17','17,4']).has('5,17')).toBe(true);
  const source=run('75',start+'; walk 20 4; walk 20 17; harvest 19 12 1 1; harvest 18 17 1 1; walk 9 17; move left');
  expect(source.state.player).toMatchObject({x:17,y:4});expect(source.state.points).toBe(3);expect(source.state.passages?.transfers).toBe(2);
  expect(trace('75').sim.state.points).toBe(5);expect(trace('75','extra').sim.state.points).toBe(8);
  const found=trace('75','antechamber');
  expect(found.events.filter(e=>e.type==='sealed').map(e=>e.points)).toEqual([0,5]);
  expect(found.sim.state.status).toBe('won');expect(found.sim.terrainAt(21,19)).toBe('wall');
  expect(cave('75').passages?.secret).toMatchObject({available:false,branch:'twisted-elves'});
  const allFixed=run('75','walk 20 17; harvest 19 12 1 1; harvest 18 17 1 1; walk 5 17; move left');
  expect(allFixed.state).toMatchObject({points:2,status:'playing',open:false,magic:{converted:0}});
  const late=run('75',start+'; wait 301; walk 20 19; snap right');expect(late.state.status).toBe('playing');expect(late.terrainAt(21,19)).toBe('wall');
 });
});
