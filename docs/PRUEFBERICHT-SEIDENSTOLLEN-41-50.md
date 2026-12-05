# Spieltest Kapitel V · Die Seidenstollen

Stand vom 5. Dezember 2026. Diese Prüfung gilt für die lokale Fassung mit den überarbeiteten Höhlen 01–50. Für das fünfte Kapitel ändern sich alle zehn Kartenhashes. Die ersten vierzig Spielkarten behalten die Hashes der vorangegangenen lokalen Überarbeitung. [Karten, Geräte und Lösungswege](LEVELS-UND-LOESUNGEN.md)

| Höhle | Was der Spieler entscheidet | Hauptlösung | Weitere geprüfte Wege |
|---|---|---:|---|
| 41 · Die ersten Fäden | Der erste Faden verrät den Standort. Wer am Abzweig nach oben gräbt, findet genau acht Punkte. Der Inselbogen lockt die Spinne weiter und bringt zwölf. | 8,7 s | Obere Erdader 4,0 s |
| 42 · Fünfzehn Sekunden | Zur Erznische hinabsteigen und den eingesponnenen Käfer retten, außen weitergehen oder während der Brut sammeln. Bei der Rückkehr lebt je nach Entscheidung ein anderes Tier im Gang. | 8,5 s | Rettung 20,9 s, Schlüpfen 28,0 s |
| 43 · Feuer in den Fäden | Für die Quote ist ein Spinnenrubin nötig. Die erste Zündung gelingt mit Fackel oder Käferexplosion. Die Erdnaht führt am zweiten Wächter vorbei und lässt sein Netz intakt. | 34,6 s | Käferexplosion 16,7 s, Erdnaht 22,7 s |
| 44 · Drei Adern, drei Gefahren | Die Wahl der zwei Abbaubezirke bestimmt den Heimweg. Wer oben G2 öffnet, kommt aus der unteren Galerie durch den Außenschacht zurück und kann die Fackel liegen lassen. | 28,1 s | Kluft und Außenschacht 17,0 s, Netzfeld und Galerie 35,4 s |
| 45 · Der brauchbare Käfer | Der Helfer bohrt den Zugang zur Ostader. Die Spinnenkammer enthält den Ausgang. Man kann sie nach dem Durchbruch gleich räumen oder erst Erz bergen. | 52,2 s | Spinnenkammer zuerst 65,6 s |
| 46 · Der Schlüssel im Gespinst | Den Goldkäfer unter dem Felsen treffen oder die Trennwand öffnen, den Käfer einspinnen lassen und den Schlüssel mit Feuer aus dem Kokon bergen. | 23,2 s | Kokonbergung 31,4 s |
| 47 · Die Feuerinseln | Die Ausgangsweiche bestimmt, welche Südinseln der Brand erreicht. Auf dem Ostweg bleiben beide südlichen Netze und die violette Patrouille erhalten. | 74,4 s | Ostzugang 53,6 s |
| 48 · Nachschub für die Spinnen | Sofort nach dem ersten Arbeiter stoppen und im Norden abbauen, oder während der Bohrung das Westlager holen. Dann tritt ein zweiter Arbeiter aus und der Nordabbau kann entfallen. | 48,7 s | Westlager 38,8 s |
| 49 · Das geteilte Revier | Den Mondschlüssel direkt per Abwurf gewinnen oder die Wache einspinnen lassen. Auf dem Brutweg holt der Spieler während der 15 Sekunden zwei Diamanten im Norden. | 55,6 s | Brut der Mondwache 67,5 s |
| 50 · Das Herz der Seidenstollen | Über G1 im Norden oder P1 im Süden durchbrechen. Später den Stützkristall des Riegelfelsens bergen und Portal B zur Mondtür erreichen. Beim Südweg bleibt G1 die ganze Zeit zu. | 57,8 s | Stütze früh 93,9 s, Südbohrung 74,3 s |

Die Zeiten stammen aus dem zeitbegrenzten Normalspiel bei null Leertakten am Start. Jeder der 24 Wege gewinnt auch bei einem und zwei Leertakten Startversatz. Bei 50 braucht die Hauptlösung in beiden versetzten Phasen 88,3 Sekunden. Das Zeitlimit liegt bei 185 Sekunden. Menschliche Erstspielzeiten, Fehlversuche und Rückmeldungen zum Spielgefühl stehen aus. [41–44 im Detail](REVISION-SEIDE-41-44.md) · [45–47 im Detail](REVISION-SEIDE-45-47.md) · [48–50 im Detail](REVISION-SEIDE-48-50.md)

## Prüfung

- 31 gezielte Tests prüfen unter anderem Erreichbarkeit, Erzbudgets, Gegnerzustände und Umgehungen. Im Finale wurden beim Gegenversuch sämtliche Felsen entfernt und die Mine freigegeben. Der Weg zum Heimportal führt weiterhin über das Feld des Stützkristalls. [Tests für 41–44](../tests/silk-start.test.ts) · [Tests für 45–47](../tests/silk-middle.test.ts) · [Tests für 48–50](../tests/silk-end.test.ts)
- Alle 24 Lösungsdateien des Kapitels erreichen den Ausgang nach einem serialisierten Halbzeitstand und bei 30, 60 und 144 Bildern pro Sekunde. Der lokale Replayprüfer bestätigt jede Aufnahme. Ein Neustart stellt den ursprünglichen Zustand wieder her. [Simulationsmessungen](../artifacts/silk-revision-verification.json)
- Jede Route lief über die Höhlenauswahl in Chrome auf Deutsch bei 1280 × 800 und auf Englisch mit emulierter Touchbedienung bei 390 × 844. In 41 lagen der Spieler, der erste Faden und die Spinne vollständig im Bild. In 50 waren der Stützkristall und der Zugang zu B sowie nach der Rückkehr die Mondtür und der Ausgang sichtbar. Die Bedientasten bleiben auch beim langen Höhlentitel erreichbar. Der Wechsel zwischen Hacke und Fackel wurde über Tastatur und Touch ausgelöst. [Browserergebnisse](../artifacts/browser-silk-revision.json)
- Die zehn früheren Spinnenkarten sowie fünf abweichende Karten aus der Websitefassung bleiben für ausstehende Offline-Aufnahmen prüfbar. Die laufende Kampagne verwendet die neuen Karten. Bestehende Freischaltungen bleiben erhalten. Build und 832 automatisierte Tests des isolierten 50-Höhlen-Stands bestanden. [Kompatibilitätsprüfung](../tests/silk-history.test.ts)
