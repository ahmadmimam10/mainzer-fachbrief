// Fundstücke am Rheinufer, Teil 3 (für den Jahreskalender 2027): 50 weitere Szenen, Leute und Tiere.
// Bauweise wie in ufer-szenen.mjs: um x = 0 gezeichnet, höchstens 16 breit, Boden bei y = 0.
import { f, am, dreh, fahrt, hinher, figur, vogel, rad, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E, schatten, amUfer, FUSS } from "./hilfen.mjs";
import { geht, steht, pendel, ruhig, standrad, radler, tretwerk, kurbelwerk, TRET } from "./ufer-leute.mjs";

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
  // Postbotin wirft einen Brief in den gelben Kasten
  { n: "postbotin", ort: "ufer", platz: "ufer-*",
    bild: U(2.8, F(rechteck(2.45, -1.4, .3, 1.4), "#857d70") + F("M1.6 -3.3Q2.6 -3.95 3.6 -3.3V-1.4H1.6Z", "#f4c542") + F("M2.9 -3.56Q3.3 -3.5 3.6 -3.3V-1.4H2.9Z", "#000", `opacity=".08"`) + F(rechteck(1.95, -2.9, 1.3, .2), TINTE)
      + F("M2.15 -2.4h.9v.62h-.9Z", "#fdfcf9") + L("M2.3 -2.2h.6M2.3 -2h.4", "#b9b1a3", .06)
      + steht(-.3, { mantel: "#f4c542", hose: "#2f3f6b", kopf: "kappe", hut: "#2f3f6b", haar: "#6b4a2e", armV: [1.42, -2.2], klV: "fu-post-arm", inHand: `<g class="fu-post-brief">` + F("M1.36 -2.3h.74v.15h-.74Z", "#fdfcf9", `stroke="#b9b1a3" stroke-width=".04"`) + `</g>`,
        hinten: L("M.3 -3.7L-.9 -2.6", "#6b4a2e", .12) + F("M-1.5 -2.9Q-1.5 -3.1 -1.3 -3.1H-.5Q-.3 -3.1 -.3 -2.9V-1.7H-1.5Z", "#8a5f38") + F("M-1.5 -2.9H-.3v.3h-1.2Z", "#6b4a2e") + F("M-1.2 -3.4h.3v.4h-.3ZM-.8 -3.3h.26v.3h-.26Z", "#fdfcf9") })),
    css: `.fu-post-arm{animation:fu-post 4.4s ease-in-out infinite}@keyframes fu-post{0%,100%{rotate:34deg}28%,46%{rotate:0deg}64%,92%{rotate:34deg}}
.fu-post-brief{animation:fu-post-b 4.4s linear infinite}@keyframes fu-post-b{0%,34%{opacity:1;translate:0 0}42%{opacity:1;translate:.4px 0}44%,92%{opacity:0;translate:.4px 0}96%,100%{opacity:1;translate:0 0}}` },

  // Straßenkehrer mit Besen und Karre
  { n: "strassenkehrer", ort: "ufer", platz: "ufer-*",
    bild: U(2.6, F("M-4.3 -2.3H-3.1L-3.2 -.5H-4.2Z", "#5f7a5a") + F(rechteck(-4.4, -2.5, 1.4, .22), "#4a6046") + standrad(-3.7, -.4, .4, { speichen: 4 }) + L("M-3.2 -2.2L-2.6 -3", "#857d70", .12)
      + am(-.8, 0, 1.3, dreh("fu-pendel", 0, 0, figur({ mantel: "#f19a4a", hose: "#4b5261", kopf: "kappe", hut: "#f19a4a", armV: [1, -2.4], armH: [.7, -3], vorn: F("M-.7 -2.9h1.4v.2h-1.4ZM-.71 -2.45h1.42v.16h-1.42Z", "#f6f0c8"),
          inHand: dreh("fu-pendel", .7, -3, L("M.62 -3.24L2.3 -.3", "#9a6e44", .14) + F("M1.85 -.5L2.9 -.26L2.78 -.02L1.72 -.24Z", "#c9a67c") + L("M1.9 -.22l-.1 .2M2.2 -.16l-.1 .2M2.5 -.1l-.1 .2", "#a8845a", .06), "--w:5deg;--d:.8s") }), "--w:2.2deg;--d:.8s"))
      + auf(E(3.3, -.3, .5, .3, "#b9b1a3"), { d: 1.6, h: -.7, x: 1.2, o: .5 }) + auf(E(3.1, -.2, .34, .22, "#b9b1a3"), { d: 1.6, v: -.8, h: -.5, x: .9, o: .4 }) + F(kreis(4.6, -.2, .28) + kreis(5.1, -.14, .2) + kreis(4.9, -.42, .18), "#c98a3a")) },

  // Brautpaar spaziert vorbei, Herzen steigen auf
  { n: "hochzeitspaar", ort: "ufer", platz: "ufer-weg", zeit: "fsh", stufe: 2, spiegeln: true,
    bild: hinher(geht(-1, { mantel: "#fdfcf9", hose: "#f3ead2", kopf: "dutt", haar: "#6b4a2e", haut: HAUT[2], schuh: "#f3ead2", hinten: F("M-.5 -5.3Q-1.7 -4 -1.6 -1.6Q-.9 -2.4 -.5 -3.6Z", "#fff", `opacity=".75"`),
        vorn: F("M-.7 -3.2L-1.3 -.34H1.3L.7 -3.2Z", "#fdfcf9") + F("M-.1 -3.2H-.7L-1.3 -.34H-.1Z", "#000", `opacity=".06"`) + L("M-.7 -3.1H.7", "#e9d9b8", .12),
        inHand: L("M.6 -2.22v.5", "#5f8f4a", .1) + F(kreis(.5, -2.5, .3) + kreis(.86, -2.44, .26), "#e9506b") + F(kreis(.68, -2.72, .24), "#f4c542") + F(kreis(.7, -2.42, .14), "#fdfcf9") })
      + geht(1, { mantel: "#2f3542", hose: "#2f3542", kopf: "kurz", haar: "#262321", haut: HAUT[1], vorn: F("M.14 -3.9L.5 -3.5L.14 -3.1Z", "#fdfcf9") + F(kreis(.36, -3.3, .12), "#e9506b") })
      + auf(am(0, -7.4, .5, F(HERZ, "#e9506b")), { d: 3, h: -3 }) + auf(am(.8, -7, .36, F(HERZ, "#f19a4a")), { d: 3, v: -1.4, h: -3.4, x: -.6 }), { von: 520, bis: 572, d: 46, y: FUSS }) },

  // Zwillingswagen
  { n: "zwillingswagen", ort: "ufer", platz: "ufer-weg", spiegeln: true,
    bild: hinher(geht(-2.2, { mantel: "#3f7a52", hose: "#4b5261", kopf: "lang", haar: "#8a5a34", armV: [1.2, -2.6] })
      + L("M-.64 -3.38L.5 -2.5", "#857d70", .16) + L("M.9 -1.2L1.2 -.5M3.9 -1.2L3.6 -.5M1.2 -.5H3.6", "#857d70", .12)
      + F("M.4 -2.6H4.2V-1.5Q4.2 -1.1 3.8 -1.1H.8Q.4 -1.1 .4 -1.5Z", "#5f8fb5") + F("M.4 -1.8H4.2V-1.5Q4.2 -1.1 3.8 -1.1H.8Q.4 -1.1 .4 -1.5Z", "#000", `opacity=".1"`)
      + F("M.4 -2.6Q.4 -4 2.2 -4V-2.6Z", "#4a7399") + F("M2.4 -2.6Q2.4 -4 4.2 -4V-2.6Z", "#4a7399") + L("M.72 -2.8Q.86 -3.6 2 -3.8M2.72 -2.8Q2.86 -3.6 4 -3.8", "#fff", .06, `opacity=".4"`)
      + `<circle cx="1.6" cy="-2.9" r=".42" fill="${HAUT[0]}"/><circle cx="3.6" cy="-2.9" r=".42" fill="${HAUT[3]}"/><circle cx="1.78" cy="-2.94" r=".05" fill="${TINTE}"/><circle cx="3.78" cy="-2.94" r=".05" fill="${TINTE}"/>`
      + rad(1.2, -.5, .5, { d: 1.7, speichen: 4 }) + rad(3.6, -.5, .5, { d: 1.7, speichen: 4 }), { von: 712, bis: 752, d: 44, y: FUSS }) },

  // Kind auf dem Tretroller: ein Bein stößt an
  { n: "rollerkind", ort: "ufer", platz: "ufer-weg",
    bild: fahrt(am(0, 0, 1, schatten(1.6) + rad(-1.1, -.34, .34, { d: .4, speichen: 4 }) + rad(1.1, -.34, .34, { d: .4, speichen: 4 }) + L("M-1.1 -.36H1.1L.9 -3.2", "#e9506b", .16) + L("M.5 -3.22H1.3", TINTE, .2)
      + am(-.2, -.45, .95, figur({ mantel: "#6fb0e6", hose: "#2f3542", kopf: "helm", hut: "#f4c542", armV: [1.1, -2.8], schatten: false,
          beine: dreh("fu-roller-bein", -.2, -2.05, L("M-.2 -2.05V.24", "#2f3542", .5) + L("M-.2 -2.05V.24", "#000", .5, `opacity=".16"`) + E(-.04, .34, .42, .17, TINTE)) + L("M.26 -2.05V-.24", "#2f3542", .5) + E(.42, -.1, .42, .17, TINTE) }), "fu-wipp", "--d:.55s;--h:-.05px")), { von: 500, bis: 780, d: 24, v: -6, y: FUSS }),
    css: `.fu-roller-bein{animation:fu-roller 1.1s linear infinite}@keyframes fu-roller{0%,100%{rotate:-16deg;scale:1 1}45%{rotate:30deg;scale:1 1;animation-timing-function:ease-in-out}72%{rotate:8deg;scale:1 .8}}` },

  // Einradfahrer mit ausgebreiteten Armen
  { n: "einrad", ort: "ufer", platz: "ufer-weg", stufe: 2, spiegeln: true,
    bild: hinher(`<g style="--tp:1.9s">` + schatten(1.1) + rad(0, -.8, .8, { d: 1.9, speichen: 6 })
      + pendel(0, -.8, L("M0 -.8V-2.6", "#857d70", .16) + F("M-.55 -2.8Q0 -2.6 .55 -2.8V-2.56H-.55Z", TINTE) + dreh("fu-kurbel", 0, -.8, L("M-.3 -.8h.6", "#5f564c", .1) + L("M-.44 -.8h.28M.16 -.8h.28", TINTE, .14))
        + am(0, -.5, 1.1, figur({ mantel: "#b07cd8", hose: "#2f3542", kopf: "kappe", hut: "#f4c542", armV: [1.5, -3.6], armH: [-1.5, -3.6], klV: "fu-ein-a", klH: "fu-ein-b", beine: EINRAD.bein("#2f3542", true) + EINRAD.bein("#2f3542", false), schatten: false })), 4, .9) + `</g>`, { von: 710, bis: 750, d: 30, y: FUSS }),
    css: EINRAD.css + `.fu-ein-a,.fu-ein-b{animation:fu-ein-arm .9s ease-in-out infinite alternate}.fu-ein-b{animation-direction:alternate-reverse}@keyframes fu-ein-arm{from{rotate:-9deg}to{rotate:9deg}}` },

  // Stelzenläuferin
  { n: "stelzenlaeufer", ort: "ufer", platz: "ufer-weg", zeit: "fsh", stufe: 2, spiegeln: true,
    bild: hinher(am(0, 0, 1, schatten(1.4) + [[.3, "#d6243a", 0], [-.3, "#f4c542", -.7]].map(([x, farbe, v]) => dreh("fu-stelze", x, -5.6, L(`M${x} -2.6V-.1`, "#8a5f38", .18) + L(`M${x} -5.6V-2.4`, farbe, .42) + E(x + .1, -.07, .32, .12, TINTE), `animation-delay:${v}s`)).join("")
      + wipp(am(0, -3.4, 1.2, figur({ mantel: "#e9506b", hose: "#d6243a", kopf: "hut", hut: "#6fb0e6", haar: "#f19a4a", armV: [1.4, -3.4], armH: [-1.3, -3.2], beine: "", schatten: false, vorn: F("M-.72 -1.95h1.44v.3h-1.44Z", "#f4c542"),
          inHand: huepf(ball(1.4, -3.9, .36, "#f4c542"), 1.4, -1.3) })), .7, -.12)), { von: 524, bis: 570, d: 50, y: FUSS }),
    css: `.fu-stelze{animation:fu-stelze 1.4s linear infinite}@keyframes fu-stelze{0%,100%{rotate:-7deg;scale:1 1}50%{rotate:7deg;scale:1 1;animation-timing-function:ease-in-out}75%{rotate:1deg;scale:1 .965}}` },

  // Saxophonist
  { n: "saxophonist", ort: "ufer", platz: "ufer-*", wetter: "sb",
    bild: U(2.2, am(0, 0, 1.3, dreh("fu-pendel", 0, 0, wipp(figur({ mantel: "#2f3542", hose: "#4b5261", kopf: "hut", hut: "#2f3542", haut: HAUT[3], haar: "#262321", armV: [1, -2.7], armH: [.98, -3.4], schatten: false,
        vorn: L("M.7 -4.34Q1.06 -4.36 1.06 -3.9L.98 -2.3Q.96 -1.66 1.46 -1.66Q1.94 -1.66 1.94 -2.3", "#e0b032", .3) + F("M1.64 -2.3h.6l.16 -.46h-.92Z", "#e0b032") + F("M1.56 -2.76h.76v.12h-.76Z", "#c9972a")
          + F(kreis(1.04, -3.5, .09) + kreis(1.02, -3.1, .09) + kreis(1, -2.7, .09), "#c9972a") + L("M.62 -4.36h.2", TINTE, .12) }), .6, -.07), "--w:2.4deg;--d:2.6s"))
      + noten(2.8, -5.8) + F("M-3.6 -.5H-1.6L-1.9 0H-3.3Z", "#3d3934") + F("M-3.8 -.5H-1.4L-1.3 -1.5H-3.9Z", "#5a4a40") + F(kreis(-2.9, -.3, .13) + kreis(-2.4, -.26, .13) + kreis(-2.1, -.32, .11), "#f4c542")) },

  // Akkordeonspielerin auf dem Hocker: der Balg geht auf und zu
  { n: "akkordeon", ort: "ufer", platz: "ufer-*", zeit: "fsh",
    bild: U(2.2, hocker(0) + am(0, -.35, 1.25, dreh("fu-pendel", 0, -1.75, figur({ sitzen: true, mantel: "#8a5f8a", hose: "#3f3a44", kopf: "dutt", haar: "#c9c2b8", haut: HAUT[2], armV: [1.5, -3.06], klV: "fu-akk-arm", armH: [.3, -2.9], schatten: false,
        vorn: F("M.16 -3.66h.54v1.7h-.54Z", "#c8102e") + F("M.24 -3.5h.14v1.38h-.14Z", "#fdfcf9") + L("M.31 -3.42v1.22", TINTE, .05, `stroke-dasharray=".1 .12"`)
          + `<g class="fu-akk-balg" style="transform-box:fill-box;transform-origin:0 50%">` + F("M.7 -3.58H1.24V-2.04H.7Z", "#f3ead2") + L("M.84 -3.58V-2.04M.97 -3.58V-2.04M1.1 -3.58V-2.04", "#b9b1a3", .05) + `</g>`
          + `<g class="fu-akk-rechts">` + F("M1.24 -3.74h.5v1.86h-.5Z", "#c8102e") + F(kreis(1.49, -3.4, .07) + kreis(1.49, -3.1, .07) + kreis(1.49, -2.8, .07) + kreis(1.49, -2.5, .07) + kreis(1.49, -2.2, .07), "#fdfcf9") + `</g>` }), "--w:1.6deg;--d:2.4s"))
      + noten(2.6, -5.4)),
    css: `.fu-akk-balg{animation:fu-akk-b 2.4s ease-in-out infinite alternate}@keyframes fu-akk-b{from{scale:1 1}to{scale:1.7 1}}
.fu-akk-rechts{animation:fu-akk-r 2.4s ease-in-out infinite alternate}@keyframes fu-akk-r{from{translate:0 0}to{translate:.38px 0}}
.fu-akk-arm{animation:fu-akk-a 2.4s ease-in-out infinite alternate}@keyframes fu-akk-a{from{rotate:4deg}to{rotate:-8deg}}` },

  // Zwei beim Schach
  { n: "schachspieler", ort: "ufer", platz: "ufer-*", zeit: "fsh", wetter: "sb",
    bild: U(4.4, tisch(0, 2.6, 2.5) + F(rechteck(-.95, -2.64, 1.9, .14), "#f3ead2") + F("M-.95 -2.64h.24v.14h-.24ZM-.47 -2.64h.24v.14h-.24ZM.01 -2.64h.24v.14h-.24ZM.49 -2.64h.24v.14h-.24Z", TINTE)
      + [[-.7, TINTE, .52], [-.36, TINTE, .36], [0, "#fdfcf9", .4], [.3, "#fdfcf9", .36], [.64, "#fdfcf9", .56]].map(([x, farbe, h]) => F(`M${f(x - .1)} -2.64L${f(x - .05)} ${f(-2.64 - h + .12)}h.1L${f(x + .1)} -2.64Z`, farbe, `stroke="${TINTE}" stroke-width=".03"`) + `<circle cx="${x}" cy="${f(-2.64 - h + .06)}" r=".09" fill="${farbe}" stroke="${TINTE}" stroke-width=".03"/>`).join("")
      + hocker(-2.6) + am(-2.6, -.35, 1.25, figur({ sitzen: true, mantel: "#5f7a5a", hose: "#4b5261", kopf: "kappe", hut: "#8a7d6e", haar: "#c9c2b8", armV: [1.5, -2.5], klV: "fu-schach-zug", schatten: false }))
      + hocker(2.6) + am(2.6, -.35, 1.25, dreh("fu-pendel", 0, -1.75, figur({ s: -1, sitzen: true, mantel: "#b5651d", hose: "#3f3a44", kopf: "glatze", haut: HAUT[1], armV: [-.62, -4.2], armH: [-1.2, -2.5], schatten: false }), "--w:1.4deg;--d:3.8s"))),
    css: `.fu-schach-zug{animation:fu-schach 7.5s ease-in-out infinite}@keyframes fu-schach{0%,58%,100%{rotate:4deg}66%{rotate:-12deg}72%{rotate:-9deg}78%{rotate:-12deg}88%{rotate:4deg}}` },

  // Kaffeerad: Espresso vom Lastenrad
  { n: "kaffeerad", ort: "ufer", platz: "ufer-*", wetter: "sb",
    bild: U(4, standrad(-2.6, -.9, .9) + standrad(2.9, -.9, .9) + F(kreis(-2.6, -.9, .13) + kreis(2.9, -.9, .13), TINTE)
      + L("M-2.6 -.9L-2.25 -3M-2.75 -3.05h.95M2.9 -.9L2.5 -3.5M2.1 -3.6h.8", "#5f564c", .16)
      + L("M-1.3 -3.4V-7.3", "#857d70", .14) + F("M-3.7 -7.2Q-1.3 -8.7 1.1 -7.2Z", "#e9d9b8") + F("M-2.1 -7.2Q-1.3 -8.7 -.5 -7.2Z", "#c98a3a") + F("M-3.7 -7.2Q-3.1 -8 -2.3 -8.3Q-2.7 -7.8 -2.9 -7.2ZM1.1 -7.2Q.5 -8 -.3 -8.3Q.1 -7.8 .3 -7.2Z", "#c98a3a", `opacity=".5"`)
      + ruhig(.5, { mantel: "#3d2c1f", kopf: "dutt", haar: "#8a5a34", armV: [1.25, -3], schatten: false, vorn: F("M-.5 -3.5h1v1.55h-1Z", "#e9d9b8") }, 1.3, 2.8)
      + F("M-1.7 -3.2H2.2V-1H-1.7Z", "#6b4a32") + F("M-1.9 -3.45H2.4V-3.1H-1.9Z", "#3d2c1f") + F("M-1.7 -1.5H2.2V-1H-1.7Z", "#000", `opacity=".12"`) + E(.25, -2.15, .5, .62, "#e9d9b8") + L("M.25 -2.7Q.05 -2.15 .25 -1.6", "#6b4a32", .09)
      + F("M-1.2 -4.5h.95v1.05h-.95Z", "#b9b1a3") + F("M-1.3 -4.62h1.15v.16h-1.15Z", "#857d70") + F("M-.9 -3.9h.34v.3h-.34Z", "#3d2c1f") + F("M.3 -3.9h.4l-.05 .45h-.3ZM1 -3.9h.4l-.05 .45h-.3Z", "#fdfcf9")
      + auf(E(-.7, -4.9, .3, .4, "#fff"), { d: 2.6, h: -1.6, o: .6 }) + auf(E(-.9, -4.8, .24, .3, "#fff"), { d: 2.6, v: -1.3, h: -1.4, x: -.3, o: .5 })
      + ruhig(4.6, { s: -1, mantel: "#4a7399", hose: "#2f3542", kopf: "zopf", haar: "#262321", haut: HAUT[1], armV: [-1.1, -3], klV: "fu-kaffee-arm", inHand: F("M-1.3 -3.52h.4l-.06 .6h-.28Z", "#fdfcf9") + F("M-1.32 -3.56h.44v.1h-.44Z", "#5f564c") }, 1.3, 3.5)),
    css: `.fu-kaffee-arm{animation:fu-kaffee 6s ease-in-out infinite}@keyframes fu-kaffee{0%,55%,90%,100%{rotate:0deg}64%,80%{rotate:42deg}}` },

  // Brezelstand
  { n: "brezelstand", ort: "ufer", platz: "ufer-*",
    bild: U(3.4, bude(-.6, 5, 6.2, "#c98a3a", "#fdfcf9", "#c8102e") + L("M-2.9 -4.5H1.7", "#8a5f38", .1) + [-2.2, -1, .9].map(x => L(`M${x} -4.5v.3`, "#857d70", .05) + brezel(x, -3.8, .62)).join("")
      + am(-.6, 0, 1.15, figur({ mantel: "#fdfcf9", hose: "#4b5261", kopf: "muetze", hut: "#fdfcf9", haar: "#6b4a2e", armV: [1.5, -3.5], klV: "fu-brezel-arm", schatten: false, beine: "", inHand: brezel(1.6, -3.9, .5) }))
      + F(rechteck(-3.1, -2.85, 5, 2.85), "#c98a3a") + F(rechteck(-3.1, -2.85, 5, .26), "#a8672a") + F(rechteck(-3.1, -.5, 5, .5), "#000", `opacity=".1"`) + brezel(-.6, -1.5, 1, "#f3ead2")
      + am(3.6, 0, .95, figur({ s: -1, mantel: "#8ccf7e", hose: "#4b5261", kopf: "zopf", haar: "#8a5a34", armV: [-1.2, -3.6] }), "fu-huepf", "--d:2.4s;--h:-.4px")),
    css: `.fu-brezel-arm{animation:fu-brezel 4.8s ease-in-out infinite}@keyframes fu-brezel{0%,100%{rotate:16deg}40%,70%{rotate:-4deg}}` },

  // Fastnachter mit Narrenkappe und Fahne (in der fünften Jahreszeit)
  { n: "fastnachter", ort: "ufer", platz: "ufer-*", zeit: "w",
    bild: U(2.2, am(0, 0, 1.3, dreh("fu-pendel", 0, 0, figur({ mantel: "#c8102e", hose: "#2f5fb5", kopf: "kurz", haar: "#6b4a2e", armV: [.75, -2.9], armH: [-.9, -4.4], schatten: false,
          inHand: dreh("fu-pendel", .75, -2.9, L("M.75 -2.3V-7.4", "#857d70", .13) + `<g class="fu-fn-tuch">` + ["#c8102e", "#fdfcf9", "#2f5fb5", "#f4c542"].map((c, i) => F(`M.75 ${f(-7.4 + i * .62)}h2.7v.62h-2.7Z`, c)).join("") + `</g>`, "--w:4deg;--d:1.4s") })
        + F("M-.62 -5.12Q-.3 -6.5 .9 -6.2Q.5 -5.7 .7 -5.12Z", "#f4c542") + F("M-.64 -5.12H.72v-.26H-.64Z", "#2f5fb5") + F("M-.1 -5.4L.1 -6.26L.34 -5.4Z", "#c8102e") + ball(.95, -6.25, .17, "#c8102e"), "--w:3deg;--d:1.1s"))
      + [[-2.6, 0], [2.9, 1], [-1.9, 3], [3.6, 4], [1.9, 2]].map(([x, c], i) => `<rect class="fu-auf" style="--d:${f(3 + i * .4)}s;--v:${f(-i * .9)}s;--x:${i % 2 ? .6 : -.5}px;--h:6.5px;--o:1" x="${x}" y="-8" width=".24" height=".24" fill="${BUNT[c]}" transform="rotate(${i * 31} ${x} -8)"/>`).join("")),
    css: `.fu-fn-tuch{transform-box:fill-box;transform-origin:0 50%;animation:fu-fn 1s ease-in-out infinite alternate}@keyframes fu-fn{from{transform:skewY(-4deg)}to{transform:skewY(4deg)}}` },

  // Mainzer Schwellkopp
  { n: "schwellkopp", ort: "ufer", platz: "ufer-weg", zeit: "w", stufe: 3, spiegeln: true,
    bild: hinher(wipp(am(0, 0, 1.3, figur({ mantel: "#2f5fb5", hose: "#c8102e", kopf: "glatze", haut: "#f0c9a8", armV: [1.1, -2.2], armH: [-1.1, -2.2], gehen: true, vorn: F("M-.5 -3.98h1v.3h-1Z", "#fdfcf9") }), "fu-geht", "--takt:.6s")
      + E(-2.2, -7.4, .42, .62, "#e3b392") + E(.1, -7.6, 2.5, 2.9, "#f0c9a8") + F("M-2.2 -8.6Q.1 -11.6 2.5 -8.6Q.2 -9.4 -2.2 -8.6Z", "#6b4a2e") + E(1.2, -7.9, .28, .36, "#fdfcf9") + `<circle cx="1.3" cy="-7.9" r=".14" fill="${TINTE}"/>` + L("M.8 -8.5Q1.2 -8.7 1.6 -8.5", "#6b4a2e", .14)
      + E(2.3, -7.2, .7, .5, "#e9a58c") + L("M.6 -6Q1.5 -5.3 2.2 -6.1", "#a8472b", .2) + E(.2, -6.7, .5, .36, "#e9506b", 'opacity=".5"'), .6, -.25), { von: 520, bis: 574, d: 60, y: FUSS }) },

  // Gardist mit Trommel
  { n: "gardist", ort: "ufer", platz: "ufer-weg", zeit: "w", stufe: 2, spiegeln: true,
    bild: hinher(geht(0, { mantel: "#2f5fb5", hose: "#fdfcf9", kopf: "hut", hut: "#2f5fb5", haar: "#262321", armV: [1, -2.6], klV: "fu-gard-arm", armH: [.5, -2.5], klH: "fu-gard-arm2",
        vorn: L("M-.6 -3.5L.6 -2.3M.6 -3.5L-.6 -2.3", "#fdfcf9", .16) + F(kreis(0, -2.9, .12), "#f4c542") + L("M-.66 -3.86h.5M.16 -3.86h.5", "#f4c542", .16) + E(1.05, -2.05, .5, .62, "#c8102e") + E(1.05, -2.05, .34, .46, "#fdfcf9"),
        inHand: L("M1 -2.6L1.2 -2.2", "#9a6e44", .1), inHandH: L("M.5 -2.5L.9 -2.2", "#9a6e44", .1) })
      + pendel(.1, -7.3, am(.1, -7.3, .5, F("M0 -2.4Q.7 -1.2 0 0Q-.7 -1.2 0 -2.4Z", "#f4c542") + F("M0 -2.4Q.3 -1.2 0 0Z", "#fdfcf9", `opacity=".5"`)), 8, .5), { von: 706, bis: 754, d: 40, y: FUSS }),
    css: `.fu-gard-arm,.fu-gard-arm2{animation:fu-gard .25s ease-in-out infinite alternate}.fu-gard-arm2{animation-direction:alternate-reverse}@keyframes fu-gard{from{rotate:-10deg}to{rotate:12deg}}` },

  // Zwei mit Walking-Stöcken: Arme und Stöcke schwingen im Schritt mit
  { n: "nordic-walking", ort: "ufer", platz: "ufer-weg", spiegeln: true,
    bild: hinher([[-1.4, "#e9506b", "zopf", "#c9c2b8"], [1.3, "#8ccf7e", "kappe", "#8a7d6e"]].map(([x, farbe, kopf, haar]) => geht(x, { mantel: farbe, hose: "#2f3542", kopf, hut: "#fdfcf9", haar, schwung: true, armV: [.75, -2.5], armH: [-.5, -2.45],
        inHand: L("M.75 -2.62L.1 -.05", "#857d70", .08) + L("M.75 -2.74v.3", TINTE, .16), inHandH: L("M-.5 -2.57L-1.15 -.05", "#857d70", .08) })).join(""), { von: 700, bis: 756, d: 36, y: FUSS }) },

  // Yoga am Ufer: der Baum
  { n: "yoga", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "sb",
    bild: U(2, F("M-2.3 -.14H2.3L2.2 0H-2.2Z", "#b07cd8") + F("M-2.3 -.14H2.3v.05H-2.3Z", "#fff", `opacity=".3"`) + am(0, -.14, 1.3, dreh("fu-pendel", -.2, 0, figur({ mantel: "#6fb0e6", hose: "#2f3542", kopf: "dutt", haar: "#6b4a2e", armV: [.16, -5.75], armH: [0, -5.72], schatten: false, kurzarm: true,
        beine: L("M-.2 -2.05V-.2", "#2f3542", .5) + L("M.25 -2.05L1.05 -1.35L-.05 -1.1", "#2f3542", .46) + E(-.04, -.1, .42, .17, HAUT[0]) + E(-.1, -1.08, .2, .13, HAUT[0]) }), "--w:1.1deg;--d:2.9s"))
      + F("M3 -.9h.5v.9h-.5Z", "#6fb0e6") + F("M3.06 -1.06h.38v.2h-.38Z", "#fdfcf9")) },

  // Seilspringen
  { n: "seilspringen", ort: "ufer", platz: "ufer-*", zeit: "fsh", wetter: "sb",
    bild: U(1.6, `<g class="fu-seil" style="animation-delay:-.17s">` + L("M-1.1 -2Q0 2.2 1.1 -2", "#e9506b", .1) + `</g>` + huepf(kind(0, { mantel: "#f4c542", hose: "#4a7399", kopf: "zopf", haar: "#8a5a34", armV: [1.15, -2.1], armH: [-1.15, -2.1], schatten: false,
        inHand: L("M1.15 -2.24v.3", TINTE, .14), inHandH: L("M-1.15 -2.24v.3", TINTE, .14) }), .9, -.7)),
    css: `.fu-seil{transform-box:fill-box;transform-origin:50% 0;animation:fu-seil .9s linear infinite}@keyframes fu-seil{0%,100%{scale:1 1}50%{scale:1 -2.2}}` },

  // Hüpfkästchen: auf einem Bein von Feld zu Feld und wieder zurück
  { n: "huepfkaestchen", ort: "ufer", platz: "ufer-*", zeit: "fsh", wetter: "sb",
    bild: amUfer(L("M-3.6 -.06H3.4M-3.6 -.2V.06M-2.4 -.2V.06M-1.2 -.2V.06M0 -.2V.06M1.2 -.2V.06M2.4 -.2V.06M3.4 -.2V.06", "#fdfcf9", .1)
      + am(-3, 0, .95, dreh("fu-hkk", 0, 0, `<g class="fu-hkk-h">` + figur({ mantel: "#e9506b", hose: "#2f3542", kopf: "zopf", haar: "#262321", haut: HAUT[3], armV: [1, -3.4], armH: [-1, -3.3], schatten: false,
          beine: L("M-.1 -2.05L-.5 -1.3L-1.15 -1.5", "#2f3542", .44) + E(-1.26, -1.56, .17, .3, TINTE) + L("M0 -2.05V-.2", "#2f3542", .5) + E(.16, -.1, .42, .17, TINTE) }) + `</g>`))
      + am(4.6, 0, .95, figur({ s: -1, mantel: "#8ccf7e", hose: "#4b5261", kopf: "kappe", hut: "#f19a4a", armV: [-.9, -3.6], armH: [-.7, -3.5] }), "fu-huepf", "--d:3.2s;--h:-.3px")),
    css: HK },

  // Kreidebild auf dem Pflaster
  { n: "kreidebild", ort: "ufer", platz: "ufer-*", zeit: "fsh", wetter: "sb",
    bild: U(1.2, E(1.7, -.05, 2.8, .17, "#f3ead2", 'opacity=".5"') + E(.7, -.05, .7, .1, "#f4c542") + L("M-.3 -.05h.2M1.5 -.05h.2M.3 -.15l-.2 -.03M1.1 -.15l.2 -.03", "#f4c542", .07) + E(2.5, -.05, .5, .08, "#e9506b") + E(2.5, -.05, .2, .04, "#f4c542") + L("M3.2 -.05h.9", "#8ccf7e", .08) + E(3.7, -.09, .3, .05, "#6fb0e6")
      + hockt(-1.5, { mantel: "#b07cd8", hose: "#4a7399", kopf: "lang", haar: "#f19a4a", klV: "fu-kreide-arm", inHand: L("M1.44 -2.5l.08 .3", "#e9506b", .14) })
      + F("M-4.2 -.5h1v.5h-1Z", "#fdfcf9", `stroke="#b9b1a3" stroke-width=".05"`) + L("M-4 -.5v-.3", "#e9506b", .14) + L("M-3.7 -.5v-.34", "#6fb0e6", .14) + L("M-3.44 -.5v-.28", "#f4c542", .14)),
    css: `.fu-kreide-arm{animation:fu-kreide 1.6s ease-in-out infinite alternate}@keyframes fu-kreide{from{rotate:-7deg}to{rotate:6deg}}` },

  // Pantomime in der unsichtbaren Kiste
  { n: "pantomime", ort: "ufer", platz: "ufer-*", stufe: 2, wetter: "sb",
    bild: U(2, steht(0, { mantel: "#2f3542", hose: "#2f3542", kopf: "hut", hut: "#2f3542", haut: "#fdfcf9", haar: "#262321", armV: [1.5, -4.1], armH: [-1.5, -3.5], klV: "fu-pan-a", klH: "fu-pan-b",
        vorn: F("M-.66 -3.5h1.32v.24h-1.32ZM-.68 -3h1.36v.24h-1.36ZM-.7 -2.5h1.4v.24h-1.4Z", "#fdfcf9") + F("M-.4 -3.98h.8v.22h-.8Z", "#d6243a") })
      + L("M2.3 -7V-.4M-2.3 -7V-.4M-2.3 -7H2.3", "#fff", .06, 'stroke-dasharray=".3 .5" opacity=".7"') + F("M-4 -.5H-2.9L-3.1 0H-3.8Z", "#5f564c") + F(kreis(-3.5, -.5, .12) + kreis(-3.25, -.52, .1), "#f4c542")),
    css: `.fu-pan-a,.fu-pan-b{animation:fu-pan 2.8s ease-in-out infinite}.fu-pan-b{animation-name:fu-pan2}@keyframes fu-pan{0%,100%{rotate:-14deg}22%,50%{rotate:10deg}72%{rotate:-14deg}}@keyframes fu-pan2{0%,28%{rotate:12deg}50%,78%{rotate:-12deg}100%{rotate:12deg}}` },

  // Lebende Statue in Gold – wenn sie sich bewegt, erschrickt das Kind
  { n: "lebende-statue", ort: "ufer", platz: "ufer-*", stufe: 2, wetter: "sb",
    bild: U(2.4, F(rechteck(-1.3, -1.2, 2.6, 1.2), "#b9b1a3") + F(rechteck(-1.5, -1.4, 3, .26), "#a39a8c") + F(rechteck(.5, -1.14, .8, 1.14), "#000", `opacity=".08"`)
      + am(0, -1.4, 1.3, figur({ mantel: "#d9b23c", hose: "#c9a030", haut: "#e8c95a", haar: "#c9a030", schuh: "#b08a20", kopf: "hut", hut: "#c9a030", armV: [1.2, -4.4], klV: "fu-statue", schatten: false }))
      + `<path class="fu-blink" style="--d:1.9s" fill="#fff" transform="translate(-.9 -8.4) scale(.26)" d="${FUNKEL}"/>`
      + F("M2.6 -.4H3.8L3.6 0H2.8Z", "#5f564c") + F(kreis(3.1, -.4, .11) + kreis(3.35, -.42, .1), "#f4c542") + am(5, 0, .95, figur({ s: -1, mantel: "#e9506b", hose: "#4b5261", kopf: "zopf", haar: "#8a5a34", armV: [-1, -3.4] }), "fu-huepf", "--d:7s;--h:-.5px;--v:1.1s")),
    css: `.fu-statue{animation:fu-statue 7s ease-in-out infinite}@keyframes fu-statue{0%,80%,100%{rotate:0deg}86%,94%{rotate:-22deg}90%{rotate:-8deg}}` },

  // Zauberer mit Hut und Kaninchen
  { n: "zauberer", ort: "ufer", platz: "ufer-*", stufe: 2,
    bild: U(2.6, tisch(2.2, 1.8, 2.6, "#6b3f6b") + F("M1.4 -2.6h1.6v1.2h-1.6Z", "#8a2f4a") + `<g class="fu-hase">` + E(2.2, -4.2, .42, .5, "#fdfcf9") + L("M2.05 -4.6V-5.4M2.38 -4.6V-5.3", "#fdfcf9", .2) + L("M2.05 -4.7V-5.3M2.38 -4.7V-5.2", "#f6c9d0", .07) + `<circle cx="2.34" cy="-4.26" r=".06" fill="${TINTE}"/><circle cx="2.58" cy="-4.14" r=".05" fill="#e9a58c"/></g>`
      + F("M1.6 -3.9h1.2v1.3H1.6Z", TINTE) + F("M1.3 -2.75h1.8v.16H1.3Z", TINTE) + F("M1.6 -3.2h1.2v.2H1.6Z", "#8a2f4a")
      + steht(-.4, { mantel: "#2f3542", hose: "#2f3542", kopf: "hut", hut: "#2f3542", haar: "#262321", armV: [1.6, -4.2], klV: "fu-zau-arm", inHand: L("M1.6 -4.2L2.3 -5", TINTE, .1) + L("M2.16 -4.84L2.3 -5", "#fdfcf9", .1), hinten: F("M-.7 -3.9L-1.5 -1L.2 -1.4Z", "#8a2f4a") })
      + `<path class="fu-zau-stern" fill="#f4c542" transform="translate(2.5 -5.9) scale(.3)" d="${FUNKEL}"/>`),
    css: `.fu-hase{animation:fu-hase 6s ease-in-out infinite}@keyframes fu-hase{0%,42%,94%,100%{translate:0 1.3px}54%,84%{translate:0 0}}
.fu-zau-arm{animation:fu-zau 6s ease-in-out infinite}@keyframes fu-zau{0%,36%,92%,100%{rotate:14deg}42%{rotate:-16deg}47%{rotate:2deg}52%,84%{rotate:-4deg}}
.fu-zau-stern{transform-box:fill-box;transform-origin:50% 50%;animation:fu-zau-s 6s ease-out infinite}@keyframes fu-zau-s{0%,44%,90%,100%{opacity:0;scale:.3}50%{opacity:1;scale:1.2}60%,80%{opacity:.8;scale:.8}}` },

  // Kiosk mit Zeitungen
  { n: "kiosk", ort: "ufer", platz: "ufer-*",
    bild: U(3.4, F(rechteck(-2.6, -5.6, 5.2, 5.6), "#5f7a8a") + F("M-3.1 -5.6H3.1L2.6 -6.5H-2.6Z", "#4a6373") + F(rechteck(-1.5, -7.3, 3, .8), "#fdfcf9") + L("M-1.1 -6.9H1.1", "#c8102e", .22) + F(rechteck(-2, -4.6, 4, 2.2), "#2f3f4a")
      + am(0, 1, 1, figur({ mantel: "#b5651d", kopf: "kurz", haar: "#c9c2b8", beine: "", schatten: false, armV: [1.3, -3.6] }))
      + F("M-2.3 -4.9H2.3L2.8 -4.2H-2.8Z", "#fdfcf9") + F("M-2.3 -4.9h.8l-.12 .7h-.98ZM-.4 -4.9h.8l.1 .7h-1ZM1.5 -4.9h.8l.5 .7h-1Z", "#c8102e")
      + F(rechteck(-2.6, -2.5, 5.2, 2.5), "#5f7a8a") + F(rechteck(-2.8, -2.6, 5.6, .3), "#e9d9b8") + F(rechteck(1.4, -2.3, 1.2, 2.3), "#000", `opacity=".08"`)
      + F("M-2.2 -2h1.1v1.4h-1.1ZM-.8 -2H.3v1.4H-.8ZM.6 -2h1.1v1.4H.6Z", "#fdfcf9") + L("M-2 -1.7h.7M-.6 -1.7h.7M.8 -1.7h.7", "#c8102e", .14) + L("M-2 -1.4h.7M-2 -1.2h.5M-.6 -1.4h.7M-.6 -1.2h.5M.8 -1.4h.7M.8 -1.2h.5", "#b9b1a3", .06)
      + ruhig(4.2, { s: -1, mantel: "#8a5f8a", hose: "#3f3a44", kopf: "lang", haar: "#6b4a2e", armV: [-1.1, -2.9], inHand: F("M-1.5 -3.4h.8v1h-.8Z", "#fdfcf9") + L("M-1.4 -3.2h.6", "#c8102e", .1) + L("M-1.4 -3h.6M-1.4 -2.84h.4", "#b9b1a3", .05) }, 1.3, 3.2)) },

  // Blumenstand
  { n: "blumenstand", ort: "ufer", platz: "ufer-*", zeit: "fsh",
    bild: U(3.4, bude(0, 5.4, 6.4, "#8a9a6a", "#fdfcf9", "#8ccf7e") + am(-.2, 0, 1.15, figur({ mantel: "#3f7a52", kopf: "zopf", haar: "#8a5a34", beine: "", schatten: false, armV: [1.2, -3], klV: "fu-pendel" }))
      + F(rechteck(-2.7, -2.9, 5.4, 2.9), "#8a9a6a") + F(rechteck(-2.7, -2.9, 5.4, .24), "#76865a") + [-2.6, -1.3, 0, 1.3].map((x, i) => F(`M${x + .1} -1h1l-.14 1h-.72Z`, "#857d70") + F(`M${x + .1} -1h1l-.03 .2h-.94Z`, "#6f685c")
        + pendel(x + .6, -1, L(`M${x + .35} -1v-.8M${x + .6} -1v-1.1M${x + .85} -1v-.7`, "#5f8f4a", .08) + F(kreis(x + .35, -1.9, .26) + kreis(x + .85, -1.8, .24), BUNT[i]) + F(kreis(x + .6, -2.2, .28), BUNT[(i + 2) % 6]) + F(kreis(x + .35, -1.9, .1) + kreis(x + .85, -1.8, .09) + kreis(x + .6, -2.2, .1), "#fdf3c8"), 3, 2.2 + i * .3, -i * .5)).join("")) },

  // Lastenrad mit zwei Kindern
  { n: "lastenrad", ort: "ufer", platz: "ufer-weg",
    bild: fahrt(am(0, 0, 1.25, schatten(3.7, 1.5) + radler({ mantel: "#f19a4a", hose: "#2f3542", helm: "#fdfcf9", fahrzeug: lastenrad() })), { von: 480, bis: 800, d: 30, v: -9, y: FUSS }), css: TRET },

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
