// Fundstücke am Rheinufer, Teil 2: kleine Szenen an einem festen Platz (höchstens 16 breit, um x = 0 gezeichnet).
import { f, am, dreh, figur, vogel, rad, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E, schatten, amUfer } from "./hilfen.mjs";
import { geht, ruhig, pendel, wipp } from "./teile.mjs";

const HERZ = "M0 .9C-.8 .3 -1 -.1 -1 -.4C-1 -.75 -.75 -1 -.45 -1C-.25 -1 -.1 -.88 0 -.7C.1 -.88 .25 -1 .45 -1C.75 -1 1 -.75 1 -.4C1 -.1 .8 .3 0 .9Z";

const NOTE = "M0 0a.34 .25 0 1 1 -.02 -.3V-1.5l.8 -.2v.36l-.6 .16V0";

const FUNKEL = "M0 -1.6L.42 -.42L1.6 0L.42 .42L0 1.6L-.42 .42L-1.6 0L-.42 -.42Z";

// Laubbaum in den Farben der Jahreszeit (nur für Frühling bis Herbst – im Winter stehen die echten Bäume kahl)
const baum = (x, h = 10, g = 2.6) => F(rechteck(x - .32, -h + g * .6, .64, h - g * .6), "#8a7d6e") + `<path style="fill:var(--ba,#8da582)" d="${kreis(x, -h, g) + kreis(x - g * .64, -h + g * .34, g * .62) + kreis(x + g * .68, -h + g * .3, g * .58)}"/><path style="fill:var(--bh,#a8bb9b)" d="${kreis(x - g * .3, -h - g * .32, g * .46)}"/>`;

const auf = (innen, { d = 4, v = 0, x = .6, h = -4, o = .9 } = {}) => `<g class="fu-auf" style="--d:${d}s;--v:${v}s;--x:${x}px;--h:${h}px;--o:${o}">${innen}</g>`;

const weste = F("M-.72 -1.95L-.66 -3.5Q-.66 -3.98 -.2 -3.98H.2Q.66 -3.98 .66 -3.5L.72 -1.95Z", "#f19a4a") + F("M-.7 -2.75h1.4v.26h-1.4ZM-.71 -2.3h1.42v.2h-1.42Z", "#f6f0c8");

const becher = (x, y) => F(`M${f(x - .16)} ${f(y - .5)}h.32l-.05 .5h-.22Z`, "#fdfcf9") + F(rechteck(x - .18, y - .56, .36, .08), "#5f564c");

const kelch = (x, y, wein = "#f1e2a0") => F(`M${f(x - .2)} ${f(y - 1)}h.4q0 .5 -.2 .5t-.2 -.5Z`, wein);

const glas = (x, y, wein) => L(`M${x} ${y}v-.5M${f(x - .16)} ${y}h.32`, "#dfe8ec", .07) + kelch(x, y, wein);

const bank = (x1, x2, h = 2.2) => F(rechteck(x1, -h, x2 - x1, .24), "#9a6e44") + F(rechteck(x1 + .1, -h - 1.55, x2 - x1 - .2, .22) + rechteck(x1 + .1, -h - 1, x2 - x1 - .2, .22), "#8a5f38") + L(`M${x1 + .5} 0V${-h - 1.5}M${x2 - .5} 0V${-h - 1.5}`, "#5f564c", .2);

const EIS = `.fu-eis-arm{animation:fu-eis 2.2s ease-in-out infinite}@keyframes fu-eis{0%,55%,100%{rotate:0deg}70%,85%{rotate:-9deg}}`;

export default [
  // Winter: Meisen am Futterhaus
  { n: "vogelhaus", ort: "ufer", platz: "ufer-*", zeit: "w", wetter: "sbn",
    bild: amUfer(F("M-.16 0V-4.5h.32V0Z", "#8a5f38") + F("M-1.7 -4.8H1.7v.3H-1.7Z", "#a9764a") + L("M-1.3 -4.8V-6M1.3 -4.8V-6", "#8a5f38", .16) + F("M-2.1 -5.9L0 -7.3L2.1 -5.9Z", "#a8432f") + `<path class="fu-vh-schnee" fill="#fdfdfd" d="M-2.1 -5.9L0 -7.3L2.1 -5.9Q1 -6.9 0 -7.6Q-1 -6.9 -2.1 -5.9Z"/>`
      + F(kreis(-.4, -4.9, .1) + kreis(.2, -4.92, .1) + kreis(.6, -4.9, .1), "#e8d2a0")
      + am(-.7, -4.8, 1.05, `<g class="fu-pick" style="--d:1.6s;--w:30deg">${vogel({ farbe: "#5f8fb5", bauch: "#f4d35a", schnabel: TINTE })}</g>`)
      + `<g class="fu-vh-flug">` + am(2.6, -4.8, 1.05, vogel({ s: -1, farbe: "#6f8f4e", bauch: "#f4d35a", schnabel: TINTE })) + `</g>`
      + [0, 1].map(i => `<circle class="fu-auf" style="--d:1.9s;--v:${-i}s;--x:${i ? -.4 : .3}px;--h:4.4px;--o:1" cx="${i ? -.3 : .5}" cy="-4.4" r=".09" fill="#c9a67c"/>`).join("")),
    css: `.fu-vh-schnee{display:none}.intro[data-wetter="schnee"] .fu-vh-schnee{display:inline}
.fu-vh-flug{animation:fu-vh 5.5s ease-in-out infinite}@keyframes fu-vh{0%,45%,100%{translate:0 0}60%{translate:3px -3.5px}72%{translate:5.5px -2px}85%{translate:2px -1.5px}}` },
  // Herbst: Drachen steigen lassen
  { n: "drachenkind", ort: "ufer", platz: "ufer-*", zeit: "h",
    bild: amUfer(am(-2, 0, 1, dreh("fu-dk-kind", 0, 0, figur({ mantel: "#f19a4a", hose: "#4b5261", kopf: "muetze", hut: "#4f8fd0", armV: [1.15, -3.5], armH: [.95, -3.2] }))) + `<g class="fu-dk-drachen">` + L("M-.85 -3.5Q1.6 -8.6 4.6 -11.6", "#857d70", .05)
      + `<g transform="translate(4.6 -12.6) rotate(24)"><g class="fu-dk-tanz">` + F("M0 -1.6L1.2 0L0 2.2L-1.2 0Z", "#e9506b") + F("M0 -1.6L1.2 0H0Z", "#f4c542") + F("M0 0H-1.2L0 2.2Z", "#6fb0e6") + L("M0 -1.6V2.2M-1.2 0H1.2", "#fff", .05, `opacity=".5"`)
      + dreh("fu-pendel", 0, 2.2, L("M0 2.2q-.5 .8 .1 1.5t-.2 1.4", "#857d70", .07) + F("M-.3 3.2l.6 .2l-.5 .3ZM.3 4.4l-.6 .2l.5 .3Z", "#f4c542") + F("M-.2 5l.5 .2l-.45 .25Z", "#e9506b"), "--w:13deg;--d:.85s") + `</g></g></g>`),
    css: `.fu-dk-kind{animation:fu-dk 2.3s ease-in-out infinite alternate}@keyframes fu-dk{from{rotate:-4.5deg}to{rotate:-1deg}}
.fu-dk-drachen{transform-box:view-box;transform-origin:-.85px -3.5px;animation:fu-dkd 2.3s ease-in-out infinite alternate}@keyframes fu-dkd{from{rotate:-5deg}to{rotate:6deg}}
.fu-dk-tanz{transform-box:view-box;transform-origin:0px 0px;animation:fu-dkt 1.3s ease-in-out infinite alternate}@keyframes fu-dkt{from{rotate:-9deg}to{rotate:8deg}}` },
  // Boule am Rheinufer
  { n: "boule", ort: "ufer", platz: "ufer-*", zeit: "fsh",
    bild: amUfer(am(-5.6, 0, 1.3, figur({ mantel: "#5f8a6e", hose: "#5a5248", kopf: "hut", hut: "#e6d2a2", haar: "#b9b1a5", armV: [.9, -2.4], klV: "fu-boule-arm" }))
      + ruhig(6.8, { s: -1, mantel: "#8a6b4f", hose: "#4b5261", kopf: "kappe", hut: "#3d3934", haar: "#9a9288", armV: [-.7, -2.9], armH: [.3, -2.9] }, 1.3, 3.6)
      + `<circle class="fu-boule-kugel" cx="-4.3" cy="-3.1" r=".3" fill="#aab4bb" stroke="#6f7a82" stroke-width=".07"/>` + F(kreis(3.4, -.3, .3) + kreis(4.6, -.3, .3), "#aab4bb") + F(kreis(4, -.16, .15), "#e9506b")),
    css: `.fu-boule-arm{animation:fu-boule-a 4.5s ease-in-out infinite}@keyframes fu-boule-a{0%,60%,100%{rotate:0deg}8%{rotate:40deg}16%{rotate:-70deg}30%{rotate:0deg}}
.fu-boule-kugel{animation:fu-boule-k 4.5s linear infinite}@keyframes fu-boule-k{0%,15%{translate:0 0;opacity:0}16%{translate:0 0;opacity:1}24%{translate:2.4px -1.9px}32%{translate:4.8px -1.6px}40%{translate:6.4px 2.8px}52%{translate:7.4px 2.8px}90%{translate:7.4px 2.8px;opacity:1}96%,100%{translate:7.4px 2.8px;opacity:0}}` },
  // Tai-Chi am Morgen
  { n: "taichi", ort: "ufer", platz: "ufer-*", zeit: "fs", stufe: 2,
    bild: amUfer([[-4.6, "#f6efe1", "kurz", "#b9b1a5", 0], [0, "#a9c9de", "dutt", "#3b2a22", 4], [4.6, "#f3d2c4", "glatze", "#000", 1]].map(([x, m, k, h, hi]) =>
      am(x, 0, 1.2, figur({ mantel: m, hose: "#5a5248", kopf: k, haar: h, haut: HAUT[hi], armV: [1.35, -3.5], armH: [-1.3, -3.4], klV: "fu-tc-a", klH: "fu-tc-b" }), "fu-tc", "")).join("")),
    css: `.fu-tc{transform-box:view-box;transform-origin:0px 0px;animation:fu-tc 6s ease-in-out infinite alternate}@keyframes fu-tc{from{rotate:-3deg;translate:-.15px 0}to{rotate:3deg;translate:.15px 0}}
.fu-tc-a{animation:fu-tca 6s ease-in-out infinite alternate}@keyframes fu-tca{from{rotate:28deg}to{rotate:-48deg}}
.fu-tc-b{animation:fu-tcb 6s ease-in-out infinite alternate}@keyframes fu-tcb{from{rotate:-40deg}to{rotate:30deg}}` },
  // Liegestuhl mit Sonnenschirm
  { n: "liegestuhl", ort: "ufer", platz: "ufer-*", zeit: "s", wetter: "s",
    bild: amUfer(E(0, -.1, 5.4, .36, "#ead9ad") + L("M3.2 0V-7.6", "#857d70", .16) + F("M-.4 -7.2Q3.2 -10.2 6.8 -7.2Z", "#f4c542") + F("M2 -7.2Q3.2 -10.2 4.4 -7.2Z", "#fdfcf9") + F("M-.4 -7.2Q.5 -8.6 2.2 -9.3Q1.2 -8.4 .9 -7.2ZM5.5 -7.2Q5.2 -8.4 4.2 -9.3Q5.9 -8.6 6.8 -7.2Z", "#fdfcf9")
      + L("M-4.6 -3.4L-1.2 0M-3.4 0L-1 -2.6M-1 -1.3H1.6V0", "#8a5f38", .2) + F("M-4.7 -3.6L-2.2 -1.1H1.7v-.3H-2Z", "#4f8fd0") + L("M-4.1 -3L-1.9 -.85", "#fdfcf9", .14)
      + L("M-3.2 -2.5L-1.7 -1.55H.3L1 -.2", "#e9506b", .62) + L("M-.2 -1.6H1.2L1.7 -.3", HAUT[0], .34) + `<circle cx="-3.6" cy="-3.6" r=".8" fill="${HAUT[0]}"/>` + F("M-4.4 -3.8a.8 .8 0 0 1 1.6 -.2Z", "#6b4a2e") + L("M-3.5 -3.6h.75", TINTE, .22)
      + dreh("fu-pendel", 1.7, -.35, E(1.95, -.4, .2, .38, HAUT[0], `transform="rotate(20 1.95 -.4)"`), "--w:12deg;--d:.6s")
      + F("M-6.6 -1.6h1.4V0h-.2v-1.4h-1V0h-.2Z", "#8a5f38") + F("M-6.2 -2.4h.6l-.1 .8h-.4Z", "#f19a4a") + L("M-5.8 -2.4l.3 -.7", "#d6243a", .07)) },
  // Offener Bücherschrank – auf dem Dach schläft die Katze
  { n: "buecherschrank", ort: "ufer", platz: "ufer-*",
    bild: amUfer(schatten(2.2, -1.5) + F("M-3.4 -7.2H.4V0H-3.4Z", "#b0483c") + F("M-3.6 -7.5H.6v.4H-3.6Z", "#8e352c") + F("M-3.1 -6.8H.1V-.4H-3.1Z", "#f3ead2")
      + [-6.6, -5, -3.4, -1.8].map((y, r) => F(rechteck(-3.1, y + 1.3, 3.2, .12), "#8e352c") + [0, 1, 2, 3, 4, 5, 6].map(i => F(rechteck(-3 + i * .44, y + (i * 3 + r) % 4 * .08, .36, 1.3 - (i * 3 + r) % 4 * .08), BUNT[(i * 2 + r * 3) % 6])).join("")).join("")
      + am(-1.5, -7.5, .62, E(0, -.5, 1.4, .55, "#d98a3d") + `<circle cx="1.2" cy="-.75" r=".5" fill="#d98a3d"/>` + F("M.9 -1.1L1 -1.6L1.3 -1.2ZM1.3 -1.2L1.6 -1.55L1.65 -1.05Z", "#d98a3d") + pendel(-1.3, -.4, L("M-1.3 -.4Q-2.2 -.3 -2.3 -1.1", "#d98a3d", .24), 12, 1.4))
      + am(3, 0, 1.3, figur({ s: -1, mantel: "#7a6a9a", hose: "#3f4654", kopf: "lang", haar: "#2a211c", haut: HAUT[4], armV: [-1, -3.4], armH: [-.8, -3.5], inHand: F("M-1.7 -4.2L-.9 -4V-3.1L-1.7 -3.3Z", "#6fb0e6") + F("M-.9 -4L-.3 -4.2V-3.3L-.9 -3.1Z", "#fdfcf9") }), "fu-wipp", "--d:2.4s;--h:-.05px")) },
  // Die Feuerwehr holt eine Katze vom Baum
  { n: "katzenrettung", ort: "ufer", platz: "ufer-*", zeit: "fsh", stufe: 2,
    bild: amUfer(baum(3, 11.5, 2.9) + L("M-3.6 0L1.6 -9M-2.5 0L2.7 -9", "#aab4bb", .16) + L([1, 2, 3, 4, 5, 6, 7, 8].map(i => `M${f(-3.6 + i * .578)} ${-i}h1.1`).join(""), "#aab4bb", .12)
      + `<g class="fu-kr">` + am(-2.1, -1.6, 1.05, figur({ mantel: "#2c3a55", hose: "#2c3a55", kopf: "helm", hut: "#d6243a", armV: [1.2, -4.4], armH: [1, -4.3], schatten: false, gehen: true, vorn: F("M-.7 -2.6h1.4v.22h-1.4Z", "#f4c542") + F("M-.7 -2.22h1.4v.14h-1.4Z", "#dfe8ec") }), "fu-geht", "--fg:1.05;--takt:.58s;--fw:.5;--fk:1.5") + `</g>`
      + am(2.6, -12.3, .6, `<g class="fu-wipp" style="--d:.5s;--h:-.1px">` + E(0, -.6, 1.2, .6, "#3d3934") + `<circle cx="-1" cy="-1" r=".55" fill="#3d3934"/>` + F("M-1.4 -1.3L-1.35 -1.9L-1 -1.5ZM-1 -1.5L-.7 -1.9L-.6 -1.3Z", "#3d3934") + `<circle cx="-1.2" cy="-1.05" r=".1" fill="#f4c542"/>` + L("M1.1 -.7Q1.9 -.9 1.8 -1.8", "#3d3934", .22) + `</g>`)
      + ruhig(-6.2, { mantel: "#d9a441", rock: true, kopf: "dutt", haar: "#b9b1a5", armV: [.6, -4.4], armH: [.3, -4.3] }, 1.2, 1.9)),
    css: `.fu-kr{animation:fu-kr 7s ease-in-out infinite alternate}@keyframes fu-kr{from{translate:0 0}to{translate:2.6px -4.5px}}` },
  // Winter: Die erste Kugel für den Schneemann
  { n: "schneekugel", ort: "ufer", platz: "ufer-*", zeit: "w", wetter: "n",
    bild: amUfer(F("M-5.6 0h7.4v.12h-7.4Z", "#dfe6ec", `class="fu-sk-spur"`) + `<g class="fu-sk">` + geht(-2.9, { mantel: "#7a6a9a", hose: "#3f4654", kopf: "muetze", hut: "#e9506b", armV: [1.3, -3], armH: [1.15, -2.8] }, 1.05, .62, "--fw:.36")
      + dreh("fu-sk-gross", 0, 0, dreh("fu-sk-roll", 0, -1.7, `<circle cx="0" cy="-1.7" r="1.7" fill="#fdfdfd" stroke="#b3c0cc" stroke-width=".1"/>` + L("M-1 -2.2q.4 -.6 1 -.5M.3 -.8q.6 .1 .9 -.4M-.9 -1q.1 .5 .5 .7M.5 -2.6q.3 .1 .4 .4", "#c9d6e2", .12))) + `</g>`
      + `<circle cx="5.6" cy="-2.2" r="2.2" fill="#fdfdfd" stroke="#b3c0cc" stroke-width=".1"/>` + F("M5.2 -4.4a2.2 2.2 0 0 1 2 3.6a3 2.2 0 0 0 -2 -3.6Z", "#c9d6e2", `opacity=".5"`) + F("M2.6 -.2l1.2 -.2l-1.2 -.25Z", "#e8862c") + F("M7.6 -.7h1.2V0H7.6ZM7.3 -.2h1.8v.2H7.3Z", TINTE)),
    css: `.fu-sk{animation:fu-sk 9s linear infinite}@keyframes fu-sk{0%{translate:-3px 0;opacity:0}6%,93%{opacity:1}100%{translate:1.6px 0;opacity:0}}
.fu-sk-roll{animation:fu-sk-r 9s linear infinite}@keyframes fu-sk-r{to{rotate:172deg}}.fu-sk-gross{animation:fu-sk-g 9s linear infinite}@keyframes fu-sk-g{from{scale:.74}to{scale:1}}
.fu-sk-spur{transform-box:fill-box;transform-origin:0 50%;animation:fu-sk-s 9s linear infinite}@keyframes fu-sk-s{0%{scale:.3 1;opacity:0}6%{opacity:.9}93%{opacity:.9}100%{scale:1 1;opacity:0}}` },
  // Stadtgärtnerin gießt das Beet
  { n: "gaertnerin", ort: "ufer", platz: "ufer-*", zeit: "fs",
    bild: amUfer(am(-3.6, 0, 1.3, figur({ mantel: "#6f8f4e", hose: "#5a5248", kopf: "hut", hut: "#e6d2a2", haar: "#8a4a2e", armV: [1.25, -2.8], klV: "fu-gg-arm", vorn: F("M-.5 -3.4H.5V-1.95H-.5Z", "#3f7a52"),
        inHand: F("M1 -3.3H2V-2.3H1Z", "#5f8fb5") + L("M2 -2.6L2.9 -3.2", "#5f8fb5", .2) + L("M1.1 -3.3Q1.5 -3.9 1.9 -3.3", "#5f8fb5", .12) }))
      + [0, 1, 2, 3].map(i => `<path class="fu-auf" style="--d:.9s;--v:${-i * .22}s;--x:${f(1.6 + i * .3)}px;--h:3.6px;--o:.9" fill="none" stroke="#8fc3e6" stroke-width=".12" stroke-linecap="round" d="M.4 -4.2l.2 .3"/>`).join("")
      + F("M.8 -.5H7L6.7 0H1.1Z", "#8a6a4a") + [[1.6, 2, 0], [2.7, 2.7, 1], [3.8, 2.2, 5], [4.9, 2.9, 4], [6, 2.1, 2]].map(([x, h, c], i) => pendel(x, -.4, L(`M${x} -.4V${-h}`, "#6f9f55", .14) + F(`M${x} ${f(-h * .6)}q.6 -.5 .8 .1q-.5 .3 -.8 -.1Z`, "#7fb65f") + F(kreis(x - .32, -h, .3) + kreis(x + .32, -h, .3) + kreis(x, -h - .32, .3) + kreis(x, -h + .32, .3), BUNT[c]) + F(kreis(x, -h, .2), "#f4e3b0"), 4, 1.5 + i * .2, -i * .4)).join("")),
    css: `.fu-gg-arm{animation:fu-gg 3s ease-in-out infinite alternate}@keyframes fu-gg{from{rotate:-4deg}to{rotate:12deg}}` },
  // Litfaßsäule: Ein neues Plakat wird geklebt
  { n: "litfass", ort: "ufer", platz: "ufer-*",
    bild: amUfer(schatten(2.2, 1.4) + F("M-.2 -7.6H3V0H-.2Z", "#e6dfd2") + F("M2.2 -7.6H3V0H2.2Z", "#000", `opacity=".1"`) + F("M-.5 -8H3.3v.44H-.5Z", "#7f8f86") + F("M-.2 -8Q1.4 -9.2 3 -8Z", "#6f7f76") + F("M-.4 -.4H3.2V0H-.4Z", "#7f8f86")
      + F("M.1 -7.2H1.4V-5.2H.1Z", "#6fb0e6") + F("M1.6 -7.2H2.8V-5.6H1.6Z", "#f4c542") + F("M1.6 -5.3H2.8V-3H1.6Z", "#8ccf7e") + F("M.1 -2.7H1.4V-.8H.1Z", "#f19a4a") + F("M1.6 -2.7H2.8V-.8H1.6Z", "#b07cd8")
      + F("M.1 -5H1.4V-3H.1Z", "#fdfcf9") + F("M.3 -3.9a.45 .45 0 0 1 .9 0Z", "#c8102e") + F("M.3 -3.9h.9v.22H.3ZM.3 -3.5h.9v.12H.3Z", TINTE)
      + am(-2.4, 0, 1.3, figur({ mantel: "#5a6a7a", hose: "#4b5261", kopf: "kappe", hut: "#d6243a", armV: [1.3, -4.1], klV: "fu-lit-arm", inHand: L("M1.3 -4.1L1.9 -4.6", "#6b4a2c", .12) + F("M1.8 -4.9h.5v.4h-.5Z", "#e6d2a2") }))
      + F("M-4.6 -1H-3.6L-3.75 0H-4.45Z", "#8f9aa3") + L("M-4.55 -1Q-4.1 -1.7 -3.65 -1", "#6f7a82", .09)),
    css: `.fu-lit-arm{animation:fu-lit 1.1s ease-in-out infinite alternate}@keyframes fu-lit{from{rotate:-14deg}to{rotate:12deg}}` },
];
