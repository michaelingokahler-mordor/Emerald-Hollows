import {describe, it, expect} from 'vitest';
import {LEVELS} from '../src/levels';
import {levelHash, runReplay} from '../src/core/simulation';
import {checkedReplay, replayLevel} from '../src/core/replay-validation';
import {currentServerRecords} from '../src/record-compatibility';
import {defaultSave, currentRecord, parseSave, serializeSave} from '../src/storage';
import {nextLevel, unlockedLevels} from '../src/campaign';
import {rulesFor, type Replay} from '../src/core/types';
import {verifyChunk} from '../server/worker';
import original from './fixtures/replays-silk-original.json';
import website from './fixtures/replays-website-feedback.json';
import previousForty from '../artifacts/campaign-v012-verification.json';

describe('the combined campaign and pending offline games', () => {
  it('keeps all 40 revised maps, unlocks 41 after 40, and unlocks 51 after 50', () => {
    expect(LEVELS.slice(0,40).map(levelHash)).toEqual(previousForty.levels.map(l=>l.currentHash));
    expect(LEVELS.slice(40,50).map(l=>l.id)).toEqual(Array.from({length:10},(_,i)=>String(41+i)));
    expect(nextLevel('40')).toBe('41');
    expect(nextLevel('50')).toBe('51');
  });

  for (const [file,value] of Object.entries({...original,...website})) {
    it('can finish verifying the original offline run ' + file, () => {
      const proof = value as Replay;
      const historical = replayLevel(checkedReplay(proof,false,true),true)!;
      expect(runReplay(historical,proof).state.status).toBe('won');
      let run = {id:'offline', profile_id:'local', replay:JSON.stringify(proof), state:null as string|null, cursor:0, status:'pending'};
      while (run.status === 'pending') {
        const next = verifyChunk(run);
        run = {...run, state:JSON.stringify(next.state), cursor:next.cursor, status:next.status};
      }
      expect(run.status).toBe('confirmed');
    });
  }

  it('keeps prior unlocks and pending runs, partitioning local and server records by map', () => {
    const save = defaultSave();
    for (const level of LEVELS.slice(40,50)) {
      const replay = (original as Record<string, Replay>)[level.id+'.json'];
      save.timed[level.id] = {levelHash:replay.levelHash, ticks:replay.inputs.length, points:level.quota};
      save.pending.push({id:crypto.randomUUID(),replay,status:'pending'});
    }
    const restored = parseSave(serializeSave(save),true);
    expect(restored.pending).toEqual(save.pending);
    for (const level of LEVELS.slice(40,50)) {
      const old = restored.timed[level.id];
      expect(unlockedLevels(Object.keys(restored.timed)).has(level.id)).toBe(true);
      const compatible = old.levelHash === levelHash(level);
      expect(!!currentRecord(restored,level.id)).toBe(compatible);
      const row = {level_id:level.id,level_hash:old.levelHash!,rules_version:rulesFor(level),ticks:old.ticks,points:old.points,score:old.points};
      expect(currentServerRecords([level],[row])).toHaveLength(compatible ? 1 : 0);
    }
  });
});
