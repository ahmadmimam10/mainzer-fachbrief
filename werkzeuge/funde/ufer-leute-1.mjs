// Fundstücke am Rheinufer, Teil 1: wer unterwegs ist (Leute, Fahrzeuge, Tiere). Regeln und Bausteine: hilfen.mjs.
import { f, am, dreh, fahrt, hinher, figur, vogel, rad, FUSS, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E, schatten, amUfer } from "./hilfen.mjs";
import { geht, pendel, ente, TRET, radler, raedchen, wipp } from "./teile.mjs";

const fuchs = () => {
  const bein = (x, kl) => dreh(kl, x, -1, L(`M${x} -1V-.06`, "#5a3a26", .26));
  return `<g class="fu-geht" style="--takt:.24s">` + schatten(2) + F("M-1.3 -1.5Q-2.6 -2 -3.6 -1.2Q-3.3 -.5 -2.3 -.7Q-1.6 -.9 -1.2 -1.1Z", "#d9772e") + F("M-3.6 -1.2Q-3.3 -.5 -2.6 -.66Q-2.9 -1.1 -2.9 -1.5Q-3.3 -1.5 -3.6 -1.2Z", "#fdfcf9")
    + bein(-1, "fu-b2") + bein(.8, "fu-b1") + E(0, -1.3, 1.5, .5, "#d9772e") + E(.2, -1.08, 1, .26, "#f3dcc4") + bein(-.7, "fu-b1") + bein(1.1, "fu-b2")
    + F("M1.1 -1.9Q1.5 -2.3 2 -1.9L2.9 -1.45L2 -1.2Q1.4 -1.2 1.1 -1.5Z", "#d9772e") + F("M1.2 -2L1.25 -2.7L1.65 -2.15ZM1.6 -2.1L1.9 -2.6L2 -1.95Z", "#5a3a26") + F("M2 -1.2L2.9 -1.45L2.2 -1.5Z", "#fdfcf9") + `<circle cx="2.9" cy="-1.46" r=".1" fill="${TINTE}"/><circle cx="1.95" cy="-1.72" r=".07" fill="${TINTE}"/></g>`;
};

export default [
  { n: "joggerin", ort: "ufer", platz: "ufer-weg",
    bild: fahrt(am(0, 0, 1.3, figur({ gehen: true, schwung: true, mantel: "#e9506b", hose: "#2f3542", kopf: "zopf", haar: "#6b4a2e", schuh: "#f4c542", armV: [.86, -3.02], armH: [-.02, -2.86] }), "fu-geht", "--takt:.24s;--fw:1.25;--fk:1.5"), { von: 500, bis: 780, d: 28, v: -4, y: FUSS }),
    css: `.fu-joggerin .fu-geht{rotate:7deg;animation-name:fu-jog}@keyframes fu-jog{from{translate:0 0}to{translate:0 -.34px}}` },
  { n: "radfahrer", ort: "ufer", platz: "ufer-weg", zeit: "fsh",
    bild: fahrt(am(0, 0, 1.25, schatten(2.4) + radler()), { von: 480, bis: 800, d: 19, v: -5, y: FUSS }), css: TRET },
  // Zeitungsbote: wirft im Vorbeifahren gefaltete Zeitungen
  { n: "zeitungsbote", ort: "ufer", platz: "ufer-weg", stufe: 2,
    bild: fahrt(am(0, 0, 1.25, schatten(2.4) + radler({ rahmen: "#2c5aa8", mantel: "#c8553d", helm: "#3d3934", haar: "#2a211c", dazu: F("M-1.2 -3.3Q-1.2 -3.4 -1.1 -3.4H-.1Q0 -3.4 0 -3.3V-2.2H-1.2Z", "#f19a4a") + F("M-1.2 -2.9H0v.16h-1.2Z", "#d6772a") + L("M-.9 -3.36L.42 -3.86", "#d6772a", .16) + F("M-1.05 -3.72h.9v.36h-.9Z", "#fdfcf9") + L("M-.9 -3.6h.6M-.9 -3.48h.6", "#b9b1a3", .05) })
      + [0, 1].map(i => `<g class="fu-zb-wurf" style="animation-delay:${-i * 1.7}s"><path fill="#fdfcf9" stroke="#8f9aa3" stroke-width=".08" d="M.2 -4.3h1v.6h-1Z"/><path stroke="#8f9aa3" stroke-width=".06" d="M.35 -4.1h.7M.35 -3.9h.7"/></g>`).join("")),
      { von: 480, bis: 800, d: 22, v: -3, y: FUSS }),
    css: TRET + `.fu-zb-wurf{transform-box:fill-box;transform-origin:50% 50%;animation:fu-zb-wurf 3.4s ease-in infinite}
@keyframes fu-zb-wurf{0%{translate:0 0;rotate:0deg;opacity:0}6%{opacity:1}45%{translate:-5px -2.6px;rotate:-260deg}85%{opacity:1}100%{translate:-10px 3.6px;rotate:-560deg;opacity:0}}` },
  // Kehrmaschine der Stadtreinigung: Bürste dreht, Rundumleuchte blinkt
  { n: "kehrmaschine", ort: "ufer", platz: "ufer-weg", wetter: "sbr",
    bild: fahrt(schatten(3.8) + F("M-3.3 -3.2Q-3.3 -3.5 -3 -3.5H.3V-4.1Q.3 -4.4 .6 -4.4H2.1Q2.3 -4.4 2.4 -4.2L3.1 -2.6V-1.1Q3.1 -.9 2.9 -.9H-3.1Q-3.3 -.9 -3.3 -1.1Z", "#f19a4a")
      + F("M-3.3 -1.75h6.4v.34h-6.4Z", "#d6772a") + F("M-2.85 -.9a.95 .95 0 0 1 1.9 0ZM.6 -.9a.95 .95 0 0 1 1.9 0Z", "#b9601f") + F("M.75 -4.05H2.1L2.7 -2.75H.75Z", "#c3d6e2") + F("M.75 -4.05H1.2L.95 -2.75H.75Z", "#fff", `opacity=".35"`)
      + `<circle cx="1.5" cy="-3.2" r=".42" fill="${HAUT[1]}"/><circle cx="1.88" cy="-3.1" r=".09" fill="${HAUT[1]}"/>` + F("M1.08 -3.25a.42 .42 0 0 1 .84 0Z", "#f19a4a") + L("M1.5 -3.27h.62", "#f19a4a", .1) + F("M1.06 -2.8h.9v.05h-.9Z", "#c3d6e2")
      + F("M-2.9 -3.2h2.7v1h-2.7Z", "#fdfcf9", `opacity=".35"`) + L("M-2.5 -2.9h1.9M-2.5 -2.55h1.3", "#fdfcf9", .12, `opacity=".7"`) + L("M.52 -3.5V-.95", "#d6772a", .08)
      + F("M-3.3 -1.4h.26v.5h-.26Z", "#d6243a") + F(kreis(3.02, -1.5, .15), "#fff3a8") + F("M.95 -4.56h.8v.2h-.8Z", "#5f564c") + `<path class="fu-blink" style="--d:.5s" fill="#ffd23c" d="M1.1 -4.9Q1.35 -5.06 1.6 -4.9v.36h-.5Z"/>`
      + rad(-1.9, -.75, .75, { d: 1.1, speichen: 4 }) + rad(1.55, -.75, .75, { d: 1.1, speichen: 4 }) + `<circle cx="-1.9" cy="-.75" r=".2" fill="#b9b1a3"/><circle cx="1.55" cy="-.75" r=".2" fill="#b9b1a3"/>`
      + L("M2.7 -.95Q3.2 -.9 3.5 -.62", "#5f564c", .26)
      + dreh("fu-dreh", 3.55, -.42, `<circle cx="3.55" cy="-.42" r=".44" fill="#857d70"/>` + L("M3 -.42h1.1M3.55 -.97v1.1M3.16 -.81l.78 .78M3.94 -.81l-.78 .78", "#3d3934", .1), "--d:.5s")
      + [0, 1, 2].map(i => `<circle class="fu-auf" style="--d:1.6s;--v:${-i * .5}s;--x:-1.6px;--h:-1.3px;--o:.5" cx="-3.5" cy="-.5" r="${f(.3 + i * .12)}" fill="#fff"/>`).join("")
      + [0, 1, 2].map(i => `<circle class="fu-auf" style="--d:.8s;--v:${-i * .27}s;--x:${f(.5 + i * .2)}px;--h:-.5px;--o:.8" cx="4" cy="-.3" r=".1" fill="#cfe6f2"/>`).join(""),
      { von: 470, bis: 810, d: 56, v: -12, y: FUSS }) },
  // Bimmelbahn für Ausflügler: kleine Lok mit zwei Wagen
  { n: "bimmelbahn", ort: "ufer", platz: "ufer-weg", zeit: "fs", stufe: 2,
    bild: fahrt(schatten(8, -3.5)
      + [-10.4, -5.4].map((x, k) => `<g transform="translate(${x} 0)">` + F("M0 -1.9H4.4V-.7H0Z", "#f6efe1") + F("M0 -1.2H4.4v.3H0Z", "#c8102e") + L("M.2 -1.9V-3.5M4.2 -1.9V-3.5M2.2 -1.9V-3.5", "#8a8276", .14) + F("M-.3 -3.9Q2.2 -4.5 4.7 -3.9V-3.5H-.3Z", "#c8102e")
        + [.75, 1.65, 2.95, 3.75].map((hx, i) => `<circle class="fu-wipp" style="--d:${f(.5 + i * .13)}s;--h:-.08px" cx="${hx}" cy="-2.3" r=".4" fill="${HAUT[(i + k) % 5]}"/><path fill="${BUNT[(i * 2 + k) % 6]}" d="M${f(hx - .4)} -2.36a.4 .42 0 0 1 .8 0Z"/>`).join("")
        + raedchen(.9, .42) + raedchen(3.5, .42) + L("M4.4 -1h.7", TINTE, .14) + `</g>`).join("")
      + F("M-.3 -2.9H2.4V-.7H-.3Z", "#3f7a52") + F("M-.3 -4.3H1.3V-2.9H-.3Z", "#356f49") + F("M-.5 -4.6H1.5v.34H-.5Z", "#c8102e") + F("M0 -4H1V-3.2H0Z", "#c3d6e2") + `<circle cx=".5" cy="-3.55" r=".3" fill="${HAUT[0]}"/>`
      + F("M2.4 -2.5H3.3L3.9 -.7H2.4Z", "#356f49") + F("M3.3 -1.1L4.3 -.36H3.5Z", "#c8102e") + F(kreis(3.3, -2.2, .2), "#fff3a8") + F("M1.75 -3.9h.55v1H1.75Z", TINTE) + F("M1.6 -4.1h.85v.26H1.6Z", "#c8102e") + F("M-.3 -1.55h3.5v.26H-.3Z", "#f4c542")
      + pendel(2.9, -3.3, `<circle cx="2.9" cy="-3" r=".24" fill="#f4c542"/>` + L("M2.9 -3.3v.1", "#8a8276", .08), 22, .35) + raedchen(.4, .55) + raedchen(2.6, .55)
      + [0, 1, 2].map(i => `<circle class="fu-auf" style="--d:2.4s;--v:${-i * .8}s;--x:-2.6px;--h:-2.6px;--o:.85" cx="2.02" cy="-4.4" r="${f(.34 + i * .1)}" fill="#fff"/>`).join(""),
      { von: 465, bis: 815, d: 62, v: -16, y: FUSS }) },
  { n: "skater", ort: "ufer", platz: "ufer-weg", zeit: "fsh",
    bild: fahrt(`<g class="fu-skater-sprung">` + am(0, -.5, 1.1, figur({ mantel: "#f4c542", hose: "#3f4654", kopf: "kappe", hut: "#2c5aa8", haar: "#3b2a22", armV: [1.3, -3.1], armH: [-1.3, -3.2], klV: "fu-skater-arm", klH: "fu-skater-arm", schatten: false, kurzarm: true,
        beine: L("M-.26 -2.05L-.7 -1.14L-.82 -.26", "#3f4654", .5) + L("M.26 -2.05L.78 -1.2L.8 -.26", "#3f4654", .5) + E(-.72, -.1, .42, .17, "#fdfcf9") + E(.94, -.1, .42, .17, "#fdfcf9") }))
      + `<g class="fu-skater-brett">` + L("M-1.5 -.5Q-1.3 -.36 -1 -.36H1Q1.3 -.36 1.5 -.5", "#8a5a3c", .2) + `<circle cx="-.85" cy="-.17" r=".17" fill="${TINTE}"/><circle cx=".85" cy="-.17" r=".17" fill="${TINTE}"/></g></g>` + schatten(1.5),
      { von: 500, bis: 780, d: 24, v: -9, y: FUSS }),
    css: `.fu-skater-sprung{animation:fu-skater-sprung 3s cubic-bezier(.3,.6,.4,1) infinite}@keyframes fu-skater-sprung{0%,62%,100%{translate:0 0;rotate:0deg}70%{translate:0 -.4px;rotate:-9deg}78%{translate:0 -1.7px;rotate:-3deg}90%{translate:0 0;rotate:3deg}}
.fu-skater-arm{animation:fu-skater-arm 3s ease-in-out infinite}@keyframes fu-skater-arm{0%,100%{rotate:-5deg}30%{rotate:6deg}62%{rotate:-4deg}76%{rotate:-22deg}90%{rotate:8deg}}
.fu-skater-brett{transform-box:fill-box;transform-origin:20% 50%;animation:fu-skater-brett 3s ease-in-out infinite}@keyframes fu-skater-brett{0%,64%,92%,100%{rotate:0deg}74%{rotate:-22deg}84%{rotate:8deg}}` },
  // Entenmutter mit Küken; das letzte trödelt und hüpft hinterher
  { n: "entenfamilie", ort: "ufer", platz: "ufer-weg", zeit: "f", wetter: "sbr", spiegeln: true,
    bild: hinher(am(2.7, 0, 1.3, ente()) + [.7, -.5, -1.7, -2.9].map((x, i) => am(x, 0, .62, ente({ farbe: "#f4d35a", bauch: "#fbe9a0", v: -i * .07 }))).join("")
      + am(-4.5, 0, .62, ente({ farbe: "#f4d35a", bauch: "#fbe9a0", v: -.2 }), "fu-huepf", "--d:2.2s;--h:-.7px;--x:.5px"), { von: 712, bis: 752, d: 46, y: FUSS }) },
  { n: "fuchs", ort: "ufer", platz: "ufer-weg", zeit: "hw", wetter: "sbn", stufe: 2,
    bild: fahrt(am(0, 0, 1.25, fuchs()), { von: 500, bis: 780, d: 34, v: -6, y: FUSS }) },
  // Krippenwagen einer Kita: Erzieherin schiebt, ein Kind läuft nebenher
  { n: "kitawagen", ort: "ufer", platz: "ufer-weg", zeit: "fsh", spiegeln: true,
    bild: hinher(geht(-4.2, { mantel: "#2f7f86", kopf: "dutt", haar: "#8a4a2e", armV: [1.5, -2.9], armH: [1.3, -2.8] })
      + schatten(3.2, 1) + L("M-2.2 -3.4L-1.6 -1.5", "#857d70", .2) + F("M-1.7 -2.6H3.7L3.4 -.8H-1.4Z", "#d6243a") + F("M-1.7 -2.6H3.7l-.06 .4H-1.64Z", "#f4c542")
      + [-.8, .4, 1.6, 2.8].map((x, i) => `<g class="fu-wipp" style="--d:${f(.6 + i * .17)}s;--h:-.12px"><circle cx="${x}" cy="-3.1" r=".5" fill="${HAUT[i % 5]}"/><path fill="${BUNT[(i * 2 + 1) % 6]}" d="M${f(x - .52)} -3.16a.52 .55 0 0 1 1.04 0Z"/><circle cx="${f(x + .22)}" cy="-3.05" r=".06" fill="${TINTE}"/></g>`).join("")
      + raedchen(-.6, .55) + raedchen(2.6, .55)
      + geht(6, { mantel: "#f19a4a", hose: "#4b5261", kopf: "muetze", hut: "#6fb0e6", armH: [-1.2, -3] }, .92), { von: 714, bis: 756, d: 44, y: FUSS }) },
  { n: "kinderwagen", ort: "ufer", platz: "ufer-weg", spiegeln: true,
    bild: hinher(geht(-2.4, { mantel: "#8a6b4f", kopf: "kurz", haar: "#2a211c", haut: HAUT[1], armV: [1.4, -2.85], armH: [1.2, -2.75] })
      + schatten(1.9, 1.4) + L("M-.55 -3.7L.2 -2.2", "#857d70", .18) + F("M.1 -2.4H2.9Q2.9 -1 1.5 -1Q.1 -1 .1 -2.4Z", "#2c4a7a") + F("M.1 -2.4Q.1 -3.9 1.6 -3.9V-2.4Z", "#3a5f9a") + L("M.6 -1L.35 -.5M2.4 -1L2.65 -.5", "#857d70", .14)
      + raedchen(.3, .5) + raedchen(2.7, .5)
      + pendel(2.9, -2.4, L("M2.9 -2.4Q3.2 -3.8 3 -5.2", "#857d70", .06) + E(3, -6, .75, .9, "#e9506b") + E(2.8, -6.3, .2, .32, "#fff", `opacity=".5"`), 5, 1.6), { von: 712, bis: 754, d: 40, y: FUSS }) },
];
