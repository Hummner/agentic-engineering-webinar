# Mitternachts-Batterie 🎆

Ein Sylvester-Quiz mit zwölf Lunten: Jede richtig beantwortete Frage zündet eine Stufe, falsche
Antworten erzeugen einen Blindgänger. Wer alle zwölf Stufen schafft, löst das große Mitternachts-Finale aus.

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
- Es gibt drei Aufgabentypen: Multiple-Choice, Texteingabe und zwei Geschicklichkeitsstufen
  (Raketen-Reihenfolge und Funken-Schnelligkeit).
- Eine falsche Antwort lässt die Stufe offen und zeigt einen Hinweis; die Lösung wird nicht verraten.
- Der Fortschritt wird im `localStorage` des Browsers gespeichert.
- „Neu starten“ löscht den Fortschritt nach einer Bestätigung; Sound- und Zeitlimit-Einstellungen bleiben.
- Der Fortschritt bleibt bis zum manuellen Reset erhalten; es gibt keinen automatischen Saison-Reset.
- Nach Stufe 12 startet das Canvas-Finale mit „Frohes Neues Jahr!“; es lässt sich überspringen und erneut ansehen.
- Der „Ohne Zeitlimit“-Schalter im Header entfernt die Timer der Geschicklichkeitsstufen.

## Datums-Logik

`COUNTDOWN_ENABLED` in `js/config.js`:

- **`false` (aktueller Stand):** jederzeit spielbar; das Demo-Badge ist sichtbar.
- **`true`:** nur am **31.12. und 1.1.** nach lokaler Gerätezeit spielbar; außerhalb ist die Batterie
  verriegelt. Abgeschlossene Spiele können das Finale weiterhin erneut ansehen.

Nach dem Epic-2-Review wird der Wert in einem eigenen Commit auf `true` gesetzt.

## Stand

**Epic 1 – Batterie & Quiz-Kern:** zwölf Stufen, sequenzielle Freischaltung, Multiple-Choice-Fragen,
Belohnungstoast, Persistenz, Reset und Start-Screen.

**Epic 2 – Datums-Logik, Mini-Games & Finale:** `COUNTDOWN_ENABLED` + Datums-Gate, zwei Texteingabe- und
zwei Geschicklichkeitsstufen, großes Canvas-Finale, synthetisierte Soundeffekte, persistierte
Sound-/Zeitlimit-Einstellungen sowie Accessibility- und Design-Politur.

**Epic 3 (optional):** Profile/Familien-Modus — nicht Teil dieser Spec.

## Struktur

```
project-sylvester/
├── index.html
├── css/styles.css
├── js/config.js       # COUNTDOWN_ENABLED, Konstanten
├── js/data.js         # 12 Stufen
├── js/dategate.js     # 31.12./1.1.-Fenster
├── js/storage.js      # Fortschritt + Einstellungen
├── js/game.js         # Zustand und Freischaltung
├── js/audio.js        # synthetisierte Web-Audio-Effekte
├── js/fireworks.js    # Canvas-Finale
├── js/minigames.js    # text-/speedclick-Logik
├── js/ui.js           # Rendering, Dialoge, Finale
├── server.js
├── specs/             # gehärtete Specs aus /grilling
└── docs/adr/          # Architektur-Entscheidungen
```
