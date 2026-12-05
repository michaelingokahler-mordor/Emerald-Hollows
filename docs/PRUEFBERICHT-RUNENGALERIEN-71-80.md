# Prüfbericht · Runengalerien 71–80 · 0.15.0

Stand: 5. Dezember 2026. Lokale Implementierung; keine Veröffentlichung auf der Website. Der [freigegebene Kapitelentwurf](KAPITEL-8-ENTWURF-71-80.md) beschreibt Leitentscheidungen, Nachbarvergleiche und Gegenversuche. Die spielbaren Karten liegen in [71–75](../src/chapter-eight-a.ts) und [76–80](../src/chapter-eight-b.ts).

## Implementierung

Die Zauberwände verwenden `emerald-hollows/10`. Jede Gruppe startet beim ersten geeigneten fallenden Eingang genau einmal. Fels → Smaragd → Diamant → Fels; ein blockierter Auslass verbraucht die Ladung. Die letzte aktive Tickgrenze, stehengebliebene Eingänge, getrennte Gruppen und verkettete Produkte sind getestet. Der Auslass meldet einen Verlust durch sichtbaren Blitz, Aufprallton und einen deutschen beziehungsweise englischen Hinweis. Die Runen zeigen Kennung und Restzeit sowie unterscheidbare schlafende, aktive und erloschene Formen.

75 enthält ein auffindbares, versiegeltes Elfen-Vorzimmer. E1–E10 und ihre aktive Verzweigung sind weiterhin separat geplant. Der Hauptausgang führt normal nach 76. Die Belegung des Zielportals sperrt den Rücktransfer; Einsammeln auf einem betretenen Quellportal bleibt erlaubt.

## Automatisch gemessene Zeiten

Alle folgenden Zeiten stammen aus der Simulation bei 100 ms pro Takt. Es wurden keine menschlichen Rekorde oder Erstspielzeiten erhoben. Die schnellste getestete Route ist keine Optimalitätsbehauptung.

| Höhle | Hauptlösung | Schnellste getestete Route | Quote | Höhlenlimit |
|---|---:|---|---:|---:|
| 71 | 3.6 s | main · 3.6 s | 3 | 90 s |
| 72 | 15.9 s | eastFirst · 13.0 s | 8 | 110 s |
| 73 | 8.8 s | stream · 4.9 s | 6 | 110 s |
| 74 | 18.2 s | main · 18.2 s | 10 | 160 s |
| 75 | 8.1 s | main · 8.1 s | 5 | 150 s |
| 76 | 7.9 s | main · 7.9 s | 9 | 100 s |
| 77 | 10.8 s | main · 10.8 s | 8 | 100 s |
| 78 | 16.7 s | main · 16.7 s | 10 | 100 s |
| 79 | 7.5 s | patrolHarvest · 6.7 s | 7 | 100 s |
| 80 | 18.5 s | batchHarvest · 12.1 s | 12 | 100 s |

25 aufgezeichnete Haupt- und Alternativrouten wurden jeweils mit Startverzögerungen von 0, 1 und 2 Takten gewonnen und erneut abgespielt. Zusätzlich prüfen die Tests für 71–75 sechs Startphasen. Der [maschinenlesbare Nachweis](../artifacts/magic-verification.json) enthält Kartenhash, Endzustand, Quotenpunkte, Verluste, Umwandlungszahl, Wandfenster und Zeiten jeder Variante.

An den während dieser Läufe erreichten Wandzuständen wurde über JSON gespeichert und fortgesetzt; der Endzustand stimmt mit dem ununterbrochenen Lauf überein. Neustart stellt den Anfangszustand wieder her. Jede der 25 Aufnahmen wurde außerdem durch die abschnittsweise Serverprüfung bis `confirmed` verarbeitet. Die gezielten Regeltests decken die letzte aktive Tickgrenze auch dann ab, wenn eine Hauptlösung früher endet.

## Änderungen gegenüber dem Papierentwurf

- **72:** Je drei statt vier Felsen pro Arm, drei feste Punkte, Quote acht. Eine einzelne Seite reicht höchstens für sechs Punkte. Ost zuerst gewinnt ebenfalls.
- **73:** Fortlaufendes Greifen ist eine gültige Alternative. Die dosierte Route schließt das Tor in tatsächlich freien Lücken und verliert keine Ladung. Der Hinweis behauptet deshalb keine Pflicht zur Unterbrechung.
- **74:** West, Ost, Mischernte und Wechsel nach erloschener Westgruppe sind geprüft. Die lange Wiederherstellungsroute ist kein Zeitmaß für die Hauptaufgabe.
- **77:** Die Reserveladung lässt sich nach einem echten Fehlschuss nutzen. Der störende Fels wird im unteren Gang in einen Säureschacht geschoben. Auch Ernten des ersten Werkstücks als Diamant bleibt möglich, sofern das zweite als Werkzeug eingesetzt wird.
- **78:** Das achtsekündige Startfenster aus dem Entwurf ließ einen frühen kurzen Zulauf noch gewinnen. Die fertige Karte benutzt 16 Sandfelder und ein Fenster von fünf Sekunden. Der frühestmögliche kurze Start verfehlt jetzt die Quote; beide Quellen werden gebraucht. Die Karte bleibt 19 × 35 Felder groß.
- **80:** Neben der Einzelernte ist eine sichere Stapelernte möglich. Die schmale Falllinie hält die drei Diamanten auf der vorbereiteten Auflage. Kein zusätzliches Pflichtflag erzwingt drei einzelne Bergungsrunden.

## Gegenproben und historische Läufe

Die [Regeltests](../tests/magic.test.ts) prüfen 24 Fälle; die beiden [Darstellungshilfen](../tests/magic-ui.test.ts) prüfen Countdown und Ablauf. Die [Tests für 71–75](../tests/chapter-eight-a.test.ts) und [76–80](../tests/chapter-eight-b.test.ts) prüfen außerdem:

- ungeöffnete Auslässe, verlorene erste Ladung und echte Reserve;
- maximale Quotenbeute ohne jeweils notwendige Zuführung;
- Lagerkapazität, Unterbrechung bei freiem Tor, Überlauf und kontinuierliche Sammlung;
- beide Werkstätten, gemischte Produktion und Wiederherstellung nach Ablauf;
- Portalquelle und Portalziel, Vorzimmer vor und nach Quote und Hauptausgang ohne Geheimweg;
- frühes Ernten sämtlicher Zwischenprodukte und fehlende Veredelung;
- versetzter Schlüsselabwurf ohne Zugang für ursprüngliche Felsen;
- Sandverzögerung, zu früher kurzer Zufluss und beide isolierten Materialquellen;
- Wasserbergung, Randgriffe, beide Reihenfolgen mit Wache und fehlende Produktion;
- frühestmöglicher Fang ohne Auflage, geerntetes Werkstück plus versunkener Ersatzdiamant (höchstens 11/12), frühe Bodenöffnung (3/12) und Verlust falscher Produkte an D.

Ein fehlgeschlagener Tastendruck allein gilt dabei nicht als Umgehungsschutz. Die Tests rechnen erreichbare Erträge und untersuchen die entscheidenden Verbindungen zusätzlich strukturell. Eine vollständige mathematische Suche über alle Eingabefolgen wird nicht behauptet.

Die [Prüfsummen vor Kapitel VIII](../tests/fixtures/pre-magic-hashes.json) stimmen für 01–70 mit der eingebundenen Kampagne überein. Während der parallelen Entwicklung wurde 64 im Wurzelkammer-Chat revidiert; diese Revision wurde anhand dessen `root-verification.json` als neuer gemeinsamer Ausgangsstand übernommen. Kapitel VIII verändert keine vorangehende Karte. Alte Regelversionen und optionale Zustandsfelder bleiben getrennt, ausstehende Offline-Replays behalten ihre ursprüngliche Prüfung.

## Darstellung und Gesamtprüfung

Der lokale Produktionsbuild mit TypeScript-Prüfung besteht. Vite meldet einen großen JavaScript-Chunk; dieser Hinweis verhindert den Build nicht. Die unabhängige Codeprüfung fand nach Korrektur des Verlustsignals keine offenen konkreten Fehler. Ihre gezielten 50 Tests bestanden.

Die vollständige Quelltestsuite besteht: **1.023 Tests in 41 Dateien** (`npm test -- --reporter=dot`). Paketkopien unter `output` werden durch die Testkonfiguration von der Quelltestsuche ausgeschlossen; zwei Testprozesse vermeiden CPU-Überlastung neben den anderen Chats.

Die Browserprüfung spielt alle 25 Varianten auf Desktop (Deutsch, 1280 × 800) und mit Touch-Emulation (Englisch, 390 × 844) über die Lösungsbuttons durch. Sie prüft Kapitelwahl, Freischaltung nach 70, Hinweise, sichtbare Runenzustände, ausbleibenden horizontalen Überlauf und unveränderte Spielstände beim Betrachten von Lösungen. Eigene Testprofile blockieren externe Schreibzugriffe. Die Prüfdaten stehen in `artifacts/browser-magic.json`, Bildschirmbilder für 71, 76 und 80 in `output/playwright/runes-*.png`.

An den Aussichtspunkten der Runenräume bleibt die Apparatur sichtbar, solange die Figur innerhalb des zugehörigen Raums arbeitet. So schwenkt die Kamera während einer Materiallieferung nicht unmittelbar zur Figur zurück. Die Browserprüfung kontrolliert die vollständige Raumansicht an den Arbeitsplätzen in 71 und 80 auch bei Touch-Auflösung.

Der zusätzliche [Bedienungstest](../artifacts/browser-magic-live.json) verwendet echte Tastaturereignisse und emulierte Touchkontakte einschließlich gleichzeitigem Graben und Richtung. Beide Varianten aktivieren Wand A in 71 bei Takt 15 mit einer erfolgreichen Umwandlung. Pause speichert alle 15 Eingaben; Neuladen stellt den vollständigen Simulationszustand identisch wieder her. Fortsetzen bewahrt den Starttakt der Wand, Neustart über Taste beziehungsweise Schaltfläche setzt Uhr und Umwandlungen zurück. Keine Seitenfehler oder externen Schreibzugriffe wurden beobachtet. Die Testuhr wird dabei kontrolliert; dies ist keine Messung menschlicher Reaktionszeit.

**Menschliche Abnahme offen:** Orientierung, Schwierigkeitsgefühl, Erstspielzeit, Fehlversuche und Bedienung auf einem physischen Telefon sind nicht durch automatische Lösungen oder Touch-Emulation bestätigt. Insbesondere 74, 77 und 80 sollen auf verständliche Abwägungen und Rückwege gespielt werden.
