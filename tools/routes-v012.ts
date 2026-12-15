import {LEVELS} from '../src/levels';
import {ROUTES_V011} from './routes-v011';
import {routesTwo} from './routes-v012-two';
import {routesOne} from './routes-v012-one';
import {routesThree} from './routes-v012-three';
import {routesFour} from './routes-v012-four';

export const ROUTES_V012:Record<string,Record<string,string>>={};
for(const level of LEVELS.filter(l=>Number(l.id)<=40)){
  const {main,...previous}=ROUTES_V011[level.id];
  ROUTES_V012[level.id]={...previous,...routesOne[level.id],...routesTwo[level.id],...routesThree[level.id],...routesFour[level.id],main:level.route};
}

ROUTES_V012['05'].observe=ROUTES_V012['05'].main.replace('strike crawler right','wait 57');
ROUTES_V012['10'].escape=ROUTES_V012['10'].main.replace('walk 25 8; wait 61; ','');
ROUTES_V012['10'].crush="walk 7 5; walk 12 20; walk 12 19; snap up; walk 12 20; walk 10 20; walk 10 18; move right; walk 11 12; walk 12 12; walk 14 12; walk 16 12; walk 18 12; walk 19 12; walk 19 13; snap right; wait 12; walk 19 12; walk 21 12; walk 23 12; walk 25 12; walk 24 12; walk 24 8; walk 26 8; wait 0; move right; walk 26 8; walk 25 8; walk 25 3; walk 30 3; walk 30 6; strike beetle right; wait 5; walk 30 3; walk 25 3; walk 25 8; walk 27 8; walk 27 9; walk 27 10; walk 29 10; walk 29 8; walk 30 8; move right; move right; move right; move right; walk 34 6; walk 34 4; walk 36 3; walk 37 3";
ROUTES_V012['08'].east="harvest 20 9 11 11; harvest 8 5 11 15; walk 33 21; walk 33 3";

// These previously shipped URLs also occur in saved links to the solution guide.
export const MAIN_ALIASES=['11','17','39'];
