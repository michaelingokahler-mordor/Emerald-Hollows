import {CaveDesign} from './cave-design';
import {MAGIC_RULES_VERSION, type LevelDefinition, type MechanismDefinition, type MagicDefinition} from './core/types';

type Copy=[string,string,string];
function define(id:string,c:CaveDesign,quota:number,timeSeconds:number,parTicks:number,de:Copy,en:Copy,route:string,magic:MagicDefinition,mechanisms?:MechanismDefinition):LevelDefinition {
 return {id,width:c.width,height:c.height,map:c.map(mechanisms),quota,timeSeconds,parTicks,difficulty:Number(id)<74?2:3,name:de[0],subtitle:de[1],hint:de[2],solution:de[2],english:{name:en[0],subtitle:en[1],hint:en[2]},rulesVersion:MAGIC_RULES_VERSION,route,magic,...(mechanisms&&{mechanisms})};
}
// 71: lower preparation and two independently supported drops. The second rock
// is a real recovery resource, not a second mandatory copy of the introduction.
const first=new CaveDesign(14,11);
first.rect(4,3,10,3).rect(4,3,4,8).rect(4,8,11,8).rect(11,3,11,8)
 .rect(4,6,11,6).set(7,2,'R').set(9,2,'R').set(7,4,' ').set(9,4,' ')
 .set(4,8,'P').set(5,8,'E');
// Two removable emeralds are the ledges under the outlets.
// Undercutting both the ledge and its earth floor exposes the acid.
first.set(7,7,'M').set(9,7,'M').set(7,8,'.').set(9,8,'.').set(7,9,'!').set(9,9,'!')
  .rect(6,6,6,8).rect(10,6,10,8);
const fixed71='walk 6 7; snap right; walk 10 7; snap left';
const prepare71='walk 6 6; snap right';
const drop71='walk 6 3; snap right';
const collect71='walk 6 6; until 7 6 emerald; snap right';
const l71=define('71',first,3,90,36,
 ['Unter der ersten Rune','Erst den Auslass freilegen','Räume den Auslass direkt unter A frei, bevor du oben eine Stütze löst. Welcher Smaragd hält deine erste Lieferung über der Säure? Rechts bleibt eine Reserve, solange A leuchtet.'],
 ['Under the First Rune','Clear the outlet first','Clear the outlet just beneath A before you dig out a support above. Which emerald holds the first load above the acid? The right rock is a reserve while A glows.'],
 [prepare71,drop71,collect71,fixed71,'walk 5 8'].join('; '),
 {groups:[{id:'A',label:'A',durationTicks:160,tiles:[{x:7,y:5},{x:9,y:5}]}]});
l71.lookouts=[{at:{x:6,y:3},room:{x:3,y:1,width:10,height:9}},{at:{x:6,y:6},room:{x:3,y:1,width:10,height:9}}];

// 72: one clock spans two distant arms. Both supplies are required by the
// maximum-yield bound (three fixed + three from one arm is below eight).
const arms=new CaveDesign(25,15);
arms.rect(4,4,20,4).rect(13,4,13,12).rect(4,4,4,12).rect(20,4,20,12).rect(4,12,20,12)
 .rect(5,7,5,11).rect(4,11,6,11).rect(19,7,19,11).rect(18,11,20,11)
 .rect(6,7,6,10,' ').rect(18,7,18,10,' ').set(6,7,'.').set(18,7,'.')
 .rect(6,1,6,3,'R').rect(18,1,18,3,'R').set(6,5,' ').set(18,5,' ')
 .set(12,4,'P').set(12,5,'E').set(5,12,'M').set(12,12,'M').set(19,12,'M');
// The first load closes the upper crossing. The second restores it.
arms.set(10,4,'#').set(16,12,':').rect(15,11,17,11);
const m72:MechanismDefinition={dispensers:[],gates:[{id:'span',label:'W/O',x:10,y:4,open:true},{id:'west',label:'W',x:6,y:4,open:false},{id:'east',label:'O',x:18,y:4,open:false}],levers:[{id:'westLever',label:'W',x:5,y:3,gates:['west','span'],dispensers:[]},{id:'eastLever',label:'O',x:19,y:3,gates:['east','span'],dispensers:[]}]};
const prep72='walk 5 7; snap right; walk 19 7; snap left';
const west72='walk 5 4; use up',east72='walk 19 4; use up';
const ore72='harvest 6 7 1 4; harvest 18 7 1 4; harvest 5 12 15 1';
const l72=define('72',arms,8,110,161,
 ['Der letzte Handgriff','Zwei Arme, eine Uhr','W und O teilen sich eine Rune. Mit der ersten Lieferung schließt die Hochbrücke. Wo lässt sich die Sandlücke auf dem Weg zur Gegenseite umgehen? Drei feste Funde und ein einziger Arm reichen nicht.'],
 ['The Last Touch','Two arms, one clock','W and O share a rune. The first release closes the upper bridge. How will you skirt the sand on your way to the other side? Three fixed gems and one arm are not enough.'],
 [prep72,west72,east72,ore72,'walk 12 5'].join('; '),{groups:[{id:'A',label:'A',durationTicks:65,tiles:[{x:6,y:6},{x:18,y:6}]}]},m72);

// 73: six sand-spaced deliveries, two storage cells, one lower collecting
// aperture. The operator can close the supply gate in the sand-created gaps.
const store=new CaveDesign(17,18);
store.rect(8,1,8,6,'R').set(8,7,':').set(8,8,' ').set(8,10,' ').rect(8,12,8,13,' ')
 .rect(9,13,14,13).rect(14,9,14,15).rect(11,9,14,9).rect(11,9,11,11)
 .rect(14,9,15,9).rect(15,9,15,15).rect(11,15,15,15).set(11,15,'M').set(12,15,'M').set(14,9,'P').set(14,10,'E');
// While the stream runs the miner can descend beside the outlet.
// Stopping it diverts the walk through the lower ore loop.
store.set(11,12,'#').set(13,13,'#').rect(9,14,9,15).set(10,15,'.');
const m73:MechanismDefinition={dispensers:[],gates:[{id:'chute',label:'L',x:11,y:12,open:false},{id:'side',label:'L',x:13,y:13,open:true},{id:'feed',label:'L',x:8,y:9,open:false}],levers:[{id:'load',label:'L',x:11,y:8,gates:['feed','chute','side'],dispensers:[],view:{x:7,y:7,width:9,height:9}}]};
const on73='walk 11 9; use up';
const pick73='walk 9 13; until 8 13 emerald; snap left; wait 1; snap left';
const l73=define('73',store,6,110,84,
 ['Der volle Schacht','Zwei Plätze unter sechs Ladungen','L öffnet die Zuführung und den direkten Abstieg, schließt aber den Seitengang. Unter A passen nur zwei Smaragde. Sammelst du bei laufender Förderung oder hältst du zum Leeren an? Die untere Ader verbindet beide Seiten.'],
 ['The Full Shaft','Two places beneath six loads','L opens the feed and direct descent but shuts the side passage. Only two emeralds fit under A. Collect on the move or stop to empty the store? The lower seam links the two sides.'],
 [on73,'until 8 13 emerald; until 8 12 emerald',on73,pick73,on73,'until 8 13 emerald; until 8 12 emerald',on73,pick73,'harvest 11 15 2 1; walk 14 10'].join('; '),{groups:[{id:'A',label:'A',durationTicks:300,tiles:[{x:8,y:11}]}]},m73);

// 74: three western work/ore branches versus an eastern six-place shaft.
// Independent clocks allow switching workshops after a failed first choice.
const workshops=new CaveDesign(30,23);
workshops.rect(2,2,17,2).rect(17,2,17,7).rect(2,2,2,20).rect(2,20,27,20).rect(27,7,27,20).rect(2,5,17,5)
 .rect(17,5,17,7).rect(17,7,27,7).set(15,5,'P').set(15,6,'E')
 .rect(3,5,4,5).rect(3,5,3,9).rect(3,9,5,9).rect(5,3,5,4,'R').set(5,5,'.').set(5,6,' ').rect(5,8,5,9,' ')
 .rect(2,10,9,10).rect(9,9,9,13).rect(9,13,10,13).rect(10,7,10,8,'R').set(10,9,'.').set(10,10,' ').rect(10,12,10,13,' ')
 .rect(2,14,4,14).rect(3,14,3,18).rect(3,18,5,18).rect(5,12,5,13,'R').set(5,14,'.').set(5,15,' ').rect(5,17,5,18,' ')
 .rect(24,1,24,6,'R').set(24,8,' ').rect(24,10,24,15,' ').rect(23,15,23,16).rect(23,16,27,16)
 .rect(7,2,7,5).rect(7,5,8,5).set(6,5,'#').set(8,5,'M').rect(6,10,7,12).set(7,12,'M').rect(2,18,2,19).set(2,19,'M')
 .rect(19,18,19,20).set(19,18,'M').rect(27,12,28,12).set(28,12,'M');
// The eastern supply takes the floors out from under two different
// ore pockets. A western start can compensate with crafted emeralds.
workshops.rect(18,18,18,20).set(19,19,'#').set(19,20,'!').rect(18,21,20,21).set(28,13,'#').set(28,14,'!');
const m74:MechanismDefinition={dispensers:[],gates:[
 {id:'pit',label:'O',x:19,y:19,open:false},{id:'shelf',label:'O',x:28,y:13,open:false},{id:'east',label:'O',x:24,y:7,open:false}],levers:[{id:'eastLever',label:'O',x:26,y:6,gates:['east','pit','shelf'],dispensers:[]}]};
const west74='walk 4 5; snap right; walk 4 9; harvest 5 8 1 2; harvest 8 5 1 1; walk 9 9; snap right; walk 9 13; harvest 10 12 1 2; harvest 7 12 1 1; walk 4 14; snap right; walk 4 18; harvest 5 17 1 2';
const fixed74='harvest 8 5 1 1; harvest 7 12 1 1; harvest 2 19 1 1; harvest 19 18 1 1; harvest 28 12 1 1';
const east74='walk 27 12; snap right; walk 23 15; walk 23 16; walk 26 7; use up; walk 23 15; harvest 24 10 1 7; walk 23 16';
const l74=define('74',workshops,10,160,188,
 ['Zwei Werkstätten','Verzweigte Erzbuchten oder tiefe Ernte','W und O haben getrennte Uhren. O gibt den ganzen Vorrat frei und zieht den Boden unter zwei Smaragden über der Säure weg. Welche Tasche sicherst du zuerst? Die drei Westabwürfe lassen sich einzeln nutzen.'],
 ['Two Workshops','Branching ore bays or a deep harvest','W and O have separate clocks. O releases its entire stock and removes the floor beneath two emeralds over acid. Which pocket will you save first? You can start the three western drops individually.'],
 [west74,fixed74,'walk 15 6'].join('; '),{groups:[{id:'W',label:'W',durationTicks:300,tiles:[{x:5,y:7},{x:10,y:11},{x:5,y:16}]},{id:'O',label:'O',durationTicks:300,tiles:[{x:24,y:9}]}]},m74);

// 75: the output is above (not on) P. Products occupy the return destination,
// while the outer loop remains usable and exposes a separate sealed antechamber.
const leaf=new CaveDesign(24,22);
leaf.rect(8,2,8,4,'R').rect(8,6,8,8,'R').set(8,10,' ').rect(8,12,8,17,' ')
 .rect(14,3,20,3).rect(20,3,20,4).rect(12,4,20,4).rect(14,3,14,9).rect(12,9,14,9).set(17,4,' ').rect(20,4,20,19)
 .rect(4,17,7,17).rect(9,17,20,17).rect(6,17,6,19).rect(6,19,21,19)
 .set(6,17,'P').set(4,17,'E').set(19,12,'M').set(18,17,'M').set(21,19,'#');
// L wakes a root above the lower passage. Keep the final membrane,
// or use the lower side of the loop after harvesting.
leaf.set(13,15,'W').set(13,16,'#').set(13,17,'.').set(10,18,'.').set(15,18,'.')
  .rect(11,19,15,19,' ');
const m75:MechanismDefinition={dispensers:[],gates:[{id:'bud',label:'L',x:13,y:16,open:false},{id:'main',label:'L',x:8,y:9,open:false},{id:'extra',label:'Z',x:8,y:5,open:false}],levers:[{id:'load',label:'L',x:12,y:8,gates:['main','bud'],dispensers:[]},{id:'extraLever',label:'Z',x:13,y:8,gates:['extra'],dispensers:[]}]};
const start75='walk 7 17; move right; walk 12 9; use up';
const down75='walk 20 4; walk 20 17; harvest 19 12 1 1; harvest 18 17 1 1';
const collect75='walk 9 17; until 8 17 emerald; snap left; wait 1; snap left; wait 1; snap left';
const home75='walk 6 19; walk 4 17';
const l75=define('75',leaf,5,150,81,
 ['Das Laub hinter dem Stein','Eine Ernte belegt den Heimweg','L belegt die Ankunft P mit der Ernte und weckt die Wurzel über dem Rückgang. Unter der Naht verläuft ein zweiter Gang. Wo wechselst du die Ebene? Z schickt eine freiwillige Zusatzladung.'],
 ['Leaves Behind Stone','A harvest occupies the way home','L buries arrival P under the harvest and wakes the root above the return. A second tunnel runs under the seam. Where will you change levels? Z sends an optional extra load.'],
 [start75,down75,collect75,home75].join('; '),{groups:[{id:'A',label:'A',durationTicks:300,tiles:[{x:8,y:11}]}]},m75);
l75.lookouts=[12,13].map(x=>({at:{x,y:9},room:{x:6,y:4,width:10,height:15}}));
l75.passages={keys:[],doors:[],portals:[{id:'P',pair:'workshop',x:8,y:17},{id:'Q',pair:'workshop',x:17,y:4}],secret:{branch:'twisted-elves',available:false,x:21,y:19}};

l72.lookouts=[{at:{x:5,y:4},room:{x:3,y:2,width:6,height:11}},{at:{x:19,y:4},room:{x:16,y:2,width:6,height:11}}];
l74.lookouts=[{at:{x:4,y:5},room:{x:2,y:3,width:8,height:8}},{at:{x:9,y:9},room:{x:6,y:6,width:8,height:9}},{at:{x:4,y:14},room:{x:2,y:11,width:8,height:9}},{at:{x:26,y:7},room:{x:22,y:6,width:7,height:11}}];

export const RUNE_CAVES_A:LevelDefinition[]=[l71,l72,l73,l74,l75];
export const RUNE_ROUTES_A:Record<string,Record<string,string>>={
 '71':{reserve:[drop71,'wait 3; walk 8 6; snap right; walk 8 3; snap right; walk 8 6; harvest 9 6 1 1',fixed71,'walk 5 8'].join('; ')},
 '72':{eastFirst:[prep72,east72,west72,ore72,'walk 12 5'].join('; ')},
 '73':{stream:[on73,'walk 9 13; until 8 13 emerald; snap left; until 8 13 emerald; snap left; until 8 13 emerald; snap left; until 8 13 emerald; snap left; harvest 11 15 2 1; walk 14 10'].join('; ')},
 '74':{lateSwitch:['walk 4 5; snap right; walk 4 9; harvest 5 8 1 2; wait 301; walk 9 9; snap right; wait 4',east74,fixed74,'walk 15 6'].join('; '),east:[east74,fixed74,'walk 15 6'].join('; '),mixed:['walk 4 5; snap right; walk 4 9; harvest 5 8 1 2',east74,fixed74,'walk 15 6'].join('; ')},
 '75':{extra:[start75,down75,collect75,'walk 9 17; move left; walk 13 9; use up',down75,collect75,home75].join('; '),antechamber:['walk 20 19; walk 20 19; snap right',start75,down75,collect75,'walk 20 19; snap right',home75].join('; ')}
};
