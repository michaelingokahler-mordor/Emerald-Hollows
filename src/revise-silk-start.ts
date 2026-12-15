import type {LevelDefinition} from './core/types';

export const firstTorchAndOreRoute = 'walk 7 3; walk 12 10; walk 13 10; equip; snap right; walk 12 10; cool; equip; harvest 14 8 8 4; harvest 17 12 5 6; harvest 24 13 8 6';

export function reviseSilkStart(level: LevelDefinition): LevelDefinition {
  if (!['41', '42', '43', '44'].includes(level.id)) return level;
  const rows = level.map.map(row => [...row]);
  function write(x: number, y: number, tiles: string) {
    rows[y].splice(x, tiles.length, ...tiles);
  }
  let mechanisms = level.mechanisms;
  let silk = level.silk;
  let lookouts = level.lookouts;
  let route = level.route;
  let hint: string;
  let englishHint: string;

  switch (level.id) {
    case '41': {
      // Both routes leave the entrance over one connected web before the upper and lower paths divide.
      write(1, 9, 'P   ');
      silk = {...silk!, spiders:[{x:9,y:6,direction:'right'}], webs:[...silk!.webs, {x:2,y:9}, {x:3,y:9}, {x:4,y:9}]};
      // The seam has its own floor. Its gems cannot fall into the spider's island.
      write(7, 2, '..D...M....D...M...');
      write(25, 3, '.');
      const entrance = {x:0, y:3, width:14, height:10};
      lookouts = [1,2,3].map(x => ({at:{x,y:9}, room:entrance}));
      hint = 'Der erste Schritt auf den Faden ruft die Spinne. Im Netz kommst du langsamer voran. Biegst du am linken Schacht nach oben ab, reichen die zwei Diamanten und zwei Smaragde der Erdader zum Öffnen des Ausgangs. Oder locke die Spinne weiter nach Westen und wechsle auf den unteren Bogen. Seine Taschen enthalten mehr Erz.';
      englishHint = 'Your first step on silk calls the spider. Walking on webs slows you down. Turn up the left shaft and the two diamonds and two emeralds in the dirt seam will open the exit. Or draw the spider farther west and take the lower bend. Its pockets hold more ore.';
      break;
    }
    case '42': {
      // A one-way-in ore shelf beside the rescue station; steel separates it from the outer mine.
      write(2, 4, 'M.P');
      write(12, 10, '#');
      write(8, 11, 'D..M...D');
      write(21, 6, 'D');
      write(21, 7, '.');
      mechanisms = {
        ...mechanisms!,
        gates: [...mechanisms!.gates, {id:'SHELF', label:'G1', x:12, y:10, open:false}],
        levers: mechanisms!.levers.map(lever => lever.id === 'G1' ? {...lever, gates:[...lever.gates, 'SHELF']} : lever),
      };
      hint = 'G1 öffnet die äußere Runde, das Futtertor und die Erznische unter der Käferbahn. Am Kokon hast du 15 Sekunden für die Rettung mit Hacke und Richtung. Der befreite Käfer bleibt drei Sekunden betäubt. Über seiner Bahn steckt ein Diamant in der Decke. Du kannst auch auf der Außenrunde sammeln, während der Kokon reift.';
      englishHint = 'G1 opens the outer loop, the feeding gate and the ore shelf below the beetle track. You have 15 seconds to free a beetle with the pickaxe and a direction. It stays stunned for three seconds. Look for a diamond in the ceiling above its path. You can also keep mining on the outer loop while the cocoon matures.';
      break;
    }
    case '43':
      // Eleven placed points leave room for a living second spider, but never for two untouched webs and no ruby.
      write(6, 3, '.');
      write(28, 14, 'M');
      write(31, 16, 'M');
      write(31, 21, ' ');
      write(12, 13, 'M....');
      write(32, 15, '..');
      for (let y = 4; y < 15; y++) write(33, y, '.');
      write(30, 17, '.');
      write(33, 5, 'M');
      route = firstTorchAndOreRoute + '; walk 24 15; walk 24 12; equip; snap up; walk 24 15; cool; equip; harvest 23 8 7 5; walk 32 4';
      hint = 'Die Mine enthält elf der zwölf Punkte. Hole einen Spinnenrubin. E oder die Werkzeugtaste wechselt zur Fackel. Zünde einen benachbarten Faden und geh zurück. Auch die Käferexplosion bei G1 entzündet das erste Netz. Am zweiten Netz kannst du mit der Hacke die östliche Erdnaht zum Ausgang öffnen oder für einen weiteren Rubin Feuer legen.';
      englishHint = 'The mine holds eleven of the twelve points. Collect a spider ruby. Press E or the tool button to equip the torch. Light an adjacent thread and step back. The beetle explosion at G1 can also light the first web. At the second web, dig the eastern dirt seam to the exit with your pickaxe or set another fire for a ruby.';
      break;
    default:
      // An upper district control opens a second gallery exit below the open web field.
      for (let y = 14; y <= 22; y++) write(37, y, '.');
      write(36, 22, '.');
      write(37, 18, '#');
      write(26, 3, '#');
      mechanisms = {
        ...mechanisms!,
        gates: [...mechanisms!.gates, {id:'GALLERY', label:'G2', x:37, y:18, open:false}],
        levers: [...mechanisms!.levers, {id:'G2', label:'G2', x:26, y:3, gates:['GALLERY'], dispensers:[]}],
      };
      hint = 'Im offenen Netzfeld kannst du dicht an der Spinne vorbei zur Quote kommen. In der nördlichen Diamantkluft öffnet G2 den Außenschacht der unteren Felsgalerie. Mit diesem Rückweg kannst du das offene Netzfeld ganz auslassen. Ohne G2 führt der Heimweg aus der Galerie durch das östliche Feld. Nimm die Felsstützen in der Galerie von der Seite.';
      englishHint = 'The open web field lets you reach the quota by slipping past the spider. G2 in the northern diamond cleft opens the outer shaft of the lower rock gallery. This return lets you skip the open web field altogether. With G2 closed, the way home from the gallery runs through the eastern field. Work on the gallery rock supports from the side.';
  }
  return {...level, mechanisms, silk, lookouts, map:rows.map(row => row.join('')), route, hint, solution:hint, english:{...level.english!, hint:englishHint}};
}
