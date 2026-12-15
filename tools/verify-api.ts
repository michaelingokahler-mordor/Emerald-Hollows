import {scoreBreakdown} from '../src/core/scoring';
import {rulesFor,RULES_VERSION,BEETLE_RULES_VERSION,type Replay} from '../src/core/types';
import {compatibleRecord,type ServerRecord} from '../src/record-compatibility';
import {CHAPTER_TWO as V06} from '../src/chapter-two-v06';
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {LEVELS} from '../src/levels';
import {CHAPTER_TWO as V07} from '../src/chapter-two-v07';
import {REVISED_CAVES as V08} from '../src/chapter-two-v08';
import {LEGACY_LEVELS} from '../src/legacy-levels';
import previousTimers from '../src/levels-v09.json';
import previousFeedback from '../src/levels-v011-feedback.json';
import {levelHash,runReplay} from '../src/core/simulation';
import type {LevelDefinition} from '../src/core/types';
import {solve} from './solution';
const base=process.env.TEST_API??'http://127.0.0.1:8787';
if(!/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(base))throw new Error('This test creates fixture users; use a local API.');
async function call(path:string,body?:unknown,auth?:string,expected=200){
 const r=await fetch(base+path,{redirect:'error',signal:AbortSignal.timeout(15000),method:body===undefined?'GET':'POST',headers:{'Content-Type':'application/json',...(auth?{Authorization:'Bearer '+auth}:{})},body:body===undefined?undefined:JSON.stringify(body)});
 assert.equal(r.status,expected,`${path}: ${await r.clone().text()}`);return r.status===204?{}:r.json();
}
const suffix=Date.now().toString(36);
async function createPlayer(label:string){
  const nickname=label+' '+suffix;
  const {id,token}=await call('/profiles',{nickname},undefined,201);
  return {nickname,auth:id+'.'+token};
}
let verificationRequests=0;
async function verify(id:string,token:string,replay:Replay,expected='confirmed'){
  let cursor=0,requests=0;
  while(cursor<replay.inputs.length){
    const result=await call('/runs/'+id+'/verify',{},token);
    requests++;
    verificationRequests++;
    assert.ok(Number.isInteger(result.cursor)&&result.cursor>cursor&&result.cursor<=replay.inputs.length,
      replay.levelId+' verification stopped advancing at '+cursor);
    cursor=result.cursor;
    if(result.status==='pending')continue;
    assert.equal(result.status,expected,replay.levelId);
    if(expected==='confirmed')assert.equal(cursor,replay.inputs.length);
    return requests;
  }
  throw Error(replay.levelId+' still pending after the final input');
}
async function submit(replay:Replay,token:string,expected='confirmed'){
  const id=crypto.randomUUID();
  await call('/runs',{id,replay},token,201);
  return verify(id,token,replay,expected);
}
const health=await call('/health');
assert.equal(health.levels,LEVELS.length);
for(const rules of new Set(LEVELS.map(rulesFor)))assert.ok(health.supportedRules.includes(rules),rules);
const {nickname:nameA,auth}=await createPlayer('MinerA');
const {nickname:nameB,auth:other}=await createPlayer('MinerB');
const r=solve(LEVELS[0],80).exportReplay(),id=crypto.randomUUID();
await call('/runs',{id,replay:r},auth,201);
assert.equal((await call('/runs',{id,replay:r},auth)).id,id);
await call('/runs/'+id+'/verify',{},other,404);
assert.ok(await verify(id,auth,r)>1);
assert.equal((await call('/runs/'+id+'/verify',{},auth)).status,'confirmed');
const board=await call('/leaderboard/01');
assert.ok(board.entries.some((e:any)=>e.nickname===nameA&&e.ticks===r.inputs.length));
const restored=await call('/profile',undefined,auth);
assert.equal(restored.nickname,nameA);
assert.equal(restored.records[0].ticks,r.inputs.length);

// Exercise the published solutions against actual HTTP and D1. Keep headroom
// under the 60 uploads per profile per hour allowed by the production worker.
const batchSize=50;
let campaignRequests=0;
for(let start=0;start<LEVELS.length;start+=batchSize){
  const player=await createPlayer('Campaign '+start);
  const batch=LEVELS.slice(start,start+batchSize);
  const expected=[];
  for(const level of batch){
    const replay:Replay=JSON.parse(await readFile('public/replays/'+level.id+'.json','utf8'));
    const state=runReplay(level,replay).state;
    assert.equal(state.status,'won');
    const score=scoreBreakdown(level,state).total;
    campaignRequests+=await submit(replay,player.auth);
    const entries=(await call('/leaderboard/'+level.id)).entries;
    const entry=entries.find((e:any)=>e.nickname===player.nickname);
    assert.ok(entry&&entry.ticks===state.tick&&entry.score===score,'Leaderboard '+level.id);
    expected.push({level_id:level.id,level_hash:replay.levelHash,rules_version:replay.rulesVersion,ticks:state.tick,points:state.points,score});
  }
  const recovered=await call('/profile',undefined,player.auth);
  assert.deepEqual(recovered.records,expected);
  assert.deepEqual(recovered.archivedRecords,[]);
  console.log('Confirmed and restored',batch[0].id,'through',batch.at(-1)!.id);
}

// Select specific historical revisions independently of the archive's order.
const historical=[
  LEGACY_LEVELS.find(l=>l.id==='06'&&l.rulesVersion===BEETLE_RULES_VERSION)!,
  LEGACY_LEVELS.find(l=>l.id==='06'&&rulesFor(l)===RULES_VERSION)!,
  V06.find(l=>l.id==='20')!,V07.find(l=>l.id==='20')!,
  ...['15','16','18','19'].map(id=>V08.find(l=>l.id===id)!)
];
const archivedKeys=(records:ServerRecord[])=>records.map(r=>r.level_id+'/'+r.level_hash).sort();
for(const level of historical){
  await submit(solve(level).exportReplay(),auth);
  assert.ok(!(await call('/leaderboard/'+level.id)).entries.some((e:any)=>e.nickname===nameA));
}
const recovered=await call('/profile',undefined,auth);
assert.deepEqual(recovered.records,restored.records);
assert.deepEqual(archivedKeys(recovered.archivedRecords),historical.map(l=>l.id+'/'+levelHash(l)).sort());

// Some old maps still qualify under today's timer. Check each published
// revision, accounting for duplicates shared between release fixtures.
const legacy=await createPlayer('Archive');
const current=new Set<string>(),archived=new Set<string>();
async function fixture(version:string,id:string){
  const replay:Replay=JSON.parse(await readFile(`tests/fixtures/replays-${version}/${id}.json`,'utf8'));
  assert.equal(replay.levelId,id);
  await submit(replay,legacy.auth);
  const level=LEVELS.find(l=>l.id===id)!;
  const eligible=replay.rulesVersion===rulesFor(level)&&compatibleRecord(level,{levelHash:replay.levelHash,ticks:replay.inputs.length});
  if(eligible)current.add(id);
  else archived.add(id+'/'+replay.levelHash);
  const entries=(await call('/leaderboard/'+id)).entries;
  assert.equal(entries.some((e:any)=>e.nickname===legacy.nickname),current.has(id),version+'/'+id);
}
async function checkArchive(){
  const profile=await call('/profile',undefined,legacy.auth);
  assert.deepEqual(profile.records.map((r:ServerRecord)=>r.level_id).sort(),[...current].sort());
  assert.deepEqual(archivedKeys(profile.archivedRecords),[...archived].sort());
}
for(let n=1;n<=40;n++)await fixture('v010',String(n).padStart(2,'0'));
await checkArchive();
for(const level of previousFeedback)await fixture('v011',level.id);
await checkArchive();

await call('/runs',{id:crypto.randomUUID(),replay:{...r,practice:true}},auth,400);
await call('/runs',{id:crypto.randomUUID(),replay:{...r,inputs:[{direction:'cheat'}]}},auth,400);
await submit({...r,expectedHash:'aaaaaaaa'},auth,'rejected');
const denied=await fetch(base+'/profiles',{method:'POST',headers:{Origin:'https://untrusted.example','Content-Type':'application/json'},body:'{}'});assert.equal(denied.status,403);

// Equal time uses score as a tiebreaker. A faster low-score run still ranks first.
const {nickname:nameC,auth:third}=await createPlayer('MinerC');
const pad=(route:string,ticks:number)=>route.replace('walk 33 3',`walk 33 4; wait ${ticks}; walk 33 3`);
const east='harvest 20 9 11 11; harvest 8 5 11 15; walk 33 21; walk 33 3';
const highLevel={...LEVELS[7],route:pad(LEVELS[7].route,20)},lowLevel={...LEVELS[7],route:pad(east,2)},fastLevel={...LEVELS[7],route:east};
const highSim=solve(highLevel),lowSim=solve(lowLevel),fastSim=solve(fastLevel);
assert.equal(highSim.state.tick,lowSim.state.tick);assert.ok(fastSim.state.tick<lowSim.state.tick);assert.ok(scoreBreakdown(highLevel,highSim.state).total>scoreBreakdown(lowLevel,lowSim.state).total);
await submit(lowSim.exportReplay(),auth);await submit(highSim.exportReplay(),other);await submit(fastSim.exportReplay(),third);
let scored=(await call('/leaderboard/08')).entries;const rank=(name:string)=>scored.find((e:any)=>e.nickname===name).rank;
assert.ok(rank(nameC)<rank(nameB)&&rank(nameB)<rank(nameA));
await submit(solve(highLevel).exportReplay(),auth);scored=(await call('/leaderboard/08')).entries;assert.equal(rank(nameA),rank(nameB));
await submit(solve({...highLevel,route:pad(LEVELS[7].route,21)}).exportReplay(),auth);const best=(await call('/profile',undefined,auth)).records.find((r:any)=>r.level_id==='08');assert.equal(best.ticks,highSim.state.tick);assert.equal(best.score,scoreBreakdown(highLevel,highSim.state).total);assert.equal(best.points,40);

const oldTimer=(previousTimers as LevelDefinition[])[0];
await submit(solve(oldTimer,140).exportReplay(),third);
assert.ok(!(await call('/leaderboard/01')).entries.some((e:any)=>e.nickname===nameC));
assert.ok((await call('/profile',undefined,third)).archivedRecords.some((r:any)=>r.level_id==='01'));
await submit(solve(oldTimer,40).exportReplay(),third);
await submit(solve(LEVELS[0],41).exportReplay(),third);
const compatible=(await call('/leaderboard/01')).entries.filter((e:any)=>e.nickname===nameC);
assert.equal(compatible.length,1);assert.equal(compatible[0].ticks,76);
const recoveredTimer=(await call('/profile',undefined,third)).records.filter((r:any)=>r.level_id==='01');
assert.equal(recoveredTimer.length,1);assert.equal(recoveredTimer[0].ticks,76);assert.equal(recoveredTimer[0].level_hash,levelHash(LEVELS[0]));
const report={
  date:new Date().toISOString(),target:'local Wrangler/D1',status:'PASS',
  campaignLevels:LEVELS.length,campaignRequests,verificationRequests,
  checks:[
    'profile creation, ownership, idempotent upload and final status',
    'bounded verification with forward progress on every chunk',
    'published timed solutions, leaderboard times and scores, complete profile recovery',
    'historical chapter revisions excluded from current boards and restored as archived',
    'exact v0.10 and v0.11 fixtures checked against current map and timer eligibility',
    'practice rejection, invalid inputs, wrong final hash and CORS',
    'time first, score tiebreaker, shared rank, slower runs preserve the faster record',
    'over-limit timer archived, compatible timer records merged once per profile'
  ]
};
await writeFile('artifacts/api-verification.json',JSON.stringify(report,null,2)+'\n');
console.log(report);
