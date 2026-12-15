import {CaveDesign} from './cave-design';
import type {LevelDefinition} from './core/types';

function describe(level:LevelDefinition, de:string, en:string, route:string) {
  level.hint=de;
  level.solution=de;
  level.english={...level.english!,hint:en};
  level.route=route;
}

function workerReturn(level:LevelDefinition, b:CaveDesign) {
  // The return has one entrance, through FOOD and the predator chamber.
  b.set(41,4,'.').set(11,20,'E');
  b.rect(17,15,17,16,' ');
  describe(level,
    'G1 lässt den Bernsteinkäfer bohren. Hinter dem Durchbruch liegen die beiden Ostadern. G2 verbindet den Bohrstollen mit der Spinnenkammer. In ihrer Westwand liegt dein Ausgang. Du kannst die Kammer nach dem Durchbruch gleich räumen oder erst Erz holen und sie auf dem Rückweg öffnen.',
    'G1 releases the amber worker. The two eastern veins lie beyond its drilling face. G2 links the drill tunnel to the spider chamber. Your exit is in its west wall. After the breakthrough, clear the chamber immediately or mine the ore first and open it on your way home.',
    'walk 6 9; walk 9 11; use down; clear 24 14; walk 24 14; walk 29 17; harvest 27 19 14 7; walk 30 14; equip; snap left; walk 30 19; cool; equip; walk 30 13; equip; snap right; walk 30 19; cool; equip; harvest 31 8 9 6; walk 16 13; use up; walk 17 17; equip; snap down; walk 17 16; cool; equip; walk 11 20');
}

function carrierShutter(level:LevelDefinition, b:CaveDesign) {
  level.mechanisms!.gates.push({id:'LANE',label:'G1',x:28,y:11,open:false});
  level.mechanisms!.levers.push({id:'G1',label:'G1',x:24,y:8,gates:['LANE'],dispensers:[]});
  // The spider waits in a one-cell blind end. Only G1 opens onto the patrol.
  level.silk!.spiders[0]={x:29,y:11,direction:'left'};
  b.set(30,11,'X').set(29,12,'X');
  level.silk!.webs=level.silk!.webs.filter(p=>
    !(p.y===11 && (p.x===28 || p.x===30)) && !(p.x===29 && p.y===12));
  b.rect(23,7,23,9).rect(26,7,26,10).set(31,10,'.');
  describe(level,
    'G1 hält die Spinne von der goldenen Bahn fern. Lass den Fels auf den Käfer fallen oder öffne G1 und überlasse ihr die Jagd. Auch aus einem verbrannten oder geschlüpften Kokon lässt sich der Sonnenschlüssel bergen. Das Portal führt zur zweiten Arbeitsbühne. Hinter der Sonnentür liegen die große Ader und der Ausgang.',
    'G1 keeps the spider off the gold beetle’s track. Drop a rock on the carrier or open G1 and let the spider hunt. You can also recover the sun key from a burnt or hatched cocoon. The portal leads to the second work platform. The main vein and exit lie beyond the sun door.',
    'walk 7 6; strike crystal-crawler right; walk 10 10; walk 30 7; walk 23 7; walk 23 9; walk 24 9; strike sun-46 right; key sun-46; harvest 19 24 8 5; walk 31 10; walk 30 15; walk 38 22; harvest 33 22 11 7; walk 45 4');
}

function fireIslands(level:LevelDefinition,b:CaveDesign) {
  const m=level.mechanisms!;
  b.set(32,15,'X');
  m.levers.find(l=>l.id==='G2')!.x=26;
  b.set(49,4,'X').rect(17,3,22,3,' ').set(20,3,'E');
  for(const [id,label,x] of [['WEST','G1',18],['EAST-EXIT','G2',22]] as const) {
    m.gates.push({id,label,x,y:3,open:false});
    m.levers.find(l=>l.id===label)!.gates.push(id);
  }
  // A return pocket on the west side of the exit gate, outside the fire bridge.
  b.rect(15,2,17,2).set(15,2,'D').set(16,2,'D').set(15,3,'.').set(16,3,'.');
  // Join the northern fuse to the lower fork. G2 cuts both southern branches;
  // G3 cuts just the purple beetle's island west of the fork.
  b.set(15,6,'.').set(15,5,'M');
  // Keep the ore on earth above the new fuse so falling gems cannot sever it
  // before the miner even reaches a switch.
  b.set(40,25,'.').set(40,24,'M').set(43,28,'.').set(43,27,'D');
  b.rect(9,7,22,7,' ').rect(31,12,31,26,' ').rect(25,26,42,26,' ').rect(42,27,42,29,' ');
  b.rect(42,29,47,29,' ');
  // The purple patrol starts away from both southern spiders. The short G3
  // bridge is its only initially webbed approach from the southeast.
  level.silk!.spiders[2]={x:47,y:29,direction:'left'};
  const webs=level.silk!.webs;
  const bridges=[
    ...Array.from({length:14},(_,i)=>[9+i,7]),
    ...Array.from({length:15},(_,i)=>[31,12+i]),
    ...Array.from({length:18},(_,i)=>[25+i,26]),
    ...Array.from({length:3},(_,i)=>[42,27+i]),
    ...Array.from({length:6},(_,i)=>[42+i,29]),
  ];
  for(const [x,y] of bridges) {
    if(!webs.some(p=>p.x===x && p.y===y))webs.push({x,y});
  }
  describe(level,
    'Der Ausgang liegt zwischen den Nordinseln. Über dem Westzugang liegen zwei Diamanten. G1 öffnet diesen Zugang und trennt die Fäden der Westader. G2 öffnet den östlichen Zugang und trennt die Südinseln vom Nordbrand. G3 schützt auf Wunsch allein das südwestliche Käfernetz. Schalte am Mittelgang und zünde vom freien Rand.',
    'The exit lies between the northern islands. Two diamonds lie above the western approach. G1 opens that entrance and cuts the threads to the west vein. G2 opens the eastern entrance and cuts the southern islands off from a northern fire. G3 can protect just the southwestern beetle web. Set the switches from the middle passage and light the web from its edge.',
    'walk 8 5; harvest 5 3 12 8; walk 19 16; use up; walk 29 16; equip; snap up; walk 27 16; cool; equip; walk 41 22; harvest 36 22 12 8; harvest 23 3 14 9; walk 15 2; walk 20 3');
}

export function reviseSilkMiddle(base:LevelDefinition):LevelDefinition {
  if(!['45','46','47'].includes(base.id))return base;
  const level=structuredClone(base);
  const map=new CaveDesign(level.width,level.height,level);
  if(level.id==='45')workerReturn(level,map);
  if(level.id==='46')carrierShutter(level,map);
  if(level.id==='47')fireIslands(level,map);
  level.map=map.map(level.mechanisms);
  return level;
}
