import {HEART_CAVES_A,HEART_ALTERNATES_A} from './chapter-ten-a';
import {HEART_CAVES_B,HEART_ALTERNATES_B} from './chapter-ten-b';
import {HEART_CAVES_C,HEART_ALTERNATES_C} from './chapter-ten-c';
import {HEART_CAVES_D,HEART_ALTERNATES_D} from './chapter-ten-d';
export const HEART_CAVES=[...HEART_CAVES_A,...HEART_CAVES_B,...HEART_CAVES_C,...HEART_CAVES_D].sort((a,b)=>Number(a.id)-Number(b.id));
// Keep the full set of named scripts for historical tests. The first
// script in each group in A is already published as the main replay.
const otherRoutesA=Object.fromEntries(HEART_CAVES_A.map(l=>[
  l.id,Object.fromEntries(Object.entries(HEART_ALTERNATES_A[l.id]).filter(([,route])=>route!==l.route))
]));
export const HEART_ALTERNATES:Record<string,Record<string,string>>={...otherRoutesA,...HEART_ALTERNATES_B,...HEART_ALTERNATES_C,...HEART_ALTERNATES_D};
