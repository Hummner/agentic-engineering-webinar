# 0003 - Datums-Gate und persistierte Einstellungen

## Status
Akzeptiert

## Kontext
Die Spec verlangt eine zentrale `COUNTDOWN_ENABLED`-Weiche: Im Workshop/Test ist das Spiel jederzeit
spielbar; im echten Sylvester-Betrieb nur am 31.12. und 1.1. nach lokaler Gerätezeit. Zusätzlich müssen
Sound- und Zeitlimit-Einstellungen den Reload überleben, ohne den Fortschritt zu beeinflussen.

## Entscheidung
`js/dategate.js` kapselt die Fensterprüfung (`isInWindow`, `isPlayable`, `isLocked`) und wird von
`Game.getStageState` verwendet. Ist das Gate gesperrt, ist keine Stufe „ready“; `ignite` schlägt fehl.
Einstellungen liegen getrennt vom Fortschritt unter `sylvester.settings.v1` (`sound`, `noTimeLimit`),
werden in `storage.js` validiert und beim Reset nicht gelöscht. `COUNTDOWN_ENABLED` bleibt im Repo
während Entwicklung und Review `false` und wird nach dem Epic-2-Review in einem eigenen Commit auf
`true` gesetzt.

## Konsequenzen
- **Positiv:** Die Datumslogik ist an einer Stelle testbar; die Batterie bleibt ohne Umbau im
  Demo-Modus spielbar.
- **Positiv:** Einstellungen überleben Reload und Reset, ohne den Fortschritt zu verändern.
- **Negativ:** Bei gesperrtem Gate ist keine Stufe spielbar; fertige Spiele können nur das Finale erneut
  ansehen (bewusste Spec-Entscheidung).
- **Negativ:** Die Gerätezeit ist die einzige Quelle; eine falsch gestellte Uhr verschiebt das Fenster.
