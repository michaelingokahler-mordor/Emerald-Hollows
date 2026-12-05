import {BANK_ALTERNATES, BANK_CAVES} from './revised-six-banks';
import {MACHINE_ALTERNATES, MACHINE_CAVES} from './revised-six-machines';
import {DEPTH_ALTERNATES, DEPTH_CAVES} from './revised-six-depths';

export const CHAPTER_SIX = [...BANK_CAVES, ...MACHINE_CAVES, ...DEPTH_CAVES];
export const SIX_ALTERNATES = {...BANK_ALTERNATES, ...MACHINE_ALTERNATES, ...DEPTH_ALTERNATES};
