# Sprachwerk

Englisch-Lern-App (Ziel: Englisch perfekt, A1 bis C2). Live: https://nico9399.github.io/sprachwerk/
Allgemeine Regeln stehen in der CLAUDE.md im Ordner darüber (falls vorhanden). Details: README.md.

## Aufbau
- `index.html`, `styles.css`, `app.js` (gesamte Logik, Stufen in `LEVELS`).
- Lernpfad je Stufe: `data/en-a1.js` … `data/en-c2.js`. Nur die nötige Stufe lesen. `data/en.js` = Grundangaben und Einstufungstest.
- Weitere Daten: `en-packs.js` (Themenpakete), `en-grammar.js`, `en-forms.js`, `en-dialogs.js`, `en-reading.js`, `en-listening.js`, `en-writing.js`, `en-mistakes.js`, `en-sounds.js`.
- Wortformat: `[englisch, deutsch, Beispiel EN, Beispiel DE, Bedeutung (optional)]`. Gleiche Schreibung in einer Einheit nicht erlaubt.
- Speicher: localStorage `sprachwerk-v1`. `sw.js`: Cache `sprachwerk-vNN` bei Änderungen hochzählen.

## Design
- Farben: Grund #F4F1EA / dunkel #121418, Blau #2B50E8 / #6F8BFF, Überschriften „Bricolage“.
- Icons als Strich-SVG über `icon()` in app.js.

## Nicht gewünscht
Zweite Sprache, Push-Erinnerungen, Sync, KI-Gesprächspartner.
