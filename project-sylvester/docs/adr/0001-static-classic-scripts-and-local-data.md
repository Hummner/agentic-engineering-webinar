# 0001 - Statische klassische Skripte statt Build/json-server

## Status
Akzeptiert

## Kontext
Die Spec verlangt HTML/CSS/JS ohne Build-Schritt, eine Trennung von Daten und UI, Betrieb per
Doppelklick auf `index.html` und ein Spiel, das nach dem Laden offline funktioniert. `json-server` wäre
eine mögliche Datenquelle, benötigt aber ein laufendes Terminal und einen Server. ES-Module würden bei
`file://` an der Modul-Ladepolitik der Browser scheitern.

## Entscheidung
Die App besteht aus klassischen Skripten (`config.js`, `data.js`, `storage.js`, `game.js`, `ui.js`), die
per `<script src="...">` in fester Reihenfolge geladen werden. Die Stufendaten liegen als globales
`STAGES`-Array in `js/data.js`. Ein optionaler `node server.js` dient ausschließlich als Static-Server-
Fallback für Browser, die `file://` einschränken. `json-server` wird im Spielbetrieb nicht verwendet.

## Konsequenzen
- **Positiv:** Das Spiel läuft per Doppelklick und offline, ohne Build und ohne Server-Abhängigkeit.
- **Positiv:** Daten und UI bleiben getrennt; Epic 2 kann weitere Aufgabentypen ergänzen.
- **Negativ:** Keine ES-Module/Imports; globale Namen müssen diszipliniert bleiben.
- **Negativ:** Inhaltsänderungen erfordern eine Änderung an `data.js` statt eines REST-Backends.
- **Negativ:** Ein späterer Profil-/Familien-Modus (Epic 3) bräuchte zusätzlich ein Backend.
