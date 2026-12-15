import {describe,it,expect} from 'vitest';
import {readFileSync,existsSync} from 'node:fs';
import {LEVELS} from '../src/levels';
import {CAMPAIGN,nextLevel,unlockedLevels} from '../src/campaign';
import {currentRecord,defaultSave,recordWin,serializeSave,parseSave} from '../src/storage';
import {checkedReplay} from '../src/core/replay-validation';
import {levelHash,runReplay} from '../src/core/simulation';
import type {LevelDefinition} from '../src/core/types';
import {LEGACY_LEVELS} from '../src/legacy-levels';
import {withPublishedMapRevisions} from '../tools/published-map-revisions';
import beforeSeven from '../src/levels-before-seven.json';
import {replayChoices} from '../src/replay-choices';

describe('complete 100-cave campaign integration',()=>{
 it('registers every main cave exactly once and keeps future secret branches closed',()=>{
  expect(LEVELS.map(l=>l.id)).toEqual(Array.from({length:100},(_,i)=>String(i+1).padStart(2,'0')));
  expect(CAMPAIGN.main).toEqual(LEVELS.map(l=>l.id));expect(CAMPAIGN.branches).toEqual([]);
 });
 it.each(LEVELS.map(l=>l.id))('%s has a current winning timed replay and all advertised alternatives',id=>{
  const l=LEVELS.find(l=>l.id===id)!;
  for(const name of ['main',...Object.keys(replayChoices[id]??{})]){
   const path=`public/replays/${id}${name==='main'?'':'-'+name}.json`;expect(existsSync(path),path).toBe(true);
   const r=checkedReplay(JSON.parse(readFileSync(path,'utf8')));expect(r.practice).toBe(false);expect(runReplay(l,r).state.status).toBe('won');
  }
 });
 it.each([false,true])('preserves every sequential unlock after save/reload (practice=%s)',practice=>{
  let save=defaultSave();expect([...unlockedLevels([])]).toEqual(['01']);
  for(const [i,l] of LEVELS.entries()){
   expect(nextLevel(l.id)).toBe(LEVELS[i+1]?.id);
   recordWin(save,l.id,10,l.quota,practice);save=parseSave(serializeSave(save),true);
   const unlocked=unlockedLevels([...Object.keys(save.timed),...Object.keys(save.training)]);
   expect([...unlocked].sort((a,b)=>+a-+b)).toEqual(LEVELS.slice(0,Math.min(i+2,100)).map(l=>l.id));
  }
  expect(nextLevel('100')).toBeUndefined();expect(nextLevel('unknown')).toBeUndefined();
 });
});

it('keeps the seven retired maps playable for offline verification and separates their records',()=>{
  const save=defaultSave();
  expect(beforeSeven.map(l=>l.id)).toEqual(['27','38','59','60','68','76','90']);
  for(const old of beforeSeven as LevelDefinition[]){
    const id=old.id,oldHash=levelHash(old),current=LEVELS.find(l=>l.id===id)!;
    expect(LEGACY_LEVELS.some(l=>l.id===id&&levelHash(l)===oldHash)).toBe(true);
    expect(withPublishedMapRevisions({[id]:oldHash})[id]).toBe(levelHash(current));
    expect(levelHash(current)).not.toBe(oldHash);
    save.timed[id]={levelHash:oldHash,ticks:100,points:old.quota};
  }
  const restored=parseSave(serializeSave(save),true);
  const unlocked=unlockedLevels(Object.keys(restored.timed));
  for(const {id} of beforeSeven){
    expect(currentRecord(restored,id)).toBeUndefined();
    expect(unlocked.has(nextLevel(id)!)).toBe(true);
  }
});
