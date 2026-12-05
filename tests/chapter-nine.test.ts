import {describe,it,expect} from 'vitest';
import {CHAPTER_NINE,NINE_ALTERNATES} from '../src/chapter-nine';
import {runReplay,Simulation,hash} from '../src/core/simulation';
import {solve} from '../tools/solution';
describe('The Broken Ways timed proofs',()=>{
 it('contains exactly caves 81–90',()=>expect(CHAPTER_NINE.map(l=>+l.id)).toEqual([81,82,83,84,85,86,87,88,89,90]));
 for(const level of CHAPTER_NINE)for(const [name,route] of Object.entries({main:level.route,...NINE_ALTERNATES[level.id]}))it(`${level.id} ${name} wins, replays and restores for all three enemy phases`,()=>{
  for(const phase of [0,1,2]){
   const sim=solve({...level,route},phase);expect(sim.state.status).toBe('won');expect(sim.state.practice).toBe(false);expect(sim.state.tick).toBeLessThan(level.timeSeconds*10);
   const proof=sim.exportReplay();expect(runReplay(level,proof).state.status).toBe('won');
   let resumed=new Simulation(level);proof.inputs.forEach((frame,i)=>{resumed.step(frame);if(i===Math.floor(proof.inputs.length/2)){const copy=new Simulation(level);copy.state=JSON.parse(JSON.stringify(resumed.state));resumed=copy;}});expect(hash(resumed.state)).toBe(proof.expectedHash);
   resumed.reset();expect(resumed.state).toEqual(new Simulation(level).state);
  }
 });
});
