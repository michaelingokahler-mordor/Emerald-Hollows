import {CaveDesign} from './cave-design';
import {ROOT_RULES_VERSION, type LevelDefinition, type MechanismDefinition} from './core/types';

type Copy = [name:string, subtitle:string, hint:string];

function define(id:string, cave:CaveDesign, quota:number, seconds:number, parTicks:number, difficulty:number,
  de:Copy, en:Copy, route:string, mechanisms?:MechanismDefinition):LevelDefinition {
  return {id, width:cave.width, height:cave.height, map:cave.map(mechanisms), quota, timeSeconds:seconds, parTicks, difficulty,
    name:de[0], subtitle:de[1], hint:de[2], solution:de[2], english:{name:en[0],subtitle:en[1],hint:en[2]},
    rulesVersion:ROOT_RULES_VERSION, route, ...(mechanisms && {mechanisms})};
}

// 61. The upper bridge and the open fissure share just one diggable border tile.
// Uncut earth on the lower staircase gives a miner stranded on the east bank a way back.
const seam = new CaveDesign(17,12);
seam.rect(3,4,14,4).rect(7,4,9,4,' ').set(3,4,'E').set(5,4,'P')
  .rect(7,6,10,6,' ').set(7,6,'W').set(8,5,'.')
  .rect(12,2,14,4).set(12,2,'M').set(13,2,'M').set(14,2,'M')
  .rect(14,5,14,8).rect(12,8,14,8).rect(12,8,12,9)
  .rect(3,9,12,9).rect(3,5,3,9);
const ore61 = 'walk 14 4; harvest 12 2 3 2';
const l61 = define('61',seam,3,30,27,1,
  ['Die dünne Naht','Ein Erdfeld unter dem Steg',
    'Unter dem Steg läuft die Corruption durch einen schmalen Spalt. Lass die Scholle zwischen Spalt und Steg stehen, während du rechts oben die drei Smaragde holst. Bricht die Front durch, führt die Außentreppe rechts unten zum Ausgang zurück.'],
  ['The Thin Seam','One patch of earth beneath the bridge',
    'Corruption is growing in the fissure under the bridge. Leave the patch between them intact while you collect the three emeralds above the right bank. If the front breaks through, take the outer stairs down on the right to get home.'],
  [ore61,'walk 3 4'].join('; '));

l61.lookouts=[{at:{x:5,y:4},room:{x:3,y:1,width:12,height:7}}];

// 62. The horizontal runway belongs to the plug. The return crosses its mouth
// vertically one square farther east. No cell on the exit bank touches the core.
const stone = new CaveDesign(15,12);
stone.rect(3,5,10,5,' ').rect(3,5,3,8).rect(3,8,10,8)
  .rect(10,5,10,8,' ').set(11,5,' ').set(12,5,'E').set(3,5,'P').set(6,5,'R')
  .set(9,3,'W').set(9,4,' ').rect(4,3,8,3).set(4,4,'.')
  .rect(6,8,6,10).rect(4,10,6,10).set(4,10,'M').set(5,10,'M').set(5,3,'M');
const close62 = 'walk 5 5; move right; move right; move right';
const core62 = 'walk 8 3; snap right';
const l62 = define('62',stone,4,30,48,2,
  ['Der Schlussstein','Ein Fels vor der Mündung',
    'Schieb den Fels unter den Wurzelschacht. Ein Feld weiter rechts kreuzt dein Heimweg die Schiebebahn. Warte mit dem letzten Erdgriff am Kern, bis sein Diamant sichtbar ist. Oben liegt ein Smaragd auf dem Weg, zwei weitere in der unteren Tasche.'],
  ['The Keystone','One rock at the mouth',
    'Push the rock under the root shaft. Your way home crosses the runway one square farther right. Leave the last earth beside the core until you see its diamond. There is one emerald on the upper approach and two in the lower pocket.'],
  [close62,'walk 7 3; until 9 3 diamond',core62,'walk 12 5'].join('; '));

// 63. Independent upper and lower magazines share a steel collar. The low
// shutter caps the growing tip. The control-room loop is longer than a free fall.
const shaft = new CaveDesign(18,14);
shaft.rect(9,2,9,10,' ').set(9,2,'D').set(9,5,'D').set(9,11,'!')
  .set(7,10,'W').set(8,10,' ').rect(10,9,15,9).rect(15,4,15,9)
  .rect(12,4,15,4,' ').set(12,4,'P').set(12,5,'E')
  .rect(13,5,13,6).set(13,6,'M');
const shaftView={x:6,y:1,width:11,height:12};
const m63:MechanismDefinition={dispensers:[],gates:[
  {id:'reserve',label:'B',x:9,y:3,open:false},{id:'firstLoad',label:'A',x:9,y:6,open:false},
  {id:'cap',label:'K',x:9,y:9,open:false}],levers:[
  {id:'reserveLever',label:'B',x:14,y:3,gates:['reserve'],dispensers:[],view:shaftView},
  {id:'firstLever',label:'A',x:13,y:3,gates:['firstLoad'],dispensers:[],view:shaftView},
  {id:'capLever',label:'K',x:12,y:3,gates:['cap'],dispensers:[],view:shaftView}]};
const cap63 = 'walk 12 4; use up';
const release63 = 'walk 13 4; use up';
const reserve63 = 'walk 14 4; use up';
const pick63 = 'walk 10 9; snap left';
const prepared63 = 'walk 13 6; until 7 10 diamond';
const l63 = define('63',shaft,3,30,71,2,
  ['Über dem Säurespiegel','Zwei Ladungen und eine Wurzelspitze',
    'Lass K geschlossen, bis die Wurzel unter der Klappe versteinert. Öffne K und löse mit A die erste Ladung. Die Bergungsluke erreichst du rechts herum. B hält einen zweiten Diamanten zurück. Ging A in der Säure verloren, schließe K, solange die Spitze noch in den Schacht wächst.'],
  ['Above the Acid Line','Two loads and a root tip',
    'Keep K closed until the root hardens under the shutter. Open K and release the first load with A. Follow the right-hand passage to the recovery window. B holds a second diamond. If the first falls into acid, close K again while the tip is still growing into the shaft.'],
  [prepared63,cap63,release63,pick63,'walk 12 5'].join('; '),m63);

// 64. The entry plug supports two rocks. Crossing underneath opens the bud's
// only outlet beside the upper rock. Both rocks fall into steel-backed seats.
// a remote dig traps the miner below, and neither side can enter a root feed.
const fork = new CaveDesign(26,17);
fork.set(10,9,'W').set(11,9,'R').set(11,10,'R').set(11,11,'.')
  .rect(6,12,11,12).set(6,12,'P').rect(12,11,23,11).rect(23,3,23,11)
  .rect(9,3,23,3).set(16,2,'E').rect(21,9,23,9).set(21,9,'M')
  .rect(22,1,22,3).rect(15,1,22,1).set(15,1,'M')
  .rect(11,6,11,8,' ').rect(11,8,13,8,' ').rect(11,4,11,5).rect(7,6,10,6).rect(7,6,7,8).rect(13,4,13,7);
fork.rect(4,8,7,8).rect(4,6,4,11).rect(2,6,4,6).rect(2,10,4,10)
  .set(2,6,'M').set(3,6,'M').set(4,6,'M').set(4,7,'M')
  .set(2,10,'M').set(3,10,'M').set(4,11,'M')
  .rect(14,8,20,8).set(17,7,'D').set(18,9,'!').set(18,7,'R')
  .set(19,7,'D').set(20,7,'D').set(20,6,'R').set(20,9,'!');
const m64:MechanismDefinition={dispensers:[],gates:[
  {id:'westFeed',label:'Y',x:11,y:7,open:false},{id:'eastFeed',label:'Y',x:12,y:8,open:true}],
  levers:[{id:'fork',label:'Y',x:8,y:11,gates:['westFeed','eastFeed'],dispensers:[]}]};
const enter64='walk 11 12; move up; move right; walk 23 9';
const pockets64='harvest 21 9 1 1; walk 22 1; harvest 15 1 1 1';
const west64='walk 11 3; walk 11 6; quota 2 6 3 6';
const east64='walk 13 3; walk 13 8; walk 17 8; snap up; walk 19 8; snap up';
const l64 = define('64',fork,8,30,104,3,
  ['Eine Ader bleibt offen','Zwei Tore vor getrennten Abbaugebieten',
    'Stell Y, bevor du unter den beiden Felsen in die Erdstütze steigst. Geh sofort nach rechts. Die Felsen sinken, die Knospe öffnet sich. Zwei Smaragde liegen an der Treppe zur oberen Galerie. Lass für die verstreuten Smaragde den Westzulauf zu. Für die Diamanten öffne ihn. Im Osten hängt Geröll über der Ader.'],
  ['One Vein Stays Open','Two gates, two mining claims',
    'Set Y before stepping into the earth beneath the two rocks. Step right at once. The rocks drop and the bud opens. Two emeralds lie on the stair up to the gallery. Keep the west feed closed to work the scattered emeralds. Open it for the diamonds instead. Watch the loose rock over the eastern vein.'],
  [enter64,pockets64,west64,'walk 16 2'].join('; '),m64);

// 65. The inner chord forms one side of the guard's short circuit. Two doors
// isolate its center and a third locks the miners' entrance to the diamond bay.
const guard = new CaveDesign(21,15);
guard.rect(4,2,17,2,' ').rect(4,2,4,11,' ').rect(17,2,17,11,' ')
  .rect(4,11,17,11,' ').rect(4,7,17,7,' ').set(16,11,'r')
  .set(9,5,'W').set(10,5,'.').set(10,6,' ').set(11,4,'R').rect(11,5,13,5)
  .rect(13,4,13,5).rect(13,4,16,4).set(15,4,'P').set(15,5,'E')
  .set(10,8,' ').set(10,9,'D').rect(12,9,12,10).rect(11,10,12,10)
  .set(11,12,'M').set(12,12,'M').set(5,10,'.').set(6,10,'.');
const m65:MechanismDefinition={dispensers:[],gates:[
  {id:'westDoor',label:'P',x:9,y:7,open:true},{id:'eastDoor',label:'P',x:11,y:7,open:true},
  {id:'bayDoor',label:'P',x:11,y:9,open:true}],
  levers:[{id:'watch',label:'P',x:14,y:5,gates:['westDoor','eastDoor','bayDoor'],dispensers:[]}]};
const switch65='walk 14 4; use down';
const wake65='walk 11 5; snap left; move right';
const upper65='walk 16 4; until 10 8 beetle; walk 17 7; walk 10 8; snap down';
const lower65='walk 12 9; walk 11 9; snap left; harvest 11 12 2 1';
const l65 = define('65',guard,5,30,110,3,
  ['Die Wache am Pfeiler','Eine Abzweigung in der Runde der Wache',
    'P schließt beide Tore im inneren Käfergang und die Seitenluke der Diamantbucht. Schließ, wenn die Wache draußen ist. Hack von der Arbeitsnische die Scholle links von dir fort und tritt sofort zurück. Öffne nach der Versteinerung wieder. Oder lass die Scholle stehen und folge der Wache auf ihrer kurzen Runde. Zwei Smaragde liegen südlich der Bucht.'],
  ['The Pillar Watch','A junction on the guard’s beat',
    'P closes both doors in the inner beetle passage and the side hatch of the diamond bay. Close them with the guard outside. From the work niche, cut the earth to your left and step back at once. Reopen after the root hardens. Or leave the earth in place and follow the guard on its short circuit. Two emeralds lie south of the bay.'],
  [switch65,wake65,'walk 13 4; until 9 5 diamond',switch65,lower65,'walk 15 5'].join('; '),m65);

export const ROOT_CAVES_A:LevelDefinition[]=[l61,l62,l63,l64,l65];
export const ROOT_ALTERNATES_A:Record<string,Record<string,string>>={
  '61':{outerStairs:['walk 8 4; snap down',ore61,'walk 9 4; wait 14; snap left; walk 14 8; walk 3 9; walk 3 4'].join('; '),
    lateCut:[ore61,'walk 9 4; until 7 6 diamond; move left; snap down; walk 3 4'].join('; ')},
  '62':{lowerPocket:[close62,'harvest 4 10 2 1; until 9 3 diamond',core62,'walk 12 5'].join('; ')},
  '63':{bothLoads:[prepared63,cap63,release63,pick63,reserve63,pick63,'walk 12 5'].join('; '),
    secondChance:[cap63,release63,'wait 5',cap63,prepared63,cap63,reserve63,pick63,'walk 12 5'].join('; ')},
  '64':{eastVein:['walk 8 12; use up',enter64,pockets64,east64,'walk 16 2'].join('; '),
    earlyRaid:[enter64,'walk 13 3; walk 13 8; walk 17 8; snap up; walk 13 7',west64,'walk 16 2'].join('; ')},
  '65':{followGuard:[upper65,'harvest 11 12 2 1; walk 17 11; walk 17 4; walk 15 5'].join('; ')},
};
