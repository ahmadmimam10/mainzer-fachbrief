// Fundstücke auf dem Rhein. Im Wasserbild liegt der Horizont (die Uferkante) bei y = 0, nach unten kommt das Wasser näher.
// Stücke mit Platz "wasser-*" werden um x = 0 gezeichnet (bis etwa 20 breit) und bekommen den linken oder rechten Platz.
// Gemeinsame Bewegungen fürs Wasser stehen in hilfen.mjs: fu-treib (treiben), fu-glitz (Glitzerstreifen), fu-kiel (Kielwasser),
// fu-ring (Ringe auf dem Wasser).
import { f, am, dreh, fahrt, hinher, figur, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E } from "./hilfen.mjs";
import { moewe, pendel } from "./ufer-leute.mjs";

// innen: Wasserlinie bei y = 0. tiefe = wie weit vom Ufer (größer = näher am Betrachter).
export const aufWasser = (innen, tiefe = 9, g = 1) => am(0, tiefe, g, innen);
// Was schwimmt, liegt auf einem weichen Schatten; darunter zwei helle Streifen, die leise atmen
export const spiegel = (b, y = .9) => `<ellipse cx="0" cy=".1" rx="${f(b * .94)}" ry=".36" fill="#1f4666" opacity=".14"/>`
  + `<path class="fu-glitz" fill="none" stroke="#fff" stroke-width=".4" stroke-linecap="round" d="M${-b} ${y}h${2 * b}"/>`
  + `<path class="fu-glitz" style="--v:-1.7s" fill="none" stroke="#fff" stroke-width=".4" stroke-linecap="round" d="M${f(-b * .55)} ${f(y + .8)}h${f(b * 1.1)}"/>`;
// Schaukeln um die Wasserlinie (fester Drehpunkt, damit nichts zittert, wenn sich innen etwas bewegt)
export const schaukel = (innen, d = 3.2, v = 0, w = 1.6, h = .2) => `<g class="fu-wipp" style="--d:${f(d * .55)}s;--v:${v}s;--h:${h}px">` + dreh("fu-pendel", 0, 0, innen, `--w:${w}deg;--d:${d}s;--v:${v}s`) + `</g>`;
export const treib = (innen, weit = 5, d = 30) => `<g class="fu-treib" style="--x:${weit}px;--d:${d}s">${innen}</g>`;
// Nur der Teil über der Wasserlinie ist sichtbar (für alles, was auf- und abtaucht)
export const ueberWasser = (id, innen) => `<clipPath id="fu-cp-${id}"><rect x="-30" y="-40" width="60" height="40"/></clipPath><g clip-path="url(#fu-cp-${id})">${innen}</g>`;
export const ring = (x, rx = 1.6, stil = "", kl = "fu-ring") => `<ellipse class="${kl}"${stil ? ` style="${stil}"` : ""} cx="${x}" cy="0" rx="${rx}" ry="${f(rx * .26)}" fill="none" stroke="#fff" stroke-width=".14"/>`;
// Kielwasser: helle Streifen, die hinter dem Heck weglaufen
export const kiel = (x, lang = 5, y = .3, n = 3) => Array.from({ length: n }, (_, i) => `<path class="fu-kiel" style="--v:${f(-i * 1.4 / n)}s;--x:${f(-lang)}px" fill="none" stroke="#fff" stroke-width=".24" stroke-linecap="round" d="M${f(x)} ${f(y + i * .32)}h${f(-1.5 - i * .5)}"/>`).join("");
const kopf = (x, y, haut, haar, r = .46) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${haut}"/><path fill="${haar}" d="M${f(x - r)} ${f(y - .05)}a${r} ${r} 0 0 1 ${f(2 * r)} 0Z"/>`;
export const tropfen = (n, stil, cx, cy, r = .18) => Array.from({ length: n }, (_, i) => `<circle class="fu-auf" style="${stil(i)}" cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/>`).join("");

// Sprung im Bogen von x0 nach x1 (nach rechts): gleichmäßig voran, hinauf und hinunter wie geworfen; die Nase folgt der Bahn.
// hoch = Scheitel über dem Wasser, tief = Start und Ende unter der Wasserlinie, a…b = Anteil des Durchgangs in %, ruhe = Tiefe dazwischen.
export const bogen = (x0, x1, hoch, tief, a, b, ruhe = tief + 1.8) => { const w = x1 - x0, k4 = 4 * (hoch + tief), grad = (dy, dx) => f(Math.atan2(dy, dx) * 180 / Math.PI);
  let k = `0%,${a}%{translate:${f(x0)}px ${f(ruhe)}px;rotate:${grad(-k4, w)}deg}`;
  for (let i = 0; i <= 8; i++) { const u = i / 8; k += `${f(a + 1 + (b - a - 2) * u)}%{translate:${f(x0 + w * u)}px ${f(tief - k4 * u * (1 - u))}px;rotate:${grad(-k4 * (1 - 2 * u), w)}deg}`; }
  return k + `${b}%,100%{translate:${f(x1)}px ${f(ruhe)}px;rotate:${grad(k4, w)}deg}`; };
const FISCHBOGEN = bogen(-1.9, 1.9, 2.7, 1, 60, 84);
const SCHWANENHALS = "M3.2 -1.3C5 -1.7 5.3 -3.4 4.5 -4.6C4 -5.4 4.2 -6.2 5 -6.3";

// Entchen (schaut nach rechts, Wasserlinie y = 0)
const ente = (fa, ba, mama) => F("M-.8 -.5L-1.55 -.95L-.9 -.2Z", fa) + F("M-.95 -.1Q-1.1 -.9 0 -.95Q.95 -.9 .95 -.1Z", fa) + E(-.05, -.42, .52, .24, ba)
  + (mama ? F("M-.5 -.42h.5l-.1 .16h-.42Z", "#4f8fd0") + L("M-.6 -.72q.3 -.1 .6 0", "#6b4f36", .06) : "")
  + `<circle cx=".8" cy="-1.02" r=".4" fill="${fa}"/>` + F("M1.12 -1.12L1.7 -.96L1.12 -.84Z", "#e8a23c") + (mama ? L("M.5 -1.1h.55", "#5a4330", .07) : "") + `<circle cx=".92" cy="-1.08" r=".06" fill="${TINTE}"/>`;

export default [
  // Schwäne, Frachtschiff und Segelboot gibt es schon als Zeichnung (intro-feste.mjs)
  { n: "schwaene", ort: "fest", platz: "wasser-l", wetter: "sbr", dazu: ["schwaene"] },
  { n: "frachtschiff", ort: "fest", platz: ["wasser-l", "wasser-weg"], wetter: "sbrn", dazu: ["frachtschiff"] },
  { n: "segelboot", ort: "fest", platz: "wasser-l", zeit: "fs", dazu: ["segelboot"] },

  // Papierschiffchen, aus einer Zeitung gefaltet
  { n: "papierschiff", ort: "wasser", platz: "wasser-*", wetter: "sbr",
    bild: aufWasser(treib(spiegel(2.4) + schaukel(
        F("M-1.2 -.85L0 -3.15L1.2 -.85Z", "#fdfcf9", `stroke="#9aa6ad" stroke-width=".1" stroke-linejoin="round"`) + F("M0 -3.15L1.2 -.85H0Z", "#e9e5dc")
        + L("M0 -3.15V-.85", "#9aa6ad", .07) + L("M-.6 -1.65h.4M-.75 -1.3h.55M.25 -1.95h.25M.25 -1.55h.5M.25 -1.2h.7", "#a9b3ba", .07)
        + F("M-2.9 -1L-1.6 .15H1.6L2.9 -1L1.3 -.75H-1.3Z", "#fdfcf9", `stroke="#9aa6ad" stroke-width=".1" stroke-linejoin="round"`) + F("M0 -.75H1.3L2.9 -1L1.6 .15H0Z", "#e9e5dc") + L("M0 -.75V.15", "#9aa6ad", .06)
        + F(rechteck(-2.05, -.64, .5, .36), "#c8102e") + L("M-1.35 -.44h1M-1.2 -.16h.9M.3 -.44h1.1M.3 -.16h.8", "#a9b3ba", .07), 2.4, 0, 3)
      + L("M-1.9 .16h3.8", "#fff", .2, `opacity=".8"`), 6, 34), 8, 1.25) },

  // Eine riesige Gummiente treibt vorbei – so groß, dass eine Möwe auf ihrem Kopf Platz nimmt
  { n: "gummiente", ort: "wasser", platz: "wasser-*", stufe: 2,
    bild: aufWasser(treib(spiegel(3.2) + ring(0, 3.7, "--d:4.4s") + schaukel(
        F("M-2.2 -1.9Q-3.5 -2.4 -3.7 -3.3Q-2.5 -3.1 -1.5 -2.6Z", "#f4c542")
        + E(0, -1.3, 2.7, 1.55, "#f7d04a") + F("M-2.7 -1.2Q-2.5 0 0 .25Q2.5 0 2.7 -1.2Q1.6 -.15 0 -.15Q-1.6 -.15 -2.7 -1.2Z", "#eec03e")
        + F("M-1.7 -1.5Q-.9 -2.3 .5 -1.8Q1 -1 -.1 -.72Q-1.4 -.6 -1.7 -1.5Z", "#e9b93a")
        + `<circle cx="1.5" cy="-3.2" r="1.32" fill="#f7d04a"/>` + E(1.05, -3.9, .5, .22, "#fff", `opacity=".45" transform="rotate(-24 1.05 -3.9)"`)
        + F("M2.6 -3.6Q3.95 -3.65 4.05 -3.12Q3.3 -2.98 2.66 -3.02Z", "#f08a2c") + F("M2.66 -3.02Q3.4 -2.98 3.75 -2.82Q3.2 -2.55 2.6 -2.72Z", "#d9741f")
        + `<circle cx="1.95" cy="-3.55" r=".2" fill="${TINTE}"/><circle cx="2" cy="-3.61" r=".07" fill="#fff"/>`
        + `<g class="fu-huepf" style="--d:5.6s;--h:-.4px"><g transform="translate(1.15 -4.5) scale(.62)">${moewe(-1)}</g></g>`, 3.6)
      + L("M-3.3 0h6.6", "#fff", .3, `opacity=".8"`), 5, 40), 9, 1.2) },

  // Ein Fisch springt
  { n: "fischsprung", ort: "wasser", platz: "wasser-*", wetter: "sbr",
    bild: aufWasser(ring(-1.9, 1.6, "", "fu-fi-r") + ring(1.9, 1.6, "animation-delay:-4.3s", "fu-fi-r")
      + [-1, 0, 1].map(i => `<circle class="fu-fi-t" style="--x:${f(.45 + i * .5)}px" cx="-1.9" cy="-.1" r=".13" fill="#fff"/><circle class="fu-fi-t" style="--x:${f(-.3 + i * .5)}px;animation-delay:-4.3s" cx="1.9" cy="-.1" r=".13" fill="#fff"/>`).join("")
      + ueberWasser("fisch", `<g class="fu-fi">` + F("M-1 0L-1.9 -.66L-1.62 0L-1.9 .6Z", "#7f9aad") + F("M-1.15 0Q-.2 -.82 .85 -.3Q1.3 -.02 .85 .26Q-.2 .7 -1.15 0Z", "#9fb6c6") + F("M-1.15 0Q-.2 .7 .85 .26Q1.1 .12 1.18 0Z", "#dfe9ef")
        + F("M-.25 -.5Q.15 -1 .5 -.42Z", "#7f9aad") + `<circle cx=".72" cy="-.1" r=".1" fill="${TINTE}"/>` + L("M.38 -.3Q.3 0 .4 .22", "#7f9aad", .06) + `</g>`), 8, 1.3),
    css: `.fu-fi{animation:fu-fi 5.5s linear infinite}@keyframes fu-fi{${FISCHBOGEN}}
.fu-fi-r{transform-box:fill-box;transform-origin:50% 50%;animation:fu-fi-r 5.5s ease-out infinite}@keyframes fu-fi-r{0%,60%{scale:.2;opacity:0}63%{opacity:.9}82%,100%{scale:1.5;opacity:0}}
.fu-fi-t{animation:fu-fi-t 5.5s ease-out infinite}@keyframes fu-fi-t{0%,60%{translate:0 0;opacity:0}61%{opacity:1}66%{translate:var(--x) -1.1px;opacity:1}73%,100%{translate:calc(var(--x) * 1.6) .1px;opacity:0}}`,
    kalender: { zeit: 3.9 } },                                                   // im Kalender: der Fisch mitten im Sprung

  // Flaschenpost: Die Flasche steht schräg im Wasser und dümpelt
  { n: "flaschenpost", ort: "wasser", platz: "wasser-*", wetter: "sbr", stufe: 2,
    bild: aufWasser(treib(spiegel(1.7, .7) + ring(0, 1.9, "--d:3.8s") + ueberWasser("flasche", `<g class="fu-wipp" style="--d:1.7s;--h:.24px">` + pendel(0, 0, `<g transform="rotate(-36) translate(0 .9)">`
        + F("M-.58 -2.4Q-.58 -2.95 -.2 -3.15V-3.95H.2V-3.15Q.58 -2.95 .58 -2.4V.5Q.58 .8 .3 .8H-.3Q-.58 .8 -.58 .5Z", "#8fc7ad", `opacity=".9"`)
        + F("M-.34 -2.25H.34V.3H-.34Z", "#f6efe1") + L("M-.34 -1.5H.34", "#c8102e", .14) + L("M-.34 -2.25H.34M-.34 .3H.34", "#d9cfb8", .06)
        + F("M-.26 -4.4H.26V-3.85H-.26Z", "#a9764a") + L("M-.2 -3.95H.2", "#6fae93", .1) + L("M-.4 -2.5V.2", "#fff", .09, `opacity=".75"`) + `</g>`, 7, 2.3) + `</g>`)
      + L("M-1 0h2.1", "#fff", .24, `opacity=".85"`), 6, 44), 8.5, 1.2) },

  // Wasserschutzpolizei mit Blaulicht
  { n: "polizeiboot", ort: "wasser", platz: "wasser-weg", wetter: "sbrn",
    bild: fahrt(spiegel(5, 1) + kiel(-5.2, 7, .25) + `<path class="fu-blink" style="--d:.5s" fill="none" stroke="#fff" stroke-width=".26" stroke-linecap="round" d="M5.7 .15q1 -.25 1.7 .55"/>`
      + tropfen(3, i => `--d:.9s;--v:${f(-i * .3)}s;--x:-1.6px;--h:-.9px;--o:.9`, 5.6, -.1, .16)
      + schaukel(`<g transform="rotate(-2.5)">` + L("M-4.3 -1.25V-2.5", "#8f9aa1", .1) + pendel(-4.3, -2.5, F("M-4.3 -2.5L-5.5 -2.25L-4.3 -1.95Z", "#2c5aa8"), 7, .5)
        + F("M-5 -1.25H3.9Q5.2 -1.15 6 -.35L4.7 .5H-4.7Z", "#fdfcf9", `stroke="#8f9aa1" stroke-width=".12" stroke-linejoin="round"`) + F("M-4.92 -.68H5.55L5.2 -.22H-4.84Z", "#2c5aa8")
        + F("M-1.5 -.68h.7l-.4 .46h-.7ZM-.1 -.68h.7l-.4 .46h-.7ZM1.3 -.68h.7l-.4 .46h-.7Z", "#dfe64a")
        + F("M-2.7 -2.85H1.1L2.3 -1.25H-3Z", "#f3f1ea", `stroke="#8f9aa1" stroke-width=".1" stroke-linejoin="round"`) + F("M-2.3 -2.5H-1V-1.65H-2.4ZM-.7 -2.5H.85L1.45 -1.65H-.7Z", "#6f93b0") + L("M-.5 -2.4L-.2 -1.75", "#fff", .08, `opacity=".6"`)
        + F("M-2.9 -3H1.3v.2H-2.9Z", "#dcd8cf") + L("M-1.7 -3V-4.1M-2.1 -3.75h.8", "#8f9aa1", .1)
        + F(rechteck(.05, -3.42, .62, .42), "#2f5fd0") + `<path class="fu-pz-licht" fill="#a9c8ff" d="${rechteck(.05, -3.42, .62, .42)}"/><circle class="fu-pz-licht" cx=".36" cy="-3.25" r=".85" fill="#6f9bff" fill-opacity=".32"/>`
        + F(kreis(-3.7, -1.55, .3), "#f19a4a") + F(kreis(-3.7, -1.55, .13), "#fdfcf9") + `</g>`, 1.2), { von: 500, bis: 780, d: 21, v: -4, y: 10 }),
    css: `.fu-pz-licht{animation:fu-pz-licht 1.1s steps(1,end) infinite}@keyframes fu-pz-licht{0%{opacity:1}9%{opacity:0}18%{opacity:1}27%,100%{opacity:0}}` },

  // Der Ruderachter zieht durch: alle acht im selben Schlag – durchziehen, ausheben, vorrollen
  { n: "ruderachter", ort: "wasser", platz: "wasser-weg", zeit: "fsh",
    bild: fahrt(spiegel(7.4, .8) + kiel(-9.2, 6, .2, 2)
      + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<ellipse class="fu-ra-pf" cx="${f(-5.6 + i * 1.5)}" cy="1" rx=".5" ry=".15" fill="none" stroke="#fff" stroke-width=".13"/>`).join("")
      + `<g class="fu-ra-zug">` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = -5.4 + i * 1.5;
          return dreh("fu-ra-mann", x, -.5, L(`M${x} -.5L${f(x - .3)} -1.7`, i % 2 ? "#fdfcf9" : "#c8102e", .62) + kopf(f(x - .36), -2.25, HAUT[i % 5], ["#4a3a2e", "#d2a95c", "#2a211c"][i % 3], .42))
            + dreh("fu-ra-ruder", x + .3, -.75, L(`M${f(x + .3)} -.75L${f(x + 1)} .95`, "#8a5f38", .1) + F(`M${f(x + .86)} .8l.34 .56l.3 -.2l-.36 -.5Z`, "#c8102e")); }).join("")
        + F("M-8.6 -.6H8L9.6 -.2L8 .2H-8.6L-9.4 -.2Z", "#fdfcf9", `stroke="#8f9aa1" stroke-width=".1"`) + L("M-8.4 -.2H8.6", "#c8102e", .12) + F(kreis(9.6, -.2, .13), "#fdfcf9")
        + kopf(-7.6, -1.5, HAUT[0], "#4a3a2e", .38) + L("M-7.6 -.6v-.5", "#2c5aa8", .5) + `</g>`,
      { von: 500, bis: 780, d: 25, v: -7, y: 10 }),
    css: `.fu-ra-ruder{animation:fu-ra-ruder 1.9s linear infinite}@keyframes fu-ra-ruder{0%,100%{rotate:-10deg;scale:1 1;animation-timing-function:ease-in-out}40%{rotate:38deg;scale:1 1}48%{rotate:40deg;scale:1 .55;animation-timing-function:ease-in-out}93%{rotate:-12deg;scale:1 .55}}
.fu-ra-mann{animation:fu-ra-mann 1.9s linear infinite}@keyframes fu-ra-mann{0%,100%{rotate:-9deg;animation-timing-function:ease-in-out}40%{rotate:30deg}48%{rotate:32deg;animation-timing-function:ease-in-out}93%{rotate:-9deg}}
.fu-ra-zug{animation:fu-ra-zug 1.9s ease-in-out infinite}@keyframes fu-ra-zug{0%,100%{translate:-.12px 0}45%{translate:.14px 0}}
.fu-ra-pf{animation:fu-ra-pf 1.9s linear infinite}@keyframes fu-ra-pf{0%,38%{translate:0 0;opacity:0}42%{opacity:.9}100%{translate:-11px 0;opacity:0}}` },

  // Stehpaddlerin: zieht das Paddel durch und gleitet ein Stück
  { n: "stehpaddler", ort: "wasser", platz: "wasser-*", zeit: "fs",
    bild: hinher(spiegel(3.3, .7) + L("M-3.8 .05h-1.5M-4 .5h-2.2", "#fff", .2, `opacity=".7"`) + `<ellipse class="fu-sp-ring" cx="1.6" cy=".95" rx=".9" ry=".24" fill="none" stroke="#fff" stroke-width=".13"/>`
      + schaukel(am(0, -.45, 1.05, figur({ mantel: "#f19a4a", hose: "#2f3542", kopf: "zopf", haar: "#6b4a2e", armV: [.95, -3.1], armH: [.6, -4.1], schatten: false }))
        + dreh("fu-sp-zug", .6, -4.7, L("M.42 -5.5L1.72 .7", "#8a5f38", .14) + F("M.3 -5.66h.3v.26h-.3Z", "#5f564c") + F("M1.5 .2Q1.75 .05 2.02 .3L2.16 1.35Q1.85 1.6 1.52 1.3Z", "#2c5aa8"))
        + F("M-3.7 -.32Q-1 -.8 2.6 -.7Q3.7 -.62 4.2 -.42Q2.6 .16 0 .18Q-2.6 .16 -3.7 -.32Z", "#f6efe1", `stroke="#8f9aa1" stroke-width=".08"`) + L("M-2.7 -.36Q0 -.62 3 -.48", "#4f8fd0", .14) + L("M-2.9 -.12Q0 .06 3.2 -.24", "#e9506b", .07), 2.8),
      { von: -7, bis: 7, d: 44, y: 9 }),
    css: `.fu-sp-zug{animation:fu-sp-zug 2.8s linear infinite}@keyframes fu-sp-zug{0%,100%{rotate:-8deg;animation-timing-function:ease-in}48%{rotate:11deg;animation-timing-function:ease-in-out}}
.fu-sp-ring{transform-box:fill-box;transform-origin:50% 50%;animation:fu-sp-ring 2.8s ease-out infinite}@keyframes fu-sp-ring{0%,34%{scale:.3;opacity:0;translate:0 0}40%{opacity:.85}86%,100%{scale:1.2;opacity:0;translate:-2.2px 0}}` },

  // Tretboot in Schwanenform
  { n: "schwanentretboot", ort: "wasser", platz: "wasser-*", zeit: "fs", wetter: "s", stufe: 2,
    bild: hinher(spiegel(4.5, .8) + tropfen(3, i => `--d:1.2s;--v:${f(-i * .4)}s;--x:-1.3px;--h:-1px;--o:.9`, -4.7, -.1, .2) + L("M-5 .2h-1.8M-5.2 .65h-2.6", "#fff", .2, `opacity=".7"`)
      + schaukel(L(SCHWANENHALS, "#b9c7d2", 1.26) + `<circle cx="5.25" cy="-6.3" r=".74" fill="#fdfdfd" stroke="#b9c7d2" stroke-width=".1"/>` + L(SCHWANENHALS, "#fdfdfd", 1.06)
        + F("M5.85 -6.62L7.1 -6.12L5.85 -5.86Z", "#e8862c") + F("M5.6 -6.74L6.1 -6.5L5.74 -6.18Z", TINTE) + `<circle cx="5.4" cy="-6.48" r=".1" fill="${TINTE}"/>`
        + pendel(-1.25, -2.3, L("M-1.25 -2.3L-1.95 -3.4", HAUT[0], .22), 16, .45)
        + kopf(-.9, -3, HAUT[0], "#d2a95c", .55) + L("M-.9 -2.4V-1.3", "#e9506b", .9) + kopf(1, -2.8, HAUT[1], "#2a211c", .55) + L("M1 -2.2V-1.3", "#4f8fd0", .9)
        + F("M-4.2 -1.5H3.6Q4.7 -1.2 4.4 -.1H-4.4Q-4.8 -.8 -4.2 -1.5Z", "#fdfdfd", `stroke="#b9c7d2" stroke-width=".1"`) + F("M-4.3 -1.5Q-5.1 -3.9 -2.4 -3.6Q-.9 -3.4 -1.1 -1.5Z", "#fdfdfd", `stroke="#b9c7d2" stroke-width=".1"`)
        + L("M-4 -2.2Q-3 -3 -1.6 -2.6M-3.8 -1.75Q-2.8 -2.3 -1.5 -2M-4.6 -3.1L-5.2 -3.5M-4.5 -2.6L-5.1 -2.8", "#c9d3db", .12) + L("M-4.3 -.75H4.3", "#e8862c", .1, `opacity=".7"`), 3.4),
      { von: -6, bis: 6, d: 64, y: 10 }) },

  // Ein Biber schleppt einen Ast
  { n: "biber", ort: "wasser", platz: "wasser-*", wetter: "sbr", stufe: 2,
    bild: hinher(kiel(-3.6, 4, .12, 2) + L("M1.7 .12q.6 -.12 1 .22", "#fff", .14, `opacity=".8"`)
      + `<g class="fu-wipp" style="--d:.9s;--h:.07px">` + E(-3, -.05, 1.05, .22, "#4f3828") + L("M-3.6 -.06h1.3", "#3d2b1f", .05)
        + E(-.9, -.18, 1.55, .42, "#6b4a32") + E(.55, -.5, .82, .52, "#7a5a3c") + F("M1 -.8Q1.62 -.72 1.64 -.4Q1.5 -.1 1 -.12Z", "#8a6a48") + F(kreis(1.56, -.52, .13), TINTE)
        + F(kreis(.05, -.95, .2), "#6b4a32") + F(kreis(.05, -.95, .09), "#4f3828") + F(kreis(.84, -.68, .08), TINTE)
        + L("M1.25 -.32L4 -1.15", "#8a5f38", .2) + L("M2.6 -.74l.45 -.6", "#8a5f38", .1)
        + pendel(3.4, -1, F("M3.9 -1.2q.55 -.65 1.1 -.2q-.45 .5 -1.1 .2ZM3 -1.36q.05 -.7 .7 -.72q.1 .5 -.7 .72ZM3.3 -.92q.5 .15 .6 .6q-.6 0 -.6 -.6Z", "#7fb65f"), 5, .8) + `</g>`
      + L("M-2 0h3.4", "#fff", .2, `opacity=".8"`), { von: -7, bis: 7, d: 34, y: 8.5 }) },

  // Graureiher im flachen Wasser: steht lange still – dann stößt er zu und hat einen Fisch
  { n: "reiher", ort: "wasser", platz: "wasser-*", wetter: "sbr",
    bild: aufWasser(ring(.2, 1.4, "--d:3.4s") + `<ellipse class="fu-rh-platsch" cx="3.6" cy="0" rx="1.1" ry=".28" fill="none" stroke="#fff" stroke-width=".14"/>`
      + L("M0 0V-1.35L.12 -2.7M.5 0V-1.3L.42 -2.6", "#8a8f6a", .1)
      + dreh("fu-rh-leib", .25, -2.7, E(.1, -3.5, 1.5, .8, "#aab6c0", `transform="rotate(-16 .1 -3.5)"`) + F("M-1.6 -3.15Q-.3 -4.3 1 -3.7Q.3 -2.9 -2.1 -2.5Z", "#7f8d99") + L("M-1.2 -3Q-.2 -3.5 .6 -3.4", "#6b7884", .07)
        + dreh("fu-rh-hals", 1.1, -3.9, L("M1.1 -3.9C2.2 -4.3 1.1 -5.3 1.6 -6.2", "#c3ccd4", .34) + L("M1.3 -3.8q.2 .5 0 .9", "#dfe5ea", .14) + E(1.75, -6.45, .46, .32, "#e3e8ec") + F("M2.1 -6.62L4 -6.3L2.1 -6.15Z", "#e8b23c")
          + L("M1.6 -6.68L.5 -6.35", TINTE, .12) + `<circle cx="1.9" cy="-6.5" r=".06" fill="${TINTE}"/>`
          + `<g class="fu-rh-fisch">` + F("M3.5 -6.28q.5 -.32 .95 0q-.45 .32 -.95 0ZM3.55 -6.28l-.32 -.24v.48Z", "#9fb6c6") + `</g>`)), 2.6, 1.15),
    css: `.fu-rh-leib{animation:fu-rh-leib 10s ease-in-out infinite}@keyframes fu-rh-leib{0%,60%,80%,100%{rotate:0deg}64%{rotate:-3deg}67%,71%{rotate:34deg}}
.fu-rh-hals{animation:fu-rh-hals 10s ease-in-out infinite}@keyframes fu-rh-hals{0%,60%,94%,100%{rotate:0deg}30%{rotate:-4deg}64%{rotate:-14deg}67%,71%{rotate:66deg}79%{rotate:-6deg}84%,88%{rotate:-17deg}}
.fu-rh-fisch{animation:fu-rh-fisch 10s steps(1,end) infinite}@keyframes fu-rh-fisch{0%,89%{opacity:0}70%{opacity:1}}
.fu-rh-platsch{transform-box:fill-box;transform-origin:50% 50%;animation:fu-rh-platsch 10s ease-out infinite}@keyframes fu-rh-platsch{0%,67%{scale:.3;opacity:0}68%{opacity:.9}82%,100%{scale:1.3;opacity:0}}` },

  // Feuerlöschboot übt mit den Wasserwerfern
  { n: "loeschboot", ort: "wasser", platz: "wasser-*", stufe: 2,
    bild: aufWasser(spiegel(5.6, 1) + L("M3.4 -2.1Q7 -8.6 9.6 0", "#fff", .34, `class="fu-lsb" opacity=".95"`) + L("M3.5 -2.1Q7.1 -8 9.9 0", "#eaf4fb", .16, `class="fu-lsb" style="animation-duration:.6s" opacity=".9"`)
      + L("M-.6 -3.9Q-4.4 -9.6 -8.4 0", "#fff", .3, `class="fu-lsb" opacity=".95"`) + L("M-.7 -3.9Q-4.5 -9 -8.7 0", "#eaf4fb", .16, `class="fu-lsb" style="animation-duration:.6s" opacity=".9"`)
      + ring(9.7, 1.3, "--d:1.3s") + ring(-8.5, 1.3, "--d:1.3s;--v:-.6s") + tropfen(3, i => `--d:1s;--v:${f(-i * .33)}s;--x:${f((i - 1) * .9)}px;--h:-1.2px;--o:.9`, 9.7, -.1, .22) + tropfen(3, i => `--d:1s;--v:${f(-i * .33 - .15)}s;--x:${f((i - 1) * .9)}px;--h:-1.2px;--o:.9`, -8.5, -.1, .22)
      + schaukel(F("M-5.8 -1.3H4.6L6.2 -.3L5 .5H-5.4Z", "#c8102e", `stroke="#8e1a2a" stroke-width=".1" stroke-linejoin="round"`) + F("M-5.7 -.72H5.6L5.3 -.4H-5.6Z", "#fdfcf9") + F(kreis(-3.6, -.1, .22) + kreis(-1.2, -.1, .22) + kreis(1.2, -.1, .22) + kreis(3.6, -.1, .22), "#3d3934")
        + F("M-3.2 -3H1.4V-1.3H-3.2Z", "#f3f1ea", `stroke="#8f9aa1" stroke-width=".1"`) + F("M-2.8 -2.6H-1.6V-1.9H-2.8ZM-1.2 -2.6H0V-1.9H-1.2ZM.2 -2.6H1V-1.9H.2Z", "#6f93b0")
        + F("M-2 -3.8H.4V-3H-2Z", "#c8102e") + F("M-3.4 -3.12H1.6v.2H-3.4Z", "#dcd8cf") + L("M3 -1.3L3.4 -2.1M-.3 -3.8L-.6 -3.95", "#5f564c", .34) + L("M-1.4 -3.8V-5", "#8f9aa1", .1)
        + `<circle class="fu-blink" style="--d:.4s" cx="-1.4" cy="-5.1" r=".22" fill="#3d7bff"/>`, 3.8), 10),
    css: `.fu-lsb{stroke-dasharray:.8 .5;animation:fu-lsb .45s linear infinite}@keyframes fu-lsb{to{stroke-dashoffset:-1.3}}` },

  // Floß mit Zelt und Fahne
  { n: "floss", ort: "wasser", platz: "wasser-*", zeit: "s", stufe: 2,
    bild: aufWasser(treib(spiegel(4.2, .8) + ring(4.1, .9, "--d:3.6s") + schaukel(F("M-2.8 -.7L-1 -3.5L.8 -.7Z", "#f3ead2", `stroke="#b9ab8a" stroke-width=".1" stroke-linejoin="round"`) + F("M-1 -3.5L.8 -.7H-.3Z", "#e6dcc0") + F("M-1.4 -.7L-1 -2.2L-.6 -.7Z", "#5a4a40")
        + L("M-3.6 -.7V-5.4", "#8a5f38", .14) + pendel(-3.6, -4.85, F("M-3.6 -5.4L-2.6 -5.05V-4.5L-3.6 -4.3Z", "#d6243a") + `<g class="fu-wipp" style="--d:.5s;--h:.14px">` + F("M-2.6 -5.05L-1.6 -4.85L-2.6 -4.5Z", "#d6243a") + `</g>`, 5, 1.1)
        + am(2.3, -.7, 1, figur({ mantel: "#3f7a52", hose: "#5a5248", kopf: "hut", hut: "#e6d2a2", haar: "#4a3a2e", armV: [1.1, -3.1], armH: [.9, -3.6], schatten: false })) + pendel(3.3, -4.1, L("M2.9 -5.6L4.2 1.4", "#8a5f38", .14), 4, 1.8)
        + F(kreis(-3.2, -.36, .4) + kreis(-2.4, -.36, .4) + kreis(-1.6, -.36, .4) + kreis(-.8, -.36, .4) + kreis(0, -.36, .4) + kreis(.8, -.36, .4) + kreis(1.6, -.36, .4) + kreis(2.4, -.36, .4) + kreis(3.2, -.36, .4), "#a9764a") + F("M-3.7 -.8H3.7v.24H-3.7Z", "#8a5f38")
        + F(kreis(-3.2, -.36, .16) + kreis(-1.6, -.36, .16) + kreis(0, -.36, .16) + kreis(1.6, -.36, .16) + kreis(3.2, -.36, .16), "#c9a67c") + L("M-2.8 -.8v.5M2.8 -.8v.5", "#5a4636", .1), 3.6), 6, 36), 9.5) },

  // Piraten auf dem Rhein: ab und zu donnert die Kanone
  { n: "piratenschiff", ort: "wasser", platz: "wasser-*", stufe: 3,
    bild: aufWasser(treib(spiegel(4.8, .9) + `<g class="fu-pi-ruck">` + schaukel(L("M0 -1.5V-8.6M3.6 -1.6L6.6 -3", "#6b4a2c", .2) + L("M0 -8.2L6.4 -2.95", "#6b4a2c", .05)
        + pendel(0, -8.5, F("M0 -8.6L-1.8 -8.2L0 -7.7Z", TINTE), 7, .9) + F("M-.7 -7.2H.7V-6.8H-.7Z", "#6b4a2c")
        + F("M-2.6 -6.6Q0 -6 2.6 -6.6L3.1 -2.6Q0 -1.8 -3.1 -2.6Z", "#2f2b28") + L("M-2.75 -4.6Q0 -3.9 2.85 -4.6", "#45403b", .08)
        + `<circle cx="0" cy="-4.5" r=".8" fill="#fdfcf9"/>` + F(kreis(-.3, -4.6, .2) + kreis(.3, -4.6, .2), "#2f2b28") + L("M-.9 -3.5L.9 -3M.9 -3.5L-.9 -3", "#fdfcf9", .2)
        + kopf(-4.1, -3.72, HAUT[1], "#c8102e", .38) + L("M-4.1 -3.3V-2.9", "#2f2b28", .55)
        + F("M-5 -2.6H-3.2V-1.5H3.8L5.6 -2.2Q5 .2 3.4 .5H-3.2Q-4.6 .3 -5 -1.4Z", "#8a5f38") + F("M-5 -1.4Q-4.6 .3 -3.2 .5H3.4Q4.4 .3 5 -.6Q3 -.2 -1 -.2Q-4 -.2 -5 -1.4Z", "#7a5230")
        + F("M-5 -1.7H5.4L5.2 -1.2H-4.95Z", "#c8102e") + F(kreis(-2, -.5, .28) + kreis(0, -.5, .28) + kreis(2, -.5, .28), "#3d3934") + F("M-5.1 -3H-3.1v.4H-5.1Z", "#6b4a2c") + F(rechteck(-4.7, -2.35, .5, .42), "#f7d04a"), 3.4)
      + `<circle class="fu-pi-blitz" cx="2.7" cy="-.5" r=".55" fill="#f7d04a"/>` + [0, 1, 2].map(i => `<circle class="fu-auf" style="--d:6s;--v:${f(-i * .12)}s;--x:${f(2.6 + i * .7)}px;--h:${f(-1.3 - i * .5)}px;--o:.85" cx="2.8" cy="-.6" r="${f(.4 + i * .18)}" fill="#e6e1d8"/>`).join("") + `</g>`, 4, 40), 10),
    css: `.fu-pi-blitz{animation:fu-pi-blitz 6s steps(1,end) infinite}@keyframes fu-pi-blitz{0%{opacity:1}2.5%,100%{opacity:0}}
.fu-pi-ruck{animation:fu-pi-ruck 6s ease-out infinite}@keyframes fu-pi-ruck{0%,12%,100%{translate:0 0}2.5%{translate:-.3px 0}}` },

  // Ein Sehrohr taucht auf, schaut sich um und verschwindet wieder
  { n: "periskop", ort: "wasser", platz: "wasser-*", wetter: "sbr", stufe: 3,
    bild: aufWasser(ring(0, 1.5) + `<g class="fu-ps-blasen">` + tropfen(3, i => `--d:1.5s;--v:${f(-i * .5)}s;--x:${f((i - 1) * .5)}px;--h:-.8px;--o:.9`, 0, -.05, .13) + `</g>`
      + ueberWasser("peri", `<g class="fu-ps">` + F("M-.22 -3.2H.22V1.4H-.22Z", "#6f7a82") + L("M-.09 -3.1V1.2", "#8d979e", .08) + F("M-.32 -1.7H.32v.24H-.32Z", "#5a646c")
        + `<g class="fu-ps-kopf">` + F("M-.32 -3.95H.95Q1.1 -3.95 1.1 -3.8V-3.2Q1.1 -3.05 .95 -3.05H-.32Z", "#6f7a82") + F(kreis(1.02, -3.5, .3), "#a9c9de") + `<circle class="fu-blink" style="--d:1.1s" cx="1.1" cy="-3.58" r=".1" fill="#fff"/>` + `</g></g>`), 8, 1.2),
    css: `.fu-ps{animation:fu-ps 13s ease-in-out infinite}@keyframes fu-ps{0%,4%{translate:0 4.6px}14%,80%{translate:0 0}92%,100%{translate:0 4.6px}}
.fu-ps-kopf{transform-box:view-box;transform-origin:0px -3.5px;animation:fu-ps-kopf 13s ease-in-out infinite}@keyframes fu-ps-kopf{0%,30%,60%,100%{scale:1 1}34%,56%{scale:-1 1}}
.fu-ps-blasen{animation:fu-ps-blasen 13s steps(1,end) infinite}@keyframes fu-ps-blasen{0%,90%{opacity:1}7%{opacity:0}}` },

  // Das Rheinungeheuer: erst der Kopf, dann Buckel für Buckel
  { n: "rheinungeheuer", ort: "wasser", platz: "wasser-*", wetter: "sbr", stufe: 3,
    bild: aufWasser(ring(3.4, 1.9) + ring(-3.4, 1.5, "--v:-1.2s") + ueberWasser("nessie",
        [["M-7.3 1Q-7 -.3 -6.4 -1.5Q-6.1 -.2 -5.5 1Z", 1.5, ""], ["M-5 1Q-4.8 -1.35 -3.5 -1.35Q-2.2 -1.35 -2 1Z", 1, "M-4.1 -1Q-3.5 -1.22 -2.9 -1"], ["M-1.6 1Q-1.4 -1.95 .2 -1.95Q1.8 -1.95 2 1Z", .5, "M-.6 -1.52Q.2 -1.8 1 -1.52"]].map(([d, v, glanz], i) =>
          `<g class="fu-ru" style="--v:${v}s"><g class="fu-wipp" style="--d:1.5s;--v:${f(-i * .5)}s;--h:.3px">` + F(d, "#5f9f6a") + (glanz ? L(glanz, "#7fbf88", .12) : "") + `</g></g>`).join("")
        + `<g class="fu-ru">` + dreh("fu-pendel", 3.5, 0, F("M2.5 1Q2.3 -2.6 3.3 -4.2Q3.9 -5.5 5.2 -5.3Q6.4 -5.1 6.3 -4.3Q5.5 -3.9 4.8 -4.2Q4.3 -3.4 4.5 1Z", "#5f9f6a") + F("M4.8 -4.2Q4.3 -3.4 4.5 1H4Q3.85 -3 4.4 -4.1Z", "#8cc596")
          + F("M3.25 -4.3L2.85 -4.95L3.5 -4.75ZM3.7 -5L3.6 -5.65L4.15 -5.25ZM2.75 -3.2L2.3 -3.75L2.92 -3.8Z", "#3f7a52") + `<circle cx="5.1" cy="-4.78" r=".2" fill="#fff"/><circle cx="5.16" cy="-4.76" r=".11" fill="${TINTE}"/>`
          + L("M5.5 -4.3q.4 .12 .65 -.1", "#3f7a52", .08) + F(kreis(6, -4.7, .05), "#3f7a52"), "--w:2.5deg;--d:2.4s") + `</g>`), 9, 1.1),
    css: `.fu-ru{animation:fu-ru 16s ease-in-out var(--v,0s) infinite backwards}@keyframes fu-ru{0%,5%{translate:0 6.4px}20%,70%{translate:0 0}85%,100%{translate:0 6.4px}}` },

  // Eine Flosse zieht ihre Bahn – an jedem Ende taucht sie ab und kommt in der Gegenrichtung wieder
  { n: "flosse", ort: "wasser", platz: "wasser-*", wetter: "sbr", stufe: 3,
    bild: hinher(ueberWasser("flosse", `<g class="fu-fl-tauch">` + dreh("fu-pendel", 0, 0, F("M-1.3 .6Q-.7 -1.9 1 -2.95Q.75 -1.5 1.6 .6Z", "#6f7f8c") + F("M.3 -1.25Q.65 -2.1 1 -2.95Q.75 -1.5 1.6 .6H.95Q.9 -.4 .3 -1.25Z", "#55636f"), "--w:3deg;--d:1.7s") + `</g>`)
      + `<g class="fu-fl-spur">` + kiel(-1.4, 4.5, .12, 2) + L("M-1.7 0h3.7", "#fff", .22, `opacity=".85"`) + `</g>`, { von: -8, bis: 8, d: 22, y: 9.5 }),
    css: `.fu-fl-tauch{animation:fu-fl-tauch 11s ease-in-out infinite}@keyframes fu-fl-tauch{0%,100%{translate:0 3.4px}9%,91%{translate:0 0}}
.fu-fl-spur{animation:fu-fl-spur 11s ease-in-out infinite}@keyframes fu-fl-spur{0%,100%{opacity:0}9%,91%{opacity:1}}` },

  // 1966 schwamm wirklich ein weißer Wal den Rhein hinauf: Rücken, Blas – und zum Abschied die Fluke
  { n: "weisser-wal", ort: "wasser", platz: "wasser-*", wetter: "sbr", stufe: 3,
    bild: aufWasser(ring(.5, 3.2) + ueberWasser("wal", `<g class="fu-ww">` + F("M-5.6 1Q-3.2 -2.2 1 -2.2Q3.2 -2.25 4.4 -1.55Q5.6 -.75 5.9 1Z", "#fbfbf9", `stroke="#b9c7d2" stroke-width=".1"`)
          + `<circle cx="4.3" cy="-.62" r=".14" fill="${TINTE}"/>` + L("M4.9 -.15q.5 .25 .85 -.05", "#9fb0bb", .09) + L("M-3.2 -.9Q-1 -1.9 1.6 -1.75", "#e3e8ec", .2) + F(kreis(2.2, -2.18, .12, .06), "#9fb0bb")
          + `<g class="fu-ww-blas">` + F("M2.2 -2.3Q1.5 -3.9 1.1 -4.7Q2 -4.3 2.2 -2.3ZM2.2 -2.3Q2.9 -3.9 3.3 -4.7Q2.4 -4.3 2.2 -2.3Z", "#fff", `class="fu-blink" style="--d:.35s"`)
            + tropfen(5, i => `--d:1.3s;--v:${f(-i * .26)}s;--x:${f((i - 2) * .75)}px;--h:-3.2px;--o:1`, 2.2, -2.3, .2) + `</g></g>`
        + dreh("fu-ww-fl", -2.6, 0, `<g transform="translate(-2.6 0)">` + F("M-.3 1V-1.6Q-1.6 -2.2 -2.3 -3.4Q-.8 -3.3 0 -2.4Q.8 -3.3 2.3 -3.4Q1.6 -2.2 .3 -1.6V1Z", "#fbfbf9", `stroke="#b9c7d2" stroke-width=".1" stroke-linejoin="round"`) + L("M0 -2.3V-1.2", "#dfe6ea", .08) + `</g>`)), 10, 1.1),
    css: `.fu-ww{animation:fu-ww 15s ease-in-out infinite}@keyframes fu-ww{0%,4%{translate:-.6px 3.6px;rotate:-6deg}16%,44%{translate:0 0;rotate:0deg}58%,100%{translate:1.8px 3.9px;rotate:11deg}}
.fu-ww-blas{animation:fu-ww-blas 15s steps(1,end) infinite}@keyframes fu-ww-blas{0%,36%{opacity:0}17%{opacity:1}}
.fu-ww-fl{animation:fu-ww-fl 15s ease-in-out infinite}@keyframes fu-ww-fl{0%,58%{translate:0 4.8px;rotate:-16deg}69%{translate:0 0;rotate:0deg}75%{translate:.2px .1px;rotate:7deg}87%,100%{translate:1px 4.8px;rotate:22deg}}` },

  // Winter: Ein Pinguin auf der Eisscholle – ihm ist kalt, er tritt von einem Fuß auf den anderen
  { n: "pinguin", ort: "wasser", platz: "wasser-*", zeit: "w", wetter: "n", stufe: 3,
    bild: aufWasser(treib(spiegel(3.8, .8) + schaukel(F("M-4.2 -.5L-3 -1.15L2.8 -1.25L4.4 -.5L3.3 .3H-3.5Z", "#fdfdfd", `stroke="#b9c7d2" stroke-width=".1" stroke-linejoin="round"`) + F("M-4.2 -.5L4.4 -.5L3.3 .3H-3.5Z", "#dfe9f0") + L("M1.6 -1.2L2 -.5L1.8 .28", "#c5d3dd", .07)
        + F("M-2.8 -1.32Q-2.2 -1.72 -1.6 -1.32Q-2.2 -1.02 -2.8 -1.32Z", "#9fb6c6") + F("M-2.8 -1.32L-3.2 -1.62V-1.02Z", "#7f9aad")
        + `<g class="fu-huepf" style="--d:4.6s;--h:-.5px">` + dreh("fu-pendel", .1, -1.1, F("M-.25 -1.12h.95v.24h-.95ZM-.95 -1.12h.6v.24h-.6Z", "#f19a4a") + E(0, -2.6, 1, 1.5, "#2f2b28") + E(.18, -2.4, .66, 1.2, "#fdfdfd") + F("M.35 -3.72Q.78 -3.56 .82 -3.2Q.5 -3.38 .3 -3.42Z", "#f4c542")
            + `<circle cx=".1" cy="-4.2" r=".7" fill="#2f2b28"/>` + F("M.62 -4.32L1.55 -4.1L.62 -3.9Z", "#f19a4a") + `<circle cx=".4" cy="-4.35" r=".1" fill="#fff"/>`
            + pendel(-.8, -3.4, F("M-.8 -3.4Q-1.5 -2.6 -1.3 -1.6Q-.8 -2.2 -.6 -3Z", "#2f2b28"), 26, 4.6, 0, "fu-pg-fl") + pendel(.9, -3.4, F("M.9 -3.4Q1.6 -2.6 1.4 -1.6Q.9 -2.2 .7 -3Z", "#2f2b28"), -26, 4.6, 0, "fu-pg-fl"), "--w:4deg;--d:.55s") + `</g>`, 3.8), 5, 38), 9.5),
    css: `.fu-pg-fl{animation:fu-pg-fl 4.6s ease-in-out infinite}@keyframes fu-pg-fl{0%,56%,96%,100%{rotate:0deg}63%,77%,90%{rotate:var(--w)}70%,84%{rotate:calc(var(--w) * .2)}}` },

  // Entenmutter mit Küken: Eines gründelt, das letzte trödelt und holt wieder auf
  { n: "entenschwimmen", ort: "wasser", platz: "wasser-*", zeit: "fs", wetter: "sbr",
    bild: hinher([[3, 1.25, "#8a6a48", "#c9b08a", 0, "mama"], [.9, .62, "#f4d35a", "#fbe9a0", .5], [-.3, .62, "#f4d35a", "#fbe9a0", 1], [-1.5, .62, "#f4d35a", "#fbe9a0", 1.5, "kipp"], [-2.9, .62, "#f4d35a", "#fbe9a0", .8, "nach"]].map(([x, g, fa, ba, v, art]) => {
        const tier = `<g class="fu-wipp" style="--d:${art === "mama" ? 1.1 : .7}s;--v:${-v}s;--h:.1px">` + ente(fa, ba, art === "mama") + `</g>`;
        const eine = (art === "kipp" ? ueberWasser("ente", dreh("fu-en-kipp", .1, -.25, tier)) : tier) + L("M-1 0L-2 -.3M-1 .15L-2.1 .5", "#fff", .12, `opacity=".8"`) + L("M-.9 .05h1.9", "#fff", .16, `opacity=".8"`);
        return am(x, 0, g, art === "nach" ? `<g class="fu-en-nach">${eine}</g>` : eine); }).join(""), { von: -6, bis: 6, d: 44, y: 7.5 }),
    css: `.fu-en-kipp{animation:fu-en-kipp 8s ease-in-out infinite}@keyframes fu-en-kipp{0%,52%,84%,100%{rotate:0deg}60%,76%{rotate:98deg}68%{rotate:90deg}}
.fu-en-nach{animation:fu-en-nach 11s ease-in-out infinite}@keyframes fu-en-nach{0%,100%{translate:0 0}58%{translate:-2.2px 0}72%{translate:.2px 0}}` },

  // Drachenboot: Vorn schlägt die Trommel den Takt, alle ziehen gleichzeitig durch
  { n: "drachenboot", ort: "wasser", platz: "wasser-weg", zeit: "s", stufe: 2,
    bild: fahrt(spiegel(8.6, .9) + kiel(-9.6, 7, .25) + `<g class="fu-db-zug">`
      + [0, 1, 2, 3, 4, 5].map(i => { const x = -5.6 + i * 1.6; return dreh("fu-db-mann", x, -.7, L(`M${x} -.7L${f(x + .12)} -1.9`, BUNT[i], .7) + kopf(f(x + .18), -2.5, HAUT[(i + 1) % 5], ["#2a211c", "#6b4a2e", "#d2a95c"][i % 3], .44))
          + dreh("fu-db-paddel", x + .5, -1.6, L(`M${f(x + .5)} -1.6L${f(x + 1)} .7`, "#8a5f38", .12) + F(`M${f(x + .86)} .5l.3 .7l.34 -.14l-.3 -.66Z`, "#f4c542")); }).join("")
      // Trommel und Trommler (schaut nach hinten zur Mannschaft)
      + F(rechteck(4.3, -2.05, .7, .95), "#c8102e") + L("M4.3 -2.05v.95M5 -2.05v.95", "#f6efe1", .14) + L("M4.3 -1.58h.7", "#f4c542", .08)
      + `<g class="fu-wipp" style="--d:.5s;--h:-.1px">` + kopf(6.05, -2.75, HAUT[0], "#2a211c", .44) + L("M6.1 -2.15V-1.2", "#f4c542", .7) + `</g>`
      + dreh("fu-db-stock", 5.95, -1.95, L("M5.95 -1.95L5.15 -1.7", "#5a4636", .11)) + dreh("fu-db-stock", 5.95, -1.75, L("M5.95 -1.75L5.15 -1.4", "#5a4636", .11), "animation-delay:-.5s")
      + F("M-8.6 -1.1H7.6L8.6 -.1L7.8 .4H-8.2Q-9 -.2 -8.6 -1.1Z", "#c8102e", `stroke="#8e1a2a" stroke-width=".1" stroke-linejoin="round"`) + L("M-8 -.5q.7 .5 1.4 0t1.4 0t1.4 0t1.4 0t1.4 0t1.4 0t1.4 0t1.4 0t1.4 0t1.4 0t1.4 0", "#f4c542", .12)
      // Drachenkopf mit Horn, Zähnen und Zunge; hinten der Schwanz
      + F("M7.4 -1.1Q8.4 -3 9.8 -3.2Q11.2 -3.2 11.2 -2.4L9.9 -2L11 -1.6Q10 -.9 8.6 -.9Z", "#3f9a5f") + F("M8 -1.9L7.4 -2.5L8.3 -2.4ZM8.6 -2.7L8.1 -3.3L9 -3.05Z", "#2f7a4a") + F("M9 -3.1L8.9 -3.95L9.65 -3.2Z", "#f4c542")
      + F("M10.5 -2.2l.2 .3l.2 -.36ZM10.4 -1.78l.2 -.3l.2 .2Z", "#fdfcf9") + `<circle cx="9.9" cy="-2.7" r=".18" fill="#fff"/><circle cx="9.96" cy="-2.7" r=".08" fill="${TINTE}"/>`
      + pendel(10.3, -1.95, L("M10.3 -1.95q.7 -.1 1.3 .3", "#e9506b", .13), 9, .3) + L("M8.7 -1q.3 .5 .9 .5", "#f4c542", .12)
      + F("M-8.6 -1.1Q-9.9 -1.8 -9.9 -3.3Q-9 -2.6 -8.3 -1.6Z", "#3f9a5f") + F("M-9.9 -3.3L-10.5 -3.9L-9.6 -3.75Z", "#f4c542") + `</g>`,
      { von: 500, bis: 780, d: 27, v: -9, y: 11 }),
    css: `.fu-db-paddel{animation:fu-db-paddel 1s linear infinite}@keyframes fu-db-paddel{0%,100%{rotate:-16deg;translate:0 0;animation-timing-function:ease-in}42%{rotate:22deg;translate:0 0}52%{rotate:22deg;translate:0 -.6px;animation-timing-function:ease-in-out}92%{rotate:-18deg;translate:0 -.6px}}
.fu-db-mann{animation:fu-db-mann 1s linear infinite}@keyframes fu-db-mann{0%,100%{rotate:13deg;animation-timing-function:ease-in}42%{rotate:-4deg}52%{rotate:-5deg;animation-timing-function:ease-in-out}92%{rotate:13deg}}
.fu-db-zug{animation:fu-db-zug 1s ease-in-out infinite}@keyframes fu-db-zug{0%,100%{translate:-.1px 0}45%{translate:.12px 0}}
.fu-db-stock{animation:fu-db-stock 1s ease-in infinite}@keyframes fu-db-stock{0%,100%{rotate:-4deg}12%{rotate:-38deg}50%{rotate:-30deg}}` },

  // Auf der Boje sitzt eine Möwe
  { n: "boje", ort: "wasser", platz: "wasser-*", wetter: "sbrn",
    bild: aufWasser(ring(0, 1.9) + ring(0, 1.9, "--v:-1.3s") + dreh("fu-pendel", 0, 0, F("M-1.2 0L-.5 -3.3H.5L1.2 0Z", "#d6243a") + F("M.05 -3.3H.5L1.2 0H.05Z", "#b81f33") + F("M-.86 -1.6H.86L.98 -1H-.98Z", "#fdfcf9") + F("M.05 -1.6H.86L.98 -1H.05Z", "#e6e1d8")
        + E(0, 0, 1.25, .3, "#a81c2f") + F(rechteck(-.56, -3.44, 1.12, .17), "#8e1a2a") + `<g class="fu-huepf" style="--d:6.6s;--h:-.45px"><g transform="translate(-.1 -3.44) scale(1.25)">` + moewe(1) + `</g></g>`, "--w:6deg;--d:2.2s")
      + L("M-1.3 .02Q0 .46 1.3 .02", "#fff", .16, `opacity=".8"`), 8, 1.25) },

  // Zu zweit im Kanu: Sie paddeln abwechselnd
  { n: "kanu", ort: "wasser", platz: "wasser-weg", zeit: "fsh",
    bild: fahrt(spiegel(5, .8) + kiel(-5.4, 5, .2, 2) + schaukel([[-1.8, "#f4c542", 0], [1.6, "#4f8fd0", 3]].map(([x, c, h], i) => dreh("fu-kanu-m", x, -.6, L(`M${x} -.6V-1.9`, c, .8) + kopf(x, -2.6, HAUT[h], i ? "#2a211c" : "#8a4a2e", .5), `animation-delay:${-i * .9}s`)
          + dreh("fu-kanu-p", x + .2, -1.7, L(`M${f(x - .5)} -3L${f(x + 1)} .8`, "#8a5f38", .13) + F(`M${f(x + .82)} .5l.36 .9l.36 -.14l-.36 -.86Z`, "#8a5f38") + F(`M${f(x - .62)} -3.1h.26v.22h-.26Z`, "#5a4636"), `animation-delay:${-i * .9}s`)).join("")
        + F("M-5.6 -1.3Q-5 -1.05 -4.4 -1Q0 -.6 4.4 -1Q5 -1.05 5.6 -1.3Q4.6 .5 0 .5Q-4.6 .5 -5.6 -1.3Z", "#3f9a5f", `stroke="#2f7a4a" stroke-width=".1" stroke-linejoin="round"`) + L("M-4.7 -.52Q0 0 4.7 -.52", "#f6efe1", .12) + L("M0 -.75V.46", "#2f7a4a", .06), 2.6), { von: 500, bis: 780, d: 38, v: -12, y: 9 }),
    css: `.fu-kanu-p{animation:fu-kanu-p 1.8s linear infinite}@keyframes fu-kanu-p{0%,100%{rotate:-22deg;translate:0 0;animation-timing-function:ease-in}40%{rotate:16deg;translate:0 0}50%{rotate:17deg;translate:0 -.6px;animation-timing-function:ease-in-out}92%{rotate:-24deg;translate:0 -.6px}}
.fu-kanu-m{animation:fu-kanu-m 1.8s linear infinite}@keyframes fu-kanu-m{0%,100%{rotate:9deg;animation-timing-function:ease-in}40%{rotate:-3deg}50%{rotate:-4deg;animation-timing-function:ease-in-out}92%{rotate:9deg}}` },

  // Wasserski hinter dem Motorboot
  { n: "wasserski", ort: "wasser", platz: "wasser-weg", zeit: "s", wetter: "s", stufe: 2,
    bild: fahrt(kiel(-3.6, 7, .3) + L("M-2.9 -1.3Q-7 -1.7 -11.1 -3.65", "#5f564c", .07)
      + F("M-12.6 -.05Q-14.6 -2.3 -16.4 -1.5Q-15 -1.1 -14.2 -.05Z", "#fff", `class="fu-ws-gischt" opacity=".8"`) + tropfen(4, i => `--d:.8s;--v:${f(-i * .2)}s;--x:-2.6px;--h:${f(-1.2 - i * .3)}px;--o:.9`, -13.4, -.3, .2)
      + `<g class="fu-wasser" style="--d:.7s">` + am(-12, -.2, 1, `<g transform="rotate(-13)">` + figur({ mantel: "#e9506b", hose: "#2f3542", kopf: "lang", haar: "#d2a95c", armV: [1.6, -3.2], armH: [1.5, -3.1], schatten: false }) + `</g>`) + L("M-11.25 -3.9v.5", "#3d3934", .12) + L("M-13.5 -.08L-10.1 -.55", "#f4c542", .22) + `</g>`
      + `<g class="fu-wasser" style="--d:.9s"><g transform="rotate(-3.5)">` + F("M-3.2 -1.2H2L3.9 -.5L2.6 .4H-3Z", "#fdfcf9", `stroke="#8f9aa1" stroke-width=".1" stroke-linejoin="round"`) + F("M-3.1 -.6H3.6L3.2 -.2H-3.05Z", "#d6243a") + F("M-.6 -2H.9L1.6 -1.2H-.6Z", "#a9c9de") + L("M-.6 -2V-1.2", "#8f9aa1", .08)
        + kopf(-1.3, -2, HAUT[1], "#2a211c", .46) + L("M-1.3 -1.5v.3", "#2c5aa8", .6) + F("M-3.75 -1.5h.6v1.3h-.6Z", "#3d3934") + L("M-2.9 -1.3v-.5", "#8f9aa1", .09) + `</g></g>`
      + tropfen(3, i => `--d:.7s;--v:${f(-i * .23)}s;--x:-1.8px;--h:-.9px;--o:.9`, 3.5, 0, .16),
      { von: 480, bis: 800, d: 14, v: -3, y: 11 }),
    css: `.fu-ws-gischt{transform-box:fill-box;transform-origin:100% 100%;animation:fu-ws-gischt .22s ease-in-out infinite alternate}@keyframes fu-ws-gischt{from{scale:.86 .8}to{scale:1.08 1.1}}` },
];
