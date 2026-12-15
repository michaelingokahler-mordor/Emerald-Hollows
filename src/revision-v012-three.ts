import {CaveDesign, corridor} from './cave-design';
import {CHAPTER_THREE} from './chapter-three';
import type {LevelDefinition, PassageDefinition} from './core/types';

const sunIntro = 'walk 2 3; walk 2 2; walk 4 2; strike key-first right; key key-first';
const ringKey = 'walk 26 29; walk 26 27; walk 23 27; strike key-link left; key key-link';
const patrolKey = 'walk 10 17; strike key-hunt right; key key-hunt';
const moonBelow = 'walk 36 28; walk 36 26; walk 40 26; strike key-exit right; key key-exit';
const lift = 'walk 54 26; use left; walk 54 5';
const frontPush = 'walk 20 20; move right; move right';
const backPush = 'walk 24 15; move down; move down; walk 30 17; walk 30 13; walk 27 13; walk 24 20; move left';
const shaft = 'walk 12 7; snap right; wait 6';
const clearArrival = 'walk 15 9; snap right; wait 4';
const eastOre = 'walk 18 5; walk 24 5; walk 24 12; walk 19 12';
const westernDrifts = 'walk 4 21; walk 9 12';
const acrossA = 'walk 14 7; move left';
const easternDrifts = 'walk 24 3; walk 25 8; walk 21 8; walk 21 15; walk 28 15';
const easternBay = 'walk 28 22; walk 32 22; walk 32 18';
const westernPocket = 'walk 29 17; move right; walk 5 9';
const pocketFromBay = 'walk 31 17; move left; walk 5 9';
const eastSeam = 'walk 4 13; move down; walk 22 6; move up; harvest 13 5 5 5';
const discover = 'walk 16 17; use down; walk 20 17; move right';

// Only named alternatives require the authoring tools. The game uses one route per map.
export const chapterThreeV012Routes: Record<string, Record<string, string>> = {
  '21': {
    main: `${sunIntro}; ${ringKey}; walk 21 15; move left; quota 4 6 36 24; walk 20 14`,
    westFirst: `${sunIntro}; walk 3 6; harvest 4 6 13 17; ${ringKey}; walk 21 15; move left; quota 4 6 36 24; walk 20 14`,
  },
  '22': {
    main: `${westernDrifts}; walk 8 2; walk 12 2; ${acrossA}; ${easternDrifts}; ${westernPocket}; walk 4 7`,
    lowerBank: `${westernDrifts}; ${acrossA}; ${easternDrifts}; ${easternBay}; ${pocketFromBay}; walk 4 7`,
    secondCrossing: `${westernDrifts}; ${acrossA}; ${easternDrifts}; ${westernPocket}; walk 4 8; move up; walk 9 9; move right; ${easternBay}; ${pocketFromBay}; walk 4 7`,
  },
  '23': {
    main: `walk 8 6; snap right; walk 4 4; move right; ${clearArrival}; ${eastOre}; walk 17 8; move left; walk 3 3`,
    longReturn: `walk 8 6; snap right; ${eastOre}; walk 3 3`,
  },
  '25': {
    main: `${eastSeam}; walk 9 3`,
    discovery: `walk 4 13; move down; walk 22 6; move up; ${discover}; harvest 13 5 5 5; walk 9 3`,
  },
  '26': {
    main: `walk 5 11; move right; harvest 14 12 6 1; walk 14 12; move left; walk 5 11; walk 4 8; ${shaft}; walk 14 6`,
    upperFirst: `${shaft}; harvest 3 3 9 2; walk 14 6`,
  },
  '27': {
    main: `${patrolKey}; walk 13 8; walk 22 10; cross right 4; move right; move right; walk 29 11; move down; walk 4 3`,
    outer: `${patrolKey}; walk 22 10; cross right 4; snap right; walk 25 10; walk 25 13; walk 29 13; move up; walk 4 3`,
  },
  '28': {
    main: `harvest 4 3 47 13; walk 27 19; use left; ${moonBelow}; harvest 4 22 49 16; ${lift}`,
    catchUp: `walk 27 19; use left; ${moonBelow}; harvest 4 22 49 16; walk 54 26; use left; walk 54 6; move up; walk 54 26; use left; walk 27 19; use left; harvest 4 3 47 13; walk 27 19; use left; ${lift}`,
  },
  '29': {
    main: `${frontPush}; harvest 4 7 19 10; ${backPush}; quota 25 3 22 33; walk 20 30`,
  },
};

function pair(p: PassageDefinition, id: string, x: number, y: number, endX: number, endY: number) {
  p.portals.push({id:id+'1', pair:id, x, y}, {id:id+'2', pair:id, x:endX, y:endY});
}

function ore(b: CaveDesign, kind: 'D'|'M', ...coordinates: number[]) {
  for (let i=0; i<coordinates.length; i+=2) b.set(coordinates[i], coordinates[i+1], kind);
}

function describe(l: LevelDefinition, de: string, en: string) {
  l.hint = l.solution = de;
  l.english = {...l.english!, hint:en};
}

// Recover the original seam under a removed v0.11 falling-rock work station.
function restoreSeam(l: LevelDefinition, b: CaveDesign, left: number, top: number, right: number, bottom: number) {
  const old = CHAPTER_THREE.find(cave => cave.id === l.id)!;
  for (let y=top; y<=bottom; y++) for (let x=left; x<=right; x++) {
    const tile = old.map[y][x];
    b.set(x, y, tile === '#' ? 'X' : tile);
  }
}

export function reviseThree(original: LevelDefinition): LevelDefinition {
  if (original.id < '21' || original.id > '30' || original.id === '24') return original;
  const l = structuredClone(original);
  let b = new CaveDesign(l.width, l.height, l);
  const p = l.passages!, m = l.mechanisms!;
  function newGalleries(width: number, height: number) {
    l.width=width;
    l.height=height;
    l.keyCarriers=[];
    p.keys=[]; p.doors=[]; p.portals=[]; delete p.views; delete p.secret;
    m.gates=[]; m.levers=[]; m.dispensers=[];
    return new CaveDesign(width,height);
  }
  switch (l.id) {
  case '21':
    restoreSeam(l,b,9,1,16,5);
    l.keyCarriers=l.keyCarriers!.filter(k=>k.id!=='key-second');
    p.doors=p.doors.filter(d=>d.id!=='door-second');
    b.set(3,2,'.').set(20,14,'E').rect(3,4,3,6);
    p.doors.push({id:'door-west',seal:'sun',x:3,y:5});
    l.lookouts=[{at:{x:3,y:3},room:{x:1,y:1,width:10,height:7}}];
    l.lookouts.push({at:{x:21,y:15},room:{x:15,y:12,width:12,height:7}});
    describe(l,'Zwei Eingänge in den Ring, aber nur eine Sonne am Start. Unten beginnt die Westader, rechts liegt der Zugang zum Ostarm. Schau dir vor dem zweiten Aufschließen die Nische über der Ringmitte an.',
      'Two entrances to the ring, but only one sun at the start. Go down for the western vein or right for the eastern arm. Before using the second key, check the alcove above the centre of the ring.');
    break;
  case '22':
    b=newGalleries(36,25);
    corridor(b,4,4,4,2,15,2,15,7,13,7);
    corridor(b,4,4,2,4,2,21,13,21,13,16,9,16,9,12);
    corridor(b,13,16,16,16,16,7,15,7);
    corridor(b,4,7,4,9,10,9);
    corridor(b,21,3,25,3,25,8,21,8,21,15,29,15,29,17,30,17);
    corridor(b,28,15,28,22,32,22,32,17,30,17);
    b.set(4,4,'P').set(4,7,'E');
    l.lookouts=[{at:{x:4,y:4},room:{x:1,y:2,width:11,height:9}},{at:{x:28,y:15},room:{x:26,y:14,width:9,height:10}}];
    pair(p,'A',13,7,21,3); pair(p,'B',30,17,10,9);
    ore(b,'D',4,21,9,12,22,8,23,15,5,9);
    ore(b,'M',2,13,25,5,21,12,8,2,12,2,29,22,32,19);
    l.quota=20;
    describe(l,'Hinter der Stahlwand beim Start liegt ein Diamant am Ausgang. Hole die beiden Diamanten der Weststollen. Nimmst du auch das grüne Paar am oberen Zubringer zu A mit, kannst du am Ostufer die Südbucht auslassen. B setzt dich auf der anderen Seite der Startwand ab. Fehlt dir noch Erz, bringt B dich zur Bucht zurück.',
      'A diamond lies beside the exit across the steel wall near the start. Retrieve both diamonds in the western drifts. Take the two emeralds on the upper approach to A and you can skip the southern cove on the east bank. B lands behind the starting wall. If you are short of ore, take B back to the cove.');
    break;
  case '23':
    b=newGalleries(28,16);
    corridor(b,3,3,3,4,5,4); corridor(b,3,4,3,6,9,6); corridor(b,4,4,4,3,6,3);
    corridor(b,9,6,11,6,11,9,15,9);
    corridor(b,11,6,11,3,21,3,21,5,24,5,24,12,19,12,19,8,17,8,16,8);
    b.set(11,4,'#'); corridor(b,14,9,14,3);
    corridor(b,18,5,21,5);
    b.set(3,4,'P').set(3,3,'E').set(9,6,'D');
    b.set(16,8,'R').set(16,9,'.').rect(16,10,16,12,' ');
    pair(p,'D',5,4,9,6); pair(p,'A',6,3,16,8);
    // The operator can inspect the blocked arrival from the outbound gallery above.
    p.views=[{x:10,y:2,width:11,height:12}];
    l.lookouts=[{at:{x:14,y:9},room:{x:11,y:3,width:10,height:11}},{at:{x:15,y:9},room:{x:13,y:6,width:8,height:8}}];
    ore(b,'D',18,5,24,12,19,12); ore(b,'M',23,5,22,12);
    l.quota=12;
    describe(l,'Der Diamant auf D blockiert die erste Ankunft. Über dem langen Gang siehst du den Fels auf A. Räume seine Stütze aus der linken Nische oder merke dir den langen Rückweg. Mit freier Ankunft kannst du aus der Ostader direkt nach Hause.',
      'A diamond on D blocks the first arrival. From the long gallery you can see the boulder on A. Dig its support from the left alcove or remember the long way home. Clearing the arrival lets you return straight from the eastern seam.');
    break;
  case '25':
    b=newGalleries(28,20);
    corridor(b,9,3,9,8,11,8,11,11,4,11,4,14);
    corridor(b,20,14,23,14,23,11,17,11,17,9,22,9,22,5);
    corridor(b,15,6,13,6,13,8,15,8,15,5,17,5);
    corridor(b,15,8,15,17,20,17);
    b.set(15,4,'.');
    pair(p,'A',4,14,20,14); pair(p,'B',22,5,15,4);
    b.set(9,5,'P').set(9,3,'E').set(21,17,'#');
    m.gates=[{id:'DW',label:'DW',x:18,y:17,open:false}];
    m.levers=[{id:'DW-switch',label:'DW',x:16,y:18,gates:['DW'],dispensers:[]}];
    p.secret={x:21,y:17,branch:'twisted-dwarves',available:false};
    p.views=[{x:8,y:4,width:12,height:8}];
    l.lookouts=[{at:{x:9,y:5},room:{x:8,y:3,width:11,height:8}},{at:{x:17,y:9},room:{x:11,y:3,width:13,height:10}},
      {at:{x:20,y:17},room:{x:13,y:3,width:11,height:16}}];
    ore(b,'D',13,6,13,8,17,5); ore(b,'M',10,8,7,11,19,11,21,9);
    l.quota=10;
    describe(l,'Die helle Ostader liegt hinter der Stahlwand neben dem Start. Nach A siehst du sie von ihrer Südseite wieder. B führt in die Ader. Aus dem Vorzimmer hinter DW siehst du beide Enden von B und die Rückseite der Ader. Der Zwergeneingang bleibt versiegelt. Mit der Beute geht es durch B und A nach Hause.',
      'The bright eastern seam lies behind steel beside the start. After A you see it again from the south. B leads into the seam. The room beyond DW overlooks both ends of B and the back of the seam. The dwarf entrance remains sealed. Carry the ore home through B and A.');
    break;
  case '26':
    b=newGalleries(23,17);
    corridor(b,4,8,4,11,6,11);
    corridor(b,4,8,11,8,11,7,12,7); corridor(b,11,7,11,6,14,6);
    corridor(b,4,8,3,8,3,3,10,3,10,4,7,4);
    b.set(4,8,'P').set(14,6,'E').set(13,6,'R').set(13,7,'.').rect(13,8,13,12,' ');
    corridor(b,13,12,19,12);
    pair(p,'A',6,11,13,12);
    p.views=[{x:10,y:5,width:10,height:9}];
    l.lookouts=[{at:{x:12,y:7},room:{x:10,y:5,width:11,height:9}}];
    ore(b,'D',16,12,19,12,5,3); ore(b,'M',8,3,8,4,10,4);
    l.quota=6;
    describe(l,'Schau von der Stütze bis zur Ankunft von A. Vor dem Fall erreichst du durch A zwei Diamanten. Der Fels gibt den Ausgang frei und landet auf der Portaltür. Bleibt die Tasche verschüttet, findest du Ersatz im oberen Bogen.',
      'Look down from the support to the arrival at A. Before the fall, A reaches two diamonds. The boulder clears the exit and lands on the portal. If the pocket is buried, the upper bend holds enough replacement ore.');
    break;
  case '27':
    b=newGalleries(36,22);
    // Keep the carrier below the approach. Only the sun door opens onto
    // the patrol, and a single rock can cut the direct path to A.
    corridor(b,8,19,8,17,11,17);
    b.set(11,16,'R').set(11,18,' ').rect(9,19,13,19,' ');
    corridor(b,10,17,10,10,22,10);
    corridor(b,13,10,13,8);
    b.set(10,10,'P').set(13,9,'M').set(13,8,'M');
    l.keyCarriers=[{id:'key-hunt',seal:'sun',x:10,y:19,direction:'right'}];
    p.doors=[{id:'door-hunt',seal:'sun',x:23,y:10}];
    b.set(23,10,'.').rect(24,4,33,4,' ').rect(24,15,33,15,' ')
      .rect(24,4,24,15,' ').rect(33,4,33,15,' ').set(24,4,'>');
    corridor(b,25,10,29,10,29,13,25,13,25,10);
    b.set(26,10,'D').set(27,10,'D').set(27,9,'R')
      .set(27,13,'D').set(28,13,'M').set(25,14,'.');
    b.rect(4,3,7,3,'.').set(4,3,'E').set(7,3,' ').set(29,12,' ');
    pair(p,'A',29,12,7,3);
    p.views=[{x:21,y:6,width:13,height:11}];
    l.lookouts=[{at:{x:22,y:10},room:p.views[0]},{at:{x:26,y:10},room:p.views[0]}];
    l.quota=8;
    describe(l,'Die Sonnentür öffnet den Laufweg der Wache zu deinem Stollen. Zwei Smaragde im Nordwesten und die beiden Diamanten rechts der Tür reichen. Unter dem Fels zählt der Griff. Tritt auf den zweiten Diamanten und geh nach rechts weiter, dann fällt der Fels hinter dir. Nach einem Seitengriff oder bei fehlender Beute führt die untere Bucht an die Rückseite von A.',
      'The sun door opens your tunnel to the patrol. Two northwestern emeralds and the two diamonds beyond the door are enough. Step onto the second diamond and keep going right to drop the rock behind you. If you grab it from the side or need more ore, the lower bay leads to the back of A.');
    break;
  case '28':
    restoreSeam(l,b,8,6,16,12);
    l.keyCarriers=l.keyCarriers!.filter(k=>k.seal==='moon');
    p.doors=[{id:'door-exit',seal:'moon',x:54,y:19}];
    b.set(15,1,'X').set(15,2,'X');
    b.rect(52,28,54,28,'.').rect(54,5,54,28,'.').set(54,5,'E');
    m.gates.push({id:'L-back',label:'L',x:53,y:28,open:false},{id:'U-back',label:'U',x:54,y:23,open:true});
    m.levers[0].gates.push('L-back','U-back');
    m.levers.push({id:'lift',label:'U/L',x:53,y:26,gates:[...m.levers[0].gates],dispensers:[]});
    ore(b,'D',10,10,13,10);
    describe(l,'Sammle im oberen Revier, solange U offen ist. Schalte am ersten Hebel auf L und hole den Mondschlüssel vom unteren Träger. Der zweite Hebel am östlichen Aufstieg öffnet U zum Ausgang und schließt L hinter dir. Fehlendes Erz kannst du mit weiteren Schaltungen nachholen.',
      'Collect in the upper district while U is open. Set the first lever to L and win the moon key from the lower carrier. The second lever at the eastern ascent opens U to the exit and closes L behind you. You can switch back for missed ore.');
    break;
  case '29':
    restoreSeam(l,b,7,7,15,13); restoreSeam(l,b,32,14,40,19);
    l.keyCarriers=[]; p.doors=[];
    b.set(4,28,'.').set(19,30,'X').set(20,30,'E');
    // The parking cell itself must eventually be empty for the reverse push. The far approach
    // therefore drops a second stone onto A before the player can empty that cell and backtrack.
    b.set(28,18,'X').set(28,19,'X').rect(28,17,30,17,'.').rect(30,13,30,17,'.')
      .rect(26,13,30,13,'.').rect(26,13,26,20,'.').set(28,12,'R').rect(28,14,28,16,' ').set(28,17,' ');
    p.views=[{x:22,y:11,width:10,height:11}];
    l.lookouts=[{at:{x:28,y:17},room:{x:23,y:11,width:9,height:11}}];
    ore(b,'D',8,11,34,18);
    describe(l,'Zwei Schübe nach rechts öffnen den oberen Zugang zu A. Die Parkzelle stoppt den nächsten Schub. Auf der Gegenseite führt der Gang über A. Beim Durchgraben fällt dort ein zweiter Stein auf die Ankunft. Schiebe den ersten Fels nach links zurück. Unter ihm zweigen Erz und Heimstollen ab.',
      'Two pushes to the right uncover the upper approach to A. The filled parking cell stops the next push. The far gallery passes over A. Digging across it drops a second rock on the arrival. Push the original boulder back to the left. The ore and home galleries branch off underneath.');
    break;
  case '30':
    b.set(42,24,'X').rect(40,16,40,25,'.').rect(40,25,42,25,'.');
    m.gates.find(g=>g.id==='R')!.x=40;
    m.gates.find(g=>g.id==='R')!.y=18;
    p.views=[{x:36,y:9,width:8,height:11}];
    l.lookouts=[{at:{x:39,y:11},room:p.views[0]},{at:{x:42,y:11},room:p.views[0]},{at:{x:42,y:16},room:p.views[0]}];
    l.route=l.route.replace('walk 42 25','walk 40 17; walk 40 25; walk 42 25');
    describe(l,'Am östlichen Rand der Kernader siehst du den Fels über A und den Eingang zu R. Solange die Stütze steht, kannst du über A zurückkehren. Die Sonne öffnet die Hebelnische für R, der Mond den Ausgang. Der erste Abbau unter dem Felsen versperrt A. Aus dem Kern führt dann nur R in den bewachten Heimstollen.',
      'At the eastern rim of the core you can see the boulder over A and the entrance to R. While the support stands, A can take you back. The sun opens the R lever alcove and the moon opens the exit. Mining beneath the boulder blocks A. R then leads out through the guarded home gallery.');
    break;
  }
  if (chapterThreeV012Routes[l.id]) l.route=chapterThreeV012Routes[l.id].main;
  // Portal floors must accept arrivals. The two occupied demonstrations are intentional.
  for(const portal of p.portals) if(b.rows[portal.y][portal.x]==='.') b.set(portal.x,portal.y,' ');
  for(const row of b.rows) for(let x=0;x<row.length;x++) if(row[x]==='#')row[x]='X';
  if(p.secret)b.set(p.secret.x,p.secret.y,'#');
  l.map=b.map(m);
  return l;
}
