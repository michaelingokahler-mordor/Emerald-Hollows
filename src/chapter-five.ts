import {CHAPTER_FIVE as originalCaves} from './chapter-five-original';
import {reviseSilkStart} from './revise-silk-start';
import {reviseSilkMiddle} from './revise-silk-middle';

import {reviseSilkEnd} from './revise-silk-end';

export const CHAPTER_FIVE = originalCaves.map(reviseSilkStart).map(reviseSilkMiddle).map(reviseSilkEnd);
