import {decodeAttempt,encodeAttempt,resumeAttempt,type SavedAttempt} from './attempt';
import { LEVELS } from './levels';
import {compatibleRecord} from './record-compatibility';
import { Simulation, hash, runReplay, levelHash } from './core/simulation';
import type { Replay } from './core/types';
import { checkedReplay, replayLevel } from './core/replay-validation';
import {scoreBreakdown,betterResult} from './core/scoring';
export interface RecordEntry {ticks:number;points:number;score?:number;levelHash?:string}
function replayScore(replay:Replay):number {try{const level=replayLevel(replay,true);return level?scoreBreakdown(level,runReplay(level,replay).state).total:0;}catch{return 0;}}
export interface PendingRun {id:string;replay:Replay;serverId?:string;status:'pending'|'confirmed'|'rejected'}
export function compactRuns(runs:PendingRun[]):PendingRun[]{
  const waiting=new Map<string,PendingRun>();
  for(const run of runs){
    if(run.status!=='pending')continue;
    const key=[run.replay.levelId,run.replay.levelHash,run.replay.rulesVersion].join('/');
    const best=waiting.get(key);
    if(!best||run.replay.inputs.length<best.replay.inputs.length||run.replay.inputs.length===best.replay.inputs.length&&replayScore(run.replay)>replayScore(best.replay))waiting.set(key,run);
  }
  return [...waiting.values(),...runs.filter(r=>r.status!=='pending').slice(-10)];
}
export interface SaveData {
  version:2;language:'de'|'en';lastLevel:number;practice:boolean;timed:Record<string,RecordEntry>;training:Record<string,RecordEntry>;
  music:number;sfx:number;nickname:string;profile?:{id:string;token:string};pending:PendingRun[];
  // Only the active profile has credentials or may submit its pending runs.
  pendingByProfile?:Record<string,PendingRun[]>;
  suspended?:SavedAttempt;branchProgress:Record<string,string>;
}
const LEGACY_HASHES:Record<string,string>={"10": "592c4b7d", "01": "29fef008", "02": "2159bbe9", "03": "e120b85c", "04": "40ed9567", "05": "e7a38645", "06": "1469a043", "07": "cc4a57a4", "08": "41597140", "09": "a3033323"};
export const SAVE_KEY='emerald-hollows.save.v2';
export const LEGACY_KEY='crystal-delve.save.v1';
export const defaultSave=():SaveData=>({version:2,language:'en',lastLevel:0,practice:false,timed:{},training:{},music:0.28,sfx:0.65,nickname:'',pending:[],branchProgress:{}});
export function normalizeName(value:string):string{return value.normalize('NFKC').trim().replace(/\s+/g,' ').slice(0,24);}
export function validName(value:string):boolean{return /^[\p{L}\p{N}][\p{L}\p{N} _-]{1,23}$/u.test(value);}
function decodeSave(raw:string){
  let x=JSON.parse(raw);
  if(x?.format==='emerald-hollows-save'){
    if(x.checksum!==hash(x.data))throw new Error('Beschädigte Sicherung.');
    x=x.data;
  }
  if(!x||![1,2].includes(x.version))throw new Error('Unbekannte Speicherversion.');
  return x;
}
const profileId=/^[0-9a-f-]{36}$/;
function parseRuns(value:unknown):PendingRun[]{
  if(!Array.isArray(value))return [];
  const runs:PendingRun[]=[];
  for(const p of value){
    try{
      if(typeof p.id!=='string'||!profileId.test(p.id)||!['pending','confirmed','rejected'].includes(p.status))continue;
      const replay=checkedReplay(p.replay,false,true);
      runs.push({id:p.id,replay,status:p.status,...(typeof p.serverId==='string'?{serverId:p.serverId}:{})});
    }catch{/* Invalid queue items never prevent loading. */}
  }
  return compactRuns(runs);
}

export function setProfile(save:SaveData,profile:NonNullable<SaveData['profile']>):void{
  const previous=save.profile?.id;
  if(previous!==profile.id){
    const waiting=save.pending.filter(run=>run.status==='pending');
    if(previous&&waiting.length)(save.pendingByProfile??={})[previous]=waiting;
    save.pending=save.pendingByProfile?.[profile.id]??[];
    if(save.pendingByProfile){
      delete save.pendingByProfile[profile.id];
      if(!Object.keys(save.pendingByProfile).length)delete save.pendingByProfile;
    }
  }
  save.profile=profile;
}

export function parseSave(raw:string|null,strict=false,includeAttempt=true):SaveData {
  const base=defaultSave();
  if(!raw){
    if(strict)throw new Error('Leere Sicherung.');
    return base;
  }
  try{
    const x=decodeSave(raw);
    for(const bucket of ['timed','training'] as const){
      if(x[bucket]&&typeof x[bucket]==='object')for(const [id,r]of Object.entries(x[bucket])){
        const v=r as RecordEntry;
        if(v&&LEVELS.some(l=>l.id===id)&&Number.isInteger(v.ticks)&&v.ticks>0&&Number.isInteger(v.points)&&v.points>=0)base[bucket][id]={ticks:v.ticks,points:v.points,...(Number.isInteger(v.score)&&v.score!>=v.points?{score:v.score}:{}),levelHash:typeof v.levelHash==='string'?v.levelHash:LEGACY_HASHES[id]};
      }
    }
    base.lastLevel=Number.isInteger(x.lastLevel)?Math.min(x.version===1?5:LEVELS.length-1,Math.max(0,x.lastLevel)):0;
    base.practice=x.practice===true;
    for(const key of ['music','sfx'] as const)if(Number.isFinite(x[key]))base[key]=Math.min(1,Math.max(0,x[key]));
    if(x.version===2){
      if(x.language==='de'||x.language==='en')base.language=x.language;
      if(typeof x.nickname==='string')base.nickname=normalizeName(x.nickname);
      if(x.profile&&typeof x.profile.id==='string'&&profileId.test(x.profile.id)&&typeof x.profile.token==='string'&&/^[0-9a-f]{64}$/.test(x.profile.token))base.profile=x.profile;
      base.pending=parseRuns(x.pending);
      if(x.pendingByProfile&&typeof x.pendingByProfile==='object'){
        for(const [id,value] of Object.entries(x.pendingByProfile)){
          if(!profileId.test(id)||id===base.profile?.id)continue;
          const waiting=parseRuns(value).filter(run=>run.status==='pending');
          if(waiting.length)(base.pendingByProfile??={})[id]=waiting;
        }
      }
      if(includeAttempt&&x.suspended){try{
        const r=checkedReplay(decodeAttempt(x.suspended),true,true),l=LEVELS.find(l=>l.id===r.levelId)!;
        const original=resumeAttempt(replayLevel(r,true)!,r);
        if(original.state.status==='playing'&&compatibleRecord(l,{levelHash:r.levelHash,ticks:r.inputs.length},r.practice)){
          if(r.levelHash===levelHash(l))base.suspended=r;
          else{const resumed=new Simulation(l,r.practice);for(const input of r.inputs)resumed.step(input);if(resumed.state.status==='playing')base.suspended=resumed.exportReplay();}
        }
      }catch{/* Outdated attempt: retain records. */}}
      if(x.branchProgress&&typeof x.branchProgress==='object')for(const [k,v]of Object.entries(x.branchProgress))if(/^[a-z-]+$/.test(k)&&typeof v==='string'&&/^[A-Z0-9]{1,5}$/.test(v))base.branchProgress[k]=v;
    }
    return base;
  }catch(error){if(strict)throw error;return base;}
}
export function serializeSave(save:SaveData):string{
  const data=save.suspended?.practiceState?{...save,suspended:encodeAttempt(save.suspended)}:save;
  return JSON.stringify({format:'emerald-hollows-save',checksum:hash(data),data});
}
export function loadSave(storage:Pick<Storage,'getItem'>,primary=storage.getItem(SAVE_KEY)):{save:SaveData;recovered:boolean}{
  let damaged=false;
  for(const key of [SAVE_KEY,SAVE_KEY+'.backup',LEGACY_KEY]){
    const raw=key===SAVE_KEY?primary:storage.getItem(key);if(!raw)continue;
    try{return{save:parseSave(raw,true),recovered:damaged};}catch{damaged=true;}
  }
  return{save:defaultSave(),recovered:damaged};
}
type SaveStorage=Pick<Storage,'getItem'|'setItem'>;
interface SaveLocks {request(name:string,commit:()=>boolean):Promise<boolean>}

function writeSnapshot(storage:SaveStorage,previous:string|null,next:string):void{
  if(previous===next&&storage.getItem(SAVE_KEY+'.backup'))return;
  // Backup rotation checks integrity; full replay validation belongs to load/import.
  if(previous){try{decodeSave(previous);storage.setItem(SAVE_KEY+'.backup',previous);}catch{/* Never rotate corrupt data over a good backup. */}}
  storage.setItem(SAVE_KEY,next);
}

export function writeSave(storage:SaveStorage,save:SaveData):void{
  writeSnapshot(storage,storage.getItem(SAVE_KEY),serializeSave(save));
}

// The exact bytes read at startup also cover absent, legacy and corrupt primary
// saves. Never adopt another tab's revision without loading its contents.
export function openSaveSession(storage:SaveStorage,locks?:SaveLocks){
  let expected=storage.getItem(SAVE_KEY);
  const loaded=loadSave(storage,expected);
  const isCurrent=()=>storage.getItem(SAVE_KEY)===expected;
  async function persist(save:SaveData):Promise<boolean>{
    const next=serializeSave(save);
    const commit=()=>{
      if(!isCurrent())return false;
      writeSnapshot(storage,expected,next);
      expected=next;
      return true;
    };
    return locks?locks.request(SAVE_KEY,commit):commit();
  }
  return {...loaded,isCurrent,persist};
}

export function importProgress(raw:string,save:SaveData):SaveData{
  const imported=parseSave(raw,true,false);
  return {...imported,profile:save.profile,pending:save.pending,pendingByProfile:save.pendingByProfile,suspended:undefined};
}
export function exportSave(save:SaveData):string{
  // Portable progress excludes account secrets and unverified runs.
  return serializeSave({...save,profile:undefined,pending:[],pendingByProfile:undefined,suspended:undefined});
}
export function recordWin(save:SaveData,id:string,ticks:number,points:number,practice:boolean,score=points):void{
  const bucket=practice?save.training:save.timed;
  const revision=levelHash(LEVELS.find(l=>l.id===id)!);
  const previous=bucket[id];
  if(!previous||!compatibleRecord(LEVELS.find(l=>l.id===id)!,previous,practice)||betterResult(ticks,score,{ticks:previous.ticks,score:previous.score??previous.points})||ticks===previous.ticks&&previous.score===undefined&&score===previous.points)bucket[id]={ticks,points,score,levelHash:revision};
}

export function currentRecord(save:SaveData,id:string):RecordEntry|undefined {const r=(save.practice?save.training:save.timed)[id];return r&&compatibleRecord(LEVELS.find(l=>l.id===id)!,r,save.practice)?r:undefined;}
