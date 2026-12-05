# Kapitel IX Implementation Plan

> Umsetzung inline mit executing-plans, TDD und abschließender unabhängiger Prüfung.

**Goal:** Level 81–90 mit festen Steinriegelbahnen, Zeitreplays und individuellen Umgehungsprüfungen spielbar machen.
**Architecture:** Eigenes Modul core/sliders.ts, eigene Kapiteldateien und Prüftools. Gemeinsame Engine erhält nur kleine optionale Hooks; alte Kartendefinitionen und Regeln bleiben unverändert. Zauberwände aus dem parallel entstehenden Kapitel VIII werden übernommen, nicht doppelt implementiert.
**Tech Stack:** TypeScript, Phaser, Vitest, vorhandener deterministischer Replay-Solver.
**Spec:** ../../KAPITEL-9-ENTWURF-81-90.md

## Global Constraints
- Schienen haben zwei waagerechte Endlagen; gesamter Fahrweg blockiert bei Belegung, keine Quetschung oder Mitnahme.
- Keine versteckten Pflichtflags. Alternative erfolgreiche Wege sind erlaubt und werden im Hinweis korrekt beschrieben.
- Alte Kartenhashes und Offline-Replays bleiben gültig.
- Arbeit in isoliertem Snapshot des aktuellen uncommitteten Spielstands; Integration ausschließlich eigener Änderungen, kein Überschreiben paralleler Kapitel.
- Automatische Zeiten getrennt von noch ausstehender menschlicher Abnahme.

## Review Focus
- Zwischenfelder, abgelegte Schlüssel und Gegenstände unterbrechen Schaltungen atomar.
- Speichern/Fortsetzen und gehaltene Eingabe erzeugen keine zusätzliche Schaltung.
- Schaltungen verändern Gegner- und Fallbewegungen innerhalb der bisherigen Taktreihenfolge.
- Zusätzliche Beute, Grabtaste und frühe Endstellungen umgehen keine behauptete Pflicht.
- Kapitelnummern und UI bleiben bei paralleler Erweiterung korrekt.

## Aufgaben
- [x] 1. Riegeltests zuerst: freie Fahrt, alle Blocker, Auflage, mehrere Hebel, Hash/Regelversion, Validierung. Modul implementieren und gezielt prüfen.
- [x] 2. 81–86 und 88–89 als unterschiedliche handgebaute Geometrien mit Lösungen und Alternativen bauen; positive Tests zuerst anlegen.
- [x] 3. Gemeinsame Zauberwandschnittstelle aus Kapitel VIII übernehmen; 87 und 90 ergänzen und Gegenproben auf Produktion/vorzeitige Ausgangslage ausführen.
- [x] 4. Eigene Darstellung/Hilfe sowie Einbindung in Kampagne und Replayauswahl ergänzen.
- [x] 5. Alle Zeitreplays, Startphasen, Neustart/Fortsetzen, strukturellen Engstellen und Gegenversuche ausführen; Prüfbericht mit Messwerten schreiben.
- [x] 6. Nur eigene Änderungen in den aktuellen gemeinsamen Stand integrieren. Gesamttests, Build, Browser/Desktop/Touch prüfen und abschließend reviewen.

## Fortschritt und Entscheidungen
- Baseline: aktueller Stand bis 70 isoliert kopiert. Ein Snapshot-Commit dient nur als lokale Diffbasis und wird nicht in den gemeinsamen Branch gemergt.
- Die explizite Umsetzungsanweisung ist Freigabe zur Ausführung dieses Plans; keine erneute Freigabeschleife.
- Abschluss: gezielte Integration in den gemeinsamen Stand mit parallelen Kapiteln VI, VII, VIII und X; kein Merge des Snapshot-Commits. 21 gespeicherte Wege, 63 Zeitläufe, 42 Browserwiedergaben, 1.268 Gesamttests. Historische Erstfassungen von 85/89 bleiben erhalten. Detailkorrekturen und Grenzen der Abnahme: [Prüfbericht](../../PRUEFBERICHT-GEBROCHENE-WEGE-81-90.md).
