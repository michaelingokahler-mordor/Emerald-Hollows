import assert from 'node:assert/strict';
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {runReplay} from '../src/core/simulation';
import {replayLevel,checkedReplay} from '../src/core/replay-validation';
import {verifyChunk} from '../server/worker';
let proofs=0,chunks=0;
for(const directory of ['public/replays','tests/fixtures/replays-v010'])for(const file of readdirSync(directory).filter(name=>name.endsWith('.json'))){
  const raw=JSON.parse(readFileSync(join(directory,file),'utf8'));
  if(Number(raw.levelId)>=91)continue;
  try{
    const proof=checkedReplay(raw,false,true),level=replayLevel(proof,true)!;
    assert.equal(runReplay(level,proof).state.status,'won');
    let run={id:'heart-history',profile_id:'local-test',replay:JSON.stringify(proof),state:null as string|null,cursor:0,status:'pending'};
    while(run.status==='pending'){
      const next=verifyChunk(run);chunks++;
      run={...run,state:JSON.stringify(next.state),cursor:next.cursor,status:next.status};
    }
    assert.equal(run.status,'confirmed');proofs++;
  }catch(error){throw new Error(directory+'/'+file,{cause:error});}
}
const report={status:'PASS',proofs,serializedChunks:chunks,directories:['public/replays (IDs below 91)','tests/fixtures/replays-v010']};
console.log(report);
if(process.argv.includes('--write'))writeFileSync('artifacts/heart-history-verification.json',JSON.stringify(report,null,2)+'\n');
