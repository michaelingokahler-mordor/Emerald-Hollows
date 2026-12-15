import {describe,expect,it} from 'vitest';
import {defaultSave,exportSave,importProgress,loadSave,openSaveSession,parseSave,SAVE_KEY,serializeSave,setProfile,writeSave,type PendingRun} from '../src/storage';
import {LEVELS} from '../src/levels';
import {solve} from '../tools/solution';

const a={id:'11111111-1111-4111-8111-111111111111',token:'a'.repeat(64)};
const b={id:'22222222-2222-4222-8222-222222222222',token:'b'.repeat(64)};
const proof=solve(LEVELS[0]).exportReplay();
function run():PendingRun{return {id:crypto.randomUUID(),replay:proof,status:'pending',serverId:crypto.randomUUID()};}
function memory(){
  const data=new Map<string,string>();
  return {data,getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>{data.set(k,v);}};
}

describe('save ownership across tabs',()=>{
  it('refuses stale checkpoints before rotating either copy, even on repeated unload',async()=>{
    const store=memory();
    const first=openSaveSession(store),second=openSaveSession(store);
    second.save.nickname='New';
    expect(await second.persist(second.save)).toBe(true);
    second.save.pending=[run()];
    expect(await second.persist(second.save)).toBe(true);
    const before=new Map(store.data);
    first.save.nickname='Stale';
    expect(await first.persist(first.save)).toBe(false);
    expect(await first.persist(first.save)).toBe(false);
    expect(store.data).toEqual(before);
    expect(loadSave(store).save).toEqual(second.save);
  });
  it('skips identical checkpoints and allows a newly opened tab to save',async()=>{
    const store=memory(),first=openSaveSession(store);
    await first.persist(first.save);
    first.save.nickname='First';
    await first.persist(first.save);
    const backup=store.getItem(SAVE_KEY+'.backup');
    await first.persist(first.save);
    expect(store.getItem(SAVE_KEY+'.backup')).toBe(backup);
    const next=openSaveSession(store);
    next.save.nickname='Second';
    await next.persist(next.save);
    expect(await first.persist(first.save)).toBe(false);
    expect(loadSave(store).save.nickname).toBe('Second');
  });
  it('can repair a corrupt primary without rotating it over a recovered backup',async()=>{
    const store=memory(),backup=serializeSave(defaultSave());
    store.setItem(SAVE_KEY,'{broken');
    store.setItem(SAVE_KEY+'.backup',backup);
    const tab=openSaveSession(store);
    expect(tab.recovered).toBe(true);
    tab.save.nickname='Repaired';
    expect(await tab.persist(tab.save)).toBe(true);
    expect(store.getItem(SAVE_KEY+'.backup')).toBe(backup);
    expect(loadSave(store).save.nickname).toBe('Repaired');
  });
  it('checks the stored version inside the write lock',async()=>{
    const store=memory();
    const locks={request:async(name:string,commit:()=>boolean)=>{
      expect(name).toBe(SAVE_KEY);
      writeSave(store,{...defaultSave(),nickname:'Concurrent'});
      return commit();
    }};
    const tab=openSaveSession(store,locks);
    expect(await tab.persist(tab.save)).toBe(false);
    expect(loadSave(store).save.nickname).toBe('Concurrent');
    expect(store.getItem(SAVE_KEY+'.backup')).toBeNull();
  });
});

describe('portable imports',()=>{
  it.each(['','   ','\n',null])('rejects empty strict input %j while a fresh install still works',raw=>{
    expect(()=>parseSave(raw,true)).toThrow();
    expect(parseSave(raw)).toEqual(defaultSave());
  });
  it('rejects an empty file without replacing current progress',()=>{
    const save={...defaultSave(),nickname:'Existing',pending:[run()]};
    const before=serializeSave(save);
    expect(()=>importProgress('',save)).toThrow();
    expect(serializeSave(save)).toBe(before);
  });
});

describe('profile recovery',()=>{
  it('retains the exact in-flight queue when restoring the same account',()=>{
    const save=defaultSave();
    save.profile=a;
    const queue=save.pending=[run()];
    setProfile(save,{...a});
    expect(save.pending).toBe(queue);
    expect(parseSave(serializeSave(save),true).pending).toEqual(queue);
  });
  it('isolates pending uploads across switches, reloads and portable imports',()=>{
    let save=defaultSave();
    save.profile=a;
    const first=run(),second=run();
    save.pending=[first];
    setProfile(save,b);
    expect(save.pending).toEqual([]);
    save.pending.push(second);
    const raw=serializeSave(save);
    expect(raw).not.toContain(a.token);
    save=parseSave(raw,true);
    expect(save.pending).toEqual([second]);
    const exported=exportSave(save);
    for(const secret of [a.id,b.id,b.token,first.id,second.id])expect(exported).not.toContain(secret);
    const foreign={...defaultSave(),nickname:'Imported',profile:a,pending:[run()]};
    setProfile(foreign,b);
    save=importProgress(serializeSave(foreign),save);
    expect(save.nickname).toBe('Imported');
    expect(save.profile).toEqual(b);
    expect(save.pending).toEqual([second]);
    setProfile(save,a);
    expect(save.pending).toEqual([first]);
    setProfile(save,b);
    expect(save.pending).toEqual([second]);
  });
});
