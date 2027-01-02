# Fundstücke zeichnen

Jeden Werktag taucht im Startbild ein kleines Fundstück auf. Die Zeichnungen stehen hier, rund zehn je Datei; die Reihenfolge der Dateien steht in
`module.mjs` und bleibt, wie sie ist (der Jahresplan hängt daran). Jedes Stück ist ein Eintrag `{ n, ort, platz, bild, css, … }`:

| Angabe | Bedeutung |
|---|---|
| `n` | Name, nur a–z, 0–9, Bindestrich; eindeutig, nicht ändern (Kalender, Adressen `?fund=…`) |
| `ort` | `himmel`, `vorn`, `ferne`, `huegel`, `fern`, `stadt`, `turm`, `ufer`, `wasser`, `titel`, `unter`, `buehne`, `logo`; `fest` und `boni` schalten ein Motiv aus `intro-feste.mjs` bzw. `intro-boni.mjs` ein (`dazu`) |
| `platz` | fester Platz oder Liste davon; `ufer-*` und `wasser-*` = irgendein freier Platz. Plätze auf Dächern (`dach-…`) gehören zu einem Gebäude (`HAUS` in `../ansichten.mjs`): Das Stück wandert in den Tagesansichten mit ihm mit. |
| `zeit`, `wetter`, `tage`, `am` | Jahreszeiten (f s h w), Wetter (s Sonne, b bewölkt, r Regen, n Schnee), Wochentage, bestimmte Daten |
| `stufe` | 1 gewöhnlich, 2 besonders, 3 selten |
| `bild`, `css` | SVG und eigene Regeln |
| `kalender` | was im Fundstück-Kalender anders ist: `{ bild, css, ort, zeit, hinter }`; `zeit` = Sekunde des Standbilds (sonst 5), `hinter` = Hintergrund, den es im Startbild schon gibt |

## Bausteine
`hilfen.mjs` Figuren (`figur`, `kopfbild`, `hand`, `schuhbild`, `beinbild`), Grundformen, Plätze · `teile.mjs` Gang, Himmel, Wasser · `tiere.mjs` · `fahrzeuge.mjs` · `dinge.mjs` Requisiten.

## Handschrift
- Zuerst die Silhouette: In wirklicher Größe (am PC rund 4 Bildpunkte je Einheit, in den Tagesansichten gut 5, am Handy 2) muss man sofort sehen, was es ist.
- Flächen statt Umrisslinien, je Material drei bis vier Tonstufen einer Farbfamilie, gedämpft und hell, höchstens ein kräftiger Ton je Stück.
- Das wirkliche Ding genau bauen: Proportionen, Anatomie, Bauteile. Eine kleine Geschichte oder ein Detail, das man erst beim zweiten Hinsehen bemerkt.
- Licht von der Bildmitte (Sonne hinter dem Dom): links stehende Stücke von rechts beleuchtet, rechts stehende von links; bei freien Plätzen von oben.
- Bewegung ruhig, mit Pausen. Was ein Stück aufführt, soll in den ersten fünf Sekunden einmal zu sehen sein (Standbild im Kalender).

## Maße und Plätze
- Ufer: um x = 0 zeichnen, Füße auf y = 0 (`amUfer()`), feste Plätze höchstens 16 breit. Wasser: `aufWasser(innen, tiefe)`. Beides erscheint 1,3-fach.
- Dächer, Hügel, Türme: in den Maßen der Stadt, Standorte in `../szene/LAGEPLAN.md`; Hügelkämme `huegelFern(x)`, `huegelNah(x)`.
- Himmel: eigenes `<svg>`, Breite als Anteil der Logobreite; auf dem Handy `t` nicht kleiner als −66.
- Logo (128er-Raster, Stücke liegen dahinter): Domkreuz oben 64,6/9,2 · Kreuz linker Turm 39,2/33,7 · Hochhausdach x 80–97 auf y 1,6 · kleine Dächer 29,2/54,9 und 101,9/61.
- Titel: Oberkante von l, b, t bei etwa 0,21em, Grundlinie 0,86em.
- Figuren: Die Hand liegt genau bei `armV`/`armH`. Hand unter der Schulter: Ellbogen nach hinten unten; Hand auf Schulterhöhe oder höher: der tiefere der beiden möglichen Ellbogen.

## Technik
- In `@keyframes` nur `transform: …` und `opacity`, je Element nur eine Bewegung mit transform (sonst Hülle um Hülle). Nie die Einzelbefehle `translate`, `rotate`, `scale`, nie fill, stroke,
  stroke-dashoffset oder left/top: Das rechnet der Hauptprozessor in jedem Bild, und die ganze Seite ruckelt.
- Kein filter, mask, pattern, text, image, foreignObject. Kennungen und Klassen beginnen mit `fu-` und sind über alle Stücke eindeutig (der Kalender lädt alle Regeln zugleich; der Bau
  bricht bei Gleichheit ab). Die Hülle eines Stücks trägt zur Laufzeit `fu-<name>`, innen darf nichts genau so heißen.
- Klasse `k-ohne` = zählt beim Einpassen im Kalender nicht mit (Leinen, Fäden, Kondensstreifen). Titelstücke: `k-an` (Anker), `k-nb` (Nachbarn), `k-rand` (im Vorschaubild unsichtbar).

## Bauen und ansehen
1. `node werkzeuge/intro-funde.mjs` (alles) oder `--nur=<modul>` (Entwurf, im Browser mit `?fq=<modul>&fund=<name>`)
2. `node werkzeuge/intro-einbauen.mjs`
3. `node werkzeuge/funde-lupe.mjs name,name` oder `--modul=<modul>` zeigt Stücke stark vergrößert als Bildfolge; `--breite=390 --hoehe=800` am Handy
4. Kalender: `docs/kalender.html?heute=2027-12-31`
