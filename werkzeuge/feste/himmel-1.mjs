// Festmotive. Je Motiv: wo (himmel | vorn | stadt | ufer | wasser | buehne), teile (fertige Elemente mit class="f f-<name>"), css (eigene Regeln,
// Klassen beginnen mit f-<name>), kalender (o = Hintergrund im Fundstück-Kalender, m = Bild ohne die Hüllen f / f-h; k-ohne = zählt beim Einpassen nicht).
import { f, kreis, himmel } from "./teile.mjs";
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

// ---- Regenbogen ---- Farben gehen ineinander über, die Füße lösen sich im Dunst auf; außen der blasse Nebenbogen mit umgekehrten Farben
const REGENBOGEN = (() => {
  const stufen = (a, b, farben, o) => farben.map((c, i) => { const n = farben.length - 1, t = i / n; return `<stop offset="${f((a + (b - a) * t) / 100)}" stop-color="${c}" stop-opacity="${f(i === 0 || i === n ? 0 : o)}"/>`; }).join("");
  const farben = ["#c3b2e2", "#b6a4dc", "#93b4e0", "#a5d3a4", "#efe08a", "#f2bd80", "#e98f8c", "#eda9a2"];
  const ring = (a, b, w) => { const p = (r, g) => `${f(100 + r * Math.cos(g * Math.PI / 180))} ${f(100 - r * Math.sin(g * Math.PI / 180))}`; return `M${p(b, 180 - w)}A${b} ${b} 0 0 1 ${p(b, w)}L${p(a, w)}A${a} ${a} 0 0 0 ${p(a, 180 - w)}Z`; };
  const schichten = (a, b, id, o) => [1, 3, 5, 7.5, 10, 13, 16, 19.5, 23, 27, 32].map((w, i) => `<path fill="url(#${id})" opacity="${f(o * Math.min(1, .25 + i * .2))}" d="${ring(a, b, w)}"/>`).join("");
  return `<defs><radialGradient id="f-rb" gradientUnits="userSpaceOnUse" cx="100" cy="100" r="100">${stufen(65, 83, farben, 1)}</radialGradient><radialGradient id="f-rn" gradientUnits="userSpaceOnUse" cx="100" cy="100" r="100">${stufen(90, 99.5, [...farben].reverse(), .5)}</radialGradient><radialGradient id="f-rh" gradientUnits="userSpaceOnUse" cx="100" cy="100" r="68"><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity=".5"/></radialGradient></defs>`
    + [4, 12, 20, 29, 39].map(w => F(ring(26, 68, w), "url(#f-rh)", `opacity=".24"`)).join("") + schichten(64, 84, "f-rb", .22) + schichten(89, 99.8, "f-rn", .09);
})();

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

// ---- Herzen ---- aus Papier geschnitten und in der Mitte gefaltet; sie schlagen mit den Hälften wie Falter
const herz = (c, v) => { const h = k => `M6 1.9C${f(6 - 1.3 * k)} .6 ${f(6 - 2.4 * k)} 0 ${f(6 - 3.3 * k)} .1C${f(6 - 5 * k)} .3 ${f(6 - 6 * k)} 1.6 ${f(6 - 6 * k)} 3.2C${f(6 - 6 * k)} 5.6 ${f(6 - 3.2 * k)} 7.6 6 10.6Z`;
  const teil = (k, c1, c2, kl) => dreht(kl, 6, 6, F(h(k), c1) + F(`M6 1.9V10.6C${f(6 - 1 * k)} 9.5 ${f(6 - 1.9 * k)} 8.5 ${f(6 - 2.7 * k)} 7.6C${f(6 - 1.1 * k)} 6 ${f(6 - .5 * k)} 4 6 1.9Z`, c2), `animation-delay:${v}s`); return teil(-.94, imSchatten(c, .13), imSchatten(c, .24), "f-herzen-re") + teil(1, c, imSchatten(c, .07), "f-herzen-li"); };

// ---- Papierflieger ---- gefaltet aus einer Seite des Boniblatts. Titelzeile, rote Sonne und Spalten liegen schräg auf dem Flügel
const FLIEGER = zwei => F("M23.7 2.7L5.8 4.7L8.2 11.5Z", "#bcc0ca") + F("M23.7 2.7L8.2 11.5L7.2 8.7Z", "#a3a8b4") + F("M23.7 2.7L4 .3L5.8 4.7Z", "#dddfe4") + F("M23.7 2.7L5.8 4.7L.3 10.6Z", "#fffefb") + F("M23.7 2.7L.3 10.6L1.1 9.74Z", "#dcdadb")
  + L("M7.2 1.6L13.8 2.15M7.5 2.8L12.4 2.72", "#b4b3b8", .3)
  + (zwei ? F("M6.1 5.2L10.8 4.6L7.9 6.7L4.1 7.4Z", "#8fa7b3") + L("M12.3 4.7L17 3.95M10.9 5.7L15 4.9M3.6 8.5L11.5 6.7", "#b0aba8", .3)
    : F("M6 5.15L15.2 3.95L13.8 4.6L5 6.2Z", "#37332f") + F("M2.7 8.8Q4.6 6.5 7.3 6.85Q8.4 7 8.7 7.25Z", ROT) + L("M9.9 6.5L15 5.3", "#b0aba8", .32));

// ---- Flugzeug ---- Reiseflug: zwei Streifen hinter den Triebwerken, die nach hinten breiter, flockiger und blasser werden
const FLUGZEUG = `<defs><linearGradient id="f-streif" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity=".95"/></linearGradient></defs>`
  + `<path fill="url(#f-streif)" opacity=".6" d="M64 5.7C54 5.4 48 4.7 40 4.5Q36 3.7 33 4.2Q29 3 25.5 3.7Q21 2.4 17 3.2Q12 1.9 8 2.7Q3 1.8 0 2.4V9.7Q4 10.3 8 9.4Q13 10 17 9Q22 9.5 26 8.4Q30 8.8 34 7.8Q39 7.7 43 7.3C50 7 56 6.5 64 6.2Z"/><path fill="url(#f-streif)" d="M65.6 5.05C52 4.8 36 4.8 14 4.1Q7 4.6 0 4.3V5.5Q20 5.9 40 5.5Q54 5.3 65.6 5.3ZM68.4 7.35C52 7.1 34 7.2 18 7.5Q8 7.1 0 7.7V8.7Q16 8.7 34 8Q50 7.6 68.4 7.65Z"/>`
  + F("M71.3 5L67.9 2.7H67L68.7 5Z", "#a9b2bc") + F("M69 4.2H70.4Q70.7 4.5 70.4 4.8H69Z", "#8b96a2")
  // Rumpf, Bauch im Schatten, Leitwerk mit halber Sonne
  + F("M61.6 4.9Q63.5 4.5 66 4.5H75.8Q77.9 4.5 78.9 5.35Q79.7 6 79 6.45Q77.9 7 75.5 7H67.5Q64 6.3 61.6 5.25Z", "#f7f6f3") + F("M61.8 5.3Q66 6.2 79.3 5.98Q79.3 6.3 79 6.45Q77.9 7 75.5 7H67.5Q64 6.3 61.8 5.3Z", "#c3c9d1")
  + F("M63.3 4.7L60.9 1.3H62.8L66.9 4.5Z", "#c9333f") + F("M63.3 4.7L60.9 1.3H61.6L64.6 4.6Z", "#9f2836") + F("M62.7 3.3A.62 .62 0 0 1 63.9 3.3Z", "#fdfcf9") + F("M63.6 5L60.5 5.9V6.1H61.6L65.4 5.35Z", "#dfe3e8")
  + F("M76.9 4.95H78.1L78.7 5.45L76.9 5.55Z", "#566271") + F(Array.from({ length: 15 }, (_, i) => `M${f(66.4 + i * .68)} 5.2h.34v.42h-.34Z`).join(""), "#7f8d9c")
  // Triebwerk und naher Flügel, schräg nach hinten unten
  + F("M69.2 7.1H71.3Q71.8 7.5 71.3 7.9H69.2Q68.5 7.7 68.3 7.5Q68.5 7.3 69.2 7.1Z", "#98a3ae") + F("M71.1 7.1H71.3Q71.8 7.5 71.3 7.9H71.1Z", "#566271") + F("M73.4 6.3L66.3 9.5L64.9 9.7V9.2L68.9 6.3Z", "#e6e9ec") + F("M70 6.3L65.6 9.6L64.9 9.7V9.2L68.9 6.3Z", "#aeb7c1") + F("M66.3 9.5L64.9 9.7L63.7 8.3H64.3Z", "#c9333f")
  // einmal blitzt die Sonne auf den Fenstern
  + `<g class="f-flugzeug-blitz">` + F("M73.9 2.2L74.25 5.05L77.1 5.4L74.25 5.75L73.9 8.6L73.55 5.75L70.7 5.4L73.55 5.05Z", "#ffd976") + F(kreis(73.9, 5.4, .62), "#fffdf5") + `</g>`;
const streifen = FLUGZEUG.replace(/<path fill="url\(#f-streif\)"/g, '<path class="k-ohne" fill="url(#f-streif)"');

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
  regenbogen: { wo: "himmel", teile: [`<div class="f f-regenbogen"><svg viewBox="0 0 200 100">${REGENBOGEN}</svg></div>`], kalender: { o: "himmel", m: `<svg viewBox="0 0 200 100"><g opacity=".8">${REGENBOGEN}</g></svg>` } },
  drachen: { wo: "himmel", teile: [himmel("drachen", -24, -66, .16, "-30vw", DRACHEN, "0 0 30 52")], kalender: { o: "himmel", m: `<svg viewBox="0 0 30 54">${DRACHEN}</svg>` },
    css: `.f-drachen-schweif{animation:f-drachen-schweif 2.3s ease-in-out -.6s infinite alternate}@keyframes f-drachen-schweif{from{transform:rotate(11deg)}to{transform:rotate(-9deg)}}` },
  luftballons: { wo: "himmel", teile: [himmel("luftballons", 106, -62, .22, "32vw", LUFTBALLONS, "0 0 43 57")], kalender: { o: "himmel", m: `<svg viewBox="0 0 43 57">${LUFTBALLONS}</svg>` },
    css: `.f-luftballons-los{animation:f-luftballons-los 16s ease-in infinite}@keyframes f-luftballons-los{0%{transform:translate(-9px,9px);opacity:1}18%{transform:translate(-4px,4px);opacity:1}45%{transform:translate(3px,-7px);opacity:1}70%{transform:translate(7px,-26px);opacity:1}86%{transform:translate(12px,-46px);opacity:0}87%{transform:translate(-9px,9px);opacity:0}100%{transform:translate(-9px,9px);opacity:1}}
.f-luftballons-karte{animation:f-luftballons-karte 2.9s ease-in-out infinite alternate}@keyframes f-luftballons-karte{from{transform:rotate(-9deg)}to{transform:rotate(7deg)}}` },
  herzen: { wo: "himmel", teile: [[-30, -22, .1, 0, "#d4475a"], [-8, -56, .07, 1.4, "#eeb0b6"], [104, -44, .09, .7, "#d4475a"], [122, -10, .07, 2.1, "#eeb0b6"], [58, -72, .06, 2.8, "#f3ddd3"]].map(([l, t, g, v, c]) =>
    himmel("herzen", l, t, g, (l < 50 ? "-" : "") + "24vw", `<g class="f-steig" style="animation-delay:${v}s">${herz(c, f(-v * .8))}</g>`, "0 0 12 11")),
    css: `.f-herzen-li{animation:f-herzen-li 2.6s ease-in-out infinite}.f-herzen-re{animation:f-herzen-re 2.6s ease-in-out infinite}
@keyframes f-herzen-li{0%,36%,100%{transform:skewY(0deg) scale(1,1)}50%{transform:skewY(14deg) scale(.62,1)}62%{transform:skewY(-5deg) scale(1,1)}76%{transform:skewY(12deg) scale(.68,1)}88%{transform:skewY(-3deg) scale(1,1)}}
@keyframes f-herzen-re{0%,36%,100%{transform:skewY(0deg) scale(1,1)}50%{transform:skewY(-14deg) scale(.62,1)}62%{transform:skewY(5deg) scale(1,1)}76%{transform:skewY(-12deg) scale(.68,1)}88%{transform:skewY(3deg) scale(1,1)}}` },
  papierflieger: { wo: "himmel", teile: [
    `<div class="f f-h f-papierflieger" style="--l:-46%;--t:-18%;--tb:-8%;--g:.15;--fx:0vw"><svg viewBox="0 0 24 12">${FLIEGER()}</svg></div>`,
    `<div class="f f-h f-papierflieger p2" style="--l:-70%;--t:-46%;--tb:-20%;--g:.1;--fx:0vw"><svg viewBox="0 0 24 12">${FLIEGER(1)}</svg></div>`], kalender: { o: "himmel", m: `<svg viewBox="0 0 24 12">${FLIEGER()}</svg>` } },
  flugzeug: { wo: "himmel", teile: [`<div class="f f-h f-flugzeug" style="--l:-20%;--t:-66%;--lb:-90%;--tb:-30%;--g:.62;--fx:0vw"><svg viewBox="0 0 80 11">${FLUGZEUG}</svg></div>`], kalender: { o: "himmel", m: `<svg viewBox="0 0 80 11">${streifen}</svg>` },
    css: `.f-flugzeug-blitz{transform-box:fill-box;transform-origin:50% 50%;animation:f-flugzeug-blitz 15s ease-in-out infinite}@keyframes f-flugzeug-blitz{0%,29%,39%,100%{transform:translate(-5px,0) scale(.2,.2);opacity:0}33%{transform:translate(-1px,0) scale(1,1);opacity:1}35%{transform:translate(1px,0) scale(.8,.8);opacity:.8}}` },
  schmetterlinge: { wo: "vorn", teile: FALTER_VORN
    .map(([l, t, art, g], i) => `<div class="f f-h f-schmetterlinge" style="--l:${l}%;--t:${t}%;--g:${f(.075 * g)};--fx:${l < 50 ? "-" : ""}30vw"><svg viewBox="0 0 12 10" class="f-gaukel" style="animation-delay:${-i * 1.7}s">${FALTER(art, -i * .7)}</svg></div>`),
    // ein paar Flügelschläge, dann gleiten sie ein Stück mit offenen Flügeln
    css: `.f-schmetterlinge-schlag{transform-box:view-box;transform-origin:6px 5px;animation:f-schmetterlinge-schlag 2.8s ease-in-out infinite}@keyframes f-schmetterlinge-schlag{0%,16%,32%,48%,64%,100%{transform:scale(1,1)}8%,24%,40%,56%{transform:scale(.24,1)}82%{transform:scale(.86,1)}}`,
    kalender: { o: "himmel", m: `<svg viewBox="0 0 36 24">${[[1, 11], [13.5, .5], [24, 12]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${[-14, 10, -6][i]} 6 5)${i === 2 ? " scale(.85)" : ""}">${FALTER(FALTER_VORN[i][2], -2.7 - i * .1)}</g>`).join("")}</svg>` } },
};
