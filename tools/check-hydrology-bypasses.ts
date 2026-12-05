import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {LEVELS} from '../src/levels';
import {SIX_ALTERNATES} from '../src/revised-chapter-six';
import {solve} from './solution';
import {Simulation} from '../src/core/simulation';
import {QUICKSAND_TICKS} from '../src/core/hydrology';
import {DIRECTIONS, isCrawler, type GameState, type InputFrame, type LevelDefinition, type Point} from '../src/core/types';

// For enemy-free caves all time-dependent physics is relative to the sand entry
// or pending drainage tick. BFS reaches a given configuration first with the
// most time remaining. Keep the dig-button latch because it affects switches.
// Ordinary movement takes one tick through either dry earth or air. Digging
// matters to an object only where it can physically reach or roll. Objects
// never rise: flood-fill sideways and down, optimistically opening every gate.
// Keep every water tile (crossing) and portal endpoint (arrival occupancy).
function relevantGround(level:LevelDefinition,s:GameState):Point[] {
  const cells=new Set<string>();
  const gates = new Set(level.mechanisms?.gates.map(g=>g.x+','+g.y));
  const queue:Point[]=[...s.entities];
  for(let i=0;i<queue.length;i++){
    const {x,y}=queue[i],key=x+','+y;
    if(cells.has(key))continue;
    cells.add(key);
    for(const [nx,ny] of [[x-1,y],[x+1,y],[x,y+1]]){
      const tile=s.terrain[ny]?.[nx];
      if(tile && (gates.has(nx+','+ny) || !['wall','steel','bedrock','exit'].includes(tile)))queue.push({x:nx,y:ny});
    }
  }
  for(const p of level.passages?.portals??[])cells.add(p.x+','+p.y);
  return s.terrain.flatMap((row,y)=>row.flatMap((tile,x)=>
    tile==='water'||(tile==='earth' && cells.has(x+','+y)) ? [{x,y}] : []));
}
function configuration(s:GameState,ground:Point[]):string {
  const terrain=ground.map(p=>s.terrain[p.y][p.x]==='empty'?'0':'1').join('');
  return JSON.stringify([s.player.x,s.player.y,s.points,s.open,terrain,
    s.entities.map(e=>[e.id,e.kind,e.x,e.y,e.falling,
      e.sandEnteredTick===undefined?null:Math.min(QUICKSAND_TICKS,s.tick-e.sandEnteredTick)]),
    s.mechanisms?.gates,s.mechanisms?.levers,s.mechanisms?.held,
    s.hydrology?.opened,s.hydrology?.nextDrainTick===undefined?null:s.hydrology.nextDrainTick-s.tick]);
}

type Ban = 'push' | 'portal' | 'sluice' | {lever:string} | {keepRock:[number,number]} | {avoidSand:[number,number]};
const inputOptions:InputFrame[]=[{},...DIRECTIONS.map(direction=>({direction})),...DIRECTIONS.map(direction=>({direction,snap:true}))];
function search(level:LevelDefinition,ban:Ban,limit:number) {
  const sim=new Simulation(level);
  assert.ok(!sim.state.entities.some(e=>isCrawler(e.kind)) && !level.silk && !level.mining && !level.keyCarriers?.length && !level.objective);
  assert.ok(!level.mechanisms?.dispensers.length && !level.passages?.keys.length && !level.passages?.doors.length);
  const leverId=typeof ban==='object' && 'lever' in ban ? ban.lever : ban==='sluice' ? level.hydrology?.sluice : undefined;
  const lever=level.mechanisms?.levers.find(l=>l.id===leverId);
  if(leverId || ban==='sluice')assert.ok(lever,'Missing lever for restriction');
  const rockCell=typeof ban==='object' && ('keepRock' in ban ? ban.keepRock : 'avoidSand' in ban ? ban.avoidSand : undefined);
  const tracked=rockCell ? sim.entityAt(...rockCell) : undefined;
  if(rockCell)assert.equal(tracked?.kind,'rock','Expected a rock at '+rockCell);
  const ground=relevantGround(level,sim.state);
  const seen=new Set([configuration(sim.state,ground)]);
  let frontier=[sim.state], examined=0;
  while(frontier.length) {
    const next:GameState[]=[];
    for(const state of frontier) {
      if(++examined>limit)return {outcome:'search limit',examined:limit,discovered:seen.size};
      for(const input of inputOptions) {
        sim.state=structuredClone(state);
        sim.inputs.length=0;
        const events=sim.step(input);
        if(ban==='push' && events.some(e=>e.type==='push'))continue;
        if(ban==='portal' && events.some(e=>e.type==='teleport'))continue;
        if(lever && events.some(e=>e.type==='switch' && e.x===lever.x && e.y===lever.y))continue;
        if(tracked && typeof ban==='object'){
          const rock=sim.state.entities.find(e=>e.id===tracked.id);
          if(('keepRock' in ban && !rock) || ('avoidSand' in ban && rock?.sandEnteredTick!==undefined))continue;
        }
        if(sim.state.status==='won')return {outcome:'won',examined,discovered:seen.size,tick:sim.state.tick};
        if(sim.state.status==='dead')continue;
        const remaining=sim.state.entities.reduce((total,e)=>total+(e.kind==='diamond'?3:e.kind==='emerald'?1:0),sim.state.points);
        if(remaining<level.quota)continue;
        const key=configuration(sim.state,ground);
        if(!seen.has(key)){seen.add(key);next.push(sim.state);}
      }
    }
    frontier=next;
  }
  return {outcome:'exhausted',examined,discovered:seen.size};
}

const checks:Array<[string,Ban]>=[
  ['51','push'],['52','sluice'],['52','push'],['53','push'],['54','push'],
  ['60','push'],['60','sluice']
];
const write=process.argv.includes('--write');
const selected=process.argv.slice(2).filter(arg=>arg!=='--write');
const report=[];
for(const [id,ban] of checks.filter(([id])=>!selected.length||selected.includes(id))){
  const level=LEVELS.find(l=>l.id===id)!;
  const result=search(level,ban,15000);
  console.log(id,JSON.stringify(ban),result);
  assert.notEqual(result.outcome,'won',id+' admits a solution with the prohibited action removed: '+JSON.stringify(ban));
  report.push({id,ban,...result});
}
// In 58 the key beetle and both doors make the full state time-dependent.
// Test the necessity of the transfer even with all ore and rocks removed,
// the basin drained, all doors and gates open and no enemy in the gallery.
if(!selected.length||selected.includes('58')){
  const level=LEVELS.find(l=>l.id==='58')!;
  const sim=new Simulation(level);
  const openable=new Set([...level.mechanisms!.gates,...level.passages!.doors].map(p=>p.x+','+p.y));
  const seen=new Set<string>();
  const queue:Point[]=[sim.state.player];
  for(let i=0;i<queue.length;i++){
    const {x,y}=queue[i],key=x+','+y;
    if(seen.has(key))continue;
    seen.add(key);
    for(const [nx,ny] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]]){
      if(openable.has(nx+','+ny)||['empty','earth','exit','water'].includes(sim.terrainAt(nx,ny)))queue.push({x:nx,y:ny});
    }
  }
  const exitY=level.map.findIndex(row=>row.includes('E'));
  const exitX=level.map[exitY].indexOf('E');
  assert.ok(!seen.has(exitX+','+exitY),'58 exit is accessible without the portal in the relaxed map');
  report.push({id:'58',ban:'portal',outcome:'exit disconnected with all gates and doors open',reachableCells:seen.size});
}
// A timed winning witness checks that the proposed optional sluice really is optional.
if(!selected.length||selected.includes('54')){
  const level=LEVELS.find(l=>l.id==='54')!;
  const east=solve({...level,route:SIX_ALTERNATES['54'].east});
  assert.equal(east.state.status,'won');
  assert.equal(east.state.hydrology?.opened,false);
  report.push({id:'54',ban:'sluice',outcome:'won on east route',tick:east.state.tick});
}
if(!selected.length){
  const path='artifacts/hydrology-revision-bypasses.json';
  if(write) await writeFile(path,JSON.stringify(report,null,2)+'\n');
  else assert.deepEqual(JSON.parse(await readFile(path,'utf8')),report,path);
}
