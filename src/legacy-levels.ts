import beforePolish from "./levels-before-polish.json";
import beforeSeven from "./levels-before-seven.json";
import websiteFeedback from './levels-website-feedback.json';
import {CHAPTER_FIVE as originalSilkCaves} from './chapter-five-original';
import {CAVES_A as originalWestCaves} from './chapter-six-a';
import {CAVES_B as originalEastCaves} from './chapter-six-b';
import version010 from './levels-v010.json';
import publishedV012 from './levels-v012-published.json';
import {LEVELS,LEVELS_V011} from './levels';
import {levelHash} from './core/simulation';
import type { LevelDefinition } from './core/types';
import previousTimers from './levels-v09.json';
import {CHAPTER_TWO as CHAPTER_TWO_V06} from './chapter-two-v06';
// Retained only to verify outstanding older runs and keep historical records. Not selectable.
export const LEGACY_LEVELS:LevelDefinition[]=[...originalWestCaves,...originalEastCaves,...(websiteFeedback as LevelDefinition[]),...originalSilkCaves.filter(old=>levelHash(old)!==levelHash(LEVELS.find(current=>current.id===old.id)!)),...LEVELS_V011.filter((l,i)=>levelHash(l)!==levelHash(LEVELS[i])),...(version010 as LevelDefinition[]),
  {
    "id": "06",
    "name": "Das Herz der alten Mine",
    "subtitle": "Alles, was du gelernt hast",
    "width": 36,
    "height": 24,
    "map": [
      "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
      "X##################################X",
      "X##################################X",
      "X##...R..###....R..##########...E##X",
      "X##......###.......##########. ####X",
      "X##..##..###.......#####>    .   ##X",
      "X##..##..###.......##########. ####X",
      "X##......###.......##########. ####X",
      "X##......###.......##########. ####X",
      "X############################. ####X",
      "X############################. ####X",
      "X############################# ####X",
      "X##########.D.D.D...RD.D.D.D.D.####X",
      "X##########.####### .########.#####X",
      "X##########.######## ########.#####X",
      "X##########.######## ########.#####X",
      "X#########.R.####### ##...R......##X",
      "X#########.#.####### ##..........##X",
      "X#.P..........###### ##..###.....##X",
      "X#.......########### ##..###.....##X",
      "X#.......########### ##..........##X",
      "X#.......########### ##..........##X",
      "X##################################X",
      "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
    ],
    "quota": 24,
    "timeSeconds": 420,
    "difficulty": 3,
    "hint": "Unten zuerst den Abstellplatz rechts freiräumen. Oben den Fels in seinen Schacht schicken. Im letzten Aufstieg den Krabbler beobachten: Du bewegst dich schneller als er.",
    "solution": "Die rechte Nische freiräumen, von links schieben, die obere Galerie von links nach rechts absuchen. Den zweiten Felsen seitlich untergraben, die restlichen Diamanten sammeln und am Krabbler vorbei zum Ausgang steigen.",
    "route": "walk 12 18; walk 12 17; snap up; walk 12 18; walk 10 18; walk 10 16; move right; walk 11 12; walk 12 12; walk 14 12; walk 16 12; walk 19 12; walk 19 13; snap right; wait 10; walk 19 12; walk 21 12; walk 23 12; walk 25 12; walk 27 12; walk 29 12; walk 30 12; walk 30 3; walk 32 3",
    "parTicks": 0
  },
  {
    "id": "07",
    "name": "Zwei Schächte",
    "subtitle": "Die Reihenfolge zählt",
    "width": 26,
    "height": 18,
    "map": [
      "XXXXXXXXXXXXXXXXXXXXXXXXXX",
      "X########################X",
      "X########################X",
      "X########################X",
      "X########################X",
      "X#P.......R.D.D...R.D.E##X",
      "X##.####  .#####  .######X",
      "X##.###### ####### ######X",
      "X##.###### ####### ######X",
      "X#.....### ####### ######X",
      "X#.....### ####### ######X",
      "X#.....### ####### ######X",
      "X#...M.### ####### ######X",
      "X#.....### ####### ######X",
      "X#.....### ####### ######X",
      "X########################X",
      "X########################X",
      "XXXXXXXXXXXXXXXXXXXXXXXXXX"
    ],
    "quota": 9,
    "timeSeconds": 300,
    "difficulty": 2,
    "hint": "Öffne jeden Schacht von seiner linken Nische aus. Warte, bis der Stein unter dem Gang verschwunden ist. Dann erst weitergehen.",
    "solution": "Die erste Stütze von links entfernen, warten und die beiden mittleren Diamanten sammeln. An der zweiten Nische genauso vorgehen und den letzten Diamanten vor dem Ausgang holen.",
    "route": "walk 8 5; walk 8 6; walk 9 6; snap right; wait 10; walk 9 5; walk 12 5; walk 14 5; walk 16 5; walk 16 6; walk 17 6; snap right; wait 10; walk 17 5; walk 20 5; walk 22 5",
    "parTicks": 0
  },
  {
    "id": "09",
    "name": "Über dem Abgrund",
    "subtitle": "Ein Schritt zur Seite",
    "width": 32,
    "height": 22,
    "map": [
      "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
      "X##############################X",
      "X##############################X",
      "X##############################X",
      "X#.......###########E......####X",
      "X#......R#################.####X",
      "X#..M....#################.####X",
      "X#.......#################.####X",
      "X#.......#################.####X",
      "X####.####################.####X",
      "X####.####################.####X",
      "X####.####################.####X",
      "X####.####################.####X",
      "X####.####################.####X",
      "X####.####################.####X",
      "X#P..........R..D.D.D.D.D..####X",
      "X########### R#################X",
      "X########### ##################X",
      "X########### ##################X",
      "X########### ##################X",
      "X##############################X",
      "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
    ],
    "quota": 15,
    "timeSeconds": 360,
    "difficulty": 3,
    "hint": "Der obere Fels braucht links ein freies Seitenfeld. Darunter wartet schon der Schacht. Grabe nebenan, warte den Fall ab und gehe dann durch die Galerie.",
    "solution": "Von (11,15) das Seitenfeld rechts freigraben. Der obere Stapelstein rollt nach links und fällt. Die fünf Diamanten sammeln und im Osten nach oben steigen.",
    "route": "walk 11 15; snap right; wait 8; walk 16 15; walk 18 15; walk 20 15; walk 22 15; walk 24 15; walk 26 15; walk 26 4; walk 20 4",
    "parTicks": 0
  }
,
{
  "id": "10",
  "name": "Ein Tor nach Lathmar",
  "subtitle": "Am Ende der alten Mine",
  "width": 40,
  "height": 26,
  "map": [
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
    "X######################################X",
    "X######################################X",
    "X################################....E#X",
    "X#......#########################. ####X",
    "X#....R.####################>    .   ##X",
    "X#......#########################. ####X",
    "X#......#########################. ####X",
    "X#......#########################. ####X",
    "X#......#########################. ####X",
    "X###.############################. ####X",
    "X###.############################# ####X",
    "X###.######.D.D.D...RD.D.D.D.D.D.D.####X",
    "X###.######.####### .#########.########X",
    "X###.######.######## #########.########X",
    "X###.######.######## #########.########X",
    "X###.######.######## #########.########X",
    "X###.######.######## ###...........####X",
    "X###.#####.R.####### ###..M........####X",
    "X###.#####.#.####### ###...........####X",
    "X#.P..........###### ###...........####X",
    "X################### ###....M......####X",
    "X################### ###...........####X",
    "X################### ##################X",
    "X######################################X",
    "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
  ],
  "quota": 30,
  "timeSeconds": 480,
  "difficulty": 3,
  "hint": "Schaffe rechts vom unteren Fels Platz. In der Galerie öffnest du den Fallschacht von der Seite. Zehn Diamanten genügen. Beobachte den Krabbler im letzten Aufstieg.",
  "solution": "Rechte Nische freigraben, von links schieben und in die Galerie steigen. Den zweiten Stein seitlich untergraben, alle zehn Galeriediamanten sammeln und am Krabbler vorbei durch den Ostschacht zum Tor.",
  "route": "walk 12 20; walk 12 19; snap up; walk 12 20; walk 10 20; walk 10 18; move right; walk 11 12; walk 12 12; walk 14 12; walk 16 12; walk 19 12; walk 19 13; snap right; wait 12; walk 19 12; walk 21 12; walk 23 12; walk 25 12; walk 27 12; walk 29 12; walk 31 12; walk 33 12; walk 34 12; walk 34 3; walk 37 3",
  "parTicks": 0
}
,...CHAPTER_TWO_V06
];
import {CHAPTER_TWO as CHAPTER_TWO_V07} from './chapter-two-v07';
LEGACY_LEVELS.push(...CHAPTER_TWO_V07.filter(l=>Number(l.id)>=14));

import {REVISED_CAVES as CHAPTER_TWO_V08} from './chapter-two-v08';
LEGACY_LEVELS.push(...CHAPTER_TWO_V08.filter(l=>['15','16','18','19'].includes(l.id)));
// Exact pre-timing-release definitions for queued offline replays.
LEGACY_LEVELS.push(...previousTimers as LevelDefinition[]);
// First integrated IX maps remain verifiable for already queued local runs.
import initialNineMaps from './chapter-nine-history.json';
LEGACY_LEVELS.push(...initialNineMaps as LevelDefinition[]);
// Published GitHub v0.12 maps remain available to queued offline proofs.
LEGACY_LEVELS.push(...publishedV012 as LevelDefinition[]);
// Keep the exact pre-redesign definitions for offline proofs queued on 1f39b57.
LEGACY_LEVELS.push(...beforeSeven as LevelDefinition[]);
// 05, 08 and 35 are already retained in LEVELS_V011 or publishedV012.
LEGACY_LEVELS.push(...beforePolish as LevelDefinition[]);
// Outstanding offline runs on the published chapter VI–X maps (eece2ee).
import beforeProgression from './levels-before-progression.json';
LEGACY_LEVELS.push(...beforeProgression as LevelDefinition[]);
