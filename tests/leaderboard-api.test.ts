import {expect, it} from 'vitest';
import worker, {type Database} from '../server/worker';

it('serves the final cave leaderboard and rejects an unregistered cave', async () => {
  const queriedIds: unknown[] = [];
  const db: Database = {
    prepare() {
      return {
        bind(levelId) { queriedIds.push(levelId); return this; },
        async first() { throw Error('Unexpected query'); },
        async all<T>() { return {results: [] as T[]}; },
        async run() { throw Error('Unexpected write'); }
      };
    },
    async batch() { throw Error('Unexpected write'); }
  };
  const fetchBoard = (id: string) => worker.fetch(new Request(`https://test.example/leaderboard/${id}`), {DB: db, ALLOWED_ORIGINS: ''});
  const finale = await fetchBoard('100');
  expect(finale.status).toBe(200);
  expect(await finale.json()).toEqual({entries: []});
  expect((await fetchBoard('101')).status).toBe(404);
  expect(queriedIds).toEqual(['100']);
});
