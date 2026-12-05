import {CaveDesign} from './cave-design';
import type {LevelDefinition, LeverDefinition} from './core/types';

const lever=(id:string,x:number,y:number,gates:string[]=[]):LeverDefinition=>({id,label:id,x,y,gates,dispensers:[]});
function define(map:CaveDesign, data:Omit<LevelDefinition,'width'|'height'|'map'|'difficulty'|'solution'|'rulesVersion'|'timeSeconds'>):LevelDefinition {
  return {...data,width:map.width,height:map.height,map:map.map(data.mechanisms),difficulty:3,
    solution:data.hint,rulesVersion:'emerald-hollows/8',timeSeconds:600};
}

// The two faces of H1 belong to disjoint islands. The rescue rock sits in
// front of a vertical turn; pushing it onto the sump clears the turn.
const portal=new CaveDesign(41,21);
portal.rect(3,8,10,8,' ').set(4,8,'P').set(10,8,' ')
  .rect(3,7,9,7,'.').set(9,6,'.').set(10,7,':').set(10,6,'M').set(10,5,'R').set(10,4,'D')
  .rect(3,9,3,13,'.').rect(3,13,13,13,'.').rect(13,8,13,13,'.')
  .rect(11,8,13,8,' ').set(9,9,' ')
  .rect(4,5,4,7,'.').rect(4,5,7,5,'.').rect(7,3,7,5,'.')
  .rect(7,3,16,3,' ').set(13,3,'R').set(14,4,'.').set(15,4,' ')
  .rect(14,4,14,5,'.').rect(14,5,17,5,' ').set(15,6,' ')
  .set(11,5,' ')
  .rect(22,9,38,9,' ').set(38,9,'E')
  .rect(27,5,27,8,'.').rect(19,5,27,5,' ')
  .rect(26,3,26,5,'.').rect(22,3,26,3,'.')
  .set(21,1,'D').set(21,2,'R').set(21,3,'M').set(21,4,':')
  .set(19,5,'D').set(20,6,'.')
  .rect(28,10,28,16,'.').rect(28,16,36,16,'.').rect(36,12,36,16,'.')
  .rect(29,12,36,12,'.').rect(33,14,36,14,'.')
  .set(30,12,'~').set(31,12,'~').set(29,12,'.').set(30,11,'D').set(29,13,'#').rect(31,17,33,17,'.')
  .set(32,12,'D').set(32,13,'M').set(32,14,'.').set(32,15,' ').set(32,16,'!')
  .set(34,8,'D').set(34,9,'#').rect(33,10,36,10,'.').set(33,9,' ').set(35,9,' ');
const switchFar='walk 19 5; use left';
const support='walk 9 6; snap right; until 10 6 diamond; move right; walk 11 5; use right';
const restore='until 10 8 rock; walk 11 8; move left';
const finishPortal='walk 33 9; walk 33 8; snap right; walk 38 9';
portal.set(33,8,'.').set(25,8,'R').set(25,9,'.').set(25,10,' ').set(25,11,' ').set(24,10,'.').set(24,11,'.');
const highCrown='walk 22 3; snap left; until 21 3 diamond; snap left';
const prepPortal='walk 9 8; move right; walk 24 9; strike BRANCH right; walk 24 11; snap right; key BRANCH; walk 27 7; walk 20 5; snap down; '+highCrown+'; until 21 5 rock; walk 22 5; move left; until 20 6 rock; '+switchFar+'; walk 23 9; move left';
const recoverPortal='walk 12 3; move right; move right; until 15 6 rock; walk 14 5; walk 17 5; use right';
const lowVein='walk 24 9; strike BRANCH right; walk 24 11; snap right; key BRANCH; walk 28 11; walk 28 15; use left; walk 33 14; snap left; snap left; snap left; clear 30 12; walk 29 12; snap right';
const c58=define(portal,{
  id:'58',name:'Das verschüttete Portal',subtitle:'Zwei Schiebeseiten an einem Landepunkt.',
  hint:'Der grüne Tragstein hält den Fels über A. Reise zuerst durch A und öffne mit dem Sonnenschlüssel des eingeklemmten Käfers den oberen Stollen. Räume dort die Felsgrube, bevor du den Tragstein der Krone abbaust, und schalte H1 von Osten. Im unteren Stollen liegen stattdessen eine geflutete Tasche und ein Zwillingsfund auf einer Erdstütze. Ein Sonnenschlüssel reicht für einen Stollen. Kehre zurück, löse den Tragstein und birg den nachrutschenden Diamanten. Betätige R1 in der frei werdenden Nische. Der untere Gang führt hinter den verschütteten Landepunkt. Fällt der Fels zu früh, schiebe im oberen Stollen den zweiten Fels über den Sumpf. Unter der freigewordenen Kurve erreichst du die andere Seite von H1.',
  english:{name:'The Buried Portal',subtitle:'Two pushing faces at one landing.',hint:'The green sill holds the rock above A. Cross first. Crush the caged key beetle and use its sun key for the upper gallery. Excavate its sump before taking the crown sill, then switch H1 from the east. The other sun door leads to a flooded pocket and a twin deposit on an earth pillar. You have one sun key. Return, take the sill and recover the falling diamond. Operate R1 behind its old seat. The lower gallery reaches the back of the blocked landing. If it collapses early, push the second rock over the sump in the high tunnel. Turn down behind it to reach the other face of H1.'},
  hydrology:{sluice:'S1'},mechanisms:{levers:[lever('R1',12,5,['EXIT']),lever('S1',27,15),lever('H1',18,5,['BACK'])],gates:[{id:'EXIT',label:'R1',x:37,y:9,open:false},{id:'BACK',label:'H1',x:13,y:11,open:false}],dispensers:[]},
  keyCarriers:[{id:'BRANCH',seal:'sun',x:25,y:11,direction:'up'}],passages:{keys:[],doors:[{id:'CROWN',seal:'sun',x:27,y:8},{id:'SUMP',seal:'sun',x:28,y:10}],portals:[{id:'A1',pair:'A',x:10,y:8},{id:'A2',pair:'A',x:22,y:9}]},
  lookouts:[{at:{x:9,y:6},room:{x:6,y:3,width:9,height:8}},{at:{x:22,y:3},room:{x:18,y:1,width:10,height:7}},{at:{x:12,y:3},room:{x:6,y:2,width:13,height:6}}],quota:14,parTicks:160,route:prepPortal+'; '+support+'; '+restore+'; '+finishPortal,
});
const portalDetour=support+'; '+recoverPortal+'; '+restore+'; '+lowVein+'; '+finishPortal;

const ribs=new CaveDesign(29,16);
// Each pillar carries a pair in the upper seam over one gem in the lower
// seam. An intact earth cheek prevents a roll into the acid beside the nose.
ribs.rect(3,3,14,3,'.').rect(3,3,3,12,'.').rect(3,12,25,12,'.')
  .rect(25,6,25,12,'.').rect(4,6,24,6,'.')
  .rect(4,9,24,9,'.').set(3,9,'P').set(25,11,'E')
  .rect(15,2,25,2,'.').rect(25,2,25,5,'.').rect(13,2,15,2,'.')
  .set(13,3,'.');
for(const [x,a,b,c] of [[7,'D','M','M'],[9,'D','D','M'],[20,'M','D','D']] as const){
  ribs.set(x,4,a).set(x,5,b).set(x,6,'.').set(x,7,' ').set(x,8,' ').set(x,9,c)
    .set(x-1,8,'!').set(x-1,9,'.').set(x+1,8,'.').set(x+1,9,'.');
}
const crown=(x:number)=>'walk '+x+' 3; snap down; move down; snap down; move up';
ribs.set(22,8,'.').set(16,6,'#').set(16,9,'#').rect(24,9,24,12,'.').set(8,3,'#').set(8,8,'!').set(20,3,'R').set(19,3,'#').set(21,3,'#');
const takeWest=crown(7), takeCenter=crown(9);
const lowerEast='walk 21 9; snap up; walk 25 9; walk 21 6; snap left; walk 25 6; walk 25 9; walk 22 9; walk 22 8; snap left; harvest 19 7 4 3';
const westFoot='walk 6 9; snap right',centerFoot='walk 10 9; snap left';
const eastApproach='walk 25 9; walk 25 6';
const upperStart=takeWest+'; '+westFoot+'; walk 3 12; walk 24 12; walk 25 9; walk 25 2; '+takeCenter+'; '+centerFoot+'; '+eastApproach;
const sideCatch=upperStart+'; walk 21 6; snap left; snap left; snap left; walk 21 9; snap left; walk 25 11';
const c59=define(ribs,{
  id:'59',name:'Die letzte Erdstütze',subtitle:'Drei Pfeiler zwischen zwei Erzflözen.',
  hint:'Unter den drei Erdstützen liegen Fangtaschen über der unteren Ader. Solange die untere Ader liegt, kann nachrutschendes Erz seitlich in die Säure rollen. Räume die Kronen im Westen und in der Mitte von oben oder fang die westliche Ladung direkt an ihrer Stütze. Lass den mittleren Pfeiler auf dem unteren Weg zunächst stehen. Die westliche und die mittlere Ader teilen eine Säuretasche. Der östliche Deckfels rückt nach. Öffne rechts neben der unteren Ader die trockene Fangtasche und lass links den Säurerand stehen. Oder greife die beiden oberen Steine direkt an der Stütze, bevor der Fels nachkommt.',
  english:{name:'The Last Earth Pillar',subtitle:'Three pillars between two ore seams.',hint:'The three earth pillars stand over pockets in the lower seam. Falling ore can roll off the lower gems into acid. Work the western and middle crowns from above or catch the western shipment at its pillar. On the lower route leave the middle pillar until your return. The western and middle seams share an acid pocket. A roof rock follows the eastern ore. Open the dry receiving pocket on the right and keep the left acid lip braced. Or catch both upper gems immediately at the pillar before the rock drops.'},
  lookouts:[{at:{x:8,y:6},room:{x:5,y:2,width:9,height:9}},{at:{x:21,y:6},room:{x:17,y:2,width:8,height:9}}],quota:19,parTicks:174,route:upperStart+'; '+lowerEast+'; walk 25 11',
});
const lowerFirst='walk 6 6; snap right; snap right; snap right; walk 8 9; snap left; walk 3 9; walk 3 12; walk 24 12; '+eastApproach+'; '+lowerEast+'; walk 25 2; '+takeCenter+'; '+centerFoot+'; walk 25 11';

// At each weighing nose a gem rolls into acid only when the cell under
// the spill lip is free. The transport rock blocks that diagonal opening.
// Lowering the sizing stone frees its old position for the plug. The reserve
// then rests on the plug itself. At the end of the shift it rolls back to the
// open spill lane and drops onto the transfer rail or into the exit gallery.
// The waiting lead diamonds occupy WEIGHT1/2, preventing early U, V or T.
const works=new CaveDesign(29,28);
works.rect(3,8,10,8,' ').set(4,8,'P').set(7,8,'R')
  .rect(3,4,3,23,'.').rect(3,4,6,4,'.')
  .set(10,7,'!').set(11,8,'R').rect(11,5,11,7,' ')
  .set(11,1,'D').set(11,2,'M').set(11,4,'D')
  .rect(12,7,17,7,'.').rect(17,5,17,9,'.')
  .rect(3,2,17,2,'.').set(11,2,'M').set(10,2,'#').set(12,2,'#')
  .rect(17,2,17,5,'.').rect(3,2,3,4,'.')
  .rect(3,10,18,10,'.').rect(18,7,18,10,'.')
  .rect(10,10,10,12,' ').rect(5,12,14,12,' ').set(14,12,'.')
  .rect(3,12,5,12,'.').set(13,12,'.').rect(13,11,14,11,'.')
  .rect(15,12,15,16,':').set(15,17,' ').set(15,18,' ')
  .rect(3,15,9,15,'.').rect(9,15,9,18,'.').rect(9,18,15,18,' ')
  .set(16,18,' ').set(16,17,'!').set(17,18,'R')
  .rect(17,14,17,17,' ').set(17,13,'D').set(19,11,'D').set(19,12,'M').rect(19,14,19,15,' ').set(19,16,'R').rect(18,14,18,16,' ')
  .rect(18,17,24,17,'.').rect(24,7,24,17,'.').rect(19,7,24,7,'.')
  .rect(16,20,16,23,' ').rect(17,23,22,23,' ').rect(19,23,20,23,'~')
  .rect(22,18,22,22,'.').set(22,17,'.')
  .set(15,23,' ').set(15,24,'!').set(14,23,'E');
works.set(11,10,'#').rect(10,11,12,11,' ').set(12,10,'.');
works.set(18,17,'R').set(18,18,'#').rect(18,10,18,14,'.').set(18,14,' ').set(19,17,'#').set(20,16,'#').set(19,18,'#').set(18,13,' ');
works.set(18,11,'#').set(18,12,'#').set(18,13,'#').set(18,14,'#').rect(18,10,22,10,'.').rect(22,10,22,14,'.').rect(20,14,22,14,'.');
const positionOne='walk 6 8; move right; move right; move right';
const releaseOne='walk 6 4; use right';
const mineOne='walk 12 7; snap left; walk 14 7; use up; walk 9 8; move right; walk 17 3; use right; walk 12 7; snap left; snap left';
const prepareChute='walk 13 11; snap down; walk 14 11; snap down';
const dropOne='walk 4 12; use up';
const transfer='walk 9 12; until 10 12 rock; move right; move right; move right; move right; move right';
const positionTwo='walk 14 18; until 15 18 rock; wait 1; move right';
const releaseTwo='walk 9 15; use right';
const mineTwo='walk 18 16; snap left; walk 17 16; snap down; walk 21 14; use up; walk 15 18; move right; walk 24 13; use right; walk 18 16; snap left; walk 17 16; snap down; snap down';
const unload='walk 24 15; use right';
const drain='walk 3 19; use left';
const dispose='clear 19 23; walk 17 23; move left; wait 1; walk 14 23';
const c60=define(works,{
  id:'60',name:'Der Pfropfen',subtitle:'Ein Fels für beide Erzlieferungen.',
  hint:'Setze den Schiebefels unter die obere Säurelippe. Q1 lässt das Erz auf den runden Sortierstein fallen. Hole den ersten Diamanten durchs Fenster. U1 senkt den Sortierstein ab. Schiebe den Pfropfen auf dessen alten Platz. Erst dort trägt er die V1-Reserve unmittelbar. Räume die Erde vor dem Sandkanal von oben. T1 senkt den Pfropfen auf die Transportschiene. Schiebe ihn in den Sand und unten unter die zweite Säurelippe, bevor du Q2 öffnest. Birg den ersten Stein, senke mit U2 den zweiten Sortierstein und schiebe den Pfropfen unter die gestufte V2-Ader. Leere beide Fangfenster. T2 senkt den Pfropfen in den Ausgang. Entwässere mit S1 die Schiebeseite und versenke ihn in der Säure.',
  english:{name:'The Plug',subtitle:'One rock for both ore shipments.',hint:'Park the movable rock below the upper acid lip before opening Q1. Take the first diamond at the window. U1 lowers the sizing stone. Push the plug into its place so that the V1 reserve rests directly on it. Excavate the approach to the sand chute from above. T1 lowers the plug onto the transfer rail. Push it into the sand, then under the lower acid lip before releasing Q2. Collect the lead stone, lower the second sizing stone with U2, and push the plug beneath the stepped V2 feeder. Empty both windows. T2 drops the plug across the exit. Drain the pushing gallery with S1 and push it into the final acid pit.'},
  mechanisms:{levers:[lever('Q1',7,4,['LOAD1']),lever('V1',18,3,['SEAM1','LIP1','WEIGHT1']),lever('V2',25,13,['SEAM2','LIP2','WEIGHT2']),lever('U1',14,6,['BED1','WEIGHT1']),lever('U2',21,13,['BED2','WEIGHT2']),lever('T1',4,11,['TRACK','LIP1','WEIGHT1']),lever('Q2',10,15,['LOAD2']),lever('T2',25,15,['OUT','RETURN','LIP2','WEIGHT2']),lever('S1',2,19)],
    gates:[{id:'WEIGHT1',label:'Q1',x:11,y:5,open:true},{id:'WEIGHT2',label:'Q2',x:17,y:14,open:true},{id:'BED1',label:'U1',x:11,y:9,open:false},{id:'LIP1',label:'V1',x:10,y:8,open:true},{id:'BED2',label:'U2',x:17,y:19,open:false},{id:'LIP2',label:'V2',x:16,y:18,open:true},{id:'SEAM1',label:'V1',x:11,y:3,open:false},{id:'SEAM2',label:'V2',x:19,y:13,open:false},{id:'LOAD1',label:'Q1',x:11,y:6,open:false},{id:'TRACK',label:'T1',x:10,y:9,open:false},{id:'LOAD2',label:'Q2',x:17,y:15,open:false},{id:'OUT',label:'T2',x:16,y:19,open:false},{id:'RETURN',label:'T2',x:16,y:23,open:false}],dispensers:[]},
  hydrology:{sluice:'S1'},quota:14,parTicks:524,
  route:[positionOne,releaseOne,mineOne,prepareChute,dropOne,transfer,positionTwo,releaseTwo,mineTwo,unload,drain,dispose].join('; '),
  lookouts:[{at:{x:24,y:13},room:{x:15,y:10,width:12,height:10}},{at:{x:6,y:4},room:{x:5,y:1,width:10,height:9}},{at:{x:9,y:15},room:{x:8,y:10,width:13,height:10}},{at:{x:14,y:11},room:{x:8,y:9,width:11,height:11}}],
});

const earlyDrain=[drain,positionOne,releaseOne,mineOne,prepareChute,dropOne,transfer,positionTwo,releaseTwo,mineTwo,unload,dispose].join('; ');
export const DEPTH_CAVES:LevelDefinition[]=[c58,c59,c60];
export const DEPTH_ALTERNATES:Record<string,Record<string,string>>={'58':{detour:portalDetour},'59':{lowerFirst,sideCatch},'60':{earlyDrain}};
