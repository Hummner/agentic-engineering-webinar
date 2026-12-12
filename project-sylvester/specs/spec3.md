# Spec 3 – Sylvester-Feuerwerk-Batterie: Abschluss & Umsetzungsgrundlage

## Meta

- **Nummer:** 3
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet; Frontier leer
- **Quelle:** [`spec2.md`](spec2.md)
- **Projektordner:** `project-sylvester/`

## Ausgangslage

Spec 1 und Spec 2 haben die Wurzel- und die projektspezifischen Entscheidungen festgehalten. In dieser
letzten Runde wurden Einstieg/Titel, Hinweis-Verhalten, das Verhalten nach dem Datumsfenster und der
Fortschritt über Jahre geklärt. Damit ist der Design-Baum vollständig; diese Spec konsolidiert alle
Entscheidungen und dient als Umsetzungsgrundlage für `/implement-spec`.

## Design-Tree dieser Runde

### Q14 – Einstieg & Anzeigename

**Frage:** Start-Screen oder direkt die Batterie? Welcher Anzeigename?

**Empfehlung:** Kurzer Start-Screen (Titel, ein Satz Erklärung, „Los geht's“), Anzeigename
**„Mitternachts-Batterie“** mit Untertitel „12 Lunten bis zum großen Feuerwerk“; der Plan-/Spec-Titel
bleibt „Sylvester-Feuerwerk-Batterie“.

**Antwort des Nutzers:** **Ja.**

### Q15 – Hinweis-Verhalten

**Frage:** Wann erscheint bei falscher Antwort ein Hinweis?

**Empfehlung:** **A)** Sofort ein freundlicher Hinweis, der in die richtige Richtung lenkt, aber die
Lösung nicht verrät.

**Antwort des Nutzers:** **A.**

### Q16 – Verhalten nach dem Datumsfenster

**Frage:** Was passiert mit einem abgeschlossenen Spiel, wenn `COUNTDOWN_ENABLED = true` ist und das
Fenster 31.12./1.1. vorbei ist?

**Empfehlung:** **B)** Fürs Weiterspielen verriegelt, aber wer das Spiel abgeschlossen hat, kann das
Finale weiterhin erneut ansehen (ohne Stages freizuschalten).

**Antwort des Nutzers:** **B.**

### Q17 – Fortschritt über Jahre

**Frage:** Bleibt der Fortschritt dauerhaft gespeichert oder startet er in einer neuen Saison automatisch
neu?

**Empfehlung:** **A)** Er bleibt gespeichert, bis man „Neu starten“ drückt — einfach, vorhersehbar,
Plan-konform.

**Antwort des Nutzers:** **A.**

## Beschlüsse dieser Runde

1. **Einstieg:** Start-Screen mit Titel „Mitternachts-Batterie“, Untertitel „12 Lunten bis zum großen
   Feuerwerk“, einem Satz Mechanik-Erklärung und „Los geht's“. Bei vorhandenem Fortschritt heißt der
   Button „Weiterspielen“.
2. **Hinweise:** Bei falscher Antwort sofort ein freundlicher, richtungsweisender Hinweis; die Lösung
   wird nicht verraten.
3. **Nach dem Datumsfenster:** Bei `COUNTDOWN_ENABLED = true` und außerhalb von 31.12./1.1. bleibt das
   Spiel für Stages verriegelt; ein abgeschlossenes Spiel bietet zusätzlich „Finale erneut ansehen“.
4. **Fortschritt über Jahre:** Kein automatischer Saison-Reset; der Fortschritt bleibt bis zum manuellen
   „Neu starten“ erhalten.

## Gesamtbild (konsolidiert)

### 1. Ziel & Scope

Ein digitales Sylvester-Spiel: 12 Stufen einer Feuerwerks-Batterie, die der Reihe nach gezündet werden.
Jede Stufe stellt eine Aufgabe; eine richtige Antwort lässt den Funken zur nächsten Lunte springen, eine
falsche Antwort erzeugt einen Blindgänger. Die letzte Stufe löst das große Mitternachts-Finale aus.
Echte Nutzung auf einem Gerät (Laptop/PC), responsiv, offline nach dem Laden; kein Hosting, keine Konten,
keine geräteübergreifende Synchronisation.

**Umfang:** Epic 1 und Epic 2. Epic 3 (Profile/Familien-Modus) ist nicht Teil dieser Spec und wird erst
nach dem Epic-2-Review entschieden.

### 2. Stack & Betrieb

- **HTML/CSS/JS**, klassische Skripte, **keine ES-Module**, kein Build-Schritt.
- Daten in `js/data.js` (globales `STAGES`-Array), nicht über `fetch`/`json-server`.
- Start per Doppelklick auf `index.html` (`file://`).
- Zusätzlich `node server.js` als winziger Static-Server-Fallback (nur Node-Bordmittel, keine
  Extra-Pakete).
- **Kein `json-server` im Spielbetrieb.** `backend/db.json` bleibt für Epic 1/2 unverändert.
- Zielbrowser: aktuelle Chrome/Edge/Firefox/Safari; responsive ab ca. 360 px Breite.
- Sichtbare Texte Deutsch, Code und Bezeichner Englisch.

### 3. Dateien & Daten (Vorschlag)

```
project-sylvester/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── config.js        # COUNTDOWN_ENABLED, Konstanten
│   ├── data.js          # STAGES (12 Stufen)
│   ├── storage.js       # localStorage lesen/schreiben/validieren
│   ├── audio.js         # Web-Audio-Effekte
│   ├── game.js          # Zustand, Freischaltung, Antwortprüfung
│   ├── minigames.js     # text- und speedclick-Logik
│   ├── ui.js            # Rendering, Dialoge, Toasts
│   └── fireworks.js     # Canvas-Finale
├── server.js            # optionaler Static-Server-Fallback
├── specs/
├── docs/adr/
└── CHANGELOG.md
```

Datenmodell (Beispiele; exakte Feldnamen dürfen bei der Umsetzung präzisiert werden):

```js
const STAGES = [
  {
    stage: 1,
    type: "mc",
    fuseLabel: "Lunte 1",
    question: "…",
    options: ["…", "…", "…", "…"],
    correctIndex: 1,
    hint: "…",
    reward: "✨ Funke gezündet — Stufe 1 brennt!"
  },
  {
    stage: 5,
    type: "text",
    fuseLabel: "Lunte 5",
    question: "…",
    answers: ["Bleigießen", "Bleigiessen"],
    hint: "…",
    reward: "…"
  },
  {
    stage: 7,
    type: "speedclick",
    variant: "order",
    fuseLabel: "Lunte 7",
    targetCount: 6,
    timeLimitMs: 12000,
    hint: "…",
    reward: "…"
  },
  {
    stage: 11,
    type: "speedclick",
    variant: "rapid",
    fuseLabel: "Lunte 11",
    targetCount: 8,
    timeLimitMs: 10000,
    hint: "…",
    reward: "…"
  }
];
```

### 4. Spielzustand & Persistenz

- **Fortschritt:** `{ ignitedStages: number[], completed: boolean, version: 1 }`.
- **Einstellungen:** `{ sound: boolean, noTimeLimit: boolean }`.
- **Speicher-Keys:** `sylvester.progress.v1` und `sylvester.settings.v1` (endgültige Namen darf die
  Umsetzung festlegen).
- Beim Laden validieren; beschädigte Daten → sauberer Neustart mit freundlichem Hinweis.
- `localStorage` nicht verfügbar (z. B. Privatmodus) → In-Memory-Fallback mit Hinweis; Spiel bleibt
  bedienbar, Fortschritt geht beim Reload verloren.
- Nach jeder richtigen Antwort sofort speichern.
- **Aktuelle Stufe** = erste Stufe, die nicht in `ignitedStages` liegt; sind alle 12 gezündet, ist
  `completed = true`.
- **Reset** löscht nur den Fortschritt, nicht die Einstellungen.
- **Kein** automatischer Saison-Reset.

### 5. Stufen & Aufgabentypen

| Stufe | Typ | Rolle |
|---|---|---|
| 1–4 | `mc` | Einstieg |
| 5 | `text` | Texteingabe |
| 6 | `mc` | |
| 7 | `speedclick` (`order`) | Reihenfolge-Spiel |
| 8 | `mc` | |
| 9 | `text` | Texteingabe |
| 10 | `mc` | |
| 11 | `speedclick` (`rapid`) | Schnelligkeits-Spiel |
| 12 | `mc` | Finale-Stufe |

- **`mc`:** vier Optionen, genau eine richtig; Klick/Tap oder Tastatur; bei falsch sofortiger Hinweis,
  Retry möglich, Lösung wird nicht verraten.
- **`text`:** Eingabefeld + Absenden (Button/Enter); normalisierter Vergleich (Groß-/Kleinschreibung,
  Leerzeichen, Satzzeichen, Umlaute/ß tolerant); akzeptierte Varianten im Datensatz; bei falsch Hinweis,
  Retry.
- **`speedclick` `order`:** sechs Raketen in zufälliger Reihenfolge, aufsteigend anklicken, 12 s;
  ein falscher Klick beendet den Versuch (Blindgänger), Retry mischt neu.
- **`speedclick` `rapid`:** acht Funken an zufälligen Positionen, alle innerhalb von 10 s anklicken;
  nicht geschafft → Blindgänger, Retry.
- **Globaler Schalter „Ohne Zeitlimit“:** entfernt beide Timer; die Aufgaben bleiben vollständig lösbar.
- Stretch-Typen `sequence` und `memory` sind **nicht** Teil der Spec.

### 6. Datums-/Countdown-Logik

- `COUNTDOWN_ENABLED` liegt in `js/config.js`.
- Während Entwicklung und Review: **`false`** — jederzeit sequenziell spielbar; kleines
  „Demo-Modus“-Badge sichtbar.
- Nach dem Epic-2-Review: eigener Commit mit **`true`**.
- **Fenster:** 31.12. und 1.1. nach **lokaler Gerätezeit**, ganztägig.
- **Im Fenster:** rein sequenziell spielbar (keine Pro-Tag-Sperre; verpasste Stufen sind der Reihe nach
  nachholbar).
- **Außerhalb des Fensters:** alle Stufen verriegelt, Hinweis „Zu früh dran — das Sylvester-Feuerwerk
  startet erst am 31.12./1.1.!“. Ist das Spiel bereits abgeschlossen, zusätzlich „Finale erneut ansehen“
  (ohne Stages freizuschalten).
- Keine sichtbare Countdown-Uhr; keine Serverzeit.

### 7. Ablauf & Belohnungen

1. **Start-Screen:** „Mitternachts-Batterie“, Untertitel, ein Satz Erklärung, „Los geht's“ bzw.
   „Weiterspielen“; Zugang zum Reset.
2. **Batterie:** 12 vertikale Rohre, Stufe 1 unten, Stufe 12 oben; Finale-Rohr größer/golden.
3. **Bereite Stufe anklicken** → passender Aufgaben-Dialog.
4. **Richtig:** Stufe wird gezündet, ein Funke wandert zur nächsten Lunte, Belohnungstoast
   (Text + Emoji, ca. 2,5 s), nächste Stufe wird bereit; sofort speichern.
5. **Falsch:** „Blindgänger“-Meldung, Rauchwölkchen, sofortiger Hinweis, Stufe bleibt bereit, Retry.
6. **Stufe 12 richtig:** kurzer Belohnungsmoment (ca. 1,5 s), dann startet das große Finale sofort —
   unabhängig von der Uhrzeit.
7. **Nach dem Finale:** Overlay mit „Nochmal spielen“ und „Finale erneut ansehen“; dahinter die fertige
   Batterie.
8. **Reload:** Fortschritt wird wiederhergestellt; im fertigen Zustand erscheint die fertige Batterie mit
   „Finale erneut ansehen“ und Reset — das Finale startet nicht ungefragt erneut.
9. **Reset:** „Neu starten“ im Header mit Bestätigungsdialog; löscht den Fortschritt, behält
   Sound-/A11y-Einstellungen.
10. **Gezündete Stufen** sind nicht erneut spielbar; ein Klick kann höchstens „Bereits gezündet“ melden.

### 8. Design & UI

- Stilisierte, vertikale Batterie aus 12 Rohren auf nachtblauem Himmel mit dezenten Sternen.
- Farbwelt: Mitternachtsblau/Schwarz, warmes Gold/Amber, Feuerwerks-Akzente Rot/Blau/Grün.
- Alles mit CSS gezeichnet; **keine externen Bilder, Fonts oder Audiodateien**; Systemschriften.
- Zustände:
  - **verriegelt:** dunkel/entsättigt, Schloss-Icon, `aria-label` „verriegelt“;
  - **bereit:** glühende Lunte, pulsierender Funke, klarer Fokus;
  - **gezündet:** Glut/Rauch, Häkchen, `aria-label` „gezündet“.
- Header: Titel, Sound-Toggle, „Ohne Zeitlimit“-Toggle, „Neu starten“; bei `COUNTDOWN_ENABLED = false`
  zusätzlich das Demo-Badge.
- Dialoge konsistent, per Tastatur bedienbar, mit sichtbarem Fokus; Schließen per Escape/X möglich, ohne
  Strafe.
- Toast für Belohnungen; Rauch-/Blindgänger-Feedback.
- Responsive; ausreichende Touch-Ziele; Kontrast mindestens 4.5:1 für Fließtext.

### 9. Finale

- Canvas-Feuerwerk, ca. **20–25 s**, drei Phasen: startende Raketen → farbige Salven → gold-weißes
  Finale mit „Frohes Neues Jahr!“.
- Skip-Button „Weiter“ nach ca. 3 s; danach „Finale erneut ansehen“ und „Nochmal spielen“.
- `prefers-reduced-motion`: ruhigere, kürzere Version ohne hektisches Flackern.
- Partikelzahl gedeckelt; `requestAnimationFrame`; keine Layout-Sprünge.
- Finale-Text auch für Screenreader erreichbar (`aria-live` bzw. zugänglicher Text).

### 10. Sound

- Synthetisierte Web-Audio-Effekte, keine externen Audiodateien:
  - Öffnen einer Stufe: leises Zischen;
  - richtig: Funken-Knacken;
  - falsch: dumpfer Plopp/Rauch;
  - Finale: Böller/Knacken.
- Mute-Toggle im Header; Einstellung persistiert; Standard **an**.
- AudioContext erst nach einer Nutzergeste starten/resumen (kein Autoplay-Problem).

### 11. Barrierefreiheit

- WCAG 2.1 AA, workshop-gerecht.
- Stufen und Antworten per Tastatur bedienbar (Tab/Enter/Space), sichtbarer Fokus.
- Zustände nicht nur über Farbe (Icon/`aria-label`).
- Richtig/falsch- und Finale-Rückmeldung über `aria-live`.
- Jede Eingabe hat ein `<label>`; Dialoge verwalten den Fokus und geben ihn beim Schließen zurück.
- Kontrast 4.5:1 für Fließtext; Touch-Ziele ausreichend groß.
- Speedclick: erreichbare, faire Zeit; globaler „Ohne Zeitlimit“-Schalter; Tastaturbedienung.
- `prefers-reduced-motion` für Lunte, Funken und Finale.

### 12. Inhalte

- 12 deutsche Fragen, familienfreundlich, Zielgruppe ca. **8–12 Jahre**, gemischte Schwierigkeit, kein
  obskures Trivia.
- Themen: Sylvester-Bräuche, Feuerwerk, Traditionen weltweit, Neujahrsvorsätze, Countdown,
  Glücksbringer.
- Pro `mc` vier plausible Optionen, genau eine richtig; pro `text` akzeptierte Varianten.
- Jede Stufe hat einen kurzen Hinweis und eine kurze Belohnung (Text + Emoji).
- Falsche Antworten verraten die Lösung nicht.
- Der Agent schreibt die Inhalte; der Nutzer reviewt sie nach Epic 1 (und die neuen Typen nach Epic 2).
- Persönliche/Familien-Fragen nur, wenn der Nutzer sie liefert.

### 13. Epic-Zuschnitt

- **Epic 1 — Batterie & Quiz-Kern:** 12-Stufen-Batterie (vertikal, Finale-Stufe hervorgehoben), Zustände,
  sequenzielle Freischaltung, `mc`-Fragen (Epic 1 vorläufig für alle 12 Stufen), Richtig/Blindgänger-Logik,
  Belohnungstoast, einfache `localStorage`-Persistenz, Reset, Start-Screen, Grunddesign. Am Ende von
  Stufe 12 zunächst ein einfacher Abschlusszustand (noch ohne großes Finale).
- **Epic 2 — Datums-Logik, Mini-Games & Finale:** `COUNTDOWN_ENABLED` + Datums-Logik, Umstellung der
  Stufen 5/9 auf `text` und 7/11 auf `speedclick`, robuste Persistenz (Validierung, Fallbacks), großes
  Canvas-Finale, Sound, Accessibility-Durchgang, Design-Politur. Nach dem Review: eigener Commit mit
  `COUNTDOWN_ENABLED = true`.
- **Epic 3 (optional):** Profile/Familien-Modus — nicht Teil dieser Spec; Entscheidung nach dem
  Epic-2-Review.

## Akzeptanzkriterien

### Kern & Freischaltung

- [ ] Beim ersten Laden ist nur Stufe 1 bereit; Stufen 2–12 sind verriegelt und nicht anklickbar.
- [ ] Klick auf eine bereite Stufe öffnet den passenden Aufgaben-Dialog.
- [ ] Falsche Antwort/Blindgänger: Stufe bleibt bereit, Hinweis erscheint, nächste Stufe bleibt
      verriegelt, Lösung wird nicht verraten.
- [ ] Richtige Antwort: Stufe wird gezündet, Funke wandert zur nächsten Lunte, Belohnung erscheint,
      nächste Stufe wird bereit.
- [ ] Man kann sich lückenlos von Stufe 1 bis 12 durcharbeiten.
- [ ] Stufe 12 löst das große Mitternachts-Finale aus (Canvas, „Frohes Neues Jahr!“).
- [ ] Nach Reload bleibt der Fortschritt korrekt; im fertigen Zustand gibt es „Finale erneut ansehen“ und
      Reset, ohne ungefragten Finale-Start.
- [ ] „Neu starten“ setzt den Fortschritt sauber zurück und behält die Einstellungen.

### Datums-Logik

- [ ] `COUNTDOWN_ENABLED = false`: jederzeit sequenziell spielbar; Demo-Badge sichtbar.
- [ ] `COUNTDOWN_ENABLED = true`, 31.12. oder 1.1. (lokale Gerätezeit): ganztägig sequenziell spielbar.
- [ ] `COUNTDOWN_ENABLED = true`, außerhalb des Fensters: alle Stufen verriegelt mit Hinweis; bei
      abgeschlossenem Spiel zusätzlich „Finale erneut ansehen“.
- [ ] Keine sichtbare Countdown-Uhr und keine Pro-Tag-Sperre.

### Aufgabentypen

- [ ] 8× `mc`, 2× `text` (Stufen 5, 9), 2× `speedclick` (Stufen 7, 11) sind korrekt umgesetzt.
- [ ] `text`: normalisierter Vergleich inkl. akzeptierter Varianten; Hinweis und Retry bei falsch.
- [ ] `speedclick` `order`: 6 Raketen, 12 s, aufsteigende Reihenfolge; falscher Klick beendet den
      Versuch; Retry mischt neu.
- [ ] `speedclick` `rapid`: 8 Funken, 10 s, alle rechtzeitig angeklickt; sonst Retry.
- [ ] „Ohne Zeitlimit“ entfernt beide Timer, bleibt nach Reload erhalten und ist per Tastatur bedienbar.

### Design & Barrierefreiheit

- [ ] Stilisierte 12-Rohr-Batterie, Stufe 1 unten, Stufe 12 oben, Finale-Rohr hervorgehoben; Zustände
      verriegelt/bereit/gezündet sind klar und nicht nur über Farbe unterscheidbar.
- [ ] Start-Screen mit Titel „Mitternachts-Batterie“, Untertitel, Erklärung und „Los geht's“ bzw.
      „Weiterspielen“.
- [ ] Responsive ab ca. 360 px; ausreichende Touch-Ziele; Kontrast 4.5:1.
- [ ] Tastaturbedienung, sichtbarer Fokus, `aria-live`-Rückmeldungen, Labels; `prefers-reduced-motion`
      wird respektiert.
- [ ] Finale: drei Phasen, ca. 20–25 s, „Frohes Neues Jahr!“, Skip nach ca. 3 s, Replay, ruhigere
      Reduced-Motion-Version.
- [ ] Sound: Zischen/Knacken/Plopp/Böller, Mute-Toggle, Standard an, Einstellung persistiert.

### Betrieb

- [ ] Doppelklick auf `index.html` funktioniert in aktuellen Chrome/Edge (und möglichst Firefox/Safari).
- [ ] `node server.js` dient als Fallback, falls ein Browser `file://` einschränkt.
- [ ] Kein `json-server` im Spielbetrieb; keine externen Assets; offline nach dem Laden spielbar.

## Offene Umsetzungsdetails (Agent entscheidet während `/implement-spec`)

Diese Punkte sind bewusst **nicht** vom Nutzer zu entscheiden; der Agent legt sie nach der Faustregel
„sicher, skalierbar, wartbar vor schnell“ fest und dokumentiert größere Entscheidungen als ADR:

- endgültige Dateinamen und Schnittstellen der klassischen Skripte;
- exaktes `localStorage`-Schema und Validierungsdetails;
- Mischen der `mc`-Optionen (Empfehlung: pro Versuch mischen, korrekte Antwort mitführen);
- Details der Text-Normalisierung (Umlaute, ß, Satzzeichen, mehrere Antworten);
- Partikelzahl, Timing und Performance des Canvas-Finales;
- Implementierung des `server.js`-Fallbacks;
- Fehlerbehandlung bei nicht verfügbarem/beschädigtem `localStorage`;
- genaue Hinweis-/Belohnungstexte und die 12 Fragen (Inhalte reviewt der Nutzer);
- Fokus-Management und Schließen der Dialoge;
- Favicon, Seitentitel, Meta-Angaben;
- Verzicht auf eine zusätzliche Fortschrittszahl (die Batterie zeigt den Fortschritt);
- manuelle Verifikation; keine automatisierten Tests für die HTML/CSS/JS-Variante erforderlich.

## Frontier

**Leer.** Alle Zweige des Design-Baums sind besucht:

- Wurzel: Projekt, Stack, Umfang, Nutzung (Spec 1).
- Projekt: Stufen/Typen, Inhalte, Betrieb, Datum, Design, Finale, Sound, Ablauf, Speedclick (Spec 2).
- Abschluss: Einstieg/Titel, Hinweise, Datumsfenster, Jahres-Fortschritt (Spec 3).

Es bleiben keine offenen Nutzerentscheidungen. Die Umsetzung kann mit `/implement-spec` starten, sobald
der Nutzer das gemeinsame Verständnis bestätigt hat.

## Änderungsprotokoll

| Spec | Inhalt | Status |
|---|---|---|
| `spec1.md` | Runde 1: Projekt, Stack, Umfang, Nutzungsziel | Antworten eingearbeitet |
| `spec2.md` | Runde 2: Stufen, Inhalte, Betrieb, Datum, Design, Finale, Sound, A11y | Antworten eingearbeitet |
| `spec3.md` | Runde 3: Einstieg/Titel, Hinweise, Datumsfenster, Jahres-Fortschritt; Gesamtbild & Akzeptanzkriterien | Antworten eingearbeitet; Frontier leer |
