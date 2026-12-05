import {CaveDesign} from './cave-design';
import {MAGIC_RULES_VERSION,type LevelDefinition,type MechanismDefinition} from './core/types';

const make=(id:string,c:CaveDesign,quota:number,timeSeconds:number,name:string,hint:string,enName:string,enHint:string,route:string,m?:MechanismDefinition):LevelDefinition=>({
  id,width:c.width,height:c.height,map:c.map(m),quota,timeSeconds,name,subtitle:'Das Herz des Berges',difficulty:3,parTicks:0,
  hint,solution:hint,english:{name:enName,subtitle:'The Heart of the Mountain',hint:enHint},route,rulesVersion:MAGIC_RULES_VERSION,...(m?{mechanisms:m}:{})
});

// Two rocks share one runway. The left shaft consumes one in the rune;
// the second must reach the separately controlled drop over the crystal crawler.
const c93=new CaveDesign(24,16).rect(1,1,22,14,'X');
c93.rect(6,4,16,4,' ').set(9,4,'R').set(12,4,'R').set(10,4,'P')
  .rect(6,5,6,6,' ').set(6,7,'#').rect(6,8,6,10,'.')
  .rect(7,10,12,10,'.').rect(10,5,10,10,'.')
  .rect(16,5,16,8,' ').rect(14,9,21,9,' ').set(18,9,'C')
  .rect(21,4,21,12,'.').rect(17,4,21,4,'.')
  .rect(3,12,21,12,'.').rect(12,10,12,12,'.').set(3,12,'E');
const m93:MechanismDefinition={dispensers:[],gates:[{id:'shot',label:'B',x:16,y:5,open:false}],levers:[
  {id:'shot-control',label:'B',x:14,y:3,gates:['shot'],dispensers:[],view:{x:13,y:2,width:10,height:9}}
]};
const l93=make('93',c93,4,120,'Der letzte Förderstein',
  'Zwei Felsen, zwei Aufgaben: Bereite links den Auslass vor und schiebe einen Fels zur Rune. Der zweite gehört über den Kristallkäfer. Stelle ihn auf B und löse den Abwurf erst, wenn der Käfer darunter entlangläuft. Beide Erträge werden gebraucht.',
  'The Last Supply Rock','Two rocks have two jobs. Clear the outlet on the left before feeding the rune. Place the other rock on B above the crystal crawler, then time the release. You need both yields.',
  'walk 10 10; walk 7 10; walk 6 10; walk 6 9; snap up; walk 10 4; move left; move left; move left; walk 11 4; move right; move right; move right; move right; walk 14 4; strike crystal-crawler up; walk 21 9; harvest 14 9 8 1; walk 6 10; harvest 6 8 1 3; walk 3 12',m93);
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
const m100:MechanismDefinition={dispensers:[],gates:[
  {id:'release',label:'A',x:7,y:3,open:false},{id:'follow',label:'A',x:5,y:4,open:false},
  {id:'west-root',label:'B',x:9,y:3,open:true},{id:'east-root',label:'B',x:11,y:3,open:true},
  {id:'worker-stop',label:'B',x:15,y:3,open:true},{id:'return-gate',label:'C',x:22,y:10,open:false}
],levers:[
  {id:'release-control',label:'A',x:5,y:6,gates:['release','follow'],dispensers:[],view:{x:3,y:1,width:10,height:7}},
  {id:'drain',label:'B',x:13,y:2,gates:['west-root','east-root','worker-stop'],dispensers:[],view:{x:8,y:1,width:15,height:12}},
  {id:'return-control',label:'C',x:20,y:14,gates:['return-gate'],dispensers:[],view:{x:16,y:9,width:8,height:8}}
]};
const l100=make('100',c100,10,180,'Das Herz des Berges',
  'Bereite den Runenauslass vor. Schiebe den Fels unter die Wurzelmündung, warte auf die grabende Form, dann öffne A und folge dem Grabekäfer. B schließt die Wurzelkammer und lässt das Wasser ab. Berge unten drei Diamanten und den Schlüssel. Nach der Versteinerung erreichst du durch die Schlüsseltür die andere Seite des Schutzsteins. Schiebe ihn nach links in den Runenschacht, hole den letzten Smaragd und kehre zum Ausgang zurück.',
  'The Heart of the Mountain','Clear the rune outlet. Push the rock under the root mouth, wait for the digging form, then open A and follow the digger. B seals the root chamber and drains the water. Retrieve three diamonds and the key below. Once the roots harden, unlock the far side of the plug. Push it left into the rune shaft, collect the last emerald and return to the exit.',
  'walk 4 10; walk 6 10; snap up; walk 7 5; move right; move right; walk 5 5; until 6 3 digger; use down; walk 5 3; clear 8 3; walk 7 3; clear 10 3; walk 9 3; clear 12 3; walk 11 3; walk 13 3; until 16 3 beetle; use up; walk 14 13; harvest 16 12 5 4; walk 20 15; use up; key heart-key; walk 22 13; walk 22 7; walk 12 7; walk 12 5; walk 11 5; move left; move left; move left; move left; walk 4 10; harvest 6 9 1 2; walk 4 4',m100);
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
l93.parTicks=106;l100.parTicks=163;

export const HEART_CAVES_D:LevelDefinition[]=[l93,l100];
export const HEART_ALTERNATES_D:Record<string,Record<string,string>>={
  '100':{drainedReturn:l100.route.replace('walk 20 15; use up; ','').replace('walk 22 13; walk 22 7;','walk 14 13; walk 14 7;')}
};
