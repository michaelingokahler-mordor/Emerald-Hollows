import {describe, expect, it} from 'vitest';
import {GUARD_CAVE as level, GUARD_FOLLOW} from '../src/cave-six-guard';
import {runReplay, Simulation} from '../src/core/simulation';
import {DELTAS, isCrawler, type GameEvent, type InputFrame, type Point} from '../src/core/types';
import {solve} from '../tools/solution';

const key=(p:Point)=>`${p.x},${p.y}`;
function overestimateReach(sim:Simulation, forbidden='') {
  const queue:Point[]=[sim.state.player], seen=new Set([key(sim.state.player)]);
  for (let i=0;i<queue.length;i++) {
    for (const delta of Object.values(DELTAS)) {
      const p={x:queue[i].x+delta.x,y:queue[i].y+delta.y};
      const tile=key(p);
      if (seen.has(tile) || tile===forbidden || !['empty','earth','exit'].includes(sim.terrainAt(p.x,p.y))) continue;
      seen.add(tile);
      queue.push(p);
    }
  }
  return seen;
}

function trace(route:string,phase:number) {
  const definition={...level,route}, solution=solve(definition,phase);
  const sim=new Simulation(level), track:Array<{guard:Point;miner:Point;t:number}>=[], events:GameEvent[]=[];
  for (const frame of solution.exportReplay().inputs) {
    events.push(...sim.step(frame));
    const guard=sim.state.entities.find(e=>isCrawler(e.kind));
    expect(guard).toBeDefined();
    track.push({guard:{...guard!},miner:{...sim.state.player},t:sim.state.tick});
  }
  expect(runReplay(level,solution.exportReplay()).state).toEqual(sim.state);
  expect(sim.state).toMatchObject({status:'won',practice:false,points:6,player:{x:3,y:8}});
  expect(sim.state.remainingTicks).toBeGreaterThan(0);
  return {sim,track,events};
}

describe('56 — the living guard on the only unshielded crossing',()=>{
  it('keeps every water-free approach and snap short of quota, even after granting the service hatch',()=>{
    for (const shut of [false,true]) {
      const prefix=shut?'use down; ':'';
      const sim=solve({...level,route:prefix+'walk 6 6; move right; snap right; wait 90; walk 4 8; move left'},0,false);
      const access=overestimateReach(sim);
      expect(access.has('3,8')).toBe(true);
      expect(access.has('10,5')).toBe(false);
      expect(access.has('17,4')).toBe(false);
      for (const gem of sim.state.entities.filter(e=>e.kind==='diamond')) {
        expect(access.has(key(gem))).toBe(false);
        expect(Object.values(DELTAS).some(d=>access.has(key({x:gem.x+d.x,y:gem.y+d.y})))).toBe(false);
      }
      expect(sim.state).toMatchObject({points:0,status:'playing',open:false,player:{x:4,y:8}});
      expect(sim.state.entities.filter(e=>e.kind==='diamond')).toHaveLength(2);
      expect(sim.level.quota).toBe(6);
      expect(sim.state.beetles!.explosions).toBe(0);
    }
  });

  it('forces the unscreened miner and the guard through the same file before any grab at a gem',()=>{
    const sim=solve({...level,route:'walk 6 8; use down; clear 7 6'},0,false);
    // The undug earth at 16,6 caps the far end of the initial patrol for the
    // beetle. The hatch at 10,5 is the only door to the parallel gallery.
    expect(sim.terrainAt(16,6)).toBe('earth');
    expect(sim.terrainAt(10,5)).toBe('wall');
    expect(sim.state.entities.find(e=>isCrawler(e.kind))!.x).toBeGreaterThan(10);
    for (let x=7;x<=16;x++) {
      expect(sim.terrainAt(x,5)).toBe('wall');
      expect(sim.terrainAt(x,7)).toBe('wall');
      const blocked=overestimateReach(sim,`${x},6`);
      expect(blocked.has('17,5')).toBe(false);
      for (const gem of sim.state.entities.filter(e=>e.kind==='diamond')) {
        expect(Object.values(DELTAS).some(d=>blocked.has(key({x:gem.x+d.x,y:gem.y+d.y})))).toBe(false);
      }
    }
    expect(overestimateReach(sim).has('17,5')).toBe(true);
    expect(sim.level.map.join('')).not.toMatch(/[RCM1234]/);
  });

  it('kills direct full-speed crossings over 91 release phases including changed beetle colours',()=>{
    let morphed=false;
    for (let phase=0;phase<=90;phase++) {
      const sim=new Simulation(level);
      for (let t=0;t<phase;t++) sim.step();
      const input:InputFrame[]=[{direction:'right'},{direction:'right'},{direction:'down',snap:true},{direction:'up'},{direction:'up'}];
      for (const frame of input) sim.step(frame);
      for (let t=0;t<24 && sim.state.status==='playing';t++) sim.step({direction:'right'});
      const guard=sim.state.entities.find(e=>isCrawler(e.kind))!;
      expect(sim.state).toMatchObject({status:'dead',points:0});
      expect(key(guard)).toBe(key(sim.state.player));
      expect(guard.y).toBe(6);
      morphed ||= sim.state.beetles!.changes>0;
    }
    expect(morphed).toBe(true);
  });

  it('succeeds behind the service hatch or observes the living guard passing both recesses',()=>{
    for (let phase=0;phase<=5;phase++) {
      const protectedRun=trace(level.route,phase), follow=trace(GUARD_FOLLOW,phase);
      expect(protectedRun.events.filter(e=>e.type==='switch').map(key)).toEqual(['4,9','6,9']);
      expect(protectedRun.track.every(s=>s.guard.x>=12 && s.guard.x<=15 && s.guard.y===6)).toBe(true);
      expect(protectedRun.track.some(s=>key(s.miner)==='10,5')).toBe(true);
      expect(protectedRun.track.some(s=>key(s.miner)==='11,6')).toBe(false);
      expect(follow.events.filter(e=>e.type==='switch').map(key)).toEqual(['6,9']);
      const westPass=follow.track.find(s=>key(s.miner)==='6,7' && key(s.guard)==='6,6')!;
      const eastPass=follow.track.find(s=>key(s.miner)==='17,5' && key(s.guard)==='17,6')!;
      const inPen=follow.track.filter(s=>key(s.miner)==='14,6');
      expect(westPass.t).toBeLessThan(inPen[0].t);
      expect(eastPass.t).toBeGreaterThan(inPen[0].t);
      expect(eastPass.t).toBeLessThan(inPen.at(-1)!.t);
      expect(follow.track.some(s=>key(s.miner)==='10,5')).toBe(false);
      for (const run of [protectedRun,follow]) {
        expect(run.events.filter(e=>e.type==='diamond').map(key)).toEqual(['18,3','21,3']);
        expect(run.sim.state.beetles!.defeated).toEqual({});
      }
    }
  });

  it('allows the lever to be used shortly after drainage while the patrol remains on the far side',()=>{
    const late='walk 6 8; use down; clear 7 6; walk 4 8; use down; walk 10 4; harvest 17 2 5 2; walk 10 4; walk 3 8';
    const result=trace(late,0);
    expect(result.events.filter(e=>e.type==='switch').map(key)).toEqual(['6,9','4,9']);
    expect(result.track.every(s=>s.guard.x>=12)).toBe(true);
  });

  it('refuses the real home exit after returning by the protected gallery with just one diamond',()=>{
    const route='use down; walk 6 8; use down; clear 7 6; walk 10 4; walk 17 3; snap right; walk 10 4; walk 4 8; move left';
    const sim=solve({...level,route},0,false);
    expect(sim.terrainAt(3,8)).toBe('exit');
    expect(sim.state).toMatchObject({status:'playing',open:false,points:3,player:{x:4,y:8}});
    expect(sim.entityAt(21,3)?.kind).toBe('diamond');
  });
});
