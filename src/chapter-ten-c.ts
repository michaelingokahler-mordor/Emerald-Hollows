import {CaveDesign} from './cave-design';
import {ROOT_RULES_VERSION,type LevelDefinition} from './core/types';
const cave=(id:string,name:string,subtitle:string,hint:string,english:NonNullable<LevelDefinition['english']>,b:CaveDesign,quota:number,parTicks:number,timeSeconds:number,route:string):LevelDefinition=>({id,name,subtitle,hint,english,solution:hint,width:b.width,height:b.height,map:b.map(),quota,parTicks,timeSeconds,route,rulesVersion:ROOT_RULES_VERSION,difficulty:3});

// Two independently plugged patrol circuits share the central strike gallery.
const rendezvous=new CaveDesign(21,13).rect(1,1,19,11,'X');
rendezvous.rect(4,4,6,6,' ').set(5,5,'X').set(4,4,'>')
 .rect(14,4,16,6,' ').set(15,5,'X').set(16,4,'l')
 .rect(7,6,13,6,' ').set(7,6,'M').set(13,6,'M')
 .rect(8,7,8,10,'.').rect(12,7,12,10,'.').rect(2,10,12,10,'.')
 .rect(2,2,2,10,'.').rect(2,2,11,2,'.').rect(11,2,11,4,'.')
 .set(10,3,'R').set(10,4,'.').set(10,5,' ').set(10,7,':').set(10,8,'!')
 .set(10,10,'P').set(3,11,'E');
// The western blue patrol passes the inner wall, then comes around
// the bottom again. The intact plugs protect the starting lookout.
const watch='until 6 5 crawler; until 5 6 crawler';
const both='walk 8 7; snap up; walk 8 6; snap left; walk 8 10; walk 12 7; snap up; walk 12 6; snap right; walk 12 10';
const strike='walk 2 10; walk 2 2; walk 11 4; strike crystal-crawler left; harvest 4 4 13 3; walk 3 11';
const c98=cave('98','Begegnung auf dem Heimweg','Zwei geöffnete Umläufe, ein letzter Diamant.',
 'Beobachte links den blauen Käfer vom geschützten Start aus. Er zieht an der Innenwand hoch und kommt unten wieder vorbei. Erst die Smaragde herauslösen, dann am Abwurf auf den weißen Käfer warten. Verpasst du ihn, lass die Erde stehen und beobachte die nächste Runde. Ein Fehlwurf kostet den einzigen Fels.',
 {name:'Meeting on the Way Home',subtitle:'Two opened circuits, one final diamond.',hint:'Watch the blue beetle on the left from the sheltered start. It climbs the inner wall and comes round the bottom again. Remove the emeralds, then wait at the drop for the white beetle. If you miss a pass, leave the earth in place and watch the next lap. A bad throw costs your only rock.'},
 rendezvous,5,152,90,[watch,both,strike].join('; '));

// Sand supports the diamond but admits the released rock. It also excludes a
// grab from below. The visible long return cannot outrun the five-tick sand.
const restraint=new CaveDesign(17,13).rect(1,1,15,11,'X');
restraint.rect(3,4,12,4,' ').rect(3,4,3,10,' ').rect(3,8,13,8,' ')
 .rect(3,9,7,10,'.').rect(7,8,7,10,'.')
 .set(3,10,'M').set(5,10,'M').set(7,10,'M').set(5,9,'D')
 .set(13,3,'R').set(13,4,'D').set(13,5,':').rect(13,6,13,7,' ')
 .set(14,8,'E').set(12,4,'P');
const vein='harvest 3 9 5 2';
const c99=cave('99','Lass ihn liegen','Eine Stütze ist wertvoller als ihre Punkte.',
 'Ein Diamant liegt gleich neben dir. Wohin fällt der Fels, wenn du ihn nimmst? Vergleiche die Punkte der Seitenader mit deiner Quote.',
 {name:'Leave It There',subtitle:'A support is worth more than its points.',hint:'A diamond sits right beside you. Where will the rock land if you take it? Compare the value of the side vein with your quota.'},
 restraint,6,30,60,vein+'; walk 14 8');
c98.lookouts=[{at:{x:10,y:10},room:{x:3,y:3,width:15,height:9}},{at:{x:11,y:4},room:{x:7,y:2,width:8,height:8}}];
c99.lookouts=[{at:{x:12,y:4},room:{x:3,y:2,width:13,height:10}}];
export const HEART_CAVES_C:LevelDefinition[]=[c98,c99];
export const HEART_ALTERNATES_C:Record<string,Record<string,string>>={
 '98':{immediate:both+'; '+strike,missedCircuit:watch+'; '+both+'; walk 2 10; walk 2 2; walk 11 4; wait 48; strike crystal-crawler left; harvest 4 4 13 3; walk 3 11'},
 '99':{eastFirst:'walk 7 9; harvest 3 9 5 2; walk 14 8'}
};
