import {LEVELS} from '../src/levels';

const earlyShutdown=LEVELS.find(l=>l.id==='33')!.route;
export const routesFour:Record<string,Record<string,string>>={
  '32':{bend:'walk 7 12; walk 9 8; walk 19 12; walk 20 6; clear 9 4; walk 22 5; walk 4 4',
    waitFirst:'clear 9 4; walk 7 12; walk 9 8; walk 19 12; walk 20 6; walk 22 5; walk 4 4'},
  '33':{western:'harvest 3 6 9 18; '+earlyShutdown},
  '34':{outer:LEVELS[33].route.replace('use down; walk 15 32','walk 15 32')},
  '38':{park:LEVELS[37].route.replace('clear 25 12', 'walk 22 30; move right; walk 12 30; clear 25 12')
    .replace('move left; wait 2; move down; move left; walk 22 35','walk 22 35')},
  '39':{lower:'walk 8 19; use left; wait 12; harvest 8 20 29 10; harvest 3 5 33 25; walk 3 3'},
};
