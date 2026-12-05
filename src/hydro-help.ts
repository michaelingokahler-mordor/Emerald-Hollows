export const HYDRO_HELP = {
  'In den giftigen Tiefen löst Säure Felsen und Edelsteine auf. Wer hineintritt, stirbt.':
    'In the Toxic Depths, acid dissolves rocks and gems. Stepping into acid is fatal.',
  'Tiefes Wasser sperrt den Weg. Felsen und Edelsteine sinken zu Boden. Bediene den Schleusenhebel, um das Becken Schicht für Schicht zu leeren. Käfer können dir über den trockenen Boden folgen.':
    'Deep water blocks the way. Rocks and gems sink to the bottom. Operate the sluice lever to drain the basin one row at a time. Beetles can follow you across the dry bed.',
  'Nur Felsen sinken durch Treibsand. Jeder Sandabschnitt hält den Fels gleich lange auf. Beobachte seine Bewegung am unteren Rand, bevor du den Schacht kreuzt.':
    'Only rocks sink through quicksand. Each sand tile delays a rock for the same time. Watch the lower edge before crossing the chute.'
};

export const HYDRO_HELP_HTML = Object.keys(HYDRO_HELP).map(text => '<p>' + text + '</p>').join('');
