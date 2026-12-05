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
const both='walk 8 7; snap up; walk 8 6; snap left; walk 8 10; walk 12 7; snap up; walk 12 6; snap right; walk 12 10';
const strike='walk 2 10; walk 2 2; walk 11 4; strike crystal-crawler left; harvest 4 4 13 3; walk 3 11';
const c98=cave('98','Begegnung auf dem Heimweg','Zwei geöffnete Umläufe, ein letzter Diamant.',
 'Die beiden Smaragde verschließen getrennte Käferumläufe. Berge beide und kehre über den äußeren Stollen zum Abwurf zurück. Beobachte die Farben: Erst die Fusion schafft den Kristallkäfer für den letzten Diamanten. Warte seitlich über der Abwurfspur und löse den einzigen Fels erst im richtigen Moment. Ein verpasster Umlauf lässt sich nachholen; Formenwechsel bleiben möglich. Der Sand hält den Diamanten, ein Fehlwurf sinkt dagegen in die Säure.',
 {name:'Meeting on the Way Home',subtitle:'Two opened circuits, one final diamond.',hint:'The two emeralds plug separate beetle circuits. Collect both and return through the outer passage to the drop. Watch their colours: fusion creates the crystal beetle needed for the last diamond. Wait beside the drop shaft and release the only rock at the right moment. A missed circuit can be retried; shape changes remain possible. Sand holds the diamond, but a missed rock sinks into acid.'},
 rendezvous,5,137,90,both+'; '+strike);

// Sand supports the diamond but admits the released rock. It also excludes a
// grab from below. The visible long return cannot outrun the five-tick sand.
const restraint=new CaveDesign(17,13).rect(1,1,15,11,'X');
restraint.rect(3,4,12,4,' ').rect(3,4,3,10,' ').rect(3,8,13,8,' ')
 .rect(3,9,7,10,'.').rect(7,8,7,10,'.')
 .set(3,10,'M').set(5,10,'M').set(7,10,'M').set(5,9,'D')
 .set(13,3,'R').set(13,4,'D').set(13,5,':').rect(13,6,13,7,' ')
 .set(14,8,'E').set(3,6,'P');
const vein='harvest 3 9 5 2';
const c99=cave('99','Lass ihn liegen','Eine Stütze ist wertvoller als ihre Punkte.',
 'Lass den Diamanten unter der Felslast liegen. Der Sand trägt ihn, lässt aber einen freigegebenen Fels durch. Stahlwangen verhindern vorheriges Abrollen. Die Seitenader reicht vollständig für die Quote; beide Arbeitsnischen bleiben erreichbar, wenn ein Kristall verrutscht. Kehre unten zurück: Der gefallene Fels würde direkt vor dem Ausgang stecken bleiben.',
 {name:'Leave It There',subtitle:'A support is worth more than its points.',hint:'Leave the diamond beneath the rock. Sand holds the diamond but admits a released rock. Steel cheeks prevent an early roll. The entire side seam covers the quota; both work niches remain accessible if a gem shifts. Return along the lower passage: a fallen rock would lodge immediately in front of the exit.'},
 restraint,6,19,60,vein+'; walk 14 8');
export const HEART_CAVES_C:LevelDefinition[]=[c98,c99];
export const HEART_ALTERNATES_C:Record<string,Record<string,string>>={
 '98':{missedCircuit:both+'; walk 2 10; walk 2 2; walk 11 4; wait 48; strike crystal-crawler left; harvest 4 4 13 3; walk 3 11'},
 '99':{eastFirst:'walk 7 9; harvest 3 9 5 2; walk 14 8'}
};
