import {describe,it,expect} from 'vitest';
import proofs from './fixtures/replays-published-v012.json';
import {checkedReplay,replayLevel} from '../src/core/replay-validation';
import {runReplay} from '../src/core/simulation';
import {verifyChunk} from '../server/worker';
describe('published GitHub v0.12 offline replay history',()=>{
 for(const [i,raw] of proofs.entries())it(`retains proof ${i+1} for cave ${raw.levelId}`,()=>{
  const replay=checkedReplay(raw,false,true),l=replayLevel(replay,true)!;
  expect(runReplay(l,replay).state.status).toBe('won');
  let run={id:'published-history-test',profile_id:'local-test',replay:JSON.stringify(replay),state:null as string|null,cursor:0,status:'pending'};
  while(run.status==='pending'){const r=verifyChunk(run);expect(r.cursor).toBeGreaterThan(run.cursor);run={...run,state:JSON.stringify(r.state),cursor:r.cursor,status:r.status};}
  expect(run.status).toBe('confirmed');
 });
});
