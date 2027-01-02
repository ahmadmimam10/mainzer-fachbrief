// Festmotiv Pfingsten: weiße Tauben statt der Möwen. Zwei kleine Schwärme kommen hinter dem Dom aus der Sonne hervor und steigen auf den Betrachter zu über die
// Stadt: links drei, die vorderste mit einem Ölzweig, rechts zwei. Die Bahnen steigen erst steil und dann flach, so bleiben sie hoch über allen Turmspitzen.
// Gezeichnet ist die Taube im Flug nach links, 1 Einheit ≈ 1 cm; rechts vom Dom ist sie gespiegelt. Weiß wirkt sie durch die kühlen Schatten: der ferne
// Flügel zeigt seine Unterseite, die Schwungfedern und der Bauch liegen im Schatten.
import { f } from "./teile.mjs";
import { K } from "./himmel-2.mjs";

const LICHT = "#fefdfa", HELL = "#e8ecf3", KUEHL = "#c6d1df", SCHATTEN = "#a3b3ca", TIEF = "#8094b2";
const P = (d, farbe) => `<path fill="${farbe}" d="${d}"/>`, S = (d, farbe, w) => `<path fill="none" stroke="${farbe}" stroke-width="${w}" stroke-linecap="round" d="${d}"/>`;
const o = p => `${f(p[0])} ${f(p[1])}`;
// Feder [Ansatz x, y, Spitze x, y, Breite, Bogen]: längs(t, q) = Stelle t auf der Feder, q zur Seite
const laengs = ([x0, y0, x1, y1, , k = 0]) => { const l = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l, uy = (y1 - y0) / l; return (t, q = 0) => { const h = q + k * 4 * t * (1 - t); return [x0 + ux * l * t - uy * h, y0 + uy * l * t + ux * h]; }; };
const feder = (F, am0 = .35) => { const p = laengs(F), b = F[4], q = (t, s) => o(p(t, s * b)); return `M${q(0, -am0)}C${q(.3, -.6)} ${q(.55, -.5)} ${q(.82, -.5)}C${q(.95, -.5)} ${q(1, -.25)} ${q(1, 0)}C${q(1, .25)} ${q(.95, .5)} ${q(.82, .5)}C${q(.55, .5)} ${q(.3, .6)} ${q(0, am0)}Z`; };
const spalt = (a, b, t0, w) => { const p = laengs(a.map((x, i) => (x + b[i]) / 2)); return `M${o(p(t0))}Q${o(p(.6, -w * .35))} ${o(p(.93, -w))}L${o(p(.93, w))}Q${o(p(.6, w * .35))} ${o(p(t0))}Z`; };
// Flügel: Schwungfedern, dunkle Spalten dazwischen, darüber zwei Reihen Deckfedern mit runden Läppchen. vorn = Vorderkante von der Schulter zum Handgelenk,
// hinten = zurück zur Schulter; reihen = wie weit jede Reihe auf die Federn reicht [an der Spitze, am Leib]
const fluegel = (F, [grund, schlitz, ...deck], vorn, hinten, reihen) => { const n = F.length - 1, mitte = F.slice(0, -1).map((a, i) => laengs(a.map((x, j) => (x + F[i + 1][j]) / 2))), wo = ([a, b], i) => a + (b - a) * i / (n - 1);
  return P(F.map(x => feder(x)).join(""), grund) + P(F.slice(0, -1).map((a, i) => spalt(a, F[i + 1], wo(reihen[0], i) * .8, .3)).join(""), schlitz)
    + reihen.map((r, j) => { let v = laengs(F[0])(wo(r, 0) - .05, -F[0][4] * .5); return P(vorn + "L" + o(v) + mitte.map((p, i) => { const z = p(wo(r, i)), g = f(Math.hypot(z[0] - v[0], z[1] - v[1]) * .56); v = z; return `A${g} ${g} 0 0 1 ${o(z)}`; }).join("") + hinten, deck[j]); }).join(""); };
const federn = (ansatz, spitzen, breit, bogen) => spitzen.split(" ").map((s, i) => [...ansatz.split(" ")[i].split(",").map(Number), ...s.split(",").map(Number), breit, bogen(i)]);
const NAH = fluegel(federn("18.4,12.4 18.9,12.6 19.3,13 19.7,13.7 20,14.7 20.2,15.9 20.3,17.3 20.4,18.8 20.5,20.4 20.7,22 21,23.6 21.4,25.2 22,26.8", "28,-8.4 31.2,-6.6 33.6,-3.6 35,0 35.8,3.7 36,7.3 35.5,10.7 35.2,13.9 34.8,16.8 34.2,19.5 33.3,22 32,24.3 30.2,26.4", 3.3, i => i < 6 ? -1.1 + i * .15 : -.3),
  [KUEHL, TIEF, HELL, LICHT], "M18 29.6C16.4 25 15.5 20 15.9 15.6C16.1 13 16.7 11.8 17.5 11.2", "L29 28.8C26.5 31 21.5 31.4 18 29.6Z", [[.36, .62], [.17, .44]]);
const FERN = fluegel(federn("9.9,13.2 10.3,13 10.8,13 11.4,13.2 12,13.7 12.6,14.5 13.2,15.6 13.8,17 14.4,18.5 15,20.1 15.8,21.9 16.8,23.7", "7.4,-6 10.3,-6.5 13.1,-5.6 15.5,-3.7 17.3,-1 18.7,2 19.9,5.2 20.9,8.4 21.7,11.6 22.3,14.8 22.7,18 22.8,21.2", 2.9, i => .5 - i * .05),
  [SCHATTEN, TIEF, KUEHL, HELL], "M17.5 29.4C13.4 25.4 10.6 20.6 9 16.2C8.3 14 8.4 12.6 8.9 11.8", "L22 27.5Z", [[.34, .56], [.14, .34]]);
const SCHWANZ = (F => P(F.map(x => feder(x, .55)).join(""), HELL) + P(F.slice(3).map(x => feder(x, .55)).join(""), KUEHL) + P(F.slice(0, -1).map((a, i) => spalt(a, F[i + 1], .28, .26)).join(""), TIEF))
  ([[33, 31.2, 47.6, 26.4, 3.1, .3], [33, 31.6, 49, 28.8, 3.2, .2], [33, 32, 49.6, 31.6, 3.3, 0], [33, 32.4, 49.4, 34.4, 3.3, -.1], [33, 32.8, 48.4, 37.1, 3.2, -.2], [33, 33.2, 46.6, 39.4, 3, -.3]]);
const LEIB = S("M27.5 36Q30 36.8 32.5 35.7M29 35.5Q31.3 36.2 33.7 35", "#c98a7c", .65)
  + P(K("10.5,24.8 11.5,23.1 13.4,22.4 15.6,23 17.6,24.9 21.5,26.6 27.5,28.4 33.6,30.3 37.8,31.4 37.8,33.1 33.8,34.2 28.6,36.2 22.8,37.4 17.4,36.8 13.9,34.2 12.2,31 11.8,29 10.7,27.4 10.3,26.1"), LICHT)
  + P(K("37.8,31.8! 37.8,33.1 33.8,34.2 28.6,36.2 22.8,37.4 17.4,36.8 13.9,34.2 12.2,31! 14.8,33 18.6,34.2 23.4,34.2 29,32.8 33.6,31.6"), KUEHL) + P(K("37.4,33! 33.8,34.2 28.6,36.2 22.8,37.4 17.4,36.8 15,35.3! 18.6,35.8 23.8,35.8 29.6,34.2"), SCHATTEN);
const KOPF = P("M10.8 25.4Q9.2 25.5 8.3 27Q8.1 27.6 8.7 27.5Q9.9 27.1 11 27.5Z", "#cf9a80") + P("M8.3 27Q8.1 27.6 8.7 27.5Q9.9 27.1 11 27.5L10.8 26.7Q9.5 26.5 8.3 27Z", "#a8745c") + P("M11.2 24.8Q10.1 24.9 9.7 25.65Q10.4 25.95 11.1 25.8Z", HELL)
  + P("M12 24.8a.6 .6 0 1 0 1.2 0a.6 .6 0 1 0-1.2 0Z", "#2c2a2e") + P("M12.25 24.6a.17 .17 0 1 0 .34 0a.17 .17 0 1 0-.34 0Z", "#fff");
const blatt = (x, y, w, l) => `<g transform="translate(${x} ${y}) rotate(${w})">${P(`M0 0Q${f(l * .35)} ${f(-l * .3)} ${l} 0Q${f(l * .4)} ${f(l * .1)} 0 0Z`, "#93a86d")}${P(`M0 0Q${f(l * .35)} ${f(l * .3)} ${l} 0Q${f(l * .4)} ${f(l * .1)} 0 0Z`, "#64804a")}</g>`;
const ZWEIG = S("M12.4 29Q9.5 27.3 7.4 28.2Q3.7 29.6 .7 34", "#6d6340", .5) + [[10.2, 27.9, 62, 4], [7.8, 28.1, -142, 3.8], [6.8, 28.5, 84, 4.4], [5.4, 29.3, -160, 4], [4.4, 30, 92, 4.3], [3.1, 31.2, -176, 3.8], [2.2, 32.2, 88, 3.8], [.7, 34, 124, 4.2]].map(a => blatt(...a)).join("") + P("M8.3 29.9a.95 1.2 0 1 0 1.9 0a.95 1.2 0 1 0-1.9 0Z", "#4c5a3a");

// Bahnen: Start hinter dem Dom (l, t in % der Logofläche), Ziel als Weg in vw/vh, g = größte Breite in Logobreiten, d = Umlauf, v = Vorlauf, r = Rastplatz ohne Bewegung
const BAHNEN = [
  { l: 24, t: 40, x: -48, y: -27, g: .33, d: 30, v: -3.4, fx: -40, r: .44, zweig: 1 }, { l: 25, t: 41, x: -48, y: -23, g: .29, d: 30, v: .2, fx: -32, r: .3 }, { l: 24, t: 40, x: -45, y: -20.5, g: .28, d: 30, v: 4, fx: -26, r: .18 },
  { l: 72, t: 30, x: 27, y: -33, g: .3, d: 27, v: -.9, fx: 34, r: .34 }, { l: 72, t: 31, x: 31, y: -29, g: .27, d: 27, v: 2.6, fx: 28, r: .2 },
];
// Die Teile stehen einmal in der ersten Taube, die anderen benutzen sie mit; jede schlägt für sich (--k)
const DEFS = `<defs><g id="f-tauben-f">${FERN}</g><g id="f-tauben-n">${NAH}</g><g id="f-tauben-l">${SCHWANZ}${LEIB}</g><g id="f-tauben-k">${KOPF}</g></defs>`, nimm = n => `<use href="#f-tauben-${n}"/>`;
const TAUBE = (zweig, mitDefs, takt = 0) => `<svg viewBox="0 -8 50 48">${mitDefs ? DEFS : ""}<g class="f-tauben-leib" style="--k:${takt}s"><g class="f-tauben-fern">${nimm("f")}</g>${nimm("l")}${zweig ? ZWEIG : ""}${nimm("k")}<g class="f-tauben-nah">${nimm("n")}</g></g></svg>`;
export default {
  tauben: { wo: "vorn", teile: BAHNEN.map((b, i) => `<div class="f f-tauben" style="left:${b.l}%;top:${b.t}%;--g:${b.g};--x:${b.x}vw;--y:${b.y}vh;--d:${b.d}s;--v:${b.v}s;--fx:${b.fx}vw;--r:${b.r}"><div class="f-tauben-y"><div class="f-tauben-x${b.x > 0 ? " f-tauben-re" : ""}">${TAUBE(b.zweig, !i, f(-1.3 * i))}</div></div></div>`),
    css: `.intro[data-fest~="tauben"] .i-vogel{display:none}
.f-tauben{position:absolute;width:0;height:0;translate:calc(var(--ie,0) * var(--fx)) calc(var(--ie,0) * -20vh);opacity:calc(1 - var(--ip,0) * 1.8)}
.f-tauben-x{transform:translateX(calc(var(--x) * var(--r))) scale(calc(.3 + .7 * var(--r)));animation:f-tauben-x var(--d) linear var(--v) infinite both}
.f-tauben-y{transform:translateY(calc(var(--y) * var(--r) * 1.6));animation:f-tauben-y var(--d) linear var(--v) infinite both}
.f-tauben svg{display:block;position:absolute;overflow:visible;width:calc(var(--L) * var(--g));height:auto;left:calc(var(--L) * var(--g) * -.5);top:calc(var(--L) * var(--g) * -.5)}
.f-tauben-re svg{scale:-1 1}
.f-tauben-leib,.f-tauben-nah,.f-tauben-fern{transform-box:view-box;animation:f-tauben-leib 4.8s ease-in-out var(--k) infinite}
.f-tauben-leib{transform-origin:24px 30px}.f-tauben-nah{transform-origin:20px 28px;animation-name:f-tauben-nah}.f-tauben-fern{transform-origin:18.5px 27.5px;animation-name:f-tauben-fern}
@keyframes f-tauben-x{0%{transform:translateX(0) scale(.32);opacity:0;animation-timing-function:cubic-bezier(.35,.22,.78,.74)}3%{opacity:1}80%{transform:translateX(var(--x)) scale(1);opacity:1}80.1%,100%{transform:translateX(var(--x)) scale(1);opacity:0}}
@keyframes f-tauben-y{0%{transform:translateY(0);animation-timing-function:cubic-bezier(.2,.45,.6,1)}80%,100%{transform:translateY(var(--y))}}
@keyframes f-tauben-leib{0%,10%,20%,30%,42%,100%{transform:translate(0,.5px) rotate(8deg)}5%,15%,25%,35%{transform:translate(0,-1px) rotate(5deg)}70%{transform:translate(0,1px) rotate(6deg)}}
@keyframes f-tauben-nah{0%,100%{transform:rotate(2deg) scale(1,.92)}5%,15%,25%,35%{transform:rotate(-4deg) scale(1,-.74)}10%,20%,30%{transform:rotate(0deg) scale(1,1)}43%{transform:rotate(3deg) scale(1,.9)}70%{transform:rotate(5deg) scale(1,.82)}}
@keyframes f-tauben-fern{0%,100%{transform:rotate(-2deg) scale(1,.92)}5.5%,15.5%,25.5%,35.5%{transform:rotate(5deg) scale(1,-.78)}10.5%,20.5%,30.5%{transform:rotate(0deg) scale(1,1)}43.5%{transform:rotate(-3deg) scale(1,.88)}70%{transform:rotate(-5deg) scale(1,.8)}}` },
};
