import {describe,expect,it,vi} from 'vitest';
import {LEVELS} from '../src/levels';
import {Simulation,runReplay} from '../src/core/simulation';
import {checkedReplay} from '../src/core/replay-validation';
import {defaultSave,exportSave,importProgress,parseSave,serializeSave} from '../src/storage';
import {DIRECTIONS,type InputFrame} from '../src/core/types';
import {captureAttempt,decodeAttempt,encodeAttempt,resumeAttempt} from '../src/attempt';

const level=LEVELS[0];
function longAttempt(){
  const sim=new Simulation(level,true);
  for(let n=0;n<36001;n++)sim.step(n%2?{direction:'up',snap:true}:{});
  expect(sim.state.status).toBe('playing');
  return sim;
}

describe('unlimited practice checkpoints',()=>{
  it('round-trips movement, digging and torch combinations without inventing fields',()=>{
    const inputs:InputFrame[]=[];
    for(const direction of [undefined,...DIRECTIONS]){
      for(const snap of [undefined,false,true]){
        for(const toggleTool of [undefined,false,true]){
          inputs.push(JSON.parse(JSON.stringify({direction,snap,toggleTool})));
        }
      }
    }
    const sim=new Simulation(level,true);
    const attempt={...sim.exportReplay(),inputs,practiceState:{...sim.state,tick:inputs.length}};
    const packed=encodeAttempt(attempt);
    expect(packed.inputs).toHaveLength(45);
    expect(decodeAttempt(packed)).toStrictEqual(attempt);
    expect(()=>decodeAttempt({...packed,inputs:'!'.repeat(45)})).toThrow();
  });
  it('recovers existing plain practice saves beyond 36,000 ticks',()=>{
    const sim=longAttempt(),save=defaultSave();
    save.suspended=sim.exportReplay();
    const restored=parseSave(serializeSave(save),true);
    expect(restored.suspended?.inputs).toHaveLength(36001);
    expect(runReplay(level,restored.suspended!).state).toEqual(sim.state);
  });
  it('keeps the replay history but resumes without re-simulating an hour of play',()=>{
    const sim=longAttempt(),save=defaultSave();
    save.suspended=captureAttempt(sim);
    const raw=serializeSave(save);
    expect(raw.length).toBeLessThan(50000);
    expect(importProgress(raw,defaultSave()).suspended).toBeUndefined();
    expect(JSON.parse(exportSave(save)).data.suspended).toBeUndefined();
    const steps=vi.spyOn(Simulation.prototype,'step');
    let resumed:Simulation;
    try{
      const restored=parseSave(raw,true);
      resumed=resumeAttempt(level,restored.suspended!);
      expect(steps).not.toHaveBeenCalled();
    }finally{steps.mockRestore();}
    expect(resumed.state).toEqual(sim.state);
    expect(resumed.inputs).toEqual(sim.inputs);
    sim.step({direction:'right'});resumed.step({direction:'right'});
    expect(resumed.exportReplay().expectedHash).toBe(sim.exportReplay().expectedHash);
    expect(runReplay(level,resumed.exportReplay()).state).toEqual(sim.state);
  });
  it('rejects altered snapshots and keeps timed limits and server admission unchanged',()=>{
    const sim=longAttempt(),save=defaultSave();
    save.suspended=captureAttempt(sim);
    expect(()=>checkedReplay(save.suspended)).toThrow();
    expect(()=>checkedReplay({...save.suspended,practice:false},true)).toThrow();
    save.suspended.practiceState!.points++;
    expect(parseSave(serializeSave(save),true).suspended).toBeUndefined();
  });
});
