import { hasHydrologyRules, type GameState, type LevelDefinition } from './types';

export const QUICKSAND_TICKS = 5;
export const DRAIN_ROW_TICKS = 4;

export function validateHydrology(level:LevelDefinition):void {
  if (!level.hydrology) return;
  if (!hasHydrologyRules(level)) throw Error(`${level.id}: hydrology requires rules v8 or v9`);
  if (!level.map.some(row=>row.includes('~'))) throw Error(`${level.id}: sluice has no water to drain`);
  if (!level.mechanisms?.levers.some(lever=>lever.id===level.hydrology!.sluice)) throw Error(`${level.id}: unknown sluice lever`);
}

export function openSluice(s:GameState):void {
  if (!s.hydrology || s.hydrology.opened) return;
  s.hydrology.opened=true;
  s.hydrology.nextDrainTick=s.tick+DRAIN_ROW_TICKS;
}

export function drainWater(s:GameState):void {
  const water=s.hydrology;
  if (water?.nextDrainTick===undefined || s.tick<water.nextDrainTick) return;
  const row=s.terrain.findIndex(tiles=>tiles.includes('water'));
  if (row!==-1) {
    const tiles=s.terrain[row];
    for (let x=0;x<tiles.length;x++) if (tiles[x]==='water') tiles[x]='empty';
  }
  if (s.terrain.some(tiles=>tiles.includes('water'))) water.nextDrainTick=s.tick+DRAIN_ROW_TICKS;
  else delete water.nextDrainTick;
}
