import {describe,it,expect} from 'vitest';
import {CHAPTER_NINE,NINE_ALTERNATES} from '../src/chapter-nine';
import {Simulation} from '../src/core/simulation';
import {exploreNine} from '../tools/nine-reachability';
import {solve} from '../tools/solution';
const level=(id:string)=>CHAPTER_NINE.find(l=>l.id===id)!;
describe('Broken Ways mandatory-action counterchecks',()=>{
 it.each(['81','82','90'])('%s: even removing all loose obstacles cannot reach the exit with A frozen',id=>expect(exploreNine(level(id),{locked:{A:0},doorsOpen:true}).exit).toBe(false));
 it('81: switching below before collecting cannot get the required upper gems',()=>{const r=exploreNine(level('81'),{locked:{A:1}});expect(r.reachable({x:8,y:4})).toBe(false);});
 it('82: the rail rock cannot fall away and blocking its square prevents every exit state',()=>{const l=level('82'),s=new Simulation(l);expect(s.terrainAt(8,7)).toBe('steel');expect(exploreNine(l,{blocked:[{x:8,y:6}]}).exit).toBe(false);});
 it('83: unshifted support keeps both required diamonds outside movement and snap reach',()=>{const l=level('83'),r=exploreNine(l,{locked:{A:0}});for(const x of [8,9])for(const [dx,dy] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])expect(r.reachable({x:x+dx,y:4+dy})).toBe(false);expect(l.quota).toBe(6);expect(l.map.join('').split('M').length-1).toBe(2);});
 it('84: collecting the hub alone cannot replace either ore district',()=>{const r=exploreNine(level('84'),{blocked:[{x:10,y:6},{x:23,y:6}]});let free=0;level('84').map.forEach((row,y)=>[...row].forEach((t,x)=>{if('MD'.includes(t)&&r.reachable({x,y}))free+=t==='D'?3:1;}));expect(free).toBe(2);expect(free).toBeLessThan(level('84').quota);});
 it('85: one key cannot open both doors; no-key routes are deliberately permitted',()=>{const l=level('85'),s=new Simulation(l);s.state.passages!.inventory.sun=1;for(const id of ['maintenance','vault']){const d=l.passages!.doors.find(d=>d.id===id)!;s.state.player={x:d.x,y:d.y-1,direction:'down'};s.step({direction:'down'});}expect(s.state.passages!.doors).toEqual(['maintenance']);expect(s.state.passages!.inventory.sun).toBe(0);expect(solve(l).state.passages!.collected).toEqual([]);});
 it('85: the open vault cannot bypass the return switch through the carrier shaft',()=>{const l=level('85');expect(exploreNine(l,{locked:{A:1},openDoors:['vault']}).exit).toBe(false);expect(exploreNine(l,{locked:{A:1},openDoors:['maintenance']}).exit).toBe(true);});
 it('86: observation without rerouting is a valid alternate, not a secretly required switch',()=>{const l=level('86');const s=solve({...l,route:'walk 9 13; harvest 6 10 10 6; walk 3 3'});expect(s.state.sliders!.moves.A).toBe(0);expect(s.state.status).toBe('won');});
 it.each(['87','90'])('%s: existing and enemy-generated gems cannot replace production',id=>{const l=level(id);expect(l.map.join('')).not.toMatch(/[MDCurdl]/);expect(l.quota).toBe(2);expect(l.magic!.groups.length).toBe(1);const s=solve(l);expect(s.state.magic!.converted).toBe(2);expect(s.state.points).toBe(2);});
 it('88: omitting B or returning A too early cannot reach the exit even with all ore removed',()=>{const l=level('88');expect(exploreNine(l,{locked:{B:0}}).exit).toBe(false);expect(exploreNine(l,{maxMoves:{A:1}}).exit).toBe(false);expect(exploreNine(l).exit).toBe(true);});
 it('88: every reachable bar/region state still has a route to the exit',()=>{const l=level('88');for(const s of exploreNine(l).states){const [x,y]=[...s.cells][0].split(',').map(Number);expect(exploreNine(l,{start:{x,y},positions:s.positions as Record<string,0|1>}).exit).toBe(true);}});
 it('89: pre-opening the exit excludes all required ore',()=>{const l=level('89'),r=exploreNine(l,{locked:{A:0},doorsOpen:true});for(const [x,y] of [[3,4],[3,13],[6,17]])for(const [dx,dy] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])expect(r.reachable({x:x+dx,y:y+dy})).toBe(false);});
 it('89: leaving the support rock untouched excludes the last three quota points',()=>{const l=level('89'),r=exploreNine(l,{blocked:[{x:8,y:5}]});for(const [dx,dy] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])expect(r.reachable({x:9+dx,y:3+dy})).toBe(false);expect(l.quota).toBe(12);expect(l.map.join('').split('D').length-1).toBe(4);});
 it('89: fallen rubble blocks every exit state until moved away, including the deep shortcut',()=>{expect(exploreNine(level('89'),{start:{x:6,y:17},positions:{A:1},blocked:[{x:8,y:8}]}).exit).toBe(false);});
 it('90: the key shot drops a real obstruction onto B before the workshop can operate',()=>{
   const l=level('90'),weight=new Simulation(l).entityAt(16,3)!.id;
   const start=l.route.split('; walk 7 3')[0];
   const blocked=solve({...l,route:start+'; walk 11 16; use left'},0,false);
   expect(blocked.state.passages!.doors).toEqual(['workshop']);
   expect(blocked.entityAt(16,6)?.id).toBe(weight);
   expect(blocked.state.sliders!.blocked).toEqual({x:16,y:6});
   expect(blocked.state.magic!.converted).toBe(0);
   expect(exploreNine(l,{doorsOpen:true,blocked:[{x:16,y:6}]}).states.every(s=>s.positions.B===0)).toBe(true);
 });
 it('90: parking the same weight over the exit forces a final corrective push',()=>{
   const l=level('90'),weight=new Simulation(l).entityAt(16,3)!.id;
   for(const [route,shaft,end] of [[l.route,19,19],[NINE_ALTERNATES['90'].counterweight,18,17]] as const){
     const game=new Simulation(l);let onA=false,landed=false;
     for(const frame of solve({...l,route}).inputs){
       game.step(frame);
       if(game.entityAt(shaft,11)?.id===weight&&game.state.sliders!.positions.A===0)onA=true;
       if(game.entityAt(shaft,12)?.id===weight&&game.state.sliders!.positions.A===1)landed=true;
     }
     expect(onA&&landed).toBe(true);
     expect(game.entityAt(end,12)?.id).toBe(weight);
     expect(game.state.status).toBe('won');
   }
 });
 it('90: a closed key door excludes the production handle in every bar configuration',()=>expect(exploreNine(level('90')).operable('production')).toBe(false));
 it('90: pre-setting the exit excludes production even after opening the key door',()=>{const r=exploreNine(level('90'),{locked:{A:1},doorsOpen:true});expect(r.operable('production')).toBe(false);expect(r.reachable({x:13,y:12})).toBe(false);});
 it('90: either product left on the rail prevents the final exit configuration',()=>{for(const x of [13,14])expect(exploreNine(level('90'),{doorsOpen:true,blocked:[{x,y:12}]}).exit).toBe(false);});
 it('90: racing the final bar ahead of falling products makes the upper catch inaccessible to movement and grabbing',()=>{const r=exploreNine(level('90'),{locked:{A:1},doorsOpen:true});for(const x of [13,14])for(const [dx,dy] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])expect(r.reachable({x:x+dx,y:11+dy})).toBe(false);});
});
