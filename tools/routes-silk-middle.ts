import type {LevelDefinition} from '../src/core/types';

export function routesSilkMiddle(level:LevelDefinition, old:Record<string,string>):Record<string,string> {
  const main=level.route;
  if(level.id==='45') {
    const chamber='walk 16 13; use up; walk 17 17; equip; snap down; walk 17 16; cool; equip; ';
    return {main,earlyChamber:main.replace(chamber,'').replace('walk 24 14;',chamber+'walk 24 14;')};
  }
  if(level.id==='46') {
    return {main,cocoon:main.replace('strike sun-46 right; key sun-46;', 'use up; walk 23 9; walk 23 7; walk 30 7;').replace('walk 31 10;', 'walk 26 7; walk 26 10; equip; snap down; walk 26 8; cool; equip; key sun-46; walk 31 10;')};
  }
  if(level.id==='47') {
    const eastExit='walk 26 16; use up; walk 28 16; use up; '+main.replace('walk 19 16; use up;', 'walk 19 16;').replace('walk 15 2; ','');
    return {main,eastExit};
  }
  return old;
}
