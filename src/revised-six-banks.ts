import {CaveDesign} from './cave-design';
import {HYDRO_RULES_VERSION,type LevelDefinition,type MechanismDefinition} from './core/types';

type Copy = [name:string, subtitle:string, hint:string];
function cave(id:string, grid:CaveDesign, quota:number, seconds:number, parTicks:number, de:Copy,en:Copy,route:string,mechanisms?:MechanismDefinition,sluice?:string):LevelDefinition {
  return {id,name:de[0],subtitle:de[1],hint:de[2],english:{name:en[0],subtitle:en[1],hint:en[2]},
    width:grid.width,height:grid.height,map:grid.map(mechanisms),quota,timeSeconds:seconds,parTicks,
    rulesVersion:HYDRO_RULES_VERSION,difficulty:id==='51'?1:id==='54'?3:2,route,solution:de[2],
    ...(mechanisms&&{mechanisms}),...(sluice&&{hydrology:{sluice}})};
}

const entry=new CaveDesign(17,11);
entry.rect(2,7,7,7,' ').set(2,7,'P').set(4,7,'R').set(5,8,'!')
  .rect(7,3,7,7,'.').rect(7,3,13,3,'.').rect(13,3,13,5,'.')
  .rect(10,5,12,5,'.').set(11,5,'D').set(10,6,' ').set(11,6,'R').set(12,6,'!').set(11,7,'E')
  .rect(6,7,6,9,'.').rect(6,9,10,9,'.').set(7,9,'M').set(9,9,'M').set(10,9,'M');
const first='walk 3 7; move right; wait 1';
const gem='walk 12 5; snap left';
const vein='harvest 6 9 5 1';
const last='walk 10 6; move right; walk 11 7';
const intro=cave('51',entry,6,300,66,
  ['Der Säureschlund','Zwei Steine, zwei Aufgaben','Schieb den ersten Stein über die Säure. Beim zweiten liegt ein Diamant auf. Hole ihn von der rechten Seitenstufe aus, bevor du den Stein vom Ausgang schiebst. Die drei Smaragde im unteren Gang kannst du zuerst oder auf dem Rückweg nehmen.'],
  ['The Acid Maw','Two stones, two jobs','Push the first rock over acid. The second supports a diamond. Take it from the side ledge on the right before pushing the rock off the exit. Visit the three emeralds below first or on your way back.'],
  [first,gem,vein,last].join('; '));

const banks=new CaveDesign(21,17);
banks.rect(3,3,16,3,' ').rect(4,1,14,1,'.').rect(4,1,4,3,'.').rect(14,1,14,3,'.')
  .set(3,3,'P').set(9,3,'R').set(2,3,'M').set(16,3,'M')
  .rect(5,4,5,8,'~').rect(13,4,13,8,'~')
  .rect(2,8,5,8,'~').set(3,8,'R').set(2,9,'!').set(3,9,'.').set(3,10,'D')
  .rect(13,8,16,8,'.').rect(15,8,15,10,'.').rect(14,10,17,10,'.').set(16,8,'M').set(14,10,'M').set(17,10,'M').set(13,8,'~')
  .rect(6,5,12,11,':').rect(3,12,12,12,' ').set(13,12,'E')
  .rect(14,1,19,1,'.').rect(19,1,19,14,'.').rect(3,14,19,14,'.').rect(3,12,3,14,'.');
const drain:MechanismDefinition={gates:Array.from({length:7},(_,i)=>({id:'floor'+i,label:'S',x:6+i,y:4,open:false})),dispensers:[],levers:[{id:'sluice',label:'S',x:9,y:2,gates:Array.from({length:7},(_,i)=>'floor'+i),dispensers:[]}]};
const toWest='walk 10 3; move left; move left; move left; move left';
const toEast='walk 8 3; move right; move right; move right; move right';
const open='walk 9 3; use up';
const shore='walk 2 3; walk 16 3';
const lake=cave('52',banks,5,600,124,
  ['Unter der Wasserlinie','Der Stein bestimmt den Rückweg','S öffnet die Falltür direkt unter dem Stein. Schieb ihn vorher vom trockenen Steg in einen Seitenschacht. Seine Landestelle sperrt den dortigen Zugang. Hole beide Uferfunde und untersuche den freien Schacht. Der äußere Treppenschacht führt zum unteren Rückstollen.'],
  ['Below the Waterline','One rock chooses the return route','S opens the trapdoor beneath the rock. First use the dry walkway to push it into either side shaft. It blocks that entrance where it lands. Collect both bank emeralds and explore the free shaft. Take the outer stairs to the return tunnel beneath the drains.'],
  [toWest,open,shore,'harvest 14 8 4 3; walk 13 12'].join('; '),drain,'sluice');

const bankView={x:2,y:1,width:14,height:9};
lake.lookouts=[3,8,10].map(x=>({at:{x,y:3},room:bankView}));

const sand=new CaveDesign(21,14);
sand.rect(3,4,7,4,' ').set(7,4,'R').rect(7,2,7,3,'.').rect(4,2,7,2,'.')
  .set(4,2,'D').set(6,2,'M').rect(8,4,8,7,':').set(8,8,' ')
  .rect(4,4,4,9,'.').rect(3,9,17,9,' ').set(4,8,'P').set(3,9,'E')
  .rect(7,9,7,10,' ').set(8,10,'.').set(9,9,'.')
  .rect(13,5,13,7,':').set(13,8,' ').set(13,10,'.').rect(14,9,14,10,' ')
  .rect(17,5,17,9,'.').rect(14,5,17,5,' ').set(14,5,'R')
  .rect(14,3,14,4,'.').rect(14,3,18,3,'.').set(15,3,'M').set(18,3,'D')
  .set(9,10,' ').set(8,11,'.').rect(6,12,8,12,'.').set(6,12,'D')
  .set(12,10,' ').set(13,11,'.').rect(13,12,16,12,'.').set(16,12,'D');
const seamHatches:MechanismDefinition={dispensers:[],gates:[
  {id:'westSeam',label:'W',x:7,y:12,open:false},
  {id:'eastSeam',label:'O',x:14,y:12,open:false}],
  levers:[{id:'westLatch',label:'W',x:5,y:1,gates:['westSeam'],dispensers:[]},
    {id:'eastLatch',label:'O',x:16,y:2,gates:['eastSeam'],dispensers:[]}]};
const westBay='walk 7 10; snap right';
const pushWest='walk 6 4; move right';
const highWest='walk 5 2; use up; harvest 4 2 4 1';
const pushEast='walk 14 10; snap left; walk 15 5; move left';
const highEast='walk 16 3; use up; harvest 14 3 5 1';
const deepWest='walk 7 10; move right; harvest 6 12 3 1';
const deepEast='walk 14 10; move left; harvest 13 12 4 1';
const sandLevel=cave('53',sand,14,600,138,
  ['Wenn der Sand nachgibt','Zwei Sanduhren über einem Quergang','Unter beiden Sandstreifen liegt der einzige Quergang. Grabe seitlich eine Fangbucht unter der Kreuzung, bevor du den jeweiligen Fels hineinschiebst. Jeder Sandabschnitt hält den Fels fünf Takte. Folge früh dem Quergang oder arbeite zuerst oben und kreuze nach dem Aufprall. Unter beiden Fangbuchten liegt eine weitere Ader. Öffne ihre Klappen W und O in den jeweiligen Hochadern. Schieb gelandete Steine von außen in die Seitennischen.'],
  ['When the Sand Gives Way','Two sand clocks over one crossing','The only crosscut passes under both sand shafts. Dig a catch bay from the side beneath each crossing before pushing its rock in. Each square of sand holds it for five ticks. Cross early or mine the upper seam first and cross after impact. Another seam lies under each bay. Open latches W and O in the corresponding upper seams. Push the landed rocks into the side recesses from the outer banks.'],
  [westBay,pushWest,'walk 10 9',pushEast,highEast,'walk 14 9; until 13 10 rock',deepEast,highWest,deepWest,'walk 3 9'].join('; '),seamHatches);

sandLevel.lookouts=[{at:{x:6,y:4},room:{x:4,y:3,width:8,height:9}},{at:{x:15,y:5},room:{x:10,y:4,width:8,height:8}}];
// Each lip is an anvil only after a stone lands on it. The catch doors open
// together with the floors: stray ore in an unprepared shaft then hits acid.
const claims=new CaveDesign(34,18);
claims.rect(3,3,20,3,' ').rect(5,1,18,1,'.').rect(5,1,5,3,'.').rect(18,1,18,3,'.')
  .rect(1,1,5,1,'.').rect(1,1,1,7,'.').rect(3,1,3,3,'.').rect(11,3,11,5,'.').set(11,5,'P').set(12,3,'R')
  .rect(3,4,3,14,'~').rect(2,14,5,14,'.').set(4,6,'M').set(5,14,'M')
  .rect(3,12,4,12,'.')
  .rect(20,3,20,13,'.').rect(18,12,20,12,'.').set(21,3,'E');
for(const [x,side] of [[7,-1],[16,1]]){
  const source=x-side;
  claims.set(x,4,':').rect(x,5,x,11,' ').set(x,13,'!')
    .set(source,6,'D').set(source,8,' ').set(source,9,'R')
    .rect(x+side,10,x+side,12,' ').set(x+side,13,'#');
}
claims.set(17,12,' ').set(17,13,'.').set(17,14,'!').set(18,13,' ').set(19,13,' ').set(20,13,'#');
// This heading has no connection to the diamond shafts. A roof rock initially
// seals the neck to the far ore. Dropping the near emerald draws the rock off it.
claims.rect(20,6,24,6,'.').rect(24,6,24,9,'.').set(25,7,' ').set(25,9,' ')
  .set(26,7,'R').set(26,8,'M').set(26,9,'.').set(26,10,'!')
  .rect(27,7,30,7,'.').set(30,6,'M').set(30,8,'!');
const flushGates=['westFloor','eastFloor','westHatch','eastHatch','westScreen','eastScreen'];
const workings:MechanismDefinition={dispensers:[],gates:[
  {id:'westFeed',label:'S',x:8,y:7,open:false},{id:'eastFeed',label:'L',x:15,y:7,open:false},
  {id:'westScreen',label:'F',x:7,y:10,open:true},{id:'eastScreen',label:'F',x:16,y:10,open:true},
  {id:'westFloor',label:'F',x:7,y:12,open:false},{id:'eastFloor',label:'F',x:16,y:12,open:false},
  {id:'westHatch',label:'F',x:5,y:12,open:false},{id:'eastHatch',label:'F',x:19,y:12,open:false}],
  levers:[{id:'load',label:'L',x:19,y:5,gates:['eastFeed'],dispensers:[]},
    {id:'flush',label:'F',x:19,y:10,gates:flushGates,dispensers:[]},
    {id:'westFlush',label:'F',x:4,y:10,gates:flushGates,dispensers:[]},
    {id:'lake',label:'S',x:2,y:7,gates:['westFeed'],dispensers:[]}]};
const westStone='walk 13 3; move left; move left; move left; move left; move left';
const eastStone='walk 11 3; move right; move right; move right; move right';
const release='walk 20 5; use left';
const nearCut='walk 25 9; snap right; snap right';
const farCut='walk 29 7; snap right; snap right';
const flush='walk 20 10; use left';
const drainWest='walk 1 7; use right';

const eastTake='walk 18 13; snap left; snap left';
const westClaim=cave('54',claims,5,600,130,
  ['Zwei Wege zur Ausbeute','Ein Amboss für zwei Erzladungen','Schiebe den einzigen Stützstein vom Steg in den westlichen oder östlichen Sandschacht. S senkt den Westsee und löst seine Ladung. L löst den Ostdiamanten. Nur über dem Stützstein rollt Erz seitlich ins Fangfach. F öffnet die Fächer und spült die senkrechten Schächte aus. Im Westen liegen zwei Reserven. Im Osten stützt der vordere Smaragd den Fels vor der hinteren Ader. Hacke seine Erdscholle von der Seite weg und fange ihn, bevor der Fels nachkommt. Kehre auf die obere Strecke zurück und baue die hintere Ader über der Säure ab.'],
  ['Two Ways to Make Quota','One anvil for two ore loads','Push the single support stone from the walkway into the western or eastern sand shaft. S drains the western lake and releases its load. L releases the eastern diamond. Ore rolls sideways into a catch only above the support. F opens the catches and flushes the shafts. Two reserves lie beneath the western bank. In the east the near emerald supports a rock that blocks the far seam. Cut its earth shelf from the side and catch it before the rock follows. Return to the upper heading and mine the far seam above acid.'],
  [westStone,drainWest,'walk 3 3; clear 3 6; harvest 4 6 1 1; clear 3 10; walk 3 10; use right; clear 3 13; harvest 5 14 1 1','walk 5 12; snap right','walk 21 3'].join('; '),workings,'lake');

export const BANK_CAVES=[intro,lake,sandLevel,westClaim];
export const BANK_ALTERNATES:Record<string,Record<string,string>>={
  '51':{veinFirst:[first,vein,gem,last].join('; ')},
  '52':{patient:[toEast,open,shore,'walk 4 8; move left; harvest 3 10 1 1; walk 13 12'].join('; ')},
  '53':{late:[westBay,pushWest,highWest,'walk 7 10; until 8 10 rock; wait 1',deepWest,'walk 10 9',pushEast,highEast,'walk 14 9; until 13 10 rock',deepEast,'walk 3 9'].join('; ')},
  '54':{east:[eastStone,release,nearCut,farCut,flush,eastTake,'walk 21 3'].join('; '),
    recovery:[eastStone,release,nearCut,'walk 29 7; snap right; wait 1',flush,eastTake,drainWest,'walk 3 3; clear 3 6; harvest 4 6 1 1; walk 21 3'].join('; ')},
};