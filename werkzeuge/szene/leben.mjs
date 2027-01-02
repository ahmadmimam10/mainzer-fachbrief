// Leise Bewegung in der Stadt. Liegt als kleine Zeichnung über dem ruhenden Bild der Lage „stadt“ (intro-einbauen.mjs).
// data-haus nennt das Gebäude, an dem ein Teil hängt: In den Tagesansichten wandert es mit ihm mit oder fehlt (ORTE in sichten.mjs).
// Bewegt wird nur mit transform und opacity, je Element eine Bewegung – das macht die Grafikkarte allein. Sparsam bleiben: höchstens rund ein Dutzend Teile.
import { MASTEN } from "./holzturm.mjs";
import { HAHN } from "./quintin.mjs";
const f = n => +n.toFixed(2);

// 1. Die vergoldeten Kreuze und Hähne blitzen nacheinander in der Morgensonne auf (nur bei Sonne)
const GOLD = [["christus", 550, 25.3], ["quintin", 702.5, 27.1], ["peter", 465.1, 24.5], ["peter", 477, 24.5], ["stephan", 810.5, 19.6]];          // St. Peter hat zwei Türme
const stern = (x, y, r) => { const k = r * .08; return `M${f(x)} ${f(y - r)}Q${f(x + k)} ${f(y - k)} ${f(x + r)} ${f(y)}Q${f(x + k)} ${f(y + k)} ${f(x)} ${f(y + r)}Q${f(x - k)} ${f(y + k)} ${f(x - r)} ${f(y)}Q${f(x - k)} ${f(y - k)} ${f(x)} ${f(y - r)}Z`; };
const funkeln = GOLD.map(([haus, x, y], i) => `<g data-haus="${haus}"><path class="l-funkel" style="--v:${f(3.6 + i * 2.7)}s" d="${stern(x, y, 1.5)}"/></g>`).join("");

// 2. Drei Stadtflaggen vor dem Rathaus: Rot mit den beiden weißen Rädern, schräg durch ein Kreuz verbunden, quer im Wind. (Lange rote Hängebanner
//    wären falsch: Die wecken an einem Amtsgebäude eine andere Erinnerung.) Der Mast ist die linke Kante.
const rad = (x, y, r) => { const s = r * .87, h = r * .5; return `M${f(x - r)} ${y}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0M${x} ${f(y - r)}V${f(y + r)}M${f(x - s)} ${f(y - h)}L${f(x + s)} ${f(y + h)}M${f(x - s)} ${f(y + h)}L${f(x + s)} ${f(y - h)}`; };
const TUCH = `<path fill="#d25a54" d="M0 0C.5-.3 1-.26 1.55.02S2.65.3 3.15-.04L3.1 2.06C2.6 2.4 2.1 2.3 1.55 2.08S.5 1.8 0 2.1Z"/><path fill="#bd4643" d="M1.25-.13C1.35-.09 1.45-.03 1.55.02 1.85.17 2.2.28 2.5.24L2.45 2.35C2.1 2.34 1.8 2.18 1.55 2.08 1.42 2.03 1.3 1.98 1.18 1.95Z"/><path fill="#e17a72" d="M0 0C.18-.11.36-.17.54-.2L.5 1.9C.32 1.93.16 2 0 2.1Z"/>`
  + `<path fill="none" stroke="#fdf4ee" stroke-width=".12" d="${rad(1, .68, .4)}${rad(2.08, 1.5, .4)}M1.33.93L1.75 1.25M1.45 1.24L1.63.94"/>`;
const fahnen = MASTEN.map((x, i) => `<g transform="translate(${f(x + .08)} 43.95)"><g class="l-fahne" style="--v:${f(-i * 1.1)}s">${TUCH}</g></g>`).join("");

// 3. Der kleine Hahn auf St. Quintin steht still; das Fundstück „Wetterhahn“ blendet ihn aus (.l-hahn) und setzt sich an seine Stelle
export const LEBEN = `<svg class="i-leben" viewBox="0 0 1280 60"><g data-haus="quintin"><g class="l-hahn">${HAHN()}</g></g><g data-haus="rathaus">${fahnen}</g>${funkeln}</svg>`;
export const LEBEN_CSS = `
.l-funkel{fill:#fff8dc;transform-box:fill-box;transform-origin:50% 50%;opacity:0;animation:l-funkel 13.5s ease-in-out var(--v) infinite}
.intro:not([data-wetter="sonne"]) .l-funkel{display:none}
@keyframes l-funkel{0%{opacity:0;transform:scale(.2) rotate(0deg)}3.5%{opacity:1;transform:scale(1) rotate(20deg)}5%{opacity:.75;transform:scale(.8) rotate(26deg)}9%,100%{opacity:0;transform:scale(.2) rotate(45deg)}}
.l-fahne{transform-box:view-box;transform-origin:0 0;animation:l-fahne 2.7s ease-in-out var(--v) infinite alternate}
@keyframes l-fahne{0%{transform:skewY(5deg) scaleX(.93)}38%{transform:skewY(-2deg) scaleX(1)}70%{transform:skewY(2deg) scaleX(.96)}100%{transform:skewY(-5deg) scaleX(.9)}}`;
