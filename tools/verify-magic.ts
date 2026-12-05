import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {RUNE_CAVES_A,RUNE_ROUTES_A} from '../src/chapter-eight-a';
import {RUNE_CAVES_B,RUNE_ROUTES_B} from '../src/chapter-eight-b';
import {LEVELS} from '../src/levels';
import {hash,levelHash,runReplay,Simulation} from '../src/core/simulation';
import {checkedReplay} from '../src/core/replay-validation';
import {verifyChunk} from '../server/worker';
import type {LevelDefinition,Replay} from '../src/core/types';
import {replayChoices} from '../src/replay-choices';
import {solve} from './solution';
import {withRevisedChapterSix} from './chapter-six-hash-revision';

const write=process.argv.includes('--write');
const selected=process.argv.slice(2).filter(arg=>arg!=='--write');
const chapter=[...RUNE_CAVES_A,...RUNE_CAVES_B];
const alternatives={...RUNE_ROUTES_A,...RUNE_ROUTES_B};
assert.deepEqual(chapter.map(l=>l.id),Array.from({length:10},(_,i)=>String(71+i)));
assert.deepEqual(LEVELS.filter(l=>Number(l.id)>=71&&Number(l.id)<=80),chapter);
for(const id of selected)assert.ok(chapter.some(level=>level.id===id),'Unknown rune cave '+id);
const original=JSON.parse(await readFile('tests/fixtures/pre-magic-hashes.json','utf8')) as Record<string,string>;
for(const [id,checksum]of Object.entries(withRevisedChapterSix(original)))assert.equal(levelHash(LEVELS.find(l=>l.id===id)!),checksum,id+' preceding map revision');

function restoreCheck(level:LevelDefinition,replay:Replay):string[]{
  let sim=new Simulation(level);
  const seen=new Set<string>();
  for(const frame of replay.inputs){
    sim.step(frame);
    const markers:string[]=[];
    for(const group of level.magic!.groups){
      const start=sim.state.magic!.groups[group.id].startedAt;
      if(start===undefined)markers.push(group.id+':sleeping');
      else if(sim.state.tick===start)markers.push(group.id+':first');
      else if(sim.state.tick===start+group.durationTicks-1)markers.push(group.id+':last');
      else if(sim.state.tick>=start+group.durationTicks)markers.push(group.id+':spent');
      else markers.push(group.id+':active');
    }
    if(markers.some(marker=>!seen.has(marker))){
      const state=JSON.parse(JSON.stringify(sim.state));
      sim=new Simulation(level);sim.state=state;
      markers.forEach(marker=>seen.add(marker));
    }
  }
  assert.equal(hash(sim.state),replay.expectedHash,level.id+' restored state');
  sim.reset();assert.deepEqual(sim.state,new Simulation(level).state,level.id+' reset');
  return [...seen];
}

function serverCheck(replay:Replay):number {
  let run={id:'runes-local-proof',profile_id:'local-test',replay:JSON.stringify(replay),state:null as string|null,cursor:0,status:'pending'};
  let chunks=0;
  while(run.status==='pending'){
    const result=verifyChunk(run);assert.ok(result.cursor>run.cursor);
    run={...run,state:JSON.stringify(result.state),cursor:result.cursor,status:result.status};chunks++;
  }
  assert.equal(run.status,'confirmed',replay.levelId+' server verification');return chunks;
}

const files=new Map<string,string>(),report=[];
for(const level of chapter.filter(l=>!selected.length||selected.includes(l.id))){
  const variants=alternatives[level.id]??{};
  assert.deepEqual(Object.keys(variants).sort(),Object.keys(replayChoices[level.id]??{}).sort(),level.id+' variant selector');
  const routes=[];
  for(const [name,route]of Object.entries({main:level.route,...variants})){
    const runs=[0,1,2].map(offset=>{
      const sim=solve({...level,route},offset);
      assert.equal(sim.state.status,'won');assert.ok(sim.state.remainingTicks>0);
      const replay=checkedReplay(sim.exportReplay());
      assert.equal(runReplay(level,replay).state.status,'won');
      return {offset,replay,points:sim.state.points,converted:sim.state.magic!.converted,lost:sim.state.magic!.lost};
    });
    const proof=runs[0].replay;
    const checkpoints=restoreCheck(level,proof),serverChunks=serverCheck(proof);
    routes.push({name,seconds:runs.map(run=>run.replay.inputs.length/10),points:runs[0].points,
      converted:runs[0].converted,lost:runs[0].lost,checkpoints,serverChunks,stateHash:proof.expectedHash});
    files.set('public/replays/'+level.id+(name==='main'?'':'-'+name)+'.json',JSON.stringify(proof,null,2)+'\n');
  }
  report.push({id:level.id,hash:levelHash(level),quota:level.quota,limitSeconds:level.timeSeconds,
    windows:level.magic!.groups.map(group=>({id:group.id,seconds:group.durationTicks/10})),routes});
  console.log(level.id,routes.map(route=>route.name+' '+route.seconds.join('/')+' s').join(', '));
}
if(!selected.length)files.set('artifacts/magic-verification.json',JSON.stringify({tickMs:100,startOffsets:[0,1,2],mode:'timed',humanRuns:0,levels:report},null,2)+'\n');
for(const [path,contents]of files){
  if(write)await writeFile(path,contents);
  else assert.deepEqual(JSON.parse(await readFile(path,'utf8')),JSON.parse(contents),path);
}
