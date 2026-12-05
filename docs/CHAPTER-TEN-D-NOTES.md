# Kapitel X: Förderstein und Finale (93, 100)

Stand: 5. Dezember 2026. Karten in `src/chapter-ten-d.ts`, Gegenprüfungen in `tests/chapter-ten-d.test.ts`. Es gelten die vorhandenen Zauberwand-, Wurzel-, Wasser-, Käfer- und Schlüsselregeln. Keine neue Grundregel und kein unsichtbares Pflichtflag.

## Designbrief und Vergleich

| Höhle | Entscheidung und Handlung | Folge und Sammelplanung | Raumstruktur und Rückweg | Scheitern und Abgrenzung |
|---|---|---|---|---|
| 93 – Der letzte Förderstein | Zwei Felsen einer gemeinsamen Schiebegalerie zwischen Runenwand und Käferabwurf aufteilen. Zuerst den Runenauslass freiräumen; einen Fels links zuführen, den anderen rechts über Hebel B abwerfen. | Ein Runensmaragd und der Kristallkäferdiamant ergeben genau vier Punkte. Beide Felsen zu Smaragden umzuwandeln reicht nicht. | Obere Verteilergalerie, zwei unterschiedliche senkrechte Zuführungen, unterer Sammelbogen. Der Weg zum Abwurf und die Bergung sind getrennt. | Ein verlorener Rohstoff ist nicht ersetzbar. Anders als 92 wird kein Riss gesprengt; gegenüber 95 konkurrieren zwei Verwendungen desselben Vorrats statt zwei Erntezeitpunkte. Die Zauberwand wird nicht bloß als erneute Einführung aus 71–80 verwendet. |
| 100 – Das Herz des Berges | Den einzigen Fels zuerst als Wurzelverschluss einsetzen. Den Grabekäfer in grabender Form freilassen, ihm durch drei Muttergesteinstellen folgen und B erst nach seinem Durchgang schließen. | B schließt die Wurzelkammer und entleert den Abstieg. Drei tiefe Diamanten liefern neun Punkte; der Schlüssel erschließt die andere Arbeitsseite des Schutzfelsens. Nach der Versteinerung wird genau dieser Fels in der Runenwand zum letzten Quotenpunkt. | Oberer Ausgangsknoten, geknickte Bohrstrecke, tiefer Sammelbereich, zwei mögliche Rückwege, abschließender Schub von der gegenüberliegenden Seite. | Ohne Schutz verschließt die Wurzel den gemeinsamen Rückschnitt. Ein verstopfter Runenauslass vernichtet den einzigen Schlussrohstoff. Gegenüber 96 öffnet der Helfer nicht nur einen Ersatzrückweg: Bohrung, Wurzelschutz, Entwässerung, Schlüssel und Umwandlung hängen nacheinander voneinander ab. Nach der bewussten Unterlassung in 99 muss derselbe Stein hier ausdrücklich zweimal seine Funktion ändern. |

## Gegenproben und echte Alternativen

**93:** Die Karte enthält genau zwei Felsen und einen Kristallkäfer. Beide Felsen in der Runenwand ergeben nachweislich nur zwei statt vier Punkte. Ein erzeugter Smaragd als Geschoss wird verbraucht und kann deshalb nicht zusätzlich zum Dreipunktdiamanten zählen. Die erste Ausgabe landet im zunächst blockierten Auslass; ohne Freiräumen geht ein Rohstoff verloren, und nach Bergung des Käfers bleiben nur drei Punkte. Es wird keine bestimmte Reihenfolge der beiden technisch möglichen Produktionen als universelle Pflicht behauptet.

**100:** Erreichbarkeitsproben schenken dem Umgehungsversuch alle Schlüssel und ignorieren Gegner sowie bewegliche Lasten. Trotzdem ist die tiefe Beute anfangs durch die Bohrstellen und vor B durch das Wasser abgetrennt. Auch der untere C-Hebel ist von oben nicht vorzeitig erreichbar. Die kürzeste räumliche Runde zur einzigen Aufnahmeseite des tiefsten Pflichtdiamanten und zurück zu einem der beiden Ausgangsschnitte dauert selbst bei geschenkten Bohrungen, offenen Toren und trockenem Wasser mehr als die 36 Ticks, die die ungeschützte Wurzel bis zur Rückverbindung braucht. Eine echte Route ohne Schutzstein bestätigt den verschlossenen Rückweg.

Vor der Schlüsselbergung sind neun Punkte vorhanden, die Gegenseite des Schutzsteins bleibt unerreichbar. Vor dem letzten Schub ist die Wurzel vollständig versteinert, die Quote aber weiterhin unerfüllt. Ihr Kerndiamant entsteht tatsächlich, bleibt jedoch zwischen drei Stahlflächen und der Wurzelkruste eingeschlossen. Auch bei geschenkten Schlüsseln ist keine seiner Aufnahmeseiten erreichbar. Ohne freigeräumten Runenauslass wird der Schlussstein vernichtet; ein zugänglicher Ersatz für den zehnten Quotenpunkt existiert nicht.

**C ist optional.** Die äußere Rückgalerie ist der Hauptweg. Der bereits entwässerte Abstieg lässt sich ebenfalls rückwärts benutzen; diese Alternative gewinnt ohne Öffnen des C-Tores. Hinweise und Prüfungen beanspruchen dafür keine Pflicht. Ein zunächst zu ungenauer Wartebefehl konnte bei späterem Start den Käfer in Kristallform freilassen. Die Lösung wartet jetzt ausdrücklich auf seine grabende Form. Der verzögerte Start bei Tick 14 ist als Regressionstest enthalten; die unabhängige Prüfung gewann außerdem für alle Startversätze 0–40.

## Replays und Darstellung

| Höhle / Weg | Automatische Zeit, Phase 0 | Limit |
|---|---:|---:|
| 93 Hauptweg | 10,6 s | 120 s |
| 100 Hauptweg über C | 16,3 s | 180 s |
| 100 durch den trockenen Abstieg zurück | 15,1 s | 180 s |

Die regulären Prüfungen umfassen Startversätze 0/1/2, echten Zeitmodus, positive Restzeit, Export und erneutes Abspielen. Der zentrale Kapitelprüfer lädt vor jedem Eingabeschritt den JSON-Speicherzustand neu, prüft Neustarts und lässt die gespeicherten Beweise durch die serverseitige Prüfung laufen. Keine der Zeiten ist eine menschliche Spielzeit oder ein Optimalitätsnachweis.

93 besitzt einen Beobachtungsrahmen für B, Geschoss und Ziel. In 100 sind Aussichtspunkte an A, B und C sowie an der letzten Schubseite gesetzt. Das ist nötig, weil Karten mit Schlüsselpassagen die ältere automatische Hebelkamera nicht verwenden. Die Fenster umfassen die jeweils zusammengehörenden Apparate; die Browserprüfung kontrolliert ihre tatsächliche Sichtbarkeit auch im schmalen Touchformat.

Die Gegenproben kombinieren echte Fehlversuche mit räumlichen und materiellen Schranken. Sie sind keine vollständige Suche über alle dynamischen Gegner-/Wurzelzustände des Finales. Menschliche Erstspielzeit, Fehlversuche und Schwierigkeitsabnahme bleiben offen.
