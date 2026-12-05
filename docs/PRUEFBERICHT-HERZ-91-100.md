# Das Herz des Berges · Umsetzung und Prüfbericht 91–100

Stand: 5. Dezember 2026. Zehn spielbare Karten aus `KAPITEL-10-ENTWURF-91-100.md`, ohne neue Grundregel. Die Bau- und Vergleichstabellen stehen in `CHAPTER-TEN-A-NOTES.md` (91/92/94), `CHAPTER-TEN-B-NOTES.md` (95–97), `CHAPTER-TEN-C-NOTES.md` (98/99) und `CHAPTER-TEN-D-NOTES.md` (93/100). Dieser Bericht trennt automatisierte Nachweise von der noch ausstehenden menschlichen Abnahme.

## Erfolgreiche zeitgebundene Replays

Alle zehn Hauptwege und sämtliche angebotenen Alternativen gewinnen im Zeitmodus mit positiver Restzeit. Geprüft sind jeweils Startversätze 0, 1 und 2 Ticks. Jeder Zwischenzustand wird als JSON gespeichert, wieder geladen und mit dem nächsten Schritt der ununterbrochenen Simulation verglichen. Neustart, exportierter Replay und serverseitige Prüfung werden ebenfalls kontrolliert. Beweise: `public/replays/91*.json` bis `100*.json`; maschinenlesbarer Bericht: `artifacts/heart-verification.json`.

| Höhle | Hauptweg bei Phase 0 | Schnellster hier geprüfter Weg | Zeitlimit |
|---|---:|---|---:|
| 91 · Die Rücktreppe | 3,8 s | 3,8 s, früher oder später Diamant mit mittlerer Ader | 90 s |
| 92 · Der richtige Riss | 16,3 s | 13,3 s, östlicher Riss | 120 s |
| 93 · Der letzte Förderstein | 10,6 s | 10,6 s, Hauptweg | 120 s |
| 94 · Zwei Schlüssel, drei Türen | 14,4 s | 14,4 s, Westader | 150 s |
| 95 · Unter dem Edelsteinregen | 7,0 s | 7,0 s, beide Ladungen vor der Bergung setzen lassen | 50 s |
| 96 · Der zweite Durchbruch | 20,4 s | 20,4 s, Helfer umleiten | 75 s |
| 97 · Ein Stellplatz für zwei | 1,8 s | 1,4 s, zweiten Fels zurückstellen | 45 s |
| 98 · Begegnung auf dem Heimweg | 13,7 s | 13,7 s, erstes geprüftes Abwurffenster | 90 s |
| 99 · Lass ihn liegen | 1,9 s | 1,9 s, Seitenader von Westen | 60 s |
| 100 · Das Herz des Berges | 16,3 s | 15,1 s, durch den entwässerten Abstieg zurück | 180 s |

Das sind Simulationsticks zu je 0,1 Sekunden, keine menschlichen Rekorde und keine Behauptung optimaler Lösungen. Insbesondere die kompakten Schieberätsel 97 und 99 werden nicht durch Fläche, Quote oder Replaylänge als interessant oder ausreichend schwierig bewertet. Zeitlimits sind vorläufige Spielwerte.

## Gegenproben der vorgesehenen Pflichtaktionen

| Höhle | Geprüfte Notwendigkeit und Gegenversuche | Zulässige Abweichungen |
|---|---|---|
| 91 | Alle vier unteren Smaragde reichen ohne oberen Diamanten nicht. Frühe Entnahme setzt die Last in die gemeinsame Rückkehrecke. Trotz 5/5 Punkten bleibt der Ausgang ohne vorbereiteten Stellplatz oder Eingriff in die untere Arbeitsnische unerreichbar. Rückschub in feste Erde und Nischenzugang von der falschen Schiebeseite scheitern. | Mittlere oder tiefe Ader; beide zusammen als Mehrbeute; echte Reparatur; Rückkehr durch die geöffnete Nische; späte Diamantnahme mit vorbereitetem Fangplatz ohne Schluss-Schub. |
| 92 | Kein Erz ist vor der Sprengung erreichbar, auch nicht per seitlichem Griff. Außenumlauf und 360 Warteticks ohne Verschluss sprengen nichts. Jede gewählte Bucht öffnet ihren eigenen Riss; der außerhalb der Explosion liegende Fels fällt in den Seitenzugang. | West- oder Ostbucht. Der westliche Seitenzugang lässt sich nachträglich durch Schieben und Wiederöffnen des Tors reparieren. |
| 93 | Zwei Felsen zu Runensmaragden liefern nur zwei statt vier Punkte. Ein Smaragd als Geschoss wird verbraucht und ergänzt den Dreipunktdiamanten nicht um seinen vorherigen Wert. Ohne freien Runenauslass geht ein notwendiger Rohstoff verloren. | Keine erfundene Pflicht, die beiden Produktionen in nur einer bestimmten Reihenfolge auszuführen. |
| 94 | Es gibt genau zwei Schlüssel. Beide Zugänge geschlossen: weder Erz noch hinterer Schlüssel erreichbar. Ausgang zuerst bezahlen: keine Zugangsmöglichkeit mehr. Beide Eingänge bezahlen: auch Vollsammlung öffnet die Ausgangstür nicht. | Beliebiger erster Eingang; Mischung beider Adern über die hintere Querverbindung, ohne den zweiten Eingang zu bezahlen. |
| 95 | Nur A, nur B oder gar keine Ladung reicht nicht. Der westliche gesetzte Fels sperrt den Zustieg zur unteren Galerie; nach dem Versetzen wird er erreichbar. Steine passieren Sand, die Pflichtedelsteine nicht. | Seitenfang zuerst, breiter Fang zuerst oder beide Ladungen abwarten. Der östliche Fels ist keine allgemeine Schiebepflicht. |
| 96 | Miner kann Muttergestein nicht selbst graben. Der erste Eingang verschließt zehn Ticks nach der Auslöseentnahme; der großzügig berechnete ursprüngliche Rückweg braucht mindestens 57 Schritte. Ohne zweiten Durchbruch bleibt der Ausgang danach abgetrennt. Späte statt vorbereitete Fangtasche lässt die obere Last in die Kehre rollen. | Helfer umlenken/einschließen oder Fangtasche rechtzeitig vorbereiten. Der eingeschlossene Helfer übersteht weitere 180 Ticks und zwei Formenwechsel. |
| 97 | Vollständige kleine Zustandsraumsuche mit Bewegungen, Griffen und Warten: kein Gewinn ohne Bewegung von A, ohne Bewegung von B, ohne oberes Portalpaar oder ohne inneres Portalpaar. Der Wasserschacht verhindert das Folgen hinter dem fallenden Fels. | Die doppelte Nutzung desselben Stellplatzes ist **nicht zwingend**. B lässt sich stattdessen zurückstellen; dieser echte kürzere Sieg ist gespeichert und in beiden Sprachen erklärt. |
| 98 | Jeder verbleibende Smaragdpfropfen hält die Gegnerbereiche getrennt, selbst bei bereits geöffneter Erde. Zwei freie Punkte reichen nicht; nur Fusion und Treffer liefern den fehlenden Diamanten. Genau ein Geschoss; früher Fehlwurf geht in Säure verloren. 600 Warteticks in getrennten Umläufen erzeugen keine Fusion. | Exakter Fusionsort ist keine Pflicht; das nächste Abwurffenster und ein verzögerter Start funktionieren ebenfalls. |
| 99 | Vollständige Suche in einer zugunsten des Umgehungsversuchs erleichterten Mechanik: Quote geschenkt, Erde offen, Seitenbeute entfernt, unbegrenzte Zeit. 130 Zustände, beide Entnahmearten, kein Sieg nach Entnahme der Stütze. Zusätzlicher echter Sprint und Schiebeversuche bestätigen die Ausgangssperre. | Beide Reihenfolgen der Seitenader; bewusstes Liegenlassen des Stützdiamanten bleibt notwendig. |
| 100 | Bohrung und Entwässerung bleiben auch mit geschenkten Schlüsseln nötig. Eine großzügige Weguntergrenze widerlegt den Sprint am ungeschützten Wurzelverschluss vorbei. Ohne Schlüssel ist die zweite Arbeitsseite nicht erreichbar, ohne Schlussumwandlung fehlen Punkte. Der versteinerte Kerndiamant ist durch Stahl und Kruste unzugänglich. Blockierter Runenauslass vernichtet den Schlussrohstoff. | Äußerer Rückweg über C oder trockener Abstieg rückwärts: **C ist optional**. Käferfreigabe wartet ausdrücklich auf die grabende Form; späterer Start wird mitgeprüft. |

97 und die vereinfachte 99-Prüfung erschöpfen ihre jeweils beschriebenen kleinen Zustandsräume. Die größeren dynamischen Karten wurden mit konkreten Umgehungsversuchen, Quotenrechnungen, Erreichbarkeitsmengen und Laufweguntergrenzen untersucht; daraus wird kein vollständiger Beweis über sämtliche denkbaren Eingaben abgeleitet.

## Korrekturen während der Prüfung

91 wurde nach unabhängiger Kritik neu gebaut: Die erste Fassung veränderte nur getrennte Seitenäste. Nun betrifft der Fall die gemeinsame Rücktreppe; mittlere und tiefe Ader verlangen unterschiedliche Handlungen. Die erneute unabhängige Prüfung bestätigte, dass dieser wesentliche Befund behoben ist.

96 erhielt einen senkrechten, nicht zurückschiebbaren Eingangsverschluss und zwei gewöhnliche Dachfelsen, nachdem Gegenversuche die erste Sperre und die Ein-Fels-Kehre umgangen hatten. 97 erhielt den kurzen Wasserschacht gegen das Folgen des fallenden Felsens; die zulässige Rückstellung von B blieb erhalten. 100 wartet bei A auf die konkrete Grabform statt lediglich auf irgendeine Käferform.

Die vorgeschlagene doppelte Stellplatznutzung in 97 ist damit eine Lösung, keine universelle Pflicht. Ebenso werden C in 100, die frühe Diamantnahme und der letzte Schub in 91 sowie eine dauerhafte westliche Zugangssperre in 92 nicht fälschlich als notwendig beschrieben.

## Browserprüfung

Alle zehn Hauptreplays wurden im Chromium-Browser in Deutsch bei 1280 × 800 und in Englisch bei 390 × 844 mit emulierter Touchbedienung bis zum Sieg abgespielt. Geprüft: Kapitelüberschrift, vollständige DE/EN-Hinweise, keine horizontalen Überläufe, keine abgeschnittenen HUD-Zeilen, keine JavaScript-Seitenfehler, vollständige Sicht auf die erreichten Beobachtungsrahmen, kein „Nächste Höhle“-Knopf nach 100. Separate Testprofile blieben durch das Anschauen unverändert; Schreibzugriffe ins Netz waren gesperrt.

In 100 sind wegen der Schlüsselpassage ausdrückliche Aussichtspunkte an A/B/C und an der letzten Schubseite nötig. Die kombinierte Runen-/Hebel-/Schlüsselanzeige erhält auf Desktop ihre tatsächliche Höhe. Beides wurde nach der Korrektur erneut geprüft. Screenshots liegen im isolierten Arbeitsverzeichnis unter `output/playwright/heart-*.png`; Ergebnisse in `artifacts/heart-browser-verification.json`.

Dies ist eine automatisierte Ansichtskontrolle, keine menschliche oder physische Smartphone-Abnahme. Gerade die schnelle Folgebewegung bei früher Diamantnahme in 91 muss noch von Menschen bedient werden; der geprüfte späte Sammelweg bietet eine ruhigere Alternative.

## Historie und parallele Bearbeitung

Die 80 vorhandenen Kartenhashes wurden vor den Kapiteländerungen festgehalten und gegen den aktuellen gemeinsamen Checkout verglichen: unverändert. Kapitel X verändert keine Definition aus 1–80 und löscht keine alten Regeln oder Rekorde. Die ergänzende historische Prüfung bestätigt 277 gespeicherte Replays in 2.230 serialisierten Server-Prüfschritten; `artifacts/heart-history-verification.json` nennt die untersuchten Verzeichnisse.

Die Arbeit entstand isoliert unter `codex/heart-91-100`. Der Snapshot-Ausgangscommit enthält fremde parallele Arbeiten und darf nicht als Ganzes übernommen werden. Die Übernahme kopiert ausschließlich Kapitel-X-Dateien und ergänzt Registrierungen am jeweils aktuellen Zielstand. Die gemeinsame Liste wird numerisch geordnet; solange 81–90 noch nicht registriert sind, darf der Kampagnenfortschritt nicht von 80 nach 91 springen. Nach Einbindung von 90 erfolgt die normale Freischaltung von 91.

## Technischer Abschluss

- Stabiler Gesamtstand im isolierten Checkout: `npm test -- --maxWorkers=1 --testTimeout=30000` – **46 Testdateien, 1.110 Tests bestanden**, 237,83 Sekunden.
- `npm run build` – erfolgreich, einschließlich TypeScript und Offlinepaket. Vite meldet weiterhin den großen gemeinsamen JavaScript-Chunk; kein Buildfehler.
- `npx tsx tools/verify-heart.ts` – alle gespeicherten Kapitelbeweise werden gegen den tatsächlichen Kartenstand geprüft; `--write` erzeugt sie. `npx tsx tools/verify-heart-history.ts --write` dokumentiert die 277 historischen/älteren Beweise.
- Die zusätzliche Kerndiamant-Gegenprüfung in 100 wurde nach ihrer Ergänzung separat ausgeführt: neun D-Tests bestanden. Sie erklärt die sichtbare, aber unzugängliche Wurzelbeute ausdrücklich.
- Nach Übernahme in den gemeinsamen Checkout: **67 Kapiteltests in fünf Dateien bestanden**, `npm run verify:heart` erfolgreich, alle 80 vorherigen Kartenhashes unverändert, `npm run build` erfolgreich. Sechs weitere Rendering-/Runen-UI-Tests bestanden ebenfalls.

Der gemeinsame Simulationscode entspricht dem geprüften isolierten Stand. Eine inzwischen eingetroffene Änderung aus dem Runenkapitel hält die Kamera beim Arbeiten innerhalb eines Runen-Beobachtungsrahmens fest; sie wurde erhalten. Deshalb wurde der komplette Browserdurchgang zusätzlich gegen den gemeinsamen Checkout ausgeführt. Die Freischaltung von 91 wartet regulär auf den Abschluss von 90; der zum Übernahmezeitpunkt noch fehlende Bereich 81–90 wird nicht künstlich übersprungen.

Frühe Integrationsläufe enthielten noch parallel entstehende Runenänderungen, während der Kartenbearbeitung veraltete 96/97-Beweise und unter gleichzeitiger Last zwei Testzeitüberschreitungen. Die aktuellen Quellen wurden abgeglichen, die Beweise neu erzeugt und die stabile Gesamtsuite mit einem Worker ausgeführt. Oben stehen die Ergebnisse dieses endgültigen Laufs, nicht die unvollständigen Zwischenstände.

## Menschliche Abnahme

Erfolgreiche menschliche Rekorde, Erstspielzeiten und Fehlversuche: **nicht erhoben**. Physisches Smartphone: **nicht getestet**. Verständlichkeit, Spaß, tatsächliche Schwierigkeit und Zeitlimits bleiben Gegenstand dieser Abnahme. Automatische Replayzeiten ersetzen sie nicht. Keine Veröffentlichung oder Bereitstellung auf der Live-Seite gehört zu dieser Umsetzung.
