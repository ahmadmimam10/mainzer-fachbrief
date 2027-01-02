// Fundstücke am Rheinufer, Teil 3 (für den Jahreskalender 2027): 50 weitere Szenen, Leute und Tiere.
// Bauweise wie in ufer-szenen.mjs: um x = 0 gezeichnet, höchstens 16 breit, Boden bei y = 0.
import { f, am, dreh, fahrt, hinher, figur, vogel, rad, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E, schatten, amUfer, FUSS } from "./hilfen.mjs";
import { geht, steht, ruhig, pendel, tretwerk, TRET, kurbelwerk, radler } from "./teile.mjs";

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
];
