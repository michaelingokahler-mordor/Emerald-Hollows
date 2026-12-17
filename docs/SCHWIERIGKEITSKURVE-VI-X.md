# Emerald Hollows · Kapitel VI bis X

**Stand nach der Überarbeitung von 51 bis 100 auf Basis von `eece2ee`.** Alle 50 Spielkarten haben eine neue Prüfsumme. Die ersten fünf Kapitel, die Freischaltfolge und die Regeln der Simulation bleiben erhalten.

Die Kurve verläuft in Wellen. Zu Kapitelbeginn kann man den nächsten Mechanismus in einer kleineren Höhle ausprobieren. Danach hat eine Entscheidung Folgen für weitere Räume. In den letzten Höhlen muss der Spieler etwa den Platz für einen Stein planen, der erst nach der Ernte fällt. Die kompakte 97 braucht bei bekannter Lösung nur 23 Takte. Für die Spieler ist dort die Reihenfolge der Schübe entscheidend. Einen durchgehend steigenden Zeitbedarf pro Nummer erwarten wir deshalb nicht.

Die Quote steigt in 67, 82, 83, 86 und 88. In allen fünf Fällen hängt der zusätzliche Ertrag an einer räumlichen Entscheidung. Kein Zeitlimit wurde gekürzt. In 88 stehen wegen des zweiten Rückhubs 160 statt 140 Sekunden zur Verfügung.

## Was als Vorbild diente

Die [Analyse der Klassiker](LEVELANALYSE-KLASSIKER-UND-EMERALD-HOLLOWS.md) und die [Leveldesign-Regeln](LEVELDESIGN-REGELN.md) bilden die Grundlage. Die Grundrisse sind eigene Entwürfe für Emerald Hollows.

- In *Boulder Dash I* C und K bestimmt die Reihenfolge der Ernte, welche Funde erreichbar bleiben. In 59 trägt die Erde zwischen zwei Adern den nächsten Fund. In 99 muss ein wertvoller Diamant bis zum Schluss liegen bleiben.
- Aus *Boulder Dash I* H und O stammt die Idee, den Auslass vor der Wandlung zu planen. In 71 dient die Beute als Ablage. In 80 trägt das Werkstück erst die Ernte und wandert dann selbst in die Rune.
- *Boulder Dash II* J und L verbinden eine lohnende Öffnung mit Gefahr oder einem neuen Zugang von unten. In 92 bestimmt die Sprengseite den inneren Quergang, in 98 wird der Schussschacht zum Rückweg.
- In *Emerald Mine* 6 verändern selbst gegrabene Verbindungen das Treffen von Gegnern und Wachstum. Die unterschiedlichen Falllinien in 17, 38 und 56 standen Pate für die Lagerung und Weiterverwendung von Lasten in 60, 85 und 97.

## Spielprüfung

Es gibt 50 zeitgebundene Hauptwege und 77 im Spiel wählbare Alternativen. Alle 127 Wege gewinnen mit den für das jeweilige Kapitel geprüften Startphasen, mindestens bei 0, 1 und 2 Takten. Die Zeiten in der Tabelle zeigen den jeweiligen Hauptweg ohne Startversatz. Ein Takt dauert 0,1 Sekunden. Die Werte stammen aus der Simulation. Menschliche Erstversuche und Rückmeldungen zum Spielspaß stehen aus.

| Kapitel | Hauptwege und Alternativen | Durchläufe mit unveränderten Eingaben bei Startversatz | Gezielte Abwandlungen |
|---|---:|---:|---:|
| VI | 23 | 38 von 40 | 254 |
| VII | 27 | 40 von 40 | 180 |
| VIII | 25 | 38 von 40 | 247 |
| IX | 23 | 36 von 40 | 202 |
| X | 29 | 29 von 40 | 191 |

Der Test mit versetztem Start legt vor die aufgezeichnete Hauptlösung 1, 2, 5 oder 10 leere Takte. **181 von 200** unveränderten Eingabefolgen gewinnen. In den übrigen 19 Fällen gewinnt die an den neuen Spielzustand angepasste Lösung. Das misst die Empfindlichkeit gegenüber dem Startzeitpunkt. Für die tatsächliche Schwierigkeit zählen auch Platzbedarf, erkennbare Folgen und Möglichkeiten zur Korrektur.

In 1.074 Gegenproben wurden unter anderem direkte Sammelwege, ausgelassene Bedienungen, gekürzte Wege und ein früherer Gang zum Ausgang geprüft. 141 Varianten gewinnen. Dazu gehören bewusst erlaubte Lösungen und kürzere Wege nach der zentralen Entscheidung. In 54 war ein Diamantschacht über den trockenen Nebengang offen, in 84 ließ sich die Schiene ganz umgehen. Beide Zugänge wurden korrigiert und erneut geprüft. Die reine Suche nach erreichbaren Funden kommt nun nur in 61 über die Außentreppe und in 65 mit passender Position der Wache durch. In 79 bleibt das Aussperren der Wache optional, in 96 die Rückstellung von Z.

Die Gegenproben sind Stichproben. Sechs Suchläufe zu Schüben und Ablassen in Kapitel VI erreichen die Grenze von 15.000 Zuständen. Dort ergänzen gezielte Versuche und die Geometrie der Engstellen den Suchlauf. Eine vollständige Aufzählung aller Spielzustände liegt nicht vor.

## Entscheidungen pro Höhle

### VI · Wasser, Sand und Lasten

51–53 zeigen, wie der Untergrund die Landung verändert. Ab 54 entscheidet die gewählte Seite zusätzlich über den Heimweg. In 60 löst derselbe Stein zwei Aufgaben und muss anschließend aus dem Weg.

| Höhle | Leitentscheidung | Handlung | Räumliche Folge | Risiko und Rückweg | Hauptweg |
|---|---|---|---|---|---:|
| 51 · Der Säureschlund | Wann den grünen Tragstein nehmen? | Smaragd lösen, Deckfels nachrutschen lassen | Der Säureübergang und die Ader führen zu verschiedenen Seiten des letzten Felsens. | Der letzte Schub zum Ausgang braucht Platz. | 6,9 s |
| 52 · Unter der Wasserlinie | In welchen Schacht mit der Last? | Vor dem Ablassen parken, den erreichbaren T-Hebel wählen | Zwei Schächte bedienen dieselbe Außentreppe. Der Abfluss legt die Rückfahrt frei. | Ein zu kurzer Schub verschüttet den Tunnel trotz voller Quote. | 12,8 s |
| 53 · Wenn der Sand nachgibt | Welche Bucht zuerst graben? | Die Sandladungen seitlich fangen und O erst mit freier Ablage öffnen | Die Ostader setzt einen Deckfels in den gemeinsamen Quergang. | Fels in die kleine Sandtasche schieben, bevor er den Ausstieg verstellt. | 13,9 s |
| 54 · Zwei Wege zur Ausbeute | Den Amboss nach Westen oder Osten? | Eine der beiden Lieferungen seitlich ablenken, F zum Bergen umlegen | Zwei obere Übergänge schließen, während die untere Verbindung aufgeht. | Wer die erste Ladung verliert, muss vor dem Seitenwechsel die Brücken wiederherstellen. | 13,6 s |
| 55 · Die Handsortierung | Welches Fangfenster soll frei bleiben? | Den unteren Vorrat sortieren oder zuerst die beiden Werkbänke vorbereiten | W und O verändern beim Laden zugleich die Hochbrücke und die Osttreppe. | Hinter den Kristallen folgt Geröll. Von der falschen Seite ist es kaum zu beseitigen. | 18,4 s |
| 56 · Die Wache am anderen Ufer | Einsperren oder im Rücken der Wache wechseln? | Den Wasserlauf leeren und beide Deckungen nutzen | B öffnet den Heimweg und tauscht den nahen Einstieg gegen den entfernten. | Nach dem zweiten Fund jenseits der alten Nische in die Patrouille zurückkehren. | 13,1 s |
| 57 · Ein Stein zu früh | Welchen Schuss wagen? | Aus der Bewegungsrichtung den Treffpunkt im Sand oder über der Säure ableiten | F ändert sowohl den Fangboden als auch die beiden Wege zum Ausgang. | Nach einem Fehlschuss bleibt der zweite Schacht mit eigenem Fernhebel. | 10,0 s |
| 58 · Das verschüttete Portal | Die Ankunft freihalten oder wieder freiräumen? | Vor dem Abbau durch A reisen oder H von der Rückseite erreichen | Der Schlüssel bestimmt die Ader. R1 löst am anderen Ufer eine zusätzliche Last. | Die Portalankunft und die Grube auf der Gegenseite getrennt freiräumen. | 16,1 s |
| 59 · Die letzte Erdstütze | Die beiden Westadern von oben oder unten angehen? | Die Erdhaut an der Säure stehen lassen und O erst mit passender Reihenfolge öffnen | Beide Kronen werden zugänglich, der tiefe Quergang schließt. | Ein verlorener Fund lässt sich bei der vollständigen Ernte nicht ersetzen. | 19,7 s |
| 60 · Der Pfropfen | Wann darf der Pfropfen den ersten Fang verlassen? | Erste Ladung ernten, Sortierstein absenken, denselben Fels an die zweite Lippe führen | Die beiden Stockwerke teilen sich ein Werkzeug. T2 schickt ein Gegengewicht nach. | Nach dem Ablassen die beiden Felsen getrennt in den Säuretaschen entsorgen. | 53,7 s |

### VII · Wachstum und Rückwege

61 lässt eine längere Rettungsroute offen. 62–66 verlangen, Wachstum durch das eigene Graben zu steuern. In 67–70 konkurrieren mehrere Buchten, der Bohrer und schließlich die Brücke um den richtigen Zeitpunkt.

| Höhle | Leitentscheidung | Handlung | Räumliche Folge | Risiko und Rückweg | Hauptweg |
|---|---|---|---|---|---:|
| 61 · Die dünne Naht | Bleibt die Naht unter dem Steg intakt? | Am Deckfels vorbeigraben, auf dem Rückweg nach links über die Säure schieben | Auf dem Rückweg liegt die Wurzel unmittelbar unter der Abkürzung. | Bei offenem Wachstum rettet die längere Außentreppe den Lauf. | 2,8 s |
| 62 · Der Schlussstein | Wo den Schub beenden? | Den Fels in einem Zug über den Sand führen, dann den Kern bergen | Die Bahn kreuzt den späteren Heimweg direkt hinter der richtigen Position. | Zu kurz verliert den Fels, zu weit versperrt den Ausgang. | 4,8 s |
| 63 · Über dem Säurespiegel | Wann die Kappe öffnen? | Die Kruste als Fang vorbereiten, dann K lösen | K gibt zugleich einen Fels an der Bergungstreppe frei. | Von Osten in den Sand räumen. Die Reserve kann eine verlorene Lieferung ersetzen. | 7,4 s |
| 64 · Eine Ader bleibt offen | Welches Flöz soll geschützt bleiben? | Y in Weststellung lassen oder zugunsten der Ostseite wechseln | Die Umleitung ändert die Wachstumsfront und schließt die Hochbrücke. | Für die andere Ader unter der Brücke eine neue Schiebeseite gewinnen. | 10,4 s |
| 65 · Die Wache am Pfeiler | Umlenken oder die Lücke in der Runde nutzen? | Wurzel und P aufeinander abstimmen oder den Diamanten vor der Wache nehmen | Die grünen Funde liegen auf verschiedenen Seiten der Patrouille. Der westliche trägt einen Fels. | Nach dem Griff verändert der Fels die Runde. Die sichere Variante wartet abseits. | 15,2 s |
| 66 · Unter dem Wurzelwehr | An welcher Seite des Sees absteigen? | Mit Wasser die Wurzel zurückhalten oder früh das Wehr schließen | Der versunkene Diamant trägt nach dem Ablassen einen Fels. Unter der Last kann die Wurzel weiterwachsen. | Wer zu lange wartet, findet die Treppe und die Seiten der Beute verschlossen. | 10,8 s |
| 67 · Noch eine Bucht | Wie viel Tiefe verträgt der Rückweg? | Den gemeinsamen Tragstein der ersten Buchten wählen oder die Ostader ausbeuten | Die Wurzel schneidet die Mündungen nacheinander ab. | Im Osten lohnt die eigene Auffahrt. Die tiefe Rückkehr zur alten Mündung bleibt knapp. | 5,8 s |
| 68 · Der voreilige Bohrer | Den Bohrer direkt laufen lassen oder umlenken? | Z für den tiefen Durchbruch nutzen oder die obere Ader zuerst öffnen | Ein Bohrer verändert die Wachstumsfront. Die Umleitung versperrt beide Aufstiege. | Den zweiten Z-Griff von innen erreichen, solange der Weg frei ist. | 9,5 s |
| 69 · Das Nadelöhr | Welche Erdwand beim Öffnen erhalten? | V für den Schacht betätigen, die Knospe einschließen und auf der Gegenseite zurückstellen | Das Öffnen des Steigrohrs schließt den Ausgang. Die Rückstellung löst eine neue Last. | Den Diamanten vor dem Umschalten nehmen oder über der Säure abfangen. | 9,5 s |
| 70 · Die Wurzelbrücke | Die Ostpumpe vor oder nach der Felsfahrt bedienen? | Die Westwurzel zur Brücke erstarren lassen und den Stein darauf parken | Der Pumpenstand tauscht die oberen Verbindungen zur Erzschleife. | Der Stellplatz muss bis nach der Ernte halten. Die frühe Pumpe erlaubt einen Zusatzfund. | 22,0 s |

### VIII · Wandlung und Vorräte

71 lehrt den freien Auslass. 72–75 verknüpfen die Ernte mit einer Querung, einem Speicher oder einer Portalankunft. Ab 76 ist das Produkt selbst Rohstoff, Werkzeug oder Auflage für den nächsten Schritt.

| Höhle | Leitentscheidung | Handlung | Räumliche Folge | Risiko und Rückweg | Hauptweg |
|---|---|---|---|---|---:|
| 71 · Unter der ersten Rune | Welchen Auslass zuerst vorbereiten? | Die Stütze erst nach dem Freigraben der Runenunterseite lösen | Die grünen Funde sind Ablagen über zwei Säurelöchern. | Die zweite Quelle kann eine verschüttete Wandlung retten, solange A aktiv ist. | 3,6 s |
| 72 · Der letzte Handgriff | Beide Arme vor der ersten Lieferung herrichten? | Auslässe öffnen und mit laufender gemeinsamer Rune die Seite wechseln | Der erste Hebel sperrt die Hochbrücke. Der zweite öffnet sie wieder. | Die Sandlücke auf der unteren Querung umgehen und die Ernte zurücktragen. | 16,1 s |
| 73 · Der volle Schacht | Anhalten oder im laufenden Strom greifen? | L zwischen zwei Steinen schließen oder über den direkten Abstieg sofort zugreifen | Der Schalter tauscht Abstieg und Seitengang. Der Speicher hat zwei Plätze. | Unter der Anlage verbindet die Erzader beide Seiten. Vernachlässigte Ladungen verfallen. | 8,4 s |
| 74 · Zwei Werkstätten | Welcher Werkstatt vertraust du deine Ernte an? | Einzeln im Westen abwerfen oder vor der Ostlieferung eine Seitentasche sichern | Getrennte Uhren, aber O zieht auch zwei Böden über Säure weg. | Die Ostseite rettet selbst einen abgelaufenen Westversuch. Ohne Vorbereitung fehlen Punkte. | 18,8 s |
| 75 · Das Laub hinter dem Stein | Die Portalankunft vor dem Laden nutzen? | L setzt die Ernte auf P und öffnet der Wurzel den Zugang zum Rückgang | Eine zweite Ebene verbindet die beiden Seiten der zuwachsenden Naht. | Von außen zum Vorrat zurückkehren. Die Zugabe Z bleibt freiwillig. | 8,1 s |
| 76 · Der zweite Fall | Sofort einsammeln oder ein zweites Mal wandeln? | Mittlere Smaragde sichern, einen oder beide Außenfänge vorbereiten | T schließt die Brücke. Unter der Mitte liegt Säure. | Zum zweiten Diamanten führt ein tiefer Gang mit verschiebbarem Fels über Sand. | 6,3 s |
| 77 · Wieder ein Werkzeug | Wann das Werkstück als Geschoss einsetzen? | Dreimal wandeln, über K ausrichten und den Schlüsselträger treffen | Der Schuss teilt den unteren Gang. Der letzte Schatz liegt auf der Portalankunft. | Über die Kammer nach Hause oder mit dem zweiten Werkstück einen Fehlschuss ausgleichen. | 9,5 s |
| 78 · Der lange Zulauf | Wo während der langen Lieferung stehen? | S als Boden vorwählen und früh bergen oder K beim ersten Aufleuchten benutzen | K löst die kurze Ladung und wechselt den Boden über Säure. Die lange Ladung kommt getaktet. | Wer spät wechselt, muss bereits Ertrag gesichert haben. Ein belegter Verschluss kann den Hebel blockieren. | 16,7 s |
| 79 · Unter der Ernte | Wache aussperren oder den kurzen Weg offen halten? | Mit S den See leeren und die Lage an G beurteilen | Die Schutzstellung trennt zugleich das Becken. Der direkte Weg ist der Wache ausgesetzt. | Den zweiten Diamanten über die hohe Verbindung oder durch die Patrouille erreichen. | 9,1 s |
| 80 · Das Herz der Runengalerien | Wann darf aus dem Träger ein Smaragd werden? | Das Werkstück für drei Diamanten nutzen und erst zuletzt D öffnen | V verbindet die Schiebebahn mit der Zeitfrage an der Wurzel. Frühes Öffnen gefährdet die Abkürzung. | Unter der versteinerten Naht bleibt eine Schleife zum letzten Fang. | 19,7 s |

### IX · Bewegliche Wände

81 führt den Stellungswechsel ein. 82–85 machen die bewegliche Wand selbst zur Ablage. Ab 86 verändern die Schieber zusätzlich die Bewegung anderer Figuren und den Rückweg. In 90 hängen drei Riegel voneinander ab.

| Höhle | Leitentscheidung | Handlung | Räumliche Folge | Risiko und Rückweg | Hauptweg |
|---|---|---|---|---|---:|
| 81 · Die versetzte Kreuzung | Die Ostlast lösen oder die Westtasche mitnehmen? | Am oberen Absatz seitlich greifen oder den dritten Punkt vor dem Aufstieg holen | A tauscht die Aufgänge und gibt die Last am Ostabstieg frei. | Für den Fels gibt es einen Stellplatz, für die volle Tasche einen Bogen darum. | 2,9 s |
| 82 · Der Stein im Gleis | Wie viel Boden unter dem Parkplatz entfernen? | Die Schiene freischieben und den Smaragd unter dem Abstellplatz bergen | Die obere Schleife führt hinter den Fels. Unten liegt eine zweite Ablage. | Nach einem falschen Schub von unten freilegen, erst dann A fahren lassen. | 5,4 s |
| 83 · Unter der Auflage | Mit welchem Smaragd die beiden Diamanten ergänzen? | Westlichen Bergungszugang vorgraben oder den Ostfund unter dem Stein lösen | Die Auflage trägt die Ladung, der Ersatzfund schützt die untere Verbindung. | Ein früher Abwurf verlagert die Bergung auf die tiefe Schleife. | 5,2 s |
| 84 · Zwei Flöze, ein Weg | Wo die beiden Flöze verbinden? | Die Schiene am Westkopf räumen und zwischen Querschlag, A und T wählen | Der westliche Diamant blockiert eine Portalankunft. Von Westen aus öffnet er die Verbindung. | Beide Flöze lassen sich über das tiefe Portal und den hohen Querschlag in einer Runde ernten. | 8,7 s |
| 85 · Der Schlüssel zum Rückweg | Wofür den einzigen Schlüssel ausgeben? | Wartungsbogen, Tresor oder eine Kombination frei zugänglicher Funde wählen | Beim Wechsel fällt ein Diamant auf die eigene Schiene von A. | Vor der Rückfahrt die Schiene vom Ostrand aus leeren oder den Wartungsbogen nutzen. | 11,6 s |
| 86 · Die wandernde Wache | Oben an der Wache vorbei oder den Fund absenken? | A versetzen, während die Schiene frei ist, oder den oberen Umlauf lesen | Die neue Begrenzung lenkt die Wache um und liefert den vierten Diamanten an eine innere Bucht. | Mit dem Schieber die Fahrt zurück vorbereiten, ohne ihn die Wache vorbeilassen. | 9,1 s |
| 87 · Das geteilte Kristallwerk | Einzeln ernten oder unten stapeln? | Ersten Fund direkt nehmen oder A früh mit dem Seitenfels wegziehen | Die zweite Lieferung verschließt den oberen Griff und gibt den unteren Seitenzugang frei. | Am Stapel rechtzeitig zweimal greifen oder von der Seite aus bergen. | 8,6 s |
| 88 · Die verriegelte Mitte | Wann B zurückholen und wie am Diamanten ansetzen? | A verschieben, B freigeben, die eigene Schiene von B abernten | Der Smaragd blockiert den Rückhub. Erst hinter dem unteren Durchlass liegt der zweite Griff. | Am zweiten A-Hebel den Fels wegschieben oder den Diamanten von Osten lösen. | 4,8 s |
| 89 · Die verschüttete Rückfahrt | Den Schaden sofort beheben oder von unten zurückkommen? | Die obere Stütze versetzen und die letzte Tasche seitlich abbauen | Ein zweiter Fels über dem tiefen Reparaturbogen verändert den Zugang zur blockierten Schiene. | Die Unterseite rechtzeitig ausheben oder das Geröll direkt am Gleis zurückschieben. | 9,3 s |
| 90 · Das Herz der Anlage | Wo das Gegengewicht nach zwei Schaltvorgängen abstellen? | Mit F den Schlüssel gewinnen, B für zwei Produkte freiräumen und C in der Werkstatt vorwählen | Die Produkte blockieren A. Nach dessen Fahrt entscheidet die Parkseite über eine Nachkorrektur. | Über die alte Auflage von C den letzten Fels seitlich aus dem Ausgang drücken. | 18,6 s |

### X · Das Herz des Berges

91–94 verlangen, bereits beim Einstieg die Rückkehr vorzubereiten. 95–97 geben Lasten eine zweite Aufgabe. 98–100 verbinden Gegnersteuerung, gezieltes Liegenlassen und die Wiederverwendung des eigenen Schutzsteins.

| Höhle | Leitentscheidung | Handlung | Räumliche Folge | Risiko und Rückweg | Hauptweg |
|---|---|---|---|---|---:|
| 91 · Die Rücktreppe | Den Diamanten sofort nehmen oder auf dem Rückweg? | Stellplatz vorbereiten oder von unten reparieren. Mittlere oder tiefe Ader wählen | S trocknet den mittleren Schacht und schließt den nahen Absatz. | Über den trockenen Schacht zum gemeinsamen Treppenknick zurückkehren. | 5,4 s |
| 92 · Der richtige Riss | In welcher Bucht die Wache einschließen? | Die Sprengung am gewählten Ende auslösen | Die beiden Zugänge öffnen verschiedene Höhen. Die Wahl sperrt zugleich einen der inneren Quergänge. | Zwischen den Diamanten auf den Mittelfels achten. Im Westen ist eine Reparatur möglich. | 17,9 s |
| 93 · Der letzte Förderstein | Wie weit den zweiten Fels oben schieben? | Den Runenauslass öffnen und mit dem ersten Smaragd ein Lager für den Transport schaffen | Beim Schuss auf Weiß schließt die lange Schiebebahn und öffnet sich ein Schacht hinter dem Spieler. | Durch die neue Öffnung zum erzeugten Diamanten absteigen. | 11,7 s |
| 94 · Zwei Schlüssel, drei Türen | Welche Tür mit der Sonne öffnen? | Ersten Träger durch Seitengriff treffen, für den Mond eine der beiden Schussseiten wählen | Der zweite Abwurf schließt den Quergang. Die Träger laufen weiter, solange man nicht eingreift. | Mit dem Mond zum Ausgang. Für die Querernte den Übergang wieder öffnen. | 13,1 s |
| 95 · Unter dem Edelsteinregen | Den Seitenfang vor der breiten Ladung leeren? | B zuerst von der Seite bergen oder nach A die tiefere Leiter freischieben | A stellt einen Fels auf die Kreuzung und zieht den Boden unter dem Diamanten weg. | Die Bergung verlagert sich bis an die Säurewand. Den Aufstieg zur Kreuzung freihalten. | 7,2 s |
| 96 · Der zweite Durchbruch | Den einzigen Bohrer rechtzeitig umlenken? | Den Bohrer passieren lassen, dann zwei tragende Smaragde von verschiedenen Seiten lösen | Die beiden Dachsteine sperren die obere Strecke. Der Diamant verschließt später den ersten Zugang. | Durch die untere Galerie zurück und den zweiten Durchbruch mit Z oder einer Fangtasche sichern. | 21,6 s |
| 97 · Ein Stellplatz für zwei | Welcher Stein soll am Ende wo liegen? | Über die Portalpaare die Schiebeseiten tauschen und beide Diamanten freilegen | Der linke Parkplatz ist der Kopf eines weiteren Schachts. Derselbe Stein steht später vor dem Ausgang. | Nach dem dritten Portal den ersten Stein unten noch einmal von links verschieben. | 2,3 s |
| 98 · Begegnung auf dem Heimweg | Den Schuss vor den Smaragden vorbereiten oder von oben zielen? | Die beiden Umläufe verbinden und den vereinten Käfer treffen | S öffnet den Abwurf und sperrt den Westaufstieg. Der Fels kann auf der Klappe warten. | Von unten auslösen oder durch den geöffneten Schacht absteigen. Der Ausgang liegt in der ehemaligen Patrouille. | 14,6 s |
| 99 · Lass ihn liegen | Welchen Diamanten liegen lassen? | Den Einstieg über Sand schützen, die tragenden Funde in der unteren Ader gezielt lösen | Eine fallende Last öffnet den Quergang, die andere verändert die Osttasche. | Die untere Schleife erlaubt beide Erntereihenfolgen. Der falsche Griff am Start blockiert den letzten Schritt. | 3,7 s |
| 100 · Das Herz des Berges | Welcher Fels soll in die Sandtasche? | Den Pfropfen vor der Wurzel sichern, dem Bohrer folgen, mit B ablassen und den Schlüssel bergen | Der Westdiamant belastet den trockenen Weg, B die Hochbrücke. Mit C fällt deren Last in dieselbe Tasche. | Entweder den Westfels hineinschieben oder außen aufsteigen. Den Schutzstein zuletzt zur Rune zurückführen. | 16,2 s |


## Prägende Unterschiede und offene Spieltests

- **72 und 78** teilen jeweils eine Uhr. In 72 muss die Gegenseite trotz unterbrochener Brücke erreicht werden. In 78 zählt, wie viel bei einem Wechsel des Bodens bereits sicher liegt.
- **84 und 85** haben jeweils zwei Bezirke. In 84 verbindet der tiefe Durchstieg die Ernte zu einer Runde mit 19 Punkten. In 85 bestimmt ein einzelner Schlüssel die dauerhafte Verbindung. Der Weg ohne Schlüssel bleibt möglich.
- **86** belohnt das Umleiten der Wache. Die geprüften Routen brauchen 9,1 und 16,1 Sekunden. Beim ersten Spiel sollte erkennbar sein, an welcher Stelle der vierte Diamant nach dem Schalten landet.
- **94** hat zwei unterschiedliche Siegel und zwei laufende Schlüsselträger. Beide bleiben im Test auch nach 500 Takten ohne Eingriff aktiv. Der Spieler sollte beim zweiten Schuss die Schließung des Quergangs sehen.
- **98 und 100** erlauben zwei grundsätzlich verschiedene Vorbereitungen. In 98 lässt sich der Fels vor der Vereinigung der Gegner auf der Klappe ablegen. In 100 beanspruchen je nach Rückweg unterschiedliche Felsen die Sandtasche. Bei Erstversuchen besonders auf die Lesbarkeit der Hebel aus der Ferne achten.

## Technische Nachweise im Repository

- `npm run verify:levels` prüft die Kapitel samt den zugehörigen Lösungsaufzeichnungen. Die Berichte stehen in `artifacts/`, die Eingaben in `public/replays/`. Die drei früheren Dateinamen für Hauptwege in 91, 92 und 94 bleiben zusätzlich verfügbar.
- `npm test` beinhaltet in `tests/chapter-progression.test.ts` die Wiederholung der früheren Hauptwege mit der jeweils archivierten Karte, die Trennung der Rekorde sowie Gegenproben an den neuen Engstellen. Die kapitelbezogenen Tests decken weitere Alternativen und Fehlerfälle ab.
- Die Prüfung im Browser umfasste alle 50 Hauptwege auf Deutsch bei 1280 × 800 und auf Englisch mit Touch-Emulation bei 390 × 844. Kontrolliert wurden Sieg, Endzustand, Titel, Hinweise, Überbreite, abgeschnittene Dialoge und unveränderte lokale Speicherdaten.
- Die alten Definitionen in `src/levels-before-progression.json` bleiben für ausstehende Offline-Durchläufe erhalten. Die neuen Rekorde werden über die Kartenprüfsumme getrennt. Es wurden keine vorhandenen Spielstände gelöscht.
