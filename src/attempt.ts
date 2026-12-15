import {Simulation,hash,levelHash,runReplay} from './core/simulation';
import {DIRECTIONS,rulesFor,type GameState,type InputFrame,type LevelDefinition,type Replay} from './core/types';

export type SavedAttempt=Replay & {practiceState?:GameState};

// Small attempts retain the original replay format. A long practice game
// also keeps a snapshot so loading it does not simulate hours of play.
export function captureAttempt(sim:Simulation):SavedAttempt{
  const replay:SavedAttempt=sim.exportReplay();
  if(replay.practice&&replay.inputs.length>=36000)replay.practiceState=structuredClone(sim.state);
  return replay;
}

export function resumeAttempt(level:LevelDefinition,replay:SavedAttempt):Simulation{
  const state=replay.practiceState;
  if(!state)return runReplay(level,replay);
  if(!replay.practice||state.practice!==true||state.status!=='playing'||state.tick!==replay.inputs.length||
     replay.levelId!==level.id||replay.levelHash!==levelHash(level)||replay.rulesVersion!==rulesFor(level)||
     hash(state)!==replay.expectedHash)throw Error('Ungültiger Übungsspielstand.');
  const sim=new Simulation(level,true);
  sim.state=structuredClone(state);
  sim.inputs=replay.inputs.slice();
  return sim;
}

// One character per tick. Both buttons distinguish absent, false and true
// so a restored game can still export the complete original input history.
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrs';
const flags=[undefined,false,true];
function pack(frame:InputFrame):string{
  const direction=frame.direction===undefined?0:1+DIRECTIONS.indexOf(frame.direction);
  return alphabet[direction+5*flags.indexOf(frame.snap)+15*flags.indexOf(frame.toggleTool)];
}
function unpack(char:string):InputFrame{
  const code=alphabet.indexOf(char);
  if(code<0)throw Error('Ungültige Eingabe.');
  const frame:InputFrame={};
  if(code%5)frame.direction=DIRECTIONS[code%5-1];
  if(Math.floor(code/5)%3)frame.snap=flags[Math.floor(code/5)%3];
  if(code>=15)frame.toggleTool=flags[Math.floor(code/15)];
  return frame;
}
export function encodeAttempt(attempt:SavedAttempt){
  return {...attempt,inputs:attempt.inputs.map(pack).join('')};
}
export function decodeAttempt(attempt:SavedAttempt|Omit<SavedAttempt,'inputs'>&{inputs:string}){
  if(typeof attempt.inputs!=='string')return attempt;
  if(!attempt.practice||!attempt.practiceState||attempt.inputs.length!==attempt.practiceState.tick)throw Error('Ungültige Übungsdauer.');
  return {...attempt,inputs:Array.from(attempt.inputs,unpack)};
}
