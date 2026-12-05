import {SLIDER_RULES_VERSION,MAGIC_RULES_VERSION,rulesFor,type Entity,type GameEvent,type GameState,type LevelDefinition,type MagicDefinition,type Point} from './types';

type MagicGroup=MagicDefinition['groups'][number];
const at=(p:Point,x:number,y:number)=>p.x===x&&p.y===y;

export function validateMagic(level:LevelDefinition):void {
  if(!level.magic)return;
  if(![MAGIC_RULES_VERSION,SLIDER_RULES_VERSION].includes(rulesFor(level)))throw Error(`${level.id}: magic requires rules v10 or v11`);
  const ids=new Set<string>(),cells=new Set<string>();
  const devices=[...level.mechanisms?.gates??[],...level.mechanisms?.levers??[],...level.mechanisms?.dispensers??[],...level.mining?.pits??[],...level.passages?.keys??[],...level.passages?.doors??[],...level.passages?.portals??[],...(level.passages?.secret?[level.passages.secret]:[])];
  if(!level.magic.groups.length)throw Error(`${level.id}: empty magic definition`);
  for(const group of level.magic.groups){
    if(!group.id||!group.label||ids.has(group.id)||!Number.isInteger(group.durationTicks)||group.durationTicks<1||!group.tiles.length)throw Error(`${level.id}: invalid magic group ${group.id}`);
    ids.add(group.id);
    for(const p of group.tiles){
      const key=`${p.x},${p.y}`;
      if(!Number.isInteger(p.x)||!Number.isInteger(p.y)||p.x<1||p.y<1||p.x>=level.width-1||p.y>=level.height-1||level.map[p.y]?.[p.x]!=='#'||cells.has(key)||devices.some(d=>at(d,p.x,p.y)))throw Error(`${level.id}: invalid magic tile ${key}`);
      cells.add(key);
    }
  }
}

export function initializeMagic(level:LevelDefinition,state:GameState):void {
  if(!level.magic)return;
  state.magic={groups:Object.fromEntries(level.magic.groups.map(g=>[g.id,{}])),converted:0,lost:0};
  for(const group of level.magic.groups)for(const p of group.tiles)state.terrain[p.y][p.x]='magic-wall';
}

export function magicPhase(group:MagicGroup,state:GameState):'sleeping'|'active'|'expired' {
  const start=state.magic?.groups[group.id]?.startedAt;
  return start===undefined?'sleeping':state.tick<start+group.durationTicks?'active':'expired';
}

/** Coordinates name the outlet itself, one cell below the rune. */
export function magicOutputFree(level:LevelDefinition,state:GameState,x:number,y:number):boolean {
  if(state.terrain[y]?.[x]!=='empty'||at(state.player,x,y)||state.entities.some(p=>at(p,x,y))||state.beetles?.drops.some(p=>at(p,x,y)))return false;
  const devices=[...level.mechanisms?.gates??[],...level.mechanisms?.levers??[],...level.mechanisms?.dispensers??[],...level.mining?.pits??[],...level.passages?.doors??[],...level.passages?.portals??[],...(level.passages?.secret?[level.passages.secret]:[])];
  if(devices.some(p=>at(p,x,y)))return false;
  if(level.passages?.keys.some(p=>at(p,x,y)&&!state.passages?.collected.includes(p.id)))return false;
  if(level.silk?.torch&&!state.silk?.hasTorch&&at(level.silk.torch,x,y))return false;
  return !state.silk?.webs[`${x},${y}`];
}

/** Called once per object in the ordinary bottom-to-top gravity pass. */
export function convertAtMagic(level:LevelDefinition,state:GameState,entity:Entity,events:GameEvent[]):'none'|'converted'|'lost' {
  if(!state.magic||!entity.falling||!['rock','emerald','diamond'].includes(entity.kind)||state.terrain[entity.y+1]?.[entity.x]!=='magic-wall')return 'none';
  const wallY=entity.y+1,group=level.magic!.groups.find(g=>g.tiles.some(p=>at(p,entity.x,wallY)))!;
  if(magicPhase(group,state)==='expired')return 'none';
  const clock=state.magic.groups[group.id];
  if(clock.startedAt===undefined)clock.startedAt=state.tick;
  const outputY=wallY+1;
  if(!magicOutputFree(level,state,entity.x,outputY)){
    state.entities=state.entities.filter(e=>e.id!==entity.id);state.magic.lost++;
    events.push({type:'blocked',x:entity.x,y:outputY});return 'lost';
  }
  entity.kind=entity.kind==='rock'?'emerald':entity.kind==='emerald'?'diamond':'rock';
  entity.y=outputY;entity.falling=true;entity.bornTick=state.tick;
  if(entity.sandEnteredTick!==undefined)delete entity.sandEnteredTick;
  state.magic.converted++;events.push({type:'transmute',x:entity.x,y:wallY});return 'converted';
}
