import {CaveDesign} from './cave-design';
import type {LevelDefinition} from './core/types';

function haulage(level:LevelDefinition, map:CaveDesign) {
  const devices=level.mechanisms!;
  level.mining!.pits[0].interval=45;
  const returnLever=devices.levers.find(lever=>lever.id==='G2')!;
  returnLever.gates.push('CROSSCUT','DELIVERY');
  devices.gates.push(
    {id:'CROSSCUT',label:'G2',x:32,y:13,open:true},
    {id:'DELIVERY',label:'G2',x:5,y:7,open:false},
  );
  // The starting station has an independent exit alcove. Leave the pit lever
  // reachable from the start around the outside of its sealed delivery gate.
  map.set(5,7,'#').set(5,6,'E').set(4,6,'X').set(6,6,'X');
  map.rect(3,8,7,8).set(53,4,'X').rect(53,5,53,10,'X');
  map.rect(3,22,6,22).rect(6,22,6,25).rect(6,25,10,25);
  map.set(5,22,'D').set(9,25,'D').set(51,27,'.');
  level.hint='P1 liefert höchstens drei Arbeiter. Stoppe nach dem ersten oder hole während des Bohrens die zwei Diamanten im Westlager. Hinter dem Durchbruch liegt G2. Er schließt den Bohrstollen und öffnet die Rückgabe am Start sowie den äußeren Fördergang. Vom Südabbau führt ein Seitenstich direkt dorthin.';
  level.english!.hint='P1 supplies up to three workers. Stop after the first or fetch the two diamonds in the western store while drilling continues. Beyond the breach, G2 closes the drill tunnel and opens both the delivery gate at the start and the outer haulage track. A side passage links the southern mine directly to that track.';
  level.route=level.route.replace('harvest 35 19','walk 36 17; use right; harvest 35 19').replace('walk 53 4','walk 52 27; walk 18 31; walk 5 6');
}

function moonNursery(level:LevelDefinition, map:CaveDesign) {
  const devices=level.mechanisms!;
  devices.gates.push({id:'NURSERY',label:'F2',x:56,y:21,open:false});
  devices.levers.push({id:'F2',label:'F2',x:49,y:19,gates:['NURSERY'],dispensers:[]});
  map.rect(56,19,58,20,' ').set(56,22,' ');
  // One ordinary beetle remains. A blue-purple fusion would create a second
  // white beetle and invalidate the ore ceiling for this hunt.
  map.set(47,21,'.').set(43,30,' ');
  const silk=level.silk!;
  const guard=silk.spiders.find(spider=>spider.x===54&&spider.y===31)!;
  Object.assign(guard,{x:57,y:20,direction:'left'});
  for(let x=47;x<=56;x++)silk.webs.push({x,y:22});
  for(let x=56;x<=58;x++)for(let y=19;y<=20;y++)silk.webs.push({x,y});
  level.hint='Die Sonnentür erschließt das zweite Revier. Für die Quote brauchst du auch Spinnenrubine. An der Mondwache hast du zwei Möglichkeiten. Wirf den Fels ab oder öffne F2 von der Nische aus und lass die Spinne an die goldene Wache. Während der Kokon reift, kannst du im Norden sammeln. Die Fackel hilft bei der Rückkehr zur Schlüsselbahn.';
  level.english!.hint='The sun door opens the second district. You also need spider rubies to meet the quota. At the moon guard, drop the rock or open F2 from the alcove to let the spider reach the golden beetle. You can mine the northern district while the cocoon matures. The torch helps clear the key lane on your return.';
}

function barrierReturn(level:LevelDefinition,map:CaveDesign) {
  // The exit-side portal stands between steel and the moon door. Its partner
  // has exactly one approach, occupied by the rock until the support is taken.
  map.rect(3,5,4,5,'X').set(5,5,' ');
  map.rect(33,27,34,28,'X').rect(35,26,36,26,'X').set(36,27,'X').set(36,28,'X');
  map.set(35,27,' ').set(34,29,' ').rect(34,30,35,30,'X');
  const cut=level.mechanisms!.gates.find(gate=>gate.id==='PIT-CUT')!;
  cut.x=24;
  const devices=level.mechanisms!;
  devices.gates.push({id:'PIT-ENTRY',label:'G2',x:14,y:27,open:false});
  devices.levers.find(lever=>lever.id==='G2')!.gates.push('PIT-ENTRY');
  level.passages!.portals.push({id:'Ba',pair:'B',x:35,y:27},{id:'Bb',pair:'B',x:5,y:5});
  const approach={x:33,y:26,width:7,height:6};
  level.lookouts=[
    {at:{x:36,y:29},room:approach},
    {at:{x:35,y:29},room:approach},
    {at:{x:5,y:5},room:{x:3,y:3,width:6,height:5}},
  ];
  level.hint='G1 lässt den ersten Arbeiter bohren. Du kannst auch P1 im Süden einsetzen. Dort öffnet G2 deinen Nachstieg und das Spinnengehege zugleich. Hinter der Sonnenwache liegt die Hauptader. B führt heim zur Mondtür, doch ein Fels versperrt den einzigen Zugang. Hol seinen grünen Stützkristall von rechts, früh oder erst mit dem Mondschlüssel. Schieb den gefallenen Fels nach links in die Nische und steig zu B auf.';
  level.english!.hint='G1 releases the first worker. You can also use P1 in the south. There G2 opens both your way down and the spider pen. The main vein lies beyond the sun guard. B leads home to the moon door, but a rock blocks the only approach. Take its green support crystal from the right, either early or after fetching the moon key. Push the fallen rock left into the recess and climb to B.';
  // Let the spider pass the junction. G3 can stay in its initial position.
  level.route=level.route.replace('walk 35 23; use left; ','walk 35 23; wait 2; ').replace('key moon-50; walk 6 4','key moon-50; walk 36 29; snap left; wait 1; move left; walk 6 4');
}

export function reviseSilkEnd(base:LevelDefinition):LevelDefinition {
  if(!['48','49','50'].includes(base.id))return base;
  const level=structuredClone(base);
  const map=new CaveDesign(level.width,level.height,level);
  if(level.id==='48')haulage(level,map);
  if(level.id==='49'){
    moonNursery(level,map);
    level.route=level.route.replace('walk 39 16; use up; ','');
  }
  if(level.id==='50')barrierReturn(level,map);
  level.solution=level.hint;
  level.map=map.map(level.mechanisms);
  return level;
}
