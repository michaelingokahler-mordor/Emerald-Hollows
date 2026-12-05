# Review-Korrekturen vom 26.10.2026

Ausgangsstand: `05c4259869ca4a95df4a77b207e1b586192ecf4e`, Version 0.11.0.
Alle fünf Review-Befunde wurden lokal behoben. Es erfolgte keine Veröffentlichung.

## Änderungen

1. Canvas verwendet für Käfer gefärbte Bildpixel statt der nur mit WebGL verfügbaren Filter und Sprite-Tönungen. Pro lebendem Käfer wird eine Textur wiederverwendet; entfernte Käfer und Höhlenwechsel geben die Texturen frei. WebGL behält die bisherige Farbmatrix.
2. Die Backup-Rotation prüft JSON, Speicherversion und Prüfsumme, ohne den laufenden Versuch erneut zu simulieren. Laden und Import prüfen gespeicherte Versuche weiterhin vollständig.
3. Die Upload-Grenze für `/runs` umfasst jetzt den längsten unterstützten historischen Normalspiel-Lauf: 421.024 Bytes. Andere Endpunkte behalten ihre Grenze. Abgewiesene Uploads bleiben gespeichert und werden beim aktuellen Abgleich übersprungen, damit andere Ergebnisse weiterkommen. Ein späterer Abgleich versucht sie erneut. Nur tatsächliche Prüfantworten setzen Ergebnisse auf bestätigt oder abgelehnt.
4. Ein Abgleich lädt eine fehlende Online-Konfiguration erneut. Der bestehende Online-Ereignishandler verbindet dadurch auch ein offline gestartetes Spiel nach Wiederherstellung der Verbindung.
5. Eine Ranglisten-Anfrage erhält eine laufende Kennung. Antworten und Fehler älterer Anfragen können eine neuere Auswahl nicht überschreiben.

## Datenschutz und Erhaltung bestehender Daten

- Speicherschlüssel `emerald-hollows.save.v2`, Speicherversion, Prüfsummenalgorithmus und alte Migration bleiben erhalten.
- Keine Änderungen an Höhlen, Regeln, historischen Karten oder Rekordkompatibilität. Alle 40 aktuellen Kartenhashes wurden mit dem ursprünglichen Projekt verglichen und sind identisch.
- Tests decken bestehende Rekorde, Freischaltungen, Profile/Zugangsdaten, historische Offline-Warteschlangen, Sicherungsrotation und fortsetzbare Versuche ab.
- Korrupte JSON-Daten, falsche Prüfsummen und unbekannte Versionen überschreiben keine intakte Sicherung. Alte ungekapselte Spielstände bleiben lesbar.
- Bei Netzwerk-, Authentifizierungs- und vorübergehenden Serverfehlern bleiben Uploads wiederholbar. Auch nach HTTP-Verweigerung übersteht ein Beweis Warteschlangen-Kompaktierung und erneutes Laden.
- Die Browserprüfungen verwendeten getrennte Testprofile und lokale API-Antworten. Bestehende Browserprofile und öffentliche Ranglisten wurden nicht verändert.

## Automatisierte Prüfung

| Prüfung | Ergebnis |
|---|---|
| `npm test -- --reporter=dot` | 514 Tests in 20 Dateien bestanden, 0 Fehler |
| `npx tsc --noEmit` | Bestanden |
| `npm run build` | Bestanden, inklusive Offline-Cache; bestehende Vite-Warnung zur Bundle-Größe über 1.800 kB |
| `npx tsx tools/verify-review-compatibility.ts` | 159 unveränderte aktuelle/historische JSON-Replays bestätigt, 897 serialisierte Server-Prüfschritte |
| Vergleich mit ursprünglichem Projekt | Alle 40 Kartenhashes identisch |
| `git diff --check` | Bestanden |

Die Regressionstests scheiterten zunächst am jeweiligen alten Fehler. Sie decken auch verzögerte Fehlerantworten, wiederholte Auswahl derselben Höhle, maximale Eingabelängen, beschädigte Sicherungen, Netzwerkabbrüche nach Upload und gleichzeitige Abgleich-Aufrufe ab. Der zusätzliche Review fand die fehlende Canvas-Tönung; Pixel- und Laufzeittests sichern die anschließende Korrektur ab.

## Browserprüfungen

Die Skripte laufen über Playwright CLI mit `run-code --filename=...`:

- `tools/browser-review-rendering.js`: Entwicklungsserver auf Port 4191. Erfolgreiche Replays der Höhlen 06, 09, 21 und 36 mit echtem WebGL sowie erzwungenem Canvas. Weiße und goldene Käfer sowie Fallenwarnungen durchlaufen den Renderer. Vorhandene Testrekorde bleiben gleich; keine JavaScript-Ausnahmen.
- `tools/browser-review-online.js`: Produktions-Vorschau auf Port 4192. Offline-Neustart mit Service Worker, automatische Wiederverbindung, unveränderte Übertragung eines gespeicherten Beweises, Erhaltung von Profil und Rekorden, identischer Zustand nach Pause/Neuladen und Ranglisten-Antworten in vertauschter Reihenfolge. Keine JavaScript-Ausnahmen, kein öffentlicher API-Zugriff.

## Kontrollierte Speicher-Messung

Höhle 36 im Übungsmodus, gleicher Prozess, Speicher als In-Memory-Map. Die Messung schließt Browser-Speicher-I/O aus und dient keinem zeitabhängigen Test-Schwellwert.

| Versuchslänge | Bisherige Rotation | Neue Rotation |
|---|---|---|
| 140 Sekunden | 69–76 ms | 0,135–0,163 ms |
| 5 Minuten | 144–162 ms | 0,246–0,294 ms |
| 25 Minuten | 748–1.013 ms | 1,14–2,14 ms |

Serialisieren und Prüfsummen wachsen weiter mit der Datenmenge; die erneute Simulation entfällt.

## Grenzen und Veröffentlichung

Dies sind automatisierte Desktop-Browser- und lokale Worker-Prüfungen. Sie ersetzen keine menschliche Spielgefühl-/Geräteprüfung oder Prüfung gegen eine echte D1-Datenbank. Für eine spätere Veröffentlichung zuerst den Worker mit der größeren Upload-Grenze bereitstellen, anschließend den Web-Build. Datenbankmigrationen und Rekord-Resets sind für diese Korrekturen nicht erforderlich.
