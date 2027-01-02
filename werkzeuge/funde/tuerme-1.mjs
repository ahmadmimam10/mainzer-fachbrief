// Fundstücke an den Bonifaziustürmen. Sie liegen im Stadtband hinter den Häusern (wie die Türme selbst); die Maße
// kommen aus intro-boni.mjs: A = hoher Turm links (x 707…720,8, Dach y 8,6), BT = Turm rechts (x 724,2…736,1, Dach y 14,4).
// zelle(turm, geschoss, spalte) liefert ein Fenster (Geschoss 1 = unten, Spalte 0 = links).
import { A, BT, zelle, MAST, rechteck } from "../intro-boni.mjs";
import { f, am, dreh, figur, vogel, TINTE, BUNT, HAUT, kreis, L, F, E } from "./hilfen.mjs";
import { geht, steht } from "./teile.mjs";

const ao = A.oben - .08, bo = BT.oben - .08;                                      // Dachkanten

const FUNKEL = "M0 -1.6L.42 -.42L1.6 0L.42 .42L0 1.6L-.42 .42L-1.6 0L-.42 -.42Z";

const fenster = (t, n, c) => { const z = zelle(t, n, c); return rechteck(z.x, z.y + .13, t.cw, t.gh - .13); };

const pendel = (x, y, innen, w, d, v = 0) => dreh("fu-pendel", x, y, innen, `--w:${w}deg;--d:${d}s;--v:${v}s`);

// Bild aus Fenstern von Turm B: reihen = { Geschoss: [Spalten] }
const muster = (reihen, farbe, kl = "") => `<path${kl ? ` class="${kl}"` : ""} fill="${farbe}" d="${Object.entries(reihen).map(([n, cs]) => cs.map(c => fenster(BT, +n, c)).join("")).join("")}"/>`;

// Doppeldecker auf einer Kreisbahn um den Mast (von der Seite gesehen): vorn fliegt er nach links, hinten nach rechts
const DOPPELDECKER = F("M-1 -.02Q-.2 -.42 .8 -.2L1.05 0L.8 .2Q-.2 .3 -1 .02Z", "#d6243a") + F("M-1 0L-1.4 -.55H-.95L-.7 -.1Z", "#d6243a") + F("M-.35 -.68H.75v.17H-.35ZM-.35 .22H.75v.17H-.35Z", "#f6efe1") + L("M-.1 -.52V.22M.5 -.52V.22", "#8a7d6e", .05)
  + `<ellipse class="fu-flimmer2" cx="1.1" cy="0" rx=".06" ry=".42" fill="${TINTE}" opacity=".6"/>`;

const kreisflug = kl => `<g class="${kl}"><g transform="translate(${f(MAST + .6)} ${f(ao - 6)}) scale(1 .42)">` + dreh("fu-dreh", 0, 0, `<g transform="translate(5.2 0)">` + dreh("fu-dreh", 0, 0, `<g transform="scale(1 2.38)"><g class="fu-ra-wende">${DOPPELDECKER}</g></g>`, "--d:7s;animation-direction:reverse") + `</g>`, "--d:7s") + `</g></g>`;

const DUNKEL = n => `.intro[data-funde~="${n}"] .bt-b .bt-licht{display:none}`;   // die übrigen Lichter in Turm B aus, damit das Bild zu erkennen ist

// Im Kalender-Vorschaubild steht oben links das Datum; bei Bildern aus Fenstern verdeckte es die oberste Reihe. Dort zwei Reihen Luft
// darüber (unsichtbar, zählt beim Einpassen mit); in der Großansicht ohne Datum fällt sie weg.
const luft = (n, bild) => ({ bild: bild + `<path class="fu-${n}-luft" fill="none" d="${fenster(BT, 20, 2)}"/>`, css: `.g-bild .fu-${n}-luft{display:none}` });

const HERZ = muster({ 18: [1, 3], 17: [0, 1, 2, 3, 4], 16: [0, 1, 2, 3, 4], 15: [1, 2, 3], 14: [2] }, "#ff8fab", "fu-herzf");

const SMILEY = muster({ 18: [1], 16: [0, 4], 15: [1, 2, 3] }, "#ffe27a") + muster({ 18: [3] }, "#ffe27a", "fu-zwinker");

export default [
  // Diese beiden Szenen sind schon in der Seite gezeichnet (intro-boni.mjs)
  { n: "fensterputzer", ort: "boni", platz: "turm-b-fenster", dazu: ["putzer"] },
  { n: "turmflieger", ort: "boni", platz: "turm-a-wand", wetter: "sbr", dazu: ["flieger"] },
  // Fenster leuchten als Herz (immer am Valentinstag, sonst ab und zu)
  { n: "herzfenster", ort: "turm", platz: "turm-b-fenster", wetter: "sbrn", stufe: 2,
    bild: HERZ,
    css: DUNKEL("herzfenster") + `.fu-herzf{animation:fu-herzf 1.5s ease-in-out infinite}@keyframes fu-herzf{0%,100%{opacity:.5}10%{opacity:1}22%{opacity:.62}34%{opacity:1}62%{opacity:.5}}`,
    kalender: luft("herzfenster", HERZ) },
  // Ein Smiley aus Fenstern, das zwinkert
  { n: "smiley", ort: "turm", platz: "turm-b-fenster", wetter: "sbrn", stufe: 2,
    bild: SMILEY,
    css: DUNKEL("smiley") + `.fu-zwinker{transform-box:fill-box;transform-origin:50% 60%;animation:fu-zwinker 4s ease-in-out infinite}@keyframes fu-zwinker{0%,78%,93%,100%{scale:1 1}82%,89%{scale:1 .14}}`,
    kalender: luft("smiley", SMILEY) },
  // „Snake“ in den Bürofenstern
  { n: "fensterschlange", ort: "turm", platz: "turm-b-fenster", wetter: "sbrn", stufe: 3,
    bild: (() => { let aus = "", i = 0; for (let n = 9; n <= 19; n++) for (let k = 0; k < (n === 19 ? 3 : 5); k++, i++) { const c = (n - 9) % 2 ? 4 - k : k; aus += `<path class="fu-snake" style="animation-delay:${f(i * .22 - 12)}s" d="${fenster(BT, n, c)}"/>`; }
      return `<g class="fu-apfel"><path class="fu-blink" style="--d:.5s" fill="#ff6b5e" d="${fenster(BT, 19, 2)}"/></g>` + aus; })(),
    css: DUNKEL("fensterschlange") + `.fu-snake{fill:#8ee06a;opacity:0;animation:fu-snake 12s steps(1,end) infinite}@keyframes fu-snake{0%{opacity:1}12%,100%{opacity:0}}
.fu-apfel{animation:fu-apfel 12s steps(1,end) infinite}@keyframes fu-apfel{0%{opacity:0}8%{opacity:1}95.3%,100%{opacity:0}}` },
  // Lichtwelle: Etage für Etage geht in Turm A das Licht an
  { n: "lichtwelle", ort: "turm", platz: "turm-a-fenster", wetter: "sbrn", stufe: 2,
    bild: Array.from({ length: 24 }, (_, i) => `<path class="fu-welle" style="animation-delay:${f(i * .16 - 8)}s" d="${[0, 1, 2, 3, 4, 5].map(c => fenster(A, i + 1, c)).join("")}"/>`).join(""),
    css: `.fu-welle{fill:#ffe9ae;opacity:0;animation:fu-welle 8s ease-out infinite}@keyframes fu-welle{0%{opacity:0}3%{opacity:.95}14%,100%{opacity:0}}`,
    kalender: { zeit: 2.6, css: `svg.k-band:has(.fu-lichtwelle)>rect{fill:#3f4b5c}svg.k-band:has(.fu-lichtwelle)>image{filter:brightness(.5) saturate(.75)}` } },
  // Ein Riesenaffe am Antennenmast, ein Doppeldecker umkreist ihn
  { n: "riesenaffe", ort: "turm", platz: "turm-a-dach", stufe: 3,
    bild: kreisflug("fu-ra-hinten") + am(MAST, ao - 2.5, 1, L("M-.5 -.1L-.2 -1M.7 -.1L.5 -1", "#3d3430", .5) + E(.15, -1.7, 1.05, 1.25, "#3d3430") + E(.3, -1.5, .55, .75, "#54463f") + L("M-.5 -2.2L.1 -3.3", "#3d3430", .46)
      + `<circle cx=".3" cy="-3.2" r=".66" fill="#3d3430"/>` + E(.62, -3.02, .36, .3, "#6b5a50") + `<circle cx=".5" cy="-3.36" r=".07" fill="#fff"/>` + pendel(.9, -2.4, L("M.9 -2.4L2.2 -3.5", "#3d3430", .46) + `<circle cx="2.3" cy="-3.6" r=".3" fill="#3d3430"/>`, 22, .5))
      + kreisflug("fu-ra-vorn"),
    css: `.fu-ra-wende{animation:fu-ra-wende 7s steps(1,end) infinite}@keyframes fu-ra-wende{0%{scale:-1 1}50%,100%{scale:1 1}}
.fu-ra-vorn{animation:fu-ra-vorn 7s steps(1,end) infinite}@keyframes fu-ra-vorn{0%{opacity:1}50%,100%{opacity:0}}.fu-ra-hinten{animation:fu-ra-hinten 7s steps(1,end) infinite}@keyframes fu-ra-hinten{0%{opacity:0}50%,100%{opacity:1}}` },
  // Fassadenkletterer am Seil
  { n: "fassadenkletterer", ort: "turm", platz: "turm-b-wand", stufe: 2,
    bild: `<g class="k-ohne">` + L(`M${f(BT.x + BT.w + 1.25)} ${f(BT.oben)}V46`, "#d6243a", .07) + `</g><g class="fu-klett">` + am(BT.x + BT.w + 1.25, 43, .4, figur({ gehen: true, mantel: "#f4c542", hose: "#3f4654", kopf: "helm", hut: "#d6243a", armV: [.3, -5.3], armH: [-.3, -5.4], schatten: false }), "fu-geht", "--fg:.4;--takt:.6s;--fw:.6") + `</g>`,
    css: `.fu-klett{animation:fu-klett 44s ease-in-out infinite alternate}@keyframes fu-klett{from{translate:0 0}to{translate:0 -24px}}` },
  // Yoga auf dem Dach
  { n: "dachyoga", ort: "turm", platz: "turm-b-dach", zeit: "fs", wetter: "s", stufe: 2,
    bild: F(rechteck(BT.x + 3.2, bo - 1.98, 2.2, .1), "#b07cd8") + am(BT.x + 4.3, bo - 2, .44, figur({ mantel: "#e9506b", hose: "#2f3542", kopf: "dutt", haar: "#3b2a22", armV: [.2, -6.3], armH: [-.2, -6.3], schatten: false,
      beine: L("M-.1 -2.05V-.1", "#2f3542", .5) + L("M.2 -2.05L1.1 -1.3L.1 -.95", "#2f3542", .46) }), "fu-pendel", "transform-box:view-box;transform-origin:0px 0px;--w:2.5deg;--d:2.6s") },
  // Am Mast wird geschweißt
  { n: "antennenmonteur", ort: "turm", platz: "turm-a-dach", stufe: 2,
    bild: am(MAST + .5, ao - 4.5, .42, figur({ s: -1, mantel: "#f19a4a", hose: "#3f4654", kopf: "helm", hut: "#fdfcf9", armV: [-.9, -4.4], armH: [-.3, -3], schatten: false }))
      + `<path class="fu-funkeln" fill="#fff6c8" transform="translate(${f(MAST)} ${f(ao - 6.4)}) scale(.5)" d="${FUNKEL}"/><circle class="fu-funkeln" cx="${f(MAST)}" cy="${f(ao - 6.4)}" r=".9" fill="#ffe27a" fill-opacity=".32"/>`
      + [0, 1, 2].map(i => `<circle class="fu-auf" style="--d:.9s;--v:${-i * .3}s;--x:${(i - 1) * .9}px;--h:1.8px;--o:1" cx="${f(MAST)}" cy="${f(ao - 6.3)}" r=".09" fill="#ffd23c"/>`).join(""),
    css: `.fu-funkeln{animation:fu-funkeln 2.4s steps(1,end) infinite}@keyframes fu-funkeln{0%,8%,16%,24%,32%{opacity:1}4%,12%,20%,28%,36%,100%{opacity:0}}` },
];
