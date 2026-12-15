import {describe, expect, it} from 'vitest';
import {CHAPTER_FIVE} from '../src/chapter-five';
import {Simulation} from '../src/core/simulation';
import {DELTAS, type Entity, type GameEvent, type Point} from '../src/core/types';
import {solve} from '../tools/solution';
import {spiderRoutes} from '../tools/spider-routes';

const cave = (id: string) => CHAPTER_FIVE.find(level => level.id === id)!;
const key = (point: Point) => `${point.x},${point.y}`;
const oreValue = (entity: Entity) => entity.kind === 'diamond' ? 3 : Number(entity.kind === 'emerald');

// Give the miner every move through diggable terrain, every loose object and even a locked quota exit.
function reachable(sim: Simulation, blocked: (point: Point) => boolean = () => false) {
  const queue: Point[] = [sim.state.player];
  const visited = new Set([key(sim.state.player)]);
  for (let i = 0; i < queue.length; i++) {
    for (const delta of Object.values(DELTAS)) {
      const next = {x:queue[i].x + delta.x, y:queue[i].y + delta.y};
      if (visited.has(key(next)) || blocked(next) || !['empty','earth','exit'].includes(sim.terrainAt(next.x, next.y))) continue;
      visited.add(key(next));
      queue.push(next);
    }
  }
  return visited;
}

function trace(id: string, name: string, phase = 0) {
  const level = cave(id);
  const solution = solve({...level, route:spiderRoutes(id)[name]}, phase);
  const sim = new Simulation(level);
  const visited = new Set<string>();
  const events: Array<GameEvent & {tick: number}> = [];
  for (const frame of solution.exportReplay().inputs) {
    for (const event of sim.step(frame)) events.push({...event, tick:sim.state.tick});
    visited.add(key(sim.state.player));
  }
  expect(sim.state.status).toBe('won');
  return {sim, visited, events};
}

describe('choices in the first silk caves', () => {
  it('41 has only one first step, which changes the visible spider patrol', () => {
    const sim = new Simulation(cave('41'));
    expect(reachable(sim, p => p.x === 2 && p.y === 9)).toEqual(new Set(['1,9']));
    const undisturbed = new Simulation(sim.level);
    sim.step({direction:'right'});
    sim.step();
    sim.step();
    for (let i = 0; i < 3; i++) undisturbed.step();
    const spider = sim.state.entities.find(e => e.kind === 'spider')!;
    expect(sim.state.silk!.brains[spider.id]).toMatchObject({source:0, target:{x:2,y:9}});
    expect(spider).toMatchObject({x:9,y:7,direction:'down'});
    expect(undisturbed.entityAt(10,6)).toMatchObject({kind:'spider',direction:'right'});
  });

  it('41 lets the miner leave with the entire upper seam or take more ore below the island', () => {
    const upper = trace('41','upper'), lower = trace('41','main');
    expect(upper.sim.state.points).toBe(8);
    expect(lower.sim.state.points).toBe(12);
    expect(upper.sim.state.tick).toBeLessThan(lower.sim.state.tick);
    expect(upper.events.filter(e => ['diamond','emerald'].includes(e.type)).every(e => e.y === 2)).toBe(true);
    expect(lower.events.filter(e => ['diamond','emerald'].includes(e.type)).every(e => e.y > 11)).toBe(true);
  });

  it('42 closes the eastern exit and the new ore shelf independently of movable creatures', () => {
    const sim = new Simulation(cave('42')), locked = reachable(sim);
    expect(locked.has('28,13')).toBe(false);
    expect(sim.state.entities.filter(e => locked.has(key(e))).reduce((sum,e) => sum + oreValue(e), 0)).toBe(7);
    expect(sim.level.quota).toBe(9);
    for (const gate of sim.level.mechanisms!.gates.filter(g => g.id !== 'SHELF')) sim.state.terrain[gate.y][gate.x] = 'empty';
    const otherGates = reachable(sim);
    expect(otherGates.has('28,13')).toBe(true);
    expect(otherGates.has('12,11')).toBe(false);
    sim.state.terrain[10][12] = 'empty';
    expect(reachable(sim).has('12,11')).toBe(true);
  });

  it('42 preserves a rescue window and a complete collecting run with an actual birth', () => {
    for (const phase of [0,1,2]) {
      const saved = trace('42','rescue',phase), hatched = trace('42','hatch',phase);
      expect(saved.sim.state.silk).toMatchObject({rescued:1,hatched:0});
      expect(hatched.sim.state.silk).toMatchObject({rescued:0,hatched:1});
      const birth = hatched.events.find(e => e.type === 'hatch')!;
      const feed = hatched.events.find(e => e.type === 'feed' && key(e) === key(birth))!;
      expect(birth.tick - feed.tick).toBe(150);
      expect(hatched.events.some(e => e.tick > feed.tick && e.tick < birth.tick && ['diamond','emerald'].includes(e.type))).toBe(true);
      expect(saved.events.some(e => e.type === 'diamond' && e.y === 11)).toBe(true);
    }
  });

  it('42 still allows a late rescue after observing the beetle at the upper bend',()=>{
    const route=spiderRoutes('42').rescue.replace('use down','until 13 8 beetle; use down');
    for(const phase of [5,8,10]){
      const game=solve({...cave('42'),route},phase);
      expect(game.state.status).toBe('won');
      expect(game.state.silk?.rescued).toBe(1);
      expect(game.state.points).toBe(17);
    }
  });

  it('43 refuses entry at the actual exit even after all placed gems are collected without a ruby', () => {
    const level = cave('43');
    const sim = solve({...level, route:'walk 7 3; walk 3 16; harvest 12 13 1 1; walk 16 13; harvest 17 12 5 6; harvest 24 13 8 6; harvest 33 5 1 1; walk 33 4'},0,false);
    expect(new Simulation(level).state.entities.reduce((sum,e) => sum + oreValue(e), 0)).toBe(11);
    expect(sim.state.entities.filter(e => oreValue(e) > 0)).toHaveLength(0);
    expect(sim.state.silk!.killed).toBe(0);
    expect(level.quota).toBe(12);
    expect(level.mining!.pits).toHaveLength(0);
    const fused = new Simulation(level);
    expect(fused.state.entities.some(e => ['rock','digger','crystal-crawler'].includes(e.kind))).toBe(false);
    // Both ordinary beetles can change colour. They still cannot meet to produce a white beetle.
    const blue = fused.state.entities.find(e => e.kind === 'crawler')!;
    const purple = fused.state.entities.find(e => e.kind === 'purple-crawler')!;
    fused.state.player = {...blue};
    for (const device of [...level.mechanisms!.gates, ...level.mechanisms!.levers]) fused.state.terrain[device.y][device.x] = 'empty';
    const isolatedLane = reachable(fused);
    expect(isolatedLane.has(key(purple))).toBe(false);
    expect(isolatedLane.has('7,3')).toBe(false);
    sim.step({direction:'left'});
    expect(sim.state).toMatchObject({status:'playing', points:11, open:false, player:{x:33,y:4}});
    expect(sim.terrainAt(32,4)).toBe('exit');
  });

  it('43 has two first ignition sources, and the clay seam preserves the second spider', () => {
    const blast = trace('43','blast'), seam = trace('43','seam'), both = trace('43','main');
    const firstFire = blast.events.find(e => e.type === 'ignite')!;
    expect(blast.events.some(e => e.type === 'explode' && e.tick === firstFire.tick)).toBe(true);
    expect(blast.events.some(e => e.type === 'equip' && e.tick <= firstFire.tick)).toBe(false);
    expect(seam.events.some(e => e.type === 'explode')).toBe(false);
    expect(seam.sim.state.silk!.killed).toBe(1);
    expect(seam.visited.has('33,15')).toBe(true);
    expect(seam.sim.state.entities.some(e => e.kind === 'spider')).toBe(true);
    expect(seam.events.some(e => e.type === 'ignite' && e.x >= 23 && e.y < 12)).toBe(false);
    expect(both.sim.state.silk!.killed).toBe(2);
  });

  const areas = [
    {x:19,y:3,w:8,h:6}, {x:28,y:10,w:9,h:7}, {x:22,y:19,w:14,h:6},
  ];
  const inside = (p: Point, a: typeof areas[number]) => p.x >= a.x && p.x < a.x+a.w && p.y >= a.y && p.y < a.y+a.h;

  it('44 still needs ore from two districts, even after granting all mutually compatible creature drops', () => {
    const sim = new Simulation(cave('44'));
    const creatures = sim.state.entities.filter(e => ['spider','crawler','purple-crawler','crystal-crawler','digger'].includes(e.kind));
    const bonus = creatures.reduce((sum,e) => sum + (e.kind === 'crystal-crawler' || e.kind === 'digger' ? 3 : 2), 0);
    expect(bonus).toBe(11);
    expect(sim.level.mining!.pits).toHaveLength(0);
    expect(sim.state.entities.filter(e => !areas.some(a => inside(e,a))).reduce((sum,e) => sum + oreValue(e), 0)).toBe(0);
    for (const area of areas) {
      const single = sim.state.entities.filter(e => inside(e,area)).reduce((sum,e) => sum + oreValue(e), 0);
      expect(single).toBe(14);
      expect(single + bonus).toBeLessThan(sim.level.quota);
    }
  });

  it('44 only opens a gallery-to-exit path outside the web field after G2', () => {
    const sim = new Simulation(cave('44'));
    sim.state.player = {x:35,y:22,direction:'right'};
    const avoidField = (p: Point) => inside(p, areas[1]);
    expect(reachable(sim,avoidField).has('37,4')).toBe(false);
    expect(reachable(sim).has('37,4')).toBe(true);
    sim.state.terrain[18][37] = 'empty';
    expect(reachable(sim,avoidField).has('37,4')).toBe(true);
    for (const [name, omitted] of [['west',1],['main',2],['east',0]] as const) {
      const {sim:result,visited} = trace('44',name);
      const third = areas[omitted];
      for (let y=third.y; y<third.y+third.h; y++) for (let x=third.x; x<third.x+third.w; x++) expect(visited.has(key({x,y}))).toBe(false);
      expect(visited.has('37,18')).toBe(name === 'west');
      if (name === 'west') expect(result.state.silk!.hasTorch).toBe(false);
    }
  });
});
