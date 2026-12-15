import {CaveDesign} from './cave-design';
import type {LevelDefinition} from './core/types';

function describe(l:LevelDefinition,de:string,en:string,route=l.route) {
  l.hint=de;
  l.solution=de;
  l.english={...l.english!,hint:en};
  l.route=route;
}

function noKeys(l:LevelDefinition) {
  l.keyCarriers=[];
  l.passages!.doors=[];
}

function firstWorker(l:LevelDefinition) {
  noKeys(l);
  const b=new CaveDesign(29,15);
  b.rect(0,0,28,14,'X');
  b.rect(3,4,7,4).rect(3,4,3,11).rect(3,11,7,11).rect(7,4,7,6).rect(3,8,7,8);
  b.set(7,5,'M').set(5,11,'D').set(3,8,'P');
  // Both gates close a roomy pen. Watching from the start cannot arm a blast.
  b.set(8,8,'2').rect(10,8,16,8,'H').rect(17,8,23,8,' ');
  b.rect(8,9,9,10,' ');
  b.rect(23,9,23,11,' ').rect(20,11,22,11,' ').rect(20,9,20,10,' ');
  b.rect(17,5,17,7).rect(17,5,25,5).rect(25,4,25,5).set(18,5,'M').set(21,5,'D').set(25,4,'E');
  l.width=b.width;l.height=b.height;l.map=b.map(l.mechanisms);l.quota=7;
  describe(l,'A öffnet den Verschlag. Hole im Westen Erz, während der bernsteinfarbene Käfer die helle Ader aufbohrt. Folge ihm mit Abstand. Gleich hinter dem Durchbruch führt ein schmaler Aufstieg zur letzten Tasche und zum Ausgang.',
    'A opens the pen. Gather ore in the west while the amber worker drills the pale seam. Follow at a distance. The first rise beyond the breakthrough leads to the last pocket and the exit.',
    'walk 7 6; use down; walk 5 11; clear 16 8; walk 17 6; walk 21 5; walk 25 4');
}

function singleArrival(l:LevelDefinition) {
  noKeys(l);
  const b=new CaveDesign(28,16);
  b.rect(0,0,27,15,'X');
  b.set(4,4,'E').rect(5,4,8,4,' ').rect(8,2,8,3,' ').rect(5,2,7,2,' ').set(5,3,' ');
  b.rect(9,4,20,4,'H').rect(21,4,23,4,' ').set(24,4,'#');
  b.rect(4,6,6,6).rect(4,6,4,12).rect(4,12,22,12).rect(22,5,22,12);
  b.rect(8,8,8,12).rect(8,8,15,8).rect(15,8,15,12);
  b.rect(17,6,22,6).rect(17,5,17,6).set(17,5,'M').set(12,5,'.');
  b.set(4,6,'P').set(6,7,'#').set(7,12,'M').set(9,8,'D').set(14,8,'M').set(19,12,'D').set(20,6,'M');
  l.width=b.width;l.height=b.height;l.quota=7;
  l.mechanisms!.levers=[];
  l.mining!.pits=[{id:'P',label:'P',x:24,y:4,direction:'left',delay:24,interval:0,maxAlive:1,active:true,stock:1}];
  l.map=b.map(l.mechanisms);
  describe(l,'Direkt über dir liegt der Ausgang hinter Stahl. Aus P kommt ein einziger Arbeiter. Während er von Osten nach Westen gräbt, kannst du unten sammeln und vom östlichen Bogen aus eine Bucht in der Stollenwand vorbereiten. Folge dem geöffneten Stollen zum Ausgang. In der oberen Ausweichbucht funkelt ein zusätzlicher Smaragd.',
    'The exit lies behind steel just above you. One worker emerges from P. As it digs west, collect ore below and cut a passing bay from the eastern bend. Follow the new tunnel home. An extra emerald glints in the upper passing bay.',
    'walk 7 12; walk 9 8; walk 19 12; walk 20 6; walk 17 5; clear 9 4; walk 4 4');
}

function stopSupply(l:LevelDefinition,b:CaveDesign) {
  noKeys(l);
  // Remove the old carrier facility. Connect the worker's existing turn to
  // the lower return, so workers still on site can reach it after shutdown.
  b.rect(36,16,42,21,'X').rect(40,11,40,20).rect(34,20,40,20);
  b.rect(30,13,30,22).set(30,19,'M').set(38,20,'D').set(40,14,'M');
  // This ledge branches and rejoins west of OUT; it cannot bypass shutdown.
  b.rect(4,21,11,21).rect(6,21,6,22);
  l.mining!.pits[0].interval=90;
  describe(l,'P liefert alle neun Sekunden einen Grabe-Käfer, solange Platz ist. Sammle links vor dem Durchbruch oder gehe früh zum Fernhebel. Er stoppt P, schließt IN und öffnet OUT. Aus dem östlichen Laufgang können bereits erschienene Tiere in den unteren Rückweg gelangen.',
    'P sends another worker every nine seconds while space remains. Collect the western ore first or head for the remote switch early. It stops P, closes IN and opens OUT. Workers already on site can enter your lower return from the eastern track.',
    'clear 23 8; walk 24 5; use left; quota 20 5 22 20; quota 3 6 39 18; walk 3 3');
}

function freight(l:LevelDefinition,b:CaveDesign) {
  noKeys(l);
  b.rect(23,8,29,12,'X').rect(25,8,29,8).rect(25,8,25,12);
  b.rect(23,10,25,10).set(25,12,'D').set(25,8,'M').set(23,10,'E');
  b.rect(3,3,3,7,'X');
  // The other deposits total 33. Collecting the landing diamond removes
  // the old earth barrier; now the delivered boulder must hold the pen.
  b.set(16,10,'D');
  for(const [x,y] of [[8,17],[11,19],[7,25],[17,25],[27,25]])b.set(x,y,'.');
  // Carry the other required ore on the preparation and unloading routes.
  b.set(13,19,'.').set(16,6,'D').set(23,21,'.').set(38,27,'D');
  b.set(29,19,'.').set(25,10,'M').set(25,21,'.').set(16,5,'M');
  describe(l,'Über A erreichst du den nötigen Diamanten an der Landestelle. Nach der Bergung ist die Bucht offen. Schiebe den Fels ohne Pause über den Schacht und öffne PEN/ORE, während dein Fels den Käfer im Gehege hält. Der Erzbezirk führt zur Rückseite des besetzten Geheges, wo der Ausgang liegt.',
    'A leads to the required diamond on the landing. Taking it opens the bay. Push the rock across the shaft without pausing. Open PEN/ORE while your boulder holds the beetle in its pen. Follow the ore district to the exit behind the occupied enclosure.',
    l.route.split('walk 30 10;')[0]+'quota 3 5 37 23; walk 23 10');
}

function workingFaces(l:LevelDefinition,b:CaveDesign) {
  const m=l.mechanisms!;
  b.rect(3,2,3,7,'X');
  m.gates=m.gates.filter(g=>g.id!=='E1'&&g.id!=='E2');
  for(const lever of m.levers)lever.gates=lever.gates.filter(id=>id!=='E1'&&id!=='E2');
  // The handover empties the western loading bay into the return
  // passage. Close its entrance in the same throw as opening the floor,
  // so neither side of the transfer can bypass P2.
  b.rect(36,5,36,7);
  l.keyCarriers=l.keyCarriers!.filter(k=>k.id==='sun');
  l.passages!.doors=[{id:'sun-lock',seal:'sun',x:32,y:8}];
  b.rect(28,28,35,32,'X').rect(13,30,24,30,' ').set(23,30,'R').set(23,29,'D')
    .set(23,32,' ')
    .set(21,33,'X').rect(22,33,23,33,' ').rect(21,34,22,34,' ').set(23,34,'.').set(22,35,'E');
  // Replace the former moon shooting range with a forked deposit.
  b.rect(28,30,28,33).rect(28,30,33,30).set(33,30,'D').set(30,30,'M')
    .set(36,30,'M').set(36,31,'D');
  m.gates.push({id:'BAY',label:'P1',x:22,y:30,open:true},
    {id:'PARK',label:'P1',x:24,y:31,open:false},{id:'FALL',label:'P1',x:23,y:31,open:false});
  m.levers.find(a=>a.id==='stop1')!.gates.push('BAY','PARK','FALL');
  l.lookouts=[{at:{x:22,y:30},room:{x:16,y:26,width:12,height:11}},
    {at:{x:24,y:33},room:{x:18,y:27,width:11,height:10}},
    {at:{x:38,y:9},room:{x:35,y:6,width:9,height:8}}];
  describe(l,'Unter der Westader trägt ein Fels einen Diamanten. Schiebe ihn vor der Übergabe nach rechts, um den Diamanten mitzunehmen. Beim Wechsel P1 → P2 fällt der Fels rechts in die Tasche oder links vor den Ausgang. Den Hebel erreichst du mit dem Sonnenschlüssel hinter dem ersten Durchbruch. Schließe P2, wenn der zweite Arbeiter in der unteren Runde ist. Liegt der Fels vor dem Ausgang, schiebe ihn von Osten in die tiefe Nische.',
    'A rock supports a diamond below the west seam. Push it right before the handover to collect the diamond. When you switch from P1 to P2 the rock drops into the right pocket or across the exit on the left. The sun key beyond the first breach opens the controls. Shut P2 once the second worker enters the lower loop. If the rock blocks the exit, push it from the east into the deep recess.',
    'harvest 3 8 10 23; clear 25 12; walk 36 8; walk 38 8; walk 38 9; strike sun right; key sun; walk 32 8; use up; harvest 26 4 23 24; walk 48 23; until 43 35 beetle; walk 39 28; use left; quota 26 29 13 7; walk 24 33; move left; wait 2; move down; move left; walk 22 35');
}

export function reviseFour(base:LevelDefinition):LevelDefinition {
  if(Number(base.id)<31||base.id==='36')return base;
  const l=structuredClone(base),b=new CaveDesign(l.width,l.height,l);
  switch(l.id){
    case '31': firstWorker(l);return l;
    case '32': singleArrival(l);return l;
    case '33': stopSupply(l,b);break;
    case '34':
      l.lookouts=[{at:{x:31,y:14},room:{x:22,y:13,width:11,height:10}}];
      break;
    case '35':
      // Only the bottom of the blast pocket reaches the firing gallery.
      b.set(28,12,'X').rect(17,13,28,13);
      describe(l,'R1 soll die Sonne einschließen. Nach der Explosion hat die Bucht zwei Ausgänge. Die Tür führt zu G2, unter der gesprengten Kante beginnt der Zugang zu R2. Wo treffen sich Blau und Lila?',
        'Trap the sun carrier with R1. The blast leaves two ways out. The door leads to G2, the lower lip of the breach leads to R2. Where will blue and purple meet?');
      l.lookouts=[{at:{x:18,y:11},room:{x:15,y:9,width:14,height:10}},{at:{x:22,y:11},room:{x:21,y:9,width:15,height:10}},{at:{x:28,y:14},room:{x:25,y:12,width:11,height:7}}];
      break;
    case '37':
      freight(l,b);
      l.lookouts=[{at:{x:3,y:8},room:{x:2,y:6,width:17,height:8}},{at:{x:11,y:10},room:{x:9,y:8,width:14,height:9}}];
      break;
    case '38': workingFaces(l,b);break;
    case '39':
      describe(l,'Unter jedem der vier Schächte liegt ein eigener Absatz. Öffne ORE vom unteren Gang und lass die vier Adern fallen. Die zwei Schübe oben sind eine freiwillige Übung. Für die Ernte kannst du beide Felsen stehen lassen. A verbindet die Galerien. Hole die ganze Ernte.',
        'Each of the four shafts has a landing below it. Open ORE from the lower gallery and let the veins fall. The two upper pushes are optional practice. You can leave both rocks in place for the harvest. A links the galleries. Bring in the whole harvest.');
      // Cut four shallow collecting pockets below the former flat floor.
      for(const x of [12,18,24,30])b.set(x,25,' ');
      break;
    case '40':
      describe(l,'P liefert einen einzigen Bohrer. Warte auf den Durchbruch und seine weiße Phase. G3 kann den Rückweg des Helfers sperren, wenn du mehr Zeit zum Zielen brauchst. Für die Quote brauchst du seinen Diamanten von R1 und den zweiten aus der Fusion bei R2.',
        'P supplies a single digger. Wait for the breakthrough and its white phase. G3 can block its way back if you need more time to aim. You need both its diamond from R1 and the fusion diamond at R2.');
      l.solution+=' Öffne ein geschlossenes G3 zur Bergung wieder. P/R schaltet den Heimweg frei.';
      l.lookouts=[{at:{x:32,y:14},room:{x:28,y:9,width:14,height:11}},{at:{x:34,y:11},room:{x:32,y:9,width:10,height:11}},{at:{x:36,y:12},room:{x:34,y:9,width:8,height:11}}];
      break;
  }
  l.map=b.map(l.mechanisms);
  return l;
}
