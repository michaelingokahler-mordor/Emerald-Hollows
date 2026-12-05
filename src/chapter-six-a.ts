import {CaveDesign} from './cave-design';
import {HYDRO_RULES_VERSION, type LevelDefinition, type MechanismDefinition} from './core/types';

type Copy = [name: string, subtitle: string, hint: string];
function define(id: string, cave: CaveDesign, quota: number, timeSeconds: number, parTicks: number,
  de: Copy, en: Copy, route: string, mechanisms?: MechanismDefinition, sluice?: string): LevelDefinition {
  const [name, subtitle, hint] = de;
  return {id, name, subtitle, hint, english:{name:en[0], subtitle:en[1], hint:en[2]},
    width:cave.width, height:cave.height, map:cave.map(mechanisms), quota, timeSeconds,
    difficulty:id === '51' || id === '52' ? 1 : id === '53' ? 2 : 3, parTicks, rulesVersion:HYDRO_RULES_VERSION, route, solution:hint,
    ...(mechanisms && {mechanisms}), ...(sluice && {hydrology:{sluice}})};
}

// 51: The loose lip can carry a rolling diamond straight into the acid. Standing in
// the cut holds the diamond in place. The vein branches off after the blocking rock.
const chasm = new CaveDesign(17, 12);
chasm.rect(2,7,14,7,' ').rect(7,4,8,7).rect(7,4,9,4).rect(12,7,12,9)
  .rect(9,9,14,9).set(2,7,'P').set(5,7,'R').set(6,8,'!')
  .set(10,4,'D').set(10,5,'R').set(9,5,' ').set(9,6,'!')
  .set(9,9,'M').set(11,9,'M').set(14,9,'M').set(14,7,'E');
const push51 = 'walk 4 7; move right; wait 1';
const diamond51 = 'walk 8 4; move right; snap right';
const vein51 = 'harvest 9 9 6 1';
const l51 = define('51',chasm,6,30,35,
  ['Der Säureschlund','Ein schmaler Standplatz über der Säure',
    'Schieb den Stein im Zugang über den grünen Schlund. Am Diamanten tritt selbst in die letzte Erdscholle links vom Kristall. Hackst du sie aus der Ferne weg, rollt der Diamant in Richtung Säure. Die drei Smaragde liegen tiefer im rechten Stollen.'],
  ['The Acid Maw','A foothold above the acid',
    'Push the entrance rock over the green pit. Beside the diamond, step into the last patch of earth on its left. Dig that patch from a distance and the diamond rolls toward the acid. The three emeralds lie deeper in the right drift.'],
  [push51,diamond51,vein51,'walk 14 7'].join('; '));

// 52: One flooded neck above another. The first opens a lateral pocket while the
// bottom is still deep water. The diamond sinks to the foot of the shaft.
const lake = new CaveDesign(18,14);
lake.rect(3,3,14,3,' ').rect(7,3,7,5,' ').rect(12,3,12,5,' ')
  .rect(5,6,13,6,'~').rect(7,7,12,8,'~').rect(9,9,12,10,'~').rect(10,11,12,11,'~')
  .rect(2,6,4,6).set(2,6,'M').set(4,6,'M').set(10,5,'D')
  .set(3,3,'P').set(14,3,'E');
const drain52 = 'walk 7 3; use up';
const upper52 = 'harvest 2 6 3 1';
const bottom52 = 'walk 10 11';
const m52:MechanismDefinition = {gates:[],dispensers:[],levers:[{id:'drain',label:'S',x:7,y:2,gates:[],dispensers:[]}]};
const l52 = define('52',lake,5,20,53,
  ['Unter der Wasserlinie','Der Steg bleibt trocken',
    'Vom trockenen Steg erreichst du die Schleuse S. Der Wasserspiegel sinkt Reihe für Reihe. Links öffnet sich zuerst die Tasche mit zwei Smaragden. Du kannst sie schon abernten oder oben bleiben und später zuerst nach dem versunkenen Diamanten suchen.'],
  ['Below the Waterline','The walkway stays dry',
    'Reach sluice S from the dry walkway. The water drops one row at a time. The pocket with two emeralds opens first on the left. Mine it as soon as it opens, or stay on the walkway and go for the sunken diamond first.'],
  [drain52,'walk 7 5; clear 7 6',upper52,'clear 10 11',bottom52,'walk 14 3'].join('; '),m52,'drain');

// 53: The first rock runs in a window beside the approach. The second plugs the
// only connection to the upper seam. Its outlet crosses the route to the east.
const sand = new CaveDesign(18,13);
sand.rect(2,4,8,4,' ').rect(8,2,8,3).rect(8,2,13,2)
  .set(9,2,'M').set(11,2,'D').set(13,2,'M')
  .set(3,6,'R').rect(3,7,3,8,':').rect(3,9,3,10,' ')
  .rect(9,4,9,6,':').rect(9,7,9,9,' ')
  .rect(7,5,7,7).rect(7,7,14,7,' ').rect(13,7,13,9)
  .rect(12,9,15,9).set(15,9,'M').set(14,7,'E').set(2,4,'P').set(8,4,'R');
const push53 = 'walk 7 4; move right';
const seam53 = 'harvest 8 2 6 1';
const cross53 = 'walk 7 7; walk 11 7';
const east53 = 'harvest 15 9 1 1';
const l53 = define('53',sand,6,18,62,
  ['Wenn der Sand nachgibt','Ein Fels auf der Uhr',
    'Am ersten Sandstreifen siehst du einen Fels langsam sinken. Schieb den zweiten vom Einstieg zur oberen Ader in den Sand. Quere seine Auslaufrinne gleich zur östlichen Tasche, oder räum zuerst oben ab und quere, wenn der Fels unten liegt.'],
  ['When the Sand Gives Way','A rock on the clock',
    'Watch a rock sinking through the first strip of sand. Push the second rock off the entrance to the upper seam and into the sand. Cross its outlet immediately to mine the eastern pocket, or mine upstairs first and cross after the rock has landed.'],
  [push53,cross53,east53,'until 9 9 rock',seam53,'walk 14 7'].join('; '));

// 54: West has dispersed ore behind a diminishing waterline. East is a low
// lateral cut. Each earth support is a foothold or a trigger, and the final
// diamond also supports a rock that can catch a miner reaching up from below.
const claims = new CaveDesign(22,16);
claims.rect(10,7,14,7,' ').rect(10,7,10,12,' ').rect(10,12,14,12,' ').set(14,12,'E')
  .rect(7,5,10,5,' ').rect(7,5,7,8,' ').rect(5,8,7,8,'~')
  .rect(3,9,7,9,'~').rect(3,10,5,10,'~').rect(4,11,5,12,'~')
  .rect(1,9,2,9).set(1,9,'M').set(2,9,'M')
  .rect(6,11,7,11).set(6,11,'M').set(7,11,'M')
  .rect(1,12,3,12).set(1,12,'M').set(2,12,'M').set(3,12,'M')
  .set(10,6,' ').set(10,7,'P').rect(14,8,20,8).rect(16,9,20,9,'!')
  .set(16,7,'D').set(18,7,'R').set(20,7,'D').set(20,6,'R');
const m54:MechanismDefinition = {
  gates:[],dispensers:[],levers:[{id:'lake',label:'S',x:7,y:4,gates:[],dispensers:[]}]};
const firstGrip54 = 'walk 15 8; snap right';
const seamEnd54 = 'walk 17 8; snap right; wait 1; walk 19 8; snap right; snap right';
const west54 = 'walk 7 5; use up; walk 7 7; clear 7 9';
const east54 = [firstGrip54,'snap right',seamEnd54,'walk 14 12'].join('; ');
const l54 = define('54',claims,6,23,62,
  ['Zwei Wege zur Ausbeute','See im Westen, schmale Ader im Osten',
    'Im Westen verteilt sich das Erz auf drei Ufernischen. Öffne S und folge dem sinkenden Wasser. Im engen Oststollen kannst du die Erdstützen von der Seite weghacken und die fallenden Diamanten über der Säure greifen. Über dem hinteren Diamanten sitzt ein Fels. Geht Erz verloren, deckt der See den Rest der Quote.'],
  ['Two Ways to Make Quota','Western lake, narrow eastern seam',
    'Three coves hold the ore in the west. Open S and follow the receding water. In the narrow eastern drift, cut the earth supports from the side and catch the falling diamonds above the acid. A rock sits on the far diamond. If you lose ore, the lake can make up the difference.'],
  [west54,'quota 1 8 7 5','walk 14 12'].join('; '),m54,'lake');

// 55: Both magazines roll inward off separate stone anvils. Water collars keep
// the feeds behind the grating. The catch and side shutter have opposite states.
// The rubble itself blocks the last turn into the exit while still in its magazine.
const sorting = new CaveDesign(16,14);
sorting.rect(2,1,8,1,' ').rect(2,1,2,9,' ').rect(2,9,9,9,' ')
  .rect(3,9,3,11,' ').rect(3,11,7,11,' ').rect(7,9,7,11,' ')
  .set(2,9,'P').set(7,3,'E');
for (const x of [8,10]) {
  sorting.set(x,2,x===8?'R':'D').set(x,3,x===8?'R':'D')
    .set(x,5,'~').set(x,6,' ').set(x,7,'R');
}
sorting.rect(9,6,9,7,' ').set(9,8,'~').set(9,11,'!');
const m55:MechanismDefinition = {
  gates:[{id:'rubble',label:'R',x:8,y:4,open:false},{id:'diamonds',label:'D',x:10,y:4,open:false},
    {id:'catch',label:'F',x:9,y:10,open:true},{id:'shutter',label:'F',x:8,y:9,open:false},
    {id:'wayOut',label:'F',x:5,y:1,open:true}],
  dispensers:[],levers:[{id:'dump',label:'R',x:4,y:8,gates:['rubble'],dispensers:[]},
    {id:'jewels',label:'D',x:6,y:8,gates:['diamonds'],dispensers:[]},
    {id:'sort',label:'F',x:7,y:10,gates:['catch','shutter','wayOut'],dispensers:[],
      view:{x:2,y:1,width:11,height:11}}]};
const rubble55 = 'walk 4 9; use up';
const diamonds55 = 'walk 6 9; use up';
const catch55 = 'walk 7 9; use down';
const collect55 = 'walk 8 9; until 9 9 diamond; snap right; until 9 9 diamond; snap right';
const l55 = define('55',sorting,6,17,57,
  ['Die Handsortierung','Zwei Ladungen, eine Fangklappe',
    'R schickt das Geröll, D die Diamanten in dieselbe Rinne. Bei offener Fangklappe F fällt das Geröll in die Säure. Geschlossen fängt F die Diamanten und öffnet das Seitenfenster zum Einsammeln. Oben versperrt die Geröllladung anfangs den Ausgang. Stelle F für den Heimweg wieder auf Durchlass.'],
  ['Hand Sorting','Two loads, one catch gate',
    'R and D send rubble and diamonds down the same chute. Open catch gate F to dump rubble into acid. Closing F catches the diamonds and opens the side shutter for pickup. Upstairs, the rubble load initially blocks the exit. Reopen F for the way home.'],
  [rubble55,'wait 12',catch55,diamonds55,collect55,catch55,'walk 7 3'].join('; '),m55);

export const CAVES_A:LevelDefinition[] = [l51,l52,l53,l54,l55];
export const ALTERNATES_A:Record<string,Record<string,string>> = {
  '51':{veinFirst:[push51,vein51,'walk 8 4; snap right; snap right; walk 14 7'].join('; ')},
  '52':{patient:[drain52,'clear 10 11',bottom52,upper52,'walk 14 3'].join('; ')},
  '53':{late:[push53,seam53,'until 9 9 rock',cross53,east53,'walk 14 7'].join('; ')},
  '54':{east:east54,recovery:[firstGrip54,'wait 2',seamEnd54,west54,'quota 1 8 7 5','walk 14 12'].join('; ')},
  '55':{diamondsFirst:[catch55,diamonds55,collect55,catch55,rubble55,'walk 7 3'].join('; ')},
};
