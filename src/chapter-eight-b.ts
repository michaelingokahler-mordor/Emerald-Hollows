import {CaveDesign} from './cave-design';
import {MAGIC_RULES_VERSION,type LevelDefinition,type GateDefinition,type LeverDefinition} from './core/types';

const gate=(id:string,x:number,y:number,open=false):GateDefinition=>({id,label:id,x,y,open});
const lever=(id:string,x:number,y:number,gates:string[]):LeverDefinition=>({id,label:id,x,y,gates,dispensers:[]});
const group=(id:string,durationTicks:number,tiles:Array<[number,number]>)=>({id,label:id,durationTicks,tiles:tiles.map(([x,y])=>({x,y}))});
function cave(id:string,name:string,subtitle:string,hint:string,english:NonNullable<LevelDefinition['english']>,map:CaveDesign,quota:number,route:string,devices:Partial<LevelDefinition>):LevelDefinition{
  return {id,name,subtitle,hint,english,solution:hint,width:map.width,height:map.height,map:map.map(devices.mechanisms),quota,route,rulesVersion:MAGIC_RULES_VERSION,timeSeconds:100,parTicks:0,difficulty:3,...devices};
}

// 76: decide how much of a finite crop to refine. Five isolated raw feeds
// share A; their products can be harvested on the upper gallery before B.
// Unlike 75 the shorter route sacrifices yield. A mistaken first harvest is
// recoverable, but all five emeralds plus the two fixed finds total only 7.
const refine=new CaveDesign(24,15),refineXs=[6,9,12,15,18];
refine.rect(3,2,3,12,'.').rect(3,6,20,7,' ').rect(3,11,21,11,' ').set(3,7,'P').set(3,3,'M').set(20,7,'M').set(21,11,'E');
for(const x of refineXs)refine.set(x,2,'R').set(x,4,' ').rect(x,6,x,7,' ').set(x,9,' ').set(x,11,' ');
const refineStart='walk 3 3; walk 3 2; use right; walk 3 6; walk 20 6; walk 20 7';
const refineFinish='walk 3 6; walk 3 9; use right; wait 6; harvest 5 11 15 1; walk 21 11';
const refineOne=refineStart+'; walk 18 7; walk 9 7; walk 9 6; '+refineFinish;
const refineTwo=refineStart+'; walk 18 7; walk 12 7; walk 12 6; '+refineFinish;
const c76=cave('76','Der zweite Fall','Was du jetzt erntest, fehlt der nächsten Wand.',
  'F öffnet fünf Zuführungen zu A. Auf den oberen Klappen warten Smaragde. Sammle einen Teil und öffne dann B mit T am linken Abstieg. Vier Smaragde, ein Diamant und beide Seitenfunde reichen genau. Zwei Diamanten erlauben eine verlorene Ladung. Wer sämtliche Smaragde oben nimmt, erreicht die Quote nicht.',
  {name:'The Second Fall',subtitle:'What you harvest now cannot feed the next wall.',hint:'F opens five feeds to A. Emeralds wait on the upper shutters. Harvest a share, then use T on the left stairs to feed B. Four emeralds, one diamond and both side finds meet the quota exactly. Two diamonds allow a lost load. Taking every emerald leaves too little value.'},
  refine,9,refineOne,{magic:{groups:[group('A',180,refineXs.map(x=>[x,5])),group('B',180,refineXs.map(x=>[x,10]))]},mechanisms:{gates:refineXs.flatMap((x,i)=>[gate('F'+i,x,3),gate('T'+i,x,8)]),levers:[lever('F',4,2,refineXs.map((_,i)=>'F'+i)),lever('T',4,9,refineXs.map((_,i)=>'T'+i))],dispensers:[]}});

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
const toolLoad='walk 3 3; use right; walk 3 10; use right; until 7 15 rock; wait 1';
const toolPush='walk 6 15; move right; move right; move right; move right; move right; move right; walk 11 15; strike K up';
const toolEnd='walk 12 22; key K; walk 20 22; walk 22 22; walk 24 22; walk 3 23';
const toolRecovery=toolLoad+'; '+toolPush.replace('strike K up','use up; wait 10')+'; walk 12 22; move right; walk 11 15; use up; walk 3 3; use right; until 7 15 rock; wait 1; '+toolPush+'; '+toolEnd;
const c77=cave('77','Wieder ein Werkzeug','Der Schlüssel liegt neben der Falllinie.',
  'F gibt ein Werkstück frei. A und B machen daraus einen Diamanten; T lässt ihn durch C zum Fels werden. Schiebe diesen Fels auf der Werkbank nach rechts über die Abwurfklappe. Bei K kannst du den Abwurf auf den Schlüsselträger abstimmen. Sein Schlüssel sinkt zum unteren Sammelgang. Hinter der Sonnentür liegt die fehlende Ader. Bei einem Fehlschuss schiebe den Fels unten nach rechts in die Säure, schließe K und rufe das zweite Werkstück ab; T bleibt offen.',
  {name:'A Tool Again',subtitle:'The key lies beside the falling line.',hint:'F releases one workpiece. A and B make a diamond; T sends it through C to become a rock. Push that rock right along the bench onto the drop shutter. K lets you time the drop onto the key carrier. Its key sinks to the lower passage; the missing seam lies behind the sun door. After a miss, push the fallen rock right into the acid, close K and release the spare workpiece, leaving T open.'},
  tool,8,toolLoad+'; '+toolPush+'; '+toolEnd,{magic:{groups:[group('A',180,[[7,4]]),group('B',180,[[7,7]]),group('C',180,[[7,13]])]},mechanisms:{gates:[gate('T1',7,10),gate('K1',13,16)],levers:[{...lever('F',4,3,[]),dispensers:['F1'],view:{x:2,y:1,width:9,height:5}},lever('T',4,10,['T1']),lever('K',11,14,['K1'])],dispensers:[{id:'F1',label:'F',x:7,y:1,stock:2}]},passages:{keys:[],doors:[{id:'S',seal:'sun',x:18,y:22}],portals:[]},keyCarriers:[{id:'K',seal:'sun',x:17,y:18,direction:'left'}]});

// 78: the slow source is already travelling before the shared clock starts.
// Six rocks cross sixteen quicksand cells, whereas four dry rocks arrive in
// a few ticks. The spacious receiving bowl removes the metering task of 73.
const feed=new CaveDesign(19,35);
feed.rect(3,4,3,32,'.').rect(3,28,16,32,' ').rect(15,25,15,32,'.').set(3,5,'P').set(3,12,'M').set(15,31,'M').set(16,32,'E');
feed.rect(6,2,6,7,'R').rect(6,9,6,24,':').set(6,25,' ').rect(6,27,6,32,' ')
  .rect(11,19,11,22,'R').rect(11,24,11,25,' ').rect(11,27,11,32,' ');
const slow='walk 3 5; use right; walk 3 12; walk 15 25';
const feedEnd='use left; wait 35; harvest 4 27 12 6; walk 15 31; walk 16 32';
const c78=cave('78','Der lange Zulauf','Die Ladung reist, bevor die Uhr startet.',
  'L schickt sechs Felsen durch die lange Sandstrecke. Geh während ihrer Reise zur unteren Steuerung K. Warte auf die erste Ankunft an A, bevor du den kurzen trockenen Vorrat öffnest. Die gemeinsame Rune läuft fünf Sekunden; Sandende und K liegen im selben Blickfeld. Beide Vorräte werden gebraucht, zwei Felsen dürfen verloren gehen. Du kannst auch erst die ganze Sandladung abwarten.',
  {name:'The Long Feed',subtitle:'The load travels before the clock starts.',hint:'L sends six rocks through the long sand tube. Walk to K while they travel. Wait for the first arrival at A before opening the short dry supply. The shared rune lasts five seconds; the sand outlet and K share one view. Both supplies are needed, with room to lose two rocks. Waiting for the whole sand shipment is also safe.'},
  feed,10,slow+'; until 6 27 emerald; '+feedEnd,{magic:{groups:[group('A',50,[[6,26],[11,26]])]},mechanisms:{gates:[gate('L1',6,8),gate('K1',11,23)],levers:[lever('L',4,5,['L1']),lever('K',14,25,['K1'])],dispensers:[]},lookouts:[{at:{x:15,y:25},room:{x:4,y:23,width:13,height:10}}]});

// 79: water preserves production but denies harvesting. Draining opens a
// second connection to the moving guard; shielding before drainage and a
// guarded harvest are different viable orders. Neither raw source has an
// accessible first-stage ledge.
const basin=new CaveDesign(26,18);
basin.rect(6,5,7,14,'.').rect(3,14,9,14,'.').set(6,7,'P').set(6,12,'M').set(8,14,'M').set(3,14,'E')
  .rect(10,10,17,14,'~').rect(18,12,18,12,'~').rect(19,10,22,10,' ').rect(19,10,19,14,' ').rect(22,10,22,14,' ').rect(19,14,22,14,' ').set(22,10,'v');
for(const x of [10,14])basin.set(x,2,'R').set(x,4,' ').rect(x,6,x,7,' ').set(x,9,' ');
const waterProduce='walk 6 5; use left; wait 12';
const waterDrain='walk 6 7; use left; clear 10 14';
const waterOre='walk 6 12; walk 8 14; harvest 10 10 8 5; walk 3 14';
const c79=cave('79','Unter der Ernte','Mit dem Wasser verschwindet auch die Trennung.',
  'F erzeugt über A und B zwei Diamanten. Sie sinken auf den Stahlboden. S legt das Becken trocken und öffnet damit den Weg zur Wache. G am linken Rand sperrt vorher ihren Seitenausgang. Du kannst zuerst abschirmen und pumpen oder erst produzieren und anschließend beim beobachteten Umlauf bergen. Die trockenen Funde allein reichen nicht; der Randweg bleibt offen.',
  {name:'Beneath the Harvest',subtitle:'Draining the water also removes a barrier.',hint:'F produces two diamonds through A and B. They sink to the steel floor. S drains the pool and opens the connection to the guard. G on the left rim can shut its side exit first. Shield and drain before production, or produce first and harvest while watching the patrol. Dry finds alone are insufficient; the rim path stays open.'},
  basin,7,'walk 7 9; use left; '+waterDrain+'; '+waterProduce+'; '+waterOre,{magic:{groups:[group('A',240,[[10,5],[14,5]]),group('B',240,[[10,8],[14,8]])]},hydrology:{sluice:'S'},mechanisms:{gates:[gate('F1',10,3),gate('F2',14,3),gate('G1',19,12,true)],levers:[lever('F',5,5,['F1','F2']),lever('S',5,7,[]),lever('G',6,9,['G1'])],dispensers:[]}});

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
const heartTool='walk 3 6; walk 3 3; use right; walk 3 9; use right; until 6 16 rock; wait 1; walk 5 16; move right; move right; move right; move right; move right; move right; walk 11 15; use up';
const vein=(y:number)=>'walk 8 '+y+'; use right; walk 11 15; snap right';
const heartHarvest=vein(12)+'; '+vein(11)+'; '+vein(10);
const heartBatch='walk 8 10; use right; walk 8 11; use right; walk 8 12; use right; walk 11 15; snap right; wait 1; snap right; wait 1; snap right';
const heartEnd='walk 3 19; use right; walk 11 20; until 12 20 emerald; snap right; walk 3 23; walk 2 23';
const c80=cave('80','Das Herz der Runengalerien','Erst eine Auflage, zuletzt der fehlende Smaragd.',
  'F und T schicken das Werkstück durch A, B und C. Schiebe den neuen Fels ohne Halt ganz rechts ins Wasserfeld. Steige in die Griffnische und schließe mit V die Bahn unter dir. Gib die Ader einzeln an 1, 2 und 3 frei und hole jeweils den Diamanten. Mit fertiger Auflage kannst du auch zuerst 3, 2 und 1 öffnen und die gestapelte Ernte bergen. Erst nach allen drei Diamanten öffnet D am unteren Abstieg die Bodenklappe. Der Fels wird zum letzten Smaragd über dem Sand. Das Wasser bleibt stehen; versunkene Diamanten sind verloren.',
  {name:'The Heart of the Rune Galleries',subtitle:'First a support, finally the missing emerald.',hint:'F and T send the workpiece through A, B and C. Push the new rock all the way right into the water without stopping. Climb into the niche and use V to shut the track beneath you. Release the vein at 1, 2 and 3, collecting each diamond in turn. With the support ready you can also open 3, 2 and 1 first, then collect the stacked harvest. After all three diamonds, use D on the lower stairs to open the floor. The rock becomes the final emerald above the sand. The water stays; drowned diamonds are lost.'},
  heart,12,heartTool+'; '+heartHarvest+'; '+heartEnd,{magic:{groups:[group('A',300,[[6,5]]),group('B',300,[[6,8]]),group('C',300,[[6,14]]),group('D',300,[[12,19]])]},mechanisms:{gates:[gate('F1',6,3),gate('T1',6,11),gate('V1',11,16,true),gate('D1',12,17),gate('Q1',12,8),gate('Q2',12,5),gate('Q3',12,2)],levers:[lever('F',4,3,['F1']),lever('T',4,9,['T1']),lever('V',11,14,['V1']),lever('D',4,19,['D1']),lever('1',9,12,['Q1']),lever('2',9,11,['Q2']),lever('3',9,10,['Q3'])],dispensers:[]},lookouts:[{at:{x:11,y:15},room:{x:8,y:9,width:6,height:9}}]});

// Automated main-route measurements, not human completion times.
c76.parTicks=79;c77.parTicks=108;c78.parTicks=167;c79.parTicks=75;c80.parTicks=185;
export const RUNE_CAVES_B:LevelDefinition[]=[c76,c77,c78,c79,c80];
export const RUNE_ROUTES_B:Record<string,Record<string,string>>={
  '76':{twoDiamonds:refineTwo},
  '77':{spareDiamond:'walk 3 3; use right; until 7 9 diamond; walk 6 9; snap right; '+toolLoad+'; '+toolPush+'; '+toolEnd,missedShotRecovery:toolRecovery},
  '78':{wholeSlowShipment:slow+'; until 6 27 emerald; wait 30; '+feedEnd},
  '79':{patrolHarvest:waterProduce+'; '+waterDrain+'; '+waterOre},
  '80':{homeOreFirst:'walk 3 23; '+heartTool+'; '+heartHarvest+'; '+heartEnd,batchHarvest:heartTool+'; '+heartBatch+'; '+heartEnd}
};
