import {CaveDesign} from './cave-design';
import type {LevelDefinition,MechanismDefinition} from './core/types';

function describe(l:LevelDefinition, hint:string, english:string) {
  l.hint = l.solution = hint;
  l.english = {...l.english!,hint:english};
}

function patrol(l:LevelDefinition) {
  const b = new CaveDesign(36,23);
  b.rect(1,1,34,21,'X');
  // Service gallery and shutter. One digging position serves both routes.
  b.rect(3,7,13,7).rect(13,8,13,10).set(3,7,'P');
  b.rect(4,10,12,10,' ').rect(4,11,4,13,' ').rect(10,11,10,13,' ');
  // One earth plug on the short branch; an undug U on the other side.
  b.set(14,10,'.').rect(15,10,32,10,' ').set(21,10,'>').set(25,10,'>');
  b.rect(15,4,32,4,' ').rect(15,5,15,9,' ').rect(32,5,32,9,' ');
  b.rect(13,11,13,16).rect(13,16,30,16).rect(30,11,30,16).set(31,12,'.');
  // A single mouth joins the pocket to the patrolled floor.
  b.rect(26,7,30,7).set(27,8,' ').set(27,9,'.');
  b.set(26,7,'D').set(28,7,'D').set(30,7,'D');
  // Three equal-value deposits spread along the protected outer gallery.
  b.rect(2,7,3,7).rect(2,8,2,20).rect(2,20,24,20);
  b.set(5,20,'D').set(14,20,'D').set(24,20,'D');
  b.set(3,7,'P').set(3,8,'E');
  const m:MechanismDefinition={
    gates:[
      {id:'P',label:'P',x:12,y:10,open:true},
      {id:'DIV',label:'P',x:7,y:10,open:true},
      {id:'N',label:'N',x:27,y:8,open:true},
      {id:'W',label:'W',x:2,y:10,open:false},
      {id:'OUT',label:'OUT',x:13,y:8,open:true}
    ],
    levers:[
      {id:'pen',label:'P/N/W',x:12,y:6,gates:['P','DIV','N','W'],dispensers:[],view:{x:3,y:6,width:13,height:9}},
      {id:'outer',label:'OUT',x:12,y:8,gates:['OUT'],dispensers:[],view:{x:3,y:6,width:13,height:9}},
      {id:'outer-track',label:'OUT',x:14,y:9,gates:['OUT'],dispensers:[]}
    ],dispensers:[]
  };
  l.map=b.map(m); l.width=b.width; l.height=b.height; l.quota=9;
  l.mechanisms=m; l.containment=[{id:'P',x:4,y:10,width:3,height:4,required:1},{id:'P2',x:8,y:10,width:4,height:4,required:1}];
  l.objective='trap';
  l.lookouts=[{at:{x:13,y:10},room:{x:4,y:6,width:27,height:12}},{at:{x:31,y:12},room:{x:24,y:4,width:10,height:14}}];
  l.route='walk 13 10; snap right; walk 12 7; use down; trap P up; harvest 4 19 22 3; walk 3 8';
  describe(l,'Vom Gehege geht es rechts mit einem Durchstich zur Patrouille. Oder grabe unten ein U bis ans andere Ende der Laufbahn. Schließe dabei die Schleuse OUT hinter dir. Beobachte aus der östlichen Nische, wann die Käfer ins U abbiegen. Jetzt kannst du die drei Diamanten oben holen. OUT lässt sich von beiden Seiten bedienen. Schließe sie nach dem Rückzug. Steht in jeder markierten Bucht ein Käfer, trennt P/N/W den Fang, schließt die Diamantnische und öffnet die äußere Ader. Zu früh geschlossen? Zieh noch einmal.',
    'Dig right beside the pen for a short link to the patrol, or carve a U below it to meet the far end. Close OUT behind you on the long trip. Watch from the eastern recess until the beetles turn into your U, then collect the three upper diamonds. OUT has controls on both sides. Shut it after withdrawing. With one beetle in each marked bay, P/N/W separates the captives, seals the diamond pocket and opens the outer seam. Pull again to retry an early closure.');
}

export function reviseTwo(original:LevelDefinition):LevelDefinition {
  if(original.id==='18') return {...original,
    hint:'Hältst du Rechts beim Schieben, gelangt der Fels über den ersten Schacht hinweg. So bleibt die direkte Verbindung frei. Der Außenweg hat dafür eine eigene Diamantader. Welche Funde brauchst du auf dem Heimweg noch?',
    english:{...original.english!,hint:'Hold Right to push the boulder past the first shaft and keep the direct link clear. The outer path has a diamond seam of its own. Which gems will you still need on the way home?'}};
  if (!['11','12','13','15','16','17','19','20'].includes(original.id)) return original;
  const l=structuredClone(original);
  if(l.id==='16') { patrol(l); return l; }
  const b=new CaveDesign(l.width,l.height,l), m=l.mechanisms!;
  if(l.id==='11'){
    l.lookouts=[{at:{x:5,y:8},room:{x:2,y:6,width:9,height:13}}];
    describe(l,'Beobachte am Hebel beide Tore. A öffnet den Ostgang, während B den Ausgang unter der Westkammer schließt. Nach dem Erz im Osten kannst du am selben Hebel den Weg zum Ausgang wieder öffnen.',
      'Watch both gates from the lever. A opens the eastern gallery while B closes the exit beneath the western chamber. After mining in the east, pull the same lever to reopen the way out.');
  }
  if(l.id==='12'){
    b.rect(3,2,30,6,'X').rect(15,7,28,7,'.');
    b.rect(18,3,18,10,' ').rect(22,4,22,10,' ').set(18,3,'v').set(22,10,'^');
    b.rect(14,5,15,7,'.').set(14,6,' '); // protected observation bay before F
    b.set(13,15,'.').rect(20,5,20,6,'.').set(20,5,'D');
    const [f,g]=m.gates;
    f.x=16; f.y=7; g.y=23;
    b.set(34,20,'.').set(34,23,'#');
    m.levers[0]={id:'F-lever',label:'F',x:15,y:5,gates:['F','G'],dispensers:[],view:{x:13,y:2,width:11,height:10}};
    l.route='harvest 2 11 12 13; walk 14 5; use right; walk 15 7; cross right 5; walk 20 5; walk 20 7; cross right 8; quota 21 11 13 13; walk 34 24';
    describe(l,'In der Bucht vor F siehst du beide Patrouillen. Solange F geschlossen ist, kannst du ihre Runden gefahrlos verfolgen. Zwischen den Spuren liegt ein Diamant. Wenn du ihn holst, prüfe die zweite Spur beim Zurückkommen neu.',
      'The bay before F overlooks both patrols. While F is closed you can watch as many circuits as you like. A diamond lies between the tracks. If you take it, check the second track again on your way back.');
  }
  if(l.id==='13'){
    b.set(10,6,'X').set(11,6,'X').rect(9,8,11,8,'.').set(14,10,'X');
    const [join,drop]=m.levers;
    join.x=10;join.y=8;drop.x=11;drop.y=9;
    join.view=drop.view={x:9,y:4,width:9,height:11};
    l.route=l.route.replace('walk 10 7; use up; walk 11 7; strike crystal-crawler up','walk 11 8; use left; strike crystal-crawler down').replace('walk 14 10','walk 14 9');
    describe(l,'An der Kanzel über den beiden Zuführungen liegt A links und S unter dir. Öffne A und bleib stehen. Wenn Blau und Lila zusammenkommen, läuft ein weißer Käfer weiter. Ziehe S, wenn der fallende Fels ihn im gemeinsamen Gang erreichen kann. Das Magazin hat drei Felsen.',
      'At the lookout above the two feeds, A is on your left and S below. Open A and stay there. When blue meets purple, a single white beetle continues down the track. Pull S when a falling rock can intercept it. The magazine holds three rocks.');
  }
  if(l.id==='15'){
    b.rect(3,1,29,1).set(3,2,'.').rect(29,2,29,3,'.');
    m.gates.push({id:'BW',label:'B',x:6,y:1,open:false},{id:'BE',label:'B',x:29,y:2,open:false});
    m.levers.find(a=>a.id==='B-control')!.gates.push('BW','BE');
    l.lookouts=[{at:{x:3,y:3},room:{x:2,y:0,width:13,height:10}}];
    for(const [x,y] of [[5,18],[8,18],[11,18],[14,18]]) b.set(x,y,'.');
    for(const x of [10,14,18,23]) b.set(x,1,'M');
    l.route=l.route.replace('walk 28 3; use up; walk 46 18','walk 28 3; use up; walk 29 1; walk 3 1; walk 3 3; walk 46 18');
    describe(l,'S setzt einen Fels vor das markierte Gehege. Der Käfer muss darin lebendig bleiben. Der erste Schiebefels führt zu A. Hinter A senkst du den zweiten Fels ab und erreichst B. B öffnet beide Enden des oberen Erzgangs bis zum Start und den Weg zu C. Mit C erreichst du den Ausgang.',
      'S drops a rock across the marked pen. Keep its beetle alive. The first push gives access to A. Beyond A, lower the second rock to reach B. B opens both ends of the high ore gallery back to the start as well as the way to C. C gives access to the exit.');
  }
  if(l.id==='17'){
    b.rect(11,14,11,18,'.').rect(11,14,17,14,'.').rect(12,18,16,18,'#');
    b.set(12,14,'M').set(14,14,'M');
    l.lookouts=[{at:{x:14,y:14},room:{x:10,y:10,width:12,height:10}}];
    describe(l,'Die erste Ader steigt bis zum Schachtmund. Direkt über dir liegt der Schiebefels, ein Feld rechts neben der Öffnung. Grabe die Öffnung auf der Hinfahrt frei. Der Hebel im Osten sperrt A und öffnet B. Schiebe den Fels auf der Rückfahrt von rechts in den Schacht. Hast du die Öffnung vergessen, kannst du A wieder öffnen.',
      'The first seam climbs toward the shaft mouth. The push rock is overhead, one cell to the right of the opening. Clear the mouth on your outward trip. The eastern lever shuts A and opens B. Push the rock in from the right on your return. If you forgot the opening, you can reopen A.');
  }
  if(l.id==='19'){
    b.rect(1,1,l.width-2,l.height-2,'X');
    b.rect(3,7,14,7).rect(5,3,5,7).rect(5,3,29,3).rect(29,3,29,7).rect(23,7,29,7);
    b.rect(3,7,3,14).rect(3,14,6,14).rect(6,7,6,14);
    b.rect(13,2,17,2).set(23,4,'.').set(23,5,'.').set(23,6,'.');
    b.rect(8,10,21,10,' ').set(9,10,'>').set(19,10,'l');
    b.set(14,6,'R').rect(14,8,14,9,' ').set(3,7,'P').set(8,6,'E');
    for(const [x,y] of [[4,14],[6,9],[7,7],[13,2],[17,2],[26,3],[29,5],[26,7]]) b.set(x,y,'D');
    for(const [x,y] of [[3,9],[3,12],[6,12],[9,7],[11,7],[7,3],[9,3],[11,3],[15,2],[19,3],[21,3],[23,5],[28,7],[24,7]]) b.set(x,y,'M');
    l.route='harvest 2 8 5 8; walk 10 7; use up; harvest 6 6 6 2; harvest 6 2 16 2; harvest 23 3 8 5; walk 23 7; use down; walk 13 7; strike crystal-crawler right; walk 14 10; walk 8 6';
    describe(l,'Die linke Erzschleife endet bei L. Die oberen Adern führen zur zweiten Freilassung R. Erst mit beiden offenen Toren können Blau und Lila im mittleren Gang zusammenkommen. Am Westende hast du einen Fels für den weißen Käfer. Nach dem Treffer steigst du durch seinen Schacht zum Diamanten. Der Ausgang liegt bei L. Alle festen Funde zusammen zählen 38, die Quote ist 41.',
      'The western ore loop ends at L. The upper seams lead to the second release at R. Both gates must open before blue and purple can meet in the middle gallery. There is one natural rock for the white beetle. After the hit, descend its shaft for the diamond. The exit is by L. Fixed ore totals 38 against a quota of 41.');
  }
  if(l.id==='20'){
    b.rect(21,17,44,31,'X').rect(33,16,42,16);
    b.set(40,13,'D').set(40,14,'X').set(41,16,'D').set(36,16,'D').set(38,16,'M');
    b.set(32,12,'D').set(34,12,'D').set(38,12,'D').set(42,14,'D').set(39,16,'M');
    m.levers[0].view={x:22,y:4,width:12,height:8};
    const home=m.levers.find(a=>a.id==='return')!;home.x=42;home.y=17;
    l.route=l.route.replace('walk 42 28; use up','walk 42 16; use down');
    describe(l,'Vom T/A-Hebel siehst du den Schacht und den Abzweig über dem Landefeld. Triff die Wache und schiebe denselben Fels danach nach rechts. Der Abzweig führt zum kurzen östlichen Erzumlauf. B an dessen unterem Rand öffnet den letzten Gang.',
      'From T/A you can see the shaft and the branch above the landing. Hit the guard, then push the same rock right. The branch leads to a short eastern ore circuit. B on its lower edge opens the final passage.');
  }
  l.map=b.map(m);return l;
}
