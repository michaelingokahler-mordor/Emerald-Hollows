import type {GameState, LevelDefinition} from './core/types';

export const MAGIC_HELP = {
  'Die Runengalerien: Eine fallende Ladung weckt ihre Zauberwand einmal. Gleiche Buchstaben teilen ein Zeitfenster. Bereite Auslass und Bergungsweg vor dem ersten Abwurf vor. Nach Ablauf bleibt die Wand fest.':
    'The Rune Galleries: a falling load wakes its magic wall once. Matching letters share one time window. Prepare the outlet and recovery route before the first drop. Once spent, the wall stays solid.',
  'Fels → Smaragd → Diamant → Fels. Nur fallendes Material wird verwandelt. Eine ruhende Ladung startet die Wand nicht. Gesammelte Kristalle lassen sich nicht wieder ablegen.':
    'Rock → emerald → diamond → rock. Only falling material is converted. A resting load does not start the wall. Collected gems cannot be put back.',
  'Das Feld direkt unter der Rune muss leer und trocken sein. Figuren, Beute und Geräte blockieren die Ausgabe; ankommendes Material geht dann verloren. × unter der Wand markiert den belegten Auslass.':
    'The square directly below the rune must be empty and dry. Characters, gems and devices block the outlet; incoming material is then lost. A × beneath the wall marks a blocked outlet.',
  'EL in 75 führt zum geplanten Elfenkapitel. Das Vorzimmer lässt sich entdecken, sein Tor bleibt bis zur Veröffentlichung der Elfenräume versiegelt. Der normale Ausgang bleibt offen, sobald die Quote erfüllt ist.':
    'EL in 75 leads to the planned elf chapter. You can discover its antechamber, but the gate stays sealed until the elf caves are released. The normal exit opens as soon as the quota is met.'
};
export const MAGIC_HELP_HTML=Object.keys(MAGIC_HELP).map(text=>'<p>'+text+'</p>').join('');

export function runeStatus(durationTicks:number, startedAt:number|undefined, tick:number):{phase:'sleeping'|'active'|'spent';seconds:number} {
  if(startedAt===undefined)return {phase:'sleeping',seconds:durationTicks/10};
  const remaining=Math.max(0,startedAt+durationTicks-tick);
  return {phase:remaining?'active':'spent',seconds:Math.ceil(remaining/10)};
}

export function nearestRune(level:LevelDefinition,state:GameState) {
  return level.magic?.groups.map(group=>({group,distance:Math.min(...group.tiles.map(tile=>Math.abs(tile.x-state.player.x)+Math.abs(tile.y-state.player.y)))}))
    .sort((a,b)=>a.distance-b.distance||a.group.id.localeCompare(b.group.id))[0]?.group;
}
