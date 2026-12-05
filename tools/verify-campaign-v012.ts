import published from '../src/levels-v012-published.json';
import type {LevelDefinition} from '../src/core/types';
import {readFile,readdir,writeFile} from 'node:fs/promises';
import {LEVELS,LEVELS_V011} from '../src/levels';
import {FixedClock} from '../src/core/clock';
import {Simulation,hash,levelHash,runReplay} from '../src/core/simulation';
import {scoreBreakdown} from '../src/core/scoring';
import {checkedReplay} from '../src/core/replay-validation';
import type {Replay} from '../src/core/types';
import {verifyChunk} from '../server/worker';
import {solve} from './solution';
import {MAIN_ALIASES,ROUTES_V012} from './routes-v012';

const measure=process.argv.includes('--measure');
const limits:Record<string,number>={};
const filenames=new Set<string>();
const levels=[];
const phaseResults=[];
const initialIdleTicks=[1,2];
for(const [i,l] of LEVELS.slice(0,LEVELS_V011.length).entries()){
  const previous=['07','08','10'].includes(l.id)?(published as LevelDefinition[]).find(p=>p.id===l.id)!:LEVELS_V011[i];
  const changed=levelHash({...l,timeSeconds:previous.timeSeconds})!==levelHash(previous);
  const routes=[];
  for(const [name,route] of Object.entries(ROUTES_V012[l.id])){
    const sim=solve({...l,route,timeSeconds:measure?1800:l.timeSeconds});
    const proof=sim.exportReplay();
    routes.push({name,seconds:sim.state.tick/10,points:sim.state.points,score:scoreBreakdown(l,sim.state).total});
    if(measure)continue;
    checkedReplay(proof);
    if(runReplay(l,proof).state.status!=='won')throw Error(l.id+' incomplete route '+name);
    const checkpoint=new Simulation(l);
    const middle=Math.floor(proof.inputs.length/2);
    proof.inputs.slice(0,middle).forEach(f=>checkpoint.step(f));
    checkpoint.state=JSON.parse(JSON.stringify(checkpoint.state));
    proof.inputs.slice(middle).forEach(f=>checkpoint.step(f));
    if(hash(checkpoint.state)!==proof.expectedHash)throw Error(l.id+' checkpoint '+name);
    checkpoint.reset();
    if(hash(checkpoint.state)!==hash(new Simulation(l).state))throw Error(l.id+' reset');
    for(const fps of [30,60,144]){
      const copy=new Simulation(l),clock=new FixedClock();
      let n=0;
      while(n<proof.inputs.length)clock.advance(1000/fps,()=>{if(n<proof.inputs.length)copy.step(proof.inputs[n++]);});
      if(hash(copy.state)!==proof.expectedHash)throw Error(l.id+' clock '+fps);
    }
    let run={id:'local',profile_id:'local',replay:JSON.stringify(proof),state:null as string|null,cursor:0,status:'pending'};
    while(run.status==='pending'){
      const result=verifyChunk(run);
      run={...run,state:JSON.stringify(result.state),cursor:result.cursor,status:result.status};
    }
    if(run.status!=='confirmed')throw Error(l.id+' server proof '+name);
    const file=l.id+(name==='main'?'':'-'+name)+'.json';
    await writeProof(file,proof);
    if(name==='main'&&MAIN_ALIASES.includes(l.id))await writeProof(l.id+'-main.json',proof);
  }
  const fastest=Math.min(...routes.map(r=>r.seconds));
  if(changed)limits[l.id]=Math.max(5,Math.floor(fastest*3/5)*5);
  if(!measure&&changed&&l.timeSeconds!==limits[l.id])throw Error(l.id+' run --measure to update deadline');
  if(!changed&&levelHash(l)!==levelHash(previous))throw Error(l.id+' an unchanged map lost its records');
  levels.push({id:l.id,previousHash:levelHash(previous),currentHash:levelHash(l),timeSeconds:l.timeSeconds,routes});
  if(!measure){
    const phases=initialIdleTicks.map(delay=>({delay,ticks:solve(l,delay).state.tick}));
    phaseResults.push({id:l.id,phases});
  }
  console.log(l.id,routes.map(r=>r.name+' '+r.seconds+' s').join(', '));
}
if(measure){
  await writeFile('src/time-limits-v012.ts','// Measured normal-play routes. No human first-play times are included.\nexport const V012_TIMES:Record<string,number>='+JSON.stringify(limits,null,2)+';\n');
}else{
  const extras=(await readdir('public/replays')).filter(f=>f.endsWith('.json')&&Number(f.split(/[.-]/)[0])<=40&&!filenames.has(f));
  if(extras.length)throw Error('Unverified public replay files: '+extras.join(', '));
  await writeFile('artifacts/campaign-v012-verification.json',JSON.stringify({revision:'0.12.0',unit:'simulation seconds',publishedReplays:filenames.size,levels},null,2)+'\n');
  await writeFile('artifacts/campaign-v012-phases.json',JSON.stringify({initialIdleTicks,unit:'simulation ticks',levels:phaseResults},null,2)+'\n');
}

async function writeProof(file:string,proof:Replay){
  const destination='public/replays/'+file,body=JSON.stringify(proof,null,2)+'\n';
  if(await readFile(destination,'utf8').catch(()=>undefined)!==body)await writeFile(destination,body);
  filenames.add(file);
}
