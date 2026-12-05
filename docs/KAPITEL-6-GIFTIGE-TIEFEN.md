# Kapitel VI · Die giftigen Tiefen

## Aktuelle Kartenrevision für das Probespiel

Höhle 51 führt die Säure an zwei Felsen vor. Ab 52 verändert jede größere Aufgabe eine spätere Bergung, den Zugang zum nächsten Bedienstand oder den Rückweg. Der Entwurf für 51–54 beschreibt die Ufer- und Schachtwahl, der für 55–57 die Sortiermaschine und die lebenden Käfer, der für 58–60 die Reparatur des Portals, die Erdstützen und die beiden Einsätze des Pfropfens. Die Steckbriefe enthalten auch die Gegenproben und die Abgrenzung zur jeweiligen Nachbarhöhle. [51–54](REVISION-51-54.md) · [55–57](REVISION-55-57.md) · [58–60](REVISION-58-60.md)

### Persönliches Probespiel

51 ist als kurze Einführung vorgesehen. Für die späteren Höhlen bleiben drei bis acht Minuten bei bekannter Lösung das Entwurfsziel. Die Testfassung lässt in 51 fünf Minuten und in 52–60 jeweils zehn Minuten zu. Die Limits geben Michael Zeit zum Ausprobieren. Für Erkundungen ohne Countdown gibt es den Übungsmodus.

Zum Einstieg eignen sich 51, 55 und 58. Beim ersten Besuch zählen auch Fehlversuche und die Zeit bis zur ersten Bergung. Beim zweiten Durchgang spielt Michael denselben Weg aus eigener Erinnerung. Die angezeigte Übungszeit, die Art der Steuerung und eine kurze Beobachtung zur entscheidenden Stelle reichen für den Vergleich. In 55 ist das der Schritt zwischen zwei Ladungen, in 58 der Zeitpunkt des Einsturzes. Die öffentlichen Höhlenbestzeiten werden je Kartenrevision getrennt daneben gestellt. Die drei offenen Aufgaben stehen im [Entwicklungsplan](ENTWICKLUNGSPLAN.md#todo-zur-spieldauer-der-kampagne).

### Technische Prüfung der überarbeiteten Karten

Für die zehn Höhlen gibt es 23 auswählbare Lösungsaufnahmen. Jede Route gewinnt mit laufendem Countdown bei sechs Startverzögerungen von null bis fünf Takten. Die gespeicherten Aufnahmen werden bis zum Ausgang abgespielt, aus einem Zwischenstand fortgesetzt und durch die lokale Ranglistenprüfung geschickt. Die automatischen Hauptwege dauern zwischen 6,6 und 52,4 Sekunden. Für diese Kartenrevision liegen bisher keine menschlichen Vergleichszeiten vor.

Die Gegenproben haben das Layout verändert. In 53 konnte man beide Tiefenadern vor dem Auslösen der Felsen leeren. Jetzt öffnen sich ihre Erzklappen über Bedienstände hinter den oberen Felsen. In 57 verhinderte erst ein versetzter Zugang, dass der Spieler den Diamanten trotz offenem Fangboden noch abfing. In 59 blieb der entdeckte Direktfang an der Oststütze als dritter Lösungsweg erhalten. Im Finale verhindert die noch wartende Ladung, dass man ihren Fangmechanismus vorzeitig in die nächste Stellung bringt.

Für 58 trennt selbst ein vollständig entwässerter Stollen mit offenen Toren und Türen den Ausgang vom Start, solange kein Portaltransfer erlaubt ist. In 54 führt der reine Ostabbau ohne Schleuse zum Sieg. Die allgemeine Suche mit gesperrten Aktionen ist pro Fall auf 15.000 Zustände begrenzt. Wo sie diese Grenze erreicht, stützt sich die Beurteilung zusätzlich auf gezielte Versuche mit verlorener Beute, blockierten Schiebeseiten und vertauschter Abbaureihenfolge.

[Zeitgebundene Replays](../artifacts/hydrology-revision-verification.json) · [Suche mit gesperrten Aktionen](../artifacts/hydrology-revision-bypasses.json) · [Browserprüfung](../artifacts/browser-hydrology-revision.json)

<details>
<summary>Archiv · ursprüngliche Kartenfassung 0.13.0 mit ihren damaligen Zeiten und Regeln</summary>

## Entwurf

Die drei Eröffnungen vermitteln Säure, Wasser und Treibsand an einer überschaubaren Falllinie. Danach verändert die Sammlung den Zustand der Höhle. Schleusen legen auch für Käfer begehbaren Boden frei. Ein Fels braucht für jede Treibsandzelle dieselbe Zeit und kündigt seinen Austritt durch die sichtbare Bewegung an.

| Höhle | Leitentscheidung und Handlung | Folge für Beute und Rückweg | Aufbau, Risiko und Abgrenzung |
|---|---|---|---|
| 51 · Der Säureschlund | Den sperrenden Fels entsorgen und den Diamanten seitlich bergen. | Der Schub öffnet den Abstieg zur Ader. Wer den Diamanten untergräbt, verliert ihn. | Zwei Falllinien über Säure. Nach der Spinnenmine in 50 lässt sich die Konsequenz aus sicherem Stand ablesen. |
| 52 · Unter der Wasserlinie | Die Schleuse öffnen und wählen, wann man den Seitenstollen betritt. | Der sinkende Pegel gibt zuerst die Seitentasche, zuletzt den Beckengrund zur Bergung frei. | Trockener Umgang um ein Becken. Abwarten bleibt sicher. |
| 53 · Wenn der Sand nachgibt | Erst einen Stein beobachten, dann den zweiten selbst anschieben. Die Kreuzung vor oder nach seinem Austritt benutzen. | Die obere Ader wird zugänglich, der Stein kreuzt den unteren Sammelweg. | Treibsandschacht mit Wartebucht. Hier gefährdet eine zeitlich falsch gewählte Querung den Miner. |
| 54 · Zwei Wege zur Ausbeute | Am Westufer ablassen oder im Osten neben instabilen Diamanten graben. | Die Quote kann je nach Zugriff mit unterschiedlichen Funden erreicht werden. Nach einem Verlust im Osten bietet das Becken Ersatz. | Zwei ungleiche Ufer. Der Spieler entscheidet, welches Gelände er überhaupt verändert. |
| 55 · Die Handsortierung | Geröll und Diamanten in getrennten Ladungen lösen, die Klappe für Entsorgung oder Bergung stellen. | Die Klappe entscheidet über das Ziel der Ladung. Beide Arbeitsreihenfolgen sollen den Ausgang öffnen. | Zwei Zuführungen mit gemeinsamer Auffangstelle. Ein falscher Abwurf kostet Beute. |
| 56 · Die Wache am anderen Ufer | Die Patrouille vor dem Ablassen abtrennen oder sie über den trockenen Gang ziehen lassen. | Der Spieler gewinnt den Zugang zur bewachten Beute, während der Käfer lebt. | Der neu begehbare Übergang hilft beiden. Eine Begegnung auf dem Rückweg bleibt möglich. |
| 57 · Ein Stein zu früh | Den Fels rechtzeitig vorhalten, damit er aus dem Sand auf den Kristallkäfer fällt. | Der Treffer erzeugt die benötigte Beute. Nach einem Fehlschuss bleibt ein Reservefels. | Ein abgegrenzter Umlauf kreuzt den Schacht. Der Sand verzögert hier absichtlich den Treffer. |
| 58 · Das verschüttete Portal | Die Wasserstrecke früh vorbereiten oder den Zugang nach dem Einbruch über den Außenstollen erreichen. | Der Stützkristall gibt den Fels frei. Er blockiert die Portalankunft, bis der Miner ihn von der Seite bewegt. | Der Fehler verändert das Wegenetz, bleibt aber reparierbar. |
| 59 · Die letzte Erdstütze | Die obere Ader zuerst sichern oder unten einzelne Erdstützen stehen lassen und von der Gegenseite zurückkehren. | Die gesamte Beute muss erhalten bleiben. Ein in Säure verlorener Edelstein macht die Quote unerreichbar. | Zwei übereinanderliegende Adern. Eine ruhige Aufgabe zwischen der Portalhöhle und dem Finale. |
| 60 · Der Pfropfen | Den Sandweg räumen, den Pfropfen als Auflage nutzen und die Beute seitlich bergen. Erst danach den Pfropfen wegschieben. | Die Schleuse erschließt die Schiebeseite. Derselbe Felsen fängt zuerst die Beute und blockiert zuletzt den Heimweg. | Mehrere Arbeitshöhen über der Säure. Zu frühes Entsorgen gefährdet den gesamten Fund. |

Die Vorbilder waren die verzögerten Fallobjekte in Höhle E aus *Boulder Dash II*, das Erzeugen von Beute in Höhle D aus *Boulder Dash* sowie die Grabungs- und Stützentscheidungen in Kingsofts *Emerald Mine*, insbesondere 21, 22 und 37. [Karten und Quellen](LEVELRECHERCHE-BOULDER-DASH-EMERALD-MINE.md) · [Kingsoft-Höhlen im Vergleich](LEVELANALYSE-EMERALD-MINE-INDEX.md)

## Nachweise zu den Pflichtaktionen

| Höhle | Was ohne den vorgesehenen Schritt passiert | Erlaubte Alternative |
|---|---|---|
| 51 | Ohne Schub ist die Ader unerreichbar. Muss der Eingangsstein erhalten bleiben, reicht es ebenfalls nicht bis zum Ausgang. Der Verlust des Diamanten senkt den gesamten Vorrat unter die Quote. | Erst die tiefere Smaragdader räumen und den ins Rollen gebrachten Diamanten noch an der Lippe abfangen. |
| 52 | Ohne Ablassen bleiben beide Fundstellen unzugänglich. Auch der Griff vom trockenen Nachbarfeld holt den versunkenen Diamanten nicht heraus. | Die seitliche Tasche während des Ablassens leeren oder bis zum trockenen Beckengrund warten. |
| 53 | Der Demonstrationsstein öffnet keinen Weg. Bleibt der zweite Fels außerhalb des Sands, ist die obere Beute unerreichbar. | Der Miner darf die Auslaufrinne vor oder nach dem Stein kreuzen. |
| 54 | Im Osten genügen zwei Diamanten. Die Suche findet auch bei gesperrtem Schleusenhebel einen Sieg. Beim Verlust eines Diamanten reicht die östliche Beute allein nicht mehr. | Reiner Westweg, reiner Ostweg und Rückkehr ins Westbecken nach einem echten Säureverlust. |
| 55 | Für jeden der drei Hebel wurde einzeln gesucht, während seine Betätigung ausgeschlossen war. In allen drei Fällen blieb der Sieg aus. Mit liegendem Geröll ist der Ausgang selbst bei erfüllter Quote versperrt. | Beide Ladungsfolgen. Die seitliche Öffnung erlaubt die Bergung bei geschlossener Fangklappe. |
| 56 | Im ersten Entwurf konnte der Miner an der Wache vorbeilaufen, während sie noch im entfernten Raum war. Die überarbeitete Höhle führt bei offenem Seitentor auf Hin- und Rückweg durch denselben Engpass. In 91 direkten Durchmarschversuchen mit unterschiedlichen Startphasen kam es zur tödlichen Begegnung. | Die Wache einsperren oder sie an beiden Buchten vorbeiziehen lassen. Auch ein spätes Schließen funktioniert noch, solange sie hinter dem Tor ist. |
| 57 | Ohne Treffer entsteht der einzige benötigte Diamant nicht. Nach zwei Fehlschüssen sind beide Felsen in der Säure und der Ausgang bleibt geschlossen. | Der zweite Stein kann einen echten Fehlschuss ausgleichen. Sand unter dem Fangfenster hält den gewonnenen Diamanten fest. |
| 58 | Beim Griff nach dem Stützkristall von der falschen Seite fällt der Fels auf das Portal. Eine belegte Ankunft verweigert den Transfer. Die Suche fand bei jeweils gesperrter Schleuse, verbotenem Schieben oder verbotenem Portaltransfer keinen Sieg. | Der Außenstollen führt zur Rückseite desselben Hebels. Er erlaubt, die versäumte Entwässerung nachzuholen. |
| 59 | Alle neun Kristallpunkte werden gebraucht. Untergraben und Weitergehen kostet einen Edelstein in der Säure. Die Gegenproben versuchen auch, die östliche Ader von den Nachbarfeldern zu ernten. | Oben anfangen oder unten einen fallenden Kristall fangen, die mittlere Stütze erhalten und über die östliche Treppe zurückkehren. |
| 60 | Der Test verfolgt denselben Fels von der Auflage unter beiden Edelsteinen durch den unteren Sand bis vor den Ausgang. Wird die Klappe vor der Bergung ausgelöst, fallen beide Edelsteine in die Säure. Selbst auf dem kürzesten theoretischen Laufweg erreicht der Miner den unteren Engpass später als der Pfropfen. | Früh oder spät entwässern. Die Beute muss in beiden Fällen vor der Freigabe des Pfropfens geborgen werden. |

Die Zustandsraumsuche probiert Warten, Gehen und die Grabaktion in alle vier Richtungen im normalen Zeitmodus. Für die gegnerfreien Prüffälle werden spielmechanisch gleiche Zustände zusammengefasst. Das Ergebnis gilt jeweils für die konkret gesperrte Aktion. Weitere Gegenproben verfolgen einzelne Steine, prüfen den tatsächlich erreichbaren Vorrat und suchen Zugänge von benachbarten Feldern. [Suchprotokoll](../artifacts/hydrology-bypass-search.json) · [Gegenproben 51–55](../tests/chapter-six-a.test.ts) · [Patrouille in 56](../tests/chapter-six-guard.test.ts) · [Gegenproben 57–60](../tests/chapter-six-b.test.ts)

In 51, 52, 53, 55 und 58 wurden die für die jeweiligen Sperren erreichbaren Zustände ausgeschöpft. Die Kontrollsuche in 54 erreichte den Ausgang bei gesperrter Schleuse in 32 Takten. In 60 erreichten die Suchen ohne Schub und ohne Entwässerung jeweils die Grenze von 15.000 untersuchten Zuständen. Für das Finale stützen sich die Aussagen daher zusätzlich auf die Erreichbarkeit der Bedienseiten, die tatsächlichen Säureverluste und den gemessenen Fall des Pfropfens.

## Automatische Lösungszeiten

| Höhle | Hauptweg | Weitere zeitgebundene Replays | Zeitlimit |
|---|---:|---|---:|
| 51 | 3,5 s | Smaragdader zuerst 4,2 s | 30 s |
| 52 | 5,3 s | Vollständiges Ablassen abwarten 6,8 s | 20 s |
| 53 | 6,2 s | Späte Querung 4,7 s | 18 s |
| 54 | 6,2 s | Ostader 3,5 s · Verlust ausgleichen 7,8 s | 23 s |
| 55 | 5,7 s | Diamanten zuerst 4,5 s | 17 s |
| 56 | 5,2 s | Wache an beiden Nischen passieren lassen 13,7 s | 40 s |
| 57 | 7,8 s | Ersatzfels nach Fehlschuss 7,8 s | 23 s |
| 58 | 5,0 s | Reparatur über den Außenstollen 10,1 s | 30 s |
| 59 | 4,2 s | Untere Ader zuerst 5,1 s | 15 s |
| 60 | 9,1 s | Frühe Entwässerung 10,5 s | 30 s |

Ein Takt dauert 100 ms. Ein Fels verbringt fünf Takte je Sandfeld. Der Pegel sinkt alle vier Takte um die nächste belegte Wasserreihe. Für die anfänglichen Zeitlimits wurde je Höhle der längere aufgezeichnete Weg dreifach angesetzt und nach der bisherigen Zeitregel abgerundet. Die erste Lernhöhle hat wie der Einstieg ins vorherige Kapitel mindestens 30 Sekunden. Im Übungsmodus entfällt das Zeitlimit. [Zeitregel](TIMING-FEEDBACK-0.9.1.md) · [Replays, Zeiten und Prüfsummen](../artifacts/hydrology-verification.json)

Die 21 angebotenen Lösungen wurden mit sechs Startverzögerungen im Simulator gespielt. Die veröffentlichten Aufnahmen wurden erneut abgespielt, nach einem serialisierten Zwischenstand fortgesetzt und durch die lokale Ranglistenprüfung bestätigt. Die Kartenprüfsummen von 01–50 wurden mit dem Stand vor Kapitel VI verglichen. [Vergleichswerte](../tests/fixtures/pre-hydrology-hashes.json)

Im Edge-Browser erreichten alle 21 Aufnahmen sowohl auf dem Desktop als auch in der emulierten Touchansicht den Ausgang. Geprüft wurden außerdem die Freischaltung von 51 nach 50, unveränderte Spielerdaten beim Ansehen einer Lösung, die Schleusenbedienung mit Tastatur und zwei Fingern sowie das Fortsetzen nach Neuladen. Für 57 zeigen beide Abschusspositionen die Käferbahn und den Auslass gemeinsam. [Browserprüfung](../artifacts/browser-hydrology.json)

## Menschliche Spielabnahme

Erstspielzeiten, Fehlversuche, Schwierigkeit und Spielspaß sind noch offen. Die oben angegebenen Sekunden stammen aus automatischen Eingaben bei bekannter Lösung. Der Touch-Test lief in der Browseremulation.

</details>
