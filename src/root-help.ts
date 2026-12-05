export const ROOT_HELP = {
  'In den Wurzelkammern wacht ein Corruption-Kern auf, sobald neben ihm ein Gang frei wird. Alle 1,2 Sekunden wächst die Ranke in die markierten Nachbarfelder. Verlasse den hellen Ring vor dem nächsten Schub.':
    'In the Root Chambers, a Corruption bud wakes when a passage opens beside it. Every 1.2 seconds its roots spread into the marked neighbouring squares. Leave the bright ring before the next pulse.',
  'Erde, Felsen, geschlossene Tore und tiefes Wasser halten die Wurzeln auf. Fehlt einer wachen Ranke ringsum der Platz, wird jeder ihrer Kerne zu einem Diamanten. Die übrigen Wurzelfelder versteinern und können Felsen und Kristalle tragen.':
    'Dirt, boulders, closed gates and deep water stop the roots. When a growing vine runs out of space, each bud becomes a diamond. The rest hardens into a crust that can support rocks and gems.'
};

export const ROOT_HELP_HTML = Object.keys(ROOT_HELP).map(text => '<p>' + text + '</p>').join('');
