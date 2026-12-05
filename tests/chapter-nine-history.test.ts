import {it,expect} from 'vitest';
import proofs from './fixtures/replays-nine-initial.json';
import {replayLevel,checkedReplay} from '../src/core/replay-validation';
import {LEVELS} from '../src/levels';
import {runReplay,levelHash} from '../src/core/simulation';
it('retains the first integrated 85 and 89 for queued runs without accepting their records on revised maps',()=>{
 for(const raw of proofs){const r=checkedReplay(raw,false,true),old=replayLevel(r,true)!;expect(old).toBeDefined();expect(runReplay(old,r).state.status).toBe('won');expect(levelHash(LEVELS.find(l=>l.id===r.levelId)!)).not.toBe(r.levelHash);}
});
