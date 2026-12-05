import {SLIDER_RULES_VERSION,rulesFor,type GameEvent,type GameState,type LevelDefinition,type Point} from './types';

export interface SliderDefinition extends Point {id:string;label:string;width:number;height:number;toX:number;initial:0|1}
export interface SliderState {positions:Record<string,0|1>;moves:Record<string,number>;blocked?:Point}
export function sliderCells(d:SliderDefinition,position:0|1):Point[]{
 const cells:Point[]=[];for(let y=d.y;y<d.y+d.height;y++)for(let x=position?d.toX:d.x;x<(position?d.toX:d.x)+d.width;x++)cells.push({x,y});return cells;
}
const key=(p:Point)=>`${p.x},${p.y}`;
export function validateSliders(l:LevelDefinition):void {
 if(!l.sliders?.length){if(l.mechanisms?.levers.some(a=>a.sliders?.length))throw Error('Unknown slider');return;}
 if(rulesFor(l)!==SLIDER_RULES_VERSION)throw Error('Sliders require their versioned rules');
 const ids=new Set<string>(),occupied=new Set<string>();
 const devices=[...l.mechanisms?.gates??[],...l.mechanisms?.levers??[],...l.mechanisms?.dispensers??[],...l.passages?.doors??[],...l.passages?.portals??[],...l.mining?.pits??[]];
 for(const d of l.sliders){
  if(!d.id||!d.label||ids.has(d.id)||![d.x,d.y,d.width,d.height,d.toX].every(Number.isInteger)||d.width<1||d.height<1||![0,1].includes(d.initial)||d.x===d.toX||Math.min(d.x,d.toX)<1||Math.max(d.x,d.toX)+d.width>=l.width||d.y<1||d.y+d.height>=l.height)throw Error('Invalid slider '+d.id);
  ids.add(d.id);
  for(let y=d.y;y<d.y+d.height;y++)for(let x=Math.min(d.x,d.toX);x<Math.max(d.x,d.toX)+d.width;x++){
   if(!' RMDC^v<>urdl1234'.includes(l.map[y][x])||devices.some(p=>p.x===x&&p.y===y))throw Error('Obstructed slider rail '+d.id);
  }
  for(const p of sliderCells(d,d.initial)){if(occupied.has(key(p))||l.map[p.y][p.x]!==' '||l.keyCarriers?.some(k=>key(k)===key(p)))throw Error('Occupied slider footprint');occupied.add(key(p));}
  if(!l.mechanisms?.levers.some(a=>a.sliders?.includes(d.id)))throw Error('Uncontrolled slider '+d.id);
 }
 for(const a of l.mechanisms?.levers??[])if(a.sliders?.length&&(a.sliders.length!==1||!ids.has(a.sliders[0])||a.gates.length||a.dispensers.length||a.pits?.length||a.id===l.hydrology?.sluice))throw Error('Invalid slider lever '+a.id);
}
export function initializeSliders(l:LevelDefinition,s:GameState):void {
 if(!l.sliders?.length)return;
 s.sliders={positions:{},moves:{}};
 for(const d of l.sliders){s.sliders.positions[d.id]=d.initial;s.sliders.moves[d.id]=0;for(const p of sliderCells(d,d.initial))s.terrain[p.y][p.x]='steel';}
 for(const a of l.mechanisms!.levers)if(a.sliders?.length)s.mechanisms!.levers[a.id]=!!s.sliders.positions[a.sliders[0]];
}
/** True means the lever belongs to a slider, including an atomic rejected move. */
export function activateSlider(l:LevelDefinition,s:GameState,leverId:string,events:GameEvent[]):boolean {
 const a=l.mechanisms?.levers.find(a=>a.id===leverId),id=a?.sliders?.[0],state=s.sliders;
 if(!a||!id||!state)return false;
 const d=l.sliders!.find(d=>d.id===id)!,old=state.positions[id],next=old?0:1,own=new Set(sliderCells(d,old).map(key));
 for(let y=d.y;y<d.y+d.height;y++)for(let x=Math.min(d.x,d.toX);x<Math.max(d.x,d.toX)+d.width;x++){
  if(own.has(`${x},${y}`))continue;
  if(s.terrain[y][x]!=='empty'||s.player.x===x&&s.player.y===y||s.entities.some(e=>e.x===x&&e.y===y)||s.beetles?.drops.some(k=>k.x===x&&k.y===y)||s.silk?.webs[`${x},${y}`]){
   state.blocked={x,y};events.push({type:'blocked',x:a.x,y:a.y});return true;
  }
 }
 for(const p of sliderCells(d,old))s.terrain[p.y][p.x]='empty';
 for(const p of sliderCells(d,next))s.terrain[p.y][p.x]='steel';
 state.positions[id]=next;state.moves[id]++;delete state.blocked;
 for(const lever of l.mechanisms!.levers)if(lever.sliders?.includes(id))s.mechanisms!.levers[lever.id]=!!next;
 events.push({type:'switch',x:a.x,y:a.y});return true;
}
