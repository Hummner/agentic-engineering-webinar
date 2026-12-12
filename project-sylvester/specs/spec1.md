# Spec 1 – Sylvester-Feuerwerk-Batterie: Grundentscheidungen

## Meta

- **Nummer:** 1
- **Erstellt:** 2026-12-12
- **Status:** Antworten eingearbeitet
- **Quelle:** [`projektbeschreibung/sylvester-plan.md`](../../projektbeschreibung/sylvester-plan.md)
- **Projektordner:** `project-sylvester/`

## Ausgangslage

Ausgangspunkt ist der rohe Workshop-Plan `sylvester-plan.md`: eine mehrstufige Feuerwerks-Batterie,
bei der jede richtig beantwortete Frage den Funken zur nächsten Lunte springen lässt, falsche Antworten
einen Blindgänger auslösen und die letzte Stufe das große Mitternachts-Finale zündet.

Geprüfte Umgebung zu Beginn der Runde:

- Node `v24.11.0`, npm `11.6.1`, Git `2.51.2` (Windows 11, Git Bash).
- Sandbox aktiv; Schreibzugriff nur im Projektordner.
- `main` war sauber; es existierte noch kein `project-<name>/`-Ordner.
- `json-server` ist noch **nicht** installiert (`node_modules` fehlt, `npm install` steht aus).

Ziel dieser Runde war, die Wurzelentscheidungen zu klären, bevor der projektspezifische Design-Baum
aufgespannt wird.

## Design-Tree dieser Runde

### Q1 – Projektwahl

**Frage:** Welchen der drei Pläne wollen wir härten — Adventskalender-Quiz, Sylvester-Feuerwerk-Batterie
oder tres?

**Empfehlung:** Sylvester — thematisch gut getimt (19 Tage bis 31.12.), gut beherrschbarer Epic-Zuschnitt,
visuell starkes Finale. tres nur bei bewusst größerer technischer Tiefe und Zeit für ein drittes Epic.

**Antwort des Nutzers:** **Sylvester.**

### Q2 – Stack & Erfahrungsstand

**Frage:** Mit welchem Stack soll gebaut werden — HTML/CSS/JS + `json-server`, Vite + TypeScript,
Angular oder Python/Django?

**Empfehlung:** **A) HTML/CSS/JS + `json-server`** — kein Build-Schritt, risikoärmster Weg im Workshop,
`json-server` ist bereits als Dev-Dependency vorgesehen.

**Antwort des Nutzers:** **A) HTML/CSS/JS + `json-server`.**

### Q3 – Umfang & Zeit

**Frage:** Reicht der Zuschnitt „Epic 1 + 2 jetzt härten und bauen, Epic 3 erst nach dem Review und nur
falls Zeit bleibt“?

**Empfehlung:** Ja — zwei Epics sind im Workshop realistisch (2–3 h); Epic 3 (Profile/Familien-Modus)
ist ein eigener Planungs- und Bauzyklus.

**Antwort des Nutzers:** **Ja.**

### Q4 – Nutzungsziel

**Frage:** Soll das Ergebnis real genutzt werden (z. B. an Sylvester auf einem Tablet/Laptop der Familie,
responsiv, nach dem Laden offline spielbar) oder nur als Workshop-Demo dienen?

**Empfehlung:** Ja, echte Nutzung auf einem Gerät: responsive, solide `localStorage`-Persistenz, keine
Server-Abhängigkeit im Spielbetrieb, kein Hosting/Konten/geräteübergreifende Synchronisation.

**Antwort des Nutzers:** **Ja** — echte Nutzung auf einem Gerät, responsiv, offline nach dem Laden;
kein Hosting, keine Konten, keine geräteübergreifende Synchronisation.

## Beschlüsse

1. **Projekt:** Sylvester-Feuerwerk-Batterie.
2. **Stack:** HTML/CSS/JS. `json-server` bleibt als optionale Datenquelle im Blick; die konkrete
   Datenquelle und Betriebsart (z. B. `file://`, lokaler Static-Server oder `json-server`) wird in
   Runde 2 entschieden.
3. **Umfang:** Epic 1 (Batterie & Quiz-Kern) und Epic 2 (Datums-Logik, Mini-Games, Finale). Epic 3
   (Profile/Familien-Modus) ist **nicht** Teil der aktuellen Spec; Entscheidung erst nach dem
   Epic-2-Review.
4. **Nutzung:** Echte Nutzung auf einem Gerät, responsive, offline nach dem Laden, ohne Hosting,
   Konten oder geräteübergreifende Synchronisation.
5. **Sprache:** Sichtbare Texte Deutsch, Code und Bezeichner Englisch.

## Frontier / Nächste Runde

Die folgenden Entscheidungen hängen an den Beschlüssen dieser Runde und werden in Runde 2 gestellt:

- **Stufenanzahl und Aufgabentypen:** 12 Stufen? Verteilung von `mc`, `text`, `speedclick`; Stretch-Typen
  `sequence`/`memory` ja oder nein?
- **Inhalte:** Wer schreibt die Fragen, Zielgruppe/Altersspanne, Umgang mit falschen Antworten und
  Hinweisen.
- **Betriebsmodus und Datenquelle:** `file://` (Doppelklick) vs. lokaler Static-Server vs. `json-server`;
  Zielgerät an Sylvester.
- **Datums-Toggle:** Default, Umschalten für den echten Sylvester-Betrieb, Zeitzone, Verhalten außerhalb
  des Fensters 31.12./1.1.
- **Design:** Batterie/Lunten, Darstellung der Zustände, Farbwelt, Vorbilder/Referenzen.
- **Finale:** Umfang, Dauer, Phasen, Skip-Möglichkeit, `prefers-reduced-motion`.
- **Sound:** ja/nein, welche Ereignisse, Default, Mute, synthetisch vs. Audiodateien.
- **Belohnung und Ablauf:** Anzeige der kleinen Belohnung, Verhalten nach dem Finale, Reload-Verhalten,
  Reset.
- **Speedclick und Barrierefreiheit:** konkrete Mechanik der Geschicklichkeitsstufen und zugängliche
  Alternative.

## Änderungsprotokoll

| Spec | Inhalt | Status |
|---|---|---|
| `spec1.md` | Runde 1: Projekt, Stack, Umfang, Nutzungsziel | Antworten eingearbeitet |
| `spec2.md` | Runde 2: Stufen, Inhalte, Betrieb, Datum, Design, Finale, Sound, A11y | ausstehend |
