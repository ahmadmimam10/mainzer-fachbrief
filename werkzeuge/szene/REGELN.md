# Handschrift der Stadt am Rhein

Kurze, verbindliche Anleitung für alle, die hier Gebäude zeichnen. Was wo steht: `LAGEPLAN.md`. Formen, Farben, Bauteile: `pinsel.mjs`.
Musterbau: `schloss.mjs` (erst lesen, dann anfangen).

## 1. Grundsatz
- Reiseplakat aus Flächen: Jedes Bauteil besteht aus 3 bis 5 harten Tönen **desselben** Materials. Keine Umrisslinien, keine Verläufe, kein Glanz.
- **Körper statt Fassade.** Wo es geht, leichte Schrägansicht: lange Seite zum Betrachter im Grundton, schmale Seite zur Sonne im Sonnenton (`T.rot` / `T.rot.sonne`). Alle Waagerechten bleiben waagerecht.
- Der schwarze Dom ist der Held. Nichts Schwarzes, nichts Reinweißes (Ausnahme Schnee), nichts Grelles. Dunkelster Ton an Gebäuden ist etwa #665…, und nur winzig.
- Erst die echte Form (Vorbildfotos), dann Feinheiten. Nichts erfinden, was auf den Fotos nicht zu sehen ist.
- Dezent: ein kluges Detail je Gebäude statt fünf laute.

## 2. Licht: ein einziger Schalter
`const m = maler(v, "rechts", "schloss")` – zweiter Wert ist die Seite, auf der die **Sonne** steht.
- Links vom Dom (x < 640): `"rechts"`. Rechts vom Dom (x > 640): `"links"`.
- Alle Bauteile drehen sich damit selbst: Gewändeschatten, Spiegelungen, Gauben, Schornsteine, Türme, Hauben, Kuppeln, Kronen, Schnee.
- Eigene Formen nie fest nach rechts oder links bauen, sondern mit den Helfern:
  `m.sonnenkante(x, y, b, h, d)` / `m.schattenkante(…)` Streifen an der hellen / dunklen Kante eines Rechtecks · `m.schlag(x, y, b, h, d)` Schlagschatten außen daneben ·
  `m.X(mitte)(+1)` Stelle eine Einheit zur Sonne hin · `m.zurSonne(mitte, pfad)` dreht einen für Sonne rechts gezeichneten Pfad.
- Vorspringendes wirft .2 bis .35 Schatten zur sonnenabgewandten Seite, Gesimse .2 bis .3 nach unten, die Traufe .5. Große Körper auf die Nachbarwand: `m.wurf(poly(…), .13)`, unten schräg abgeschnitten, höchstens zwei, drei je Gebäude und nie über die Silhouette hinaus.
- Den Morgendunst über dem Boden legt `index.mjs` einmal über alles. Gebäude unten **nicht** selbst aufhellen.

## 3. Farben
`m.T.<stoff>.<ton>`, Töne: `glanz · licht · grund · schatten · tief`. Dazu `.sonne.<ton>` (Wand zur Sonne) und `.ab.<ton>` (Wand von der Sonne weg).
Alle fünf Varianten stecken schon darin: nie eigene Hexwerte erfinden, sondern `T`, `mix(a, b, t)` oder `ton(stoff, -1…1)` nehmen.

| Stoff | wofür | Stoff | wofür |
|---|---|---|---|
| `rot` | Mainzer Rotsandstein: Schloss, Theater, Gewände, Eckquader, Pfeiler | `schiefer` | fast alle Dächer und Hauben |
| `leuchtrot` | nur St. Quintin | `ziegel` | wenige Dächer in der Altstadt |
| `rosa` | nur St. Peter | `kupfer` / `patina` | Christuskirche / grünes Kupfer |
| `creme` | heller Sandstein | `stahl` / `eisen` | Brücken, Kran / Geländer, Knäufe, Fallrohre |
| `putz` | weißer Putz | `gold` | nur Kreuze und Hähne |
| `ocker rose salbei taube` | getönter Putz in der Altstadt, nie zwei gleiche nebeneinander | `tuerrot tuergruen tuerblau` | Türen, Klappläden |
| `natur` | Rathaus | `glas` | Fenster der Häuser |
| `bruch` | Drususstein, Zitadelle | `dunkel` / `blau` | Kirchenfenster, Schallöffnungen / Chagall-Fenster |
| `holz` | Fachwerk | `platane linde ahorn bluete busch wiese rinde` | Grün je Jahreszeit |

Auf weißem Putz sind Gewände, Gesimse und Eckquader rot – das ist Mainz.

## 4. Maße (1 Einheit = 4 Bildpunkte am PC, in den Tagesansichten gut 5)
- Gebäudefuß y 57,6. Feste Punkte aus dem Lageplan genau treffen; in der Schneefassung darf Schnee bis .3 darüber liegen.
- Eigenständig lesbar ab .3. Feineres (.07 bis .15) nur als Serie: Sprossen, Schieferlagen, Zahnschnitt, Gitter.
- Geschoss: Palast 3,7 · Bürgerhaus 2,6 bis 3,4. Fenster: Palast 1,4 und .9 breit, 1,6 hoch · Bürgerhaus .9 × 1,5 · kleines Giebelfenster .8 × .95. Unter .5 Breite verschwindet ein Fenster.
- Gesims .3 bis .4 · Gewände .2 · Eckquader .95 / .6 breit, .72 hoch · Fachwerkholz .26 · Gaube .8 bis 1,1 · Turmgesims .25 bis .4.
- Runde Zahlen (Zehntel) wählen: 491.8 statt 491.83 spart spürbar Text.
- Ruhe zählt mehr als Menge: lieber vier gut sitzende Fenster als acht kleine. Nach jeder Runde die **wirkliche Größe** ansehen: Sieht man zuerst Umriss, Dach, Fensterrhythmus? Flimmert etwas? Dann weglassen.

## 5. Ablauf einer Datei
```js
import { maler, re, poly, ton } from "./pinsel.mjs";
export default v => {
  const m = maler(v, "links", "holzturm"), { T } = m;   // Kürzel = Dateiname (wird zur Kennung der Vorlagen)
  m.f(T.putz.grund, re(762, 37, 7, 20.6));              // Flächen: m.f(farbe, …formen)
  return m.svg();
};
```
Gemalt wird in der Reihenfolge der Aufrufe: **Schornstein → Dach → Gauben → Wand → Traufschatten → Eckquader → Fenster → Gesimse → Vorspringendes (Erker, Balkon) → Hauben → Knäufe, Kreuz.**
Gleiche Farben fasst das Blatt von selbst zu einem Pfad zusammen, Laufrichtungen sind egal. Echte Löcher nur mit `loch(aussen, innen, …)`.

**Formen:** `re(x,y,b,h)` `poly([x,y],…)` `bogen` `stichbogen` `spitzbogen` `kreis(x,y,r,ry)` `abschnitt(x1,x2,y,h)` `balken(x1,y1,x2,y2,w)` `linse` `welle` `weich(punkte)` `ast` `laub` `umlauf`.
**Blatt:** `m.f(farbe, …)` Fläche · `m.s(farbe, breite, pfad, ".3 .2")` Strich mit Muster, nur für feine Serien · `m.vorlage(b => …)` und `m.setze(id, [[dx, dy], …], { mass })` für alles, was mehr als zweimal gleich vorkommt · `m.grob(b => …)` für Laub.

Steht das Gebäude auch in einer Tagesansicht (`sichten.mjs`), muss es einzeln zu haben sein und mit Licht von beiden Seiten: entweder als `export default (v, licht = "links") => …` oder,
wenn mehrere in einer Datei stehen, als `export const teile = { holzturm: einzeln("ho-t", "links", turm), … }`.

## 6. Fenster
Aufbau (macht `m.fenster`): Schlagschatten, Gewände, Glas, schräge Himmelsspiegelung zur Sonne hin ansteigend und von Fenster zu Fenster anders hoch, Leibungsschatten, gedämpfte Sprossen, Sohlbank.
```js
m.fenster([[19, 51.1], [21.6, 51.1, .8]], { b: .9, h: 1.5, art: "sprossen", laeden: T.tuergruen, wand: T.putz });   // x = Mitte, y = Oberkante Öffnung, Breite wahlweise je Fenster
m.fenster(achsen, { geschosse: [47.4, 51.1, 54.7], h: 1.6, stein: T.rot, verdachung: [["dreieck","segment"], ["segment","dreieck"], ["platte"]] });   // gleiche Reihen nur einmal aufschreiben
m.fenster([[523, 51, .8]], { h: 1.6, stein: T.rot.sonne, sonne: true, warm: [0] });                                 // Fenster der Sonnenwand
m.bogenfenster([[550, 43.4]], { b: 1.9, h: 3.9, art: "zwilling", stein: T.creme });                                 // art: einfach · zwilling · schall · offen; form: "spitz"; stufe: true
m.ochsenauge([[550, 40.6]], { r: .42 });   m.tuer(x, y, b, h, { stoff: T.tuerrot, stufen: 2 });
m.ladenfront(18, 53.9, 10, 3.7, "ftfl", { markise: [0] });                                                          // f Schaufenster, t Tür, l Laden zu, o offener Durchgang
m.gaube([[20.4, 49.75], [23, 49.75]], { g: 1, art: "mansard" });                                                    // giebel · mansard · schlepp; y = Fußpunkt auf dem Dach
```
- `stein` = Gewände, `wand` = Mauer, auf die der Schatten fällt. Beides angeben, wenn es verschieden ist.
- Warm spiegelnde Scheiben (`warm`) **nur auf der Sonnenwand, höchstens zwei je Gebäude**. Auf der Front keine.
- `art: "sprossen"` für Bürgerhäuser, `"kreuz"` (Voreinstellung) für Palast und Fachwerk, `"fluegel"` für kleine Fenster.

## 7. Mauern
`m.gesims(x1, x2, y, stoff, { h, vor, unter, zahn, wand })` · `m.lisene(xs, y0, y1, stoff)` · `m.eckquader(x, y0, y1, 1 | -1, T.rot)` · `m.fachwerk(x, y, b, h, { staender: [0,.2,.8,1], riegel: [.6], kreuze: [0, 2], streben: { 1: "/" } })` ·
`m.quader(x, y, b, h, stoff, { lage, laenge, anteil, aus: [[x,y,b,h]] })` nur auf ruhigen Flächen, Ton in Ton, Fenster über `aus` freihalten (Bruchstein: `lage: .36, laenge: .7, anteil: .5`) · `m.balkon` `m.gitter` `m.fallrohr`.
- Fenster und Fachwerk aufeinander abstimmen: Fenster sitzen zwischen den Ständern.
- Das Traufgesims direkt unter einem Dach mit `schneit: false`, sonst verdeckt sein Schnee die Dachkante.

## 8. Dächer
```js
m.walmdach(16.7, 29.3, 50, 19.2, 26.8, 47);                                    // Haus von vorn: Traufe x1, x2, y – First x1, x2, y
m.giebeldach(28.7, 38.3, 50.35, 33.5, 45);                                     // Giebel zum Betrachter: Wand vorher bis zur Spitze malen
m.dach([[x,y], …], { seite: "front" });  m.dach([…], { seite: "sonne" });      // Schrägansicht: Langfläche, danach Walm
m.dach([…], { stoff: T.ziegel, art: "ziegel" });                               // art: schiefer · ziegel · blech · glatt
```
Ohne Walm zur Sonne fehlt dem Dach der Körper. Schornsteine zweifarbig mit Platte, vor dem Dach malen. Gauben in Reihen, obere kleiner.

## 9. Runde und achteckige Körper
```js
m.turm(x, R, y0, y1, stoff, { ecken: 8 });                                     // ohne ecken: rund. Oben bis unter das Gesims durchziehen
m.haube(x, R, y, h, { art: "zwiebel" });                                       // welsch · zwiebel · glocke · kegel · zelt; ecken: 0 = rund
m.ring(x, R, y, stoff, { h: .4, vor: .25, ecken: 8 });                         // Gesims NACH Körper und Haube, R = Radius des Körpers darunter
m.kuppel(x, R, y, h, { stoff: T.kupfer });  m.knauf([[x, y]]);  m.kreuz(x, y, 2.4);
m.bogenfenster(umlauf(x, R, [-60, -30, 0, 30, 60], 1.9).map(([a, b]) => [a, 43.4, b]), { b: 1.9, h: 3.9, art: "zwilling", bank: false });
```
- `umlauf` setzt Öffnungen nach Winkel und verkürzt sie zum Rand. Eine Achse immer genau in die Mitte (0°), alles darüber und darunter auf dieselben Winkel; nicht über ±65° hinaus, sonst ragt das Gewände über den Rand.
- Tonstufen sitzen in Körper, Gesims und Haube an denselben Winkeln und damit übereinander. Gesimse wölben sich mit der Höhe über dem Horizont von selbst.
- Runde Teile in einer `vorlage` an ihrer echten Stelle zeichnen und nur seitlich versetzen.
- Eigene Profile: `m.rund(x, [[r, y], [r1,y1, r2,y2, r,y], …], stoff)` von unten nach oben. Konsolen und eckige Erker in Schrägansicht mit `kanten` (siehe `schloss.mjs`).
- Hauben eher gedrungen als spitz. Knäufe dunkel, Gold nur an Kreuz und Hahn.

## 10. Schnee
Kommt bei `v === "schnee"` von selbst auf Dächer, Gesimse, Ringe, Sohlbänke, Gauben, Schornsteine, Hauben, Kuppeln, Knäufe, Gitter und Äste. Nachhelfen nur, wo Eigenes gezeichnet ist:
```js
if (m.schnee) m.schneekante([[x1, x2, y]], .26);                               // Mauerkrone, Brüstung, flaches Dach: y = Oberkante
if (m.schnee) m.schneeflaeche([[x,y], …], { rand: .42 });                      // schräge Fläche, unten bleibt ein Streifen frei
if (m.schnee) m.schneerund(x, profil, { ab: .45 });                            // eigener Drehkörper; bis: .3 = nur am Fuß (steile Spitzen)
```
Steile Turmdächer: `m.dach(…, { schneeanteil: .4 })`. Schnee ist nie eine weiße Fläche über allem: unten schaut das Material hervor, die Kante ist weich gewellt, darunter liegt ein bläulicher Schatten.

## 11. Grün zwischen Häusern
`m.baum(x, 57.7, { h: 6, b: 4.4, art: T.linde, saat: 3 })` · `m.busch(x, 57.7, 2.6)`. Andere `saat` = anderer Baum, ab drei gleichen `vorlage`/`setze`. Im Winter von selbst kahl.
Sparsam in Lücken, nie vor Eingängen oder Erkern. Die Platanen der Promenade stehen in `ufer.mjs`, für die Tagesansichten in `sichten.mjs`.

## 12. Größe
| | höchstens |
|---|---|
| großes Wahrzeichen (Schloss, Christuskirche, St. Stephan, Brücke) | 22 KB |
| Turm, kleine Kirche | 13 KB |
| Haus | 7 KB |
| einfaches Haus am Rand | 2,5 KB, gleiche als Vorlage |
| Baum | 4 bis 6 KB, nur als Vorlage mehrfach |

Mit Schnee darf es ein Drittel mehr sein. Die Größe je Lage nennt `szene-bauen.mjs`. Was spart: gleiche Geschosse über `geschosse`, Wiederholtes über `vorlage`, runde Maße, kleine Bäume (h unter 6,5). Halbdurchsichtige Flächen vermeiden.

## 13. Vor dem Abgeben
1. `node werkzeuge/szene-bauen.mjs` (baut auch die Tagesansichten mit), dann `docs/bilder/szene/stadt-sommer.svg` (x 536–799) bzw. `stadtrand-sommer.svg` im Browser stark vergrößern: sitzen alle Kanten, schwebt nichts, ragt nichts über?
2. Alle fünf Varianten ansehen, auch `-schnee` und `-winter`.
3. Nach `node werkzeuge/intro-einbauen.mjs` in der Seite mit Logo (`index.html?intro&wetter=sommer-sonne&zeit=9&fund=aus&fest=aus&sicht=0` für die ganze Stadt, `&sicht=1` … `5` für die Tagesansichten, in denen das Gebäude steht): bleibt der Dom der Held, stoßen Umrisse unschön aneinander?
4. Neben dem Foto: Würde eine Mainzerin das Gebäude in zwei Sekunden erkennen?
5. `export const spiegel = [[farbe, [[x, y], …]], …]` mit 2 bis 8 groben, blassen Flächen nicht vergessen.
