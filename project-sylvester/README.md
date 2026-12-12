# Mitternachts-Batterie 🎆

Ein Sylvester-Quiz mit zwölf Lunten: Jede richtig beantwortete Frage zündet eine Stufe, falsche
Antworten erzeugen einen Blindgänger. Wer alle zwölf Stufen schafft, bringt die Batterie zum Leuchten.

## Starten

- **Einfachster Weg:** `index.html` im Browser öffnen (Doppelklick; Chrome oder Edge empfohlen).
- **Fallback**, falls der Browser `file://` einschränkt:

  ```bash
  cd project-sylvester
  node server.js
  ```

  Danach `http://localhost:8080` öffnen.

Es werden keine externen Assets geladen; nach dem Laden läuft das Spiel offline. `json-server` wird
für dieses Spiel nicht benötigt.

## Spielen

- Nur die jeweils nächste Stufe ist anklickbar.
- Eine falsche Antwort lässt die Stufe offen und zeigt einen Hinweis; die Lösung wird nicht verraten.
- Der Fortschritt wird im `localStorage` des Browsers gespeichert.
- „Neu starten“ löscht den Fortschritt nach einer Bestätigung.
- Der Fortschritt bleibt bis zum manuellen Reset erhalten; es gibt keinen automatischen Saison-Reset.

## Stand

**Epic 1 – Batterie & Quiz-Kern:** zwölf Stufen, sequenzielle Freischaltung, Multiple-Choice-Fragen,
Belohnungstoast, Persistenz, Reset und Start-Screen.

**Epic 2 (folgt):** Datums-Logik, Text- und Speedclick-Aufgaben, großes Canvas-Finale, Sound,
Accessibility- und Design-Politur.

## Struktur

```
project-sylvester/
├── index.html
├── css/styles.css
├── js/config.js
├── js/data.js
├── js/storage.js
├── js/game.js
├── js/ui.js
├── server.js
├── specs/            # gehärtete Specs aus /grilling
└── docs/adr/         # Architektur-Entscheidungen
```
