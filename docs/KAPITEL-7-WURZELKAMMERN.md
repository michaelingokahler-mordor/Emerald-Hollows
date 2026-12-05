# Die Wurzelkammern · Höhlen 61–70

Nach Höhle 60 schaltet der normale Kampagnenweg **Die dünne Naht** frei. In der Höhlenübersicht kann man für jeden freigeschalteten Raum die Hauptlösung und die benannten Nebenwege abspielen. Die deutsche und englische Spielhilfe erklären den sichtbaren Wachstumspuls. [Entwurf und Vergleich der zehn Höhlen](KAPITEL-7-ENTWURF-61-70.md)

## Entscheidungen auf den fertigen Karten

| Höhle | Was den gespielten Weg verändert |
|---|---|
| 61 · Die dünne Naht | Mit intakter Erdnaht geht es über den Steg hin und zurück. Nach einem frühen Durchstich kehrt der Miner über die Außentreppe heim. Wer erst nach der Versteinerung gräbt, kann den Steg weiter benutzen. |
| 62 · Der Schlussstein | Der Fels hält den Rückweg frei. Der Kern liefert drei Punkte. Man kann den nötigen Smaragd beim Aufstieg nehmen oder unterwegs auch die untere Erztasche räumen. |
| 63 · Über dem Säurespiegel | Unter dem ersten Magazin wächst ein Boden über der Säure. Wer den ersten Diamanten verliert, kann die untere Klappe wieder schließen und den zweiten auffangen. Von der Bergungsluke führt der Seitengang zurück zum Bedienplatz. |
| 64 · Eine Ader bleibt offen | Der Hebel bestimmt, welcher Zulauf offen bleibt. Ein früher Vorstoß in den aufgegebenen Oststollen bringt einen Diamanten ein. Dann reicht die Zeit für den Rückzug und die restlichen Funde im Westen. Wer im Osten alle drei nimmt, hat neun von acht Punkten und sitzt fest. |
| 65 · Die Wache am Pfeiler | Wer die Wurzel in dem abgetrennten Stück versteinern lässt, kann die Tore anschließend öffnen, während die Wache weiter außen läuft. Ohne diesen Eingriff muss der Miner den kürzeren Umlauf mit der Wache teilen. |
| 66 · Unter dem Wurzelwehr | Der Grunddiamant ist für die Quote nötig. Der Miner kann über intakter Wasserlinie oben arbeiten, den Gegenhang mit geschlossenem Wehr nutzen oder bei offener Mündung vor der Front zum Fund eilen. Langes Zögern beim ungeschützten Abstieg schneidet beide Zugänge ab. |
| 67 · Noch eine Bucht | Drei Schleusen verbinden die Erzbuchten mit der Rücklaufgalerie. Der ertragreiche Weg holt zuerst Erz aus der Mitte und dann den östlichen Diamanten. Er erreicht die letzte Mündung in Takt 105. In Takt 109 besetzt sie die Wurzel. Vier zusätzliche Leertakte tief in der Bucht kosten diesen Versuch. |
| 68 · Der voreilige Bohrer | Der Bernsteinkäfer öffnet das erste Flöz. Auf dem Nebengleis bleibt er von der Wurzel getrennt. Beim zweiten Durchbruch erschließt er den Kern. Dann bietet der obere Umgang eine andere Bergung und einen Rückweg außerhalb der Wurzelbahn. |
| 69 · Das Nadelöhr | Das Steigrohr über dem Kern kann gefahrlos zuwachsen. Der Diamant im ehemaligen Kernfeld ist der Durchlass durch die Stahlwand. Ein Seitenstich vor dem Versteinern besetzt den Zugang. |
| 70 · Die Wurzelbrücke | Am Stahlanschlag muss der Fels auch nach dem Loslassen auf Höhe der Mündung stehen bleiben. Dafür braucht er den Westast unter der Schiebebahn. Eine Schleuse legt den Ostkern frei. Sie lässt sich vor der Felsfahrt bedienen, wenn der Spieler den Fels noch vor der Front ans Ziel bekommt. |

Die **Schleuse im Finale** konkretisiert den Entwurf. Die Ostmündung und das Bergungsfenster werden gemeinsam trocken. Dadurch lässt sich der Ostkern auf zwei nachvollziehbaren Wegen wecken. Auch die **Eilroute in 66** stammt aus den Gegenversuchen. Sie ist als dritte spielbare Lösung im Höhlenmenü verfügbar.

## Spielzeiten im Zeitmodus

Sekunden ab dem ersten Spieltakt, jeweils ohne zusätzliche Pause am Start. Die Aufnahmen zeigen die gewählte Route mit laufendem Countdown. Das Zeitlimit gilt pro Versuch.

| Höhle | Zeitlimit | Hauptweg | Weitere aufgezeichnete Wege |
|---|---:|---:|---|
| 61 | 30 s | 2,7 s | Außentreppe 6,3 s · später Durchstich 5,5 s |
| 62 | 30 s | 4,8 s | Untere Erztasche 6,3 s |
| 63 | 30 s | 7,1 s | Beide Ladungen 9,6 s · Bergung nach Fehlwurf 7,1 s |
| 64 | 30 s | 10,4 s | Ostader 8,6 s · früher Raubzug mit Rückzug 10,2 s |
| 65 | 30 s | 11,0 s | Der Wache folgen 7,8 s |
| 66 | 30 s | 10,3 s | Gegenhang mit geschlossenem Wehr 11,2 s · Eilroute bei offener Mündung 9,5 s |
| 67 | 35 s | 5,5 s | Mittlere Bucht 7,3 s · hinterer Diamant 11,7 s |
| 68 | 60 s | 8,9 s | Oberer Umgang 21,4 s |
| 69 | 35 s | 10,0 s | Ganze Ader 13,2 s |
| 70 | 65 s | 22,0 s | Ostkern früh wecken 22,1 s |

Der längste aufgezeichnete Weg dauert 22,1 Sekunden. Die bekannten Lösungen liegen damit deutlich unter dem Kampagnenrichtwert von drei bis acht Minuten. Wie lange Spieler für die erste Lösung brauchen und welche Höhlen sie bei einem zweiten Versuch noch einmal anders spielen, ist offen.

## Prüfumfang

Die automatischen Routen laufen mit aktivem Countdown. Die veröffentlichten Aufnahmen werden im Client und mit der lokalen, abschnittsweisen Serverprüfung bis zum gleichen Endzustand wiedergegeben. Der Kapitelprüfer löst jeden Weg mit null, einem und zwei Leertakten am Start. Er serialisiert Zwischenstände, prüft die Fortsetzung vor einem Wachstumspuls und nach ausgewählten Zustandswechseln sowie den Neustart. Außerdem vergleicht er die Kartenhashes von 01–60 mit den vorherigen Prüfberichten. [Kapitelprüfer](../tools/verify-roots.ts) · [Maschinenlesbare Messwerte](../artifacts/root-verification.json)

Die Gegenversuche prüfen zum Beispiel, ob ein seitlicher Griff die Fallvorrichtung umgeht, welche Funde hinter einem gesperrten Zugang tatsächlich erreichbar sind und was nach einer zurückgelassenen Erdstütze oder einem verlorenen Fels übrig bleibt. Für die Wurzel selbst gibt es eigene Prüfkarten für Gleichzeitigkeit, Kontakt, Versteinerung, Wasserstand und das Zusammenwachsen zweier Kerne. [Kartenproben 61–65](../tests/chapter-seven-a.test.ts) · [Kartenproben 66–70](../tests/chapter-seven-b.test.ts) · [Regelproben](../tests/roots.test.ts)

Im Browser liefen alle 25 Aufnahmen mit der deutschen Desktop-Ansicht (1280 × 800) und mit der englischen Touch-Ansicht (390 × 844) bis zum erwarteten Endzustand. Ein separater Eingabeversuch in 67 weckte den Kern über die Pfeiltaste bzw. die Touch-Steuerung. Nach Neuladen und Fortsetzen stand sein nächster Puls weiterhin bei Takt 13. In der lokal gebauten Offline-Fassung ließ sich das Finale nach Trennen der Netzwerkverbindung vollständig wiedergeben. [Browserprotokoll](../artifacts/root-browser-verification.json)

**Menschlicher Spieltest.** Für die erste Runde sind zwei Beobachtungen besonders wichtig. Erkennt ein Spieler in 63 vom Bedienplatz aus, wo der Diamant landen wird? Und an welcher Bucht kehrt er in 67 zum ersten Mal um? Erstspielzeit, Fehlversuche und Rückmeldungen am Rechner und auf einem echten Telefon stehen aus.
