import {CHAPTER_TWO_ROUTES} from '../src/chapter-two';

export const routesTwo:Record<string,Record<string,string>>={
  '12':{
    eastFirst:'walk 14 5; until 18 10 beetle; use right; walk 15 7; cross right 13; harvest 21 11 13 13; walk 28 7; cross left 13; harvest 2 11 12 13; walk 15 7; cross right 13; walk 34 24'
  },
  '14':{...CHAPTER_TWO_ROUTES['14']},
  '16':{
    long:'walk 13 9; use right; walk 13 10; walk 13 16; walk 30 16; walk 30 12; until 32 4 beetle; snap up; walk 31 12; until 29 16 beetle; walk 30 10; walk 27 9; harvest 25 6 7 3; walk 30 10; walk 30 16; cross left 17; cross up 7; use right; cross up 2; walk 12 7; use down; trap P up; walk 3 8',
    reopen:'walk 13 10; snap right; walk 12 7; use down; use up; use up; trap P up; harvest 4 19 22 3; walk 3 8'
  },
  '17':{
    recovery:'walk 17 18; harvest 23 4 19 25; walk 35 18; use up; walk 19 12; move left; walk 35 18; use up; walk 17 13; snap up; walk 35 18; use up; walk 19 12; move left; wait 3; walk 3 12; walk 3 5'
  },
  '18':{...CHAPTER_TWO_ROUTES['18'],
    outerLean:CHAPTER_TWO_ROUTES['18'].safe.replace('harvest 23 3 18 13','harvest 23 3 18 3')}
};
