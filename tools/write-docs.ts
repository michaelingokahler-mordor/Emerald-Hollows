import {SIX_ALTERNATES} from '../src/revised-chapter-six';
import {ROOT_ALTERNATES_A} from '../src/chapter-seven-a';
import {ROOT_ALTERNATES_B} from '../src/chapter-seven-b';
import {RUNE_ROUTES_A} from '../src/chapter-eight-a';
import {RUNE_ROUTES_B} from '../src/chapter-eight-b';
import {NINE_ALTERNATES} from '../src/chapter-nine';
import {HEART_ALTERNATES} from '../src/chapter-ten';
import {spiderRoutes} from './spider-routes';
import type {LevelDefinition} from '../src/core/types';
import {ROUTES_V012} from './routes-v012';
import {replayChoices} from '../src/replay-choices';
import {scoreBreakdown} from '../src/core/scoring';
import {writeFile}from'node:fs/promises';
import {LEVELS}from'../src/levels';
import {solve}from'./solution';
const newerRoutes:Record<string,Record<string,string>>={...SIX_ALTERNATES,...ROOT_ALTERNATES_A,...ROOT_ALTERNATES_B,...RUNE_ROUTES_A,...RUNE_ROUTES_B,...NINE_ALTERNATES,...HEART_ALTERNATES};
let text='# Die Höhlen – Entwurf und Lösungen\n\nLokale Kampagnenfassung. Alle Lösungen wurden im Normalspiel mit aktiven Gegnern, Schwerkraft und Countdown ausgeführt und als Replay erneut geprüft. Ein Lösungsreplay beweist Lösbarkeit; es ersetzt kein menschliches Urteil über Spielspaß.\n\nLegende: X Außenwand, # Mauer, . Erde, Leerzeichen Gang, P Spieler, E Ausgang, R Fels, W Corruption-Kern, ! Säure, ~ tiefes Wasser, : Treibsand, M Smaragd, D Diamant, C weißer Diamantkäfer, >/< /^/v blaue Krabbler mit Startausrichtung; u/r/d/l lila Krabbler; H hartes Muttergestein; 1/2/3/4 Grabe-Käfer (oben/rechts/unten/links). Goldene Schlüsselträger, Gehege und Geräte werden unter jeder Karte gesondert angegeben. strike = reguläre benachbarte Aktion zeitlich auf einen Treffer abstimmen; trap/capture = erst bei tatsächlicher Gefangenschaft schließen; clear = auf freien Durchgang warten; key = freigesetzten Schlüssel regulär sammeln. cross = das nächste freie Fenster beobachten und die markierte Strecke in einem Zug queren. use = frische Hebelbetätigung mit anschließendem Loslassen; until = auf Käfer an der angegebenen Koordinate warten; harvest = alle erreichbaren Edelsteine im bezeichneten Bereich mit regulären Bewegungseingaben sammeln.\n';
function silkOverlay(level:LevelDefinition):string {
  if(!level.silk)return '';
  const rows=Array.from({length:level.height},()=>Array<string>(level.width).fill('·'));
  for(const p of level.silk.webs)rows[p.y][p.x]='~';
  for(const p of level.silk.spiders)rows[p.y][p.x]=rows[p.y][p.x]==='~'?'S':'s';
  const torch=level.silk.torch;
  if(torch)rows[torch.y][torch.x]=rows[torch.y][torch.x]==='~'?'T':'t';
  return '\nNetz und Ausrüstung beim Start. ~ zeigt einen Faden, s eine Spinne und t die Fackel. Großbuchstaben markieren Spinne oder Fackel auf einem Faden. Die Koordinaten entsprechen der Karte darüber.\n\n```text\n'+rows.map(row=>row.join('')).join('\n')+'\n```\n';
}
for(const level of LEVELS){const s=solve(level);text+=`\n## ${level.id} – ${level.name}\n\n${level.subtitle}. ${level.width} × ${level.height} Felder, Quote ${level.quota}, ${level.timeSeconds} Sekunden, Schwierigkeit ${level.difficulty}/3.\n\n${level.solution}\n\nHinweis: ${level.hint}\n\nGeprüfter Durchlauf: ${s.state.tick} Takte / ${(s.state.tick/10).toFixed(1)} Sekunden, ${s.state.points} Kristallpunkte, ${scoreBreakdown(level,s.state).total} Wertungspunkte. Replay: public/replays/${level.id}.json.\n\n\`\`\`text\n${level.map.map(r=>r.replaceAll(' ','·')).join('\n')}\n\`\`\`\n\nIn der Karte steht · für einen leeren Gang.\n${silkOverlay(level)}${level.magic?'\nZauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.\n```json\n'+JSON.stringify(level.magic,null,2)+'\n```\n':''}${level.keyCarriers?'\nSchlüsselträger:\n```json\n'+JSON.stringify(level.keyCarriers,null,2)+'\n```\n':''}${level.containment?'\nMarkierte Gehege:\n```json\n'+JSON.stringify(level.containment,null,2)+'\n```\n':''}${level.mining?'\n```json\n'+JSON.stringify(level.mining,null,2)+'\n```\n':''}${level.passages?'\n```json\n'+JSON.stringify(level.passages,null,2)+'\n```\n':''}${level.mechanisms?'\n\`\`\`json\n'+JSON.stringify(level.mechanisms,null,2)+'\n\`\`\`\n':''}\n\nLösungsskript (Koordinaten ab 0 einschließlich Außenwand):\n\n\`\`\`text\n${level.route.split(';').map(x=>x.trim()).join('\n')}\n\`\`\`\n`;}
text+='\n## Weitere Lösungswege\n';
for(const [id,choices] of Object.entries(replayChoices).sort(([a],[b])=>a.localeCompare(b))){
  for(const [name,[label]] of Object.entries(choices)){
    const routes=newerRoutes[id] ?? (Number(id)>40?spiderRoutes(id):ROUTES_V012[id]);
    const lines=routes[name].split(';').map(s=>s.trim()).join('\n');
    text+=`\n### ${id} · ${label}\n\n[Zeitgebundene Aufnahme](../public/replays/${id}-${name}.json)\n\n\`\`\`text\n${lines}\n\`\`\`\n`;
  }
}
await writeFile('docs/LEVELS-UND-LOESUNGEN.md',text);
