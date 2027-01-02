// Fundstücke am Rheinufer, Teil 3 (für den Jahreskalender 2027): 50 weitere Szenen, Leute und Tiere.
// Bauweise wie in ufer-szenen.mjs: um x = 0 gezeichnet, höchstens 16 breit, Boden bei y = 0.
import { f, am, dreh, fahrt, hinher, figur, vogel, rad, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E, schatten, amUfer, FUSS } from "./hilfen.mjs";
import { geht, steht, ruhig, pendel, tretwerk, kurbelwerk, radler } from "./teile.mjs";

const NOTE = "M0 0a.34 .25 0 1 1 -.02 -.3V-1.5l.8 -.2v.36l-.6 .16V0";

const HERZ = "M0 .9C-.8 .3 -1 -.1 -1 -.4C-1 -.75 -.75 -1 -.45 -1C-.25 -1 -.1 -.88 0 -.7C.1 -.88 .25 -1 .45 -1C.75 -1 1 -.75 1 -.4C1 -.1 .8 .3 0 .9Z";

const FUNKEL = "M0 -1.6L.42 -.42L1.6 0L.42 .42L0 1.6L-.42 .42L-1.6 0L-.42 -.42Z";

const auf = (innen, { d = 4, v = 0, x = .6, h = -4, o = .9 } = {}) => `<g class="fu-auf" style="--d:${d}s;--v:${v}s;--x:${x}px;--h:${h}px;--o:${o}">${innen}</g>`;

const wipp = (innen, d = 1.2, h = -.3, v = 0) => `<g class="fu-wipp" style="--d:${d}s;--h:${h}px;--v:${v}s">${innen}</g>`;

const huepf = (innen, d = 2, h = -1, v = 0, x = 0) => `<g class="fu-huepf" style="--d:${d}s;--h:${h}px;--x:${x}px;--v:${v}s">${innen}</g>`;

const U = (b, innen) => amUfer(schatten(b) + innen);

const tisch = (x, b = 2.4, h = 2.6, farbe = "#9a6e44") => F(rechteck(x - b / 2, -h, b, .28), farbe) + L(`M${f(x - b / 2 + .3)} ${f(-h + .2)}V0M${f(x + b / 2 - .3)} ${f(-h + .2)}V0`, "#5f564c", .2);

const hocker = x => F(rechteck(x - .7, -2.1, 1.4, .22), "#8a5f38") + L(`M${f(x - .5)} -1.9V0M${f(x + .5)} -1.9V0`, "#5f564c", .18);

const bude = (x, b, h, wand, dach, streif, wh = h * .46) => F(rechteck(x - b / 2, -wh, b, wh), wand) + F(`M${f(x - b / 2 - .5)} ${f(-h + .9)}L${f(x - b / 2 + .3)} ${-h}H${f(x + b / 2 - .3)}L${f(x + b / 2 + .5)} ${f(-h + .9)}Z`, dach)
  + F(Array.from({ length: Math.floor(b / 1.4) }, (_, i) => `M${f(x - b / 2 - .3 + i * 1.4 + .35)} ${f(-h + .9)}L${f(x - b / 2 + i * 1.4 + .75)} ${-h}h.7L${f(x - b / 2 - .3 + i * 1.4 + 1.05)} ${f(-h + .9)}Z`).join(""), streif) + L(`M${f(x - b / 2 + .2)} ${f(-h + .9)}V${f(-wh)}M${f(x + b / 2 - .2)} ${f(-h + .9)}V${f(-wh)}`, "#8a7d6e", .18);

const ball = (x, y, r, farbe = "#fdfcf9") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${farbe}" stroke="${TINTE}" stroke-width=".06"/>`;

const noten = (x, y) => auf(am(x, y, .7, F(NOTE, "#5f564c")), { d: 3.4, h: -3, x: .8 }) + auf(am(x + .9, y + .2, .6, F(NOTE, "#5f564c")), { d: 3.4, v: -1.6, h: -3.2, x: -.5 });

const kind = (x, o = {}, kl = "", stil = "") => steht(x, o, .95, kl, stil);

const brezel = (x, y, g = 1, farbe = "#a8672a") => am(x, y, g, L("M0 .34Q-.8 .3 -.62 -.34Q-.42 -.78 0 -.3Q.42 -.78 .62 -.34Q.8 .3 0 .34M-.3 .28L.22 -.5M.3 .28L-.22 -.5", farbe, .17));

// Sitzt auf dem Boden, die Beine nach vorn ausgestreckt
const sitzt = (x, o = {}, g = 1.25, kreuz = false) => { const s = o.s || 1, hose = o.hose || "#4b5261";
  return am(x, f(2.05 * g - .46), g, figur({ schatten: false, hose, ...o, beine: kreuz
    ? L(`M${f(-.2 * s)} -2.05L${f(1.02 * s)} -2.26L${f(.34 * s)} -1.9`, hose, .46, `stroke-linejoin="round"`) + E(.24 * s, -1.86, .34, .16, o.schuh || TINTE)
    : L(`M${f(-.2 * s)} -2.05H${f(2 * s)}`, hose, .5) + E(2.2 * s, -2.15, .17, .36, TINTE) })); };

// Hockt und beugt sich vor, eine Hand am Boden (Blick nach rechts)
const hockt = (x, o = {}, g = .95) => { const hose = o.hose || "#4b5261";
  return am(x, f(1.5 * g), g, `<g transform="rotate(25 0 -2.05)">` + figur({ schatten: false, hose, armV: [1.44, -2.5], ...o,
    beine: L("M0 -2.05L.58 -2.7L.59 -1.85", hose, .5) + E(.74, -1.84, .42, .17, o.schuh || TINTE, `transform="rotate(-25 .59 -1.85)"`) }) + `</g>`); };

// Einrad: die Füße laufen auf den Pedalen mit
const EINRAD = tretwerk("ein", [0, -.27], [0, -2.05], .27, 1.06);

// Lastenrad (Kiste vorn) und Rikscha (Kabine hinten) – beide mit dem Tretwerk des Fahrrads, der Fahrer kommt aus radler()
const lastenrad = (d = .7) => rad(-1.45, -1, .95, { d }) + rad(4.3, -.66, .66, { d: f(d * .7) }) + F(kreis(-1.45, -1, .13) + kreis(4.3, -.66, .1), TINTE)
  + L("M.05 -1.05L-1.45 -1", "#5f564c", .09) + L("M-1.45 -1L-.45 -2.25L.05 -1.05M-.45 -2.25H1.04M.05 -1.05L1.3 -.72H3.5L4.3 -.66", "#3d3934", .2) + L("M1.12 -2.95L1.3 -.76M3.5 -.72L3.95 -1.6", "#3d3934", .14)
  + L("M-.52 -2.25L-.4 -2.47", "#5f564c", .12) + L("M-.78 -2.5h.7", TINTE, .26) + L("M.86 -2.99h.62", TINTE, .22)
  + `<circle cx="2.15" cy="-2.62" r=".4" fill="${HAUT[0]}"/><circle cx="3.05" cy="-2.62" r=".4" fill="${HAUT[3]}"/><circle cx="2.34" cy="-2.6" r=".05" fill="${TINTE}"/><circle cx="3.24" cy="-2.6" r=".05" fill="${TINTE}"/>`
  + F("M1.73 -2.7a.42 .44 0 0 1 .84 0Z", "#f4c542") + F("M2.63 -2.7a.42 .44 0 0 1 .84 0Z", "#e9506b")
  + F("M1.5 -2.2H3.7L3.45 -.8H1.7Z", "#5f8fb5") + F("M1.5 -2.2H3.7l-.06 .34H1.53Z", "#4a7399") + F("M2.9 -1.86h.74L3.45 -.8H3.1Z", "#000", `opacity=".08"`) + kurbelwerk;

const rikscha = (d = 1.05) => rad(1.45, -1, .95, { d }) + F(kreis(1.45, -1, .13), TINTE)
  + L("M-.45 -2.25H.9L1.45 -1M-.45 -2.25L.05 -1.05L.9 -2.25M.9 -2.25L1.12 -2.95M.05 -1.05L-1.6 -1.3", "#3d3934", .2) + L("M-.52 -2.25L-.4 -2.47", "#5f564c", .12) + L("M-.78 -2.5h.7", TINTE, .26) + L("M.86 -2.99h.62", TINTE, .22)
  + L("M-4.55 -3V-4.7M-1.75 -3V-4.7", "#857d70", .12) + F("M-5 -4.6Q-3.15 -5.6 -1.3 -4.6L-1.6 -4.25H-4.7Z", "#f4c542") + F("M-5 -4.6Q-4.1 -5.1 -3.15 -5.2L-3.3 -4.25H-4.7Z", "#000", `opacity=".07"`) + L("M-4.7 -4.25q.39 .3 .78 0t.78 0t.78 0t.76 0", "#e0b032", .1)
  + F("M-4.4 -3.4Q-4.4 -3.7 -4.1 -3.7H-3.5Q-3.2 -3.7 -3.2 -3.4V-2.6H-4.4Z", "#6fb0e6") + F("M-3 -3.4Q-3 -3.7 -2.7 -3.7H-2.1Q-1.8 -3.7 -1.8 -3.4V-2.6H-3Z", "#8ccf7e")
  + `<circle cx="-3.76" cy="-4.08" r=".45" fill="#6b4a2e"/><circle cx="-3.7" cy="-4.04" r=".42" fill="${HAUT[1]}"/><circle cx="-2.36" cy="-4.08" r=".45" fill="#c9c2b8"/><circle cx="-2.3" cy="-4.04" r=".42" fill="${HAUT[2]}"/><circle cx="-3.5" cy="-4.06" r=".05" fill="${TINTE}"/><circle cx="-2.1" cy="-4.06" r=".05" fill="${TINTE}"/>`
  + F("M-4.8 -3H-1.5V-1.6Q-1.5 -1.2 -1.9 -1.2H-4.4Q-4.8 -1.2 -4.8 -1.6Z", "#d6243a") + F("M-4.8 -3H-1.5v.3H-4.8Z", "#b01d30") + L("M-4.45 -1.62A1.16 1.16 0 0 1 -2.15 -1.62", "#b01d30", .16)
  + rad(-3.3, -1, .95, { d }) + F(kreis(-3.3, -1, .13), TINTE) + kurbelwerk;

// Hüpfkästchen: vier Sprünge hin, umdrehen, vier Sprünge zurück (Weg und Sprung laufen getrennt, damit der Bogen stimmt)
const HK = (() => { let k = ""; const N = 4, W = 1.2 / .95;
  for (let i = 0; i < 2 * N; i++) { const vor = i < N, a = vor ? i * W : (2 * N - i) * W, b = vor ? (i + 1) * W : (2 * N - i - 1) * W, s = vor ? 1 : -1, p = i * 12.5;
    k += `${f(p)}%{translate:${f(a)}px 0;scale:${s} 1}${f(p + 3.75)}%{translate:${f(a)}px 0;scale:${s} 1}${f(p + 12.49)}%{translate:${f(b)}px 0;scale:${s} 1}`; }
  return `.fu-hkk{animation:fu-hkk 6.4s linear infinite}@keyframes fu-hkk{${k}100%{translate:0px 0;scale:1 1}}
.fu-hkk-h{animation:fu-hkk-h .8s linear infinite}@keyframes fu-hkk-h{0%,30%{translate:0 0;animation-timing-function:cubic-bezier(.33,.67,.67,1)}65%{translate:0 -1px;animation-timing-function:cubic-bezier(.33,0,.67,.33)}100%{translate:0 0}}`; })();

export default [
  // Tischtennis
  { n: "tischtennis", ort: "ufer", platz: "ufer-*", zeit: "fsh", wetter: "sb",
    bild: U(4, F(rechteck(-2.4, -2.5, 4.8, .26), "#3f7a52") + L("M-2.4 -2.48H2.4", "#fdfcf9", .05) + L("M-1.8 -2.3V0M1.8 -2.3V0M-1.8 -.9H1.8", "#5f564c", .22) + F(rechteck(-.05, -3.05, .1, .55), "#fdfcf9") + L("M0 -3.05v.55", "#b9b1a3", .03)
      + steht(-4, { mantel: "#e9506b", hose: "#2f3542", kopf: "kurz", haar: "#262321", haut: HAUT[1], armV: [1.3, -3], klV: "fu-tt-a", inHand: L("M1.3 -3l.12 -.14", "#9a6e44", .14) + F(kreis(1.5, -3.3, .34), "#c8102e") })
      + steht(4, { s: -1, mantel: "#f4c542", hose: "#4b5261", kopf: "zopf", haar: "#8a5a34", armV: [-1.3, -3], klV: "fu-tt-b", inHand: L("M-1.3 -3l-.12 -.14", "#9a6e44", .14) + F(kreis(-1.5, -3.3, .34), "#2f5fb5") })
      + `<g class="fu-pp-x"><circle class="fu-pp-y" r=".13" fill="#fdfcf9" stroke="#b9b1a3" stroke-width=".03"/></g>`),
    css: `.fu-pp-x{animation:fu-pp-x .8s linear infinite alternate}@keyframes fu-pp-x{from{translate:-2.05px -4.3px}to{translate:2.05px -4.3px}}
.fu-pp-y{animation:fu-pp-y .8s linear infinite}@keyframes fu-pp-y{0%{translate:0 0;animation-timing-function:cubic-bezier(.33,0,.67,.33)}60%{translate:0 1.66px;animation-timing-function:cubic-bezier(.33,.67,.67,1)}100%{translate:0 0}}
.fu-tt-a{animation:fu-tt-a 1.6s ease-in-out infinite}.fu-tt-b{animation:fu-tt-b 1.6s ease-in-out -.8s infinite}@keyframes fu-tt-a{0%,100%{rotate:6deg}12%{rotate:16deg}45%,80%{rotate:-4deg}92%{rotate:-16deg}}@keyframes fu-tt-b{0%,100%{rotate:-6deg}12%{rotate:-16deg}45%,80%{rotate:4deg}92%{rotate:16deg}}` },
  // Slackline zwischen zwei Pfosten
  { n: "slackline", ort: "ufer", platz: "ufer-*", zeit: "fs", stufe: 2, wetter: "sb",
    bild: U(1.4, L("M-5 0V-2.4M5 0V-2.4", "#8a5f38", .36) + L("M-5 -2.1Q0 -1.5 5 -2.1", "#f4c542", .12) + pendel(0, -1.7, am(0, -1.7, 1.2, figur({ mantel: "#8ccf7e", hose: "#2f3542", kopf: "kurz", haar: "#6b4a2e", armV: [1.5, -3.9], armH: [-1.5, -3.7], klV: "fu-sl-a", klH: "fu-sl-b", schatten: false, kurzarm: true,
        beine: L("M-.1 -2.05V-.2M.2 -2.05L.9 -1.1", "#2f3542", .5) + E(.05, -.1, .42, .17, HAUT[0]) + E(1, -1.02, .2, .13, HAUT[0]) })), 5, 1.1)),
    css: `.fu-sl-a,.fu-sl-b{animation:fu-sl 1.1s ease-in-out infinite alternate}@keyframes fu-sl{from{rotate:12deg}to{rotate:-12deg}}` },
  // Drohnenpilot
  { n: "drohnenpilot", ort: "ufer", platz: "ufer-*", stufe: 2, wetter: "sb",
    bild: U(2, ruhig(-2, { mantel: "#4b5261", hose: "#2f3542", kopf: "kappe", hut: "#d6243a", armV: [.9, -3.2], armH: [.5, -3.2], vorn: F("M.3 -3.5h1v.6h-1Z", TINTE) + L("M.5 -3.5v-.4M1.1 -3.5v-.3", TINTE, .06) }, 1.3, 3.4)
      + `<g class="fu-drohne">` + F("M1.9 -10.3Q1.9 -10.5 2.1 -10.5h1q.2 0 .2 .2v.3H1.9Z", "#3d3934") + L("M1.4 -10.3H3.8M1.4 -10.3v-.2M3.8 -10.3v-.2", "#3d3934", .12) + L("M2.1 -10v.3h1v-.3", "#3d3934", .08) + F(kreis(2.6, -9.9, .16), "#857d70")
      + `<ellipse class="fu-flimmer2" cx="1.4" cy="-10.56" rx=".8" ry=".08" fill="${TINTE}" opacity=".6"/><ellipse class="fu-flimmer2" cx="3.8" cy="-10.56" rx=".8" ry=".08" fill="${TINTE}" opacity=".6"/><circle class="fu-blink" cx="2.1" cy="-10.3" r=".1" fill="#8ccf7e" style="--d:.5s"/><circle class="fu-blink" cx="3.1" cy="-10.3" r=".1" fill="#e9506b" style="--d:.5s;--v:-.5s"/></g>`),
    css: `.fu-drohne{animation:fu-drohne 8s ease-in-out infinite alternate}@keyframes fu-drohne{0%{translate:-1px .6px;rotate:-3deg}50%{translate:2px -1px;rotate:4deg}100%{translate:4px .4px;rotate:-2deg}}` },
  // Vogelguckerin mit Fernglas – der Vogel sitzt auf der Laterne
  { n: "vogelgucker", ort: "ufer", platz: "ufer-*", wetter: "sb",
    bild: U(2.2, ruhig(-1, { mantel: "#7a8a5a", hose: "#5f564c", kopf: "hut", hut: "#8a7d6e", haar: "#c9c2b8", armV: [.9, -4.7], armH: [.5, -4.7], vorn: F("M.6 -4.95h.9v.5h-.9Z", TINTE), hinten: F("M-1.3 -3.7h.9v1.7h-.9Z", "#8a5f38") }, 1.3, 4)
      + L("M2 0L2.6 -3.6L3.2 0M2.6 -3.6V-.6", "#857d70", .12) + F("M2 -4.1L3.6 -4.5L3.7 -4L2.1 -3.6Z", "#3d3934")
      + L("M6.2 0V-8.6", "#5f564c", .22) + F(rechteck(5.95, -.3, .5, .3), "#5f564c") + F("M5.8 -8.6h.8l-.14 -1h-.52Z", "#f9e7a8") + F("M5.66 -9.6h1.08l-.2 -.34h-.68Z", "#3d3934") + F(rechteck(5.76, -8.6, .88, .14), "#3d3934")
      + am(6.2, -9.94, .8, wipp(vogel({ s: -1, farbe: "#e9506b", bauch: "#f6d8c8" }), .5, -.15))) },
  // Schatzsucher mit Metalldetektor
  { n: "schatzsucher", ort: "ufer", platz: "ufer-weg", stufe: 2, spiegeln: true,
    bild: hinher(geht(0, { mantel: "#5f7a5a", hose: "#5f564c", kopf: "hut", hut: "#c9a67c", haar: "#6b4a2e", armV: [1.1, -2.2], klV: "fu-such", inHand: L("M1.1 -2.2L2.2 -.3", "#3d3934", .12) + F("M.86 -2.44h.4v.3h-.4Z", "#3d3934") + E(2.4, -.2, .56, .14, "#3d3934"), hinten: F("M-1.2 -3.6h.8v1.4h-.8Z", "#8a5f38") + F("M-1.2 -3.6h.8v.3h-.8Z", "#6b4a2e") })
      + am(3.4, -.5, .26, `<g class="fu-blink" style="--d:.9s">` + F(FUNKEL, "#f4c542") + `</g>`), { von: 708, bis: 748, d: 64, y: FUSS }),
    css: `.fu-such{animation:fu-such 1.8s ease-in-out infinite alternate}@keyframes fu-such{from{rotate:-6deg}to{rotate:7deg}}` },
  // Schneemann wird gebaut
  { n: "schneemannbau", ort: "ufer", platz: "ufer-*", zeit: "w", wetter: "nsb",
    bild: U(3, F(kreis(0, -1.3, 1.3) + kreis(0, -3.2, .95), "#fdfcf9") + F("M.3 -2.56a1.3 1.3 0 0 1 0 2.52a1.7 1.7 0 0 0 0 -2.52ZM.3 -4.1a.95 .95 0 0 1 0 1.8a1.3 1.3 0 0 0 0 -1.8Z", "#c9d6e2", `opacity=".5"`)
      + F(kreis(-.28, -3.42, .08) + kreis(.3, -3.42, .08) + kreis(0, -1.9, .09) + kreis(0, -1.4, .09) + kreis(0, -.9, .09), TINTE) + F("M0 -3.25L.95 -3.1L0 -2.98Z", "#f19a4a") + L("M-.7 -2.45Q0 -2.2 .7 -2.45", "#d6243a", .26) + L("M.5 -2.4l.2 .7", "#d6243a", .22)
      + L("M.9 -2.3L2 -3.2M1.6 -2.86l.3 .1M-.9 -2.3L-1.9 -3M-1.5 -2.7l-.3 .14", "#6b4a32", .12)
      + kind(-3, { mantel: "#e9506b", hose: "#4a7399", kopf: "muetze", hut: "#f4c542", armV: [1.5, -4], klV: "fu-smb-arm", inHand: F(kreis(1.6, -4.3, .45), "#fdfcf9") })
      + kind(3.2, { s: -1, mantel: "#6fb0e6", hose: "#2f3542", kopf: "muetze", hut: "#d6243a", armV: [-1.3, -4.3], klV: "fu-smb-arm2", inHand: F("M-1.75 -5.1h.8v.66h-.8ZM-1.95 -4.46h1.2v.14h-1.2Z", TINTE) }) + F(kreis(2, -.5, .5), "#fdfcf9") + F("M2.2 -.96a.5 .5 0 0 1 0 .92a.7 .7 0 0 0 0 -.92Z", "#c9d6e2", `opacity=".5"`)),
    css: `.fu-smb-arm{animation:fu-smb 1.5s ease-in-out infinite alternate}@keyframes fu-smb{from{rotate:-6deg}to{rotate:12deg}}.fu-smb-arm2{animation:fu-smb2 4s ease-in-out infinite}@keyframes fu-smb2{0%,100%{rotate:0deg}40%,60%{rotate:16deg}}` },
  // Glühweinstand
  { n: "gluehweinstand", ort: "ufer", platz: "ufer-*", zeit: "w",
    bild: U(3.6, bude(-.4, 5.4, 7.8, "#7a4a2a", "#c8102e", "#fdfcf9", 2.9) + am(-.6, 0, 1.1, figur({ mantel: "#3f7a52", kopf: "muetze", hut: "#c8102e", haar: "#6b4a2e", beine: "", schatten: false, armV: [1.2, -3], klV: "fu-pendel" }))
      + F(rechteck(-3.1, -2.9, 5.4, 2.9), "#7a4a2a") + F(rechteck(-3.1, -2.9, 5.4, .24), "#5f3a20") + L("M-2.2 -2.6V0M-1 -2.6V0M.2 -2.6V0M1.4 -2.6V0", "#5f3a20", .06) + F("M.4 -3.9h1.2v1H.4Z", "#b9b1a3") + F("M.3 -4.02h1.4v.16H.3Z", "#857d70") + auf(E(1, -4.2, .34, .4, "#fff"), { d: 2.4, h: -1.8, o: .6 }) + auf(E(1.3, -4.3, .28, .34, "#fff"), { d: 2.4, v: -1.2, h: -2, o: .5 })
      + L("M-3.2 -6.9q.68 .5 1.36 0t1.36 0t1.36 0t1.36 0", "#3f7a52", .22) + [-2.6, -1.5, -.4, .7, 1.8].map((x, i) => `<circle class="fu-blink" cx="${x}" cy="-6.68" r=".16" fill="${BUNT[i % 6]}" style="--d:${f(.8 + i * .13)}s"/>`).join("")
      + ruhig(4, { s: -1, mantel: "#4a7399", hose: "#3f3a44", kopf: "muetze", hut: "#f4c542", armV: [-1, -3.2], inHand: F("M-1.2 -3.7h.4v.6h-.4Z", "#c8102e") + L("M-1.2 -3.5h-.16v.24h.16", "#c8102e", .07) }, 1.3, 3.3)
      + auf(E(2.7, -5, .2, .26, "#fff"), { d: 2.2, h: -1.2, x: .2, o: .6 })) },
  // Sternsinger (um den 6. Januar)
  { n: "sternsinger", ort: "ufer", platz: "ufer-weg", zeit: "w", am: ["01-05", "01-06", "01-07"], spiegeln: true,
    bild: hinher([[-2, "#c8102e", HAUT[0]], [0, "#2f5fb5", HAUT[3]], [2, "#3f7a52", HAUT[1]]].map(([x, farbe, haut], i) => geht(x, { mantel: farbe, hose: farbe, rock: true, strumpf: "#5f564c", haut, kopf: "kurz", haar: "#6b4a2e", vorn: F("M-.5 -5.3L-.5 -5.9L-.2 -5.6L.1 -5.95L.4 -5.6L.7 -5.9V-5.3Z", "#f4c542") + F("M-.7 -3.98h1.4v.3h-1.4Z", "#f4c542"),
      ...(i === 2 ? { armV: [1, -4], inHand: L("M1 -3.6V-6.4", "#857d70", .1) + am(1, -6.9, .42, `<g class="fu-blink" style="--d:1.3s">` + F(FUNKEL, "#f4c542") + `</g>`) } : {}) }, .95)).join(""), { von: 522, bis: 574, d: 50, y: FUSS }) },
  // Kind mit Laterne (im Herbst)
  { n: "laternenkind", ort: "ufer", platz: "ufer-weg", zeit: "h", spiegeln: true,
    bild: hinher(geht(-1.8, { mantel: "#4a7399", hose: "#3f3a44", kopf: "lang", haar: "#8a5a34" })
      + geht(0, { mantel: "#b5651d", hose: "#4a7399", kopf: "muetze", hut: "#f4c542", armV: [1.2, -3.6], inHand: L("M1.2 -3.6L2.2 -4.6", "#857d70", .08) + pendel(2.2, -4.6, L("M2.2 -4.6V-4", "#857d70", .05) + E(2.2, -3.3, .56, .7, "#f19a4a") + `<ellipse class="fu-blink" style="--d:.7s" cx="2.2" cy="-3.3" rx=".3" ry=".44" fill="#f9e08a"/>` + L("M1.7 -3.6H2.7M1.66 -3.1H2.74", "#d6772a", .05), 12, .9) }, .95), { von: 706, bis: 752, d: 48, y: FUSS }) },
  // Sandburg (im Sommer)
  { n: "sandburg", ort: "ufer", platz: "ufer-*", zeit: "s", wetter: "sb",
    bild: amUfer(F("M-4 0Q0 -.8 4 0Z", "#e6cf9a") + F("M-.2 -.3h2.4v-1.3h-.5v.4h-.5v-.4h-.4v.4h-.5v-.4h-.5Z", "#d9bd7c") + F("M.6 -1.2h.9v-1.2h-.3v.3h-.3v-.3h-.3Z", "#d9bd7c") + F("M1.5 -.3h.7v-1.3h-.5v.4h-.2Z", "#000", `opacity=".07"`) + F("M.8 -.3v-.5a.25 .25 0 0 1 .5 0v.5Z", "#b99c5c")
      + L("M1.05 -2.4V-3.3", "#857d70", .06) + `<g class="fu-sand-fahne" style="transform-box:fill-box;transform-origin:0 50%">` + F("M1.05 -3.3L1.8 -3.1L1.05 -2.9Z", "#d6243a") + `</g>`
      + hockt(-2.1, { mantel: "#e9506b", hose: "#4a7399", kopf: "hut", hut: "#f4c542", klV: "fu-sand-arm", inHand: F("M1.2 -2.56h.5l-.1 .5h-.3Z", "#2f5fb5") })
      + F("M3 -.16h.7l-.14 -.6h-.42Z", "#d6243a") + L("M2.5 -.2l-.5 -.7", "#f4c542", .12) + F("M1.86 -1.1l.3 -.1l.1 .34l-.3 .1Z", "#f4c542")),
    css: `.fu-sand-fahne{animation:fu-sandf 1s ease-in-out infinite alternate}@keyframes fu-sandf{from{transform:skewY(-6deg)}to{transform:skewY(6deg)}}
.fu-sand-arm{animation:fu-sand 1.2s ease-in-out infinite alternate}@keyframes fu-sand{from{rotate:-8deg}to{rotate:4deg}}` },
  // Grillen am Ufer (im Sommer)
  { n: "grill", ort: "ufer", platz: "ufer-*", zeit: "s", wetter: "sb",
    bild: U(2.6, L("M1.3 0L2 -2M2.9 0L2.2 -2", "#3d3934", .14) + F("M1 -2.6H3.2Q3.2 -1.8 2.1 -1.8Q1 -1.8 1 -2.6Z", "#3d3934") + `<ellipse class="fu-blink" style="--d:.45s" cx="2.1" cy="-2.56" rx=".8" ry=".1" fill="#f19a4a"/>` + L("M1.2 -2.7H3", "#857d70", .08) + F("M1.4 -2.86h.6v.16h-.6ZM2.2 -2.86h.6v.16h-.6Z", "#a8472b")
      + auf(E(2, -3.3, .5, .4, "#d9d3ca"), { d: 2.8, h: -3, x: .8, o: .6 }) + auf(E(2.3, -3.4, .4, .34, "#d9d3ca"), { d: 2.8, v: -1.4, h: -3.4, x: -.4, o: .5 })
      + ruhig(-.6, { mantel: "#fdfcf9", hose: "#4a7399", kopf: "kappe", hut: "#3f7a52", haut: HAUT[1], armV: [1.5, -3], klV: "fu-grill-arm", kurzarm: true, inHand: L("M1.5 -3L2.2 -2.9", "#857d70", .1) + L("M2.2 -2.98v.18", "#857d70", .14), vorn: F("M-.5 -3.5h1v1.5h-1Z", "#d6243a") + L("M-.3 -3.5V-3.98M.3 -3.5V-3.98", "#d6243a", .1) }, 1.3, 3.2)
      + F("M-3.4 -.8h1.2v.8h-1.2Z", "#5f8fb5") + F("M-3.5 -.94h1.4v.18h-1.4Z", "#4a7399")),
    css: `.fu-grill-arm{animation:fu-grill 3.6s ease-in-out infinite}@keyframes fu-grill{0%,60%,100%{rotate:0deg}70%{rotate:-14deg}80%{rotate:4deg}88%{rotate:-6deg}}` },
];
