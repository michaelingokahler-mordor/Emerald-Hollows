import {CaveDesign} from './cave-design';
import {ROOT_RULES_VERSION,type MechanismDefinition,type LevelDefinition} from './core/types';
const cave=(id:string,name:string,subtitle:string,hint:string,english:NonNullable<LevelDefinition['english']>,b:CaveDesign,quota:number,parTicks:number,timeSeconds:number,route:string,mechanisms?:MechanismDefinition):LevelDefinition=>({id,name,subtitle,hint,english,solution:hint,width:b.width,height:b.height,map:b.map(mechanisms),...(mechanisms&&{mechanisms}),quota,parTicks,timeSeconds,route,rulesVersion:ROOT_RULES_VERSION,difficulty:3});

// Two independently plugged patrol circuits share the central strike gallery.
const rendezvous=new CaveDesign(21,13).rect(1,1,19,11,'X');
rendezvous.rect(4,4,6,6,' ').set(5,5,'X').set(4,4,'>')
 .rect(14,4,16,6,' ').set(15,5,'X').set(16,4,'l')
 .rect(7,6,13,6,' ').set(7,6,'M').set(13,6,'M')
 .rect(8,7,8,10,'.').rect(12,7,12,10,'.').rect(2,10,12,10,'.')
 .rect(2,2,2,10,'.').rect(2,2,11,2,'.').rect(11,2,11,4,'.')
 .set(10,3,'R').set(10,4,'.').set(10,5,' ').set(10,7,':').set(10,8,'!')
 .set(10,10,'P').set(15,5,'E');
// The western blue patrol passes the inner wall, then comes around
// the bottom again. The intact plugs protect the starting lookout.
// The exit is on the far side of the merged patrol. The player
// must re-enter the occupied loop after recovering the shot.
const watch='until 6 5 crawler; until 5 6 crawler';
const both='walk 8 7; snap up; walk 8 6; snap left; walk 8 10; walk 12 7; snap up; walk 12 6; snap right; walk 12 10';
// The same hatch serves as a remote catch and as the descent after
// a direct shot. Opening it seals the western climb.
const hatch:MechanismDefinition={
 gates:[{id:'catch',label:'S',x:10,y:5,open:false},{id:'climb',label:'S',x:2,y:5,open:true}],
 levers:[{id:'high',label:'S',x:12,y:4,gates:['catch','climb'],dispensers:[]},
         {id:'low',label:'S',x:13,y:10,gates:['catch','climb'],dispensers:[]}],
 dispensers:[]
};
const climb='walk 2 10; walk 2 2; walk 11 4';
const retrieve='harvest 4 4 13 3; walk 15 5';
const strike=climb+'; use right; strike crystal-crawler left; '+retrieve;
const staged=climb+'; snap left; walk 2 2; walk 2 10; walk 10 10; until 6 6 beetle; '+both+'; strike crystal-crawler right; '+retrieve;
const c98=cave('98','Begegnung auf dem Heimweg','Zwei geöffnete Umläufe, ein letzter Diamant.',
 'Die Smaragde halten die Käfer getrennt. S öffnet den Abwurf und sperrt den Westaufstieg. Schießt du von oben oder parkst du den Fels vorab auf S und löst ihn von unten? Triff Weiß und kehre durch den Ostumlauf zurück.',
 {name:'Meeting on the Way Home',subtitle:'Two opened circuits, one final diamond.',hint:'The emeralds keep the beetles apart. S opens the drop and seals the western climb. Shoot from above or park the rock on S first and release it from below? Hit white and return through the east loop.'},
 rendezvous,5,146,90,[watch,both,strike].join('; '),hatch);

// Sand supports the diamond but admits the released rock. It also excludes a
// grab from below. The visible long return cannot outrun the five-tick sand.
const restraint=new CaveDesign(17,14).rect(1,1,15,12,'X');
restraint.rect(3,4,12,4,' ').rect(3,4,3,10,' ').rect(3,8,13,8,' ')
 .rect(3,9,7,10,'.').rect(7,8,7,10,'.')
 .set(3,10,'M').set(5,10,'M').set(7,10,'M').set(5,9,'D')
 .set(13,3,'R').set(13,4,'D').set(13,5,':').rect(13,6,13,7,' ')
 .set(14,8,'E').set(12,4,'P');
// The lower diamond is the opposite of the one above the exit.
// Releasing its rock clears a crossing. Opening the small lower bed too
// soon lets that load close the digger's way to the eastern support.
restraint.set(5,8,'R').set(7,9,'R').rect(4,11,7,12,'.').set(6,10,' ');
const vein='walk 3 10; walk 4 9; snap right; walk 4 10; snap right; walk 6 11; walk 7 11; snap up';
const c99=cave('99','Lass ihn liegen','Eine Stütze ist wertvoller als ihre Punkte.',
 'Drei Stützen, drei Folgen. Der Diamant beim Start liegt über dem letzten Engpass. In der Ader unten tragen auch ein Smaragd und der zweite Diamant Lasten. Welche Passage musst du freilegen, welche offen halten?',
 {name:'Leave It There',subtitle:'A support is worth more than its points.',hint:'Three supports, three consequences. The starting diamond sits above the last bottleneck. Below, an emerald and the second diamond also carry loads. Which passage must you clear and which must you keep open?'},
 restraint,6,37,60,vein+'; walk 14 8');
c98.lookouts=[{at:{x:12,y:10},room:{x:3,y:3,width:15,height:9}},{at:{x:10,y:10},room:{x:3,y:3,width:15,height:9}},{at:{x:11,y:4},room:{x:7,y:2,width:8,height:8}}];
c99.lookouts=[{at:{x:12,y:4},room:{x:3,y:2,width:13,height:10}}];
export const HEART_CAVES_C:LevelDefinition[]=[c98,c99];
export const HEART_ALTERNATES_C:Record<string,Record<string,string>>={
 '98':{staged,immediate:'until 4 6 crawler; wait 1; '+both+'; '+strike,missedCircuit:watch+'; '+both+'; walk 2 10; walk 2 2; walk 11 4; use right; wait 48; strike crystal-crawler left; harvest 4 4 13 3; walk 15 5'},
 '99':{eastFirst:'walk 4 12; walk 7 12; walk 7 11; snap up; walk 7 12; walk 4 12; walk 4 9; snap right; walk 4 10; snap right; walk 3 10; walk 14 8'}
};
