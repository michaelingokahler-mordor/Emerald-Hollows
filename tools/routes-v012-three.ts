import {chapterThreeV012Routes,reviseThree} from '../src/revision-v012-three';
import {LEVELS_V011} from '../src/levels';

const finale = reviseThree(LEVELS_V011.find(l=>l.id==='30')!);
const survey = 'walk 22 6; move right; walk 42 16; walk 42 11; walk 39 11; walk 40 17; walk 39 16; move left';
export const routesThree: Record<string, Record<string, string>> = {
  ...chapterThreeV012Routes,
  '30': {main:finale.route, scoutFirst:`${survey}; ${finale.route}`},
};
