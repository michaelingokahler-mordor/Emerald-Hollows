import {afterEach,beforeEach,describe,expect,it,vi} from 'vitest';
import {OnlineService} from '../src/online';
import {compactRuns,setProfile,defaultSave,parseSave,serializeSave,type SaveData} from '../src/storage';
import {LEVELS} from '../src/levels';
import {solve} from '../tools/solution';

const firstId='11111111-1111-4111-8111-111111111111';
const secondId='22222222-2222-4222-8222-222222222222';
const replay=solve(LEVELS[0]).exportReplay();
function queuedSave():SaveData{
  const save=defaultSave();
  save.profile={id:'33333333-3333-4333-8333-333333333333',token:'a'.repeat(64)};
  save.timed['01']={ticks:replay.inputs.length,points:8,score:8,levelHash:replay.levelHash};
  save.pending=[{id:firstId,replay:structuredClone(replay),status:'pending'},{id:secondId,replay:structuredClone(replay),status:'pending'}];
  return save;
}
const json=(value:unknown,status=200)=>Response.json(value,{status});
beforeEach(()=>vi.stubGlobal('navigator',{onLine:true}));
afterEach(()=>vi.unstubAllGlobals());

describe('online queue progress and durable retries',()=>{
  it.each([400,409,413,415,422])('preserves a refused proof as pending and uploads later runs after HTTP %i',async status=>{
    const save=queuedSave(),originalProof=save.pending[0].replay;
    const retained=JSON.stringify({profile:save.profile,timed:save.timed,training:save.training});
    vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
      if(url.endsWith('/verify'))return json({status:'confirmed'});
      const body=JSON.parse(options.body as string);
      return body.id===firstId?json({error:'replay'},status):json({id:body.id},201);
    });
    const online=new OnlineService();online.base='http://local';const snapshots:string[]=[];
    await online.sync(save,()=>snapshots.push(JSON.stringify(save.pending)));
    expect(save.pending.map(r=>r.status)).toEqual(['pending','confirmed']);
    expect(save.pending[0].replay).toBe(originalProof);
    expect(JSON.stringify({profile:save.profile,timed:save.timed,training:save.training})).toBe(retained);
    expect(JSON.parse(snapshots.at(-1)!)[0].status).toBe('pending');
    expect(online.message).not.toBe('Alle wartenden Durchläufe wurden geprüft.');
    expect(online.busy).toBe(false);
  });

  it('retains a refused proof through queue compaction and save reload, then confirms it after the server is corrected',async()=>{
    const save=queuedSave(),originalProof=structuredClone(save.pending[0].replay);let corrected=false;
    vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
      if(url.endsWith('/verify'))return json({status:'confirmed'});
      const id=JSON.parse(options.body as string).id;
      return id===firstId&&!corrected?json({error:'too_large'},413):json({id},201);
    });
    const online=new OnlineService();online.base='http://local';
    await online.sync(save,()=>{});
    const history=Array.from({length:11},()=>({id:crypto.randomUUID(),replay:structuredClone(replay),status:'confirmed' as const}));
    save.pending=compactRuns([...save.pending,...history]);
    const restored=parseSave(serializeSave(save),true);
    expect(restored.pending.find(r=>r.id===firstId)?.replay).toEqual(originalProof);
    expect(restored.pending.find(r=>r.id===firstId)?.status).toBe('pending');
    corrected=true;await online.sync(restored,()=>{});
    expect(restored.pending.find(r=>r.id===firstId)?.status).toBe('confirmed');
    expect(restored.pending.find(r=>r.id===firstId)?.replay).toEqual(originalProof);
  });

  it.each([401,403,408,429,500,502,503,504])('preserves pending proofs and credentials across retryable HTTP %i',async status=>{
    const save=queuedSave(),before=JSON.stringify(save);let fail=true;
    vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
      if(fail){fail=false;return json({error:'temporarily_unavailable'},status);}
      if(url.endsWith('/verify'))return json({status:'confirmed'});
      return json({id:JSON.parse(options.body as string).id},201);
    });
    const online=new OnlineService();online.base='http://local';let writes=0;
    await online.sync(save,()=>writes++);
    expect(JSON.stringify(save)).toBe(before);
    expect(writes).toBe(0);
    expect(online.busy).toBe(false);
    await online.sync(save,()=>writes++);
    expect(save.pending.map(r=>r.status)).toEqual(['confirmed','confirmed']);
    expect(save.profile).toEqual(JSON.parse(before).profile);
  });

  it('keeps an uploaded run retryable after verification loses its connection',async()=>{
    const save=queuedSave();let disconnect=true;
    vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
      if(url.endsWith('/verify')){
        if(disconnect){disconnect=false;throw new TypeError('Failed to fetch');}
        return json({status:'confirmed'});
      }
      return json({id:JSON.parse(options.body as string).id},201);
    });
    const online=new OnlineService();online.base='http://local';
    await online.sync(save,()=>{});
    expect(save.pending.map(r=>r.status)).toEqual(['pending','pending']);
    expect(save.pending[0].serverId).toBe(firstId);
    await online.sync(save,()=>{});
    expect(save.pending.map(r=>r.status)).toEqual(['confirmed','confirmed']);
  });

  it('preserves an unsubmitted proof after a network failure and retries it later',async()=>{
    const save=queuedSave(),before=JSON.stringify(save);let disconnect=true;
    vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
      if(disconnect){disconnect=false;throw new TypeError('Failed to fetch');}
      if(url.endsWith('/verify'))return json({status:'confirmed'});
      return json({id:JSON.parse(options.body as string).id},201);
    });
    const online=new OnlineService();online.base='http://local';
    await online.sync(save,()=>{throw Error('A failed upload must not change the save.');});
    expect(JSON.stringify(save)).toBe(before);
    await online.sync(save,()=>{});
    expect(save.pending.map(r=>r.status)).toEqual(['confirmed','confirmed']);
  });
});

describe('configuration after offline startup',()=>{
  it('retries configuration on reconnect and submits the saved queue',async()=>{
    const save=queuedSave(),profile=structuredClone(save.profile);let connected=false;
    vi.stubGlobal('navigator',{get onLine(){return connected;}});
    vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
      if(!connected)throw new TypeError('Offline');
      if(url.endsWith('online.json'))return json({apiBase:'http://127.0.0.1:8787'});
      if(url.endsWith('/verify'))return json({status:'confirmed'});
      return json({id:JSON.parse(options.body as string).id},201);
    });
    const online=new OnlineService();await online.configure();
    expect(online.base).toBe('');
    await online.sync(save,()=>{});
    expect(save.pending.map(r=>r.status)).toEqual(['pending','pending']);
    connected=true;await online.sync(save,()=>{});
    expect(online.base).toBe('http://127.0.0.1:8787');
    expect(save.pending.map(r=>r.status)).toEqual(['confirmed','confirmed']);
    expect(save.profile).toEqual(profile);
  });

  it('reconnects configuration before a player has created a profile',async()=>{
    const online=new OnlineService(),save=defaultSave(),before=JSON.stringify(save);
    vi.stubGlobal('fetch',async()=>json({apiBase:'https://example.test/api'}));
    await online.sync(save,()=>{throw Error('Configuration must not rewrite a save.');});
    expect(online.base).toBe('https://example.test/api');
    expect(JSON.stringify(save)).toBe(before);
  });

  it('preserves the queue when configuration is unavailable and succeeds on a later sync',async()=>{
    const online=new OnlineService(),save=queuedSave(),before=JSON.stringify(save);let unavailable=true;
    vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
      if(url.endsWith('online.json')){
        if(unavailable){unavailable=false;throw new TypeError('Offline');}
        return json({apiBase:'http://127.0.0.1:8787'});
      }
      if(url.endsWith('/verify'))return json({status:'confirmed'});
      return json({id:JSON.parse(options.body as string).id},201);
    });
    await online.sync(save,()=>{});
    expect(JSON.stringify(save)).toBe(before);expect(online.busy).toBe(false);
    await online.sync(save,()=>{});
    expect(save.pending.map(r=>r.status)).toEqual(['confirmed','confirmed']);
  });

  it('shares an in-progress reconnect with overlapping sync calls',async()=>{
    const online=new OnlineService(),save=queuedSave();let configure!:(response:Response)=>void;
    const waiting=new Promise<Response>(resolve=>{configure=resolve;});
    const uploaded:string[]=[];
    vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
      if(url.endsWith('online.json'))return waiting;
      if(url.endsWith('/verify'))return json({status:'confirmed'});
      const id=JSON.parse(options.body as string).id;uploaded.push(id);return json({id},201);
    });
    const first=online.sync(save,()=>{}),overlapping=online.sync(save,()=>{});
    configure(json({apiBase:'http://127.0.0.1:8787'}));
    await Promise.all([first,overlapping]);
    expect(save.pending.map(r=>r.status)).toEqual(['confirmed','confirmed']);
    expect(uploaded).toEqual([firstId,secondId]);
    expect(online.busy).toBe(false);
  });
});

it('stops verifying a pending run when the active profile changes mid-upload',async()=>{
  const save=queuedSave(),original=save.profile!;
  save.pending=save.pending.slice(0,1);
  const calls:string[]=[];
  vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
    calls.push(url);
    expect((options.headers as Record<string,string>).Authorization).toBe('Bearer '+original.id+'.'+original.token);
    if(url.endsWith('/verify'))return json({status:'confirmed'});
    setProfile(save,{id:secondId,token:'b'.repeat(64)});
    return json({id:firstId},201);
  });
  const online=new OnlineService();online.base='http://local';
  await online.sync(save,()=>{});
  expect(calls).toEqual(['http://local/runs']);
  expect(save.pending).toEqual([]);
  setProfile(save,original);
  expect(save.pending[0].serverId).toBe(firstId);
  await online.sync(save,()=>{});
  expect(save.pending[0].status).toBe('confirmed');
});

describe('recovery after a server run goes missing',()=>{
  it('resubmits the same proof and ID when a stored server ID returns 404',async()=>{
    const save=queuedSave();
    save.pending.length=1;
    save.pending[0].serverId='lost';
    const calls:string[]=[],uploads:unknown[]=[],snapshots:string[]=[];
    vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
      calls.push(url);
      if(url.endsWith('/lost/verify'))return json({error:'run'},404);
      if(url.endsWith('/verify'))return json({status:'confirmed'});
      uploads.push(JSON.parse(String(options.body)));
      return json({id:firstId},201);
    });
    const online=new OnlineService();online.base='http://local';
    await online.sync(save,()=>snapshots.push(serializeSave(save)));
    expect(uploads).toEqual([{id:firstId,replay}]);
    expect(calls).toHaveLength(3);
    expect(parseSave(snapshots[0],true).pending[0].serverId).toBeUndefined();
    expect(save.pending[0]).toMatchObject({status:'confirmed',serverId:firstId});
  });

  it('bounds repeated 404s, lets later runs upload and retries on a later sync',async()=>{
    const save=queuedSave();
    save.pending[0].serverId=firstId;
    save.pending[1].replay=solve(LEVELS[1]).exportReplay();
    let missing=true,attempts=0;
    vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
      if(url.endsWith('/verify')){
        if(url.includes(firstId)&&missing){
          if(++attempts>2)throw Error('Unbounded retry');
          return json({error:'run'},404);
        }
        return json({status:'confirmed'});
      }
      return json({id:JSON.parse(String(options.body)).id},201);
    });
    const online=new OnlineService();online.base='http://local';
    await online.sync(save,()=>{});
    expect(attempts).toBe(2);
    expect(save.pending.map(r=>r.status)).toEqual(['pending','confirmed']);
    const restored=parseSave(serializeSave(save),true);
    expect(restored.pending[0].serverId).toBeUndefined();
    missing=false;
    await online.sync(restored,()=>{});
    expect(restored.pending.map(r=>r.status)).toEqual(['confirmed','confirmed']);
  });

  it('checks server support again before re-uploading a missing advanced replay',async()=>{
    const save=queuedSave();
    save.pending[0].serverId=firstId;
    save.pending[0].replay=solve(LEVELS[40]).exportReplay();
    const uploaded:string[]=[];
    vi.stubGlobal('fetch',async(url:string,options:RequestInit)=>{
      if(url.endsWith('/health'))return json({supportedRules:[]});
      if(url.endsWith('/verify'))return url.includes(firstId)?json({},404):json({status:'confirmed'});
      const {id}=JSON.parse(String(options.body));uploaded.push(id);return json({id},201);
    });
    const online=new OnlineService();online.base='http://local';
    await online.sync(save,()=>{});
    expect(uploaded).toEqual([secondId]);
    expect(save.pending[0].serverId).toBeUndefined();
    expect(save.pending[0].status).toBe('pending');
  });
});
