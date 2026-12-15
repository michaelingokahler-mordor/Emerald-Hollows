# Sieben Höhlen nach der Kampagnenprüfung

Ausgangspunkt ist der Stand `1f39b57`. Maßstab sind die [Projektregeln](LEVELDESIGN-REGELN.md) und die [Analyse der Klassiker](LEVELANALYSE-KLASSIKER-UND-EMERALD-HOLLOWS.md). An Boulder Dash I E und J interessiert hier der Einfluss selbst gegrabener Verbindungen auf eine Patrouille. I H und O verlangen Platz unter der Wand und Vorbereitung vor der Lieferung. II D und L geben demselben Durchbruch auf der Rückfahrt einen anderen Wert. Emerald Mine 17, 38 und 56 variieren die Bedeutung einer Auflage durch die Raumform. Diese Prinzipien führen zu sieben eigenen Entwürfen.

## Steckbriefe vor dem Umbau

| Höhle | Leitentscheidung | Handlung | Folge | Raumstruktur | Risiko | Rückweg und Vergleich |
|---|---|---|---|---|---|---|
| 27 | Wann räume ich den Diamanten unter dem Fels? | In den Stützdiamanten hineingehen oder ihn von der Seite nehmen | Der Seitengriff sperrt den direkten Zugang zu A | Jagdrunde mit innerem und äußerem Zugang | Öffnung zum Käfer und versperrte Abkürzung | Außen zur Rückseite von A. Anders als in 26 wird der Zugang vor dem Portal verbaut. |
| 38 | Wohin soll die Fracht bei der Übergabe fallen? | Den Fels vorab nach rechts schieben oder stehen lassen | P1 startet P2 und legt die letzte Engstelle fest | Zwei Arbeitsfronten über demselben Heimstollen | Fracht vor dem Ausgang | Aus der Tiefe seitlich korrigieren. In 37 dient der Fels als Verschluss für einen Gegner. |
| 59 | Welche Unterlage muss ich erhalten? | Den trockenen Fang vorbereiten oder am Auslass zugreifen | Die erste Entnahme verändert die Landung der nächsten | Adern über geteiltem Säurerand und tiefem Fang | Verlust eines Pflichtfunds | Außen herum zur Krone. Anders als in 58 ist jeder Fund nötig. |
| 60 | Wann lege ich die untere Wartungsverbindung frei? | Den Pfropfen umsetzen und die zweite Reserve an der Stufe bergen | Derselbe Stein trägt die Ladung und versperrt den Ausgang | Zwei Sortierstellen und ein gemeinsamer Ablauf | Verlust in der Säure | S1 verändert Zugang und Entsorgung. Anders als in 54 wird die Stütze weitertransportiert. |
| 68 | Welche Quelle liefert die drei fehlenden Punkte? | Mit Z den Bohrer umlenken oder geradeaus zum Wurzelgang schicken | Der zweite Durchbruch bestimmt, welcher Diamant erreichbar ist | Unteres Flöz und oberer Umgang | Die Wurzel besetzt den alten Stollen | Rückweg durch den ersten Durchbruch oder über K. In 69 ist der Kern selbst der Durchgang. |
| 76 | Welche Smaragde dürfen weiterfallen? | Mitte ernten, einen oder beide Außenfänge nutzen | Ein zweiter Diamant setzt einen vorbereiteten Auslass voraus | Zwei Galerien über Säure | Unvorbereitete Lieferungen gehen verloren | Kurze Bergung oder zusätzliche Vorbereitung im Osten. Anders als in 75 entscheidet der Fangplatz über den Ertrag. |
| 90 | Wo soll das Gegengewicht nach dem letzten Schalten liegen? | Beim Schlüsseltreffer auch die Last auslösen und von der B-Bahn schieben | Die Parkseite auf A legt den letzten Abstieg fest | Zwei Schienen übereinander | Die eigene Fracht versperrt den Heimweg | Über die andere Seite nachsetzen. Anders als in 87 überträgt ein Fels die Wirkung zwischen beiden Riegeln. |

## Gemessene Lösungen

Alle Zeiten sind Sekunden im normalen Simulationsmodus mit laufender Uhr. Jede der 15 Aufnahmen gewinnt auch bei erneuter Planung mit 1, 2, 5, 8 und 10 Leertakten vor dem Start. Die Befehlsfolge darf dabei auf die neue Gegnerphase reagieren. Keine Zeit ist ein menschlicher Rekord.

| Höhle | Hauptweg | Weitere Menüwege | Schnellster beobachteter Sieg einschließlich Gegenproben | Zeitlimit |
|---|---:|---|---:|---:|
| 27 | 6,8 | 6,9 über die untere Bucht | 5,7 | 20 |
| 38 | 39,4 | 42,8 mit vorab geborgenem Diamanten | 39,4 | 115 |
| 59 | 19,7 | 18,8 von unten und 17,0 mit direktem Zugriff | 17,0 | 600 |
| 60 | 53,6 | 43,5 mit früher Entwässerung | 43,5 | 600 |
| 68 | 9,3 | 21,4 über die Wurzel | 8,1 | 60 |
| 76 | 6,3 | 12,2 mit zwei Diamanten | 6,3 | 100 |
| 90 | 18,2 | 18,7 mit nachträglicher Korrektur | 18,1 | 230 |

Für 27 und 38 ergeben sich die neuen Zeitlimits aus der bestehenden Berechnung für Kapitel III und IV in `tools/verify-campaign-v012.ts`. Die übrigen fünf behalten ihre bisherigen Limits. Vor einer weiteren Zeitkorrektur fehlen Beobachtungen von Erstspielern.

## Was die Gegenproben zeigen

Die 165 zusätzlichen Versuche verändern die Hauptlösungen. Sie suchen aus beiden Richtungsreihenfolgen nach dem nächsten erreichbaren Fund, setzen von Zwischenständen aus frei fort, lassen Eingaben aus oder entfernen Schleifen. Es gab 14 Siege, darunter auch Wege mit gleichem Ergebnis. Kein vollständiger Lauf nur zum jeweils nächsten Fund gewann. In 27 führte nach dem Treffer ein früheres Aufnehmen des Schlüssels zum Ziel. In 68 ließ sich der geöffnete Bohrschacht für den Aufstieg nutzen. In 90 war ein Takt nach dem letzten Schalten entbehrlich. Dies sind gefundene Zeiten, keine Optimalitätsnachweise.

| Höhle | Struktur und Gegenprobe |
|---|---|
| 27 | Die verschlossene Sonnentür trennt Start und Jagdgebiet. Die Ankunft bei A hat keinen Anschluss an den Start. Ein Seitengriff stellt den Fels genau in den direkten Zugang. Die untere Bucht bleibt erreichbar. |
| 38 | Der Zugang zur Fracht schließt, wenn der Boden aufklappt. Auch bei ignorierten Gegnern und beweglichen Lasten bleibt der Ausgang vor dem zweiten Durchbruch und RET2 getrennt. Dieselbe Fels-ID wird bis zur Parktasche oder durch beide Korrekturschübe verfolgt. |
| 59 | Die Wände neben dem Dachfels verhindern einen Schub von oben. Bei geschlossener Ostklappe sind die vier Punkte der Krone auch per Seitengriff unerreichbar. Die alte 6,4-Sekunden-Folge holt nur zwei Punkte. |
| 60 | Selbst bei offenen übrigen Toren und trockenen Becken ist die V2-Reserve weder betretbar noch seitlich greifbar. In beiden Lösungen wird die Eingabe an V2 separat ausgelassen. Die getrennte Suche ohne Schub bzw. ohne Schleuse endet jeweils nach 15.000 Zuständen. Sie belegt keine vollständige Unmöglichkeit. |
| 68 | Nach geradem Durchbruch bleibt die tiefe Wand intakt. Auch die hintere Kehre erreicht keinen Nachbarplatz des Diamanten. Der alte Sprint ohne Z und K holt zwei von fünf Punkten. |
| 76 | Alle fünf oberen Smaragde und die zwei Seitenfunde bringen sieben Punkte. Ein vollständiger Abwurf erreicht selbst mit zwei vorbereiteten Auslässen und beiden Seitenfunden nur acht. Die Quote verlangt neun. |
| 90 | Der Versuch mit Schlüssel und unbewegtem Gegengewicht lässt B blockiert. Auch bei offener Werkstür und sonst leerer Bahn scheitert der Wechsel. Die Lage desselben Felsens wird auf A und nach dem letzten Schalten geprüft. |

## Abnahme und Bestandsschutz

Die [Lösungsübersicht](LEVELS-UND-LOESUNGEN.md) enthält Karten und Eingabefolgen. Die Kapitelprüfer testen die Normalspielaufnahmen, die lokale Serverlogik, Wiederaufnahme und Neustart. Alle 15 Aufnahmen wurden über das Menü in Chromium abgespielt, auf Deutsch bei 1280 × 800 und auf Englisch bei 390 × 844 mit Touch-Emulation. Titel, Hinweise, horizontale Dialogbreite, Endzustände und das unveränderte Testprofil wurden geprüft. Die Abnahme mit echter Touchbedienung und menschlichen Erstversuchen bleibt offen.

Die sieben alten Definitionen liegen in `src/levels-before-seven.json`. Alle zwölf zugehörigen Aufnahmen von `1f39b57` wurden lokal anhand der früheren Definitionen bestätigt. Die Freischaltungen bleiben erhalten. Nur die sieben geänderten Karten erhalten neue Prüfsummen und getrennte Rekorde. Die übrigen 93 Karten behielten ihre Prüfsummen und ihre bisherigen Aufnahmen.

Beim ersten menschlichen Durchgang zunächst ohne Hinweis spielen lassen. In 27 und 38 beobachten, ob der Korrekturweg erkennbar ist. In 59 und 60 nach dem Zusammenhang zwischen Auflage und Verlust fragen. In 68 vor der zweiten Bohrung und in 76 vor der zweiten Lieferung die erwartete Folge beschreiben lassen. In 90 prüfen, ob der Spieler vor dem Verschieben von A die Landung vorhersagen kann.
