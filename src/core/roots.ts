import {DELTAS, isCrawler, type GameEvent, type GameState, type LevelDefinition, type Point, type RootColony} from './types';

export const ROOT_PULSE_TICKS=12;
const directions=Object.values(DELTAS);
const position=(width:number,p:Point)=>p.y*width+p.x;

function occupancy(level:LevelDefinition,state:GameState) {
  const key=(point:Point)=>position(level.width,point);
  const solid=new Set((level.passages?.portals??[]).map(key));
  const creatures=new Set<number>();
  for (const entity of state.entities) {
    (isCrawler(entity.kind)||entity.kind==='spider'?creatures:solid).add(key(entity));
  }
  for (const drop of state.beetles?.drops??[]) solid.add(key(drop));
  return {solid,creatures};
}

/** Creatures delay a pulse at their cell without sealing the colony. */
function readFront(colony:RootColony, state:GameState, width:number, occupied:ReturnType<typeof occupancy>) {
  const targets:Point[]=[];
  const seen=new Set<number>();
  let creatureAtEdge=false;
  for (const cell of colony.cells) for (const d of directions) {
    const x=cell.x+d.x,y=cell.y+d.y,id=y*width+x;
    if (state.terrain[y]?.[x]!=='empty'||seen.has(id)||occupied.solid.has(id)) continue;
    seen.add(id);
    if (occupied.creatures.has(id)) creatureAtEdge=true;
    else targets.push({x,y});
  }
  colony.targets=targets;
  return targets.length>0 || creatureAtEdge;
}

function clockOrder(a:RootColony,b:RootColony):number {
  return a.awakeAt!-b.awakeAt! || a.cores[0].y-b.cores[0].y || a.cores[0].x-b.cores[0].x;
}

/** Join complete connected components, including simultaneous claims to the same tile. */
function mergeTouching(colonies:RootColony[],width:number):RootColony[] {
  const pending=colonies.filter(c=>c.awakeAt!==undefined).sort(clockOrder);
  if (pending.length<2) return colonies;
  const merged:RootColony[]=[];
  while (pending.length) {
    const leader=pending.shift()!;
    const cells=new Map(leader.cells.map(p=>[position(width,p),p]));
    const touching=new Set<number>();
    const mark=(p:Point)=>{
      const id=position(width,p);
      touching.add(id);touching.add(id-1);touching.add(id+1);touching.add(id-width);touching.add(id+width);
    };
    leader.cells.forEach(mark);
    for (;;) {
      const match=pending.findIndex(c=>c.cells.some(p=>touching.has(position(width,p))));
      if (match<0) break;
      const [other]=pending.splice(match,1);
      leader.cores.push(...other.cores);
      for (const p of other.cells) { cells.set(position(width,p),p);mark(p); }
    }
    leader.cells=[...cells.values()];
    merged.push(leader);
  }
  return [...merged,...colonies.filter(c=>c.awakeAt===undefined)];
}

function petrify(colony:RootColony,state:GameState,events:GameEvent[]) {
  for (const p of colony.cells) state.terrain[p.y][p.x]='crust';
  for (const p of colony.cores) {
    state.terrain[p.y][p.x]='empty';
    state.entities.push({id:state.mechanisms!.nextId++,kind:'diamond',...p,direction:'down',falling:false});
    events.push({type:'petrify',...p});
  }
}

export function initializeRoots(level:LevelDefinition,state:GameState):void {
  const colonies:RootColony[]=[];
  for (let y=0;y<level.height;y++) for (let x=0;x<level.width;x++) {
    if (state.terrain[y][x]!=='root') continue;
    const core={x,y};
    colonies.push({cores:[core],cells:[core],targets:[]});
  }
  state.roots={colonies};
  advanceRoots(level,state,[]);
}

export function advanceRoots(level:LevelDefinition,state:GameState,events:GameEvent[]):void {
  const roots=state.roots;
  if (!roots?.colonies.length) return;
  const occupied=occupancy(level,state);
  const growing:RootColony[]=[];
  const sealed=new Set<RootColony>();
  let woke=false;
  // Plan every due colony before writing any growth or creating a diamond.
  for (const colony of roots.colonies) {
    const canSpread=readFront(colony,state,level.width,occupied);
    if (colony.awakeAt===undefined && canSpread) {
      colony.awakeAt=state.tick;
      colony.nextPulse=state.tick+ROOT_PULSE_TICKS;
      events.push({type:'awaken',...colony.cores[0]});
      woke=true;
    }
    if (colony.nextPulse!==state.tick) continue;
    colony.nextPulse+=ROOT_PULSE_TICKS;
    if (!canSpread) sealed.add(colony);
    else if (colony.targets.length) growing.push(colony);
  }
  if (sealed.size) {
    for (const colony of sealed) {
      petrify(colony,state,events);
      for (const core of colony.cores) occupied.solid.add(position(level.width,core));
    }
    roots.colonies=roots.colonies.filter(c=>!sealed.has(c));
  }
  for (const colony of growing) {
    for (const p of colony.targets) {
      if (state.terrain[p.y][p.x]!=='root') events.push({type:'grow',...p});
      state.terrain[p.y][p.x]='root';
      colony.cells.push(p);
      if (state.player.x===p.x && state.player.y===p.y && state.status==='playing') {
        state.status='dead';
        state.deathReason='Die Corruption hat dich überwuchert.';
        events.push({type:'death',...p});
      }
    }
  }
  if (woke||growing.length) {
    roots.colonies=mergeTouching(roots.colonies,level.width);
    for (const colony of roots.colonies) readFront(colony,state,level.width,occupied);
  }
}
