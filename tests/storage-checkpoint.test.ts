import {afterEach,describe,expect,it,vi} from 'vitest';
import {LEVELS} from '../src/levels';
import previousTimers from '../src/levels-v09.json';
import {Simulation,hash,levelHash,runReplay} from '../src/core/simulation';
import type {LevelDefinition} from '../src/core/types';
import {solve} from '../tools/solution';
import {defaultSave,loadSave,parseSave,recordWin,serializeSave,writeSave,SAVE_KEY,LEGACY_KEY} from '../src/storage';

function memoryStorage(){
  const values=new Map<string,string>();
  return {values,getItem:(key:string)=>values.get(key)??null,setItem:(key:string,value:string)=>{values.set(key,value);}};
}

afterEach(()=>vi.restoreAllMocks());

describe('checkpoint backup integrity without simulation work',()=>{
  it('rotates a long practice attempt without executing any simulation steps',()=>{
    const attempt=new Simulation(LEVELS[35],true);
    for(let i=0;i<1000;i++)attempt.step({});
    expect(attempt.state.status).toBe('playing');
    const save=defaultSave();save.suspended=attempt.exportReplay();
    const storage=memoryStorage(),previous=serializeSave(save);
    storage.values.set(SAVE_KEY,previous);
    save.nickname='After checkpoint';
    // Count actual work; the spy still executes the real simulation if called.
    const steps=vi.spyOn(Simulation.prototype,'step');
    writeSave(storage,save);
    expect(steps.mock.calls.length).toBe(0);
    expect(storage.getItem(SAVE_KEY+'.backup')).toBe(previous);
    expect(JSON.parse(storage.getItem(SAVE_KEY)!).data.nickname).toBe('After checkpoint');
  });

  it('preserves records, credentials, historical queued proofs and exact resumable inputs',()=>{
    const save=defaultSave(),attempt=new Simulation(LEVELS[0],true);
    attempt.step({direction:'right'});attempt.step({direction:'right',snap:true});
    save.suspended=attempt.exportReplay();save.language='de';save.lastLevel=35;save.practice=true;
    save.nickname='Minenfreund';save.music=.4;save.sfx=.7;save.branchProgress={'twisted-dwarves':'G1'};
    save.profile={id:'11111111-1111-4111-8111-111111111111',token:'a'.repeat(64)};
    recordWin(save,'01',36,8,false,8);recordWin(save,'02',40,8,true,8);
    const old=(previousTimers as LevelDefinition[])[0];
    save.pending=[{id:'22222222-2222-4222-8222-222222222222',replay:solve(old).exportReplay(),status:'pending',serverId:'server-run'}];
    const storage=memoryStorage(),previous=serializeSave(save);
    storage.values.set(SAVE_KEY,previous);
    writeSave(storage,save);
    expect(storage.getItem(SAVE_KEY+'.backup')).toBe(previous);
    expect(loadSave(storage)).toEqual({save,recovered:false});
    storage.values.set(SAVE_KEY,'{damaged');
    const recovered=loadSave(storage);
    expect(recovered).toEqual({save,recovered:true});
    expect(runReplay(LEVELS[0],recovered.save.suspended!).state).toEqual(attempt.state);
    expect(recovered.save.pending[0].replay.levelHash).toBe(levelHash(old));
  });

  it('still checks the complete suspended replay on actual load and import',()=>{
    const save=defaultSave(),attempt=new Simulation(LEVELS[0]);
    attempt.step({direction:'right'});attempt.step({direction:'right',snap:true});
    save.suspended={...attempt.exportReplay(),expectedHash:'00000000'};
    recordWin(save,'01',36,8,false,8);
    const raw=serializeSave(save),storage=memoryStorage();storage.values.set(SAVE_KEY,raw);
    expect(parseSave(raw,true).suspended).toBeUndefined();
    const loaded=loadSave(storage);
    expect(loaded.save.suspended).toBeUndefined();
    expect(loaded.save.timed['01']).toEqual(save.timed['01']);
    expect(loaded.recovered).toBe(false);
  });

  it.each([
    ['invalid JSON','{broken'],
    ['checksum mismatch',serializeSave(defaultSave()).replace('"music":0.28','"music":0.99')],
    ['unknown raw version','{"version":99}'],
    ['unknown wrapped version',JSON.stringify({format:'emerald-hollows-save',checksum:hash({version:99}),data:{version:99}})],
    ['null payload','null'],
  ])('does not replace a good backup with %s',(_label,corrupt)=>{
    const storage=memoryStorage(),backup=defaultSave();backup.nickname='Good backup';
    const previous=serializeSave(backup);storage.values.set(SAVE_KEY+'.backup',previous);storage.values.set(SAVE_KEY,corrupt);
    const current=defaultSave();current.nickname='Current save';writeSave(storage,current);
    expect(storage.getItem(SAVE_KEY+'.backup')).toBe(previous);
    expect(loadSave(storage)).toEqual({save:current,recovered:false});
    storage.values.set(SAVE_KEY,'{broken again');
    expect(loadSave(storage)).toEqual({save:backup,recovered:true});
  });

  it.each([1,2])('retains unwrapped version %i saves as recoverable backups',version=>{
    const storage=memoryStorage(),raw=JSON.stringify({version,lastLevel:5,timed:{'06':{ticks:64,points:24}},music:.3});
    const migrated=parseSave(raw,true);storage.values.set(SAVE_KEY,raw);
    writeSave(storage,migrated);
    expect(storage.getItem(SAVE_KEY+'.backup')).toBe(raw);
    storage.values.set(SAVE_KEY,'{broken');
    expect(loadSave(storage)).toEqual({save:migrated,recovered:true});
    storage.values.delete(SAVE_KEY);storage.values.delete(SAVE_KEY+'.backup');storage.values.set(LEGACY_KEY,raw);
    expect(loadSave(storage)).toEqual({save:migrated,recovered:false});
  });
});
