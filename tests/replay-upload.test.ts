import {beforeAll,describe,expect,it} from 'vitest';
import worker,{verifyChunk,type Database} from '../server/worker';
import {LEGACY_LEVELS} from '../src/legacy-levels';
import {Simulation} from '../src/core/simulation';
import {checkedReplay} from '../src/core/replay-validation';
import type {Replay} from '../src/core/types';
import {solve} from '../tools/solution';

const profileId='11111111-1111-4111-8111-111111111111';
const runId='22222222-2222-4222-8222-222222222222';
const level=LEGACY_LEVELS.find(l=>l.id==='20'&&l.timeSeconds===1200)!;
let longReplay:Replay;

// Only the external D1 boundary is replaced. Requests still traverse the real
// worker authentication, streaming body reader, validator and insertion route.
function localApi(){
  const inserted:unknown[][]=[];
  const db:Database={
    prepare(query){
      let values:unknown[]=[];
      return {
        bind(...args){values=args;return this;},
        async first<T>(){
          if(query.startsWith('SELECT id,nickname FROM profiles'))return {id:profileId,nickname:'Miner'} as T;
          if(query.startsWith('INSERT INTO limits'))return {count:1} as T;
          if(query.startsWith('SELECT id,profile_id FROM runs'))return null;
          throw Error('Unexpected query: '+query);
        },
        async all<T>(){return {results:[] as T[]};},
        async run(){
          if(!query.startsWith('INSERT INTO runs'))throw Error('Unexpected mutation: '+query);
          inserted.push(values);
        }
      };
    },
    async batch(){throw Error('Upload must not write scores.');}
  };
  return {
    inserted,
    post(body:string,contentType='application/json'){
      return worker.fetch(new Request('http://local/runs',{
        method:'POST',headers:{'Content-Type':contentType,Authorization:`Bearer ${profileId}.${'a'.repeat(64)}`},body
      }),{DB:db,ALLOWED_ORIGINS:''});
    }
  };
}

beforeAll(()=>{
  const route=solve(level,7700).exportReplay(),sim=new Simulation(level);
  // Holding dig against the starting wall is ordinary recorded input. The
  // remaining route still has to win with historical physics and its deadline.
  for(let i=0;i<route.inputs.length;i++)sim.step(i<7700?{direction:'up',snap:true}:route.inputs[i]);
  expect(sim.state.status).toBe('won');
  longReplay=sim.exportReplay();
});

describe('bounded replay uploads',()=>{
  it('accepts and verifies a genuine historical winning proof above the old byte cap',async()=>{
    expect(checkedReplay(longReplay,false,true)).toBe(longReplay);
    const body=JSON.stringify({id:runId,replay:longReplay});
    expect(new TextEncoder().encode(body).length).toBeGreaterThan(250000);
    const api=localApi(),response=await api.post(body);
    expect(response.status).toBe(201);
    expect(api.inserted).toHaveLength(1);
    expect(api.inserted[0][5]).toBe(JSON.stringify(longReplay));
    let run={id:runId,profile_id:profileId,replay:api.inserted[0][5] as string,state:null as string|null,cursor:0,status:'pending'};
    while(run.status==='pending'){
      const result=verifyChunk(run);
      run={...run,state:JSON.stringify(result.state),cursor:result.cursor,status:result.status};
    }
    expect(run.status).toBe('confirmed');
  });

  it('admits the longest supported timed replay with maximal canonical input frames',async()=>{
    const replay={...longReplay,inputs:Array.from({length:12000},()=>({direction:'right' as const,snap:false}))};
    expect(checkedReplay(replay,false,true)).toBe(replay);
    const api=localApi(),response=await api.post(JSON.stringify({id:runId,replay}));
    expect(response.status).toBe(201);
    expect(api.inserted).toHaveLength(1);
  });

  it('continues to enforce the historical tick limit',async()=>{
    const replay={...longReplay,inputs:Array.from({length:12001},()=>({}))};
    const api=localApi(),response=await api.post(JSON.stringify({id:runId,replay}));
    expect(response.status).toBe(400);
    expect(api.inserted).toEqual([]);
  });

  it('rejects oversized bodies without storing a run',async()=>{
    const api=localApi(),response=await api.post(' '.repeat(1024*1024));
    expect(response.status).toBe(413);
    expect(api.inserted).toEqual([]);
  });

  it.each([
    {body:'{invalid',type:'application/json',status:400},
    {body:'{}',type:'text/plain',status:415}
  ])('rejects malformed or unsupported request bodies ($status)',async({body,type,status})=>{
    const api=localApi(),response=await api.post(body,type);
    expect(response.status).toBe(status);
    expect(api.inserted).toEqual([]);
  });
});
