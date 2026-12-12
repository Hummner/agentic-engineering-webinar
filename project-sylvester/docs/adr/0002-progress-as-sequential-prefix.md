# 0002 - Fortschritt als sequenzielles Präfix in localStorage

## Status
Akzeptiert

## Kontext
Die Freischaltung ist streng sequenziell: Stufe N+1 ist erst nach Stufe N erreichbar. Gespeicherte
Daten können veralten, beschädigt oder manipuliert sein. Es gibt keine Konten und keine
geräteübergreifende Synchronisation; der Fortschritt lebt im Browser.

## Entscheidung
Der Fortschritt wird als `{ ignitedStages, completed }` unter dem Key `sylvester.progress.v1` gespeichert.
Beim Laden werden nur ganzzahlige Stufen von 1 bis 12 übernommen, dedupliziert, sortiert und auf das
längste lückenlose Präfix ab Stufe 1 gekürzt. `completed` wird aus der Länge abgeleitet. Ist
`localStorage` nicht verfügbar, läuft das Spiel mit einem In-Memory-Fallback weiter und zeigt einen
Hinweis.

## Konsequenzen
- **Positiv:** Beschädigte Daten können keine ungültigen Sprünge freischalten.
- **Positiv:** Die Zustandsregeln bleiben klein, nachvollziehbar und leicht prüfbar.
- **Negativ:** Ein bewusst manipuliertes `localStorage` kann weiterhin Fortschritt vortäuschen — es gibt
  bewusst keinen Sicherheitsanspruch.
- **Negativ:** Kein automatischer Saison-Reset; der Fortschritt bleibt bis zum manuellen „Neu starten“
  erhalten (bewusste Entscheidung aus Spec 3).
