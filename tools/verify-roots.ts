import {withPublishedOpeningRevisions} from './published-opening-hash-revision';
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {verifyChunk} from '../server/worker';
import {ROOT_ALTERNATES_A, ROOT_CAVES_A} from '../src/chapter-seven-a';
import {ROOT_ALTERNATES_B, ROOT_CAVES_B} from '../src/chapter-seven-b';
import {checkedReplay} from '../src/core/replay-validation';
import {hash, levelHash, runReplay, Simulation} from '../src/core/simulation';
import {TICK_MS, type LevelDefinition, type Replay} from '../src/core/types';
import {LEVELS} from '../src/levels';
import {replayChoices} from '../src/replay-choices';
import {solve} from './solution';

const write = process.argv.includes('--write');
const chapter = [...ROOT_CAVES_A, ...ROOT_CAVES_B];
const variants = {...ROOT_ALTERNATES_A, ...ROOT_ALTERNATES_B};
const selected = new Set(process.argv.slice(2).filter(arg=>arg!=='--write'));
for(const id of selected)assert.ok(chapter.some(level=>level.id===id),'Unknown root cave '+id);
assert.deepEqual(LEVELS.slice(60,70), chapter);
assert.deepEqual(chapter.map(l => Number(l.id)), Array.from({length:10}, (_,i) => 61+i));

// Published evidence for both preceding campaigns, independent of the current level loader.
const original = withPublishedOpeningRevisions(JSON.parse(await readFile('tests/fixtures/pre-hydrology-hashes.json','utf8')));
const hydro = JSON.parse(await readFile('artifacts/hydrology-revision-verification.json','utf8'));
for (const level of hydro.levels) original[level.id] = level.hash;
assert.equal(Object.keys(original).length,60);
for (const level of LEVELS.slice(0,60)) assert.equal(levelHash(level),original[level.id],level.id+' preceding map revision');

function checkpoints(level:LevelDefinition, proof:Replay):string[]{
  let sim=new Simulation(level);
  const seen=new Set<string>();
  for (const [i,frame] of proof.inputs.entries()){
    const events=sim.step(frame);
    const colonies=sim.state.roots!.colonies;
    const markers=[];
    if(i===Math.floor(proof.inputs.length/2)) markers.push('midpoint');
    if(colonies.some(c=>c.nextPulse===sim.state.tick+1)) markers.push('beforePulse');
    if(colonies.some(c=>c.cells.length>c.cores.length)) markers.push('grown');
    if(events.some(event=>event.type==='petrify')) markers.push('petrified');
    if(markers.some(marker=>!seen.has(marker))){
      const state=JSON.parse(JSON.stringify(sim.state));
      sim=new Simulation(level);
      sim.state=state;
      markers.forEach(marker=>seen.add(marker));
    }
  }
  assert.equal(hash(sim.state),proof.expectedHash,level.id+' restored state');
  sim.reset();
  assert.deepEqual(sim.state,new Simulation(level).state,level.id+' restart');
  return [...seen];
}

function serverPlayback(proof:Replay):number{
  let run={id:'roots-local-test',profile_id:'local',replay:JSON.stringify(proof),state:null as string|null,cursor:0,status:'pending'};
  let chunks=0;
  while(run.status==='pending'){
    const result=verifyChunk(run);
    assert.ok(result.cursor>run.cursor);
    run={...run,state:JSON.stringify(result.state),cursor:result.cursor,status:result.status};
    chunks++;
  }
  assert.equal(run.status,'confirmed',proof.levelId+' server playback');
  return chunks;
}

const files=new Map<string,string>(), levels=[];
for(const level of chapter.filter(level=>!selected.size||selected.has(level.id))){
  const alternatives=variants[level.id]??{};
  assert.deepEqual(Object.keys(alternatives).sort(),Object.keys(replayChoices[level.id]??{}).sort(),level.id+' selector variants');
  const routes=[];
  for(const [name,route] of Object.entries({main:level.route,...alternatives})){
    const routed={...level,route};
    const runs=[0,1,2].map(offset=>{
      const solved=solve(routed,offset);
      assert.equal(solved.state.status,'won');
      const proof=checkedReplay(solved.exportReplay());
      assert.equal(runReplay(level,proof).state.status,'won');
      return {offset,proof,points:solved.state.points};
    });
    const proof=runs[0].proof;
    const file='public/replays/'+level.id+(name==='main'?'':'-'+name)+'.json';
    const saved=checkpoints(level,proof), chunks=serverPlayback(proof);
    routes.push({name,points:runs[0].points,stateHash:proof.expectedHash,checkpoints:saved,serverChunks:chunks,
      seconds:runs.map(r=>r.proof.inputs.length*TICK_MS/1000)});
    files.set(file,JSON.stringify(proof,null,2)+'\n');
  }
  levels.push({id:level.id,hash:levelHash(level),quota:level.quota,limitSeconds:level.timeSeconds,routes});
  console.log(level.id,routes.map(r=>r.name+' '+r.seconds.join('/')+' s').join(', '));
}
if(!selected.size)files.set('artifacts/root-verification.json',JSON.stringify({tickMs:TICK_MS,startOffsets:[0,1,2],mode:'timed',humanRuns:0,levels},null,2)+'\n');
for (const [file,contents] of files){
  if(write) await writeFile(file,contents);
  else assert.deepEqual(JSON.parse(await readFile(file,'utf8')),JSON.parse(contents),file);
}
