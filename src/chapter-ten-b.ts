import {CaveDesign} from './cave-design';
import {ROOT_RULES_VERSION,type LevelDefinition,type GateDefinition,type LeverDefinition} from './core/types';
const gate=(id:string,x:number,y:number,open=false):GateDefinition=>({id,label:id,x,y,open});
const lever=(id:string,x:number,y:number,gates:string[]):LeverDefinition=>({id,label:id,x,y,gates,dispensers:[]});
function cave(id:string,b:CaveDesign,quota:number,route:string,extra:Partial<LevelDefinition>={}):LevelDefinition{return {id,name:id,subtitle:'',hint:'',english:{name:id,subtitle:'',hint:''},solution:'',width:b.width,height:b.height,map:b.map(extra.mechanisms),quota,timeSeconds:90,difficulty:3,parTicks:0,route,rulesVersion:ROOT_RULES_VERSION,...extra};}
const rain=new CaveDesign(23,18);
rain.rect(3,4,3,14,' ').rect(3,10,19,10,' ').rect(9,11,9,14,' ').rect(3,14,19,14,' ').rect(19,10,19,14,' ')
 .rect(7,3,7,9,' ').rect(8,3,8,9,' ').set(7,3,'M').set(8,3,'R').set(8,6,':')
 .rect(15,3,15,13,' ').rect(16,3,16,13,' ').set(15,3,'D').set(16,3,'R').set(16,7,':')
 .rect(14,12,17,12,' ').set(17,13,'!').set(17,14,'!').set(3,5,'P').rect(3,11,8,14,'#').set(3,4,'E');
// A also lowers the floor under B's catch. When B falls first,
// its diamond is still reachable above the lower approach.
rain.set(14,13,'.').set(15,14,'#').set(15,15,' ').set(15,16,' ')
 .rect(12,15,12,16,'.').rect(12,16,14,16,'.').set(16,16,'!');
const rainStart='walk 3 6; use left; walk 3 8; use left';
const rainRoute=rainStart+'; wait 20; walk 7 10; move right; move right; move right; walk 9 14; walk 14 16; snap right; walk 9 10; walk 3 4';
const c95=cave('95',rain,4,rainRoute,{mechanisms:{gates:[gate('floor',15,14),gate('A-gem',7,4),gate('A-rock',8,4),gate('B-gem',15,4),gate('B-rock',16,4)],levers:[lever('A',2,6,['A-gem','A-rock','floor']),lever('B',2,8,['B-gem','B-rock'])],dispensers:[]}});
const drill=new CaveDesign(28,18);
// The entry is vertical: the falling seal rests against the pit and cannot be pushed sideways.
drill.rect(9,11,14,11,' ').rect(14,9,14,11,' ').set(14,9,'P').set(14,8,'E').set(9,10,'H')
 .rect(6,9,9,9,' ').rect(6,9,6,14,' ').rect(6,14,24,14,' ').rect(24,4,24,14,' ')
 .rect(18,6,24,6,' ').set(18,7,'H').rect(15,8,18,8,' ').set(15,7,' ').set(15,6,' ').set(16,6,'H').set(16,5,'R').set(16,4,'R').set(16,7,' ')
 .rect(12,2,24,2,' ').set(24,5,'#').rect(23,2,23,5,' ').rect(12,2,12,6,' ').set(11,6,' ')
 .set(10,4,'R').set(10,5,'D').set(10,6,'.').set(10,7,' ').set(10,8,'R').set(9,7,' ').set(9,8,':')
 .rect(8,15,8,16,' ').set(8,16,'M').rect(12,15,12,16,' ').set(12,16,'M').rect(17,15,17,16,' ').set(17,16,'M').rect(22,15,22,16,' ').set(22,16,'M')
 .rect(19,8,21,10,' ').set(20,9,'#').set(17,9,' ').rect(16,10,17,10,' ').set(16,9,'.');
// Two of the four emeralds carry the roof of the shared worker route.
// Taking them leaves the miner the lower gallery and the worker a new wall.
drill.set(12,16,' ').set(17,16,' ').set(12,14,'M').set(17,14,'M')
 .set(12,13,'R').set(17,13,'R').set(12,15,'.').set(17,15,'.')
 .rect(11,15,11,16,'.').rect(11,16,18,16,'.').rect(18,15,18,16,'.');
const drillStart='walk 14 10; use left; clear 9 10; wait 60; walk 8 16; walk 11 14; snap right; walk 11 16; walk 18 16; walk 18 14; snap left; walk 22 16; walk 24 7';
const drillOre='walk 11 6; snap left; snap left';
const drillDivert=drillStart+'; use left; '+drillOre+'; walk 24 7; until 21 9 beetle; use left; walk 18 6; clear 18 7; walk 15 8; walk 14 8';
const drillCatch=drillStart+'; walk 18 6; clear 18 7; walk 17 9; snap left; wait 4; walk 24 7; '+drillOre+'; walk 15 8; walk 14 8';
const c96=cave('96',drill,7,drillDivert,{mechanisms:{gates:[gate('left',15,7,true),gate('loop',19,8,false)],dispensers:[],levers:[{...lever('B',13,10,[]),pits:['worker']},lever('Z',23,7,['left','loop'])]},mining:{pits:[{id:'worker',label:'B',x:9,y:12,direction:'up',delay:1,interval:0,maxAlive:1,stock:1,active:false}]},passages:{keys:[],doors:[],portals:[]},lookouts:[{at:{x:24,y:7},room:{x:14,y:3,width:11,height:10}},{at:{x:11,y:6},room:{x:8,y:3,width:6,height:10}}]});
const parking=new CaveDesign(17,15);
parking.rect(5,6,8,6,' ').set(5,6,'P').set(6,6,'R').set(7,5,' ')
 .set(8,7,'~').rect(6,8,12,8,' ').set(11,8,'R').set(12,7,'#').set(11,7,' ')
 .set(9,7,' ').set(7,9,'D').set(10,9,'D').set(9,9,'E');
// The left end is the head of a second shaft. The first stone
// comes back into play above the exit, approached via the low pair.
parking.set(9,9,'.').rect(9,10,9,11,' ').rect(6,9,6,11,' ').set(6,9,':')
 .rect(4,11,7,11,' ').set(6,12,'E');
const parkExit='; walk 9 10; move down; walk 5 11; move right; walk 6 12';
const parkStart='move right; move right; walk 12 8; move left; walk 9 7; until 8 8 rock; wait 1; walk 9 8; move left; move left; snap down';
const parkMain=parkStart+'; walk 11 7; walk 11 8; move left; snap down; move left; move down'+parkExit;
const parkUndo='move right; move right; move up; move left; move up; move down; move left; move left; snap down; move right; move right; move right; move down; move left'+parkExit;
const c97=cave('97',parking,6,parkMain,{passages:{keys:[],doors:[],portals:[{id:'p3a',pair:'low',x:9,y:11},{id:'p3b',pair:'low',x:4,y:11},{id:'p1a',pair:'work',x:7,y:5},{id:'p1b',pair:'work',x:12,y:8},{id:'p2a',pair:'return',x:11,y:7},{id:'p2b',pair:'return',x:9,y:7}]}});
const rainSecondFirst='walk 3 8; use left; wait 15; walk 9 14; walk 14 13; snap right; walk 3 6; use left; wait 15; walk 7 10; walk 3 4';
const rainFirstFirst='walk 3 6; use left; wait 15; walk 7 10; move right; move right; move right; walk 3 8; use left; wait 15; walk 9 14; walk 14 16; snap right; walk 9 10; walk 3 4';
Object.assign(c95,{name:'Unter dem Edelsteinregen',subtitle:'Zwei Ladungen, ein veränderlicher Zugang.',parTicks:72,timeSeconds:50,
 hint:'A schickt den Fels durch Sand auf die Kreuzung und zieht den Boden unter dem Diamanten von B weg. Holst du ihn vorher von der Seite oder danach am Fuß der Säurewand? Prüfe, wie du nach der Landung zur Leiter kommst.',
 english:{name:'Beneath the Gem Rain',subtitle:'Two loads change one shared approach.',hint:'A sends its rock through sand onto the crossing and pulls the floor from under the diamond from B. Collect it from the side first or at the foot of the acid wall afterwards? Check how you will reach the ladder once the rock lands.'}});
Object.assign(c96,{name:'Der zweite Durchbruch',subtitle:'Der erste Zugang verschwindet hinter der Ernte.',parTicks:216,timeSeconds:75,
 hint:'B ruft den einzigen Bohrer für beide Durchbrüche. Zwei Smaragde tragen sein Streckendach. Lass ihn passieren, bevor du sie löst. Nach der Ernte bleibt der untere Gang. Wie hältst du den Rückstieg offen, mit Z oder mit der Fangtasche?',
 english:{name:'The Second Breakthrough',subtitle:'Harvest seals the first entrance behind you.',hint:'B calls the only borer for both cuts. Two emeralds support the roof of its gallery. Let it pass before taking them. The lower tunnel remains. Will you protect the climb back with Z or with the catch pocket?'}});
Object.assign(c97,{name:'Ein Stellplatz für zwei',subtitle:'Der erste Fels kommt am Ausgang zurück.',parTicks:23,timeSeconds:45,
 hint:'Zwei Felsen brauchen zeitweise denselben Platz unter dem Wasser. Das erste Portal führt hinter den zweiten Fels. Wie kommst du nach dem Seitentausch an beide Diamanten? Der linke Stellplatz ist die Mündung des letzten Schachts.',
 english:{name:'One Parking Space for Two',subtitle:'The first rock returns at the exit.',hint:'Two rocks share the space below the water at different times. The first portal takes you behind the second rock. How will you reach both diamonds after switching sides? The left parking space is the head of the final shaft.'}});
for(const l of [c95,c96,c97])l.solution=l.hint;
export const HEART_CAVES_B:LevelDefinition[]=[c95,c96,c97];
export const HEART_ALTERNATES_B:Record<string,Record<string,string>>={'95':{sideFirst:rainSecondFirst,broadFirst:rainFirstFirst},'96':{single:drillStart+'; use left; '+drillOre+'; walk 18 6; clear 18 7; walk 15 8; walk 14 8',catchPocket:drillCatch},'97':{restoreSecondRock:parkUndo}};
