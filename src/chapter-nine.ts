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
 return {id,name,subtitle:'IX · Die gebrochenen Wege',english:{name:en,subtitle:'IX · The Broken Ways',hint:enHint},hint,solution:hint,width:c.width,height:c.height,map,quota,timeSeconds:time,difficulty:3,parTicks:0,route,rulesVersion:SLIDER_RULES_VERSION,sliders,...extra,mechanisms};
}
const c81=new CaveDesign(19,13).rect(5,4,13,4).rect(5,5,5,10).rect(13,5,13,10)
 .rect(4,6,14,6,' ').set(5,10,'P').set(13,10,'E').set(8,4,'M').set(9,4,'M').set(10,4,'M')
 .rect(2,9,5,9).set(2,9,'M');
const l81=cave('81',c81,3,100,'Die versetzte Kreuzung','The Offset Crossing',
 'Oben liegen drei Smaragde. Riegel A öffnet entweder deinen Aufstieg oder den Abstieg zum Ausgang. Schalte erst oben um; der Hebel unten erlaubt die Rückstellung. Die Westtasche ist freiwillig.',
 'Three emeralds lie above. Bar A opens either the ascent or the exit descent. Switch from above; the lower handle can undo an early switch. The western pocket is optional.',
 [bar('A',12,6,3,4)],[handle('upper',10,3,'A'),handle('lower',4,10,'A')],
 'walk 5 4; harvest 7 4 5 1; walk 10 4; use up; walk 13 10');

const c82=new CaveDesign(18,14).rect(3,3,14,3).rect(7,3,7,6).rect(14,3,14,6)
 .rect(5,6,14,6,' ').set(8,6,'R').rect(5,7,5,10).rect(2,10,5,10).rect(2,10,2,12)
 .set(3,3,'P').set(2,12,'E').set(3,10,'D').rect(10,9,14,11).set(12,9,'M').rect(14,6,14,9);
c82.rect(7,8,8,8,' ').set(7,7,'.').rect(8,9,14,9);
const l82=cave('82',c82,3,110,'Der Stein im Gleis','The Stone on the Rail',
 'A fährt nur auf freier Bahn. Schiebe den Fels nach rechts bis hinter die rechte Markierung. Die Umgehung oben erreicht seine Rückseite. Danach öffnet A den Abstieg zur Pflichtbeute links.',
 'A needs a clear rail. Push the rock beyond the right marker. The upper loop reaches its other side. Then A opens the descent to the required treasure on the left.',
 [bar('A',5,6,2,10)],[handle('rail',6,2,'A')],
 'walk 7 6; move right; move right; move right; move right; walk 6 3; use up; walk 3 10; walk 2 12');

const c83=new CaveDesign(20,16).rect(3,4,6,4).rect(3,4,3,12).rect(3,12,16,12).rect(16,6,16,12)
 .rect(8,5,13,5,' ').set(8,4,'D').set(9,4,'D').rect(8,6,9,10,' ')
 .rect(4,8,7,8).rect(7,8,7,10).rect(7,10,11,10,' ').rect(11,10,11,12)
 .rect(14,6,16,6).set(3,4,'P').set(16,6,'E').set(5,8,'M').set(15,12,'M');
c83.set(5,4,'#').set(6,4,'R').rect(6,5,15,5,' ').rect(6,6,6,8,' ').set(6,9,'.');
const l83=cave('83',c83,6,120,'Unter der Auflage','Under the Support',
 'A trägt zwei Diamanten. Öffne den westlichen Bergungszugang, bevor du die Auflage wegziehst. Nach einem frühen Abwurf kommst du auch von unten an die Ladung. Stell dich nicht unter den Fall.',
 'A supports two diamonds. Dig the western recovery passage before withdrawing it. An early release can also be recovered from below. Stay out of the fall line.',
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
const west84='walk 9 9; snap right; harvest 2 7 10 15',east84='harvest 20 9 11 13';
const l84=cave('84',c84,12,210,'Zwei Flöze, ein Weg','Two Seams, One Way',
 'A wählt den Zugang. Der Diamant links unter der Schiene trägt eine Last. Wo landet sie, wenn du den Stein von der Westtreppe aus nimmst? Schau am oberen Absatz nach einem Querweg zum Osthang.',
 'A selects the entrance. The diamond below the western rail supports a load. Where does it land if you take the gem from the west stair? Look for a crosscut to the eastern slope on the upper landing.',
 [bar('A',22,6,3,9)],[handle('fork',16,2,'A')],
 'harvest 15 4 3 1; '+west84+'; walk 18 3');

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
const l85=cave('85',c85,12,230,'Der Schlüssel zum Rückweg','A Key for the Return',
 'Der Träger bewacht einen Schlüssel. Er passt zum Wartungsbogen unten oder zur östlichen Schatzkammer. Ohne Schlüssel brauchst du die neun Westpunkte und den freien Ostdiamanten; dafür musst du A umstellen. Beide Türen kosten denselben einzigen Schlüssel.',
 'The carrier holds one key. Spend it on the lower maintenance loop or the eastern vault. Without a key, combine the nine western points with the unsealed eastern diamond by switching A. Both doors consume that same single key.',
 [bar('A',20,8,3,9)],[handle('switch',12,3,'A'),handle('return',11,13,'A')],
 'walk 12 4; use up; walk 21 13; walk 12 4; use up; walk 10 13; harvest 5 13 9 6; walk 10 4; walk 5 19',
 {passages:{keys:[],doors:[{id:'maintenance',x:13,y:19,seal:'sun'},{id:'vault',x:21,y:14,seal:'sun'}],portals:[]},keyCarriers:[{id:'key',seal:'sun',x:2,y:8,direction:'right'}]});

// Two connected patrol loops; the solid bar changes the hand-following boundary.
const c86=new CaveDesign(25,20).rect(3,4,9,4).set(3,4,'P').set(3,3,'E').rect(9,4,9,7)
 .rect(8,8,19,8,' ').rect(9,9,9,14,' ').rect(9,14,18,14,' ').rect(18,9,18,14,' ')
 .rect(18,4,18,7,' ').rect(12,4,18,4,' ').rect(12,4,12,7,' ').rect(12,10,15,12)
 .rect(9,11,12,11).rect(15,11,18,11).rect(6,13,9,15).rect(18,13,21,16)
 .set(12,10,'D').set(15,12,'D').set(6,15,'D').set(21,16,'M').set(18,5,'v');
const l86=cave('86',c86,9,200,'Die wandernde Wache','The Moving Guard',
 'Beobachte die Wache vor dem Schalten. A versetzt die Begrenzung zwischen oberem und unterem Umlauf. Zwei Diamanten liegen innen, einer westlich unten. Die Nischen helfen auf dem Rückweg; Umleiten ist eine Strategie, keine zusätzliche Zielbedingung.',
 'Watch the guard before switching. A moves the boundary between the two loops. Two diamonds lie inside, one to the southwest. Use the recesses on the return; rerouting is a strategy, not an extra goal flag.',
 [bar('A',17,8,3,8)],[handle('watch',8,5,'A'),handle('back',8,13,'A')],
 'walk 9 13; bar A 1 left; harvest 6 10 10 6; walk 9 13; bar A 0 left; walk 3 3');

const c88=new CaveDesign(22,17).rect(3,4,6,4).rect(5,4,5,6).set(3,4,'P')
 .rect(4,7,16,7,' ').rect(5,8,5,10).rect(5,10,12,10).rect(11,11,11,12)
 .rect(10,13,18,13,' ').rect(11,14,16,14).rect(16,8,16,14).rect(16,4,16,6).set(16,4,'E')
 .rect(14,8,14,14).rect(14,8,16,8).set(12,10,'X').rect(13,10,13,12).set(14,9,'R').set(14,10,'D').set(15,11,'.').set(15,12,'.').rect(5,10,5,12).set(5,12,'M').rect(10,13,18,13,' ');
const l88=cave('88',c88,3,140,'Die verriegelte Mitte','The Locked Centre',
 'A gibt den Weg zu B frei. Am zweiten A-Hebel trägt der Diamant einen Fels. Nimmst du ihn von Westen, fällt der Fels auf den linken Bedienplatz. Wo erreichst du den Hebel dann noch?',
 'A opens the way to B. The diamond at the second A handle supports a rock. Take it from the west and the rock lands on the left operating spot. Where else can you reach the handle?',
 [bar('A',4,7,3,14),bar('B',10,13,3,16)],
 [handle('start',4,3,'A'),handle('middle',10,9,'B'),handle('finish',15,10,'A')],
 'walk 4 4; use up; walk 10 10; use up; walk 14 14; walk 14 10; use right; move down; move right; walk 16 4');
l88.lookouts=[{at:{x:14,y:11},room:{x:10,y:6,width:9,height:10}}];

const c89=new CaveDesign(27,22).rect(15,4,19,4).set(16,4,'P').rect(16,4,16,7)
 .rect(19,4,19,7).rect(7,8,20,8,' ').set(6,8,' ')
 .rect(19,9,19,12).set(19,12,'E')
 .rect(2,4,6,6).rect(6,6,6,17).rect(6,5,10,5).set(8,5,'R').set(9,5,' ').set(10,5,' ')
 .set(8,6,'.').set(8,7,' ').set(7,6,'.').set(3,4,'D').rect(8,3,8,4).set(9,3,'D')
 .rect(2,13,6,15).set(3,13,'D').set(6,17,'D')
 .rect(6,18,9,18).rect(9,9,9,18).rect(7,8,20,8,' ');
c89.set(16,4,'P');
const l89=cave('89',c89,12,230,'Die verschüttete Rückfahrt','The Buried Return',
 'Öffne A und räume den Fels vor der oberen Diamanttasche: rechts parken oder untergraben. Nach einem Abwurf kannst du sofort nach rechts wechseln und zurückschieben. Bist du westlich abgeschnitten, führt die tiefe Schleife auf seine andere Seite. Nach der Ernte stellst du A vom Osthebel zum Ausgang zurück.',
 'Open A and clear the rock before the upper diamond pocket: park it right or undermine it. After releasing it, you can cross right immediately and push it back. If stranded west, the deep loop reaches its other side. After harvesting, reset A from the eastern handle to open the exit.',
 [bar('A',7,8,3,18)],[handle('east',15,6,'A')],
 'walk 16 6; use left; walk 6 8; walk 6 5; walk 7 5; move right; move right; walk 8 3; snap right; harvest 2 4 5 14; walk 16 6; use left; walk 19 12');

const c87=new CaveDesign(25,22).rect(3,4,6,4).set(3,4,'P').set(3,3,'E')
 .rect(3,4,3,18).rect(3,18,14,18).rect(10,14,10,18).rect(10,14,14,14).rect(14,14,14,18)
 .rect(6,4,6,10).rect(6,10,9,10).rect(10,2,10,7,' ').set(10,2,'R').set(10,5,'R')
 .rect(10,9,10,15,' ').rect(10,11,18,11,' ').set(10,16,'.').rect(11,14,13,14)
 .set(10,8,'#');
const m87:MechanismDefinition={gates:[{id:'lower',label:'1',x:10,y:6,open:false},{id:'upper',label:'2',x:10,y:3,open:false}],dispensers:[],levers:[
 {id:'one',label:'1',x:4,y:3,gates:['lower'],dispensers:[]},
 {id:'two',label:'2',x:5,y:3,gates:['upper'],dispensers:[]},handle('catch',7,9,'A')]};
c87.set(3,4,'P').set(11,10,'R').rect(11,11,11,14,' ').rect(3,13,9,13).set(9,14,'.');
const l87=cave('87',c87,2,160,'Das geteilte Kristallwerk','The Split Crystal Works',
 '1 löst die untere, 2 die obere Felsladung. Hole den ersten Smaragd oben, ziehe A zurück und ernte den zweiten unten. Beim Zurückziehen fällt auch der Seitenfels. Der westliche Seitengang erlaubt eine sichere Vollernte; unter dem Stapel greife zügig nacheinander oder weiche rechtzeitig aus. Beide Produktionsfelsen werden gebraucht.',
 '1 releases the lower rock, 2 the upper reserve. Recover the first emerald above, withdraw A, then collect the second below. Withdrawing A also drops the side rock. The western passage offers a safe full harvest; beneath the stack, grab in quick succession or move clear in time. Both production rocks are needed.',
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
const m90:MechanismDefinition={gates:[{id:'counter',label:'F',x:16,y:4,open:false}],dispensers:[{id:'trap',label:'F',x:10,y:7,stock:1}],levers:[
 {id:'fall',label:'F',x:5,y:5,gates:['counter'],dispensers:['trap'],view:{x:3,y:2,width:18,height:12}},
 handle('route',5,7,'A'),handle('production',10,16,'B')]};
const start90='walk 5 6; strike key up; key key; walk 7 3; walk 15 3; walk 15 6; move right; move right';
const release90='walk 11 16; use left; until 13 12 emerald; harvest 13 12 2 1; walk 5 6; use down';
const l90=cave('90',c90,2,230,'Das Herz der Anlage','The Heart of the Works',
 'F lässt neben dem Fels für den Schlüsselträger ein Gegengewicht auf Bs Schiene fallen. Schiebe es von oben nach rechts auf A. Hinter der Sonnentür löst B zwei Felsen. Ihre Smaragde liegen auf As Fahrbahn. Wenn A weicht, wo landet dann dein Gegengewicht? Vom Nachbarschacht aus kannst du nachschieben.',
 'F drops a rock on the key carrier and a counterweight on B’s rail. Approach from above and push it right onto A. Beyond the sun door B releases two rocks. Their emeralds land on A’s track. Where will the counterweight fall when A moves? You can reach it from the other shaft.',
 [bar('A',18,12,9,6),bar('B',13,6,2,16)],[],
 start90+'; move right; '+release90+'; walk 18 5; walk 18 18',
 {mechanisms:m90,passages:{keys:[],doors:[{id:'workshop',seal:'sun',x:7,y:14}],portals:[]},keyCarriers:[{id:'key',seal:'sun',x:16,y:12,direction:'left'}],
 magic:{groups:[{id:'M',label:'M',durationTicks:200,tiles:[{x:13,y:9},{x:14,y:9}]}]}});

for(const [l,ticks] of [[l81,25],[l82,36],[l83,52],[l84,89],[l85,122],[l86,62],[l87,82],[l88,41],[l89,85],[l90,182]] as const)l.parTicks=ticks;
export const CHAPTER_NINE:LevelDefinition[]=[l81,l82,l83,l84,l85,l86,l87,l88,l89,l90];
for(const l of CHAPTER_NINE){
 l.lookouts=[];
 for(const a of l.mechanisms!.levers){
  const d=l.sliders!.find(d=>a.sliders?.includes(d.id));
  const x=d?Math.max(1,Math.min(d.x,d.toX,a.x)-2):2;
  const y=d?Math.max(1,Math.min(d.y-3,a.y)-1):2;
  const endX=d?Math.min(l.width-1,Math.max(d.x,d.toX)+d.width+2):l.width-1;
  const endY=d?Math.min(l.height-1,Math.max(d.y+5,a.y+2)):l.height-1;
  const room=l.id==='90'&&a.id==='production'?{x:6,y:4,width:13,height:16}:l.id==='87'?{x:2,y:1,width:20,height:19}:{x,y,width:endX-x,height:endY-y};
  for(const delta of Object.values(DELTAS)){const at={x:a.x+delta.x,y:a.y+delta.y};if([' ','.','P'].includes(l.map[at.y]?.[at.x]))l.lookouts.push({at,room});}
 }
}
export const NINE_ALTERNATES:Record<string,Record<string,string>>={
 '90':{counterweight:start90+'; wait 5; '+release90+'; walk 19 5; walk 19 12; move left; walk 18 18'},
 '82':{recovery:'walk 9 6; move left; walk 14 9; walk 7 8; snap up; move right; wait 3; walk 6 3; use up; walk 3 10; walk 2 12'},
 '86':{observe:'walk 9 13; harvest 6 10 10 6; walk 3 3'},
 '87':{lower:'walk 9 14; walk 7 10; use up; walk 4 4; use up; walk 5 4; use up; until 10 14 emerald; walk 9 14; snap right; walk 10 17; snap up; snap up; harvest 10 14 2 5; walk 3 3'},
 '85':{maintenance:'walk 5 6; strike key left; key key; walk 10 13; harvest 5 13 9 6; walk 10 13; use right; walk 13 20; walk 28 4; walk 21 13; walk 28 4; walk 13 20; walk 5 19',vault:'walk 5 6; strike key left; key key; walk 12 4; use up; walk 21 16; harvest 16 16 10 5; walk 21 5; walk 12 4; use up; walk 5 19'},
 '81':{pocket:'walk 2 9; '+l81.route},
 '83':{early:'walk 4 4; use up; walk 11 12; harvest 7 9 4 2; walk 16 6'},
 '89':{recovery:'walk 16 6; use left; walk 6 8; walk 7 6; snap right; wait 2; walk 8 3; snap right; harvest 2 4 5 14; walk 6 18; walk 9 8; move left; move left; wait 2; walk 16 6; use left; walk 19 12',quickRepair:'walk 16 6; use left; walk 6 8; walk 8 7; snap up; move down; move right; wait 2; move left; move left; wait 2; walk 8 3; snap right; harvest 2 4 5 14; walk 16 6; use left; walk 19 12'},
 '88':{side:'walk 4 4; use up; walk 10 10; use up; walk 13 10; snap right; walk 13 12; walk 14 12; walk 15 12; walk 16 10; use left; walk 16 4'},
 '84':{mixed:'harvest 15 4 3 1; walk 9 9; snap right; walk 21 10; walk 25 11; snap right; walk 9 8; walk 9 7; walk 18 3',east:'harvest 15 4 3 1; walk 16 3; use up; '+east84+'; walk 18 3'},
};
