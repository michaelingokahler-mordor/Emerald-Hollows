# Prüfung der vollständigen Kampagne und Kapitelübergänge

Stand: 05.12.2026. Geprüft wurde der gemeinsame Hauptstand mit allen parallelen Kapitelarbeiten, zusammengeführt mit GitHub-Stand `723acbd`.

## Levelregistrierung

- Genau 100 Hauptlevel, IDs 01–100 ohne Lücke oder Doppelung, in zehn Kapiteln.
- Für jede Höhle liegen eine passende zeitgebundene Hauptlösung und alle in der Oberfläche angebotenen Alternativen vor. Die Prüfung kontrolliert Kartenhash, Normalspielmodus und erfolgreichen Abschluss mit der tatsächlichen Simulation.
- Frische Profile sehen alle 100 Karten, können zunächst aber nur Höhle 1 beginnen. Übungs- und Normalspielerfolge schalten jeweils den richtigen Nachfolger frei; Speichern und Laden erhalten diesen Fortschritt.
- Die geplanten Geheimzweige bleiben versiegelt und zählen nicht als implementierte Höhlen.

## Kapitelübergänge

`tools/browser-campaign-transitions.js` spielt normale Durchläufe mit den gespeicherten Lösungseingaben. Die Darstellung läuft beschleunigt, die Simulation verwendet weiterhin ihre regulären Takte, Gegner, Schwerkraft und Zeitlimits. Der Lösungsmodus, der selbst keinen Spielerfolg speichert, wird hierfür ausdrücklich nicht verwendet.

Auf Desktop (1280 × 800, Deutsch) und emuliertem Touchgerät (390 × 844, Englisch) wurden jeweils geprüft:

- 10→11, 20→21, 30→31, 40→41, 50→51, 60→61, 70→71, 80→81 und 90→91;
- vorherige Sperre, tatsächlicher Sieg, korrekter gespeicherter Zeitrekord, Öffnen der nächsten Höhle und weiterhin gültige Freischaltung nach erneutem Laden;
- Abschluss von Höhle 100: Credits verfügbar, kein Verweis auf Höhle 101;
- korrekte Kapitelbezeichnung für 81–90 und kein horizontaler Überlauf.

Ergebnis: 20 erfolgreiche Normalspiel-Durchläufe, alle Übergänge und beide Abschlussprüfungen erfolgreich, keine JavaScript-Ausnahmen in den geprüften Seiten. Daten: `artifacts/campaign-transitions-browser.json`.

## Zusammenführung und Offline-Kompatibilität

Die parallelen Kapitelarbeiten gingen von einem älteren Hauptstand aus. Bei der Zusammenführung wurden die bereits veröffentlichten Überarbeitungen von 07, 08 und 10 erhalten; ihre Kartenhashes entsprechen exakt dem GitHub-Stand. Die anderen 97 Karten des geprüften lokalen Gesamtstands bleiben unverändert. Die späteren lokalen Neuentwürfe von 12, 21 und 41–50 bleiben ebenfalls erhalten. Details: `artifacts/campaign-integration-history.json`.

Die vorher veröffentlichte 50-Höhlen-Fassung ist in `src/levels-v012-published.json` archiviert und in die Replay-Auflösung eingebunden. Alle 77 veröffentlichten Aufnahmevarianten werden zusätzlich lokal und mit der Serverprüfung verifiziert. Veraltete Prüfungen für frühere Karten laufen ausdrücklich gegen ihre archivierte Definition; die aktuelle Kampagne hat eigene Prüfungen. Alte Kartenstände werden nicht nachträglich überschrieben. Rekorde werden nach Kartenhash getrennt, Freischaltungen bleiben bestehen.

Die bereits veröffentlichten Spielstatistik-Endpunkte und Browserereignisse bleiben erhalten. Vor neuen Online-Uploads wird die Serverunterstützung für die Regeln der Kapitel V–X geprüft. Nicht unterstützte oder vorübergehend abgewiesene Replays bleiben gespeichert; andere unterstützte Durchläufe können weiter hochgeladen werden. Die vollständige Lösungsdokumentation wurde aus den integrierten Karten und Routen neu erzeugt.

## Technische Prüfungen

- Gesamtsuite: **1.620 Tests in 62 Dateien erfolgreich**. Befehl: `npm test -- --fsModuleCachePath=output/integration-vitest-cache`.
- Alle Kapitelprogramme der Kette `npm run verify:levels` erfolgreich. Nach einer Korrektur des plattformabhängigen Textvergleichs im Kapitel-X-Prüfer wurden `npx tsx tools/verify-heart.ts` und `npx tsx tools/verify-nine.ts` separat erfolgreich abgeschlossen. JSON-Replays werden dort nun wie in den anderen Kapiteln inhaltlich verglichen, unabhängig von Windows-Zeilenenden.
- `npm run build`: erfolgreich, einschließlich TypeScript und Offline-Paket. Vite meldet den bekannten Hinweis auf die Größe des Hauptbundles.
- `node tools/verify-backup.mjs`: verschlüsseltes Backup in eine leere Datenbank wiederhergestellt; beschädigtes Backup abgewiesen.
- `npx wrangler deploy --dry-run --config server/wrangler.jsonc`: erfolgreich, ohne Veröffentlichung.
- Browserprüfung: 20/20 erfolgreiche Durchläufe und alle vorgesehenen Übergangsprüfungen.
- `git diff --check`: ohne Befund.

## Grenzen der Prüfung

Alle genannten Spielzeiten und Durchläufe sind automatisiert. Menschliche Erstspielzeiten, Schwierigkeit und Spielspaß wurden hier nicht neu bewertet. Die Touchprüfung verwendet Browseremulation und kein physisches Telefon. Ein Push veröffentlicht den Quellstand; eine Bereitstellung auf der Spielewebsite ist nicht Teil dieses Auftrags.
