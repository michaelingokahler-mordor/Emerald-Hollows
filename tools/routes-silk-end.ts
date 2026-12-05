import type {LevelDefinition} from '../src/core/types';

export function routesSilkEnd(level:LevelDefinition,old:Record<string,string>):Record<string,string> {
  const main=level.route;
  if(level.id==='48')return {main,expanded:main.replace('wait 23; use right;','walk 5 22; walk 9 25; walk 10 12; use right;')
    .replace('walk 38 12; equip; snap right; walk 37 12; cool; equip; harvest 39 5 12 8; ','')};
  if(level.id==='49'){
    const south=main.replace('walk 39 16;','walk 50 19; use left; walk 39 16;')
      .replace('walk 50 20; strike moon-49 right;','walk 50 19; walk 47 20; walk 47 21; equip; snap down; walk 47 20; cool; equip;');
    return {main,south};
  }
  if(level.id==='50')return {main,earlySupport:main.replace('walk 36 29; snap left; wait 1; move left; ','')
    .replace('walk 43 12;','walk 36 29; snap left; wait 1; move left; walk 43 12;'),
    pitFirst:'walk 13 32; use right; wait 28; use right; clear 30 28; walk 13 26; use left; walk 21 27; walk 30 28; '+main.slice(main.indexOf('walk 28 22;'))};
  return old;
}
