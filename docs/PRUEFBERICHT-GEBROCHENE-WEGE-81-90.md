# Kapitel IX · Die gebrochenen Wege · Umsetzung und Prüfung

Stand: 5. Dezember 2026. Level 81–90 sind implementiert und in den gemeinsamen Spielstand integriert. Grundlage: [Entwurf](KAPITEL-9-ENTWURF-81-90.md) und [Leveldesign-Regeln](LEVELDESIGN-REGELN.md). Menschliche Spielabnahme steht aus.

## Mechanik und Einbindung

Steinriegel haben zwei feste waagerechte Endlagen. Ein neuer Hebelzug bewegt den gesamten Block atomar. Der vollständige überstrichene Fahrweg wird geprüft; Miner, Gegner, lose Gegenstände, abgelegte Schlüssel, Netze und feste Hindernisse verhindern die Fahrt. Ein Fehlschlag verbraucht nichts und wird nicht vorgemerkt. Die blockierende Stelle leuchtet orange. Mehrere Hebel desselben Riegels zeigen seinen tatsächlichen Zustand.

Riegel tragen Fallmaterial auf einer flachen Stahlauflage. Sie transportieren es nicht. Nach dem Zurückziehen wirkt die gewöhnliche Schwerkraft. Schienen und Anschläge tragen A/B und I/II; Beobachtungspunkte rahmen die zugehörige Apparatur. Deutsche und englische Hinweise, Hilfe, Kapitelüberschrift und Replayauswahl sind eingebunden.

Die neue optionale Mechanik verwendet `emerald-hollows/11`. Alte Karten besitzen keinen Riegelzustand; ihre Hashes bleiben unverändert. Zauberwände verwenden die inzwischen implementierte Mechanik aus 71–80. Es gibt keine zusätzlichen unsichtbaren Pflichtflags.

## Gebaute Handlungsketten und Abgrenzung

| Höhle | Entscheidung, Handlung und Folge | Sammelweg, Risiko und Erholung | Unterschied zur Nachbarhöhle |
|---|---|---|---|
| 81 | Erst die obere Beute erreichen, dann den Ausgangsabstieg freigeben. | Kleine Kreuzung; unterer Hebel korrigiert eine frühe Umstellung, Westtasche optional. | Nach der mehrstufigen Werkstückverarbeitung in 80 eine reversible Verbindung ohne Produktionsverlust. |
| 82 | Den Fels außerhalb der Fahrbahn parken, damit A fahren kann. | Werkstollen mit oberer Umgehung; ein falscher Linksschub lässt sich durch den unteren Rückholschacht lösen. | Im Gegensatz zu 81 muss eine physische Voraussetzung der Schaltung hergestellt werden. |
| 83 | Grube für den Seitenfels vorbereiten oder den frühen Abwurf hinnehmen. | Zwei Diamanten fallen; der Seitenfels verschließt ohne Vorbereitung den westlichen Zugang. Untere Bergung bleibt möglich. | Die Folge liegt oberhalb der freien Schiene, nicht in einem bereits vorhandenen Schienenhindernis wie 82. |
| 84 | Westtaschen, Osthang oder Mischroute wählen. | Asymmetrische Bezirke um einen Schaltknoten; beide Bezirke liefern mit den Startfunden genug Punkte. | Eine Sammelentscheidung zwischen Gebieten statt einer Abwurfreihenfolge. |
| 85 | Den einzigen Schlüssel für Wartungsbogen oder Schatzkammer ausgeben – oder ohne Schlüssel abbauen. | Dauerhafte Verbindung spart einen Riegelwechsel; Schatzkammer verlangt die Rückstellung zum westlichen Ausgang. | Die Wahl verändert im Gegensatz zu 84 eine Verbindung dauerhaft. |
| 86 | Wache umleiten oder ihre unveränderte Runde beobachten. | Zwei Umläufe, innere Diamanten und westlicher Fund; Nischen helfen beim Rückweg. | Der Riegel verändert einen laufenden Gegnerweg, keine Schlüsselverbindung. |
| 87 | Erst oben portionsweise ernten oder beide Produkte unten sammeln. | Stapel und zusätzlicher Seitenfels verändern die Bergung. Westnische erlaubt sichere Vollernte; rasches Greifen von unten bleibt erlaubt. | Materialerzeugung und Auffanglage wirken zusammen, statt wie 86 nur die Patrouille zu verändern. |
| 88 | A → B → A über die jeweils nächste Bedienseite erreichen. | Kompakte Rückschleife mit einem Pflichtdiamanten und optionalem Abstecher. | Reines reversibles Zugangsproblem als Pause nach dem endlichen Produktionsvorrat. |
| 89 | Den Stützfels oben parken oder nach dem Abwurf unten reparieren. | Westliche Beute erst nach A erreichbar. Gefallener Fels sperrt die Rückfahrt; tiefer Stollen erschließt die andere Schiebeseite. | Eigener Abbau erzeugt einen irreversiblen Fall, anders als das reine Schalten in 88. |
| 90 | Schlüssel bergen → Werk öffnen → B auslösen → Produkte ernten → A zum Ausgang stellen. | Die erzeugten Smaragde erfüllen die Quote und blockieren zugleich die letzte Riegelfahrt. | Dasselbe Material verbindet Produktion und Ausgang. Die anschließende 91 behandelt dagegen eine durch Abbau veränderte Rücktreppe. |

## Gegenproben und gefundene Korrekturen

`tests/chapter-nine-bypasses.test.ts` enthält 21 Prüfungen. `tools/nine-reachability.ts` untersucht erreichbare Spielerregionen und Riegelstellungen in einer absichtlich erleichterten Welt: lose Hindernisse und Gegner fehlen, Erde ist begehbar, Tore sind offen, Schlüsseltüren können einzeln oder insgesamt erlassen werden. Bleibt ein Ziel selbst dort unerreichbar, ist die Engstelle strukturell. Erreichbarkeit allein beweist hingegen keine spielbare Gegenlösung. Sechs zusätzliche Regressionstests halten konkrete Gegenlösungen und Reparaturen fest.

| Höhle | Weggelassene oder umgangene Handlung | Ergebnis |
|---|---|---|
| 81 | A unverändert lassen; früh umstellen und die obere Beute von der Gegenseite holen. | Ausgang beziehungsweise Pflichtbeute nicht erreichbar. Zusatztasche ist keine Schaltpflicht. |
| 82 | Fels liegen lassen, nur teilweise freischieben, Parkumgehung als Ausgang nutzen. | Das besetzte Gleis verhindert jeden Ausgangszustand. Falsche linke Parklage durch erfolgreiches Reparaturreplay abgedeckt. |
| 83 | Diamanten ohne Auflagenwechsel erlaufen oder von Nachbarfeldern greifen. | Beide Pflichtdiamanten unerreichbar. Früher Abwurf bleibt gewinnbar, aber der westliche Zustieg ist versperrt. Vorbereitung ist ausdrücklich keine Pflicht. |
| 84 | Nur Startbeute nutzen; beide Bezirke auslassen. | Zwei Punkte reichen nicht für zwölf. West-, Ost- und Mischroute gewinnen. Eine Schaltung ist für die Westroute nicht nötig. |
| 85 | Kein Schlüssel; beide Türen mit einem Schlüssel; jede Tür einzeln. | Ohne Schlüssel gewinnbar. Zweite Tür bleibt nach Schlüsselverbrauch zu. Wartung und Schatzkammer gewinnen, mit einem beziehungsweise zwei A-Wechseln. |
| 86 | Wache nicht umleiten. | Erfolgreiche Gegenlösung bleibt bewusst erhalten. Umleitung ist keine Zielbedingung. Beide Strategien bestehen drei Startphasen. |
| 87 | Ohne Produktion sammeln; beide Ladungen unten am bisherigen Seitenzugang greifen. | Keine freie Ersatzbeute. Zwei Umwandlungen erforderlich. Seitenfels sperrt den alten Zugang; Westnische und schneller Untergriff sind gültige Alternativen. |
| 88 | B auslassen; A nur einmal bewegen; früh zurückstellen. | Ausgang bleibt unerreichbar. Jeder im Verbindungsmodell erreichbare Geräte-/Regionzustand besitzt weiterhin einen Ausgangsweg. |
| 89 | Ausgang früh vorbereiten; Stützfels unberührt lassen; nach Verschüttung den Fels liegen lassen; sofort von rechts reparieren. | Ausgangslage sperrt die Pflichtbeute. Unberührter Fels sperrt den letzten Diamanten. Geröll auf der Schiene verhindert die Abschlussfahrt. Nach frühem Seitenwechsel ist sofortige Reparatur erlaubt; bei westlicher Abtrennung gewinnt die tiefe Reparaturrunde. |
| 90 | Schlüsseltür umgehen; frei sammeln; A vor Produktion umstellen; Produkte auf der Bahn lassen; vor dem Fall zum Ausgangszustand eilen. | Tür sperrt Produktionshebel. Keine freie Ersatzbeute. Ausgangslage sperrt Produktion; jedes liegengebliebene Produkt blockiert A. Oberhalb eines vorzeitig verschobenen A aufgefangene Produkte sind auch per Grabtaste unerreichbar. |

Die unabhängige Prüfung fand zunächst echte Fehler in 82, 83, 85 und 89; deren Geometrien wurden korrigiert. Insbesondere konnte man ursprünglich 89 vor dem Abbau auf Ausgang stellen und die Reparatur auslassen. Diese Gegenlösung ist jetzt ausgeschlossen.

## Konkretisierungen gegenüber dem Entwurf

- 83: Die Vorbereitung hält den westlichen Zugang offen. Sie ist im gemessenen Gesamtlauf **nicht schneller** als die untere Bergung; der kürzere Bergungszugang gleicht die Vorarbeit nicht vollständig aus.
- 85: Der Wartungsbogen spart eine Schaltung, dauert in den getesteten Replays aber länger als die Schatzkammer. Er wird nicht als Zeitabkürzung bezeichnet.
- 87: Die zwei Produktionsfelsen sind beide erforderlich; ein zusätzlicher Seitenfels ist ein Bergungshindernis. Es gibt keinen behaupteten Verlustpuffer. Die sichere Westnische unterscheidet sich vom riskanteren schnellen Untergriff, der als erlaubte Gegenlösung getestet ist.
- 88: Die freiwillige Tasche verlangt einen Abstecher, keine zusätzliche Rückstellung.
- 89: Die obere Diamanttasche verlangt das Bewegen oder Abwerfen des Stützfelsens. Wer noch während des Abwurfs rechts vorbeikommt, darf sofort reparieren. Ein eigenes erfolgreiches Replay hält diese Gegenlösung fest; der Tiefenweg ist die sichere spätere Reparatur, keine bedingungslose Pflicht.
- 90: Die Produktionsbedienung liegt hinter der Schlüsseltür, die Ernte auf der zugänglichen Schiene außerhalb der Werkstür. Die im Entwurf zusätzlich geforderte räumliche Trennung der Pflichtbergung wurde nicht übernommen. Die tatsächliche notwendige Kette entsteht durch den geschlossenen Produktionszugang und die physisch blockierte Ausgangsfahrt. Hinweise behaupten keine innenliegende Pflichtbergung und keine zwingende Gegnerumleitung.

## Zeitgebundene Replays

21 gespeicherte Wege, jeweils mit 0, 1 und 2 anfänglichen Wartetakten: **63 erfolgreiche Zeitläufe**. Alle bleiben unter dem jeweiligen Limit. Die Tabelle zeigt Phase 0. Die vollständigen Phasenwerte stehen in [chapter-nine-verification.json](../artifacts/chapter-nine-verification.json). Alternativen sind nicht als optimal bewiesen.

| Höhle | Hauptweg | Schnellste gespeicherte Alternative | Limit |
|---|---:|---:|---:|
| 81 | 2,5 s | 3,1 s · Westtasche | 100 s |
| 82 | 3,6 s | 8,0 s · Reparatur | 110 s |
| 83 | 5,2 s | 4,1 s · früher Abwurf | 120 s |
| 84 | 8,9 s | 8,0 s · Osten | 210 s |
| 85 | 12,2 s | 12,2 s · Schatzkammer | 230 s |
| 86 | 6,2 s | 5,4 s · ohne Umleitung | 200 s |
| 87 | 8,2 s | 10,5 s · sichere untere Vollernte | 160 s |
| 88 | 3,9 s | – | 140 s |
| 89 | 8,5 s | 9,6 s · tiefe Reparatur | 230 s |
| 90 | 13,7 s | – | 230 s |

Das sind automatische bekannte Lösungen bei zehn Simulationstakten pro Sekunde, keine menschlichen Spielzeiten. Der zusätzliche schnelle Untergriff in 87 ist ein erfolgreicher Regressionstest, kein gespeichertes Auswahlreplay. Die Kampagnenvorstellung von überwiegend drei bis acht Minuten ist für dieses Kapitel damit nicht belegt. Spielspaß, Erstspielzeit, Fehlversuche und menschliche Rekorde wurden noch nicht erhoben.

## Technische Prüfung und parallele Arbeit

- Alle 21 Dateien wurden deterministisch wiedergegeben und vom lokalen Serverprüfer bestätigt. JSON-Fortsetzen an Schaltungen, Schlüssel-/Umwandlungsereignissen und in der Laufmitte sowie Neustart wurden geprüft.
- 42 erfolgreiche Browserwiedergaben im integrierten Stand: alle 21 Wege auf Desktop 1280 × 800 (Deutsch) und Touch-Emulation 390 × 844 (Englisch). Hinweise, Kennungen, Freischaltung 80 → 81, unveränderter Testspielstand und fehlender horizontaler Überlauf geprüft. Keine JavaScript-Seitenfehler. [Browserprotokoll](../artifacts/browser-nine.json). Ein echtes Telefon wurde nicht getestet.
- Die Integration erfolgte aus einem isolierten Arbeitsstand durch kleine gezielte Änderungen an gemeinsamen Dateien. Die parallel integrierten Kapitel bis 80 und 91–100 wurden erhalten; kein kompletter Branch oder veralteter Engine-Snapshot wurde darüberkopiert.
- Unmittelbar nach der IX-Integration: 80 unveränderte Kartenhashes und 277 erfolgreiche aktuelle/historische Replays für 1–80. Anschließend integrierte ein anderer Chat seine Revision 51–60 samt eigener Historie. Der aktuelle Abgleich bestätigt deshalb 70 unveränderte Hashes, die zehn ausdrücklich registrierten VI-Revisionen und 279 erfolgreiche ältere/aktuelle Replays. [Kompatibilitätsprotokoll](../artifacts/chapter-nine-compatibility.json). Kapitel IX löschte keine Rekorde und entfernte keine historische Definition.
- Die ersten lokal integrierten Fassungen von 85 und 89 sind ebenfalls als historische Definitionen mit erfolgreichen Replayfixtures erhalten. Nur die beiden korrigierten Karten erhalten andere Hashes; alte Läufe bleiben prüfbar, ihre Rekorde gelten nicht für die neuen Karten.
- Der Produktionsbuild des gemeinsamen Standes besteht. Vite meldet weiterhin den großen gemeinsamen JavaScript-Chunk als Größenhinweis.
- Gesamttests des gemeinsamen Standes: **55 Testdateien, 1.268 Tests bestanden** (`npm test -- --maxWorkers=2 --testTimeout=30000 --fsModuleCachePath=output/nine-vitest-cache`). Separater Modulcache verhindert Dateisperren durch gleichzeitige Testläufe anderer Chats. Ein vorheriger Lauf im isolierten Arbeitsstand hatte eine solche Cache-Dateisperre; die betroffene Testdatei bestand anschließend separat, der gemeinsame Gesamtlauf danach vollständig.

Keine Veröffentlichung vorgenommen. Menschliche Abnahme der Entscheidungen, Schwierigkeit und Touchlesbarkeit bleibt offen.
