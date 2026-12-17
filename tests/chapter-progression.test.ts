import {readFileSync} from 'node:fs';
import {describe,expect,it} from 'vitest';
import {LEVELS} from '../src/levels';
import {LEGACY_LEVELS} from '../src/legacy-levels';
import beforeProgression from '../src/levels-before-progression.json';
import {compatibleRecord} from '../src/record-compatibility';
import {checkedReplay,replayLevel} from '../src/core/replay-validation';
import {Simulation,levelHash,runReplay} from '../src/core/simulation';
import type {LevelDefinition} from '../src/core/types';
import {withPublishedMapRevisions} from '../tools/published-map-revisions';
import {exploreNine} from '../tools/nine-reachability';
import {solve} from '../tools/solution';

const cave=(id:number)=>LEVELS[id-1];
function proof(name:string){
  return checkedReplay(JSON.parse(readFileSync('public/replays/'+name+'.json','utf8')));
}
function stage(id:number,route:string){
  return solve({...cave(id),route},0,false);
}

describe('Published chapter VI–X revision',()=>{
  it('covers exactly the second half of the campaign',()=>{
    expect(beforeProgression.map(l=>l.id)).toEqual(LEVELS.slice(50,100).map(l=>l.id));
  });
  for(const old of beforeProgression as LevelDefinition[]){
    it(old.id+' keeps the offline proof on the old rules and separates its score',()=>{
      const current=cave(+old.id),previous=levelHash(old);
      const oldProof=solve(old).exportReplay();
      const archived=replayLevel(checkedReplay(oldProof,false,true),true)!;
      expect(LEGACY_LEVELS).toContain(archived);
      expect(runReplay(archived,oldProof).state.status).toBe('won');
      expect(replayLevel(oldProof)).toBeUndefined();
      expect(compatibleRecord(current,{levelHash:previous,ticks:oldProof.inputs.length})).toBe(false);
      expect(withPublishedMapRevisions({[old.id]:previous})[old.id]).toBe(levelHash(current));
      const published=proof(old.id);
      expect(published.inputs).toHaveLength(current.parTicks);
      expect(runReplay(current,published).state.status).toBe('won');
    });
  }
});

describe('Consequences of the new connections',()=>{
  it('54 seals the dry bypass around the east collection hatch until F',()=>{
    const s=new Simulation(cave(54));
    expect(s.terrainAt(20,13)).toBe('wall');
    expect(()=>stage(54,'walk 20 12; walk 18 13')).toThrow(/no route/);
    const opened=stage(54,'walk 20 10; use left; walk 18 13');
    expect(opened.terrainAt(20,13)).toBe('empty');
    expect(opened.terrainAt(10,3)).toBe('wall');
  });
  it('72 breaks the crossing on the first release in either order',()=>{
    for(const [first,second] of [[5,19],[19,5]]){
      const start='walk '+first+' 4; use up';
      expect(stage(72,start).terrainAt(10,4)).toBe('wall');
      expect(stage(72,start+'; walk '+second+' 4; use up').terrainAt(10,4)).toBe('empty');
    }
  });
  it('80 seals the core before exposing the shortcut, even if V is reopened',()=>{
    const normal=runReplay(cave(80),proof('80'));
    expect(normal.terrainAt(9,20)).toBe('crust');
    const early=cave(80).route.split('; walk 8 12')[0];
    const reversed=stage(80,early+'; use up; wait 40; use up; wait 30');
    for(const s of [normal,reversed]){
      expect(s.entityAt(5,18)?.kind).toBe('diamond');
      expect(s.terrainAt(6,18)).toBe('crust');
      for(const [x,y] of [[4,18],[5,17],[5,19]])expect(s.terrainAt(x,y)).toBe('wall');
    }
  });
  it('84 cannot use the blocked track as a free descent or change A with the load in place',()=>{
    const l=cave(84),s=stage(84,'walk 16 3; use up');
    expect(s.state.sliders!.blocked).toEqual({x:9,y:6});
    const area=exploreNine(l,{blocked:[{x:9,y:6}]});
    expect(area.reachable({x:9,y:7})).toBe(false);
    expect(area.reachable({x:23,y:7})).toBe(false);
  });
  it('86 rerouting actually delivers the exposed diamond to the lower pocket',()=>{
    const redirected=stage(86,'walk 9 13; bar A 1 left; wait 10');
    expect(redirected.entityAt(19,12)?.kind).toBe('diamond');
    expect(stage(86,'wait 40').entityAt(19,7)?.kind).toBe('diamond');
    expect(proof('86').inputs.length).toBeLessThan(proof('86-observe').inputs.length);
  });
  it('88 needs both strokes of B and 90 cannot skip C even with keys and loose obstacles waived',()=>{
    expect(exploreNine(cave(88),{maxMoves:{B:1}}).exit).toBe(false);
    expect(exploreNine(cave(90),{doorsOpen:true,locked:{C:0}}).exit).toBe(false);
    expect(exploreNine(cave(90),{doorsOpen:true}).exit).toBe(true);
  });
  it('97 brings the first rock back above the exit on both routes',()=>{
    for(const file of ['97','97-restoreSecondRock']){
      const s=new Simulation(cave(97)),rock=s.entityAt(6,6)!.id;
      let lodged=false;
      for(const f of proof(file).inputs){
        s.step(f);
        if(s.entityAt(6,11)?.id===rock)lodged=true;
      }
      expect(lodged).toBe(true);
      expect(s.entityAt(7,11)?.id).toBe(rock);
    }
  });
  it('98 staging alone cannot reach the patrol and releasing the catch seals the climb',()=>{
    const s=stage(98,'walk 2 10; walk 2 2; walk 11 4; snap left; wait 30');
    expect(s.entityAt(10,4)?.kind).toBe('rock');
    expect(s.terrainAt(2,5)).toBe('empty');
    for(const name of ['98','98-staged']){
      const win=runReplay(cave(98),proof(name));
      expect(win.terrainAt(2,5)).toBe('wall');
      expect(win.state.mechanisms!.transmuted).toBe(1);
    }
  });
  it('100 uses the same sand pocket for different rocks on the two returns',()=>{
    for(const [file,x,y] of [['100',15,6],['100-drainedReturn',16,11]] as const){
      const s=new Simulation(cave(100)),rock=s.entityAt(x,y)!.id;
      let inSand=false;
      for(const f of proof(file).inputs){
        s.step(f);
        if(s.entityAt(15,14)?.id===rock)inSand=true;
      }
      expect(inSand).toBe(true);
      expect(s.state.entities.some(e=>e.id===rock)).toBe(false);
    }
  });
});
