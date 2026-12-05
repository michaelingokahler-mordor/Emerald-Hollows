import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {HEART_CAVES,HEART_ALTERNATES} from '../src/chapter-ten';
import {LEVELS} from '../src/levels';
import {solve} from './solution';
import {withRevisedChapterSix} from './chapter-six-hash-revision';
import {hash,levelHash,runReplay,Simulation} from '../src/core/simulation';
import {checkedReplay} from '../src/core/replay-validation';
import {verifyChunk} from '../server/worker';
import type {Replay} from '../src/core/types';

const write=process.argv.includes('--write');
assert.deepEqual(HEART_CAVES.map(l=>Number(l.id)),[91,92,93,94,95,96,97,98,99,100]);
const baseline=withRevisedChapterSix(JSON.parse(await readFile('artifacts/heart-preexisting-hashes.json','utf8')));
for(const l of LEVELS.filter(l=>Number(l.id)<91))if(baseline[l.id])assert.equal(levelHash(l),baseline[l.id],l.id+' preceding map');
const levels=[];
for(const l of HEART_CAVES){
  assert.ok(LEVELS.includes(l),l.id+' registered');
  const routes=[];
  for(const [name,route] of Object.entries({main:l.route,...HEART_ALTERNATES[l.id]})){
    const phases=[];let proof:Replay|undefined;
    for(const offset of [0,1,2]){
      const solved=solve({...l,route},offset),r=checkedReplay(solved.exportReplay());
      assert.equal(r.practice,false);assert.equal(solved.state.status,'won');assert.ok(solved.state.remainingTicks>0);
      assert.equal(runReplay(l,r).state.status,'won');
      let sim=new Simulation(l);const events:Record<string,number>={};
      for(const frame of r.inputs){
        const saved=JSON.parse(JSON.stringify(sim.state));const restored=new Simulation(l);restored.state=saved;
        const actual=sim.step(frame);restored.step(frame);assert.equal(hash(restored.state),hash(sim.state),l.id+' restored tick '+sim.state.tick);
        for(const e of actual)events[e.type]=(events[e.type]??0)+1;
      }
      assert.equal(hash(sim.state),r.expectedHash);
      sim.reset();assert.deepEqual(sim.state,new Simulation(l).state);
      phases.push({offset,ticks:r.inputs.length,seconds:r.inputs.length/10,points:solved.state.points,events});
      if(offset===0)proof=r;
    }
    let server={id:'heart-local',profile_id:'local',replay:JSON.stringify(proof),state:null as string|null,cursor:0,status:'pending'},chunks=0;
    while(server.status==='pending'){
      const next=verifyChunk(server);assert.ok(next.cursor>server.cursor);server={...server,state:JSON.stringify(next.state),cursor:next.cursor,status:next.status};chunks++;
    }
    assert.equal(server.status,'confirmed',l.id+' server proof');
    const path='public/replays/'+l.id+(name==='main'?'':'-'+name)+'.json',contents=JSON.stringify(proof,null,2)+'\n';
    if(write)await writeFile(path,contents);else assert.deepEqual(JSON.parse(await readFile(path,'utf8')),JSON.parse(contents),path+' current');
    routes.push({name,phases,serverChunks:chunks,hash:proof!.expectedHash});
  }
  levels.push({id:l.id,name:l.name,hash:levelHash(l),timeLimitSeconds:l.timeSeconds,quota:l.quota,routes});
  console.log(l.id,routes.map(r=>r.name+': '+r.phases.map(p=>p.seconds).join('/')+' s').join('; '));
}
const report={mode:'timed',startOffsets:[0,1,2],humanRuns:0,perTickSaveReload:true,previousMapsPreserved:Object.keys(baseline).length,levels};
if(write){await mkdir('artifacts',{recursive:true});await writeFile('artifacts/heart-verification.json',JSON.stringify(report,null,2)+'\n');}
else assert.deepEqual(JSON.parse(await readFile('artifacts/heart-verification.json','utf8')),report);
