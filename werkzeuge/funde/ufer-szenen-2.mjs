// Fundstücke am Rheinufer, Teil 2: kleine Szenen an einem festen Platz (höchstens 16 breit, um x = 0 gezeichnet).
import { f, am, dreh, figur, vogel, rad, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E, schatten, amUfer } from "./hilfen.mjs";
import { steht, ruhig, pendel, hund, wipp, schaukel } from "./teile.mjs";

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
  // Seifenblasen
  { n: "seifenblasen", ort: "ufer", platz: "ufer-*", zeit: "fs",
    bild: amUfer(am(-3.4, 0, 1, figur({ mantel: "#b07cd8", hose: "#4b5261", kopf: "zopf", haar: "#3b2a22", haut: HAUT[4], armV: [1.05, -4.3], inHand: L("M1.05 -4.3L1.6 -4.7", "#f19a4a", .1) + `<circle cx="1.85" cy="-4.9" r=".3" fill="none" stroke="#f19a4a" stroke-width=".1"/>` }))
      + [[.5, -5.2, .5, 5, -5], [1.2, -5, .8, 7, -7], [.3, -4.6, .36, 3.5, -3], [1.6, -5.6, .62, 8.5, -4.5], [.8, -4.4, .44, 6, -8.5], [1.3, -5.3, .3, 9.5, -6.4], [.9, -5.7, .7, 4.2, -9]].map(([x, y, r, dx, dy], i) =>
        auf(`<circle cx="${f(-1.55 + x)}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".28" stroke="#fff" stroke-width=".09"/><circle cx="${f(-1.55 + x - r * .35)}" cy="${f(y - r * .35)}" r="${f(r * .2)}" fill="#fff"/>`, { d: 5.2, v: -i * .75, x: dx, h: dy, o: 1 })).join("")
      + `<g class="fu-huepf" style="--d:1.6s;--h:-1.1px">` + am(4.4, 0, .85, hund({ farbe: "#f1ede4", dunkel: "#b98a5a", gehen: false })) + `</g>`) },
  // Schaukel
  { n: "schaukel", ort: "ufer", platz: "ufer-*", zeit: "fsh",
    bild: amUfer(L("M0 -8.6L-3.4 0M0 -8.6L3.4 0M-2.2 -3H2.2", "#8a5f38", .3) + schatten(1.5)
      + dreh("fu-pendel", 0, -8.6, L("M0 -8.6V-2.5", "#857d70", .09) + F("M-.9 -2.5H.9v.26H-.9Z", "#8a5f38") + am(-.2, -.6, .95, figur({ mantel: "#f4c542", hose: "#4b5261", kopf: "zopf", haar: "#8a4a2e", armV: [.4, -4.4], armH: [.2, -4.3], schatten: false,
          beine: L("M-.26 -1.95H.94M.26 -1.95H1.46", "#4b5261", .5) + dreh("fu-schaukel-bein", 1.2, -1.95, L("M.94 -1.95V-.3M1.46 -1.95V-.3", "#4b5261", .48) + E(1.14, -.16, .42, .17, TINTE) + E(1.66, -.16, .42, .17, TINTE)) })), "--w:24deg;--d:1.35s")),
    css: `.fu-schaukel-bein{animation:fu-schaukel-b 1.35s ease-in-out infinite alternate}@keyframes fu-schaukel-b{from{rotate:-52deg}to{rotate:34deg}}` },
  // Hängematte zwischen zwei Bäumen
  { n: "haengematte", ort: "ufer", platz: "ufer-*", zeit: "s", wetter: "s",
    bild: amUfer(baum(-6.2, 10.5, 2.5) + baum(6.2, 10, 2.4) + schatten(4)
      + dreh("fu-pendel", 0, -4.8, L("M-5.9 -4.8L-4.6 -4.1M5.9 -4.8L4.6 -4.1", "#857d70", .1) + `<circle cx="-3.6" cy="-4.2" r=".8" fill="${HAUT[0]}"/>` + F("M-4.5 -4.3a.9 .9 0 0 1 1.8 -.3Z", "#f4c542") + L("M-4.7 -4.25h2.1", "#f4c542", .2)
        + F("M-4.6 -4.1Q0 -.6 4.6 -4.1Q0 -2.9 -4.6 -4.1Z", "#e9506b") + L("M-3.4 -3.25Q0 -1.5 3.4 -3.25", "#fdfcf9", .16) + dreh("fu-pendel", 3.3, -3.5, L("M3.3 -3.5L3.9 -4.6", "#4b5261", .4) + E(4, -4.75, .2, .38, TINTE), "--w:9deg;--d:.8s")
        + pendel(-1.6, -2.6, L("M-1.6 -2.6V-1.2", HAUT[0], .3), 6, 1.9), "--w:2.4deg;--d:2.8s")) },
  // Jongleur
  { n: "jongleur", ort: "ufer", platz: "ufer-*", zeit: "fsh", stufe: 2,
    bild: amUfer(steht(0, { mantel: "#7a6a9a", hose: "#d6243a", kopf: "hut", hut: "#3d3934", haar: "#4a3a2e", armV: [1.2, -3.6], armH: [-1.2, -3.6], klV: "fu-jong-a", klH: "fu-jong-b" })
      + `<g transform="translate(0 -5.1)">` + [0, 1, 2].map(i => `<g class="fu-jong-x" style="--v:${f(-i * 1.16 / 3)}s"><g class="fu-jong-y" style="--v:${f(-i * 1.16 / 3)}s"><circle r=".34" fill="${BUNT[i]}"/><circle cx="-.1" cy="-.1" r=".11" fill="#fff" opacity=".5"/></g></g>`).join("") + `</g>`
      + F("M2.6 -.4H4.6L4.4 0H2.8Z", "#3d3934") + F(kreis(3.3, -.5, .14) + kreis(3.9, -.5, .14), "#f4c542")),
    css: `.fu-jong-a,.fu-jong-b{animation:fu-jong .387s ease-in-out infinite alternate}.fu-jong-b{animation-direction:alternate-reverse}@keyframes fu-jong{from{rotate:-6deg}to{rotate:8deg}}
.fu-jong-x{animation:fu-jong-x .58s linear var(--v,0s) infinite alternate}@keyframes fu-jong-x{from{translate:1.55px 0}to{translate:-1.55px 0}}
.fu-jong-y{animation:fu-jong-y .58s linear var(--v,0s) infinite}@keyframes fu-jong-y{0%{translate:0 0;animation-timing-function:cubic-bezier(.33,.67,.67,1)}50%{translate:0 -4.6px;animation-timing-function:cubic-bezier(.33,0,.67,.33)}100%{translate:0 0}}` },
  // Picknick auf der karierten Decke – die Ameisen kommen schon
  { n: "picknick", ort: "ufer", platz: "ufer-*", zeit: "s",
    bild: amUfer(F("M-5.4 0H5.4L4.7 -.55H-4.7Z", "#d6243a") + L("M-3.4 0L-3 -.55M-1.2 0L-1.1 -.55M1.2 0L1.1 -.55M3.4 0L3 -.55M-5 -.28H5", "#fdfcf9", .14)
      + am(-2.4, 2.1, 1.25, figur({ mantel: "#4f8fd0", hose: "#5a5248", kopf: "lang", haar: "#3b2a22", schatten: false, armV: [1.1, -3.1], beine: L("M-.2 -2.05H2", "#5a5248", .5) + E(2.2, -2.15, .17, .36, TINTE), inHand: F("M.8 -3.5l.9 .2l-.9 .4Z", "#e9c58a") }))
      + am(2.4, 1.6, .95, figur({ s: -1, mantel: "#f19a4a", hose: "#4b5261", kopf: "muetze", hut: "#8ccf7e", schatten: false, armV: [-1, -3.3], beine: L("M.2 -2.05H-1.9", "#4b5261", .5) + E(-2.1, -2.15, .17, .36, TINTE), klV: "fu-eis-arm" }))
      + F("M-.4 -1.5H.9L.75 -.5H-.25Z", "#b98a5a") + L("M-.4 -1.5Q.25 -2.5 .9 -1.5", "#8a5f38", .14) + F("M3.9 -1.5h.4v1h-.4Z", "#6f8f4e") + F(kreis(1.6, -.75, .26), "#d6243a")
      + `<g class="fu-pick-ameisen">` + [0, 1, 2, 3].map(i => F(kreis(6 + i * .8, -.12, .11) + kreis(6.2 + i * .8, -.14, .09), TINTE)).join("") + F(kreis(6.1, -.36, .13), "#e8d2a0") + `</g>`),
    css: EIS + `.fu-pick-ameisen{animation:fu-pick-am 16s linear infinite}@keyframes fu-pick-am{from{translate:1.5px 0}to{translate:-2.2px 0}}` },
  // Herbst: Der Laubbläser verteilt alles neu
  { n: "laubblaeser", ort: "ufer", platz: "ufer-*", zeit: "h",
    bild: amUfer(am(-4.6, 0, 1.3, figur({ mantel: "#5a6a7a", kopf: "kappe", hut: "#3d3934", haut: HAUT[1], vorn: weste, armV: [1.2, -2.7], armH: [.7, -2.9], inHand: F("M.5 -3.2H1.6V-2.3H.5Z", "#f19a4a") + L("M1.6 -2.75L2.9 -2.2", TINTE, .3) }), "fu-pendel", "transform-box:view-box;transform-origin:0px 0px;--w:2.5deg;--d:1.4s")
      + [[0, 5, -2.5], [1, 7, -4.5], [2, 8.5, -1.5], [3, 6, -5.5], [0, 9.5, -3.3], [2, 4.5, -.6]].map(([c, dx, dy], i) =>
        auf(F("M-.8 -2.9C-.5 -3.6 .3 -3.8 1 -3.5C.9 -2.8 .3 -2.2 -.4 -2.25Z", ["#d98a3d", "#c9642f", "#e0b04a", "#b5532e"][c], `transform="rotate(${i * 50} 0 -3)"`), { d: 1.7, v: -i * .28, x: dx, h: dy + 2, o: 1 })).join("")
      + E(5.2, -.35, 2.4, .9, "#c9642f") + E(4.6, -.7, 1.3, .6, "#e0b04a") + E(6.1, -.5, 1, .5, "#d98a3d")) },
  // Schneeballschlacht
  { n: "schneeballschlacht", ort: "ufer", platz: "ufer-*", zeit: "w", wetter: "n",
    bild: amUfer(E(-3.6, -.5, 1.6, 1.1, "#fdfdfd") + E(4, -.6, 1.8, 1.3, "#fdfdfd") + E(4.4, -1.2, 1, .8, "#eef2f5")
      + am(-6, 0, 1, figur({ mantel: "#d6243a", hose: "#3f4654", kopf: "muetze", hut: "#f4c542", armV: [.9, -4.6], klV: "fu-sb-a" }))
      + am(6.3, 0, 1, figur({ s: -1, mantel: "#4f8fd0", hose: "#3f3a44", kopf: "muetze", hut: "#8ccf7e", armV: [-.9, -4.6], klV: "fu-sb-b" }), "fu-sb-duck", "")
      + `<circle class="fu-sb-1" cx="-5" cy="-4.8" r=".34" fill="#fff" stroke="#b3c0cc" stroke-width=".08"/><circle class="fu-sb-2" cx="5.3" cy="-4.8" r=".34" fill="#fff" stroke="#b3c0cc" stroke-width=".08"/>`),
    css: `.fu-sb-1{animation:fu-sbs1 3.2s linear infinite}.fu-sb-2{animation:fu-sbs2 3.2s linear infinite}
@keyframes fu-sbs1{0%,8%{translate:0 0;opacity:1}18%{translate:3.4px -2.3px}28%{translate:6.8px -2.6px}38%{translate:10px -.6px;opacity:1}41%,100%{translate:10.4px .4px;opacity:0}}
@keyframes fu-sbs2{0%,50%{translate:0 0;opacity:0}52%,58%{translate:0 0;opacity:1}68%{translate:-3.4px -2.3px}78%{translate:-6.8px -2.6px}88%{translate:-9.8px -.4px;opacity:1}91%,100%{translate:-10.2px .5px;opacity:0}}
.fu-sb-a{animation:fu-sba 3.2s ease-out infinite}@keyframes fu-sba{0%{rotate:-50deg}8%,100%{rotate:20deg}}
.fu-sb-b{animation:fu-sbb 3.2s ease-out infinite}@keyframes fu-sbb{0%,50%{rotate:-20deg}51%{rotate:50deg}58%,100%{rotate:-20deg}}
.fu-sb-duck{animation:fu-sbd 3.2s ease-in-out infinite}@keyframes fu-sbd{0%,26%,48%,100%{translate:0 0}36%{translate:0 .9px}}` },
  // Regen: In die Pfütze springen
  { n: "pfuetze", ort: "ufer", platz: "ufer-*", wetter: "r",
    bild: amUfer(E(0, -.08, 3.6, .32, "#9fb4c4") + E(-.8, -.12, 1.6, .12, "#dfe9f0")
      + `<g class="fu-pf-kind">` + am(0, 0, 1.05, figur({ mantel: "#f4c542", hose: "#4b5261", kopf: "kapuze", hut: "#f4c542", schuh: "#d6243a", armV: [1.1, -3.3], armH: [-1.1, -3.3], klV: "fu-pf-av", klH: "fu-pf-ah", schatten: false })) + `</g>`
      + [[-1, -1.2, -2.6], [1, 1.2, -2.6], [-1, -2.4, -1.4], [1, 2.4, -1.4], [-1, -.5, -3.2], [1, .5, -3.2]].map(([s, x, y], i) => `<circle class="fu-pf-tr" style="--x:${x}px;--y:${y}px" cx="${s * .7}" cy="-.3" r="${i < 4 ? .2 : .15}" fill="#dfe9f0" stroke="#8fa9be" stroke-width=".06"/>`).join("")),
    css: `.fu-pf-kind{transform-box:view-box;transform-origin:0px 0px;animation:fu-pf 1.7s linear infinite}@keyframes fu-pf{0%,100%{translate:0 0;scale:1 1}6%{translate:0 0;scale:1.04 .9;animation-timing-function:cubic-bezier(.33,.67,.67,1)}28%{translate:0 -2.3px;scale:.98 1.03;animation-timing-function:cubic-bezier(.33,0,.67,.33)}50%{translate:0 0;scale:1 1}55%{translate:0 0;scale:1.06 .88}66%{translate:0 0;scale:1 1}}
.fu-pf-av{animation:fu-pf-a 1.7s ease-in-out infinite}.fu-pf-ah{animation:fu-pf-b 1.7s ease-in-out infinite}@keyframes fu-pf-a{0%,60%,100%{rotate:14deg}28%{rotate:-46deg}}@keyframes fu-pf-b{0%,60%,100%{rotate:-14deg}28%{rotate:46deg}}
.fu-pf-tr{animation:fu-pft 1.7s ease-out infinite}@keyframes fu-pft{0%,46%{translate:0 0;opacity:0}50%{opacity:1}72%{translate:var(--x) var(--y);opacity:.9}95%,100%{translate:calc(var(--x) * 1.3) -.1px;opacity:0}}` },
  // Wochenmarkt (Dienstag, Freitag, Samstag)
  { n: "marktstand", ort: "ufer", platz: "ufer-*", tage: "256",
    bild: amUfer(schatten(4, -1.5) + ruhig(-2, { mantel: "#3f7a52", kopf: "dutt", haar: "#b9b1a5", armV: [1.2, -3.2], schatten: false, vorn: F("M-.5 -3.5H.5V-1.95H-.5Z", "#fdfcf9") }, 1.3, 3) + L("M-5.6 0V-7M2.4 0V-7", "#8a5f38", .22)
      + F("M-6.2 -7.9H3L3.5 -6.5H-6.7Z", "#3f7a52") + F("M-4.7 -7.9h1.5l.05 1.4h-1.6ZM-1.7 -7.9h1.5l.2 1.4h-1.6ZM1.3 -7.9h1.5l.4 1.4h-1.6Z", "#fdfcf9") + L("M-6.7 -6.5q.85 .7 1.7 0t1.7 0t1.7 0t1.7 0t1.7 0t1.7 0", "#3f7a52", .16)
      + F("M-5.9 -2.9H2.7V0H-5.9Z", "#a9764a") + F("M-5.7 -3.6H-3.3L-3.1 -2.9H-5.9ZM-2.9 -3.6H-.5L-.3 -2.9H-3.1ZM-.1 -3.6H2.3L2.5 -2.9H-.3Z", "#c9a67c")
      + F(kreis(-5, -3.7, .34) + kreis(-4.4, -3.75, .34) + kreis(-3.9, -3.7, .34) + kreis(-4.7, -4.1, .34), "#d6243a") + F(kreis(-2.2, -3.72, .36) + kreis(-1.5, -3.76, .36) + kreis(-1.85, -4.15, .36), "#f19a4a") + F(kreis(.6, -3.75, .42) + kreis(1.5, -3.75, .42), "#7fb65f") + F(kreis(.6, -3.9, .2) + kreis(1.5, -3.9, .2), "#a9d68a")
      + am(5.3, 0, 1.3, figur({ s: -1, mantel: "#d9a441", hose: "#3f3a44", kopf: "lang", haar: "#6b4a2e", armV: [-1.15, -3.3], armH: [.8, -2.4], hinten: F("M.5 -2.5H1.9L1.7 -1.4H.7Z", "#b98a5a") + L("M.6 -2.5Q1.2 -3.3 1.8 -2.5", "#8a5f38", .12) + F(kreis(1, -2.6, .22), "#7fb65f") + F("M1.3 -3.3l.3 .1l-.2 .8Z", "#e9c58a") }), "fu-wipp", "--d:1.7s;--h:-.07px")) },
  // Gartenzwerg mit Laterne – gut versteckt
  { n: "gartenzwerg", ort: "ufer", platz: "ufer-*", wetter: "sbrn", stufe: 2,
    bild: amUfer(am(0, 0, .82, schatten(1) + `<g class="fu-pendel" style="transform-box:view-box;transform-origin:0px 0px;--w:3deg;--d:1.8s">` + F("M-.7 0Q-.9 -1.6 0 -1.7Q.9 -1.6 .7 0Z", "#4f8fd0") + E(-.4, -.06, .42, .16, TINTE) + E(.4, -.06, .42, .16, TINTE)
      + `<circle cx="0" cy="-2.05" r=".55" fill="${HAUT[0]}"/>` + F("M-.55 -1.95Q0 -.5 .55 -1.95Q0 -1.6 -.55 -1.95Z", "#fdfcf9") + F("M-.62 -2.2Q-.1 -4.2 .3 -3.9Q.1 -3 .62 -2.2Z", "#d6243a") + `<circle cx="-.2" cy="-2.1" r=".06" fill="${TINTE}"/><circle cx=".2" cy="-2.1" r=".06" fill="${TINTE}"/>`
      + L("M.6 -1.2L1.3 -1.6V-1.2", "#4f8fd0", .22) + F("M1.05 -1.2h.5v.6h-.5Z", "#5f564c") + `<circle class="fu-blink" style="--d:1.1s" cx="1.3" cy="-.9" r=".17" fill="#ffd77a"/></g>`
      + F("M2.1 0v-.7h.3V0Z", "#f1e8d8") + F("M1.6 -.7Q2.25 -1.6 2.9 -.7Z", "#d6243a") + F(kreis(2, -.92, .09) + kreis(2.45, -1.02, .09), "#fff"))) },
  // Fliegenpilze mit Schnecke
  { n: "pilze", ort: "ufer", platz: "ufer-*", zeit: "h", wetter: "sbr",
    bild: amUfer([[-1.6, 1.5], [0, 2.1], [1.5, 1.2]].map(([x, h]) => F(`M${f(x - .28)} 0Q${f(x - .34)} ${f(-h * .6)} ${f(x - .2)} ${f(-h + .2)}H${f(x + .2)}Q${f(x + .34)} ${f(-h * .6)} ${f(x + .28)} 0Z`, "#f1e8d8") + F(`M${f(x - h * .55)} ${f(-h + .25)}Q${x} ${f(-h * 1.75)} ${f(x + h * .55)} ${f(-h + .25)}Q${x} ${f(-h + .05)} ${f(x - h * .55)} ${f(-h + .25)}Z`, "#d6243a")
        + F(kreis(x - h * .22, -h * 1.05, h * .08) + kreis(x + h * .2, -h * 1.12, h * .07) + kreis(x, -h * 1.3, h * .07) + kreis(x + h * .32, -h * .88, h * .05), "#fff")).join("")
      + `<g class="fu-pilz-schnecke">` + F("M3 -.05Q3 -.3 3.6 -.3H5Q5.4 -.3 5.6 -.9Q5.9 -.8 5.8 -.3Q5.6 0 5.2 0H3.2Z", "#d9c08a") + `<circle cx="4.1" cy="-.75" r=".6" fill="#b98a5a"/>` + L("M4.1 -.75a.3 .3 0 1 0 .3 .3", "#8a5f38", .09) + L("M5.6 -.9L5.5 -1.3M5.75 -.85L5.85 -1.25", "#d9c08a", .07) + `</g>`),
    css: `.fu-pilz-schnecke{animation:fu-pilz 40s ease-in-out infinite alternate}@keyframes fu-pilz{from{translate:-1px 0}to{translate:1.8px 0}}` },
];
