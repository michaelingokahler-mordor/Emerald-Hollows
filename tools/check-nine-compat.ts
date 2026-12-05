import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {LEVELS} from '../src/levels';
import {levelHash,runReplay} from '../src/core/simulation';
import {checkedReplay,replayLevel} from '../src/core/replay-validation';
import {withRevisedChapterSix} from './chapter-six-hash-revision';
const hashes=Object.fromEntries(LEVELS.filter(l=>+l.id<=80).map(l=>[l.id,levelHash(l)]));
const file='tests/fixtures/pre-nine-hashes.json';
if(process.argv.includes('--capture')){
 writeFileSync(file,JSON.stringify(hashes,null,2)+'\n');console.log('Captured '+Object.keys(hashes).length+' pre-integration hashes');
}else{
 const original:Record<string,string>=JSON.parse(readFileSync(file,'utf8'));
 assert.deepEqual(hashes,withRevisedChapterSix(original));
 let proofs=0;
 for(const directory of ['public/replays','tests/fixtures/replays-v010'])for(const name of readdirSync(directory).filter(n=>n.endsWith('.json'))){
  const replay=checkedReplay(JSON.parse(readFileSync(directory+'/'+name,'utf8')),false,true);
  if(+replay.levelId>80)continue;
  const l=replayLevel(replay,true);assert.ok(l,directory+'/'+name);assert.equal(runReplay(l,replay).state.status,'won');proofs++;
 }
 const result={unchangedCaveHashes:Object.keys(hashes).filter(id=>hashes[id]===original[id]).length,legacyAndCurrentReplaysWon:proofs};
 writeFileSync('artifacts/chapter-nine-compatibility.json',JSON.stringify(result,null,2)+'\n');console.log(result);
}
