// Fundstücke am Rheinufer, Teil 3 (für den Jahreskalender 2027): 50 weitere Szenen, Leute und Tiere.
// Bauweise wie in ufer-szenen.mjs: um x = 0 gezeichnet, höchstens 16 breit, Boden bei y = 0.
import { f, am, dreh, fahrt, hinher, figur, vogel, rad, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E, schatten, amUfer, FUSS } from "./hilfen.mjs";
import { geht, steht, ruhig, standrad, pendel, tretwerk, kurbelwerk, radler } from "./teile.mjs";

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
];
