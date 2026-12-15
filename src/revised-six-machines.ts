import {CaveDesign} from './cave-design';
import {HYDRO_RULES_VERSION,type LevelDefinition,type MechanismDefinition,type LeverDefinition} from './core/types';

const lever=(id:string,x:number,y:number,gates:string[]=[]):LeverDefinition=>({id,label:id,x,y,gates,dispensers:[]});
const gate=(id:string,label:string,x:number,y:number,open=false)=>({id,label,x,y,open});
function cave(id:string,map:CaveDesign,quota:number,parTicks:number,route:string,de:string[],en:string[],devices:Partial<LevelDefinition>):LevelDefinition {
  return {id,name:de[0],subtitle:de[1],hint:de[2],solution:de[2],english:{name:en[0],subtitle:en[1],hint:en[2]},
    width:map.width,height:map.height,map:map.map(devices.mechanisms),quota,route,timeSeconds:600,
    parTicks,difficulty:3,rulesVersion:HYDRO_RULES_VERSION,...devices};
}

const sorter=new CaveDesign(22,30);
// At W plug the left water pocket. At O dig out the anvil’s earth support from the side and push it into its flooded socket. Each vein has a release. The first opens the high bridge to the other bench; the second closes it. The middle anvil rolls left first. A rock in the flooded blind pocket
// takes away that roll and sends both diamonds into the right-hand feed.
sorter.rect(6,16,7,16,' ').set(7,16,'R').set(8,16,'~').set(8,15,' ')
  .rect(9,9,9,12,' ').rect(9,14,10,15,' ').set(9,16,'R')
  .rect(10,16,10,17,' ').set(10,18,'R').set(10,19,'D').set(10,20,'M')
  .set(10,22,'~').set(10,23,' ').set(10,25,'!')
  .rect(6,17,6,27,'.').rect(6,21,9,21,'.').set(9,22,'.').set(9,23,' ')
  .rect(11,23,15,23,' ').set(12,24,':').set(12,25,'!')
  .rect(9,25,9,27,'.').rect(15,23,15,27,'.').rect(5,27,16,27,'.').set(13,27,'P').set(5,27,'E');
// Opposite benches send their diamonds down separate stone staircases.
// The first release opens the overhead crossing, the second closes it.
sorter.rect(2,1,16,1,'.').rect(2,1,2,19,'.').rect(2,19,6,19,'.')
  .rect(16,1,16,20,'.').rect(15,20,16,20,'.').rect(15,20,15,23,'.')
  .rect(2,6,3,6,' ').set(3,6,'R').set(4,6,'~').set(4,5,' ')
  .rect(14,6,16,6,' ').set(15,3,'R').set(15,4,'.').set(15,5,' ').set(13,6,'~')
  .set(5,3,'D').set(13,3,'D').set(5,5,' ').set(13,5,' ');
for (let step=0;step<4;step++) {
  for (const [x,dx] of [[5+step,1],[13-step,-1]]) {
    const y=5+step;
    sorter.set(x,y,' ').set(x+dx,y,' ').set(x+dx,y+1,' ');
    if(x!==13)sorter.set(x,y+1,'R');
  }
}
const sorting:MechanismDefinition={dispensers:[],gates:[
  gate('westFeed','W',5,4),gate('eastFeed','O',13,4),gate('bridge','W/O',9,1),
  gate('feed','Z',9,13),gate('east','Z',11,23,true),gate('westLower','Z',9,24),gate('floor','F',10,24,true),gate('lower','K',10,21),gate('westDoor','K',9,22,true)],
  levers:[lever('W',3,5,['westFeed','bridge']),lever('O',17,6,['eastFeed','bridge']),
    lever('Z',8,23,['feed','east','westLower']),lever('F',14,26,['floor']),lever('K',16,23,['lower','westDoor'])]};
const floor='walk 14 27; use up';
const lower='walk 15 23; use right';
const unload='walk 11 23; until 10 23 emerald; snap left; until 10 23 diamond; snap left';
const arm='walk 6 16; move right';
const westBench='walk 2 6; move right; use up';
const eastBench='walk 16 4; snap left; walk 16 6; wait 1; move left; move left; walk 16 6; use right';
const feed='walk 9 23; use left; '+lower+'; walk 9 23; until 10 23 diamond; snap right; until 10 23 diamond; snap right; walk 5 27';
const c55=cave('55',sorter,10,184,[floor,lower,unload,lower,'walk 9 23; move right; move right',arm,westBench,eastBench,feed].join('; '),
  ['Die Handsortierung','Zwei Ladungen, ein Fangboden','Welches Fangfenster ist frei, wenn K die Ladung schickt? Beobachte, was hinter den Kristallen nachrutscht.'],
  ['Hand Sorting','Two loads, one catch floor','Which catch window is clear when K releases the load? Watch what follows the gems.'],{mechanisms:sorting,lookouts:[{at:{x:3,y:6},room:{x:1,y:1,width:12,height:13}},{at:{x:16,y:6},room:{x:8,y:1,width:11,height:13}},{at:{x:9,y:23},room:{x:5,y:11,width:13,height:15}}]});
c55.solution='Schließe F, bevor K die untere Ladung vor das rechte Fenster schickt. Hinter den Steinen kommt Geröll. Stelle K zurück und schiebe es von links bis in den Sand oder öffne F zum Ablassen. Halte den Stand vor Z frei. W: verschließe die linke Wassertasche. O: grabe den Erdfuß unter dem Amboss seitlich frei und schiebe ihn in den gefluteten Sitz. Beide Adern brauchen ihren Hebel. Der erste öffnet die Hochbrücke zum anderen Bedienstand, der zweite schließt sie. Der mittlere Amboss rollt zuerst nach links: Schiebe den losen Fels in die blinde Wassertasche. Z gibt die Diamanten frei und wechselt das Entnahmefenster. Öffne K erneut und räume beide Diamanten vom unteren Westzugang aus ab.';
c55.followUpHint={
  de:'W liegt links über der Wassertasche. O liegt rechts am Amboss mit dem Erdfuß. Schau nach dem ersten Hebel zur Hochbrücke. Wo kannst du das Geröll abstellen, damit Z erreichbar bleibt?',
  en:'W is on the left above the water pocket. O is on the right beside the earth-supported anvil. Check the high bridge after the first switch. Where can you park the rubble to keep Z accessible?'
};

const bank=new CaveDesign(26,14);
bank.rect(3,6,22,6,' ').set(8,6,'.').set(13,6,'<').set(14,6,'~')
  .rect(5,3,12,3,'.').rect(8,3,8,5,'.').rect(1,3,5,3,'.').rect(1,3,1,9,'.').rect(1,9,10,9,'.').set(10,9,'~').rect(10,7,12,7,'.')
  .set(6,3,'P').set(5,2,'E')
  .rect(17,4,17,5,'.')
  .set(17,3,'D').set(22,7,'D');
const ward:MechanismDefinition={dispensers:[],gates:[gate('west','G',9,6,true),gate('cap','H',8,5,true),gate('shelter','N',10,8,true),gate('transit','G/N',15,6)],
  levers:[lever('G',6,4,['west','transit']),lever('H',9,4,['cap']),lever('N',12,8,['shelter','transit']),lever('S',11,4)]};
const drain='walk 11 3; use down; clear 10 9';
const catchGuard='walk 8 5; snap down; walk 8 4; use right; walk 6 3; until 5 6 beetle; use down';
const bankOre='walk 22 6; snap down; walk 17 5; snap up; snap up';
const c56=cave('56',bank,6,120,catchGuard+'; '+drain+'; '+bankOre+'; walk 5 2',
  ['Die Wache am anderen Ufer','Zwei Arme für eine Wache','Öffne unter der westlichen Luke die Erdtür zum Seitenarm. Schließe H über dem Arm. Sobald die Wache hineingelaufen ist, schließe G hinter ihr. S legt den Weg zur Erzbank frei. Bei offenem G grabe bis in die Südnische. N öffnet den Hauptgang und schließt den Rückweg hinter dir. Nach einer Westpassage kommst du zum Stein unter dem östlichen Gleisende. Der zweite sitzt über der Erdstütze in der Nordnische. Dort kannst du die Wache nach Osten passieren lassen. Öffne N auf dem Heimweg.'],
  ['The Guard on the Far Bank','One guard, two arms','Dig the earth below the western hatch to admit the guard. Close H above the arm. Once the guard enters it, close G behind it. S drains the crossing to the ore bank. With G open, dig into the south refuge. N opens the main crossing and shuts the retreat behind you. Let the guard pass west to reach the gem below the far end of the track. The second rests above the earth in the north refuge. You can let the guard pass east there. Reopen N on the way home.'],{mechanisms:ward,hydrology:{sluice:'S'},lookouts:[{at:{x:6,y:3},room:{x:2,y:2,width:15,height:7}},{at:{x:12,y:7},room:{x:8,y:3,width:16,height:7}},{at:{x:17,y:5},room:{x:8,y:3,width:16,height:7}}]});

const shot=new CaveDesign(25,15);
shot.rect(8,2,8,5,'.').rect(3,2,21,2,'.').rect(3,2,3,11,'.').set(3,8,'#').rect(2,7,2,9,'.').rect(3,5,9,5,' ').set(9,5,'R').set(10,5,':')
  .rect(10,6,10,7,':').rect(17,3,17,7,':').rect(18,3,21,3,' ').set(19,3,'R').set(4,5,'P')
  .rect(6,8,21,8,' ').set(6,8,'C').set(15,7,'X').set(10,9,'~').set(17,9,'~')
  .rect(3,10,9,10,'.').set(10,10,' ').set(10,12,'!').set(17,10,' ').set(17,11,':')
  .rect(18,10,21,10,'.').rect(21,2,21,6,'.').rect(3,13,21,13,'.').rect(3,11,3,13,'.')
  .rect(21,10,21,13,'.').rect(21,4,23,4,'.').rect(23,4,23,11,'.').rect(21,11,23,11,'.').rect(4,10,4,13,'.').set(3,12,'E');
const shotDevices:MechanismDefinition={dispensers:[],gates:[gate('catch','F',10,11,true)],levers:[lever('F',7,11,['catch'])]};
const prepare='walk 7 10; use down';
const easyStart='walk 8 5';
const safeStart='walk 20 3; move left';
const takeEasy='walk 9 10; until 10 10 diamond; snap right; walk 3 12';
const takeSafe='walk 18 10; until 17 10 diamond; snap left; walk 3 12';
const easy='until 16 8 crystal-crawler; until 15 8 crystal-crawler; move right';
const safe='until 16 8 crystal-crawler; until 17 8 crystal-crawler; move left';
const c57=cave('57',shot,3,92,[prepare,easyStart,easy,takeEasy].join('; '),
  ['Ein Stein zu früh','Zwei Schächte über einer Patrouille','Links steht der Fels direkt vor dem kurzen Sandschacht. Schließe erst F über der Säure. Rechts trägt Sand den Diamanten ohne Vorbereitung. Der Ersatzfels steht weiter zurück und sickert durch mehr Sand. Schiebe links, sobald der Käfer unter dem einzelnen Stahlblock nach Westen läuft. Schiebe rechts, wenn er den langen Auslass ostwärts passiert. Nach einem Fehlschuss kannst du über die obere Galerie die Gegenseite erreichen.'],
  ['One Rock Too Soon','Two chutes above one patrol','The left rock stands at the short chute. Close F over the acid first. On the right, sand catches the diamond without preparation. Its rock starts farther back and sinks through more sand. Push on the left as the beetle passes west under the single steel block. Push on the right as it passes east beneath the long chute. After a miss, the upper gallery leads to the opposite side.'],
  {mechanisms:shotDevices,lookouts:[{at:{x:8,y:5},room:{x:5,y:4,width:18,height:9}},{at:{x:19,y:3},room:{x:5,y:2,width:18,height:11}}]});
export const MACHINE_CAVES=[c55,c56,c57];
export const MACHINE_ALTERNATES:Record<string,Record<string,string>>={
  '55':{diamondsFirst:[eastBench,westBench,arm,floor,lower,unload,floor,floor,lower,feed].join('; ')},
  '56':{follow:'walk 8 5; snap down; walk 8 4; use right; '+drain+'; walk 10 8; until 14 6 beetle; walk 12 7; use down; until 13 6 beetle; until 11 6 beetle; '+bankOre+'; until 16 6 beetle; until 18 6 beetle; walk 12 7; use down; walk 5 2'},
  '57':{safeShot:[safeStart,safe,takeSafe].join('; '),recovery:[easyStart,'move right',safeStart,safe,takeSafe].join('; ')}
};
