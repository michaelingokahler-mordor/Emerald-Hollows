# Kapitel IX · Die gebrochenen Wege · Level 81–90

Entwurf vom 5. Dezember 2026. Inzwischen umgesetzt; dieser Text hält die ursprünglichen Bauvorgaben fest. Tatsächliche Geometrien, Konkretisierungen und Prüfergebnisse stehen im [Umsetzungsbericht 81–90](PRUEFBERICHT-GEBROCHENE-WEGE-81-90.md). Menschliche Spielabnahme steht aus. Grundlage sind die [Leveldesign-Regeln](LEVELDESIGN-REGELN.md), der [Kampagnenplan](ENTWICKLUNGSPLAN.md) und die [Analyse der Originalspiele](LEVELANALYSE-KLASSIKER-UND-EMERALD-HOLLOWS.md).

## Die Idee

Eine verlassene Förderanlage besteht aus Erzbezirken, Werkstollen und alten Kristallwerken. Ihre Steinriegel fahren auf sichtbaren Schienen zwischen zwei Anschlägen. Wer einen Zugang öffnet, verändert zugleich eine andere Stelle: einen Rückweg, eine Auflage oder die Bahn einer Wache. Die zentrale Frage lautet: **In welchem Zustand brauche ich diese Kammer, wenn ich zurückkomme?**

Die Anlage verbindet die Räume innerhalb jeder Höhle. Die zehn Level bleiben eigenständige Versuche mit eigenem Ausgang und Neustart; es wird kein durchgehender Spielstand zwischen ihren Apparaturen benötigt.

Für die Ausrichtung kommen drei Ansätze infrage: reine Schaltlabyrinthe, eine Folge zeitkritischer Maschinen oder eine Mischung aus Abbau und veränderlichen Verbindungen. Dieser Entwurf empfiehlt die dritte Variante. Reine Schaltlabyrinthe würden das Graben verdrängen; ständig laufende Maschinen würden Beobachtung und Sammelplanung zu oft unter Zeitdruck setzen. Hier verändert die Schaltung vor allem, **wie man die nächste Beute erreicht**. Kurze Denkaufgaben wechseln mit offenen Grabungen und einzelnen bewegten Begegnungen.

81–83 lehren die neue Mechanik. Ab 84 gehört sie zu einer größeren Sammelentscheidung. 88 ist eine kompakte Ruhepause. 89 erlaubt eine sichtbare Fehlentscheidung mit Reparaturweg; 90 verknüpft bekannte Handlungen zu einer neuen Abhängigkeit.

## Was aus den Originalspielen kommt

- **Emerald Mine 12 und 20:** Zimmer und Minenblöcke sind räumlich benachbart, aber durch Türen unterschiedlich zugänglich. Daraus entstehen hier wechselnde Verbindungen und ein Schlüssel, der einen Rückweg dauerhaft öffnet. **45 und 75** liefern das Motiv, dass das Öffnen einer Kammer die Nachbarschaft von Gegnern und Beute verändert. Die konkreten Kartenbeobachtungen stehen im [vorhandenen Kingsoft-Kartenvergleich](LEVELANALYSE-EMERALD-MINE-INDEX.md); das [Archiv](https://emeraldmines.net/default.asp?action=detail&id=105&p=downloads) bezeichnet das Set als Kingsoft-Original von 1987.
- **Boulder Dash: Felsen als Werkzeug und Zauberwand als Produktionsstelle.** Der Spieler bereitet einen Fall vor und muss dessen Ergebnis anschließend bergen. Diese Wechselwirkung ist auf der [offiziellen Geschichtsseite](https://boulder-dash.com/history/) beschrieben. Für 83, 87 und 90 zählt besonders der Wechsel zwischen Vorbereitung und Ernte. Die lokale Analyse untersucht dazu I H, O und P sowie II A; sie dient hier als bereits vorhandene Kartenanalyse, nicht als neu durchgespielter Nachweis.
- **Emerald Mine 33 und 37:** In 33 gehören Zuführung und Zugang unter den Zauberwänden zusammen; in 37 entstehen Engstellen beim Untergraben. Das wird in 87 und 89 zur Frage, welchen Weg die eigene Ernte anschließend blockiert. [Einzelbefunde](LEVELANALYSE-EMERALD-MINE-INDEX.md)
- **Boulder Dash II M:** Die veröffentlichte Karte verlangt auf Stufe 1 nur einen Diamanten. Das ist ein guter Anstoß für die kurze 88: Der schwierige Teil darf im Zugang zum Ausgang liegen. [Kartendaten II, Höhle M](https://www.boulder-dash.nl/down/maps/PeterLiepa/BoulderDash02.html)

Die beweglichen Steinriegel sind unsere Erweiterung. Es werden weder Originalkarten kopiert noch Riegel als historische Mechanik dieser Vorbilder ausgegeben. Schlüsselverbrauch, Gegnerverhalten und Kristallwerte richten sich nach Emerald Hollows. Insbesondere wird keine Explosion mit neun Diamanten aus Boulder Dash übernommen.

## Vorgeschlagene Riegelregeln

1. **Zwei sichtbare Positionen.** Ein Riegel ist ein starrer, rechteckiger Steinblock. Er bewegt sich ausschließlich waagerecht zwischen zwei markierten Anschlägen. Länge und Fahrstrecke sind pro Gerät fest; Drehungen, freie Schübe und zusätzliche Zwischenstellungen gibt es nicht. Unterschiedliche Längen dienen dem Grundriss, nicht neuen Regeln.
2. **Ein bewusster Hebelzug bewegt einen Riegel vollständig.** Mehrere Bedienplätze dürfen denselben Riegel schalten, zeigen aber immer dessen tatsächliche Stellung. Die Verlagerung geschieht als ein Simulationsschritt; die Animation erzeugt keine begehbaren Zwischenlagen. Gedrückthalten wiederholt den Schaltvorgang nicht. Kein Hebel bewegt in diesem Kapitel mehrere Riegel gleichzeitig.
3. **Die gesamte überstrichene Bahn muss frei sein.** Miner, Gegner, Felsen, Kristalle, Schlüssel und andere Riegel blockieren die Fahrt. Erde und feste Einbauten dürfen nicht in der Bahn liegen. Nichts wird verschoben, zerquetscht oder gelöscht. Ein blockierter Zug verändert weder Hebel noch Riegel; das Hindernis wird sichtbar markiert. Es gibt keinen vorgemerkten Zug, der später von selbst startet.
4. **Eine flache Auflage, kein Förderband.** Fallobjekte ruhen oben auf dem Riegel und werden beim Fahren nicht mitgenommen. Fehlt ihnen danach die Auflage, fallen sie nach der normalen Schwerkraft. Objekte oberhalb der Bahn verhindern die Fahrt nicht. Ein Miner neben oder oberhalb des Blocks wird ebenfalls nicht transportiert. Seitliches Abrollen an Riegelkanten wird für diese flache Oberfläche ausgeschlossen; gewöhnliche Felsen behalten ihre vorhandenen Regeln.
5. **Nach dem Hebelzug laufen Schwerkraft und Gegner weiter.** Die bestehende Reihenfolge der Simulation wird beibehalten; eine erfolgreiche Verlagerung muss vor der folgenden Fall- und Gegnerauswertung wirksam sein. Es gibt weder Quetschschaden durch den Riegel noch Schutz vor einem anschließend fallenden Stein.
6. **Klar lesbare Zuordnung.** Schiene, Anschläge und Hebel tragen dieselbe Kennung und Formmarkierung. Kein Riegel fährt ins unsichtbare Ungefähre. Bedienplatz, bewegter Block und unmittelbare Fall- oder Gegnergefahr müssen gemeinsam im Bild sein. Fernbedienplätze sind nur für ruhige, eindeutig gekennzeichnete Umstellungen zulässig.
7. **Beständige Hindernisse.** Riegel und Schienen werden nicht gesprengt, untergraben oder durch Grabe-Käfer entfernt. Geräte stehen außerhalb der Fahrbahn. Schlüssel werden wie bisher beim Öffnen einer passenden Tür verbraucht; die geöffnete Tür bleibt offen. Ein vergeblicher Riegelzug verbraucht nichts.

Diese Regeln sind Vorschläge, noch keine vorhandene Enginefunktion. 87 und 90 setzen die vorherige Einführung einer zeitweise aktiven Zauberwand mit **Fels → Smaragd** voraus. Aktivierung, Laufzeit und Verhalten nach Ablauf müssen aus 71–80 übernommen werden. Der Entwurf benötigt weder eine zweite Umwandlung noch einen Neustart der Zauberwand. Alle vorgesehenen Pflichtladungen müssen innerhalb eines einzigen regulären Aktivierungsfensters verarbeitet werden können. Im untersuchten Stand liegt für 71–80 noch kein eigener Kapitelentwurf vor; diese Abhängigkeit bleibt vor dem Kartenbau zu klären.

## Die zehn Höhlen im Vergleich

| Höhle | Leitentscheidung | Handlung | Folge | Raumstruktur | Risiko | Rückweg |
|---|---|---|---|---|---|---|
| **81 · Die versetzte Kreuzung** | Welchen Durchlass brauche ich jetzt? | Einen Riegel aus zwei Bediennischen umstellen. | Der Zugang zur Beute und die Verbindung zum Ausgang wechseln. | Kleine Kreuzung mit einem geschützten Bogen um die Schiene. | Falsche Stellung kostet einen Umweg. | Zweiter Bedienplatz auf der Fundseite. |
| **82 · Der Stein im Gleis** | Wo kann ich das Hindernis ablegen? | Einen Fels aus der Bahn in eine seitliche Parktasche schieben. | Erst die freie Bahn erlaubt die Fahrt zum Ausgangszustand. | T-förmiger Werkstollen mit Schiebefläche. | Falsches Parken versperrt die nächste Standposition. | Nach Freiräumen dieselbe Querung. |
| **83 · Unter der Auflage** | Ist die Landestelle bereit? | Bergungsraum öffnen, dann den tragenden Riegel wegziehen. | Eine Kristallladung fällt in den unteren Gang. | Senkrechter Schacht mit seitlicher Treppe. | Der frühe Abwurf verschüttet den bequemen Zustieg. | Vorbereitete Seitentreppe oder längerer Unterzugang. |
| **84 · Zwei Flöze, ein Weg** | Welche Funde passen zu meiner Runde? | Zwischen verzweigtem Erzbezirk und Geröllhang umstellen. | Die Wahl des Bezirks bestimmt Abbau und nächste Annäherung. | Asymmetrische Acht mit gemeinsamem Schaltknoten. | Früher Abbau lässt am Hang Felsen nachrücken. | Beide Bezirke führen zum Knoten zurück. |
| **85 · Der Schlüssel zum Rückweg** | Welche Tür verdient den einzigen Schlüssel? | Einen Schlüssel bergen und entweder Wartungsbogen oder reichere Nebenkammer öffnen. | Ein dauerhaft freier Umlauf oder zusätzliche Beute verändert die übrige Runde. | Drei Kammern um einen versetzten Mittelblock. | Der Schlüssel kann nur einmal ausgegeben werden. | Wartungsbogen oder erneute Riegelschaltungen. |
| **86 · Die wandernde Wache** | Wann darf die Wache auf den anderen Umlauf? | Nach Beobachtung den beweglichen Trennblock umstellen. | Die Wache verlässt die Erzseite und besetzt den späteren Heimweg. | Zwei ungleiche Umläufe mit gemeinsamer Engstelle. | Kontakt mit der Wache; besetzte Bahn blockiert die Fahrt. | Zweite Umleitung oder beobachtete Passage mit Nischen. |
| **87 · Das geteilte Kristallwerk** | Welcher Auffangraum soll zuerst frei werden? | Zwei Ladungen vorbereiten, Auffangriegel stellen, Wand starten und getrennt abwerfen. | Smaragde landen zunächst auf der Auflage und nach ihrer Verlagerung tiefer. | Oberer Vorratsgang, Werkmitte und zwei versetzte Bergungsetagen. | Verlorene Ladung oder blockierte Schiene. | Seitengalerie nach Räumen der Ernte. |
| **88 · Die verriegelte Mitte** | Von welcher Seite erreiche ich den nächsten Hebel? | Zwei Riegel auf getrennten Schienen über eine Rückschleife nacheinander umstellen. | Die zweite Schaltung erschließt die Gegenseite des ersten Riegels. | Kompakte Schaltkammer mit versetzten Bediennischen. | Falsche Reihenfolge kostet eine Rückstellung. | Auf der Gegenseite A zurückstellen und den Ausgang betreten. |
| **89 · Die verschüttete Rückfahrt** | Räume ich die obere Tasche vor dem großen Abbau? | Die Schiene sichern oder beim Sammeln Geröll darauf fallen lassen. | Der kurze Heimweg bleibt schaltbar oder muss von unten freigeräumt werden. | Obere Erztaschen, darunter Schiene und tiefer Bergungsstollen. | Ein voreiliger Griff verändert den Heimweg. | Direkte Querung oder Reparaturrunde unter dem Geröll. |
| **90 · Das Herz der Anlage** | In welcher Reihenfolge werden Gegnerweg, Werk und Heimweg frei? | Wache zur Fangstelle leiten, Schlüssel bergen, Werk öffnen, umwandeln und die entstandene Beute von der Rückfahrbahn holen. | Das erzeugte Material erfüllt die Quote und blockiert zunächst die letzte Riegelfahrt. | Verzahnter Ring aus Wachhof, Werkstollen und tiefer Sammelhalle. | Schlüsselverlust, falsche Fallvorbereitung, Ernte auf der Fahrbahn. | Erst nach Bergung lässt sich der Ausgangskorridor herstellen. |

## Steckbriefe und vorgesehene Gegenproben

Die folgenden Handlungsfolgen sind Bauvorgaben, keine nachgewiesenen Lösungen. „Pflicht“ bezeichnet eine im Kartenbau zu beweisende Notwendigkeit. Alternative Lösungen bleiben erlaubt, sofern sie keine behauptete Pflicht widerlegen; sonst werden Karte oder Hinweis geändert.

### 81 · Die versetzte Kreuzung

Vom Eingang sieht man Riegel, beide Anschläge und die kleine Erzseite. Stellung A öffnet den Zugang dorthin, Stellung B den Ausgangskorridor. Ein zweiter Hebel auf der Erzseite verhindert, dass man sich durch den vorgesehenen Ablauf selbst aussperrt. Der geschützte Bogen verbindet die Bediennischen, aber umgeht keinen der beiden notwendigen Durchlässe.

Die Pflichtbeute liegt hinter dem ersten Durchlass. Eine kleine Zusatztasche am Bogen lässt sich vor der letzten Umstellung oder mit einem weiteren Umlauf holen. Es gibt keine Gegner und keinen unumkehrbaren Materialverlust. Anders als beim geplanten Zauberwandkapitel geht es um eine vollständig reversible Verbindung; ein konkreter Vergleich mit Level 80 folgt, sobald dessen Entwurf vorliegt.

**Gegenproben:** Ohne Schaltung, mit nur einer Stellung und über den Bedienbogen direkt zum Ausgang laufen. Von jeder erreichbaren Kante nach Pflichtbeute greifen. Prüfen, dass ein Fehlzug von beiden Seiten reparierbar bleibt.

### 82 · Der Stein im Gleis

Der erste Hebelzug scheitert sichtbar am Fels in der Fahrbahn. Die Parktasche liegt seitlich auf gleicher Höhe; der Spieler braucht zunächst den richtigen Standplatz hinter dem Fels. Ihre hintere Erdwand bleibt ausgrabbar, damit ein falscher Schub wieder korrigiert werden kann. Beute nahe der Tasche verlockt zum frühen Griff, der die Standplätze verändert. Die Fahrt des freigeräumten Riegels öffnet den einzigen Ausgangszugang.

Hier wird nicht wie in 81 nur ein Verbindungszustand gewählt: Der Spieler muss dessen Voraussetzung herstellen. Kein Fels muss geopfert werden. Tod bleibt durch gewöhnlichen falschen Abbau möglich, eine schlechte Parkposition soll hingegen reparierbar sein.

**Gegenproben:** Den Fels liegen lassen, den Riegel darüber hinweg schalten, die Bahn nur teilweise räumen und durch die Parktasche abkürzen. Alle legal erreichbaren Parklagen auf Rückgewinnbarkeit prüfen. Mit dem Miner auf einem überstrichenen Feld muss der Zug ebenso scheitern.

### 83 · Unter der Auflage

Eine kleine Kristallladung ruht auf dem Riegel. Vor dem Auslösen kann der Spieler unten eine seitliche Erdnische öffnen und ihren Zugang von lockeren Felsen befreien. Nach dem Zurückziehen fällt die Ladung dorthin. Ein früher Abwurf bleibt gewinnbar, verlangt aber den längeren Zugang unterhalb der Fundstelle. Beide Wege müssen baulich eigenständig funktionieren, auch mit der Grabtaste.

Die obere Nebenader lohnt sich vor dem Abwurf, während die untere Tasche zum späteren Bergungsweg passt. Das Neue gegenüber 82 ist die Folge **oberhalb** der Schiene: freie Bahn allein genügt nicht mehr als Vorbereitung. Es gibt keinen Gegner und keine Säure; eine ungünstige Reihenfolge soll zunächst eine andere Route erzeugen.

**Gegenproben:** Ohne Zurückziehen die nötige Ladung greifen, aus dem Schacht darunter sammeln, während der Fahrt transportiert werden und nach frühem Abwurf beide Zugänge testen. Vorbereitung ist eine Routenwahl, keine angebliche Pflicht.

### 84 · Zwei Flöze, ein Weg

Der Westen besteht aus kleinen frei ansteuerbaren Erztaschen. Im Osten führt die reichere Ader unter einen Geröllhang, dessen Abbaureihenfolge die nächste Annäherung verändert. Der Riegel am gemeinsamen Knoten öffnet jeweils einen Bezirk. In jedem Bezirk besteht eine Rückverbindung zum Bedienplatz; Umstellen verlangt daher keine Sackgassen-Neustarts.

Als erste Rechenvorgabe: Quote 12, Startbereich 2, Westbezirk 11, Ostbezirk 14 Kristallpunkte. West-, Ost- und Mischroute sollen gewinnen können. Die Zahlen begründen keine Qualität: Entscheidend ist, dass sich westliches Taschenlesen und östlicher Stützabbau unterschiedlich spielen. Gegenüber 83 wählt der Spieler jetzt sein Abbaugebiet statt den Bergungszeitpunkt. Verlust einzelner Ostfunde kann durch Westbeute ausgeglichen werden.

**Gegenproben:** Nur Starterz sammeln; durch Erdquerwege beide Riegelstellungen umgehen; alle drei Routen gewinnen. Nach jeder Hangveränderung prüfen, ob der Knoten erreichbar bleibt. Keine Route ohne Messung als schneller bezeichnen.

### 85 · Der Schlüssel zum Rückweg

Ein Schlüsselträger läuft in einem kleinen beobachtbaren Vorhof mit vorhandener Felsfalle. Der geborgene Schlüssel passt zu zwei Türen: Die erste öffnet einen dauerhaften Wartungsbogen um den Riegel, die zweite eine zusätzliche Diamantkammer. Die normale Erzroute liefert genug Punkte für die erste Wahl; die Diamantkammer ersetzt einen Teil dieses Abbaus, verlangt aber die längere Folge von Riegelschaltungen.

Beide Ausgaben müssen erfolgreich sein. Der Schlüssel ist eine Entscheidung über die weitere Arbeit, kein obligatorischer letzter Schritt vor der Ausgangstür. Beide Hauptbezirke liegen hinter mindestens einer Riegelquerung. Das reine Schlüsselbergen ist ohne Schlüsselpflichtziel nicht künstlich vorgeschrieben: Ein Lauf ohne Schlüssel darf gelingen, wenn er die volle Erzroute und sämtliche nötigen Umstellungen bewältigt.

Anders als 84 verändert die Wahl eine Verbindung dauerhaft. Der verbrauchte Schlüssel lässt sich nicht zurückholen; das ist kein verlorener Versuch. **Gegenproben:** Beide Türen einzeln, keine Tür, versuchte zweite Tür nach Verbrauch und sämtliche Kombinationen aus Nebenbeute und Hauptader. Nach jeder geöffneten Tür alle Riegelumgehungen erneut prüfen.

### 86 · Die wandernde Wache

Ein Wandläufer patrouilliert zunächst an der reicheren Erzseite. Der Riegel bildet einen Teil seiner Begrenzung. Wenn der Käfer außerhalb der überstrichenen Bahn steht, kann man den Block versetzen und ihn auf den äußeren Umlauf führen. Dieser streift nun den Heimweg. Dort liegen Ausweichnischen; nach der Ernte kann man entweder erneut umleiten oder eine sichere Passage abwarten.

Die äußeren Funde sind bei der ersten Stellung bequem, die inneren nach der Umleitung. Entscheidend ist die Reihenfolge der Sammlungen. Gegenüber 85 reagiert ein laufender Gegner auf die neue Verbindung. Gegenüber dem früheren Entwurf 65 ist die Wegänderung reversibel und wird beim Rückweg erneut relevant.

Die Umleitung ist eine sichere Strategie, kein unsichtbares Pflichtflag. Ein geschickter Lauf an der unveränderten Wache vorbei bleibt erlaubt. **Gegenproben:** Ohne Umlenken, in mehreren Ankunftsphasen, mit besetzter Schiene, Rückwärtsannäherung, Einschluss und etwaiger Einschlussexplosion spielen. Erzeugt bloßes Warten die gleiche sichere Vollernte, braucht die Geometrie eine Überarbeitung.

### 87 · Das geteilte Kristallwerk

Zwei getrennt auslösbare Felsvorräte speisen dieselbe kurze Zauberwand. Der Auffangriegel liegt darunter. In seiner ersten Stellung hält er die Smaragde auf Höhe einer oberen Bergungsnische. Nach dem Abernten und Verstellen wird die zweite Ladung unten gesammelt. Eine alternative Reihenfolge verarbeitet beide Ladungen nach vorbereiteter unterer Bergung; oben bleibt dann nur Wahlbeute. Die Apparatur darf keine schnellen, bildschirmübergreifenden Hebelläufe verlangen.

Die obere Teilernte reduziert das gleichzeitig im unteren Schacht liegende Fallmaterial. Eine einzelne untere Ladung liegt ohne gefährlichen Überhang neben der normalen Bergungsnische. Beide Ladungen zusammen bilden dagegen einen höheren Stapel über deren Annäherung. Für die Vollernte von unten lässt sich vorher ein zusätzlicher, durch Stahl gedeckter Seitengang ausgraben. Die Wahl lautet damit: portionsweise bergen und erneut schalten, oder mehr vorbereiten und anschließend alles von unten holen. Der Prototyp muss insbesondere zeigen, dass der zweite Vorrat an der normalen Nische tatsächlich eine andere Abbauentscheidung erzeugt. Falls bloßes seitliches Greifen dort ebenso sicher und einfach genügt, ist die Alternative noch nicht eigenständig.

Freie Ausgangsbeute reicht in keiner Route für die Quote. Beide Vorräte zusammen enthalten einen kleinen Verlustpuffer; mindestens eine umgewandelte Ladung ist erforderlich. Das endgültige Verhältnis wird gegen sämtliche erreichbar erzeugbaren Werte gerechnet. Die Pflicht ist Produktion und Bergung, nicht eine bestimmte Zahl von Hebelzügen.

Gegenüber 86 stehen Vorräte und Auflagen im Mittelpunkt. Gegenüber den künftigen 71–80 bestimmt der Spieler zusätzlich die Höhe der Bergung. Kleine Verluste können kompensiert werden; nach Verbrauch des Aktivierungsfensters und zu wenig erreichbarer Beute ist ein Neustart nötig. **Gegenproben:** Ohne Umwandlung, nur mit Nebenbeute, bei frühester/spätester Aktivierung, mit blockierter Auslasszelle, ohne Auffangriegel und durch seitliches Frühgreifen. Beide Erntefolgen samt Rückweg gewinnen.

### 88 · Die verriegelte Mitte

Zwei Riegel fahren auf getrennten, parallelen Schienen. A öffnet zunächst den Zugang zur Werkstatt mit dem Hebel für B und sperrt dabei den Ausgangskorridor. B öffnet aus der Werkstatt eine Rückschleife zur gegenüberliegenden Seite von A. Dort liegt dessen zweiter Bedienplatz: A zurückstellen, den nun offenen Ausgangskorridor betreten. Eine kleine Pflichtbeute liegt auf der Rückschleife.

Das Verbindungsmodell lautet: Start —[A in Arbeitsstellung]→ Werkstatt —[B offen]→ Rückschleife —[A in Ausgangsstellung]→ Ziel. Die anfangs offene letzte Verbindung hilft noch nicht, weil die Rückschleife unerreichbar ist. B bleibt aus der Werkstatt bedienbar; die Rückschleife erreicht den zweiten A-Hebel unabhängig von dessen Stellung. Kein Block muss an einem anderen vorbeifahren. Die genaue Blocklänge und der Versatz werden beim kleinen Geometrieprototyp bestimmt. Alle Bedienhandlungen bleiben in einer Ansicht lesbar. Ein einziger notwendiger Diamant reicht als Sammelziel; eine optionale Tasche verlangt eine zusätzliche Rückstellung. Kein Schlüssel, Gegner oder Zeitfenster lenkt ab. Anders als in 81 ist der zweite Bedienplatz erst durch ein weiteres Gerät erreichbar; anders als in 87 gibt es keinen unwiederbringlichen Vorrat.

**Gegenproben:** B zuerst, A auslassen, A vor dem Betreten der Rückschleife zurückstellen, beide Schienen außen umgehen und Beute von der falschen Seite greifen. Sämtliche erreichbaren Gerätestellungen samt Spielerregion vollständig aufzählen: Kein legaler Zustand darf eine Sackgasse ohne erreichbare Rückstellung sein. Falls diese Bedingungen im Prototyp nicht zusammenpassen, den Grundriss ändern, keine Sonderregel einführen.

### 89 · Die verschüttete Rückfahrt

Oberhalb der Rückfahrbahn liegen eine kleine gut geschützte Tasche und eine große Ader unter losem Geröll. Wer zuerst die kleine Tasche von der passenden Seite abbaut, kann einen Stützfels in eine feste Parknische schieben und hält die Schiene frei. Wer direkt die große Ader nimmt, lässt Geröll auf die Bahn fallen. Der Riegel bleibt stehen; die Beute ist trotzdem nicht verloren.

Ein tiefer Bergungsstollen führt hinter die gefallenen Felsen. Von dort werden sie in seitliche Nischen geschoben, anschließend kehrt man zum Bedienplatz zurück. Diese Reparatur muss ohne zweiten Schlüssel und ohne zusätzliche Zauberwand funktionieren. Beide Routen brauchen denselben abschließenden Riegelwechsel. Im Bergungsstollen liegt Beute, die einen Teil des oberen Abbaus ersetzen kann.

Hier verändert die eigene Sammlung die Anlage. 88 war ein vollständig reversibles Geräterätsel; 89 hat eine irreversible Fallbewegung mit anderer Folgeroute. Gegenüber 82 wird nicht ein vorbereiteter Fehler beseitigt, sondern eine selbst verursachte Verschüttung. **Gegenproben:** Früher großer Abbau, teilweise und vollständige Verschüttung, direktes Schieben vom oberen Rand, seitliches Greifen, Auslassen der Reparatur. Wenn oben bereits alles einfach freigeräumt werden kann, ist der behauptete Reparaturweg nicht notwendig und muss entsprechend beschrieben oder baulich begründet werden.

### 90 · Das Herz der Anlage

Der Abschluss verwendet zwei räumlich getrennte Riegel. R1 lenkt im Wachhof den Schlüsselträger an einer vorbereiteten Felsfalle vorbei; nach der Schlüsselbergung öffnet die Schlüsseltür den Werkstollen. Sie liegt nicht am Ausgang. Die Geometrie erlaubt auch eine andere erfolgreiche Behandlung des Trägers; nötig ist sein Schlüssel, nicht ein bestimmter Tötungstakt.

R1 besitzt eine Wach-/Werkstellung und eine Ausgangsstellung. Die Ausgangsstellung sperrt zugleich den einzigen Zugang zum Werk, auch bei bereits geöffneter Schlüsseltür. Sämtliche Bedienplätze von R1 liegen außerhalb des Werks, Produktionsbedienung und Pflichtbergung innerhalb. Wer R1 nach der Schlüsselbergung vorzeitig umstellt, muss ihn deshalb wieder in die Werkstellung bringen, um weiterzukommen. Es gibt keinen zweiten Werkzugang oder von außen erreichbaren Produktionshebel. Die Werkstellung muss auch beim Bergen der für die Quote notwendigen Smaragde bestehen; diese sind von außen nicht greifbar.

Hinter der Tür bereitet man den unteren Sammelraum vor. R2 trägt den endlichen Felsvorrat über der Zauberwand. Sein Zurückziehen gibt die Produktion frei. Die entstehenden Smaragde landen auf einem stahlgefassten Abschnitt der späteren Fahrbahn von R1. So wird die Belohnung selbst zum Hindernis: Erst nach ihrer Bergung kann R1 aus der Wachstellung in die Ausgangsstellung fahren. Der Zugang zur Ernte führt durch den geöffneten Werkstollen, unabhängig von der noch blockierten Rückfahrbahn.

Die Raumverzahnung ist neu: Derselbe Vorrat wird zuerst von R2 getragen, dann umgewandelt und blockiert zuletzt R1. R1 erhält nach der Gegnerlenkung eine zweite Aufgabe als Ausgangsverschluss. Keine frühere Apparatur wird als fertiger Raum angehängt. Eine obere Nebenader lohnt sich vor der Produktion; eine untere liegt auf dem Ernteweg. Nebenbeute darf weder die benötigte Produktion ersetzen noch den verschlossenen Ausgang umgehen.

Eine falsche Riegelstellung bleibt korrigierbar, verlorenes Pflichtmaterial oder ein unzugänglich gefallener Schlüssel können einen Neustart verlangen. **Gegenproben:** Ausgangsstellung sofort herstellen; Träger unbehandelt lassen; Werkstür umgehen; ohne Produktion alle anderen Punkte sammeln; vor und nach Schlüsselbergung beziehungsweise Türöffnung R1 früh umstellen und die gesamte Kette aus dieser Stellung lösen; Ernte liegen lassen und R1 dennoch fahren; Smaragde außerhalb der Bahn auffangen; von außen durch die Grabtaste ernten. Auch unmittelbar nach dem Abwurf vor den fallenden Smaragden zum R1-Hebel rennen: Eine frühe Umstellung darf weder die erforderliche Bergung von außen erlauben noch den Zugang zur Ernte offenhalten. Die räumliche Trennung von R1-Bedienung und Pflichtbergung ist ein struktureller Prüfpunkt. Ist das nicht mit verständlicher Geometrie möglich, wird die Kette umgebaut, nicht durch ein Pflichtflag erzwungen.

## Prüfung vor der Umsetzung und Auslieferung

Zuerst drei kleine Mechanikprüfkarten: freier/blockierter Fahrweg einschließlich Zwischenfeldern, Auflage mit anschließendem Fall und ein Riegel mit zwei Bedienplätzen. Vor einem vollständigen Kartenbau zusätzlich die Erreichbarkeit der Bedienplätze in 88 und die vorzeitige Ausgangsstellung von 90 als reine Verbindungsmodelle prüfen. Das sind die größten konstruktiven Unsicherheiten des Entwurfs.

Jede gebaute Karte braucht danach ein erfolgreiches Replay im Zeitmodus und die oben genannten Gegenversuche. Dazu kommen Startphasen direkt vor, auf und nach einer Gegnerbewegung beziehungsweise einem Fall; Neustart und gespeicherter Zustand vor einer Schaltung; Prüfung sämtlicher erreichbarer Seitenzugänge und der gesamten verfügbaren Kristallpunkte. Geplante Alternativrouten erhalten eigene erfolgreiche Aufnahmen. Ein scheiternder Tastendruck-Replay allein beweist keine Pflicht: Für Engstellen und geschlossene Zustände sind Erreichbarkeit und erreichbarer Ertrag zu untersuchen.

Historische Kartendefinitionen und Regelversionen bleiben für ausstehende Offline-Läufe erhalten. Nur tatsächlich geänderte Karten erhalten über ihren Hash neue Ranglisten; Freischaltungen und unveränderte Karten bleiben erhalten. Dieses Dokument ändert keine Karten, Rekorde oder Spielregeln.

**Automatische Zeiten: noch nicht vorhanden.** Pro Karte werden später die bekannte Lösung und die schnellste getestete Alternative mit ihrem tatsächlichen Zeitlimit dokumentiert. Die Kampagnenvorstellung von überwiegend drei bis acht Minuten ist ein Planungswunsch, keine Prognose für diese Entwürfe. 81–83 und 88 dürfen deutlich kürzer sein. Es gibt keine künstlichen Wartezeiten zum Strecken einer Höhle.

**Menschliches Feedback: noch nicht vorhanden.** Erstspieler sollen erkennen können, was der nächste Zug öffnet, was er schließt und wo die Beute danach liegt. Gesondert beobachten: Routenwahl in 84/85, Rückkehr zur Wache in 86, Reaktion auf die Verschüttung in 89 und Verständnis der Materialkette in 90. Erstspielzeit, Fehlversuche, erfolgreicher Rekord und qualitative Rückmeldung getrennt erheben. Desktop und Touch müssen die unmittelbaren Zusammenhänge zeigen; deutsche und englische Hinweise werden erst nach den Gegenproben festgelegt.

Die endgültigen Rastermaße, Mengen, Laufzeiten und kleinen Felslagen bleiben dem Kartenbau und anschließenden Spieltest überlassen. Keine größere Fläche, höhere Quote oder bestandene Lösung ersetzt die Prüfung, ob diese zehn Handlungsketten tatsächlich verschieden und interessant zu spielen sind.
