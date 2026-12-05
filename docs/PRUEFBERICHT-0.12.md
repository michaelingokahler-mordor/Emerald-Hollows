# Emerald Hollows 0.12.0 · Die überarbeiteten vierzig Höhlen

Die Kampagne enthält dieselben vier Kapitel und vierzig Nummern. 26 Höhlen haben einen neuen Kartenhash. Bei 14 bleiben Kartenhash und bisherige Rekorde gültig. Dazu zählen reine Änderungen an der Kameraführung. Wer an einem Aussichtspunkt stehen bleibt, sieht nach einem kurzen Halt die zusammengehörenden Teile des Rätsels. Beim Durchlaufen eines Feldes bleibt die normale Kameraführung erhalten.

| Kapitel | Am Spielablauf geändert | Weiter gültiger Kartenhash | Entwurf und Gegenproben |
|---|---|---|---|
| I | 03, 04, 06, 09 | 01, 02, 05, 07, 08, 10 | [Vom Seitenfund zur eigenen Route](REVISION-012-I.md) |
| II | 12, 13, 15, 16, 17, 19, 20 | 11, 14, 18 | [Patrouille, Rückweg und Fracht](REVISION-012-II.md) |
| III | 21, 22, 23, 25, 26, 27, 28, 29, 30 | 24 | [Erzwege in den Torhallen](REVISION-012-III.md) |
| IV | 31, 32, 33, 37, 38, 39 | 34, 35, 36, 40 | [Durchbruch und Heimweg](REVISION-012-IV.md) |

## Was sich beim Spielen ändert

- **04** hat nach einem frühen Linksabwurf einen Ausweg über die obere Ersatzader. Rechts verschließt derselbe Stein den kurzen Heimweg. Die Diamanttasche bleibt zugänglich und der Spieler kommt über den unteren Bogen nach Hause.
- **16** bietet zwei Grabungen für dieselben beiden Patrouillenkäfer. Auf der langen Route betritt ein Käfer die selbst gegrabene Umlenkung, bevor der Spieler die bewachte Tasche leert. Der kurze Durchstich führt zum frühen Fang und zur äußeren Ader. Beim erneuten Öffnen lässt sich ein voreiliger Verschluss korrigieren.
- **22 bis 29** verteilen die Aufgaben auf Uferwechsel, blockierte Ankunft, Orientierung, Abwurf und Schieben von der Gegenseite. Die Schlüssel in 24 behalten ihre besondere Rolle. Die Westtür und die Osttür verbrauchen denselben einzigen Sonnenschlüssel.
- **31 bis 33** führen vom freigelassenen Helfer über einen selbständig gebohrten Heimweg zur Abschaltung des laufenden Nachschubs. Der Schlüsselabschluss entfällt in allen drei Höhlen. In 37 macht der Fund an der Landestelle den Fels als lebenden Riegel unverzichtbar.

## Messungen

Die 80 mitgelieferten Replaydateien enthalten 72 verschiedene Eingabefolgen je Kartenhash. Die übrigen Dateien erhalten bestehende Namen oder benennen den Hauptweg zusätzlich nach der getroffenen Wahl. Jede Aufnahme erreicht den Ausgang innerhalb des normalen Zeitlimits. Für alle Wege wurden der JSON-Zwischenstand, der Neustart, der Endzustand bei 30, 60 und 144 Renderbildern pro Sekunde und der lokale Serverprüfer kontrolliert. Für alle vierzig Hauptwege kamen zwei Startversätze hinzu. Weitere Startphasen und Gegenversuche stehen in den Kapitelberichten. [Zeiten aller Wege](../artifacts/campaign-v012-verification.json) · [Phasen je Hauptweg](../artifacts/campaign-v012-phases.json)

| Höhle | Erfolgreiche automatische Routen in Sekunden |
|---|---|
| 04 | 5,4 mit Vorbereitung links, 6,6 nach frühem Linksabwurf, 9,0 über den rechten Abwurf |
| 16 | 23,7 mit frühem Fang, 29,5 über die lange Umlenkung |
| 22 | 12,9 über die Westader, 11,9 über die Ostbucht, 13,8 mit zusätzlicher Überfahrt |
| 32 | 8,9 über die vorbereitete Bucht, 9,4 über den Ostbogen, 13,0 nach Abwarten des Durchbruchs am Start |
| 33 | 20,3 nach früher Abschaltung mit einem Arbeiter, 22,8 nach Westabbau mit zwei Arbeitern |
| 37 | 38,6 mit geborgener Landestelle, transportiertem Fels und lebendem Käfer |

## Aufnahmen alter Karten

Die vorherigen Definitionen bleiben bei der Prüfung ausstehender Offline-Läufe über den ursprünglichen Hash erreichbar. Alle 57 zuletzt veröffentlichten Aufnahmen aus 0.11 wurden anhand ihres Endzustands geprüft und vom lokalen Serverprüfer bestätigt. Kontrollen mit altem Spielstand prüfen die Freischaltung aller 40 Höhlen, die ausstehende Einreichung und die Trennung aktueller und archivierter Rekorde. [Kompatibilitätstests](../tests/campaign-v012.test.ts)

## Browser und Build

712 automatisierte Tests in 25 Dateien bestanden. Der Web-Build und das lokale Probebündeln des Workers waren erfolgreich. In einem frischen Chromium-Profil liefen alle 40 Hauptlösungen und acht ausgewählte Alternativen über die reguläre Höhlenauswahl, sowohl auf dem deutschen Desktop mit 1280 × 800 als auch in der englischen Touchansicht mit 390 × 844. Die Prüfung verglich die sichtbaren Hinweise und den Schlüsselzähler mit der jeweiligen Karte. Auf allen 34 Aussichtspunkten wurde die stationäre Kamerarahmung separat kontrolliert.

Im Produktionsbuild folgten Bewegung und gleichzeitiges Graben per Touch, Pause, Neuladen und Fortsetzen mit identischem gespeichertem Zustand. Die installierte Fassung konnte die Partie bei abgeschaltetem Netzwerk wieder öffnen. Eine physische Geräteabnahme steht aus. [Browserläufe, Touchprüfung und Testergebnis](../artifacts/campaign-v012-checks.json)

## Spielgefühl

Die gemessenen Sekunden stammen aus automatisierten Durchläufen. Menschliche Erstspielzeiten, spontane Entscheidungen und die Bedienung auf einem physischen Telefon sind für diese Revision offen. Besonders bei 16 lohnt sich die Beobachtung, ob der lange Gang vor dem Griff in die Tasche als Ablenkung verstanden wird. Ein verändertes Ankunftsfenster kann einen Käfer zurück an die Nische bringen. [Karten, Hinweise und Lösungswege](LEVELS-UND-LOESUNGEN.md)
