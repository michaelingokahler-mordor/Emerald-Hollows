import {Simulation} from '../src/core/simulation';
import {portalTarget} from '../src/core/passages';
import {sliderCells} from '../src/core/sliders';
import {DELTAS,type LevelDefinition,type Point} from '../src/core/types';

/** Over-approximation: all loose objects/enemies disappear, earth is walkable,
 * gates are open and keys can optionally be waived. No hidden game flags.
 * Failure to reach a target in this easier world is a structural obstruction.
 * Success is NOT proof of a playable bypass. */
export function exploreNine(l:LevelDefinition,options:{locked?:Record<string,0|1>;maxMoves?:Record<string,number>;doorsOpen?:boolean;openDoors?:string[];blocked?:Point[];start?:Point;positions?:Record<string,0|1>}={}){
 const initial=new Simulation(l).state,start=options.start??initial.player,defs=l.sliders??[];
 const initialPos=Object.fromEntries(defs.map(d=>[d.id,options.locked?.[d.id]??options.positions?.[d.id]??d.initial]));
 const queue=[{pos:initialPos,at:start as Point,moves:Object.fromEntries(defs.map(d=>[d.id,0]))}],seen=new Set<string>();
 const states:Array<{positions:Record<string,number>;cells:Set<string>;moves:Record<string,number>}>=[];
 const isNear=(cells:Set<string>,p:Point)=>Object.values(DELTAS).some(d=>cells.has(`${p.x+d.x},${p.y+d.y}`));
 for(let i=0;i<queue.length;i++){
  const q=queue[i],terrain=initial.terrain.map(r=>[...r]);
  for(const d of defs)for(const p of sliderCells(d,d.initial))terrain[p.y][p.x]='empty';
  for(const d of l.mechanisms?.gates??[])terrain[d.y][d.x]='empty';
  for(const d of l.passages?.doors??[])if(options.doorsOpen||options.openDoors?.includes(d.id))terrain[d.y][d.x]='empty';
  for(const d of defs)for(const p of sliderCells(d,q.pos[d.id] as 0|1))terrain[p.y][p.x]='steel';
  for(const p of options.blocked??[])terrain[p.y][p.x]='steel';
  const cells=new Set<string>(),todo=[q.at];
  for(let j=0;j<todo.length;j++){const p=todo[j],k=`${p.x},${p.y}`;if(cells.has(k)||!['empty','earth','exit'].includes(terrain[p.y]?.[p.x]))continue;cells.add(k);
   // Grant both walking through and travelling to the other end. This
   // remains an over-approximation even when a gem covers the landing.
   const destination=portalTarget(l,p.x,p.y);
   if(destination)todo.push(destination);
   for(const d of Object.values(DELTAS))todo.push({x:p.x+d.x,y:p.y+d.y});
  }
  const identity=JSON.stringify(q.pos)+'/'+[...cells].sort().join(';')+'/'+JSON.stringify(Object.fromEntries(Object.keys(options.maxMoves??{}).map(id=>[id,q.moves[id]])));
  if(seen.has(identity))continue;seen.add(identity);states.push({positions:q.pos,cells,moves:q.moves});
  for(const lever of l.mechanisms?.levers??[]){const id=lever.sliders?.[0];if(!id||options.locked?.[id]!==undefined||q.moves[id]>=(options.maxMoves?.[id]??Infinity)||!isNear(cells,lever))continue;
   const d=defs.find(d=>d.id===id)!,own=new Set(sliderCells(d,q.pos[id] as 0|1).map(p=>`${p.x},${p.y}`));let blocked=false;
   for(let y=d.y;y<d.y+d.height;y++)for(let x=Math.min(d.x,d.toX);x<Math.max(d.x,d.toX)+d.width;x++)if(!own.has(`${x},${y}`)&&terrain[y][x]!=='empty')blocked=true;
   if(blocked)continue;
   for(const delta of Object.values(DELTAS)){const at={x:lever.x+delta.x,y:lever.y+delta.y};if(cells.has(`${at.x},${at.y}`))queue.push({pos:{...q.pos,[id]:q.pos[id]?0:1},at,moves:{...q.moves,[id]:q.moves[id]+1}});}
  }
 }
 const reachable=(p:Point)=>states.some(s=>s.cells.has(`${p.x},${p.y}`));
 const operable=(id:string)=>{const a=l.mechanisms?.levers.find(a=>a.id===id);return !!a&&states.some(s=>isNear(s.cells,a));};
 const exit=l.map.flatMap((row,y)=>[...row].flatMap((t,x)=>t==='E'?[{x,y}]:[]))[0];
 return {states,exit:reachable(exit),reachable,operable};
}
