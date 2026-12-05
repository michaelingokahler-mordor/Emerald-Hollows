import {describe,it,expect} from 'vitest';
import {LEVELS} from '../src/levels';
import {HEART_CAVES,HEART_ALTERNATES} from '../src/chapter-ten';
import {levelHash} from '../src/core/simulation';
import {nextLevel,unlockedLevels} from '../src/campaign';
import {replayChoices} from '../src/replay-choices';
import {translate} from '../src/i18n';
import previous from '../artifacts/heart-preexisting-hashes.json';
import {withRevisedChapterSix} from '../tools/chapter-six-hash-revision';

describe('chapter ten integration during parallel campaign development',()=>{
  it('registers precisely the ten final caves and preserves previous map revisions',()=>{
    expect(HEART_CAVES.map(l=>Number(l.id))).toEqual([91,92,93,94,95,96,97,98,99,100]);
    expect(LEVELS.map(l=>Number(l.id))).toEqual(LEVELS.map(l=>Number(l.id)).sort((a,b)=>a-b));
    for(const l of HEART_CAVES)expect(LEVELS.find(e=>e.id===l.id)).toBe(l);
    for(const [id,hash] of Object.entries(withRevisedChapterSix(previous)))expect(levelHash(LEVELS.find(l=>l.id===id)!)).toBe(hash);
  });
  it('does not silently skip an unfinished numeric chapter and unlocks 91 after 90 when present',()=>{
    const gap={id:'test',title:'test',main:['79','80','91','92','100'],branches:[]};
    expect(nextLevel('80',gap)).toBeUndefined();expect(unlockedLevels(['80'],gap).has('91')).toBe(false);
    const full={...gap,main:['89','90','91','92','100']};
    expect(nextLevel('90',full)).toBe('91');expect(nextLevel('91',full)).toBe('92');expect(nextLevel('100',full)).toBeUndefined();
  });
  it('publishes labels for every actual alternative and localizes the final chapter',()=>{
    for(const l of HEART_CAVES){
      expect(Object.keys(replayChoices[l.id]??{}).sort()).toEqual(Object.keys(HEART_ALTERNATES[l.id]??{}).sort());
      for(const [de,en] of Object.values(replayChoices[l.id]??{}))expect(translate(de,'en')).toBe(en);
    }
    expect(translate('X · Das Herz des Berges','en')).toBe('X · The Heart of the Mountain');
  });
});
