import {CaveDesign} from './cave-design';
import {MAGIC_RULES_VERSION,type LevelDefinition,type GateDefinition,type LeverDefinition} from './core/types';

const gate=(id:string,x:number,y:number,open=false):GateDefinition=>({id,label:id,x,y,open});
const lever=(id:string,x:number,y:number,gates:string[]):LeverDefinition=>({id,label:id,x,y,gates,dispensers:[]});
const group=(id:string,durationTicks:number,tiles:Array<[number,number]>)=>({id,label:id,durationTicks,tiles:tiles.map(([x,y])=>({x,y}))});
function cave(id:string,name:string,subtitle:string,hint:string,english:NonNullable<LevelDefinition['english']>,map:CaveDesign,quota:number,route:string,devices:Partial<LevelDefinition>):LevelDefinition{
  return {id,name,subtitle,hint,english,solution:hint,width:map.width,height:map.height,map:map.map(devices.mechanisms),quota,route,rulesVersion:MAGIC_RULES_VERSION,timeSeconds:100,parTicks:0,difficulty:3,...devices};
}

// 76: the three central feeds spill into acid. Only the two edges
// can refine ore. The east outlet must be dug out BEFORE the second fall.
const refine=new CaveDesign(24,18),refineXs=[6,9,12,15,18];
refine.rect(3,2,3,12).rect(3,6,20,7,' ').rect(3,12,19,12)
  .set(3,7,'P').set(3,3,'M').set(20,7,'M').set(10,13,'E');
for(const x of refineXs)refine.set(x,2,'R').set(x,4,' ').set(x,9,' ');
for(const x of [9,12,15])refine.set(x,10,'!');
refine.set(6,11,' ').set(6,12,' ').set(18,11,'.').set(18,12,' ');
// T exposes the second stage, but also seals the ground-level crossing.
// The second catch is then accessible via the lower sand pocket.
refine.set(13,12,'#').rect(11,13,11,14).rect(11,14,15,14).rect(15,13,15,14)
  .set(13,14,'R').set(14,14,' ').set(14,15,':').set(14,16,'!');
const refineStart='walk 3 2; use right; walk 3 6; walk 20 6; walk 20 7';
const refineFinish='walk 3 6; walk 3 9; use right; walk 6 12';
const refineOne=refineStart+'; walk 9 7; walk 9 6; '+refineFinish+'; walk 10 13';
const refineTwo='walk 18 12; snap up; '+refineStart+'; walk 20 6; walk 15 6; walk 15 7; walk 9 7; walk 9 6; '+refineFinish+'; walk 12 14; move right; wait 1; walk 18 12; walk 10 13';
const c76=cave('76','Der zweite Fall','Was du jetzt erntest, fehlt der nächsten Wand.',
  'F speist fünf Schächte. Unter der Mitte liegt Säure. Nur außen macht B beim zweiten Fall Diamanten. T schließt auch die untere Brücke. Wo muss Platz sein, damit du den zweiten Diamanten noch erreichst?',
  {name:'The Second Fall',subtitle:'What you harvest now cannot feed the next wall.',hint:'F feeds five shafts. Acid lies under the centre. Only the outer B runes make diamonds on the second drop. T also shuts the lower bridge. Where will you need space to reach the second diamond?'},
  refine,9,refineOne,{magic:{groups:[group('A',180,refineXs.map(x=>[x,5])),group('B',180,[[6,10],[18,10]])]},mechanisms:{gates:[gate('span',13,12,true),...refineXs.flatMap((x,i)=>[gate('F'+i,x,3),gate('T'+i,x,8)])],levers:[lever('F',4,2,refineXs.map((_,i)=>'F'+i)),lever('T',4,9,['span',...refineXs.map((_,i)=>'T'+i)])],dispensers:[]}});

// 77: refine a diamond back into a horizontally pushable tool. A steel
// partition separates the original magazine from the bench; the carrier's
// patrol drains its key through water to the lower gallery. The second load
// is a recoverable spare, while the locked seam is worth more than both
// intermediate diamonds together. No player entrance reaches the patrol.
const tool=new CaveDesign(27,26);
tool.rect(3,2,3,23,'.').rect(3,9,6,9,' ').rect(3,15,13,15,' ').rect(3,22,24,22,'.')
  .rect(7,2,7,3,' ').rect(7,5,7,6,' ').rect(7,8,7,9,' ').rect(7,11,7,12,' ').rect(7,14,7,15,' ')
  .set(13,17,'~').rect(13,18,17,18,' ').rect(13,19,13,21,'~').set(13,22,' ')
  .rect(19,22,24,22,'.').set(20,22,'D').set(22,22,'D').set(24,22,'D').set(3,3,'P').set(3,23,'E').set(14,22,' ').set(14,23,'!');
tool.rect(4,4,10,4,'X').set(7,4,'#').rect(4,7,10,7,'X').set(7,7,'#');
// The shot changes the supply gallery into a one-way approach to
// the vault. The return portal lands on the far side of the shutter.
tool.set(8,22,'#').set(6,21,' ').set(24,22,'D')
  .rect(7,20,9,20).set(7,21,'.').set(9,21,'.');
const toolLoad='walk 3 3; use right; walk 3 10; use right; until 7 15 rock; wait 1';
const toolPush='walk 6 15; move right; move right; move right; move right; move right; move right; walk 11 15; strike K up';
const toolEnd='walk 12 22; key K; walk 20 22; walk 22 22; walk 23 22; move right; walk 3 23';
const toolRecovery=toolLoad+'; '+toolPush.replace('strike K up','use up; wait 10')+'; walk 12 22; move right; walk 11 15; use up; walk 3 3; use right; until 7 15 rock; wait 1; '+toolPush+'; '+toolEnd;
const c77=cave('77','Wieder ein Werkzeug','Der Schlüssel liegt neben der Falllinie.',
  'Wandle ein Werkstück dreimal zum Fels und richte ihn über K aus. Der Abwurf trennt den unteren Gang. Der letzte Diamant in der Schatzkammer liegt auf der Portalankunft. Mit dem zweiten Werkstück kannst du einen Fehlschuss ausgleichen.',
  {name:'A Tool Again',subtitle:'The key lies beside the falling line.',hint:'Convert a workpiece three times to get a rock and line it up above K. Firing splits the lower tunnel. The last vault diamond sits on the portal landing. A second workpiece lets you recover a missed shot.'},
  tool,8,toolLoad+'; '+toolPush+'; '+toolEnd,{magic:{groups:[group('A',180,[[7,4]]),group('B',180,[[7,7]]),group('C',180,[[7,13]])]},mechanisms:{gates:[gate('T1',7,10),gate('K1',13,16),gate('return',8,22,true)],levers:[{...lever('F',4,3,[]),dispensers:['F1'],view:{x:2,y:1,width:9,height:5}},lever('T',4,10,['T1']),lever('K',11,14,['K1','return'])],dispensers:[{id:'F1',label:'F',x:7,y:1,stock:2}]},passages:{keys:[],doors:[{id:'S',seal:'sun',x:18,y:22}],portals:[{id:'bank',pair:'P',x:6,y:21},{id:'vault',pair:'P',x:24,y:22}]},keyCarriers:[{id:'K',seal:'sun',x:17,y:18,direction:'left'}]});

// 78: the slow source is already travelling before the shared clock starts.
// Six rocks cross sixteen quicksand cells, whereas four dry rocks arrive in
// a few ticks. The spacious receiving bowl removes the metering task of 73.
const feed=new CaveDesign(19,35);
feed.rect(3,4,3,32,'.').rect(3,28,16,32,' ').rect(15,25,15,32,'.').set(3,5,'P').set(3,12,'M').set(15,31,'M').set(16,32,'E');
feed.rect(6,2,6,7,'R').rect(6,9,6,24,':').set(6,25,' ').rect(6,27,6,32,' ')
  .rect(11,19,11,22,'R').rect(11,24,11,25,' ').rect(11,27,11,32,' ');
// The long chute lands on the fork of a spillway. K changes the floor
// as it releases the dry stock. S controls the floor independently.
feed.set(4,29,'#').set(6,32,'#').set(6,33,'!').set(5,31,'.').set(7,31,'.')
  .set(5,32,'.').set(7,32,'.').set(8,32,'R').set(9,32,' ');
const slow='walk 3 5; use right; walk 3 12; walk 5 32; walk 5 31; walk 15 25';
const feedEnd='use left; wait 35; harvest 3 27 13 6; walk 15 31; walk 16 32';
const c78=cave('78','Der lange Zulauf','Die Ladung reist, bevor die Uhr startet.',
  'L schickt die lange Lieferung durch den Sand. Die Rune leuchtet fünf Sekunden. Auch die kurze Ladung braucht Vorlauf. K startet sie und wechselt den Boden über der Säure. S bedient nur diesen Boden. Wie viel willst du vor dem Wechsel bergen?',
  {name:'The Long Feed',subtitle:'The load travels before the clock starts.',hint:'L sends the long load through sand. The rune glows for five seconds. Even the short load takes time to arrive. K releases it and toggles the floor above acid. S controls only that floor. How much will you collect before switching?'},
  feed,10,slow+'; until 6 27 emerald; '+feedEnd,{magic:{groups:[group('A',50,[[6,26],[11,26]])]},mechanisms:{gates:[gate('L1',6,8),gate('K1',11,23),gate('spill',6,32,true)],levers:[lever('L',4,5,['L1']),lever('S',4,29,['spill']),lever('K',14,25,['K1','spill'])],dispensers:[]},lookouts:[{at:{x:15,y:25},room:{x:4,y:23,width:13,height:10}}]});

// 79: water preserves production but denies harvesting. Draining opens a
// second connection to the moving guard; shielding before drainage and a
// guarded harvest are different viable orders. Neither raw source has an
// accessible first-stage ledge.
const basin=new CaveDesign(26,18);
basin.rect(6,5,7,14,'.').rect(3,14,9,14,'.').set(6,7,'P').set(6,12,'M').set(8,14,'M').set(3,14,'E')
  .rect(10,10,17,14,'~').rect(18,12,18,12,'~').rect(19,10,22,10,' ').rect(19,10,19,14,' ').rect(22,10,22,14,' ').rect(19,14,22,14,' ').set(22,10,'v');
for(const x of [10,14])basin.set(x,2,'R').set(x,4,' ').rect(x,6,x,7,' ').set(x,9,' ');
// Shielding the patrol also divides the lake. The high counterflow
// is the only way around the sluice when the shield is closed.
basin.rect(12,11,12,13,'#').set(12,14,'#');
const waterProduce='walk 6 5; use left; wait 12';
const waterDrain='walk 6 7; use left; clear 10 14';
const waterOre='walk 6 12; walk 8 14; harvest 10 10 8 5; walk 3 14';
const c79=cave('79','Unter der Ernte','Mit dem Wasser verschwindet auch die Trennung.',
  'S legt die Ernte und den Zugang zur Wache frei. G sperrt die Wache aus, teilt aber auch das Becken. Wie kommst du nach der Wandlung an den zweiten Diamanten und wieder zurück?',
  {name:'Beneath the Harvest',subtitle:'Draining the water also removes a barrier.',hint:'S exposes both the harvest and the patrol entrance. G shuts the guard out but also divides the basin. How will you reach the second diamond after conversion and get back?'},
  basin,7,'walk 7 9; use left; '+waterDrain+'; '+waterProduce+'; '+waterOre,{magic:{groups:[group('A',240,[[10,5],[14,5]]),group('B',240,[[10,8],[14,8]])]},hydrology:{sluice:'S'},mechanisms:{gates:[gate('F1',10,3),gate('F2',14,3),gate('G1',19,12,true),gate('split',12,14,true)],levers:[lever('F',5,5,['F1','F2']),lever('S',5,7,[]),lever('G',6,9,['G1','split'])],dispensers:[]}});

// 80: the manufactured rock first supports three diamonds above permanent
// water, then becomes the final emerald. The remote individual releases take
// longer to reach the only catching niche than each first diamond takes to
// sink. A sunken diamond could support its successors, but 3+6+2 = 11 < 12.
// D's inaccessible throat and quicksand/acid outlet discard wrong products.
const heart=new CaveDesign(20,26);
heart.rect(3,2,3,23,'.').rect(3,10,5,10,' ').rect(3,12,8,12,'.').rect(8,10,8,12,'.')
  .rect(3,15,11,15,' ').rect(3,16,11,16,' ').rect(3,20,11,20,' ').set(3,3,'P').set(3,6,'M').set(3,23,'M').set(2,23,'E')
  .set(6,2,'R').set(6,4,' ').rect(6,6,6,7,' ').rect(6,9,6,10,' ').rect(6,12,6,13,' ').rect(6,15,6,16,' ')
  .set(12,1,'D').rect(12,3,12,4,' ').set(12,4,'D').rect(12,6,12,7,' ').set(12,7,'D').rect(12,9,12,15,' ')
  .set(12,16,'~').set(11,17,'~').set(12,18,' ').set(12,20,' ').set(12,21,':').set(12,22,'!');
heart.rect(4,5,8,5,'X').set(6,5,'#').rect(4,8,8,8,'X').set(6,8,'#');
// The three-cell lead protects the core before V can open the vent.
// Early V lets growth reach the shortcut, late V finds a sealed colony.
heart.set(5,18,'W').rect(6,18,8,18,' ').set(9,19,' ').set(8,20,'.').set(10,20,'.')
  .rect(7,21,7,23).rect(7,23,11,23).rect(11,21,11,23);
const heartTool='walk 3 6; walk 3 3; use right; walk 3 9; use right; until 6 16 rock; wait 1; walk 5 16; move right; move right; move right; move right; move right; move right; walk 11 15; use up';
const vein=(y:number)=>'walk 8 '+y+'; use right; walk 11 15; snap right';
const heartHarvest=vein(12)+'; '+vein(11)+'; '+vein(10);
const heartBatch='walk 8 10; use right; walk 8 11; use right; walk 8 12; use right; walk 11 15; snap right; wait 1; snap right; wait 1; snap right';
const heartEnd='walk 3 19; use right; walk 11 20; until 12 20 emerald; snap right; walk 3 23; walk 2 23';
const c80=cave('80','Das Herz der Runengalerien','Erst eine Auflage, zuletzt der fehlende Smaragd.',
  'Das Werkstück soll erst drei Diamanten tragen und zuletzt selbst durch D fallen. V schließt die Schiebebahn und öffnet die Wurzelkammer. Wächst der direkte Zugang zu, bleibt die untere Schleife. Wann wird die Auflage entbehrlich?',
  {name:'The Heart of the Rune Galleries',subtitle:'First a support, finally the missing emerald.',hint:'The workpiece must support three diamonds before falling through D itself. V shuts the track and opens the root chamber. If the shortcut is overgrown, take the lower loop. When can you give up the support?'},
  heart,12,heartTool+'; '+heartHarvest+'; '+heartEnd,{magic:{groups:[group('A',300,[[6,5]]),group('B',300,[[6,8]]),group('C',300,[[6,14]]),group('D',300,[[12,19]])]},mechanisms:{gates:[gate('F1',6,3),gate('T1',6,11),gate('V1',11,16,true),gate('vent',9,18),gate('D1',12,17),gate('Q1',12,8),gate('Q2',12,5),gate('Q3',12,2)],levers:[lever('F',4,3,['F1']),lever('T',4,9,['T1']),lever('V',11,14,['V1','vent']),lever('D',4,19,['D1']),lever('1',9,12,['Q1']),lever('2',9,11,['Q2']),lever('3',9,10,['Q3'])],dispensers:[]},lookouts:[{at:{x:11,y:15},room:{x:8,y:9,width:6,height:9}}]});

// Automated main-route measurements, not human completion times.
c76.parTicks=63;c77.parTicks=95;c78.parTicks=167;c79.parTicks=91;c80.parTicks=197;
export const RUNE_CAVES_B:LevelDefinition[]=[c76,c77,c78,c79,c80];
export const RUNE_ROUTES_B:Record<string,Record<string,string>>={
  '76':{twoDiamonds:refineTwo},
  '77':{spareDiamond:'walk 3 3; use right; until 7 9 diamond; walk 6 9; snap right; '+toolLoad+'; '+toolPush+'; '+toolEnd,missedShotRecovery:toolRecovery},
  '78':{wholeSlowShipment:'walk 3 5; use right; walk 3 12; walk 4 28; use down; walk 5 32; walk 5 31; until 6 27 emerald; wait 6; snap right; wait 4; snap right; walk 15 25; '+feedEnd},
  '79':{patrolHarvest:waterProduce+'; '+waterDrain+'; '+waterOre},
  '80':{homeOreFirst:'walk 3 23; '+heartTool+'; '+heartHarvest+'; '+heartEnd,batchHarvest:heartTool+'; '+heartBatch+'; '+heartEnd}
};
