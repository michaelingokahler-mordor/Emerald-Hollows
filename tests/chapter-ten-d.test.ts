import {describe,it,expect} from 'vitest';
import {HEART_CAVES_D,HEART_ALTERNATES_D} from '../src/chapter-ten-d';
import {solve,lastSolution} from '../tools/solution';
import {hash,runReplay,Simulation} from '../src/core/simulation';
import {DELTAS,type LevelDefinition} from '../src/core/types';

const cave=(id:string)=>HEART_CAVES_D.find(l=>l.id===id)!;
function partial(l:LevelDefinition,route:string){return solve({...l,route},0,false);}
function attempt(l:LevelDefinition,route:string){try{return partial(l,route);}catch{return lastSolution!;}}
// Optimistic static reach ignores all entities; granting doors grants every key.
function reachable(sim:Simulation,grantDoors=false){
  const cells=new Set([sim.state.player.x+','+sim.state.player.y]),q=[sim.state.player];
  const doors=new Set(sim.level.passages?.doors.map(p=>p.x+','+p.y));
  for(let i=0;i<q.length;i++)for(const d of Object.values(DELTAS)){
    const p={x:q[i].x+d.x,y:q[i].y+d.y,direction:'down' as const},key=p.x+','+p.y;
    if(cells.has(key)||!(['empty','earth','exit'].includes(sim.terrainAt(p.x,p.y))||grantDoors&&doors.has(key)))continue;
    cells.add(key);q.push(p);
  }
  return cells;
}
function relaxedDistances(l:LevelDefinition,x:number,y:number){
  const devices=new Set([...l.mechanisms?.gates??[],...l.passages?.doors??[]].map(p=>p.x+','+p.y));
  const distances=new Map([[x+','+y,0]]),q=[{x,y}];
  for(let i=0;i<q.length;i++)for(const d of Object.values(DELTAS)){
    const p={x:q[i].x+d.x,y:q[i].y+d.y},key=p.x+','+p.y,t=l.map[p.y]?.[p.x];
    if(distances.has(key)||t===undefined||t==='X'||t==='#'&&!devices.has(key))continue;
    distances.set(key,distances.get(q[i].x+','+q[i].y)!+1);q.push(p);
  }
  return distances;
}

describe('heart material allocation and campaign finale',()=>{
  for(const id of ['93','100'])it(id+' has a successful timed proof in three initial phases and survives save/reload',()=>{
    const level=HEART_CAVES_D.find(l=>l.id===id);
    expect(level,'authored cave '+id).toBeDefined();
    for(const phase of [0,1,2]){
      const solved=solve(level!,phase),proof=solved.exportReplay();
      expect(solved.state.status).toBe('won');expect(proof.practice).toBe(false);
      expect(solved.state.remainingTicks).toBeGreaterThan(0);
      expect(runReplay(level!,proof).state.status).toBe('won');
      let restored=new Simulation(level!);
      for(const [i,input] of proof.inputs.entries()){
        restored.step(input);
        if(i===Math.floor(proof.inputs.length/2)){
          const saved=JSON.parse(JSON.stringify(restored.state));restored=new Simulation(level!);restored.state=saved;
        }
      }
      expect(hash(restored.state)).toBe(proof.expectedHash);
    }
  });
  it('93 cannot trade the reserved shot for another rune emerald or free gems',()=>{
    const l=cave('93'),initial=new Simulation(l);
    expect(initial.state.entities.map(e=>e.kind).sort()).toEqual(['crystal-crawler','rock','rock']);
    const second=l.route.split('; walk 3 8')[0];
    const bothToRune=second.split('; ').slice(0,-2).join('; ')+'; wait 6; walk 6 9; harvest 6 8 2 2';
    const allConverted=partial(l,bothToRune);
    expect(allConverted.state.magic?.converted).toBe(2);
    expect(allConverted.state.points).toBe(2);expect(allConverted.state.open).toBe(false);
    expect(l.quota).toBeGreaterThan(3);
  });
  it('93 loses the first product at a buried outlet and drops the second rock into an emptied socket',()=>{
    const l=cave('93');
    const lost=partial(l,'move left; move left; move left; wait 10');
    expect(lost.state.magic?.lost).toBe(1);expect(lost.state.open).toBe(false);
    const roll=l.route.split('; walk 6 9; move right')[0];
    const supported=partial(l,roll);
    expect(supported.entityAt(6,9)?.kind).toBe('emerald');
    expect(supported.entityAt(7,9)?.kind).toBe('rock');
    const early=partial(l,roll.replace('walk 3 8;', 'walk 6 9; walk 3 8;'));
    expect(early.state.points).toBe(1);
    expect(early.entityAt(6,9)?.kind).toBe('rock');
    expect(early.terrainAt(5,9)).toBe('steel');
    expect(early.state.open).toBe(false);
  });
  it('100 needs the digger and drained approach even with return-door keys granted',()=>{
    const l=cave('100'),initial=new Simulation(l);
    expect(reachable(initial,true).has('14,13')).toBe(false);
    const beforeDrain=l.route.split('until 16 3 beetle; use up')[0]+'until 16 3 beetle';
    const dry=partial(l,beforeDrain),reach=reachable(dry,true);
    for(const point of ['16,12','18,12','19,13','20,15','20,14'])expect(reach.has(point),point).toBe(false);
    expect(dry.state.hydrology?.opened).toBe(false);
  });
  it('100 cannot sprint through the unprotected return cut before the root front',()=>{
    const l=cave('100');
    // Grant immediate drilling, all keys, dry water and empty gates. Travel
    // to the only adjacent pickup tile of the deepest required diamond and
    // back to EITHER cut must still exceed the 36-tick root arrival.
    const fromTrigger=relaxedDistances(l,10,3),fromGem=relaxedDistances(l,19,15);
    const minimum=fromTrigger.get('19,15')!+Math.min(fromGem.get('10,3')!,fromGem.get('10,5')!);
    expect(minimum).toBeGreaterThan(36);
    const noPlug=l.route.replace('move right; move right; ','');
    const failed=attempt(l,noPlug);
    expect(failed.state.status).not.toBe('won');
    expect(['root','crust']).toContain(failed.terrainAt(10,5));
    expect(reachable(failed,true).has('4,4')).toBe(false);
  });
  it('100 needs the returned key, the last shove and a clear rune outlet',()=>{
    const l=cave('100'),beforeKey=l.route.split('; key heart-key')[0];
    const sim=partial(l,beforeKey);
    expect(sim.state.points).toBe(9);expect(sim.state.passages?.inventory.sun).toBe(0);
    expect(reachable(sim).has('11,5')).toBe(false);
    const beforeShove=l.route.split('; move left; move left; move left; move left')[0];
    const loaded=partial(l,beforeShove);
    expect(loaded.state.points).toBe(9);expect(loaded.state.open).toBe(false);
    expect(loaded.state.roots?.colonies).toHaveLength(0);
    expect(loaded.entityAt(10,5)?.kind).toBe('rock');
    // Petrification does produce a core diamond, but its three steel faces
    // and the crust below leave no pickup side, even with every key granted.
    expect(loaded.entityAt(10,2)?.kind).toBe('diamond');
    expect(loaded.terrainAt(10,3)).toBe('crust');
    const generous=reachable(loaded,true);
    for(const p of ['10,2','9,2','11,2','10,1','10,3'])expect(generous.has(p),p+' root-core bonus').toBe(false);
    const noOutlet=attempt(l,l.route.replace('walk 4 10; walk 6 10; snap up; ',''));
    expect(noOutlet.state.status).not.toBe('won');expect(noOutlet.state.magic?.lost).toBe(1);
    expect(noOutlet.state.points).toBe(9);
  });
  it('100 accepts the drained approach as an alternate return without requiring gate C',()=>{
    const l=cave('100'),route=HEART_ALTERNATES_D['100'].drainedReturn;
    const sim=solve({...l,route});expect(sim.state.status).toBe('won');expect(sim.state.mechanisms?.gates['return-gate']).toBe(false);
  });
  it('100 waits for the digging form after a delayed start rather than releasing a crystal beetle',()=>{
    expect(solve(cave('100'),14).state.status).toBe('won');
  });
});
