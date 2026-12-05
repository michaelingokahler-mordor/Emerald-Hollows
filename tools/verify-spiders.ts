import assert from 'node:assert/strict';
import {readdir, writeFile} from 'node:fs/promises';
import {CHAPTER_FIVE} from '../src/chapter-five';
import {CHAPTER_FIVE as originalCaves} from '../src/chapter-five-original';
import {FixedClock} from '../src/core/clock';
import {checkedReplay} from '../src/core/replay-validation';
import {hash, levelHash, runReplay, Simulation} from '../src/core/simulation';
import {scoreBreakdown} from '../src/core/scoring';
import {verifyChunk} from '../server/worker';
import {solve} from './solution';
import {spiderRoutes} from './spider-routes';

const ids = process.argv.slice(2);
assert.ok(ids.every(id => CHAPTER_FIVE.some(cave => cave.id === id)), 'Expected cave numbers 41–50');
const report = [];
const files = new Map<string,string>();
for (const cave of CHAPTER_FIVE.filter(level => !ids.length || ids.includes(level.id))) {
  const routes = [];
  const original = originalCaves.find(level => level.id === cave.id)!;
  for (const [name, route] of Object.entries(spiderRoutes(cave.id))) {
    const sim = solve({...cave, route});
    const replay = checkedReplay(sim.exportReplay());
    assert.equal(runReplay(cave, replay).state.status, 'won', cave.id + ' ' + name);
    const checkpoint = new Simulation(cave);
    const middle = Math.floor(replay.inputs.length / 2);
    for (const input of replay.inputs.slice(0, middle)) checkpoint.step(input);
    checkpoint.state = JSON.parse(JSON.stringify(checkpoint.state));
    for (const input of replay.inputs.slice(middle)) checkpoint.step(input);
    assert.equal(hash(checkpoint.state), replay.expectedHash, 'Serialized checkpoint');
    checkpoint.reset();
    assert.deepEqual(checkpoint.state, new Simulation(cave).state, 'Restart');
    for (const fps of [30, 60, 144]) {
      const session = new Simulation(cave), clock = new FixedClock();
      let n = 0;
      while (n < replay.inputs.length) {
        clock.advance(1000 / fps, () => {
          if (n < replay.inputs.length) session.step(replay.inputs[n++]);
        });
      }
      assert.equal(hash(session.state), replay.expectedHash, 'Frame rate ' + fps);
    }
    let run = {id:'test', profile_id:'local', replay:JSON.stringify(replay), state:null as string|null, cursor:0, status:'pending'};
    let chunks = 0;
    while (run.status === 'pending') {
      const next = verifyChunk(run);
      assert.ok(next.cursor > run.cursor, 'Server verification stalled');
      run = {...run, state:JSON.stringify(next.state), cursor:next.cursor, status:next.status};
      chunks++;
    }
    assert.equal(run.status, 'confirmed', 'Local server verification');
    const phases = name === 'main' ? [1,2].map(wait => ({wait, ticks:solve({...cave,route},wait).state.tick})) : [];
    routes.push({name, ticks:sim.state.tick, seconds:sim.state.tick/10, points:sim.state.points, score:scoreBreakdown(cave, sim.state).total, phases, chunks});
    const file = cave.id + (name === 'main' ? '' : '-' + name) + '.json';
    files.set(file, JSON.stringify(replay, null, 2) + '\n');
  }
  report.push({id:cave.id, priorHash:levelHash(original), hash:levelHash(cave), timeLimit:cave.timeSeconds, routes});
  console.log(cave.id, routes.map(r => r.name + ' ' + r.seconds + ' s').join(', '));
}
if (!ids.length) {
  const unexpected = (await readdir('public/replays')).filter(f => /^(4[1-9]|50)(-|\.)/.test(f) && !files.has(f));
  assert.deepEqual(unexpected, [], 'Replay files without a current route');
}
for (const [file, contents] of files) await writeFile('public/replays/' + file, contents);
if (!ids.length) await writeFile('artifacts/silk-revision-verification.json',JSON.stringify({
  units:'Simulation ticks (10/s) and seconds. Timed mode. Automated inputs.',
  checked:'Replay, restart, serialized midpoint, 30/60/144 frames per second, local server proof. Main routes also start after 1 and 2 idle ticks.',
  levels:report
},null,2)+'\n');
