# 0004 - Canvas-Finale und synthetisierter Sound ohne externe Assets

## Status
Akzeptiert

## Kontext
Das Finale soll ein stimmungsvolles, mehrphasiges Feuerwerk mit „Frohes Neues Jahr!“ sein, das nach dem
Lösen der letzten Stufe sofort erscheint — unabhängig von der Uhrzeit. Das Spiel muss per Doppelklick
und offline laufen und darf keine externen Bilder, Fonts oder Audiodateien nachladen. Die Performance
soll auch auf Tablets tragbar bleiben.

## Entscheidung
Das Finale wird mit einem `<canvas>` und `requestAnimationFrame` in `js/fireworks.js` gezeichnet
(Raketen, Partikel, drei Phasen, Partikel-Cap, Reduced-Motion-Variante). Der Sound wird in `js/audio.js`
mit der Web Audio API synthetisiert (Zischen, Funken, Plopp, Böller); es gibt keine Audiodateien. Der
Mute-Zustand liegt in den Einstellungen, der AudioContext wird erst nach einer Nutzergeste erzeugt bzw.
resumiert.

## Konsequenzen
- **Positiv:** Keine externen Assets; das Spiel bleibt offline und per Doppelklick lauffähig.
- **Positiv:** Finale und Sound lassen sich ohne Build und ohne Bibliotheken umsetzen.
- **Negativ:** Canvas-/Audio-Code ist mehr Aufwand als eine CSS-/Datei-Lösung und muss auf Performance
  und Reduced Motion geprüft werden.
- **Negativ:** Der Klang ist synthetisch und bewusst dezent; keine Musik oder aufwändigen Samples.
