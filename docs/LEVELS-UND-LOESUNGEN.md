# Die Höhlen – Entwurf und Lösungen

Lokale Kampagnenfassung. Alle Lösungen wurden im Normalspiel mit aktiven Gegnern, Schwerkraft und Countdown ausgeführt und als Replay erneut geprüft. Ein Lösungsreplay beweist Lösbarkeit; es ersetzt kein menschliches Urteil über Spielspaß.

Legende: X Außenwand, # Mauer, . Erde, Leerzeichen Gang, P Spieler, E Ausgang, R Fels, W Corruption-Kern, ! Säure, ~ tiefes Wasser, : Treibsand, M Smaragd, D Diamant, C weißer Diamantkäfer, >/< /^/v blaue Krabbler mit Startausrichtung; u/r/d/l lila Krabbler; H hartes Muttergestein; 1/2/3/4 Grabe-Käfer (oben/rechts/unten/links). Goldene Schlüsselträger, Gehege und Geräte werden unter jeder Karte gesondert angegeben. strike = reguläre benachbarte Aktion zeitlich auf einen Treffer abstimmen; trap/capture = erst bei tatsächlicher Gefangenschaft schließen; clear = auf freien Durchgang warten; key = freigesetzten Schlüssel regulär sammeln. cross = das nächste freie Fenster beobachten und die markierte Strecke in einem Zug queren. use = frische Hebelbetätigung mit anschließendem Loslassen; until = auf Käfer an der angegebenen Koordinate warten; harvest = alle erreichbaren Edelsteine im bezeichneten Bereich mit regulären Bewegungseingaben sammeln.

## 01 – Die erste Schicht

Ein Licht im Dunkeln. 18 × 12 Felder, Quote 8, 13 Sekunden, Schwierigkeit 1/3.

Den ersten Smaragd nebenan aufnehmen. Die westliche Kammer absuchen, durch den unteren Durchgang wechseln und den Diamanten holen. Dann zum Ausgang im Nordosten.

Hinweis: Leertaste + Richtung sammelt nebenan, ohne dass du dich bewegst. Smaragde zählen 1, Diamanten 3. Du kannst auch nach oben graben.

Geprüfter Durchlauf: 36 Takte / 3.6 Sekunden, 8 Kristallpunkte, 8 Wertungspunkte. Replay: public/replays/01.json.

```text
XXXXXXXXXXXXXXXXXX
X···.....#.......X
X·P·M.M..#.....E.X
X........#.###...X
X.###..M.#.###...X
X........#.###...X
X....M...#.......X
X................X
X..M..###....D...X
X........#.......X
X........#.......X
XXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 3 2
snap right
walk 6 2
walk 7 4
walk 5 6
walk 3 8
walk 5 7
walk 10 7
walk 12 7
walk 12 8
walk 13 8
walk 15 8
walk 15 2
```

## 02 – Unter Last

Erst denken. Dann graben.. 22 × 14 Felder, Quote 10, 9 Sekunden, Schwierigkeit 1/3.

Bis zum Seitengang gehen, von (9,5) nach rechts untergraben und den Stein in den Schacht fallen lassen. Danach die Kristalle im rechten Gang sammeln.

Hinweis: Der Stein versperrt den Gang. Geh links unter ihn, grabe von der Seite seine Stütze weg und warte in Sicherheit.

Geprüfter Durchlauf: 28 Takte / 2.8 Sekunden, 10 Kristallpunkte, 10 Wertungspunkte. Replay: public/replays/02.json.

```text
XXXXXXXXXXXXXXXXXXXXXX
X####################X
X####################X
X###R################X
X#P.......RM.D.D.D.E#X
X#.....#··.#######.##X
X#.....###·#######.##X
X#.....###·#.......##X
X#.###.###·#.......##X
X#.....###·#.......##X
X#.....###·#.......##X
X#.....###·#.......##X
X####################X
XXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 8 4
walk 8 5
walk 9 5
snap right
wait 8
walk 9 4
walk 11 4
walk 13 4
walk 15 4
walk 17 4
walk 19 4
```

## 03 – Platz zum Schieben

Ein freier Platz verändert alles. 24 × 16 Felder, Quote 12, 10 Sekunden, Schwierigkeit 2/3.

Von der rechten Nische aus die Erde über dir entfernen und den Diamanten rechts in der Sackgasse holen. Links vom Fels schieben, durch die frei gewordene Öffnung aufsteigen und die drei Diamanten auf dem Weg zum Ausgang sammeln. Wer sofort schiebt, findet den Ersatzdiamanten im oberen Weststollen.

Hinweis: Räume rechts vom Stein die Erde von unten weg. Hinter deiner Arbeitsnische liegt ein Diamant. Holst du ihn vor dem Schub, reichen oben die Funde am Ausgangsweg. Sonst führt am Aufstieg ein Seitenstollen nach links.

Geprüfter Durchlauf: 35 Takte / 3.5 Sekunden, 12 Kristallpunkte, 12 Wertungspunkte. Replay: public/replays/03.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXX
X######################X
X#########..........E.#X
X#########.#..........#X
X########D.#..D.D.D...#X
X###########.##########X
X###########.##########X
X##########.R.#########X
X##########.#.#########X
X#.P...........D#######X
X#...#.R###############X
X#...#..###############X
X####...###############X
X#......###############X
X#......###############X
XXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 13 9
walk 13 8
snap up
walk 15 9
walk 13 9
walk 11 9
walk 11 7
move right
walk 12 4
walk 14 4
walk 16 4
walk 18 4
walk 20 2
```

## 04 – Die rollende Galerie

Stein auf Stein. 28 × 18 Felder, Quote 9, 15 Sekunden, Schwierigkeit 2/3.

Vor dem Linksabwurf die beiden unteren Diamanten bergen. Von (11,7) rechts graben und den Fels ausrollen lassen. Durch die freie Stapelstelle zum Diamanten im oberen Weststummel klettern. Rechts über den kurzen Schacht zurück. Beim Rechtsabwurf bleibt die Tasche für später zugänglich und der untere Außenbogen führt zum Ausgang. Nach frühem Linksabwurf liefern die beiden Diamanten im oberen Seitenstollen Ersatz.

Hinweis: Die Smaragde neben dem oberen Fels ruhen auf Erde. Grabe eines der beiden Erdfelder von der Seite weg. Links rollt der Fels in den Zugang zur Diamanttasche, rechts in den kurzen Heimweg. Du kannst die Tasche vorher leeren. Für einen frühen Linksabwurf gibt es Ersatz im oberen Seitenstollen.

Geprüfter Durchlauf: 54 Takte / 5.4 Sekunden, 11 Kristallpunkte, 11 Wertungspunkte. Replay: public/replays/04.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
X##########################X
X################.D...#####X
X##########D......###.#####X
X############.#######.#####X
X############.#####D..#####X
X###########MRM############X
X##########..R..###########X
X##########.·#·.###########X
X#####..P...·.·...#########X
X#####.#####·#·############X
X#####.#####·#·############X
X#####.#DD..·#·.....E...###X
X#####.################.###X
X#####.################.###X
X#####..................###X
X##########################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 12 9
walk 12 12
walk 8 12
walk 12 12
walk 12 9
walk 11 7
snap right
wait 6
walk 12 6
walk 11 3
walk 14 9
walk 14 12
walk 20 12
```

## 05 – Der Schieferkrabbler

Ein berechenbarer Gegner. 28 × 18 Felder, Quote 12, 10 Sekunden, Schwierigkeit 3/3.

Beobachte die Verzweigung aus der sicheren oberen Galerie. Blau folgt rechts, Lila links. Nach wiederholten gleichen Runden kündigt ein Schimmer den Wechsel an. Der Felsabwurf bleibt eine Möglichkeit, den Weg zu sichern.

Hinweis: Beobachte die Verzweigung aus der sicheren oberen Galerie. Blau folgt rechts, Lila links. Nach wiederholten gleichen Runden kündigt ein Schimmer den Wechsel an. Der Felsabwurf bleibt eine Möglichkeit, den Weg zu sichern.

Geprüfter Durchlauf: 47 Takte / 4.7 Sekunden, 12 Kristallpunkte, 17 Wertungspunkte. Replay: public/replays/05.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXX....EXXX
XXXXXXXXXXXXXXXXXXXX.....XXX
XXXXXXXXXXXXXRXXXXXX.....XXX
XXP.............D.D.D.D..XXX
XX.....RXXXXX·XXXXXXXXXX.XXX
XX......XXXXX···XXXXXXXX.XXX
XX......XX···^X·XXXXXXXX.XXX
XX.XXX..XXXXX···XXXXX.....XX
XX.XXX..XXXXXXXXXXXXX.....XX
XX......XXXXXXXXXXXXX.....XX
XX......XXXXXXXXXXXXX.....XX
XX......XXXXXXXXXXXXX.....XX
XXXXXXXXXXXXXXXXXXXXX.....XX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "pits": []
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 12 6
strike crawler right
walk 16 6
walk 18 6
walk 20 6
walk 22 6
walk 24 6
walk 24 3
```

## 06 – Sechs Sekunden bis zum Durchbruch

Die wandelbare Mine. 28 × 18 Felder, Quote 9, 30 Sekunden, Schwierigkeit 2/3.

Von (11,9) den Fels nach rechts schieben, sobald der Käfer oben steht. Nach links bis (10,9) zurückweichen und in die Nische darüber steigen. Links den Diamanten nehmen. Die Explosion vom Rückzugsplatz aus beobachten, im geöffneten Ostgang zwei Diamanten holen und rechts aufsteigen.

Hinweis: Schiebe den Fels in den Eingang, wenn der Käfer oben in der Bucht ist. Zieh dich links in die Nische zurück. Während der Käfer rot pulsiert, kannst du dort einen Diamanten bergen. Nach sechs Sekunden bricht die Mauer. Zwei weitere Diamanten liegen dahinter.

Geprüfter Durchlauf: 101 Takte / 10.1 Sekunden, 9 Kristallpunkte, 14 Wertungspunkte. Replay: public/replays/06.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXEXXX
XXX.......XXXXXXXXXXXXXX.XXX
XXX.XXXXX.XXXXXXXXXXXXXX.XXX
XXX.XXXXX.XXXXXXXXXXXXXX.XXX
XXX.X.....XXXXXXXXXXXXXX.XXX
XXX.XXXXXD.XXX·#.D......DXXX
XXX.XXXXXX..R·^#XXXX.XXXXXXX
XXXP.......XXXXXXXXX.XXXXXXX
XXX.XXXXXX.XXXXXXXXX.XXXXXXX
XXX.XXXXXX.XXXXXXXXX.XXXXXXX
XXX.XXXXXX.XXXXXXXXX......XX
XXX........XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 11 9
until 14 8 beetle
move right
walk 10 8
snap left
wait 60
walk 17 8
walk 24 8
walk 24 3
```

## 07 – Der richtige Augenblick

Vorbereiten, treffen, Platz schaffen. 28 × 19 Felder, Quote 9, 25 Sekunden, Schwierigkeit 3/3.

Grabe zuerst den Zwischenboden im Fallschacht von der linken Nische aus frei. Kehre zum oberen Bedienplatz zurück und ziele auf den Käfer. Der gelandete Fels versperrt danach den Gang: Schiebe ihn nach rechts bis in die Grube. Die drei Diamanten liegen im unteren Rückweg.

Hinweis: Grabe zuerst den Zwischenboden im Fallschacht von der linken Nische aus frei. Kehre zum oberen Bedienplatz zurück und ziele auf den Käfer. Der gelandete Fels versperrt danach den Gang: Schiebe ihn nach rechts bis in die Grube. Die drei Diamanten liegen im unteren Rückweg.

Geprüfter Durchlauf: 86 Takte / 8.6 Sekunden, 9 Kristallpunkte, 14 Wertungspunkte. Replay: public/replays/07.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXRXXXXXXXXXX
XX.P..............XXXXXXXXXX
XXXXXXXXXX.XXXXX.·XXXXXXXXXX
XXXXXXXXXX.XXXXX..XXXXXXXXXX
XXXXXXXXXX.XXXXXX·XXXXXXXXXX
XXXXXXXXXX.XXXXXX·XXXXXXXXXX
XXXXXXXXXX.......·····<··XXX
XXXXXXXXXXXXXXXXXXXXXXX.·XXX
XXXXXXEXXXXXXXXXXXXXXXX.·XXX
XXXXXX.XXXXXXXXXXXXXXXX.·XXX
XXXXXX....D.....D....D..·XXX
XXXXXXXXXXXXXXXXXXXXXXXX·XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 16 7
snap right
walk 16 5
strike beetle right
walk 10 5
walk 10 10
walk 16 10
move right
move right
move right
move right
move right
move right
move right
wait 6
walk 23 14
walk 21 14
walk 16 14
walk 10 14
walk 6 14
walk 6 12
```

## 08 – Die schweren Adern

Jeder Fund verändert den Hang. 36 × 25 Felder, Quote 40, 30 Sekunden, Schwierigkeit 3/3.

Links der Edelsteinsäulen stehen schwere Felsstapel; rechts ist Platz zum Ausweichen. Kleine Erdrippen halten die Edelsteine anfangs fest. Baue von der freien Seite aus ab und beobachte nach jedem Fund die Auflagen darüber. Entfernte Edelsteine geben die Rollbahn der Felsen frei. Halte dich nicht unter ihnen auf. Unten patrouillieren zwei Käfer.

Hinweis: Links der Edelsteinsäulen stehen schwere Felsstapel; rechts ist Platz zum Ausweichen. Kleine Erdrippen halten die Edelsteine anfangs fest. Baue von der freien Seite aus ab und beobachte nach jedem Fund die Auflagen darüber. Entfernte Edelsteine geben die Rollbahn der Felsen frei. Halte dich nicht unter ihnen auf. Unten patrouillieren zwei Käfer.

Geprüfter Durchlauf: 109 Takte / 10.9 Sekunden, 40 Kristallpunkte, 45 Wertungspunkte. Replay: public/replays/08.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXP.............................EXX
XXX.XXXXXXXXXXXX.XXXXXXXXXXX.XXXX.XX
XXX.XXXX......··.··XXXXXXXXX.XXXX.XX
XXX.XXXX....RM·····XXXXXXXXX.XXXX.XX
XXX.XXXX....RD.····XXXXXXXXX.XXXX.XX
XXX.XXXX....RM·····XXXXXXXXX.XXXX.XX
XXX.XXXX....RD.····X.....···.··XX.XX
XXX.XXXX....RM·····X....RM·····XX.XX
XXX.XXXX....RD.····X....RD.····XX.XX
XXX.XXXX....RM·····X....RM·····XX.XX
XXX.XXXX....RD.····X....RD.····XX.XX
XXX.XXXX....RM·····X....RM·····XX.XX
XXX.XXXX....RD.····X....RD.····XX.XX
XXX.XXXX....RM·····X....RM·····XX.XX
XXX.XXXX....RD.····X....RD.····XX.XX
XXX.XXXX......·····X......·····XX.XX
XXX.XXXX......·····X......·····XX.XX
XXX.XXXX......····<X......····<XX.XX
XXX...............................XX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
harvest 8 5 11 15
harvest 20 9 11 11
walk 33 21
walk 33 3
```

## 09 – Ein kostbarer Gegner

Der Kristallkrabbler. 28 × 19 Felder, Quote 5, 10 Sekunden, Schwierigkeit 3/3.

Von (13,8) R1 nach rechts auslösen, sobald der Fels den weißen Käfer treffen wird. Unter dem Bedienplatz hinabsteigen, den entstandenen Diamanten aus dem unteren Arenaweg nehmen und durch den neuen Querstollen zu den beiden Smaragden und zum Ausgang gehen.

Hinweis: R1 hat einen einzigen Fels. Beobachte die Farbe am Auftreffpunkt und löse mit Graben plus Richtung aus, wenn der weiße Käfer darunter läuft. Steige unter deinem Standplatz in die Arena. Vom gefallenen Diamanten führt der untere Gang an beiden Smaragden vorbei zum Ausgang.

Geprüfter Durchlauf: 41 Takte / 4.1 Sekunden, 5 Kristallpunkte, 15 Wertungspunkte. Replay: public/replays/09.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX......XXXXXXXXXXXXXXXXXXX
XXX.XXX..XXXXXXXXXXXXXXXXXXX
XXX......XXXX........XXXXXXX
XXX......XXXX.X#XXXX.XXXXXXX
XXXP..........#·XXX..XXXXXXX
XXXXXXXXXXXXX.X·XXXX.XXXXXXX
XXXXXXXXXXXXXC····R..XXXXXXX
XXXXXXXXXXXXX·····XX.XXXXXXX
XXXXXXXXXXXXXXXX....MX...XXX
XXXXXXXXXXXXXXXXXXXX.X...XXX
XXXXXXXXXXXXXXXXXXXXMX...XXX
XXXXXXXXXXXXXXXXXXXX.X...XXX
XXXXXXXXXXXXXXXXXXXXE....XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "pits": []
}
```

```json
{
  "gates": [],
  "levers": [
    {
      "id": "drop",
      "label": "R1",
      "x": 14,
      "y": 8,
      "gates": [],
      "dispensers": [
        "R1"
      ],
      "view": {
        "x": 12,
        "y": 6,
        "width": 9,
        "height": 7
      }
    }
  ],
  "dispensers": [
    {
      "id": "R1",
      "label": "R1",
      "x": 15,
      "y": 7,
      "stock": 1
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 13 8
strike crystal-crawler right
walk 13 10
walk 15 10
snap down
walk 16 11
walk 16 12
walk 20 12
walk 20 14
walk 20 16
```

## 10 – Ein Tor nach Lathmar

Am Ende der alten Mine. 40 × 26 Felder, Quote 33, 50 Sekunden, Schwierigkeit 3/3.

Die enge Bucht wird zur Sprengfalle: Schiebe den Riegel, wenn der Käfer oben ist, und ziehe dich vor dem roten Pulsieren zurück. Alternativ nutze den oberen Felsabwurf. Hinter der Wache liegen drei notwendige Diamanten. Ein zusätzlicher Diamant liegt in der oberen linken Kammer. Er gehört zur erhöhten Quote; die drei Diamanten hinter der Wache bleiben nötig.

Hinweis: Die enge Bucht wird zur Sprengfalle: Schiebe den Riegel, wenn der Käfer oben ist, und ziehe dich vor dem roten Pulsieren zurück. Alternativ nutze den oberen Felsabwurf. Hinter der Wache liegen drei notwendige Diamanten. Ein zusätzlicher Diamant liegt in der oberen linken Kammer. Er gehört zur erhöhten Quote; die drei Diamanten hinter der Wache bleiben nötig.

Geprüfter Durchlauf: 217 Takte / 21.7 Sekunden, 33 Kristallpunkte, 38 Wertungspunkte. Replay: public/replays/10.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX......XXX..DEXX
XX......XXXXXXXXXXXXXXXXX.XXXX.XXXDXXXXX
XX....RDXXXXXXXXXXXXXXXXX.XXXX.RXX.XXXXX
XX.....XXXXXXXXXXXXXXXXXX.XX·X..XXDXXXXX
XX......XXXXXXXXXXXXXXXXX.XX·XX·XX.XXXXX
XX......XXXXXXXXXXXXXXXX...R··<·····XXXX
XX......XXXXXXXXXXXXXXXX.XX...XXXXXXXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XX...XXXXXXXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXX·XXXXXXXXXXX
XXXX.XXXXXX.D.D.D.D.RD.D.DXX·XXXXXXXXXXX
XXXX.XXXXXX.XXXXXXX·.XX.XXXX·XXXXXXXXXXX
XXXX.XXXXXX.XXXXXXXX·XX.XXXX·XXXXXXXXXXX
XXXX.XXXXXX.XXXXXXXX·XX.XXXX·XXXXXXXXXXX
XXXX.XXXXXX.XXXXXXXX·XX.XXXXXXXXXXXXXXXX
XXXX.XXXXXX.XXXXXXXX·XX.XXXXXXXXXXXXXXXX
XXXX.XXXXX.R.XXXXXXX·XX....XXXXXXXXXXXXX
XXXX.XXXXX.X.XXXXXXX·XX.M..XXXXXXXXXXXXX
XX.P..........XXXXXX·XX....XXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXX·XX...MXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXX·XXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXX·XXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "pits": []
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 5
walk 12 20
walk 12 19
snap up
walk 12 20
walk 10 20
walk 10 18
move right
walk 11 12
walk 12 12
walk 14 12
walk 16 12
walk 18 12
walk 19 12
walk 19 13
snap right
wait 12
walk 19 12
walk 21 12
walk 23 12
walk 25 12
walk 24 12
walk 24 8
walk 26 8
until 28 6 crawler
move right
walk 25 8
wait 61
walk 27 9
walk 27 9
walk 27 10
walk 29 10
walk 29 8
walk 30 8
walk 34 6
walk 34 4
walk 36 3
walk 37 3
```

## 11 – Das erste Tor

Ein Hebel, ein neuer Weg. 32 × 22 Felder, Quote 22, 80 Sekunden, Schwierigkeit 2/3.

Beobachte am Hebel beide Tore. A öffnet den Ostgang, während B den Ausgang unter der Westkammer schließt. Nach dem Erz im Osten kannst du am selben Hebel den Weg zum Ausgang wieder öffnen.

Hinweis: Beobachte am Hebel beide Tore. A öffnet den Ostgang, während B den Ausgang unter der Westkammer schließt. Nach dem Erz im Osten kannst du am selben Hebel den Weg zum Ausgang wieder öffnen.

Geprüfter Durchlauf: 191 Takte / 19.1 Sekunden, 38 Kristallpunkte, 38 Wertungspunkte. Replay: public/replays/11.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X##############################X
X##############################X
X###############..D..D..D.#####X
X###############.########.#####X
X###############.########.#####X
X##############.R.#######.#####X
X##############.#.#######.#####X
X#.P.....#.............##.#####X
X##.#####################.#####X
X##.#####################.#####X
X#.M........M#####............#X
X#D....M....######M.........M.#X
X##..M.#...M.######.D...M...#.#X
X#M..#.M...#M#####.M#...#.M...#X
X##..M.#..M.######.#......#...#X
X#...#....#..#####M.....M....M#X
X##################.....#....##X
X##.##############...M....M..D#X
X##E##############...#....#..##X
X##############################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [
    {
      "id": "A",
      "x": 9,
      "y": 8,
      "open": false,
      "label": "A"
    },
    {
      "id": "B",
      "label": "B",
      "x": 3,
      "y": 17,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "A-lever",
      "x": 5,
      "y": 7,
      "gates": [
        "A",
        "B"
      ],
      "dispensers": [],
      "label": "A/B"
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 5 8
use up
walk 17 8
walk 17 7
snap up
walk 17 8
walk 15 8
walk 15 6
move right
walk 16 3
walk 24 3
harvest 18 11 12 9
walk 5 8
use up
harvest 2 11 11 6
walk 3 19
```

## 12 – Die zweite Runde

Beobachten, verbinden, sammeln. 36 × 26 Felder, Quote 22, 60 Sekunden, Schwierigkeit 2/3.

In der Bucht vor F siehst du beide Patrouillen. Solange F geschlossen ist, kannst du ihre Runden gefahrlos verfolgen. Öffne F und quere die zwei Spuren, wenn zwischen den Käfern Platz ist. Sammle jenseits der Querung bis zur Quote.

Hinweis: In der Bucht vor F siehst du beide Patrouillen. Solange F geschlossen ist, kannst du ihre Runden gefahrlos verfolgen. Öffne F und quere die zwei Spuren, wenn zwischen den Käfern Platz ist. Sammle jenseits der Querung bis zur Quote.

Geprüfter Durchlauf: 201 Takte / 20.1 Sekunden, 31 Kristallpunkte, 31 Wertungspunkte. Replay: public/replays/12.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXvXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX·XXX·XXXXXXXXXXXXX
XXXXXXXXXXXXXX.#XX·XXX·XXXXXXXXXXXXX
XXXXXXXXXXXXXX·.XX·XXX·XXXXXXXXXXXXX
XXXP............#.·...·........XXXXX
XXX.XXXXXXXXXXXXXX·XXX·XXXXXXX.XXXXX
XXX.XXXXXXXXXXXXXX·XXX·XXXXXXX.XXXXX
XXX.XXXXXXXXXXXXXX·XXX^XXXXXXX.XXXXX
XXR...........XXXXXXX.....D......RXX
XX.M.........MXXXXXXXM....X.....M.XX
XX.X....M....XXXXXXXXX.....M....X.XX
XX......X.....XXXXXXX......X......XX
XX..XXXXXXX..DXXXXXXXM.XXXXXXXX...XX
XX...M......MXXXXXXXXX.M......M...XX
XX...X......X.XXXXXXX..XD..........X
XXM.....M.....XXXXXXX...X..M.....M.X
XXX..XXXXXXX..XXXXXXX...XXXXXXXX.X.X
XX...........MXXXXXXXM.............X
XX...........XXXXXXXXX.............X
XX...M....M...XXXXXXX...M.....M..M.X
XX...X....X...XXXXXXX...X.....X..X#X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXEX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "pits": []
}
```

```json
{
  "gates": [
    {
      "id": "F",
      "label": "F",
      "x": 16,
      "y": 7,
      "open": false
    },
    {
      "id": "G",
      "label": "F",
      "x": 34,
      "y": 23,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "F-lever",
      "label": "F",
      "x": 15,
      "y": 5,
      "gates": [
        "F",
        "G"
      ],
      "dispensers": [],
      "view": {
        "x": 13,
        "y": 2,
        "width": 11,
        "height": 10
      }
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
harvest 2 11 12 13
walk 14 5
use right
walk 15 7
cross right 13
harvest 21 11 13 13
walk 34 24
```

## 13 – Ein kostbares Treffen

Ein Zug, ein Stein. 40 × 27 Felder, Quote 28, 85 Sekunden, Schwierigkeit 3/3.

An der Kanzel über den beiden Zuführungen liegt A links und S unter dir. Öffne A und bleib stehen. Wenn Blau und Lila zusammenkommen, läuft ein weißer Käfer weiter. Ziehe S, wenn der fallende Fels ihn im gemeinsamen Gang erreichen kann. Das Magazin hat drei Felsen.

Hinweis: An der Kanzel über den beiden Zuführungen liegt A links und S unter dir. Öffne A und bleib stehen. Wenn Blau und Lila zusammenkommen, läuft ein weißer Käfer weiter. Ziehe S, wenn der fallende Fels ihn im gemeinsamen Gang erreichen kann. Das Magazin hat drei Felsen.

Geprüfter Durchlauf: 285 Takte / 28.5 Sekunden, 36 Kristallpunkte, 46 Wertungspunkte. Replay: public/replays/13.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXX...................XXXXXXXXXXXXX
XXXXXXXX.XXXXX#XXX.XXXXXR....D.......RXX
XXXXXXXX.XXXXX·XXX.XXXXX.....X........XX
XX.P.M.M....XX·XXX.XXXXXM..........M..XX
XXX.XXXXX.#.XX·XXX.XXXXXX..........X..XX
XXX.XXXXXXX#X>#l·X.XXXXX.......M......XX
XXX.XXXXXXXXX·X·....EXXX.......X......XX
XXX.XXXXXXXXX·X·XXXXXXXXM.XXXXXXXXX...XX
XXX.XXXXXXXXX·X·XXXXXXXXX.............XX
XXX.XXXXXXXXX·X·XXXXXXXX..M.......M...XX
XXR..........XXXXXXXXXXX..X.......X...XX
XX.M........MXXXXXXXXXXX...D..........XX
XX.X...M....XXXXXXXXXXXX...X..........XX
XX.....X....DXXXXXXXXXXX.......M.....MXX
XX...M.....MXXXXXXXXXXXX...XXXXXXXXX.XXX
XX...X.....X.XXXXXXXXXXXM.............XX
XXM....M.....XXXXXXXXXXXX.............XX
XXX....X....MXXXXXXXXXXX..............XX
XX..........XXXXXXXXXXXX..............XX
XX...M....M..XXXXXXXXXXX...M......M..MXX
XX...X....X..XXXXXXXXXXX...X......X..XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "pits": []
}
```

```json
{
  "gates": [
    {
      "id": "A",
      "x": 14,
      "y": 9,
      "open": false,
      "label": "A"
    }
  ],
  "levers": [
    {
      "id": "A-lever",
      "x": 10,
      "y": 8,
      "gates": [
        "A"
      ],
      "dispensers": [],
      "label": "A",
      "view": {
        "x": 9,
        "y": 4,
        "width": 9,
        "height": 11
      }
    },
    {
      "id": "S-lever",
      "x": 11,
      "y": 9,
      "gates": [],
      "dispensers": [
        "S"
      ],
      "label": "S",
      "view": {
        "x": 9,
        "y": 4,
        "width": 9,
        "height": 11
      }
    }
  ],
  "dispensers": [
    {
      "id": "S",
      "x": 14,
      "y": 5,
      "stock": 3,
      "label": "S"
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
harvest 2 14 11 11
walk 11 8
use left
strike crystal-crawler down
wait 7
walk 8 7
walk 8 4
walk 18 4
walk 18 9
walk 17 10
walk 14 9
harvest 24 5 14 20
walk 20 10
```

## 14 – Die vier Reviere

Jeder Weg verändert die Mine. 48 × 30 Felder, Quote 36, 65 Sekunden, Schwierigkeit 3/3.

Westen: verzweigte Erzadern. Norden: kurze Diamantstollen. Osten: Rundgang mit Abzweig. Süden: Werkstatt mit Sackgasse. Drei Reviere reichen für 36 Punkte. A/B wechselt die inneren Zugänge; außen sind benachbarte Reviere verbunden.

Hinweis: Westen: verzweigte Erzadern. Norden: kurze Diamantstollen. Osten: Rundgang mit Abzweig. Süden: Werkstatt mit Sackgasse. Drei Reviere reichen für 36 Punkte. A/B wechselt die inneren Zugänge; außen sind benachbarte Reviere verbunden.

Geprüfter Durchlauf: 280 Takte / 28.0 Sekunden, 40 Kristallpunkte, 40 Wertungspunkte. Replay: public/replays/14.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X##############################################X
X##############################################X
X######################.MMM.MD#################X
X###..M.M.M..M..........#########..M..M..M.D.##X
X###.##################.#########.##########.##X
X###.##################.MM.MM.###.##########.##X
X###.##################.#########.##########.##X
X###.##################.#########..M..M.D###.##X
X###..M..M..M.M...#####....MMD###.##########.##X
X###.###########.########.#######.##########.##X
X###.###########.################...M...M....##X
X###.###########.########.#######.##########.##X
X###.###########.####......######.##########.##X
X###.###########.####......######.##########.##X
X###..M...M...M.....#........#....##########.##X
X###.###########.####.P.E..#################.##X
X###.###########.####......#################.##X
X###.###########.#########.#################.##X
X###.###########.#########.#################.##X
X###.###########.#########.#################.##X
X###....M..M..M...########.###..M..M..M...M..##X
X###.#####################.#...#############.##X
X###.#########################.......D######.##X
X#############################.#############.##X
X#############################..M...M...M....##X
X##############################################X
X##############################################X
X##############################################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [
    {
      "id": "A",
      "label": "A",
      "x": 20,
      "y": 15,
      "open": false
    },
    {
      "id": "A2",
      "label": "A",
      "x": 25,
      "y": 11,
      "open": false
    },
    {
      "id": "B",
      "label": "B",
      "x": 29,
      "y": 15,
      "open": true
    },
    {
      "id": "B2",
      "label": "B",
      "x": 27,
      "y": 22,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "AB",
      "label": "A/B",
      "x": 23,
      "y": 12,
      "gates": [
        "A",
        "A2",
        "B",
        "B2"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 23 13
use up
harvest 2 2 18 25
harvest 22 2 8 9
walk 23 13
use up
harvest 29 20 17 8
walk 24 16
```

## 15 – Drei Reviere, ein Rückweg

Verändere den Weg zurück. 50 × 38 Felder, Quote 36, 155 Sekunden, Schwierigkeit 3/3.

S setzt einen Fels vor das markierte Gehege. Der Käfer muss darin lebendig bleiben. Der erste Schiebefels führt zu A. Hinter A senkst du den zweiten Fels ab und erreichst B. B öffnet beide Enden des oberen Erzgangs bis zum Start und den Weg zu C. Mit C erreichst du den Ausgang.

Hinweis: S setzt einen Fels vor das markierte Gehege. Der Käfer muss darin lebendig bleiben. Der erste Schiebefels führt zu A. Hinter A senkst du den zweiten Fels ab und erreichst B. B öffnet beide Enden des oberen Erzgangs bis zum Start und den Weg zu C. Mit C erreichst du den Ausgang.

Geprüfter Durchlauf: 526 Takte / 52.6 Sekunden, 37 Kristallpunkte, 42 Wertungspunkte. Replay: public/replays/15.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX...#...M...M...M....M......XXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXX##XXXXXXXXXXXXXXXXXXXX
XXX...M..M..#..M..M.....XXXXD.XXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXX.X.XXXX.XXXXXXXXXXXXXXX#XXXXX
XXX.XXXXXXXXXXXXXXXXX.X.XXXX.XXXXXX..M..M...DXXXXX
XXX.XXXXXX#XXXXXXXXXX.X.XXXX.XXXXXX.XXXXXXXXXXXXXX
XXX.XXXX#X·XXXXXXXXXX.X.XXXX.XXXXXX.XXXXXXXXXXXXXX
XXXP.....X·XXXXXXXXXX.XR.M...XXXXXX.XXXXXXXXXXXXXX
XXX.XXXXXX·XXXXXXXXXX...XXXXXXXXXXX.XXXXXXXXXXXXXX
XXX.XXXXXX··<··XXXXXXXX·XXXXXXXXXXX.XXXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXX·XXXXXXXXXX.R.XXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXX·XXXXXXXXXX.X.XXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXX·XXXXXXXXXX.........XXXXXXX
XXX.XXXXXXXXXXXXXXXXXXX·XXXXXXXXXX.XXXXXXX.XXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXMXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXX.XXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXMXXXXXXX
XXX................XXXXXXXXX..M..M..M..M.......XXX
XXX.XXXXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXXXXXX#XXX
XXX.XXXXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXXXXXXXX.M..M..M...XXXXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXX#XXXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXX..M..M..DXXXXXXXX.XXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXX.XXXXXXXX.XXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXX.XXXXXXXX.XXX
XXX.....#....DXXXXXXXXXXXXXXX.XXXXXXX.XXXXXXXX.XXX
XXXXXXXXXXXXX.XXXXXXXXXXXXXXX...M..M...M...M...XXX
XXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXEXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Markierte Gehege:
```json
[
  {
    "id": "PEN",
    "x": 11,
    "y": 10,
    "width": 4,
    "height": 1,
    "required": 1
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "gates": [
    {
      "id": "A",
      "label": "A",
      "x": 12,
      "y": 3,
      "open": false
    },
    {
      "id": "B",
      "label": "B",
      "x": 46,
      "y": 23,
      "open": false
    },
    {
      "id": "C",
      "label": "C",
      "x": 8,
      "y": 32,
      "open": false
    },
    {
      "id": "BW",
      "label": "B",
      "x": 6,
      "y": 1,
      "open": false
    },
    {
      "id": "BE",
      "label": "B",
      "x": 29,
      "y": 2,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "S-lever",
      "label": "S",
      "x": 8,
      "y": 7,
      "gates": [],
      "dispensers": [
        "S"
      ],
      "view": {
        "x": 7,
        "y": 5,
        "width": 8,
        "height": 7
      }
    },
    {
      "id": "A-control",
      "label": "A",
      "x": 44,
      "y": 4,
      "gates": [
        "A"
      ],
      "dispensers": []
    },
    {
      "id": "B-control",
      "label": "B",
      "x": 28,
      "y": 2,
      "gates": [
        "B",
        "BW",
        "BE"
      ],
      "dispensers": []
    },
    {
      "id": "C-control",
      "label": "C",
      "x": 29,
      "y": 28,
      "gates": [
        "C"
      ],
      "dispensers": []
    }
  ],
  "dispensers": [
    {
      "id": "S",
      "label": "S",
      "x": 10,
      "y": 6,
      "stock": 3
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 8 8
trap PEN up
wait 8
walk 36 13
walk 36 12
snap up
walk 34 13
walk 34 11
move right
walk 35 5
walk 44 5
use up
walk 21 3
walk 21 9
walk 22 9
snap right
wait 8
walk 23 8
walk 28 8
walk 28 3
use up
walk 29 1
walk 3 1
walk 3 3
walk 46 18
walk 46 33
walk 37 33
walk 37 29
walk 29 29
use up
harvest 2 17 45 18
walk 13 35
```

## 16 – Die umgegrabene Patrouille

Verändere den Weg zurück. 36 × 23 Felder, Quote 9, 70 Sekunden, Schwierigkeit 3/3.

Vom Gehege geht es rechts mit einem Durchstich zur Patrouille. Oder grabe unten ein U bis ans andere Ende der Laufbahn. Schließe dabei die Schleuse OUT hinter dir. Beobachte aus der östlichen Nische, wann die Käfer ins U abbiegen. Jetzt kannst du die drei Diamanten oben holen. OUT lässt sich von beiden Seiten bedienen. Schließe sie nach dem Rückzug. Steht in jeder markierten Bucht ein Käfer, trennt P/N/W den Fang, schließt die Diamantnische und öffnet die äußere Ader. Zu früh geschlossen? Zieh noch einmal.

Hinweis: Vom Gehege geht es rechts mit einem Durchstich zur Patrouille. Oder grabe unten ein U bis ans andere Ende der Laufbahn. Schließe dabei die Schleuse OUT hinter dir. Beobachte aus der östlichen Nische, wann die Käfer ins U abbiegen. Jetzt kannst du die drei Diamanten oben holen. OUT lässt sich von beiden Seiten bedienen. Schließe sie nach dem Rückzug. Steht in jeder markierten Bucht ein Käfer, trennt P/N/W den Fang, schließt die Diamantnische und öffnet die äußere Ader. Zu früh geschlossen? Zieh noch einmal.

Geprüfter Durchlauf: 237 Takte / 23.7 Sekunden, 9 Kristallpunkte, 19 Wertungspunkte. Replay: public/replays/16.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXX··················XXX
XXXXXXXXXXXXXXX·XXXXXXXXXXXXXXXX·XXX
XXXXXXXXXXXX#XX·XXXXXXXXXXXXXXXX·XXX
XX.P..........X·XXXXXXXXXXD.D.DX·XXX
XX.EXXXXXXXX##X·XXXXXXXXXXX#XXXX·XXX
XX.XXXXXXXXXX.#·XXXXXXXXXXX.XXXX·XXX
XX#X···#····#..······>···>·······XXX
XX.X·XXXXX·XX.XXXXXXXXXXXXXXXX.XXXXX
XX.X·XXXXX·XX.XXXXXXXXXXXXXXXX..XXXX
XX.X·XXXXX·XX.XXXXXXXXXXXXXXXX.XXXXX
XX.XXXXXXXXXX.XXXXXXXXXXXXXXXX.XXXXX
XX.XXXXXXXXXX.XXXXXXXXXXXXXXXX.XXXXX
XX.XXXXXXXXXX..................XXXXX
XX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XX...D........D.........DXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Markierte Gehege:
```json
[
  {
    "id": "P",
    "x": 4,
    "y": 10,
    "width": 3,
    "height": 4,
    "required": 1
  },
  {
    "id": "P2",
    "x": 8,
    "y": 10,
    "width": 4,
    "height": 4,
    "required": 1
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "gates": [
    {
      "id": "P",
      "label": "P",
      "x": 12,
      "y": 10,
      "open": true
    },
    {
      "id": "DIV",
      "label": "P",
      "x": 7,
      "y": 10,
      "open": true
    },
    {
      "id": "N",
      "label": "N",
      "x": 27,
      "y": 8,
      "open": true
    },
    {
      "id": "W",
      "label": "W",
      "x": 2,
      "y": 10,
      "open": false
    },
    {
      "id": "OUT",
      "label": "OUT",
      "x": 13,
      "y": 8,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "pen",
      "label": "P/N/W",
      "x": 12,
      "y": 6,
      "gates": [
        "P",
        "DIV",
        "N",
        "W"
      ],
      "dispensers": [],
      "view": {
        "x": 3,
        "y": 6,
        "width": 13,
        "height": 9
      }
    },
    {
      "id": "outer",
      "label": "OUT",
      "x": 12,
      "y": 8,
      "gates": [
        "OUT"
      ],
      "dispensers": [],
      "view": {
        "x": 3,
        "y": 6,
        "width": 13,
        "height": 9
      }
    },
    {
      "id": "outer-track",
      "label": "OUT",
      "x": 14,
      "y": 9,
      "gates": [
        "OUT"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 13 10
snap right
walk 12 7
use down
trap P up
harvest 4 19 22 3
walk 3 8
```

## 17 – Der vorbereitete Rückweg

Jeder Weg verändert die Mine. 44 × 32 Felder, Quote 38, 75 Sekunden, Schwierigkeit 3/3.

Die erste Ader steigt bis zum Schachtmund. Direkt über dir liegt der Schiebefels, ein Feld rechts neben der Öffnung. Grabe die Öffnung auf der Hinfahrt frei. Der Hebel im Osten sperrt A und öffnet B. Schiebe den Fels auf der Rückfahrt von rechts in den Schacht. Hast du die Öffnung vergessen, kannst du A wieder öffnen.

Hinweis: Die erste Ader steigt bis zum Schachtmund. Direkt über dir liegt der Schiebefels, ein Feld rechts neben der Öffnung. Grabe die Öffnung auf der Hinfahrt frei. Der Hebel im Osten sperrt A und öffnet B. Schiebe den Fels auf der Rückfahrt von rechts in den Schacht. Hast du die Öffnung vergessen, kannst du A wieder öffnen.

Geprüfter Durchlauf: 255 Takte / 25.5 Sekunden, 39 Kristallpunkte, 39 Wertungspunkte. Replay: public/replays/17.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X##########################################X
X##########################################X
X##########################################X
X##########################################X
X##E####################.M.M.M.M.M..#######X
X##.####################.##########.#######X
X##.####################.##########..M.MD##X
X##.####################.##########.#######X
X##.####################.M.M.M.D###.#######X
X##.###############################.#######X
X##.###############################.#######X
X##.....#.........R.................#######X
X################.################..#######X
X##########.M.M...################..#######X
X##########.#####.################..#######X
X##########.#####.################..#######X
X##########.#####.################.########X
X##P.M.M..M.#####.....#.............#######X
X###########################.##############X
X###########################.##############X
X###########################..M.M.M.M.M..##X
X###########################.###########.##X
X###########################.###########.##X
X###########################..M.M.M.D###.##X
X###########################.###########.##X
X###########################.###########.##X
X###########################..M..M..M.M.D##X
X##########################################X
X##########################################X
X##########################################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [
    {
      "id": "A",
      "label": "A",
      "x": 22,
      "y": 18,
      "open": true
    },
    {
      "id": "B",
      "label": "B",
      "x": 8,
      "y": 12,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "AB",
      "label": "A/B",
      "x": 35,
      "y": 17,
      "gates": [
        "A",
        "B"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 17 13
snap up
walk 17 18
harvest 23 4 19 25
walk 35 18
use up
walk 35 12
walk 19 12
move left
wait 3
walk 3 12
walk 3 5
```

## 18 – Fracht über dem Schacht

Verändere den Weg zurück. 48 × 38 Felder, Quote 38, 135 Sekunden, Schwierigkeit 3/3.

Ein geschobener Fels fällt erst in einem Takt ohne weiteren Schub. Halte Rechts, um ihn über den ersten Schacht bis in den zweiten zu schieben: Der kurze Rückweg bleibt frei. Fällt er in den ersten Schacht, bleibt der längere Diamantweg außen offen. Am östlichen Fels zuerst die Ablage von unten freigraben. Hinter ihm öffnet A/B/E den Rückweg und schließt den oberen Zugang.

Hinweis: Ein geschobener Fels fällt erst in einem Takt ohne weiteren Schub. Halte Rechts, um ihn über den ersten Schacht bis in den zweiten zu schieben: Der kurze Rückweg bleibt frei. Fällt er in den ersten Schacht, bleibt der längere Diamantweg außen offen. Am östlichen Fels zuerst die Ablage von unten freigraben. Hinter ihm öffnet A/B/E den Rückweg und schließt den oberen Zugang.

Geprüfter Durchlauf: 418 Takte / 41.8 Sekunden, 52 Kristallpunkte, 52 Wertungspunkte. Replay: public/replays/18.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X##############################################X
X##############################################X
X##############################################X
X####################...M...M..M....M..M...####X
X####################.####.#######.#######.####X
X####################.####M#######.#######.####X
X#########################.#######M#######.####X
X####################.####.#######.#######.####X
X####################.####..M.D###.#######.####X
X##P........R··········###########M#######.####X
X############·########·###########.#######.####X
X############·########·###########.#######.####X
X############·########·###########D#######.####X
X#######..M..·...M..M.·.M.#....###.#######.####X
X#######.#####.#######·#######.###..M..M##.####X
X#######.#####.#######·#######.###########.####X
X#######.#####.#######·#######M###########.####X
X#######.#####.#######·#######.###########M####X
X#######.#####.###############.###########.####X
X###.....#####.###############M#######.###.####X
X##E####.#####.###############.#######.###M####X
X#######.#####.###############.#######.###.####X
X#######.#####.###############M#######.###.####X
X#######D#####D###############.#######.###...##X
X#######.#####.###############.#######.###.#.##X
X#######.#####.###############........R.##.#M##X
X#######.#####.###############.########....#.##X
X#######D#####.###############.###########.#.##X
X#######.#####D###############.###########.#M##X
X#######.#####.###############.###########.#.##X
X#######.#####.###############.###########.#.##X
X#######.#####.###############..M..M..M....#M##X
X#######.#####.###############.#############.##X
X#######...D...###############..M...M...M...D##X
X##############################################X
X##############################################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [
    {
      "id": "A",
      "label": "A",
      "x": 21,
      "y": 7,
      "open": true
    },
    {
      "id": "B",
      "label": "B",
      "x": 26,
      "y": 14,
      "open": false
    },
    {
      "id": "E",
      "label": "E",
      "x": 3,
      "y": 20,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "return",
      "label": "A/B/E",
      "x": 38,
      "y": 19,
      "gates": [
        "A",
        "B",
        "E"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 11 10
move right
wait 5
walk 21 4
harvest 23 3 18 13
walk 42 27
walk 39 27
snap up
walk 42 32
walk 30 32
walk 37 26
move right
walk 38 20
use up
harvest 29 16 17 20
walk 30 14
walk 14 14
harvest 7 23 9 13
walk 8 20
walk 3 21
```

## 19 – Zwei getrennte Wege

Jeder Weg verändert die Mine. 44 × 30 Felder, Quote 41, 50 Sekunden, Schwierigkeit 3/3.

Die linke Erzschleife endet bei L. Die oberen Adern führen zur zweiten Freilassung R. Erst mit beiden offenen Toren können Blau und Lila im mittleren Gang zusammenkommen. Am Westende hast du einen Fels für den weißen Käfer. Nach dem Treffer steigst du durch seinen Schacht zum Diamanten. Der Ausgang liegt bei L. Alle festen Funde zusammen zählen 38, die Quote ist 41.

Hinweis: Die linke Erzschleife endet bei L. Die oberen Adern führen zur zweiten Freilassung R. Erst mit beiden offenen Toren können Blau und Lila im mittleren Gang zusammenkommen. Am Westende hast du einen Fels für den weißen Käfer. Nach dem Treffer steigst du durch seinen Schacht zum Diamanten. Der Ausgang liegt bei L. Alle festen Funde zusammen zählen 38, die Quote ist 41.

Geprüfter Durchlauf: 176 Takte / 17.6 Sekunden, 41 Kristallpunkte, 51 Wertungspunkte. Replay: public/replays/19.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXD.M.DXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXX..M.M.M.......M.M....D...XXXXXXXXXXXXXX
XXXXX.XXXXXXXXXXXXXXXXX.XXXXX.XXXXXXXXXXXXXX
XXXXX.XXXXXXXXXXXXXXXXXMXXXXXDXXXXXXXXXXXXXX
XXXXX.XXEX#XXXRXXXXXXXX.XXXXX.XXXXXXXXXXXXXX
XXXP...D.M.M...XXXXXXXX.M.D.M.XXXXXXXXXXXXXX
XXX.XX.XXXXXXX·XXXXXXXX#XXXXXXXXXXXXXXXXXXXX
XXXMXXDXXXXXXX·XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XX.X·>··#···#··l··XXXXXXXXXXXXXXXXXXXXXX
XXX.XX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXMXXMXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.D..XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "pits": []
}
```

```json
{
  "gates": [
    {
      "id": "L",
      "label": "L",
      "x": 12,
      "y": 10,
      "open": false
    },
    {
      "id": "R",
      "label": "R",
      "x": 16,
      "y": 10,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "left",
      "label": "L",
      "x": 10,
      "y": 6,
      "gates": [
        "L"
      ],
      "dispensers": [],
      "view": {
        "x": 7,
        "y": 5,
        "width": 10,
        "height": 7
      }
    },
    {
      "id": "right",
      "label": "R",
      "x": 23,
      "y": 8,
      "gates": [
        "R"
      ],
      "dispensers": [],
      "view": {
        "x": 14,
        "y": 5,
        "width": 11,
        "height": 7
      }
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
harvest 2 8 5 8
walk 10 7
use up
harvest 6 6 6 2
harvest 6 2 16 2
harvest 23 3 8 5
walk 23 7
use down
walk 13 7
strike crystal-crawler right
walk 14 10
walk 8 6
```

## 20 – Der letzte Abtransport

Jeder Weg verändert die Mine. 48 × 34 Felder, Quote 44, 70 Sekunden, Schwierigkeit 3/3.

Vom T/A-Hebel siehst du den Schacht und den Abzweig über dem Landefeld. Triff die Wache und schiebe denselben Fels danach nach rechts. Der Abzweig führt zum kurzen östlichen Erzumlauf. B an dessen unterem Rand öffnet den letzten Gang.

Hinweis: Vom T/A-Hebel siehst du den Schacht und den Abzweig über dem Landefeld. Triff die Wache und schiebe denselben Fels danach nach rechts. Der Abzweig führt zum kurzen östlichen Erzumlauf. B an dessen unterem Rand öffnet den letzten Gang.

Geprüfter Durchlauf: 237 Takte / 23.7 Sekunden, 44 Kristallpunkte, 49 Wertungspunkte. Replay: public/replays/20.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXEXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXRXXXXXXXXXXXXX.XXXXXXX
XXXXXXXXXXXXXXXXXXXXXXX#XX#XXXXXXXXXXXXX.XXXXXXX
XXXXXXXXXXXXXXXXXX......XX·XXXXXXXXXXXXX.XXXXXXX
XXXXXXXXXXXXXXXXXX.XXXX.XX·XXXXXXXXXXXXX.XXXXXXX
XXXXXXXXXXXXXXXXXX.XXXX.XX·...........#..XXXXXXX
XXXXXXXXXXXXXXXXXX.XXXX.#l···X.XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX.XXXXXXXXXXX.XXXXXXXXXXXXXXXXX
XXXXXXXX..M.M.DXXX.XXXXXXXXXXX..D.DM..D.M..XXXXX
XXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXXX.XXXXXXDX.XXXXX
XXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXXX.XXXXXXXXDXXXXX
XXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXXX.XXXXXXXX.XXXXX
XXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXXX...D.MM.D.XXXXX
XXXXXXXX.M.M...XXX.XXXXXXXXXXXXXXXXXXXXXXX#XXXXX
XXXXXXXXXXXXXX.XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXX.XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXX..M.M..XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXX.XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXX.XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXP.M..M..M..M....XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX..M..M..M..DXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "pits": []
}
```

```json
{
  "gates": [
    {
      "id": "T",
      "label": "T",
      "x": 26,
      "y": 6,
      "open": false
    },
    {
      "id": "A",
      "label": "A",
      "x": 24,
      "y": 10,
      "open": false
    },
    {
      "id": "B",
      "label": "B",
      "x": 38,
      "y": 9,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "drop",
      "label": "T/A",
      "x": 23,
      "y": 6,
      "gates": [
        "T",
        "A"
      ],
      "dispensers": [],
      "view": {
        "x": 22,
        "y": 4,
        "width": 12,
        "height": 8
      }
    },
    {
      "id": "return",
      "label": "B",
      "x": 42,
      "y": 17,
      "gates": [
        "B"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
harvest 2 11 14 19
walk 23 7
strike beetle up
wait 8
walk 23 10
walk 25 10
move right
walk 26 9
walk 27 9
harvest 19 11 25 20
walk 42 16
use down
walk 40 9
walk 40 4
```

## 21 – Der unterbrochene Ring

Die Torhallen. 44 × 32 Felder, Quote 48, 130 Sekunden, Schwierigkeit 2/3.

Die erste Sonne öffnet den Zugang zum Ring. Den zweiten Träger findest du hinter dem unteren Außenbogen. Sein Schlüssel öffnet die Querung zur Ausgangsnische. Welche Seitenadern nimmst du schon auf dem langen Hinweg mit?

Hinweis: Die erste Sonne öffnet den Zugang zum Ring. Den zweiten Träger findest du hinter dem unteren Außenbogen. Sein Schlüssel öffnet die Querung zur Ausgangsnische. Welche Seitenadern nimmst du schon auf dem langen Hinweg mit?

Geprüfter Durchlauf: 468 Takte / 46.8 Sekunden, 51 Kristallpunkte, 61 Wertungspunkte. Replay: public/replays/21.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXRXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XX......XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XX.P.·X...............XXXXXXXXXXXXXXXXXXXXXX
XXXXX···XXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXX
XXXX..M..M..M...M........M...M...M...XXXXXXX
XXXX.XXXXXXXXXXXXXXXX.XXXXXXXXXXXXXX.XXXXXXX
XXXX.XXXXXXXXXXXXXXXX.XXXXXXXXXXXXXX.XXXXXXX
XXXX...M..M..M..XXXXX.XXX..M..M..M...XXXXXXX
XXXX.XXXXXXXXXX.XXXXXDXXX.XXXXXXXXXX.XXXXXXX
XXXX.XXXXXXXXXX.XXXXXXXXX.XXXXXXXXXX.XXXXXXX
XXXX.XXXM..M..M.XXXXXXXXX..M..M.DXXX.XXXXXXX
XXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXX
XXXX.XXXXXXXXXXXXXXXEXXXXXXXXXXXXXXX.XXXXXXX
XXXX..M...M...M.........M...M...M....XXXXXXX
XXXX.XXXXXXXXXXXXXXXX.XXXXXXXXXXXXXX.XXXXXXX
XXXX.XXXXXXXXXXXXXXXX.XXXXXXXXXXXXXX.XXXXXXX
XXXX.XXXXXXXXXXXXXXXX.XXXXXXXXXXXXXX.XXXXXXX
XXXX...M..M..M.XXXXXX.XXX..M..M..M...XXXXXXX
XXXX.XXXXXXXXX.XXXXXX.XXX.XXXXXXXXXX.XXXXXXX
XXXX.XXXXXXXXX.XXXXXXDXXX.XXXXXXXXXX.XXXXXXX
XXXX.XXXDM..M..XXXXXXXXXX..M..M.DXXX.XXXXXXX
XXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXX
XXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXX
XXXX..M...M...M....M....M....M...M.......XXX
XXXXXXXXXXXXXXXXXXXXXXRXXXXXXXXXXXXXXXXX.XXX
XXXXXXXXXXXXXXXXXXXXXX.....XXXXXXXXXXXXX.XXX
XXXXXXXXXXXXXXXXXXXXXX·XXX.XXXXXXXXXXXXX.XXX
XXXXXXXXXXXXXXXXXXXXX····M...M...M...M...XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "key-first",
    "seal": "sun",
    "x": 5,
    "y": 4,
    "direction": "right"
  },
  {
    "id": "key-link",
    "seal": "sun",
    "x": 21,
    "y": 29,
    "direction": "right"
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "door-first",
      "seal": "sun",
      "x": 8,
      "y": 3
    },
    {
      "id": "door-link",
      "seal": "sun",
      "x": 20,
      "y": 15
    }
  ],
  "portals": []
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 2 3
walk 2 2
walk 4 2
strike key-first right
key key-first
walk 26 29
walk 26 27
walk 23 27
strike key-link left
key key-link
walk 21 15
move left
quota 4 6 36 24
walk 20 14
```

## 22 – Jenseits des Spalts

Die Torhallen. 36 × 25 Felder, Quote 20, 35 Sekunden, Schwierigkeit 2/3.

Hinter der Stahlwand beim Start liegt ein Diamant am Ausgang. Hole die beiden Diamanten der Weststollen. Nimmst du auch das grüne Paar am oberen Zubringer zu A mit, kannst du am Ostufer die Südbucht auslassen. B setzt dich auf der anderen Seite der Startwand ab. Fehlt dir noch Erz, bringt B dich zur Bucht zurück.

Hinweis: Hinter der Stahlwand beim Start liegt ein Diamant am Ausgang. Hole die beiden Diamanten der Weststollen. Nimmst du auch das grüne Paar am oberen Zubringer zu A mit, kannst du am Ostufer die Südbucht auslassen. B setzt dich auf der anderen Seite der Startwand ab. Fehlt dir noch Erz, bringt B dich zur Bucht zurück.

Geprüfter Durchlauf: 129 Takte / 12.9 Sekunden, 20 Kristallpunkte, 20 Wertungspunkte. Replay: public/replays/22.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXX....M...M...XXXXXXXXXXXXXXXXXXXX
XXXX.XXXXXXXXXX.XXXXX·....XXXXXXXXXX
XX..PXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXX
XX.XXXXXXXXXXXX.XXXXXXXXXMXXXXXXXXXX
XX.XXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXX
XX.XEXXXXXXXX·...XXXXXXXX.XXXXXXXXXX
XX.X.XXXXXXXXXXX.XXXX.D...XXXXXXXXXX
XX.X.D....·XXXXX.XXXX.XXXXXXXXXXXXXX
XX.XXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXXX
XX.XXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXXX
XX.XXXXXXDXXXXXX.XXXXMXXXXXXXXXXXXXX
XXMXXXXXX.XXXXXX.XXXX.XXXXXXXXXXXXXX
XX.XXXXXX.XXXXXX.XXXX.XXXXXXXXXXXXXX
XX.XXXXXX.XXXXXX.XXXX..D......XXXXXX
XX.XXXXXX........XXXXXXXXXXX..XXXXXX
XX.XXXXXXXXXX.XXXXXXXXXXXXXX..·..XXX
XX.XXXXXXXXXX.XXXXXXXXXXXXXX.XXX.XXX
XX.XXXXXXXXXX.XXXXXXXXXXXXXX.XXXMXXX
XX.XXXXXXXXXX.XXXXXXXXXXXXXX.XXX.XXX
XX..D.........XXXXXXXXXXXXXX.XXX.XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX.M...XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": [
    {
      "id": "A1",
      "pair": "A",
      "x": 13,
      "y": 7
    },
    {
      "id": "A2",
      "pair": "A",
      "x": 21,
      "y": 3
    },
    {
      "id": "B1",
      "pair": "B",
      "x": 30,
      "y": 17
    },
    {
      "id": "B2",
      "pair": "B",
      "x": 10,
      "y": 9
    }
  ]
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 4 21
walk 9 12
walk 8 2
walk 12 2
walk 14 7
move left
walk 24 3
walk 25 8
walk 21 8
walk 21 15
walk 28 15
walk 29 17
move right
walk 5 9
walk 4 7
```

## 23 – Freier Empfang

Die Torhallen. 28 × 16 Felder, Quote 12, 20 Sekunden, Schwierigkeit 2/3.

Der Diamant auf D blockiert die erste Ankunft. Über dem langen Gang siehst du den Fels auf A. Räume seine Stütze aus der linken Nische oder merke dir den langen Rückweg. Mit freier Ankunft kannst du aus der Ostader direkt nach Hause.

Hinweis: Der Diamant auf D blockiert die erste Ankunft. Über dem langen Gang siehst du den Fels auf A. Räume seine Stütze aus der linken Nische oder merke dir den langen Rückweg. Mit freier Ankunft kannst du aus der Ostader direkt nach Hause.

Geprüfter Durchlauf: 72 Takte / 7.2 Sekunden, 14 Kristallpunkte, 14 Wertungspunkte. Replay: public/replays/23.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXE..·XXXX...........XXXXXX
XXXP.·XXXXXXXX.XXXXXX.XXXXXX
XXX.XXXXXXX.XX.XXXD....M.XXX
XXX......D..XX.XXXXXXXXX.XXX
XXXXXXXXXXX.XX.XXXXXXXXX.XXX
XXXXXXXXXXX.XX.XR...XXXX.XXX
XXXXXXXXXXX......XX.XXXX.XXX
XXXXXXXXXXXXXXXX·XX.XXXX.XXX
XXXXXXXXXXXXXXXX·XX.XXXX.XXX
XXXXXXXXXXXXXXXX·XXD..M.DXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": [
    {
      "id": "D1",
      "pair": "D",
      "x": 5,
      "y": 4
    },
    {
      "id": "D2",
      "pair": "D",
      "x": 9,
      "y": 6
    },
    {
      "id": "A1",
      "pair": "A",
      "x": 6,
      "y": 3
    },
    {
      "id": "A2",
      "pair": "A",
      "x": 16,
      "y": 8
    }
  ],
  "views": [
    {
      "x": 10,
      "y": 2,
      "width": 11,
      "height": 12
    }
  ]
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 8 6
snap right
walk 4 4
move right
walk 15 9
snap right
wait 4
walk 18 5
walk 24 5
walk 24 12
walk 19 12
walk 17 8
move left
walk 3 3
```

## 24 – Ein Schlüssel, zwei Türen

Die Torhallen. 56 × 38 Felder, Quote 90, 110 Sekunden, Schwierigkeit 3/3.

Ein Sonnenschlüssel, zwei Türen: Wähle die westliche Diamantader oder das östliche Smaragdfeld. Beide reichen für den Abschluss. Der Mondschlüssel gehört zum Ausgang. Im Osten musst du den Platz neben dem Schiebefelsen von der Gegenseite freigraben. Goldene Käfer tragen die Schlüssel. Bereite den Abwurf von der geschützten Seite vor und sammle den freigesetzten Schlüssel.

Hinweis: Ein Sonnenschlüssel, zwei Türen: Wähle die westliche Diamantader oder das östliche Smaragdfeld. Beide reichen für den Abschluss. Der Mondschlüssel gehört zum Ausgang. Im Osten musst du den Platz neben dem Schiebefelsen von der Gegenseite freigraben. Goldene Käfer tragen die Schlüssel. Bereite den Abwurf von der geschützten Seite vor und sammle den freigesetzten Schlüssel.

Geprüfter Durchlauf: 381 Takte / 38.1 Sekunden, 106 Kristallpunkte, 116 Wertungspunkte. Replay: public/replays/24.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXEXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXD.M..M..M..M.DXXXX
XXXX..D..D..D..D..XXXXXXXXX.XXXXXXXXXX.XXXXXXXXXXXX.XXXX
XXXX.XXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXX.XXXXXXXXXXXX.XXXX
XXXX.XXXXXXXXXXXX.XXXXX.M.M..M.DXXXXXX.XXXXXXXXXXXX.XXXX
XXXX.XXXX.D..D..D.XXXXXXXXX.XXX.XXXXXX.XXXXXXXXXXXX.XXXX
XXXX.XXXXXXXXXXXX.XXXXXXXXX.XXX.XXXXXX..M..M..MDXXX.XXXX
XXXX..D..D..DXXXX.XXXXXXXXX.XXX.XXXXXX.XXXXXXXX.XXX.XXXX
XXXX.XXXXXXX.XXXX.XXXXXXXXX.XXX.XXXXXX.XXXXXXXX.XXX.XXXX
XXXX.XXXXXXX.XXXX.XXXXX.M.M..M.DXXXXXX.XXXXXXXX.XXX.XXXX
XXXX.XXXXXXX.XXXX.XXXXX.XXX.XXXXXXXXXX.XXXDM..M.XXX.XXXX
XXXX.XXD..D..XXXX.XXXXX.XXX.XXXXXXXXXX.XXXXXXXXXXXX.XXXX
XXXX.XXXXXXXXXXXX.XXXXX.XXX.XXXXXXXXXX.XXXXXXXXXXXX.XXXX
XXXX.XXXXXXXXXXXX.XXXXX.XXX.XXXXXXXXXX.XXXXXXXXXXXX.XXXX
XXXX.XXXXXXXXXXXX.XXXXX.XXX.XXXXXXXXXX.XXXXX..M..M..XXXX
XXXX.XXXXXXXXXXXX.......................M.XX.XXXXXX.XXXX
XXXX.XXXXXXXXXXXX.XXXXX.XXX.XXXXXXXXXX.XX.XX.XXXXXX.XXXX
XXXX.XXXXXXXXXXXX.XXXXX.XXX.XXXXXXXXXX.XX.XX.XXXXXX.XXXX
XXXX..D..D..DXXXX.XXXXX.M.M..M.DXXXXXX.XX.XXDM..M.X.XXXX
XXXX.XXXXXXX.XXXX.XXXXX.XXX.XXXXXXXXXX.M.DXXXXXXXXX.XXXX
XXXX.XXXXXXX.XXXX.XXXXX.XXX.XXXXXXXXXXXXX.XXXXXXXXX.XXXX
XXXX.XXXXXXX.XXXX.XXXXX.XXX.XXXXXXXXX..R..XXXXXXXXX.XXXX
XXXX.XXXXXXX.XXXX.XXXXX.M.M..M.DXXXXXD.M..M..M.XXXX.XXXX
XXXX.XXD..D..XXXX.XXXXX.XXX.XXX.XXXXX.XXXXXXXX.XXXX.XXXX
XXXX.XXXXXXXXXXXX.XXXRX.XXX.XXX.XXXXX.XXXXXXXX.XXXX.XXXX
XXXX.XXXXXXXXXXXX.XXX..DM.MDXXX.XXXXX.XXXXXXXX.XXXX.XXXX
XXXX.XXXXX.D..D...XXX·XX.XX.RXX.XXXXX.XXXXXXXXDXXXX.XXXX
XXXX.XXXXXXXXXXXX.X····.M....MDDXXXXX.XXXXXXXXXXXXX.XXXX
XXXX.XXXXXXXXXXXX.XXXXXXX.XX·XXXXXXXX.XXXXXXXXXXXXX.XXXX
XXXX..D...D...D...XXXXXXX.X····XXXXXX.XXXXXXXXXXXXX.XXXX
XXXXXXXXXXXXXXXXXXXXXXXXX.X.XXXXXXXXX..M..M..M..M..DXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX..PXXXXXXXXX.XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX..M..M..M..MDXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "key-choice",
    "seal": "sun",
    "x": 27,
    "y": 32,
    "direction": "right"
  },
  {
    "id": "key-exit",
    "seal": "moon",
    "x": 19,
    "y": 30,
    "direction": "right"
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "door-exit",
      "seal": "moon",
      "x": 27,
      "y": 4
    },
    {
      "id": "door-west",
      "seal": "sun",
      "x": 21,
      "y": 18
    },
    {
      "id": "door-east",
      "seal": "sun",
      "x": 33,
      "y": 18
    }
  ],
  "portals": []
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 27 34
walk 25 34
walk 25 30
walk 27 30
strike key-choice right
key key-choice
walk 24 30
walk 24 28
walk 22 28
strike key-exit left
key key-exit
walk 20 18
harvest 3 4 15 29
harvest 23 5 9 26
walk 27 3
```

## 25 – Spuren im Mauerwerk

Die Torhallen. 28 × 20 Felder, Quote 10, 25 Sekunden, Schwierigkeit 3/3.

Die helle Ostader liegt hinter der Stahlwand neben dem Start. Nach A siehst du sie von ihrer Südseite wieder. B führt in die Ader. DW öffnet ein Vorzimmer mit versiegeltem Zwergeneingang. Mit der Beute geht es durch B und A nach Hause.

Hinweis: Die helle Ostader liegt hinter der Stahlwand neben dem Start. Nach A siehst du sie von ihrer Südseite wieder. B führt in die Ader. DW öffnet ein Vorzimmer mit versiegeltem Zwergeneingang. Mit der Beute geht es durch B und A nach Hause.

Geprüfter Durchlauf: 99 Takte / 9.9 Sekunden, 13 Kristallpunkte, 13 Wertungspunkte. Replay: public/replays/25.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXEXXXXXXXXXXXXXXXXXX
XXXXXXXXX.XXXXX·XXXXXXXXXXXX
XXXXXXXXXPXXXXX..DXXXX·XXXXX
XXXXXXXXX.XXXD..XXXXXX.XXXXX
XXXXXXXXX.XXX.X.XXXXXX.XXXXX
XXXXXXXXX.M.XD..XXXXXX.XXXXX
XXXXXXXXXXX.XXX.X....M.XXXXX
XXXXXXXXXXX.XXX.X.XXXXXXXXXX
XXXX...M....XXX.X..M....XXXX
XXXX.XXXXXXXXXX.XXXXXXX.XXXX
XXXX.XXXXXXXXXX.XXXXXXX.XXXX
XXXX·XXXXXXXXXX.XXXX·...XXXX
XXXXXXXXXXXXXXX.XXXXXXXXXXXX
XXXXXXXXXXXXXXX.XXXXXXXXXXXX
XXXXXXXXXXXXXXX...#..#XXXXXX
XXXXXXXXXXXXXXXX#XXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": [
    {
      "id": "A1",
      "pair": "A",
      "x": 4,
      "y": 14
    },
    {
      "id": "A2",
      "pair": "A",
      "x": 20,
      "y": 14
    },
    {
      "id": "B1",
      "pair": "B",
      "x": 22,
      "y": 5
    },
    {
      "id": "B2",
      "pair": "B",
      "x": 15,
      "y": 4
    }
  ],
  "secret": {
    "x": 21,
    "y": 17,
    "branch": "twisted-dwarves",
    "available": false
  },
  "views": [
    {
      "x": 8,
      "y": 4,
      "width": 12,
      "height": 8
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "DW",
      "label": "DW",
      "x": 18,
      "y": 17,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "DW-switch",
      "label": "DW",
      "x": 16,
      "y": 18,
      "gates": [
        "DW"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 4 13
move down
walk 22 6
move up
harvest 13 5 5 5
walk 9 3
```

## 26 – Wandernde Adern

Die Torhallen. 23 × 17 Felder, Quote 6, 10 Sekunden, Schwierigkeit 3/3.

Schau von der Stütze bis zur Ankunft von A. Vor dem Fall erreichst du durch A zwei Diamanten. Der Fels gibt den Ausgang frei und landet auf der Portaltür. Bleibt die Tasche verschüttet, findest du Ersatz im oberen Bogen.

Hinweis: Schau von der Stütze bis zur Ankunft von A. Vor dem Fall erreichst du durch A zwei Diamanten. Der Fels gibt den Ausgang frei und landet auf der Portaltür. Bleibt die Tasche verschüttet, findest du Ersatz im oberen Bogen.

Geprüfter Durchlauf: 41 Takte / 4.1 Sekunden, 6 Kristallpunkte, 6 Wertungspunkte. Replay: public/replays/26.json.

```text
XXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXX
XXX..D..M..XXXXXXXXXXXX
XXX.XXX.M.MXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXX
XXX.XXXXXXX..REXXXXXXXX
XXX.XXXXXXX...XXXXXXXXX
XXX.P.......X·XXXXXXXXX
XXXX.XXXXXXXX·XXXXXXXXX
XXXX.XXXXXXXX·XXXXXXXXX
XXXX..·XXXXXX·XXXXXXXXX
XXXXXXXXXXXXX·..D..DXXX
XXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": [
    {
      "id": "A1",
      "pair": "A",
      "x": 6,
      "y": 11
    },
    {
      "id": "A2",
      "pair": "A",
      "x": 13,
      "y": 12
    }
  ],
  "views": [
    {
      "x": 10,
      "y": 5,
      "width": 10,
      "height": 9
    }
  ]
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 5 11
move right
harvest 14 12 6 1
walk 14 12
move left
walk 5 11
walk 4 8
walk 12 7
snap right
wait 6
walk 14 6
```

## 27 – Die geöffnete Jagd

Die Torhallen. 52 × 38 Felder, Quote 18, 35 Sekunden, Schwierigkeit 3/3.

Der Sonnenträger bewacht den Zugang zur Patrouille. Öffne seine Tür dauerhaft. Hinter der Querung liegt eine Diamantnische mit A am Ende. A bringt dich zum Ausgang, während der Käfer außen weiterläuft.

Hinweis: Der Sonnenträger bewacht den Zugang zur Patrouille. Öffne seine Tür dauerhaft. Hinter der Querung liegt eine Diamantnische mit A am Ende. A bringt dich zum Ausgang, während der Käfer außen weiterläuft.

Geprüfter Durchlauf: 133 Takte / 13.3 Sekunden, 20 Kristallpunkte, 25 Wertungspunkte. Replay: public/replays/27.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXE..·XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXPXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXX..M..M..M...·XXXXXXX>·M··M··M··M······M··M·XXXXX
XXXX.XXX.XXXXXXXXXXXXXXX·XXXXXXXXXXXXXXXXXXXXX·XXXXX
XXXX.XXX.XXXXXXXXXXXXXXX·XXXXXXXXXXXXXXXXXXXXX·XXXXX
XXXX.XXX......XXXXXXXXXX·XXXXXXXXXXXXXXXXXXXXX·XXXXX
XXXX.XXXXXXXX.XXXXXXXXXX·XXXXXXXXXXXXXXXXXXXXX·XXXXX
XXXX.XXXXXXXX.XXXXXXXXXX·XXXXXXXX..M..M..M..M.·XXXXX
XXXX..M..M..MDXXXXXXXXXX·XXXXXXXX.XXXXXXXXXXXX·XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX·XXXXXXXX.XXXXXXXXXXXX·XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX·XXXXXXXX.XXXXXXXXXXXX·XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX·XXXXXXXXD.M..M..MXXXX·XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX·D.D..XXXXXXXXXXXXXXXX·XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX·XXXXDXXXXXXXXXXXXXXXX·XXXXX
XXXX.XXXXX..............·XXXX.XXXXXXXXXXXXXXXX·XXXXX
XXXX.XXXXX.XXXXXXXXXXXXX·XXXXDXXXXXXXXXXXXXXXX·XXXXX
XXXX.XXXXX.XXXXXXXXXXXXX·X...·XXXXXXXXXXXXXXXX·XXXXX
XXXX.XXXXX.XX·XXXXXXXXXX·XXXXXXXXXXXXXXXXXXXXX·XXXXX
XXXX.XXXXX.XX.XXXXXXXXXX·XXXXXXXXX..M..M..M..M·XXXXX
XXXX.XXXXX.........XXXXX·XXXXXXXXX.XXXXXXXXXXX·XXXXX
XXXX.XXXXXXRXXXXXX.XXXXX·XXXXXXXXX.XXXXXXXXXXX·XXXXX
XXXX.XXX....XXXXXX.XXXXX·XXXXXXXXXD.M..M.XXXXX·XXXXX
XXXX.XXX.XX·XXXXXX.XXXXX·XXXXXXXXXXXXXXXXXXXXX·XXXXX
XXXX..M..M····XXXX.XXXXX·XXXXXXXXXXXXXXXXXXXXX·XXXXX
XXXX.XXXXXXXXXXXXX.XXXXX··M·····M··M··M··M··M··XXXXX
XXXX.XXXXXXXXXXXXX.XXXXX.XXXXXXXXXXXXXXXXXXX.XXXXXXX
XXXX.XXXXXXXXXXXXX.XXXXX.XXXXXXXXXXXXXXXXXXX.XXXXXXX
XXXX..M..M..M..M..DXXXXX.XXXXXXXXXXXXXXXXXXX.XXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXX.XXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX..M..M..M..M.MM..M..DXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "key-hunt",
    "seal": "sun",
    "x": 10,
    "y": 29,
    "direction": "right"
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "door-hunt",
      "seal": "sun",
      "x": 23,
      "y": 20
    }
  ],
  "portals": [
    {
      "id": "A1",
      "pair": "A",
      "x": 29,
      "y": 22
    },
    {
      "id": "A2",
      "pair": "A",
      "x": 7,
      "y": 3
    }
  ],
  "views": [
    {
      "x": 20,
      "y": 13,
      "width": 10,
      "height": 15
    }
  ]
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 13 14
walk 8 29
walk 8 27
walk 10 27
strike key-hunt right
key key-hunt
walk 22 20
until 24 15 crawler
move right
move right
walk 25 18
walk 29 18
walk 29 21
move down
walk 4 3
```

## 28 – Schichtwechsel

Die Torhallen. 56 × 40 Felder, Quote 78, 170 Sekunden, Schwierigkeit 3/3.

Sammle im oberen Revier, solange U offen ist. Schalte am ersten Hebel auf L und hole den Mondschlüssel vom unteren Träger. Der zweite Hebel am östlichen Aufstieg öffnet U zum Ausgang und schließt L hinter dir. Fehlendes Erz kannst du mit weiteren Schaltungen nachholen.

Hinweis: Sammle im oberen Revier, solange U offen ist. Schalte am ersten Hebel auf L und hole den Mondschlüssel vom unteren Träger. Der zweite Hebel am östlichen Aufstieg öffnet U zum Ausgang und schließt L hinter dir. Fehlendes Erz kannst du mit weiteren Schaltungen nachholen.

Geprüfter Durchlauf: 576 Takte / 57.6 Sekunden, 90 Kristallpunkte, 95 Wertungspunkte. Replay: public/replays/28.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXX.·.M..M..M..M..M..DXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXX.XXXXXXXXXX.XXXXXX.XXXXXXXXXXXXXXXXX..M..M..M.DXXXXX
XXXX.XXXXXXXXXX.XXXXXX.XXXXXXXXXXXXXXXXX.XXXXXXXXX.XXXEX
XXXX..M..M..M.....M..M..M...XXXXXXXXXXXX.XXXXXXXXX.XXX.X
XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXX.XXXXXXXXX.XXX.X
XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXX.XXXXXXXXX.XXX.X
XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXX.XXXXXXXXX.XXX.X
XXXX.XXXXXDM.DM..M..MXXXXXX..M..M..M..M..XXXXXXXXX.XXX.X
XXXX.XXXXXXXXXXXXXXX.XXXXXX.XXXXXX.XXXXXXXXXXXXXXX.XXX.X
XXXX.XXXXXXXXXXXXXXX.XXXXXX.XXXXXX.XXXXXXXXXXXXXXX.XXX.X
XXXX.XXXXXXXXXXXXXXX.XXXXXX.XXXXXX.XXXXXXXXXXXXXXX.XXX.X
XXXX.XXXXXXXXXXXXXXX.XXXXXX#XXXXXX.XXXXXXXXXXXXXXX.XXX.X
XXXX..M..MMMM..M..M..XXXXXX.XXXXXX..M..M..M..M.M.·.XXX.X
XXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXX.X
XXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXX.X
XXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXX.X
XXXXXXXXXXXXXXXXXXXXXXXX..#P...XXXXXXXXXXXXXXXXXXXXXXX.X
XXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXX.X
XXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXX.X
XXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXD.M..M..M..M...XXXX.X
XXXXX..M..M..M..M.DXXXXXXXX.XXXXXXX.XXXXXXXXXXXXX.XXXX#X
XXXXX.XXXXXXXXXXXX.XXXXXXXX#XXXXXXX.XXXXXXXXXXXXX.XXXX.X
XXXXX.XXXXXXXXXXXX.XXXXXXXX.XXXXXXX.XXXXXRXXXXXXX....X.X
XXXXX.XXXXXXXXXXXX.XXXXXXXX.XXXXXXX.......XXXXXXX.XX.#.X
XXXXX.XXXXXXXXXXXX.XXXXXXXX.XXXXXXX..XXXX·XXXXXXX.XX.X.X
XXXXX.XXXXDM..M..M.XXXXXXXX.XXXXXXX.M..·····XXXXX.XX.#.X
XXXXX.XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXX.XX.XXX
XXXXX.XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXX.XX.XXX
XXXXX.XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXX.XX.XXX
XXXXX.XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXX.XX.XXX
XXXXX.XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXX.XX.XXX
XXXXX.·..M..M..M..M..M..M.....M..M..M.MMM.M..M..M.XX.XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXX.XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXX.XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXD.M..M..M..M..M...·.XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "key-exit",
    "seal": "moon",
    "x": 39,
    "y": 28,
    "direction": "right"
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "door-exit",
      "seal": "moon",
      "x": 54,
      "y": 19
    }
  ],
  "portals": [
    {
      "id": "A1",
      "pair": "A",
      "x": 5,
      "y": 3
    },
    {
      "id": "A2",
      "pair": "A",
      "x": 49,
      "y": 15
    },
    {
      "id": "B1",
      "pair": "B",
      "x": 6,
      "y": 34
    },
    {
      "id": "B2",
      "pair": "B",
      "x": 51,
      "y": 37
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "U",
      "label": "U",
      "x": 27,
      "y": 14,
      "open": true
    },
    {
      "id": "L",
      "label": "L",
      "x": 27,
      "y": 24,
      "open": false
    },
    {
      "id": "L-back",
      "label": "L",
      "x": 53,
      "y": 28,
      "open": false
    },
    {
      "id": "U-back",
      "label": "U",
      "x": 54,
      "y": 23,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "UL",
      "label": "U/L",
      "x": 26,
      "y": 19,
      "gates": [
        "U",
        "L",
        "L-back",
        "U-back"
      ],
      "dispensers": []
    },
    {
      "id": "lift",
      "label": "U/L",
      "x": 53,
      "y": 26,
      "gates": [
        "U",
        "L",
        "L-back",
        "U-back"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
harvest 4 3 47 13
walk 27 19
use left
walk 36 28
walk 36 26
walk 40 26
strike key-exit right
key key-exit
harvest 4 22 49 16
walk 54 26
use left
walk 54 5
```

## 29 – Die andere Seite des Felsens

Die Torhallen. 52 × 40 Felder, Quote 68, 145 Sekunden, Schwierigkeit 3/3.

Zwei Schübe nach rechts öffnen den oberen Zugang zu A. Die Parkzelle stoppt den nächsten Schub. Auf der Gegenseite führt der Gang über A. Beim Durchgraben fällt dort ein zweiter Stein auf die Ankunft. Schiebe den ersten Fels nach links zurück. Unter ihm zweigen Erz und Heimstollen ab.

Hinweis: Zwei Schübe nach rechts öffnen den oberen Zugang zu A. Die Parkzelle stoppt den nächsten Schub. Auf der Gegenseite führt der Gang über A. Beim Durchgraben fällt dort ein zweiter Stein auf die Ankunft. Schiebe den ersten Fels nach links zurück. Unter ihm zweigen Erz und Heimstollen ab.

Geprüfter Durchlauf: 485 Takte / 48.5 Sekunden, 68 Kristallpunkte, 68 Wertungspunkte. Replay: public/replays/29.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX..M..M..M..DXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX..M..M..M..M...XXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXX.XXXXX
XXXX..M..M..M..M..M.M..XXXXXXXXX.XXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXX.XXXXXXXXX.XXXXDM..M..M..XXXXX
XXXX.XXXXXXXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXXXXX.XXXXX
XXXX.XXXDM..M...XXD....XXXXXXXXX.XXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXX.XXXXXX.XXXXXRXXX.XXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXX.XXXXXX.XXX.....X..M..M..MXXXXX.XXXXX
XXXX.XXXXXXXXXX.XXXXXX.XXX.X·X.XXXXXXXXX.XXXXX.XXXXX
XXXX.XXXXXXXXXX.XXXXXX...X.X·X.XXXXXXXXX.XXXXX.XXXXX
XXXXD.MMMM..M..MXXXXXX.X.X.X·X.XXXXXXXXX.XXXXX.XXXXX
XXXXXXXXXXXXXXXXXXXXXX.X·X.X·..XXXXXXXXX.XXXXX.XXXXX
XXXXXXXXXXXXXXXXXXXXXX.XXX.XXXXXXXDM..M..XXXXX.XXXXX
XXXXXXXXXXXXXXXXXXXXXX.XXX.XXXXXXXXXXXXXXXXXXX.XXXXX
XXXXXXXXXXXXXXXXXX.··R··.....XXXXXXXXXXXXXXXXX.XXXXX
XXXXXXXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXX
XXXXXXXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXX
XXXXXXXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXX
XXXXXXXXXXXXXXXXXX.XXXX..M..M..M.MMM.M..M..M...XXXXX
XXXXXXXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXX
XXXXXXXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXX
XXXXXXXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXX.XXXX.XXXXXX..M..M..M..DXXXX.XXXXX
XXXX.XXXXXXXXXXXXX.XE...XXXXXX.XXXXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXX.XXXXXXXXXXX.XXXXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXX.XXXXXXXXXXX.XXXXXXXDM..M..M.XXXXX
XXXX.XXXXXXXXXXXXX.XXXXXXXXXXX.XXXXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXX.XXXXXXXXXXX.XXXXXXXXXXXXXXX.XXXXX
XXXXP.M..M..M..M...XXXXXXXXXXXD.M..M..M..M..M..XXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": [
    {
      "id": "A1",
      "pair": "A",
      "x": 24,
      "y": 17
    },
    {
      "id": "A2",
      "pair": "A",
      "x": 28,
      "y": 17
    }
  ],
  "views": [
    {
      "x": 22,
      "y": 11,
      "width": 10,
      "height": 11
    }
  ]
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 20 20
move right
move right
harvest 4 7 19 10
walk 24 15
move down
move down
walk 30 17
walk 30 13
walk 27 13
walk 24 20
move left
quota 25 3 22 33
walk 20 30
```

## 30 – Das gebrochene Siegel

Die Torhallen. 58 × 44 Felder, Quote 86, 270 Sekunden, Schwierigkeit 3/3.

Am östlichen Rand der Kernader siehst du den Fels über A und den Eingang zu R. Solange die Stütze steht, kannst du über A zurückkehren. Die Sonne öffnet die Hebelnische für R, der Mond den Ausgang. Der erste Abbau unter dem Felsen versperrt A. Aus dem Kern führt dann nur R in den bewachten Heimstollen.

Hinweis: Am östlichen Rand der Kernader siehst du den Fels über A und den Eingang zu R. Solange die Stütze steht, kannst du über A zurückkehren. Die Sonne öffnet die Hebelnische für R, der Mond den Ausgang. Der erste Abbau unter dem Felsen versperrt A. Aus dem Kern führt dann nur R in den bewachten Heimstollen.

Geprüfter Durchlauf: 918 Takte / 91.8 Sekunden, 101 Kristallpunkte, 111 Wertungspunkte. Replay: public/replays/30.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXEXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXX.XXXXXXXXXXXXXXXXXXXXXXXXXX.D.D.DXXXXXXX.M..M..M.XXXXX
XXXXP..M...M...M...M...·.XXXXXX.XXXXXXXXXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXXXXX.XXXXXXXXXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXXXXX.D.D.XXXXXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXXXXX.XXXXXXXXXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.....XX.XXXXXXRXXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXX.XX.D.D.D.......M..M..M..XXXXX
XXXX..M..M..M..M..XXXXXX.XXX.XX.XXXXXX·XXX.XXXXXXXXX.XXXXX
XXXX.XXXXXXRXXXXX.XXXXXX.XXX.XX.XXXXXX·XXX.XXXXXXXXX.XXXXX
XXXX.XXXXXX.......XXXXXX.XXX.XX.XD.D.X·XXX.XXXXXXXXX.XXXXX
XXXX.XXXXXX·XXXXX.XXXXXX.XXX.XX.XXXX.X·XXX.XXXX.M..M.XXXXX
XXXX.XXXX·····M...XXXXXX.XXX.XX.XXXX.X·....XXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXX.XX.D.DX.XXX.X.XXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXX#........XX.XXXX.XXX#X.XXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXXXXX.XXXX.XXX.X.XXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXXXXX.D.D.DXXX.X..M..M..M..XXXXX
XXXX.XXXXX.M.............XXXXXXXXXXXXXXX.X.XXXXXXXXXXXXXXX
XXXX.XXXXX.XXXXXXXXXXXXX......XXXXXXXXXX.X.XXXXXXXXXXXXXXX
XXXX.XXXXX..M..M..M.XXXXXXXXX.XXXXXXXXXX.X.XXXXXXXXXXXXXXX
XXXX.XXXXX.XXXXXXXXXXXXXXXXXX.XXXXXXXXXX.XXXXXXXXXXXXXXXXX
XXXX.XXXXX.XXXXXXXXXXXXXXXXXX.XXXXXXXXXX...XXXXXXXXXXXXXXX
XXXX.XXXXX.XXXXXXXXXXXXXXXXXX.XXXXXXXXXXXX.XXXXXXXXXXXXXXX
XXXX.XXXXX..M...M...M....XXXX..M..M.XXXXXX.XXXXXXXXXXXXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXXXXXXXXX.XXXXXX.XXXXXXXXXXXXXXX
XXXX.XXXXXXXXXXRXX.......XXXXXXXXXX.XXXXXX··M··M·<M..XXXXX
XXXX.XXXXX......XX.XXXXX.XXXXXXXXXX...XXXX·XXXXXX·XX.XXXXX
XXXX.XXXXX.XXXX·XX.XXXXX.XXXXXXXXXX.X.XXXX·XXXXXX·XX.XXXXX
XXXX..M..M..M·····.XXXXX.XXXX..M..M...XXXX········...XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXX.XXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXX.M..M..M..XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXXX..M..M..M.XXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXX
XXXX.XXXXXXXXXXXXXXXXXXX.XXXX.XXXXXXXXXXXXXXXXXXXXXX.XXXXX
XXXX..M...M.M.M...M...M..XXXX..M..M..M..M..M..M..M...XXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "key-prepare",
    "seal": "sun",
    "x": 13,
    "y": 32,
    "direction": "right"
  },
  {
    "id": "key-exit",
    "seal": "moon",
    "x": 9,
    "y": 16,
    "direction": "right"
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "door-prepare",
      "seal": "sun",
      "x": 23,
      "y": 18
    },
    {
      "id": "door-exit",
      "seal": "moon",
      "x": 4,
      "y": 4
    }
  ],
  "portals": [
    {
      "id": "A1",
      "pair": "A",
      "x": 23,
      "y": 6
    },
    {
      "id": "A2",
      "pair": "A",
      "x": 38,
      "y": 16
    }
  ],
  "views": [
    {
      "x": 36,
      "y": 9,
      "width": 8,
      "height": 11
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "R",
      "label": "R",
      "x": 40,
      "y": 18,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "return",
      "label": "R",
      "x": 20,
      "y": 18,
      "gates": [
        "R"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 10 32
walk 10 30
walk 14 30
strike key-prepare right
key key-prepare
walk 17 14
walk 15 14
walk 12 14
strike key-exit left
key key-exit
harvest 4 6 21 33
walk 21 18
use left
walk 22 6
move right
walk 42 16
walk 42 11
walk 37 11
harvest 31 5 6 16
harvest 42 5 11 16
walk 40 17
walk 40 25
walk 42 25
harvest 42 29 11 4
walk 52 38
harvest 29 27 24 12
walk 4 3
```

## 31 – Ein ungewöhnlicher Bergmann

Die hungrigen Adern. 29 × 15 Felder, Quote 7, 20 Sekunden, Schwierigkeit 2/3.

A öffnet den Verschlag. Hole im Westen Erz, während der bernsteinfarbene Käfer die helle Ader aufbohrt. Folge ihm mit Abstand. Gleich hinter dem Durchbruch führt ein schmaler Aufstieg zur letzten Tasche und zum Ausgang.

Hinweis: A öffnet den Verschlag. Hole im Westen Erz, während der bernsteinfarbene Käfer die helle Ader aufbohrt. Folge ihm mit Abstand. Gleich hinter dem Durchbruch führt ein schmaler Aufstieg zur letzten Tasche und zum Ausgang.

Geprüfter Durchlauf: 73 Takte / 7.3 Sekunden, 8 Kristallpunkte, 8 Wertungspunkte. Replay: public/replays/31.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.....XXXXXXXXXXXXXXXXXEXXX
XXX.XXXMXXXXXXXXX.M..D....XXX
XXX.XXX.XXXXXXXXX.XXXXXXXXXXX
XXX.XXX#XXXXXXXXX.XXXXXXXXXXX
XXXP...#2#HHHHHHH·······XXXXX
XXX.XXXX··XXXXXXXXXX·XX·XXXXX
XXX.XXXX··XXXXXXXXXX·XX·XXXXX
XXX..D..XXXXXXXXXXXX····XXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "A",
      "label": "A",
      "x": 9,
      "y": 8,
      "open": false
    },
    {
      "id": "BACK",
      "label": "A",
      "x": 7,
      "y": 8,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "release",
      "label": "A",
      "x": 7,
      "y": 7,
      "gates": [
        "A",
        "BACK"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 6
use down
walk 5 11
clear 16 8
walk 17 6
walk 21 5
walk 25 4
```

## 32 – Was aus der Tiefe kommt

Die hungrigen Adern. 28 × 16 Felder, Quote 7, 25 Sekunden, Schwierigkeit 2/3.

Direkt über dir liegt der Ausgang hinter Stahl. Aus P kommt ein einziger Arbeiter. Während er von Osten nach Westen gräbt, kannst du unten sammeln und vom östlichen Bogen aus eine Bucht in der Stollenwand vorbereiten. Folge dem geöffneten Stollen zum Ausgang. An den Einbuchtungen kannst du den Käfer passieren lassen.

Hinweis: Direkt über dir liegt der Ausgang hinter Stahl. Aus P kommt ein einziger Arbeiter. Während er von Osten nach Westen gräbt, kannst du unten sammeln und vom östlichen Bogen aus eine Bucht in der Stollenwand vorbereiten. Folge dem geöffneten Stollen zum Ausgang. An den Einbuchtungen kannst du den Käfer passieren lassen.

Geprüfter Durchlauf: 89 Takte / 8.9 Sekunden, 9 Kristallpunkte, 9 Wertungspunkte. Replay: public/replays/32.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXX····XXXXXXXXXXXXXXXXXXX
XXXXX·XX·XXXXXXXXXXXXXXXXXXX
XXXXE····HHHHHHHHHHHH···#XXX
XXXXXXXXXXXX.XXXX.XXXX.XXXXX
XXXXP..XXXXXXXXXX...M..XXXXX
XXXX.X#XXXXXXXXXXXXXXX.XXXXX
XXXX.XXX.D....M.XXXXXX.XXXXX
XXXX.XXX.XXXXXX.XXXXXX.XXXXX
XXXX.XXX.XXXXXX.XXXXXX.XXXXX
XXXX.XXX.XXXXXX.XXXXXX.XXXXX
XXXX...M...........D...XXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[]
```

```json
{
  "pits": [
    {
      "id": "P",
      "label": "P",
      "x": 24,
      "y": 4,
      "direction": "left",
      "delay": 24,
      "interval": 0,
      "maxAlive": 1,
      "active": true,
      "stock": 1
    }
  ]
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 12
walk 9 8
walk 19 12
walk 20 6
walk 17 5
clear 9 4
walk 4 4
```

## 33 – Den Nachschub stoppen

Die hungrigen Adern. 44 × 28 Felder, Quote 25, 60 Sekunden, Schwierigkeit 2/3.

P liefert alle neun Sekunden einen Grabe-Käfer, solange Platz ist. Sammle links vor dem Durchbruch oder gehe früh zum Fernhebel. Er stoppt P, schließt IN und öffnet OUT. Aus dem östlichen Laufgang können bereits erschienene Tiere in den unteren Rückweg gelangen.

Hinweis: P liefert alle neun Sekunden einen Grabe-Käfer, solange Platz ist. Sammle links vor dem Durchbruch oder gehe früh zum Fernhebel. Er stoppt P, schließt IN und öffnet OUT. Aus dem östlichen Laufgang können bereits erschienene Tiere in den unteren Rückweg gelangen.

Geprüfter Durchlauf: 203 Takte / 20.3 Sekunden, 26 Kristallpunkte, 26 Wertungspunkte. Replay: public/replays/33.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXEXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX#XXXXXXXXXXXXXXXXXXX#...M...M...XXXXXXXXX
XXX..M..M....XXXX.XXX.XX.XXXXXXXXX.XXXXXXXXX
XXX.XXXXX.XX..XXX.XXX.XX.XXXXXXXXX.XXXXXXXXX
XXXPXXXXX.XX#·#HHHHHHHHH·······XXX.XXXXXXXXX
XXX.XXXXX.XX.XXXXXXXXXXXXXX·XX·XXXMXXXXXXXXX
XXX.XXXXXMXX.XXXXXXXXXXXXXX·XX·XXX...M...XXX
XXX.XXXXX.XX.XXXXXXXXXXXXXX·XX·XXX.XXXXX.XXX
XXX.XM....XX.XXXXXXXXXXXXXX····XXX.XXXXX.XXX
XXX.XXXXXXXX.XXXXXXXXXXXXXXXXX.XXX.XXXXX.XXX
XXX.XXXXXXXX.XXXXXXXXXXXXXXXXX.XXXDXXXXXMXXX
XXX.XXXXXXXX.XXXXXXXXXXXXXXXXX.XXX.XXXXX.XXX
XXX.XXXXXXXX.XXXXXXXXXXX.M..M..XXX.XXXXX.XXX
XXXMXXXXXXXX.XXXXXXXXXXX.XXXXX.XXX.XXXXX.XXX
XXX.XXXXXXXX.XXXXXXXXXXX.XXXXX.XXX.XXXXX.XXX
XXX.XXXXXXXX.XXXXXXXXXXX.XXXXXMXXXDXXXXX.XXX
XXX.XXXXXXXX.XXXXXXXXXXXD.M....XXX....D..XXX
XXX..........XXXXXXXXXXX.XXXXX.XXX.XXXXXXXXX
XXX.XX.XXXXX.XXXXXXXXXXX.XXXXX.XXX.XXXXXXXXX
XXX....M...M......#...M....M....M..XXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[]
```

```json
{
  "pits": [
    {
      "id": "P",
      "label": "P",
      "x": 12,
      "y": 8,
      "direction": "right",
      "delay": 10,
      "interval": 90,
      "maxAlive": 2,
      "active": true
    }
  ]
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "IN",
      "label": "IN",
      "x": 14,
      "y": 8,
      "open": true
    },
    {
      "id": "OUT",
      "label": "OUT",
      "x": 18,
      "y": 23,
      "open": false
    },
    {
      "id": "EXIT",
      "label": "OUT",
      "x": 3,
      "y": 5,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "stop",
      "label": "P / OUT",
      "x": 23,
      "y": 5,
      "gates": [
        "IN",
        "OUT",
        "EXIT"
      ],
      "dispensers": [],
      "pits": [
        "P"
      ]
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
clear 23 8
walk 24 5
use left
quota 20 5 22 20
quota 3 6 39 18
walk 3 3
```

## 34 – Zwei Aufträge für einen Bergmann

Die wandelbare Mine. 52 × 34 Felder, Quote 42, 265 Sekunden, Schwierigkeit 3/3.

G1 lässt den Helfer die erste Ader öffnen. Hinter ihr erreichst du G2: Es sperrt seine Runde und öffnet den zweiten Arbeitsweg nach Süden. Gewinne die beiden Schlüssel in unterschiedlichen Bezirken. G3 öffnet den Rückweg. Töte den Helfer nicht vor seinem zweiten Auftrag.

Hinweis: G1 lässt den Helfer die erste Ader öffnen. Hinter ihr erreichst du G2: Es sperrt seine Runde und öffnet den zweiten Arbeitsweg nach Süden. Gewinne die beiden Schlüssel in unterschiedlichen Bezirken. G3 öffnet den Rückweg. Töte den Helfer nicht vor seinem zweiten Auftrag.

Geprüfter Durchlauf: 1046 Takte / 104.6 Sekunden, 45 Kristallpunkte, 55 Wertungspunkte. Replay: public/replays/34.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXEXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXX..M...M......M.......M...XXXXX
XXX.XXXXXX..M...M.DXXX.XXXXXXXXX.XXX.XXRXXXXXX.XXXXX
XXX.XXXXXXXXXXXXXX.XXX.XXXXXXXXX.XXX....XXXXXX.XXXXX
XXX.XXXXXXXXXXXXXX.XXX.XXXXXXXXX.XXXXXX·XXX....XXXXX
XXXP.M..M..M..XXXXMXXX.XXXXXXXXXD....·····X.XXMXXXXX
XXX.XXXXXXXXX.XXXX.XXX.XXXXXXXXXXXXXXXXXXXX.XX.XXXXX
XXX.XXXXXXXX·..M...XXX.XXXXXXXXXXXXXXXXXXXX.XX.XXXXX
XXX.XXXXXXXXX.XXXXXXXX.XXXXXXXXXXXXXXXXX...DXX.XXXXX
XXX..M.M.XXXXMXXXXXXXX.........M...M......M....XXXXX
XXX.XXXX.XXXX.XXXXXXXX.XXXXXXXX.XXXXXXXXXXXXXXXXXXXX
XXX.XXXX#X....XXXXXXXX.XXXXXXX#.XXXXXXXXXXXXXXXXXXXX
XXX.XXXXXX.XX.XXXXXXXX.XXXXXXXX.XXXXXXXXXXXXXXXXXXXX
XXX.XX··2·#HHHHHHHHHHHH#···XXXX.XXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXX.XXXXXXXXXX·X·.....XXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXMXXXXXXXXXX·X·XXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXX.XXXXXXXXXX·#·XXXXXXXXXXXXXXXXXXXXXXXXX
XXX..M..M.XXX.XXXXXXXXXXXX#XXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXX.XXX.XXXXXXXXXXXXHXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXX.XXX.XXXXXXXXXXXXHXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.X·....XXXMXXXXXXXXXXXXHXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXX.XXXXXXXXXXXXHXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXX.XXXXXXXXXXXXHXXXXXXXXXXXXXXXXXXXXXXXXX
XXX...M...M...XXXRXXXXXXXXHXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXX...XXXXXXXXHX·····XXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXX.X·XXXXXXXXHX·XXX·XXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXX.····D....X·#·····#..M........XXXXXXX
XXX...........#..XXXXXXX.XXXXXXXXXX#XXXXXXXXMXXXXXXX
XXXXXXXXXXXXXXX..XXXXXXX.XXXXXXXXXXXXXXXXXXX.XXXXXXX
XXXXXXXXXXXXXXX.........M...M.....M....MD....XXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "sun",
    "seal": "sun",
    "x": 37,
    "y": 8,
    "direction": "right"
  },
  {
    "id": "moon",
    "seal": "moon",
    "x": 16,
    "y": 29,
    "direction": "right"
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "sun-lock",
      "seal": "sun",
      "x": 3,
      "y": 4
    },
    {
      "id": "moon-lock",
      "seal": "moon",
      "x": 3,
      "y": 5
    }
  ],
  "portals": [
    {
      "id": "Aa",
      "pair": "A",
      "x": 5,
      "y": 23
    },
    {
      "id": "Ab",
      "pair": "A",
      "x": 12,
      "y": 10
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "G1",
      "label": "G1",
      "x": 10,
      "y": 16,
      "open": false
    },
    {
      "id": "G2",
      "label": "G2",
      "x": 26,
      "y": 20,
      "open": false
    },
    {
      "id": "LOOP",
      "label": "G2",
      "x": 25,
      "y": 19,
      "open": true
    },
    {
      "id": "RETURN",
      "label": "G3",
      "x": 14,
      "y": 30,
      "open": false
    },
    {
      "id": "SEAL",
      "label": "G2",
      "x": 23,
      "y": 16,
      "open": true
    },
    {
      "id": "WORK-L",
      "label": "G3",
      "x": 27,
      "y": 29,
      "open": true
    },
    {
      "id": "WORK-R",
      "label": "G3",
      "x": 33,
      "y": 29,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "release",
      "label": "G1",
      "x": 8,
      "y": 14,
      "gates": [
        "G1"
      ],
      "dispensers": []
    },
    {
      "id": "redirect",
      "label": "G2",
      "x": 30,
      "y": 14,
      "gates": [
        "G2",
        "LOOP",
        "SEAL"
      ],
      "dispensers": []
    },
    {
      "id": "return",
      "label": "G3",
      "x": 35,
      "y": 30,
      "gates": [
        "RETURN",
        "WORK-L",
        "WORK-R"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 8 13
use down
harvest 3 5 16 22
until 26 17 beetle
walk 31 14
until 26 17 beetle
use left
until 32 27 beetle
walk 35 29
until 32 29 beetle
use down
walk 15 32
walk 15 31
walk 15 27
walk 16 27
strike moon right
key moon
walk 36 4
walk 36 6
walk 38 6
strike sun right
key sun
harvest 22 4 25 9
harvest 16 27 29 6
walk 3 3
```

## 35 – Die Werkstattkette

Die wandelbare Mine. 44 × 32 Felder, Quote 33, 125 Sekunden, Schwierigkeit 3/3.

G1 erschließt R1. Lass seinen Fels den goldenen Käfer in der engen Bucht einschließen, statt ihn zu treffen. Zieh dich zurück: Die Explosion öffnet die Wand und setzt den Sonnenschlüssel frei. Danach verbindet G2 Blau und Lila; R2 liefert ihren notwendigen Diamanten.

Hinweis: G1 erschließt R1. Lass seinen Fels den goldenen Käfer in der engen Bucht einschließen, statt ihn zu treffen. Zieh dich zurück: Die Explosion öffnet die Wand und setzt den Sonnenschlüssel frei. Danach verbindet G2 Blau und Lila; R2 liefert ihren notwendigen Diamanten.

Geprüfter Durchlauf: 426 Takte / 42.6 Sekunden, 33 Kristallpunkte, 48 Wertungspunkte. Replay: public/replays/35.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXEXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX#XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXX..M...M...M...M..XXXXXX
XXXP.M.M.XXXXXXXXXXXX.XXXXXXXXXXXXXXX.XXXXXX
XXX.XXX.#XXXXXX#XXXXX.XXXXXXXXXXXXXXX.XXXXXX
XXX.XXX....#..#·XXXXX.XXXXXXXXXXXXXXXMXXXXXX
XXX.XXXXXXXXX.X·XXXXX.XXXXXXXXXXXXXXX.XXXXXX
XXX.XXXXXXXXX.X·XXXXX.#XXXXXXXXXXXXXX....XXX
XXX.XXXXXXXXX..··#...........XXXXXXXX.XX.XXX
XXX..M..MDXXXXXX·#XXXXXXXXXX.XXXXXXXX.XXMXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXX.X#XXXXXX.XX.XXX
XXX.XXXXXXXXXXXXXXXXXXXXXX·X.#·XXXdXX.XX.XXX
XXX.XXXXXXXXXXXXXXXXXXXXXX·X.X·XXX·XX.XX.XXX
XXX.XM..M...XXXXXXXXXXXXXX·X.X·XXX·XX.XX.XXX
XXX.XXXXXXX.XXXXXXXXXXXX..^#·····#·XX.XXMXXX
XXX.XXXXXXX.XXXXXXXX.....XXXXXXXXXXXX.XX.XXX
XXX.XXXXXXX.XXXXXXXX.XXXXXXXXXXXXXXXX.XX.XXX
XXX.XXXXXXXMXXXXXXXX.XXXXXXXXXXXXXXXX.XX.XXX
XXX.XXXXXXX.XXXXXXXX.XXXXXXXXXXXXXXXX...DXXX
XXX.XXXXXXX.XXXXXXXX.XXXXXXXXXXXXXXXX.XXXXXX
XXX.XXXXXXX.XXXXXXXX.XXXXXXXXXXXXXXXXMXXXXXX
XXX.XXXXXXX.XXXXXXXX.XXXXXXXXXXXXXXXX.XXXXXX
XXX...M...M.XXXXXXXX........M...M.....XXXXXX
XXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXX.XXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXX.XXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXX...M...M....DXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "sun",
    "seal": "sun",
    "x": 16,
    "y": 11,
    "direction": "up"
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "sun-lock",
      "seal": "sun",
      "x": 19,
      "y": 11
    }
  ],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "G1",
      "label": "G1",
      "x": 11,
      "y": 8,
      "open": false
    },
    {
      "id": "G2a",
      "label": "G2",
      "x": 27,
      "y": 17,
      "open": false
    },
    {
      "id": "G2b",
      "label": "G2",
      "x": 33,
      "y": 17,
      "open": false
    },
    {
      "id": "EXIT",
      "label": "G2",
      "x": 3,
      "y": 4,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "G1-control",
      "label": "G1",
      "x": 8,
      "y": 7,
      "gates": [
        "G1"
      ],
      "dispensers": []
    },
    {
      "id": "R1-control",
      "label": "R1",
      "x": 14,
      "y": 8,
      "gates": [],
      "dispensers": [
        "R1"
      ],
      "view": {
        "x": 12,
        "y": 6,
        "width": 8,
        "height": 7
      }
    },
    {
      "id": "G2-control",
      "label": "G2",
      "x": 22,
      "y": 10,
      "gates": [
        "G2a",
        "G2b",
        "EXIT"
      ],
      "dispensers": []
    },
    {
      "id": "R2-control",
      "label": "R2",
      "x": 29,
      "y": 14,
      "gates": [],
      "dispensers": [
        "R2"
      ],
      "view": {
        "x": 25,
        "y": 12,
        "width": 11,
        "height": 7
      }
    }
  ],
  "dispensers": [
    {
      "id": "R1",
      "label": "R1",
      "x": 15,
      "y": 7,
      "stock": 1
    },
    {
      "id": "R2",
      "label": "R2",
      "x": 30,
      "y": 13,
      "stock": 2
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 8 8
use up
walk 13 8
blast sun right
walk 10 8
wait 62
key sun
walk 22 11
use up
walk 28 14
strike crystal-crawler right
wait 5
walk 30 17
harvest 3 5 38 24
walk 3 3
```

## 36 – Das offene Geröllmeer

Die wandelbare Mine. 56 × 36 Felder, Quote 92, 140 Sekunden, Schwierigkeit 3/3.

80 verstreute Edelsteine, 107 Felsen, keine inneren Trennwände. Du brauchst alle 92 Kristallpunkte. Plane die Sammlung und den Besuch beim EXIT-Hebel so, dass die veränderte Felslage deinen Rückweg nicht unnötig verlängert.

Hinweis: 80 verstreute Edelsteine, 107 Felsen, keine inneren Trennwände. Du brauchst alle 92 Kristallpunkte. Plane die Sammlung und den Besuch beim EXIT-Hebel so, dass die veränderte Felslage deinen Rückweg nicht unnötig verlängert.

Geprüfter Durchlauf: 533 Takte / 53.3 Sekunden, 92 Kristallpunkte, 92 Wertungspunkte. Replay: public/replays/36.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X....................................................XEX
X................R...........R......................RX#X
X.R...M....M.......M...D..M............M........DRR....X
X....R........................R....R.R........R........X
X................D...M.R....M.....................R....X
X.........M...............R.....R.....R........R...M...X
X.............R.....M....R.................R.R..R...R..X
X.............R....................................R...X
X............R.....................M..M....R...........X
X.R....M..........M.....................R..R...M.......X
X..........M.............M..M....R...M...M.............X
X.R....R.R...R.M.............R..........R..............X
X....M....R...R..R.M..M...M....R..............R..R.....X
X........M..MR..M............M...R.....R....M..........X
X......M............M....R.........M...............D...X
X..M..........R.............M............RM...RR.......X
X.......M..M.......R...R.............R.............R...X
X..R.............RM...R.....#...............RM.........X
X....MR......M.........D...M..M................R.......X
X.....R.......R......M.........R...........R...........X
X..R...M........R.......M..........M...................X
X..RM..............R......M..RR.MR..............MR..R..X
X..............MR.....R....................M......R....X
X..M.............M..MRR....R.....R..............RR.....X
X..............................M....M....M.RM..........X
X....R............M...M....M...................M.......X
X......................................R...............X
X.....R..........................R........R............X
X....M..R...R..M.....RM...R.....R..............RR..R...X
X..M.....M...R..........R..R...R.....M....M...R........X
X......R...M....................MR.....D.......R.......X
X..............R...................................R...X
X......................................................X
XP.....................................................X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "EXIT",
      "label": "EXIT",
      "x": 54,
      "y": 2,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "exit",
      "label": "EXIT",
      "x": 28,
      "y": 18,
      "gates": [
        "EXIT"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 27 18
use right
harvest 1 1 54 34
walk 54 1
```

## 37 – Fracht über der Tiefe

Die hungrigen Adern. 44 × 30 Felder, Quote 34, 115 Sekunden, Schwierigkeit 3/3.

Über A erreichst du den nötigen Diamanten an der Landestelle. Nach der Bergung ist die Bucht offen. Schiebe den Fels ohne Pause über den Schacht und öffne PEN/ORE, während dein Fels den Käfer im Gehege hält. Der Erzbezirk führt zur Rückseite des besetzten Geheges, wo der Ausgang liegt.

Hinweis: Über A erreichst du den nötigen Diamanten an der Landestelle. Nach der Bergung ist die Bucht offen. Schiebe den Fels ohne Pause über den Schacht und öffne PEN/ORE, während dein Fels den Käfer im Gehege hält. Der Erzbezirk führt zur Rückseite des besetzten Geheges, wo der Ausgang liegt.

Geprüfter Durchlauf: 386 Takte / 38.6 Sekunden, 34 Kristallpunkte, 39 Wertungspunkte. Replay: public/replays/37.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXX........·XXXXXXXXXXXXXXXXXXX
XXXXXXXX..M.·XXXMXXXXXXXXXXXXX..M...M...XXXX
XXXXXXXX.XXXXXXXDXXXXXXXXXXXXX.XXXXXXXX.XXXX
XXXXXXXX.XXXXXXX.XXXXXXXXXXXXX.XXXXXXXX.XXXX
XXXP.M.M.XXXXXXX.XXXXXXXXM.....XXXXXXXX.XXXX
XXX.XXXX.X#XXXXX.XXXXXXXX.XXXX.XXXXXXXX.XXXX
XXX.XXXX...·R···D#>···XE.MXXXXMXXXXXXXX.XXXX
XXX.XXXXXXXXX···XXXXXXXXX.XXXX.XXXXXXXX.XXXX
XXX.XXXXXXXXX···XXXXXXXXXDXXXX...M..M.X.XXXX
XXX.XXXXXXXXX···XXXXXXXXXXXXXXXXXXXXXXX.XXXX
XXX.XXXXXXXXX···XXXXXXXXXXXXXXXXXXXXXXX.XXXX
XXX..M...XXXX···XXXXXXXXXXXXXXXXXXXXXXX.XXXX
XXX.XXXX.XXXX···XXXXXXXXXXXXXXXXXXXXXXXMXXXX
XXX.XXXX.XXXXXXXXXXXXXXXXXXXX.......XXX.XXXX
XXX.XXXX.XXXXXXXXXXXXXXXXXXXX.XXXXX.XXX.XXXX
XXX.XXXX......XXXXXXXXXXXXXXX.XXXXX.XXX.XXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXX.XXXXX.X.M.XXXX
XXX.XXXXXXXXXXXXXXXXXXX.......XXXXX.XXX.XXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXX.XXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXX.XXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXDXXXX
XXX.........M.........M.........M...XXX.XXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXX
XXX.....M......M.......M......M......#D.XXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[]
```

Markierte Gehege:
```json
[
  {
    "id": "PEN",
    "x": 17,
    "y": 10,
    "width": 5,
    "height": 1,
    "required": 1
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": [
    {
      "id": "Aa",
      "pair": "A",
      "x": 12,
      "y": 5
    },
    {
      "id": "Ab",
      "pair": "A",
      "x": 24,
      "y": 4
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "PEN",
      "label": "PEN",
      "x": 17,
      "y": 10,
      "open": false
    },
    {
      "id": "ORE",
      "label": "ORE",
      "x": 37,
      "y": 27,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "pen",
      "label": "PEN / ORE",
      "x": 10,
      "y": 9,
      "gates": [
        "PEN",
        "ORE"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 11 5
move right
walk 16 10
walk 23 4
move right
walk 11 10
move right
move right
move right
move right
walk 10 10
use up
quota 3 5 37 23
walk 23 10
```

## 38 – Zwei Arbeitsfronten

Die wandelbare Mine. 54 × 38 Felder, Quote 46, 130 Sekunden, Schwierigkeit 3/3.

P1 bohrt zur Sonnenader. Bezahle mit ihrem Schlüssel den Zugang zur Übergabe P1 → P2. Am zweiten Schacht lässt du den Arbeiter bis in seine untere Runde gelangen. Schalte dann P2 ab. Der untere Rückgang führt vom Mondbezirk zur letzten Tür.

Hinweis: P1 bohrt zur Sonnenader. Bezahle mit ihrem Schlüssel den Zugang zur Übergabe P1 → P2. Am zweiten Schacht lässt du den Arbeiter bis in seine untere Runde gelangen. Schalte dann P2 ab. Der untere Rückgang führt vom Mondbezirk zur letzten Tür.

Geprüfter Durchlauf: 439 Takte / 43.9 Sekunden, 47 Kristallpunkte, 62 Wertungspunkte. Replay: public/replays/38.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXX..M...M...M...M...M.DXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXX.XXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXMXXXXXXXXX.XXXXXXXXX.XXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXX#XXX.XXXXXXXXX.XXXXXXX
XXX..M..M....XXXXXXXXXXXXX..M..M..M....RXXXXXXMXXXXXXX
XXXPXXXXXXXX.XXXXXXXXXXXXX.XXXXXXXXX....XXXXXX.XXXXXXX
XXX.XXXXXXXXMXXXXX.XXX.XXX.XXXXXXXXXXXX·XXXXXX.XXXXXXX
XXX.XXXXXXXX...XXX.XXX.XXX.XXXXXXXXXX·····XXXX.XXXXXXX
XXX.XXXXXXXX.#·#HHHHHHHHHH·····XXXXXXXXXXXXXXX.XXXXXXX
XXX.XXXXXXXX.XXXXXXXXXXXXXX·XX·XXXXXXXXXXXXXXX.XXXXXXX
XXX.XXXXXXXX.XXXXXXXXXXXXXX·XX·XXXDXXXXXXXXXXXMXXXXXXX
XXX.XXXXXXXX.XXXXXXXXXXXXXX·XX·XXX.XXXXXXXXXXX.XXXXXXX
XXX..M.M.XXX.XXXXXXXXXXXXXX····XXXMXXXXXXXXXXX.XXXXXXX
XXX.XXXX.XXX.XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXX.XXXXXXX
XXX.XXXX.XXX.XXXXXXXXXXXXXXXXX........M...M.....DXXXXX
XXX.XXXXMXXX.XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXX.XXXXX
XXX.XXXX.XXX.XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXMXXXXX
XXX.XM..DXXX.XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXX.XXXXX
XXX.XXXXXXXX.XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXX#XX.XXXXX
XXX.XXXXXXXX.XXXXXXXXXXXXXXXXXMXXXXXXXXXXXXXX·...XXXXX
XXXMXXXXXXXXMXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXX#XXXXXXXX
XXX.XXXXXXXX.XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXHXXXXXXXX
XXX.XXXXXXXX.XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXHXXXXXXXX
XXX.XXXXXXXX..M..M..M..#..M.M..XXXXXXXXXXXXXXHXXXXXXXX
XXX.XXXXXXXX.XXXXXXXXXXXXXXXXXXXRXXXXX#.XXXXXHXXXXXXXX
XXX.XXXXXXXX.XXXXXXXXXXXXXXX.....XXX.........HXXXXXXXX
XXX...M...M.DXXXXXXXXXXXXXXX.XXX·XXX.XXXXXXXX#XXXXXXXX
XXXXXXXXXXXX.XXXXXXXXXXXXXXX.X·····X.XXXX·····XXXXXXXX
XXXXXXXXXXXX.XXXXXXXXXXXXXXX.XXXXXXX.XXXX·XXX·XXXXXXXX
XXXXXXXXXXXX....M...MX.M.#............XXX·XXX·XXXXXXXX
XXXXXXXXXXXXXXXXXXXXXX.XXXXX.XXXXXXXXMXXX·XXX·XXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXEXXXXXM..M...M.DXXX·····XXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "sun",
    "seal": "sun",
    "x": 37,
    "y": 11,
    "direction": "right"
  },
  {
    "id": "moon",
    "seal": "moon",
    "x": 30,
    "y": 31,
    "direction": "right"
  }
]
```

Markierte Gehege:
```json
[
  {
    "id": "P2",
    "x": 41,
    "y": 31,
    "width": 5,
    "height": 5,
    "required": 1
  }
]
```

```json
{
  "pits": [
    {
      "id": "P1",
      "label": "P1",
      "x": 13,
      "y": 12,
      "direction": "right",
      "delay": 40,
      "interval": 180,
      "maxAlive": 1,
      "active": true
    },
    {
      "id": "P2",
      "label": "P2",
      "x": 45,
      "y": 22,
      "direction": "down",
      "delay": 120,
      "interval": 180,
      "maxAlive": 1,
      "active": false
    }
  ]
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "sun-lock",
      "seal": "sun",
      "x": 32,
      "y": 8
    },
    {
      "id": "moon-lock",
      "seal": "moon",
      "x": 22,
      "y": 34
    }
  ],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "IN1",
      "label": "P1",
      "x": 15,
      "y": 12,
      "open": true
    },
    {
      "id": "IN2",
      "label": "P2",
      "x": 45,
      "y": 24,
      "open": true
    },
    {
      "id": "RET1",
      "label": "P1",
      "x": 23,
      "y": 27,
      "open": false
    },
    {
      "id": "RET2",
      "label": "P2",
      "x": 25,
      "y": 33,
      "open": false
    },
    {
      "id": "WORK2",
      "label": "P2",
      "x": 45,
      "y": 30,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "stop1",
      "label": "P1→P2",
      "x": 32,
      "y": 7,
      "gates": [
        "IN1",
        "RET1"
      ],
      "dispensers": [],
      "pits": [
        "P1",
        "P2"
      ]
    },
    {
      "id": "stop2",
      "label": "P2",
      "x": 38,
      "y": 28,
      "gates": [
        "IN2",
        "RET2",
        "WORK2"
      ],
      "dispensers": [],
      "pits": [
        "P2"
      ]
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
harvest 3 8 10 23
clear 25 12
walk 36 8
walk 38 8
walk 38 9
strike sun right
key sun
walk 32 8
use up
harvest 26 4 23 24
walk 48 23
until 43 35 beetle
walk 39 28
use left
walk 28 33
walk 28 29
walk 31 29
strike moon right
key moon
quota 22 29 16 7
walk 22 35
```

## 39 – Die Ernte fällt nach unten

Die hungrigen Adern. 42 × 34 Felder, Quote 46, 100 Sekunden, Schwierigkeit 3/3.

Unter jedem der vier Schächte liegt ein eigener Absatz. Öffne ORE vom unteren Gang und lass die vier Adern fallen. Du kannst direkt unten ernten oder zuerst die beiden Felsen oben zur Seite schieben. A verbindet die Galerien. Hole die ganze Ernte.

Hinweis: Unter jedem der vier Schächte liegt ein eigener Absatz. Öffne ORE vom unteren Gang und lass die vier Adern fallen. Du kannst direkt unten ernten oder zuerst die beiden Felsen oben zur Seite schieben. A verbindet die Galerien. Hole die ganze Ernte.

Geprüfter Durchlauf: 397 Takte / 39.7 Sekunden, 46 Kristallpunkte, 46 Wertungspunkte. Replay: public/replays/39.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X########################################X
X########################################X
X##E#####################################X
X##.#####################################X
X##.###.........................M...#####X
X##.###.###.R·#########.R·#########.#####X
X##.###.####.#####D#####.#####D####.#####X
X##P..·.####·#####·#####·#####·####M#####X
X##.########M#####M#####M#####M####.#####X
X##.########D#####·#####D#####·.....#####X
X##.########D#####D#####D#####D##########X
X##.########·#####·#####·#####·##########X
X##.########M#####M#####M#####M##########X
X##.########·#####·#####·#####·##########X
X##..M.M#################################X
X##.########·#####·#####·#####·##########X
X##.########·#####·#####·#####·##########X
X##.########·#####·#####·#####·##########X
X##.####....·#####·#####·#####·##########X
X##.####.###·#####·#####·#####·##########X
X##.####.###·#####·#####·#####·##########X
X##.####.###·#####·#####·#####·##########X
X##.####.###·#####·#####·#####·##########X
X##.####.............................####X
X##.########·#####·#####·#####·#####.####X
X##.################################.####X
X##.####..M....M....M....M....######.####X
X##.#########################.######.####X
X##..M....M....M....M....M....M....·.####X
X########################################X
X########################################X
X########################################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": [
    {
      "id": "Aa",
      "pair": "A",
      "x": 6,
      "y": 8
    },
    {
      "id": "Ab",
      "pair": "A",
      "x": 35,
      "y": 29
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "DROP12",
      "label": "ORE",
      "x": 12,
      "y": 15,
      "open": false
    },
    {
      "id": "DROP18",
      "label": "ORE",
      "x": 18,
      "y": 15,
      "open": false
    },
    {
      "id": "DROP24",
      "label": "ORE",
      "x": 24,
      "y": 15,
      "open": false
    },
    {
      "id": "DROP30",
      "label": "ORE",
      "x": 30,
      "y": 15,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "harvest",
      "label": "ORE",
      "x": 7,
      "y": 19,
      "gates": [
        "DROP12",
        "DROP18",
        "DROP24",
        "DROP30"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 11 6
move right
walk 23 6
move right
walk 8 19
use left
wait 12
harvest 8 20 29 10
harvest 3 5 33 25
walk 3 3
```

## 40 – Der Preis des Durchbruchs

Die hungrigen Adern. 56 × 40 Felder, Quote 54, 225 Sekunden, Schwierigkeit 3/3.

P liefert genau einen Helfer. Lass ihn den Durchbruch vollenden, schließe G3 hinter ihm und verwandle ihn mit R1 in seiner weißen Phase in einen Diamanten. Öffne G3 zur Bergung. Ein zweiter Diamant entsteht aus Blau/Lila und R2. Beide sind für die Quote nötig. P/R bereitet den Rückweg vor; der Pit lässt sich nicht nachfüllen.

Hinweis: P liefert genau einen Helfer. Lass ihn den Durchbruch vollenden, schließe G3 hinter ihm und verwandle ihn mit R1 in seiner weißen Phase in einen Diamanten. Öffne G3 zur Bergung. Ein zweiter Diamant entsteht aus Blau/Lila und R2. Beide sind für die Quote nötig. P/R bereitet den Rückweg vor; der Pit lässt sich nicht nachfüllen.

Geprüfter Durchlauf: 756 Takte / 75.6 Sekunden, 54 Kristallpunkte, 84 Wertungspunkte. Replay: public/replays/40.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXEXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXX..M..M..XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX#XXXXX.XXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXX.XXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXP.M..M.XXXXXX.XXXXXXXXXXXXXXX..M...M...M...M...XXXXXX
XXX.XXXXXXXXXXXX.XXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXX.XXXXXX
XXX.XXXXXXXXXXXX.#XXXXXXXXXXXXXX.....XXXXXXXXXXXX.XXXXXX
XXX.XXXXXXXXXXXX.XXXXXXXXXXXXXXX.X.#.X#XXXXXXXXXX.XXXXXX
XXX.XM...XXXXXXX.XXXXXXXXXXXXXXX.X.#.#·XXXXXD.....XXXXXX
XXX.XXXX.XXXXXXX.....XXXXXXXXXXX.XXXXX·XXXXX.XXXX.XXXXXX
XXX.XXXXMXXXXXXXXXX#·#HHHHHHHHHH····#···XXXXMXXXX.XXXXXX
XXX.XXXX.XXXXXXXXXXXXXXXXXXXXXXXX.XX·XX·XXXX.XXXX.XXXXXX
XXX..M...XXXXXXXXXXXXXXXXXXXXXXXX.·X·XX·XXXX...M..XXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX#.#X·XX·XXXXXXXXX.XXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXX.·X····XXXXXXXXX.XXXXXX
XXX.XXXXXXXXXXRXXXXXXXXXXXXXXXXXX.·XXXXXXXXXXXXXX.XXXXXX
XXX.XXXXXX.....XXXXXXXXXXX···>#·······#l···XXXXXXMXXXXXX
XXX.XXXXXX.XXX·XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXX
XXX.XXXX..M.·····XXXXXXXXXXXXXXRXXXXXXXXXXXXXXXXX.XXXXXX
XXX.XXXX.XXXXXXXXXXXXXXXXXX.....XXXXXXXXXXXXXXXXX.XXXXXX
XXX.XXXX.XXXXXXXXXXXXXXXXXX.XXX·XXXXXXXXXXXXXXXXX.XXXXXX
XXX.XXXX.XXXXXXXXXXXXXXX.#.M.·····XXXXXXXXXX..M...XXXXXX
XXX.XXXX.XXXXXXXXXXXXXXX.XX.XXX.XXXXXXXXXXXX.XXXX.XXXXXX
XXX.XXXX.XXXXXXXXXXXXXXX.XX.XXX.XXXXXXXXXXXXMXXXX.XXXXXX
XXX.XXXX..M...M.DXXXXXXX.XX.XXX.XXXXXXXDM....XXXX.XXXXXX
XXX.XXXXXXXXXXXX.XXXXXXX.XX.XXX.XXXXXXXXXXXXXXXXX.XXXXXX
XXX..M.MXXXXXXXX.XXXXXXX.XX.XXX.XXXXXXXXXXXXXXXXX.XXXXXX
XXX.XXXXXXXXXXXX.XXXXXXX...M....M....M....M....M..XXXXXX
XXX.XXXXXXXXXXXX.XXXXXXX.XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXX
XXX.XXXXXXXXXXXX.XXXXXXX.XXXXXXXXXXXXXXXXXXXXXMXXXXXXXXX
XXX...M...M...M.....#....XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX...M....M....M....M...DXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "wake-key",
    "seal": "sun",
    "x": 12,
    "y": 22,
    "direction": "right"
  },
  {
    "id": "home-key",
    "seal": "moon",
    "x": 29,
    "y": 25,
    "direction": "right"
  }
]
```

```json
{
  "pits": [
    {
      "id": "P",
      "label": "P",
      "x": 19,
      "y": 14,
      "direction": "right",
      "delay": 20,
      "interval": 0,
      "maxAlive": 1,
      "active": false,
      "stock": 1
    }
  ]
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "wake-lock",
      "seal": "sun",
      "x": 15,
      "y": 5
    },
    {
      "id": "home-lock",
      "seal": "moon",
      "x": 3,
      "y": 4
    }
  ],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "F1",
      "label": "F",
      "x": 30,
      "y": 20,
      "open": false
    },
    {
      "id": "F2",
      "label": "F",
      "x": 38,
      "y": 20,
      "open": false
    },
    {
      "id": "RETURN",
      "label": "R",
      "x": 20,
      "y": 34,
      "open": false
    },
    {
      "id": "IN",
      "label": "P",
      "x": 21,
      "y": 14,
      "open": true
    },
    {
      "id": "EXIT",
      "label": "R",
      "x": 3,
      "y": 6,
      "open": false
    },
    {
      "id": "HOLD",
      "label": "G3",
      "x": 36,
      "y": 14,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "wake",
      "label": "P",
      "x": 17,
      "y": 10,
      "gates": [],
      "dispensers": [],
      "pits": [
        "P"
      ]
    },
    {
      "id": "fusion",
      "label": "F",
      "x": 35,
      "y": 12,
      "gates": [
        "F1",
        "F2"
      ],
      "dispensers": []
    },
    {
      "id": "last",
      "label": "R2",
      "x": 32,
      "y": 17,
      "gates": [],
      "dispensers": [
        "LAST"
      ],
      "view": {
        "x": 29,
        "y": 14,
        "width": 9,
        "height": 9
      }
    },
    {
      "id": "return",
      "label": "P / R",
      "x": 25,
      "y": 25,
      "gates": [
        "RETURN",
        "IN",
        "EXIT"
      ],
      "dispensers": [],
      "pits": [
        "P"
      ]
    },
    {
      "id": "hold",
      "label": "G3",
      "x": 35,
      "y": 11,
      "gates": [
        "HOLD"
      ],
      "dispensers": []
    },
    {
      "id": "worker-drop",
      "label": "R1",
      "x": 37,
      "y": 12,
      "gates": [],
      "dispensers": [
        "WORK"
      ],
      "view": {
        "x": 34,
        "y": 9,
        "width": 8,
        "height": 11
      }
    }
  ],
  "dispensers": [
    {
      "id": "LAST",
      "label": "R2",
      "x": 34,
      "y": 17,
      "stock": 1
    },
    {
      "id": "WORK",
      "label": "R1",
      "x": 38,
      "y": 11,
      "stock": 1
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 8 22
walk 10 22
walk 10 20
walk 13 20
strike wake-key right
key wake-key
walk 16 10
use right
harvest 3 8 14 27
until 39 14 digger
walk 34 11
until 37 14 beetle
use right
walk 36 12
strike pit:P right
wait 5
walk 34 11
use right
walk 38 14
walk 34 12
use right
walk 33 17
strike crystal-crawler left
wait 6
walk 34 20
walk 27 31
walk 27 23
walk 30 23
strike home-key right
key home-key
walk 26 25
use left
harvest 24 8 26 28
walk 3 3
```

## 41 – Die ersten Fäden

Die Seidenstollen. 28 × 20 Felder, Quote 8, 30 Sekunden, Schwierigkeit 2/3.

Der erste Schritt auf den Faden ruft die Spinne. Im Netz kommst du langsamer voran. Biegst du am linken Schacht nach oben ab, reichen die zwei Diamanten und zwei Smaragde der Erdader zum Öffnen des Ausgangs. Oder locke die Spinne weiter nach Westen und wechsle auf den unteren Bogen. Seine Taschen enthalten mehr Erz.

Hinweis: Der erste Schritt auf den Faden ruft die Spinne. Im Netz kommst du langsamer voran. Biegst du am linken Schacht nach oben ab, reichen die zwei Diamanten und zwei Smaragde der Erdader zum Öffnen des Ausgangs. Oder locke die Spinne weiter nach Westen und wechsle auf den unteren Bogen. Seine Taschen enthalten mehr Erz.

Geprüfter Durchlauf: 87 Takte / 8.7 Sekunden, 12 Kristallpunkte, 12 Wertungspunkte. Replay: public/replays/41.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXX..D...M....D...M...XX
XXX.......XXXXXXXXXXXXXXX.XX
XXX.XXXX···············XXEXX
XXX.XXXX···············XX.XX
XXX.XXXX···············XX.XX
XXX········XXXXXXX······X.XX
XXX········XXXXXXX······X.XX
XP·········XXXXXXX······..XX
XXX········XXXXXXX······XXXX
XXX········XXXXXXX······XXXX
XXX.XXXX············....XXXX
XXX.XXXX·····.M....·M.M.XXXX
XXX.XXXX·····...M..·....XXXX
XXX.XXXX·····....DM·.D.MXXXX
XXX......XXXX......X....XXXX
XXXX·>·····XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Netz und Ausrüstung beim Start. ~ zeigt einen Faden, s eine Spinne und t die Fackel. Großbuchstaben markieren Spinne oder Fackel auf einem Faden. Die Koordinaten entsprechen der Karte darüber.

```text
····························
····························
····························
····························
····························
····························
········~S~~~~~~~~~~~~~·····
········~~~·······~~~~~·····
·····~~~~~~·······~~~~~~····
··~~~~~~~~~·······~~~~~~····
·····~~~~~~·······~~~~~~····
····························
····························
····························
····························
····························
····························
·····~~~~~··················
····························
····························
```

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [],
  "levers": [],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 6 9
walk 3 11
walk 8 14
walk 22 14
harvest 19 12 5 5
harvest 13 12 6 5
walk 25 4
```

## 42 – Fünfzehn Sekunden

Die Seidenstollen. 32 × 22 Felder, Quote 9, 85 Sekunden, Schwierigkeit 2/3.

G1 öffnet die äußere Runde, das Futtertor und die Erznische unter der Käferbahn. Am Kokon hast du 15 Sekunden für die Rettung mit Hacke und Richtung. Der befreite Käfer bleibt drei Sekunden betäubt. Du kannst auch auf der Außenrunde sammeln, während der Kokon reift.

Hinweis: G1 öffnet die äußere Runde, das Futtertor und die Erznische unter der Käferbahn. Am Kokon hast du 15 Sekunden für die Rettung mit Hacke und Richtung. Der befreite Käfer bleibt drei Sekunden betäubt. Du kannst auch auf der Außenrunde sammeln, während der Kokon reift.

Geprüfter Durchlauf: 85 Takte / 8.5 Sekunden, 12 Kristallpunkte, 12 Wertungspunkte. Replay: public/replays/42.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXM.P..........XXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXX.XXXXXXXXXXXXXXXXX
XXX.XXXXXX......XXXXXXXXXXXXXXXX
XXX.XXXXXX.XXX#.X········XXXXXXX
XXX.XXXXXX·····#X········XXXXXXX
XXX.XXXXXX···>··#········XXXXXXX
XXX.XXXXXXXX#XXXX········..XXXXX
XXX.XXXXD..M...DX········X.XXXXX
XXX.XXXXXXXXXXXXXXXXXX.......XXX
XXX.XXX.........XXXXXX.M....EXXX
XXX.XXX.M....M..XXXXXX...M...XXX
XXX.XXX...M...D.XXXXXX....DM.XXX
XXX.XXX.........XXXXXX.......XXX
XXX.....·.........#........XXXXX
XXXXXXXX·>····XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Netz und Ausrüstung beim Start. ~ zeigt einen Faden, s eine Spinne und t die Fackel. Großbuchstaben markieren Spinne oder Fackel auf einem Faden. Die Koordinaten entsprechen der Karte darüber.

```text
································
································
································
································
································
································
································
································
··········~~~~~··~~~~~~~~·······
··········~~~~~~·~S~~~~~~·······
·················~~~~~~~~·······
································
································
································
································
································
································
································
································
································
································
································
```

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "RESCUE",
      "label": "G1",
      "x": 15,
      "y": 8,
      "open": false
    },
    {
      "id": "FEED",
      "label": "G1",
      "x": 16,
      "y": 9,
      "open": false
    },
    {
      "id": "ROUND",
      "label": "G1",
      "x": 18,
      "y": 17,
      "open": false
    },
    {
      "id": "SHELF",
      "label": "G1",
      "x": 12,
      "y": 10,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "G1",
      "label": "G1",
      "x": 14,
      "y": 7,
      "gates": [
        "FEED",
        "ROUND",
        "RESCUE",
        "SHELF"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 14 6
use down
walk 3 17
harvest 7 13 9 4
walk 20 17
harvest 22 12 7 5
walk 28 13
```

## 43 – Feuer in den Fäden

Die Seidenstollen. 36 × 24 Felder, Quote 12, 100 Sekunden, Schwierigkeit 2/3.

Die Mine enthält elf der zwölf Punkte. Hole einen Spinnenrubin. E oder die Werkzeugtaste wechselt zur Fackel. Zünde einen benachbarten Faden und geh zurück. Auch die Käferexplosion bei G1 entzündet das erste Netz. Am zweiten Netz kannst du mit der Hacke die östliche Erdnaht zum Ausgang öffnen oder für einen weiteren Rubin Feuer legen.

Hinweis: Die Mine enthält elf der zwölf Punkte. Hole einen Spinnenrubin. E oder die Werkzeugtaste wechselt zur Fackel. Zünde einen benachbarten Faden und geh zurück. Auch die Käferexplosion bei G1 entzündet das erste Netz. Am zweiten Netz kannst du mit der Hacke die östliche Erdnaht zum Ausgang öffnen oder für einen weiteren Rubin Feuer legen.

Geprüfter Durchlauf: 346 Takte / 34.6 Sekunden, 13 Kristallpunkte, 13 Wertungspunkte. Replay: public/replays/43.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXX....XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXX..·.XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXX....XX···XXXXXXXXXXXXXXXXXXE.XX
XXXP.......·.·XXXXXXXXXXXXXXXXXX.MXX
XXX.XXXXXX.·#X·#<···XXXXXXXXXXXX..XX
XXX.XXXXXX.·XX·XXXXXXXXXXXXXXXXX..XX
XXX.XXXXXX.·XXX·······X·······XX..XX
XXX.XXXXXX.···········X·······XX..XX
XXX.XXXXXXXX..········X·······....XX
XXX.XXXXXXXXXXXXXXX.XXX·······XXX.XX
XXX.XXXXXXXXXXXXX.....XX.XXXXXXXX.XX
XXX.XXXXXXXXM.....M...XX........X.XX
XXX.XXXXXXXX.XXXX.....XX.M..M...X.XX
XXX.XXXXXXXX.XXXX...M.XX..........XX
XXX.XXXXXXXX.XXXX..D.......M...MXXXX
XXX..........XXXX.....XX........XXXX
XXXXXXXXXXXXXXXXXXXXXXXX........XXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXX
XXXXXXXXXXXXXXXXXXXXXXXX······l·XXXX
XXXXXXXXXXXXXXXXXXXXXXXX········XXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Netz und Ausrüstung beim Start. ~ zeigt einen Faden, s eine Spinne und t die Fackel. Großbuchstaben markieren Spinne oder Fackel auf einem Faden. Die Koordinaten entsprechen der Karte darüber.

```text
····································
····································
····································
·······t····························
···········~~~······················
···········~·~······················
···········~························
···········~························
···········~···~~~~~~~·~~~~~~~······
···········~~~~~~S~~~~·~~~~S~~······
··············~~~~~~~~·~~~~~~~······
·······················~~~~~~~······
····································
····································
····································
····································
····································
····································
····································
····································
····································
····································
····································
····································
```

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "BLAST",
      "label": "G1",
      "x": 15,
      "y": 6,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "G1",
      "label": "G1",
      "x": 12,
      "y": 6,
      "gates": [
        "BLAST"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 3
walk 12 10
walk 13 10
equip
snap right
walk 12 10
cool
equip
harvest 14 8 8 4
harvest 17 12 5 6
harvest 24 13 8 6
walk 24 15
walk 24 12
equip
snap up
walk 24 15
cool
equip
harvest 23 8 7 5
walk 32 4
```

## 44 – Drei Adern, drei Gefahren

Die Seidenstollen. 40 × 28 Felder, Quote 26, 80 Sekunden, Schwierigkeit 3/3.

Wähle zwei der drei Adern. In der nördlichen Diamantkluft öffnet G2 den Außenschacht der unteren Felsgalerie. Mit diesem Rückweg kannst du das offene Netzfeld ganz auslassen. Ohne G2 führt der Heimweg aus der Galerie durch das östliche Feld. Nimm die Felsstützen in der Galerie von der Seite.

Hinweis: Wähle zwei der drei Adern. In der nördlichen Diamantkluft öffnet G2 den Außenschacht der unteren Felsgalerie. Mit diesem Rückweg kannst du das offene Netzfeld ganz auslassen. Ohne G2 führt der Heimweg aus der Galerie durch das östliche Feld. Nimm die Felsstützen in der Galerie von der Seite.

Geprüfter Durchlauf: 281 Takte / 28.1 Sekunden, 30 Kristallpunkte, 40 Wertungspunkte. Replay: public/replays/44.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXX....R..#XXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXX.D...D..XXXXXXXXXXEXX
XXXXXXXXXXXXXXXX......D....XXXXXXXXXX.XX
XXXXXXXXXXXXXXXX.XX.M.....DXXXXXXXXXX.XX
XXXXXXXXXXXXXXXX.XX...MC...XXXXXXXXXX.XX
XXXXX....XXXXXXX.XX........XXXXXXXXXX.XX
XXXXX..R··XXXXXX.XXXXXXXX.XXXXXXXXXXX.XX
XXXXX...·XXXXXXX.XXXXXXXX...·········.XX
XXXXX....XXXXXXX.XXXXXXXXXXX·M·M···M·.XX
XXXXXX.XXXXXXXXX.XXXXXXXXXXX·····M···.XX
XXXP........................··D···D··.XX
XXXXXXXXXXXXXXXX.XXXXXXXXXXX·M···M···.XX
XXXXXXXXXXXXXXXX.XXXXXXXXXXX···M···M·.XX
XXXXXXXXXXXXXXXX.XXXXXXXXXXX······>··.XX
XXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXX.XXX.XX
XXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXX.XXX#XX
XXXXXXXXXXXXXXXX.XXXXX.........R....X.XX
XXXXXXXXXXXXXXXX.XXXXX.....R..DR....X.XX
XXXXXXXXXXXXXXXX.XXXXX....DM...M....X.XX
XXXXXXXXXXXXXXXX...........M.....D....XX
XXXXXXXXXXXXXXXXXXXXXX..M...M.......XXXX
XXXXXXXXXXXXXXXXXXXXXX..l....·......XXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Netz und Ausrüstung beim Start. ~ zeigt einen Faden, s eine Spinne und t die Fackel. Großbuchstaben markieren Spinne oder Fackel auf einem Faden. Die Koordinaten entsprechen der Karte darüber.

```text
········································
········································
········································
········································
········································
········································
········································
········································
········································
········································
········t···················~~~~~~S~~···
····························~·~·~~~·~···
····························~~~~~·~~~···
····························~~·~~~·~~···
····························~·~~~·~~~···
····························~~~·~~~·~···
····························~~~~~~~~~···
········································
········································
········································
········································
········································
········································
········································
·····························S··········
········································
········································
········································
```

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "GALLERY",
      "label": "G2",
      "x": 37,
      "y": 18,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "G2",
      "label": "G2",
      "x": 26,
      "y": 3,
      "gates": [
        "GALLERY"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 8 10
harvest 19 3 8 6
walk 26 13
walk 27 13
equip
snap right
walk 26 13
cool
equip
harvest 28 10 9 7
walk 37 4
```

## 45 – Der brauchbare Käfer

Die Seidenstollen. 44 × 30 Felder, Quote 18, 110 Sekunden, Schwierigkeit 3/3.

G1 lässt den Bernsteinkäfer bohren. Hinter dem Durchbruch liegen die beiden Ostadern. G2 verbindet den Bohrstollen mit der Spinnenkammer. In ihrer Westwand liegt dein Ausgang. Du kannst die Kammer nach dem Durchbruch gleich räumen oder erst Erz holen und sie auf dem Rückweg öffnen.

Hinweis: G1 lässt den Bernsteinkäfer bohren. Hinter dem Durchbruch liegen die beiden Ostadern. G2 verbindet den Bohrstollen mit der Spinnenkammer. In ihrer Westwand liegt dein Ausgang. Du kannst die Kammer nach dem Durchbruch gleich räumen oder erst Erz holen und sie auf dem Rückweg öffnen.

Geprüfter Durchlauf: 522 Takte / 52.2 Sekunden, 21 Kristallpunkte, 21 Wertungspunkte. Replay: public/replays/45.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XX
XXXP....MXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XX
XXX.XXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XX
XXX.X....XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XX
XXX.X....XXXXXXXXXXXXXXXXXXXXXX......R..X.XX
XXX.XM·.XXXXXXXXXXXXXXXXXXXXXXX.M.......X.XX
XXX.......XXXXXXXXXXXXXXXXXXXXX....M....X.XX
XXX.XXXXX.XXXXXXXXXXXXXXXXXXXXX.......D.X.XX
XXX.XXXXX#XXXXXX#XXXXXXXXXXXXXX·········..XX
XXX.XXXXXXXXXXXX.XXXXXXXX···············XXXX
XXX...·2···#HHHHHHHHHHHHH······XXXXXXXXXXXXX
XXXXXX·····XXXXXX·XXXXXXX·····.XXXXXXXXXXXXX
XXXXXX·····XXXXXX·XXXXXXX·····.XXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX#XXXXXXX·····.XXXXXXXXXXXXX
XXXXXXXXXXXX·····>······XXXXX..XXXXXXXXXXXXX
XXXXXXXXXXXX············XXX......R.......XXX
XXXXXXXXXXXE··········l·XXX.M....M.....D.XXX
XXXXXXXXXXXX············XXX....M.M.......XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX.........D....XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX.......M......XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX..D........M..XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX..............XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Netz und Ausrüstung beim Start. ~ zeigt einen Faden, s eine Spinne und t die Fackel. Großbuchstaben markieren Spinne oder Fackel auf einem Faden. Die Koordinaten entsprechen der Karte darüber.

```text
············································
············································
············································
············································
············································
············································
············································
············································
············································
······t·····································
············································
············································
·······························~~~~~~~~~····
·······························~~~~~S~~~····
············································
············································
············································
············································
············~~~~~~~~~~~~····················
············~~~~S~~~~~~~····················
············~~~~~~~~~~~~····················
············~~~~~~~~~~~~····················
············································
············································
············································
············································
············································
············································
············································
············································
```

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "WORK",
      "label": "G1",
      "x": 11,
      "y": 14,
      "open": false
    },
    {
      "id": "FOOD",
      "label": "G2",
      "x": 17,
      "y": 17,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "G1",
      "label": "G1",
      "x": 9,
      "y": 12,
      "gates": [
        "WORK"
      ],
      "dispensers": []
    },
    {
      "id": "G2",
      "label": "G2",
      "x": 16,
      "y": 12,
      "gates": [
        "FOOD"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 6 9
walk 9 11
use down
clear 24 14
walk 24 14
walk 29 17
harvest 27 19 14 7
walk 30 14
equip
snap left
walk 30 19
cool
equip
walk 30 13
equip
snap right
walk 30 19
cool
equip
harvest 31 8 9 6
walk 16 13
use up
walk 17 17
equip
snap down
walk 17 16
cool
equip
walk 11 20
```

## 46 – Der Schlüssel im Gespinst

Die Seidenstollen. 48 × 32 Felder, Quote 18, 120 Sekunden, Schwierigkeit 3/3.

G1 hält die Spinne von der goldenen Bahn fern. Lass den Fels auf den Käfer fallen oder öffne G1 und überlasse ihr die Jagd. Auch aus einem verbrannten oder geschlüpften Kokon lässt sich der Sonnenschlüssel bergen. Das Portal führt zur zweiten Arbeitsbühne. Hinter der Sonnentür liegen die große Ader und der Ausgang.

Hinweis: G1 hält die Spinne von der goldenen Bahn fern. Lass den Fels auf den Käfer fallen oder öffne G1 und überlasse ihr die Jagd. Auch aus einem verbrannten oder geschlüpften Kokon lässt sich der Sonnenschlüssel bergen. Das Portal führt zur zweiten Arbeitsbühne. Hinter der Sonnentür liegen die große Ader und der Ausgang.

Geprüfter Durchlauf: 232 Takte / 23.2 Sekunden, 23 Kristallpunkte, 38 Wertungspunkte. Replay: public/replays/46.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXEXX
XXXXXXX.RXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XX
XXXP.......XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XX
XXX.XXXX·X.XXXXXXXXXXXX........·XXXXXXXXXXXXX.XX
XXX.XXX.C...XXXXXXXXXXX.#R.RXXX.XXXXXXXXXXXXX.XX
XXX.XXX.....XXX.................XXXXXXXXXXXXX.XX
XXX.XXX...·.XXX.X.XXXXXXX·.·XXX.XXXXXXXXXXXXX.XX
XXX.XXX.....XXX.X...········#·X······XXXXXXXX.XX
XXX.XXX.....XXX.XXXXXXXXXXXXXX·······XXXXXXXX.XX
XXX.XXXXXXXXXXX.XXXXXXXXXXXXX········XXXXXXXX.XX
XXX.XXXXXXXXXXX.XXXXXXXXXXXXX········XXXXXXXX.XX
XXX.XXXXXXXXXXX.XXXXXXXXXXXXX········XXXXXXXX.XX
XXX.XXXXXXXXXXX.XXXXXXXXXXXXXX.XXXXXXXXXXXXXX.XX
XXX.XXXXXXXXXXX.XXXXXXXXXXXXXX.XXXXXXXXXXXXXX.XX
XXX.XXXXX····XX.XXXXXXXXXXXXXX.XXXXXXXXXXXXXX.XX
XXX.XXXXX····XX.XXXXXXXXXXXXXX.........XXXXXX.XX
XXX.XXXXX·>··XX.XXXXXXXXXXXXXXXXXXXXXX.XXXXXX.XX
XXX.XXXXX····XX.XXXXXXXXXXXXXXXXXXXXXX.XXXXXX.XX
XXX.XXXXXXXXXXX.XXXXXXXXXXXXXXXXX...R...R...X.XX
XXX.XXXXXXXXXXX.XXXXXXXXXXXXXXXXX.D.MM..R...X.XX
XXX.........·..............XXXXXX.......M..MX.XX
XXXXXXXXXXXXXXXXXXX.D....M.XXXXXX.....D.......XX
XXXXXXXXXXXXXXXXXXX...M....XXXXXX.......M...XXXX
XXXXXXXXXXXXXXXXXXX.....D..XXXXXX..M......D.XXXX
XXXXXXXXXXXXXXXXXXX...·....XXXXXX.........·.XXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Netz und Ausrüstung beim Start. ~ zeigt einen Faden, s eine Spinne und t die Fackel. Großbuchstaben markieren Spinne oder Fackel auf einem Faden. Die Koordinaten entsprechen der Karte darüber.

```text
················································
················································
················································
················································
················································
················································
················································
················································
················································
················································
··········t·····································
·····················~~~~~~~·S··················
······························~~~~~~~···········
·····························~~~~~~~~···········
·····························~~~~~~~~···········
·····························~~~~~~~~···········
················································
················································
················································
················································
················································
················································
················································
················································
················································
················································
················································
················································
······················S···················S·····
················································
················································
················································
```

Schlüsselträger:
```json
[
  {
    "id": "sun-46",
    "seal": "sun",
    "x": 20,
    "y": 11,
    "direction": "right"
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "SUN",
      "seal": "sun",
      "x": 38,
      "y": 21
    }
  ],
  "portals": [
    {
      "id": "Aa",
      "pair": "A",
      "x": 12,
      "y": 24
    },
    {
      "id": "Ab",
      "pair": "A",
      "x": 31,
      "y": 7
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "LANE",
      "label": "G1",
      "x": 28,
      "y": 11,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "G1",
      "label": "G1",
      "x": 24,
      "y": 8,
      "gates": [
        "LANE"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 6
strike crystal-crawler right
walk 10 10
walk 30 7
walk 23 7
walk 23 9
walk 24 9
strike sun-46 right
key sun-46
harvest 19 24 8 5
walk 31 10
walk 30 15
walk 38 22
harvest 33 22 11 7
walk 45 4
```

## 47 – Die Feuerinseln

Die Seidenstollen. 52 × 34 Felder, Quote 24, 140 Sekunden, Schwierigkeit 3/3.

Der Ausgang liegt zwischen den Nordinseln. G1 öffnet den westlichen Zugang und trennt die Fäden der Westader. G2 öffnet den östlichen Zugang und trennt die Südinseln vom Nordbrand. G3 schützt auf Wunsch allein das südwestliche Käfernetz. Schalte am Mittelgang und zünde vom freien Rand.

Hinweis: Der Ausgang liegt zwischen den Nordinseln. G1 öffnet den westlichen Zugang und trennt die Fäden der Westader. G2 öffnet den östlichen Zugang und trennt die Südinseln vom Nordbrand. G3 schützt auf Wunsch allein das südwestliche Käfernetz. Schalte am Mittelgang und zünde vom freien Rand.

Geprüfter Durchlauf: 744 Takte / 74.4 Sekunden, 24 Kristallpunkte, 34 Wertungspunkte. Replay: public/replays/47.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXX............·#·E·#··············XXXXXXXXXXXXXXX
XXXXX.M....M.....XXXXXX··············XXXXXXXXXXXXXXX
XXXXX...·......M.XXXXXX············M·XXXXXXXXXXXX.XX
XXXXX...M........XXXXXX··············XXXXXXXXXXXX.XX
XXXXX....··········#·················XXXXXXXXXXXX.XX
XXXXX.........M..XXXXXX>·············XXXXXXXXXXXX.XX
XXXXX........D...XXXXXX···········C··XXXXXXXXXXXX.XX
XXXXX............XXXXXX··············XXXXXXXXXXXX.XX
XXXXXXXXXX.XXXXXXXXXXXX··············XXXXXXXXXXXX.XX
XXXXXXXXXX.XXXXXXXXXXXXXXXXXX·X·XXXXXXXXXXXXXXXXX.XX
XXXXXXXXXX.XXXXXXXXXXXXXXXXXX·X·XXXXXXXXXXXXXXXXX.XX
XXXXXXXXXX.XXXXXXXXXXXXXXXXXX·X·XXXXXXXXXXXXXXXXX.XX
XXXXXXXXXX.XXXXXXXX#XXXXXX#X#·X·XXXXXXXXXXXXXXXXX.XX
XXXP...........................·..................XX
XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXX·XXXXXXXXX.XXXXXXXXXX
XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXX#XXXXXXXXX.XXXXXXXXXX
XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXX·XXXXXXXXX.XXXXXXXXXX
XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXX·XXXXXXXXX.XXXXXXXXXX
XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXX·XXXXXXXXX.XXXXXXXXXX
XXXXXXXX·················XXXXXX·XXXX...R........XXXX
XXXXXXXX·················XXXXXX·XXXX.M.R....M...XXXX
XXXXXXXX··M··············XXXXXX·.......MM....R..XXXX
XXXXXXXX············M····XXXXXX·XXXX.........M..XXXX
XXXXXXXX·····················#·············.....XXXX
XXXXXXXX·····M···········XXXXXXXXXXX..D...·D..M.XXXX
XXXXXXXX····l·········D··XXXXXXXXXXX...M..·.....XXXX
XXXXXXXX·················XXXXXXXXXXX......······XXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Netz und Ausrüstung beim Start. ~ zeigt einen Faden, s eine Spinne und t die Fackel. Großbuchstaben markieren Spinne oder Fackel auf einem Faden. Die Koordinaten entsprechen der Karte darüber.

```text
····················································
····················································
····················································
·······················~~~~~~~~~~~~~~···············
·······················~~~~~~~~~~~~~~···············
········t··············~~~~~~~~~~~~·~···············
·······················~~~~~~~~~~~~~~···············
·········~~~~~~~~~~~~~~~~~~~~~~~~~~~~···············
·······················~~~~~S~~~~~~~~···············
·······················~~~~~~~~~~~~~~···············
·······················~~~~~~~~~~~~~~···············
·······················~~~~~~~~~~~~~~···············
·····························~·~····················
·····························~·~····················
·····························~·~····················
·····························~·~····················
·······························~····················
·······························~····················
·······························~····················
·······························~····················
·······························~····················
·······························~····················
········~~~~~~~~~~~~~~~~~······~····················
········~~~~~~~~~~~~~~~~~······~····················
········~~·~~~~~~~~~~~~~~······~····················
········~~~~~~~~~~~~·~~~~······~····················
········~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~·········
········~~~~~·~~~~~~~~~~~·················~·········
········~~~~~~~~~~~~~~·~~·················~·········
········~~~~~~~~~~~~~~~~~·················~~S~~S····
····················································
····················································
····················································
····················································
```

Schlüsselträger:
```json
[]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "NORTH",
      "label": "G1",
      "x": 19,
      "y": 7,
      "open": true
    },
    {
      "id": "EAST",
      "label": "G2",
      "x": 31,
      "y": 18,
      "open": true
    },
    {
      "id": "SOUTH",
      "label": "G3",
      "x": 29,
      "y": 26,
      "open": true
    },
    {
      "id": "WEST",
      "label": "G1",
      "x": 18,
      "y": 3,
      "open": false
    },
    {
      "id": "EAST-EXIT",
      "label": "G2",
      "x": 22,
      "y": 3,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "G1",
      "label": "G1",
      "x": 19,
      "y": 15,
      "gates": [
        "NORTH",
        "WEST"
      ],
      "dispensers": []
    },
    {
      "id": "G2",
      "label": "G2",
      "x": 26,
      "y": 15,
      "gates": [
        "EAST",
        "EAST-EXIT"
      ],
      "dispensers": []
    },
    {
      "id": "G3",
      "label": "G3",
      "x": 28,
      "y": 15,
      "gates": [
        "SOUTH"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 8 5
harvest 5 3 12 8
walk 19 16
use up
walk 29 16
equip
snap up
walk 27 16
cool
equip
walk 41 22
harvest 36 22 12 8
harvest 23 3 14 9
walk 20 3
```

## 48 – Nachschub für die Spinnen

Die Seidenstollen. 56 × 36 Felder, Quote 25, 115 Sekunden, Schwierigkeit 3/3.

P1 liefert höchstens drei Arbeiter. Stoppe nach dem ersten oder hole während des Bohrens die zwei Diamanten im Westlager. Hinter dem Durchbruch liegt G2. Er schließt den Bohrstollen und öffnet die Rückgabe am Start sowie den äußeren Fördergang. Vom Südabbau führt ein Seitenstich direkt dorthin.

Hinweis: P1 liefert höchstens drei Arbeiter. Stoppe nach dem ersten oder hole während des Bohrens die zwei Diamanten im Westlager. Hinter dem Durchbruch liegt G2. Er schließt den Bohrstollen und öffnet die Rückgabe am Start sowie den äußeren Fördergang. Vom Südabbau führt ein Seitenstich direkt dorthin.

Geprüfter Durchlauf: 487 Takte / 48.7 Sekunden, 33 Kristallpunkte, 33 Wertungspunkte. Replay: public/replays/48.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX............XXXXX
XXXXXEXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.D.......M..XXXXX
XXXP.#.....XXXXXXXXXXXXXXXXXXXXXXXXXXXX............XXXXX
XXX.....XX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX.......D....XXXXX
XXX.XXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX...M........XXXXX
XXX.XXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX..............XXX
XXX.XXXXXX.#XXXXXXXXXXXXXXXXXXXXXXXXXXX......M...D.X.XXX
XXX.XXXXXX.#XX#XXXXXXXXXXXXXXXXX·····..············X.XXX
XXX.XXXXXXXX.#·····.HHHHHHHHHHHH#····XXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXX.X·····XXXXXXXXXXXXX·····XXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXX.X·····XXXXXXXXXXXXX·····XXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXX.XXXXX.XXXXXXXXXXXXX·····XXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXX.XXXXX.XXXXXXXXXXXXXXXXX.#XXXXXXXXXXXXXX.XXX
XXX.XXXXXXXX.XXXXX#XXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXX.XXX
XXX.XXXXXXXX.XXXXX.XXXXXXXXXXXXXXXX.......R........X.XXX
XXX.XXXXXXXX.XXXXX...·········XXXXX.D....MM........X.XXX
XXX.XXXXXXXX.XXXXXXXX·········XXXXX.......M.D......X.XXX
XXX..D.XXXXX.XXXXXXXX·········.HHHH..............M.X.XXX
XXX.XX.XXXXX.XXXXXXXX····>M···XXXXX............R...X.XXX
XXX.XX.XXXXX.XXXXXXXX·M·····l·XXXXX....D.......R...X.XXX
XXX.XX...D.#.XXXXXXXX·········XXXXX...........MM...X.XXX
XXX.XXXXXXXX.XXXXXXXXXXXXXXXXXXXXXX................X.XXX
XXX................XXXXXXXXXXXXXXXX...M.........D....XXX
XXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXX................X.XXX
XXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXX..............·.X.XXX
XXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXX
XXXXXXXXXXXXXXXXXX#..................................XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Netz und Ausrüstung beim Start. ~ zeigt einen Faden, s eine Spinne und t die Fackel. Großbuchstaben markieren Spinne oder Fackel auf einem Faden. Die Koordinaten entsprechen der Karte darüber.

```text
························································
························································
························································
························································
························································
························································
························································
························································
························································
························································
························································
························································
·······································~~~~~~S~~~~~·····
························································
························································
···································t····················
························································
························································
························································
························································
·····················~~~~~~~~~··························
·····················~~S~~~~~~··························
·····················~~~~~~~~~··························
·····················~~~~~·~~~··························
·····················~·~~~~~~~··························
·····················~~~~~~~~S··························
························································
························································
························································
·················································S······
························································
························································
························································
························································
························································
························································
```

Schlüsselträger:
```json
[]
```

```json
{
  "pits": [
    {
      "id": "P1",
      "label": "P1",
      "x": 14,
      "y": 12,
      "direction": "down",
      "delay": 20,
      "interval": 45,
      "maxAlive": 3,
      "active": false,
      "stock": 3
    }
  ]
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "OUT",
      "label": "G3",
      "x": 13,
      "y": 13,
      "open": false
    },
    {
      "id": "RETURN",
      "label": "G2",
      "x": 18,
      "y": 31,
      "open": false
    },
    {
      "id": "FOOD",
      "label": "G1",
      "x": 18,
      "y": 18,
      "open": false
    },
    {
      "id": "CROSSCUT",
      "label": "G2",
      "x": 32,
      "y": 13,
      "open": true
    },
    {
      "id": "DELIVERY",
      "label": "G2",
      "x": 5,
      "y": 7,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "P1",
      "label": "P1",
      "x": 11,
      "y": 12,
      "gates": [],
      "dispensers": [],
      "pits": [
        "P1"
      ]
    },
    {
      "id": "G3",
      "label": "G3",
      "x": 11,
      "y": 11,
      "gates": [
        "OUT"
      ],
      "dispensers": []
    },
    {
      "id": "G2",
      "label": "G2",
      "x": 37,
      "y": 17,
      "gates": [
        "RETURN",
        "CROSSCUT",
        "DELIVERY"
      ],
      "dispensers": []
    },
    {
      "id": "G1",
      "label": "G1",
      "x": 11,
      "y": 25,
      "gates": [
        "FOOD"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 10 12
use right
wait 23
use right
clear 31 13
walk 10 11
use right
walk 35 15
walk 36 17
use right
harvest 35 19 16 11
walk 38 12
equip
snap right
walk 37 12
cool
equip
harvest 39 5 12 8
walk 52 27
walk 18 31
walk 5 6
```

## 49 – Das geteilte Revier

Die Seidenstollen. 60 × 38 Felder, Quote 29, 165 Sekunden, Schwierigkeit 3/3.

Die Sonnentür erschließt das zweite Revier. Für die Quote brauchst du auch Spinnenrubine. An der Mondwache hast du zwei Möglichkeiten. Wirf den Fels ab oder öffne F2 von der Nische aus und lass die Spinne an die goldene Wache. Während der Kokon reift, kannst du im Norden sammeln. Die Fackel hilft bei der Rückkehr zur Schlüsselbahn.

Hinweis: Die Sonnentür erschließt das zweite Revier. Für die Quote brauchst du auch Spinnenrubine. An der Mondwache hast du zwei Möglichkeiten. Wirf den Fels ab oder öffne F2 von der Nische aus und lass die Spinne an die goldene Wache. Während der Kokon reift, kannst du im Norden sammeln. Die Fackel hilft bei der Rückkehr zur Schlüsselbahn.

Geprüfter Durchlauf: 556 Takte / 55.6 Sekunden, 29 Kristallpunkte, 49 Wertungspunkte. Replay: public/replays/49.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX....XX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXEXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.X.XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.......R.......C..X.XXX
XXXXXXXXXXXXXXXXXXXXXX#XRXXXXXXXXXXXX.M.....M.........XX.XXX
XXXXXXXXXXXXX............XX·.....XXXX.......R......M..XX.XXX
XXXXXXXXXXXXX.XXXXXXXXXX·.XXXXXX.XXXX....M..M.........XX.XXX
XXXXXXXXXXXXX.XXXXX········#··XX.XXXX..........M......XX.XXX
XXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXX.XXXX..D.................XXX
XXXXX......XX.XXXXXXXXXXXXXXXXXX.XXX.··>·········D····XXXXXX
XXXXX.M....XX.XXXXXXXXXXXXXXXXXX.XXX.·················XXXXXX
XXXXX....·.XX.XXXXXXXXXXXXXXXXXX.XXX..XXXXXXXXXXXXXXXXXXXXXX
XXXXX...M..XX.XXXXXXXXXXXXXXXXXX.XXX.·X#XXXXXXXXXXXXXXXXXXXX
XXXXX......XX.XXXXXXXXXXXXXXXXXX........#.....XXXXXXXXXXXXXX
XXXXXXXX.XXXX.XXXXXXXXXXXXXXXXXX.XXXXXXXXXXXX.XXXXXXXXXXXXXX
XXXXXXXX.XXXX.XXXXXXXXXXXXXXXXXX.XXXXXXXXXXXX.XXXX....·XXXXX
XXXP..........XXXXXXXXXXXXXXXXXX.XXXXXXXXXXXX.XXX#.RXXXX···X
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXX.......XXXX···X
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXX.XXX·XXXX#XXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXX···········XXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXX......R......X.XXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXX......R....D.X.XXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXX.M....M......X.XXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXX.......M.....X.XXX
XXX.XXXXXXXXXXXXXXXXX·XXXXXXXXXX.XXXXXXXXX.............X.XXX
XXX.XXXXXXXXXXXXXXXXX.XXXXXXXXXX.XXXXXXXXX.............X.XXX
XXX.XXXXXXXXXXXXXXXXX.XXXXXXXXXX.XXXXXXXXX....M........X.XXX
XXX.XXXX.XXXXXXXXXXXX.XXXXXXXXXX.XXXXXXXXX.·........M..X.XXX
XXX...................XXX........XXXXXXXXX..D.........·X.XXX
XXXXXXXX#XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX..·..........X.XXX
XXXXXXXX.................................................XXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Netz und Ausrüstung beim Start. ~ zeigt einen Faden, s eine Spinne und t die Fackel. Großbuchstaben markieren Spinne oder Fackel auf einem Faden. Die Koordinaten entsprechen der Karte darüber.

```text
····························································
····························································
····························································
····························································
····························································
····························································
····························································
····························································
····························································
····························································
····················~~~~~~~·S~······························
····························································
·····································~~~~~~~~~~~~·~~~~······
·····································~~~~~~~~~~~~~S~~~······
·········t··················································
····························································
····························································
····························································
····························································
························································~~~·
························································~S~·
····························································
···············································~~~~~~~~~~···
····························································
····························································
····························································
····························································
····························································
····························································
····························································
···········································~················
······················································~·····
············································S···············
····························································
····························································
····························································
····························································
····························································
```

Schlüsselträger:
```json
[
  {
    "id": "sun-49",
    "seal": "sun",
    "x": 19,
    "y": 10,
    "direction": "right"
  },
  {
    "id": "moon-49",
    "seal": "moon",
    "x": 46,
    "y": 22,
    "direction": "right"
  }
]
```

```json
{
  "pits": []
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "SUN",
      "seal": "sun",
      "x": 34,
      "y": 16
    },
    {
      "id": "MOON",
      "seal": "moon",
      "x": 57,
      "y": 3
    }
  ],
  "portals": [
    {
      "id": "Aa",
      "pair": "A",
      "x": 21,
      "y": 27
    },
    {
      "id": "Ab",
      "pair": "A",
      "x": 27,
      "y": 8
    },
    {
      "id": "Ba",
      "pair": "B",
      "x": 37,
      "y": 15
    },
    {
      "id": "Bb",
      "pair": "B",
      "x": 54,
      "y": 18
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "RETURN",
      "label": "G1",
      "x": 8,
      "y": 32,
      "open": false
    },
    {
      "id": "FOOD",
      "label": "F",
      "x": 27,
      "y": 10,
      "open": false
    },
    {
      "id": "BRIDGE",
      "label": "G1",
      "x": 40,
      "y": 16,
      "open": true
    },
    {
      "id": "NURSERY",
      "label": "F2",
      "x": 56,
      "y": 21,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "F",
      "label": "F",
      "x": 22,
      "y": 7,
      "gates": [
        "FOOD"
      ],
      "dispensers": []
    },
    {
      "id": "G1",
      "label": "G1",
      "x": 39,
      "y": 15,
      "gates": [
        "BRIDGE",
        "RETURN"
      ],
      "dispensers": []
    },
    {
      "id": "F2",
      "label": "F2",
      "x": 49,
      "y": 19,
      "gates": [
        "NURSERY"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 9 14
harvest 5 12 6 5
walk 23 8
strike sun-49 right
key sun-49
walk 22 8
use up
walk 25 9
equip
snap down
walk 23 8
cool
equip
harvest 19 10 11 1
walk 39 16
use up
walk 36 12
equip
snap right
walk 35 16
cool
equip
walk 37 6
walk 50 6
walk 50 11
equip
snap down
walk 50 8
cool
equip
harvest 37 6 17 8
walk 50 20
strike moon-49 right
key moon-49
harvest 42 23 13 10
walk 57 4
```

## 50 – Das Herz der Seidenstollen

Die Seidenstollen. 64 × 40 Felder, Quote 32, 185 Sekunden, Schwierigkeit 3/3.

G1 lässt den ersten Arbeiter bohren. Du kannst auch P1 im Süden einsetzen. Dort öffnet G2 deinen Nachstieg und das Spinnengehege zugleich. Hinter der Sonnenwache liegt die Hauptader. B führt heim zur Mondtür, doch ein Fels versperrt den einzigen Zugang. Hol seinen grünen Stützkristall von rechts, früh oder erst mit dem Mondschlüssel. Schieb den gefallenen Fels nach links in die Nische und steig zu B auf.

Hinweis: G1 lässt den ersten Arbeiter bohren. Du kannst auch P1 im Süden einsetzen. Dort öffnet G2 deinen Nachstieg und das Spinnengehege zugleich. Hinter der Sonnenwache liegt die Hauptader. B führt heim zur Mondtür, doch ein Fels versperrt den einzigen Zugang. Hol seinen grünen Stützkristall von rechts, früh oder erst mit dem Mondschlüssel. Schieb den gefallenen Fels nach links in die Nische und steig zu B auf.

Geprüfter Durchlauf: 578 Takte / 57.8 Sekunden, 35 Kristallpunkte, 55 Wertungspunkte. Replay: public/replays/50.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXEXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXX·.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX...........XXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXXXXXXX.XXXXXXXXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX#X.XRXXXXXXX.XXXXXXXXXXX
XXX.XXXXXXXX#.XXXXXXXXXXXXXXXXXXXXX..........XXXXXXX.XXXXXXXXXXX
XXX.XXXXXXXXX.XXXXXXXXXXXXXXXXXXXXX.XXXXXXXX·XXXXXXX.XXXXXXXXXXX
XXX.XXXXXXXXX.XXXXXXXXXXXXXXXXXXXXX.XXX·······#··....XXXXXXXXXXX
XXX.XXXXXXXXX.XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXX..XXXXXXXXXXX
XXX.XXXXXXXXX.XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXX.XXXXXXXXXXXX
XXX.XXXXXXXXX.XXXXXXXXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX...........XXXXXXXXXXXXXXXXXXXXX.XXXXX.....R.......R....XXXXX
XXXP..XXXXXXX.XXXXXXXXXXX.·····XXXX.XXXXX.M...R.M.....M....XXXXX
XXX.XX·2·····#HHHHHHHHHHHH···M·XXXX.XXXXX.....M...D...RM...XXXXX
XXX.XX·······XXXXXXXXXXXXX····......XXXXX....M...R....M....XXXXX
XXX.XX·······XXXXXXXXXXXXX·M··......XXXXX........M......D..XXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXX·····XXX#.XXXXX..D.......M.......XXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXX.XXXX#XXXXX..................XXXXX
XXX.XXXXXXXXXXXXXXXXXXXXXXXXXX.XXXX.XXXXX......M.....D...M.XXXXX
XXX.XXXXXXXX#..#XXXXXXXXXXXXXX.XXXXXXXXXX.....D..........l.XXXXX
XXX.XXXXXXXXX.#·······XXXXXXXX.XXXX·X···X..CM.........M...DXXXXX
XXX.XXXXXXXXX.XXXX#XXHHH#HHHHHHHHXXRX···.......>.........·.XXXXX
XXX.XXXXXXXXX.X······XXXXXXXXX.XXX·M·M··XXXXXXXXXXXXXXXXXXXXRXXX
XXX.XXXXXXXXX.X······XXXXXXXXX.XXXXX····XXXXX................XXX
XXX.XXXXXXXXX.XXXXXXXXXXXXXXXX................XXXXXXXXXXXXXX·XXX
XXX...........#XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX·················XX
XXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXX
XXXXXXXX#XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.XXXX
XXXXXXXX....................................................XXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Netz und Ausrüstung beim Start. ~ zeigt einen Faden, s eine Spinne und t die Fackel. Großbuchstaben markieren Spinne oder Fackel auf einem Faden. Die Koordinaten entsprechen der Karte darüber.

```text
································································
································································
································································
································································
································································
································································
································································
································································
································································
································································
································································
································································
································································
································································
········································~~~~~~·S~···············
································································
································································
································································
································································
································································
································································
································································
····························t···································
··························~S~~~·································
································································
································································
·························································~······
···············~~~~~~···········································
·························································S······
···············~~~S~~···········································
···············~~~~~~···········································
································································
··············································~~~~~~~~S~~~~~~~··
································································
································································
································································
································································
································································
································································
································································
```

Schlüsselträger:
```json
[
  {
    "id": "sun-50",
    "seal": "sun",
    "x": 39,
    "y": 14,
    "direction": "right"
  },
  {
    "id": "moon-50",
    "seal": "moon",
    "x": 45,
    "y": 32,
    "direction": "right"
  }
]
```

```json
{
  "pits": [
    {
      "id": "P1",
      "label": "P1",
      "x": 15,
      "y": 26,
      "direction": "down",
      "delay": 25,
      "interval": 110,
      "maxAlive": 3,
      "active": false,
      "stock": 3
    }
  ]
}
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "SUN",
      "seal": "sun",
      "x": 41,
      "y": 28
    },
    {
      "id": "MOON",
      "seal": "moon",
      "x": 6,
      "y": 5
    }
  ],
  "portals": [
    {
      "id": "Aa",
      "pair": "A",
      "x": 28,
      "y": 19
    },
    {
      "id": "Ab",
      "pair": "A",
      "x": 38,
      "y": 30
    },
    {
      "id": "Ba",
      "pair": "B",
      "x": 35,
      "y": 27
    },
    {
      "id": "Bb",
      "pair": "B",
      "x": 5,
      "y": 5
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "WORK",
      "label": "G1",
      "x": 13,
      "y": 20,
      "open": false
    },
    {
      "id": "FOOD",
      "label": "G2",
      "x": 18,
      "y": 28,
      "open": false
    },
    {
      "id": "SUN-FOOD",
      "label": "F",
      "x": 46,
      "y": 14,
      "open": false
    },
    {
      "id": "PIT-CUT",
      "label": "G3",
      "x": 24,
      "y": 28,
      "open": true
    },
    {
      "id": "BRIDGE",
      "label": "G3",
      "x": 35,
      "y": 24,
      "open": true
    },
    {
      "id": "RETURN",
      "label": "G3",
      "x": 8,
      "y": 34,
      "open": false
    },
    {
      "id": "PIT-ENTRY",
      "label": "G2",
      "x": 14,
      "y": 27,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "G1",
      "label": "G1",
      "x": 12,
      "y": 12,
      "gates": [
        "WORK"
      ],
      "dispensers": []
    },
    {
      "id": "G2",
      "label": "G2",
      "x": 12,
      "y": 26,
      "gates": [
        "FOOD",
        "PIT-ENTRY"
      ],
      "dispensers": []
    },
    {
      "id": "P1",
      "label": "P1",
      "x": 14,
      "y": 32,
      "gates": [],
      "dispensers": [],
      "pits": [
        "P1"
      ]
    },
    {
      "id": "F",
      "label": "F",
      "x": 40,
      "y": 11,
      "gates": [
        "SUN-FOOD"
      ],
      "dispensers": []
    },
    {
      "id": "G3",
      "label": "G3",
      "x": 34,
      "y": 23,
      "gates": [
        "BRIDGE",
        "PIT-CUT",
        "RETURN"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 13 12
use left
clear 25 20
walk 25 20
walk 25 19
walk 26 19
walk 28 22
walk 43 12
strike sun-50 right
key sun-50
walk 35 23
use left
walk 30 21
equip
snap up
walk 32 21
cool
equip
walk 38 29
walk 51 18
harvest 41 18 18 11
walk 42 28
equip
move left
snap left
move right
cool
equip
walk 45 31
equip
snap down
walk 43 31
cool
equip
key moon-50
walk 36 29
snap left
wait 1
move left
walk 6 4
```

## 51 – Der Säureschlund

Zwei Steine, zwei Aufgaben. 17 × 11 Felder, Quote 6, 300 Sekunden, Schwierigkeit 1/3.

Schieb den ersten Stein über die Säure. Beim zweiten liegt ein Diamant auf. Hole ihn von der rechten Seitenstufe aus, bevor du den Stein vom Ausgang schiebst. Die drei Smaragde im unteren Gang kannst du zuerst oder auf dem Rückweg nehmen.

Hinweis: Schieb den ersten Stein über die Säure. Beim zweiten liegt ein Diamant auf. Hole ihn von der rechten Seitenstufe aus, bevor du den Stein vom Ausgang schiebst. Die drei Smaragde im unteren Gang kannst du zuerst oder auf dem Rückweg nehmen.

Geprüfter Durchlauf: 66 Takte / 6.6 Sekunden, 6 Kristallpunkte, 6 Wertungspunkte. Replay: public/replays/51.json.

```text
XXXXXXXXXXXXXXXXX
X###############X
X###############X
X######.......##X
X######.#####.##X
X######.##.D..##X
X######.##·R!###X
X#P·R·..###E####X
X####!.#########X
X#####.M.MM#####X
XXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 3 7
move right
wait 1
walk 12 5
snap left
harvest 6 9 5 1
walk 10 6
move right
walk 11 7
```

## 52 – Unter der Wasserlinie

Der Stein bestimmt den Rückweg. 21 × 17 Felder, Quote 5, 600 Sekunden, Schwierigkeit 2/3.

S öffnet die Falltür direkt unter dem Stein. Schieb ihn vorher vom trockenen Steg in einen Seitenschacht. Seine Landestelle sperrt den dortigen Zugang. Hole beide Uferfunde und untersuche den freien Schacht. Der äußere Treppenschacht führt zum unteren Rückstollen.

Hinweis: S öffnet die Falltür direkt unter dem Stein. Schieb ihn vorher vom trockenen Steg in einen Seitenschacht. Seine Landestelle sperrt den dortigen Zugang. Hole beide Uferfunde und untersuche den freien Schacht. Der äußere Treppenschacht führt zum unteren Rückstollen.

Geprüfter Durchlauf: 124 Takte / 12.4 Sekunden, 5 Kristallpunkte, 5 Wertungspunkte. Replay: public/replays/52.json.

```text
XXXXXXXXXXXXXXXXXXXXX
X###................X
X###.#########.####.X
X#MP.····R····.·M##.X
X####~#######~#####.X
X####~:::::::~#####.X
X####~:::::::~#####.X
X####~:::::::~#####.X
X#~R~~:::::::~..M##.X
X#!.##:::::::##.###.X
X##D##:::::::#M..M#.X
X#####:::::::######.X
X##.·········E#####.X
X##.###############.X
X##.................X
X###################X
XXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [
    {
      "id": "floor0",
      "label": "S",
      "x": 6,
      "y": 4,
      "open": false
    },
    {
      "id": "floor1",
      "label": "S",
      "x": 7,
      "y": 4,
      "open": false
    },
    {
      "id": "floor2",
      "label": "S",
      "x": 8,
      "y": 4,
      "open": false
    },
    {
      "id": "floor3",
      "label": "S",
      "x": 9,
      "y": 4,
      "open": false
    },
    {
      "id": "floor4",
      "label": "S",
      "x": 10,
      "y": 4,
      "open": false
    },
    {
      "id": "floor5",
      "label": "S",
      "x": 11,
      "y": 4,
      "open": false
    },
    {
      "id": "floor6",
      "label": "S",
      "x": 12,
      "y": 4,
      "open": false
    }
  ],
  "dispensers": [],
  "levers": [
    {
      "id": "sluice",
      "label": "S",
      "x": 9,
      "y": 2,
      "gates": [
        "floor0",
        "floor1",
        "floor2",
        "floor3",
        "floor4",
        "floor5",
        "floor6"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 10 3
move left
move left
move left
move left
walk 9 3
use up
walk 2 3
walk 16 3
harvest 14 8 4 3
walk 13 12
```

## 53 – Wenn der Sand nachgibt

Zwei Sanduhren über einem Quergang. 21 × 14 Felder, Quote 14, 600 Sekunden, Schwierigkeit 2/3.

Unter beiden Sandstreifen liegt der einzige Quergang. Grabe seitlich eine Fangbucht unter der Kreuzung, bevor du den jeweiligen Fels hineinschiebst. Jeder Sandabschnitt hält den Fels fünf Takte. Folge früh dem Quergang oder arbeite zuerst oben und kreuze nach dem Aufprall. Unter beiden Fangbuchten liegt eine weitere Ader. Öffne ihre Klappen W und O in den jeweiligen Hochadern. Schieb gelandete Steine von außen in die Seitennischen.

Hinweis: Unter beiden Sandstreifen liegt der einzige Quergang. Grabe seitlich eine Fangbucht unter der Kreuzung, bevor du den jeweiligen Fels hineinschiebst. Jeder Sandabschnitt hält den Fels fünf Takte. Folge früh dem Quergang oder arbeite zuerst oben und kreuze nach dem Aufprall. Unter beiden Fangbuchten liegt eine weitere Ader. Öffne ihre Klappen W und O in den jeweiligen Hochadern. Schieb gelandete Steine von außen in die Seitennischen.

Geprüfter Durchlauf: 138 Takte / 13.8 Sekunden, 14 Kristallpunkte, 14 Wertungspunkte. Replay: public/replays/53.json.

```text
XXXXXXXXXXXXXXXXXXXXX
X###################X
X###D.M.############X
X######.######.M..D#X
X##·.··R:#####.#####X
X###.###:####:R···##X
X###.###:####:###.##X
X###.###:####:###.##X
X###P###·####·###.##X
X##E·····.·······.##X
X######·.·##·.·#####X
X#######.####.######X
X#####D#.####.#.D###X
XXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "westSeam",
      "label": "W",
      "x": 7,
      "y": 12,
      "open": false
    },
    {
      "id": "eastSeam",
      "label": "O",
      "x": 14,
      "y": 12,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "westLatch",
      "label": "W",
      "x": 5,
      "y": 1,
      "gates": [
        "westSeam"
      ],
      "dispensers": []
    },
    {
      "id": "eastLatch",
      "label": "O",
      "x": 16,
      "y": 2,
      "gates": [
        "eastSeam"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 10
snap right
walk 6 4
move right
walk 10 9
walk 14 10
snap left
walk 15 5
move left
walk 16 3
use up
harvest 14 3 5 1
walk 14 9
until 13 10 rock
walk 14 10
move left
harvest 13 12 4 1
walk 5 2
use up
harvest 4 2 4 1
walk 7 10
move right
harvest 6 12 3 1
walk 3 9
```

## 54 – Zwei Wege zur Ausbeute

Ein Amboss für zwei Erzladungen. 34 × 18 Felder, Quote 5, 600 Sekunden, Schwierigkeit 3/3.

Schiebe den einzigen Stützstein vom Steg in den westlichen oder östlichen Sandschacht. S senkt den Westsee und löst seine Ladung. L löst den Ostdiamanten. Nur über dem Stützstein rollt Erz seitlich ins Fangfach. F öffnet die Fächer und spült die senkrechten Schächte aus. Im Westen liegen zwei Reserven. Im Osten stützt der vordere Smaragd den Fels vor der hinteren Ader. Hacke seine Erdscholle von der Seite weg und fange ihn, bevor der Fels nachkommt. Kehre auf die obere Strecke zurück und baue die hintere Ader über der Säure ab.

Hinweis: Schiebe den einzigen Stützstein vom Steg in den westlichen oder östlichen Sandschacht. S senkt den Westsee und löst seine Ladung. L löst den Ostdiamanten. Nur über dem Stützstein rollt Erz seitlich ins Fangfach. F öffnet die Fächer und spült die senkrechten Schächte aus. Im Westen liegen zwei Reserven. Im Osten stützt der vordere Smaragd den Fels vor der hinteren Ader. Hacke seine Erdscholle von der Seite weg und fange ihn, bevor der Fels nachkommt. Kehre auf die obere Strecke zurück und baue die hintere Ader über der Säure ab.

Geprüfter Durchlauf: 130 Takte / 13.0 Sekunden, 5 Kristallpunkte, 5 Wertungspunkte. Replay: public/replays/54.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X..................##############X
X.#.#.############.##############X
X.#.·.·····.R·····.·.E###########X
X.#~###:###.####:###.############X
X.#~###·###P####·###.############X
X.#~M##·D######D·###.....#####M##X
X.#~###·########·###.###.·R....##X
X##~###··######··###.###.#M###!##X
X##~###·R######R·###.###.·.######X
X##~##·##########·##.#####!######X
X##~##··########··##.############X
X##..#·##########·.#.############X
X##~###!########!.··#############X
X#...M###########!###############X
X################################X
X################################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "westFeed",
      "label": "S",
      "x": 8,
      "y": 7,
      "open": false
    },
    {
      "id": "eastFeed",
      "label": "L",
      "x": 15,
      "y": 7,
      "open": false
    },
    {
      "id": "westScreen",
      "label": "F",
      "x": 7,
      "y": 10,
      "open": true
    },
    {
      "id": "eastScreen",
      "label": "F",
      "x": 16,
      "y": 10,
      "open": true
    },
    {
      "id": "westFloor",
      "label": "F",
      "x": 7,
      "y": 12,
      "open": false
    },
    {
      "id": "eastFloor",
      "label": "F",
      "x": 16,
      "y": 12,
      "open": false
    },
    {
      "id": "westHatch",
      "label": "F",
      "x": 5,
      "y": 12,
      "open": false
    },
    {
      "id": "eastHatch",
      "label": "F",
      "x": 19,
      "y": 12,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "load",
      "label": "L",
      "x": 19,
      "y": 5,
      "gates": [
        "eastFeed"
      ],
      "dispensers": []
    },
    {
      "id": "flush",
      "label": "F",
      "x": 19,
      "y": 10,
      "gates": [
        "westFloor",
        "eastFloor",
        "westHatch",
        "eastHatch",
        "westScreen",
        "eastScreen"
      ],
      "dispensers": []
    },
    {
      "id": "westFlush",
      "label": "F",
      "x": 4,
      "y": 10,
      "gates": [
        "westFloor",
        "eastFloor",
        "westHatch",
        "eastHatch",
        "westScreen",
        "eastScreen"
      ],
      "dispensers": []
    },
    {
      "id": "lake",
      "label": "S",
      "x": 2,
      "y": 7,
      "gates": [
        "westFeed"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 13 3
move left
move left
move left
move left
move left
walk 1 7
use right
walk 3 3
clear 3 6
harvest 4 6 1 1
clear 3 10
walk 3 10
use right
clear 3 13
harvest 5 14 1 1
walk 5 12
snap right
walk 21 3
```

## 55 – Die Handsortierung

Zwei Ladungen, ein Fangboden. 22 × 30 Felder, Quote 10, 600 Sekunden, Schwierigkeit 3/3.

Schließe F, bevor K die untere Ladung vor das rechte Fenster schickt. Hinter den Steinen kommt Geröll. Stelle K zurück und schiebe es von links bis in den Sand oder öffne F zum Ablassen. Halte den Stand vor Z frei. W: verschließe die linke Wassertasche. O: grabe den Erdfuß unter dem Amboss seitlich frei und schiebe ihn in den gefluteten Sitz. Beide Adern brauchen ihren Hebel. Der erste öffnet die Hochbrücke zum anderen Bedienstand, der zweite schließt sie. Der mittlere Amboss rollt zuerst nach links: Schiebe den losen Fels in die blinde Wassertasche. Z gibt die Diamanten frei und wechselt das Entnahmefenster. Öffne K erneut und räume beide Diamanten vom unteren Westzugang aus ab.

Hinweis: Schließe F, bevor K die untere Ladung vor das rechte Fenster schickt. Hinter den Steinen kommt Geröll. Stelle K zurück und schiebe es von links bis in den Sand oder öffne F zum Ablassen. Halte den Stand vor Z frei. W: verschließe die linke Wassertasche. O: grabe den Erdfuß unter dem Amboss seitlich frei und schiebe ihn in den gefluteten Sitz. Beide Adern brauchen ihren Hebel. Der erste öffnet die Hochbrücke zum anderen Bedienstand, der zweite schließt sie. Der mittlere Amboss rollt zuerst nach links: Schiebe den losen Fels in die blinde Wassertasche. Z gibt die Diamanten frei und wechselt das Entnahmefenster. Öffne K erneut und räume beide Diamanten vom unteren Westzugang aus ab.

Geprüfter Durchlauf: 184 Takte / 18.4 Sekunden, 10 Kristallpunkte, 10 Wertungspunkte. Replay: public/replays/55.json.

```text
XXXXXXXXXXXXXXXXXXXXXX
X#.......#.......####X
X#.#############.####X
X#.##D#######D#R.####X
X#.############..####X
X#.#···#####··#·.####X
X#·R~R··###··~···####X
X#.###R··#··R###.####X
X#.####R···R####.####X
X#.#####R·R#####.####X
X#.######·######.####X
X#.######·######.####X
X#.######·######.####X
X#.#############.####X
X#.######··#####.####X
X#.#####···#####.####X
X#.###·R~R·#####.####X
X#.###.###·#####.####X
X#.###.###R#####.####X
X#.....###D#####.####X
X#####.###M####..####X
X#####....#####.#####X
X#####.###~####.#####X
X#####.##··#···.#####X
X#####.#####:##.#####X
X#####.##.!#!##.#####X
X#####.##.#####.#####X
X####E.......P...####X
X####################X
XXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "westFeed",
      "label": "W",
      "x": 5,
      "y": 4,
      "open": false
    },
    {
      "id": "eastFeed",
      "label": "O",
      "x": 13,
      "y": 4,
      "open": false
    },
    {
      "id": "bridge",
      "label": "W/O",
      "x": 9,
      "y": 1,
      "open": false
    },
    {
      "id": "feed",
      "label": "Z",
      "x": 9,
      "y": 13,
      "open": false
    },
    {
      "id": "east",
      "label": "Z",
      "x": 11,
      "y": 23,
      "open": true
    },
    {
      "id": "westLower",
      "label": "Z",
      "x": 9,
      "y": 24,
      "open": false
    },
    {
      "id": "floor",
      "label": "F",
      "x": 10,
      "y": 24,
      "open": true
    },
    {
      "id": "lower",
      "label": "K",
      "x": 10,
      "y": 21,
      "open": false
    },
    {
      "id": "westDoor",
      "label": "K",
      "x": 9,
      "y": 22,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "W",
      "label": "W",
      "x": 3,
      "y": 5,
      "gates": [
        "westFeed",
        "bridge"
      ],
      "dispensers": []
    },
    {
      "id": "O",
      "label": "O",
      "x": 17,
      "y": 6,
      "gates": [
        "eastFeed",
        "bridge"
      ],
      "dispensers": []
    },
    {
      "id": "Z",
      "label": "Z",
      "x": 8,
      "y": 23,
      "gates": [
        "feed",
        "east",
        "westLower"
      ],
      "dispensers": []
    },
    {
      "id": "F",
      "label": "F",
      "x": 14,
      "y": 26,
      "gates": [
        "floor"
      ],
      "dispensers": []
    },
    {
      "id": "K",
      "label": "K",
      "x": 16,
      "y": 23,
      "gates": [
        "lower",
        "westDoor"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 14 27
use up
walk 15 23
use right
walk 11 23
until 10 23 emerald
snap left
until 10 23 diamond
snap left
walk 15 23
use right
walk 9 23
move right
move right
walk 6 16
move right
walk 2 6
move right
use up
walk 16 4
snap left
walk 16 6
wait 1
move left
move left
walk 16 6
use right
walk 9 23
use left
walk 15 23
use right
walk 9 23
until 10 23 diamond
snap right
until 10 23 diamond
snap right
walk 5 27
```

## 56 – Die Wache am anderen Ufer

Zwei Arme für eine Wache. 26 × 14 Felder, Quote 6, 600 Sekunden, Schwierigkeit 3/3.

Öffne unter der westlichen Luke die Erdtür zum Seitenarm. Schließe H über dem Arm. Sobald die Wache hineingelaufen ist, schließe G hinter ihr. S legt den Weg zur Erzbank frei. Bei offenem G grabe bis in die Südnische. N öffnet den Hauptgang und schließt den Rückweg hinter dir. Nach einer Westpassage kommst du zum Stein unter dem östlichen Gleisende. Der zweite sitzt über der Erdstütze in der Nordnische. Dort kannst du die Wache nach Osten passieren lassen. Öffne N auf dem Heimweg.

Hinweis: Öffne unter der westlichen Luke die Erdtür zum Seitenarm. Schließe H über dem Arm. Sobald die Wache hineingelaufen ist, schließe G hinter ihr. S legt den Weg zur Erzbank frei. Bei offenem G grabe bis in die Südnische. N öffnet den Hauptgang und schließt den Rückweg hinter dir. Nach einer Westpassage kommst du zum Stein unter dem östlichen Gleisende. Der zweite sitzt über der Erdstütze in der Nordnische. Dort kannst du die Wache nach Osten passieren lassen. Öffne N auf dem Heimweg.

Geprüfter Durchlauf: 120 Takte / 12.0 Sekunden, 6 Kristallpunkte, 6 Wertungspunkte. Replay: public/replays/56.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXX
X########################X
X####E###################X
X.....P......####D#######X
X.######.########.#######X
X.###############.#######X
X.#·····.#···<~#·······##X
X.########...#########D##X
X.#######################X
X.........~##############X
X########################X
X########################X
X########################X
XXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "west",
      "label": "G",
      "x": 9,
      "y": 6,
      "open": true
    },
    {
      "id": "cap",
      "label": "H",
      "x": 8,
      "y": 5,
      "open": true
    },
    {
      "id": "shelter",
      "label": "N",
      "x": 10,
      "y": 8,
      "open": true
    },
    {
      "id": "transit",
      "label": "G/N",
      "x": 15,
      "y": 6,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "G",
      "label": "G",
      "x": 6,
      "y": 4,
      "gates": [
        "west",
        "transit"
      ],
      "dispensers": []
    },
    {
      "id": "H",
      "label": "H",
      "x": 9,
      "y": 4,
      "gates": [
        "cap"
      ],
      "dispensers": []
    },
    {
      "id": "N",
      "label": "N",
      "x": 12,
      "y": 8,
      "gates": [
        "shelter",
        "transit"
      ],
      "dispensers": []
    },
    {
      "id": "S",
      "label": "S",
      "x": 11,
      "y": 4,
      "gates": [],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 8 5
snap down
walk 8 4
use right
walk 6 3
until 5 6 beetle
use down
walk 11 3
use down
clear 10 9
walk 22 6
snap down
walk 17 5
snap up
snap up
walk 5 2
```

## 57 – Ein Stein zu früh

Zwei Schächte über einer Patrouille. 25 × 15 Felder, Quote 3, 600 Sekunden, Schwierigkeit 3/3.

Links steht der Fels direkt vor dem kurzen Sandschacht. Schließe erst F über der Säure. Rechts trägt Sand den Diamanten ohne Vorbereitung. Der Ersatzfels steht weiter zurück und sickert durch mehr Sand. Schiebe links, sobald der Käfer unter dem einzelnen Stahlblock nach Westen läuft. Schiebe rechts, wenn er den langen Auslass ostwärts passiert. Nach einem Fehlschuss kannst du über die obere Galerie die Gegenseite erreichen.

Hinweis: Links steht der Fels direkt vor dem kurzen Sandschacht. Schließe erst F über der Säure. Rechts trägt Sand den Diamanten ohne Vorbereitung. Der Ersatzfels steht weiter zurück und sickert durch mehr Sand. Schiebe links, sobald der Käfer unter dem einzelnen Stahlblock nach Westen läuft. Schiebe rechts, wenn er den langen Auslass ostwärts passiert. Nach einem Fehlschuss kannst du über die obere Galerie die Gegenseite erreichen.

Geprüfter Durchlauf: 92 Takte / 9.2 Sekunden, 3 Kristallpunkte, 13 Wertungspunkte. Replay: public/replays/57.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXX
X#######################X
X##...................##X
X##.####.########:·R·.##X
X##.####.########:###...X
X##·P····R:######:###.#.X
X##.######:######:###.#.X
X#..######:####X#:#####.X
X#.###C···············#.X
X#..######~######~#####.X
X##.......·######·....#.X
X##..############:###...X
X##E.#####!##########.##X
X##...................##X
XXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "catch",
      "label": "F",
      "x": 10,
      "y": 11,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "F",
      "label": "F",
      "x": 7,
      "y": 11,
      "gates": [
        "catch"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 10
use down
walk 8 5
until 16 8 crystal-crawler
until 15 8 crystal-crawler
move right
walk 9 10
until 10 10 diamond
snap right
walk 3 12
```

## 58 – Das verschüttete Portal

Zwei Schiebeseiten an einem Landepunkt.. 41 × 21 Felder, Quote 14, 600 Sekunden, Schwierigkeit 3/3.

Der grüne Tragstein hält den Fels über A. Reise zuerst durch A und öffne mit dem Sonnenschlüssel des eingeklemmten Käfers den oberen Stollen. Räume dort die Felsgrube, bevor du den Tragstein der Krone abbaust, und schalte H1 von Osten. Im unteren Stollen liegen stattdessen eine geflutete Tasche und ein Zwillingsfund auf einer Erdstütze. Ein Sonnenschlüssel reicht für einen Stollen. Kehre zurück, löse den Tragstein und birg den nachrutschenden Diamanten. Betätige R1 in der frei werdenden Nische. Der untere Gang führt hinter den verschütteten Landepunkt. Fällt der Fels zu früh, schiebe im oberen Stollen den zweiten Fels über den Sumpf. Unter der freigewordenen Kurve erreichst du die andere Seite von H1.

Hinweis: Der grüne Tragstein hält den Fels über A. Reise zuerst durch A und öffne mit dem Sonnenschlüssel des eingeklemmten Käfers den oberen Stollen. Räume dort die Felsgrube, bevor du den Tragstein der Krone abbaust, und schalte H1 von Osten. Im unteren Stollen liegen stattdessen eine geflutete Tasche und ein Zwillingsfund auf einer Erdstütze. Ein Sonnenschlüssel reicht für einen Stollen. Kehre zurück, löse den Tragstein und birg den nachrutschenden Diamanten. Betätige R1 in der frei werdenden Nische. Der untere Gang führt hinter den verschütteten Landepunkt. Fällt der Fels zu früh, schiebe im oberen Stollen den zweiten Fels über den Sumpf. Unter der freigewordenen Kurve erreichst du die andere Seite von H1.

Geprüfter Durchlauf: 160 Takte / 16.0 Sekunden, 14 Kristallpunkte, 19 Wertungspunkte. Replay: public/replays/58.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X####################D##################X
X####################R##################X
X######······R···####M.....#############X
X######.##D###.·#####:####.#############X
X###....##R·##····#D······.·############X
X###.####.M####·####.######.############X
X##.......:################.############X
X##·P·········###########R#.#####.D#####X
X##.#####·###.########···.········#··#E#X
X##.#########.##########.·##.####....###X
X##.####################.·##.#D#########X
X##.#########.##############..~~D....###X
X##...........##############.###M###.###X
X###########################.###.....###X
X###########################.###·###.###X
X###########################....!....###X
X##############################...######X
X#######################################X
X#######################################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "BRANCH",
    "seal": "sun",
    "x": 25,
    "y": 11,
    "direction": "up"
  }
]
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "CROWN",
      "seal": "sun",
      "x": 27,
      "y": 8
    },
    {
      "id": "SUMP",
      "seal": "sun",
      "x": 28,
      "y": 10
    }
  ],
  "portals": [
    {
      "id": "A1",
      "pair": "A",
      "x": 10,
      "y": 8
    },
    {
      "id": "A2",
      "pair": "A",
      "x": 22,
      "y": 9
    }
  ]
}
```

```json
{
  "levers": [
    {
      "id": "R1",
      "label": "R1",
      "x": 12,
      "y": 5,
      "gates": [
        "EXIT"
      ],
      "dispensers": []
    },
    {
      "id": "S1",
      "label": "S1",
      "x": 27,
      "y": 15,
      "gates": [],
      "dispensers": []
    },
    {
      "id": "H1",
      "label": "H1",
      "x": 18,
      "y": 5,
      "gates": [
        "BACK"
      ],
      "dispensers": []
    }
  ],
  "gates": [
    {
      "id": "EXIT",
      "label": "R1",
      "x": 37,
      "y": 9,
      "open": false
    },
    {
      "id": "BACK",
      "label": "H1",
      "x": 13,
      "y": 11,
      "open": false
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 9 8
move right
walk 24 9
strike BRANCH right
walk 24 11
snap right
key BRANCH
walk 27 7
walk 20 5
snap down
walk 22 3
snap left
until 21 3 diamond
snap left
until 21 5 rock
walk 22 5
move left
until 20 6 rock
walk 19 5
use left
walk 23 9
move left
walk 9 6
snap right
until 10 6 diamond
move right
walk 11 5
use right
until 10 8 rock
walk 11 8
move left
walk 33 9
walk 33 8
snap right
walk 38 9
```

## 59 – Die letzte Erdstütze

Drei Pfeiler zwischen zwei Erzflözen.. 29 × 16 Felder, Quote 19, 600 Sekunden, Schwierigkeit 3/3.

Unter den drei Erdstützen liegen Fangtaschen über der unteren Ader. Solange die untere Ader liegt, kann nachrutschendes Erz seitlich in die Säure rollen. Räume die Kronen im Westen und in der Mitte von oben oder fang die westliche Ladung direkt an ihrer Stütze. Lass den mittleren Pfeiler auf dem unteren Weg zunächst stehen. Die westliche und die mittlere Ader teilen eine Säuretasche. Der östliche Deckfels rückt nach. Öffne rechts neben der unteren Ader die trockene Fangtasche und lass links den Säurerand stehen. Oder greife die beiden oberen Steine direkt an der Stütze, bevor der Fels nachkommt.

Hinweis: Unter den drei Erdstützen liegen Fangtaschen über der unteren Ader. Solange die untere Ader liegt, kann nachrutschendes Erz seitlich in die Säure rollen. Räume die Kronen im Westen und in der Mitte von oben oder fang die westliche Ladung direkt an ihrer Stütze. Lass den mittleren Pfeiler auf dem unteren Weg zunächst stehen. Die westliche und die mittlere Ader teilen eine Säuretasche. Der östliche Deckfels rückt nach. Öffne rechts neben der unteren Ader die trockene Fangtasche und lass links den Säurerand stehen. Oder greife die beiden oberen Steine direkt an der Stütze, bevor der Fels nachkommt.

Geprüfter Durchlauf: 174 Takte / 17.4 Sekunden, 19 Kristallpunkte, 19 Wertungspunkte. Replay: public/replays/59.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X###########################X
X############.............##X
X##.....#......#####R####.##X
X##.###D#D##########M####.##X
X##.###M#D##########D####.##X
X##.............#.........##X
X##.###·#·##########·####.##X
X##.##!·!·.########!·..##.##X
X##P...M.M......#...D.....##X
X##.####################..##X
X##.####################.E##X
X##.......................##X
X###########################X
X###########################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 3
snap down
move down
snap down
move up
walk 6 9
snap right
walk 3 12
walk 24 12
walk 25 9
walk 25 2
walk 9 3
snap down
move down
snap down
move up
walk 10 9
snap left
walk 25 9
walk 25 6
walk 21 9
snap up
walk 25 9
walk 21 6
snap left
walk 25 6
walk 25 9
walk 22 9
walk 22 8
snap left
harvest 19 7 4 3
walk 25 11
```

## 60 – Der Pfropfen

Ein Fels für beide Erzlieferungen.. 29 × 28 Felder, Quote 14, 600 Sekunden, Schwierigkeit 3/3.

Setze den Schiebefels unter die obere Säurelippe. Q1 lässt das Erz auf den runden Sortierstein fallen. Hole den ersten Diamanten durchs Fenster. U1 senkt den Sortierstein ab. Schiebe den Pfropfen auf dessen alten Platz. Erst dort trägt er die V1-Reserve unmittelbar. Räume die Erde vor dem Sandkanal von oben. T1 senkt den Pfropfen auf die Transportschiene. Schiebe ihn in den Sand und unten unter die zweite Säurelippe, bevor du Q2 öffnest. Birg den ersten Stein, senke mit U2 den zweiten Sortierstein und schiebe den Pfropfen unter die gestufte V2-Ader. Leere beide Fangfenster. T2 senkt den Pfropfen in den Ausgang. Entwässere mit S1 die Schiebeseite und versenke ihn in der Säure.

Hinweis: Setze den Schiebefels unter die obere Säurelippe. Q1 lässt das Erz auf den runden Sortierstein fallen. Hole den ersten Diamanten durchs Fenster. U1 senkt den Sortierstein ab. Schiebe den Pfropfen auf dessen alten Platz. Erst dort trägt er die V1-Reserve unmittelbar. Räume die Erde vor dem Sandkanal von oben. T1 senkt den Pfropfen auf die Transportschiene. Schiebe ihn in den Sand und unten unter die zweite Säurelippe, bevor du Q2 öffnest. Birg den ersten Stein, senke mit U2 den zweiten Sortierstein und schiebe den Pfropfen unter die gestufte V2-Ader. Leere beide Fangfenster. T2 senkt den Pfropfen in den Ausgang. Entwässere mit S1 die Schiebeseite und versenke ihn in der Säure.

Geprüfter Durchlauf: 524 Takte / 52.4 Sekunden, 14 Kristallpunkte, 14 Wertungspunkte. Replay: public/replays/60.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X##########D################X
X##.......#M#.....##########X
X##.#############.##########X
X##....####D#####.##########X
X##.#############.##########X
X##.#############.##########X
X##.######!·.............###X
X##.P··R··#R#####..#####.###X
X##.#############..#####.###X
X##.......·#...........#.###X
X##.######···..####D##.#.###X
X##...·······..:###M##.#.###X
X##.###########:#D####.#.###X
X##.###########:###·...#.###X
X##.......#####:##··####.###X
X##.#####.#####:#··R####.###X
X##.#####.#####·!·R#.....###X
X##.#####·······#R####.#####X
X##.##################.#####X
X##.############·#####.#####X
X##.############·#####.#####X
X##.############·#####.#####X
X##.##########E·#··~~··#####X
X##############!############X
X###########################X
X###########################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "levers": [
    {
      "id": "Q1",
      "label": "Q1",
      "x": 7,
      "y": 4,
      "gates": [
        "LOAD1"
      ],
      "dispensers": []
    },
    {
      "id": "V1",
      "label": "V1",
      "x": 18,
      "y": 3,
      "gates": [
        "SEAM1",
        "LIP1",
        "WEIGHT1"
      ],
      "dispensers": []
    },
    {
      "id": "V2",
      "label": "V2",
      "x": 25,
      "y": 13,
      "gates": [
        "SEAM2",
        "LIP2",
        "WEIGHT2"
      ],
      "dispensers": []
    },
    {
      "id": "U1",
      "label": "U1",
      "x": 14,
      "y": 6,
      "gates": [
        "BED1",
        "WEIGHT1"
      ],
      "dispensers": []
    },
    {
      "id": "U2",
      "label": "U2",
      "x": 21,
      "y": 13,
      "gates": [
        "BED2",
        "WEIGHT2"
      ],
      "dispensers": []
    },
    {
      "id": "T1",
      "label": "T1",
      "x": 4,
      "y": 11,
      "gates": [
        "TRACK",
        "LIP1",
        "WEIGHT1"
      ],
      "dispensers": []
    },
    {
      "id": "Q2",
      "label": "Q2",
      "x": 10,
      "y": 15,
      "gates": [
        "LOAD2"
      ],
      "dispensers": []
    },
    {
      "id": "T2",
      "label": "T2",
      "x": 25,
      "y": 15,
      "gates": [
        "OUT",
        "RETURN",
        "LIP2",
        "WEIGHT2"
      ],
      "dispensers": []
    },
    {
      "id": "S1",
      "label": "S1",
      "x": 2,
      "y": 19,
      "gates": [],
      "dispensers": []
    }
  ],
  "gates": [
    {
      "id": "WEIGHT1",
      "label": "Q1",
      "x": 11,
      "y": 5,
      "open": true
    },
    {
      "id": "WEIGHT2",
      "label": "Q2",
      "x": 17,
      "y": 14,
      "open": true
    },
    {
      "id": "BED1",
      "label": "U1",
      "x": 11,
      "y": 9,
      "open": false
    },
    {
      "id": "LIP1",
      "label": "V1",
      "x": 10,
      "y": 8,
      "open": true
    },
    {
      "id": "BED2",
      "label": "U2",
      "x": 17,
      "y": 19,
      "open": false
    },
    {
      "id": "LIP2",
      "label": "V2",
      "x": 16,
      "y": 18,
      "open": true
    },
    {
      "id": "SEAM1",
      "label": "V1",
      "x": 11,
      "y": 3,
      "open": false
    },
    {
      "id": "SEAM2",
      "label": "V2",
      "x": 19,
      "y": 13,
      "open": false
    },
    {
      "id": "LOAD1",
      "label": "Q1",
      "x": 11,
      "y": 6,
      "open": false
    },
    {
      "id": "TRACK",
      "label": "T1",
      "x": 10,
      "y": 9,
      "open": false
    },
    {
      "id": "LOAD2",
      "label": "Q2",
      "x": 17,
      "y": 15,
      "open": false
    },
    {
      "id": "OUT",
      "label": "T2",
      "x": 16,
      "y": 19,
      "open": false
    },
    {
      "id": "RETURN",
      "label": "T2",
      "x": 16,
      "y": 23,
      "open": false
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 6 8
move right
move right
move right
walk 6 4
use right
walk 12 7
snap left
walk 14 7
use up
walk 9 8
move right
walk 17 3
use right
walk 12 7
snap left
snap left
walk 13 11
snap down
walk 14 11
snap down
walk 4 12
use up
walk 9 12
until 10 12 rock
move right
move right
move right
move right
move right
walk 14 18
until 15 18 rock
wait 1
move right
walk 9 15
use right
walk 18 16
snap left
walk 17 16
snap down
walk 21 14
use up
walk 15 18
move right
walk 24 13
use right
walk 18 16
snap left
walk 17 16
snap down
snap down
walk 24 15
use right
walk 3 19
use left
clear 19 23
walk 17 23
move left
wait 1
walk 14 23
```

## 61 – Die dünne Naht

Ein Erdfeld unter dem Steg. 17 × 12 Felder, Quote 3, 30 Sekunden, Schwierigkeit 1/3.

Unter dem Steg läuft die Corruption durch einen schmalen Spalt. Lass die Scholle zwischen Spalt und Steg stehen, während du rechts oben die drei Smaragde holst. Bricht die Front durch, führt die Außentreppe rechts unten zum Ausgang zurück.

Hinweis: Unter dem Steg läuft die Corruption durch einen schmalen Spalt. Lass die Scholle zwischen Spalt und Steg stehen, während du rechts oben die drei Smaragde holst. Bricht die Front durch, führt die Außentreppe rechts unten zum Ausgang zurück.

Geprüfter Durchlauf: 27 Takte / 2.7 Sekunden, 3 Kristallpunkte, 3 Wertungspunkte. Replay: public/replays/61.json.

```text
XXXXXXXXXXXXXXXXX
X###############X
X###########MMM#X
X###########...#X
X##E.P.···.....#X
X##.####.#####.#X
X##.###W···###.#X
X##.##########.#X
X##.########...#X
X##..........###X
X###############X
XXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 14 4
harvest 12 2 3 2
walk 3 4
```

## 62 – Der Schlussstein

Ein Fels vor der Mündung. 15 × 12 Felder, Quote 4, 30 Sekunden, Schwierigkeit 2/3.

Schieb den Fels unter den Wurzelschacht. Ein Feld weiter rechts kreuzt dein Heimweg die Schiebebahn. Warte mit dem letzten Erdgriff am Kern, bis sein Diamant sichtbar ist. Oben liegt ein Smaragd auf dem Weg, zwei weitere in der unteren Tasche.

Hinweis: Schieb den Fels unter den Wurzelschacht. Ein Feld weiter rechts kreuzt dein Heimweg die Schiebebahn. Warte mit dem letzten Erdgriff am Kern, bis sein Diamant sichtbar ist. Oben liegt ein Smaragd auf dem Weg, zwei weitere in der unteren Tasche.

Geprüfter Durchlauf: 48 Takte / 4.8 Sekunden, 4 Kristallpunkte, 4 Wertungspunkte. Replay: public/replays/62.json.

```text
XXXXXXXXXXXXXXX
X#############X
X#############X
X###.M...W####X
X###.####·####X
X##P··R·····E#X
X##.######·###X
X##.######·###X
X##.......·###X
X#####.#######X
X###MM.#######X
XXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 5 5
move right
move right
move right
walk 7 3
until 9 3 diamond
walk 8 3
snap right
walk 12 5
```

## 63 – Über dem Säurespiegel

Zwei Ladungen und eine Wurzelspitze. 18 × 14 Felder, Quote 3, 30 Sekunden, Schwierigkeit 2/3.

Lass K geschlossen, bis die Wurzel unter der Klappe versteinert. Öffne K und löse mit A die erste Ladung. Die Bergungsluke erreichst du rechts herum. B hält einen zweiten Diamanten zurück. Ging A in der Säure verloren, schließe K, solange die Spitze noch in den Schacht wächst.

Hinweis: Lass K geschlossen, bis die Wurzel unter der Klappe versteinert. Öffne K und löse mit A die erste Ladung. Die Bergungsluke erreichst du rechts herum. B hält einen zweiten Diamanten zurück. Ging A in der Säure verloren, schließe K, solange die Spitze noch in den Schacht wächst.

Geprüfter Durchlauf: 71 Takte / 7.1 Sekunden, 4 Kristallpunkte, 4 Wertungspunkte. Replay: public/replays/63.json.

```text
XXXXXXXXXXXXXXXXXX
X################X
X########D#######X
X################X
X########·##P···#X
X########D##E.#.#X
X############M#.#X
X########·#####.#X
X########·#####.#X
X#########......#X
X######W··#######X
X########!#######X
X################X
XXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "reserve",
      "label": "B",
      "x": 9,
      "y": 3,
      "open": false
    },
    {
      "id": "firstLoad",
      "label": "A",
      "x": 9,
      "y": 6,
      "open": false
    },
    {
      "id": "cap",
      "label": "K",
      "x": 9,
      "y": 9,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "reserveLever",
      "label": "B",
      "x": 14,
      "y": 3,
      "gates": [
        "reserve"
      ],
      "dispensers": [],
      "view": {
        "x": 6,
        "y": 1,
        "width": 11,
        "height": 12
      }
    },
    {
      "id": "firstLever",
      "label": "A",
      "x": 13,
      "y": 3,
      "gates": [
        "firstLoad"
      ],
      "dispensers": [],
      "view": {
        "x": 6,
        "y": 1,
        "width": 11,
        "height": 12
      }
    },
    {
      "id": "capLever",
      "label": "K",
      "x": 12,
      "y": 3,
      "gates": [
        "cap"
      ],
      "dispensers": [],
      "view": {
        "x": 6,
        "y": 1,
        "width": 11,
        "height": 12
      }
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 13 6
until 7 10 diamond
walk 12 4
use up
walk 13 4
use up
walk 10 9
snap left
walk 12 5
```

## 64 – Eine Ader bleibt offen

Zwei Tore vor getrennten Abbaugebieten. 26 × 17 Felder, Quote 8, 30 Sekunden, Schwierigkeit 3/3.

Stell Y, bevor du unter den beiden Felsen in die Erdstütze steigst. Geh sofort nach rechts. Die Felsen sinken, die Knospe öffnet sich. Zwei Smaragde liegen an der Treppe zur oberen Galerie. Lass für die verstreuten Smaragde den Westzulauf zu. Für die Diamanten öffne ihn. Im Osten hängt Geröll über der Ader.

Hinweis: Stell Y, bevor du unter den beiden Felsen in die Erdstütze steigst. Geh sofort nach rechts. Die Felsen sinken, die Knospe öffnet sich. Zwei Smaragde liegen an der Treppe zur oberen Galerie. Lass für die verstreuten Smaragde den Westzulauf zu. Für die Diamanten öffne ihn. Im Osten hängt Geröll über der Ader.

Geprüfter Durchlauf: 104 Takte / 10.4 Sekunden, 8 Kristallpunkte, 8 Wertungspunkte. Replay: public/replays/64.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXX
X##############M.......##X
X###############E#####.##X
X########...............#X
X##########.#.#########.#X
X##########.#.#########.#X
X#MMM##....·#.######R##.#X
X###M##.#####.###DRDD##.#X
X###....###·#·.......##.#X
X###.#####WR######!#!M..#X
X#MM.######R###########.#X
X###M######.............#X
X#####P.....#############X
X########################X
X########################X
X########################X
XXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "westFeed",
      "label": "Y",
      "x": 11,
      "y": 7,
      "open": false
    },
    {
      "id": "eastFeed",
      "label": "Y",
      "x": 12,
      "y": 8,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "fork",
      "label": "Y",
      "x": 8,
      "y": 11,
      "gates": [
        "westFeed",
        "eastFeed"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 11 12
move up
move right
walk 23 9
harvest 21 9 1 1
walk 22 1
harvest 15 1 1 1
walk 11 3
walk 11 6
quota 2 6 3 6
walk 16 2
```

## 65 – Die Wache am Pfeiler

Eine Abzweigung in der Runde der Wache. 21 × 15 Felder, Quote 5, 30 Sekunden, Schwierigkeit 3/3.

P schließt beide Tore im inneren Käfergang und die Seitenluke der Diamantbucht. Schließ, wenn die Wache draußen ist. Hack von der Arbeitsnische die Scholle links von dir fort und tritt sofort zurück. Öffne nach der Versteinerung wieder. Oder lass die Scholle stehen und folge der Wache auf ihrer kurzen Runde. Zwei Smaragde liegen südlich der Bucht.

Hinweis: P schließt beide Tore im inneren Käfergang und die Seitenluke der Diamantbucht. Schließ, wenn die Wache draußen ist. Hack von der Arbeitsnische die Scholle links von dir fort und tritt sofort zurück. Öffne nach der Versteinerung wieder. Oder lass die Scholle stehen und folge der Wache auf ihrer kurzen Runde. Zwei Smaragde liegen südlich der Bucht.

Geprüfter Durchlauf: 110 Takte / 11.0 Sekunden, 5 Kristallpunkte, 5 Wertungspunkte. Replay: public/replays/65.json.

```text
XXXXXXXXXXXXXXXXXXXXX
X###################X
X###··············##X
X###·############·##X
X###·######R#..P.·##X
X###·####W....#E#·##X
X###·#####·######·##X
X###·····#·#······##X
X###·#####·######·##X
X###·#####D#.####·##X
X###·..####..####·##X
X###············r·##X
X##########MM#######X
X###################X
XXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "westDoor",
      "label": "P",
      "x": 9,
      "y": 7,
      "open": true
    },
    {
      "id": "eastDoor",
      "label": "P",
      "x": 11,
      "y": 7,
      "open": true
    },
    {
      "id": "bayDoor",
      "label": "P",
      "x": 11,
      "y": 9,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "watch",
      "label": "P",
      "x": 14,
      "y": 5,
      "gates": [
        "westDoor",
        "eastDoor",
        "bayDoor"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 14 4
use down
walk 11 5
snap left
move right
walk 13 4
until 9 5 diamond
walk 14 4
use down
walk 12 9
walk 11 9
snap left
harvest 11 12 2 1
walk 15 5
```

## 66 – Unter dem Wurzelwehr

Zwei Abstiege zum versunkenen Diamanten.. 23 × 15 Felder, Quote 5, 30 Sekunden, Schwierigkeit 3/3.

Lass das Wasser stehen, während du die oberen Smaragde holst. Sobald der Kern versteinert ist, legt S das Becken für den direkten Abstieg trocken. Wenn du gleich pumpst, kannst du mit G zuerst das Wehr schließen. Dann bleibt das Erz geschützt, aber die nahe Treppe ist ebenfalls zu. Am Gegenhang kannst du auch ohne Abschirmung zur Beute eilen, ehe die Front den Grund erreicht.

Hinweis: Lass das Wasser stehen, während du die oberen Smaragde holst. Sobald der Kern versteinert ist, legt S das Becken für den direkten Abstieg trocken. Wenn du gleich pumpst, kannst du mit G zuerst das Wehr schließen. Dann bleibt das Erz geschützt, aber die nahe Treppe ist ebenfalls zu. Am Gegenhang kannst du auch ohne Abschirmung zur Beute eilen, ehe die Front den Grund erreicht.

Geprüfter Durchlauf: 103 Takte / 10.3 Sekunden, 5 Kristallpunkte, 5 Wertungspunkte. Replay: public/replays/66.json.

```text
XXXXXXXXXXXXXXXXXXXXXXX
X#####################X
X##.P..........M...E##X
X##.######.#######.###X
X##.##############.###X
X##...M###.#######.###X
X######W·#~#######.###X
X#########~#######.###X
X#########~##D####.###X
X#########~##~####.###X
X#########~~~~~~~~~###X
X#########~~~~~~~~~###X
X#####################X
X#####################X
XXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [
    {
      "id": "M",
      "label": "M",
      "x": 9,
      "y": 6,
      "open": true
    },
    {
      "id": "N",
      "label": "N",
      "x": 10,
      "y": 4,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "G",
      "label": "G",
      "x": 4,
      "y": 3,
      "gates": [
        "M",
        "N"
      ],
      "dispensers": []
    },
    {
      "id": "S",
      "label": "S",
      "x": 5,
      "y": 3,
      "gates": [],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 6 5
walk 15 2
until 7 6 diamond
walk 5 2
use down
clear 10 11
walk 10 11
walk 13 11
walk 19 2
```

## 67 – Noch eine Bucht

Drei Sackgassen am selben Wurzelgang.. 28 × 28 Felder, Quote 5, 35 Sekunden, Schwierigkeit 3/3.

Am Erdfeld vor dem Kern beginnt dein Vorsprung. Der Westdiamant und beide äußeren Smaragde reichen aus. Weiter innen liegen drei Smaragde in der mittleren Bucht und zwei Diamanten ganz im Osten. Beobachte auf dem Rückweg die Spitze an der Mündung. In jeder Schleuse schließt der Hebel die Tür hinter dir und öffnet die Rücklaufgalerie.

Hinweis: Am Erdfeld vor dem Kern beginnt dein Vorsprung. Der Westdiamant und beide äußeren Smaragde reichen aus. Weiter innen liegen drei Smaragde in der mittleren Bucht und zwei Diamanten ganz im Osten. Beobachte auf dem Rückweg die Spitze an der Mündung. In jeder Schleuse schließt der Hebel die Tür hinter dir und öffnet die Rücklaufgalerie.

Geprüfter Durchlauf: 55 Takte / 5.5 Sekunden, 5 Kristallpunkte, 5 Wertungspunkte. Replay: public/replays/67.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
X##########################X
X##########################X
X##########################X
X##########################X
X###M..............ME######X
X##########################X
X#######·##·##·############X
X##########################X
X####W.········############X
X#####P#.##.##.############X
X#######.##.##.############X
X#######.##.##.############X
X#######.##.##.############X
X#######.##.##.############X
X#######.##.##...........##X
X#######.##.############.##X
X##D.....##.############.##X
X##########.############D##X
X##########.############.##X
X##########.############.##X
X##########.############.##X
X##########.############.##X
X##########.############.##X
X######MMM..############.##X
X####################D...##X
X##########################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [
    {
      "id": "I1",
      "label": "I1",
      "x": 8,
      "y": 8,
      "open": true
    },
    {
      "id": "O1",
      "label": "O1",
      "x": 8,
      "y": 6,
      "open": false
    },
    {
      "id": "I2",
      "label": "I2",
      "x": 11,
      "y": 8,
      "open": true
    },
    {
      "id": "O2",
      "label": "O2",
      "x": 11,
      "y": 6,
      "open": false
    },
    {
      "id": "I3",
      "label": "I3",
      "x": 14,
      "y": 8,
      "open": true
    },
    {
      "id": "O3",
      "label": "O3",
      "x": 14,
      "y": 6,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "L1",
      "label": "L1",
      "x": 7,
      "y": 7,
      "gates": [
        "I1",
        "O1"
      ],
      "dispensers": []
    },
    {
      "id": "L2",
      "label": "L2",
      "x": 10,
      "y": 7,
      "gates": [
        "I2",
        "O2"
      ],
      "dispensers": []
    },
    {
      "id": "L3",
      "label": "L3",
      "x": 13,
      "y": 7,
      "gates": [
        "I3",
        "O3"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 6 9
walk 3 17
walk 8 7
use left
walk 8 5
walk 4 5
walk 19 5
walk 20 5
```

## 68 – Der voreilige Bohrer

Ein Bernsteinkäfer zwischen zwei Flözen.. 23 × 16 Felder, Quote 5, 60 Sekunden, Schwierigkeit 3/3.

Mit B rufst du den Bernsteinkäfer. Nur er kann die erste Wand bohren. Stelle Z auf das Nebengleis, wenn du das tiefe Flöz durch den ersten Stollen zurücktragen willst. Lässt du den Käfer geradeaus, öffnet er auch den Wurzelgang. Schließe K am oberen Umgang, sobald er in die Kehre abgetaucht ist. Lass die Erddecke über dem Kern stehen, bis du den Diamanten von oben bergen kannst.

Hinweis: Mit B rufst du den Bernsteinkäfer. Nur er kann die erste Wand bohren. Stelle Z auf das Nebengleis, wenn du das tiefe Flöz durch den ersten Stollen zurücktragen willst. Lässt du den Käfer geradeaus, öffnet er auch den Wurzelgang. Schließe K am oberen Umgang, sobald er in die Kehre abgetaucht ist. Lass die Erddecke über dem Kern stehen, bis du den Diamanten von oben bergen kannst.

Geprüfter Durchlauf: 89 Takte / 8.9 Sekunden, 5 Kristallpunkte, 5 Wertungspunkte. Replay: public/replays/68.json.

```text
XXXXXXXXXXXXXXXXXXXXXXX
X#####################X
X##..E.............###X
X##.########.#####.###X
X##.#############..###X
X##.#···H······#HW####X
X##.############·#####X
X##P###.##.###·#######X
X##.###.##.###·#·#####X
X##.....##.###·#·····#X
X#######M...M#·#####·#X
X##########.##·#####·#X
X##########D##·#####·#X
X#############·······#X
X#####################X
XXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "pits": [
    {
      "id": "A",
      "label": "A",
      "x": 4,
      "y": 5,
      "direction": "right",
      "delay": 1,
      "interval": 0,
      "maxAlive": 1,
      "stock": 1,
      "active": false
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "F",
      "label": "F",
      "x": 15,
      "y": 5,
      "open": true
    },
    {
      "id": "Y",
      "label": "Y",
      "x": 14,
      "y": 6,
      "open": false
    },
    {
      "id": "K1",
      "label": "K1",
      "x": 16,
      "y": 7,
      "open": true
    },
    {
      "id": "H1",
      "label": "H1",
      "x": 12,
      "y": 4,
      "open": true
    },
    {
      "id": "B1",
      "label": "B1",
      "x": 7,
      "y": 6,
      "open": true
    },
    {
      "id": "B2",
      "label": "B2",
      "x": 10,
      "y": 6,
      "open": true
    }
  ],
  "dispensers": [],
  "levers": [
    {
      "id": "B",
      "label": "B",
      "x": 4,
      "y": 7,
      "gates": [],
      "dispensers": [],
      "pits": [
        "A"
      ]
    },
    {
      "id": "Z",
      "label": "Z",
      "x": 6,
      "y": 8,
      "gates": [
        "F",
        "Y"
      ],
      "dispensers": []
    },
    {
      "id": "K",
      "label": "K",
      "x": 13,
      "y": 1,
      "gates": [
        "K1",
        "H1",
        "B1",
        "B2"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 6 9
use up
walk 3 7
use right
clear 8 5
wait 16
walk 10 10
harvest 8 10 5 3
walk 7 5
walk 3 2
walk 5 2
```

## 69 – Das Nadelöhr

Der Kern sitzt im einzigen Durchlass.. 22 × 14 Felder, Quote 7, 35 Sekunden, Schwierigkeit 3/3.

Der Schieber am Werkstollen öffnet das blinde Steigrohr über der Knospe. Lass die beiden seitlichen Erdpfropfen stehen, während die Corruption nach oben wächst. In der unteren Werkstatt liegt ein Smaragd. Erst wenn der Kern zum Diamanten wird, grabe quer durch seine alte Stelle. In der Schatzkammer verzweigt sich die Ader.

Hinweis: Der Schieber am Werkstollen öffnet das blinde Steigrohr über der Knospe. Lass die beiden seitlichen Erdpfropfen stehen, während die Corruption nach oben wächst. In der unteren Werkstatt liegt ein Smaragd. Erst wenn der Kern zum Diamanten wird, grabe quer durch seine alte Stelle. In der Schatzkammer verzweigt sich die Ader.

Geprüfter Durchlauf: 100 Takte / 10.0 Sekunden, 7 Kristallpunkte, 7 Wertungspunkte. Replay: public/replays/69.json.

```text
XXXXXXXXXXXXXXXXXXXXXX
X########X###########X
X########X###########X
X##....##·###########X
X##.#####·####....D##X
X##P#####·####.######X
X##.##########.######X
X##......W......E####X
X##.#####X####.######X
X##.#####X####.######X
X##....M#X####..M.M.#X
X########X###########X
X########X###########X
XXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [
    {
      "id": "V",
      "label": "V",
      "x": 9,
      "y": 6,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "V1",
      "label": "V1",
      "x": 7,
      "y": 3,
      "gates": [
        "V"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 6 3
use right
walk 7 10
until 9 7 diamond
walk 10 7
walk 18 4
walk 16 7
```

## 70 – Die Wurzelbrücke

Die westliche Spitze trägt den östlichen Verschluss.. 23 × 18 Felder, Quote 5, 65 Sekunden, Schwierigkeit 3/3.

Lass die Erddecke vor dem Stahlanschlag stehen, bis die Westwurzel die Grube ausgefüllt hat. Grabe sie von der Felsbahn aus auf und öffne am Anschlag mit T den Abstieg. Schiebe den Fels bis an den Anschlag. S unten legt die Ostmündung und die Bergungsluke trocken. Wenn die Front die Felsbahn erreicht, muss der Fels dort auf der Kruste liegen. Öffne das Erdfenster am Ostkern erst, wenn der Diamant da ist. Dein Heimweg kreuzt die Felsbahn unmittelbar vor dem Fels.

Hinweis: Lass die Erddecke vor dem Stahlanschlag stehen, bis die Westwurzel die Grube ausgefüllt hat. Grabe sie von der Felsbahn aus auf und öffne am Anschlag mit T den Abstieg. Schiebe den Fels bis an den Anschlag. S unten legt die Ostmündung und die Bergungsluke trocken. Wenn die Front die Felsbahn erreicht, muss der Fels dort auf der Kruste liegen. Öffne das Erdfenster am Ostkern erst, wenn der Diamant da ist. Dein Heimweg kreuzt die Felsbahn unmittelbar vor dem Fels.

Geprüfter Durchlauf: 220 Takte / 22.0 Sekunden, 5 Kristallpunkte, 5 Wertungspunkte. Replay: public/replays/70.json.

```text
XXXXXXXXXXXXXXXXXXXXXXX
X######M##############X
X######.##############X
X####......###########X
X####.####.#W.~.M..###X
X####.####.#~#####.###X
X####.####.#·#####.###X
X##EP··R····.#X###.###X
X###########·#####.###X
X#####......·#####.###X
X#####.#####·#####.###X
X#####.#W····#####.###X
X#####.#!#########.###X
X#####.###########.###X
X#####.............###X
X##############.######X
X##############M######X
XXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [
    {
      "id": "T1",
      "label": "T1",
      "x": 11,
      "y": 8,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "S",
      "label": "S",
      "x": 9,
      "y": 10,
      "gates": [],
      "dispensers": []
    },
    {
      "id": "T",
      "label": "T",
      "x": 13,
      "y": 7,
      "gates": [
        "T1"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 1
walk 11 7
until 8 11 diamond
walk 12 7
use right
walk 6 7
move right
move right
move right
move right
move right
walk 9 9
use down
walk 16 4
until 12 4 diamond
walk 13 4
snap left
walk 11 8
walk 3 7
```

## 71 – Unter der ersten Rune

Erst den Auslass freilegen. 14 × 11 Felder, Quote 3, 90 Sekunden, Schwierigkeit 2/3.

Grabe die Erde direkt unter A weg. Löse danach oben seitlich die Erdstütze des linken Felsens. Zwei Smaragde liegen unten am Umgang. Ging der erste Fels verloren, bereite den rechten Auslass vor und nutze den Reservefels, solange A noch leuchtet.

Hinweis: Grabe die Erde direkt unter A weg. Löse danach oben seitlich die Erdstütze des linken Felsens. Zwei Smaragde liegen unten am Umgang. Ging der erste Fels verloren, bereite den rechten Auslass vor und nutze den Reservefels, solange A noch leuchtet.

Geprüfter Durchlauf: 36 Takte / 3.6 Sekunden, 3 Kristallpunkte, 3 Wertungspunkte. Replay: public/replays/71.json.

```text
XXXXXXXXXXXXXX
X############X
X######R#R###X
X###........#X
X###.##·#·#.#X
X###.######.#X
X###........#X
X###.######.#X
X###PEM...M.#X
X############X
XXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "A",
      "label": "A",
      "durationTicks": 160,
      "tiles": [
        {
          "x": 7,
          "y": 5
        },
        {
          "x": 9,
          "y": 5
        }
      ]
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 6 6
snap right
walk 6 3
snap right
walk 6 6
until 7 6 emerald
snap right
harvest 6 8 5 1
walk 5 8
```

## 72 – Der letzte Handgriff

Zwei Arme, eine Uhr. 25 × 15 Felder, Quote 8, 110 Sekunden, Schwierigkeit 2/3.

W und O geben je drei Felsen frei. Beide Auslässe gehören zur selben Rune A; eine Seite allein reicht auch mit den drei festen Smaragden nicht. Räume die Auslässe und den unteren Verbindungsweg vor dem Start frei. Du darfst West oder Ost zuerst öffnen.

Hinweis: W und O geben je drei Felsen frei. Beide Auslässe gehören zur selben Rune A; eine Seite allein reicht auch mit den drei festen Smaragden nicht. Räume die Auslässe und den unteren Verbindungsweg vor dem Start frei. Du darfst West oder Ost zuerst öffnen.

Geprüfter Durchlauf: 159 Takte / 15.9 Sekunden, 9 Kristallpunkte, 9 Wertungspunkte. Replay: public/replays/72.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXX
X#####R###########R#####X
X#####R###########R#####X
X#####R###########R#####X
X###..#.....P.....#..###X
X###.#·#####E.####·#.###X
X###.########.######.###X
X###...######.####...###X
X###..·######.####·..###X
X###..·######.####·..###X
X###..·######.####·..###X
X###...######.####...###X
X###.M......M......M.###X
X#######################X
XXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "A",
      "label": "A",
      "durationTicks": 240,
      "tiles": [
        {
          "x": 6,
          "y": 6
        },
        {
          "x": 18,
          "y": 6
        }
      ]
    }
  ]
}
```

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "west",
      "label": "W",
      "x": 6,
      "y": 4,
      "open": false
    },
    {
      "id": "east",
      "label": "O",
      "x": 18,
      "y": 4,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "westLever",
      "label": "W",
      "x": 5,
      "y": 3,
      "gates": [
        "west"
      ],
      "dispensers": []
    },
    {
      "id": "eastLever",
      "label": "O",
      "x": 19,
      "y": 3,
      "gates": [
        "east"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 5 7
snap right
walk 19 7
snap left
walk 5 4
use up
walk 19 4
use up
harvest 6 7 1 4
harvest 18 7 1 4
harvest 5 12 15 1
walk 12 5
```

## 73 – Der volle Schacht

Zwei Plätze unter sechs Ladungen. 17 × 18 Felder, Quote 6, 110 Sekunden, Schwierigkeit 2/3.

L öffnet die Ladeklappe. Der Sand trennt die Felsen zeitlich; unter A passen nur zwei Smaragde. Unterbrich die Förderung zum Räumen von rechts, oder bleib unten und greife jeden eintreffenden Smaragd rechtzeitig. Zwei verlorene Ladungen sind mit den zwei festen Smaragden noch ersetzbar.

Hinweis: L öffnet die Ladeklappe. Der Sand trennt die Felsen zeitlich; unter A passen nur zwei Smaragde. Unterbrich die Förderung zum Räumen von rechts, oder bleib unten und greife jeden eintreffenden Smaragd rechtzeitig. Zwei verlorene Ladungen sind mit den zwei festen Smaragden noch ersetzbar.

Geprüfter Durchlauf: 88 Takte / 8.8 Sekunden, 6 Kristallpunkte, 6 Wertungspunkte. Replay: public/replays/73.json.

```text
XXXXXXXXXXXXXXXXX
X#######R#######X
X#######R#######X
X#######R#######X
X#######R#######X
X#######R#######X
X#######R#######X
X#######:#######X
X#######·#######X
X##########...P.X
X#######·##.##E.X
X##########.##..X
X#######·#####..X
X#######·.......X
X#############..X
X##########MM...X
X###############X
XXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "A",
      "label": "A",
      "durationTicks": 300,
      "tiles": [
        {
          "x": 8,
          "y": 11
        }
      ]
    }
  ]
}
```

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "feed",
      "label": "L",
      "x": 8,
      "y": 9,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "load",
      "label": "L",
      "x": 11,
      "y": 8,
      "gates": [
        "feed"
      ],
      "dispensers": [],
      "view": {
        "x": 7,
        "y": 7,
        "width": 9,
        "height": 9
      }
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 11 9
use up
until 8 13 emerald
until 8 12 emerald
walk 11 9
use up
walk 9 13
until 8 13 emerald
snap left
wait 1
snap left
walk 11 9
use up
until 8 13 emerald
until 8 12 emerald
walk 11 9
use up
walk 9 13
until 8 13 emerald
snap left
wait 1
snap left
harvest 11 15 2 1
walk 14 10
```

## 74 – Zwei Werkstätten

Verzweigte Erzbuchten oder tiefe Ernte. 30 × 23 Felder, Quote 10, 160 Sekunden, Schwierigkeit 3/3.

Im Westen liegen drei einzelne Abwürfe neben den Erzbuchten. Im Osten öffnet O den ganzen Vorrat über einem tiefen Auffangschacht; der Abstieg liegt rechts. W und O haben getrennte Uhren. Sammle die fünf verstreuten Smaragde und produziere mindestens fünf weitere. Auch eine Mischung beider Werkstätten ist möglich.

Hinweis: Im Westen liegen drei einzelne Abwürfe neben den Erzbuchten. Im Osten öffnet O den ganzen Vorrat über einem tiefen Auffangschacht; der Abstieg liegt rechts. W und O haben getrennte Uhren. Sammle die fünf verstreuten Smaragde und produziere mindestens fünf weitere. Auch eine Mischung beider Werkstätten ist möglich.

Geprüfter Durchlauf: 182 Takte / 18.2 Sekunden, 11 Kristallpunkte, 11 Wertungspunkte. Replay: public/replays/74.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
X#######################R####X
X#................######R####X
X#.##R#.#########.######R####X
X#.##R#.#########.######R####X
X#....#.M......P..######R####X
X#..#·#########E#.######R####X
X#..######R######.......#...#X
X#..#·####R#############·##.#X
X#...·###..################.#X
X#........·#############·##.#X
X#.###..#.##############·##.#X
X#.##R.M#.·#############·##.MX
X#.##R###.·#############·##.#X
X#....##################·##.#X
X#..#·#################.·##.#X
X#..###################.....#X
X#..#·#####################.#X
X#...·#############M#######.#X
X#M################.#######.#X
X#..........................#X
X############################X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "W",
      "label": "W",
      "durationTicks": 300,
      "tiles": [
        {
          "x": 5,
          "y": 7
        },
        {
          "x": 10,
          "y": 11
        },
        {
          "x": 5,
          "y": 16
        }
      ]
    },
    {
      "id": "O",
      "label": "O",
      "durationTicks": 300,
      "tiles": [
        {
          "x": 24,
          "y": 9
        }
      ]
    }
  ]
}
```

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "east",
      "label": "O",
      "x": 24,
      "y": 7,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "eastLever",
      "label": "O",
      "x": 26,
      "y": 6,
      "gates": [
        "east"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 4 5
snap right
walk 4 9
harvest 5 8 1 2
harvest 8 5 1 1
walk 9 9
snap right
walk 9 13
harvest 10 12 1 2
harvest 7 12 1 1
walk 4 14
snap right
walk 4 18
harvest 5 17 1 2
harvest 8 5 1 1
harvest 7 12 1 1
harvest 2 19 1 1
harvest 19 18 1 1
harvest 28 12 1 1
walk 15 6
```

## 75 – Das Laub hinter dem Stein

Eine Ernte belegt den Heimweg. 24 × 22 Felder, Quote 5, 150 Sekunden, Schwierigkeit 3/3.

P bringt dich zur oberen Werkstatt Q. L löst drei Pflichtfelsen; ihre Smaragde belegen unten P und sperren die Rückreise von Q. Nimm den äußeren Abstieg, sammle dort zwei Smaragde und berge die Ladung von rechts. Z hält drei freiwillige Zusatzfelsen zurück. Der untere Erdstreifen führt zu einem versiegelten Elfenvorzimmer.

Hinweis: P bringt dich zur oberen Werkstatt Q. L löst drei Pflichtfelsen; ihre Smaragde belegen unten P und sperren die Rückreise von Q. Nimm den äußeren Abstieg, sammle dort zwei Smaragde und berge die Ladung von rechts. Z hält drei freiwillige Zusatzfelsen zurück. Der untere Erdstreifen führt zu einem versiegelten Elfenvorzimmer.

Geprüfter Durchlauf: 81 Takte / 8.1 Sekunden, 5 Kristallpunkte, 5 Wertungspunkte. Replay: public/replays/75.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXX
X######################X
X#######R##############X
X#######R#####.......##X
X#######R###.....·...##X
X#############.#####.##X
X#######R#####.#####.##X
X#######R#####.#####.##X
X#######R#####.#####.##X
X###########...#####.##X
X#######·###########.##X
X###################.##X
X#######·##########M.##X
X#######·###########.##X
X#######·###########.##X
X#######·###########.##X
X#######·###########.##X
X###E.P.·.........M..##X
X#####.#############.##X
X#####...............##X
X######################X
XXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "A",
      "label": "A",
      "durationTicks": 300,
      "tiles": [
        {
          "x": 8,
          "y": 11
        }
      ]
    }
  ]
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": [
    {
      "id": "P",
      "pair": "workshop",
      "x": 8,
      "y": 17
    },
    {
      "id": "Q",
      "pair": "workshop",
      "x": 17,
      "y": 4
    }
  ],
  "secret": {
    "branch": "twisted-elves",
    "available": false,
    "x": 21,
    "y": 19
  }
}
```

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "main",
      "label": "L",
      "x": 8,
      "y": 9,
      "open": false
    },
    {
      "id": "extra",
      "label": "Z",
      "x": 8,
      "y": 5,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "load",
      "label": "L",
      "x": 12,
      "y": 8,
      "gates": [
        "main"
      ],
      "dispensers": []
    },
    {
      "id": "extraLever",
      "label": "Z",
      "x": 13,
      "y": 8,
      "gates": [
        "extra"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 17
move right
walk 12 9
use up
walk 20 4
walk 20 17
harvest 19 12 1 1
harvest 18 17 1 1
walk 9 17
until 8 17 emerald
snap left
wait 1
snap left
wait 1
snap left
walk 6 19
walk 4 17
```

## 76 – Der zweite Fall

Was du jetzt erntest, fehlt der nächsten Wand.. 24 × 15 Felder, Quote 9, 100 Sekunden, Schwierigkeit 3/3.

F öffnet fünf Zuführungen zu A. Auf den oberen Klappen warten Smaragde. Sammle einen Teil und öffne dann B mit T am linken Abstieg. Vier Smaragde, ein Diamant und beide Seitenfunde reichen genau. Zwei Diamanten erlauben eine verlorene Ladung. Wer sämtliche Smaragde oben nimmt, erreicht die Quote nicht.

Hinweis: F öffnet fünf Zuführungen zu A. Auf den oberen Klappen warten Smaragde. Sammle einen Teil und öffne dann B mit T am linken Abstieg. Vier Smaragde, ein Diamant und beide Seitenfunde reichen genau. Zwei Diamanten erlauben eine verlorene Ladung. Wer sämtliche Smaragde oben nimmt, erreicht die Quote nicht.

Geprüfter Durchlauf: 79 Takte / 7.9 Sekunden, 9 Kristallpunkte, 9 Wertungspunkte. Replay: public/replays/76.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXX
X######################X
X##.##R##R##R##R##R####X
X##M###################X
X##.##·##·##·##·##·####X
X##.###################X
X##··················##X
X##P················M##X
X##.###################X
X##.##·##·##·##·##·####X
X##.###################X
X##··················E#X
X##.###################X
X######################X
XXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "A",
      "label": "A",
      "durationTicks": 180,
      "tiles": [
        {
          "x": 6,
          "y": 5
        },
        {
          "x": 9,
          "y": 5
        },
        {
          "x": 12,
          "y": 5
        },
        {
          "x": 15,
          "y": 5
        },
        {
          "x": 18,
          "y": 5
        }
      ]
    },
    {
      "id": "B",
      "label": "B",
      "durationTicks": 180,
      "tiles": [
        {
          "x": 6,
          "y": 10
        },
        {
          "x": 9,
          "y": 10
        },
        {
          "x": 12,
          "y": 10
        },
        {
          "x": 15,
          "y": 10
        },
        {
          "x": 18,
          "y": 10
        }
      ]
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "F0",
      "label": "F0",
      "x": 6,
      "y": 3,
      "open": false
    },
    {
      "id": "T0",
      "label": "T0",
      "x": 6,
      "y": 8,
      "open": false
    },
    {
      "id": "F1",
      "label": "F1",
      "x": 9,
      "y": 3,
      "open": false
    },
    {
      "id": "T1",
      "label": "T1",
      "x": 9,
      "y": 8,
      "open": false
    },
    {
      "id": "F2",
      "label": "F2",
      "x": 12,
      "y": 3,
      "open": false
    },
    {
      "id": "T2",
      "label": "T2",
      "x": 12,
      "y": 8,
      "open": false
    },
    {
      "id": "F3",
      "label": "F3",
      "x": 15,
      "y": 3,
      "open": false
    },
    {
      "id": "T3",
      "label": "T3",
      "x": 15,
      "y": 8,
      "open": false
    },
    {
      "id": "F4",
      "label": "F4",
      "x": 18,
      "y": 3,
      "open": false
    },
    {
      "id": "T4",
      "label": "T4",
      "x": 18,
      "y": 8,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "F",
      "label": "F",
      "x": 4,
      "y": 2,
      "gates": [
        "F0",
        "F1",
        "F2",
        "F3",
        "F4"
      ],
      "dispensers": []
    },
    {
      "id": "T",
      "label": "T",
      "x": 4,
      "y": 9,
      "gates": [
        "T0",
        "T1",
        "T2",
        "T3",
        "T4"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 3 3
walk 3 2
use right
walk 3 6
walk 20 6
walk 20 7
walk 18 7
walk 9 7
walk 9 6
walk 3 6
walk 3 9
use right
wait 6
harvest 5 11 15 1
walk 21 11
```

## 77 – Wieder ein Werkzeug

Der Schlüssel liegt neben der Falllinie.. 27 × 26 Felder, Quote 8, 100 Sekunden, Schwierigkeit 3/3.

F gibt ein Werkstück frei. A und B machen daraus einen Diamanten; T lässt ihn durch C zum Fels werden. Schiebe diesen Fels auf der Werkbank nach rechts über die Abwurfklappe. Bei K kannst du den Abwurf auf den Schlüsselträger abstimmen. Sein Schlüssel sinkt zum unteren Sammelgang. Hinter der Sonnentür liegt die fehlende Ader. Bei einem Fehlschuss schiebe den Fels unten nach rechts in die Säure, schließe K und rufe das zweite Werkstück ab; T bleibt offen.

Hinweis: F gibt ein Werkstück frei. A und B machen daraus einen Diamanten; T lässt ihn durch C zum Fels werden. Schiebe diesen Fels auf der Werkbank nach rechts über die Abwurfklappe. Bei K kannst du den Abwurf auf den Schlüsselträger abstimmen. Sein Schlüssel sinkt zum unteren Sammelgang. Hinter der Sonnentür liegt die fehlende Ader. Bei einem Fehlschuss schiebe den Fels unten nach rechts in die Säure, schließe K und rufe das zweite Werkstück ab; T bleibt offen.

Geprüfter Durchlauf: 108 Takte / 10.8 Sekunden, 9 Kristallpunkte, 14 Wertungspunkte. Replay: public/replays/77.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXX
X#########################X
X##.###·##################X
X##P###·##################X
X##.XXX#XXX###############X
X##.###·##################X
X##.###·##################X
X##.XXX#XXX###############X
X##.###·##################X
X##·····##################X
X##.######################X
X##.###·##################X
X##.###·##################X
X##.######################X
X##.###·##################X
X##···········############X
X##.######################X
X##.#########~############X
X##.#########·····########X
X##.#########~############X
X##.#########~############X
X##.#########~############X
X##..........··.....D.D.D#X
X##E##########!###########X
X#########################X
XXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "A",
      "label": "A",
      "durationTicks": 180,
      "tiles": [
        {
          "x": 7,
          "y": 4
        }
      ]
    },
    {
      "id": "B",
      "label": "B",
      "durationTicks": 180,
      "tiles": [
        {
          "x": 7,
          "y": 7
        }
      ]
    },
    {
      "id": "C",
      "label": "C",
      "durationTicks": 180,
      "tiles": [
        {
          "x": 7,
          "y": 13
        }
      ]
    }
  ]
}
```

Schlüsselträger:
```json
[
  {
    "id": "K",
    "seal": "sun",
    "x": 17,
    "y": 18,
    "direction": "left"
  }
]
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "S",
      "seal": "sun",
      "x": 18,
      "y": 22
    }
  ],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "T1",
      "label": "T1",
      "x": 7,
      "y": 10,
      "open": false
    },
    {
      "id": "K1",
      "label": "K1",
      "x": 13,
      "y": 16,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "F",
      "label": "F",
      "x": 4,
      "y": 3,
      "gates": [],
      "dispensers": [
        "F1"
      ],
      "view": {
        "x": 2,
        "y": 1,
        "width": 9,
        "height": 5
      }
    },
    {
      "id": "T",
      "label": "T",
      "x": 4,
      "y": 10,
      "gates": [
        "T1"
      ],
      "dispensers": []
    },
    {
      "id": "K",
      "label": "K",
      "x": 11,
      "y": 14,
      "gates": [
        "K1"
      ],
      "dispensers": []
    }
  ],
  "dispensers": [
    {
      "id": "F1",
      "label": "F",
      "x": 7,
      "y": 1,
      "stock": 2
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 3 3
use right
walk 3 10
use right
until 7 15 rock
wait 1
walk 6 15
move right
move right
move right
move right
move right
move right
walk 11 15
strike K up
walk 12 22
key K
walk 20 22
walk 22 22
walk 24 22
walk 3 23
```

## 78 – Der lange Zulauf

Die Ladung reist, bevor die Uhr startet.. 19 × 35 Felder, Quote 10, 100 Sekunden, Schwierigkeit 3/3.

L schickt sechs Felsen durch die lange Sandstrecke. Geh während ihrer Reise zur unteren Steuerung K. Warte auf die erste Ankunft an A, bevor du den kurzen trockenen Vorrat öffnest. Die gemeinsame Rune läuft fünf Sekunden; Sandende und K liegen im selben Blickfeld. Beide Vorräte werden gebraucht, zwei Felsen dürfen verloren gehen. Du kannst auch erst die ganze Sandladung abwarten.

Hinweis: L schickt sechs Felsen durch die lange Sandstrecke. Geh während ihrer Reise zur unteren Steuerung K. Warte auf die erste Ankunft an A, bevor du den kurzen trockenen Vorrat öffnest. Die gemeinsame Rune läuft fünf Sekunden; Sandende und K liegen im selben Blickfeld. Beide Vorräte werden gebraucht, zwei Felsen dürfen verloren gehen. Du kannst auch erst die ganze Sandladung abwarten.

Geprüfter Durchlauf: 167 Takte / 16.7 Sekunden, 12 Kristallpunkte, 12 Wertungspunkte. Replay: public/replays/78.json.

```text
XXXXXXXXXXXXXXXXXXX
X#################X
X#####R###########X
X#####R###########X
X##.##R###########X
X##P##R###########X
X##.##R###########X
X##.##R###########X
X##.##############X
X##.##:###########X
X##.##:###########X
X##.##:###########X
X##M##:###########X
X##.##:###########X
X##.##:###########X
X##.##:###########X
X##.##:###########X
X##.##:###########X
X##.##:###########X
X##.##:####R######X
X##.##:####R######X
X##.##:####R######X
X##.##:####R######X
X##.##:###########X
X##.##:####·######X
X##.##·####·###.##X
X##.###########.##X
X##.##·####·###.##X
X##············.·#X
X##············.·#X
X##············.·#X
X##············M·#X
X##············.E#X
X#################X
XXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "A",
      "label": "A",
      "durationTicks": 50,
      "tiles": [
        {
          "x": 6,
          "y": 26
        },
        {
          "x": 11,
          "y": 26
        }
      ]
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "L1",
      "label": "L1",
      "x": 6,
      "y": 8,
      "open": false
    },
    {
      "id": "K1",
      "label": "K1",
      "x": 11,
      "y": 23,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "L",
      "label": "L",
      "x": 4,
      "y": 5,
      "gates": [
        "L1"
      ],
      "dispensers": []
    },
    {
      "id": "K",
      "label": "K",
      "x": 14,
      "y": 25,
      "gates": [
        "K1"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 3 5
use right
walk 3 12
walk 15 25
until 6 27 emerald
use left
wait 35
harvest 4 27 12 6
walk 15 31
walk 16 32
```

## 79 – Unter der Ernte

Mit dem Wasser verschwindet auch die Trennung.. 26 × 18 Felder, Quote 7, 100 Sekunden, Schwierigkeit 3/3.

F erzeugt über A und B zwei Diamanten. Sie sinken auf den Stahlboden. S legt das Becken trocken und öffnet damit den Weg zur Wache. G am linken Rand sperrt vorher ihren Seitenausgang. Du kannst zuerst abschirmen und pumpen oder erst produzieren und anschließend beim beobachteten Umlauf bergen. Die trockenen Funde allein reichen nicht; der Randweg bleibt offen.

Hinweis: F erzeugt über A und B zwei Diamanten. Sie sinken auf den Stahlboden. S legt das Becken trocken und öffnet damit den Weg zur Wache. G am linken Rand sperrt vorher ihren Seitenausgang. Du kannst zuerst abschirmen und pumpen oder erst produzieren und anschließend beim beobachteten Umlauf bergen. Die trockenen Funde allein reichen nicht; der Randweg bleibt offen.

Geprüfter Durchlauf: 75 Takte / 7.5 Sekunden, 8 Kristallpunkte, 8 Wertungspunkte. Replay: public/replays/79.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXX
X########################X
X#########R###R##########X
X########################X
X#########·###·##########X
X#####..#################X
X#####..##·###·##########X
X#####P.##·###·##########X
X#####..#################X
X######.##·###·##########X
X#####..##~~~~~~~~#···v##X
X#####..##~~~~~~~~#·##·##X
X#####M.##~~~~~~~~~###·##X
X#####..##~~~~~~~~#·##·##X
X##E....M.~~~~~~~~#····##X
X########################X
X########################X
XXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "A",
      "label": "A",
      "durationTicks": 240,
      "tiles": [
        {
          "x": 10,
          "y": 5
        },
        {
          "x": 14,
          "y": 5
        }
      ]
    },
    {
      "id": "B",
      "label": "B",
      "durationTicks": 240,
      "tiles": [
        {
          "x": 10,
          "y": 8
        },
        {
          "x": 14,
          "y": 8
        }
      ]
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "F1",
      "label": "F1",
      "x": 10,
      "y": 3,
      "open": false
    },
    {
      "id": "F2",
      "label": "F2",
      "x": 14,
      "y": 3,
      "open": false
    },
    {
      "id": "G1",
      "label": "G1",
      "x": 19,
      "y": 12,
      "open": true
    }
  ],
  "levers": [
    {
      "id": "F",
      "label": "F",
      "x": 5,
      "y": 5,
      "gates": [
        "F1",
        "F2"
      ],
      "dispensers": []
    },
    {
      "id": "S",
      "label": "S",
      "x": 5,
      "y": 7,
      "gates": [],
      "dispensers": []
    },
    {
      "id": "G",
      "label": "G",
      "x": 6,
      "y": 9,
      "gates": [
        "G1"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 9
use left
walk 6 7
use left
clear 10 14
walk 6 5
use left
wait 12
walk 6 12
walk 8 14
harvest 10 10 8 5
walk 3 14
```

## 80 – Das Herz der Runengalerien

Erst eine Auflage, zuletzt der fehlende Smaragd.. 20 × 26 Felder, Quote 12, 100 Sekunden, Schwierigkeit 3/3.

F und T schicken das Werkstück durch A, B und C. Schiebe den neuen Fels ohne Halt ganz rechts ins Wasserfeld. Steige in die Griffnische und schließe mit V die Bahn unter dir. Gib die Ader einzeln an 1, 2 und 3 frei und hole jeweils den Diamanten. Mit fertiger Auflage kannst du auch zuerst 3, 2 und 1 öffnen und die gestapelte Ernte bergen. Erst nach allen drei Diamanten öffnet D am unteren Abstieg die Bodenklappe. Der Fels wird zum letzten Smaragd über dem Sand. Das Wasser bleibt stehen; versunkene Diamanten sind verloren.

Hinweis: F und T schicken das Werkstück durch A, B und C. Schiebe den neuen Fels ohne Halt ganz rechts ins Wasserfeld. Steige in die Griffnische und schließe mit V die Bahn unter dir. Gib die Ader einzeln an 1, 2 und 3 frei und hole jeweils den Diamanten. Mit fertiger Auflage kannst du auch zuerst 3, 2 und 1 öffnen und die gestapelte Ernte bergen. Erst nach allen drei Diamanten öffnet D am unteren Abstieg die Bodenklappe. Der Fels wird zum letzten Smaragd über dem Sand. Das Wasser bleibt stehen; versunkene Diamanten sind verloren.

Geprüfter Durchlauf: 185 Takte / 18.5 Sekunden, 12 Kristallpunkte, 12 Wertungspunkte. Replay: public/replays/80.json.

```text
XXXXXXXXXXXXXXXXXXXX
X###########D######X
X##.##R############X
X##P########·######X
X##.##·#####D######X
X##.XX#XX##########X
X##M##·#####·######X
X##.##·#####D######X
X##.XX#XX##########X
X##.##·#####·######X
X##····#.###·######X
X##.####.###·######X
X##...·..###·######X
X##.##·#####·######X
X##.########·######X
X##··········######X
X##········#~######X
X##.#######~#######X
X##.########·######X
X##.###############X
X##··········######X
X##.########:######X
X##.########!######X
X#EM###############X
X##################X
XXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "A",
      "label": "A",
      "durationTicks": 300,
      "tiles": [
        {
          "x": 6,
          "y": 5
        }
      ]
    },
    {
      "id": "B",
      "label": "B",
      "durationTicks": 300,
      "tiles": [
        {
          "x": 6,
          "y": 8
        }
      ]
    },
    {
      "id": "C",
      "label": "C",
      "durationTicks": 300,
      "tiles": [
        {
          "x": 6,
          "y": 14
        }
      ]
    },
    {
      "id": "D",
      "label": "D",
      "durationTicks": 300,
      "tiles": [
        {
          "x": 12,
          "y": 19
        }
      ]
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "F1",
      "label": "F1",
      "x": 6,
      "y": 3,
      "open": false
    },
    {
      "id": "T1",
      "label": "T1",
      "x": 6,
      "y": 11,
      "open": false
    },
    {
      "id": "V1",
      "label": "V1",
      "x": 11,
      "y": 16,
      "open": true
    },
    {
      "id": "D1",
      "label": "D1",
      "x": 12,
      "y": 17,
      "open": false
    },
    {
      "id": "Q1",
      "label": "Q1",
      "x": 12,
      "y": 8,
      "open": false
    },
    {
      "id": "Q2",
      "label": "Q2",
      "x": 12,
      "y": 5,
      "open": false
    },
    {
      "id": "Q3",
      "label": "Q3",
      "x": 12,
      "y": 2,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "F",
      "label": "F",
      "x": 4,
      "y": 3,
      "gates": [
        "F1"
      ],
      "dispensers": []
    },
    {
      "id": "T",
      "label": "T",
      "x": 4,
      "y": 9,
      "gates": [
        "T1"
      ],
      "dispensers": []
    },
    {
      "id": "V",
      "label": "V",
      "x": 11,
      "y": 14,
      "gates": [
        "V1"
      ],
      "dispensers": []
    },
    {
      "id": "D",
      "label": "D",
      "x": 4,
      "y": 19,
      "gates": [
        "D1"
      ],
      "dispensers": []
    },
    {
      "id": "1",
      "label": "1",
      "x": 9,
      "y": 12,
      "gates": [
        "Q1"
      ],
      "dispensers": []
    },
    {
      "id": "2",
      "label": "2",
      "x": 9,
      "y": 11,
      "gates": [
        "Q2"
      ],
      "dispensers": []
    },
    {
      "id": "3",
      "label": "3",
      "x": 9,
      "y": 10,
      "gates": [
        "Q3"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 3 6
walk 3 3
use right
walk 3 9
use right
until 6 16 rock
wait 1
walk 5 16
move right
move right
move right
move right
move right
move right
walk 11 15
use up
walk 8 12
use right
walk 11 15
snap right
walk 8 11
use right
walk 11 15
snap right
walk 8 10
use right
walk 11 15
snap right
walk 3 19
use right
walk 11 20
until 12 20 emerald
snap right
walk 3 23
walk 2 23
```

## 81 – Die versetzte Kreuzung

IX · Die gebrochenen Wege. 19 × 13 Felder, Quote 3, 100 Sekunden, Schwierigkeit 3/3.

Oben liegen drei Smaragde. Riegel A öffnet entweder deinen Aufstieg oder den Abstieg zum Ausgang. Schalte erst oben um; der Hebel unten erlaubt die Rückstellung. Die Westtasche ist freiwillig.

Hinweis: Oben liegen drei Smaragde. Riegel A öffnet entweder deinen Aufstieg oder den Abstieg zum Ausgang. Schalte erst oben um; der Hebel unten erlaubt die Rückstellung. Die Westtasche ist freiwillig.

Geprüfter Durchlauf: 25 Takte / 2.5 Sekunden, 3 Kristallpunkte, 3 Wertungspunkte. Replay: public/replays/81.json.

```text
XXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXX
XXXXXXXXXX#XXXXXXXX
XXXXX...MMM...XXXXX
XXXXX.XXXXXXX.XXXXX
XXXX···········XXXX
XXXXX.XXXXXXX.XXXXX
XXXXX.XXXXXXX.XXXXX
XXM...XXXXXXX.XXXXX
XXXX#PXXXXXXXEXXXXX
XXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [],
  "dispensers": [],
  "levers": [
    {
      "id": "upper",
      "label": "A",
      "x": 10,
      "y": 3,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    },
    {
      "id": "lower",
      "label": "A",
      "x": 4,
      "y": 10,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 5 4
harvest 7 4 5 1
walk 10 4
use up
walk 13 10
```

## 82 – Der Stein im Gleis

IX · Die gebrochenen Wege. 18 × 14 Felder, Quote 3, 110 Sekunden, Schwierigkeit 3/3.

A fährt nur auf freier Bahn. Schiebe den Fels nach rechts bis hinter die rechte Markierung. Die Umgehung oben erreicht seine Rückseite. Danach öffnet A den Abstieg zur Pflichtbeute links.

Hinweis: A fährt nur auf freier Bahn. Schiebe den Fels nach rechts bis hinter die rechte Markierung. Die Umgehung oben erreicht seine Rückseite. Danach öffnet A den Abstieg zur Pflichtbeute links.

Geprüfter Durchlauf: 36 Takte / 3.6 Sekunden, 3 Kristallpunkte, 3 Wertungspunkte. Replay: public/replays/82.json.

```text
XXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX
XXXXXX#XXXXXXXXXXX
XXXP...........XXX
XXXXXXX.XXXXXX.XXX
XXXXXXX.XXXXXX.XXX
XXXXX···R·····.XXX
XXXXX.X.XXXXXX.XXX
XXXXX.X··XXXXX.XXX
XXXXX.XX.......XXX
XX.D..XXXX.....XXX
XX.XXXXXXX.....XXX
XXEXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [],
  "dispensers": [],
  "levers": [
    {
      "id": "rail",
      "label": "A",
      "x": 6,
      "y": 2,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 7 6
move right
move right
move right
move right
walk 6 3
use up
walk 3 10
walk 2 12
```

## 83 – Unter der Auflage

IX · Die gebrochenen Wege. 20 × 16 Felder, Quote 6, 120 Sekunden, Schwierigkeit 3/3.

A trägt zwei Diamanten. Öffne den westlichen Bergungszugang, bevor du die Auflage wegziehst. Nach einem frühen Abwurf kommst du auch von unten an die Ladung. Stell dich nicht unter den Fall.

Hinweis: A trägt zwei Diamanten. Öffne den westlichen Bergungszugang, bevor du die Auflage wegziehst. Nach einem frühen Abwurf kommst du auch von unten an die Ladung. Stell dich nicht unter den Fall.

Geprüfter Durchlauf: 52 Takte / 5.2 Sekunden, 8 Kristallpunkte, 8 Wertungspunkte. Replay: public/replays/83.json.

```text
XXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXX
XXXX#XXXXXXXXXXXXXXX
XXXP.XRXDDXXXXXXXXXX
XXX.XX··········XXXX
XXX.XX·X··XXXX..EXXX
XXX.XX·X··XXXXXX.XXX
XXX..M·.··XXXXXX.XXX
XXX.XX..··XXXXXX.XXX
XXX.XXX····.XXXX.XXX
XXX.XXXXXXX.XXXX.XXX
XXX............M.XXX
XXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [],
  "dispensers": [],
  "levers": [
    {
      "id": "load",
      "label": "A",
      "x": 4,
      "y": 3,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 6 8
snap down
walk 4 4
use up
until 8 10 diamond
harvest 7 9 4 2
walk 16 6
```

## 84 – Zwei Flöze, ein Weg

IX · Die gebrochenen Wege. 34 × 24 Felder, Quote 12, 210 Sekunden, Schwierigkeit 3/3.

A verbindet den Knoten mit dem Westen oder Osten. Westlich liegen verzweigte Taschen, östlich ein Geröllhang. Jeder Bezirk reicht zusammen mit den zwei Startsmaragden; du darfst auch wechseln.

Hinweis: A verbindet den Knoten mit dem Westen oder Osten. Westlich liegen verzweigte Taschen, östlich ein Geröllhang. Jeder Bezirk reicht zusammen mit den zwei Startsmaragden; du darfst auch wechseln.

Geprüfter Durchlauf: 89 Takte / 8.9 Sekunden, 13 Kristallpunkte, 13 Wertungspunkte. Replay: public/replays/84.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXX#XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXX.P.EXXXXXXXXXXXXXXX
XXXXXXXXXX......MM......XXXXXXXXXX
XXXXXXXXXX.XXXXXXXXXXXX.XXXXXXXXXX
XXXXXXXXX················XXXXXXXXX
XXXXXXXXXX.XXXXXXXXXXXX.XXXXXXXXXX
XXXD...XXX.XXXXXXXXXXXX.XXXXXXXXXX
XXX....XXX.XXXXXXXXXXXX.XXXXXXXXXX
XXX...MXXX.XXXXXXXXX.D....R....XXX
XXX........XXXXXXXXX......D....XXX
XXXXXXXX.XXXXXXXXXXX...........XXX
XXXXXXXX.XXXXXXXXXXXXXX.XXX...RXXX
XXX.........XXXXXXXX....XXX....XXX
XXX.......D.XXXXXXXX.XXXXXX..D.XXX
XXX.........XXXXXXXX.XXXXXX....XXX
XXXXX.XXXXXXXXXXXXXX.XXXXXX....XXX
XXX....XXXXXXXXXXXXX...........XXX
XXX....XXXXXXXXXXXXX...........XXX
XXXD...XXXXXXXXXXXXX.D...M..XXXXXX
XXX...MXXXXXXXXXXXXX...M....XXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [],
  "dispensers": [],
  "levers": [
    {
      "id": "fork",
      "label": "A",
      "x": 16,
      "y": 2,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
harvest 15 4 3 1
harvest 2 7 10 15
walk 18 3
```

## 85 – Der Schlüssel zum Rückweg

IX · Die gebrochenen Wege. 30 × 23 Felder, Quote 12, 230 Sekunden, Schwierigkeit 3/3.

Der Träger bewacht einen Schlüssel. Er passt zum Wartungsbogen unten oder zur östlichen Schatzkammer. Ohne Schlüssel brauchst du die neun Westpunkte und den freien Ostdiamanten; dafür musst du A umstellen. Beide Türen kosten denselben einzigen Schlüssel.

Hinweis: Der Träger bewacht einen Schlüssel. Er passt zum Wartungsbogen unten oder zur östlichen Schatzkammer. Ohne Schlüssel brauchst du die neun Westpunkte und den freien Ostdiamanten; dafür musst du A umstellen. Beide Türen kosten denselben einzigen Schlüssel.

Geprüfter Durchlauf: 122 Takte / 12.2 Sekunden, 12 Kristallpunkte, 12 Wertungspunkte. Replay: public/replays/85.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXX#XXXXXXXXXXXXXXXXX
XXXP.........................X
XXXXRX.XXX.XXXXXXXXXX.XXXXXX.X
XXXX...XXX.XXXXXXXXXX.XXXXXX.X
XXXX·XXXXX.XXXXXXXXXX.XXXXXX.X
XX·····XX··············XXXXX.X
XXXX.XXXXX.XXXXXXXXXX.XXXXXX.X
XXXXXXXXXX.XXXXXXXXXX.XXXXXX.X
XXXX.XXXXX.XXXXXXXXXX.XXXXXX.X
XXXX.XXXXX.XXXXXXXXXXDXXXXXX.X
XX.........#XXXXXXXXX.XXXXXX.X
XXXXX.XXXXXXXXXXXXXXX.XXXXXX.X
XXXXXDXXXXXXXXXXXXXXX.XXXXX..X
XXXXX.XXXXXXXXXX..........X.XX
XXXXX.XXXXXXXXXXD.......D.X..X
XXXXX...D..D..XX........D.XX.X
XXXXXEXXXXXXX.XXXXXXXXXXXXXX.X
XXXXXXXXXXXXX................X
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "key",
    "seal": "sun",
    "x": 2,
    "y": 8,
    "direction": "right"
  }
]
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "maintenance",
      "x": 13,
      "y": 19,
      "seal": "sun"
    },
    {
      "id": "vault",
      "x": 21,
      "y": 14,
      "seal": "sun"
    }
  ],
  "portals": []
}
```

```json
{
  "gates": [],
  "dispensers": [],
  "levers": [
    {
      "id": "switch",
      "label": "A",
      "x": 12,
      "y": 3,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    },
    {
      "id": "return",
      "label": "A",
      "x": 11,
      "y": 13,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 12 4
use up
walk 21 13
walk 12 4
use up
walk 10 13
harvest 5 13 9 6
walk 10 4
walk 5 19
```

## 86 – Die wandernde Wache

IX · Die gebrochenen Wege. 25 × 20 Felder, Quote 9, 200 Sekunden, Schwierigkeit 3/3.

Beobachte die Wache vor dem Schalten. A versetzt die Begrenzung zwischen oberem und unterem Umlauf. Zwei Diamanten liegen innen, einer westlich unten. Die Nischen helfen auf dem Rückweg; Umleiten ist eine Strategie, keine zusätzliche Zielbedingung.

Hinweis: Beobachte die Wache vor dem Schalten. A versetzt die Begrenzung zwischen oberem und unterem Umlauf. Zwei Diamanten liegen innen, einer westlich unten. Die Nischen helfen auf dem Rückweg; Umleiten ist eine Strategie, keine zusätzliche Zielbedingung.

Geprüfter Durchlauf: 62 Takte / 6.2 Sekunden, 9 Kristallpunkte, 9 Wertungspunkte. Replay: public/replays/86.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXEXXXXXXXXXXXXXXXXXXXXX
XXXP......XX·······XXXXXX
XXXXXXXX#.XX·XXXXXvXXXXXX
XXXXXXXXX.XX·XXXXX·XXXXXX
XXXXXXXXX.XX·XXXXX·XXXXXX
XXXXXXXX············XXXXX
XXXXXXXXX·XXXXXXXX·XXXXXX
XXXXXXXXX·XXD...XX·XXXXXX
XXXXXXXXX..........XXXXXX
XXXXXXXXX·XX...DXX·XXXXXX
XXXXXX..#.XXXXXXXX....XXX
XXXXXX....········....XXX
XXXXXXD...XXXXXXXX....XXX
XXXXXXXXXXXXXXXXXX...MXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [],
  "dispensers": [],
  "levers": [
    {
      "id": "watch",
      "label": "A",
      "x": 8,
      "y": 5,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    },
    {
      "id": "back",
      "label": "A",
      "x": 8,
      "y": 13,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 9 13
bar A 1 left
harvest 6 10 10 6
walk 9 13
bar A 0 left
walk 3 3
```

## 87 – Das geteilte Kristallwerk

IX · Die gebrochenen Wege. 25 × 22 Felder, Quote 2, 160 Sekunden, Schwierigkeit 3/3.

1 löst die untere, 2 die obere Felsladung. Hole den ersten Smaragd oben, ziehe A zurück und ernte den zweiten unten. Beim Zurückziehen fällt auch der Seitenfels. Der westliche Seitengang erlaubt eine sichere Vollernte; unter dem Stapel greife zügig nacheinander oder weiche rechtzeitig aus. Beide Produktionsfelsen werden gebraucht.

Hinweis: 1 löst die untere, 2 die obere Felsladung. Hole den ersten Smaragd oben, ziehe A zurück und ernte den zweiten unten. Beim Zurückziehen fällt auch der Seitenfels. Der westliche Seitengang erlaubt eine sichere Vollernte; unter dem Stapel greife zügig nacheinander oder weiche rechtzeitig aus. Beide Produktionsfelsen werden gebraucht.

Geprüfter Durchlauf: 82 Takte / 8.2 Sekunden, 2 Kristallpunkte, 2 Wertungspunkte. Replay: public/replays/87.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXRXXXXXXXXXXXXXX
XXXE##XXXX#XXXXXXXXXXXXXX
XXXP...XXX·XXXXXXXXXXXXXX
XXX.XX.XXXRXXXXXXXXXXXXXX
XXX.XX.XXX#XXXXXXXXXXXXXX
XXX.XX.XXX·XXXXXXXXXXXXXX
XXX.XX.XXX#XXXXXXXXXXXXXX
XXX.XX.#XX·XXXXXXXXXXXXXX
XXX.XX....·RXXXXXXXXXXXXX
XXX.XXXXXX·········XXXXXX
XXX.XXXXXX··XXXXXXXXXXXXX
XXX.......··XXXXXXXXXXXXX
XXX.XXXXX.··...XXXXXXXXXX
XXX.XXXXXX·XXX.XXXXXXXXXX
XXX.XXXXXX.XXX.XXXXXXXXXX
XXX.XXXXXX.XXX.XXXXXXXXXX
XXX............XXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "M",
      "label": "M",
      "durationTicks": 300,
      "tiles": [
        {
          "x": 10,
          "y": 8
        }
      ]
    }
  ]
}
```

```json
{
  "gates": [
    {
      "id": "lower",
      "label": "1",
      "x": 10,
      "y": 6,
      "open": false
    },
    {
      "id": "upper",
      "label": "2",
      "x": 10,
      "y": 3,
      "open": false
    }
  ],
  "dispensers": [],
  "levers": [
    {
      "id": "one",
      "label": "1",
      "x": 4,
      "y": 3,
      "gates": [
        "lower"
      ],
      "dispensers": []
    },
    {
      "id": "two",
      "label": "2",
      "x": 5,
      "y": 3,
      "gates": [
        "upper"
      ],
      "dispensers": []
    },
    {
      "id": "catch",
      "label": "A",
      "x": 7,
      "y": 9,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 4 4
use up
until 10 10 emerald
walk 9 10
snap right
walk 7 10
use up
walk 5 4
use up
until 10 15 emerald
walk 10 17
snap up
snap up
harvest 10 14 2 5
walk 3 3
```

## 88 – Die verriegelte Mitte

IX · Die gebrochenen Wege. 22 × 17 Felder, Quote 3, 140 Sekunden, Schwierigkeit 3/3.

Stelle A vom Eingang aus um. In der Werkstatt erreichst du B; dahinter führt die Rückschleife zum zweiten A-Hebel. Erst dort stellst du A zurück. Der Diamant liegt auf dieser Schleife.

Hinweis: Stelle A vom Eingang aus um. In der Werkstatt erreichst du B; dahinter führt die Rückschleife zum zweiten A-Hebel. Erst dort stellst du A zurück. Der Diamant liegt auf dieser Schleife.

Geprüfter Durchlauf: 39 Takte / 3.9 Sekunden, 3 Kristallpunkte, 3 Wertungspunkte. Replay: public/replays/88.json.

```text
XXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXX
XXXX#XXXXXXXXXXXXXXXXX
XXXP...XXXXXXXXXEXXXXX
XXXXX.XXXXXXXXXX.XXXXX
XXXXX.XXXXXXXXXX.XXXXX
XXXX·············XXXXX
XXXXX.XXXXXXXX...XXXXX
XXXXX.XXXX#XXX.X.XXXXX
XXXXX........X.#.XXXXX
XXXXX.XXXXX.XX.X.XXXXX
XXXXXMXXXXX.XX.X.XXXXX
XXXXXXXXXX·········XXX
XXXXXXXXXXX...D..XXXXX
XXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [],
  "dispensers": [],
  "levers": [
    {
      "id": "start",
      "label": "A",
      "x": 4,
      "y": 3,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    },
    {
      "id": "middle",
      "label": "B",
      "x": 10,
      "y": 9,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "B"
      ]
    },
    {
      "id": "finish",
      "label": "A",
      "x": 15,
      "y": 10,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 4 4
use up
walk 10 10
use up
walk 14 14
walk 14 10
use right
walk 16 4
```

## 89 – Die verschüttete Rückfahrt

IX · Die gebrochenen Wege. 27 × 22 Felder, Quote 12, 230 Sekunden, Schwierigkeit 3/3.

Öffne A und räume den Fels vor der oberen Diamanttasche: rechts parken oder untergraben. Nach einem Abwurf kannst du sofort nach rechts wechseln und zurückschieben. Bist du westlich abgeschnitten, führt die tiefe Schleife auf seine andere Seite. Nach der Ernte stellst du A vom Osthebel zum Ausgang zurück.

Hinweis: Öffne A und räume den Fels vor der oberen Diamanttasche: rechts parken oder untergraben. Nach einem Abwurf kannst du sofort nach rechts wechseln und zurückschieben. Bist du westlich abgeschnitten, führt die tiefe Schleife auf seine andere Seite. Nach der Ernte stellst du A vom Osthebel zum Ausgang zurück.

Geprüfter Durchlauf: 85 Takte / 8.5 Sekunden, 12 Kristallpunkte, 12 Wertungspunkte. Replay: public/replays/89.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXX.DXXXXXXXXXXXXXXXXX
XX.D...X.XXXXXX.P...XXXXXXX
XX......R··XXXXX.XX.XXXXXXX
XX.......XXXXXX#.XX.XXXXXXX
XXXXXX.X·XXXXXXX.XX.XXXXXXX
XXXXXX.··············XXXXXX
XXXXXX.XX.XXXXXXXXX.XXXXXXX
XXXXXX.XX.XXXXXXXXX.XXXXXXX
XXXXXX.XX.XXXXXXXXX.XXXXXXX
XXXXXX.XX.XXXXXXXXXEXXXXXXX
XX.D...XX.XXXXXXXXXXXXXXXXX
XX.....XX.XXXXXXXXXXXXXXXXX
XX.....XX.XXXXXXXXXXXXXXXXX
XXXXXX.XX.XXXXXXXXXXXXXXXXX
XXXXXXDXX.XXXXXXXXXXXXXXXXX
XXXXXX....XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [],
  "dispensers": [],
  "levers": [
    {
      "id": "east",
      "label": "A",
      "x": 15,
      "y": 6,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 16 6
use left
walk 6 8
walk 6 5
walk 7 5
move right
move right
walk 8 3
snap right
harvest 2 4 5 14
walk 16 6
use left
walk 19 12
```

## 90 – Das Herz der Anlage

IX · Die gebrochenen Wege. 32 × 23 Felder, Quote 2, 230 Sekunden, Schwierigkeit 3/3.

Beobachte den Schlüsselträger auf der Schiene und löse F passend aus. Der Schlüssel öffnet die Werkstür unten. B gibt zwei Felsen zur Umwandlung frei. Ihre Smaragde landen auf As Fahrbahn. Berge beide, bevor A den Ausgang öffnet. As Ausgangslage sperrt zugleich den Werkzugang.

Hinweis: Beobachte den Schlüsselträger auf der Schiene und löse F passend aus. Der Schlüssel öffnet die Werkstür unten. B gibt zwei Felsen zur Umwandlung frei. Ihre Smaragde landen auf As Fahrbahn. Berge beide, bevor A den Ausgang öffnet. As Ausgangslage sperrt zugleich den Werkzugang.

Geprüfter Durchlauf: 137 Takte / 13.7 Sekunden, 2 Kristallpunkte, 7 Wertungspunkte. Replay: public/replays/90.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXX..#.......RR.....XXXXXXXXXXXX
XXXP....XXXXX·····X.XXXXXXXXXXXX
XXX..#..XX#XX··XXXX.XXXXXXXXXXXX
XXXXXXX.XX·XX··XXXX.XXXXXXXXXXXX
XXXXXXX.XX·XX##XXXX.XXXXXXXXXXXX
XXXXXXX.XX·XX··XXXX.XXXXXXXXXXXX
XXXXXXX.XX·XX··XXXX.XXXXXXXXXXXX
XXXXXX·····················XXXXX
XXXXXXX.XXXXXXXXXXX.XXXXXXXXXXXX
XXXXXXX.XXXXXXXXXXX.XXXXXXXXXXXX
XXXXXXX.XXXXXXXXXXX.XXXXXXXXXXXX
XXXXXXX...#.XXXXXXX.XXXXXXXXXXXX
XXXXXXX.XXX.XXXXXXX.XXXXXXXXXXXX
XXXXXXX.....XXXXXXXEXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "M",
      "label": "M",
      "durationTicks": 200,
      "tiles": [
        {
          "x": 13,
          "y": 9
        },
        {
          "x": 14,
          "y": 9
        }
      ]
    }
  ]
}
```

Schlüsselträger:
```json
[
  {
    "id": "key",
    "seal": "sun",
    "x": 16,
    "y": 12,
    "direction": "left"
  }
]
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "workshop",
      "seal": "sun",
      "x": 7,
      "y": 14
    }
  ],
  "portals": []
}
```

```json
{
  "gates": [],
  "dispensers": [
    {
      "id": "trap",
      "label": "F",
      "x": 10,
      "y": 7,
      "stock": 1
    }
  ],
  "levers": [
    {
      "id": "fall",
      "label": "F",
      "x": 5,
      "y": 5,
      "gates": [],
      "dispensers": [
        "trap"
      ],
      "view": {
        "x": 3,
        "y": 4,
        "width": 25,
        "height": 10
      }
    },
    {
      "id": "route",
      "label": "A",
      "x": 5,
      "y": 7,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "A"
      ]
    },
    {
      "id": "production",
      "label": "B",
      "x": 10,
      "y": 16,
      "gates": [],
      "dispensers": [],
      "sliders": [
        "B"
      ]
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 5 6
strike key up
key key
walk 11 16
use left
until 13 12 emerald
harvest 13 12 2 1
walk 5 6
use down
walk 19 18
```

## 91 – Die Rücktreppe

Das Herz des Berges. 24 × 21 Felder, Quote 5, 90 Sekunden, Schwierigkeit 3/3.

Grabe vor dem oberen Diamanten links unter dir den Stellplatz frei. Betritt den Diamanten, gehe hinunter und gleich nach rechts: Sein Fels fällt in deine gemeinsame Rücktreppe. Die zwei mittleren oder die zwei tiefen Smaragde reichen dazu. Schiebe den Rückwegfels bei der Heimkehr in den Stellplatz. Vergessene Vorbereitung lässt sich von der unteren Arbeitsnische reparieren; dafür musst du zuerst deren Fels versetzen. Der freigelegte Nischengang ist auch ein Rückweg. Mit vorbereitetem Fangplatz kannst du den Diamanten alternativ erst auf dem Rückweg bergen.

Hinweis: Grabe vor dem oberen Diamanten links unter dir den Stellplatz frei. Betritt den Diamanten, gehe hinunter und gleich nach rechts: Sein Fels fällt in deine gemeinsame Rücktreppe. Die zwei mittleren oder die zwei tiefen Smaragde reichen dazu. Schiebe den Rückwegfels bei der Heimkehr in den Stellplatz. Vergessene Vorbereitung lässt sich von der unteren Arbeitsnische reparieren; dafür musst du zuerst deren Fels versetzen. Der freigelegte Nischengang ist auch ein Rückweg. Mit vorbereitetem Fangplatz kannst du den Diamanten alternativ erst auf dem Rückweg bergen.

Geprüfter Durchlauf: 38 Takte / 3.8 Sekunden, 5 Kristallpunkte, 5 Wertungspunkte. Replay: public/replays/91.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX
XXXEP..XXXXXXXXXXXXXXXXX
XXXXXX.XXXXXXXXXXXXXXXXX
XXXXXX.XXRXXXXXXXXXXXXXX
XXXXXX...DXXXXXXXXXXXXXX
XXXXXXX....XXXXXXXXXXXXX
XXXXXX.R·X.XXXXXXXXXXXXX
XXXXXX.XXX.XXXMXXXXXXXXX
XXXXXX......M..XXXXXXXXX
XXXXXXXXXX.XXXXXXXXXXXXX
XXXXXXXXXX.XXXXXXXXXXXXX
XXXXXXXXXX.XXXXXXXXXXXXX
XXXXXXXXXX.....R··.XXXXX
XXXXXXXXXXXXXXXX.XXXXXXX
XXXXXXXXXXXXXXXX.XXXXXXX
XXXXXXXXXXXXXXXX.MMXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 8 6
snap down
move right
move down
move right
walk 10 10
harvest 11 9 5 3
walk 10 7
move left
walk 3 3
```

## 92 – Der richtige Riss

Das Herz des Berges. 25 × 19 Felder, Quote 6, 120 Sekunden, Schwierigkeit 3/3.

Wähle die westliche oder östliche Sprengbucht und schließe ihr Tor, sobald der Käfer ganz darin ist. Westlich öffnet sich der untere Zugang; östlich der obere. Der Fels über der gesprengten Auflage fällt in den Seitenzugang. Westlich kannst du ihn auch versetzen und das Tor erneut öffnen.

Hinweis: Wähle die westliche oder östliche Sprengbucht und schließe ihr Tor, sobald der Käfer ganz darin ist. Westlich öffnet sich der untere Zugang; östlich der obere. Der Fels über der gesprengten Auflage fällt in den Seitenzugang. Westlich kannst du ihn auch versetzen und das Tor erneut öffnen.

Geprüfter Durchlauf: 163 Takte / 16.3 Sekunden, 6 Kristallpunkte, 11 Wertungspunkte. Replay: public/replays/92.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXEP..................XXX
XXX...XXXXXXXXX.XXR...XXX
XXX.X#XXXXXXXXX.####X.XXX
XXX.XXRXXXXXXXXX#·#...XXX
XXX.XX#XXXXXXXX.##XXX.XXX
XXX...#·#···>·····XXX.XXX
XXX.XXX##.XXXXX.XXXXX.XXX
XXX.....X.......XXXXX.XXX
XXX.XXXX..D..D..XXXXX.XXX
XXX.XXXX..X..X..XXXXX.XXX
XXX.XXXXXXXXXXXXXXXXX.XXX
XXX...................XXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [
    {
      "id": "west",
      "x": 8,
      "y": 9,
      "open": true,
      "label": "W"
    },
    {
      "id": "east",
      "x": 17,
      "y": 8,
      "open": true,
      "label": "O"
    }
  ],
  "levers": [
    {
      "id": "close-west",
      "x": 5,
      "y": 6,
      "label": "W",
      "gates": [
        "west"
      ],
      "dispensers": [],
      "view": {
        "x": 4,
        "y": 4,
        "width": 9,
        "height": 10
      }
    },
    {
      "id": "close-east",
      "x": 19,
      "y": 6,
      "label": "O",
      "gates": [
        "east"
      ],
      "dispensers": [],
      "view": {
        "x": 14,
        "y": 4,
        "width": 8,
        "height": 10
      }
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 5 5
until 7 9 beetle
use down
wait 62
walk 7 11
walk 9 11
harvest 8 11 8 3
walk 2 4
```

## 93 – Der letzte Förderstein

Das Herz des Berges. 24 × 16 Felder, Quote 4, 120 Sekunden, Schwierigkeit 3/3.

Zwei Felsen, zwei Aufgaben: Bereite links den Auslass vor und schiebe einen Fels zur Rune. Der zweite gehört über den Kristallkäfer. Stelle ihn auf B und löse den Abwurf erst, wenn der Käfer darunter entlangläuft. Beide Erträge werden gebraucht.

Hinweis: Zwei Felsen, zwei Aufgaben: Bereite links den Auslass vor und schiebe einen Fels zur Rune. Der zweite gehört über den Kristallkäfer. Stelle ihn auf B und löse den Abwurf erst, wenn der Käfer darunter entlangläuft. Beide Erträge werden gebraucht.

Geprüfter Durchlauf: 106 Takte / 10.6 Sekunden, 4 Kristallpunkte, 14 Wertungspunkte. Replay: public/replays/93.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXX#XXXXXXXXX
XXXXXX···RP·R····.....XX
XXXXXX·XXX.XXXXX#XXXX.XX
XXXXXX·XXX.XXXXX·XXXX.XX
XXXXXX#XXX.XXXXX·XXXX.XX
XXXXXX.XXX.XXXXX·XXXX.XX
XXXXXX.XXX.XXX····C··.XX
XXXXXX.......XXXXXXXX.XX
XXXXXXXXXXXX.XXXXXXXX.XX
XXXE..................XX
XXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "A",
      "label": "A",
      "durationTicks": 400,
      "tiles": [
        {
          "x": 6,
          "y": 7
        }
      ]
    }
  ]
}
```

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "shot",
      "label": "B",
      "x": 16,
      "y": 5,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "shot-control",
      "label": "B",
      "x": 14,
      "y": 3,
      "gates": [
        "shot"
      ],
      "dispensers": [],
      "view": {
        "x": 13,
        "y": 2,
        "width": 10,
        "height": 9
      }
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 10 10
walk 7 10
walk 6 10
walk 6 9
snap up
walk 10 4
move left
move left
move left
walk 11 4
move right
move right
move right
move right
walk 14 4
strike crystal-crawler up
walk 21 9
harvest 14 9 8 1
walk 6 10
harvest 6 8 1 3
walk 3 12
```

## 94 – Zwei Schlüssel, drei Türen

Das Herz des Berges. 29 × 21 Felder, Quote 6, 150 Sekunden, Schwierigkeit 3/3.

Die eingeschlossenen Schlüsselträger öffnen ihre Nischen nach der Warnung selbst. Wähle eine Zugangstür: links zwei ruhige Seitenadern, rechts eine Felsversetzung und kürzere Rückverbindung. Hole hinten den zweiten Sonnenschlüssel und bewahre ihn für die Ausgangstür. Beide Adern treffen hinten zusammen.

Hinweis: Die eingeschlossenen Schlüsselträger öffnen ihre Nischen nach der Warnung selbst. Wähle eine Zugangstür: links zwei ruhige Seitenadern, rechts eine Felsversetzung und kürzere Rückverbindung. Hole hinten den zweiten Sonnenschlüssel und bewahre ihn für die Ausgangstür. Beide Adern treffen hinten zusammen.

Geprüfter Durchlauf: 144 Takte / 14.4 Sekunden, 6 Kristallpunkte, 16 Wertungspunkte. Replay: public/replays/94.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXEXXXXXXXXXXXXXX
XXXXXXXXXXXXXX.XXXXXXXXXXXXXX
XXXXXXXXXXXXXXP.#·XXXXXXXXXXX
XXXXXX.................XXXXXX
XXXXXX.XXXXXXXXXXXXXXX.XXXXXX
XXXXXX.XXXXXXXXXXXXXXX.XXXXXX
XXX....XXXXXXXXXXXXXXX.R·.XXX
XXX...XXXXXXXXXXXXXXXXXX·.XXX
XXXDX.XXXXXXXXXXXXXXXXXXX...X
XXXXX.XXXXXXXXXXXXXXXXXXXDX.X
XXX.X.XXXXXXXXXXXXXXXXXXXXX.X
XXX....XXXXXXXXXXXXXXXXXX.X.X
XXXDXX.XXXXXXXXXXXXXXXXXX...X
XXXXXX.XXXXXXX.......D....XXX
XXX.XX.XXXXXXX.XXXXXXXXXXXXXX
XXX............XXXXXXXXXXXXXX
XXXXXXXXXXXXXX#XXXXXXXXXXXXXX
XXXXXXXXXXXXXX·XXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Schlüsselträger:
```json
[
  {
    "id": "first",
    "seal": "sun",
    "x": 17,
    "y": 3,
    "direction": "left"
  },
  {
    "id": "return",
    "seal": "sun",
    "x": 14,
    "y": 18,
    "direction": "up"
  }
]
```

```json
{
  "keys": [],
  "portals": [],
  "doors": [
    {
      "id": "access-west",
      "seal": "sun",
      "x": 6,
      "y": 5
    },
    {
      "id": "access-east",
      "seal": "sun",
      "x": 22,
      "y": 5
    },
    {
      "id": "exit",
      "seal": "sun",
      "x": 14,
      "y": 2
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
wait 30
key first
walk 6 6
harvest 2 7 5 10
key return
walk 6 6
walk 14 1
```

## 95 – Unter dem Edelsteinregen

Zwei Ladungen, ein veränderlicher Zugang.. 23 × 18 Felder, Quote 4, 50 Sekunden, Schwierigkeit 3/3.

A öffnet den breiten Fang: Smaragd im freien Schacht, Fels im Treibsand. B schickt den Diamanten in den Seitenfang an der Säure. Holst du B zuerst, bleibt die Querung frei. Nach A musst du den abgelagerten Fels nach rechts versetzen, um den unteren Randstollen zu erreichen. Du darfst beide Ladungen erst zur Ruhe kommen lassen.

Hinweis: A öffnet den breiten Fang: Smaragd im freien Schacht, Fels im Treibsand. B schickt den Diamanten in den Seitenfang an der Säure. Holst du B zuerst, bleibt die Querung frei. Nach A musst du den abgelagerten Fels nach rechts versetzen, um den unteren Randstollen zu erreichen. Du darfst beide Ladungen erst zur Ruhe kommen lassen.

Geprüfter Durchlauf: 70 Takte / 7.0 Sekunden, 4 Kristallpunkte, 4 Wertungspunkte. Replay: public/replays/95.json.

```text
XXXXXXXXXXXXXXXXXXXXXXX
X#####################X
X#####################X
X######MR######DR#####X
X##E##################X
X##P###··######··#####X
X##·###·:######··#####X
X##·###··######·:#####X
X##·###··######··#####X
X##·###··######··#####X
X##·················##X
X########·#####··##·##X
X########·####····#·##X
X########·#####··!#·##X
X########········!··##X
X#####################X
X#####################X
XXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "gates": [
    {
      "id": "A-gem",
      "label": "A-gem",
      "x": 7,
      "y": 4,
      "open": false
    },
    {
      "id": "A-rock",
      "label": "A-rock",
      "x": 8,
      "y": 4,
      "open": false
    },
    {
      "id": "B-gem",
      "label": "B-gem",
      "x": 15,
      "y": 4,
      "open": false
    },
    {
      "id": "B-rock",
      "label": "B-rock",
      "x": 16,
      "y": 4,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "A",
      "label": "A",
      "x": 2,
      "y": 6,
      "gates": [
        "A-gem",
        "A-rock"
      ],
      "dispensers": []
    },
    {
      "id": "B",
      "label": "B",
      "x": 2,
      "y": 8,
      "gates": [
        "B-gem",
        "B-rock"
      ],
      "dispensers": []
    }
  ],
  "dispensers": []
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 3 6
use left
walk 3 8
use left
wait 20
walk 7 10
move right
move right
move right
walk 9 14
walk 15 14
snap up
walk 9 10
walk 3 4
```

## 96 – Der zweite Durchbruch

Der erste Zugang verschwindet hinter der Ernte.. 28 × 18 Felder, Quote 7, 75 Sekunden, Schwierigkeit 3/3.

B ruft den einzigen Bohrer. Er öffnet den senkrechten Eingang und später den östlichen Rückstieg. Z lenkt ihn danach in den Seitenumlauf; schalte zurück, sobald er ganz darin ist. In der oberen Bucht erst die Erde neben dem Diamanten entfernen, dann sofort den Diamanten greifen: Der nachfolgende Fels verschließt unten deinen Eingang. Ohne Umlenkung brauchst du die vorher ausgegrabene Fangtasche unter der unterhöhlten Felslast.

Hinweis: B ruft den einzigen Bohrer. Er öffnet den senkrechten Eingang und später den östlichen Rückstieg. Z lenkt ihn danach in den Seitenumlauf; schalte zurück, sobald er ganz darin ist. In der oberen Bucht erst die Erde neben dem Diamanten entfernen, dann sofort den Diamanten greifen: Der nachfolgende Fels verschließt unten deinen Eingang. Ohne Umlenkung brauchst du die vorher ausgegrabene Fangtasche unter der unterhöhlten Felslast.

Geprüfter Durchlauf: 204 Takte / 20.4 Sekunden, 7 Kristallpunkte, 7 Wertungspunkte. Replay: public/replays/96.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
X##########################X
X###########·············##X
X###########·##########·###X
X#########R#·###R######··##X
X#########D#·###R######·###X
X#########.··##·H#·······##X
X########··#####·#H#####·##X
X########:R###E····#··##·##X
X#####····####P#.·#·#·##·##X
X#####·##H####·#··#···##·##X
X#####·##······#########·##X
X#####·#################·##X
X#####·#################·##X
X#####···················##X
X#######·###·####·####·####X
X#######M###M####M####M####X
XXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "pits": [
    {
      "id": "worker",
      "label": "B",
      "x": 9,
      "y": 12,
      "direction": "up",
      "delay": 1,
      "interval": 0,
      "maxAlive": 1,
      "stock": 1,
      "active": false
    }
  ]
}
```

```json
{
  "keys": [],
  "doors": [],
  "portals": []
}
```

```json
{
  "gates": [
    {
      "id": "left",
      "label": "left",
      "x": 15,
      "y": 7,
      "open": true
    },
    {
      "id": "loop",
      "label": "loop",
      "x": 19,
      "y": 8,
      "open": false
    }
  ],
  "dispensers": [],
  "levers": [
    {
      "id": "B",
      "label": "B",
      "x": 13,
      "y": 10,
      "gates": [],
      "dispensers": [],
      "pits": [
        "worker"
      ]
    },
    {
      "id": "Z",
      "label": "Z",
      "x": 23,
      "y": 7,
      "gates": [
        "left",
        "loop"
      ],
      "dispensers": []
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 14 10
use left
clear 9 10
wait 60
walk 8 16
walk 12 16
walk 17 16
walk 22 16
walk 24 7
use left
walk 11 6
snap left
snap left
walk 24 7
until 21 9 beetle
use left
walk 18 6
clear 18 7
walk 15 8
walk 14 8
```

## 97 – Ein Stellplatz für zwei

Zwei Portalpaare erschließen die Schiebeseiten.. 17 × 13 Felder, Quote 6, 45 Sekunden, Schwierigkeit 3/3.

Schiebe A in den kurzen Wasserschacht auf den gemeinsamen Stellplatz. Das obere Portal bringt dich hinter B. Versetze B einmal nach links, benutze das zweite Portal und schiebe A in die linke Endnische. Dann kannst du B für den Heimweg auf denselben Stellplatz schieben. Eine kürzere Alternative ist möglich: Schiebe B von innen zurück nach rechts. Kein Portal transportiert Felsen.

Hinweis: Schiebe A in den kurzen Wasserschacht auf den gemeinsamen Stellplatz. Das obere Portal bringt dich hinter B. Versetze B einmal nach links, benutze das zweite Portal und schiebe A in die linke Endnische. Dann kannst du B für den Heimweg auf denselben Stellplatz schieben. Eine kürzere Alternative ist möglich: Schiebe B von innen zurück nach rechts. Kein Portal transportiert Felsen.

Geprüfter Durchlauf: 18 Takte / 1.8 Sekunden, 6 Kristallpunkte, 6 Wertungspunkte. Replay: public/replays/97.json.

```text
XXXXXXXXXXXXXXXXX
X###############X
X###############X
X###############X
X###############X
X######·########X
X####PR··#######X
X#######~·#·####X
X#####·····R·###X
X######D#ED#####X
X###############X
X###############X
XXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

```json
{
  "keys": [],
  "doors": [],
  "portals": [
    {
      "id": "p1a",
      "pair": "work",
      "x": 7,
      "y": 5
    },
    {
      "id": "p1b",
      "pair": "work",
      "x": 12,
      "y": 8
    },
    {
      "id": "p2a",
      "pair": "return",
      "x": 11,
      "y": 7
    },
    {
      "id": "p2b",
      "pair": "return",
      "x": 9,
      "y": 7
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
move right
move right
walk 12 8
move left
walk 9 7
until 8 8 rock
wait 1
walk 9 8
move left
move left
snap down
walk 11 7
walk 11 8
move left
snap down
move left
move down
```

## 98 – Begegnung auf dem Heimweg

Zwei geöffnete Umläufe, ein letzter Diamant.. 21 × 13 Felder, Quote 5, 90 Sekunden, Schwierigkeit 3/3.

Die beiden Smaragde verschließen getrennte Käferumläufe. Berge beide und kehre über den äußeren Stollen zum Abwurf zurück. Beobachte die Farben: Erst die Fusion schafft den Kristallkäfer für den letzten Diamanten. Warte seitlich über der Abwurfspur und löse den einzigen Fels erst im richtigen Moment. Ein verpasster Umlauf lässt sich nachholen; Formenwechsel bleiben möglich. Der Sand hält den Diamanten, ein Fehlwurf sinkt dagegen in die Säure.

Hinweis: Die beiden Smaragde verschließen getrennte Käferumläufe. Berge beide und kehre über den äußeren Stollen zum Abwurf zurück. Beobachte die Farben: Erst die Fusion schafft den Kristallkäfer für den letzten Diamanten. Warte seitlich über der Abwurfspur und löse den einzigen Fels erst im richtigen Moment. Ein verpasster Umlauf lässt sich nachholen; Formenwechsel bleiben möglich. Der Sand hält den Diamanten, ein Fehlwurf sinkt dagegen in die Säure.

Geprüfter Durchlauf: 137 Takte / 13.7 Sekunden, 5 Kristallpunkte, 15 Wertungspunkte. Replay: public/replays/98.json.

```text
XXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXX
XX..........XXXXXXXXX
XX.XXXXXXXR.XXXXXXXXX
XX.X>··XXX..XX··lXXXX
XX.X·X·XXX·XXX·X·XXXX
XX.X···M·····M···XXXX
XX.XXXXX.X:X.XXXXXXXX
XX.XXXXX.X!X.XXXXXXXX
XX.XXXXX.XXX.XXXXXXXX
XX........P..XXXXXXXX
XXXEXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 8 7
snap up
walk 8 6
snap left
walk 8 10
walk 12 7
snap up
walk 12 6
snap right
walk 12 10
walk 2 10
walk 2 2
walk 11 4
strike crystal-crawler left
harvest 4 4 13 3
walk 3 11
```

## 99 – Lass ihn liegen

Eine Stütze ist wertvoller als ihre Punkte.. 17 × 13 Felder, Quote 6, 60 Sekunden, Schwierigkeit 3/3.

Lass den Diamanten unter der Felslast liegen. Der Sand trägt ihn, lässt aber einen freigegebenen Fels durch. Stahlwangen verhindern vorheriges Abrollen. Die Seitenader reicht vollständig für die Quote; beide Arbeitsnischen bleiben erreichbar, wenn ein Kristall verrutscht. Kehre unten zurück: Der gefallene Fels würde direkt vor dem Ausgang stecken bleiben.

Hinweis: Lass den Diamanten unter der Felslast liegen. Der Sand trägt ihn, lässt aber einen freigegebenen Fels durch. Stahlwangen verhindern vorheriges Abrollen. Die Seitenader reicht vollständig für die Quote; beide Arbeitsnischen bleiben erreichbar, wenn ein Kristall verrutscht. Kehre unten zurück: Der gefallene Fels würde direkt vor dem Ausgang stecken bleiben.

Geprüfter Durchlauf: 19 Takte / 1.9 Sekunden, 6 Kristallpunkte, 6 Wertungspunkte. Replay: public/replays/99.json.

```text
XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXRXXX
XXX··········DXXX
XXX·XXXXXXXXX:XXX
XXXPXXXXXXXXX·XXX
XXX·XXXXXXXXX·XXX
XXX····.······EXX
XXX..D..XXXXXXXXX
XXXM.M.MXXXXXXXXX
XXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
harvest 3 9 5 2
walk 14 8
```

## 100 – Das Herz des Berges

Das Herz des Berges. 27 × 20 Felder, Quote 10, 180 Sekunden, Schwierigkeit 3/3.

Bereite den Runenauslass vor. Schiebe den Fels unter die Wurzelmündung, warte auf die grabende Form, dann öffne A und folge dem Grabekäfer. B schließt die Wurzelkammer und lässt das Wasser ab. Berge unten drei Diamanten und den Schlüssel. Nach der Versteinerung erreichst du durch die Schlüsseltür die andere Seite des Schutzsteins. Schiebe ihn nach links in den Runenschacht, hole den letzten Smaragd und kehre zum Ausgang zurück.

Hinweis: Bereite den Runenauslass vor. Schiebe den Fels unter die Wurzelmündung, warte auf die grabende Form, dann öffne A und folge dem Grabekäfer. B schließt die Wurzelkammer und lässt das Wasser ab. Berge unten drei Diamanten und den Schlüssel. Nach der Versteinerung erreichst du durch die Schlüsseltür die andere Seite des Schutzsteins. Schiebe ihn nach links in den Runenschacht, hole den letzten Smaragd und kehre zum Ausgang zurück.

Geprüfter Durchlauf: 163 Takte / 16.3 Sekunden, 10 Kristallpunkte, 15 Wertungspunkte. Replay: public/replays/100.json.

```text
XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXX···XXXWXX#XXXXXXXXXXXXX
XXXX··2#H#H#H··#······XXXXX
XXXXE#XXXX·XXX.X·XXXX·XXXXX
XXXX·P··R····X.X······XXXXX
XXXX.#·XXXXX.X.XXXXXXXXXXXX
XXXX.X·XXXXX...........XXXX
XXXX.X#XXXXXXX~XXXXXXX.XXXX
XXXX.X.XXXXXXX~XXXXXXX.XXXX
XXXX...XXXXXXX~XXXXXXX#XXXX
XXXXXXXXXXXXXX~XXXX·XX.XXXX
XXXXXXXXXXXXXX.XD.D~XX.XXXX
XXXXXXXXXXXXXX.........XXXX
XXXXXXXXXXXXXXXXX.XX#XXXXXX
XXXXXXXXXXXXXXXXX...DXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX
XXXXXXXXXXXXXXXXXXXXXXXXXXX
```

In der Karte steht · für einen leeren Gang.

Zauberwände: Die angegebenen # Felder werden als Runenwand dargestellt; durationTicks zählt 100-ms-Takte.
```json
{
  "groups": [
    {
      "id": "heart-rune",
      "label": "H",
      "durationTicks": 100,
      "tiles": [
        {
          "x": 6,
          "y": 8
        }
      ]
    }
  ]
}
```

Schlüsselträger:
```json
[
  {
    "id": "heart-key",
    "seal": "sun",
    "direction": "right",
    "x": 19,
    "y": 11
  }
]
```

```json
{
  "keys": [],
  "doors": [
    {
      "id": "return-door",
      "seal": "sun",
      "x": 12,
      "y": 6
    }
  ],
  "portals": []
}
```

```json
{
  "dispensers": [],
  "gates": [
    {
      "id": "release",
      "label": "A",
      "x": 7,
      "y": 3,
      "open": false
    },
    {
      "id": "follow",
      "label": "A",
      "x": 5,
      "y": 4,
      "open": false
    },
    {
      "id": "west-root",
      "label": "B",
      "x": 9,
      "y": 3,
      "open": true
    },
    {
      "id": "east-root",
      "label": "B",
      "x": 11,
      "y": 3,
      "open": true
    },
    {
      "id": "worker-stop",
      "label": "B",
      "x": 15,
      "y": 3,
      "open": true
    },
    {
      "id": "return-gate",
      "label": "C",
      "x": 22,
      "y": 10,
      "open": false
    }
  ],
  "levers": [
    {
      "id": "release-control",
      "label": "A",
      "x": 5,
      "y": 6,
      "gates": [
        "release",
        "follow"
      ],
      "dispensers": [],
      "view": {
        "x": 3,
        "y": 1,
        "width": 10,
        "height": 7
      }
    },
    {
      "id": "drain",
      "label": "B",
      "x": 13,
      "y": 2,
      "gates": [
        "west-root",
        "east-root",
        "worker-stop"
      ],
      "dispensers": [],
      "view": {
        "x": 8,
        "y": 1,
        "width": 15,
        "height": 12
      }
    },
    {
      "id": "return-control",
      "label": "C",
      "x": 20,
      "y": 14,
      "gates": [
        "return-gate"
      ],
      "dispensers": [],
      "view": {
        "x": 16,
        "y": 9,
        "width": 8,
        "height": 8
      }
    }
  ]
}
```


Lösungsskript (Koordinaten ab 0 einschließlich Außenwand):

```text
walk 4 10
walk 6 10
snap up
walk 7 5
move right
move right
walk 5 5
until 6 3 digger
use down
walk 5 3
clear 8 3
walk 7 3
clear 10 3
walk 9 3
clear 12 3
walk 11 3
walk 13 3
until 16 3 beetle
use up
walk 14 13
harvest 16 12 5 4
walk 20 15
use up
key heart-key
walk 22 13
walk 22 7
walk 12 7
walk 12 5
walk 11 5
move left
move left
move left
move left
walk 4 10
harvest 6 9 1 2
walk 4 4
```

## Weitere Lösungswege

### 03 · Oberen Erzast ansehen

[Zeitgebundene Aufnahme](../public/replays/03-upper.json)

```text
walk 13 9
walk 13 8
snap up
walk 13 9
walk 11 9
walk 11 7
move right
walk 12 4
walk 12 2
walk 10 2
walk 9 4
walk 14 4
walk 16 4
walk 18 4
walk 20 2
```

### 04 · Nach rechts abrollen

[Zeitgebundene Aufnahme](../public/replays/04-right.json)

```text
walk 15 7
snap left
wait 6
walk 12 9
walk 12 12
walk 8 12
walk 12 12
walk 12 9
walk 14 6
walk 11 3
walk 6 9
walk 6 15
walk 23 15
walk 23 12
walk 20 12
```

### 04 · Nach frühem Abwurf weiter

[Zeitgebundene Aufnahme](../public/replays/04-recovery.json)

```text
walk 11 7
snap right
wait 6
walk 12 6
walk 11 3
walk 17 3
walk 18 2
walk 21 5
walk 19 5
walk 14 9
walk 14 12
walk 20 12
```

### 05 · Farbwechsel beobachten

[Zeitgebundene Aufnahme](../public/replays/05-observe.json)

```text
walk 12 6
wait 54
walk 16 6
walk 18 6
walk 20 6
walk 22 6
walk 24 6
walk 24 3
```

### 07 · Eine Runde abwarten

[Zeitgebundene Aufnahme](../public/replays/07-observed.json)

```text
walk 16 5
wait 90
walk 16 7
snap right
walk 16 5
strike beetle right
walk 10 5
walk 10 10
walk 16 10
move right
move right
move right
move right
move right
move right
move right
wait 6
walk 23 14
walk 21 14
walk 16 14
walk 10 14
walk 6 14
walk 6 12
```

### 08 · Gemischte Sammelrunde

[Zeitgebundene Aufnahme](../public/replays/08-mixed.json)

```text
harvest 8 5 11 7
harvest 20 9 11 11
harvest 8 5 11 15
walk 33 21
walk 33 3
```

### 10 · Felsfalle ansehen

[Zeitgebundene Aufnahme](../public/replays/10-crush.json)

```text
walk 7 5
walk 12 20
walk 12 19
snap up
walk 12 20
walk 10 20
walk 10 18
move right
walk 11 12
walk 12 12
walk 14 12
walk 16 12
walk 18 12
walk 19 12
walk 19 13
snap right
wait 12
walk 19 12
walk 21 12
walk 23 12
walk 25 12
walk 24 12
walk 24 8
walk 26 8
wait 0
move right
walk 26 8
walk 25 8
walk 25 3
walk 30 3
walk 30 6
strike beetle right
wait 5
walk 30 3
walk 25 3
walk 25 8
walk 27 8
walk 27 9
walk 27 10
walk 29 10
walk 29 8
walk 30 8
move right
move right
move right
move right
walk 34 6
walk 34 4
walk 36 3
walk 37 3
```

### 100 · Durch den trockenen Abstieg zurück

[Zeitgebundene Aufnahme](../public/replays/100-drainedReturn.json)

```text
walk 4 10
walk 6 10
snap up
walk 7 5
move right
move right
walk 5 5
until 6 3 digger
use down
walk 5 3
clear 8 3
walk 7 3
clear 10 3
walk 9 3
clear 12 3
walk 11 3
walk 13 3
until 16 3 beetle
use up
walk 14 13
harvest 16 12 5 4
key heart-key
walk 14 13
walk 14 7
walk 12 7
walk 12 5
walk 11 5
move left
move left
move left
move left
walk 4 10
harvest 6 9 1 2
walk 4 4
```

### 12 · Zuerst die Ostseite queren

[Zeitgebundene Aufnahme](../public/replays/12-eastFirst.json)

```text
walk 14 5
until 18 10 beetle
use right
walk 15 7
cross right 13
harvest 21 11 13 13
walk 28 7
cross left 13
harvest 2 11 12 13
walk 15 7
cross right 13
walk 34 24
```

### 14 · Ostrevier ansehen

[Zeitgebundene Aufnahme](../public/replays/14-east.json)

```text
harvest 32 3 14 10
harvest 29 20 17 8
walk 23 13
use up
harvest 22 2 8 9
walk 24 16
```

### 14 · Galerieroute ansehen

[Zeitgebundene Aufnahme](../public/replays/14-gallery.json)

```text
harvest 32 3 14 10
walk 23 13
use up
harvest 2 2 18 25
harvest 22 2 8 9
walk 24 16
```

### 14 · Werkstattroute ansehen

[Zeitgebundene Aufnahme](../public/replays/14-workshop.json)

```text
harvest 32 3 14 10
harvest 29 20 17 8
walk 23 13
use up
harvest 2 2 18 25
walk 24 16
```

### 16 · Lange Umlenkung ansehen

[Zeitgebundene Aufnahme](../public/replays/16-long.json)

```text
walk 13 9
use right
walk 13 10
walk 13 16
walk 30 16
walk 30 12
until 32 4 beetle
snap up
walk 31 12
until 29 16 beetle
walk 30 10
walk 27 9
harvest 25 6 7 3
walk 30 10
walk 30 16
cross left 17
cross up 7
use right
cross up 2
walk 12 7
use down
trap P up
walk 3 8
```

### 16 · Nach frühem Schließen öffnen

[Zeitgebundene Aufnahme](../public/replays/16-reopen.json)

```text
walk 13 10
snap right
walk 12 7
use down
use up
use up
trap P up
harvest 4 19 22 3
walk 3 8
```

### 17 · Schacht nachträglich vorbereiten

[Zeitgebundene Aufnahme](../public/replays/17-recovery.json)

```text
walk 17 18
harvest 23 4 19 25
walk 35 18
use up
walk 19 12
move left
walk 35 18
use up
walk 17 13
snap up
walk 35 18
use up
walk 19 12
move left
wait 3
walk 3 12
walk 3 5
```

### 18 · Abkürzung ansehen

[Zeitgebundene Aufnahme](../public/replays/18-shortcut.json)

```text
walk 11 10
move right
move right
move right
move right
move right
move right
move right
move right
move right
move right
wait 8
walk 21 4
harvest 23 3 18 13
walk 42 27
walk 39 27
snap up
walk 42 32
walk 30 32
walk 37 26
move right
walk 38 20
use up
harvest 29 16 17 20
walk 30 14
walk 8 14
walk 8 20
walk 3 21
```

### 21 · Westen zuerst abbauen

[Zeitgebundene Aufnahme](../public/replays/21-westFirst.json)

```text
walk 2 3
walk 2 2
walk 4 2
strike key-first right
key key-first
harvest 4 6 13 17
walk 26 29
walk 26 27
walk 23 27
strike key-link left
key key-link
walk 21 15
move left
quota 4 6 36 24
walk 20 14
```

### 22 · Unteres Ufer erkunden

[Zeitgebundene Aufnahme](../public/replays/22-lowerBank.json)

```text
walk 4 21
walk 9 12
walk 14 7
move left
walk 24 3
walk 25 8
walk 21 8
walk 21 15
walk 28 15
walk 28 22
walk 32 22
walk 32 18
walk 31 17
move left
walk 5 9
walk 4 7
```

### 22 · Für die Beute zurückkehren

[Zeitgebundene Aufnahme](../public/replays/22-secondCrossing.json)

```text
walk 4 21
walk 9 12
walk 14 7
move left
walk 24 3
walk 25 8
walk 21 8
walk 21 15
walk 28 15
walk 29 17
move right
walk 5 9
walk 4 8
move up
walk 9 9
move right
walk 28 22
walk 32 22
walk 32 18
walk 31 17
move left
walk 5 9
walk 4 7
```

### 23 · Langen Rückweg ansehen

[Zeitgebundene Aufnahme](../public/replays/23-longReturn.json)

```text
walk 8 6
snap right
walk 18 5
walk 24 5
walk 24 12
walk 19 12
walk 3 3
```

### 24 · Ostrevier ansehen

[Zeitgebundene Aufnahme](../public/replays/24-east.json)

```text
walk 27 34
walk 25 34
walk 25 30
walk 27 30
strike key-choice right
key key-choice
walk 24 30
walk 24 28
walk 22 28
strike key-exit left
key key-exit
walk 34 18
harvest 37 3 16 20
walk 41 24
snap left
walk 38 22
walk 37 24
walk 38 24
move right
harvest 36 24 17 12
harvest 22 30 10 1
harvest 23 5 9 26
walk 27 3
```

### 25 · Zwergenvorraum ansehen

[Zeitgebundene Aufnahme](../public/replays/25-discovery.json)

```text
walk 4 13
move down
walk 22 6
move up
harvest 13 5 5 5
walk 16 17
use down
walk 20 17
move right
walk 9 3
```

### 26 · Obere Ader zuerst abbauen

[Zeitgebundene Aufnahme](../public/replays/26-upperFirst.json)

```text
walk 12 7
snap right
wait 6
harvest 3 3 9 2
walk 14 6
```

### 28 · Versäumtes Erz nachholen

[Zeitgebundene Aufnahme](../public/replays/28-catchUp.json)

```text
walk 27 19
use left
walk 36 28
walk 36 26
walk 40 26
strike key-exit right
key key-exit
harvest 4 22 49 16
walk 54 26
use left
walk 54 6
move up
walk 54 26
use left
walk 27 19
use left
harvest 4 3 47 13
walk 27 19
use left
walk 54 26
use left
walk 54 5
```

### 30 · Kern zuerst erkunden

[Zeitgebundene Aufnahme](../public/replays/30-scoutFirst.json)

```text
walk 22 6
move right
walk 42 16
walk 42 11
walk 39 11
walk 40 17
walk 39 16
move left
walk 10 32
walk 10 30
walk 14 30
strike key-prepare right
key key-prepare
walk 17 14
walk 15 14
walk 12 14
strike key-exit left
key key-exit
harvest 4 6 21 33
walk 21 18
use left
walk 22 6
move right
walk 42 16
walk 42 11
walk 37 11
harvest 31 5 6 16
harvest 42 5 11 16
walk 40 17
walk 40 25
walk 42 25
harvest 42 29 11 4
walk 52 38
harvest 29 27 24 12
walk 4 3
```

### 32 · Über den Ostbogen zurück

[Zeitgebundene Aufnahme](../public/replays/32-bend.json)

```text
walk 7 12
walk 9 8
walk 19 12
walk 20 6
clear 9 4
walk 22 5
walk 4 4
```

### 32 · Durchbruch am Start abwarten

[Zeitgebundene Aufnahme](../public/replays/32-waitFirst.json)

```text
clear 9 4
walk 7 12
walk 9 8
walk 19 12
walk 20 6
walk 22 5
walk 4 4
```

### 33 · Westen vor der Abschaltung

[Zeitgebundene Aufnahme](../public/replays/33-western.json)

```text
harvest 3 6 9 18
clear 23 8
walk 24 5
use left
quota 20 5 22 20
quota 3 6 39 18
walk 3 3
```

### 34 · Andere Route ansehen

[Zeitgebundene Aufnahme](../public/replays/34-alternative.json)

```text
walk 8 13
use down
harvest 3 5 16 22
until 26 17 beetle
walk 31 14
until 26 17 beetle
use left
walk 36 4
walk 36 6
walk 38 6
strike sun right
key sun
until 32 29 beetle
walk 35 29
until 32 29 beetle
use down
walk 15 32
walk 15 31
walk 15 27
walk 16 27
strike moon right
key moon
harvest 22 4 25 9
harvest 16 27 29 6
walk 3 3
```

### 34 · Außenweg ohne G3

[Zeitgebundene Aufnahme](../public/replays/34-outer.json)

```text
walk 8 13
use down
harvest 3 5 16 22
until 26 17 beetle
walk 31 14
until 26 17 beetle
use left
until 32 27 beetle
walk 35 29
until 32 29 beetle
walk 15 32
walk 15 31
walk 15 27
walk 16 27
strike moon right
key moon
walk 36 4
walk 36 6
walk 38 6
strike sun right
key sun
harvest 22 4 25 9
harvest 16 27 29 6
walk 3 3
```

### 36 · Andere Route ansehen

[Zeitgebundene Aufnahme](../public/replays/36-alternative.json)

```text
harvest 1 1 27 34
walk 27 18
use right
harvest 28 1 27 34
harvest 1 1 54 34
walk 54 1
```

### 36 · Im Norden beginnen

[Zeitgebundene Aufnahme](../public/replays/36-north.json)

```text
harvest 1 1 54 17
walk 27 18
use right
harvest 1 18 54 17
harvest 1 1 54 34
walk 54 1
```

### 39 · Von unten ernten

[Zeitgebundene Aufnahme](../public/replays/39-lower.json)

```text
walk 8 19
use left
wait 12
harvest 8 20 29 10
harvest 3 5 33 25
walk 3 3
```

### 41 · Obere Erdader

[Zeitgebundene Aufnahme](../public/replays/41-upper.json)

```text
walk 7 3
walk 7 2
harvest 7 2 19 1
walk 25 3
walk 25 4
```

### 42 · Rettung und Erznische

[Zeitgebundene Aufnahme](../public/replays/42-rescue.json)

```text
walk 14 6
use down
rescue
harvest 8 11 8 1
walk 3 17
harvest 7 13 9 4
walk 28 13
```

### 42 · Während der Reife sammeln

[Zeitgebundene Aufnahme](../public/replays/42-hatch.json)

```text
walk 14 6
use down
harvest 8 11 8 1
walk 3 17
harvest 7 13 9 4
walk 3 4
snap left
walk 3 17
walk 20 17
harvest 22 12 7 5
walk 28 13
```

### 43 · Käfer am Zündtor

[Zeitgebundene Aufnahme](../public/replays/43-blast.json)

```text
walk 12 5
blast beetle down
walk 7 3
walk 3 16
harvest 12 13 1 1
walk 16 13
harvest 17 12 5 6
walk 24 15
walk 24 12
equip
snap up
walk 24 15
equip
harvest 24 13 8 6
harvest 33 5 1 1
walk 24 15
harvest 23 8 7 5
walk 32 4
```

### 43 · Erdnaht am zweiten Netz

[Zeitgebundene Aufnahme](../public/replays/43-seam.json)

```text
walk 7 3
walk 12 10
walk 13 10
equip
snap right
walk 12 10
cool
equip
harvest 14 8 8 4
harvest 17 12 5 6
harvest 24 13 8 6
walk 31 15
walk 33 15
walk 33 4
walk 32 4
```

### 44 · Kluft und Außenschacht

[Zeitgebundene Aufnahme](../public/replays/44-west.json)

```text
walk 22 5
harvest 19 3 8 6
walk 26 4
use up
walk 22 5
walk 16 5
walk 16 13
walk 16 22
walk 23 22
harvest 22 19 14 6
walk 37 22
walk 37 17
walk 37 4
```

### 44 · Netzfeld und Felsgalerie

[Zeitgebundene Aufnahme](../public/replays/44-east.json)

```text
walk 8 10
walk 26 13
walk 27 13
equip
snap right
walk 25 13
cool
equip
harvest 28 10 9 7
walk 16 22
walk 23 22
equip
snap right
walk 21 22
cool
equip
harvest 22 19 14 6
walk 37 4
```

### 45 · Spinnenkammer zuerst

[Zeitgebundene Aufnahme](../public/replays/45-earlyChamber.json)

```text
walk 6 9
walk 9 11
use down
clear 24 14
walk 16 13
use up
walk 17 17
equip
snap down
walk 17 16
cool
equip
walk 24 14
walk 29 17
harvest 27 19 14 7
walk 30 14
equip
snap left
walk 30 19
cool
equip
walk 30 13
equip
snap right
walk 30 19
cool
equip
harvest 31 8 9 6
walk 11 20
```

### 46 · Kokonbergung

[Zeitgebundene Aufnahme](../public/replays/46-cocoon.json)

```text
walk 7 6
strike crystal-crawler right
walk 10 10
walk 30 7
walk 23 7
walk 23 9
walk 24 9
use up
walk 23 9
walk 23 7
walk 30 7
harvest 19 24 8 5
walk 26 7
walk 26 10
equip
snap down
walk 26 8
cool
equip
key sun-46
walk 31 10
walk 30 15
walk 38 22
harvest 33 22 11 7
walk 45 4
```

### 47 · Ostzugang

[Zeitgebundene Aufnahme](../public/replays/47-eastExit.json)

```text
walk 26 16
use up
walk 28 16
use up
walk 8 5
harvest 5 3 12 8
walk 19 16
walk 29 16
equip
snap up
walk 27 16
cool
equip
walk 41 22
harvest 36 22 12 8
harvest 23 3 14 9
walk 20 3
```

### 48 · Westlager während der Bohrung

[Zeitgebundene Aufnahme](../public/replays/48-expanded.json)

```text
walk 10 12
use right
walk 5 22
walk 9 25
walk 10 12
use right
clear 31 13
walk 10 11
use right
walk 35 15
walk 36 17
use right
harvest 35 19 16 11
walk 52 27
walk 18 31
walk 5 6
```

### 49 · Mondwache einspinnen lassen

[Zeitgebundene Aufnahme](../public/replays/49-south.json)

```text
walk 9 14
harvest 5 12 6 5
walk 23 8
strike sun-49 right
key sun-49
walk 22 8
use up
walk 25 9
equip
snap down
walk 23 8
cool
equip
harvest 19 10 11 1
walk 50 19
use left
walk 39 16
use up
walk 36 12
equip
snap right
walk 35 16
cool
equip
walk 37 6
walk 50 6
walk 50 11
equip
snap down
walk 50 8
cool
equip
harvest 37 6 17 8
walk 50 19
walk 47 20
walk 47 21
equip
snap down
walk 47 20
cool
equip
key moon-49
harvest 42 23 13 10
walk 57 4
```

### 50 · Mit P1 im Süden durchbrechen

[Zeitgebundene Aufnahme](../public/replays/50-pitFirst.json)

```text
walk 13 32
use right
wait 28
use right
clear 30 28
walk 13 26
use left
walk 21 27
walk 30 28
walk 28 22
walk 43 12
strike sun-50 right
key sun-50
walk 35 23
use left
walk 30 21
equip
snap up
walk 32 21
cool
equip
walk 38 29
walk 51 18
harvest 41 18 18 11
walk 42 28
equip
move left
snap left
move right
cool
equip
walk 45 31
equip
snap down
walk 43 31
cool
equip
key moon-50
walk 36 29
snap left
wait 1
move left
walk 6 4
```

### 50 · Stützkristall früh bergen

[Zeitgebundene Aufnahme](../public/replays/50-earlySupport.json)

```text
walk 13 12
use left
clear 25 20
walk 25 20
walk 25 19
walk 26 19
walk 28 22
walk 36 29
snap left
wait 1
move left
walk 43 12
strike sun-50 right
key sun-50
walk 35 23
use left
walk 30 21
equip
snap up
walk 32 21
cool
equip
walk 38 29
walk 51 18
harvest 41 18 18 11
walk 42 28
equip
move left
snap left
move right
cool
equip
walk 45 31
equip
snap down
walk 43 31
cool
equip
key moon-50
walk 6 4
```

### 51 · Zuerst die Smaragdader

[Zeitgebundene Aufnahme](../public/replays/51-veinFirst.json)

```text
walk 3 7
move right
wait 1
harvest 6 9 5 1
walk 12 5
snap left
walk 10 6
move right
walk 11 7
```

### 52 · Den Stein in den Ostschacht lenken

[Zeitgebundene Aufnahme](../public/replays/52-patient.json)

```text
walk 8 3
move right
move right
move right
move right
walk 9 3
use up
walk 2 3
walk 16 3
walk 4 8
move left
harvest 3 10 1 1
walk 13 12
```

### 53 · Nach dem Felsen queren

[Zeitgebundene Aufnahme](../public/replays/53-late.json)

```text
walk 7 10
snap right
walk 6 4
move right
walk 5 2
use up
harvest 4 2 4 1
walk 7 10
until 8 10 rock
wait 1
walk 7 10
move right
harvest 6 12 3 1
walk 10 9
walk 14 10
snap left
walk 15 5
move left
walk 16 3
use up
harvest 14 3 5 1
walk 14 9
until 13 10 rock
walk 14 10
move left
harvest 13 12 4 1
walk 3 9
```

### 54 · Durch die östliche Ader

[Zeitgebundene Aufnahme](../public/replays/54-east.json)

```text
walk 11 3
move right
move right
move right
move right
walk 20 5
use left
walk 25 9
snap right
snap right
walk 29 7
snap right
snap right
walk 20 10
use left
walk 18 13
snap left
snap left
walk 21 3
```

### 54 · Nach einem Verlust ans Westufer

[Zeitgebundene Aufnahme](../public/replays/54-recovery.json)

```text
walk 11 3
move right
move right
move right
move right
walk 20 5
use left
walk 25 9
snap right
snap right
walk 29 7
snap right
wait 1
walk 20 10
use left
walk 18 13
snap left
snap left
walk 1 7
use right
walk 3 3
clear 3 6
harvest 4 6 1 1
walk 21 3
```

### 55 · Ostader zuerst, Geröll durch die Bodenklappe

[Zeitgebundene Aufnahme](../public/replays/55-diamondsFirst.json)

```text
walk 16 4
snap left
walk 16 6
wait 1
move left
move left
walk 16 6
use right
walk 2 6
move right
use up
walk 6 16
move right
walk 14 27
use up
walk 15 23
use right
walk 11 23
until 10 23 emerald
snap left
until 10 23 diamond
snap left
walk 14 27
use up
walk 14 27
use up
walk 15 23
use right
walk 9 23
use left
walk 15 23
use right
walk 9 23
until 10 23 diamond
snap right
until 10 23 diamond
snap right
walk 5 27
```

### 56 · Das Tor offen lassen und die Nischen nutzen

[Zeitgebundene Aufnahme](../public/replays/56-follow.json)

```text
walk 8 5
snap down
walk 8 4
use right
walk 11 3
use down
clear 10 9
walk 10 8
until 14 6 beetle
walk 12 7
use down
until 13 6 beetle
until 11 6 beetle
walk 22 6
snap down
walk 17 5
snap up
snap up
until 16 6 beetle
until 18 6 beetle
walk 12 7
use down
walk 5 2
```

### 57 · Am geschützten Fangplatz treffen

[Zeitgebundene Aufnahme](../public/replays/57-safeShot.json)

```text
walk 20 3
move left
until 16 8 crystal-crawler
until 17 8 crystal-crawler
move left
walk 18 10
until 17 10 diamond
snap left
walk 3 12
```

### 57 · Mit dem zweiten Felsen treffen

[Zeitgebundene Aufnahme](../public/replays/57-recovery.json)

```text
walk 8 5
move right
walk 20 3
move left
until 16 8 crystal-crawler
until 17 8 crystal-crawler
move left
walk 18 10
until 17 10 diamond
snap left
walk 3 12
```

### 58 · Über den Außenstollen zurück

[Zeitgebundene Aufnahme](../public/replays/58-detour.json)

```text
walk 9 6
snap right
until 10 6 diamond
move right
walk 11 5
use right
walk 12 3
move right
move right
until 15 6 rock
walk 14 5
walk 17 5
use right
until 10 8 rock
walk 11 8
move left
walk 24 9
strike BRANCH right
walk 24 11
snap right
key BRANCH
walk 28 11
walk 28 15
use left
walk 33 14
snap left
snap left
snap left
clear 30 12
walk 29 12
snap right
walk 33 9
walk 33 8
snap right
walk 38 9
```

### 59 · Mit der unteren Ader beginnen

[Zeitgebundene Aufnahme](../public/replays/59-lowerFirst.json)

```text
walk 6 6
snap right
snap right
snap right
walk 8 9
snap left
walk 3 9
walk 3 12
walk 24 12
walk 25 9
walk 25 6
walk 21 9
snap up
walk 25 9
walk 21 6
snap left
walk 25 6
walk 25 9
walk 22 9
walk 22 8
snap left
harvest 19 7 4 3
walk 25 2
walk 9 3
snap down
move down
snap down
move up
walk 10 9
snap left
walk 25 11
```

### 59 · Ostader direkt an der Stütze fangen

[Zeitgebundene Aufnahme](../public/replays/59-sideCatch.json)

```text
walk 7 3
snap down
move down
snap down
move up
walk 6 9
snap right
walk 3 12
walk 24 12
walk 25 9
walk 25 2
walk 9 3
snap down
move down
snap down
move up
walk 10 9
snap left
walk 25 9
walk 25 6
walk 21 6
snap left
snap left
snap left
walk 21 9
snap left
walk 25 11
```

### 60 · Das Becken früh ablassen

[Zeitgebundene Aufnahme](../public/replays/60-earlyDrain.json)

```text
walk 3 19
use left
walk 6 8
move right
move right
move right
walk 6 4
use right
walk 12 7
snap left
walk 14 7
use up
walk 9 8
move right
walk 17 3
use right
walk 12 7
snap left
snap left
walk 13 11
snap down
walk 14 11
snap down
walk 4 12
use up
walk 9 12
until 10 12 rock
move right
move right
move right
move right
move right
walk 14 18
until 15 18 rock
wait 1
move right
walk 9 15
use right
walk 18 16
snap left
walk 17 16
snap down
walk 21 14
use up
walk 15 18
move right
walk 24 13
use right
walk 18 16
snap left
walk 17 16
snap down
snap down
walk 24 15
use right
clear 19 23
walk 17 23
move left
wait 1
walk 14 23
```

### 61 · Über die Außentreppe zurück

[Zeitgebundene Aufnahme](../public/replays/61-outerStairs.json)

```text
walk 8 4
snap down
walk 14 4
harvest 12 2 3 2
walk 9 4
wait 14
snap left
walk 14 8
walk 3 9
walk 3 4
```

### 61 · Die Naht nach dem Versteinern öffnen

[Zeitgebundene Aufnahme](../public/replays/61-lateCut.json)

```text
walk 14 4
harvest 12 2 3 2
walk 9 4
until 7 6 diamond
move left
snap down
walk 3 4
```

### 62 · Die untere Erztasche mitnehmen

[Zeitgebundene Aufnahme](../public/replays/62-lowerPocket.json)

```text
walk 5 5
move right
move right
move right
harvest 4 10 2 1
until 9 3 diamond
walk 8 3
snap right
walk 12 5
```

### 63 · Beide Ladungen auffangen

[Zeitgebundene Aufnahme](../public/replays/63-bothLoads.json)

```text
walk 13 6
until 7 10 diamond
walk 12 4
use up
walk 13 4
use up
walk 10 9
snap left
walk 14 4
use up
walk 10 9
snap left
walk 12 5
```

### 63 · Nach dem Fehlwurf die zweite Ladung bergen

[Zeitgebundene Aufnahme](../public/replays/63-secondChance.json)

```text
walk 12 4
use up
walk 13 4
use up
wait 5
walk 12 4
use up
walk 13 6
until 7 10 diamond
walk 12 4
use up
walk 14 4
use up
walk 10 9
snap left
walk 12 5
```

### 64 · Die Ostader freihalten

[Zeitgebundene Aufnahme](../public/replays/64-eastVein.json)

```text
walk 8 12
use up
walk 11 12
move up
move right
walk 23 9
harvest 21 9 1 1
walk 22 1
harvest 15 1 1 1
walk 13 3
walk 13 8
walk 17 8
snap up
walk 19 8
snap up
walk 16 2
```

### 64 · Einen Ostdiamanten vor dem Rückzug bergen

[Zeitgebundene Aufnahme](../public/replays/64-earlyRaid.json)

```text
walk 11 12
move up
move right
walk 23 9
walk 13 3
walk 13 8
walk 17 8
snap up
walk 13 7
walk 11 3
walk 11 6
quota 2 6 3 6
walk 16 2
```

### 65 · Der Wache durch den Umlauf folgen

[Zeitgebundene Aufnahme](../public/replays/65-followGuard.json)

```text
walk 16 4
until 10 8 beetle
walk 17 7
walk 10 8
snap down
harvest 11 12 2 1
walk 17 11
walk 17 4
walk 15 5
```

### 66 · Früh pumpen und über den Gegenhang absteigen

[Zeitgebundene Aufnahme](../public/replays/66-farBank.json)

```text
walk 4 2
use down
walk 5 2
use down
clear 10 11
walk 18 2
walk 18 11
walk 13 11
walk 6 5
walk 15 2
walk 19 2
```

### 66 · Ungeschützt über den Gegenhang eilen

[Zeitgebundene Aufnahme](../public/replays/66-rushFarBank.json)

```text
walk 5 2
use down
walk 18 2
walk 18 9
clear 18 10
walk 18 10
clear 18 11
walk 13 11
walk 6 5
walk 19 2
```

### 67 · Die mittlere Bucht abernten

[Zeitgebundene Aufnahme](../public/replays/67-middleBay.json)

```text
walk 6 9
walk 7 24
walk 11 7
use left
walk 11 5
walk 4 5
walk 19 5
walk 20 5
```

### 67 · Bis zum hinteren Diamanten vorstoßen

[Zeitgebundene Aufnahme](../public/replays/67-deepBay.json)

```text
walk 6 9
walk 7 24
walk 21 25
walk 14 7
use left
walk 14 5
walk 20 5
```

### 68 · Den Bohrer wecken lassen und oben zurückkehren

[Zeitgebundene Aufnahme](../public/replays/68-upperReturn.json)

```text
walk 3 7
use right
clear 8 5
wait 16
walk 10 10
harvest 8 10 1 1
harvest 12 10 1 1
walk 12 2
walk 13 2
use up
until 17 5 diamond
walk 17 4
snap down
walk 5 2
```

### 69 · Die ganze Ader bergen

[Zeitgebundene Aufnahme](../public/replays/69-fullSeam.json)

```text
walk 7 10
walk 6 3
use right
until 9 7 diamond
walk 10 7
walk 18 10
walk 18 4
walk 16 7
```

### 70 · Den Ostkern vor der Felsfahrt wecken

[Zeitgebundene Aufnahme](../public/replays/70-earlyPump.json)

```text
walk 11 7
until 8 11 diamond
walk 12 7
use right
walk 9 9
use down
walk 6 7
move right
move right
move right
move right
move right
walk 15 16
walk 16 4
until 12 4 diamond
walk 13 4
snap left
walk 11 8
walk 3 7
```

### 71 · Nach dem Verlust die Reserve nutzen

[Zeitgebundene Aufnahme](../public/replays/71-reserve.json)

```text
walk 6 3
snap right
wait 3
walk 8 6
snap right
walk 8 3
snap right
walk 8 6
harvest 9 6 1 1
harvest 6 8 5 1
walk 5 8
```

### 72 · Mit der Ostzuführung beginnen

[Zeitgebundene Aufnahme](../public/replays/72-eastFirst.json)

```text
walk 5 7
snap right
walk 19 7
snap left
walk 19 4
use up
walk 5 4
use up
harvest 6 7 1 4
harvest 18 7 1 4
harvest 5 12 15 1
walk 12 5
```

### 73 · Den laufenden Strom abernten

[Zeitgebundene Aufnahme](../public/replays/73-stream.json)

```text
walk 11 9
use up
walk 9 13
until 8 13 emerald
snap left
until 8 13 emerald
snap left
until 8 13 emerald
snap left
until 8 13 emerald
snap left
harvest 11 15 2 1
walk 14 10
```

### 74 · Die östliche Werkstatt nutzen

[Zeitgebundene Aufnahme](../public/replays/74-east.json)

```text
walk 23 15
walk 23 16
walk 26 7
use up
walk 23 15
harvest 24 10 1 6
harvest 8 5 1 1
harvest 7 12 1 1
harvest 2 19 1 1
harvest 19 18 1 1
harvest 28 12 1 1
walk 15 6
```

### 74 · Beide Werkstätten verbinden

[Zeitgebundene Aufnahme](../public/replays/74-mixed.json)

```text
walk 4 5
snap right
walk 4 9
harvest 5 8 1 2
walk 23 15
walk 23 16
walk 26 7
use up
walk 23 15
harvest 24 10 1 6
harvest 8 5 1 1
harvest 7 12 1 1
harvest 2 19 1 1
harvest 19 18 1 1
harvest 28 12 1 1
walk 15 6
```

### 74 · Nach Ablauf im Westen nach Osten wechseln

[Zeitgebundene Aufnahme](../public/replays/74-lateSwitch.json)

```text
walk 4 5
snap right
walk 4 9
harvest 5 8 1 2
wait 301
walk 9 9
snap right
wait 4
walk 23 15
walk 23 16
walk 26 7
use up
walk 23 15
harvest 24 10 1 6
harvest 8 5 1 1
harvest 7 12 1 1
harvest 2 19 1 1
harvest 19 18 1 1
harvest 28 12 1 1
walk 15 6
```

### 75 · Die Zusatzladung bergen

[Zeitgebundene Aufnahme](../public/replays/75-extra.json)

```text
walk 7 17
move right
walk 12 9
use up
walk 20 4
walk 20 17
harvest 19 12 1 1
harvest 18 17 1 1
walk 9 17
until 8 17 emerald
snap left
wait 1
snap left
wait 1
snap left
walk 9 17
move left
walk 13 9
use up
walk 20 4
walk 20 17
harvest 19 12 1 1
harvest 18 17 1 1
walk 9 17
until 8 17 emerald
snap left
wait 1
snap left
wait 1
snap left
walk 6 19
walk 4 17
```

### 75 · Das Elfenvorzimmer entdecken

[Zeitgebundene Aufnahme](../public/replays/75-antechamber.json)

```text
walk 20 19
walk 20 19
snap right
walk 7 17
move right
walk 12 9
use up
walk 20 4
walk 20 17
harvest 19 12 1 1
harvest 18 17 1 1
walk 9 17
until 8 17 emerald
snap left
wait 1
snap left
wait 1
snap left
walk 20 19
snap right
walk 6 19
walk 4 17
```

### 76 · Zwei Diamanten herstellen

[Zeitgebundene Aufnahme](../public/replays/76-twoDiamonds.json)

```text
walk 3 3
walk 3 2
use right
walk 3 6
walk 20 6
walk 20 7
walk 18 7
walk 12 7
walk 12 6
walk 3 6
walk 3 9
use right
wait 6
harvest 5 11 15 1
walk 21 11
```

### 77 · Das erste Werkstück als Diamant ernten

[Zeitgebundene Aufnahme](../public/replays/77-spareDiamond.json)

```text
walk 3 3
use right
until 7 9 diamond
walk 6 9
snap right
walk 3 3
use right
walk 3 10
use right
until 7 15 rock
wait 1
walk 6 15
move right
move right
move right
move right
move right
move right
walk 11 15
strike K up
walk 12 22
key K
walk 20 22
walk 22 22
walk 24 22
walk 3 23
```

### 77 · Nach dem Fehlwurf das zweite Werkstück nutzen

[Zeitgebundene Aufnahme](../public/replays/77-missedShotRecovery.json)

```text
walk 3 3
use right
walk 3 10
use right
until 7 15 rock
wait 1
walk 6 15
move right
move right
move right
move right
move right
move right
walk 11 15
use up
wait 10
walk 12 22
move right
walk 11 15
use up
walk 3 3
use right
until 7 15 rock
wait 1
walk 6 15
move right
move right
move right
move right
move right
move right
walk 11 15
strike K up
walk 12 22
key K
walk 20 22
walk 22 22
walk 24 22
walk 3 23
```

### 78 · Die ganze Sandlieferung abwarten

[Zeitgebundene Aufnahme](../public/replays/78-wholeSlowShipment.json)

```text
walk 3 5
use right
walk 3 12
walk 15 25
until 6 27 emerald
wait 30
use left
wait 35
harvest 4 27 12 6
walk 15 31
walk 16 32
```

### 79 · Beim Umlauf der Wache bergen

[Zeitgebundene Aufnahme](../public/replays/79-patrolHarvest.json)

```text
walk 6 5
use left
wait 12
walk 6 7
use left
clear 10 14
walk 6 12
walk 8 14
harvest 10 10 8 5
walk 3 14
```

### 80 · Den Fund am Heimweg zuerst holen

[Zeitgebundene Aufnahme](../public/replays/80-homeOreFirst.json)

```text
walk 3 23
walk 3 6
walk 3 3
use right
walk 3 9
use right
until 6 16 rock
wait 1
walk 5 16
move right
move right
move right
move right
move right
move right
walk 11 15
use up
walk 8 12
use right
walk 11 15
snap right
walk 8 11
use right
walk 11 15
snap right
walk 8 10
use right
walk 11 15
snap right
walk 3 19
use right
walk 11 20
until 12 20 emerald
snap right
walk 3 23
walk 2 23
```

### 80 · Die ganze Ader gemeinsam auffangen

[Zeitgebundene Aufnahme](../public/replays/80-batchHarvest.json)

```text
walk 3 6
walk 3 3
use right
walk 3 9
use right
until 6 16 rock
wait 1
walk 5 16
move right
move right
move right
move right
move right
move right
walk 11 15
use up
walk 8 10
use right
walk 8 11
use right
walk 8 12
use right
walk 11 15
snap right
wait 1
snap right
wait 1
snap right
walk 3 19
use right
walk 11 20
until 12 20 emerald
snap right
walk 3 23
walk 2 23
```

### 81 · Mit der Westtasche

[Zeitgebundene Aufnahme](../public/replays/81-pocket.json)

```text
walk 2 9
walk 5 4
harvest 7 4 5 1
walk 10 4
use up
walk 13 10
```

### 82 · Falsche Parklage von unten lösen

[Zeitgebundene Aufnahme](../public/replays/82-recovery.json)

```text
walk 9 6
move left
walk 14 9
walk 7 8
snap up
move right
wait 3
walk 6 3
use up
walk 3 10
walk 2 12
```

### 83 · Früher Abwurf, untere Bergung

[Zeitgebundene Aufnahme](../public/replays/83-early.json)

```text
walk 4 4
use up
walk 11 12
harvest 7 9 4 2
walk 16 6
```

### 84 · Durch den Geröllhang

[Zeitgebundene Aufnahme](../public/replays/84-east.json)

```text
harvest 15 4 3 1
walk 16 3
use up
harvest 20 9 11 13
walk 18 3
```

### 84 · Beide Erzbezirke verbinden

[Zeitgebundene Aufnahme](../public/replays/84-mixed.json)

```text
harvest 15 4 3 1
harvest 2 7 6 6
walk 16 3
use up
harvest 20 9 8 4
walk 18 3
```

### 85 · Schlüssel für den Wartungsbogen

[Zeitgebundene Aufnahme](../public/replays/85-maintenance.json)

```text
walk 5 6
strike key left
key key
walk 10 13
harvest 5 13 9 6
walk 10 13
use right
walk 13 20
walk 28 4
walk 21 13
walk 28 4
walk 13 20
walk 5 19
```

### 85 · Schlüssel für die Schatzkammer

[Zeitgebundene Aufnahme](../public/replays/85-vault.json)

```text
walk 5 6
strike key left
key key
walk 12 4
use up
walk 21 16
harvest 16 16 10 5
walk 21 5
walk 12 4
use up
walk 5 19
```

### 86 · Wache ohne Umleitung passieren

[Zeitgebundene Aufnahme](../public/replays/86-observe.json)

```text
walk 9 13
harvest 6 10 10 6
walk 3 3
```

### 87 · Beide Ladungen unten bergen

[Zeitgebundene Aufnahme](../public/replays/87-lower.json)

```text
walk 9 14
walk 7 10
use up
walk 4 4
use up
walk 5 4
use up
until 10 14 emerald
walk 9 14
snap right
walk 10 17
snap up
snap up
harvest 10 14 2 5
walk 3 3
```

### 89 · Nach der Verschüttung reparieren

[Zeitgebundene Aufnahme](../public/replays/89-recovery.json)

```text
walk 16 6
use left
walk 6 8
walk 7 6
snap right
wait 2
walk 8 3
snap right
harvest 2 4 5 14
walk 6 18
walk 9 8
move left
move left
wait 2
walk 16 6
use left
walk 19 12
```

### 89 · Sofort hinter den Abwurf wechseln

[Zeitgebundene Aufnahme](../public/replays/89-quickRepair.json)

```text
walk 16 6
use left
walk 6 8
walk 8 7
snap up
move down
move right
wait 2
move left
move left
wait 2
walk 8 3
snap right
harvest 2 4 5 14
walk 16 6
use left
walk 19 12
```

### 91 · Früher Diamant und mittlere Ader

[Zeitgebundene Aufnahme](../public/replays/91-upperMiddle.json)

```text
walk 8 6
snap down
move right
move down
move right
walk 10 10
harvest 11 9 5 3
walk 10 7
move left
walk 3 3
```

### 91 · Diamant erst auf dem Rückweg bergen

[Zeitgebundene Aufnahme](../public/replays/91-upperLate.json)

```text
walk 8 6
snap down
move down
move right
move right
walk 10 10
harvest 11 9 5 3
walk 10 7
move left
move left
walk 3 3
```

### 91 · Früher Diamant und tiefe Ader

[Zeitgebundene Aufnahme](../public/replays/91-upperDeep.json)

```text
walk 8 6
snap down
move right
move down
move right
walk 14 14
move right
move right
walk 16 17
harvest 17 17 2 1
walk 10 7
move left
walk 3 3
```

### 91 · Alle drei Adern bergen

[Zeitgebundene Aufnahme](../public/replays/91-all.json)

```text
walk 8 6
snap down
move right
move down
move right
walk 10 10
harvest 11 9 5 3
walk 14 14
move right
move right
walk 16 17
harvest 17 17 2 1
walk 10 7
move left
walk 3 3
```

### 91 · Vergessenen Stellplatz von unten öffnen

[Zeitgebundene Aufnahme](../public/replays/91-repairUpper.json)

```text
walk 8 6
move right
move down
move right
walk 10 10
harvest 11 9 5 3
walk 6 8
move right
walk 7 7
snap right
walk 6 8
walk 10 7
move left
walk 3 3
```

### 91 · Durch die reparierte Nische zurück

[Zeitgebundene Aufnahme](../public/replays/91-upperReverse.json)

```text
walk 8 6
move right
move down
move right
walk 14 14
move right
move right
walk 16 17
harvest 17 17 2 1
walk 6 8
move right
walk 7 7
snap right
walk 8 7
walk 3 3
```

### 92 · Westlichen Riss öffnen

[Zeitgebundene Aufnahme](../public/replays/92-west.json)

```text
walk 5 5
until 7 9 beetle
use down
wait 62
walk 7 11
walk 9 11
harvest 8 11 8 3
walk 2 4
```

### 92 · Östlichen Riss öffnen

[Zeitgebundene Aufnahme](../public/replays/92-east.json)

```text
walk 19 5
until 17 7 beetle
use down
wait 62
walk 15 6
walk 17 7
walk 15 8
harvest 8 11 8 3
walk 2 4
```

### 92 · Westzugang wieder öffnen

[Zeitgebundene Aufnahme](../public/replays/92-westRepair.json)

```text
walk 5 5
until 7 9 beetle
use down
wait 62
walk 5 9
move right
wait 2
walk 5 5
use down
walk 9 11
harvest 8 11 8 3
walk 2 4
```

### 94 · Westliche Zugangstür wählen

[Zeitgebundene Aufnahme](../public/replays/94-west.json)

```text
wait 30
key first
walk 6 6
harvest 2 7 5 10
key return
walk 6 6
walk 14 1
```

### 94 · Östliche Zugangstür wählen

[Zeitgebundene Aufnahme](../public/replays/94-east.json)

```text
wait 30
key first
walk 22 7
move right
wait 2
walk 25 9
harvest 20 9 8 6
key return
walk 22 6
walk 14 1
```

### 94 · Hintere Querverbindung nutzen

[Zeitgebundene Aufnahme](../public/replays/94-crossSeam.json)

```text
wait 30
key first
walk 6 6
harvest 2 7 5 4
walk 14 16
harvest 20 9 8 6
key return
walk 6 6
walk 14 1
```

### 95 · Seitenfang zuerst bergen

[Zeitgebundene Aufnahme](../public/replays/95-sideFirst.json)

```text
walk 3 8
use left
wait 15
walk 9 14
walk 15 14
snap up
walk 3 6
use left
wait 15
walk 7 10
walk 3 4
```

### 95 · Breiten Fang zuerst bergen

[Zeitgebundene Aufnahme](../public/replays/95-broadFirst.json)

```text
walk 3 6
use left
wait 15
walk 7 10
move right
move right
move right
walk 3 8
use left
wait 15
walk 9 14
walk 15 14
snap up
walk 9 10
walk 3 4
```

### 96 · Geröll in der Fangtasche aufnehmen

[Zeitgebundene Aufnahme](../public/replays/96-catchPocket.json)

```text
walk 14 10
use left
clear 9 10
wait 60
walk 8 16
walk 12 16
walk 17 16
walk 22 16
walk 24 7
walk 18 6
clear 18 7
walk 17 9
snap left
wait 4
walk 24 7
walk 11 6
snap left
snap left
walk 15 8
walk 14 8
```

### 97 · Zweiten Fels zurücksetzen

[Zeitgebundene Aufnahme](../public/replays/97-restoreSecondRock.json)

```text
move right
move right
move up
move left
move up
move down
move left
move left
snap down
move right
move right
move right
move down
move left
```

### 98 · Nächsten Abwurfumlauf nutzen

[Zeitgebundene Aufnahme](../public/replays/98-missedCircuit.json)

```text
walk 8 7
snap up
walk 8 6
snap left
walk 8 10
walk 12 7
snap up
walk 12 6
snap right
walk 12 10
walk 2 10
walk 2 2
walk 11 4
wait 48
strike crystal-crawler left
harvest 4 4 13 3
walk 3 11
```

### 99 · Seitenader von Osten bergen

[Zeitgebundene Aufnahme](../public/replays/99-eastFirst.json)

```text
walk 7 9
harvest 3 9 5 2
walk 14 8
```
