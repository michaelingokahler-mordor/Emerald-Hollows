import type {LevelDefinition} from '../src/core/types';
import {firstTorchAndOreRoute} from '../src/revise-silk-start';

export function routesSilkStart(level: LevelDefinition, old: Record<string, string>): Record<string, string> {
  const main = level.route;
  switch (level.id) {
    case '41':
      return {main, upper:'walk 7 3; walk 7 2; harvest 7 2 19 1; walk 25 3; walk 25 4'};
    case '42':
      return {
        main,
        rescue:'walk 14 6; use down; rescue; walk 21 7; snap up; harvest 8 11 8 1; walk 3 17; harvest 7 13 9 4; walk 28 13',
        hatch:'walk 14 6; use down; harvest 8 11 8 1; walk 3 17; harvest 7 13 9 4; walk 3 4; snap left; walk 3 17; walk 20 17; harvest 22 12 7 5; walk 28 13',
      };
    case '43':
      return {
        main,
        blast:'walk 12 5; blast beetle down; walk 7 3; walk 3 16; harvest 12 13 1 1; walk 16 13; harvest 17 12 5 6; walk 24 15; walk 24 12; equip; snap up; walk 24 15; equip; harvest 24 13 8 6; harvest 33 5 1 1; walk 24 15; harvest 23 8 7 5; walk 32 4',
        seam:firstTorchAndOreRoute + '; walk 31 15; walk 33 15; walk 33 4; walk 32 4',
      };
    case '44':
      return {...old, main, edge:'walk 8 10; harvest 19 3 8 6; quota 28 10 9 7; walk 37 4',
        west:'walk 22 5; harvest 19 3 8 6; walk 26 4; use up; walk 22 5; walk 16 5; walk 16 13; walk 16 22; walk 23 22; harvest 22 19 14 6; walk 37 22; walk 37 17; walk 37 4'};
    default:
      return old;
  }
}
