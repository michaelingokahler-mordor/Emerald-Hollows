import {describe,it,expect} from 'vitest';
import {readFileSync,readdirSync} from 'node:fs';
import {LEVELS,LEVELS_V011} from '../src/levels';
import {levelHash,runReplay,Simulation} from '../src/core/simulation';
import {replayLevel,checkedReplay} from '../src/core/replay-validation';
import {currentServerRecords} from '../src/record-compatibility';
import {rulesFor,type Replay} from '../src/core/types';
import {parseSave,currentRecord,defaultSave} from '../src/storage';
import {unlockedLevels} from '../src/campaign';
import {replayChoices} from '../src/replay-choices';
import {translate} from '../src/i18n';
import {verifyChunk} from '../server/worker';
import previous from './fixtures/replays-v011.json';

const kept=new Set(['01','02','05','11','14','18','24','34','35','36','40']);
const archived=previous as Record<string,Replay>;
describe('published campaign, selection and offline history',()=>{
  it('keeps current records only for untouched gameplay revisions and keeps the campaign unlocked',()=>{
    const save=defaultSave();
    for(const l of LEVELS_V011)save.timed[l.id]={ticks:archived[l.id].inputs.length,points:l.quota,levelHash:archived[l.id].levelHash};
    save.pending=[{id:crypto.randomUUID(),replay:archived['32'],status:'pending'}];
    const restored=parseSave(JSON.stringify(save),true);
    expect(restored.pending).toEqual(save.pending);
    expect([...unlockedLevels(Object.keys(restored.timed))].sort()).toEqual(LEVELS.slice(0,41).map(l=>l.id));
    for(const [i,l] of LEVELS.slice(0,LEVELS_V011.length).entries()){
      const old=LEVELS_V011[i],changed=!kept.has(l.id);
      expect(levelHash(old),l.id).toBe(archived[l.id].levelHash);
      expect(levelHash(l)!==levelHash(old),l.id).toBe(changed);
      expect(!!currentRecord(restored,l.id),l.id).toBe(!changed);
      const row={level_id:l.id,level_hash:levelHash(old),rules_version:rulesFor(old),ticks:save.timed[l.id].ticks,points:l.quota,score:l.quota};
      expect(currentServerRecords([l],[row]),l.id).toHaveLength(changed?0:1);
      expect(replayLevel(archived[l.id])!==undefined,l.id).toBe(!changed);
    }
  });
  it('accepts all 57 previously shipped proofs using their exact original map in server chunks',()=>{
    expect(Object.keys(archived)).toHaveLength(57);
    for(const [name,r] of Object.entries(archived)){
      expect(checkedReplay(r,false,true)).toBe(r);
      expect(runReplay(replayLevel(r,true)!,r).state.status,name).toBe('won');
      let run={id:'offline',profile_id:'local',replay:JSON.stringify(r),state:null as string|null,cursor:0,status:'pending'};
      while(run.status==='pending'){const v=verifyChunk(run);run={...run,state:JSON.stringify(v.state),cursor:v.cursor,status:v.status};}
      expect(run.status,name).toBe('confirmed');
    }
  });
  it('publishes a matching main proof and every bilingual alternative for each campaign cave',()=>{
    expect(LEVELS.length).toBeGreaterThanOrEqual(70);
    for(const l of LEVELS){
      for(const [variant,label] of Object.entries(replayChoices[l.id]??{})){
        expect(translate(label[0],'en')).toBe(label[1]);
        const r=JSON.parse(readFileSync('public/replays/'+l.id+'-'+variant+'.json','utf8'));
        expect(r.levelHash).toBe(levelHash(l));
      }
      const r=JSON.parse(readFileSync('public/replays/'+l.id+'.json','utf8'));
      expect(r.levelHash).toBe(levelHash(l));expect(r.levelId).toBe(l.id);
      for(const s of l.lookouts??[]){
        expect(s.at.x>=s.room.x&&s.at.y>=s.room.y&&s.at.x<s.room.x+s.room.width&&s.at.y<s.room.y+s.room.height,l.id+JSON.stringify(s)).toBe(true);
        const sim=new Simulation(l);
        expect(['wall','steel'].includes(sim.terrainAt(s.at.x,s.at.y)),l.id+JSON.stringify(s.at)).toBe(false);
      }
    }
    for(const name of readdirSync('public/replays').filter(f=>f.endsWith('.json'))){
      const r=JSON.parse(readFileSync('public/replays/'+name,'utf8'));
      expect(runReplay(replayLevel(checkedReplay(r))!,r).state.status,name).toBe('won');
    }
  });
});
