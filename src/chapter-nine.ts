import {DELTAS} from './core/types';
import {CaveDesign} from './cave-design';
import {SLIDER_RULES_VERSION,type LevelDefinition,type MechanismDefinition,type LeverDefinition} from './core/types';
import type {SliderDefinition} from './core/sliders';
const bar=(id:string,x:number,y:number,width:number,toX:number):SliderDefinition=>({id,label:id,x,y,width,height:1,toX,initial:0});
const handle=(id:string,x:number,y:number,slider:string):LeverDefinition=>({id,label:slider,x,y,gates:[],dispensers:[],sliders:[slider]});
function cave(id:string,c:CaveDesign,quota:number,time:number,name:string,en:string,hint:string,enHint:string,sliders:SliderDefinition[],levers:LeverDefinition[],route:string,extra:Partial<LevelDefinition>={}):LevelDefinition {
 const mechanisms:MechanismDefinition={gates:[],dispensers:[],levers,...extra.mechanisms};
 // Steel partitions make the reachability claims independent of enemy explosions.
 c.rows=c.rows.map(row=>row.map(tile=>tile==='#'?'X':tile));
 for(const g of extra.magic?.groups??[])for(const p of g.tiles)c.set(p.x,p.y,'#');
 const map=c.map(mechanisms);
 return {id,name,subtitle:'IX · Die gebrochenen Wege',english:{name:en,subtitle:'IX · The Broken Ways',hint:enHint},hint,solution:hint,width:c.width,height:c.height,map,quota,timeSeconds:time,difficulty:+id<=82?2:3,parTicks:0,route,rulesVersion:SLIDER_RULES_VERSION,sliders,...extra,mechanisms};
}
const c81=new CaveDesign(19,13).rect(5,4,13,4).rect(5,5,5,10).rect(13,5,13,10)
 .rect(4,6,14,6,' ').set(5,10,'P').set(13,10,'E').set(8,4,'M').set(9,4,'M')
 .rect(2,9,5,9).set(2,9,'M');
// A carries the eastern emerald and its overburden. A side grab
// leaves a single stone to park when the descent opens.
c81.set(13,4,'R').set(13,5,'M').set(12,5,'.')
 .set(13,7,' ').set(12,7,'.').set(14,7,' ').set(12,8,'.');
const l81=cave('81',c81,3,100,'Die versetzte Kreuzung','The Offset Crossing',
 'Der östliche Smaragd trägt einen Fels über dem Abstieg. Holst du ihn vor dem Schalten von der Seite oder ersetzt du ihn durch den Fund in der Westtasche? A tauscht die beiden Aufgänge.',
 'The eastern emerald holds a rock above the descent. Collect it from the side before switching or use the western pocket instead. A swaps the two approaches.',
 [bar('A',12,6,3,4)],[handle('upper',10,3,'A'),handle('lower',4,10,'A')],
 'walk 5 4; walk 12 5; snap right; walk 10 4; use up; walk 12 7; move right; walk 13 10');

const c82=new CaveDesign(18,14).rect(3,3,14,3).rect(7,3,7,6).rect(14,3,14,6)
 .rect(5,6,14,6,' ').set(8,6,'R').rect(5,7,5,10).rect(2,10,5,10).rect(2,10,2,12)
 .set(3,3,'P').set(2,12,'E').set(3,10,'D').rect(10,9,14,11).set(12,9,'M').rect(14,6,14,9);
c82.rect(7,8,8,8,' ').set(7,7,'.').rect(8,9,14,9);
// Dig into the ore under the parking space from the side. Opening
// the ceiling early changes where the last push can leave the stone.
c82.set(12,9,'.').rect(12,7,12,8).set(12,8,'M').set(13,8,'.');
const l82=cave('82',c82,4,110,'Der Stein im Gleis','The Stone on the Rail',
 'Unter dem rechten Abstellplatz steckt der vierte Punkt. Wie viel Boden darfst du dort weggraben? Die obere Schleife führt hinter den Fels, die untere zu einer zweiten Ablage. A braucht die ganze Bahn.',
 'The fourth point sits under the right parking spot. How much floor can you dig away? The upper loop leads behind the rock, the lower one to a second landing. A needs the whole rail clear.',
 [bar('A',5,6,2,10)],[handle('rail',6,2,'A')],
 'walk 7 6; move right; move right; move right; move right; walk 12 8; walk 6 3; use up; walk 3 10; walk 2 12');

const c83=new CaveDesign(20,16).rect(3,4,6,4).rect(3,4,3,12).rect(3,12,16,12).rect(16,6,16,12)
 .rect(8,5,13,5,' ').set(8,4,'D').set(9,4,'D').rect(8,6,9,10,' ')
 .rect(4,8,7,8).rect(7,8,7,10).rect(7,10,11,10,' ').rect(11,10,11,12)
 .rect(14,6,16,6).set(3,4,'P').set(16,6,'E').set(5,8,'M').set(15,12,'M');
c83.set(5,4,'#').set(6,4,'R').rect(6,5,15,5,' ').rect(6,6,6,8,' ').set(6,9,'.');
// The eastern end forms a second support from below: undermining
// this emerald leaves a stone in the bottom shortcut.
c83.set(15,12,'.').set(11,11,'M').set(11,10,'R').set(10,11,'.')
 .rect(10,13,12,13).set(12,12,'.');
const l83=cave('83',c83,7,120,'Unter der Auflage','Under the Support',
 'Zwei Diamanten und ein Smaragd reichen. Untergräbst du den Westfels vor dem Abwurf, bleibt der kurze Zugang. Im Osten trägt der Ersatzsmaragd selbst einen Fels über deiner Rückkehr.',
 'Two diamonds and an emerald suffice. Undercut the western rock before release to keep the near approach. In the east the spare emerald itself holds a rock over your return.',
 [bar('A',6,5,4,12)],[handle('load',4,3,'A')],
 'walk 6 8; snap down; walk 4 4; use up; until 8 10 diamond; harvest 7 9 4 2; walk 16 6');

const c84=new CaveDesign(34,24).rect(15,3,18,4).set(16,3,'P').set(18,3,'E')
 .rect(9,6,24,6,' ').rect(10,4,10,5).rect(10,4,16,4).rect(23,4,23,5).rect(18,4,23,4)
 .rect(10,7,10,11).rect(3,11,10,11).rect(3,8,6,11).rect(3,14,11,16).rect(8,11,8,16).rect(3,18,6,21).rect(5,16,5,18)
 .rect(23,7,23,10).rect(20,10,30,12).rect(27,12,30,19).rect(20,18,27,21).rect(20,14,20,18).rect(20,14,23,14).rect(23,12,23,14)
 // The west diamond supports a load in the crosscut. Its bottom landing
 // closes the vertical approach but leaves the west stair beside it clear.
 .rect(9,7,9,11).rect(10,8,23,8).set(10,8,'R').set(10,9,'D')
 .set(3,8,'D').set(9,7,'M').set(10,15,'D').set(3,20,'D').set(6,21,'M')
 .set(21,10,'D').set(26,11,'D').set(29,15,'D').set(21,20,'D').set(23,21,'M').set(25,20,'M')
 .set(30,13,'R').set(26,10,'R').set(16,4,'M').set(17,4,'M');
const west84='walk 9 9; snap right; walk 4 20; snap left; harvest 2 7 10 15',east84='harvest 20 9 11 13';
// One end of the deep traverse lies under a diamond. From the
// east the portal stays blind until someone clears the western end.
c84.set(22,20,'D').set(21,20,' ').set(8,6,' ').set(9,6,'R').set(10,7,'#');
const clear84='harvest 15 4 3 1; walk 10 6; move left';
const l84=cave('84',c84,12,210,'Zwei Flöze, ein Weg','Two Seams, One Way',
 'Räume die Bahn von A. Oben verbindet ein Querschlag die Flöze, unten das Portal T. Am Westende liegt ein Diamant auf der Ankunft. Von welcher Seite lässt sich die Tiefe zuerst durchqueren?',
 'Clear the rail for A. A high crosscut links the seams. T connects them below, but a diamond covers its western landing. Which way can you cross first?',
 [bar('A',22,6,3,9)],[handle('fork',16,2,'A')],
 clear84+'; '+west84+'; walk 18 3',
 {passages:{doors:[],keys:[],portals:[{id:'west',pair:'T',x:3,y:20},{id:'east',pair:'T',x:21,y:20}]}});

// The key opens a permanent maintenance loop OR the diamond vault, never both.
const c85=new CaveDesign(30,23).rect(3,4,12,4).set(3,4,'P').set(3,3,'E').rect(10,5,10,7)
 .rect(9,8,22,8,' ').rect(10,9,10,13).rect(5,13,10,13).rect(5,13,5,18).rect(5,18,13,18)
 .rect(21,9,21,16).rect(16,16,25,18).rect(21,4,21,7).rect(12,4,21,4)
 .rect(13,18,16,18).rect(13,18,13,20).rect(13,20,25,20).rect(25,18,25,20)
 .rect(3,6,6,6,' ').rect(6,6,6,10,' ').rect(3,10,6,10,' ').rect(3,6,3,10,' ')
 .set(4,5,'R').set(4,6,'.').set(4,7,' ').rect(3,11,3,13).rect(2,13,5,13)
 .set(6,5,'.').set(14,18,'#').set(15,18,'#').set(5,15,'D').set(8,18,'D').set(11,18,'D').set(16,17,'D').set(24,17,'D').set(25,20,'D');
c85.rect(2,5,6,12,'#').set(4,5,'R').set(4,6,'.').set(4,7,' ').rect(2,8,6,8,' ').rect(5,6,6,6).set(6,5,'.').rect(4,9,4,13);
c85.set(25,19,'#').rect(13,20,28,20).rect(28,4,28,20).rect(21,4,28,4).set(28,15,'.').set(28,16,'#').set(27,15,'.').rect(27,15,27,17).set(28,17,'.').set(21,12,'D').set(24,18,'D');
c85.set(3,3,'#').set(5,19,'E').set(4,10,'#');
// The third western diamond now belongs to the rail. It drops onto
// the track at the far end, obstructing the return stroke.
c85.set(11,18,'.').set(20,7,'D');
const l85=cave('85',c85,12,230,'Der Schlüssel zum Rückweg','A Key for the Return',
 'Ein Schlüssel öffnet den Wartungsring oder den Tresor. Auch ohne Schlüssel reichen Westfunde, der freie Ostdiamant und die Last auf A. Sie blockiert nach dem Verschieben die Rückfahrt. Von wo erreichst du sie?',
 'One key opens either the service loop or the vault. The western finds, free eastern diamond and load on A suffice without a key. The load blocks the return stroke. Where can you reach it from?',
 [bar('A',20,8,3,9)],[handle('switch',12,3,'A'),handle('return',11,13,'A')],
 'walk 12 4; use up; walk 21 13; walk 21 8; snap left; walk 12 4; use up; walk 10 13; harvest 5 13 9 6; walk 10 4; walk 5 19',
 {passages:{keys:[],doors:[{id:'maintenance',x:13,y:19,seal:'sun'},{id:'vault',x:21,y:14,seal:'sun'}],portals:[]},keyCarriers:[{id:'key',seal:'sun',x:2,y:8,direction:'right'}]});

// Two connected patrol loops; the solid bar changes the hand-following boundary.
const c86=new CaveDesign(25,20).rect(3,4,9,4).set(3,4,'P').set(3,3,'E').rect(9,4,9,7)
 .rect(8,8,19,8,' ').rect(9,9,9,14,' ').rect(9,14,18,14,' ').rect(18,9,18,14,' ')
 .rect(18,4,18,7,' ').rect(12,4,18,4,' ').rect(12,4,12,7,' ').rect(12,10,15,12)
 .rect(9,11,12,11).rect(15,11,18,11).rect(6,13,9,15).rect(18,13,21,16)
 .set(12,10,'D').set(15,12,'D').set(6,15,'D').set(21,16,'M').set(18,5,'v');
// The fourth diamond rides A, on the patrol side. Rerouting the
// guard delivers it to an inner alcove instead of the exposed high loop.
c86.set(19,7,'D').rect(19,9,19,12,' ').rect(16,5,16,7).rect(17,5,17,6).rect(10,5,10,7);
const l86=cave('86',c86,12,200,'Die wandernde Wache','The Moving Guard',
 'Der vierte Diamant liegt auf A neben der Wache. Verschiebst du die Grenze der beiden Umläufe, fällt er in die innere Bucht. Traust du dich stattdessen oben an der Wache vorbei? Halte den Rückweg zur Schiene frei.',
 'The fourth diamond sits on A beside the guard. Move the boundary of the two loops to drop it into the inner bay. Dare you pass the guard above instead? Keep your way back to the rail clear.',
 [bar('A',17,8,3,8)],[handle('watch',8,5,'A'),handle('back',8,13,'A')],
 'walk 9 13; bar A 1 left; walk 19 13; snap up; harvest 6 10 10 6; walk 9 13; bar A 0 left; walk 3 3');

const c88=new CaveDesign(22,17).rect(3,4,6,4).rect(5,4,5,6).set(3,4,'P')
 .rect(4,7,16,7,' ').rect(5,8,5,10).rect(5,10,12,10).rect(11,11,11,12)
 .rect(10,13,18,13,' ').rect(11,14,17,14).rect(16,8,16,14).rect(16,4,16,6).set(16,4,'E')
 .rect(14,8,16,8).set(12,10,'X').set(13,10,'.').set(14,9,'R').set(14,10,'D')
 .rect(5,10,5,12).rect(10,13,18,13,' ');
// B carries the quota emerald straight onto its own rail. Reach the
// eastern control from the underside, then reset B to open the riser.
c88.set(10,12,'M').set(13,9,' ').set(15,9,'.').set(15,10,'.');
const l88=cave('88',c88,4,160,'Die verriegelte Mitte','The Locked Centre',
 'A öffnet den Zugang zu B. Der Smaragd auf B hält den Riegel nach dem Fall fest. Räume die Bahn vom Schacht aus, bevor du unter B hindurchgehst. Wie erreichst du dann den Diamanten unter der Last?',
 'A gives access to B. The emerald on B pins the bar after it drops. Clear the track from the shaft before passing underneath B. How will you then reach the diamond under its load?',
 [bar('A',4,7,3,14),bar('B',10,13,3,16)],
 [handle('start',4,3,'A'),handle('middle',10,9,'B'),handle('reset',15,15,'B'),handle('finish',15,11,'A')],
 'walk 4 4; use up; walk 10 10; use up; walk 11 13; snap left; walk 15 14; use down; walk 16 11; use left; walk 15 9; move left; walk 14 10; walk 16 4');

const c89=new CaveDesign(27,22).rect(15,4,19,4).set(16,4,'P').rect(16,4,16,7)
 .rect(19,4,19,7).rect(7,8,20,8,' ').set(6,8,' ')
 .rect(19,9,19,12).set(19,12,'E')
 .rect(2,4,6,6).rect(6,6,6,17).rect(6,5,10,5).set(8,5,'R').set(9,5,' ').set(10,5,' ')
 .set(8,6,'.').set(8,7,' ').set(7,6,'.').set(3,4,'D').rect(8,3,8,4).set(9,3,'D')
 .rect(2,13,6,15).set(3,13,'D').set(6,17,'D')
 .rect(6,18,9,18).rect(9,9,9,18).rect(7,8,20,8,' ');
c89.set(16,4,'P');
// A side take preserves access to the deep return. Dropping this
// rock into the elbow changes the approach to a repair at the rail.
c89.set(5,8,' ').set(6,16,'R').rect(5,16,5,17).set(6,18,'.').set(7,18,' ').set(5,18,'.');
const l89=cave('89',c89,12,230,'Die verschüttete Rückfahrt','The Buried Return',
 'Die obere Stütze kann As Rückfahrt sperren. Der tiefe Reparaturweg führt unter einem zweiten Fels hindurch. Holst du den letzten Diamanten von der Seite oder lässt du ihn bis nach der Reparatur stehen?',
 'The upper support can jam A on the return. The deep repair loop runs under another rock. Take the last diamond from the side or leave it until after the repair?',
 [bar('A',7,8,3,18)],[handle('east',15,6,'A')],
 'walk 16 6; use left; walk 6 8; walk 6 5; walk 7 5; move right; move right; walk 8 3; snap right; walk 5 17; snap right; harvest 2 4 5 14; walk 16 6; use left; walk 19 12');

const c87=new CaveDesign(25,22).rect(3,4,6,4).set(3,4,'P').set(3,3,'E')
 .rect(3,4,3,18).rect(3,18,14,18).rect(10,14,10,18).rect(10,14,14,14).rect(14,14,14,18)
 .rect(6,4,6,10).rect(6,10,9,10).rect(10,2,10,7,' ').set(10,2,'R').set(10,5,'R')
 .rect(10,9,10,15,' ').rect(10,11,18,11,' ').set(10,16,'.').rect(11,14,13,14)
 .set(10,8,'#');
const m87:MechanismDefinition={gates:[{id:'high',label:'2',x:9,y:10,open:true},{id:'low',label:'2',x:9,y:14,open:false},{id:'lower',label:'1',x:10,y:6,open:false},{id:'upper',label:'2',x:10,y:3,open:false}],dispensers:[],levers:[
 {id:'one',label:'1',x:4,y:3,gates:['lower'],dispensers:[]},
 {id:'two',label:'2',x:5,y:3,gates:['upper','high','low'],dispensers:[]},handle('catch',7,9,'A')]};
c87.set(3,4,'P').set(11,10,'R').rect(11,11,11,14,' ').rect(3,13,9,13).set(9,14,'.');
const l87=cave('87',c87,2,160,'Das geteilte Kristallwerk','The Split Crystal Works',
 'Mit der zweiten Lieferung schließt oben der Griff zur Rune und unten öffnet sich die Seitenbucht. Wann ziehst du A samt Seitenfels weg? Getrennt ernten oder beide Smaragde im unteren Fang stapeln?',
 'The second load shuts the upper reach to the rune and opens the side bay below. When will you withdraw A and drop the side rock? Harvest separately or stack both emeralds in the lower catch?',
 [bar('A',10,11,2,17)],[],
 'walk 4 4; use up; until 10 10 emerald; walk 9 10; snap right; walk 7 10; use up; walk 5 4; use up; until 10 15 emerald; walk 10 17; snap up; snap up; harvest 10 14 2 5; walk 3 3',
 {mechanisms:m87,magic:{groups:[{id:'M',label:'M',durationTicks:300,tiles:[{x:10,y:8}]}]}});

const c90=new CaveDesign(32,23).rect(3,5,7,7).set(3,6,'P').rect(7,7,7,11)
 .rect(7,5,19,5).rect(19,5,19,11).rect(6,12,26,12,' ')
 .rect(19,13,19,18).set(19,18,'E')
 .rect(7,13,7,18).rect(7,18,11,18).rect(11,16,11,18).rect(7,16,11,16)
 .rect(10,8,10,11,' ').rect(13,5,14,5,' ').set(13,5,'R').set(14,5,'R')
 .rect(13,6,17,6,' ').rect(13,7,14,8,' ').rect(13,10,14,11,' ')
 .set(13,9,'#').set(14,9,'#');
// The one shot opens the counterweight hatch as well. The weight
// fouls B first, then rides A. One extra push decides which shaft it takes.
c90.rect(7,3,15,3).rect(7,3,7,5).rect(15,3,15,5)
  .set(16,3,'R').set(16,5,' ').rect(18,6,19,11,' ')
  .rect(19,13,19,18,'#').rect(18,13,18,18).set(18,18,'E');
// The last bar is armed from inside the workshop. Its load needs
// the side of C's old footprint, after A has partitioned the cave.
c90.rect(13,15,19,15,' ').set(18,14,'R').set(18,16,' ').set(17,16,'.').set(19,16,' ');
const m90:MechanismDefinition={gates:[{id:'counter',label:'F',x:16,y:4,open:false}],dispensers:[{id:'trap',label:'F',x:10,y:7,stock:1}],levers:[
 {id:'fall',label:'F',x:5,y:5,gates:['counter'],dispensers:['trap'],view:{x:3,y:2,width:18,height:12}},
 handle('route',5,7,'A'),handle('production',10,16,'B'),handle('outlet',11,15,'C')]};
const start90='walk 5 6; strike key up; key key; walk 7 3; walk 15 3; walk 15 6; move right; move right';
const release90='walk 11 16; use up; use left; until 13 12 emerald; harvest 13 12 2 1; walk 5 6; use down';
const l90=cave('90',c90,2,230,'Das Herz der Anlage','The Heart of the Works',
 'F trifft den Träger und belastet B. Parke das Gegengewicht über A. Hinter der Sonne bedienst du die Wandlung B und den letzten Riegel C. Welche Seite seiner alten Auflage brauchst du später? A muss für die Rückfahrt frei sein.',
 'F hits the carrier and loads B. Park the counterweight over A. Behind the sun door you control conversion B and the last bar C. Which side of its former ledge do you need later? Clear A for the return.',
 [bar('A',18,12,9,6),bar('B',13,6,2,16),bar('C',17,15,3,13)],[],
 start90+'; move right; '+release90+'; walk 18 5; walk 17 16; move right; walk 18 18',
 {mechanisms:m90,passages:{keys:[],doors:[{id:'workshop',seal:'sun',x:7,y:14}],portals:[]},keyCarriers:[{id:'key',seal:'sun',x:16,y:12,direction:'left'}],
 magic:{groups:[{id:'M',label:'M',durationTicks:200,tiles:[{x:13,y:9},{x:14,y:9}]}]}});

for(const [l,ticks] of [[l81,29],[l82,54],[l83,52],[l84,87],[l85,116],[l86,91],[l87,86],[l88,48],[l89,93],[l90,186]] as const)l.parTicks=ticks;
export const CHAPTER_NINE:LevelDefinition[]=[l81,l82,l83,l84,l85,l86,l87,l88,l89,l90];
for(const l of CHAPTER_NINE){
 l.lookouts=[];
 for(const a of l.mechanisms!.levers){
  const d=l.sliders!.find(d=>a.sliders?.includes(d.id));
  const x=d?Math.max(1,Math.min(d.x,d.toX,a.x)-2):2;
  const y=d?Math.max(1,Math.min(d.y-3,a.y)-1):2;
  const endX=d?Math.min(l.width-1,Math.max(d.x,d.toX)+d.width+2):l.width-1;
  const endY=d?Math.min(l.height-1,Math.max(d.y+5,a.y+2)):l.height-1;
  const room=l.id==='90'&&a.id==='outlet'?{x:10,y:11,width:12,height:9}:l.id==='90'&&a.id==='production'?{x:6,y:4,width:13,height:16}:l.id==='87'?{x:2,y:1,width:20,height:19}:{x,y,width:endX-x,height:endY-y};
  for(const delta of Object.values(DELTAS)){const at={x:a.x+delta.x,y:a.y+delta.y};if([' ','.','P'].includes(l.map[at.y]?.[at.x]))l.lookouts.push({at,room});}
 }
}
export const NINE_ALTERNATES:Record<string,Record<string,string>>={
 '90':{counterweight:start90+'; wait 5; '+release90+'; walk 19 5; walk 19 12; move left; walk 17 16; move right; walk 18 18'},
 '82':{recovery:'walk 9 6; move left; walk 14 9; walk 7 8; snap up; move right; wait 3; walk 12 8; walk 6 3; use up; walk 3 10; walk 2 12'},
 '86':{observe:'walk 16 7; walk 18 7; snap right; walk 9 13; harvest 6 10 10 6; until 9 13 crawler; walk 3 3'},
 '87':{lower:'walk 9 13; walk 7 10; use up; walk 4 4; use up; walk 5 4; use up; until 10 14 emerald; walk 9 14; snap right; walk 10 17; snap up; snap up; harvest 10 14 2 5; walk 3 3'},
 '85':{maintenance:'walk 5 6; strike key left; key key; walk 10 13; harvest 5 13 9 6; walk 10 13; use right; walk 13 20; walk 28 4; walk 21 13; walk 21 8; snap left; walk 28 4; walk 13 20; walk 5 19',vault:'walk 5 6; strike key left; key key; walk 12 4; use up; walk 21 16; harvest 16 16 10 5; walk 21 8; snap left; walk 21 5; walk 12 4; use up; walk 5 19'},
 '81':{pocket:'walk 2 9; walk 5 4; walk 10 4; use up; walk 12 8; walk 13 10'},
 '83':{early:'walk 4 4; use up; walk 11 12; snap up; walk 10 11; harvest 7 9 4 2; walk 16 6'},
 '89':{recovery:'walk 16 6; use left; walk 6 8; walk 7 6; snap right; wait 2; walk 8 3; snap right; walk 5 17; snap right; harvest 2 4 5 14; walk 6 18; walk 9 8; move left; move left; wait 2; walk 16 6; use left; walk 19 12',quickRepair:'walk 16 6; use left; walk 6 8; walk 8 7; snap up; move down; move right; wait 2; move left; move left; move left; wait 2; walk 8 3; snap right; walk 5 17; snap right; harvest 2 4 5 14; walk 16 6; use left; walk 19 12'},
 '88':{side:'walk 4 4; use up; walk 10 10; use up; walk 11 13; snap left; walk 15 14; use down; walk 15 10; use down; snap left; walk 16 4'},
 '84':{mixed:clear84+'; walk 9 9; snap right; walk 4 20; move left; walk 22 20; walk 25 20; walk 21 10; walk 9 8; walk 9 7; walk 18 3',east:clear84+'; walk 16 3; use up; '+east84+'; walk 18 3'},
};
