// Fundstücke am Himmel, Teil 2 (für den Jahreskalender 2027): 25 weitere Flieger, Vögel und Wunderliches.
// Bauweise wie in himmel.mjs: jedes ist ein kleines eigenes Bild; himmel() setzt es an eine Stelle, zug() lässt es quer ziehen.
import { f, dreh, himmel, zug, TINTE, HAUT, kreis, L, F, E } from "./hilfen.mjs";
import { pendel, wipp, fluegel, schweb, bahn } from "./himmel.mjs";

const KONTUR = `stroke="#cfc8bd" stroke-width=".15" stroke-linejoin="round"`;
// Zug-Bilder, die zusätzlich auf und ab treiben (Name des Stücks, Klasse der Keyframes)
const TREIBT = (name, d = 3.2, a = "-3vh", b = "3vh") => `.fu-${name} .fu-zieh>svg{animation:i-ein 1.2s ease 1.2s both,fu-${name}-auf ${d}s ease-in-out infinite alternate}@keyframes fu-${name}-auf{from{translate:0 ${a}}to{translate:0 ${b}}}`;

// Kranich von der Seite, Flug nach rechts
const kranich = v => wipp(L("M-3 .2L-8.2 .7", "#3d3934", .28) + `<g transform="translate(.4 .1)">${fluegel("M-1.6 -.2Q-1 -4.6 2.6 -5.6Q2.2 -2.2 2 -.2Z", "#7a838d", .44, v - .06)}</g>`
  + F("M-3.4 -.4L-5 .1L-3.2 .5Z", "#5f6873") + F("M-3.4 0Q0 -1.3 3 -.5Q0 1.2 -3.4 .4Z", "#9aa3ad") + L("M2.6 -.2L7.2 -.5", "#9aa3ad", .5) + L("M5 -.3L7.1 -.48", "#4a4540", .3)
  + `<circle cx="7.5" cy="-.5" r=".46" fill="#4a4540"/><circle cx="7.5" cy="-.82" r=".2" fill="#d6243a"/>` + F("M7.9 -.75L9.5 -.45L7.9 -.25Z", "#b9a36a")
  + fluegel("M-1.8 -.2Q-1.2 -5 2.8 -6Q2.4 -2.4 2.2 -.2Z", "#aab3bb", .44, v, F("M2.8 -6Q2.4 -2.4 2.2 -.2L1.3 -.2Q2 -2.8 1.4 -5.2Z", "#3d3934")), .44, -.3, v);

// Bussard von unten, Nase nach rechts
const BUSSARD = F("M1.6 0Q2.4 -3 1 -5.6L.2 -5.2L.4 -5.9L-.6 -5.4L-.5 -6L-1.4 -5.2Q-1.8 -2.6 -1.2 0Q-1.8 2.6 -1.4 5.2L-.5 6L-.6 5.4L.4 5.9L.2 5.2L1 5.6Q2.4 3 1.6 0Z", "#7a5a3a")
  + E(.2, -3.3, .8, 1.5, "#b9966b") + E(.2, 3.3, .8, 1.5, "#b9966b") + F("M-1 0L-4 -1.5Q-4.6 0 -4 1.5Z", "#8a6a48") + L("M-3.7 -1.2Q-4.1 0 -3.7 1.2", "#5f4530", .3) + E(.2, 0, 2.2, .9, "#5f4530") + `<circle cx="2.4" cy="0" r=".7" fill="#5f4530"/>` + F("M2.9 -.2L3.6 0L2.9 .2Z", "#e8a23c");

// Lenkdrachen: fliegt Achten, die Leinen zeigen dabei immer zum Boden
const LENK = a => [35 + 22 * Math.sin(a), 15 + 8 * Math.sin(2 * a)];
const LEINEN = (() => { let k = ""; for (let i = 0; i <= 16; i++) { const [x, y] = LENK(i / 16 * 2 * Math.PI); k += `${f(i / 16 * 100)}%{translate:${f(x)}px ${f(y)}px;rotate:${f(Math.atan2(x - 35, 120 - y) * 180 / Math.PI)}deg}`; } return `@keyframes fu-lk-l{${k}}`; })();

const same = (x, y, v, d) => `<g class="fu-ah" style="--v:${v}s"><g transform="translate(${x} ${y})"><g class="fu-ah-dreh" style="--d:${d}s;--v:${v}s">` + F("M0 0Q1.2 -3.6 4.8 -4.2Q4.4 -1.4 .7 .5Z", "#c98a3a") + L("M.4 0Q2 -2.6 4.4 -3.8", "#a86f2a", .15) + L("M1.6 -1.4L3 -1.2M2.4 -2.4L3.9 -2.4", "#a86f2a", .1) + `<circle r=".55" fill="#8a5f38"/></g></g></g>`;
const schirmchen = (x, y, v) => `<g transform="translate(${x} ${y})">` + wipp(pendel(0, 3.8, L("M0 0L-1.9 -1.5M0 0L-1.2 -2.1M0 0L-.4 -2.4M0 0L.4 -2.4M0 0L1.2 -2.1M0 0L1.9 -1.5", "#fff", .13) + F(kreis(-1.9, -1.5, .13) + kreis(-1.2, -2.1, .13) + kreis(-.4, -2.4, .13) + kreis(.4, -2.4, .13) + kreis(1.2, -2.1, .13) + kreis(1.9, -1.5, .13), "#fff")
  + L("M0 0V3.2", "#b9b1a3", .14) + F("M0 3L.28 3.9L0 4.5L-.28 3.9Z", "#8a7460"), 9, 2.2 + (x % 4) * .3, v), 2.4 + (x % 5) * .3, -1.6, v) + `</g>`;

export default [
  // Segelflugzeug gleitet lautlos vorbei
  { n: "segelflieger", ort: "himmel", platz: "himmel-zug", zeit: "fsh", wetter: "sb",
    bild: zug(-62, .3, "0 0 44 12", pendel(22, 6, wipp(F("M24 5.6L33 1.6L34.6 1.8L28 5.6Z", "#e3dfd6", KONTUR) + F("M3.4 6.6L1.6 1.8H3.6L7.2 6.4Z", "#fdfcf9", KONTUR) + F("M.6 1.5H5.4V2.2H.6Z", "#e9e4da") + F("M1.6 1.8H3.6L4 2.6H1.9Z", "#c8102e")
      + F("M3 6.6Q14 5.4 30 5Q38 4.6 42.4 6.2Q43.2 6.8 42 7.2Q36 8.2 28 7.8Q14 7.4 3 7Z", "#fdfcf9", KONTUR) + F("M31 5Q35.4 4.2 39.6 5.4Q35 6 31 5.9Z", "#bfe0ee") + L("M5 6.95H40", "#c8102e", .28)
      + F("M22 6.6L8 10.6L9.6 11.2L27 7.2Z", "#f6f3ec", KONTUR) + F("M8 10.6L9.6 11.2L11.2 10.8L9.8 10.1Z", "#c8102e"), 5, -.5), 1.6, 6), { d: 46, v: -10 }) },

  // Paketdrohne: schwebt leicht vornübergeneigt, das Paket pendelt
  { n: "paketdrohne", ort: "himmel", platz: "himmel-zug", stufe: 2, wetter: "sb",
    bild: zug(-40, .16, "0 0 24 18", wipp(`<g transform="rotate(-4 12 6)">` + `<ellipse cx="8.6" cy="2.5" rx="3" ry=".3" fill="${TINTE}" opacity=".3"/><ellipse cx="15.4" cy="2.5" rx="3" ry=".3" fill="${TINTE}" opacity=".3"/>`
      + L("M5 5.6Q8 4.6 12 5.4Q16 4.6 19 5.6M5 5.6V3.6M19 5.6V3.6", "#4a4540", .55) + F("M4.4 3H5.6V3.9H4.4ZM18.4 3H19.6V3.9H18.4Z", "#2f2b28")
      + `<ellipse class="fu-flimmer2" cx="5" cy="2.9" rx="4.2" ry=".4" fill="${TINTE}" opacity=".6"/><ellipse class="fu-flimmer2" cx="19" cy="2.9" rx="4.2" ry=".4" fill="${TINTE}" opacity=".6"/>`
      + L("M9 7.4L8 9M15 7.4L16 9", "#4a4540", .35) + F("M8 5.2Q8 4.2 9.4 4.2H14.6Q16 4.2 16 5.2V6.8Q16 7.6 15 7.6H9Q8 7.6 8 6.8Z", "#4a4540") + F("M9 4.6H15V5.1H9Z", "#6b635a") + `<circle cx="8.3" cy="6.9" r=".75" fill="#2f2b28"/><circle cx="8.2" cy="6.9" r=".3" fill="#6fb0e6"/>`
      + `<circle class="fu-blink" cx="12" cy="6.1" r=".4" fill="#8ccf7e" style="--d:.5s"/><circle class="fu-blink" cx="15.2" cy="6.6" r=".3" fill="#e2332f" style="--d:.5s;--v:-.5s"/>`
      + pendel(12, 7.6, L("M12 7.6V9.4M12 9.4L9.4 10.7M12 9.4L14.6 10.7", "#857d70", .2) + F("M8.2 10.6H15.8V16.2H8.2Z", "#c98a3a") + F("M13.8 10.6H15.8V16.2H13.8Z", "#b47a30") + L("M11.4 10.6V16.2", "#e9d9b8", .7) + F("M8.9 13.6h1.8v1.6H8.9Z", "#fdfcf9") + L("M9.2 14.1h1.2M9.2 14.7h.8", "#857d70", .12), 5, 1.4) + `</g>`, 1.8, -.5), { d: 34, v: -6, nachLinks: true }) },

  // Kraniche ziehen im Keil
  { n: "kraniche", ort: "himmel", platz: "himmel-zug", zeit: "fh",
    bild: zug(-64, .5, "0 0 70 26", [[58, 13], [48, 8.4], [48, 17.6], [38, 4.4], [38, 21.6], [28, 1.6], [28, 24.4]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${kranich(-i * .11)}</g>`).join(""), { d: 52, v: -12 }) },

  // Ein Bussard kreist ruhig, ohne Flügelschlag
  { n: "bussard", ort: "himmel", platz: "himmel-r", wetter: "sb",
    bild: himmel(104, -60, .4, "0 0 60 34", `<g style="animation:fu-bus 18s linear infinite">${BUSSARD}</g>`),
    css: bahn("fu-bus", a => [30 + 21 * Math.cos(a), 17 + 9 * Math.sin(a)]) },

  // Ein Pelikan (ganz selten): Kopf zurückgelegt, schwerer Flügelschlag
  { n: "pelikan", ort: "himmel", platz: "himmel-zug", stufe: 3, zeit: "fs",
    bild: zug(-50, .26, "0 -3 40 23", wipp(L("M9 11.4L5 12.4M9.6 12L6 13.4", "#f19a4a", .5) + F("M10.4 9.4L5.4 9L6.6 11.6L10 11.8Z", "#f1ede4", KONTUR)
      + `<g transform="translate(1.4 .2)">${fluegel("M12 9.4Q14 1 23 -1Q22.4 5 21.6 9.4Z", "#e3e7ea", .6, -.08, F("M12 9.4Q14 1 23 -1Q22.8 0 22.6 .9Q16 2 13.4 9.4Z", "#5f564c"))}</g>`
      + E(17, 10.6, 8, 3.5, "#fdfcf9", KONTUR) + F("M9.6 11.8Q17 15.4 24.6 11.6Q17 13.9 9.6 11.8Z", "#e9e4da") + L("M23.6 9.6Q27.4 9.4 27.6 7.2Q27.6 5.4 29.4 5.2", "#fdfcf9", 2.2)
      + `<circle cx="30" cy="5.2" r="1.6" fill="#fdfcf9"/><circle cx="30.6" cy="4.8" r=".24" fill="${TINTE}"/>` + F("M31 6Q35 10.8 39.4 6.2Z", "#f19a4a") + F("M31.2 4.4L39.6 6L31.2 6.3Z", "#f0b84a")
      + fluegel("M11.6 9.6Q13.6 0 24 -2Q23.2 5 22 9.6Z", "#fdfcf9", .6, 0, F("M11.6 9.6Q13.6 0 24 -2Q23.8 -.8 23.6 .2Q16 1.4 13 9.6Z", "#3d3934")), .6, -.5), { d: 40, v: -8 }) },

  // Ein entflogener Papagei
  { n: "papagei", ort: "himmel", platz: "himmel-zug", stufe: 2, zeit: "fs", wetter: "sb",
    bild: zug(-36, .15, "0 -1 30 17", wipp(L("M9 9.2L1 12.2", "#2f5fb5", .8) + L("M9 9.8L2 14.4", "#d6243a", .8) + L("M9 9.5L.4 13.4", "#3f7fd0", .5) + `<g transform="translate(.8 .2)">${fluegel("M11 8.2Q12.6 2 18.6 .6Q18 5 17.6 8.2Z", "#234a94", .22, -.03)}</g>`
      + E(14, 9, 5.6, 2.7, "#d6243a") + F("M9 9.8Q14 12.6 19 9.8Q14 11.2 9 9.8Z", "#b01f33") + `<circle cx="20.2" cy="7.6" r="2.3" fill="#d6243a"/><circle cx="21" cy="7.2" r="1" fill="#fdfcf9"/><circle cx="21.2" cy="7.1" r=".3" fill="${TINTE}"/>`
      + F("M22 8.2Q23 9.4 23.6 9.6Q22.6 10.1 21.8 9.2Z", "#3d3934") + F("M22 6.4Q24.8 6.4 24 9.6Q23 9 22.2 8.2Z", "#f1ede4")
      + fluegel("M10.6 8.4Q12.2 1.4 19 0Q18.4 5 18 8.4Z", "#d6243a", .22, 0, F("M11.4 5.4Q13.2 2.2 16.6 .7Q17.2 2.6 17.4 4.6Q14.4 4.6 12 6.6Z", "#f4c542") + F("M14.4 1.6Q16.6 .4 19 0Q18.7 2.2 18.4 3.8Q16.6 2.2 14.4 1.6Z", "#2f5fb5")), .22, -.3), { d: 26, v: -5 }) },

  // Eine Biene ganz nah: summt hin und her und dreht sich dabei um
  { n: "biene", ort: "himmel", platz: "himmel-l", zeit: "fs", wetter: "sb",
    bild: schweb(-22, -30, .08, "0 0 16 12", `<ellipse class="fu-flimmer" cx="7" cy="3.4" rx="2.6" ry="3" fill="#fff" stroke="#cfd8de" stroke-width=".15" opacity=".8"/><ellipse class="fu-flimmer" cx="10" cy="3.6" rx="2.2" ry="2.6" fill="#fff" stroke="#cfd8de" stroke-width=".15" opacity=".7"/>`
      + L("M7 10.6l-.5 1M9 10.7v1M11 10.3l.5 .9", TINTE, .25) + F("M3.5 7.2L1.6 7.8L3.6 8.4Z", TINTE) + E(8, 7.6, 4.6, 3.2, "#f4c542") + F("M4.4 8.8Q8 11.4 11.6 9.6Q8 12 4.4 8.8Z", "#d9a72a")
      + F("M5.6 4.9Q6.6 7.6 5.6 10.3L7 10.7Q8 7.6 7 4.5Z", TINTE) + F("M8.8 4.5Q9.8 7.6 8.8 10.7L10.2 10.5Q11.2 7.6 10.2 4.7Z", TINTE) + L("M13.6 5.8Q14.4 4.4 15.4 4.6M12.8 5.6Q13.2 4.2 14 3.8", TINTE, .25)
      + `<circle cx="13" cy="7.4" r="1.9" fill="${TINTE}"/><circle cx="13.8" cy="6.9" r=".45" fill="#fdfcf9"/>`, "fu-bn"),
    css: `.fu-bn{animation:fu-bn 10s ease-in-out infinite}@keyframes fu-bn{0%,100%{translate:0 0;scale:1 1}15%{translate:3vw -2vh}32%{translate:6vw 1vh;scale:1 1}35%{scale:-1 1}50%{translate:2vw 3vh}66%{translate:-3vw 1vh;scale:-1 1}69%{scale:1 1}84%{translate:-2vw -2vh}}` },

  // Libelle: steht in der Luft und schießt dann ein Stück weiter
  { n: "libelle", ort: "himmel", platz: "himmel-r", zeit: "s", wetter: "sb",
    bild: schweb(108, -24, .09, "0 0 22 12", `<g class="fu-flimmer">` + F("M13.8 5.6Q12.6 1 8.6 .4Q10.4 3.6 12.4 5.8Z", "#cfe6f2", `stroke="#9fc3d8" stroke-width=".12" opacity=".85"`) + F("M13.8 6.4Q12.6 11 8.6 11.6Q10.4 8.4 12.4 6.2Z", "#cfe6f2", `stroke="#9fc3d8" stroke-width=".12" opacity=".85"`)
      + F("M12.8 5.6Q10.6 2.2 6.8 2.2Q9.2 4.4 11.6 5.9Z", "#cfe6f2", `stroke="#9fc3d8" stroke-width=".12" opacity=".7"`) + F("M12.8 6.4Q10.6 9.8 6.8 9.8Q9.2 7.6 11.6 6.1Z", "#cfe6f2", `stroke="#9fc3d8" stroke-width=".12" opacity=".7"`) + `</g>`
      + L("M1.4 6H12", "#2f8f7a", .8) + L("M3.2 5.6V6.4M5 5.6V6.4M6.8 5.6V6.4M8.6 5.6V6.4M10.4 5.6V6.4", "#1f6f5e", .14) + L("M1.4 6H2.6", "#3f7fd0", .8) + E(13.4, 6, 1.8, 1.2, "#2f8f7a") + E(13.6, 5.7, 1, .4, "#5fb7a2")
      + `<circle cx="15.5" cy="6" r="1.1" fill="#2f8f7a"/>` + F(kreis(15.9, 5.3, .72) + kreis(15.9, 6.7, .72), "#6fb0e6") + F(kreis(16.1, 5.1, .22) + kreis(16.1, 6.5, .22), "#fff"), "fu-lb"),
    css: `.fu-lb{animation:fu-lb 9s cubic-bezier(.3,0,.2,1) infinite}@keyframes fu-lb{0%,16%{translate:-8vw 0;scale:1 1}20%,36%{translate:-4vw -3vh;scale:1 1}40%,54%{translate:0 1vh;scale:1 1}56%{scale:-1 1}60%,74%{translate:-5vw 4vh;scale:-1 1}78%,92%{translate:-10vw 1vh;scale:-1 1}94%{scale:1 1}96%,100%{translate:-8vw 0;scale:1 1}}` },

  // Pusteblumen-Schirmchen treiben vorbei
  { n: "pusteblume", ort: "himmel", platz: "himmel-l", zeit: "fs", wetter: "sb",
    bild: schweb(-30, -40, .26, "0 0 40 30", [[6, 22, 0], [15, 12, -2], [24, 18, -4], [33, 7, -1], [29, 26, -5], [10, 5, -3]].map(([x, y, v]) => schirmchen(x, y, v)).join(""), "fu-pb"),
    css: `.fu-pb{animation:fu-pb 26s linear infinite}@keyframes fu-pb{0%{translate:-6vw 3vh;opacity:0}8%{opacity:1}90%{opacity:1}100%{translate:12vw -6vh;opacity:0}}` },

  // Ahornsamen trudeln herab (im Herbst): das Flügelchen dreht sich um den Kern
  { n: "ahornsamen", ort: "himmel", platz: "himmel-r", zeit: "h",
    bild: schweb(108, -70, .2, "0 0 30 40", same(6, 6, 0, .34) + same(16, 2, -3.6, .42) + same(24, 10, -7.3, .3), "fu-ahw"),
    css: `.fu-ah{animation:fu-ah 11s linear var(--v,0s) infinite}@keyframes fu-ah{0%{translate:0 -4px;opacity:0}8%{opacity:1}25%{translate:-3px 6px}50%{translate:1px 16px}75%{translate:-4px 25px}92%{opacity:1}100%{translate:-2px 34px;opacity:0}}
.fu-ah-dreh{animation:fu-ah-d var(--d,.35s) ease-in-out var(--v,0s) infinite alternate}@keyframes fu-ah-d{from{scale:1 1;rotate:-14deg}to{scale:-1 1;rotate:14deg}}` },

  // Eine Feder schaukelt herab: hin und her wie ein Blatt
  { n: "feder", ort: "himmel", platz: "himmel-m", wetter: "sb",
    bild: schweb(40, -64, .07, "0 0 14 20", F("M6.6 1.4Q11.6 5.4 10 12Q9.2 15.4 7.6 17.4Q3.2 13.6 3.6 8Q4 3.8 6.6 1.4Z", "#fdfcf9", KONTUR) + F("M6.6 1.4Q9.4 3.4 10.2 6.4Q8.4 4.6 6.8 4.4Q5.4 4.6 4.2 6Q4.8 3.2 6.6 1.4Z", "#c9c2b8", `opacity=".6"`)
      + L("M7 5.4L9.6 3.9M7.2 8L10.4 6.6M7.4 10.6L10.2 9.8M7.5 13L9.4 12.6M6.9 5.6L4.9 4.6M7.1 8.2L3.9 7.6M7.3 10.8L4 11M7.5 13.2L5.2 14", "#e3dfd8", .18)
      + L("M6.6 1.8Q7.6 10 7.6 19.4", "#b9b1a3", .28) + L("M7.6 17.6l-1 .8M7.6 17.9l1 .7M7.6 18.4l-.8 .9", "#e3dfd8", .18), "fu-fd"),
    css: `.fu-fd{transform-origin:50% 0;animation:fu-fd 18s ease-in-out infinite}@keyframes fu-fd{0%{translate:0 -8vh;rotate:-18deg;opacity:0}8%{opacity:1}14%{translate:3vw -5vh;rotate:16deg}28%{translate:-3vw -1vh;rotate:-18deg}42%{translate:3vw 3vh;rotate:16deg}56%{translate:-3vw 7vh;rotate:-18deg}70%{translate:3vw 11vh;rotate:16deg}84%{translate:-2vw 15vh;rotate:-14deg;opacity:1}100%{translate:1vw 19vh;rotate:8deg;opacity:0}}` },

  // Luftpost: ein Brief mit Flügeln
  { n: "luftpost", ort: "himmel", platz: "himmel-zug", stufe: 2,
    bild: zug(-44, .15, "0 0 26 16", wipp(`<g transform="translate(1 .2)">${fluegel("M17 7Q18.4 2 23.4 .4Q22.6 4.4 20.6 7Z", "#dfe6ec", .24, -.05, L("M17 7Q18.4 2 23.4 .4Q22.6 4.4 20.6 7", "#b9c2c9", .18))}</g>`
      + `<g transform="rotate(-6 13 10.5)">` + F("M5 6H21V15H5Z", "#fdfcf9", `stroke="#b9b1a3" stroke-width=".2"`) + L("M5.3 6.3H20.7V14.7H5.3Z", "#d6243a", .5, `style="stroke-linecap:butt;stroke-dasharray:1 3"`) + L("M5.3 6.3H20.7V14.7H5.3Z", "#2f5fb5", .5, `style="stroke-linecap:butt;stroke-dasharray:1 3;stroke-dashoffset:2"`)
      + L("M5.6 6.6L13 11.6L20.4 6.6", "#b9b1a3", .3) + F("M16.8 7.4h2.6v2.6h-2.6Z", "#c8102e") + F("M17.4 8h1.4v1.4h-1.4Z", "#e9506b") + L("M7.4 12.4h5M7.4 13.4h3.4", "#b9b1a3", .25) + `</g>`
      + fluegel("M6 7Q7.6 1.4 13 0Q12 4.4 10 7Z", "#fdfcf9", .24, 0, L("M6 7Q7.6 1.4 13 0Q12 4.4 10 7Z", "#aab3bb", .22) + L("M8 5.4Q9.4 2.8 11.6 1.4M9.2 6Q10.2 4 11.6 2.8", "#c3cad1", .18)), .24, -.35), { d: 30, v: -9 }) },

  // Ein Zeitungsblatt flattert davon
  { n: "zeitungsblatt", ort: "himmel", platz: "himmel-zug", wetter: "br",
    bild: zug(-30, .12, "0 0 20 16", dreh("fu-zb", 10, 8, `<g class="fu-zb-falt">` + F("M2 3Q10 .6 18 3Q16.4 8 18 13Q10 15.4 2 13Q3.6 8 2 3Z", "#fdfcf9", `stroke="#c9c2b8" stroke-width=".18"`) + L("M10 2V14.2", "#e3dfd8", .15) + L("M4.8 4.6Q10 3 15.2 4.6", "#181716", .8)
      + `<circle cx="15.4" cy="6" r=".4" fill="#c8102e"/>` + L("M4.8 7Q7 6.5 9 6.5M4.8 8.6Q7 8.2 9 8.2M4.8 10.2Q7 9.9 9 9.9M4.8 11.8Q6.4 11.6 8 11.6", "#b9b1a3", .3) + F("M11.2 7.4h3.8v2.8h-3.8Z", "#c9c2b8") + L("M11.2 11.4h3.8", "#b9b1a3", .3) + `</g>`), { d: 22, v: -4 }),
    css: TREIBT("zeitungsblatt", 3.4) + `.fu-zb{animation:fu-zb 7s linear infinite}@keyframes fu-zb{0%{rotate:-20deg;animation-timing-function:ease-out}40%{rotate:130deg;animation-timing-function:ease-in-out}60%{rotate:105deg;animation-timing-function:ease-in}100%{rotate:340deg}}
.fu-zb-falt{transform-box:fill-box;transform-origin:50% 50%;animation:fu-zb-f 1.7s ease-in-out infinite alternate}@keyframes fu-zb-f{from{scale:1 1}to{scale:1 .4}}` },

  // Ein Hut im Wind
  { n: "flieghut", ort: "himmel", platz: "himmel-zug", wetter: "br",
    bild: zug(-22, .09, "0 0 20 14", `<g class="fu-pendel" style="transform-box:fill-box;transform-origin:50% 50%;--w:26deg;--d:1.1s">` + E(10, 9.8, 9, 1.9, "#7a5230") + F("M5.4 9Q5 3 8 2.4Q10 3.4 12 2.4Q15 3 14.6 9Z", "#8a5f38") + F("M11 2.9Q12 2.4 12.4 2.5Q15 3.2 14.6 9H12.4Q13.4 5 11 2.9Z", "#75502f")
      + F("M5.3 7.5Q10 8.6 14.7 7.5V9Q10 10.1 5.3 9Z", "#3d2c1f") + F("M12.6 7.9L14 4.6L14.4 8Z", "#d6243a") + L("M1.6 9.7Q10 12.7 18.4 9.7", "#9a6c42", .3) + `</g>`, { d: 18, v: -3, nachLinks: true }),
    css: TREIBT("flieghut", 2.6, "-2vh", "3vh") },

  // Lenkdrachen zieht Achten, die Nase immer voran
  { n: "lenkdrachen", ort: "himmel", platz: "himmel-l", zeit: "fsh", wetter: "sb",
    bild: himmel(-34, -56, .4, "0 0 70 44", `<g class="k-ohne" style="animation:fu-lk-l 9s linear infinite">` + L("M0 0L-1.6 130M0 0L1.6 130", "#7a6a58", .12) + `</g><g style="animation:fu-lk 9s linear infinite">`
      + pendel(-4, -6.5, L("M-4 -6.5Q-7 -5.6 -9.4 -7Q-11.4 -8 -13.4 -6.8", "#6fb0e6", .45), 10, .5) + pendel(-4, 6.5, L("M-4 6.5Q-7 5.6 -9.4 7Q-11.4 8 -13.4 6.8", "#6fb0e6", .45), 10, .5, -.25)
      + F("M5 0L-4 -6.5L-1.6 0L-4 6.5Z", "#e9506b") + F("M5 0L-4 -6.5L-1.6 0Z", "#f4c542") + F("M5 0L1 -1.4L-1.6 0L1 1.4Z", "#fdfcf9") + L("M5 0H-1.6", "#7a6a58", .15) + `</g>`),
    css: bahn("fu-lk", LENK) + LEINEN },

  // Himmelslaterne steigt auf, die Flamme flackert
  { n: "himmelslaterne", ort: "himmel", platz: "himmel-r", stufe: 2, zeit: "hw", wetter: "sb",
    bild: schweb(116, -30, .07, "0 0 14 20", `<defs><radialGradient id="fu-hl-g" cx=".5" cy=".75" r=".8"><stop offset="0" stop-color="#fff3b0"/><stop offset=".55" stop-color="#f9c877"/><stop offset="1" stop-color="#f0a55e"/></radialGradient></defs>`
      + pendel(7, 2, `<g opacity=".22"><circle class="fu-blink" style="--d:.9s" cx="7" cy="9" r="9" fill="#f9e08a"/></g>` + F("M3.4 2.4Q7 .6 10.6 2.4Q12.6 6 12 12.4Q7 14 2 12.4Q1.4 6 3.4 2.4Z", "url(#fu-hl-g)") + L("M7 1.6V13.2M4.6 2Q3.6 7 4.2 12.9M9.4 2Q10.4 7 9.8 12.9", "#e08f4a", .12, `opacity=".6"`)
        + L("M2 12.4Q7 14 12 12.4", "#8a5f38", .3) + L("M2.2 12.6L6.4 15M11.8 12.6L7.6 15", "#8a5f38", .15) + `<g class="fu-hl-fl">` + F("M7 15.6Q5.6 13.6 7 11.4Q8.4 13.6 7 15.6Z", "#f19a4a") + F("M7 15.4Q6.3 14.2 7 12.8Q7.7 14.2 7 15.4Z", "#fff3b0") + `</g>` + F("M6.3 15h1.4v.7H6.3Z", "#5f564c"), 4, 3), "fu-laterne"),
    css: `.fu-laterne{animation:fu-laterne 24s ease-in-out infinite}@keyframes fu-laterne{0%{translate:-2vw 16vh;opacity:0}10%{opacity:1}85%{opacity:1}100%{translate:-7vw -22vh;opacity:0}}
.fu-hl-fl{transform-box:fill-box;transform-origin:50% 100%;animation:fu-hl-fl .5s ease-in-out infinite alternate}@keyframes fu-hl-fl{from{scale:1 1}to{scale:.8 1.15}}` },

  // Eine Wolke in Herzform
  { n: "herzwolke", ort: "himmel", platz: "himmel-l", stufe: 2, wetter: "sb",
    bild: schweb(-34, -62, .3, "0 0 40 34", `<g class="fu-hw-atem"><g style="fill:var(--wo,#fffdf9)">` + F("M20 31Q6 21 4.6 13Q4 5 12 4Q17.4 4 20 9Q22.6 4 28 4Q36 5 35.4 13Q34 21 20 31Z", "inherit").replace(`fill="inherit"`, "")
      + F(kreis(8, 8.4, 5) + kreis(14, 6.4, 5.4) + kreis(26, 6.4, 5.4) + kreis(32, 8.4, 5) + kreis(6.4, 14, 4.4) + kreis(33.6, 14, 4.4) + kreis(10, 20, 4) + kreis(30, 20, 4) + kreis(15, 25, 3.4) + kreis(25, 25, 3.4) + kreis(20, 28.8, 3), "inherit").replace(`fill="inherit"`, "") + `</g>`
      + F("M20 31.4Q30 25 34.8 16.6Q29 23.4 20 27.6Q21.4 29.4 20 31.4Z", "#000", `opacity=".04"`) + E(12, 6.6, 4.4, 2.2, "#fff", `opacity=".75" transform="rotate(-14 12 6.6)"`) + E(27, 5.8, 3.4, 1.7, "#fff", `opacity=".6" transform="rotate(10 27 5.8)"`) + `</g>`, "fu-hw"),
    css: `.fu-hw{animation:fu-hw 60s ease-in-out infinite alternate}@keyframes fu-hw{from{translate:-3vw 0}to{translate:6vw -1vh}}
.fu-hw-atem{transform-box:fill-box;transform-origin:50% 60%;animation:fu-hw-a 4.5s ease-in-out infinite alternate}@keyframes fu-hw-a{from{scale:1}to{scale:1.035}}` },

  // Eine Wolke wie ein Wal: wedelt mit der Fluke und bläst Wölkchen
  { n: "walwolke", ort: "himmel", platz: "himmel-r", stufe: 2, wetter: "sb",
    bild: schweb(104, -60, .4, "0 0 60 30", `<g style="fill:var(--wo,#fffdf9)">` + [[21, 6, 1.5, 0], [23.4, 5.4, 1.1, -1.1], [20, 5, .9, -2.2]].map(([x, y, r, v]) => `<circle class="fu-auf" style="--d:3.4s;--v:${v}s;--x:1.5px;--h:-5px;--o:.95" cx="${x}" cy="${y}" r="${r}"/>`).join("")
      + pendel(49.4, 16.8, `<path d="M48.6 15.2Q54 9 59 6.4Q57.4 11.6 59.4 17Q54.6 16.4 49 18.6Z"/>`, 5, 3.2) + F(kreis(20, 16, 10) + kreis(32, 15, 9) + kreis(12, 18, 7) + kreis(42, 17, 6) + kreis(48, 16.8, 4.2) + kreis(26, 21, 6) + kreis(36, 21, 5) + kreis(22, 25.2, 2.6), "inherit").replace(`fill="inherit"`, "") + `</g>`
      + E(26, 24.6, 11, 1.7, "#000", `opacity=".035"`) + E(22, 9.6, 6, 2.4, "#fff", `opacity=".7"`) + E(34, 9, 4, 1.6, "#fff", `opacity=".5"`) + `<circle class="fu-wwo-auge" cx="11.6" cy="16" r=".85" fill="#8f98a3"/>` + L("M7.6 20.6Q11 22.8 15 21.6", "#cfc8bd", .45), "fu-wwo"),
    css: `.fu-wwo{animation:fu-wwo 70s ease-in-out infinite alternate}@keyframes fu-wwo{from{translate:0 0}to{translate:-10vw 1vh}}
.fu-wwo-auge{transform-box:fill-box;transform-origin:50% 50%;animation:fu-wwo-a 5.6s linear infinite}@keyframes fu-wwo-a{0%,92%,100%{scale:1 1}96%{scale:1 .1}}` },

  // Kunstflieger malt einen Looping aus Rauch in den Himmel
  { n: "looping", ort: "himmel", platz: "himmel-m", stufe: 2, zeit: "fsh", wetter: "sb",
    bild: himmel(36, -62, .22, "0 0 40 40", [[58, .3, 1], [36, .3, 1.3], [16, .35, 1.6]].map(([s, o, w]) => `<path class="fu-lo-spur" pathLength="100" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" opacity="${o}" stroke-dasharray="${s} ${100 - s}" style="--s:${s}px" d="M20 6A14 14 0 1 1 19.99 6"/>`).join("")
      + `<g class="fu-dreh fu-lo-takt" style="transform-box:view-box;transform-origin:20px 20px;--d:6s"><g transform="translate(20 6) scale(1 -1)">` + F("M-4.4 -.1L-5.4 -2.2H-4.2L-3 -.5Z", "#fdfcf9", KONTUR) + F("M-4.6 0Q-2 -1.3 2.6 -1Q4.6 -.7 5 0Q4.6 .9 2.6 1Q-2 1.1 -4.6 0Z", "#d6243a") + F("M.4 -1.1Q1.6 -2.1 2.8 -1Z", "#bfe0ee")
      + L("M-3 0H3.6", "#fdfcf9", .25) + F("M-1 .1H2.6Q3 .5 2.6 .8H-1Q-1.5 .5 -1 .1Z", "#fdfcf9", KONTUR) + `<ellipse class="fu-flimmer" cx="5.2" cy="0" rx=".3" ry="1.6" fill="${TINTE}" opacity=".7"/></g></g>`),
    css: `.fu-lo-takt,.fu-lo-spur{animation-timing-function:cubic-bezier(.45,.1,.55,.9)}.fu-lo-spur{animation:fu-lo-spur 6s cubic-bezier(.45,.1,.55,.9) infinite}@keyframes fu-lo-spur{from{stroke-dashoffset:var(--s)}to{stroke-dashoffset:calc(var(--s) - 100px)}}` },

  // Eine Rakete steigt auf (ganz selten)
  { n: "rakete", ort: "himmel", platz: "himmel-l", stufe: 3,
    bild: schweb(-18, -40, .08, "0 0 14 40", [[5.6, 0, -2], [8.4, -.5, 2], [7, -1, 0]].map(([x, v, dx]) => `<circle class="fu-auf" style="--d:1.5s;--v:${v}s;--x:${dx}px;--h:9px;--o:.8" cx="${x}" cy="31" r="1.5" fill="#fff"/>`).join("")
      + `<g class="fu-rk-fl">` + F("M4.6 21Q7 31 5.2 38Q7 34 7 30Q8 35 9.2 38Q8 28 9.4 21Z", "#f19a4a") + F("M5.6 21Q7 26 7 30Q7.4 26 8.4 21Z", "#f9e08a") + `</g>` + F("M3.6 14.6L.4 21.4L3.8 19.8ZM10.4 14.6L13.6 21.4L10.2 19.8Z", "#d6243a")
      + F("M7 1Q11.2 6 10.4 20H3.6Q2.8 6 7 1Z", "#fdfcf9", KONTUR) + F("M7 1Q11.2 6 10.4 20H8.6Q9.6 8 7 1Z", "#e3e7ea") + F("M7 1Q9.7 4 10.2 7.4H3.8Q4.3 4 7 1Z", "#d6243a") + L("M3.6 16.8H10.4", "#d6243a", .7, `style="stroke-linecap:butt"`) + L("M7 15.6V21", "#b01f33", .5)
      + `<circle cx="7" cy="11" r="1.7" fill="#6fb0e6" stroke="#857d70" stroke-width=".3"/>` + L("M6.1 10.6Q6.4 9.9 7.1 9.8", "#fff", .25) + F("M4.6 20h4.8l-.6 1.3h-3.6Z", "#5f564c"), "fu-rk"),
    css: `.fu-rk{rotate:2deg;animation:fu-rk 14s ease-in infinite}@keyframes fu-rk{0%{translate:0 30vh;opacity:0}6%{opacity:1}70%{opacity:1}100%{translate:3vw -60vh;opacity:0}}
.fu-rk-fl{transform-box:fill-box;transform-origin:50% 0;animation:fu-rk-fl .13s linear infinite alternate}@keyframes fu-rk-fl{from{scale:1 1}to{scale:.85 .8}}` },

  // Ein Satellit zieht blinkend vorbei (ganz selten)
  { n: "satellit", ort: "himmel", platz: "himmel-zug", stufe: 3,
    bild: zug(-62, .1, "0 0 26 12", pendel(13, 6, L("M9 6H17", "#857d70", .4) + F("M.6 3.6H9V8.4H.6ZM17 3.6H25.4V8.4H17Z", "#2f5fb5") + L("M3.4 3.6V8.4M6.2 3.6V8.4M19.8 3.6V8.4M22.6 3.6V8.4M.6 6H9M17 6H25.4", "#6fb0e6", .2)
      + `<rect class="fu-glitz" x="1.6" y="3.6" width="1.2" height="4.8" fill="#fff"/><rect class="fu-glitz" style="--v:-1.2s" x="20.6" y="3.6" width="1.2" height="4.8" fill="#fff"/>`
      + F("M10.2 3H15.8V9H10.2Z", "#d9b23c") + F("M10.2 3H12.4L11.2 9H10.2Z", "#e9cc6a") + L("M13 9V10.2", "#857d70", .3) + F("M11.2 10Q13 12 14.8 10Z", "#e3e7ea", `stroke="#b9b1a3" stroke-width=".12"`) + L("M13 3V.8", "#857d70", .3)
      + `<circle class="fu-blink" cx="13" cy=".7" r=".6" fill="#d6243a" style="--d:.6s"/>`, 5, 6), { d: 60, v: -20 }) },

  // Ein Astronaut winkt herunter (ganz selten)
  { n: "astronaut", ort: "himmel", platz: "himmel-r", stufe: 3,
    bild: schweb(112, -60, .1, "0 0 20 24", dreh("fu-pendel", 10, 12, L("M5 13Q0 10 2 4Q4 -2 -2 -6", "#c9c2b8", .25) + F("M4.4 9.6Q4.4 8.8 5.2 8.8H7V17.4H5.2Q4.4 17.4 4.4 16.6Z", "#d9d3ca")
      + L("M8 17.6L7 20.4L8 22.4M12 17.6L13.2 20L12.6 22.4", "#fdfcf9", 2.4) + L("M7.9 22.8H8.5M12.5 22.8H13.1", "#b9b1a3", 1.4) + L("M6.4 11L3.6 14.2", "#fdfcf9", 2.1) + `<circle cx="3.4" cy="14.5" r="1.1" fill="#b9b1a3"/>`
      + F("M6 10Q6 9 7 9H13Q14 9 14 10V17Q14 18.2 12.8 18.2H7.2Q6 18.2 6 17Z", "#fdfcf9", KONTUR) + F("M8 12.4H12V14.6H8Z", "#e3e7ea") + F(kreis(9, 13.5, .45), "#d6243a") + F(kreis(11, 13.5, .45), "#2f5fb5") + L("M6.2 16H13.8", "#d9d3ca", .3)
      + pendel(13.6, 11, L("M13.6 11L17 7.4", "#fdfcf9", 2.1) + `<circle cx="17.4" cy="7" r="1.1" fill="#b9b1a3"/>`, 16, .8)
      + `<circle cx="10" cy="5.6" r="4.4" fill="#fdfcf9" stroke="#cfc8bd" stroke-width=".15"/>` + F("M6.8 5Q10 2.8 13.2 5Q13.4 8.2 10 8.6Q6.6 8.2 6.8 5Z", "#2f3f6b") + F("M7.8 4.9Q9 4 10.4 4.2Q9 4.8 8.4 5.8Z", "#6fb0e6") + `<circle cx="11.8" cy="6.8" r=".3" fill="#9fc3d8"/>`, "--w:8deg;--d:5s"), "fu-astro"),
    css: `.fu-astro{animation:fu-astro 40s ease-in-out infinite alternate}@keyframes fu-astro{from{translate:0 0}to{translate:-9vw 5vh}}` },

  // Pegasus (ganz selten): galoppiert mit weitem Flügelschlag durch die Luft
  { n: "pegasus", ort: "himmel", platz: "himmel-zug", stufe: 3,
    bild: zug(-60, .26, "0 -3 40 29", wipp(pendel(12.6, 14.4, F("M12.8 13.4Q7 12 3.4 16.8Q7.6 15.4 12.6 15.8Z", "#f4c542") + L("M11.6 14.2Q8 13.8 5.4 15.6", "#d9a72a", .2), 6, .5)
      + pendel(24.6, 17.4, L("M24.6 17.4L27.6 20L27.2 23", "#e6e2dc", 1.2), 14, .5, -.25) + pendel(15.4, 17.4, L("M15.4 17.4L13.6 20.6L15 23.4", "#e6e2dc", 1.2), 14, .5)
      + `<g transform="translate(1.6 .2)">${fluegel("M16.4 12Q17.4 3 26 -1Q26 5.4 24.6 12Z", "#e6e2dc", .5, -.07)}</g>`
      + F("M12.4 13.6Q13 11.4 17 11.6L24 11.4Q27.6 11.6 28 14.4Q28 17.4 25 18.4Q20 19.4 15 18.6Q12 17.6 12.4 13.6Z", "#fdfcf9", KONTUR) + F("M13 16.4Q20 20.2 27 16.8Q20 18.6 13 16.4Z", "#e9e4da")
      + F("M24.4 11.8Q27 7.6 29.6 4.6L32.4 6.8Q30 10 28.2 14.6Z", "#fdfcf9") + F("M31.2 3L31.4 .8L32.8 2.6Z", "#fdfcf9", KONTUR) + F("M29.4 4.4L32 2.6Q33.6 2.6 34.6 4L37.4 7.4Q37.6 8.6 36.4 8.8L34.6 8.6L32.2 7.4Z", "#fdfcf9", KONTUR)
      + `<circle cx="33.4" cy="4.8" r=".34" fill="${TINTE}"/><circle cx="36.6" cy="7.9" r=".18" fill="#b9b1a3"/>` + F("M30.8 3.2Q27 5.4 25.2 10.6Q27.4 8.4 28.8 8Q28.6 6 31.2 4.4Z", "#f4c542")
      + pendel(25.6, 17.6, L("M25.6 17.6L28.6 20.4L27.8 23.4", "#fdfcf9", 1.3) + L("M27.7 23.5h.5", "#d9a72a", 1.2), 14, .5) + pendel(14.6, 17.6, L("M14.6 17.6L12.4 20.8L13.6 23.8", "#fdfcf9", 1.3) + L("M13.5 23.9h.5", "#d9a72a", 1.2), 14, .5, -.25)
      + fluegel("M16 12Q17 2 26 -2Q26 5 24.6 12Z", "#fdfcf9", .5, 0, L("M16 12Q17 2 26 -2Q26 5 24.6 12", "#cfc8bd", .15) + L("M19.4 8Q21.6 3.6 25 .6M21.8 9.6Q23.4 5.6 25.6 3.2", "#d9d3ca", .25)), .5, -.5), { d: 36, v: -8 }) },

  // Fliegender Teppich (ganz selten): der Teppich schlägt Wellen, der Schal flattert
  { n: "teppich", ort: "himmel", platz: "himmel-zug", stufe: 3,
    bild: zug(-48, .2, "0 0 36 20", wipp(pendel(18, 14.8, L("M2 13.8L.6 15.4M2 14.8L.4 16.8M2 15.8L.8 17.8", "#f4c542", .28) + F("M2 13.6Q10 11 18 13.6V16Q10 13.4 2 16Z", "#8a2f4a") + L("M3 14.8Q10 12.2 18 14.8", "#f4c542", .4) + F(kreis(7, 13.6, .4) + kreis(12.6, 13.4, .4), "#2f8f7a"), 4, .9)
      + pendel(18, 14.8, L("M34 13.8L35.4 15.4M34 14.8L35.6 16.8M34 15.8L35.2 17.8", "#f4c542", .28) + F("M18 13.6Q26 16.2 34 13.6V16Q26 18.6 18 16Z", "#8a2f4a") + L("M18 14.8Q26 17.4 33 14.8", "#f4c542", .4) + F(kreis(23.4, 16.2, .4) + kreis(29, 16, .4), "#2f8f7a"), 4, .9, -.9)
      + pendel(15, 7.4, F("M15 7Q11 6 8.6 8Q11.6 8 14.8 8.6Z", "#f4c542"), 8, .4) + F("M13.2 14Q12.8 12.4 15 12.2H20.6Q22.8 12.4 22.4 14Q17.8 14.8 13.2 14Z", "#3f6fb0") + F("M14.6 12.6V8.6Q14.6 6.4 17 6.4H18Q20.4 6.4 20.4 8.6V12.6Z", "#2f8f7a") + L("M17.5 6.6V12.4", "#f4c542", .3)
      + L("M19.6 8.8L24 7.6", "#2f8f7a", 1.3) + `<circle cx="24.4" cy="7.5" r=".7" fill="${HAUT[3]}"/><circle cx="17.6" cy="4.4" r="2" fill="${HAUT[3]}"/><circle cx="18.6" cy="4.2" r=".2" fill="${TINTE}"/>`
      + F("M15.4 3.9Q15.2 1 17.6 .9Q20 1 19.8 3.7Q17.6 2.6 15.4 3.9Z", "#fdfcf9", KONTUR) + `<circle cx="17.7" cy="1.9" r=".45" fill="#d6243a"/>`, 1.6, -.6), { d: 30, v: -7 }) },

  // Drachenflieger: liegt gestreckt unter dem Segel, Kopf voran
  { n: "haengegleiter", ort: "himmel", platz: "himmel-zug", zeit: "fsh", wetter: "sb",
    bild: zug(-60, .22, "0 0 40 20", pendel(20, 4, wipp(F("M2 6.4L20 1L38 6.4L20 4.2Z", "#f19a4a") + F("M20 1L38 6.4L20 4.2Z", "#d9802e") + F("M10 4L20 1.6L30 4L20 3Z", "#fdfcf9", `opacity=".85"`) + L("M20 1V4.2", "#b9662a", .2)
      + L("M20 4.2L17.6 11.6M20 4.2L22.4 11.6M17 11.6H23", "#857d70", .28) + L("M20 4.2L21.4 9.4", "#857d70", .18) + L("M17.4 10.4Q23 9.2 30 10.6", "#2f3542", 2.1) + L("M30 10.6h.9", TINTE, 1.5)
      + L("M17.8 10.8L17.6 11.5", HAUT[0], .6) + `<circle cx="15.6" cy="10" r="1.4" fill="${HAUT[0]}"/>` + F("M14.2 10.2a1.4 1.4 0 0 1 2.8 -.4Q15.6 9.2 14.2 10.2Z", "#d6243a"), 3.2, -.5), 2, 5.4), { d: 44, v: -11, nachLinks: true }) },
];
