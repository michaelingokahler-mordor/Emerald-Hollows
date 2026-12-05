# Revision der Tiefenstollen 58–60

| Höhle | Leitentscheidung und Handlung | Folge, Sammlung und Rückweg | Vergleich und Risiko |
|---|---|---|---|
| 58 | Das Portal vor dem Abbau des grünen Tragsteins benutzen und den Schiebezugang von der Gegenseite vorbereiten. | Nach dem Einsturz muss der Landepunkt freigeräumt werden. Der Außenstollen führt an die Rückseite eines zweiten Felsens. Erst sein Versetzen öffnet den Reparaturzugang. | Anders als beim Käferwurf in 57 ist ein verfrühter Abbau reparierbar. Der Fehler verändert die erforderlichen Schubpositionen. |
| 59 | Zwischen oberem und unterem Abbau wählen. Drei Erdstützen tragen gestaffelte Erzpakete. | Eine gelöste Stütze verändert das darunterliegende Fangfenster. Die mittlere Stütze bleibt auf der unteren Route stehen, bis die Gegenseite erreichbar ist. Die volle Ausbeute zählt. | Anders als in 58 ist Erzverlust endgültig. Es gibt keine Patrouille. Vor dem Auslösen kann der Spieler die Abbaufolge in Ruhe planen. |
| 60 | Einen Fels an zwei Fangstellen einsetzen. Zwischen den Lieferungen den Sandkanal vorbereiten und den Fels umsetzen. | Beide Lieferungen bergen, den unteren Zugang entwässern und denselben Fels in die Säure schieben. | 59 dreht sich um die Stützen mehrerer Adern. Hier muss ein beweglicher Auffangboden nach dem ersten Einsatz für den nächsten bereitstehen. |

Für die Erprobung gelten vorläufig 600 Sekunden je Höhle. Menschliche Erstspielzeiten, erfolgreiche menschliche Rekorde und die angestrebten drei bis acht Minuten sind offen.

## Spielbare Entscheidungen und Gegenproben

**58.** Der einzige Sonnenschlüssel öffnet eine von zwei Gruben. Oben trägt ein grüner Stein einen Fels und einen Diamanten. Wer zuerst die seitliche Grube freilegt, kann den nachrutschenden Fels hineinschieben und vom freigewordenen Gang aus H1 bedienen. Unten gibt es eine überflutete Diamanttasche und zwei Kristalle über Säure. Beide Gruben liefern sieben Punkte. Für die übrigen sieben braucht man den Tragstein und den nachrutschenden Diamanten an A sowie den Fund beim Ausgang. R1 sitzt hinter dem ursprünglichen Felsplatz. Nach dem frühen Einsturz haben wir den Landefels und den Reparaturfels festgehalten und alle anderen beweglichen Objekte für die Erreichbarkeitsprüfung entfernt. Beide Seiten von H1 bleiben getrennt. Auch nach dem ersten Schub blockiert der Reparaturfels noch die Abzweigung. Erst der zweite Schub räumt sie. Der obere Hauptweg lässt diesen Fels am Startplatz stehen.

**59.** Unter der gemeinsamen Säuretasche der westlichen und mittleren Ader liegt eine Erdflanke. Solange sie steht, kann das Erz auch nach einer unbeaufsichtigten Freigabe auf der unteren Ader liegen bleiben. Gräbt man die Flanke beim westlichen Abbau ab und lässt die mittlere Ladung danach fallen, gehen zwei Diamanten verloren. Der sofortige Griff an der Stütze rettet beide. Im Osten folgt ein Deckfels den Kristallen. Die vorbereitete trockene Tasche rechts empfängt zwei Stücke nacheinander. Öffnet man zuvor auch die linke Säureseite, fehlt anschließend Erz für die Quote. Als dritte spielbare Route kann man beide oberen Steine unmittelbar an der östlichen Stütze fangen. Die untere Ostader bleibt dann bis nach den beiden Handgriffen liegen.

**60.** Q1 und Q2 geben jeweils den ersten Diamanten frei. Ohne den Fels unter der entsprechenden Säurelippe sinkt die noch erreichbare Ausbeute von 14 auf elf Punkte. Der erste Diamant liegt jeweils in der offenen Verriegelung über der Ladeklappe. Solange er dort liegt, blockiert er das vorzeitige Schalten der Reserve, des Sortierbodens und des Transfers. Die Erreichbarkeitsprüfung findet vor der Freigabe keine benachbarte Zelle, von der er abgegriffen werden könnte. U1 und U2 senken den ortsfesten Sortierstein ab. Erst dann kann der Schiebefels auf dessen alten Platz rücken. Solange der Schiebefels die Lippe belegt, verhindert die besetzte Torzelle das Schalten der Reserve. In beiden Galerien belegen die Zustände nach der Reservefreigabe tatsächlich Erz direkt über derselben Fels-ID. Die obere Reserve fällt senkrecht. Die untere läuft über zwei gestaffelte Steine und wird an zwei Fenstern geborgen. Beim Wechsel der Ebene muss die Erde vor dem Sandkanal bereits entfernt sein, damit der Fels im nächsten Schub weiterkommt. Ohne S1 bleibt auch bei voller Quote die östliche Seite des letzten Schubs abgeschnitten. Nach dem letzten Schub verschwindet derselbe Fels in der Säure. Die vier Sortiersteine bleiben zurück.

## Automatische Zeitmessung

Jede Route wurde mit normalem Zeitlimit über die Eingabe-Simulation gespielt. Startphasen 0 bis 5 Ticks führten bei allen sieben Routen zum Sieg. Die Tabelle zeigt Phase 0 bei zehn Ticks pro Sekunde. Alle 42 exportierten Eingabefolgen wurden nochmals abgespielt und ergaben den gleichen Endzustand.

| Höhle | Hauptweg | Weitere geprüfte Wege | Schnellster hier geprüfter Weg |
|---|---:|---|---:|
| 58 | 16,0 s | Früher Einsturz und untere Grube 14,0 s | 14,0 s |
| 59 | 17,4 s | Unten beginnen 16,7 s, direkte Osternte 14,8 s | 14,8 s |
| 60 | 52,4 s | Früh entwässern 46,3 s | 46,3 s |

Die Gegenproben stehen in `tests/revised-six-depths.test.ts`. Die frühere Fassung der drei Karten bleibt in `src/chapter-six-b.ts`. Menschliche Spielzeiten, Fehlversuche, Lesbarkeit und Wiederspielwert müssen im Spiel erhoben werden.
