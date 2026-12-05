import {withPublishedOpeningRevisions} from './published-opening-hash-revision';
import assert from 'node:assert/strict';
import {readFile, writeFile} from 'node:fs/promises';
import {verifyChunk} from '../server/worker';
import {CHAPTER_SIX as chapter, SIX_ALTERNATES as alternatives} from '../src/revised-chapter-six';
import {checkedReplay} from '../src/core/replay-validation';
import {hash, levelHash, runReplay, Simulation} from '../src/core/simulation';
import {TICK_MS, type LevelDefinition, type Replay} from '../src/core/types';
import {LEVELS} from '../src/levels';
import {replayChoices} from '../src/replay-choices';
import {solve} from './solution';

function verifySavedRun(level: LevelDefinition, proof: Replay) {
  const sim = new Simulation(level);
  const checkpoints = new Set<string>();
  const middle = Math.floor(proof.inputs.length / 2);
  for (const [i, input] of proof.inputs.entries()) {
    sim.step(input);
    const markers = [];
    if (sim.state.hydrology?.nextDrainTick !== undefined) markers.push('draining');
    if (sim.state.entities.some(e => e.sandEnteredTick !== undefined)) markers.push('sinking');
    if (i === middle) markers.push('midpoint');
    for (const marker of markers) {
      if (checkpoints.has(marker)) continue;
      checkpoints.add(marker);
      sim.state = JSON.parse(JSON.stringify(sim.state));
    }
  }
  assert.equal(hash(sim.state), proof.expectedHash, level.id + ' checkpoint mismatch');
  sim.reset();
  assert.deepEqual(sim.state, new Simulation(level).state, level.id + ' restart mismatch');
  return [...checkpoints];
}

function verifyOnServer(proof: Replay) {
  let run = {id:'test', profile_id:'local', replay:JSON.stringify(proof), state:null as string|null, cursor:0, status:'pending'};
  while (run.status === 'pending') {
    const step = verifyChunk(run);
    assert.ok(step.cursor > run.cursor, 'Server did not advance');
    run = {...run, state:JSON.stringify(step.state), cursor:step.cursor, status:step.status};
  }
  assert.equal(run.status, 'confirmed', proof.levelId + ' server verification');
}

const original = withPublishedOpeningRevisions(JSON.parse(await readFile('tests/fixtures/pre-hydrology-hashes.json', 'utf8')));
assert.deepEqual(Object.fromEntries(LEVELS.slice(0,50).map(l => [l.id,levelHash(l)])), original);
assert.deepEqual(LEVELS.slice(50,60), chapter);
const write = process.argv.includes('--write');
const selected = new Set(process.argv.slice(2).filter(arg => arg !== '--write'));
for (const id of selected) assert.ok(chapter.some(level => level.id === id), 'Unknown cave ' + id);
const report = [];
const files = new Map<string,string>();
for (const level of chapter.filter(l => !selected.size || selected.has(l.id))) {
  const variants = alternatives[level.id] ?? {};
  assert.deepEqual(Object.keys(variants).sort(), Object.keys(replayChoices[level.id] ?? {}).sort(), 'Selectable variants ' + level.id);
  const routes = [];
  for (const [name,route] of Object.entries({main:level.route, ...variants})) {
    const routed = {...level, route};
    const sim = solve(routed);
    if (name==='main') assert.equal(level.parTicks,sim.state.tick,level.id+' reference tick count');
    const proof = checkedReplay(sim.exportReplay());
    assert.equal(runReplay(level, proof).state.status, 'won');
    const checkpoints = verifySavedRun(level, proof);
    verifyOnServer(proof);
    const startOffsets = [1,2,3,4,5].map(wait => {
      const replay = checkedReplay(solve(routed, wait).exportReplay());
      assert.equal(runReplay(level, replay).state.status, 'won');
      return {wait,ticks:replay.inputs.length};
    });
    routes.push({name,ticks:proof.inputs.length,seconds:proof.inputs.length*TICK_MS/1000,points:sim.state.points,checkpoints,startOffsets});
    const file = level.id + (name === 'main' ? '' : '-' + name) + '.json';
    files.set('public/replays/'+file, JSON.stringify(proof,null,2)+'\n');
  }
  console.log(level.id, routes.map(r => r.name + ' ' + r.seconds + ' s').join(', '));
  report.push({id:level.id,hash:levelHash(level),quota:level.quota,limitSeconds:level.timeSeconds,routes});
}
if (!selected.size) files.set('artifacts/hydrology-revision-verification.json',JSON.stringify({
  tickMs:TICK_MS,mode:'timed',humanRuns:0,timerBasis:'provisional playtest allowance',verified:['playback','serialized checkpoints','restart','local server verification'],levels:report
},null,2)+'\n');
for (const [path, contents] of files) {
  if (write) await writeFile(path,contents);
  else assert.deepEqual(JSON.parse(await readFile(path,'utf8')), JSON.parse(contents), path);
}
