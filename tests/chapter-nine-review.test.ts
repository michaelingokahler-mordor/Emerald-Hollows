import {it,expect} from 'vitest';
import {CHAPTER_NINE,NINE_ALTERNATES} from '../src/chapter-nine';
import {Simulation} from '../src/core/simulation';
import {solve} from '../tools/solution';
const play=(id:string,route:string)=>solve({...CHAPTER_NINE.find(l=>l.id===id)!,route});
it('82 can recover the legal wrong leftward parking position',()=>{
 expect(play('82','walk 9 6; move left; walk 14 9; walk 7 8; snap up; move right; wait 3; walk 6 3; use up; walk 3 10; walk 2 12').state.status).toBe('won');
});
it('83 early release no longer grants the prepared western access unchanged',()=>{
 const l=CHAPTER_NINE.find(l=>l.id==='83')!;const early=solve({...l,route:'walk 4 4; use up; walk 7 10'},0,false);const trace=new Simulation(l);let deepest=0;for(const f of early.inputs){trace.step(f);deepest=Math.max(deepest,trace.state.player.y);}expect(deepest).toBeGreaterThanOrEqual(12);
});
it('85 the maintenance loop saves a return switch relative to the vault',()=>{
 const a=play('85',NINE_ALTERNATES['85'].maintenance),b=play('85',NINE_ALTERNATES['85'].vault);
 expect(b.state.sliders!.moves.A).toBeGreaterThan(a.state.sliders!.moves.A);
 expect(()=>play('85','walk 5 6; strike key left; key key; walk 12 4; use up; walk 21 16; harvest 16 16 10 5; walk 21 5; walk 5 19')).toThrow(/no route/);
});
it('87 simultaneous lower loads block the old side approach; rapid grabs from below remain a valid expert route',()=>{
 const prefix='walk 7 10; use up; walk 4 4; use up; walk 5 4; use up; until 10 14 emerald';
 const l=CHAPTER_NINE.find(l=>l.id==='87')!;
 expect(()=>solve({...l,route:prefix+'; walk 11 14'},0,false)).toThrow(/no route to 11,14/);
 const below=prefix+'; walk 3 18; walk 10 18; walk 10 17';
 const staged=solve({...l,route:below},0,false);expect(staged.state.points).toBe(0);
 expect(()=>play('87',below+'; snap up; wait 3')).toThrow(/fallender Stein oder Kristall/);
 const s=play('87',below+'; snap up; snap up; snap up; walk 3 3');
 expect(s.state.magic!.converted).toBe(2);expect(s.state.status).toBe('won');
});
it('89 cannot reset A with rubble left on its rail, but the deep repair loop works',()=>{
 const l=CHAPTER_NINE.find(l=>l.id==='89')!;
 const prefix='walk 16 6; use left; walk 6 8; walk 7 6; snap right; wait 2; walk 8 3; snap right; harvest 2 4 5 14';
 const s=solve({...l,route:prefix},0,false);
 expect(s.state.points).toBe(12);expect(s.state.entities.some(e=>e.kind==='rock'&&e.x===8&&e.y===8)).toBe(true);
 expect(()=>play('89',prefix+'; walk 16 6; use left; walk 19 12')).toThrow();
 const repaired=play('89',NINE_ALTERNATES['89'].recovery);expect(repaired.state.sliders!.moves.A).toBe(2);
});
it('89 cannot collect the full quota while leaving the supported rock and its diamond untouched',()=>{
 expect(()=>play('89','walk 16 6; use left; walk 6 8; harvest 2 4 5 14; walk 16 6; use left; walk 19 12')).toThrow();
});
