import {describe,expect,it} from 'vitest';
import {HEART_CAVES_C,HEART_ALTERNATES_C} from '../src/chapter-ten-c';
import {Simulation,runReplay} from '../src/core/simulation';
import {beetleReach} from '../src/core/beetles';
import {DIRECTIONS,isCrawler,type GameEvent,type GameState,type InputFrame,type LevelDefinition} from '../src/core/types';
import {solve} from '../tools/solution';
const level=(id:string)=>HEART_CAVES_C.find(l=>l.id===id)!;
const stage=(l:LevelDefinition,route:string)=>solve({...l,route},0,false);
function trace(l:LevelDefinition,route=l.route){
 const result=solve({...l,route}),s=new Simulation(l),events:Array<GameEvent&{tick:number}>=[];
 for(const frame of result.inputs)for(const e of s.step(frame))events.push({...e,tick:s.state.tick});
 return{s,events};
}

describe('timed heart caves 98–99',()=>{
 it('wins authored routes and reloads their timed replays in three phases',()=>{
   expect(HEART_CAVES_C.map(l=>l.id)).toEqual(['98','99']);
   for(const l of HEART_CAVES_C)for(const route of [l.route,...Object.values(HEART_ALTERNATES_C[l.id]??{})])for(const offset of [0,1,2]){
     const s=solve({...l,route},offset);
     expect(s.state).toMatchObject({status:'won',practice:false});
     expect(s.state.remainingTicks).toBeGreaterThan(0);
     expect(runReplay(l,JSON.parse(JSON.stringify(s.exportReplay()))).state).toEqual(s.state);
     if(!offset&&route===l.route)expect(s.state.tick).toBe(l.parTicks);
   }
 });
 it('resumes identical states at every replay boundary, including fusion and falling, and restarts cleanly',()=>{
   for(const l of HEART_CAVES_C)for(const route of [l.route,...Object.values(HEART_ALTERNATES_C[l.id])]){
     const result=solve({...l,route}),s=new Simulation(l);
     for(const frame of result.inputs){
       const resumed=new Simulation(l);resumed.state=JSON.parse(JSON.stringify(s.state));
       s.step(frame);resumed.step(frame);expect(resumed.state).toEqual(s.state);
     }
     s.reset();expect(s.state).toEqual(new Simulation(l).state);
   }
 });
});

describe('98 · collection opens patrols and fusion supplies the missing quota',()=>{
 const l=level('98');
 it('requires both collected plugs before fusion, then the sole rock and resulting diamond',()=>{
   const main=trace(l),immediate=trace(l,HEART_ALTERNATES_C['98'].immediate),late=trace(l,HEART_ALTERNATES_C['98'].missedCircuit);
   for(const r of [main,immediate,late,trace(l,HEART_ALTERNATES_C['98'].staged)]){
     const emeralds=r.events.filter(e=>e.type==='emerald'),fusion=r.events.filter(e=>e.type==='fusion'),hit=r.events.filter(e=>e.type==='transmute');
     expect(emeralds.map(e=>[e.x,e.y])).toEqual([[7,6],[13,6]]);
     expect(fusion).toHaveLength(1);expect(hit).toHaveLength(1);
     expect(Math.max(...emeralds.map(e=>e.tick))).toBeLessThan(fusion[0].tick);
     expect(fusion[0].tick).toBeLessThan(hit[0].tick);
     expect(hit[0]).toMatchObject({x:10,y:6});
     expect(r.s.state.points).toBe(5);expect(r.s.state.entities).toEqual([]);
     expect(l.objective).toBeUndefined();
   }
   expect(immediate.events.find(e=>e.type==='transmute')!.tick).toBe(109);
   expect(main.events.find(e=>e.type==='transmute')!.tick).toBe(124);
   expect(late.events.find(e=>e.type==='transmute')!.tick).toBe(172);
   expect(late.s.state.tick).toBe(194);
   for(const delay of [5,10,12,20,40])expect(solve(l,delay).state.status).toBe('won');
 });
 it('keeps the initial loops separated even after granting all earth passages and removing either other plug',()=>{
   for(const retained of [7,13]){
     const s=new Simulation(l);s.state.terrain=s.state.terrain.map(row=>row.map(t=>t==='earth'?'empty':t));
     s.state.entities=s.state.entities.filter(e=>e.kind!=='emerald'||e.x===retained);
     const beetles=s.state.entities.filter(e=>isCrawler(e.kind));
     const a=beetleReach(s.state,beetles[0],1000),b=beetleReach(s.state,beetles[1],1000);
     expect(Math.min(...a.flatMap(p=>b.map(q=>Math.abs(p.x-q.x)+Math.abs(p.y-q.y))))).toBeGreaterThan(1);
   }
 });
 it('counts all exterior ore, all alternate projectiles and the lost early throw',()=>{
   const fresh=new Simulation(l),ore=fresh.state.entities.filter(e=>['emerald','diamond','ruby'].includes(e.kind));
   expect(ore.map(e=>[e.kind,e.x,e.y])).toEqual([['emerald',7,6],['emerald',13,6]]);
   expect(ore.length).toBeLessThan(l.quota);
   // Both gems sit on steel with no roll-producing entity below. Gems cannot
   // be pushed upward or horizontally into the only vertical drop shaft.
   for(const gem of ore)expect(fresh.terrainAt(gem.x,gem.y+1)).toBe('steel');
   expect(fresh.state.entities.filter(e=>e.kind==='rock')).toHaveLength(1);
   const early=stage(l,'walk 2 10; walk 2 2; walk 11 4; use right; snap left; wait 14');
   expect(early.state.entities.some(e=>e.kind==='rock')).toBe(false);
   expect(early.state.entities.filter(e=>isCrawler(e.kind))).toHaveLength(2);
   expect(early.state.mechanisms).toMatchObject({fusions:0,transmuted:0});
   expect(early.state.open).toBe(false);
   expect(early.terrainAt(10,7)).toBe('quicksand');expect(early.terrainAt(10,8)).toBe('acid');
 });
 it('does not turn a single unfused colour into a diamond source when shape changes repeat',()=>{
   const s=new Simulation(l);let changes=0;
   for(let t=0;t<600;t++){
     changes+=s.step().filter(e=>e.type==='morph').length;
     expect(s.state.entities.filter(e=>isCrawler(e.kind)).every(e=>e.kind==='crawler'||e.kind==='purple-crawler')).toBe(true);
   }
   expect(changes).toBeGreaterThan(4);expect(s.state.mechanisms!.fusions).toBe(0);
   // A delayed full route also succeeds after six real colour changes.
   const delayed=solve(l,120);expect(delayed.state.status).toBe('won');
   expect(delayed.state.beetles!.changes).toBe(6);
 });
});

describe('99 · leaving the load-bearing diamond',()=>{
 const l=level('99');
 it('keeps the load intact through both complete seam orders and blocks a partial haul',()=>{
   for(const route of [l.route,HEART_ALTERNATES_C['99'].eastFirst]){
     const s=solve({...l,route});expect(s.state.points).toBe(6);
     expect(s.entityAt(13,3)?.kind).toBe('rock');expect(s.entityAt(13,4)?.kind).toBe('diamond');
     expect(s.state.entities.filter(e=>e.kind==='rock')).toHaveLength(3);
     expect(s.state.entities).toHaveLength(4);
   }
   const empty=stage(l,'walk 13 8; move right');expect(empty.state).toMatchObject({status:'playing',open:false,points:3});
   const fresh=new Simulation(l);expect(fresh.terrainAt(12,3)).toBe('steel');expect(fresh.terrainAt(14,3)).toBe('steel');
   expect(fresh.terrainAt(14,4)).toBe('steel');expect(fresh.terrainAt(13,5)).toBe('quicksand');
   expect(fresh.terrainAt(14,8)).toBe('exit');
   expect(l.objective).toBeUndefined();
 });
 it('exhausts every movement, grab, wait and attempted push after granting quota and all side excavation',()=>{
   // This is a conservative mechanical reduction: grant the whole quota,
   // remove the vein and clear every earth tile from the outset. Vein objects
   // cannot rise or travel from columns 3..7 into the load shaft at x=13.
   const s=new Simulation(l);s.state.entities=s.state.entities.filter(e=>e.x===13);
   s.state.points=l.quota;s.state.open=true;s.state.terrain=s.state.terrain.map(row=>row.map(t=>t==='earth'?'empty':t));
   const actions:InputFrame[]=[{},...DIRECTIONS.flatMap(direction=>[{direction},{direction,snap:true}])];
   // No creatures or devices exist: only relative sand age matters. Ignoring
   // the clock grants unlimited time and makes this stronger than a sprint.
   const key=(state:GameState)=>JSON.stringify([state.player.x,state.player.y,state.entities.map(e=>[e.x,e.y,e.kind,e.falling,e.sandEnteredTick===undefined?-1:Math.min(5,state.tick-e.sandEnteredTick)])]);
   const queue=[s.state],seen=new Set([key(s.state)]);let picked=0,intactWins=0,blockedStates=0;
   for(let i=0;i<queue.length;i++)for(const action of actions){
     const next=new Simulation(l);next.state=structuredClone(queue[i]);next.state.remainingTicks=600;
     const events=next.step(action);if(next.state.status==='dead')continue;
     const removed=next.state.entities.every(e=>e.kind!=='diamond');
     if(next.state.status==='won'){expect(removed).toBe(false);intactWins++;continue;}
     if(events.some(e=>e.type==='diamond'))picked++;
     if(removed&&next.entityAt(13,8)?.kind==='rock')blockedStates++;
     const id=key(next.state);if(!seen.has(id)){seen.add(id);queue.push(next.state);}
   }
   expect(queue).toHaveLength(146);expect(picked).toBe(2);
   expect(intactWins).toBeGreaterThan(0);expect(blockedStates).toBeGreaterThan(0);
 });
});

it('99 resumes the failed greedy branch immediately before the sand fall and cannot push the lodged load',()=>{
 const l=level('99'),s=stage(l,'harvest 3 9 5 2; walk 12 4');
 const inputs:InputFrame[]=[{direction:'right',snap:true},...Array.from({length:9},()=>({direction:'left' as const})),...Array.from({length:4},()=>({direction:'down' as const})),...Array.from({length:11},()=>({direction:'right' as const}))];
 let firstFall:number|undefined;
 for(const frame of inputs){const restored=new Simulation(l);restored.state=JSON.parse(JSON.stringify(s.state));s.step(frame);restored.step(frame);expect(restored.state).toEqual(s.state);if(firstFall===undefined&&s.entityAt(13,8)?.kind==='rock')firstFall=s.state.tick;}
 expect(s.state).toMatchObject({status:'playing',open:true,points:9,player:{x:12,y:8}});
 expect(s.entityAt(13,8)).toMatchObject({kind:'rock',falling:false});expect(firstFall).toBeDefined();
});
