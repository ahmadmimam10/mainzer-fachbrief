// Fundstücke am Rheinufer, Teil 2: kleine Szenen an einem festen Platz (höchstens 16 breit, um x = 0 gezeichnet).
import { f, am, dreh, figur, vogel, rad, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E, schatten, amUfer } from "./hilfen.mjs";
import { steht, ruhig, standrad, pendel, taube, wipp } from "./teile.mjs";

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
  // Angler mit Klappstuhl, Eimer und zuckender Rute
  { n: "angler", ort: "ufer", platz: "ufer-*", wetter: "sbr",
    bild: amUfer(schatten(2.2) + L("M-1.1 -2.2H1.1M-.9 -2.2L.8 0M.9 -2.2L-.8 0", "#857d70", .2)
      + F("M-3.6 -1.3H-2.2L-2.4 0H-3.4Z", "#5f8fb5") + L("M-3.55 -1.3Q-2.9 -2.1 -2.25 -1.3", "#857d70", .1) + pendel(-2.9, -1.3, F("M-2.9 -1.3L-3.2 -2L-2.6 -2Z", "#9fb0bb"), 20, .5)
      + am(-.1, 0, 1.25, figur({ sitzen: true, mantel: "#6f8f4e", hose: "#5a5248", kopf: "hut", hut: "#8a8a5a", haar: "#9a9288", armV: [1.2, -2.9], armH: [1, -2.8], schatten: false }))
      + dreh("fu-angler-rute", 1.4, -3.6, L("M.9 -3.3L7.2 -7.6", "#6b4a2c", .17) + L("M4.4 -5.7L7.2 -7.6", "#8a6238", .1) + `<circle cx="2.05" cy="-3.86" r=".3" fill="#5f564c"/><circle cx="2.05" cy="-3.86" r=".12" fill="#aab4bb"/>`
        + L("M7.2 -7.6Q7.5 -3 7.4 1.1", "#fdfcf9", .06) + `<g class="fu-angler-pose">` + E(7.4, 1.25, .2, .3, "#d6243a") + F("M7.2 1.25a.2 .3 0 0 1 .4 0Z", "#fdfcf9") + L("M7.4 .95v-.3", TINTE, .05) + `</g>`)),
    css: `.fu-angler-rute{animation:fu-angler 6.5s ease-in-out infinite}@keyframes fu-angler{0%,100%{rotate:-.8deg}28%{rotate:.9deg}56%{rotate:-.7deg}76%{rotate:.5deg}79%{rotate:-3.6deg}82%{rotate:.2deg}85%{rotate:-2.8deg}90%{rotate:.4deg}}
.fu-angler-pose{animation:fu-angler-p 6.5s ease-in-out infinite}@keyframes fu-angler-p{0%,74%,92%,100%{translate:0 0}79%{translate:0 .5px}82%{translate:0 .1px}85%{translate:0 .4px}}` },
  // Auf der Bank liest jemand das Boniblatt
  { n: "zeitungsleser", ort: "ufer", platz: "ufer-*",
    bild: amUfer(bank(-3.4, 3.4) + am(-.9, 0, 1.25, figur({ sitzen: true, mantel: "#8a6b4f", hose: "#4b5261", kopf: "hut", hut: "#5a5248", haar: "#b9b1a5", armV: [1.2, -3.1], armH: [1.05, -3.3], schatten: false }))
      + pendel(.2, -3.4, F("M.3 -6L2.2 -5.6V-3.1L.3 -3.5Z", "#fdfcf9", `stroke="#8f9aa3" stroke-width=".07"`) + F("M2.2 -5.6L3 -5.85V-3.35L2.2 -3.1Z", "#ebe6dc", `stroke="#8f9aa3" stroke-width=".07"`)
        + F("M.75 -5.25a.5 .5 0 0 1 .98 .2Z", "#c8102e") + L("M.55 -4.7L1.95 -4.4M.55 -4.3L1.95 -4M.55 -3.9L1.95 -3.6", "#8f9aa3", .09), 2.5, 5.6, 0, "fu-zl")
      + becher(2.4, -2.2) + auf(L("M2.4 -2.9q.2 -.3 0 -.6", "#fff", .08), { d: 2.6, h: -1.2, x: .2 }) + am(5.6, 0, 1.5, taube(-1, -.8))),
    css: `.fu-zl{animation:fu-zl var(--d,5.6s) ease-in-out infinite}@keyframes fu-zl{0%,62%,100%{rotate:0deg}68%{rotate:3.4deg}74%{rotate:-1.6deg}80%{rotate:2.4deg}88%{rotate:-.6deg}}` },
  // Eiswagen mit gestreiftem Dach; ein Kind schleckt schon
  { n: "eiswagen", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "s",
    bild: amUfer(schatten(3.4, 1.5) + ruhig(2.6, { mantel: "#fdfcf9", kopf: "kappe", hut: "#f29bb0", haar: "#4a3a2e", armV: [-1.2, -3.2], s: -1, schatten: false }, 1.3, 2.7)
      + L("M-.6 -3V-6.4M4.2 -3V-6.4", "#857d70", .16) + F("M-.9 -3.4H4.5V-1H-.9Z", "#fbf3e2") + F("M-.9 -3.4H4.5v.4H-.9Z", "#f29bb0") + F("M0 -2.5a.5 .5 0 0 1 1 0L.5 -1.4Z", "#e9c58a") + `<circle cx=".5" cy="-2.62" r=".42" fill="#f29bb0"/><circle cx="2.2" cy="-2.2" r=".5" fill="#8ccf7e"/><circle cx="3.3" cy="-2.2" r=".5" fill="#f4e3b0"/>`
      + F("M-1.4 -6.3Q1.8 -7.6 5 -6.3V-5.7H-1.4Z", "#fdfcf9") + F("M-1.4 -5.7V-6.3Q-.6 -6.7 .2 -6.9V-5.7ZM1.8 -5.7V-7.15Q2.6 -7.1 3.4 -6.9V-5.7Z", "#f29bb0") + F("M-1.4 -5.7q.4 .42 .8 0t.8 0t.8 0t.8 0t.8 0t.8 0t.8 0t.8 0Z", "#fdfcf9") + F("M-1.4 -5.7q.4 .42 .8 0ZM.2 -5.7q.4 .42 .8 0ZM1.8 -5.7q.4 .42 .8 0ZM3.4 -5.7q.4 .42 .8 0Z", "#f29bb0")
      + standrad(0, -.8, .8) + standrad(3.6, -.8, .8) + F(kreis(0, -.8, .13) + kreis(3.6, -.8, .13), TINTE)
      + am(-4.3, 0, .98, figur({ mantel: "#6fb0e6", hose: "#4b5261", kopf: "zopf", haar: "#d2a95c", armV: [.75, -4.1], klV: "fu-eis-arm", inHand: F("M.5 -4.3h.5l-.25 .9Z", "#e9c58a") + `<circle cx=".75" cy="-4.45" r=".3" fill="#f29bb0"/>` }))),
    css: EIS },
  // Straßenmusik: Gitarre, offener Koffer, Noten steigen auf
  { n: "strassenmusiker", ort: "ufer", platz: "ufer-*",
    bild: amUfer(am(-1, 0, 1.3, figur({ mantel: "#a8456b", hose: "#3f3a44", kopf: "hut", hut: "#3d3934", haar: "#4a3a2e", armH: [-1.15, -3.55], armV: [.5, -2.7], klV: "fu-mus-arm",
        vorn: L("M-.3 -2.98L-1.7 -3.86", "#6b4a2c", .2) + F("M-1.62 -4.06l-.46 -.28l-.2 .32l.46 .28Z", "#4a3322") + `<g transform="rotate(-32 .3 -2.6)">` + E(.52, -2.6, .74, .62, "#c98a4a") + E(-.26, -2.6, .5, .46, "#c98a4a") + F("M-.22 -2.6a.74 .62 0 0 0 1.48 0Z", "#000", `opacity=".08"`)
          + `<circle cx=".18" cy="-2.6" r=".2" fill="#5a3a22"/>` + F("M.86 -2.78h.14v.36h-.14Z", "#5a3a22") + L("M-.7 -2.6H.93", "#f3ead2", .035) + `</g>` }), "fu-wipp", "--d:.56s;--h:-.06px")
      + F("M2 -.5H5.4L5.1 0H2.3Z", "#3d3934") + F("M2 -.5H5.4L5.6 -1.5H1.8Z", "#5a4a40") + F(kreis(3, -.3, .14) + kreis(3.7, -.24, .14) + kreis(4.3, -.3, .14), "#f4c542")
      + [0, 1, 2].map(i => `<g transform="translate(${.6 + i * .5} ${-7.4 - i * .3}) scale(.8)">` + auf(L(NOTE, TINTE, .2) + E(-.33, -.14, .34, .25, TINTE), { d: 3.3, v: -i * 1.1, x: 1.6 + i, h: -3.4 }) + `</g>`).join("")),
    css: `.fu-mus-arm{animation:fu-mus 1.12s ease-in-out infinite}@keyframes fu-mus{0%,100%{rotate:-8deg}12%{rotate:8deg}25%{rotate:-8deg}37%{rotate:8deg}50%{rotate:-6deg}62%{rotate:8deg}75%{rotate:-2deg}87%{rotate:8deg}}` },
  // Weinstand am Rhein: zwei stoßen am Fass an
  { n: "weinstand", ort: "ufer", platz: "ufer-*", zeit: "fs",
    bild: amUfer(schatten(3, -4) + ruhig(-4, { mantel: "#fdfcf9", kopf: "dutt", haar: "#6b4a2e", schatten: false, armV: [1.1, -2.9] }, 1.3, 3.4) + L("M-6.4 0V-7M-1.6 0V-7", "#8a5f38", .22) + F("M-6.6 -3.1H-1.4V0H-6.6Z", "#a9764a") + F("M-6.8 -3.4H-1.2v.36H-6.8Z", "#8a5f38") + L("M-5.3 -3V0M-4 -3V0M-2.7 -3V0", "#8a5f38", .08)
      + F("M-7 -7.9H-1L-.6 -6.6H-7.4Z", "#8e2f4a") + F("M-5.8 -7.9h1.2l.1 1.3h-1.4ZM-3.4 -7.9h1.2l.3 1.3h-1.4Z", "#f3ead2") + F(kreis(-4.2, -9, .32) + kreis(-3.8, -8.6, .32) + kreis(-4.6, -8.6, .32) + kreis(-4.2, -8.25, .32), "#7a4a8a") + L("M-4.2 -9.3q.5 -.5 .9 -.2", "#6f8f4e", .14)
      + glas(-2.6, -3.4) + glas(-5.4, -3.4, "#b0405a")
      + F("M2.6 -3H4.6Q5.1 -1.5 4.6 0H2.6Q2.1 -1.5 2.6 -3Z", "#a9764a") + L("M2.4 -2.2H4.8M2.4 -.8H4.8", "#5f564c", .14) + F("M2.2 -3.3H5v.3H2.2Z", "#8a5f38")
      + am(1.5, 0, 1.3, figur({ mantel: "#4f8fd0", hose: "#4b5261", kopf: "kurz", haar: "#2a211c", armV: [1.5, -4], klV: "fu-wein-a", inHand: L("M1.5 -4v-.52", "#dfe8ec", .07) + kelch(1.5, -4) }))
      + am(5.9, 0, 1.3, figur({ s: -1, mantel: "#d9a441", hose: "#3f3a44", kopf: "lang", haar: "#8a4a2e", armV: [-1.5, -4], klV: "fu-wein-b", inHand: L("M-1.5 -4v-.52", "#dfe8ec", .07) + kelch(-1.5, -4, "#b0405a") }))
      + `<path class="fu-wein-kling" fill="#fff" transform="translate(3.7 -6.9) scale(.34)" d="${FUNKEL}"/>`),
    css: `.fu-wein-a,.fu-wein-b{animation:fu-wein 4.6s ease-in-out infinite}.fu-wein-b{animation-name:fu-wein2}
@keyframes fu-wein{0%,34%,74%,100%{rotate:30deg}46%,56%{rotate:0deg}51%{rotate:-2deg}}@keyframes fu-wein2{0%,34%,74%,100%{rotate:-30deg}46%,56%{rotate:0deg}51%{rotate:2deg}}
.fu-wein-kling{transform-box:fill-box;transform-origin:50% 50%;animation:fu-wein-k 4.6s ease-out infinite}@keyframes fu-wein-k{0%,45%,60%,100%{opacity:0;scale:.3}48%{opacity:1;scale:1.1}54%{opacity:.6;scale:.8}}` },
  // Malerin an der Staffelei – auf der Leinwand entsteht das Logo
  { n: "malerin", ort: "ufer", platz: "ufer-*", zeit: "fs", stufe: 2,
    bild: amUfer(L("M2.2 0L3.6 -6.4L5 0M3.6 -6.4L4.6 -.4", "#8a5f38", .2) + F("M1.7 -6.3H5.5V-3.2H1.7Z", "#fdfcf9", `stroke="#8a5f38" stroke-width=".14"`) + F("M2.5 -4.3a1.1 1.1 0 0 1 2.2 0Z", "#c8102e") + F("M2.9 -4.3V-5l.25 -.5l.25 .5v.2l.25 -.7l.25 .7v-.3l.25 -.4l.25 .4v1.1Z", TINTE) + F("M1.9 -4.3H5.3v.5H1.9Z", "#a9c9de")
      + am(-.6, 0, 1.3, figur({ mantel: "#3f7a52", hose: "#4b5261", kopf: "lang", haar: "#3b2a22", armV: [1.45, -3.7], klV: "fu-mal-arm", inHand: L("M1.45 -3.7L2.1 -3.95", "#6b4a2c", .1) + F("M2.05 -4.05l.3 .05l-.26 .16Z", "#c8102e"),
        armH: [-.9, -2.8], hinten: E(-1.25, -2.75, .7, .45, "#c9a67c") + F(kreis(-1.5, -2.85, .14), "#c8102e") + F(kreis(-1.15, -2.95, .14), "#f4c542") + F(kreis(-.95, -2.65, .14), "#4f8fd0") }))
      + F("M-1.45 -6.9Q-.9 -7.45 -.15 -7Q0 -6.75 -.3 -6.65Q-.9 -6.85 -1.45 -6.65Z", "#8e2f4a")),
    css: `.fu-mal-arm{animation:fu-mal 5.4s ease-in-out infinite}@keyframes fu-mal{0%,100%{rotate:-6deg}10%{rotate:5deg}20%{rotate:-5deg}30%{rotate:6deg}40%{rotate:-4deg}50%{rotate:3deg}62%,86%{rotate:24deg}}` },
  // Erinnerungsfoto: es blitzt
  { n: "fotograf", ort: "ufer", platz: "ufer-*",
    bild: amUfer(am(-4, 0, 1.3, figur({ mantel: "#5f8a6e", hose: "#5a5248", kopf: "kappe", hut: "#f4c542", haar: "#4a3a2e", armV: [.95, -4.35], armH: [.6, -4.3], inHand: F("M.75 -4.95h.95v.75h-.95Z", TINTE) + `<circle cx="1.72" cy="-4.56" r=".24" fill="#8f9aa3"/>` }))
      + `<path class="fu-foto-blitz" fill="#fff" transform="translate(-1.7 -6.1) scale(.9)" d="${FUNKEL}"/>`
      + am(3, 0, 1.3, figur({ s: -1, mantel: "#e9506b", hose: "#3f4654", kopf: "lang", haar: "#d2a95c", armV: [-1.15, -4.7], klV: "fu-foto-wink" })) + am(5.3, 0, .95, figur({ s: -1, mantel: "#6fb0e6", kopf: "muetze", hut: "#f19a4a", armV: [-.9, -4.6] }), "fu-huepf", "--d:2.6s;--h:-.5px")),
    css: `.fu-foto-blitz{transform-box:fill-box;transform-origin:50% 50%;animation:fu-foto 4.2s ease-out infinite}@keyframes fu-foto{0%,66%,78%,100%{opacity:0;scale:.2}70%{opacity:1;scale:1.25}74%{opacity:.5;scale:.8}}
.fu-foto-wink{animation:fu-foto-w .5s ease-in-out infinite alternate}@keyframes fu-foto-w{from{rotate:-8deg}to{rotate:10deg}}` },
  // Baustelle: einer schaufelt, zwei schauen zu
  { n: "baustelle", ort: "ufer", platz: "ufer-*", wetter: "sbr",
    bild: amUfer(L("M-7 0V-3M-2.6 0V-3", "#857d70", .2) + F("M-7.3 -3.2H-2.3V-2.2H-7.3Z", "#fdfcf9") + F("M-6.8 -3.2h1l-.8 1h-1ZM-4.8 -3.2h1l-.8 1h-1ZM-2.8 -3.2h.5v.4l-.5 .6h-.5Z", "#d6243a")
      + ruhig(-5.6, { mantel: "#5a6a7a", kopf: "helm", hut: "#fdfcf9", armV: [.9, -2.5], armH: [-.9, -2.5], vorn: weste }, 1.3, 3.3) + am(-3.4, 0, 1.3, figur({ mantel: "#5a6a7a", kopf: "helm", hut: "#f4c542", haut: HAUT[1], armV: [.9, -3.3], klV: "fu-bau-kaffee", inHand: becher(.95, -3.3), vorn: weste }))
      + E(3.6, -.3, 2, .8, "#d9c08a") + E(3.2, -.6, 1, .5, "#e6d2a2")
      + am(.6, 0, 1.3, figur({ mantel: "#5a6a7a", kopf: "helm", hut: "#f19a4a", haut: HAUT[3], armV: [1.3, -2.6], armH: [1, -3.1], vorn: weste, klV: "fu-bau-arm", inHand: L("M.7 -3.6L1.9 -1.2", "#6b4a2c", .14) + F("M1.6 -1.4L2.3 -1.1L2.2 -.2L1.5 -.6Z", "#8f9aa3") }), "fu-bau", "")
      + [[0, 0, .2], [.3, -.2, .15], [-.2, .2, .13]].map(([x, y, r], i) => `<circle class="fu-bau-sand" style="--x:${f(.5 + i * .25)}px" cx="${f(4.5 + x)}" cy="${f(-2.3 + y)}" r="${r}" fill="#d9c08a"/>`).join("")
      + F("M5.9 0L6.4 -1.7H6.9L7.4 0Z", "#f19a4a") + F("M6.25 -1.1h.8l.1 .36h-1Z", "#fdfcf9") + F("M5.7 -.16h1.9V0H5.7Z", "#d9772f")),
    css: `.fu-bau-arm{animation:fu-bau-a 1.8s ease-in-out infinite}@keyframes fu-bau-a{0%,100%{rotate:0deg}35%{rotate:14deg}60%{rotate:-26deg}}
.fu-bau-sand{animation:fu-bau-s 1.8s linear infinite}@keyframes fu-bau-s{0%,58%{translate:0 0;opacity:0}61%{translate:0 0;opacity:1}72%{translate:calc(var(--x) * .6) .3px;opacity:1}86%{translate:var(--x) 1.6px;opacity:.9}90%,100%{translate:var(--x) 1.7px;opacity:0}}
.fu-bau-kaffee{animation:fu-bau-k 7s ease-in-out infinite}@keyframes fu-bau-k{0%,60%,90%,100%{rotate:0deg}68%,80%{rotate:-38deg}}
.fu-bau{transform-box:view-box;transform-origin:0px 0px;animation:fu-bau 1.8s ease-in-out infinite}@keyframes fu-bau{0%,100%{rotate:0deg}35%{rotate:5deg}60%{rotate:-2deg}}` },
  // Vermessung: „noch ein Stück … zurück“
  { n: "vermessung", ort: "ufer", platz: "ufer-*", stufe: 2,
    bild: amUfer(L("M-3 -4.4L-4.3 0M-3 -4.4L-1.7 0M-3 -4.4V-.3", "#d9a441", .2) + F("M-3.7 -5.3H-2.1V-4.4H-3.7Z", "#f4c542") + `<circle cx="-2" cy="-4.85" r=".3" fill="#5f564c"/>`
      + am(-5.4, 0, 1.3, figur({ mantel: "#5a6a7a", kopf: "kappe", hut: "#3f7a52", armV: [1.25, -4.5], klV: "fu-verm-arm", vorn: weste }))
      + `<g class="fu-verm">` + steht(5.2, { s: -1, mantel: "#5a6a7a", kopf: "helm", hut: "#f4c542", haut: HAUT[1], armV: [-1.1, -3.4], vorn: weste }) + F("M3.6 -8.2h.34V0H3.6Z", "#fdfcf9") + F("M3.6 -8.2h.34v1H3.6ZM3.6 -6.2h.34v1H3.6ZM3.6 -4.2h.34v1H3.6ZM3.6 -2.2h.34v1H3.6Z", "#d6243a") + `</g>`),
    css: `.fu-verm{animation:fu-verm 5s ease-in-out infinite}@keyframes fu-verm{0%,20%,100%{translate:0 0}40%,60%{translate:1.2px 0}80%{translate:-.4px 0}}
.fu-verm-arm{animation:fu-verm-a 5s ease-in-out infinite}@keyframes fu-verm-a{0%,18%,62%,100%{rotate:0deg}25%{rotate:-22deg}32%{rotate:-6deg}39%{rotate:-22deg}68%{rotate:16deg}76%{rotate:0deg}}` },
  // Heiratsantrag am Rhein
  { n: "heiratsantrag", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "s", stufe: 2,
    bild: amUfer(schatten(2, -1.8) + am(-2, 1.1, 1.3, figur({ mantel: "#343a48", hose: "#343a48", haar: "#2a211c", haut: HAUT[1], schatten: false, armV: [1.45, -3.5], armH: [-.5, -2.4],
        beine: L("M.26 -2.05H1.35V-.95", "#343a48", .5) + E(1.55, -.9, .42, .17, TINTE) + L("M-.26 -2.05V-1.05H-1.5", "#343a48", .5) + E(-1.7, -1, .3, .17, TINTE),
        inHand: F("M1.2 -4.1h.6v.5h-.6Z", "#8e2f4a") + `<path class="fu-blink" style="--d:.5s" fill="#fff" transform="translate(1.5 -4.3) scale(.26)" d="${FUNKEL}"/>` }))
      + am(2.2, 0, 1.3, figur({ s: -1, mantel: "#fdfcf9", rock: true, kopf: "lang", haar: "#8a4a2e", armV: [-.6, -4.35], armH: [.1, -4.3] }), "fu-huepf", "--d:1.5s;--h:-.3px")
      + [0, 1, 2].map(i => `<g transform="translate(${-.6 + i * .9} ${-7.6 - i * .5}) scale(.55)">` + auf(F(HERZ, i % 2 ? "#f29bb0" : "#e9506b"), { d: 3.6, v: -i * 1.2, x: (i - 1) * 1.6, h: -6 }) + `</g>`).join("")) },
  // Ballonverkäufer mit einer großen Traube
  { n: "ballonverkaeufer", ort: "ufer", platz: "ufer-*", zeit: "fsh",
    bild: amUfer(ruhig(-1.5, { mantel: "#c8553d", hose: "#4b5261", kopf: "hut", hut: "#f4c542", haar: "#4a3a2e", armV: [1.05, -4.4] }, 1.3, 2.9)
      + dreh("fu-pendel", -.1, -5.7, [[-2.2, -11, 0], [-.4, -12.6, 1], [1.5, -11.6, 2], [3, -10, 3], [-1.2, -9.4, 4], [.7, -9.9, 5], [2.2, -8.6, 0], [-2.6, -8.4, 2], [.2, -7.8, 1]].map(([x, y, c], i) =>
        dreh("fu-pendel", -.1, -5.7, L(`M-.1 -5.7L${x} ${f(y + 1.2)}`, "#857d70", .05) + F(`M${x} ${f(y + 1.1)}l-.2 .3h.4Z`, BUNT[c]) + E(x, y, .95, 1.15, BUNT[c]) + F(`M${x} ${f(y + 1.15)}a.95 1.15 0 0 0 .95 -1.15a1.5 1.5 0 0 1 -.95 1.15Z`, "#000", `opacity=".1"`)
          + E(x - .3, y - .4, .22, .36, "#fff", `opacity=".45" transform="rotate(-24 ${f(x - .3)} ${f(y - .4)})"`), `--w:${f(1 + i % 3 * .5)}deg;--d:${f(1.7 + i * .23)}s;--v:${f(-i * .4)}s`)).join(""), "--w:2.4deg;--d:2.9s")
      + am(4.2, 0, .95, figur({ s: -1, mantel: "#8ccf7e", hose: "#4b5261", kopf: "zopf", haar: "#6b4a2e", armV: [-1.05, -4.7] }), "fu-huepf", "--d:1.9s;--h:-.45px")) },
];
