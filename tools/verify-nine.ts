import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {CHAPTER_NINE,NINE_ALTERNATES} from '../src/chapter-nine';
import {Simulation,hash,levelHash,runReplay} from '../src/core/simulation';
import {checkedReplay} from '../src/core/replay-validation';
import {LEVELS} from '../src/levels';
import {verifyChunk} from '../server/worker';
import {solve} from './solution';
import {exploreNine} from './nine-reachability';
const write=process.argv.includes('--write');
assert.deepEqual(LEVELS.filter(l=>+l.id>=81&&+l.id<=90),CHAPTER_NINE);
const rows=[];
for(const level of CHAPTER_NINE){
 const routes=[];
 for(const [name,route] of Object.entries({main:level.route,...NINE_ALTERNATES[level.id]})){
  const runs=[0,1,2].map(phase=>solve({...level,route},phase));
  for(const s of runs){assert.equal(s.state.status,'won');assert.equal(s.state.practice,false);assert.ok(s.state.tick<level.timeSeconds*10);}
  const sim=runs[0],proof=checkedReplay(sim.exportReplay());assert.equal(runReplay(level,proof).state.status,'won');
  let restored=new Simulation(level);const milestones=new Set<string>();
  proof.inputs.forEach((frame,i)=>{const events=restored.step(frame);const mark=events.some(e=>e.type==='switch')?'switch':events.some(e=>e.type==='transmute')?'conversion':events.some(e=>e.type==='key')?'key':i===Math.floor(proof.inputs.length/2)?'midpoint':'';
   if(mark&&!milestones.has(mark)){milestones.add(mark);const state=JSON.parse(JSON.stringify(restored.state));restored=new Simulation(level);restored.state=state;}});
  assert.equal(hash(restored.state),proof.expectedHash);restored.reset();assert.deepEqual(restored.state,new Simulation(level).state);
  let run={id:'chapter-nine-local-check',profile_id:'local-test',replay:JSON.stringify(proof),state:null as string|null,cursor:0,status:'pending'};
  while(run.status==='pending'){const result=verifyChunk(run);assert.ok(result.cursor>run.cursor);run={...run,state:JSON.stringify(result.state),cursor:result.cursor,status:result.status};}
  assert.equal(run.status,'confirmed');
  const file=`public/replays/${level.id}${name==='main'?'':'-'+name}.json`;
  if(write)await writeFile(file,JSON.stringify(proof,null,2)+'\n');else assert.deepEqual(JSON.parse(await readFile(file,'utf8')),proof);
  routes.push({name,seconds:runs.map(s=>s.state.tick/10),points:sim.state.points,barMoves:sim.state.sliders!.moves,magic:sim.state.magic,keys:sim.state.passages?.collected??[],doors:sim.state.passages?.doors??[],checkpointKinds:[...milestones],server:'confirmed'});
 }
 const graph=exploreNine(level,{doorsOpen:true});
 rows.push({id:level.id,name:level.name,hash:levelHash(level),limit:level.timeSeconds,optimisticConnectionStates:graph.states.length,routes});
}
const report={chapter:'IX',rules:'emerald-hollows/11',automated:true,humanFeedback:'not collected',phaseOffsets:[0,1,2],bypassTests:'tests/chapter-nine-bypasses.test.ts (structural over-approximation and actual alternate plays)',levels:rows};
if(write){await mkdir('artifacts',{recursive:true});await writeFile('artifacts/chapter-nine-verification.json',JSON.stringify(report,null,2)+'\n');}
console.log(JSON.stringify({levels:rows.length,routes:rows.reduce((n,r)=>n+r.routes.length,0),mainSeconds:rows.map(r=>[r.id,r.routes[0].seconds[0]]),server:'all confirmed',write},null,2));
