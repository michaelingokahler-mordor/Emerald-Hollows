import {CaveDesign} from './cave-design';
import {HYDRO_RULES_VERSION, type LevelDefinition, type MechanismDefinition} from './core/types';

const bank=new CaveDesign(24,12);
// The guard starts between two cuts: water on the west and unexcavated
// earth on the east. Until drainage the guard has exactly three patrol cells.
bank.rect(2,6,21,6,' ').rect(7,6,10,6,'~').set(12,6,'~')
  .set(14,6,'<').set(16,6,'.')
  .rect(3,8,6,8,'.').set(3,8,'E').set(4,8,'P').set(6,7,'.')
  .rect(10,4,17,4,'.').rect(17,3,17,5,'.')
  .rect(17,2,21,3,'.').set(18,3,'D').set(21,3,'D');
const devices:MechanismDefinition = {
  gates:[{id:'PEN',label:'G1',x:11,y:6,open:true},{id:'HATCH',label:'G1',x:10,y:5,open:false}],
  levers:[{id:'G1',label:'G1',x:4,y:9,gates:['PEN','HATCH'],dispensers:[]},
    {id:'S1',label:'S1',x:6,y:9,gates:[],dispensers:[]}],
  dispensers:[],
};
const drain='walk 6 8; use down; clear 7 6';
const ore='harvest 17 2 5 2';
const home='walk 3 8';
const hint='G1 schließt das Seitentor vor der Wache und öffnet die Luke zur geschützten Galerie darüber. Stell G1 vor dem Ablassen um, dann bleibt der Käfer hinter dem Tor. Bei offenem Seitentor warte an der westlichen Nische, bis er an dir vorbeiläuft. Hol beide Diamanten. Für den Rückweg kannst du in der östlichen Nische warten, bis der Käfer nach Osten durch ist.';
export const GUARD_CAVE:LevelDefinition = {
  id:'56',name:'Die Wache am anderen Ufer',subtitle:'Ein Gang für zwei Ufer',hint,solution:hint,
  english:{name:'The Guard on the Far Bank',subtitle:'One passage between two banks',
    hint:'G1 shuts the guard’s side gate and opens the hatch into the protected gallery above it. Set G1 before draining to keep the guard behind the gate. If you leave the gate open, wait in the western recess until the beetle passes. Bring both diamonds home. On the way back, you can wait in the eastern recess until the guard passes to the east.'},
  width:bank.width,height:bank.height,map:bank.map(devices),mechanisms:devices,hydrology:{sluice:'S1'},
  quota:6,difficulty:3,timeSeconds:40,parTicks:52,rulesVersion:HYDRO_RULES_VERSION,
  route:['use down',drain,'walk 10 4',ore,'walk 10 4',home].join('; '),
};
export const GUARD_FOLLOW = [drain,'walk 6 7','until 5 6 beetle','walk 17 5',ore,'walk 17 5','until 18 6 beetle',home].join('; ');
