import {describe,expect,it} from 'vitest';
import {BANK_ALTERNATES,BANK_CAVES} from '../src/revised-six-banks';
import {Simulation} from '../src/core/simulation';
import {solve} from '../tools/solution';

const [entry,banks,sand,claims]=BANK_CAVES;
function snapshot(level:typeof entry,route:string) {
  return solve({...level,route},0,false);
}
function replay(level:typeof entry,route:string){
  const sim=new Simulation(level);
  const frames=solve({...level,route}).inputs;
  return frames.map(input=>{
    const events=sim.step(input);
    return {player:{...sim.state.player},tick:sim.state.tick,points:sim.state.points,
      objects:sim.state.entities.map(({id,x,y,kind})=>({id,x,y,kind})),events,drained:sim.state.hydrology?.opened};
  });
}
describe('revised bank workings',()=>{
  for(const level of BANK_CAVES){
    it(level.id+' wins with each route and initial phase',()=>{
      expect(solve(level).state.tick).toBe(level.parTicks);
      for(const route of [level.route,...Object.values(BANK_ALTERNATES[level.id])]){
        for(const delay of [0,3,11]){
          const sim=solve({...level,route},delay);
          expect(sim.state.status).toBe('won');
          expect(sim.state.tick).toBeLessThan(level.timeSeconds*10);
        }
      }
    });
    it(level.id+' rejects the direct exit rush',()=>{
      const y=level.map.findIndex(row=>row.includes('E'));
      expect(()=>snapshot(level,'walk '+level.map[y].indexOf('E')+' '+y)).toThrow(/no route/);
    });
  }

  it('51 forces both pushes, and the sole pushing stance is behind the diamond',()=>{
    expect(()=>snapshot(entry,'walk 6 7')).toThrow(/no route/);
    const first='walk 3 7; move right; wait 1';
    const before=snapshot(entry,first+'; harvest 6 9 5 1');
    expect(before.state.points).toBe(3);
    const stance=snapshot(entry,first+'; walk 12 5; walk 10 6');
    expect(stance.state.points).toBe(3);
    expect(stance.entityAt(11,6)?.kind).toBe('rock');
    // Seal the diamond square as an adversarial topology check. A walk to
    // either safe horizontal pushing position is now impossible.
    const sealed={...entry,quota:3,map:entry.map.map((row,y)=>y===5?row.slice(0,11)+'#'+row.slice(12):row)};
    expect(()=>snapshot(sealed,first+'; walk 10 6')).toThrow(/no route/);
    expect(stance.terrainAt(12,6)).toBe('acid');
    expect(()=>snapshot(entry,first+'; harvest 6 9 5 1; walk 12 5; snap left; walk 11 7')).toThrow(/no route/);
    const lost=snapshot(entry,first+'; harvest 6 9 5 1; walk 13 5; snap left; wait 2');
    expect(lost.state.entities.some(e=>e.kind==='diamond')).toBe(false);
    expect(lost.state.open).toBe(false);
  });

  it('52 catches every incomplete push in the return tunnel, even after mining a full quota',()=>{
    for(let offset=-3;offset<=3;offset++){
      const direction=offset<0?'left':'right';
      const approach=offset<0?'walk 10 3':'walk 8 3';
      const pushes=Array(Math.abs(offset)).fill('move '+direction);
      const route=[approach,...pushes,'walk 9 1; use down; walk 2 3; walk 16 3; harvest 14 8 4 3; walk 17 10; use up; walk 3 12'].join('; ');
      const sim=snapshot(banks,route);
      expect(sim.state.points).toBe(5);
      expect(sim.entityAt(9+offset,12)?.kind).toBe('rock');
      // Try shoving the obstruction all the way to the exit.
      for(let i=0;i<16;i++)sim.step({direction:'right'});
      expect(sim.entityAt(12,12)?.kind).toBe('rock');
      expect(sim.state.status).toBe('playing');
      for(let x=6;x<=12;x++){
        expect(sim.terrainAt(x,11)).toBe('quicksand');
        expect(sim.terrainAt(x,13)).toBe('wall');
      }
    }
  });

  it('52 closes exactly the committed mine entrance and needs its other bank',()=>{
    for(const [route,sealedX,openX] of [[banks.route,5,13],[BANK_ALTERNATES['52'].patient,13,5]] as const){
      const start=route.split('walk 2 3')[0]+'walk 2 3; walk 16 3; wait 10';
      const sim=snapshot(banks,start);
      expect(sim.entityAt(sealedX,8)?.kind).toBe('rock');
      expect(sim.entityAt(openX,8)).toBeUndefined();
      expect(sim.state.points).toBe(2);
      expect(()=>snapshot(banks,start+'; walk '+sealedX+' 8')).toThrow(/no route/);
      expect(()=>snapshot(banks,start+'; walk 13 12')).toThrow(/no route/);
    }
  });

  it('53 times both real sand shafts, the early and late crosscuts, and the lower vein clearance',()=>{
    for(const [key,route] of [['early',sand.route],['late',BANK_ALTERNATES['53'].late]]){
      const trace=replay(sand,route);
      for(const [x,firstY,lastY] of [[8,4,7],[13,5,7]]){
        for(let y=firstY;y<=lastY;y++){
          const ticks=trace.filter(f=>f.objects.some(e=>e.kind==='rock'&&e.x===x&&e.y===y));
          expect(ticks.length).toBe(5);
        }
      }
      const crossing=trace.find(f=>f.player.x===8&&f.player.y===9)!;
      const settled=trace.find(f=>f.objects.some(e=>e.kind==='rock'&&e.x===8&&e.y===10))!;
      expect(crossing.tick<settled.tick).toBe(key==='early');
      expect(trace.at(-1)!.objects.filter(e=>e.kind==='rock').map(e=>[e.x,e.y])).toEqual([[9,10],[12,10]]);
    }
    const prepBoth='walk 7 10; snap right; walk 14 10; snap left';
    const prepared=snapshot(sand,prepBoth+'; walk 8 12; walk 13 12');
    expect(prepared.state.points).toBe(0);
    expect(prepared.terrainAt(8,10)).toBe('empty');
    expect(prepared.terrainAt(13,10)).toBe('empty');
    expect(prepared.state.mechanisms?.gates).toEqual({westSeam:false,eastSeam:false,keystone:false});
    for(const harvest of ['harvest 6 12 3 1','harvest 13 12 4 1']){
      expect(()=>snapshot(sand,prepBoth+'; '+harvest)).toThrow(/unreachable deposit/);
    }
    const counterexample='walk 7 10; snap right; harvest 6 12 3 1; walk 14 10; snap left; harvest 13 12 4 1; walk 15 5; move left; harvest 14 3 5 1; walk 6 4; move right; harvest 4 2 4 1; walk 3 9';
    expect(()=>solve({...sand,route:counterexample})).toThrow(/unreachable deposit harvest 6 12/);
    for(const [activation,ore] of [['walk 5 2; use up','harvest 6 12 3 1'],['walk 16 3; use up','harvest 13 12 4 1']]){
      const skip=sand.route.replace(activation,activation.split(';')[0]).replace('; '+ore,'').replace('; walk 3 9','');
      const otherLoot=snapshot(sand,skip);
      expect(otherLoot.state.points).toBe(11);
      expect(()=>snapshot(sand,skip+'; walk 3 9')).toThrow(/no route/);
    }
    const plugged=snapshot(sand,'walk 6 4; move right; wait 35');
    expect(plugged.entityAt(8,9)?.kind).toBe('rock');
    expect(plugged.terrainAt(9,9)).toBe('earth');
    // The miner may repair a missed preparation from below. This is a legitimate recovery.
    const repaired=snapshot(sand,'walk 6 4; move right; wait 35; walk 10 9');
    expect(repaired.terrainAt(8,10)).toBe('empty');
  });

  it('54 sends only the selected ore to the side pockets and loses a real diamond before west recovery',()=>{
    const pureWest=solve(claims);
    expect(pureWest.state.mechanisms?.levers.load).toBe(false);
    expect(pureWest.state.entities.filter(e=>e.kind==='emerald')).toHaveLength(2);
    const pureEast=solve({...claims,route:BANK_ALTERNATES['54'].east});
    expect(pureEast.state.hydrology?.opened).toBe(false);
    expect(pureEast.state.entities.filter(e=>e.kind==='emerald')).toHaveLength(2);
    const recovery=replay(claims,BANK_ALTERNATES['54'].recovery);
    const fall=recovery.find(f=>f.events.some(e=>e.type==='impact'&&e.x===30&&e.y===8))!;
    expect(fall).toBeDefined();
    expect(fall.points).toBe(1);
    expect(fall.drained).toBe(false);
    const opened=recovery.find(f=>f.drained)!;
    expect(opened.points).toBe(4);
    expect(opened.tick).toBeGreaterThan(fall.tick);
    expect(recovery.at(-1)?.points).toBe(5);
  });
  it('54 flushes unsupported loads and screens subsequent drops from open collection hatches',()=>{
    const both='walk 1 7; use right; walk 20 5; use left; wait 20';
    const unfished=snapshot(claims,both);
    for(const x of [7,16])expect(unfished.entityAt(x,11)?.kind).toBe('diamond');
    const flushed=snapshot(claims,both+'; walk 20 10; use left; wait 5');
    expect(flushed.state.entities.some(e=>e.kind==='diamond')).toBe(false);
    const first='walk 20 10; use left; walk 20 5; use left';
    expect(()=>snapshot(claims,first+'; walk 1 7')).toThrow(/no route/);
    const flushFirst=first+'; walk 20 10; use left; walk 1 7; use right; walk 20 10; use left; wait 44';
    const allFree='walk 3 3; harvest 4 6 1 1; harvest 5 14 1 1; walk 25 9; snap right; snap right; walk 29 7; snap right; snap right';
    const screened=snapshot(claims,flushFirst+'; '+allFree);
    expect(screened.state.points).toBe(4);
    for(const x of [7,16])expect(screened.terrainAt(x,10)).toBe('wall');
    expect(screened.state.entities.filter(e=>e.kind==='diamond').every(e=>e.y<=9)).toBe(true);
    expect(screened.state.open).toBe(false);
    expect(()=>snapshot(claims,flushFirst+'; '+allFree+'; walk 21 3')).toThrow(/no route/);
    const eastHeading=snapshot(claims,'walk 25 7; move right');
    expect(eastHeading.entityAt(26,7)?.kind).toBe('rock');
    expect(()=>snapshot(claims,'walk 29 7')).toThrow(/no route/);
    const exposed=snapshot(claims,'walk 25 9; snap right; snap right; walk 29 7');
    expect(exposed.state.points).toBe(1);
    expect(exposed.entityAt(26,7)).toBeUndefined();
  });
});