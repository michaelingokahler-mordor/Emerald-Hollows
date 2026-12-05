# Kapitel X – Teil A: Höhlen 91, 92 und 94

Stand: 5. Dezember 2026. Implementiert in `src/chapter-ten-a.ts`, ohne Änderung historischer Karten oder zusätzlicher Ziel-Flags. Regeln: `ROOT_RULES_VERSION`. Kartenhash und Aufnahmeverwaltung übernimmt die gemeinsame Kapitelintegration.

## Entwurfsbrief und Nachbarvergleich

| Höhle | Entscheidung / Handlung | Folge und Sammlung | Raum / Rückweg | Fehler und Erholung | Abgrenzung |
|---|---|---|---|---|---|
| 91 Rücktreppe | Fangplatz vorbereiten oder später aus der unteren Nische reparieren; oberen Diamanten früh oder spät bergen; mittlere oder tiefe Wahlader nehmen. | Die Entnahme des oberen Diamanten lässt seine Last in die **gemeinsame Rückkehr-Ecke (9,7)** fallen. Bei später Bergung rollt sie stattdessen in den vorbereiteten Fangplatz. | Abknickender Abstieg, zwei ungleiche Sammeläste und ein zunächst durch einen Fels gesperrter unterer Arbeitsgang. | Ohne Vorbereitung sind nach fünf Punkten Ausgang und obere Arbeitsseite unerreichbar. Unten den Nischenfels seitlich versetzen, dann Parkfeld freilegen und Rückwegfels zurückschieben; alternativ durch den geöffneten Nischengang heimkehren. | Gegenüber 82 kein Riegelgleis; gegenüber 84 kein zentraler Umschalter. Die mittlere Sammlung ist ein Paar versetzter Griffe, der tiefe Ast benötigt Schiebeseite und Schachtfreigabe. Gegenüber 92 verändert die eigene Ernte, nicht eine Explosion, den gemeinsamen Rückweg. |
| 92 Richtiger Riss | Einen einzigen Käfer in westlicher oder östlicher Bucht einschließen. | Der gewählte Riss eröffnet den unteren beziehungsweise oberen Bergungsweg. Die Sprengung nimmt die Auflage eines Felsens außerhalb des Explosionsradius fort; der Fels besetzt danach einen Seitenzugang. | Ring um eine abgemauerte Hauptader. Westzugang unten, Ostzugang oben; der Rückweg folgt der gewählten Öffnung. | Ein falsch geschlossenes Tor lässt sich wieder öffnen. Im Westen ist außerdem nach der Sprengung eine Reparatur möglich: Fels versetzen und das Tor erneut öffnen. | Gegenüber 91 werden feste Wände entfernt und ein anderer Felszustand erzeugt. Gegenüber 93 entscheidet der Ort des Einschlusses, nicht die Aufteilung eines endlichen Produktionsvorrats. |
| 94 Zwei Schlüssel | Eine Zugangstür bezahlen und den zweiten Schlüssel für die Ausgangstür behalten. | Jede Hauptader liefert allein die Quote. Die hintere Verbindung erlaubt Mischsammlung, ohne die zweite Zugangstür zu öffnen. | Ungleiche Äste: links zwei stille Seitentaschen, rechts ein Fels und ein abgewinkelter Umweg. Gemeinsame hintere Schlüsselkammer. | Wer beide Zugänge öffnet, kann auch mit sämtlicher Beute den Ausgang nicht mehr entriegeln. Die eigene bereits geöffnete Zugangstür bleibt für die Rückkehr nutzbar. | Gegenüber 24 kommt die separate bezahlte Ausgangstür hinzu. Gegenüber Entwurf 85 ist der letzte Schlüssel keine Wahl zwischen Wartungsbogen und Bonus, sondern ein notwendiger Ausgangsvorrat. Gegenüber 93 keine zeitkritische Produktionsladung. |

Der Vergleich mit 81–90 beruht auf `KAPITEL-9-ENTWURF-81-90.md`: Dort lagen im untersuchten Checkout Entwürfe vor. Ein Vergleich mit fertigen, menschlich abgenommenen Karten wird dadurch nicht behauptet.

91 wurde nach der unabhängigen Abschlussprüfung erneut gebaut: Die erste Fassung hatte eine permanent sichere Haupttreppe und genügte dem Rückwegauftrag nicht. Jetzt liegt die Last unmittelbar über dem erforderlichen Diamanten am abknickenden Abstieg. Bei früher Bergung landet sie auf `(9,7)` und trennt **beide** unteren Sammeläste vom Ausgang. Der Stellplatz `(8,7)` muss vorher freigegraben sein, sonst scheitert der Rückschub. Die untere Reparatur beginnt auf der anderen Seite eines zweiten Felsens `(7,8)`; sein Ziel `(8,8)` und seine vom Start aus unbrauchbare Gegenrichtung verhindern einen kostenlosen Durchgang durch die Arbeitsnische. Eine echte Reparaturroute und ein Rückweg durch die reparierte Nische sind aufgezeichnet.

Die Sammlung hat ebenfalls eine nachgewiesene Alternative: Wer den Fangplatz vorbereitet und unter den Diamanten geht, lässt ihn auf die Ecke sinken. Sein Fels rollt über ihn in die Fangtasche `(8,8)`. Der Diamant wird erst bei der Rückkehr eingesammelt; kein zusätzlicher Schub ist nötig. Deshalb behauptet der Hinweis weder die frühe Diamantnahme noch den abschließenden Schub als allgemeine Pflicht. Notwendig sind die fünf Punkte und ein physisch offener Rückweg. Beide unteren Adern zusammen liefern nur vier Punkte; der obere Diamant kann nicht durch vollständige freie Sammlung ersetzt werden.

94 verwendet die vorhandenen v9-Regeln: Lose definierte Schlüssel sind seit v6 unzulässig. Zwei sichtbare, einzeln eingeschlossene Schlüsselträger geben nach der normalen Einschlusswarnung ihre Schlüssel frei. Keine neue Schlüsselsorte und kein notwendiges Abwurftiming. Insgesamt existieren genau zwei Sonnenschlüssel.

## Gemessene automatische Zeiten

Alle aufgeführten Wege gewinnen im **Zeitmodus**, inklusive Startphasen 0, 1 und 2. Sekunden sind Simulationsticks / 10, keine Schätzung menschlicher Zeiten und keine Optimalitätsbehauptung.

| Höhle | Automatischer Weg | Phase 0 | Punkte | Limit |
|---|---|---:|---:|---:|
| 91 | Früher Diamant + Mitte (Referenz) | 3,8 s | 5 | 90 s |
| 91 | Später Diamant + Mitte, Fangtasche vorbereitet | 3,8 s | 5 | 90 s |
| 91 | Früher Diamant + tiefer Ast | 5,8 s | 5 | 90 s |
| 91 | Beide unteren Adern | 6,8 s | 7 | 90 s |
| 91 | Vergessene Vorbereitung von unten reparieren | 5,4 s | 5 | 90 s |
| 91 | Tiefer Ast und Rückweg durch reparierte Nische | 6,2 s | 5 | 90 s |
| 92 | Westlicher Riss (Referenz) | 16,3 s | 6 | 120 s |
| 92 | Östlicher Riss | 13,3 s | 6 | 120 s |
| 92 | Westfels umsetzen und Tor wieder öffnen | 18,1 s | 6 | 120 s |
| 94 | Westader (Referenz) | 14,4 s | 6 | 150 s |
| 94 | Ostader | 14,8 s | 6 | 150 s |
| 94 | Über die hintere Verbindung beide Äste nutzen | 18,5 s | 9 | 150 s |

Schnellste bislang geprüfte Alternativen zur jeweiligen Referenz: 91 spätere Diamantbergung 3,8 s; 92 Ostbucht 13,3 s; 94 Ostader 14,8 s. Bei 91 erhöhen Startverzögerungen um 1/2 Ticks die Laufzeit entsprechend. Bei 92/94 werden sie in den beobachteten Gegner-/Schlüsselwartephasen aufgefangen. Die 60-Tick-Einschlusswarnung stammt aus der Spielregel; zusätzliche Laufwege oder verlangsamte Bewegung wurden nicht zur Zeitstreckung eingebaut.

## Gegenprüfungen und Grenzen

- **91:** Frühe Diamantnahme setzt den Fels nach `(9,7)`; anschließend ist der Ausgang aus der unteren Hälfte strukturell unerreichbar, obwohl nach der mittleren Sammlung bereits **5/5 Punkte** erreicht sind. Der direkte Rückschub ohne Vorbereitung bleibt an der Erde `(8,7)` hängen. Die vorbereiteten Hauptwege bergen jeweils genau eine untere Ader und räumen die gemeinsame Ecke; der Fels landet in `(8,8)`. `repairUpper` schiebt zuerst den Nischenfels von `(7,8)` nach `(8,8)`, erreicht dadurch die Grabseite und räumt danach die gemeinsame Ecke. `upperReverse` öffnet dieselbe Nische und nutzt sie selbst zur Rückkehr; der Fels darf auf `(9,7)` stehen bleiben. Der Gegenversuch von der falschen Schiebeseite kann den Nischenfels nicht in die noch feste Erde drücken. Der späte Diamantweg gewinnt mit null Schüben, weil seine **vorbereitete** Tasche die abrollende Last aufnimmt. Alle sonstigen Kristalle zusammen ergeben vier Punkte, unter der Quote fünf.
- **92:** Die äußere Erreichbarkeitsmenge liefert vor der Sprengung null Punkte, auch mit seitlichem Greifen. Ein vollständiger Außenumlauf und 360 Warteticks ohne Verschluss erzeugen keine Explosion. Ohne die gewählte Schließung gewinnen die vorgeschlagenen Wege nicht. West- und Ostweg erzeugen jeweils genau eine Explosion an `(7,9)` beziehungsweise `(17,7)`; die korrespondierenden Felsen überleben außerhalb des Sprengfelds und landen auf `(6,9)` beziehungsweise `(18,7)`. Eine behauptete dauerhafte Sperre des westlichen Seitenwegs wäre falsch: Der getestete Reparaturweg versetzt den Fels nach `(7,10)` und öffnet das Tor wieder. Der Hinweis erlaubt dies.
- **94:** Bei beiden geschlossenen Zugangstüren sind weder Erz noch der zweite Schlüssel oder eine benachbarte Greifposition erreichbar. Die geschlossene Ausgangstür bildet unabhängig von der Sammelmenge einen physischen Schnitt. Ausgang zuerst öffnen verbraucht den einzigen erreichbaren Schlüssel, beide Eingänge bleiben geschlossen. Beide Eingangstüren bezahlen verbraucht beide existierenden Schlüssel; die Ausgangstür bleibt auch nach Vollsammlung geschlossen. Alle erfolgreichen Varianten öffnen genau einen Eingang und den Ausgang. Die getestete Querroute sammelt neun Punkte ohne zweite Eingangstür; der zweite Ast wird nicht fälschlich als vollständig isoliert beschrieben.

Die Graphprüfungen behandeln Erde und Erz großzügig als passierbar, beziehen seitliches Greifen ein und halten Felsen fest. Sie beweisen die jeweils angegebene Anfangserreichbarkeit bzw. den Türschnitt, nicht sämtliche dynamischen Felszustände. Die Replay-Gegenversuche sind konkrete Stichproben; eine vollständige Suche aller Eingabefolgen wird nicht behauptet.

## Technische Prüfung / offene Abnahme

`npx vitest run tests/chapter-ten-a.test.ts --maxWorkers=1`: erfolgreiche zeitgebundene Wege in drei Startphasen, Replayprüfung, JSON-Fortsetzen alle sieben Schritte, gezieltes Fortsetzen unmittelbar vor beobachteten Schüben/Explosionen/Türöffnungen, Neustart sowie die oben beschriebenen Gegenprüfungen. Kein voller Suite-Lauf in diesem Teilauftrag; die gemeinsame Integration prüft das Gesamtprojekt.

Menschliche Erstspielzeiten, erfolgreiche menschliche Rekorde und Fehlversuche: **nicht erhoben**. Interessante Schwierigkeit oder ausreichende Spieldauer sind mit diesen Replays nicht belegt. Desktop-/Touchansicht und Verständlichkeit der Gerätezuordnung müssen in der gemeinsamen Browserprüfung und durch menschliches Spielen beurteilt werden.

Die frühe Diamantvariante in 91 enthält einen kurzen bekannten Fallmoment: nach Betreten des Diamanten hinunter und unmittelbar nach rechts gehen. Wer nach dem Abstieg unter der fallenden Last stehen bleibt, stirbt. Der späte Diamantweg mit vorbereiteter Fangtasche vermeidet diese unmittelbare Folgebewegung. Die tatsächliche Touchbedienbarkeit dieses Moments bleibt Teil der UI-/Spielabnahme.
