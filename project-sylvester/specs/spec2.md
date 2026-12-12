# Spec 2 – Sylvester-Feuerwerk-Batterie: Stufen, Inhalte, Betrieb, Design, Finale

## Meta

- **Nummer:** 2
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet
- **Quelle:** [`spec1.md`](spec1.md)
- **Projektordner:** `project-sylvester/`

## Ausgangslage

Spec 1 hat die Wurzelentscheidungen festgehalten: Projekt **Sylvester**, Stack **HTML/CSS/JS**
(`json-server` optional), Umfang **Epic 1 + 2**, echte Nutzung auf einem Gerät (responsiv, offline nach
dem Laden, ohne Hosting/Konten/Synchronisation).

Diese Runde härtet die projektspezifischen Entscheidungen: Stufen und Aufgabentypen, Inhalte,
Betriebsmodus/Datenquelle, Datums-Toggle, Design, Finale, Sound, Belohnungsablauf und Speedclick.

## Design-Tree dieser Runde

### Q5 – Stufenanzahl & Aufgabentypen

**Frage:** Wie viele Stufen, welche Verteilung der Pflicht-Typen, Stretch-Typen ja oder nein?

**Empfehlung:** 12 Stufen; Belegung 1–4 `mc`, 5 `text`, 6 `mc`, 7 `speedclick`, 8 `mc`, 9 `text`,
10 `mc`, 11 `speedclick`, 12 `mc` (Finale) — also 8× `mc`, 2× `text`, 2× `speedclick`. Stretch
(`sequence`, `memory`) entfällt; eine Bonus-Stufe wäre höchstens eine spätere Option nach dem Review.

**Antwort des Nutzers:** **Ja.**

### Q6 – Inhalte & Zielgruppe

**Frage:** Wer schreibt die Fragen, für welche Zielgruppe, wie werden Hinweise und falsche Antworten
behandelt?

**Empfehlung:** Der Agent schreibt 12 deutsche Fragen — familienfreundlich, ca. 8–12 Jahre, gemischte
Schwierigkeit, kein obskures Trivia. Pro `mc` vier plausible Optionen, pro `text` akzeptierte Varianten;
kurze Hinweise, falsche Antworten verraten die Lösung nicht. Der Nutzer reviewt nach Epic 1 und kann
Fragen ersetzen. Persönliche/Familien-Fragen nur, wenn der Nutzer sie liefert.

**Antwort des Nutzers:** **Ja** — Inhalte durch den Agenten, Zielgruppe ca. 8–12 Jahre, Review durch den
Nutzer.

### Q7 – Betriebsmodus, Gerät & Datenquelle

**Frage:** `file://` per Doppelklick, lokaler Static-Server, `json-server` oder Hosting?

**Empfehlung:** **A) Laptop/PC:** Doppelklick auf `index.html` (`file://`), Daten in `js/data.js`,
klassische Skripte, kein Server. Zusätzlich ein winziger `node server.js` als Fallback (kein Extra-Paket),
falls ein Browser `file://` einschränkt. Tablet/Handy würde statisches Hosting oder einen zweiten Server
bedeuten; `json-server` braucht ein Terminal und ist für den Familienabend unpraktisch.

**Antwort des Nutzers:** **A** — Laptop/PC per Doppelklick, `node server.js` nur als Fallback.

### Q8 – Datums-Toggle & Auslieferung

**Frage:** Wie wird `COUNTDOWN_ENABLED` während Entwicklung, Review und echtem Sylvester-Betrieb
gesetzt? Welche Zeitzone? Was passiert außerhalb des Fensters?

**Empfehlung:** In `js/config.js` während Entwicklung und Review **`false`** (Workshop-Demo am 12.12.
spielbar). Nach dem Epic-2-Review in einem eigenen Commit auf **`true`** — dann ist die Batterie am
**31.12. und 1.1. (lokale Gerätezeit) ganztägig** spielbar; außerhalb verriegelt mit dem Hinweis
„Zu früh dran — das Sylvester-Feuerwerk startet erst am 31.12./1.1.!“. Bei `false` zeigt die App ein
kleines „Demo-Modus“-Badge.

**Antwort des Nutzers:** **Ja.**

### Q9 – Design der Batterie/Lunten

**Frage:** Realistische oder stilisierte Batterie? Wie werden die Zustände dargestellt? Farbwelt?
Referenzen?

**Empfehlung:** Stilisierte, vertikale Batterie aus 12 Rohren auf nachtblauem Himmel mit dezenten
Sternen; Stufe 1 unten, Stufe 12 oben, Finale-Rohr größer und golden mit Stern. Farben:
Mitternachtsblau/Schwarz + warmes Gold/Amber + Feuerwerks-Akzente Rot/Blau/Grün. Alles mit CSS
gezeichnet, keine externen Bilder; Systemschriften für Offline-Betrieb. Zustände: **verriegelt** =
dunkel/entsättigt + Schloss-Icon; **bereit** = glühende Lunte + pulsierender Funke; **gezündet** =
Glut/Rauch + Häkchen.

**Antwort des Nutzers:** **Ja** — stilisierte Variante; keine Referenzen nötig.

### Q10 – Stärke des Finales

**Frage:** Wie opulent soll das Mitternachts-Finale werden?

**Empfehlung:** Canvas-Feuerwerk, ca. **20–25 s**, drei Phasen — startende Raketen, farbige Salven,
gold-weißes Finale mit „Frohes Neues Jahr!“. Nach 3 s ein „Weiter“-Button; danach „Finale erneut ansehen“
und „Nochmal spielen“. `prefers-reduced-motion` bekommt eine ruhigere, kürzere Version ohne hektisches
Flackern. Partikelzahl gedeckelt, damit es auch auf Tablets flüssig bleibt.

**Antwort des Nutzers:** **Ja.**

### Q11 – Sound

**Frage:** Sound ja/nein, welche Ereignisse, Default, Mute, synthetisch oder Audiodateien?

**Empfehlung:** Dezente, synthetisierte Web-Audio-Effekte (keine externen Audiodateien): Zischen beim
Öffnen, Funken-Knacken bei richtig, dumpfer Plopp/Rauch bei Blindgänger, Böller im Finale. Mute-Button im
Header, Einstellung wird gespeichert. Standardmäßig **an**; der Ton startet erst durch den ersten Klick,
also kein Autoplay-Problem.

**Antwort des Nutzers:** **Ja.**

### Q12 – Belohnung, Ablauf nach dem Finale & Reset

**Frage:** Wie wird die kleine Belohnung angezeigt, was passiert nach dem Finale und beim Reload, wo ist
der Reset?

**Empfehlung:** Bei richtig zündet die Stufe, ein Funke wandert zur nächsten Lunte, ein Toast zeigt
Belohnungstext + Emoji (~2,5 s), die nächste Stufe wird bereit. Bei falsch: „Blindgänger“, Rauchwölkchen,
Stufe bleibt bereit, kein Lösungsverrat. Nach Stufe 12 startet das Finale sofort (nach einem kurzen
Belohnungsmoment); danach Overlay mit „Nochmal spielen“ und „Finale erneut ansehen“. Nach Reload im
fertigen Zustand: fertige Batterie + Finale erneut ansehen + Reset. „Neu starten“ im Header mit
Bestätigungsdialog; löscht den Fortschritt, behält Sound-/A11y-Einstellungen.

**Antwort des Nutzers:** **Ja.**

### Q13 – Speedclick-Mechanik & Barrierefreiheit

**Frage:** Wie funktionieren die beiden Geschicklichkeitsstufen, und welche barrierefreie Alternative
gibt es?

**Empfehlung:** Stufe 7 = **Reihenfolge-Spiel** (6 Raketen gemischt, aufsteigend anklicken, 12 s);
Stufe 11 = **Schnelligkeits-Spiel** (8 Funken in 10 s anklicken). Globaler Schalter **„Ohne Zeitlimit“**
im Header (gespeichert) entfernt beide Timer; Tastaturbedienung (Tab/Enter/Space), sichtbarer Fokus,
`aria-live`-Rückmeldung, reduzierte Bewegung respektiert.

**Antwort des Nutzers:** **Ja.**

## Beschlüsse

1. **12 Stufen** mit folgender Belegung:

   | Stufe | Typ | Rolle |
   |---|---|---|
   | 1–4 | `mc` | Einstieg |
   | 5 | `text` | Texteingabe |
   | 6 | `mc` | |
   | 7 | `speedclick` | Reihenfolge-Spiel |
   | 8 | `mc` | |
   | 9 | `text` | Texteingabe |
   | 10 | `mc` | |
   | 11 | `speedclick` | Schnelligkeits-Spiel |
   | 12 | `mc` | Finale-Stufe |

2. **Inhalte:** Der Agent schreibt 12 deutsche, familienfreundliche Fragen für ca. 8–12 Jahre; gemischte
   Schwierigkeit, kein obskures Trivia; plausible Distraktoren, akzeptierte Textvarianten, kurze Hinweise;
   keine Lösungsverratselung bei falscher Antwort. Review durch den Nutzer nach Epic 1.
3. **Betrieb:** Statische Seite mit klassischen Skripten (keine ES-Module, kein Build), Daten in
   `js/data.js`; läuft per Doppelklick auf `index.html` (`file://`). Zusätzlich `node server.js` als
   Fallback. **Kein `json-server` im Spielbetrieb.**
4. **Datums-Toggle:** `js/config.js` → `COUNTDOWN_ENABLED = false` während Entwicklung/Review;
   nach dem Epic-2-Review eigener Commit mit `true`. Gültig am 31.12. und 1.1. nach lokaler Gerätezeit,
   ganztägig; außerhalb verriegelt mit Hinweis. „Demo-Modus“-Badge nur bei `false`.
5. **Design:** Stilisierte vertikale 12-Rohr-Batterie, nachtblauer Himmel, Gold/Amber + Feuerwerks-Akzente,
   CSS-gezeichnet, Systemschriften, klare Zustände (verriegelt/bereit/gezündet), Finale-Rohr hervorgehoben.
6. **Finale:** Canvas, ca. 20–25 s, drei Phasen, „Frohes Neues Jahr!“, Skip nach 3 s, Replay, reduzierte
   Bewegung, gedeckelte Partikelzahl.
7. **Sound:** Synthetisierte Web-Audio-Effekte für Öffnen, richtig, falsch und Finale; Mute-Toggle im
   Header, Einstellung persistiert; Standard an; keine externen Audiodateien.
8. **Ablauf:** Funke wandert zur nächsten Lunte, Toast-Belohnung (~2,5 s), nächste Stufe bereit;
   Blindgänger mit Rauch und Retry ohne Lösungsverrat; Finale sofort nach Stufe 12; danach
   „Nochmal spielen“/„Finale erneut ansehen“; Reload stellt den Zustand wieder her; Reset im Header mit
   Bestätigung, Einstellungen bleiben erhalten.
9. **Speedclick:** Stufe 7 Reihenfolge (6 Raketen, 12 s), Stufe 11 Schnelligkeit (8 Funken, 10 s);
   globaler „Ohne Zeitlimit“-Schalter, Tastatur, Fokus, `aria-live`, reduzierte Bewegung.
10. **Epic 3** (Profile/Familien-Modus) bleibt außerhalb dieser Spec; Entscheidung erst nach dem
    Epic-2-Review.

## Frontier / Nächste Runde

Noch zu klären, bevor die Frontier leer ist:

- **Einstieg & Titel:** kurzer Start-Screen mit Erklärung oder direkt die Batterie? Welcher Anzeigename?
- **Hinweis-Verhalten:** sofort ein freundlicher Hinweis, erst nach dem zweiten Fehlversuch oder gar
  kein Hinweis?
- **Verhalten nach dem Datumsfenster:** strikt verriegelt (Plan) oder dürfen fertige Spieler:innen das
  Finale auch nach dem 1.1. erneut ansehen?
- **Fortschritt über Jahre:** dauerhaft gespeichert bis zum manuellen Reset oder automatischer Neustart
  bei einer neuen Sylvester-Saison?

## Änderungsprotokoll

| Spec | Inhalt | Status |
|---|---|---|
| `spec1.md` | Runde 1: Projekt, Stack, Umfang, Nutzungsziel | Antworten eingearbeitet |
| `spec2.md` | Runde 2: Stufen, Inhalte, Betrieb, Datum, Design, Finale, Sound, A11y | Antworten eingearbeitet |
| `spec3.md` | Runde 3: Einstieg/Titel, Hinweise, Datumsfenster, Jahres-Fortschritt | ausstehend |
