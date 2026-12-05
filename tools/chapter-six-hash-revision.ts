import {withPublishedOpeningRevisions} from './published-opening-hash-revision';
import initial from '../artifacts/hydrology-verification.json';
import revised from '../artifacts/hydrology-revision-verification.json';

// Keep older chapter snapshots as evidence. Advance only entries that actually
// refer to the replaced chapter VI maps when checking today's campaign.
export function withRevisedChapterSix(snapshot: Record<string,string>): Record<string,string> {
  const expected = withPublishedOpeningRevisions(snapshot);
  for (const {id,hash} of revised.levels) {
    const previous = initial.levels.find(level => level.id===id);
    if (previous && expected[id]===previous.hash) expected[id]=hash;
  }
  return expected;
}
