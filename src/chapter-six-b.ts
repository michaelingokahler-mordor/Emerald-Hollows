import {GUARD_CAVE,GUARD_FOLLOW} from './cave-six-guard';
import {CaveDesign} from './cave-design';
import type {LevelDefinition, LeverDefinition} from './core/types';

const lever=(id:string,x:number,y:number,gates:string[]=[]):LeverDefinition=>({id,label:id,x,y,gates,dispensers:[]});
function cave(id:string,name:string,subtitle:string,hint:string,english:NonNullable<LevelDefinition['english']>,map:CaveDesign,quota:number,timeSeconds:number,parTicks:number,route:string,devices:Partial<LevelDefinition>={}):LevelDefinition {
  return {id,name,subtitle,hint,english,solution:hint,width:map.width,height:map.height,map:map.map(devices.mechanisms),
    quota,route,rulesVersion:'emerald-hollows/8',timeSeconds,parTicks,difficulty:3,...devices};
}

const shot=new CaveDesign(24,14);
// Opposing push stations feed the same sand tube. The patrol crosses
// the mouth. A lower lip of sand catches diamonds and drains spent rocks.
shot.rect(3,3,19,3,' ').rect(11,3,11,5,':').set(10,3,'R').set(12,3,'R')
  .rect(3,2,19,2,'.').set(10,2,'#').set(11,2,'#').set(12,2,'#')
  .rect(3,1,19,1,'.').set(5,3,'P')
  .rect(4,3,4,10,'.').rect(4,10,10,10,'.').set(10,10,'.')
  .rect(11,4,11,7,':').rect(7,8,20,8,' ').set(7,8,'C').set(11,9,'~').set(11,10,' ').set(12,2,'.')
  .set(11,11,':').set(11,12,'!').set(3,10,'E');
const shotCatch='walk 10 10; until 11 10 diamond; snap right; walk 3 10';
const shotFirst='walk 9 3; until 20 8 crystal-crawler; wait 3; move right; '+shotCatch;
const shotSecond='walk 9 3; until 10 8 crystal-crawler; move right; walk 13 3; until 20 8 crystal-crawler; wait 3; move left; '+shotCatch;
const c57=cave('57','Ein Stein zu früh','Zwei Würfe über dem Säureschacht.',
  'Der weiße Kristallkäfer läuft unter dem Sandschacht. Schiebe einen Fels schon vor seiner Ankunft hinein. Läuft der Käfer vorbei, frisst die Säure den Fels. Von der anderen Seite kannst du den Ersatzfels ansetzen. Der Diamant bleibt auf dem unteren Sand liegen. Hole ihn durch das Seitenfenster.',
  {name:'One Rock Too Soon',subtitle:'Two shots above the acid shaft.',hint:'The white crystal beetle patrols under the sand tube. Push before it reaches the mouth. A miss drops into acid. The opposite ledge holds a second rock. The diamond rests on the lower sand. Collect it through the side window.'},shot,3,23,78,shotFirst,{lookouts:[9,13].map(x=>({at:{x,y:3},room:{x:7,y:2,width:15,height:10}}))});

const buried=new CaveDesign(28,15);
// The green gem is both the first portal's sill and the rock's support.
// Its western face belongs to the home island, its eastern face to the
// flooded maintenance tunnel. Each side can reach a face of the same sluice.
buried.rect(3,4,8,4,'.').rect(3,4,3,8,'.').rect(3,8,9,8,' ')
  .set(5,4,'P').set(8,4,'E').set(10,8,'M').set(10,7,'R')
  .rect(11,8,21,8,'.').rect(12,8,15,8,'~').rect(22,5,22,10,'.')
  .set(22,8,' ').set(23,8,' ').set(24,8,'D').set(24,9,'#')
  .rect(22,3,22,7,'.').rect(3,2,22,2,'.').set(22,2,'.').set(3,3,'#')
  .rect(21,7,23,7,'.').set(21,8,'.').set(9,9,' ');
const buriedInitial='walk 9 8; move right; walk 23 8; snap right';
const buriedRepair='clear 12 8; walk 11 8; move left; move right; move left; walk 8 4';
const c58=cave('58','Das verschüttete Portal','Eine Landestelle mit zwei Seiten.',
  'Der grüne Stein auf A trägt den Fels. Betritt A mit dem Stein und hol drüben den Diamanten. Für den Rückflug muss die Landestelle frei sein. S1 neben dem Start legt die östliche Schiebeseite trocken. Hast du die Schleuse vergessen, folge drüben dem hohen Außenstollen zur Rückseite desselben Hebels.',
  {name:'The Buried Portal',subtitle:'Two sides of a landing pad.',hint:'The green stone on A supports the rock. Step onto A with the gem and collect the diamond across the portal. Clear the landing pad for the journey home. S1 near the start drains the eastern pushing side. If you left it closed, follow the high outer passage to the far face of the same lever.'},
  buried,4,30,50,'walk 3 4; use up; '+buriedInitial+'; '+buriedRepair,
  {mechanisms:{gates:[],dispensers:[],levers:[lever('S1',3,3)]},hydrology:{sluice:'S1'},
    passages:{keys:[],doors:[],portals:[{id:'A1',pair:'A',x:10,y:8},{id:'A2',pair:'A',x:22,y:8}]}});

const pillars=new CaveDesign(23,13);
// Two exposed columns can be plucked from above or deliberately lowered.
// The eastern diamond has a sealed crown; it can only descend on its root.
pillars.rect(3,3,14,3,'.').rect(3,3,3,8,'.').rect(3,8,19,8,'.')
  .rect(19,6,19,8,'.').rect(3,5,19,5,'.').rect(3,6,19,6,'.')
  .set(3,8,'P').set(19,8,'E');
for(const [x,gem] of [[6,'D'],[11,'M'],[16,'D']] as const){
  pillars.set(x,4,gem).set(x,5,'.').set(x,6,' ').set(x,7,'!').set(x,8,'!');
}
pillars.set(3,7,'.').set(19,7,'.').set(6,3,'.').set(11,3,'.')
  .set(9,6,'M').set(9,7,'#').set(14,6,'M').set(14,7,'#').rect(14,2,19,2,'.').rect(19,2,19,6,'.');
const upper='walk 6 3; snap down; walk 11 3; snap down';
const lastRoot='walk 15 5; snap right; snap right';
const baseOre='harvest 9 6 6 1';
const c59=cave('59','Die letzte Erdstütze','Zwei Adern über offenen Säureschlitzen.',
  'Jeder Stein zählt. Von oben erreichst du die westlichen Kristalle auf ihren Erdstützen. Du kannst im unteren Gang auch eine Stütze seitlich lösen, den sinkenden Stein sofort greifen und die nächste Stütze für den Rückweg stehen lassen. Die Krone des östlichen Diamanten ist zugebaut.',
  {name:'The Last Earth Pillar',subtitle:'Two veins above open acid slots.',hint:'Every gem counts. From above, you can pick the western crystals off their earth pillars. From below, loosen one root sideways, catch its gem immediately and leave the next root intact for your return. The eastern diamond has a sealed crown.'},
  pillars,9,15,42,upper+'; '+lastRoot+'; '+baseOre+'; walk 19 8');

const plug=new CaveDesign(24,22);
// The upper access is a blind elbow at (8,4). The rock can only be
// pushed east into the sand, exposing the climb to the ore hatch Q1.
plug.rect(3,4,7,4,' ').set(4,4,'P').set(8,4,'R')
  .rect(9,4,9,5,':').set(9,6,'!').rect(8,2,8,3,'.');
// The collecting gallery ends beside the top of the plug. Both gems
// stack on it. Taking the bottom one drops the other into the same window.
plug.rect(3,5,3,19,'.').rect(4,8,13,8,'.').rect(13,9,14,9,'.')
  .set(15,4,'M').set(15,5,'D').rect(15,7,15,9,' ').set(15,10,'R');
// H1 withdraws the two floors. The sizing stone settles in its own open
// gate and prevents H1 closing again. At the fork a rock can roll into
// sand, whereas an unsupported gem can only roll the other way into acid.
plug.rect(15,12,15,13,' ').set(15,14,'R').rect(14,14,14,15,':')
  .set(16,14,'!').set(16,15,' ').set(14,16,' ');
// Drained approach from the east; the only exit is west of the plug's
// new resting cell. The parking cell over the acid has no lower approach.
plug.rect(4,19,20,19,'.').set(20,18,'.').set(20,17,'.')
  .rect(18,17,19,17,'~').set(17,17,' ').rect(13,17,15,17,' ')
  .set(13,18,'!').set(12,17,'E');

const plugAccess='walk 7 4; move right; walk 8 2; use up';
const plugDrain='walk 3 10; use left; clear 18 17';
const plugOre='walk 14 9; snap right; snap right; walk 13 8; use up';
const plugReturn='walk 15 17; move left; wait 1; walk 12 17';
const c60=cave('60','Der Pfropfen','Erst Auffangboden, dann Ausgangssperre.',
  'Schiebe den oberen Fels in den Sand. Dahinter öffnet Q1 die Erzklappe. Der Pfropfen trägt beide Steine vor dem Seitenfenster. Hole sie von links. H1 zieht die Böden unter den Felsen zurück. Der Sortierfels lenkt den Pfropfen in den Sand und die ungesicherte Beute in die Säure. S1 legt den tiefen Gang frei. Dort landet der Pfropfen vor dem Ausgang. Schiebe ihn nach links über die Grube.',
  {name:'The Plug',subtitle:'A catch floor above, a blocked exit below.',hint:'Push the upper boulder into the sand to reach ore hatch Q1. Both gems come to rest on the plug in front of the side window. Collect them from the left. H1 withdraws the floors beneath the rocks. The sizing rock sends the plug into sand and any unsecured gems into acid. S1 drains the lower passage. The plug lands in front of the exit there. Push it left over the pit.'},
  plug,4,30,91,plugAccess+'; '+plugOre+'; '+plugDrain+'; '+plugReturn,
  {mechanisms:{gates:[
    {id:'ORE',label:'Q1',x:15,y:6,open:false},
    {id:'CATCH',label:'H1',x:15,y:11,open:false},
    {id:'SIZER',label:'H1',x:15,y:15,open:false},
    {id:'ACCESS',label:'H1',x:16,y:17,open:false}],
    dispensers:[],levers:[lever('Q1',8,1,['ORE']),lever('S1',2,10),lever('H1',13,7,['CATCH','SIZER','ACCESS'])]},
    hydrology:{sluice:'S1'},lookouts:[{at:{x:14,y:9},room:{x:12,y:4,width:7,height:9}},{at:{x:13,y:8},room:{x:12,y:7,width:7,height:12}}]});

export const CAVES_B:LevelDefinition[]=[GUARD_CAVE,c57,c58,c59,c60];
export const ALTERNATES_B:Record<string,Record<string,string>>={
  '56':{follow:GUARD_FOLLOW},
  '57':{recovery:shotSecond},
  '58':{detour:buriedInitial+'; walk 3 2; use down; '+buriedRepair},
  '59':{lowerFirst:'walk 5 5; snap right; snap right; walk 5 6; walk 15 6; '+baseOre+'; '+lastRoot+'; walk 19 5; walk 19 2; walk 11 3; snap down; walk 19 8'},
  '60':{earlyDrain:plugDrain+'; '+plugAccess+'; '+plugOre+'; '+plugReturn},
};
