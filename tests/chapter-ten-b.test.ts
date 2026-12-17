import {describe,it,expect} from 'vitest';
import {HEART_CAVES_B, HEART_ALTERNATES_B} from '../src/chapter-ten-b';
import {solve} from '../tools/solution';
import {runReplay,validateLevel,Simulation,hash} from '../src/core/simulation';
import {DIRECTIONS,DELTAS,type GameState,type InputFrame,type LevelDefinition} from '../src/core/types';
const level=(id:string)=>HEART_CAVES_B.find(l=>l.id===id)!;
const partial=(id:string,route:string)=>solve({...level(id),route},0,false);
function reachable(sim:Simulation,start=sim.state.player){
 const queue=[{x:start.x,y:start.y}],seen=new Set([`${start.x},${start.y}`]);
 for(let i=0;i<queue.length;i++)for(const d of Object.values(DELTAS)){
  const p={x:queue[i].x+d.x,y:queue[i].y+d.y},key=`${p.x},${p.y}`;
  if(seen.has(key)||!['empty','earth','exit'].includes(sim.terrainAt(p.x,p.y))||sim.entityAt(p.x,p.y)?.kind==='rock')continue;
  seen.add(key);queue.push(p);
 }return seen;
}
function smallSearch(reject:(before:GameState,after:GameState)=>boolean){
 const l=level('97'),initial=new Simulation(l).state,states=[initial],seen=new Set<string>();
 const actions:InputFrame[]=[{},...DIRECTIONS.map(direction=>({direction})),...DIRECTIONS.map(direction=>({direction,snap:true}))];
 const key=(s:GameState)=>JSON.stringify([s.player.x,s.player.y,s.points,s.open,s.entities.map(e=>[e.id,e.x,e.y,e.falling,e.sandEnteredTick===undefined?-1:Math.min(5,s.tick-e.sandEnteredTick)])]);
 seen.add(key(initial));
 for(let i=0;i<states.length;i++){
  if(states.length>30000)throw Error('Search exceeded documented finite-state bound');
  for(const action of actions){const s=new Simulation(l);s.state=structuredClone(states[i]);s.state.remainingTicks=10000;s.step(action);
   if(s.state.status==='dead'||reject(states[i],s.state))continue;
   if(s.state.status==='won')return {won:true,states:states.length};
   const k=key(s.state);if(!seen.has(k)){seen.add(k);states.push(s.state);}
  }
 }return {won:false,states:states.length};
}
describe('Heart caves B timed acceptance',()=>{
 it('exports the three assigned caves with complete bilingual instructions',()=>{
  expect(HEART_CAVES_B.map(l=>l.id)).toEqual(['95','96','97']);
  for(const l of HEART_CAVES_B){expect(l.hint.length).toBeGreaterThan(100);expect(l.english!.hint.length).toBeGreaterThan(100);expect(l.difficulty).toBeLessThanOrEqual(3);}
 });
 for(const id of ['95','96','97'])it(`${id} verifies every route in all three starting phases, resets and restores every intermediate tick`,()=>{
  const l=level(id);validateLevel(l);
  for(const route of [l.route,...Object.values(HEART_ALTERNATES_B[id]??{})])for(const phase of [0,1,2]){
   const result=solve({...l,route},phase),replay=result.exportReplay();
   expect(result.state.status).toBe('won');expect(result.state.practice).toBe(false);expect(result.state.remainingTicks).toBeGreaterThan(0);
   expect(runReplay(l,replay).state.status).toBe('won');
   const live=new Simulation(l);
   for(const input of replay.inputs){const restored=new Simulation(l);restored.state=structuredClone(live.state);restored.step(input);live.step(input);expect(hash(restored.state)).toBe(hash(live.state));}
   live.reset();expect(hash(live.state)).toBe(hash(new Simulation(l).state));
  }
 });
});
describe('95 interacting catches and counterroutes',()=>{
 it('needs both feeds: free accessible ore, or either isolated feed, cannot reach quota',()=>{
  expect(partial('95','move up').state.points).toBe(0);
  for(const route of ['walk 3 6; use left; wait 20; walk 7 10; walk 3 5; move up','walk 3 8; use left; wait 20; walk 9 14; walk 14 13; snap right; walk 3 5; move up']){
   const s=partial('95',route);expect(s.state.points).toBeLessThan(s.level.quota);expect(s.state.status).toBe('playing');
  }
 });
 it('the settled broad load closes the shared crossing until it is pushed',()=>{
  const s=partial('95','walk 3 6; use left; wait 20; walk 7 10');
  expect(s.entityAt(8,10)?.kind).toBe('rock');expect(reachable(s).has('9,14')).toBe(false);
  s.step({direction:'right'});s.step({direction:'right'});expect(reachable(s).has('9,14')).toBe(true);
 });
 it('keeps gem shafts separate from rock-only sand and accounts for all ore',()=>{
  const l=level('95'),s=solve(l);expect(s.state.points).toBe(4);expect(s.state.entities.filter(e=>['emerald','diamond'].includes(e.kind))).toHaveLength(0);
  const sim=new Simulation(l);for(const input of s.inputs){sim.step(input);expect(sim.state.entities.some(e=>['diamond','emerald'].includes(e.kind)&&sim.terrainAt(e.x,e.y)==='quicksand')).toBe(false);}
 });
});
describe('96 forced return and worker alternatives',()=>{
 it('cannot drill either bedrock wall with the miner, or grab the mandatory diamond from outside',()=>{
  const s=new Simulation(level('96'));const outside=reachable(s);
  expect(outside.has('11,6')).toBe(false);expect(outside.has('10,5')).toBe(false);
  for(const [x,y]of [[9,10],[18,7]])expect(s.terrainAt(x,y)).toBe('bedrock');
  const near=partial('96','walk 9 11; snap up; move up');expect(near.terrainAt(9,10)).toBe('bedrock');expect(near.state.player).toMatchObject({x:9,y:11});
 });
 it('the diamond releases an immovable seal and a closed second bore disconnects the return',()=>{
  const s=solve(level('96'));expect(s.entityAt(9,11)?.kind).toBe('rock');expect(s.terrainAt(8,11)).toBe('wall');expect(s.terrainAt(9,12)).toBe('wall');
  const inside=structuredClone(s.state);s.state.player={x:10,y:11,direction:'left'};s.step({direction:'left'});expect(s.entityAt(9,11)?.kind).toBe('rock');
  s.state=inside;s.state.terrain[7][18]='bedrock';expect(reachable(s,{x:11,y:6,direction:'down'}).has('14,8')).toBe(false);
  s.state.terrain[7][18]='empty';expect(reachable(s,{x:11,y:6,direction:'down'}).has('14,8')).toBe(true);
 });
 it('the free four emeralds never open the exit; leaving the trigger uncollected earns no substitute',()=>{
  const prefix=level('96').route.split('; walk 11 6')[0];const s=partial('96',prefix);expect(s.state.points).toBe(4);expect(s.state.open).toBe(false);
  for(const e of s.state.entities.filter(e=>e.kind==='diamond'))expect([e.x,e.y]).toEqual([10,5]);
 });
 it('seals ten ticks after collection, well before the sixty-one-step original return',()=>{
  const l=level('96'),s=partial('96',l.route.split('; walk 24 7; until')[0]);s.state.terrain[7][18]='bedrock';
  const q=[{x:s.state.player.x,y:s.state.player.y,n:0}],seen=new Set<string>();let distance=-1;
  for(let i=0;i<q.length;i++){const p=q[i];if(p.x===9&&p.y===11){distance=p.n;break;}for(const d of Object.values(DELTAS)){
   const x=p.x+d.x,y=p.y+d.y,k=`${x},${y}`;if(seen.has(k)||!['empty','earth'].includes(s.terrainAt(x,y))||s.entityAt(x,y)?.kind==='rock')continue;
   seen.add(k);q.push({x,y,n:p.n+1});
  }}
  let seal=0;while(!s.entityAt(9,11)&&seal<30){s.step();seal++;}
  expect(distance).toBe(61);expect(seal).toBe(10);expect(distance).toBeGreaterThan(seal);
 });
 it('retains the diverted worker through repeated form changes without reopening the entry',()=>{
  const l=level('96'),s=solve({...l,route:l.route.replace('until 21 9 beetle; use left','until 21 9 beetle; use left; wait 180')});
  expect(s.state.beetles!.changes).toBeGreaterThanOrEqual(2);expect(s.state.beetles!.explosions).toBe(0);
  expect(s.state.entities.filter(e=>['digger','crystal-crawler'].includes(e.kind)).every(e=>e.x>=19&&e.x<=21&&e.y>=8&&e.y<=10)).toBe(true);
  expect(s.entityAt(9,11)?.kind).toBe('rock');
 }); it('captures the live worker in a roomy loop, or physically catches the dangerous second rock',()=>{
  const diverted=solve(level('96'));expect(diverted.state.entities.filter(e=>['digger','crystal-crawler'].includes(e.kind))).toHaveLength(1);
  expect(diverted.state.mechanisms!.gates.loop).toBe(false);expect(diverted.entityAt(16,5)?.kind).toBe('rock');
  const catchRoute=HEART_ALTERNATES_B['96'].catchPocket, caught=solve({...level('96'),route:catchRoute});
  expect(caught.entityAt(16,10)?.kind).toBe('rock');expect(caught.state.mechanisms!.transmuted).toBe(0);
  expect(()=>partial('96',catchRoute.replace('walk 17 9; snap left; wait 4','wait 4'))).toThrow();
 });
});
describe('97 exhaustive small pushing graph',()=>{
 it('cannot win while either rock remains unmoved or either portal pair is forbidden',()=>{
  for(const id of [1,2])expect(smallSearch((a,b)=>{const first=a.entities.find(e=>e.id===id)!,next=b.entities.find(e=>e.id===id)!;return first.x!==next.x;} ).won).toBe(false);
  for(const pair of ['work','return','low']){
   const ends=level('97').passages!.portals.filter(p=>p.pair===pair);
   expect(smallSearch((a,b)=>b.passages!.transfers>a.passages!.transfers&&ends.some(p=>p.x===b.player.x&&p.y===b.player.y)).won).toBe(false);
  }
 });
 it('allows the documented reverse push instead of falsely claiming mandatory parking reuse',()=>{
  const alt=solve({...level('97'),route:HEART_ALTERNATES_B['97'].restoreSecondRock});expect(alt.entityAt(11,8)?.kind).toBe('rock');
  const main=solve(level('97'));expect(main.entityAt(8,8)?.kind).toBe('rock');expect(alt.state.tick).toBeLessThan(main.state.tick);
  expect(smallSearch(()=>false).won).toBe(true);
 });
});
