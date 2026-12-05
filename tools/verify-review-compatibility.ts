import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {LEVELS} from '../src/levels';
import {levelHash,runReplay} from '../src/core/simulation';
import {replayLevel,checkedReplay} from '../src/core/replay-validation';
import {verifyChunk} from '../server/worker';
let proofs=0,chunks=0;
let baselineHashesUnchanged:boolean|undefined;
if(process.argv[2]){
  const baseline=await import(pathToFileURL(join(process.argv[2],'src/levels.ts')).href);
  baselineHashesUnchanged=JSON.stringify(baseline.LEVELS.map(levelHash))===JSON.stringify(LEVELS.map(levelHash));
  if(!baselineHashesUnchanged)throw Error('Cave hashes changed from the supplied baseline');
}
for(const directory of ['public/replays','tests/fixtures/replays-v010']){
  for(const file of readdirSync(directory).filter(name=>name.endsWith('.json'))){
    const proof=checkedReplay(JSON.parse(readFileSync(join(directory,file),'utf8')),false,true);
    const level=replayLevel(proof,true)!;
    if(runReplay(level,proof).state.status!=='won')throw Error(`${directory}/${file}: not won`);
    let run={id:'review',profile_id:'local-test',replay:JSON.stringify(proof),state:null as string|null,cursor:0,status:'pending'};
    while(run.status==='pending'){
      const next=verifyChunk(run);chunks++;
      run={...run,state:JSON.stringify(next.state),cursor:next.cursor,status:next.status};
    }
    if(run.status!=='confirmed')throw Error(`${directory}/${file}: ${run.status}`);
    proofs++;
  }
}
console.log(JSON.stringify({status:'PASS',proofs,serializedChunks:chunks,baselineHashesUnchanged,currentCaveHashes:LEVELS.map(level=>({id:level.id,hash:levelHash(level)}))},null,2));
