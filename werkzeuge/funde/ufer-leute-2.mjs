// Fundstücke am Rheinufer, Teil 1: wer unterwegs ist (Leute, Fahrzeuge, Tiere). Regeln und Bausteine: hilfen.mjs.
import { f, am, dreh, fahrt, hinher, figur, vogel, rad, FUSS, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E, schatten, amUfer } from "./hilfen.mjs";
import { geht, steht, pendel, hund, katze, taube, moewe, raedchen } from "./teile.mjs";

const fuchs = () => {
  const bein = (x, kl) => dreh(kl, x, -1, L(`M${x} -1V-.06`, "#5a3a26", .26));
  return `<g class="fu-geht" style="--takt:.24s">` + schatten(2) + F("M-1.3 -1.5Q-2.6 -2 -3.6 -1.2Q-3.3 -.5 -2.3 -.7Q-1.6 -.9 -1.2 -1.1Z", "#d9772e") + F("M-3.6 -1.2Q-3.3 -.5 -2.6 -.66Q-2.9 -1.1 -2.9 -1.5Q-3.3 -1.5 -3.6 -1.2Z", "#fdfcf9")
    + bein(-1, "fu-b2") + bein(.8, "fu-b1") + E(0, -1.3, 1.5, .5, "#d9772e") + E(.2, -1.08, 1, .26, "#f3dcc4") + bein(-.7, "fu-b1") + bein(1.1, "fu-b2")
    + F("M1.1 -1.9Q1.5 -2.3 2 -1.9L2.9 -1.45L2 -1.2Q1.4 -1.2 1.1 -1.5Z", "#d9772e") + F("M1.2 -2L1.25 -2.7L1.65 -2.15ZM1.6 -2.1L1.9 -2.6L2 -1.95Z", "#5a3a26") + F("M2 -1.2L2.9 -1.45L2.2 -1.5Z", "#fdfcf9") + `<circle cx="2.9" cy="-1.46" r=".1" fill="${TINTE}"/><circle cx="1.95" cy="-1.72" r=".07" fill="${TINTE}"/></g>`;
};

export default [
  // Gassi gehen: Der Hund zieht voraus
  { n: "gassi", ort: "ufer", platz: "ufer-weg", wetter: "sbr", spiegeln: true,
    bild: hinher(geht(-2.6, { mantel: "#7a6a9a", hose: "#3f3a44", kopf: "muetze", hut: "#f4c542", haar: "#4a3a2e", armV: [1.25, -2.7] }) + L("M-.95 -3.5Q1.7 -1.7 4.05 -1.9", "#c8102e", .09)
      + am(2.6, 0, 1.05, hund({ halsband: "#c8102e" })), { von: 712, bis: 754, d: 34, y: FUSS }) },
  { n: "igel", ort: "ufer", platz: "ufer-weg", zeit: "h", wetter: "sbr", spiegeln: true,
    bild: hinher(am(0, 0, 1.25, `<g class="fu-geht" style="--takt:.16s">` + schatten(1.3) + dreh("fu-b1", -.5, -.3, L("M-.5 -.3V-.04", TINTE, .2)) + dreh("fu-b2", .5, -.3, L("M.5 -.3V-.04", TINTE, .2))
      + F("M-1.2 -.25Q-1.3 -1.5 0 -1.55Q1 -1.5 1.3 -.6L1.9 -.42Q1.6 -.2 1.1 -.2H-1Z", "#c9a67c") + F("M-1.25 -.3L-1.6 -.75L-1.2 -.8L-1.45 -1.3L-1 -1.2L-1.05 -1.75L-.6 -1.5L-.5 -2L-.15 -1.6L.15 -2.05L.35 -1.6L.75 -1.9L.75 -1.4L1.15 -1.5L1 -1L1.3 -.6Q.6 -.9 .2 -.3Z", "#6b4a32")
      + `<circle cx="1.9" cy="-.44" r=".12" fill="${TINTE}"/><circle cx="1.35" cy="-.66" r=".08" fill="${TINTE}"/></g>`), { von: 708, bis: 738, d: 52, y: FUSS }) },
  // Winter: Ein Kind wird auf dem Schlitten gezogen
  { n: "schlittenkind", ort: "ufer", platz: "ufer-weg", zeit: "w", wetter: "n", spiegeln: true,
    bild: hinher(geht(3, { mantel: "#3f7a52", hose: "#3f3a44", kopf: "muetze", hut: "#d6243a", armH: [-1.15, -2.5] }) + L("M1.5 -3.25L-1.6 -1.3", "#8a7460", .1)
      + L("M-5.2 -.12H-1.7Q-1.2 -.2 -1.2 -.9M-4.7 -.12V-1M-2.4 -.12V-1", "#8a5a3c", .2) + F("M-5.3 -1.2H-1.6v.3H-5.3Z", "#b07a4a")
      + am(-3.9, -1.25, .95, figur({ sitzen: true, mantel: "#e9506b", hose: "#4b5261", kopf: "muetze", hut: "#f4c542", armV: [1, -4.6], schatten: false }), "fu-pendel", "transform-box:fill-box;transform-origin:50% 100%;--w:3deg;--d:.7s"),
      { von: 712, bis: 754, d: 38, y: FUSS }) },
  // Regen: zu zweit unter einem Schirm
  { n: "schirmpaar", ort: "ufer", platz: "ufer-weg", wetter: "r", spiegeln: true,
    bild: hinher(geht(-1.15, { mantel: "#4f8fd0", hose: "#3f4654", kopf: "lang", haar: "#6b4a2e", armV: [.95, -3.45] }) + geht(1.1, { mantel: "#8a6b4f", hose: "#3f3a44", kopf: "kurz", haar: "#2a211c", haut: HAUT[1] })
      + L("M.1 -4.5V-10.2", TINTE, .16) + F("M-4.2 -8.3Q.1 -12.6 4.4 -8.3Q3.3 -9 2.25 -8.3Q1.2 -9 .1 -8.3Q-1 -9 -2.05 -8.3Q-3.1 -9 -4.2 -8.3Z", "#d6243a") + F("M.1 -10.42Q2.6 -10.2 4.4 -8.3Q3.3 -9 2.25 -8.3Q1.6 -9.6 .1 -10.42Z", "#000", `opacity=".12"`)
      + [-4.1, -2, 2.3, 4.3].map((x, i) => `<path class="fu-auf" style="--d:1.1s;--v:${-i * .27}s;--x:0px;--h:2.4px;--o:.8" fill="none" stroke="#8fa9be" stroke-width=".12" stroke-linecap="round" d="M${x} -8.1v.5"/>`).join(""),
      { von: 712, bis: 754, d: 36, y: FUSS }) },
  // Freitag, der 13.: Eine schwarze Katze läuft durchs Bild
  { n: "schwarze-katze", ort: "ufer", platz: "ufer-weg", wetter: "sbrn", am: "fr13", stufe: 3,
    bild: fahrt(am(0, 0, 1.3, katze()), { von: 500, bis: 780, d: 36, v: -5, y: FUSS }) },
  // Eichhörnchen knabbert eine Nuss
  { n: "eichhoernchen", ort: "ufer", platz: "ufer-*", zeit: "hw", wetter: "sbn",
    bild: amUfer(am(0, 0, 1.5, schatten(1) + `<g class="fu-huepf" style="--d:5s;--h:-.6px">` + pendel(-.5, -.3, F("M-.5 -.2Q-1.9 -.3 -1.8 -1.8Q-1.7 -3 -.7 -2.9Q-.2 -2.8 -.4 -2.2Q-1.1 -2.3 -1 -1.6Q-.9 -.8 -.2 -.5Z", "#b5623a"), 5, 1.3)
      + E(0, -.8, .6, .82, "#c97a48") + E(.2, -.7, .3, .55, "#f1dcc4") + E(.2, -.1, .5, .16, "#b5623a")
      + `<g class="fu-eich-kopf"><circle cx=".35" cy="-1.75" r=".46" fill="#c97a48"/>` + F("M.1 -2.1L.12 -2.6L.42 -2.2Z", "#b5623a") + `<circle cx=".55" cy="-1.82" r=".07" fill="${TINTE}"/><circle cx=".82" cy="-1.66" r=".06" fill="${TINTE}"/>`
      + L("M.3 -1.2L.75 -1.4", "#b5623a", .16) + `<circle cx=".86" cy="-1.42" r=".2" fill="#8a5a2c"/></g></g>`)),
    css: `.fu-eich-kopf{animation:fu-eich 1.1s steps(2,end) infinite}@keyframes fu-eich{from{translate:0 0}to{translate:0 .09px}}` },
  // Eine Möwe hat eine Brezel erbeutet, die zweite will sie haben
  { n: "moewe-brezel", ort: "ufer", platz: "ufer-*",
    bild: amUfer(`<g class="fu-mb-lauf">` + am(1.6, 0, 1.7, moewe(1) + `<g transform="translate(1.2 -.86) scale(.5)">` + L("M0 .1C-1 -1 -1.2 .9 0 .1C1.2 .9 1 -1 0 .1M-.8 -.3L.6 .7M.8 -.3L-.6 .7", "#b9773a", .28) + `</g>`, "fu-pendel", "transform-box:fill-box;transform-origin:50% 100%;--w:5deg;--d:.22s")
      + am(-2.6, 0, 1.6, moewe(1), "fu-huepf", "--d:1.2s;--h:-.35px;--x:.3px") + `</g>`),
    css: `.fu-mb-lauf{animation:fu-mb-lauf 9s ease-in-out infinite alternate}@keyframes fu-mb-lauf{from{translate:-3.5px 0}to{translate:3.5px 0}}` },
  // Frisbee: Wurf und Sprung
  { n: "frisbeehund", ort: "ufer", platz: "ufer-*", zeit: "fs", stufe: 2,
    bild: amUfer(steht(-5.5, { mantel: "#f19a4a", hose: "#4b5261", kopf: "kappe", hut: "#d6243a", armV: [1.25, -3.6], klV: "fu-fris-arm", kurzarm: true }) + `<g class="fu-fris-hund">` + am(4.4, 0, 1.05, hund({ farbe: "#f1ede4", dunkel: "#3d3934", gehen: false, maul: `<g class="fu-fris-maul">` + E(2.86, -2.02, .7, .2, "#6fb0e6") + E(2.86, -2.08, .4, .09, "#fff", `opacity=".6"`) + `</g>` })) + `</g>`
      + `<g class="fu-fris">` + E(-3.6, -4.8, .7, .2, "#6fb0e6") + E(-3.6, -4.86, .4, .09, "#fff", `opacity=".6"`) + `</g>`),
    css: `.fu-fris{animation:fu-fris 3.6s linear infinite}@keyframes fu-fris{0%{translate:0 0;opacity:1}7%{translate:-1.5px 1px;opacity:1;animation-timing-function:ease-in}13%{translate:.8px -.5px}30%{translate:4.6px -2.3px}46%{translate:8.9px -.5px;opacity:1}47%,95%{translate:8.9px -.5px;opacity:0}95.1%{translate:0 0;opacity:0}100%{translate:0 0;opacity:1}}
.fu-fris-arm{animation:fu-fris-arm 3.6s ease-in-out infinite}@keyframes fu-fris-arm{0%,100%{rotate:0deg}7%{rotate:44deg}13%{rotate:-30deg}24%{rotate:-44deg}50%{rotate:0deg}}
.fu-fris-maul{animation:fu-fris-maul 3.6s linear infinite}@keyframes fu-fris-maul{0%,46%,95%,100%{opacity:0}47%,90%{opacity:1}}
.fu-fris-hund{animation:fu-fris-hund 3.6s ease-out infinite}@keyframes fu-fris-hund{0%,34%,66%,100%{translate:0 0;rotate:0deg}48%{translate:.3px -2.3px;rotate:-14deg}}` },
  // Mähroboter zieht seine Bahnen – mit blindem Passagier
  { n: "maehroboter", ort: "ufer", platz: "ufer-*", zeit: "fs",
    bild: amUfer(`<g class="fu-maeh">` + schatten(1.6) + F("M-1.7 -.3Q-1.7 -1.2 -.6 -1.25H.9Q1.9 -1.1 1.9 -.3Z", "#7f8f86") + F("M-1.2 -.9Q-.9 -1.25 -.4 -1.25H.5Q.2 -.85 -.2 -.85Z", "#5f6f66") + `<circle class="fu-blink" style="--d:.7s" cx="1.4" cy="-.75" r=".14" fill="#8ccf7e"/>`
      + raedchen(-1, .34, .5) + raedchen(1.15, .26, .4) + am(-.3, -1.25, 1.1, vogel({ farbe: "#7a6a58" }))
      + [0, 1, 2].map(i => `<path class="fu-auf" style="--d:.9s;--v:${-i * .3}s;--x:-1.4px;--h:-1px;--o:.9" fill="#7fb65f" d="M-1.8 -.3l.24 -.3l.1 .3Z"/>`).join("") + `</g>`),
    css: `.fu-maeh{animation:fu-maeh 14s ease-in-out infinite alternate}@keyframes fu-maeh{from{translate:-5.5px 0}to{translate:5.5px 0}}` },
  // Tauben picken Krümel
  { n: "tauben", ort: "ufer", platz: "ufer-*", wetter: "sbr",
    bild: amUfer(am(-3.6, 0, 1.5, taube(1, 0)) + am(-.8, 0, 1.6, taube(-1, -1.3)) + am(1.6, 0, 1.45, taube(1, -2.2, 24)) + am(4.3, 0, 1.55, taube(-1, -.6), "fu-huepf", "--d:4.4s;--h:-.5px;--x:-.5px")
      + F(kreis(-2, -.12, .1) + kreis(.3, -.1, .09) + kreis(2.9, -.12, .1) + kreis(.9, -.14, .08), "#e8d2a0")) },
];
