import {describe,it,expect} from 'vitest';
import {HEART_CAVES_A,HEART_ALTERNATES_A} from '../src/chapter-ten-a';
import {Simulation,hash,runReplay,validateLevel} from '../src/core/simulation';
import {DELTAS,ROOT_RULES_VERSION,type GameEvent} from '../src/core/types';
import {solve} from '../tools/solution';
const cave=(id:string)=>HEART_CAVES_A.find(l=>l.id===id)!;
/** Over-approximation: all ore/dirt and unlocked doors pass; rocks remain fixed.
 * Include adjacent collectible cells to account for snap. No dynamic claim is
 * inferred from this graph when movable rocks or live enemies remain. */
function reach(s:Simulation,closed:string[]=[],blocked:string[]=[]){
 const rocks=new Set(s.state.entities.filter(e=>e.kind==='rock').map(e=>`${e.x},${e.y}`)),q=[s.state.player],seen=new Set([`${s.state.player.x},${s.state.player.y}`]);
 for(let i=0;i<q.length;i++)for(const d of Object.values(DELTAS)){const x=q[i].x+d.x,y=q[i].y+d.y,k=`${x},${y}`,door=s.level.passages?.doors.find(a=>a.x===x&&a.y===y);if(seen.has(k)||rocks.has(k)||blocked.includes(k)||(door?closed.includes(door.id):!['earth','empty','exit'].includes(s.terrainAt(x,y))))continue;seen.add(k);q.push({x,y,direction:'up'});}return seen;
}
function ore(s:Simulation,r:Set<string>){return s.state.entities.reduce((sum,e)=>sum+((r.has(`${e.x},${e.y}`)||Object.values(DELTAS).some(d=>r.has(`${e.x+d.x},${e.y+d.y}`)))?(e.kind==='diamond'?3:e.kind==='emerald'?1:0):0),0);}
function events(id:string,route=cave(id).route){const l=cave(id),r=solve({...l,route}).exportReplay(),s=new Simulation(l),all:GameEvent[]=[];for(const f of r.inputs)all.push(...s.step(f));return{s,all};}
describe('heart caves A: timed solutions and persistence',()=>{
 it('restores immediately before every observed push, blast and unlock',()=>{for(const l of HEART_CAVES_A){const r=solve(l).exportReplay(),s=new Simulation(l);for(const input of r.inputs){const before=JSON.parse(JSON.stringify(s.state));const emitted=s.step(input);if(emitted.some(e=>['push','explode','unlock'].includes(e.type))){const copy=new Simulation(l);copy.state=before;copy.step(input);expect(hash(copy.state)).toBe(hash(s.state));}}}});
 it('delivers exactly the assigned distinct caves under current rules',()=>{expect(HEART_CAVES_A.map(l=>l.id)).toEqual(['91','92','94']);for(const l of HEART_CAVES_A){validateLevel(l);expect(l.rulesVersion).toBe(ROOT_RULES_VERSION);expect(l.objective).toBeUndefined();}});
 for(const l of HEART_CAVES_A)for(const[name,route]of Object.entries(HEART_ALTERNATES_A[l.id]))it(`${l.id}/${name}: wins timed at phases 0/1/2, replays, restores and resets`,()=>{
  for(const phase of [0,1,2]){const solved=solve({...l,route},phase),r=solved.exportReplay();expect(r.practice).toBe(false);expect(solved.state.status).toBe('won');expect(solved.state.remainingTicks).toBeGreaterThan(0);expect(runReplay(l,r).state.status).toBe('won');
   const resumed=new Simulation(l);for(let i=0;i<r.inputs.length;i++){resumed.step(r.inputs[i]);if(i%7===0)resumed.state=JSON.parse(JSON.stringify(resumed.state));}expect(hash(resumed.state)).toBe(r.expectedHash);resumed.reset();expect(resumed.state).toEqual(new Simulation(l).state);
  }
 });
});
describe('91: the shared return crossing changes after mining',()=>{
 it('drops the upper rock into the shared return corner after the diamond is mined',()=>{const l=cave('91');const s=solve({...l,route:'walk 8 6; move right; move down; move right; wait 3'},0,false);expect(s.state.points).toBe(3);expect(s.entityAt(9,7)?.kind).toBe('rock');expect(reach(s).has('4,3')).toBe(false);});
 it('cannot push the return rock into an unprepared earth parking tile',()=>{const s=solve({...cave('91'),route:'walk 8 6; move right; move down; move right; wait 3; move left'},0,false);expect(s.state.player).toMatchObject({x:10,y:7});expect(s.entityAt(9,7)?.kind).toBe('rock');expect(s.terrainAt(8,7)).toBe('earth');});
 it('requires the preparatory dig or a real lower repair, even with side grabbing',()=>{const s=solve({...cave('91'),route:'walk 8 6; move right; move down; move right; walk 13 10; use up; clear 14 11; walk 14 12; clear 12 13; walk 12 14'},0,false);expect(s.state.points).toBe(5);expect(reach(s).has('4,3')).toBe(false);expect(reach(s).has('7,7')).toBe(false);expect(ore(new Simulation(cave('91')),reach(new Simulation(cave('91')),[],['9,6','8,7']))).toBeLessThan(cave('91').quota);});
 it('keeps both lower seams below quota without the upper diamond',()=>{const s=new Simulation(cave('91'));expect(s.state.entities.filter(e=>e.kind==='emerald').length).toBe(4);expect(cave('91').quota).toBe(5);});
 it('wins with either seam and physically clears the common return corner',()=>{for(const name of ['upperMiddle','upperDeep']){const {s,all}=events('91',HEART_ALTERNATES_A['91'][name]);expect(s.state.points).toBe(name==='upperDeep'?6:5);expect(s.entityAt(8,8)?.kind).toBe('rock');expect(s.entityAt(9,7)).toBeUndefined();expect(all.some(e=>e.type==='push'&&e.x===9&&e.y===7)).toBe(true);}});
 it('changes common-return reachability only after the prepared return shove',()=>{const s=solve({...cave('91'),route:'walk 8 6; snap down; move right; move down; move right; walk 10 10; harvest 11 9 5 3; walk 10 7'},0,false);expect(reach(s).has('4,3')).toBe(false);s.step({direction:'left'});s.step();expect(reach(s).has('4,3')).toBe(true);});
 it('repairs from below by moving the work-niche rock, then returns through the cleared corner',()=>{const {s,all}=events('91',HEART_ALTERNATES_A['91'].repairUpper);expect(s.state.status).toBe('won');expect(all.some(e=>e.type==='push'&&e.x===7&&e.y===8)).toBe(true);expect(all.some(e=>e.type==='push'&&e.x===9&&e.y===7)).toBe(true);expect(s.entityAt(9,7)).toBeUndefined();});
 it('accepts the opened repair niche as another return, without claiming the last push is universal',()=>{const {s,all}=events('91',HEART_ALTERNATES_A['91'].upperReverse);expect(s.state.status).toBe('won');expect(s.entityAt(9,7)?.kind).toBe('rock');expect(all.some(e=>e.type==='push'&&e.x===7&&e.y===8)).toBe(true);});
 it('also allows late diamond collection: preparation catches the rolling load without a return push',()=>{const {s,all}=events('91',HEART_ALTERNATES_A['91'].upperLate);expect(s.state.points).toBe(5);expect(s.entityAt(8,8)?.kind).toBe('rock');expect(all.filter(e=>e.type==='push')).toHaveLength(0);});
 it('cannot push the work-niche rock from its wrong side or use that niche as an initial shortcut',()=>{const s=solve({...cave('91'),route:'walk 8 6; snap down; walk 8 8; move left'},0,false);expect(s.state.player).toMatchObject({x:8,y:8});expect(s.entityAt(7,8)?.kind).toBe('rock');expect(reach(s,[],['9,7','9,6']).has('6,8')).toBe(false);expect(s.state.status).toBe('playing');});
});
describe('92: selecting the breach and changed approaches',()=>{
 it('cannot collect enough ore through either unblasted ring approach, including snap',()=>{const s=new Simulation(cave('92'));expect(ore(s,reach(s))).toBe(0);expect(()=>solve({...s.level,route:'harvest 1 1 23 17; walk 2 4'})).toThrow();});
 it('needs a selected closure; waiting and reversing the outside ring do not explode the patrol',()=>{const s=solve({...cave('92'),route:'walk 21 15; walk 3 15; wait 360'},0,false);expect(s.state.beetles!.explosions).toBe(0);expect(ore(s,reach(s))).toBe(0);for(const route of Object.values(HEART_ALTERNATES_A['92']))expect(()=>solve({...cave('92'),route:route.replace('use down;','')})).toThrow();});
 it('opens the selected wall and drops the corresponding surviving boulder outside the blast',()=>{for(const name of ['west','east']){const {s,all}=events('92',HEART_ALTERNATES_A['92'][name]);expect(s.state.beetles!.explosions).toBe(1);const west=name==='west';expect(all.find(e=>e.type==='explode')).toMatchObject({x:west?7:17,y:west?9:7});expect(s.entityAt(west?6:18,west?9:7)?.kind).toBe('rock');expect(s.terrainAt(west?8:16,west?10:8)).toBe('empty');}});
});
describe('94: two physical keys, three permanent doors',()=>{
 it('puts all ore and the second key behind the entrance cut, including adjacent snap access',()=>{const s=new Simulation(cave('94'));for(let i=0;i<65;i++)s.step();const r=reach(s,['access-west','access-east','exit']);expect(ore(s,r)).toBe(0);expect(r.has('14,18')).toBe(false);expect([...r].some(k=>{const[x,y]=k.split(',').map(Number);return Math.abs(x-14)+Math.abs(y-18)<=1;})).toBe(false);expect(reach(s,['exit']).has('14,1')).toBe(false);});
 it('spends exactly one entrance key and reserves one for the exit on both routes',()=>{for(const route of Object.values(HEART_ALTERNATES_A['94'])){const s=solve({...cave('94'),route});expect(s.state.passages!.collected.sort()).toEqual(['first','return']);expect(s.state.passages!.doors).toHaveLength(2);expect(s.state.passages!.doors).toContain('exit');expect(s.state.passages!.inventory.sun).toBe(0);}});
 it('keeps both carriers alive without a shot and refuses a sun key at the moon door',()=>{
   const l=cave('94'),idle=new Simulation(l);
   for(let i=0;i<500;i++)idle.step();
   expect(idle.state.entities.filter(e=>e.key)).toHaveLength(2);
   expect(idle.state.beetles!.drops).toHaveLength(0);
   const route=l.route.split('; walk 6 6')[0]+'; walk 14 3; move up';
   const s=solve({...l,route},0,false);
   expect(s.state.passages!.doors).toEqual([]);
   expect(s.state.passages!.inventory).toEqual({sun:1,moon:0});
 });
 it('the moon key cannot open the unused sun door even with quota',()=>{
   const l=cave('94'),route=l.route.split('; key return')[0]+'; key return; walk 6 6; walk 22 4; move down';
   const s=solve({...l,route},0,false);
   expect(s.state.passages!.doors).toEqual(['access-west']);
   expect(s.state.passages!.inventory).toEqual({sun:0,moon:1});
   expect(s.state.points).toBeGreaterThanOrEqual(l.quota);
   expect(s.state.status).toBe('playing');
 });
});
