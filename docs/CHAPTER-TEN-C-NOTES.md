# Höhlen 98–99 · Bau- und Prüfnotizen

Stand: 5. Dezember 2026. Eigenständige Karten für den freigegebenen Kapitel-X-Entwurf; aktuelle Regeln `ROOT_RULES_VERSION`, keine versteckten Pflichtflags. Definitionsdatei `src/chapter-ten-c.ts`, gezielte Prüfungen `tests/chapter-ten-c.test.ts`. Historische Kapiteldateien wurden bei dieser Teilaufgabe nicht verändert.

## Designbrief und Vergleich

| Höhle | Leitentscheidung und Handlung | Folge und Sammelplanung | Raumstruktur / Rückweg | Scheitern und Erholung | Abgrenzung |
|---|---|---|---|---|---|
| 98 · Begegnung auf dem Heimweg | Die beiden Smaragdpfropfen sammeln, über den äußeren Stollen zum Abwurf zurückkehren, Farben und Treffpunkt beobachten und erst den Kristallkäfer treffen. | Jeder notwendige Smaragd öffnet einen getrennten Umlauf. Beide zusammen geben nur 2 von 5 Punkten; der Fusionsdiamant liefert die fehlenden 3. | Zwei zunächst getrennte Ringe, gemeinsamer unterer Verbindungsgang mit Arbeitsabzweigen und äußerem Rücklauf zum oberen Abwurfstand. | Ein verpasster Abwurfzeitpunkt erlaubt den nächsten Umlauf. Ein tatsächlicher Fehlwurf sinkt durch Sand in Säure. Langes unbeobachtetes Warten bleibt gefährlich: Der Kristallkäfer kann zum Gräber werden und Erde am Abwurf öffnen. | Gegenüber der frühen Fusionseinführung schaffen die Sammelhandlungen erst die Verbindungen und legen den Rückweg frei. Gegenüber 97 sind Gegnerphasen statt statischer Schiebeseiten entscheidend; 99 wechselt bewusst zur ruhigen Unterlassung. |
| 99 · Lass ihn liegen | Die gesamte Seitenader bergen und den auffälligen Stützdiamanten bewusst auslassen. | Die Ader bringt 6 Punkte. Der zusätzliche Diamant bringt 3, lässt aber den Fels vor dem Ausgang stecken. | Kleiner Querschnitt: obere Sackgasse zur Stütze, seitliche Ader mit zwei Arbeitsnischen und unterer Ausgangsgang. | Verrutschte Aderbeute bleibt über beide Nischen erreichbar. Nach Entnahme der Stütze ist kein Rücksetzen des Felsens möglich. | Anders als 91 braucht es keine aktive Umordnung des Hauptfelsens. Gegenüber der ruhigen 88 aus dem Kapitel-IX-Entwurf ist keine Riegelstellung zu ändern; gerade das unberührte Fundstück erhält den Heimweg. |

Die Kapitel-IX-Vergleichsgrundlage ist `docs/KAPITEL-9-ENTWURF-81-90.md` (noch als Entwurf gekennzeichnet). Diese zwei Karten verwenden keine Steinriegel und wiederholen keine dort vorgesehene Riegelapparatur.

## Konkrete Geometrie

### 98

- Anfangsringe: West `(4..6,4..6)`, Ost `(14..16,4..6)`, jeweils ein Stahlkern. Die Smaragde `(7,6)` und `(13,6)` sitzen auf Stahl und verschließen die Anschlüsse.
- Die Fusion ist notwendig, **ihr exakter Ort ist es nicht**. Im geprüften Hauptweg treffen sich die Gegner im geöffneten Rückweg bei `(12,8)`. Der Kristallkäfer erreicht anschließend die gemeinsame Abwurfspur `(10,6)`.
- Ein einziger Fels liegt `(10,3)` über der seitlich lösbaren Erdauflage `(10,4)`. Sein Fangfeld liegt über Sand `(10,7)` und Säure `(10,8)`. Sand hält den erzeugten Diamanten; ein unbenutzter oder gewöhnlichen Käfer treffender Fels geht anschließend verloren. Das sind bereits vorhandene Sand- und Säureregeln.
- Die beiden ursprünglichen Smaragde sind keine zusätzlichen Geschosse: Sie liegen auf Stahl, können nicht geschoben oder angehoben werden und rollen ohne Objektauflage nicht seitlich ab. Würde einer dennoch geopfert, fehlte sein Quotenpunkt; es existiert kein unabhängiger Bonusvorrat.
- Das Öffnen beider Umläufe erzwingt nicht sofort eine bestimmte Farbfolge. Einzelne blaue/lila Käfer wechseln ausschließlich zwischen diesen beiden Formen. Erst Fusion erzeugt die Kristall-/Gräberfamilie.

### 99

- Der Fels `(13,3)` steht auf dem Diamanten `(13,4)`, mit Stahlwangen links und rechts des Felsens. Darunter liegt **ein Sandfeld** `(13,5)`: Ohne diese bekannte selektive Auflage würde der Diamant selbst in einen offenen Schacht fallen. Sand hält Edelsteine, lässt den Fels nach fünf Ticks durch und sperrt den Griff von unten.
- Die Stütze ist ausschließlich von `(12,4)` erreichbar. Entnahme durch Bewegung und durch seitliches Greifen wurden beide untersucht. Der Rückweg führt links über `(3,4)` nach `(3,8)` und dann zum Ausgang `(14,8)`; die Last ist vorher in `(13,8)` angekommen.
- Von links kann der endgültige Fels nicht in das Ausgangsfeld geschoben werden. Seine rechte Schiebeseite ist bereits das Ausgangsfeld, das man nicht als Arbeitsplatz betreten und wieder verlassen kann. Die Stahlwangen schließen eine vorzeitige Verlagerung der oberen Last aus.
- Die Seitenader liegt in den Spalten 3–7. Ihre beweglichen Kristalle können nicht angehoben oder seitlich in den Schacht bei x=13 versetzt werden. Sie können den Fall deshalb nicht als Ersatzstütze auffangen.

## Automatische Zeitmessung

Zeitmodus, 100 ms pro Tick; keine menschlichen Zeiten und keine Optimalitätsbehauptung.

| Höhle / geprüfter Weg | Startphase 0 | Startphase 1 | Startphase 2 | Zeitlimit |
|---|---:|---:|---:|---:|
| 98 Hauptweg | 137 Ticks / 13,7 s | 137 / 13,7 s | 137 / 13,7 s | 90 s |
| 98 erstes Abwurffenster auslassen | 185 / 18,5 s | 185 / 18,5 s | 185 / 18,5 s | 90 s |
| 99 Seitenader von Westen | 19 / 1,9 s | 20 / 2,0 s | 21 / 2,1 s | 60 s |
| 99 Seitenader von Osten | 27 / 2,7 s | 28 / 2,8 s | 29 / 2,9 s | 60 s |

98 trifft im Hauptweg bei Tick 109, im späteren Umlauf bei Tick 157. Eine zusätzliche erfolgreiche Prüfung beginnt erst nach 120 Warteticks und gewinnt bei Tick 257 mit vier tatsächlichen Farbwechseln. Das belegt keine beliebig lange oder in jeder Phase sichere Wartezeit. 99 ist absichtlich sehr kurz und ruhig; seine kleine Fläche oder Replayzeit sind kein Nachweis spielerischer Qualität.

## Gegenprüfungen und Umfang

`npx vitest run tests/chapter-ten-c.test.ts --maxWorkers=1`: **9 Tests bestanden**.

- Alle vier vollständigen Wege in drei Startphasen; Zeitmodus, Restzeit, Export/JSON-Rundlauf und deterministische Replayprüfung.
- JSON-Speicherzustand vor **jedem** Eingabeschritt der Haupt- und Alternativwege laden und den nächsten Zustand vergleichen. Das umfasst insbesondere Fusion, Abwurf und Transmutation. Neustarts ergeben wieder exakt den Initialzustand.
- 98: Beide Smaragde müssen vor Fusion gesammelt sein; genau eine Fusion und Transmutation, anschließend exakt 5 Punkte und keine Restobjekte.
- 98: Strukturelle Trennung mit jedem einzeln erhaltenen Pfropfen. Dafür werden bereits alle Erdgänge als offen gewährt und der andere Pfropfen entfernt. Die erreichbaren Gegnerbereiche haben weiterhin keinen gemeinsamen oder benachbarten Treffpunkt. Damit ist nicht nur eine einzelne ausgelassene Sammelroute geprüft.
- 98: Gesamter Außenwert 2, genau ein Fels; beide Smaragde auf Stahl. Vorzeitiger Abwurf vor jeder Freilassung verschwindet nachweislich in Säure. Ohne Geschoss gibt es keinen Transmutationsweg.
- 98: 600 echte Warteschritte in den ursprünglichen Umläufen mit wiederholtem Formenwechsel erzeugen weder Kristallkäfer noch Fusion. Die Quotenrechnung berücksichtigt damit die Formen der beiden Ausgangskäfer. Keine Behauptung, dass der konkrete Fusionsort zwingend sei.
- 99: Vollständige Ader in beiden Reihenfolgen, erhaltene obere Last, direkter Ausgangsversuch mit null Punkten.
- 99: Erschöpfende Suche in einer **bewusst erleichterten mechanischen Reduktion**: gesamte Quote geschenkt, sämtliche Erde der Seitenader ausgegraben, Seitenbeute entfernt, unbegrenzte Zeit. Alle neun Aktionen (vier Bewegungen, vier Griffe, Warten) werden bis zum Zustandsabschluss untersucht. Schlüssel enthält Spielerposition, Lasten, Fallzustand und relativen Sandfortschritt; keine Gegner oder zeitabhängigen Schalter existieren. **130 eindeutige Zustände**, beide Entnahmearten erreichbar, kein Gewinn nach Entnahme der Stütze. Nur Gewinne mit intakter Stütze. Die entfernte Seitenbeute kann physisch nicht in den Lastschacht gelangen; sie könnte keine zusätzliche Rettung liefern.
- 99: Zusätzlich echte gierige Route nach vollständiger Ader mit 9 Punkten, Speicher-Rundlauf vor jedem Schritt des Falles, sofortiger Rücklauf und wiederholter Schiebeversuch: Spieler bleibt bei `(12,8)`, Fels bei `(13,8)`, Ausgang offen aber unerreichbar.

## Offene menschliche Abnahme

Kein menschlicher Durchlauf, keine Erstspielzeiten, keine Fehlversuchszahl und keine Desktop-/Touchabnahme wurden in dieser Teilaufgabe erhoben. Insbesondere prüfen: Lesbarkeit des selektiven Sandfelds in 99, Erkennen der bewusst auszulassenden Stütze, Beobachtbarkeit der Farbwechsel und Abwurfentscheidung in 98. Ein längeres Warten nach bereits erfolgter Fusion kann die Kristallform zum Gräber wechseln lassen und den oberen Erdverschluss gefährden; die Hinweise behaupten deshalb keine dauerhaft sichere Wartebucht.
