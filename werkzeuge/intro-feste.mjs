import { GRUND_CSS } from "./feste/teile.mjs";
import himmel1 from "./feste/himmel-1.mjs";
import himmel2 from "./feste/himmel-2.mjs";
import ufer1 from "./feste/ufer-1.mjs";
import ufer2 from "./feste/ufer-2.mjs";
import wasser from "./feste/wasser.mjs";
import tauben from "./feste/tauben.mjs";
// Besondere Tage im Intro. intro-einbauen.mjs schreibt daraus docs/feste/<motiv>.js; das Startbild lädt nur, was es heute zeigt. Die täglichen Fundstücke stehen in intro-funde.mjs;
// einige davon (Schwäne, Frachtschiff, Heißluftballon …) benutzen Zeichnungen aus dieser Datei.
// – festeFuer() läuft im Browser (wird als Text in die Seite geschrieben) und bestimmt aus Datum, Jahreszeit und Wetter,
//   welche Elemente heute erscheinen.
// – Wann ein Motiv erscheint, richtet sich nach dem Arbeitsalltag einer Sachbearbeiterin / eines Sachbearbeiters in der
//   Verwaltung (TVöD, Stadt Mainz): frei sind Wochenende, Feiertage in Rheinland-Pfalz, Heiligabend, Silvester und
//   Rosenmontag; ein einzelner Arbeitstag zwischen zwei freien Tagen gilt als Brückentag (die meisten nehmen ihn frei).
//   Je Anlass gibt es drei Arten (Übersicht in README.md, Abschnitt „Besondere Tage“):
//     vorher  – Freie Tage, auf die man sich freut: an den letzten Arbeitstagen davor (Brückentage übersprungen).
//     am Tag  – Gewöhnliche Termine: am Tag selbst; fällt er aufs Wochenende, am Freitag davor.
//     danach  – Was in den Urlaub fällt (Neujahr): an den ersten Arbeitstagen danach.
// – Die Elemente sind kleine SVG-Zeichnungen an vier Stellen der Szene: Himmel, Stadt, Ufer, Wasser (plus Wimpelkette).
//   Jedes Element ist unsichtbar, bis sein Name in data-fest am Intro steht.
// – Sitzt ein Motiv auf einem Gebäude, braucht es <g data-haus="christus"> um sich (wandert in den Tagesansichten mit) und einen Eintrag in FEST (ansichten.mjs),
//   damit an dem Tag die passende Ansicht kommt; ebenso breite Motive am Ufer, die am Handy den Platz des Wahrzeichens brauchen.
//
// JÄHRLICHE PFLEGE (macht die Qualitätssicherung, siehe QUALITAET.md): FERIEN und TERMINE für das Folgejahr ergänzen;
// `node werkzeuge/termine-pruefen.mjs` meldet, was fehlt. Alles andere (Ostern, Fastnacht, Advent …) wird berechnet.

// Schulferien Rheinland-Pfalz (erster und letzter Ferientag; Quelle: KMK-Übersichten, Stand November 2026).
// Ohne Eintrag entfallen nur Ferienstart und Schulanfang.
export const FERIEN = [
  ["2026-12-23", "2027-01-08", "w"], ["2027-03-22", "2027-04-02", "o"], ["2027-06-28", "2027-08-06", "s"], ["2027-10-04", "2027-10-15", "h"],
  ["2027-12-23", "2028-01-07", "w"], ["2028-04-10", "2028-04-21", "o"], ["2028-07-03", "2028-08-11", "s"], ["2028-10-09", "2028-10-20", "h"],
];

// Mainzer Feste mit wechselnden Terminen (erster und letzter Festtag laut mainz.de). Fehlt ein Jahr, gilt die Faustregel
// in festeFuer(): Johannisnacht = Freitag vor dem 24. Juni bis Montag, Weinmarkt = die zwei Wochenenden um den letzten
// Augustsonntag (Do–So). Form: { "2027": { johannisnacht: ["2027-06-18", "2027-06-21"], weinmarkt: [["…", "…"], ["…", "…"]] } }
export const TERMINE = {
  "2027": { johannisnacht: ["2027-06-25", "2027-06-28"] },   // Pressemeldung der Stadt Mainz (mainz.de, Juni 2026)
};

// d: Datum (Ortszeit Mainz, ohne Uhrzeit), zeit: fruehling|sommer|herbst|winter, wetter: sonne|bewoelkt|regen|schnee,
// wuerfel: nicht mehr benutzt (früher für gelegentliche Überraschungen), ferien/termine: Tabellen oben. Ergebnis: { anlaesse, elemente }.
export function festeFuer(d, zeit, wetter, wuerfel, ferien, termine) {
  const J = d.getFullYear();
  const T = (m, t, j) => new Date(j === undefined ? J : j, m - 1, t);
  const plus = (x, n) => new Date(x.getFullYear(), x.getMonth(), x.getDate() + n);
  const datum = t => { const p = t.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); };
  const ostern = j => {
    const a = j % 19, b = Math.floor(j / 100), c = j % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    return new Date(j, Math.floor((h + l - 7 * m + 114) / 31) - 1, (h + l - 7 * m + 114) % 31 + 1);
  };
  const O = ostern(J);
  // frei: Wochenende, Feiertage in Rheinland-Pfalz, Heiligabend, Silvester (TVöD) und Rosenmontag (Stadt Mainz) – auch über den Jahreswechsel
  const freiTage = [];
  [J - 1, J, J + 1].forEach(j => { const o = ostern(j); freiTage.push(T(1, 1, j), plus(o, -48), plus(o, -2), plus(o, 1), T(5, 1, j), plus(o, 39), plus(o, 50), plus(o, 60), T(10, 3, j), T(11, 1, j), T(12, 24, j), T(12, 25, j), T(12, 26, j), T(12, 31, j)); });
  const frei = x => x.getDay() === 0 || x.getDay() === 6 || freiTage.some(f => f.getTime() === x.getTime());
  const ruhig = x => frei(x) || (frei(plus(x, -1)) && frei(plus(x, 1)));        // frei oder Brückentag
  const zurueck = (x, n) => { let w = x; for (let k = 0; k < n; ) { w = plus(w, -1); if (!ruhig(w)) k++; } return w; };   // n-ter Arbeitstag vor x
  const vorwaerts = (x, n) => { let w = x; for (let k = 0; k < n; ) { w = plus(w, 1); if (!ruhig(w)) k++; } return w; };  // n-ter Arbeitstag nach x
  const zwischen = (von, bis) => d >= von && d <= bis;
  const vorher = (x, n, bis) => zwischen(zurueck(x, n || 1), bis || x);        // letzte n Arbeitstage davor bis zum Tag
  const amTag = x => ruhig(x) ? zwischen(zurueck(x, 1), x) : d.getTime() === x.getTime();
  const danach = (x, n) => zwischen(x, vorwaerts(x, n || 1));

  const eigene = (termine || {})[J] || {};
  const j24 = T(6, 24), johFr = plus(j24, -((j24.getDay() + 2) % 7 || 7));         // Freitag vor dem Johannistag
  const johannis = eigene.johannisnacht ? eigene.johannisnacht.map(datum) : [johFr, plus(johFr, 3)];
  const sonntagAug = plus(T(8, 31), -T(8, 31).getDay());                           // letzter Sonntag im August
  const weinmarkt = eigene.weinmarkt ? eigene.weinmarkt.map(w => w.map(datum)) : [[plus(sonntagAug, -3), sonntagAug], [plus(sonntagAug, 4), plus(sonntagAug, 7)]];
  const advent4 = plus(T(12, 24), -T(12, 24).getDay()), advent1 = plus(advent4, -21);
  const muttertag = T(5, 8 + (7 - T(5, 1).getDay()) % 7);
  const fer = ferien || [];
  const ferienstart = fer.some(f => zwischen(zurueck(datum(f[0]), 2), plus(datum(f[0]), -1)));
  const sommerstart = fer.some(f => f[2] === "s" && zwischen(zurueck(datum(f[0]), 2), plus(datum(f[0]), -1)));
  const schulanfang = fer.some(f => f[2] === "s" && zwischen(plus(datum(f[1]), 1), vorwaerts(datum(f[1]), 2)));

  const liste = [
    ["neujahr", danach(T(1, 1), 2) || d.getTime() === T(12, 31).getTime(), ["feuerwerk"]],          // danach: erste zwei Arbeitstage
    ["dreikoenig", amTag(T(1, 6)), ["stern"]],
    ["valentinstag", amTag(T(2, 14)), ["herzen"]],
    ["fastnacht", zwischen(plus(O, -52), plus(O, -47)), ["konfetti", "wimpel-fastnacht", "luftballons"]],   // Weiberfastnacht bis Fastnachtsdienstag
    ["ostern", vorher(plus(O, -2), 2, plus(O, 1)), ["ostern"]],                                       // Mi und Do vor Karfreitag
    ["maifeiertag", vorher(T(5, 1)), ["maibaum"]],
    ["muttertag", vorher(muttertag), ["herzen"]],
    ["himmelfahrt", vorher(plus(O, 39)), ["heissluftballon"]],
    ["pfingsten", vorher(plus(O, 49), 1, plus(O, 50)), ["tauben"]],
    ["fronleichnam", vorher(plus(O, 60)), ["wimpel-gelbweiss"]],
    ["kindertag", amTag(T(6, 1)), ["luftballons"]],
    ["johannisnacht", zwischen(zurueck(johannis[0], 1), johannis[1]), ["riesenrad", "lichterkette"].concat(d.getTime() === johannis[1].getTime() ? ["feuerwerk"] : [])],
    ["ferienstart", ferienstart, ["papierflieger"].concat(sommerstart ? ["segelboot"] : [])],      // letzte zwei Arbeitstage vor den Ferien
    ["schulanfang", schulanfang, ["schultuete", "luftballons"]],                                     // erste zwei Schultage nach den Sommerferien
    ["weinmarkt", weinmarkt.some(w => zwischen(w[0], w[1])), ["lichterkette", "wimpel-wein"]],
    ["weltkindertag", amTag(T(9, 20)), ["drachen", "luftballons", "wimpel-bunt"]],
    ["einheit", vorher(T(10, 3)), ["fahne"]],
    ["halloween", amTag(T(10, 31)), ["kuerbisse", "fledermaeuse"]],
    ["martinstag", amTag(T(11, 11)), ["laternen"]],
    ["elfterelfter", amTag(T(11, 11)), ["konfetti", "wimpel-fastnacht"]],
    ["kinderrechte", amTag(T(11, 20)), ["luftballons", "wimpel-bunt"]],
    ["advent", zwischen(zurueck(advent1, 1), T(12, 23)), ["tannenbaum", "lichterkette"]],
    ["nikolaus", amTag(T(12, 6)), ["nikolaus"]],
    ["weihnachten", zwischen(zurueck(T(12, 24), 2), T(12, 30)), ["tannenbaum", "lichterkette", "schlitten", "stern"]],   // letzte zwei Arbeitstage bis „zwischen den Jahren“
  ];
  const anlaesse = liste.filter(a => a[1]).map(a => a[0]);
  let elemente = [];
  liste.forEach(a => { if (a[1]) a[2].forEach(e => { if (elemente.indexOf(e) < 0) elemente.push(e); }); });

  if (wetter === "schnee") elemente.push("schneemann");                               // Schnee ist selten: immer mit Schneemann
  return { anlaesse: anlaesse, elemente: elemente, alle: liste.map(a => [a[0], a[2]]) };
}

// ---------------------------------------------------------------------------------------------------------------
// Die Zeichnungen stehen in werkzeuge/feste/ (ein Modul je Gruppe), hier werden sie nur zusammengesetzt.
export const MOTIVE = { ...himmel1, ...himmel2, ...ufer1, ...ufer2, ...wasser, ...tauben };
for (const [n, m] of Object.entries(MOTIVE)) for (const t of m.teile) if (m.wo !== "buehne" && !/class="([^"]+)"/.exec(t)[1].split(/\s+/).includes("f-" + n)) throw new Error("feste/: Motiv „" + n + "“ trägt nicht die Klasse f-" + n);
const MIT_BILD = Object.keys(MOTIVE).filter(n => MOTIVE[n].wo !== "buehne");
export const FEST_CSS = GRUND_CSS.replace("\n.f{display:none}\n", () => "\n.f{display:none}\n" + MIT_BILD.map(n => `.intro[data-fest~="${n}"] .f-${n}`).join(",") + "{display:block}") + Object.values(MOTIVE).map(m => m.css ? "\n" + m.css : "").join("");
// Für den Fundstück-Kalender (über intro-funde.mjs): die Feste, die auch Fundstück des Tages sind, je als eigenes Bild
export const FEST_BILDER = Object.fromEntries(Object.entries(MOTIVE).filter(([, m]) => m.kalender).map(([n, m]) => [n, m.kalender]));

// ---- Ausgabe: je Motiv eine Datei docs/feste/<name>.js mit seinen Teilen ([Ort, HTML], Ort: himmel, vorn, stadt, ufer, wasser, buehne) und genau den
// Regeln, die es braucht. Das Startbild lädt nur, was heute zu sehen ist (window.BONI_FEST im Skript von intro-einbauen.mjs).
const regelnVon = css => { const r = []; let tiefe = 0, start = 0;
  for (let i = 0; i < css.length; i++) { if (css[i] === "{") tiefe++; else if (css[i] === "}" && !--tiefe) { r.push(css.slice(start, i + 1).trim()); start = i + 1; } }
  return r.filter(Boolean); };
/** Die Regeln aus FEST_CSS, die das Motiv n mit der Zeichnung html braucht, samt Keyframes */
export function regelnFuer(n, html) {
  const klassen = new Set(["f", ...[...html.matchAll(/class="([^"]+)"/g)].flatMap(t => t[1].split(/\s+/))]), alle = regelnVon(FEST_CSS.replace(/\/\*[\s\S]*?\*\//g, ""));
  const passt = s => { const fest = [...s.matchAll(/data-fest~="([^"]+)"/g)].map(t => t[1]), kl = [...s.replace(/\[[^\]]*\]/g, "").matchAll(/\.([\w-]+)/g)].map(t => t[1]); return fest.length ? fest.includes(n) : kl.some(k => klassen.has(k)) && kl.filter(k => /^f(\d|-|$)/.test(k)).every(k => klassen.has(k)); };
  const wahl = r => { const j = r.indexOf("{"), sel = r.slice(0, j).split(/,(?![^(]*\))/).filter(passt); return sel.length ? sel.map(s => s.trim()).join(",") + r.slice(j) : ""; };
  const regeln = alle.map(r => r.startsWith("@media") ? (innen => innen && r.slice(0, r.indexOf("{") + 1) + innen + "}")(regelnVon(r.slice(r.indexOf("{") + 1, -1)).map(wahl).join("")) : r.startsWith("@") ? "" : wahl(r)).filter(Boolean);
  // Keyframes: jedes Wort, das in einer animation-Angabe steht
  const worte = new Set([...(regeln.join("") + html).matchAll(/animation(?:-name)?:([^;}"]*)/g)].flatMap(t => t[1].match(/[\w-]+/g) || [])), kf = alle.filter(r => worte.has((/^@keyframes\s+([\w-]+)/.exec(r) || [])[1]));
  return regeln.concat(kf).join("\n");
}
/** Motiv → Inhalt seiner Datei */
export const festeDateien = () => Object.entries(MOTIVE).map(([n, m]) => [n, `/* Mainzer Boniblatt – Festschmuck. Erzeugt von werkzeuge/intro-einbauen.mjs aus werkzeuge/feste/, nicht von Hand ändern. */\nBONI_FEST(${JSON.stringify(n)},${JSON.stringify(regelnFuer(n, m.teile.join("")))},${JSON.stringify(m.teile.map(t => [m.wo, t]))});\n`]);
