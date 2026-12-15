import {CaveDesign} from './cave-design';
import {ROOT_RULES_VERSION, type GateDefinition, type LevelDefinition, type LeverDefinition} from './core/types';

const gate=(id:string,x:number,y:number,open:boolean):GateDefinition=>({id,label:id,x,y,open});
const lever=(id:string,x:number,y:number,gates:string[]=[]):LeverDefinition=>({id,label:id,x,y,gates,dispensers:[]});
function cave(id:string,name:string,subtitle:string,hint:string,english:NonNullable<LevelDefinition['english']>,map:CaveDesign,quota:number,parTicks:number,timeSeconds:number,route:string,devices:Partial<LevelDefinition>={}):LevelDefinition {
  return {id,name,subtitle,hint,english,solution:hint,width:map.width,height:map.height,map:map.map(devices.mechanisms),
    quota,route,rulesVersion:ROOT_RULES_VERSION,timeSeconds,parTicks,difficulty:3,...devices};
}

// The submerged loading tube has no dry ledge beside its diamond. Closing
// the two linked weir gates isolates the root and shuts the near staircase.
const weir=new CaveDesign(23,15);
weir.rect(3,2,19,2,'.').rect(3,2,3,5,'.').rect(3,5,6,5,'.')
  .rect(10,3,10,5,'.').rect(10,6,10,11,'~').rect(10,11,18,11,'~')
  .rect(18,3,18,9,'.').rect(10,10,18,10,'~').set(13,8,'D').rect(13,9,13,10,'~')
  .set(7,6,'W').set(8,6,' ').set(4,2,'P').set(6,5,'M').set(15,2,'M').set(19,2,'E');
const upperOre='walk 6 5; walk 15 2';
const pump='walk 5 2; use down; clear 10 11';
const farBank='walk 4 2; use down; '+pump+'; walk 18 2; walk 18 11; walk 13 11; '+upperOre+'; walk 19 2';
const rushFarBank='walk 5 2; use down; walk 18 2; walk 18 9; clear 18 10; walk 18 10; clear 18 11; walk 13 11; walk 6 5; walk 19 2';
const c66=cave('66','Unter dem Wurzelwehr','Zwei Abstiege zum versunkenen Diamanten.',
  'Lass das Wasser stehen, während du die oberen Smaragde holst. Sobald der Kern versteinert ist, legt S das Becken für den direkten Abstieg trocken. Wenn du gleich pumpst, kannst du mit G zuerst das Wehr schließen. Dann bleibt das Erz geschützt, aber die nahe Treppe ist ebenfalls zu. Am Gegenhang kannst du auch ohne Abschirmung zur Beute eilen, ehe die Front den Grund erreicht.',
  {name:'Beneath the Root Weir',subtitle:'Two descents to a drowned diamond.',hint:'Collect the upper emeralds while deep water holds the root. When the bud turns to diamond, drain the basin with S and take the near stairs. If you pump early, G can shield the ore. It also shuts the near stairs, so descend the far bank. You can also race down that bank without the shield before the root reaches the ore.'},
  weir,5,103,30,upperOre+'; until 7 6 diamond; '+pump+'; walk 10 11; walk 13 11; walk 19 2',
  {hydrology:{sluice:'S'},mechanisms:{gates:[gate('M',9,6,true),gate('N',10,4,true)],levers:[lever('G',4,3,['M','N']),lever('S',5,3)],dispensers:[]}});

// Each chamber has its own switch behind the inner door. The outlying
// gallery never gives a hand or a switch face into a different chamber.
const bays=new CaveDesign(28,28);
bays.set(5,9,'W').set(6,9,'.').set(6,10,'P').rect(7,9,14,9,' ')
  .rect(8,10,8,17,'.').rect(3,17,8,17,'.').set(3,17,'D')
  .rect(11,10,11,24,'.').rect(7,24,11,24,'.').set(9,24,'M').set(8,24,'M').set(7,24,'M')
  .rect(14,10,14,15,'.').rect(14,15,24,15,'.').rect(24,16,24,25,'.').rect(21,25,24,25,'.').set(24,18,'D').set(21,25,'D')
  .rect(4,5,20,5,'.').set(4,5,'M').set(19,5,'M').set(20,5,'E');
// The eastern ascent can be opened only from below, beyond the last bend.
bays.rect(24,25,26,25).rect(26,5,26,25).rect(21,5,26,5);
const lockXs=[8,11,14,26];
for(const x of lockXs)bays.set(x,7,' ');
const airlock=(x:number)=>'walk '+x+' 7; use left; walk '+x+' 5';
const firstBay='walk 6 9; walk 3 17; '+airlock(8)+'; walk 4 5; walk 19 5; walk 20 5';
const middleBay='walk 6 9; walk 7 24; '+airlock(11)+'; walk 4 5; walk 19 5; walk 20 5';
const eastLift='walk 6 9; walk 21 25; '+airlock(26)+'; walk 20 5';
const deepBay='walk 6 9; walk 7 24; walk 21 25; '+airlock(14)+'; walk 20 5';
const c67=cave('67','Noch eine Bucht','Drei Buchten und ein versteckter Aufstieg.',
  'Der Westdiamant und beide äußeren Smaragde reichen aus. An den drei Mündungen wächst die Wurzel. Hinter den beiden Ostdiamanten liegt eine eigene Schleuse. Wie viel Zeit bleibt für die mittlere Bucht?',
  {name:'One More Bay',subtitle:'Three bays and a hidden ascent.',hint:'The western diamond and both outer emeralds are enough. The root is spreading past the three mouths. Beyond the two eastern diamonds is a separate airlock. How much time can you spare for the middle bay?'},
  bays,5,55,35,firstBay,{mechanisms:{gates:lockXs.flatMap((x,i)=>[gate('I'+(i+1),x,8,true),gate('O'+(i+1),x,6,false)]),
    levers:lockXs.map((x,i)=>lever('L'+(i+1),x-1,7,['I'+(i+1),'O'+(i+1)])),dispensers:[]}});

// The unpowered pit contains the only worker. The upper gallery reaches
// the exit's far face; the exit itself breaks the ring until the run ends.
const drill=new CaveDesign(23,16);
drill.rect(3,2,4,2,'.').rect(3,2,3,9,'.').rect(3,9,7,9,'.').rect(7,5,7,9,'.')
  .rect(5,5,16,5,' ').set(8,5,'H').set(16,5,'H').set(17,5,'W')
  .rect(10,6,10,10).rect(8,10,13,10).set(8,10,'M').set(12,10,'M')
  .rect(12,2,12,4).rect(6,2,18,2).rect(18,3,18,4).set(17,4,'.')
  .set(5,2,'E').set(3,7,'P').set(16,6,' ')
  // The straight worker can never drill the deep seam from behind.
  // Leave a full wall between the two turning loops at x=18.
  .rect(14,7,14,13,' ').set(14,10,'H').set(15,10,'D').rect(14,12,17,13,' ')
  .rect(19,11,20,13,' ').rect(20,9,20,10,' ').rect(16,9,20,9,' ').set(16,8,' ');
const startWorker='walk 3 7; use right; clear 8 5; wait 16';
const siding='walk 6 9; use up; '+startWorker+'; walk 10 10; walk 8 10; clear 14 10; walk 12 10; walk 14 10; snap right; walk 7 5; walk 3 2; walk 5 2';
const upperReturn=startWorker+'; walk 10 10; harvest 8 10 1 1; harvest 12 10 1 1; walk 12 2; walk 13 2; use up; until 17 5 diamond; walk 17 4; snap down; walk 5 2';
const c68=cave('68','Der voreilige Bohrer','Ein Bernsteinkäfer zwischen zwei Flözen.',
  'B ruft den einzigen Bohrer. Welche Wand soll er nach dem ersten Durchbruch öffnen? Mit Z lenkst du ihn zum tiefen Diamanten. Geradeaus weckt er die Wurzel. Schließe dann K vom oberen Umgang, sobald der Käfer in der Kehre ist. Lass die Erde über dem Kern stehen, bis du von oben einen Diamanten bergen kannst.',
  {name:'The Impatient Borer',subtitle:'An amber beetle between two seams.',hint:'B calls the only borer. Which wall should it open after the first breach? Z diverts it to the deep diamond. Straight ahead it wakes the root. In that case, shut K from the upper gallery once the beetle enters the bend. Leave the earth above the bud intact until you can collect a diamond from above.'},
  drill,5,93,60,siding,{mechanisms:{gates:[gate('F',15,5,true),gate('Y',14,6,false),gate('K1',16,7,true),gate('H1',12,4,true),gate('B1',7,6,true),gate('B2',10,6,true)],dispensers:[],levers:[
    {...lever('B',4,7),pits:['A']},lever('Z',6,8,['F','Y']),lever('K',13,1,['K1','H1','B1','B2'])]},
    mining:{pits:[{id:'A',label:'A',x:4,y:5,direction:'right',delay:1,interval:0,maxAlive:1,stock:1,active:false}]}});

// The former bud is the only cell across the partition. Both lateral
// plugs protect it, including against a sideways pickaxe from the workshop.
const eye=new CaveDesign(22,14);
eye.rect(3,7,8,7,'.').rect(3,3,3,10,'.').rect(3,3,6,3,'.').rect(3,10,7,10,'.').set(7,10,'M')
  .rect(9,1,9,12,'X').set(9,7,'W').rect(9,3,9,5,' ').rect(10,7,16,7,'.')
  .rect(14,4,14,10,'.').rect(14,4,18,4,'.').set(18,4,'D')
  .rect(14,10,19,10,'.').set(16,10,'M').set(18,10,'M').set(16,7,'E').set(3,5,'P');
const openPipe='walk 6 3; use right';
const throughEye='until 9 7 diamond; walk 10 7';
const eyeDirect=openPipe+'; walk 7 10; '+throughEye+'; walk 18 4; walk 16 7';
const eyeFull='walk 7 10; '+openPipe+'; '+throughEye+'; walk 18 10; walk 18 4; walk 16 7';
const c69=cave('69','Das Nadelöhr','Der Kern sitzt im einzigen Durchlass.',
  'Der Schieber am Werkstollen öffnet das blinde Steigrohr über der Knospe. Lass die beiden seitlichen Erdpfropfen stehen, während die Corruption nach oben wächst. In der unteren Werkstatt liegt ein Smaragd. Erst wenn der Kern zum Diamanten wird, grabe quer durch seine alte Stelle. In der Schatzkammer verzweigt sich die Ader.',
  {name:'The Needle’s Eye',subtitle:'A bud in the only crossing.',hint:'Open the shutter from the workshop to give the bud a blind pipe overhead. Leave both earth plugs beside it intact while it grows upward. The lower workshop holds an emerald. Once the bud turns to diamond, dig across its former site into the forked treasure seam.'},
  eye,7,100,35,eyeDirect,{mechanisms:{gates:[gate('V',9,6,false)],levers:[lever('V1',7,3,['V'])],dispensers:[]}});

// The final push square is a dead end above the tip of the west root.
// Its neighbour is also the only crossing between the two cave halves:
// parking there blocks the miner. The eastern vent and its recovery
// approach drain irreversibly together when the lower pump is operated.
const bridge=new CaveDesign(23,18);
bridge.rect(3,7,11,7,' ').set(4,7,'P').set(7,7,'R').set(3,7,'E').set(12,7,'.').set(14,7,'X')
  .rect(5,3,5,6,'.').rect(5,3,10,3,'.').rect(10,4,10,6,'.').set(7,2,'.').set(7,1,'M')
  .set(11,8,'.').rect(6,9,11,9,'.').rect(6,10,6,14,'.').rect(6,14,18,14,'.').rect(15,15,15,16,'.').set(15,16,'M')
  .rect(18,4,18,13,'.').rect(15,4,18,4,'.').set(16,4,'M').set(14,4,'~').set(13,4,'.')
  .set(12,4,'W').set(12,5,'~').set(12,6,' ')
  .set(8,11,'W').set(8,12,'!').rect(9,11,12,11,' ').rect(12,8,12,10,' ');
const prepareBridge='walk 11 7; until 8 11 diamond; walk 12 7; use right';
const pushBridge='walk 6 7; move right; move right; move right; move right; move right';
const eastPump='walk 9 9; use down';
const eastOre='walk 16 4; until 12 4 diamond; walk 13 4; snap left; walk 11 8; walk 3 7';
const c70=cave('70','Die Wurzelbrücke','Die westliche Spitze trägt den östlichen Verschluss.',
  'Lass die Erddecke vor dem Stahlanschlag stehen, bis die Westwurzel die Grube ausgefüllt hat. Grabe sie von der Felsbahn aus auf und öffne am Anschlag mit T den Abstieg. Schiebe den Fels bis an den Anschlag. S unten legt die Ostmündung und die Bergungsluke trocken. Wenn die Front die Felsbahn erreicht, muss der Fels dort auf der Kruste liegen. Öffne das Erdfenster am Ostkern erst, wenn der Diamant da ist. Dein Heimweg kreuzt die Felsbahn unmittelbar vor dem Fels.',
  {name:'The Root Bridge',subtitle:'The western tip carries the eastern plug.',hint:'Leave the earth lid by the steel stop until the western root has filled the pit. Dig the lid from the track, open the descent with T at the stop, and push the rock right up to the stop. S below drains the eastern vent and recovery hatch. The rock must rest on the crust by the time the eastern tip reaches the track. Open the earth window beside the eastern bud after the diamond appears. The way home crosses the track just short of the rock.'},
  bridge,5,220,65,'walk 7 1; '+prepareBridge+'; '+pushBridge+'; '+eastPump+'; '+eastOre,
  {hydrology:{sluice:'S'},mechanisms:{gates:[gate('T1',11,8,false)],levers:[lever('S',9,10),lever('T',13,7,['T1'])],dispensers:[]},
    lookouts:[{at:{x:6,y:7},room:{x:5,y:4,width:10,height:9}},{at:{x:11,y:7},room:{x:5,y:4,width:10,height:9}}]});

export const ROOT_CAVES_B:LevelDefinition[]=[c66,c67,c68,c69,c70];
export const ROOT_ALTERNATES_B:Record<string,Record<string,string>>={
  '66':{farBank,rushFarBank},'67':{middleBay,deepBay,eastLift},'68':{upperReturn},'69':{fullSeam:eyeFull},
  '70':{earlyPump:prepareBridge+'; '+eastPump+'; '+pushBridge+'; walk 15 16; '+eastOre}
};
