# Kapitel X: Bau- und Gegenprüfungsnotizen 95–97

Stand 5. Dezember 2026. Implementierung in `src/chapter-ten-b.ts`; Prüfungen in `tests/chapter-ten-b.test.ts`. Die Karten verwenden die bestehenden v9-Regeln. Keine zusätzliche Pflichtvariable und keine Engineänderung. Diese Notiz dokumentiert automatisierte Nachweise; sie ist keine menschliche Spielabnahme.

## Designbrief und Abgrenzung

| Höhle | Leitentscheidung und Handlung | Folge und Sammlung | Raumstruktur / Risiko | Rückweg und Vergleich |
|---|---|---|---|---|
| 95 | Den Seitenfang vor der breiten Ladung bergen oder erst beide Ladungen setzen lassen. | A liefert einen Smaragd und einen verzögerten Fels. Der Fels sperrt dieselbe Querung, die zur B-Ernte führt. B liefert einen Diamanten neben einer zweiten Geröllspur und Säure. | Zwei getrennte Edelsteinschächte und zwei ausschließlich von Felsen durchquerte Sandspuren; untere Randgalerie, kein kopierter Sammelsaal. | Nach A muss der westliche Fels versetzt werden; B zuerst vermeidet diese Arbeit. Anders als 93/78 wird nichts produziert und kein Zauberwandfenster bedient. Gegenüber 83/89 erfolgt die Änderung durch abgelagertes Material ohne Steinriegel. |
| 96 | Den Helfer nach dem zweiten Durchbruch ablenken oder rechtzeitig seine spätere Felslast auffangen. | Vier kleine Smaragdbuchten begleiten die Bohrstrecke. Der innere Diamant setzt einen Fels frei, der den ersten Eingang unverschiebbar verschließt. | Senkrechter Eingang, äußerer Sammelbogen, abgelegene Auslösenische, zweiter Rückstieg, eigener Käferumlauf. | Die gleiche Wache öffnet zuerst beide Verbindungen und gefährdet dann den Rückweg. Anders als 68 ist der zweite Durchbruch erwünscht und für den Rückweg nach der Ernte nötig; keine Corruption. |
| 97 | Über Portale die Arbeitsseiten zweier Felsen erschließen und ihre Endstellung wählen. | A landet auf dem gemeinsamen Stellplatz, B wird umgesetzt, danach lässt sich A in die Endnische schieben. B kann den Stellplatz übernehmen oder zurück in seine alte Bucht geschoben werden. Die beiden Diamanten liegen direkt unter Arbeitspositionen. | Sehr kleiner Schieberaum mit einem kurzen Wasserschacht für A und zwei Spielerportalpaaren. | Kein angehängter Erzraum. Gegenüber dem 82-Entwurf zwei gekoppelte Felsen statt eines Hindernisses in einer Riegelbahn; gegenüber 88 zwei reale Schiebeseiten statt zweier Riegelschaltungen. |

Die Kapitel-IX-Abgrenzung basiert auf `KAPITEL-9-ENTWURF-81-90.md`: Dort sind 82 ein Fels aus einer Fahrbahn und 88 zwei hebelbediente Riegel. Es wurde keine noch nicht vorhandene Spielerabnahme für 81–90 unterstellt.

## Bewusste Entwurfskorrekturen

### 95

Die breite Ladung erzeugt einen echten Zugangskonflikt: Nach dem Setzen steht ihr Fels bei (8,10), vor dem einzigen Zustieg zur unteren Randgalerie. Zwei Rechtsverschiebungen reichen, um (9,14) wieder erreichbar zu machen; der bekannte Hauptweg benutzt drei. Wer B zuerst holt, erreicht dessen Fang ohne diese Verschiebung. Beide Alternativen sind vollständig spielbar.

Der Grundaufbau verwendet genau vier Quotenpunkte; es gibt keinen verzichtbaren Zusatzdiamanten. Die Säure liegt neben dem schmalen Fang, nicht unter einer Pflichtedelsteinbahn. Es wird deshalb kein angeblicher verkraftbarer Edelsteinverlust und keine zwingende Bewegung des östlichen Felsens behauptet. Vollständiges Abwarten vor der Bergung ist ausdrücklich zulässig, führt aber im Gegensatz zu B-zuerst zu zusätzlicher Schiebearbeit.

### 96

Die zuerst erprobte waagerechte Eingangssperre ließ sich zurückschieben. Der gebaute Eingang ist senkrecht. Sein Sperrfels landet bei (9,11), auf dem unpassierbaren Pit; links fehlt die Schiebefläche. Von rechts ist kein Schub möglich, weil das Zielfeld links eine Wand ist.

Eine Stahlplatte lenkt in diesen Regeln keinen Fels um. Deshalb verwendet die Auslösenische einen fest eingeschlossenen normalen Fels als Umlenkauflage. Der nachfallende Fels rollt über diesen nach links und passiert Sand. Der Sand verhindert zugleich, dass der Miner den Auslass von unten zur Auslösenische hochklettert. Edelsteine gehen dort niemals durch Sand. Die Entnahme muss von (11,6) erfolgen: erst Erde entfernen, sofort den gefallenen Diamanten greifen.

Nach Entnahme benötigt die Sperre zehn weitere Ticks. Ohne zweiten Durchbruch sind es von der Entnahmeposition mindestens 57 orthogonale Schritte zurück zum ersten Eingang. Diese Untergrenze ignoriert Käfergefährdung und ist damit zugunsten des Umgehungsversuchs gerechnet. Der Fels ist schon lange vorher am Eingang.

Eine einzelne Felslast ließ nach Unterhöhlung einen Weg über die Bohrstelle frei. Die gebaute Last enthält deshalb zwei gewöhnliche Felsen. Ohne Umlenkung muss die Fangtasche vor dem Fall ausgegraben sein; nachträgliches Freilegen kommt zu spät, weil der obere Fels sonst in die Rückwegkehre rollt. Der alternative Replay bereitet die Tasche unmittelbar nach der zweiten Bohrung vor und holt erst danach den Auslösediamanten.

Z schließt die gefährliche Abzweigung und öffnet den Nebenraum. Sobald der Käfer vollständig in dessen Umlauf ist, schließt ein zweiter Zug die Einfahrt wieder. Der Umlauf umfasst acht begehbare Felder und ist kein Zweifeldkäfig. Eine zusätzliche Warteprobe über 180 Ticks durchläuft zwei Formenwechsel, ohne den Käfer zu verlieren oder die Sperre wieder zu öffnen.

Die normalen Fundstellen liefern genau sieben Punkte: vier Smaragde plus Auslösediamant. In den geprüften Fang- und Umleitungswegen entsteht keine zusätzliche Gegnerbeute. Der offene, zeitabhängige Käferraum wurde nicht vollständig exhaustiv untersucht; insbesondere wird aus diesen Replays allein kein mathematischer Ausschluss jeder denkbaren, absichtlich verzögerten Gegnerverwertung behauptet.

### 97: tatsächliche Alternative statt falscher Pflicht

Der Entwurf forderte denselben Stellplatz zweimal. Das ist der Hauptweg: A fällt auf (8,8), geht später nach (6,8), anschließend übernimmt B (8,8). Die realen Regeln erlauben aber auch, B von der inneren Seite wieder nach rechts auf (11,8) zu schieben. Das ist schneller und wurde als vollständige Alternative behalten. Die Wiederverwendung des Stellplatzes ist daher **keine universelle Pflicht**; beide DE/EN-Hinweise benennen die Alternative ausdrücklich. Eine unsichtbare Zielvariable wurde nicht ergänzt.

Der kurze Wasserschacht bei (8,7) lässt den Fels, aber nicht den Miner hindurch. Er verhindert den nachgewiesenen Umgehungsversuch, A beim Fallen zu folgen und dadurch beide Schiebeseiten vorzeitig zu erreichen. Die Portale selbst transportieren weiterhin nur den Miner. Wasser wird hier weder abgelassen noch neu eingeführt.

## Zeitgebundene automatische Replays

Alle aufgeführten Wege gewinnen in Startphasen 0, 1 und 2. Die Tabelle nennt Phase 0; die beiden anderen Phasen wurden ebenfalls direkt simuliert, exportiert und verifiziert. Ein Tick entspricht 0,1 Sekunden. Keine Hochrechnung auf menschliche Spielzeit.

| Höhle / Weg | Ticks | Sekunden | Zeitlimit |
|---|---:|---:|---:|
| 95, beide Ladungen vor der Bergung setzen lassen | 70 | 7,0 | 50 s |
| 95, Seitenfang zuerst | 94 | 9,4 | 50 s |
| 95, breiten Fang zuerst bergen | 96 | 9,6 | 50 s |
| 96, Helfer umleiten und einschließen | 204 | 20,4 | 75 s |
| 96, Fangtasche vorher ausheben | 216 | 21,6 | 75 s |
| 97, Stellplatz zweimal verwenden | 18 | 1,8 | 45 s |
| 97, B zurück nach rechts stellen | 14 | 1,4 | 45 s |

Die 95-Wege enthalten ausdrücklich dokumentierte Wartezeiten zum vollständigen Setzen. Ihre Zeiten belegen keine allgemeine Rangfolge aller denkbaren schnellen Ernten. Der zusätzliche 96-Formenwechseltest gewinnt nach 384 Ticks. Schnellste hier tatsächlich getestete Wege: 95 Hauptweg, 96 Umleitung, 97 Rechtsrückstellung. Die Limits sind vorläufige Spielwerte, kein durch menschliche Tests bestätigter Schwierigkeitsgrad.

## Prüfungen und Grenzen

`npx vitest run tests/chapter-ten-b.test.ts --maxWorkers=1`: 15 Tests erfolgreich. Für jede definierte Route und jede Startphase werden nicht nur Sieg und Restzeit geprüft: der exportierte Replay wird normal verifiziert, jeder einzelne Zwischenzustand wird kopiert und mit dem nächsten Eingabeschritt fortgesetzt, anschließend wird der Neustart mit einem frischen Ausgangszustand verglichen.

Weitere Gegenproben:

- 95: keine Ladung / nur A / nur B; Quote bleibt unerfüllt. Erreichbarkeit vor und nach Verschieben des breiten Felsens; beide Sammelreihenfolgen und vollständiges Abwarten; sämtliche vier Punkte geborgen; kein Edelstein zu irgendeinem Replaytick im Sand.
- 96: Miner gräbt die erste Muttergesteinwand nicht; Auslösediamant von außen nicht erreichbar; nur vier Smaragde öffnen den Ausgang nicht. Nach dem Felsfall disconnectiert eine wieder als geschlossen untersuchte zweite Bohrung den inneren Bereich vom Ausgang. Der Sperrfels lässt sich auch von rechts nicht verschieben. Sofortige Flucht zum ersten Durchlass: 57 Schritte gegen zehn Ticks. Fangtasche im Alternativweg weglassen scheitert. Umgeleiteter Käfer übersteht Formenwechsel im abgesperrten Nebenraum.
- 97: vollständige Suche im kleinen Zustandsgraphen mit vier Bewegungen, vier seitlichen Griffen und Warten. Kein Erfolg, wenn A nicht horizontal bewegt werden darf (1 erreichbarer Zustand), B nicht bewegt werden darf (17), das obere Portalpaar nicht verwendet werden darf (14), oder das innere Portalpaar nicht verwendet werden darf (42). Die Suche berücksichtigt reale Schwerkraft, Kollisionen, Sammlungen und beide Portalrichtungen. Sie prüft damit auch seitliche Griffe, andere Parkplätze und rückwärts benutzte Portale innerhalb dieses kleinen Raums. Der unbeschränkte Suchlauf findet einen Sieg nach 181 untersuchten/entdeckten Zuständen; sein gefundener 14-Eingaben-Weg wurde danach als echter zeitgebundener Replay in allen drei Phasen bestätigt.

Die 97-Suche normalisiert nur den für diese gegner- und schalterfreie Karte irrelevanten Countdown. Sie ist kein allgemeiner Solvernachweis für 95/96. Deren gezielte Gegenproben und strukturellen Reichweitenprüfungen sind bewusst enger bezeichnet.

Menschliches Erstspiel, Fehlversuche, erfolgreicher menschlicher Rekord sowie Desktop-/Touchabnahme sind noch offen. Automatische Zeiten oder Kartenfläche ersetzen diese Abnahme nicht. Beobachtungsrahmen bei Z und der Diamantnische sind gesetzt; ihre tatsächliche Lesbarkeit muss in der integrierten Ansicht geprüft werden.

Diese drei neuen Definitionen ändern keine historischen Höhlen. Export, Kampagneneinbindung, historische Hashprüfung und Veröffentlichungszustand gehören zur übergeordneten Integration; hier wurden keine bestehenden Leveldefinitionen überschrieben.
