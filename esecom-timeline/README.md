# [ESeCom] Timeline

WordPress-Block „Zeitleiste“ für Firmengeschichte, Meilensteine und Projektschritte. Stile Glut (dunkel, glühende Linie), Hell und Schlicht; abwechselnd oder Linie links; schmal immer Linie links.

- Blöcke: `esecom-timeline/timeline` (Rahmen, erlaubt Stationen sowie Überschrift, Absatz, Knöpfe) und `esecom-timeline/station` (Jahr, Titel, Bild, Text als innere Blöcke).
- Beide Blöcke sind dynamisch (`render.php`), gespeichert werden nur Attribute und innere Blöcke – Markup-Änderungen brechen keine bestehenden Inhalte.
- Farben: Block-Farbeinstellungen plus `lineColor`/`accentColor` → CSS-Variablen `--esecom-tl-line`, `--esecom-tl-accent`.
- Keine Optionen, keine Datenbank-Tabellen, nichts zu deinstallieren.

## Entwicklung

```
npm install
npm run build        # build/
npm run i18n         # languages/: .po/.mo und JSON für die Editor-Skripte (Texte in bin/i18n.py pflegen)
npm run plugin-zip   # esecom-timeline.zip
```

Demo: https://roesterei.pottbohne.de/geschichte/ (Repo esecom/wp-demo-pottbohne).
