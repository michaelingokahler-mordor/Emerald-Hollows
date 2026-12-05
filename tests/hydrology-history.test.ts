import {withPublishedOpeningRevisions} from '../tools/published-opening-hash-revision';
import {describe, expect, it} from 'vitest';
import {verifyChunk} from '../server/worker';
import {unlockedLevels} from '../src/campaign';
import {checkedReplay, replayLevel} from '../src/core/replay-validation';
import {levelHash, runReplay} from '../src/core/simulation';
import {type Replay} from '../src/core/types';
import {LEVELS} from '../src/levels';
import {currentRecord, defaultSave, parseSave, serializeSave} from '../src/storage';
import originals from './fixtures/replays-hydrology-original.json';
import earlierHashes from './fixtures/pre-hydrology-hashes.json';
import roots from '../artifacts/root-verification.json';
import runes from '../artifacts/magic-verification.json';

describe('records and offline runs across the chapter VI rebuild', () => {
  it('keeps the neighboring map revisions', () => {
    const neighboringHashes = new Map(Object.entries(withPublishedOpeningRevisions(earlierHashes)));
    for (const {id,hash} of [...roots.levels, ...runes.levels]) neighboringHashes.set(id,hash);
    for (const [id,checksum] of neighboringHashes) {
      expect(levelHash(LEVELS.find(level => level.id===id)!)).toBe(checksum);
    }
  });

  it.each(Object.keys(originals))('validates the old %s replay on its own map locally and on the server', file => {
    const proof = (originals as Record<string, Replay>)[file];
    expect(() => checkedReplay(proof)).toThrow();
    const archived = replayLevel(checkedReplay(proof,false,true),true)!;
    expect(runReplay(archived,proof).state.status).toBe('won');
    let run = {id:'offline', profile_id:'local', replay:JSON.stringify(proof), state:null as string|null, cursor:0, status:'pending'};
    while (run.status==='pending') {
      const step = verifyChunk(run);
      expect(step.cursor).toBeGreaterThan(run.cursor);
      run = {...run, cursor:step.cursor, status:step.status, state:JSON.stringify(step.state)};
    }
    expect(run.status).toBe('confirmed');
  });

  it('retains the old completion and queued proof while starting a fresh best time per revised map', () => {
    const save = defaultSave();
    const chapter = LEVELS.slice(50,60);
    for (const level of chapter) {
      const replay = (originals as Record<string, Replay>)[level.id+'.json'];
      save.timed[level.id] = {levelHash:replay.levelHash,ticks:replay.inputs.length,points:level.quota};
      save.pending.push({id:crypto.randomUUID(),replay,status:'pending'});
    }
    const restored = parseSave(serializeSave(save),true);
    expect(restored.pending).toEqual(save.pending);
    expect(unlockedLevels(Object.keys(restored.timed)).has('61')).toBe(true);
    for (const level of chapter) expect(currentRecord(restored,level.id)).toBeFalsy();
  });
});
