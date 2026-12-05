import {CaveDesign} from './cave-design';
const c=(b:CaveDesign,...xy:number[])=>{for(let i=2;i<xy.length;i+=2)for(let y=Math.min(xy[i-1],xy[i+1]);y<=Math.max(xy[i-1],xy[i+1]);y++)for(let x=Math.min(xy[i-2],xy[i]);x<=Math.max(xy[i-2],xy[i]);x++)if('X#'.includes(b.rows[y][x]))b.set(x,y,'.');};
import {ROOT_RULES_VERSION,type LevelDefinition} from './core/types';
export const HEART_CAVES_A:LevelDefinition[]=[];
export const HEART_ALTERNATES_A:Record<string,Record<string,string>>={};
function add(id:string,name:string,en:string,b:CaveDesign,quota:number,routes:Record<string,string>,hint:string,enHint:string,extra:Partial<LevelDefinition>={}){
 HEART_ALTERNATES_A[id]=routes;
 HEART_CAVES_A.push({id,name,subtitle:'Das Herz des Berges',english:{name:en,subtitle:'The Heart of the Mountain',hint:enHint},width:b.width,height:b.height,map:b.map(),quota,timeSeconds:id==='91'?90:id==='92'?120:150,difficulty:3,rulesVersion:ROOT_RULES_VERSION,hint,solution:hint,route:Object.values(routes)[0],parTicks:({ '91':38, '92':163, '94':144 } as Record<string,number>)[id],...extra});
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
 const enter='move right; move down; move right';
 const prepared=`walk 8 6; snap down; ${enter}`;
 const unprepared=`walk 8 6; ${enter}`;
 const middle='walk 10 10; harvest 11 9 5 3';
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
 },'Grabe vor dem oberen Diamanten links unter dir den Stellplatz frei. Betritt den Diamanten, gehe hinunter und gleich nach rechts: Sein Fels fällt in deine gemeinsame Rücktreppe. Die zwei mittleren oder die zwei tiefen Smaragde reichen dazu. Schiebe den Rückwegfels bei der Heimkehr in den Stellplatz. Vergessene Vorbereitung lässt sich von der unteren Arbeitsnische reparieren; dafür musst du zuerst deren Fels versetzen. Der freigelegte Nischengang ist auch ein Rückweg. Mit vorbereitetem Fangplatz kannst du den Diamanten alternativ erst auf dem Rückweg bergen.',
 'Before the upper diamond, dig the parking tile below you on the left. Step onto the diamond, go down, then immediately right: its boulder drops into your shared return stair. Add either the two middle emeralds or the two deep ones. On your return, push the blocking boulder into the parking tile. If you omitted preparation, repair it from the lower work niche after moving that niche’s boulder. The opened niche is also a return route. With the catch pocket prepared, you can instead leave the diamond until your return.',
 {lookouts:[{at:{x:8,y:6},room:{x:5,y:3,width:8,height:9}}]});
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
 const mechanisms={gates:[{id:'west',x:8,y:9,open:true,label:'W'},{id:'east',x:17,y:8,open:true,label:'O'}],levers:[{id:'close-west',x:5,y:6,label:'W',gates:['west'],dispensers:[],view:{x:4,y:4,width:9,height:10}},{id:'close-east',x:19,y:6,label:'O',gates:['east'],dispensers:[],view:{x:14,y:4,width:8,height:10}}],dispensers:[]};
 const routes={west:'walk 5 5; until 7 9 beetle; use down; wait 62; walk 7 11; walk 9 11; harvest 8 11 8 3; walk 2 4',east:'walk 19 5; until 17 7 beetle; use down; wait 62; walk 15 6; walk 17 7; walk 15 8; harvest 8 11 8 3; walk 2 4'};
 const westRepair=routes.west.replace('walk 7 11; walk 9 11','walk 5 9; move right; wait 2; walk 5 5; use down; walk 9 11');
 add('92','Der richtige Riss','The Right Crack',b,6,{...routes,westRepair},'Wähle die westliche oder östliche Sprengbucht und schließe ihr Tor, sobald der Käfer ganz darin ist. Westlich öffnet sich der untere Zugang; östlich der obere. Der Fels über der gesprengten Auflage fällt in den Seitenzugang. Westlich kannst du ihn auch versetzen und das Tor erneut öffnen.','Choose the west or east blast bay and close its gate once the beetle is fully inside. The western blast opens a lower entrance; the eastern blast opens an upper one. A boulder above the blasted support falls into the side approach. In the west you can also move it and reopen the gate.',{mechanisms,map:b.map(mechanisms)});
}
// 94: v9 keys belong to carriers. Two visibly sealed carrier niches release
// their keys by the existing enclosure rule; no precise drop timing is needed.
{
 const b=new CaveDesign(29,21);b.rect(1,1,27,19,'X');
 c(b,14,3,14,4,6,4);c(b,14,4,22,4);b.set(14,1,'E').set(14,2,'.').set(14,3,'P');
 b.set(15,3,'.').set(16,3,'#').set(17,3,' ');
 c(b,6,4,6,7,3,7,3,16,14,16,14,14);
 c(b,22,4,22,7,25,7,25,14,14,14);
 b.set(6,5,'.').set(22,5,'.');
 b.set(3,9,'D').set(3,10,'X');c(b,3,8,5,8,5,12,3,12);b.set(3,13,'D').set(3,14,'X');c(b,3,12,6,12,6,16);
 b.set(23,7,'R').set(24,7,' ').set(24,8,' ');
 b.set(25,10,'D').set(25,11,'X');c(b,25,9,27,9,27,13,25,13);b.set(21,14,'D').set(21,15,'X');
 b.set(14,17,'#').set(14,18,' ');
 const passages={keys:[],portals:[],doors:[{id:'access-west',seal:'sun' as const,x:6,y:5},{id:'access-east',seal:'sun' as const,x:22,y:5},{id:'exit',seal:'sun' as const,x:14,y:2}]};
 const keyCarriers=[{id:'first',seal:'sun' as const,x:17,y:3,direction:'left' as const},{id:'return',seal:'sun' as const,x:14,y:18,direction:'up' as const}];
 const first='wait 30; key first';
 const west=`${first}; walk 6 6; harvest 2 7 5 10; key return; walk 6 6; walk 14 1`;
 const east=`${first}; walk 22 7; move right; wait 2; walk 25 9; harvest 20 9 8 6; key return; walk 22 6; walk 14 1`;
 add('94','Zwei Schlüssel, drei Türen','Two Keys, Three Doors',b,6,{west,east,crossSeam:`${first}; walk 6 6; harvest 2 7 5 4; walk 14 16; harvest 20 9 8 6; key return; walk 6 6; walk 14 1`},'Die eingeschlossenen Schlüsselträger öffnen ihre Nischen nach der Warnung selbst. Wähle eine Zugangstür: links zwei ruhige Seitenadern, rechts eine Felsversetzung und kürzere Rückverbindung. Hole hinten den zweiten Sonnenschlüssel und bewahre ihn für die Ausgangstür. Beide Adern treffen hinten zusammen.','The confined key carriers open their niches after their warning. Choose an entrance: two quiet side seams on the left, a boulder push and a shorter rear connection on the right. Retrieve the second sun key at the back and save it for the exit door. Both seams meet at the back.',{passages,keyCarriers});
}
