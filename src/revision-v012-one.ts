import {CaveDesign, corridor} from './cave-design';
import type {LevelDefinition} from './core/types';

const workshopApproach = 'walk 13 9; walk 13 8; snap up';
const workshopPush = 'walk 13 9; walk 11 9; walk 11 7; move right; walk 12 4';
const workshopExit = 'walk 14 4; walk 16 4; walk 18 4; walk 20 2';
export const workshopRoutes = {
  pocket: `${workshopApproach}; walk 15 9; ${workshopPush}; ${workshopExit}`,
  upper: `${workshopApproach}; ${workshopPush}; walk 12 2; walk 10 2; walk 9 4; ${workshopExit}`,
};

const leftDrop = 'walk 11 7; snap right; wait 6';
const rightDrop = 'walk 15 7; snap left; wait 6';
const pocket = 'walk 12 9; walk 12 12; walk 8 12; walk 12 12; walk 12 9';
const upperSpur = 'walk 17 3; walk 18 2; walk 21 5; walk 19 5';
const directReturn = 'walk 14 9; walk 14 12; walk 20 12';
const longReturn = 'walk 6 9; walk 6 15; walk 23 15; walk 23 12; walk 20 12';
export const galleryRoutes = {
  left: `${pocket}; ${leftDrop}; walk 12 6; walk 11 3; ${directReturn}`,
  right: `${rightDrop}; ${pocket}; walk 14 6; walk 11 3; ${longReturn}`,
  recovery: `${leftDrop}; walk 12 6; walk 11 3; ${upperSpur}; ${directReturn}`,
};

function reviseWorkshop(l: LevelDefinition): LevelDefinition {
  const b = new CaveDesign(l.width, l.height, l);
  b.set(20, 4, '.').set(15, 9, 'D');
  b.rect(9, 2, 11, 4, '#').rect(10, 2, 11, 2).set(10, 3, '.').set(10, 4, '.').set(9, 4, 'D');
  return {...l, map:b.map(), route:workshopRoutes.pocket,
    hint:'Räume rechts vom Stein die Erde von unten weg. Hinter deiner Arbeitsnische liegt ein Diamant. Holst du ihn vor dem Schub, reichen oben die Funde am Ausgangsweg. Sonst führt am Aufstieg ein Seitenstollen nach links.',
    solution:'Von der rechten Nische aus die Erde über dir entfernen und den Diamanten rechts in der Sackgasse holen. Links vom Fels schieben, durch die frei gewordene Öffnung aufsteigen und die drei Diamanten auf dem Weg zum Ausgang sammeln. Wer sofort schiebt, findet den Ersatzdiamanten im oberen Weststollen.',
    english:{name:'Room to push',subtitle:'One free space changes everything',hint:'Clear the earth to the right of the rock from below. A diamond lies beyond your work alcove. Take it before the push and the gems along the exit route will suffice. Otherwise, follow the upper side tunnel left from the climb.'}};
}

function reviseGallery(l: LevelDefinition): LevelDefinition {
  const b = new CaveDesign(l.width, l.height);
  corridor(b, 6, 9, 17, 9);
  corridor(b, 11, 9, 11, 7);
  corridor(b, 15, 9, 15, 7);
  for (const x of [12, 14]) {
    b.set(x, 6, 'M').set(x, 7, '.').rect(x, 8, x, 12, ' ');
  }
  b.set(13, 6, 'R').set(13, 7, 'R');
  corridor(b, 13, 6, 13, 3, 11, 3);
  corridor(b, 13, 3, 17, 3, 17, 2, 21, 2, 21, 5, 19, 5);
  corridor(b, 12, 12, 8, 12);
  corridor(b, 14, 12, 23, 12);
  corridor(b, 6, 9, 6, 15, 23, 15, 23, 12);
  b.set(8, 9, 'P').set(8, 12, 'D').set(9, 12, 'D').set(11, 3, 'D')
    .set(18, 2, 'D').set(19, 5, 'D').set(20, 12, 'E');
  return {...l, map:b.map(), quota:9, route:galleryRoutes.left,
    lookouts:[{at:{x:11,y:7},room:{x:7,y:5,width:14,height:9}},{at:{x:15,y:7},room:{x:7,y:5,width:14,height:9}}],
    hint:'Die Smaragde neben dem oberen Fels ruhen auf Erde. Grabe eines der beiden Erdfelder von der Seite weg. Links rollt der Fels in den Zugang zur Diamanttasche, rechts in den kurzen Heimweg. Du kannst die Tasche vorher leeren. Für einen frühen Linksabwurf gibt es Ersatz im oberen Seitenstollen.',
    solution:'Vor dem Linksabwurf die beiden unteren Diamanten bergen. Von (11,7) rechts graben und den Fels ausrollen lassen. Durch die freie Stapelstelle zum Diamanten im oberen Weststummel klettern. Rechts über den kurzen Schacht zurück. Beim Rechtsabwurf bleibt die Tasche für später zugänglich und der untere Außenbogen führt zum Ausgang. Nach frühem Linksabwurf liefern die beiden Diamanten im oberen Seitenstollen Ersatz.',
    english:{name:'The rolling gallery',subtitle:'Stone upon stone',hint:'Each emerald rests on a patch of earth. Dig one from the side. The rock rolls left into the diamond pocket entrance or right into the short way home. You can empty the pocket first. After an early drop to the left, the upper side tunnel holds spare diamonds.'}};
}

export function reviseOne(l: LevelDefinition): LevelDefinition {
  switch (l.id) {
    case '02': return {...l, lookouts:[{at:{x:9,y:5},room:{x:7,y:3,width:6,height:10}}]};
    case '03': return reviseWorkshop(l);
    case '04': return reviseGallery(l);
    case '05': {
      const b=new CaveDesign(l.width,l.height,l);
      b.set(16,6,'.').set(15,7,'.').set(16,8,'D').set(16,9,'X');
      b.set(24,3,'.').set(21,15,'E');
      return {...l,map:b.map(),route:l.route.replace('walk 16 6','walk 16 8').replace('walk 24 3','walk 21 15'),
        lookouts:[{at:{x:12,y:6},room:{x:9,y:4,width:9,height:8}},{at:{x:15,y:6},room:{x:9,y:4,width:9,height:8}}],
        hint:'Der erste Diamant liegt unten an der Kurve. Beobachte von oben, auf welcher Seite der Käfer abbiegt. Blau hält sich rechts, Lila links. Ein Schimmer kündigt den Wechsel an.',
        solution:'Über der Abzweigung den Fels rechts auslösen oder eine Lücke abwarten. Bei der ersten Ader hinunter und wieder hinauf, dann mit den drei übrigen Diamanten zum unteren Ausgang.',
        english:{...l.english!,hint:'The first diamond lies on the bend below. Watch which way the beetle turns from the upper gallery. Blue keeps right, purple keeps left. A shimmer warns of the change.'}};
    }
    case '06': {
      const b = new CaveDesign(l.width, l.height, l);
      b.set(20, 11, '.').set(10, 8, '.').set(9, 8, 'D');
      return {...l,map:b.map(),route:l.route.replace('walk 10 9; wait 62','walk 10 8; snap left; wait 60').replace('walk 20 11; ',''),
        lookouts:[{at:{x:10,y:8},room:{x:8,y:6,width:11,height:6}}],
        hint:'Schiebe den Fels in den Eingang, wenn der Käfer oben in der Bucht ist. Zieh dich links in die Nische zurück. Während der Käfer rot pulsiert, kannst du dort einen Diamanten bergen. Nach sechs Sekunden bricht die Mauer. Zwei weitere Diamanten liegen dahinter.',
        solution:'Von (11,9) den Fels nach rechts schieben, sobald der Käfer oben steht. Nach links bis (10,9) zurückweichen und in die Nische darüber steigen. Links den Diamanten nehmen. Die Explosion vom Rückzugsplatz aus beobachten, im geöffneten Ostgang zwei Diamanten holen und rechts aufsteigen.',
        english:{...l.english!,hint:'Push the rock across the entrance when the beetle is at the top of the alcove. Retreat left to the recess. As the beetle pulses red, reach for the diamond there. The masonry breaks after six seconds. Two more diamonds lie beyond it.'}};
    }
    case '07': return {...l, lookouts:[{at:{x:16,y:5},room:{x:6,y:3,width:19,height:10}}]};
    case '08': {
      const b=new CaveDesign(l.width,l.height,l);
      // The lower eastern vein faces back into the hill. Leave a shelf above it.
      b.rect(24,14,30,18,'.').set(26,19,'.').set(27,19,'.');
      for(let y=14;y<=17;y++)b.set(26,y,y%2?'D':'M').set(27,y,'R').set(25,y,y===14||y%2?'.':' ');
      return {...l,map:b.map(),
        hint:'Im Westen ist rechts Platz zum Ausweichen. Schau dir unten im Osthang die Erdrippen noch einmal an. Auf welcher Seite kann der nächste Fels abrollen?',
        solution:'Die Westader von rechts abbauen. Im Osten zuerst von links an die untere Schicht gehen. Am Absatz die oberen vier Funde nachrutschen lassen und von unten greifen. Über den unteren Gang zum Ostrand.',
        english:{...l.english!,hint:'In the west, there is room to escape on the right. Check the ribs of earth again low on the eastern slope. Which way can the next rock roll?'}};
    }
    case '09': {
      const b = new CaveDesign(l.width, l.height, l);
      b.set(13, 9, '.').rect(16, 12, 19, 12);
      return {...l,map:b.map(),route:'walk 13 8; strike crystal-crawler right; walk 13 10; walk 15 10; snap down; walk 16 11; walk 16 12; walk 20 12; walk 20 14; walk 20 16',
        hint:'R1 hat einen einzigen Fels. Beobachte die Farbe am Auftreffpunkt und löse mit Graben plus Richtung aus, wenn der weiße Käfer darunter läuft. Steige unter deinem Standplatz in die Arena. Vom gefallenen Diamanten führt der untere Gang an beiden Smaragden vorbei zum Ausgang.',
        solution:'Von (13,8) R1 nach rechts auslösen, sobald der Fels den weißen Käfer treffen wird. Unter dem Bedienplatz hinabsteigen, den entstandenen Diamanten aus dem unteren Arenaweg nehmen und durch den neuen Querstollen zu den beiden Smaragden und zum Ausgang gehen.',
        english:{...l.english!,hint:'R1 holds a single rock. Watch the colour at the landing spot. Use Dig and a direction to release the rock so it hits the white beetle. Descend below your post into the arena. From the fallen diamond, the lower passage leads past both emeralds to the exit.'}};
    }
    case '10': return {...l,
      hint:'Denke an den Diamanten oben links. Am Riegel kannst du die Wache einsperren oder von oben treffen. Wie weit kommst du durch den unteren Bogen, solange die Wache noch pulsiert?',
      solution:'Nach dem zweiten Schub in den unteren Bogen abbiegen. Der Riegel hält die Wache auch vor der Explosion zurück. Alternativ in Deckung warten oder oben abwerfen und den gelandeten Fels wegschieben.',
      english:{...l.english!,hint:'Remember the upper left diamond. At the barrier, trap the guard or hit it from above. How far can you get around the lower bend while the guard is still pulsing?'},
      lookouts:[{at:{x:26,y:8},room:{x:24,y:4,width:12,height:8}}]};
    default: return l;
  }
}
