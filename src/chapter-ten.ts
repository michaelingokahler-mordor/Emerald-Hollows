import {HEART_CAVES_A,HEART_ALTERNATES_A} from './chapter-ten-a';
import {HEART_CAVES_B,HEART_ALTERNATES_B} from './chapter-ten-b';
import {HEART_CAVES_C,HEART_ALTERNATES_C} from './chapter-ten-c';
import {HEART_CAVES_D,HEART_ALTERNATES_D} from './chapter-ten-d';
export const HEART_CAVES=[...HEART_CAVES_A,...HEART_CAVES_B,...HEART_CAVES_C,...HEART_CAVES_D].sort((a,b)=>Number(a.id)-Number(b.id));
export const HEART_ALTERNATES={...HEART_ALTERNATES_A,...HEART_ALTERNATES_B,...HEART_ALTERNATES_C,...HEART_ALTERNATES_D};
