// Festmotive. Je Motiv: wo (himmel | vorn | stadt | ufer | wasser | buehne), teile (fertige Elemente mit class="f f-<name>"), css (eigene Regeln,
// Klassen beginnen mit f-<name>), kalender (o = Hintergrund im Fundstück-Kalender, m = Bild ohne die Hüllen f / f-h; k-ohne = zählt beim Einpassen nicht).
import { f, kreis, himmel, zufall } from "./teile.mjs";
import { figur, pfad, misch, imSchatten, L, F, E } from "../funde/hilfen.mjs";

const ROT = "#c8102e", PAPIER = "#fdfcf9";
const dreht = (kl, x, y, innen, stil = "") => `<g class="${kl}" style="transform-box:view-box;transform-origin:${x}px ${y}px${stil ? ";" + stil : ""}">${innen}</g>`;
// halbe rote Sonne des Boniblatts
const sonne = (x, y, r) => `M${f(x - r)} ${f(y)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`;

// ---- Heißluftballon ---- Hülle aus Stoffbahnen: Jede Naht ist der Umriss, auf einen Anteil s seiner Breite gestaucht (s = -1 … 1)
const naht = (s, auf) => { const x = b => f(15 + b * s); return auf ? `C${x(7.4)} 24.2 ${x(13.6)} 19.6 ${x(13.6)} 13.9C${x(13.6)} 6.6 ${x(7.7)} 1 15 1Z` : `M15 1C${x(7.7)} 1 ${x(13.6)} 6.6 ${x(13.6)} 13.9C${x(13.6)} 19.6 ${x(7.4)} 24.2 ${x(3.5)} 28.8`; };
const bahn = (a, b) => naht(a) + `L${f(15 + 3.5 * b)} 28.8` + naht(b, true);
const HEISSLUFT = (() => {
  const grad = [-90, -78, -56, -34, -11.5, 11.5, 34, 56, 78, 90].map(w => Math.sin(w * Math.PI / 180)), b = (...n) => n.map(i => bahn(grad[i], grad[i + 1])).join("");
  // Gürtel: von unten gesehen wölben sich seine Kanten nach oben
  const gurt = (o, u) => `M0 ${o}Q15 ${f(o - 3.4)} 30 ${o}V${u}Q15 ${f(u - 3)} 0 ${u}Z`, rauten = grad.slice(0, -1).map((g, i) => { const s = (g + grad[i + 1]) / 2, x = 15 + 13.3 * s, y = 16.2 - 1.6 * (1 - s * s), w = 1.25 * Math.sqrt(1 - s * s) + .1; return `M${f(x - w)} ${f(y)}L${f(x)} ${f(y - 1.15)}L${f(x + w)} ${f(y)}L${f(x)} ${f(y + 1.15)}Z`; }).join("");
  const bogen = grad.slice(0, -1).map((g, i) => { const h = grad[i + 1], x = s => f(15 + 13.45 * s), y = s => f(13.6 - 1.7 * (1 - s * s)); return `M${x(g)} ${y(g)}Q${x((g + h) / 2)} ${f(y((g + h) / 2) - 2.9)} ${x(h)} ${y(h)}Z`; }).join("");
  // Einer zeigt auf den Dom, der andere liest lieber Zeitung
  const leute = `<g transform="translate(12.9 40.1) scale(1.14)">` + figur({ s: -1, mantel: "#5b86a0", haar: "#4a3a2e", beine: "", schatten: false, armV: [-1.95, -4.3], armH: [.5, -2.8] }) + `</g><g transform="translate(17 40.1) scale(1.14)">`
    + figur({ s: 1, mantel: "#d9a441", kopf: "dutt", haar: "#b5b0aa", beine: "", schatten: false, armV: [1.2, -3.35], armH: [1.3, -3.5] }) + F("M.95 -4.55L2.3 -4.75L2.45 -3L1.1 -2.75Z", PAPIER) + F("M.95 -4.55L.7 -4.62L.86 -2.85L1.1 -2.75Z", "#cfd2d6") + F("M1.08 -4.38L2.18 -4.55L2.2 -4.35L1.1 -4.18Z", "#3d3934") + F("M1.25 -3.62A.42 .42 0 0 1 2.07 -3.74Z", ROT) + `</g>`;
  return `<defs><clipPath id="f-hb"><path d="${bahn(-1, 1)}"/></clipPath><radialGradient id="f-hg" cx=".5" cy="1" r=".95"><stop offset="0" stop-color="#ffd98a" stop-opacity=".95"/><stop offset=".55" stop-color="#ffcf7e" stop-opacity=".4"/><stop offset="1" stop-color="#ffcf7e" stop-opacity="0"/></radialGradient></defs><g class="f-schweb">`
    + E(15, 28.8, 3.5, .75, "#8f4038") + `<g clip-path="url(#f-hb)">` + F(bahn(-1, 1), "#f7ecd6") + F(b(0, 4, 8), "#cb4a42") + F(b(2, 6), "#e2b25a")
    + F(bogen, "#4f7488") + F(gurt(13.5, 18.9), "#4f7488") + F(gurt(13.3, 14) + gurt(18.5, 19.2), "#e2b25a") + F(rauten, "#f7ecd6")
    // Licht von links, Schatten folgt den Bahnen
    + F(bahn(.34, 1), "#5a3a52", `opacity=".1"`) + F(bahn(.74, 1), "#5a3a52", `opacity=".16"`) + F(bahn(-.86, -.5), "#fff6e2", `opacity=".3"`) + F("M0 22Q15 27.5 30 21V30H0Z", "#5a3a52", `opacity=".09"`)
    + `<path class="f-heissluftballon-glut" fill="url(#f-hg)" d="M1 14H29V30H1Z"/>` + L(grad.slice(1, -1).map(s => naht(s)).join(""), "#6b3d3a", .14, `opacity=".4"`) + `</g>`
    + F("M12.7 1.55Q15 .2 17.3 1.55Q15 2.3 12.7 1.55Z", "#a93a36")
    // Schürze, Seile, Brenner
    + F("M11.5 28.8Q15 30.2 18.5 28.8L17.9 30.5Q15 31.6 12.1 30.5Z", "#cb4a42") + F("M16.4 29.45Q17.6 29.2 18.5 28.8L17.9 30.5Q17.1 30.9 16.2 31.1Z", "#a93a36")
    + L("M12.1 30.5L10.9 37.8M17.9 30.5L19.1 37.8M13.9 31L13.4 33.4M16.1 31L16.6 33.4", "#7d6a58", .22) + `<g class="f-heissluftballon-feuer">` + F("M15 32.9C13.7 31.7 14.3 30.2 15 27.8C15.7 30.2 16.3 31.7 15 32.9Z", "#f0943a") + F("M15 32.9C14.4 32.1 14.6 31.1 15 29.7C15.4 31.1 15.6 32.1 15 32.9Z", "#fff0b8") + `</g>`
    + F("M13.3 33.3H16.7V33.7H13.3ZM14.4 32.6H15.6L15.4 33.5H14.6Z", "#6c6a6b") + leute
    // Korb: Weidengeflecht in versetzten Reihen, Lederrand, Sandsack
    + F("M10.6 38H19.4L18.8 43.2Q18.7 43.9 18 43.9H12Q11.3 43.9 11.2 43.2Z", "#b98a55") + F([0, 1, 2, 3].map(i => [0, 1, 2, 3, 4].map(j => { const x = 11.15 + i * .1 + j * 1.56 + (i % 2) * .74, y = 39.1 + i * 1.1; return x > 18.1 - i * .1 ? "" : `M${f(x)} ${f(y)}q.55 -.42 1.1 0v.55q-.55 -.42 -1.1 0Z`; }).join("")).join(""), "#dcb47c")
    + F("M17.2 38H19.4L18.8 43.2Q18.7 43.9 18 43.9H16.5Q17.2 41.5 17.2 38Z", "#6b4a3a", `opacity=".28"`) + F("M11.17 43H18.83L18.8 43.3Q18.6 43.9 18 43.9H12Q11.3 43.9 11.2 43.3Z", "#7f5b39") + F("M10.3 37.6H19.7Q20 38.1 19.7 38.5H10.3Q10 38.1 10.3 37.6Z", "#8a5c3a") + F("M10.3 37.6H19.7L19.8 37.9H10.2Z", "#b5835a")
    + L("M11.9 38.5V39.6", "#7d6a58", .2) + F("M11.3 39.7Q11.9 39.3 12.5 39.7L12.8 41.4Q11.9 42 11 41.4Z", "#e5d3b3") + F("M12.1 39.5L12.5 39.7L12.8 41.4Q12.4 41.7 12 41.7Z", "#bda682") + `</g>`;
})();

// ---- Regenbogen ---- Alle Farben stehen in einem Verlauf um (100, 100), r = 0 … 100: innen der hellere Himmel mit einem Hauch Nebenfarben, der Hauptbogen (Violett innen,
// Rot außen), das eine Spur dunklere Band dazwischen, außen der blasse Nebenbogen in umgekehrter Folge. Nach unten löst sich der Bogen in schmalen Streifen im Dunst auf,
// rechts früher als links. Ab und zu rutscht ein Spatz im Papierschiff den Rand hinunter (g = Größe des Schiffs)
const SPATZENSCHIFF = F("M-4 -2L0 -1.25L4 -2L2.1 -.4H-2.1Z", "#aeaaa6")
  // Spatz im Heck, die Flügel hochgerissen
  + F("M2.7 -2.75C2.55 -3.6 2.75 -4.5 3.35 -5.1C3.75 -4.4 3.7 -3.4 3.4 -2.6Z", "#6b5342") + F("M2.05 -1.3C1.85 -2.2 2.2 -2.85 2.8 -2.85C3.5 -2.75 3.9 -2 4.1 -1.4Z", "#a98a6c") + F("M2.05 -1.3C1.9 -2 2.05 -2.6 2.4 -2.8C2.45 -2.1 2.6 -1.6 3 -1.3Z", "#e7dccb")
  + F("M2.85 -2.65C3.35 -3.5 4.2 -4.2 5.2 -4.35C4.9 -3.4 4.3 -2.5 3.4 -2Z", "#8a6a50") + F("M3.5 -3.3C4 -3.85 4.6 -4.2 5.2 -4.35C5 -3.7 4.7 -3.1 4.2 -2.65Z", "#5f4838")
  + F(kreis(2.35, -3.2, .6), "#e7dccb") + F("M1.8 -3.4C1.9 -3.85 2.3 -4 2.7 -3.8C3.1 -3.55 3.05 -2.95 2.8 -2.65C2.7 -3.1 2.45 -3.35 1.8 -3.4Z", "#80553c") + F("M1.85 -3.12L1.2 -2.95L1.9 -2.78Q2.05 -2.5 2.3 -2.55Q2.2 -2.85 1.85 -3.12Z", "#4a4038") + F(kreis(2.15, -3.3, .1), "#3d3934")
  // Segel und Bordwand: eine Seite des Boniblatts
  + F("M-.3 -5.4L-2.5 -.7H-.3Z", "#fdfcf9") + F("M-.3 -5.4L1.55 -.7H-.3Z", "#cbc6bf") + F("M-1.75 -1.85A.68 .68 0 0 1 -.39 -1.85Z", ROT) + L("M-1.05 -3.35H-.5M-.82 -3.85H-.5M-1.25 -2.85H-.5", "#a39f99", .18)
  + F("M-4 -2Q-2 -1.1 0 -1.05V.65H-2.15Q-3.3 -.6 -4 -2Z", "#f8f5ee") + F("M4 -2Q2 -1.1 0 -1.05V.65H2.15Q3.3 -.6 4 -2Z", "#c6c0b8") + L("M-2.7 -.78L-.4 -.52", "#4a464c", .36) + L("M-2.25 -.15L-.4 0M.4 -.52L2.5 -.76M.4 0L2.1 -.16", "#a39f99", .18)
  // Gischt in den Farben des Bogens
  + F("M-3 .32Q0 1.05 3 .22Q4.1 -.1 5.1 -.1Q3.8 .65 2.5 .85Q0 1.25 -3 .32Z", "#fff", `opacity=".75"`) + F(kreis(5.3, -.7, .28), "#e58a80") + F(kreis(6.3, -.35, .2), "#f0c77c") + F(kreis(6, -1.25, .17), "#9ecbb0") + F(kreis(4.6, -1.05, .16), "#f3dc8c");
const REGENBOGEN = (g = 1) => {
  const farben = [[28, "#fff", 0], [52, "#fff", .1], [66.5, "#fffefa", .3], [68.2, "#f3f8f1", .34], [69.3, "#f3e6f2", .4], [70.3, "#e9e8f6", .46], [71.4, "#cfb9e6", .6], [72.5, "#b3a6e0", .7], [73.6, "#93aee2", .74], [74.6, "#8cc6de", .74], [75.6, "#9fd6b0", .76], [76.5, "#c8e49c", .8], [77.2, "#f5ec9a", .88],
    [77.9, "#fadf88", .88], [78.6, "#f6b97c", .84], [79.4, "#ec8d7a", .78], [80.2, "#df7172", .58], [81, "#d96d74", .26], [82, "#d96d74", 0], [83, "#8f93ab", .05], [90.4, "#8f93ab", .05], [91.6, "#e58a84", .05], [92.8, "#e8918a", .27], [93.8, "#f2bd8c", .3], [94.8, "#f2e3a0", .32], [95.9, "#b9dbaa", .28], [97, "#a1cae3", .26], [98.2, "#b7acdd", .19], [99.6, "#b7acdd", 0]];
  const n = 40, h = 1.15; let dunst = `<path d="M0 0H200V42L0 57Z"/>`;
  for (let i = 0; i < n; i++) { const t = (i + .5) / n, y = 57 + i * h; dunst += `<path opacity="${f(1 - t * t * (3 - 2 * t))}" d="M0 ${f(y)}l200-15v${h}L0 ${f(y + h)}Z"/>`; }
  return `<defs><radialGradient id="f-rb" gradientUnits="userSpaceOnUse" cx="100" cy="100" r="100">${farben.map(([r, c, o]) => `<stop offset="${r / 100}" stop-color="${c}" stop-opacity="${o}"/>`).join("")}</radialGradient></defs><g opacity=".84" fill="url(#f-rb)" shape-rendering="crispEdges">${dunst}</g>`
    + `<g class="f-regenbogen-rutsch"><g transform="translate(100 19.9) scale(${g})">${SPATZENSCHIFF}</g></g>`;
};

// ---- Drachen ---- Papier auf zwei Leisten, vom Wind nach hinten gewölbt; Licht von rechts. Am Schweif hängt zuletzt eine Ringelsocke
const schleife = (x, y, w, c) => `<g transform="translate(${x} ${y}) rotate(${w})">` + F("M0 0Q-1.5 -1.7 -2.9 -1.3Q-2.5 0 -2.9 1.3Q-1.5 1.5 0 0Z", imSchatten(c, .16)) + F("M0 0Q1.5 -1.7 2.9 -1.3Q2.5 0 2.9 1.3Q1.5 1.5 0 0Z", c) + F(kreis(0, 0, .55), imSchatten(c, .3)) + `</g>`;
const DRACHEN = `<defs><linearGradient id="f-dr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d7468" stop-opacity=".8"/><stop offset="1" stop-color="#7d7468" stop-opacity="0"/></linearGradient></defs><g class="f-wind"><path class="k-ohne" fill="url(#f-dr)" d="M18.6 17.6C21 34 28 54 44 78L44.4 77.7C28.5 54 21.4 34 18.9 17.5Z"/>`
  + `<g class="f-schwanz">` + L("M15 30C12.5 32.5 12.7 34.5 14.4 36.3", "#7d7468", .32) + schleife(13.3, 33.4, 24, "#5b86a0") + dreht("f-drachen-schweif", 14.4, 36.3, L("M14.4 36.3C16.5 38.5 16.4 40.6 14.6 42.4C13.3 43.7 13 44.8 13.4 46.2", "#7d7468", .32) + schleife(15.9, 39.3, -18, "#e2b25a")
    + F("M12.1 45.8H14.9V49.7Q15 50.4 15.9 50.7Q18.3 51.3 18.2 52.5Q18 53.7 16.3 53.6Q12.6 53.3 12.2 51.3Z", "#f4ead8") + F("M12.1 45.8H14.9V46.9H12.1ZM12.12 48H14.9V49.1H12.15ZM12.18 50.2L15 49.95Q15.2 50.5 15.9 50.7L16.3 50.8L15 53.4Q13.8 53 13 52.45L14.2 51.1L12.2 51.3ZM17.2 51.1Q18.3 51.6 18.2 52.5Q18 53.7 16.4 53.6Z", "#c9473f") + F("M12.1 45.8H12.9V50.4Q13.2 52.3 15.7 53.5Q12.6 53.1 12.2 51.3Z", "#4f3a52", `opacity=".16"`)) + `</g>`
  // vier Felder mit eingezogenen Kanten, je Feld eine Falte zur Leiste hin
  + F("M15 1.5Q11.2 8.2 4 12.8L15 13.2ZM15 13.2L26 12.8Q19.5 20 15 30.5Z", "#cf4f48") + F("M15 1.5Q18.8 8.2 26 12.8L15 13.2ZM15 13.2L4 12.8Q10.5 20 15 30.5Z", "#f6ebd7")
  + F("M15 1.5Q11.2 8.2 4 12.8L8.6 12.3Q13 8.6 15 1.5ZM15 30.5L15 13.2L17.7 13.1Q16.6 21 15 30.5Z", "#ad3d3c") + F("M15 30.5Q10.5 20 4 12.8L7.6 12.95Q12 20 15 30.5ZM15 1.5V13.2L17 13.13Q17.1 7.5 15 1.5Z", "#d9cdbd") + F("M15 1.5Q18.8 8.2 26 12.8L23.2 12.4Q18.2 8 15 1.5Z", "#fffaf0") + F("M26 12.8Q19.5 20 15 30.5Q18.4 20 23.5 12.9Z", "#e27468")
  // durchscheinende Leisten, verstärkte Spitzen, ein Flicken, die Waage
  + L("M15 2V30M4.5 12.8Q15 13.9 25.5 12.8", "#7a5136", .5, `opacity=".42"`) + F("M15 1.5Q14.2 2.9 13.3 4.1H16.7Q15.8 2.9 15 1.5ZM15 30.5Q14.6 29 13.9 27.5H16.1Q15.4 29 15 30.5ZM4 12.8Q5.3 12 6.4 11.1V14.9Q5.3 13.9 4 12.8ZM26 12.8Q24.7 12 23.6 11.1V14.9Q24.7 13.9 26 12.8Z", "#e2b25a")
  + F("M9.7 16.6L13 15.8L13.8 19.2L10.7 19.9Z", "#7fa3b5") + F("M9.7 16.6L10.4 16.43L11.3 19.76L10.7 19.9Z", "#5f8599") + L("M10.5 17.1L11 17M11.8 16.75L12.4 16.62M12.9 17.2L13 17.8M13.15 18.4L13.2 18.7M12.6 18.95L12.1 19.05M11.3 19.25L11.1 18.7M10.9 18.1L10.75 17.6", "#f6ebd7", .22)
  + L("M15 7.5L18.75 17.6L15 22.5", "#7d7468", .2) + `</g>`;

// ---- Ballontraube ---- in den Farben der Mainzer Fastnacht, mit Grußkarte; ein roter hat sich losgemacht und steigt davon
const ballon = (x, y, c, g = 1) => { const weiss = misch(c, "#fff8ec", .5); return `<g transform="translate(${x} ${y})${g !== 1 ? ` scale(${g})` : ""}">` + F("M0 -6.3C3.1 -6.3 5.1 -4 5.1 -1C5.1 2.4 2.1 4.9 .5 6L1 7.1Q0 7.5 -1 7.1L-.5 6C-2.1 4.9 -5.1 2.4 -5.1 -1C-5.1 -4 -3.1 -6.3 0 -6.3Z", c)
  + F("M1.6 -6.1C3.8 -5.4 5.1 -3.4 5.1 -1C5.1 2.4 2.1 4.9 .5 6L1 7.1Q0 7.5 -1 7.1L-.5 6C-1.5 5.3 -3.2 4 -4.2 2.3C-1.5 4.4 3.5 2.6 3.3 -2.4C3.2 -4 2.5 -5.3 1.6 -6.1Z", imSchatten(c, .17)) + F("M-.5 6H.5L1 7.1Q0 7.5 -1 7.1Z", imSchatten(c, .32)) + F("M-3.9 -1.3C-4 -3.3 -3 -4.9 -1.5 -5.2C-2.3 -4.1 -2.7 -2.9 -2.7 -1.5Q-3.2 -.9 -3.9 -1.3Z", weiss) + `</g>`; };
const LUFTBALLONS = (() => {
  const B = "#5d8db8", W = "#f5efe3", R = "#cd4450", G = "#e9bb4f", b = [[11, 15.5, B], [20.5, 9.5, G], [30.5, 14.5, W], [15.8, 21.5, W], [26, 22.5, B]];
  const schnur = ([x, y]) => `M${x} ${f(y + 7.1)}C${f(x + (21.5 - x) * .15)} ${f(y + 18)} ${f(21.5 + (x - 21.5) * .25)} 40 21.5 47.5`;
  return `<g class="f-schweb"><g class="f-luftballons-los">` + L("M35 14.3C33.5 18 36.8 21 34.8 25C33.3 28 35.4 30 34.2 33", "#8d8375", .26) + ballon(35, 7.2, R) + `</g>` + L(b.slice(0, 3).map(schnur).join(""), "#8d8375", .26)
    + b.slice(0, 3).map(([x, y, c], i) => `<g class="f-wackel" style="animation-delay:${-i * .9}s">${ballon(x, y, c)}</g>`).join("") + L(b.slice(3).map(schnur).join(""), "#8d8375", .26) + b.slice(3).map(([x, y, c], i) => `<g class="f-wackel" style="animation-delay:${-2.3 - i * .8}s">${ballon(x, y, c)}</g>`).join("")
    + F("M21.5 47.3Q19.5 45.9 19.2 47Q19.4 48 21.5 47.6Q23.6 48 23.8 47Q23.5 45.9 21.5 47.3Z", R) + L("M21.5 47.5L21.7 50.5", "#8d8375", .26) + dreht("f-luftballons-karte", 21.7, 50.3, F("M18.3 50.7L25.1 50.1L25.5 54.9L18.7 55.5Z", PAPIER) + F("M18.65 54.9L25.45 54.3L25.5 54.9L18.7 55.5Z", "#d8d5d2") + F("M19.3 53.5A1.25 1.25 0 0 1 21.8 53.28Z", ROT) + L("M22.7 52L24.4 51.85M22.75 53.1L24.1 52.98", "#a39b91", .28)) + `</g>`;
})();

// ---- Herzen ---- aus Papier geschnitten und in der Mitte gefaltet. Gezeichnet wird je Hälfte von der Faltkante (u = 0) nach außen, eine Matrix stellt sie schräg in den Raum:
// die Lichtseite breit, die Schattenseite schmal. Ein Verlauf quer zur Kante gibt die Wölbung. schnitt = Form der Hälfte, art = Farbe | "zeitung" | "karo"
const SCHNITT = ["M0 2.1C1 .6 2.2 -.1 3.4 0C5 .2 6 1.5 6 3.1C6 5.6 3.1 7.8 0 10.8Z", "M0 1.9C.8 .2 1.9 -.5 3.1 -.3C4.6 0 5.5 1.3 5.4 3C5.2 5.7 2.3 8 0 11.3Z", "M0 2.6C1.4 .9 2.9 .4 4.2 .8C5.7 1.3 6.3 2.7 5.9 4.2C5.2 6.6 2.4 8.2 0 10.4Z"];
const HERZ = (nr, art, schnitt, rechts, [k1, m1, k2, m2], flug) => { const d = SCHNITT[schnitt], zeitung = art === "zeitung", karo = art === "karo", weiss = zeitung || karo, c = zeitung ? "#f0ebe0" : karo ? "#f4f4f0" : art, s = weiss ? "#bcc0cb" : imSchatten(c, .2), t = weiss ? "#9aa1b1" : imSchatten(c, .36);
  const lauf = (id, st) => `<linearGradient id="f-h${id}${nr}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="6" y2="0">${st.map(([o, q]) => `<stop offset="${o}" stop-color="${q}"/>`).join("")}</linearGradient>`;
  const defs = `<defs>${lauf("a", [[0, misch(c, t, weiss ? .5 : .42)], [.16, c], [.58, misch(c, "#fff6ec", weiss ? .8 : .24)], [1, misch(c, t, .1)]])}${lauf("b", [[0, t], [.3, misch(s, t, .3)], [.75, s], [1, misch(s, c, .45)]])}${karo ? `<clipPath id="f-hk"><path d="${d}"/></clipPath>` : ""}</defs>`;
  const kasten = (farbe, rand) => `<g clip-path="url(#f-hk)">` + L([1, 2, 3, 4, 5].map(x => `M${x} 0V11`).join("") + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(y => `M0 ${y}H6`).join(""), farbe, .13) + (rand ? L("M4.4 0V11", "#cf6a6a", .2) : "") + `</g>`;
  // an den Schnittkanten schaut die Papierstärke hell hervor
  const hell = `<g transform="translate(.12 .2)">` + F(d, misch(c, weiss ? "#8f97a6" : "#fff8f0", weiss ? .4 : .55)) + `</g>` + F(d, `url(#f-ha${nr})`) + (zeitung ? F("M.9 3.1A.72 .72 0 0 1 2.34 3.1Z", ROT) + F("M2.75 2.4H5.2V3.1H2.75Z", "#4f4b53") + L("M.9 4H5.4M.85 4.75H2.9M3.3 4.75H5.3M.8 5.5H2.9M3.3 5.5H4.9M.75 6.25H2.9M3.3 6.25H4.1M.7 7H2.9M.6 7.75H2.3M.5 8.5H1.4", "#9a958f", .27) : karo ? kasten("#a5c0d3", true) : "");
  const dunkel = `<g transform="translate(.16 .12)">` + F(d, misch(c, "#fff8f0", weiss ? .2 : .35)) + `</g>` + F(d, `url(#f-hb${nr})`) + (zeitung ? F("M1 3.2H4.6V5.6H1Z", "#8896a5") + F("M1 4.9L2.2 4.1L3 4.8L3.8 4.3L4.6 5V5.6H1Z", "#6c7b89") + L("M1 2.4H4.8M.8 6.3H4.1M.7 7.05H3.2M.6 7.8H2.4M.5 8.55H1.5", "#868794", .27) : karo ? kasten("#8b9fb5") : "");
  return defs + `<g${rechts ? "" : ` transform="matrix(-1 0 0 1 12 0)"`}><g class="f-herzen-flug" style="${flug}"><g class="f-herzen-b"><g transform="matrix(${-k2} ${m2} 0 1 6 0)">${dunkel}</g></g><g class="f-herzen-a"><g transform="matrix(${k1} ${m1} 0 1 6 0)">${hell}</g></g></g></g>`; };

// ---- Papierflieger ---- gefaltet aus einer Seite des Boniblatts. Titelzeile, rote Sonne und Spalten liegen schräg auf dem Flügel
const FLIEGER = zwei => F("M23.7 2.7L5.8 4.7L8.2 11.5Z", "#bcc0ca") + F("M23.7 2.7L8.2 11.5L7.2 8.7Z", "#a3a8b4") + F("M23.7 2.7L4 .3L5.8 4.7Z", "#dddfe4") + F("M23.7 2.7L5.8 4.7L.3 10.6Z", "#fffefb") + F("M23.7 2.7L.3 10.6L1.1 9.74Z", "#dcdadb")
  + L("M7.2 1.6L13.8 2.15M7.5 2.8L12.4 2.72", "#b4b3b8", .3)
  + (zwei ? F("M6.1 5.2L10.8 4.6L7.9 6.7L4.1 7.4Z", "#8fa7b3") + L("M12.3 4.7L17 3.95M10.9 5.7L15 4.9M3.6 8.5L11.5 6.7", "#b0aba8", .3)
    : F("M6 5.15L15.2 3.95L13.8 4.6L5 6.2Z", "#37332f") + F("M2.7 8.8Q4.6 6.5 7.3 6.85Q8.4 7 8.7 7.25Z", ROT) + L("M9.9 6.5L15 5.3", "#b0aba8", .32));

// ---- Flugzeug ---- Reiseflug nach rechts, die nahe Tragfläche zum Betrachter geneigt. Die Morgensonne steht tief: Bauch und Vorderkanten warm, Rücken im Schatten. Die Streifen
// beginnen ein Stück hinter den beiden Triebwerken, werden breiter und fasern aus
const fahne = (x0, x1, y, b, saat, v = 0) => { const r = zufall(saat), p = a => a.map(f).join(" "), q = u => .16 + b * Math.pow(u, .7) * (1 + .3 * u * Math.sin(u * 27 + v)), m = u => y + .55 * u * Math.sin(u * 11 + v);
  const seite = s => { const P = [[x0, y]]; let x = x0; while (x > x1 + .2) { const t = (x0 - x) / (x0 - x1), n = Math.max(x1, x - (.9 + 3.6 * t) * (.55 + r())), u = (x0 - n) / (x0 - x1), h = (t + u) / 2; P.push([(x + n) / 2, m(h) + s * (q(h) + (.06 + 1.3 * t) * (.3 + r()))], [n, m(u) + s * q(u)]); x = n; } return P; };
  const o = seite(-1), u = seite(1).reverse(); let d = `M${p(o[0])}`; for (let i = 1; i < o.length; i += 2) d += `Q${p(o[i])} ${p(o[i + 1])}`; d += `L${p(u[0])}`; for (let i = 1; i < u.length; i += 2) d += `Q${p(u[i])} ${p(u[i + 1])}`; return d + "Z"; };
const faser = (x1, x2, y, h) => `M${x1} ${y}Q${f(x1 + (x2 - x1) * .3)} ${f(y - h)} ${x2} ${f(y - h * .3)}Q${f(x1 + (x2 - x1) * .6)} ${f(y + h * .6)} ${x1} ${y}Z`;
const FLUGZEUG = (() => { const lauf = (id, farbe, stufen) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="62" y2="0">${stufen.map(([o, a]) => `<stop offset="${o}" stop-color="${farbe}" stop-opacity="${a}"/>`).join("")}</linearGradient>`;
  const fenster = Array.from({ length: 17 }, (_, i) => i === 3 || i === 14 ? "" : `M${f(64.7 + i * .72)} 5.88h.36v.5h-.36Z`).join("");
  return `<defs>${lauf("f-streif", "#fff", [[0, 0], [.14, .3], [.35, .62], [.6, .88], [1, 1]])}${lauf("f-strek", "#a7b8cc", [[0, 0], [.2, .34], [.5, .62], [1, .72]])}</defs>`
  + `<g class="k-ohne">` + F(fahne(54.6, 0, 5.4, 1.6, 5) + fahne(60.6, 0, 10, 1.7, 9, 2), "url(#f-strek)") + F(fahne(55.4, 0, 4.85, 1.5, 5) + fahne(61.4, 0, 9.35, 1.6, 9, 2) + faser(-6, 9, 7.3, .7) + faser(5, 20, 7.1, .55) + faser(-9, 4, 2.2, .6) + faser(-10, 5, 12.9, .75) + faser(18, 30, 7.2, .5), "url(#f-streif)") + `</g>`
  // ferne Tragfläche, fernes Höhenleitwerk
  + F("M70.6 5.2L65.3 1.95Q64.6 1.55 63.8 1.65L66.4 5.2Z", "#8d9aaa") + F("M70.6 5.2L65.3 1.95Q64.6 1.55 63.8 1.65L64.2 1.95L69.3 5.2Z", "#b7c1cc")
  // Seitenleitwerk mit dem Dom, Rumpf, rotes Heck
  + F("M65.4 5C64 4.8 63.2 4.3 62.6 3.5L60.5 .65Q60.3 .35 59.8 .35H58.2L59 5.2Z", ROT) + F("M59 5.2L58.2 .35H59.2L60.4 5.1Z", "#971127") + F("M59.9 4.45V3.4L60.17 2.9L60.44 3.4V3.55H60.6V2.8Q60.65 2.35 60.95 2.1V1.6H61.1V2.1Q61.4 2.35 61.45 2.8V3.55H61.6V3.2L61.87 2.75L62.14 3.2V4.45Z", PAPIER)
  + F("M57.7 5.25C59.2 5 61 4.9 63 4.9H75C76.7 4.9 77.9 5.25 78.8 5.85C79.5 6.2 79.9 6.45 79.85 6.72C79.6 7.3 78.3 7.7 76 7.7H67C63.6 7.6 60.4 6.6 57.8 5.75Q57.3 5.45 57.7 5.25Z", "#e1e5ea") + F("M57.7 5.25C59.2 5 61 4.9 63 4.9H75C76.7 4.9 77.9 5.25 78.8 5.85L77 5.65Q70 5.45 62 5.5L57.5 5.5Q57.4 5.35 57.7 5.25Z", "#9fadbc")
  + F("M79.75 6.95Q76 6.8 68 6.95Q65 6.9 62 6.85Q64.6 7.55 67 7.7H76C78.2 7.7 79.4 7.45 79.75 6.95Z", "#fff0dc") + F("M57.7 5.25C59.2 5 61 4.9 64.2 4.9C62.9 5.3 61.9 5.9 61.1 6.62C59.9 6.36 58.8 6.08 57.8 5.75Q57.3 5.45 57.7 5.25Z", ROT) + F("M57.7 5.25C59.2 5 61 4.9 64.2 4.9Q63.3 5.2 62.9 5.5H57.5Q57.4 5.35 57.7 5.25Z", "#971127")
  + F(fenster, "#5f7083") + F("M66.72 5.72h.62v1.05h-.62ZM74.64 5.72h.62v1.05h-.62Z", "#c3cbd4") + F("M72.62 5.82h.36v.56h-.36Z", "#ffd489") + F(kreis(72.8, 6.2, .13), "#8a5a3c") + L("M72.9 6.2L73.06 5.94", "#c98f6a", .1) + F("M77 5.4L78.3 5.65L78.95 6.05L77.25 6.08Z", "#465364") + F("M77.1 5.48L77.65 5.57L77.75 6.06L77.25 6.08Z", "#7f90a3")
  // nahes Höhenleitwerk; Triebwerk am Pylon, nahe Tragfläche mit Klappen und hochgezogener Spitze
  + F("M62.9 5.85L59.2 8.2Q58.5 8.55 57.8 8.4L59.4 5.85Z", "#dfe4e9") + F("M59.4 5.85L57.8 8.4L58.7 8.3L61 5.85Z", "#b3bfcb")
  + F("M67.3 9.05L66 9.3L67.3 9.55Z", "#5d6a79") + F("M67.2 8.85Q68 8.4 70.6 8.42Q71.5 8.55 71.5 9.3Q71.5 10.05 70.6 10.17Q68.2 10.2 67.2 9.75Q66.7 9.3 67.2 8.85Z", "#aab6c3") + F("M67.1 9.6Q69 9.8 71.4 9.65Q71.2 10.1 70.6 10.17Q68.2 10.2 67.2 9.75Z", "#ffe9d0") + E(71.05, 9.3, .36, .82, "#eef0f2") + E(71.1, 9.3, .22, .58, "#465364")
  + F("M73 7L65 11.95Q64.2 12.4 63.3 12.25L62.2 11.75Q63.3 11.7 63.9 11.2L66.5 8.9L66.8 7.25Z", "#c3cdd7") + F("M66.8 7.25L66.5 8.9L63.9 11.2L64.8 11.15L67.7 8.75L68.5 7.2Z", "#97a5b4") + F("M73 7L65 11.95Q64.2 12.4 63.3 12.25Q64.3 12 65 11.5L71.5 7.05Z", "#fff0dc")
  // einmal blitzt die Sonne auf den Scheiben
  + `<g class="f-flugzeug-blitz">` + F("M66.6 6.1L70.05 5.8L70.3 4.6L70.55 5.8L74 6.1L70.55 6.4L70.3 7.6L70.05 6.4Z", "#fff3d2") + `</g>`; })();

// ---- Schmetterlinge ---- vier Arten, die man am Rhein wirklich trifft; gezeichnet ist die rechte Hälfte, die linke wird gespiegelt.
// Sie fliegen vor der Stadt, hinter dem Logo
const ku = (x, y, r, q = r) => `M${f(x - r)} ${y}A${r} ${q} 0 1 0 ${f(x + r)} ${y}A${r} ${q} 0 1 0 ${f(x - r)} ${y}Z`;
const V = "M.15-.9C1-2.6 3-4.3 5.2-4.1C5.7-3.7 5.15-3 5.25-2.2C5.4-1.3 5-.3 4.1 .25C2.7 .55 1.2 .4 .15 .25Z", H = "M.15 0C1.4-.1 3.3 .05 4.1 .7C4.7 1.7 4.4 2.7 3.7 3.3C3.3 3.5 3.2 4.1 2.7 4.25C1.6 4.2 .7 2.9 .15 1.3Z";
const ARTEN = {
  pfauenauge: [[H, "#8a5346"], ["M.15 0C1.4-.1 3-.05 3.7 .6C3.9 1.7 3.5 2.6 2.7 3.2C1.5 3 .7 2.2 .15 1.3Z", "#b9503a"], [ku(3.05, 1.55, 1.02, .95), "#ecd9b4"], [ku(3.05, 1.55, .78, .72), "#35303a"], [ku(3.1, 1.5, .42, .4), "#7fa6cf"],
    [V, "#8a5346"], ["M.15-.9C1-2.5 2.8-3.95 4.8-3.85C5-3 4.7-2.5 4.8-1.9C4.7-1 4.5-.4 3.8-.05C2.6 .2 1.2 .2 .15 .1Z", "#c65a3c"], ["M1.5-2.7Q2.1-3.3 2.8-3.7L3.1-2.6L2.2-2.3ZM3.2-3.8L3.9-3.9L3.7-3.1Z", "#35303a"], ["M2.8-3.7L3.2-3.8L3.5-2.9L3.1-2.6Z", "#ecd08a"], [ku(4.25, -2.75, .85, .9), "#ecd08a"], [ku(4.2, -2.7, .58, .62), "#7c3f4a"], [ku(4.45, -2.75, .28, .4), "#8fb2d4"]],
  zitronenfalter: [["M.15 0C1.4-.1 3.2 0 4 .6L4.6 2.1L3.5 2.8C3.1 3.5 2.6 3.8 2.2 3.8C1.3 3.6 .6 2.6 .15 1.3Z", "#dfc956"], ["M.15 0C1.4-.1 2.8 0 3.5 .5C3.7 1.5 3.3 2.3 2.6 2.8C1.5 2.6 .7 2 .15 1.1Z", "#ecd970"], ["M.15-.9C1-2.6 2.9-4.4 5.7-4.5C5-3.2 5.2-2.2 4.9-1C4.7-.4 4.5 0 4.1 .25C2.7 .55 1.2 .4 .15 .25Z", "#f0dd72"], ["M.15-.9C1-2.6 2.9-4.4 5.7-4.5C3.8-3.7 2.1-2.4 .9-.4L.15 .1Z", "#f9eda4"], [ku(2.9, -1.7, .32) + ku(2.3, 1.5, .28), "#dd8a3c"]],
  admiral: [[H, "#3f3535"], ["M1.7 3.7C2.7 3.5 3.7 2.7 4.05 1.3L4.35 1.8C4.4 2.5 4.1 3 3.7 3.3C3.3 3.5 3.2 4.1 2.7 4.25C2.3 4.2 2 4 1.7 3.7Z", "#d4583a"], ["M2.3 3.95L2.7 3.7L2.8 4ZM3.1 3.45L3.5 3.1L3.4 3.5ZM3.9 2.6L4.1 2.1L4.15 2.5Z", "#3f3535"], [V, "#3f3535"], ["M.15-.9C.9-2.3 2.1-3.4 3.1-3.8C2-2.8 1.3-1.5 1.1 .35L.15 .25Z", "#5f4b43"], ["M1.7-2.95Q3.2-2.2 4-.2L3.3 .1Q2.7-1.4 1.2-2.3Z", "#d4583a"], ["M3-3.5L3.7-3.75L3.65-2.7L3.1-2.8Z" + ku(4.3, -3.4, .25) + ku(4.55, -2.6, .22) + ku(4.5, -1.9, .18), "#f6efe2"]],
  blaeuling: [[H, "#f4f1ec"], ["M.15 0C1.4-.1 3-.05 3.8 .7C4.2 1.7 3.9 2.5 3.3 3C2.9 3.3 2.7 3.7 2.4 3.8C1.5 3.7 .7 2.7 .15 1.3Z", "#6d84b6"], ["M.15 0C1.4-.1 2.8 0 3.5 .7C3.8 1.6 3.5 2.3 2.9 2.8C2 3.2 .9 2.4 .15 1.3Z", "#8ba6d6"], [V, "#f4f1ec"], ["M.15-.9C1-2.5 2.9-4.1 4.85-3.85C5.2-3.5 4.7-2.9 4.85-2.2C5-1.3 4.7-.5 3.9-.05C2.6 .3 1.2 .3 .15 .15Z", "#6d84b6"], ["M.15-.8C1-2.3 2.8-3.8 4.5-3.6C4.7-3 4.4-2.7 4.5-2.1C4.6-1.3 4.3-.7 3.7-.3C2.5 .05 1.2 .1 .15 .05Z", "#96b1de"], ["M.15-.8C1-2.3 2.8-3.8 4.5-3.6C3-3.1 1.6-1.8 .7-.3L.15 .05Z", "#b4c9ea"]],
};
const FALTER = (art, v = 0) => `<g class="f-schmetterlinge-schlag" style="animation-delay:${f(v)}s">` + ARTEN[art].map(([d, c]) => F(pfad(d, 1, 6, 4.9) + pfad(d, -1, 6, 4.9), c)).join("") + L("M6 3.3Q6.1 2 7.3 .9M6 3.3Q5.9 2 4.7 .9", "#4a413d", .17) + F(kreis(7.35, .85, .2) + kreis(4.65, .85, .2) + kreis(6, 3.45, .45) + "M5.5 4L5.6 5.4Q5.6 7.5 6 8.1Q6.4 7.5 6.4 5.4L6.5 4Q6 3.6 5.5 4Z", "#4a413d") + F("M5.65 4.2Q6 4 6.35 4.2L6.25 5.3H5.75Z", "#7b6a5d") + `</g>`;
const FALTER_VORN = [[-24, 40, "pfauenauge", 1], [108, 43, "zitronenfalter", .95], [127, 35, "blaeuling", .8], [-4, 47, "admiral", 1]];

export default {
  heissluftballon: { wo: "himmel", teile: [himmel("heissluftballon", 108, -68, .2, "34vw", HEISSLUFT, "0 0 30 44")], kalender: { o: "himmel", m: `<svg viewBox="0 0 30 44">${HEISSLUFT}</svg>` },
    // Der Brenner faucht alle neun Sekunden zweimal kurz, dabei leuchtet die Hülle von innen
    css: `.f-heissluftballon-feuer{transform-box:fill-box;transform-origin:50% 100%;animation:f-flamme-ballon 9s linear infinite}.f-heissluftballon-glut{animation:f-flamme-glut 9s ease-in-out infinite}
@keyframes f-flamme-ballon{0%,41%,61%,66%,74%,100%{transform:scale(.5,.1);opacity:0}43%{transform:scale(1,1);opacity:1}46%{transform:scale(.9,.82);opacity:1}49%{transform:scale(1.05,1.1);opacity:1}52%{transform:scale(.92,.88);opacity:1}55%{transform:scale(1,1.06);opacity:1}58%{transform:scale(.9,.8);opacity:1}68%{transform:scale(1,1);opacity:1}71%{transform:scale(.9,.8);opacity:1}}
@keyframes f-flamme-glut{0%,40%,78%,100%{opacity:0}46%,57%{opacity:1}64%{opacity:.35}69%{opacity:.8}}` },
  regenbogen: { wo: "himmel", teile: [`<div class="f f-regenbogen"><svg viewBox="0 0 200 100">${REGENBOGEN()}</svg></div>`],
    // im Kalender ein Ausschnitt: das unsichtbare Rechteck gibt den Rahmen vor
    kalender: { o: "himmel", m: `<svg viewBox="0 0 200 100"><rect x="12" y="17" width="74" height="54" fill-opacity="0"/><g class="k-ohne">${REGENBOGEN(1.9)}</g></svg>` },
    css: `.f-regenbogen{opacity:calc(1 - var(--ip,0) * 2.4)}
.f-regenbogen svg{animation:f-bogen 2.6s ease 1.6s both,f-regenbogen-atem 11s ease-in-out 4.2s infinite alternate}@keyframes f-regenbogen-atem{from{opacity:1}to{opacity:.72}}
.f-regenbogen-rutsch{transform-box:view-box;transform-origin:100px 100px;animation:f-regenbogen-rutsch 26s linear infinite}@keyframes f-regenbogen-rutsch{0%,7%{transform:rotate(-24deg);opacity:0;animation-timing-function:cubic-bezier(.5,.1,.8,.75)}10%,31%{opacity:1}33%,100%{transform:rotate(-91deg);opacity:0}}` },
  drachen: { wo: "himmel", teile: [himmel("drachen", -24, -66, .16, "-30vw", DRACHEN, "0 0 30 52")], kalender: { o: "himmel", m: `<svg viewBox="0 0 30 54" style="overflow:visible">${DRACHEN}</svg>` },
    css: `.f-drachen-schweif{animation:f-drachen-schweif 2.3s ease-in-out -.6s infinite alternate}@keyframes f-drachen-schweif{from{transform:rotate(11deg)}to{transform:rotate(-9deg)}}` },
  luftballons: { wo: "himmel", teile: [himmel("luftballons", 106, -62, .22, "32vw", LUFTBALLONS, "0 0 43 57")], kalender: { o: "himmel", m: `<svg viewBox="0 0 43 57">${LUFTBALLONS}</svg>` },
    css: `.f-luftballons-los{animation:f-luftballons-los 16s ease-in infinite}@keyframes f-luftballons-los{0%{transform:translate(-9px,9px);opacity:1}18%{transform:translate(-4px,4px);opacity:1}45%{transform:translate(3px,-7px);opacity:1}70%{transform:translate(7px,-26px);opacity:1}86%{transform:translate(12px,-46px);opacity:0}87%{transform:translate(-9px,9px);opacity:0}100%{transform:translate(-9px,9px);opacity:1}}
.f-luftballons-karte{animation:f-luftballons-karte 2.9s ease-in-out infinite alternate}@keyframes f-luftballons-karte{from{transform:rotate(-9deg)}to{transform:rotate(7deg)}}` },
  // Sie schaukeln herab wie Papier: an jedem Umkehrpunkt ein kurzes Zögern, dann gleiten sie zur anderen Seite. Immer sind mehrere unterwegs
  herzen: { wo: "himmel", teile: [[-30, -24, .115, 1, "#c9515b", 0, [1, -.05, .7, -.2], 13, -.5], [-8, -56, .08, 1, "#dd9c9b", 1, [.96, -.08, .8, -.12], 11.5, -3.2], [104, -46, .1035, 0, "zeitung", 2, [1, -.04, .74, -.2], 14, -12.4], [122, -12, .08, 0, "#a8434f", 1, [.92, -.1, .62, -.22], 12, -7], [58, -72, .07, 1, "karo", 0, [.98, -.06, .72, -.18], 12.5, -9]].map(([l, t, g, rechts, art, schnitt, lage, d, v], i) =>
    himmel("herzen", l, t, g, (l < 50 ? "-" : "") + "24vw", HERZ(i, art, schnitt, rechts, lage, `animation-duration:${d}s;animation-delay:${v}s`), "0 0 12 11")),
    css: `.f-herzen-flug{transform-box:view-box;transform-origin:6px 5px;animation:f-herzen-flug 13s ease-in-out infinite}
@keyframes f-herzen-flug{0%{transform:translate(-2px,-10px) rotate(-12deg);opacity:0}9%{opacity:1}18%{transform:translate(3.4px,-6.4px) rotate(17deg)}37%{transform:translate(-3.2px,-2.4px) rotate(-19deg)}56%{transform:translate(3.6px,1.8px) rotate(14deg)}75%{transform:translate(-2.8px,5.8px) rotate(-17deg)}90%{opacity:1}100%{transform:translate(2px,10px) rotate(10deg);opacity:0}}
.f-herzen-a,.f-herzen-b{transform-box:view-box;transform-origin:6px 6px;animation:f-herzen-a 2.4s ease-in-out infinite alternate}.f-herzen-b{animation-name:f-herzen-b}
@keyframes f-herzen-a{from{transform:skewY(0deg) scale(1,1)}to{transform:skewY(-5deg) scale(.9,1)}}@keyframes f-herzen-b{from{transform:skewY(0deg) scale(1,1)}to{transform:skewY(7deg) scale(.72,1)}}` },
  papierflieger: { wo: "himmel", teile: [
    `<div class="f f-h f-papierflieger" style="--l:-46%;--t:-18%;--tb:-8%;--g:.15;--fx:0vw"><svg viewBox="0 0 24 12">${FLIEGER()}</svg></div>`,
    `<div class="f f-h f-papierflieger p2" style="--l:-70%;--t:-46%;--tb:-20%;--g:.1;--fx:0vw"><svg viewBox="0 0 24 12">${FLIEGER(1)}</svg></div>`], kalender: { o: "himmel", m: `<svg viewBox="0 0 24 12">${FLIEGER()}</svg>` } },
  flugzeug: { wo: "himmel", teile: [`<div class="f f-h f-flugzeug" style="--l:-20%;--t:-66%;--lb:-90%;--tb:-30%;--g:.66;--fx:0vw"><svg viewBox="0 0 80 13">${FLUGZEUG}</svg></div>`], kalender: { o: "himmel", m: `<svg viewBox="0 0 80 13">${FLUGZEUG}</svg>` },
    css: `.f-flugzeug-blitz{transform-box:fill-box;transform-origin:50% 50%;animation:f-flugzeug-blitz 13s ease-in-out infinite}@keyframes f-flugzeug-blitz{0%,20%,31%,100%{transform:scale(.2,.2);opacity:0}24%{transform:scale(1,1);opacity:1}26%{transform:scale(.8,.8);opacity:.8}}` },
  schmetterlinge: { wo: "vorn", teile: FALTER_VORN
    .map(([l, t, art, g], i) => `<div class="f f-h f-schmetterlinge" style="--l:${l}%;--t:${t}%;--g:${f(.075 * g)};--fx:${l < 50 ? "-" : ""}30vw"><svg viewBox="0 0 12 10" class="f-gaukel" style="animation-delay:${-i * 1.7}s">${FALTER(art, -i * .7)}</svg></div>`),
    // ein paar Flügelschläge, dann gleiten sie ein Stück mit offenen Flügeln
    css: `.f-schmetterlinge-schlag{transform-box:view-box;transform-origin:6px 5px;animation:f-schmetterlinge-schlag 2.8s ease-in-out infinite}@keyframes f-schmetterlinge-schlag{0%,16%,32%,48%,64%,100%{transform:scale(1,1)}8%,24%,40%,56%{transform:scale(.24,1)}82%{transform:scale(.86,1)}}`,
    kalender: { o: "himmel", m: `<svg viewBox="0 0 36 24">${[[1, 11], [13.5, .5], [24, 12]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${[-14, 10, -6][i]} 6 5)${i === 2 ? " scale(.85)" : ""}">${FALTER(FALTER_VORN[i][2], -2.7 - i * .1)}</g>`).join("")}</svg>` } },
};
