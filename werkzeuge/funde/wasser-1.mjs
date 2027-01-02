// Fundstücke auf dem Rhein. Im Wasserbild liegt der Horizont (die Uferkante) bei y = 0, nach unten kommt das Wasser näher.
// Stücke mit Platz "wasser-*" werden um x = 0 gezeichnet (bis etwa 20 breit) und bekommen den linken oder rechten Platz.
// Gemeinsame Bewegungen fürs Wasser stehen in hilfen.mjs: fu-treib (treiben), fu-glitz (Glitzerstreifen), fu-kiel (Kielwasser),
// fu-ring (Ringe auf dem Wasser).
import { f, am, dreh, fahrt, hinher, figur, TINTE, BUNT, HAUT, kreis, rechteck, L, F, E } from "./hilfen.mjs";
import { steht, pendel, moewe, wipp, aufWasser, spiegel, schaukel, treib, ueberWasser, ring, kiel, tropfen, bogen } from "./teile.mjs";

const kopf = (x, y, haut, haar, r = .46) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${haut}"/><path fill="${haar}" d="M${f(x - r)} ${f(y - .05)}a${r} ${r} 0 0 1 ${f(2 * r)} 0Z"/>`;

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
];
