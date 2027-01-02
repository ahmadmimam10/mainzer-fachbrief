// Fundstücke am Rheinufer, Teil 3 (für den Jahreskalender 2027): 50 weitere Szenen, Leute und Tiere.
// Bauweise wie in ufer-szenen.mjs: um x = 0 gezeichnet, höchstens 16 breit, Boden bei y = 0.
import { f, am, dreh, fahrt, hinher, figur, vogel, rad, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E, schatten, amUfer, FUSS } from "./hilfen.mjs";
import { geht, steht, pendel, tretwerk, TRET, kurbelwerk, radler } from "./teile.mjs";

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
  // Fahrrad-Rikscha mit Fahrgästen
  { n: "rikscha", ort: "ufer", platz: "ufer-weg", zeit: "fsh", stufe: 2,
    bild: fahrt(am(0, 0, 1.25, `<g style="--tp:1.5s">` + schatten(3.8, -1.4) + radler({ mantel: "#fdfcf9", hose: "#2f3542", helm: "#d6243a", haut: HAUT[3], haar: "#262321", fahrzeug: rikscha() }) + `</g>`), { von: 480, bis: 800, d: 46, v: -12, y: FUSS }), css: TRET },
  // E-Roller saust vorbei
  { n: "e-roller", ort: "ufer", platz: "ufer-weg",
    bild: fahrt(am(0, 0, 1, schatten(1.7) + rad(-1.2, -.36, .36, { d: .3, speichen: 4 }) + rad(1.2, -.36, .36, { d: .3, speichen: 4 }) + L("M-1.2 -.44H1.1", "#3d3934", .26) + L("M1.2 -.4L1 -4M.6 -4H1.5", "#8ccf7e", .18) + L("M-1.6 -.7Q-1.2 -1 -.8 -.7", "#3d3934", .12) + F(kreis(1.12, -3.5, .12), "#f9e08a")
      + am(-.3, -.56, 1.25, figur({ mantel: "#2f3542", hose: "#4b5261", kopf: "kurz", haar: "#6b4a2e", armV: [1, -2.8], schatten: false, hinten: F("M-1.3 -3.7Q-1.3 -3.9 -1.1 -3.9H-.5v1.7h-.8Z", "#e9506b") + F("M-1.3 -2.8h.8v.14h-.8Z", "#c23a55") })) + L("M-3.6 -2.4h1.2M-3.9 -1.6h1.5M-3.4 -3.3h.9", "#fff", .08, 'opacity=".7"')), { von: 500, bis: 780, d: 15, v: -3, y: FUSS }) },
  // Seniorin mit Rollator
  { n: "rollator", ort: "ufer", platz: "ufer-weg", spiegeln: true,
    bild: hinher(geht(-.6, { mantel: "#8a5f8a", hose: "#5f564c", kopf: "dutt", haar: "#e6e2dc", haut: HAUT[2], armV: [1, -2.5] }, 1.2, .9) + L("M.5 -3.06H1.7V-.4M1.7 -1.6H.9V-.4", "#857d70", .16) + L("M.44 -3.06h.5", TINTE, .22) + F(rechteck(.8, -2.2, 1, .6), "#d6243a") + F(rechteck(.8, -2.2, 1, .16), "#b01d30") + F("M1 -2.5h.5v.3H1Z", "#e9d9b8")
      + rad(.9, -.3, .3, { d: 2, speichen: 4 }) + rad(1.8, -.3, .3, { d: 2, speichen: 4 }), { von: 708, bis: 740, d: 70, y: FUSS }) },
  // Dackel unterwegs
  { n: "dackel", ort: "ufer", platz: "ufer-weg", spiegeln: true,
    bild: hinher(am(0, 0, 1, `<g class="fu-geht" style="--takt:.14s">` + schatten(2) + dreh("fu-b1", -1.3, -.5, L("M-1.3 -.5V-.05", "#7a4a2a", .26)) + dreh("fu-b2", -1, -.5, L("M-1 -.5V-.05", "#7a4a2a", .26)) + dreh("fu-b2", 1.1, -.5, L("M1.1 -.5V-.05", "#7a4a2a", .26)) + dreh("fu-b1", 1.4, -.5, L("M1.4 -.5V-.05", "#7a4a2a", .26))
      + F("M-1.7 -.55Q-1.7 -1.15 -1 -1.15H1.3Q1.9 -1.15 2 -.9L2.9 -.95Q3.1 -.7 2.6 -.5H-1.2Q-1.7 -.5 -1.7 -.55Z", "#9a5f34") + F("M-1.2 -.5Q0 -.34 1.6 -.5Z", "#b5773f") + L("M1.5 -1.12L1.62 -.56", "#c8102e", .13)
      + F("M1.6 -1.1Q1.5 -.3 1.9 -.3Q2.1 -.6 2 -1.1Z", "#7a4a2a") + `<circle cx="2.3" cy="-.86" r=".07" fill="${TINTE}"/><circle cx="2.9" cy="-.82" r=".1" fill="${TINTE}"/>`
      + pendel(-1.7, -.9, L("M-1.7 -.9L-2.5 -1.5", "#9a5f34", .16), 16, .2) + `</g>`), { von: 520, bis: 570, d: 38, y: FUSS }) },
  // Gänsemarsch
  { n: "gaensemarsch", ort: "ufer", platz: "ufer-weg", zeit: "fsh", spiegeln: true,
    bild: hinher([0, -2, -4, -6].map((x, i) => am(x, 0, i ? .8 : 1.1, wipp(schatten(.9) + L("M-.1 -.6V-.05M.2 -.6V-.05", "#e8a23c", .1) + L("M-.1 -.05h.24M.2 -.05h.24", "#e8a23c", .1) + E(0, -1, .9, .56, "#fdfcf9") + F("M.5 -1.14Q-.1 -1.34 -.8 -1Q-.2 -.74 .46 -.9Z", "#000", `opacity=".08"`) + F("M-.7 -1.2L-1.2 -1.5L-.8 -.8Z", "#fdfcf9")
      + L("M.6 -1.2Q.9 -2 1 -2.5", "#fdfcf9", .34) + `<circle cx="1.04" cy="-2.6" r=".3" fill="#fdfcf9"/><circle cx="1.14" cy="-2.66" r=".05" fill="${TINTE}"/>` + F("M1.3 -2.66L1.8 -2.56L1.3 -2.46Z", "#e8a23c"), .3, -.1, i * -.08))).join(""), { von: 712, bis: 754, d: 48, y: FUSS }) },
  // Kaninchen im Gras
  { n: "kaninchen", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "sb",
    bild: U(2.6, [[-2, "#b9a58c", 1, 0], [1.2, "#fdfcf9", -1, -1.4], [3.2, "#8a7460", -1, -.6]].map(([x, farbe, s, v]) => huepf(am(x, 0, .9, E(0, -.7, .95, .7, farbe) + E(-.1 * s, -.4, .6, .3, "#000", `opacity=".07"`) + `<circle cx="${.8 * s}" cy="-1.2" r=".5" fill="${farbe}"/>` + L(`M${.7 * s} -1.6V-2.5M${.98 * s} -1.6V-2.4`, farbe, .2) + L(`M${.98 * s} -1.7V-2.3`, "#e9a58c", .07)
      + `<circle cx="${.98 * s}" cy="-1.26" r=".07" fill="${TINTE}"/><circle cx="${1.28 * s}" cy="-1.12" r=".05" fill="#e9a58c"/><circle cx="${-.95 * s}" cy="-.6" r=".24" fill="#fdfcf9"/>`), 3.2, -.5, v, .5 * s)).join("")) },
  // Maulwurf schaut aus seinem Hügel
  { n: "maulwurf", ort: "ufer", platz: "ufer-*", zeit: "fsh", stufe: 2,
    bild: U(1.4, F("M-4 0Q-3 -1.2 -2 0Z", "#6b4a32") + `<clipPath id="fu-cp-maul"><rect x="-3" y="-4" width="8" height="3"/></clipPath><g clip-path="url(#fu-cp-maul)"><g class="fu-maul">` + E(1, -1.4, .8, 1.2, "#3d3934") + F("M1.5 -1.9L2.2 -1.7L1.5 -1.5Z", "#e9a58c") + `<circle cx="1.3" cy="-2" r=".07" fill="#fdfcf9"/>` + L("M.4 -1.2L-.1 -1.5M1.6 -1.1L2.1 -1.3", "#e9a58c", .14) + `</g></g>` + F("M-.6 0Q1 -1.6 2.6 0Z", "#6b4a32") + F(kreis(-.9, -.1, .14) + kreis(2.9, -.08, .12) + kreis(3.3, -.06, .08), "#6b4a32")),
    css: `.fu-maul{animation:fu-maul 7s ease-in-out infinite}@keyframes fu-maul{0%,30%,100%{translate:0 2px}40%,80%{translate:0 0}}` },
  // Pfau schlägt ein Rad
  { n: "pfau", ort: "ufer", platz: "ufer-*", zeit: "fs", stufe: 3, wetter: "sb",
    bild: U(2.2, `<g class="fu-pfau-rad">` + F("M0 -1.4L-3.4 -3.6A4 4 0 0 1 3.4 -3.6Z", "#2f8f7a") + L([-2.4, -1.4, -.4, .6, 1.6, 2.5].map((x, i) => `M0 -1.4L${x} ${f(-4.2 - (2 - Math.abs(i - 2.5)) * .34)}`).join(""), "#247565", .07)
      + [-2.4, -1.4, -.4, .6, 1.6, 2.5].map((x, i) => `<circle cx="${x}" cy="${f(-4.2 - (2 - Math.abs(i - 2.5)) * .34)}" r=".34" fill="#f4c542"/><circle cx="${x}" cy="${f(-4.2 - (2 - Math.abs(i - 2.5)) * .34)}" r=".16" fill="#2f5fb5"/>`).join("")
      + [-1.7, -.8, .1, 1, 1.9].map(x => `<circle cx="${x}" cy="-3.1" r=".2" fill="#f4c542"/><circle cx="${x}" cy="-3.1" r=".09" fill="#2f5fb5"/>`).join("") + `</g>`
      + L("M-.2 -.7V-.05M.3 -.7V-.05", "#857d70", .1) + E(0, -1.3, .8, .7, "#2f5fb5") + E(-.1, -1.2, .5, .36, "#4a7fd0") + L("M.4 -1.7Q.8 -2.6 .7 -3.2", "#2f5fb5", .32) + `<circle cx=".72" cy="-3.3" r=".3" fill="#2f5fb5"/><circle cx=".82" cy="-3.36" r=".05" fill="#fdfcf9"/>` + F("M1 -3.34L1.4 -3.26L1 -3.18Z", "#e8a23c") + L("M.6 -3.6V-4M.76 -3.6V-4.06M.9 -3.58V-3.96", "#2f5fb5", .05)),
    css: `.fu-pfau-rad{transform-box:fill-box;transform-origin:50% 100%;animation:fu-pfau 9s ease-in-out infinite}@keyframes fu-pfau{0%,20%,100%{scale:.2 .5;opacity:.4}35%,85%{scale:1 1;opacity:1}}` },
  // Waschbär am Papierkorb
  { n: "waschbaer", ort: "ufer", platz: "ufer-*", zeit: "hw", stufe: 2,
    bild: U(2, F("M-.9 -2.6H.9L.7 0H-.7Z", "#5f7a5a") + F("M.3 -2.6H.9L.7 0H.36Z", "#000", `opacity=".1"`) + F(rechteck(-1.05, -2.8, 2.1, .26), "#4a6046") + pendel(.7, -2.8, am(.9, -2.8, .9, E(.6, -.8, .9, .7, "#8f8f8f") + `<circle cx="1.3" cy="-1.5" r=".56" fill="#a3a3a3"/>` + F("M.9 -1.6H1.8V-1.36H.9Z", TINTE) + `<circle cx="1.14" cy="-1.5" r=".07" fill="#fdfcf9"/><circle cx="1.5" cy="-1.5" r=".07" fill="#fdfcf9"/><circle cx="1.84" cy="-1.3" r=".07" fill="${TINTE}"/>` + F("M.9 -2L1 -2.4L1.2 -2ZM1.5 -2L1.7 -2.4L1.8 -1.96Z", "#8f8f8f")
      + L("M-.2 -.6Q-1.2 -.2 -1.4 -1.2", "#8f8f8f", .36) + L("M-.7 -.34L-.86 -.5M-1.16 -.5L-1.3 -.7", TINTE, .12)), 6, 1.3) + F(kreis(2.6, -.14, .2), "#fdfcf9") + F("M3 -.3h.5l-.1 .3h-.3Z", "#e9506b")) },
  // Paar auf der Bank
  { n: "bankpaar", ort: "ufer", platz: "ufer-*",
    bild: U(3.4, F(rechteck(-2.6, -2.3, 5.2, .26), "#9a6e44") + F(rechteck(-2.5, -4, 5, .24) + rechteck(-2.5, -3.4, 5, .24), "#8a5f38") + L("M-2.1 0V-4M2.1 0V-4", "#5f564c", .2)
      + am(-.8, -.35, 1.25, figur({ sitzen: true, mantel: "#4a7399", hose: "#3f3a44", kopf: "kurz", haar: "#6b4a2e", armV: [1.3, -3.5], schatten: false })) + am(.9, -.35, 1.25, dreh("fu-pendel", 0, -1.75, figur({ sitzen: true, mantel: "#e9506b", hose: "#4b5261", kopf: "lang", haar: "#262321", haut: HAUT[1], schatten: false }), "--w:1.6deg;--d:3.4s"))
      + auf(am(.1, -7.2, .42, F(HERZ, "#e9506b")), { d: 4, h: -2.6 }) + auf(am(.7, -7, .3, F(HERZ, "#f29bb0")), { d: 4, v: -2, h: -2.2, x: -.4 })) },
  // Nickerchen auf der Bank
  { n: "nickerchen", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "sb",
    bild: U(3.4, F(rechteck(-2.8, -2.3, 5.6, .26), "#9a6e44") + L("M-2.3 0V-2.3M2.3 0V-2.3", "#5f564c", .2) + L("M-1.9 -2.7H1.2", "#4b5261", .6) + `<g class="fu-nick">` + E(.5, -2.84, .9, .34, "#6b7fa3") + `</g>` + F("M1 -2.4Q1.6 -3.4 2.4 -2.4Z", "#6b7fa3")
      + pendel(.6, -2.6, L("M.6 -2.6V-1.5", "#6b7fa3", .3) + `<circle cx=".6" cy="-1.42" r=".17" fill="${HAUT[0]}"/>`, 4, 3.6)
      + `<circle cx="2.3" cy="-2.8" r=".6" fill="${HAUT[0]}"/>` + F("M1.5 -3.3L2.9 -3.5L3 -2.9L1.6 -2.7Z", "#fdfcf9") + L("M1.8 -3.1L2.7 -3.22M1.82 -2.94L2.5 -3.04", "#b9b1a3", .06)
      + E(-2.2, -2.56, .5, .2, TINTE) + [0, 1, 2].map(i => auf(`<text x="${f(2.8 + i * .2)}" y="-3.8" font-size="${f(.9 + i * .2)}" font-family="sans-serif" font-weight="700" fill="#857d70">z</text>`, { d: 3.6, v: -i * 1.2, h: -2.4, x: 1 })).join("")),
    css: `.fu-nick{transform-box:fill-box;transform-origin:50% 100%;animation:fu-nick 3.6s ease-in-out infinite alternate}@keyframes fu-nick{from{scale:1 .86}to{scale:1 1.14}}` },
  // Vorlesestunde auf der Decke
  { n: "vorleserin", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "sb",
    bild: amUfer(F("M-4.6 0H4.6L4.2 -.18H-4.2Z", "#e9506b") + L("M-3.4 -.09H3.4", "#fdfcf9", .05, `opacity=".6"`)
      + sitzt(-2.9, { mantel: "#b5651d", hose: "#4b5261", kopf: "dutt", haar: "#8a5a34", armV: [1.25, -3.1], klV: "fu-vorl-arm", inHand: F("M.9 -3.6L1.6 -3.4V-2.6L.9 -2.8Z", "#2f5fb5") + F("M1.6 -3.4L2.3 -3.6V-2.8L1.6 -2.6Z", "#fdfcf9") + L("M1.75 -3.3l.4 -.1M1.75 -3.1l.4 -.1", "#b9b1a3", .05) }, 1.25, true)
      + [[3.8, "#8ccf7e", "kurz", -1.3], [2.3, "#f4c542", "zopf", 0]].map(([x, farbe, kopf, v]) => wipp(sitzt(x, { s: -1, mantel: farbe, hose: "#4a7399", kopf, haar: "#6b4a2e" }, .9, true), 2.6, -.06, v)).join("")),
    css: `.fu-vorl-arm{animation:fu-vorl 5s ease-in-out infinite}@keyframes fu-vorl{0%,70%,100%{rotate:0deg}80%{rotate:-7deg}90%{rotate:2deg}}` },
  // Federball
  { n: "federball", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "sb",
    bild: U(1.4, steht(-4.4, { mantel: "#f19a4a", hose: "#2f3542", kopf: "zopf", haar: "#6b4a2e", armV: [1.2, -4.3], klV: "fu-fb-a", inHand: L("M1.2 -4.3L1.7 -5.2", "#857d70", .1) + E(1.9, -5.6, .36, .46, "#fff", `fill-opacity=".25" stroke="#857d70" stroke-width=".08"`) })
      + steht(4.4, { s: -1, mantel: "#6fb0e6", hose: "#4b5261", kopf: "kappe", hut: "#fdfcf9", armV: [-1.2, -4.3], klV: "fu-fb-b", inHand: L("M-1.2 -4.3L-1.7 -5.2", "#857d70", .1) + E(-1.9, -5.6, .36, .46, "#fff", `fill-opacity=".25" stroke="#857d70" stroke-width=".08"`) })
      + `<g class="fu-fb-x"><g class="fu-fb-y">` + F("M0 0L-.3 -.5H.3Z", "#fdfcf9", `stroke="#b9b1a3" stroke-width=".04"`) + `<circle r=".16" fill="#e9506b"/></g></g>`),
    css: `.fu-fb-x{animation:fu-fb-x 1.8s linear infinite alternate}@keyframes fu-fb-x{from{translate:-2.1px -7.3px}to{translate:2.1px -7.3px}}
.fu-fb-y{animation:fu-fb-y 1.8s linear infinite}@keyframes fu-fb-y{0%{translate:0 0;animation-timing-function:cubic-bezier(.33,.67,.67,1)}50%{translate:0 -2.8px;animation-timing-function:cubic-bezier(.33,0,.67,.33)}100%{translate:0 0}}
.fu-fb-a{animation:fu-fb-a 3.6s ease-in-out infinite}.fu-fb-b{animation:fu-fb-b 3.6s ease-in-out -1.8s infinite}
@keyframes fu-fb-a{0%,100%{rotate:6deg}8%{rotate:20deg}30%,80%{rotate:0deg}93%{rotate:-22deg}}@keyframes fu-fb-b{0%,100%{rotate:-6deg}8%{rotate:-20deg}30%,80%{rotate:0deg}93%{rotate:22deg}}` },
];
