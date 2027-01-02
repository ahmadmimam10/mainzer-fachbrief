// Leise Bewegung in der Stadt. Liegt als kleine Zeichnung über dem ruhenden Bild der Lage „stadt“ (intro-einbauen.mjs).
// Bewegt wird nur mit transform und opacity, je Element eine Bewegung – das macht die Grafikkarte allein. Sparsam bleiben: höchstens rund ein Dutzend Teile.
import { MASTEN } from "./holzturm.mjs";
const f = n => +n.toFixed(2);

// 1. Die vergoldeten Kreuze und Hähne blitzen nacheinander in der Morgensonne auf (nur bei Sonne)
const GOLD = [[550, 25.3], [702.5, 27.1], [465.1, 24.5], [477, 24.5], [810.5, 19.6]];          // Christuskirche, St. Quintin, St. Peter (zwei Türme), St. Stephan
const stern = (x, y, r) => { const k = r * .08; return `M${f(x)} ${f(y - r)}Q${f(x + k)} ${f(y - k)} ${f(x + r)} ${f(y)}Q${f(x + k)} ${f(y + k)} ${f(x)} ${f(y + r)}Q${f(x - k)} ${f(y + k)} ${f(x - r)} ${f(y)}Q${f(x - k)} ${f(y - k)} ${f(x)} ${f(y - r)}Z`; };
const funkeln = GOLD.map(([x, y], i) => `<path class="l-funkel" style="--v:${f(3.6 + i * 2.7)}s" d="${stern(x, y, 1.5)}"/>`).join("");

// 2. Drei Stadtfahnen vor dem Rathaus: Rot-Weiß geteilt, darauf klein das Wappen mit den beiden Rädern. Der Mast ist die rechte Kante.
//    Bewusst kein ganz rotes Banner: Das weckt an einem Amtsgebäude die falsche Erinnerung.
const ring = (x, y, r) => `M${f(x - r)} ${y}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0`;
const TUCH = `<path fill="#d9736b" d="M-.1 0C-.45.08-.78.05-1.12.02L-1.08 6.01C-.76 5.94-.42 5.97-.1 6.08Z"/><path fill="#c65a55" d="M-.1 0C-.26.04-.42.06-.58.06L-.54 5.97C-.4 5.98-.25 6.02-.1 6.08Z"/>`
  + `<path fill="#fbf4ea" d="M-1.12.02C-1.48-.02-1.84 0-2.15.1L-2.1 6C-1.78 6.09-1.44 6.08-1.08 6.01Z"/><path fill="#e3dad6" d="M-1.7.01C-1.86.02-2.01.05-2.15.1L-2.1 6C-1.97 6.04-1.83 6.06-1.68 6.07Z"/>`
  + `<path fill="#fbf4ea" d="M-1.72 1.3H-.5V2.5Q-.52 3.12-1.11 3.42Q-1.7 3.12-1.72 2.5Z"/><path fill="#c8102e" d="M-1.6 1.42H-.62V2.48Q-.64 3-1.11 3.27Q-1.58 3-1.6 2.48Z"/><path fill="none" stroke="#fff" stroke-width=".09" d="${ring(-1.33, 1.82, .19)}${ring(-.89, 2.6, .19)}M-1.23 1.99L-.99 2.43"/>`;
const fahnen = MASTEN.map((x, i) => `<g transform="translate(${x} 44)"><g class="l-fahne" style="--v:${f(-i * 1.3)}s">${TUCH}</g></g>`).join("");

export const LEBEN = `<svg class="i-leben" viewBox="0 0 1280 60">${fahnen}${funkeln}</svg>`;
export const LEBEN_CSS = `
.l-funkel{fill:#fff8dc;transform-box:fill-box;transform-origin:50% 50%;opacity:0;animation:l-funkel 13.5s ease-in-out var(--v) infinite}
.intro:not([data-wetter="sonne"]) .l-funkel{display:none}
@keyframes l-funkel{0%{opacity:0;transform:scale(.2) rotate(0deg)}3.5%{opacity:1;transform:scale(1) rotate(20deg)}5%{opacity:.75;transform:scale(.8) rotate(26deg)}9%,100%{opacity:0;transform:scale(.2) rotate(45deg)}}
.l-fahne{transform-box:view-box;transform-origin:0 0;animation:l-fahne 3.9s ease-in-out var(--v) infinite alternate}
@keyframes l-fahne{0%{transform:skewY(1.5deg) scaleX(.9)}45%{transform:skewY(-3.5deg) scaleX(1)}100%{transform:skewY(-6deg) scaleX(.84)}}`;
