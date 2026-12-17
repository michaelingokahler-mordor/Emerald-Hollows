import {CaveDesign} from './cave-design';
const c=(b:CaveDesign,...xy:number[])=>{for(let i=2;i<xy.length;i+=2)for(let y=Math.min(xy[i-1],xy[i+1]);y<=Math.max(xy[i-1],xy[i+1]);y++)for(let x=Math.min(xy[i-2],xy[i]);x<=Math.max(xy[i-2],xy[i]);x++)if('X#'.includes(b.rows[y][x]))b.set(x,y,'.');};
import {ROOT_RULES_VERSION,type LevelDefinition} from './core/types';
export const HEART_CAVES_A:LevelDefinition[]=[];
export const HEART_ALTERNATES_A:Record<string,Record<string,string>>={};
function add(id:string,name:string,en:string,b:CaveDesign,quota:number,routes:Record<string,string>,hint:string,enHint:string,extra:Partial<LevelDefinition>={}){
 HEART_ALTERNATES_A[id]=routes;
 HEART_CAVES_A.push({id,name,subtitle:'Das Herz des Berges',english:{name:en,subtitle:'The Heart of the Mountain',hint:enHint},width:b.width,height:b.height,map:b.map(),quota,timeSeconds:id==='91'?90:id==='92'?120:150,difficulty:3,rulesVersion:ROOT_RULES_VERSION,hint,solution:hint,route:Object.values(routes)[0],parTicks:({ '91':54, '92':179, '94':131 } as Record<string,number>)[id],...extra});
}
// 91: Mining the entry diamond drops its load into the shared return corner.
// A parking tile prepared from above or a genuine repair from below restores
// the return. The repair niche is blocked from the entrance by a second rock.
{
 const b=new CaveDesign(24,21);b.rect(1,1,22,19,'X');
 c(b,4,3,6,3,6,6,8,6);b.set(3,3,'E').set(4,3,'P');
 b.set(9,5,'R').set(9,6,'D').set(9,7,'.').set(8,7,'.');
 c(b,10,7,10,14,14,14);
 // The lower repair side can only push this rock right. Its left target is
 // still earth when approached from the upper parking pocket.
 b.set(7,8,'R').set(8,8,' ');c(b,7,7,7,7);
 c(b,10,10,6,10,6,8);b.set(7,9,'X');
 // Middle choice: two supported side grabs at staggered heights.
 c(b,10,10,14,10);b.set(12,10,'M');c(b,14,10,14,9);b.set(14,9,'M');
 // Deep choice: clear a shaft by parking on the far shelf, then collect below.
 c(b,14,14,18,14);b.set(15,14,'R').set(16,14,' ').set(17,14,' ');
 c(b,16,14,16,17,18,17);b.set(17,17,'M').set(18,17,'M');
 // Draining the middle pocket trades the short landing for a ladder
 // down to the deep branch. The return stair serves both routes.
 b.set(14,9,'X').set(14,11,'~').set(14,12,'M')
  .rect(12,11,12,13,'~').set(13,12,'.');
 const mechanisms={
  gates:[{id:'landing',label:'S',x:11,y:10,open:true}],
  levers:[{id:'sluice',label:'S',x:13,y:9,gates:['landing'],dispensers:[]}],dispensers:[]
 };
 const enter='move right; move down; move right';
 const prepared=`walk 8 6; snap down; ${enter}`;
 const unprepared=`walk 8 6; ${enter}`;
 const middle='walk 13 10; use up; clear 14 11; walk 14 12; clear 12 13; walk 12 14';
 const deep='walk 14 14; move right; move right; walk 16 17; harvest 17 17 2 1';
 const back='walk 10 7; move left; walk 3 3';
 const repair='walk 6 8; move right; walk 7 7; snap right';
 add('91','Die Rücktreppe','The Return Stair',b,5,{
  upperMiddle:`${prepared}; ${middle}; ${back}`,
  upperLate:`walk 8 6; snap down; move down; move right; move right; ${middle}; walk 10 7; move left; move left; walk 3 3`,
  upperDeep:`${prepared}; ${deep}; ${back}`,
  all:`${prepared}; ${middle}; ${deep}; ${back}`,
  repairUpper:`${unprepared}; ${middle}; ${repair}; walk 6 8; ${back}`,
  upperReverse:`${unprepared}; ${deep}; ${repair}; walk 8 7; walk 3 3`
 },'Der Diamant belastet die Rücktreppe. Halte einen Stellplatz frei oder repariere von der unteren Nische aus. S legt den mittleren Fund frei, schließt aber den nahen Rückweg. Wohin führt dann der trockene Schacht? Auch die tiefe Ader reicht.',
 'The diamond loads the return stair. Prepare a parking space or repair from the lower niche. S uncovers the middle find but closes the short way back. Where does the drained shaft lead? The deep seam also pays enough.',
 {mechanisms,map:b.map(mechanisms),hydrology:{sluice:'sluice'},lookouts:[{at:{x:8,y:6},room:{x:5,y:3,width:8,height:9}}]});
}
// 92: A single patrol can be isolated in either one-cell blast bay. Steel
// protects the ore; the blast removes a wall below a boulder outside its radius.
{
 const b=new CaveDesign(25,19);b.rect(1,1,23,17,'X');
 c(b,3,4,21,4,21,15,3,15,3,4);
 c(b,3,5,5,5);c(b,21,5,19,5);
 c(b,3,9,5,9);b.set(6,9,'#').set(6,8,'#').set(6,7,'R');
 c(b,3,11,7,11);b.set(7,10,'#').set(7,9,' ');
 b.rect(8,9,17,9,' ').set(12,9,'>');b.set(17,8,' ').set(17,7,' ');
 c(b,21,7,19,7);b.set(18,7,'#').set(18,6,'#').set(18,5,'R');
 c(b,15,4,15,6);b.set(16,6,'#').set(17,6,'#').set(16,7,'#').set(16,8,'#');
 b.rect(8,10,15,13,'.');b.set(8,10,'#');b.rect(9,10,15,10,'X');
 c(b,15,8,15,9);b.set(15,9,'X'); // chamber entrance runs down its east edge
 b.set(15,9,' ').set(15,10,'.').set(8,11,'X').set(9,10,'.');
 b.set(10,12,'D').set(13,12,'D').set(10,13,'X').set(13,13,'X');
 b.set(3,4,'P').set(2,4,'E');
 // The chosen blast determines which side of the central pillar
 // connects the two diamonds and where the load rests.
 b.set(11,12,'X').set(12,11,'R').set(12,12,'.').set(12,13,' ');
 const mechanisms={gates:[{id:'top',label:'W',x:11,y:11,open:true},{id:'bottom',label:'O',x:11,y:13,open:true},{id:'west',x:8,y:9,open:true,label:'W'},{id:'east',x:17,y:8,open:true,label:'O'}],levers:[{id:'close-west',x:5,y:6,label:'W',gates:['west','top'],dispensers:[],view:{x:4,y:4,width:9,height:10}},{id:'close-east',x:19,y:6,label:'O',gates:['east','bottom'],dispensers:[],view:{x:14,y:4,width:8,height:10}}],dispensers:[]};
 const routes={west:'walk 5 5; until 7 9 beetle; use down; wait 62; walk 7 11; walk 9 11; harvest 8 11 8 3; walk 2 4',east:'walk 19 5; until 17 7 beetle; use down; wait 62; walk 15 6; walk 17 7; walk 15 8; harvest 8 11 8 3; walk 2 4'};
 const westRepair=routes.west.replace('walk 7 11; walk 9 11','walk 5 9; move right; wait 2; walk 5 5; use down; walk 9 11');
 add('92','Der richtige Riss','The Right Crack',b,6,{...routes,westRepair},'Sperre die Wache ganz in eine der beiden Sprengbuchten ein. W öffnet den unteren Zugang, sperrt aber den oberen Quergang im Inneren. O wirkt umgekehrt. Wo bleibt der Fels zwischen den Diamanten liegen?','Trap the guard fully inside either blast bay. W opens the lower entrance but seals the upper crossing inside. O does the reverse. Where will the rock between the diamonds come to rest?',{mechanisms,map:b.map(mechanisms)});
}
// 94: neither carrier starts enclosed. The sun needs a side dig.
// The moon uses the same shot from opposite banks. Firing shuts the
// crosscut, leaving a separate approach to the drop from either side.
{
 const b=new CaveDesign(29,21);b.rect(1,1,27,19,'X');
 c(b,14,3,14,4,6,4);c(b,14,4,22,4);b.set(14,1,'E').set(14,2,'.').set(14,3,'P');
 b.rect(15,3,16,3).rect(17,3,21,3,' ').set(19,1,'R').set(19,2,'.')
  .rect(16,2,18,2);
 c(b,6,4,6,7,3,7,3,16,14,16,14,14);
 c(b,22,4,22,7,25,7,25,14,14,14);
 b.set(6,5,'.').set(22,5,'.');
 b.set(3,9,'D').set(3,10,'X');c(b,3,8,5,8,5,12,3,12);b.set(3,13,'D').set(3,14,'X');c(b,3,12,6,12,6,16);
 b.set(23,7,'R').set(24,7,' ').set(24,8,' ');
 b.set(25,10,'D').set(25,11,'X');c(b,25,9,27,9,27,13,25,13);b.set(21,14,'D').set(21,15,'X');
 b.rect(11,18,17,18,' ').rect(14,14,14,17,' ').set(14,12,'R')
  .rect(11,16,11,17).rect(17,15,17,17);
 const mechanisms={
  gates:[{id:'floor',label:'M',x:14,y:17,open:false},{id:'shot',label:'M',x:14,y:13,open:false},{id:'bridge',label:'M',x:15,y:14,open:true}],
  levers:[{id:'west',label:'M',x:10,y:15,gates:['shot','bridge','floor'],dispensers:[]},
   {id:'east',label:'M',x:18,y:13,gates:['shot','bridge','floor'],dispensers:[]}],dispensers:[]
 };
 const passages={keys:[],portals:[],doors:[{id:'access-west',seal:'sun' as const,x:6,y:5},{id:'access-east',seal:'sun' as const,x:22,y:5},{id:'exit',seal:'moon' as const,x:14,y:2}]};
 const keyCarriers=[{id:'first',seal:'sun' as const,x:17,y:3,direction:'left' as const},{id:'return',seal:'moon' as const,x:11,y:18,direction:'right' as const}];
 const first='walk 18 2; strike first right; key first';
 const west=`${first}; walk 6 6; harvest 2 7 5 10; walk 10 16; strike return up; key return; walk 6 6; walk 14 1`;
 const east=`${first}; walk 22 7; move right; wait 2; walk 25 9; harvest 20 9 8 6; walk 18 14; strike return up; key return; walk 22 6; walk 14 1`;
 add('94','Zwei Schlüssel, drei Türen','Two Keys, Three Doors',b,6,{west,east,crossSeam:`${first}; walk 6 6; harvest 2 7 5 4; walk 14 16; harvest 20 9 8 6; walk 18 14; strike return up; key return; walk 18 14; use up; walk 6 6; walk 14 1`},'Beide Träger patrouillieren. Mit einem seitlichen Griff löst du den Sonnenfels. Wähle damit einen Zugang. Beide M-Hebel zielen auf den Mondträger und sperren beim Schuss den Quergang. Auf welcher Seite brauchst du den Rückweg?','Both carriers patrol. Release the sun rock with a side dig. Choose an entrance with that key. Both M levers target the moon carrier and shut the crosscut as you fire. Which side do you need for the return?',{passages,keyCarriers,mechanisms,map:b.map(mechanisms),lookouts:[
  {at:{x:18,y:2},room:{x:14,y:1,width:10,height:6}},
  {at:{x:10,y:16},room:{x:9,y:11,width:11,height:9}},
  {at:{x:18,y:14},room:{x:9,y:11,width:11,height:9}}
 ]});
}
