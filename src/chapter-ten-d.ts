import {CaveDesign} from './cave-design';
import {MAGIC_RULES_VERSION,type LevelDefinition,type MechanismDefinition} from './core/types';

const make=(id:string,c:CaveDesign,quota:number,timeSeconds:number,name:string,hint:string,enName:string,enHint:string,route:string,m?:MechanismDefinition):LevelDefinition=>({
  id,width:c.width,height:c.height,map:c.map(m),quota,timeSeconds,name,subtitle:'Das Herz des Berges',difficulty:3,parTicks:0,
  hint,solution:hint,english:{name:enName,subtitle:'The Heart of the Mountain',hint:enHint},route,rulesVersion:MAGIC_RULES_VERSION,...(m?{mechanisms:m}:{})
});

// The first product is the bearing for the lower runway. The second
// boulder crosses the rune shaft upstairs and drops to the left of it.
const c93=new CaveDesign(24,16).rect(1,1,22,14,'X');
c93.rect(3,4,21,4,' ').set(9,4,'R').set(12,4,'R').set(10,4,'P')
  .rect(6,5,6,6,' ').set(6,7,'#').set(6,8,'.').set(6,9,'.')
  .rect(4,5,4,8,' ').rect(3,5,3,8,'.').set(5,8,' ')
  .set(7,8,' ').rect(7,9,16,9,' ').rect(17,9,21,9).rect(10,5,10,8,'.')
  .rect(16,11,16,12,' ').rect(13,12,21,12,' ').set(16,12,'C')
  .rect(21,4,21,12,'.').set(21,13,'E');
// Firing shuts the direct haulage road. An open western return
// to the patrol would be an early bypass, so B releases it with the shot.
c93.set(18,9,'#').set(13,10,'#').set(13,11,'.');
const m93:MechanismDefinition={dispensers:[],gates:[{id:'back',label:'B',x:13,y:10,open:false},{id:'cut',label:'B',x:18,y:9,open:true},{id:'shot',label:'B',x:16,y:10,open:false}],levers:[
  {id:'shot-control',label:'B',x:14,y:8,gates:['shot','cut','back'],dispensers:[],view:{x:13,y:7,width:10,height:7}}
]};
const outlet='walk 10 9; walk 6 9; snap up; walk 10 4';
const rune='move left; move left; move left';
const overShaft='walk 21 4; walk 13 4; move left; move left; move left; move left; move left; move left; move left; move left';
const bearing='walk 3 8; move right; move right; wait 2; walk 6 9';
const crystal='move right; move right; move right; move right; move right; move right; move right; move right; move right; walk 14 9; strike crystal-crawler up; walk 13 12; harvest 13 12 9 1; walk 21 13';
const l93=make('93',c93,4,120,'Der letzte Förderstein',
  'Räume den Auslass frei. Der erste Smaragd trägt den zweiten Fels. Wie weit musst du ihn über den Schacht schieben? Der Schuss auf Weiß schließt die rechte Schiebebahn und öffnet einen Zugang hinter dir.',
  'The Last Supply Rock','Clear the outlet. The first emerald carries the second rock. How far past the shaft should you push it? Shooting the white beetle seals the right track and opens an entrance behind you.',
  [outlet,rune,overShaft,bearing,crystal].join('; '),m93);
l93.lookouts=[{at:{x:3,y:8},room:{x:2,y:3,width:10,height:8}},{at:{x:7,y:4},room:{x:2,y:3,width:12,height:8}}];
l93.solution='Den Auslass seitlich räumen, den ersten Fels zur Rune schieben und den Smaragd liegen lassen. Den zweiten von rechts ohne Pause über den Schacht in den linken Fallschacht schieben. Von links über den Smaragd rollen lassen. Erst jetzt den Smaragd nehmen und den Stein auf B schieben. Auf Weiß zielen und durch die neue Westöffnung den Diamanten holen.';
l93.magic={groups:[{id:'A',label:'A',durationTicks:400,tiles:[{x:6,y:7}]}]};

const c100=new CaveDesign(27,20).rect(1,1,25,18,'X');
c100.rect(4,5,12,5,' ').set(4,4,'E').set(5,5,'P').set(8,5,'R')
  .rect(4,2,6,3,' ').set(6,3,'2').set(5,4,'#')
  .rect(7,3,15,3,' ').set(8,3,'H').set(10,3,'H').set(12,3,'H')
  .set(10,2,'W').set(10,4,' ')
  .rect(16,3,21,3,' ').rect(21,3,21,5,' ').rect(16,5,21,5,' ').set(16,4,' ')
  .rect(14,4,14,13,'.').rect(14,8,14,11,'~')
  .rect(14,13,22,13,'.').rect(16,12,18,12,'.').set(16,12,'D').set(18,12,'D')
  .rect(17,13,17,15,'.').rect(17,15,20,15,'.').set(20,15,'D')
  .set(19,11,' ').set(19,12,'~')
  .rect(22,7,22,13,'.').rect(12,7,22,7,'.').set(12,6,'.')
  .rect(6,6,6,7,' ').set(6,8,'#').rect(6,9,6,10,'.')
  .rect(4,6,4,10,'.').rect(4,10,6,10,'.');
// B starts a second load which rests across the high return.
// Taking the western diamond puts a stone in the drained route.
// Both stones compete for the same sand pocket under C.
c100.set(15,6,'R').rect(15,9,15,12,' ').set(15,14,':').set(15,15,'!')
  .set(16,11,'R');
const m100:MechanismDefinition={dispensers:[],gates:[
  {id:'release',label:'A',x:7,y:3,open:false},{id:'follow',label:'A',x:5,y:4,open:false},
  {id:'west-root',label:'B',x:9,y:3,open:true},{id:'east-root',label:'B',x:11,y:3,open:true},
  {id:'support',label:'C',x:15,y:12,open:false},{id:'header',label:'B',x:15,y:7,open:false},{id:'pocket',label:'C',x:15,y:8,open:false},
  {id:'worker-stop',label:'B',x:15,y:3,open:true},{id:'return-gate',label:'C',x:22,y:10,open:false}
],levers:[
  {id:'release-control',label:'A',x:5,y:6,gates:['release','follow'],dispensers:[],view:{x:3,y:1,width:10,height:7}},
  {id:'drain',label:'B',x:13,y:2,gates:['west-root','east-root','worker-stop','header'],dispensers:[],view:{x:8,y:1,width:15,height:12}},
  {id:'return-control',label:'C',x:20,y:14,gates:['return-gate','pocket','support'],dispensers:[],view:{x:16,y:9,width:8,height:8}}
]};
const l100=make('100',c100,10,180,'Das Herz des Berges',
  'Der Stopfen unter der Wurzel wird zuletzt zum Runenstein. Folge dem Bohrer und sperre die Wurzel mit B ein. B belastet die Hochbrücke, der Westdiamant den trockenen Rückweg. Welchen Fels nimmst du über die Sandtasche weg? C öffnet den Ostaufstieg.',
  'The Heart of the Mountain','The plug beneath the root will become your rune stone. Follow the borer and seal the root with B. B loads the high bridge, the western diamond loads the drained route. Which rock will you send into the sand pocket? C opens the eastern ascent.',
  'walk 4 10; walk 6 10; snap up; walk 7 5; move right; move right; walk 5 5; until 6 3 digger; use down; walk 5 3; clear 8 3; walk 7 3; clear 10 3; walk 9 3; clear 12 3; walk 11 3; walk 13 3; until 16 3 beetle; use up; walk 14 13; walk 16 13; snap up; move right; walk 17 12; snap right; walk 20 15; use up; key heart-key; walk 22 13; walk 22 7; walk 12 7; walk 12 5; walk 11 5; move left; move left; move left; move left; walk 4 10; harvest 6 9 1 2; walk 4 4',m100);
l100.magic={groups:[{id:'heart-rune',label:'H',durationTicks:100,tiles:[{x:6,y:8}]}]};
l100.hydrology={sluice:'drain'};
l100.passages={keys:[],doors:[{id:'return-door',seal:'sun',x:12,y:6}],portals:[]};
l100.keyCarriers=[{id:'heart-key',seal:'sun',direction:'right',x:19,y:11}];
l100.lookouts=[
  {at:{x:5,y:5},room:m100.levers[0].view!},
  {at:{x:13,y:3},room:m100.levers[1].view!},
  {at:{x:20,y:15},room:m100.levers[2].view!},
  {at:{x:11,y:5},room:{x:3,y:1,width:11,height:11}}
];
l93.parTicks=117;l100.parTicks=162;

export const HEART_CAVES_D:LevelDefinition[]=[l93,l100];
export const HEART_ALTERNATES_D:Record<string,Record<string,string>>={
  '100':{drainedReturn:l100.route.replace('walk 20 15; use up; ','walk 20 15; ').replace('walk 22 13; walk 22 7;','walk 17 13; move left; wait 6; walk 14 13; walk 14 7;')}
};
