// Fundstücke am Himmel, Teil 4 (für den Jahreskalender 2027): Hut, Lenkdrachen, Wolken mit Hintersinn, Kunstflieger, Raumfahrt und Bilderbuchwesen.
// Jedes ist ein kleines eigenes Bild; himmel() setzt es an eine Stelle, zug() lässt es quer ziehen, schweb() gibt dem ganzen Bild eine eigene Bewegung.
import { f, am, dreh, himmel, zug, TINTE, HAUT, kreis, pfad, figur, kopfbild, vogel, L, F, E } from "./hilfen.mjs";
import { pendel, wipp, schweb, bahn, propeller } from "./teile.mjs";

// ---- Werkzeug ----
// K: weiche geschlossene Form durch Punkte "x,y x,y …", ein ! hinter dem Punkt macht eine Ecke, | trennt mehrere Formen derselben Farbe.
// S: Schlauch (Glied, Hals, Schweif) entlang einer Mittellinie "x,y,breite …"; Breite 0 = Spitze. Z: offene weiche Linie durch Punkte.
const punkte = t => t.trim().split(/\s+/).map(p => { const [x, y, w] = p.replace("!", "").split(",").map(Number); return { x, y, w, e: p.endsWith("!") }; });
const kurve = (P, offen) => { const n = P.length, q = P.map((p, i) => { if (p.e || offen && (!i || i === n - 1)) return [0, 0]; const a = P[(i + n - 1) % n], b = P[(i + 1) % n], d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`; for (let i = 0; i < (offen ? n - 1 : n); i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36; d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; } return pfad(d); };
const K = t => t.split("|").map(x => kurve(punkte(x))).join(""), Z = t => t.split("|").map(x => kurve(punkte(x), true)).join("");
const S = t => t.split("|").map(x => { const P = punkte(x), n = P.length, l = [], r = []; P.forEach((p, i) => { if (!p.w) { l.push({ ...p, e: true }); return; } const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / d * p.w / 2, ny = (b.x - a.x) / d * p.w / 2; l.push({ x: p.x + nx, y: p.y + ny }); r.unshift({ x: p.x - nx, y: p.y - ny }); }); return kurve([...l, ...r]); }).join("");

// Zug-Bilder, die zusätzlich auf und ab treiben (Name des Stücks, Klasse der Keyframes)
const TREIBT = (name, d = 3.2, a = "-3vh", b = "3vh") => `.fu-${name} .fu-zieh>svg{animation:i-ein 1.2s ease 1.2s both,fu-${name}-auf ${d}s ease-in-out infinite alternate}@keyframes fu-${name}-auf{from{transform:translate(0,${a})}to{transform:translate(0,${b})}}`;

// Haufenwolke aus Ballen [x, y, r]: weicher Saum, kühle Schattenseite, Halbton, helle Masse; innen = Ballen, die sich davor wölben.
// (lx, ly) zeigt zur Sonne, id = Verlauf (wolkenlicht), der die helle Masse nach unten abkühlt. Die Farben kommen vom Wetter der Seite.
const wolkenlicht = (id, y1, y2) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y1}" x2="0" y2="${y2}"><stop offset=".3" style="stop-color:var(--wo,#fffdf9)"/><stop offset="1" style="stop-color:var(--wos,#dfe4eb)"/></linearGradient>`;
const wolke = (b, innen, lx, ly, id) => { const k = (g, v, r, o = 0) => g.map(([x, y, q]) => kreis(x + lx * v * q, y + ly * v * q, q * r + o)).join(""), dunkel = `style="fill:var(--wos,#cfd5e0)"`, hell = `fill="url(#${id})"`;
  return `<path style="fill:var(--wo,#fffdf9)" opacity=".4" d="${k(b, 0, 1, .55)}"/><path ${dunkel} d="${k(b, 0, 1)}"/><path ${hell} opacity=".55" d="${k(b, .1, .93)}"/><path ${hell} d="${k(b, .2, .83)}"/>`
    + innen.map(g => `<path ${dunkel} opacity=".5" d="${k(g, 0, 1)}"/><path ${hell} opacity=".7" d="${k(g, .07, .97)}"/><path ${hell} d="${k(g, .17, .9)}"/>`).join(""); };

// Sichel am Rand eines Ballens: Richtung w° (0 = rechts, 90 = unten), halbe Weite h°, Dicke d – als Schatten unter dem Ballen oder als Lichtkante
const sichel = ([x, y, r, w, h, d]) => { const p = a => `${f(x + r * Math.cos(a * Math.PI / 180))} ${f(y + r * Math.sin(a * Math.PI / 180))}`, c = r * Math.sin(h * Math.PI / 180), s = r * (1 - Math.cos(h * Math.PI / 180)) - d; return `M${p(w - h)}A${r} ${r} 0 0 1 ${p(w + h)}A${f((c * c + s * s) / 2 / s)} ${f((c * c + s * s) / 2 / s)} 0 0 0 ${p(w - h)}Z`; };
const ballen = b => b.map(([x, y, r]) => kreis(x, y, r)).join("");
// Herz aus zwei Wolkenhälften: [Klasse, Umriss (Kern und wenige, sehr ungleiche Ballen), Schattensicheln, Ballen davor, warme Lichtkanten]
const HERZ = [
  ["r", K("18.6,12 18,18 18.6,27 20.6,29 24,26 27,21.4 31,19 32,15.4 33,11.8 28.4,7.8 23.6,8 20,9") + ballen([[23.6, 8.3, 2.7], [28.5, 7.9, 4.6], [33.2, 12.2, 3], [31.7, 16.3, 3.9], [30.9, 20.9, 1.9], [26.6, 21.8, 4.3], [23.9, 26.9, 2.5], [20.7, 29, 2.5]]),
    [[31.7, 16.3, 3.9, 62, 52, .7], [30.9, 20.9, 1.9, 72, 62, .45], [26.6, 21.8, 4.3, 68, 50, 1.05], [23.9, 26.9, 2.5, 70, 60, .5]],
    [[[27.4, 9.2, 4.2], [31.5, 11.4, 2.9], [24.3, 11.6, 2.5], [28.8, 13.6, 4.2]], [[27.4, 18.9, 3.7], [30.3, 20.2, 1.9], [24.6, 20.6, 2.6], [26.9, 22.1, 3]]],
    [[28.5, 7.9, 4.6, -42, 58, .55], [33.2, 12.2, 3, -18, 62, .5], [31.7, 16.3, 3.9, 4, 34, .35], [31.5, 11.4, 2.9, -38, 50, .3], [28.8, 13.6, 4.2, -18, 42, .36], [27.4, 18.9, 3.7, -48, 48, .4], [30.3, 20.2, 1.9, -25, 60, .28]]],
  ["l", K("20,10 16.4,8.4 12,7.6 7.3,11.2 7.4,15.7 11,18.7 12.6,23 16.4,25.2 19.4,28.9 21.4,26 22.2,18 21.4,12.6") + ballen([[16.9, 8.4, 3], [11.9, 7.8, 4.9], [7.2, 12.3, 3.3], [8.2, 16.2, 2.4], [11, 19.5, 4.2], [12.9, 24.1, 2], [16.5, 25.4, 3.6], [19.6, 29.2, 2.8], [21.4, 13.6, 1.8], [22.2, 17.4, 2.5], [22, 21.8, 1.9], [21.3, 25.5, 2.2]]),
    [[7.2, 12.3, 3.3, 150, 42, .5], [8.2, 16.2, 2.4, 138, 55, .5], [11, 19.5, 4.2, 122, 54, 1.15], [12.9, 24.1, 2, 118, 62, .45], [16.5, 25.4, 3.6, 112, 52, .85], [19.6, 29.2, 2.8, 92, 62, .6]],
    [[[13.2, 9.4, 4.4], [9, 11.4, 3.1], [17.1, 11.8, 2.7], [11.7, 14, 4.2]], [[19.3, 18.4, 3.9], [15, 19.6, 3], [22, 20.4, 2], [17.5, 22.2, 3.7]]],
    [[11.9, 7.8, 4.9, -48, 50, .4], [16.9, 8.4, 3, -42, 48, .4], [13.2, 9.4, 4.4, -28, 42, .3], [17.1, 11.8, 2.7, -28, 55, .32], [19.3, 18.4, 3.9, -42, 52, .42], [22, 20.4, 2, -18, 62, .3]]]];

// Dasselbe für längliche Wolkenteile (Flosse, Schwanz) mit weich gebuckeltem Umriss t
const schwaden = (t, id, dx, dy) => { const d = K(t), b = `fill="url(#${id})" d="${d}"`; return `<path style="fill:var(--wos,#cfd5e0)" d="${d}"/><path ${b} opacity=".6" transform="translate(${dx * .5} ${dy * .5})"/><path ${b} transform="translate(${dx} ${dy})"/>`; };
// Ein Rauchwölkchen zum Wiederholen (mit <use>)
const RAUCH = id => `<g id="${id}"><path style="fill:var(--wos,#d2d8e2)" d="${kreis(-.7, .25, 1.15) + kreis(.75, .3, 1.05) + kreis(.1, -.5, 1.25)}"/><path style="fill:var(--wo,#fffdf9)" d="${kreis(-.58, .02, 1) + kreis(.8, .06, .9) + kreis(.16, -.66, 1.1)}"/></g>`;
// Drei verschiedene Rauchwölkchen zum Wiederholen (mit <use>): kompakt, lang, ausgefranst; der Schatten liegt immer unten
const SCHLEPPRAUCH = [[[-.9, .25, 1], [.25, -.35, 1.3], [1.2, .35, .85]], [[-1.1, -.3, .95], [0, .35, 1.25], [.9, -.5, 1.05]], [[-.8, .5, .9], [.2, -.4, 1], [1.3, -.1, .6], [.9, .7, .5]]].map((b, i) => `<g id="fu-lo-w${i}"><path fill="#b7c2d3" d="${ballen(b)}"/><path style="fill:var(--wo,#fffdf9)" d="${b.map(([x, y, r]) => kreis(x, y - .24 * r, r * .88)).join("")}"/></g>`).join("");

// Papierhaube der Himmelslaterne, Scheitel oben, Öffnung unten
const HAUBE = "M7 .9C9.6 1 12 2.8 12.2 6C12.3 9 11.7 11.4 11.1 14A4.1 1.1 0 0 1 2.9 14C2.3 11.4 1.7 9 1.8 6C2 2.8 4.4 1 7 .9Z";

// Lenkdrachen: fliegt Achten, die beiden Leinen hängen an den Flügeln und zeigen immer zum Boden
const LENK = a => [35 + 22 * Math.sin(a), 15 + 8 * Math.sin(2 * a)];
const leine = (name, q) => { let k = ""; for (let i = 0; i <= 24; i++) { const a = i / 24 * 2 * Math.PI, [x, y] = LENK(a), [x2, y2] = LENK(a + .02), w = Math.atan2(y2 - y, x2 - x), px = x - Math.sin(w) * q, py = y + Math.cos(w) * q;
  k += `${f(i / 24 * 100)}%{transform:translate(${f(px)}px,${f(py)}px) rotate(${f(Math.atan2(px - 35 - q * .3, 130 - py) * 180 / Math.PI)}deg)}`; } return `@keyframes ${name}{${k}}`; };

// Vogelschwinge aus einzelnen Federn: l = Liste [x, y, Länge, Breite, Winkel°] vom Flügelarm aus, c = [Feder, Schattenkante]
const federn = (l, c) => l.map(([x, y, n, b, w]) => { const a = w * Math.PI / 180, u = Math.cos(a), v = Math.sin(a), p = (t, q) => `${(x + u * t - v * q).toFixed(1)} ${(y + v * t + u * q).toFixed(1)}`;
  return F(pfad(`M${p(0, -b * .3)}Q${p(n * .55, -b * .62)} ${p(n * .93, -b * .3)}Q${p(n * 1.03, b * .1)} ${p(n * .9, b * .36)}Q${p(n * .5, b * .6)} ${p(0, b * .4)}Z`), c[0]) + F(pfad(`M${p(0, b * .12)}Q${p(n * .5, b * .22)} ${p(n * .97, -b * .1)}Q${p(n, b * .22)} ${p(n * .9, b * .36)}Q${p(n * .5, b * .6)} ${p(0, b * .4)}Z`), c[1]); }).join("");
// Schwinge, Schulter bei (0, 0), Spitze oben: Armschwingen dicht an dicht, nur die äußeren fünf Handschwingen spreizen; darüber Deckfedern und Flügelbug.
// Die Federn (fu-pg-f) gibt es einmal: Füllung und Schattenton (color) setzt der Aufruf, c = [Feder, Federschatten]; d = [große Decken, ihr Schatten, kleine Decken, Flügelbug]
const SCHWUNGFEDERN = federn([[1.4, .5, 7.5, 3.9, -172], [1.5, -1.3, 8.5, 3.9, -167], [1.6, -3.1, 9.4, 3.7, -160], [1.9, -5, 10.2, 3.3, -152], [2.2, -6.3, 10.8, 3.1, -145], [2.4, -7.5, 11.4, 2.8, -137], [2.6, -8.5, 11.8, 2.5, -128], [2.8, -9.3, 11.9, 2.2, -119], [2.9, -9.9, 11.4, 1.9, -109]], ["X", "currentColor"]).replaceAll(' fill="X"', "");
const schwinge = (c, d, fern) => `<use href="#fu-pg-f" fill="${c[0]}" color="${c[1]}"/>`
  + (fern ? F(K("4.8,1.8 1,1.9 -1.6,-.6 -1.4,-3.6 -.6,-6.6 .6,-9.4 1.9,-11.8 2.9,-12.6! 4.2,-9 5.2,-4.8 5.6,-1.2"), d[0])
    : F(K("4.6,2.3 .8,2.4 -2.6,1.2! -2.4,.2 -3.4,-.9! -2.8,-1.7 -3.6,-3! -2.7,-3.6 -3.2,-5! -2.1,-5.5 -2.4,-7! -1.2,-7.3 -1.2,-8.9! -.2,-9 .2,-10.8! 1.2,-10.6 1.9,-12.2! 4,-9 5,-4.8 5.4,-1.2"), d[1]) + F(K("4.8,2 1.2,2 -1.8,.9! -1.8,-.1 -2.7,-1.1! -2.1,-1.9 -2.8,-3.1! -2,-3.7 -2.4,-5.1! -1.4,-5.5 -1.6,-7! -.5,-7.3 -.4,-8.8! .5,-9 .9,-10.6! 1.6,-10.5 2.2,-11.8! 4,-9 5,-4.8 5.4,-1.2"), d[0])
    + F(K("4.8,1.8 2.6,1.9 .9,.9! 1.1,0 .3,-.9! .9,-1.7 .2,-2.9! 1,-3.5 .5,-4.8! 1.4,-5.3 1.1,-6.6! 1.9,-7 1.9,-8.4! 2.6,-8.9 2.7,-10.4! 4.1,-8.6 5.1,-4.8 5.5,-1.2"), d[2]))
  + F(K("4.2,1.8 5.8,1.5 6,-1.4 5.5,-5 4.4,-9 2.9,-12.9 1.7,-13.6! 2.4,-10.4 3.6,-7.4 4.1,-4.4 4.1,-1.4 3.6,.4"), d[3]);

// Fliegender Teppich: lauter Streifen, die nacheinander dieselbe Welle durchlaufen (Höhe und Neigung passen genau aneinander)
const WELLE = { n: 13, b: 2.6, hub: .62, d: 3.6, lang: 22 }, teppichwelle = `@keyframes fu-tp-w{${Array.from({ length: 13 }, (_, i) => { const y = k => WELLE.hub * Math.sin(2 * Math.PI * (i / 12 - k * WELLE.b / WELLE.lang)); return `${f(i / 12 * 100)}%{transform:translate(0,${f(y(0))}px) skewY(${f(Math.atan((y(1) - y(0)) / WELLE.b) * 180 / Math.PI)}deg)}`; }).join("")}}`;

// Kunstflug: Winkel in der Schleife nach der Zeit (oben langsam, unten schnell, wie im Leben) und umgekehrt
const SCHLEIFE = (() => { const n = 720, t = [0]; for (let i = 0; i < n; i++) t.push(t[i] + 1 / Math.sqrt(1 - .72 * Math.cos((i + .5) / n * 2 * Math.PI))); const zeit = g => t[Math.round(g / 360 * n)] / t[n], winkel = q => { let i = 0; while (t[i + 1] < q * t[n]) i++; return (i + (q * t[n] - t[i]) / (t[i + 1] - t[i])) * 360 / n; }; return { zeit, winkel }; })();
const LOOP = 8;                                            // Sekunden für eine Schleife
// Offener Doppeldecker von der Seite, Nase rechts, um (0, 0): eine geschlossene Form, die Tragflächen nur leicht gekippt, damit er in jeder Lage der Schleife ganz bleibt
const MUETZE = F("M-.8 .05Q-.95 -.72 -.1 -.84Q.72 -.86 .84 -.1Q.1 .22 -.8 .05Z", "#bd9160") + F("M-.8 .05Q-.95 -.72 -.1 -.84Q-.56 -.5 -.42 .11Z", "#94693f") + F("M.42 -.06Q.62 -.2 .84 -.22Q1.5 -.14 1.62 .26Q1 .08 .36 .12Z", "#5d4130");
const DOPPELDECKER = (() => { const rot = "#c8102e", hell = "#d93f4f", tief = "#8f1a2c", weiss = "#fbf7ef", wg = "#c9ced8", holz = "#8b7a66";
  // Tragfläche: w = Flügeltiefe hinten und vorn in der Mitte [x, y]; a…b = Anteil der halben Spannweite (1 = nahe Spitze, -1 = ferne), c…d = Anteil der Tiefe
  const fl = (h, v) => (a, b, c = 0, d = 1) => "M" + [[a, c], [a, d], [b, d], [b, c]].map(([s, t]) => `${f(h[0] + (v[0] - h[0]) * t - 1.25 * s)} ${f(h[1] + (v[1] - h[1]) * t + 1.12 * s)}`).join("L") + "Z", oben = fl([.3, -4.1], [4.6, -4.3]), unten = fl([-.45, 1.35], [3.75, 1.25]);
  const spitze = (x, y) => F(K(`${f(x)},${f(y)}! ${f(x + 2)},${f(y - .18)} ${f(x + 3.9)},${f(y - .24)} ${f(x + 4.55)},${f(y + .02)} ${f(x + 4.2)},${f(y + .3)} ${f(x + 2)},${f(y + .32)} ${f(x)},${f(y + .14)}!`), tief);
  const hinten = F(oben(-1, -.98), tief) + L("M2.5 -1.2L2.5 -4.7M4.5 -1.2L4.9 -4.9", "#6f6258", .2) + F(kreis(3, 3.5, .9), "#2f2c30") + F("M-5.5 -.75L-7.1 -.7L-6.5 -1.5L-5.3 -1.45Z", "#9e1c31");
  return hinten
    // Fahrwerk, Sporn
    + L("M1 1.4L1.9 3.7M3.1 1.4L2.1 3.7", "#6d6862", .34) + F(kreis(2, 3.95, 1.02), "#3f3b3d") + F(kreis(2, 3.95, .46), "#cfc8be") + F(kreis(2, 3.95, .16), "#6d6862") + L("M-5.7 .3L-6.3 1.05", "#6d6862", .28)
    // Seitenleitwerk mit halber Sonne
    + F(K("-5,-.8! -6,-2.5 -6.9,-3.4 -7.9,-3.3 -8.1,-2 -7.6,.05! -7,-.3!"), rot) + F(K("-7,-3.38! -7.9,-3.3 -8.1,-2 -7.6,.05! -7.05,-.2!"), tief) + F("M-7.3 -1.75A.72 .72 0 0 1 -5.86 -1.75Z", weiss)
    // Rumpf, Bauch im Schatten, roter Strich, Motorhaube mit Auspuff
    + F(K("4.3,-1.4! 4.3,1.5! 1.5,1.66 -2.2,1.24 -5.2,.48 -7.4,-.06! -7.4,-.6! -5,-.88 -3.4,-1.12 -1,-1.34 1.6,-1.48"), weiss) + F(K("4.3,.35! 4.3,1.5! 1.5,1.66 -2.2,1.24 -5.2,.48 -7.4,-.06! -7.4,-.2! -5,.12 -2,.5 1.5,.66"), wg) + F(K("4.3,-.42! 1,-.4 -3,-.42 -7.4,-.44! -7.4,-.24! -3,-.04 1,.14 4.3,.16!"), rot)
    + F(K("4.2,-1.48! 5.2,-1.28 5.75,-.55 5.85,.05 5.7,.75 5.1,1.42 4.2,1.56!"), rot) + F(K("4.2,-1.48! 5.2,-1.28 5.6,-.8! 5,-.96 4.2,-1.06!"), hell) + F(K("4.2,.5! 5.8,.45! 5.7,.75 5.1,1.42 4.2,1.56!"), tief) + L("M4.7 .95L3 1.2", "#5f5a58", .32) + L("M4.25 -1.46V1.54", "#8f1a2c", .1)
    // Höhenleitwerk, Sitz, Scheibe
    + F("M-5.5 -.5L-7.3 -.42L-8.3 .62L-6.5 .7Z", hell) + F("M-8.3 .62L-6.5 .7L-6.55 .95L-8.3 .88Z", tief) + F(K("-3.5,-1.14! -2.2,-.86 -.8,-1.36! -1.2,-.84 -2.2,-.62 -3.1,-.76"), "#5b4334") + F("M-.75 -1.36L-.15 -2.3L.15 -1.44Z", "#a9c6d4") + L("M-.72 -1.36L-.15 -2.3", "#6f8b9a", .1)
    // Baldachin, unterer Flügel, nahes Strebenpaar mit Verspannung, oberer Flügel; weiße Streifen an den Spitzen
    + L("M1.4 -1.4L1.3 -4M3.2 -1.4L3.5 -4.1", holz, .24) + F(unten(0, 1), rot) + F(unten(0, 1, .74), hell) + F(unten(.5, .74), weiss) + F(unten(0, .14), tief, `opacity=".45"`) + spitze(-1.7, 2.47)
    + L("M-.9 2.3L2.55 -3.2M1.9 2.2L-.1 -3.1", "#7b7570", .07) + L("M-.95 2.3L-.15 -3.1M1.85 2.2L2.5 -3.2", holz, .3)
    + F(oben(-1, 1), hell) + F(oben(-1, 1, 0, .3), rot) + F(oben(.5, .74) + oben(-.74, -.5), weiss) + F(oben(.5, .74, 0, .3) + oben(-.74, -.5, 0, .3), wg) + spitze(-.95, -2.98)
    + F(K("5.75,-.38! 6.2,-.1 6.2,.2 5.75,.46!"), "#5f5a58") + propeller(6.05, .04, 2.6); })();

export default [
  // Ein Hut im Wind – in der Delle reist ein Spatz mit
  { n: "flieghut", ort: "himmel", platz: "himmel-zug", wetter: "br",
    bild: zug(-22, .1, "0 -4 22 19", dreh("fu-fh-kipp", 11, 9,
      // Krempe hinten, Bandende im Wind, Krone mit flacher Mulde – darin der Spatz, davor eine helle Filzkante
      F(K("3.2,10.5 6,8.9 11,8.1 16.6,8.3 19,9.4 17.4,11.6 11,12.2"), "#6f543e") + dreh("fu-fh-zipfel", 16, 9.2, F(K("15.6,8.4! 17.4,7.6 18.9,6.9 20,5.2 21.7,4.2! 21.6,5.3 22.3,6.1! 20.8,6.9 19.4,8.6 17.6,9.3 15.6,10.2!"), "#b93a4b") + F(K("15.6,9.8! 17.6,8.7 19.1,7.9 20.4,6.3 22,5.7! 22.3,6.1! 20.8,6.9 19.4,8.6 17.6,9.3 15.6,10.2!"), "#8f2436"))
      + F(K("5.2,11 5.5,7.6 6.2,4.5 7.2,2.5 8.8,1.7 11.4,2.35 14,1.85 15.6,2.8 16.6,5 17,8 17.1,11.2 11,12.6"), "#ab8864")
      + F(K("8.3,1.9 9.6,1.85 11.4,2.35 13.2,1.95 14.6,2.1 13.6,3.2 11.6,3.75 9.5,3.2"), "#85664a")
      + `<g class="fu-fh-spatz">${am(11.7, 3.4, 2.5, vogel({ s: -1, farbe: "#8f6a4a", bauch: "#e0d2bd", schnabel: "#5b4b40" }) + F("M-.36-1.28Q-.62-1.2-.74-1.02Q-.5-1.06-.3-.98Q-.12-1.16-.36-1.28Z", "#6e6a6c"))}</g>`
      // helle Filzkante, zwei Kniffe, Schattenseite
      + F(K("7.7,2.1! 9.3,2.95 11.5,3.4 13.7,3 15.2,2.4! 14.9,4.4 11.5,5.4 8.4,4.6"), "#b3906b") + F(K("7.7,2.1! 9.3,2.95 11.5,3.4 13.7,3 15.2,2.4! 13.8,3.6 11.5,4 9.2,3.5"), "#cba983")
      + F(K("15.2,2.4! 16.6,5 17,8 17.1,11.2 14.9,12 15.8,8.4 15.9,5"), "#8d6d4f") + F(K("8,3.1! 9,3.5 10,4.6 10.3,6 9.9,8.9! 8.9,7.2 8.3,5.2"), "#a07e5a") + F(K("8.2,3.4! 8.9,4.3 9.3,5.6 9.9,8.9! 8.8,7 8.3,5.2"), "#8f6f50") + F(K("15,3! 14.1,3.6 13.4,4.8 13.4,6.6! 14.2,6 14.9,4.9"), "#9d7b57")
      + F(K("6,8 6.4,5.4 7.3,3.4 7.8,4.1 7.6,6 7.2,8.2"), "#c6a581")
      // Band mit Schleife und flatterndem Ende; im Band steckt ein Presseausweis
      + F("M5.35 8Q11 9.9 16.9 8.1L17.05 11Q11 12.9 5.25 10.9Z", "#a8293b") + F("M15.2 8.65L16.9 8.1L17.05 11L14.7 11.7Z", "#7f1f30")
      + F("M8 9.6L8.35 6.2L11.9 6.55L11.55 9.9Z", "#fbf6ea") + F("M8.35 6.2L11.9 6.55L11.84 7.15L8.29 6.8Z", "#c8102e") + F("M8.55 7.5H9.6V8.7H8.45Z", "#a99f93") + L("M10.1 7.75L11.4 7.88M10.05 8.5L11.1 8.6", "#8a8178", .26) + F("M7.9 8.75Q9.8 9.25 11.8 9.3V12Q9.6 11.9 7.9 11.5Z", "#a8293b")
      + F("M14.9 8.4L16.5 8.2L16.7 11L14.9 11.3Q14.4 9.8 14.9 8.4Z", "#c4475a") + F("M15.9 8.3L16.5 8.2L16.7 11L16.1 11.1Z", "#9a2a3c")
      // Krempe vorn: links flach und dünn nach unten gezogen, rechts vom Wind hochgeschlagen
      + F(K(".2,12.3! 2,11.1 5.3,10.8 11,12 16.4,11 18.6,9.3 20,6.9 21.4,5.6! 22,7.4 21.4,10.2 19.2,12.8 15.4,14.5 10.6,15 5,13.9"), "#b8946d")
      + F(K(".2,12.3! 2,11.1 5.3,10.8 11,12 16.4,11 18.6,9.3! 17,11.9 11,13 5.2,12"), "#94724f")
      + F(K("21.4,5.6! 22,7.4 21.4,10.2 19.2,12.8 15.4,14.5! 18.4,12.4 20,10 20.6,7.6"), "#7a5b42")
      + F(K(".2,12.3! 5,13.55 10.6,14.5 15.4,14.5! 10.6,15 5,13.9"), "#7a5b42") + F(K("3.2,12.3! 7,13.2 11,13.6 15.6,13! 11.4,14.1 7,13.6"), "#c9a882")), { d: 20, v: -3, nachLinks: true }),
    css: TREIBT("flieghut", 2.9, "-2vh", "3vh") + `
.fu-fh-kipp{animation:fu-fh-kipp 7s ease-in-out infinite}@keyframes fu-fh-kipp{0%,100%{transform:rotate(-7deg)}22%{transform:rotate(11deg)}45%{transform:rotate(-14deg)}63%{transform:rotate(4deg)}80%{transform:rotate(-3deg)}}
.fu-fh-zipfel{animation:fu-fh-zipfel 1.1s ease-in-out infinite}@keyframes fu-fh-zipfel{0%,100%{transform:rotate(-7deg) scale(1,1)}38%{transform:rotate(9deg) scale(.94,.8)}70%{transform:rotate(-2deg) scale(1.02,1.12)}}
.fu-fh-spatz{animation:fu-fh-spatz 7s ease-in-out infinite}@keyframes fu-fh-spatz{0%,14%,38%,100%{transform:translate(0,0)}19%,33%{transform:translate(.15px,.6px)}84%{transform:translate(0,-.5px)}88%{transform:translate(0,0)}}` },
  // Lenkdrachen zieht Achten, die Nase immer voran – eine Schwalbe fliegt sie nach
  { n: "lenkdrachen", ort: "himmel", platz: "himmel-l", zeit: "fsh", wetter: "sb",
    bild: himmel(-34, -56, .44, "0 0 70 44", `<defs><linearGradient id="fu-lk-v" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="112"><stop offset="0" stop-color="#8a7a68"/><stop offset=".5" stop-color="#8a7a68" stop-opacity=".55"/><stop offset="1" stop-color="#8a7a68" stop-opacity="0"/></linearGradient></defs>`
      + `<g class="k-ohne"><path class="fu-lk-a" fill="none" stroke="url(#fu-lk-v)" stroke-width=".16" d="M0 0L.01 112"/><path class="fu-lk-b" fill="none" stroke="url(#fu-lk-v)" stroke-width=".16" d="M0 0L.01 112"/></g>`
      + `<g class="fu-lk-s">${F(K("2.6,0 1.7,-.42 .4,-.42 -1.2,-.16 -4.2,-1.1! -2.2,0! -4.2,1.1! -1.2,.16 .4,.42 1.7,.42"), "#3f4a63") + F("M2.9 0L2 -.28V.28Z", "#2c2a2e")}<g class="fu-lk-f">${F(K("1.7,-.1! .6,-2 -1.6,-4.6! -.7,-2 -.3,-.1!|1.7,.1! .6,2 -1.6,4.6! -.7,2 -.3,.1!"), "#4c5873")}</g></g>`
      + `<g class="fu-lk-k">`
      + pendel(-5.4, -7.8, F(S("-5.2,-7.7,.4 -8,-8.4,.7 -10.6,-7.4,.75 -13.4,-8.3,.65 -16.8,-7.4,0"), "#d8b25a"), 9, .7) + pendel(-5.4, 7.8, F(S("-5.2,7.7,.4 -8,8.4,.7 -10.6,7.4,.75 -13.4,8.3,.65 -16.8,7.4,0"), "#d8b25a"), 9, .7, -.35)
      // Tuch: Mitte weiß, Außenbahnen rot und blau, Saum und Gestänge
      + F(K("6,0! 1.6,-3.9 -5.8,-8.2! -3.9,-4.2 -3,0! -3.9,4.2 -5.8,8.2! 1.6,3.9"), "#fbf7ef") + F(K("3.3,-2.5! 1.6,-3.9 -5.8,-8.2! -4.5,-5.6 -3.75,-3.7!"), "#c8102e") + F(K("3.3,2.5! 1.6,3.9 -5.8,8.2! -4.5,5.6 -3.75,3.7!"), "#9e1c31")
      + F("M4.6 -1.25L3.3 -2.5L-3.75 -3.7L-3.3 -1.9ZM4.6 1.25L3.3 2.5L-3.75 3.7L-3.3 1.9Z", "#6f9dbd") + F("M6 0L-3 0L-3.3 1.9L4.6 1.25Z", "#d9dde4") + F("M4.6 1.25L3.3 2.5L-3.75 3.7L-3.3 1.9Z", "#557f9f")
      + L("M6 0L1.6 -3.9L-5.8 -8.2M6 0L1.6 3.9L-5.8 8.2M6 0H-3M.1 -4.8V4.8", "#4a4540", .24) + `</g>`),
    css: bahn("fu-lk", LENK, 24) + leine("fu-lk-l1", -2.6) + leine("fu-lk-l2", 2.6) + `
.fu-lk-k{animation:fu-lk 11s linear infinite}.fu-lk-a{animation:fu-lk-l1 11s linear infinite}.fu-lk-b{animation:fu-lk-l2 11s linear infinite}.fu-lk-s{animation:fu-lk 11s linear -7.9s infinite}
.fu-lk-f{animation:fu-lk-f 2.2s ease-in-out infinite}@keyframes fu-lk-f{0%,12%,24%,36%{transform:scale(1,1)}6%,18%,30%{transform:scale(1,.5)}44%,100%{transform:scale(1,.94)}}` },
  // Himmelslaterne steigt auf, die Flamme flackert; auf dem Papier steht die Wunschliste, zwei sind schon abgehakt
  { n: "himmelslaterne", ort: "himmel", platz: "himmel-r", stufe: 2, zeit: "hw", wetter: "sb",
    bild: schweb(124, -30, .08, "0 0 14 20", `<defs><radialGradient id="fu-hl-g" gradientUnits="userSpaceOnUse" cx="7" cy="13.2" r="13"><stop offset="0" stop-color="#fffbe2"/><stop offset=".22" stop-color="#ffeebb"/><stop offset=".5" stop-color="#fbd38c"/><stop offset=".78" stop-color="#eeae74"/><stop offset="1" stop-color="#d98f62"/></radialGradient><radialGradient id="fu-hl-b"><stop offset=".2" stop-color="#fff0c0" stop-opacity=".72"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></radialGradient><radialGradient id="fu-hl-h"><stop offset="0" stop-color="#fbdc9a" stop-opacity=".65"/><stop offset=".55" stop-color="#fbdc9a" stop-opacity=".2"/><stop offset="1" stop-color="#fbdc9a" stop-opacity="0"/></radialGradient>`
      + `<g id="fu-hl-k">${F(HAUBE, "url(#fu-hl-g)") + L("M7 .9C4.6 1.9 4 8 4.9 14M7 .9C9.4 1.9 10 8 9.1 14", "#c98350", .3, `opacity=".6"`) + E(7, 14, 4.1, 1.1, "#b57f4a") + E(7, 14.1, 3.3, .75, "#fff1bd") + F(K("7,11.6! 8.1,13.5 7.7,14.7 6.3,14.7 5.9,13.5"), "#f6a04e")}</g></defs>`
      + `<g class="fu-hl-fern k-ohne" opacity=".66"><use href="#fu-hl-k" transform="translate(17.9 19.6) scale(.31)"/></g><g class="fu-hl-fern k-ohne" style="--v:-6s" opacity=".52"><use href="#fu-hl-k" transform="translate(-7.6 26.2) scale(.23)"/></g>`
      + pendel(7, 2, `<circle class="fu-hl-schein k-ohne" cx="7" cy="11.5" r="11" fill="url(#fu-hl-h)"/>`
        // Papierhaube: Bahnen, die im Scheitel zusammenlaufen, zu den Seiten hin dunkler
        + F(HAUBE, "url(#fu-hl-g)") + F("M7 .9C9.6 1.8 10.5 5.6 10.3 8.8Q10.1 11.8 9.3 14.95L11.1 14C11.7 11.4 12.3 9 12.2 6C12 2.8 9.6 1 7 .9Z", "#c87a50", `opacity=".22"`) + F("M7 .9C10 1.1 11.3 4.6 11.5 7.6L10.5 14.5L11.1 14C11.7 11.4 12.3 9 12.2 6C12 2.8 9.6 1 7 .9ZM7 .9C4 1.1 2.7 4.6 2.5 7.6L3.5 14.5L2.9 14C2.3 11.4 1.7 9 1.8 6C2 2.8 4.4 1 7 .9Z", "#c87a50", `opacity=".2"`)
        + L("M7 .9C4.4 1.8 3.5 5.6 3.7 8.8Q3.9 11.8 4.7 14.7M7 .9C9.6 1.8 10.5 5.6 10.3 8.8Q10.1 11.8 9.3 14.7", "#c27a4c", .15, `opacity=".75"`)
        // Wunschliste
        + L("M6.1 4.6H8.9M6.1 6.3H8.3M6.1 8H9", "#8a4b32", .28) + L("M4.5 4.5L4.9 5L5.6 3.9M4.5 7.9L4.9 8.4L5.6 7.3", "#c8102e", .3)
        // Von schräg unten gesehen: hinterer Ringbogen, heller Innenraum, Flamme; davor die Papierkante, durch die sie schimmert
        + E(7, 14, 4.1, 1.25, "#8a5f38") + E(7, 13.95, 3.8, 1.02, "#ffeeb6") + F(K("3.3,13.8 7,13 10.7,13.8! 9.6,14.4 7,14.65 4.4,14.4"), "#fbd890") + L("M3 14.2L7 14.9L11 14.2", "#8a5f38", .16)
        + `<g class="fu-hl-fl">` + F(K("7,11.3! 7.95,13.1 7.7,14.6 6.3,14.6 6.05,13.1"), "#f0924a") + F(K("7,12.5! 7.5,13.7 7.3,14.6 6.7,14.6 6.5,13.7"), "#fff6d0") + `</g>` + F("M6.3 14.5H7.7L7.5 15.3H6.5Z", "#6b5a4a")
        + E(7, 11.9, 3, 1.75, "url(#fu-hl-b)") + F("M2.9 14A4.1 1.25 0 0 1 11.1 14L10.8 13.95A3.8 1.02 0 0 0 3.2 13.95Z", "#a8743f"), 3.4, 3.6), "fu-laterne"),
    css: `.fu-laterne{animation:fu-laterne 26s ease-in-out infinite}@keyframes fu-laterne{0%{transform:translate(1vw,16vh);opacity:0}10%{opacity:1}85%{opacity:1}100%{transform:translate(-3vw,-22vh);opacity:0}}
.fu-hl-fern{animation:fu-hl-fern 17s ease-in-out var(--v,0s) infinite alternate}@keyframes fu-hl-fern{from{transform:translate(0,3px)}to{transform:translate(-2px,-9px)}}
.fu-hl-schein{animation:fu-hl-schein 2.3s ease-in-out infinite}@keyframes fu-hl-schein{0%,100%{opacity:.8}30%{opacity:1}55%{opacity:.72}70%{opacity:.95}}
.fu-hl-fl{transform-box:fill-box;transform-origin:50% 100%;animation:fu-hl-fl 1.7s ease-in-out infinite}@keyframes fu-hl-fl{0%,100%{transform:scale(1,1)}18%{transform:scale(.88,1.14)}34%{transform:scale(1.05,.92)}52%{transform:scale(.92,1.08)}76%{transform:scale(1.04,.95)}}` },
  // Zwei Wolken ziehen ineinander und sind für einen Augenblick ein Herz – und ein Flieger zieht Amors Pfeil hindurch
  { n: "herzwolke", ort: "himmel", platz: "himmel-l", stufe: 2, wetter: "sb",
    bild: schweb(-20, -62, .31, "0 0 40 34", `<defs><linearGradient id="fu-hw-g" gradientUnits="userSpaceOnUse" x1="24" y1="3" x2="17" y2="33"><stop offset=".15" style="stop-color:var(--wo,#fffdf9)"/><stop offset=".5" stop-color="#f1f1f4"/><stop offset="1" stop-color="#cdd5e3"/></linearGradient><linearGradient id="fu-hw-s" gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="32"><stop offset="0" stop-color="#d9dee8"/><stop offset="1" stop-color="#aab7cd"/></linearGradient>`
      + `<linearGradient id="fu-hw-b" x1=".7" y1="0" x2=".35" y2="1"><stop offset=".1" stop-color="#fffdf9"/><stop offset=".45" stop-color="#fffdf9" stop-opacity=".85"/><stop offset=".95" stop-color="#fffdf9" stop-opacity="0"/></linearGradient></defs>`
      // Amors Pfeil: erst der Schaft samt Flieger als Spitze, dann die Federn
      + `<g transform="translate(-7 28.2) rotate(-23)"><g class="fu-hw-spur">${F("M0 -.5L62 -.34V.34L0 .5Z", "#fff") + F("M0 .02L62 .02V.34L0 .5Z", "#aebdd0")}</g><g class="fu-hw-fe">${F([.3, 3.7, 7.1].map(x => pfad("M0 -.4H2.9Q2.2 -1.7 .6 -2.7L-2 -3Q-.5 -1.8 0 -.4Z", 1, x)).join(""), "#fff") + F([.3, 3.7, 7.1].map(x => pfad("M0 .4H2.9Q2.2 1.7 .6 2.7L-2 3Q-.5 1.8 0 .4Z", 1, x)).join(""), "#b3c1d4")}</g>`
      + `<g class="fu-hw-jet">${am(.9, 0, 1.62, F("M2.4 -.3L-.4 -3.1H-1.1L.5 -.3Z", "#a9b5c5") + F("M-1.5 -.3L-3.1 -2.3H-2.1L-.3 -.35Z", "#c8102e")
        + F(K("4.9,.1! 4.3,-.35 3.2,-.55 -.8,-.5 -2.7,-.25! -2.6,.05! -.8,.5 3.4,.55 4.5,.35"), "#fdfbf5") + F(K("4.9,.1! 2,.12 -2.6,.05! -.8,.5 3.4,.55 4.5,.35"), "#8796ab") + F("M3.9 -.32L4.35 -.12H3.75Z", "#5d6b7e")
        + F("M-1.3 .1L-3 1.4H-2.3L-.2 .2Z", "#77869c") + F("M2.6 .2L-1.2 4H-.3L1 3.2L.5 .2Z", "#93a1b5") + F("M1 3.2L-.3 4H-1.2L.5 .2H1.1Z", "#77869c"))}</g></g>`
      + HERZ.map(([kl, umriss, dunkel, davor, licht]) => `<g class="fu-hw-${kl}"><path fill="url(#fu-hw-g)" d="${umriss}"/><path fill="url(#fu-hw-s)" d="${dunkel.map(sichel).join("")}"/>${davor.map(b => `<path fill="url(#fu-hw-b)" d="${ballen(b)}"/>`).join("")}<path fill="#ffd9c4" opacity=".8" d="${licht.map(sichel).join("")}"/></g>`).join(""), "fu-hw", { stil: "--lb:-92%" }),
    css: `.fu-hw{animation:fu-hw 60s ease-in-out infinite alternate}@keyframes fu-hw{from{transform:translate(-3vw,0)}to{transform:translate(4vw,-1vh)}}
.fu-hw-l,.fu-hw-r{animation:fu-hw-l 46s ease-in-out infinite}.fu-hw-r{animation-name:fu-hw-r}@keyframes fu-hw-l{0%,100%{transform:translate(-4.4px,2.4px)}9%,62%{transform:translate(0,0)}84%{transform:translate(-4.4px,2.4px)}}@keyframes fu-hw-r{0%,100%{transform:translate(4.2px,-1.8px)}9%,62%{transform:translate(0,0)}84%{transform:translate(4.2px,-1.8px)}}
.fu-hw-jet{animation:fu-hw-jet 46s linear infinite}@keyframes fu-hw-jet{0%,2.5%{transform:translate(0,0);opacity:0;animation-timing-function:cubic-bezier(.35,.55,.7,.96)}3.2%{transform:translate(4px,0);opacity:1;animation-timing-function:cubic-bezier(.35,.55,.7,.96)}10%{transform:translate(55px,0);opacity:1}30%{opacity:1}38%,100%{transform:translate(62px,0);opacity:0}}
.fu-hw-spur{animation:fu-hw-spur 46s linear infinite}@keyframes fu-hw-spur{0%,2.5%{transform:scale(0,1);opacity:0;animation-timing-function:cubic-bezier(.35,.55,.7,.96)}3.2%{transform:scale(.0645,1);opacity:1;animation-timing-function:cubic-bezier(.35,.55,.7,.96)}10%{transform:scale(.8871,1);opacity:1}38%{transform:scale(1,1.2);opacity:.95}56%,100%{transform:scale(1,1.9);opacity:0}}
.fu-hw-fe{animation:fu-hw-fe 46s linear infinite}@keyframes fu-hw-fe{0%,3.6%{opacity:0}5%,38%{opacity:1}56%,100%{opacity:0}}` },
  // Erst nur eine Wolke, dann hebt sie die Fluke, blinzelt und bläst – was da herauskommt, ist ein Walkalb
  { n: "walwolke", ort: "himmel", platz: "himmel-r", stufe: 2, wetter: "sb",
    bild: schweb(104, -60, .42, "0 0 60 30", `<defs>${wolkenlicht("fu-wwo-g", 5, 30)}${wolkenlicht("fu-wwo-h", -4, 4)}</defs>`
      + `<g class="fu-wwo-blas">${am(17.4, 5.4, 1, (o => `<path style="fill:var(--wos,#cfd5e0)" d="${o(0, 1)}"/><path style="fill:var(--wo,#fffdf9)" d="${o(-.2, .84)}"/>`)((v, k) => [[0, -.4, 1], [-.7, -1.7, 1.2], [.9, -1.9, 1.2], [-2.1, -3.1, 1.4], [2.3, -3.4, 1.4], [-3.7, -3.6, 1], [3.9, -3.7, .9]].map(([x, y, r]) => kreis(x + v * r, y + v * r, r * k)).join("")))}</g>`
      + `<g class="fu-wwo-kalb">` + wolke([[-3.6, .4, 1.7], [-1.6, -.2, 2.2], [.8, .2, 1.9], [2.7, .5, 1.2], [4, 0, .8], [4.9, -1, .7], [4.2, -1.9, .6], [5.8, -1.7, .6]], [], -.7, -.7, "fu-wwo-h") + `<circle cx="-3.9" cy=".4" r=".34" fill="#7d8b9c"/></g>`
      + dreh("fu-wwo-fluke", 43, 17, schwaden("38,13.4 42.6,12.6 46.6,12.4 49.4,10.8 50.7,8.9 48.6,9.2 46,8.7 43.9,7 42.6,4.7 45.6,4.3 48.4,5 50.4,6.4 51.6,7.7 52.6,5.6 54.6,3.5 57.2,2.3 60.2,2 59.8,4.8 58.2,7.2 55.9,8.7 54,9.3 54,12.2 52.4,15.4 49.4,18.6 45.4,21.4 40,22.6", "fu-wwo-g", -.5, -.55))
      + wolke([[5.6, 17.4, 4.2], [10.4, 14.6, 6.6], [17, 13, 7.4], [24.6, 12.6, 8], [32, 14, 7.2], [38.6, 16, 5.8], [8.6, 20.4, 4.4], [15, 21, 5], [23, 21, 5.8], [29.6, 20.8, 5.2], [36, 20, 4.2], [42, 18.6, 3.6]], [[[21.6, 11.4, 4.6], [28.6, 12.4, 4.8]], [[34.4, 16, 3.8]]], -.7, -.7, "fu-wwo-g")
      // Kehle mit Furchen, Maulspalte, Auge
      + F(K("2.2,19.3! 6,20.5 10.4,20.4 14.4,18.6! 15.6,21.6 20.6,24.4! 14,25 8,24 4,22"), "#b9c7d6", `opacity=".36"`) + L(Z("4.8,21.4 9.6,22.9 15.4,23|7.4,23.2 11.8,24.2 17.4,24|9.4,21.4 12.8,21.5 15.6,21.2"), "#9fb1c4", .38, `opacity=".65"`) + F(K("1.9,18.7! 5.8,20 10.4,19.9 14.6,17.9! 10.6,20.7 5.6,20.8"), "#93a6ba")
      + `<g class="fu-wwo-auge">${F(kreis(16.5, 16.9, 1.02, .9), "#6f8196") + F(kreis(16.2, 16.55, .3), "#fffdf9")}</g>` + F(K("15.2,15.7! 16.6,15.3 18,16! 16.6,15.75"), "#a9b9c9")
      + dreh("fu-wwo-flosse", 22, 21, schwaden("19.6,20.4 22.4,19.8 25,21 26.8,23.2 29.2,24.6 30.4,26.8 31.6,28.8 29.2,29 26.8,28.2 24.4,27.6 22.6,25.8 20.4,24.2", "fu-wwo-g", -.35, -.45)), "fu-wwo"),
    css: `.fu-wwo{animation:fu-wwo 70s ease-in-out infinite alternate}@keyframes fu-wwo{from{transform:translate(0,0)}to{transform:translate(-10vw,1vh)}}
.fu-wwo-fluke{animation:fu-wwo-fl 16s ease-in-out infinite}@keyframes fu-wwo-fl{0%,8%{transform:rotate(24deg)}20%{transform:rotate(-5deg)}29%{transform:rotate(7deg)}38%{transform:rotate(-3deg)}50%{transform:rotate(4deg)}62%{transform:rotate(-2deg)}86%,100%{transform:rotate(24deg)}}
.fu-wwo-flosse{animation:fu-wwo-fs 5.4s ease-in-out infinite alternate}@keyframes fu-wwo-fs{from{transform:rotate(-7deg)}to{transform:rotate(12deg)}}
.fu-wwo-auge{transform-box:fill-box;transform-origin:50% 50%;animation:fu-wwo-a 16s linear infinite}@keyframes fu-wwo-a{0%,12%,88%,100%{transform:scale(1,.08)}15%,42%{transform:scale(1,1)}43.5%{transform:scale(1,.08)}45%,85%{transform:scale(1,1)}}
.fu-wwo-blas{transform-box:fill-box;transform-origin:50% 100%;animation:fu-wwo-b 16s ease-out infinite}@keyframes fu-wwo-b{0%,20%{transform:translate(0,2px) scale(.2,.1);opacity:0}25%{transform:translate(0,0) scale(.9,1);opacity:1}32%{transform:translate(0,-.6px) scale(1.1,1.05);opacity:.9}42%,100%{transform:translate(0,-2px) scale(1.5,1.2);opacity:0}}
.fu-wwo-kalb{animation:fu-wwo-k 16s ease-in-out infinite}@keyframes fu-wwo-k{0%,23%{transform:translate(17.4px,5px) rotate(40deg) scale(.1);opacity:0}32%{transform:translate(20px,-4px) rotate(14deg) scale(.9);opacity:1}60%{transform:translate(25px,-6px) rotate(-3deg) scale(1);opacity:1}82%{transform:translate(20px,-6.6px) rotate(2deg) scale(1);opacity:.9}94%,100%{transform:translate(15px,-7px) rotate(0deg) scale(1);opacity:0}}`, kalender: { zeit: 6 } },
  // Kunstflieger malt einen Looping aus Rauchwölkchen; oben fällt dem Piloten die Mütze herunter, unten holt er sie wieder ab
  { n: "looping", ort: "himmel", platz: "himmel-m", stufe: 2, zeit: "fsh", wetter: "sb",
    bild: himmel(35, -62, .25, "0 0 40 40", `<defs>${SCHLEPPRAUCH}</defs>`
      // Rauch: liegt zuerst als schmales Band in der Flugrichtung, quillt dann auf und löst sich ungleich auf (drei Arten zu altern); innen zurückgedreht, damit der Schatten unten bleibt
      + Array.from({ length: 36 }, (_, i) => { const w = i * 10, a = (w - 20) * Math.PI / 180, q = [1.1, .84, 1.24, .95, .78, 1.16, 1][i * 3 % 7], r = 14 + (i * 5 % 4 - 1.5) * .3; return `<g transform="translate(${f(20 + r * Math.sin(a))} ${f(20 - r * Math.cos(a))}) rotate(${w - 20})"><g class="fu-lo-p${["", " fu-lo-p2", "", " fu-lo-p3", " fu-lo-p2"][i * 2 % 5]}" style="--v:${f((SCHLEIFE.zeit(w) - 1) * LOOP)}s"><use href="#fu-lo-w${i * 4 % 7 % 3}" transform="rotate(${20 - w}) scale(${i % 3 ? q : -q} ${q})"/></g></g>`; }).join("")
      + `<g class="fu-lo-m"><g class="fu-lo-md">${am(0, 0, 1.67, MUETZE)}</g></g>`
      // Pilotin mit Fliegerbrille, Zopf und rot-weißem Schal
      + dreh("fu-lo-flug", 20, 20, `<g transform="translate(20 6) scale(1.27 -1.27)">${dreh("fu-lo-sch", -2.5, -1.9, F(K("-2.1,-2.5! -3.4,-2.9 -4.5,-2.5 -5.7,-3 -7,-2.7! -6.8,-1.8! -5.6,-1.95 -4.5,-1.5 -3.4,-1.85 -2.1,-1.45!"), "#fdfaf1") + F(K("-3.1,-2.84! -3.8,-2.8! -3.8,-1.74! -3.1,-1.78!|-4.8,-2.6! -5.5,-2.95! -5.4,-1.9! -4.8,-1.6!"), "#c8102e") + F(K("-2.5,-3.5! -3.5,-4 -4.5,-3.7 -5.1,-4.1! -4.7,-3.1 -3.6,-3.1 -2.6,-2.7!"), "#4f3a2c"))}${F(K("-3.3,-.8! -3.2,-1.8 -2.3,-2.1 -1.3,-1.9 -.9,-.8!"), "#6a4a36") + F(K("-1.9,-2.05! -1.3,-1.9 -.9,-.8! -1.6,-.8!"), "#543a2b")}${F(kreis(-1.95, -2.9, 1.06, 1.1) + kreis(-.9, -2.66, .24), HAUT[0]) + F(K("-3,-2.8! -2.7,-2.1 -2.1,-1.82 -1.4,-2.05! -2.1,-2.4 -2.3,-3.2!"), "#cda888") + F(K("-3.05,-2.6! -3.15,-3.6 -2,-4.05 -1,-3.55! -1.9,-3.4 -2.2,-2.5!"), "#4f3a2c") + L("M-3 -3.1L-1.5 -3.15", "#33302f", .24) + F(kreis(-1.3, -3.08, .46, .42), "#33302f") + F(kreis(-1.26, -3.08, .32, .29), "#b9d6e0") + F(kreis(-1.2, -3.05, .15), TINTE) + L("M-1.5 -2.25Q-1.2 -2.1 -1 -2.28", "#9c5f4c", .12)}<g class="fu-lo-auf">${am(-2, -3.35, 1.45, MUETZE)}</g>${DOPPELDECKER}</g>`)),
    css: (() => { const o = SCHLEIFE.zeit(180), p = q => f(q * 100), z = q => p(o * q); let k = ""; for (let i = 0; i <= 24; i++) k += `${f(i / 24 * 100)}%{transform:rotate(${f(SCHLEIFE.winkel(Math.min(i / 24, .99999)))}deg)}`;
      const jung = `0%{transform:translate(0,0) scale(.5,.16);opacity:0}2%{transform:translate(0,0) scale(.98,.24);opacity:1}14%{transform:translate(0,0) scale(1,.55);opacity:1}`;
      return `.fu-lo-flug{animation:fu-lo-fl ${LOOP}s linear infinite}@keyframes fu-lo-fl{${k}}
.fu-lo-sch{animation:fu-lo-sch .9s ease-in-out infinite}@keyframes fu-lo-sch{0%,100%{transform:rotate(-5deg) scale(1,1)}50%{transform:rotate(8deg) scale(1,.7)}}
.fu-lo-p{animation:fu-lo-p ${LOOP}s linear var(--v) infinite}.fu-lo-p2{animation-name:fu-lo-p2}.fu-lo-p3{animation-name:fu-lo-p3}
@keyframes fu-lo-p{${jung}40%{transform:translate(0,0) scale(1.05,1);opacity:1}72%{transform:translate(0,-.5px) scale(1.3,1.3);opacity:.9}94%,100%{transform:translate(0,-1.3px) scale(1.6,1.6);opacity:0}}
@keyframes fu-lo-p2{${jung}40%{transform:translate(0,0) scale(.95,.95);opacity:1}64%{transform:translate(0,.7px) scale(.86,.86);opacity:.75}84%,100%{transform:translate(0,1.7px) scale(.6,.6);opacity:0}}
@keyframes fu-lo-p3{${jung}40%{transform:translate(0,0) scale(1.1,1.1);opacity:1}60%{transform:translate(0,-.4px) scale(1.35,1.35);opacity:.6}90%,100%{transform:translate(0,-1px) scale(1.75,1.75);opacity:0}}
.fu-lo-auf{animation:fu-lo-auf ${LOOP}s linear infinite}@keyframes fu-lo-auf{0%,1%{opacity:1}1.2%,${p(o - .002)}%{opacity:0}${p(o)}%,100%{opacity:1}}
.fu-lo-m{animation:fu-lo-m ${LOOP}s linear infinite}@keyframes fu-lo-m{0%,1%{transform:translate(17.7px,9.9px) scale(1);opacity:0;animation-timing-function:ease-in}1.2%{opacity:1;animation-timing-function:ease-in}${z(.3)}%{transform:translate(17px,12.4px) scale(1.3)}${z(.62)}%{transform:translate(21.6px,18.6px) scale(1.3)}${z(.86)}%{transform:translate(20.4px,25.6px) scale(1.2)}${p(o)}%{transform:translate(22.3px,30.1px) scale(1);opacity:1}${p(o + .002)}%,100%{transform:translate(22.3px,30.1px) scale(1);opacity:0}}
.fu-lo-md{animation:fu-lo-md ${LOOP}s ease-in-out infinite}@keyframes fu-lo-md{0%,1%{transform:rotate(180deg)}${z(.3)}%{transform:rotate(196deg)}${z(.5)}%{transform:rotate(336deg)}${z(.68)}%{transform:rotate(378deg)}${z(.86)}%{transform:rotate(346deg)}${p(o)}%,100%{transform:rotate(360deg)}}`; })(), kalender: { zeit: 2.6 } },
  // Eine Rakete steigt auf (ganz selten) – mit Gardinen am Bullauge und Mainzer Kennzeichen
  { n: "rakete", ort: "himmel", platz: "himmel-l", stufe: 3,
    bild: schweb(-18, -40, .09, "0 0 14 40", `<defs>${RAUCH("fu-rk-w")}<clipPath id="fu-rk-c"><circle cx="7" cy="9.2" r="2.05"/></clipPath><linearGradient id="fu-rk-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7b565"/><stop offset=".6" stop-color="#ee8f4d"/><stop offset="1" stop-color="#ee8f4d" stop-opacity="0"/></linearGradient></defs><g transform="rotate(4 7 12)">`
      + [[7, 0, -2], [6.2, -.42, 2.2], [7.8, -.86, .4], [6.6, -1.28, -2.6], [7.4, -1.7, 1.6], [7, -2.1, -.6]].map(([x, v, dx]) => `<g transform="translate(${x} 32)"><g class="fu-rk-r k-ohne" style="--v:${v}s;--x:${dx}px"><use href="#fu-rk-w"/></g></g>`).join("")
      + `<g class="fu-rk-fl">${F(K("4.9,23! 9.1,23! 9.9,26.4 8.6,30.6 7.2,35.4! 5.2,30.4 4.1,26.4"), "url(#fu-rk-g)") + F(K("5.5,23! 8.5,23! 8.9,25.8 7.9,28.8 7,31.6! 5.9,28.6 5.1,25.8"), "#fbdc8f") + F(K("6,23! 8,23! 8.1,25 7,27.8! 5.9,25"), "#fffaf0")}</g>`
      // Düse, hintere Leitwerke, Rumpf
      + F("M5.2 21.2H8.8L9.4 23.4Q7 24 4.6 23.4Z", "#6b665f") + F("M7.6 21.2H8.8L9.4 23.4Q8.7 23.7 7.9 23.75Z", "#a39c91")
      + F(K("3.7,14.2! 1.1,17.2 -.3,21 -.5,25! .4,25! 1.8,22.6 4.5,20.6!"), "#9e1c31") + F(K("10.3,14.2! 12.9,17.2 14.3,21 14.5,25! 13.6,25! 12.2,22.6 9.5,20.6!"), "#d3293f") + F(K("10.3,14.2! 12.9,17.2 14.3,21 14.5,25! 14.2,22 12.6,18.4"), "#e8707a")
      + F(K("7,-.6! 9,2.4 10.3,6.6 10.7,11 10.2,16.6 9.1,21.6! 7,22 4.9,21.6! 3.8,16.6 3.3,11 3.7,6.6 5,2.4"), "#f6f1e6")
      + F(K("7,-.6! 5,2.4 3.7,6.6 3.3,11 3.8,16.6 4.9,21.6! 6.2,21.95! 5.2,16.4 4.9,11 5.4,5.8"), "#c6ccd6") + F("M10.05 5.6C10.6 7.8 10.75 9.5 10.68 11.2C10.6 14.6 9.8 18.6 9.1 21.6L8.4 21.75C9.3 18 9.8 14.4 9.85 11.2C9.9 9.2 10 7.4 10.05 5.6Z", "#fffefa")
      + F("M7 -.6C8 .7 9 2.4 9.7 4.5Q7 5.5 4.3 4.5C5 2.4 6 .7 7 -.6Z", "#c8102e") + F("M7 -.6C6 .7 5 2.4 4.3 4.5Q5.1 4.82 5.9 4.95C5.9 3 6.2 1 7 -.6Z", "#8f1a2c") + L("M7 -.6V-2.2", "#8b8378", .22)
      + F("M3.95 17.4Q7 18.3 10.05 17.4L9.9 18.3Q7 19.2 4.15 18.3Z", "#c8102e") + F("M3.95 17.4Q4.6 17.6 5.4 17.75L5.6 18.65Q4.7 18.5 4.15 18.3Z", "#8f1a2c")
      // Bullauge mit Gardinen und Passagierin
      + F(kreis(7, 9.2, 2.6), "#a98a52") + F("M7 6.6A2.6 2.6 0 0 1 7 11.8A2.3 2.6 0 0 0 7 6.6Z", "#dcc48e") + F(kreis(7, 9.2, 2.05), "#a9c6d2") + `<g clip-path="url(#fu-rk-c)">${am(6.75, 9.75, 1.75, `<g class="fu-rk-k">${F("M-1.1 1.6Q-.9 .68 0 .66Q.9 .68 1.1 1.6Z", "#4f7a6b") + kopfbild({ haar: "#8a5a3a", kopf: "kurz", hals: true })}</g>`)}${F("M4.7 6.9H7.1Q6.1 8 5.9 11.4H4.7ZM9.3 6.9H7.1Q8.1 8 8.5 11.4H9.3Z", "#fbf3e6") + L("M6.1 7.2Q5.5 8.6 5.4 11M8.2 7.2Q8.7 8.6 8.9 11", "#d96a72", .22)}</g>`
      // Kennzeichen MZ
      + F("M4.75 13.3H9.25V14.9H4.75Z", "#5a5654") + F("M4.88 13.43H9.12V14.77H4.88Z", "#fffefb") + F("M4.88 13.43H5.4V14.77H4.88Z", "#3b62a0") + L("M5.75 14.5V13.7L6.05 14.15L6.35 13.7V14.5M6.65 13.7H7.1L6.65 14.5H7.1M7.6 13.7V14.5M7.95 13.7H8.3V14.05H7.95V14.5H8.3M8.65 13.7V14.5", "#2c2a2e", .13)
      // vorderes Leitwerk
      + F(K("7,16! 7.65,19.6 7.55,25.6! 6.45,25.6! 6.35,19.6"), "#b3263a") + F("M7 16C7.4 17.4 7.6 18.6 7.65 19.6L7.55 25.6H7.1Z", "#dc4052") + `</g>`, "fu-rk"),
    css: `.fu-rk{animation:fu-rk 16s ease-in infinite}@keyframes fu-rk{0%{transform:translate(0,30vh);opacity:0}6%{opacity:1}70%{opacity:1}100%{transform:translate(4vw,-60vh);opacity:0}}
.fu-rk-fl{transform-box:fill-box;transform-origin:50% 0;animation:fu-rk-fl .5s ease-in-out infinite}@keyframes fu-rk-fl{0%,100%{transform:scale(1,1)}22%{transform:scale(.93,.88)}48%{transform:scale(1.03,1.06)}71%{transform:scale(.95,.93)}}
.fu-rk-r{animation:fu-rk-r 2.5s ease-out var(--v) infinite}@keyframes fu-rk-r{0%{transform:translate(0,0) scale(.35,.35);opacity:0}14%{opacity:.95}100%{transform:translate(var(--x),13px) scale(1.7,1.7);opacity:0}}
.fu-rk-k{animation:fu-rk-k 5s ease-in-out infinite}@keyframes fu-rk-k{0%,30%,100%{transform:translate(-.15px,0)}42%,80%{transform:translate(.2px,.08px)}}` },
  // Ein Satellit zieht blinkend vorbei (ganz selten) – mit Geranien auf dem Gehäuse
  { n: "satellit", ort: "himmel", platz: "himmel-zug", stufe: 3,
    bild: zug(-62, .13, "0 -2 28 15", pendel(14, 6, (() => { const paneel = (x, v) => { const q = [0, 1, 2], z = (i, a, b) => `${f(x + i * 3.15 + a * 2.95)} ${f(3 + b * 5.6 - (x + i * 3.15 + a * 2.95 - 14) * .07)}`;
        return F(q.map(i => `M${z(i, -.03, -.05)}L${z(i, 1.03, -.05)}L${z(i, 1.03, 1.06)}L${z(i, -.03, 1.06)}Z`).join(""), "#b9bec6") + F(q.map(i => `M${z(i, .03, 0)}L${z(i, .97, 0)}L${z(i, .97, 1)}L${z(i, .03, 1)}Z`).join(""), "#45628f") + F(q.map(i => `M${z(i, .03, 0)}L${z(i, .97, 0)}L${z(i, .03, .9)}Z`).join(""), "#5f7fac")
          + L(q.map(i => `M${z(i, .5, 0)}L${z(i, .5, 1)}` + [.25, .5, .75].map(b => `M${z(i, .03, b)}L${z(i, .97, b)}`).join("")).join(""), "#8fa9c9", .1)
          + `<path class="fu-sa-glanz" style="--v:${v}s" fill="#fff6e2" d="M${z(0, .03, 0)}L${z(2, .97, 0)}L${z(2, .97, 1)}L${z(0, .03, 1)}Z"/>`; };
        return L("M9.6 6.1L18.4 5.6", "#8b8378", .42) + paneel(.3, 0) + paneel(18.6, .5)
          // Gehäuse in Goldfolie mit Knitterflächen
          + F("M10.8 3.2L15.6 2.9L17.2 3.6V9L12.2 9.5L10.8 8.6Z", "#cfa352") + F("M10.8 3.2L15.6 2.9L17.2 3.6L12.2 3.9Z", "#f0d596") + F("M10.8 3.2L12.2 3.9V9.5L10.8 8.6Z", "#9c7436") + F("M12.2 3.9L14.4 3.77L13 5.6ZM15.2 5.4L17.2 4.2V6.2ZM12.2 8L13.8 6.6L14.6 9.26L13.2 9.4ZM15.4 7.4L17.2 7V8.2Z", "#ecca80") + F("M14.4 3.77L15.2 5.4L13 5.6ZM13.8 6.6L15.4 7.4L14.6 9.26ZM17.2 6.2L15.4 7.4L15.2 5.4Z", "#b58a40")
          // Schüssel zur Erde, Antenne mit Warnlicht
          + L("M14.2 9.2L14.5 10.5", "#8b8378", .5) + `<g transform="translate(15.2 11.9) rotate(-32)">` + F("M-2.75 -.1C-2.5 -1.9 -1 -2.35 0 -2.35S2.5 -1.9 2.75 -.1Z", "#98a2b1") + F("M-2.75 -.1C-2.5 -1.9 -1 -2.35 0 -2.35C-1.1 -1.9 -1.7 -1.2 -1.8 -.1Z", "#7e8999") + E(0, 0, 2.75, 1.35, "#f4f3ee") + E(0, .02, 2.4, 1.1, "#c3cad4") + F("M-2.4 .02A2.4 1.1 0 0 1 2.4 .02Q0 -.75 -2.4 .02Z", "#a9b3c0") + L("M-2.1 .5L0 2.9L2.1 .5M0 -.95V2.7", "#6b665f", .15) + F(kreis(0, 2.85, .42), "#4f4b4a") + `</g>`
          + L("M16.6 3.2V-.4", "#8b8378", .24) + `<circle class="fu-sa-licht k-ohne" cx="16.6" cy="-.8" r="1.15" fill="#f08a92"/><circle cx="16.6" cy="-.8" r=".55" fill="#c8102e"/>`
          // Blumenkasten
          + F("M10.9 2.1L15.3 1.85L15.1 3.1L11.1 3.35Z", "#a9603f") + F("M10.7 1.95L15.5 1.68V2.1L10.7 2.4Z", "#c27a54") + F(kreis(11.4, 1.5, .62) + kreis(12.5, 1.1, .72) + kreis(13.7, 1.15, .68) + kreis(14.8, 1.25, .6) + kreis(11.1, 2.3, .4) + kreis(14.1, 2.2, .42), "#6b8f5c") + F(kreis(11.3, .8, .46) + kreis(12.7, .3, .5) + kreis(13.9, .55, .44) + kreis(15, .7, .42) + kreis(12, 1.7, .32) + kreis(14.4, 1.8, .3), "#d2404f"); })(), 3.4, 7.5), { d: 60, v: -20 }),
    css: `.fu-sa-licht{animation:fu-sa-licht 2.4s linear infinite}@keyframes fu-sa-licht{0%,9%{opacity:.75}14%,20%{opacity:0}24%,31%{opacity:.75}38%,100%{opacity:0}}
.fu-sa-glanz{animation:fu-sa-glanz 9s ease-in-out var(--v) infinite}@keyframes fu-sa-glanz{0%,42%,72%,100%{opacity:0}57%{opacity:.24}}` },
  // Ein Astronaut winkt herunter (ganz selten): Im Visier spiegelt sich der Dom, daneben schwebt seine Brezel
  { n: "astronaut", ort: "himmel", platz: "himmel-r", stufe: 3,
    bild: schweb(112, -60, .115, "-2 -1 24 26", (() => { const W = "#f6f2ea", D = "#cdd3dd", T = "#a9b2c0", R = "#c8102e", Q = "#8e98a8";
      const glied = (t, s, ringe) => F(S(t), W) + F(S(s), D) + ringe;
      return `<defs><radialGradient id="fu-as-v" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#8f7fa0"/><stop offset=".4" stop-color="#4c5575"/><stop offset="1" stop-color="#2f3650"/></radialGradient><clipPath id="fu-as-c"><path d="${K("6.9,5.2 7.5,3.2 9.9,2.5 12.4,3.2 13.1,5.3 12.3,7.4 9.9,8 7.6,7.4")}"/></clipPath></defs>`
      + dreh("fu-as-b", -.5, 20.9, `<g transform="translate(-.5 20.9) rotate(-14)">${L("M-.95 1.05C-.2 .25 .55 -.2 1.15 -.95C1.85 -1.75 2.7 -.6 2.05 .55C1.4 1.75 -1.4 1.75 -2.05 .55C-2.7 -.6 -1.85 -1.75 -1.15 -.95C-.55 -.2 .2 .25 .95 1.05", "#94562c", .78)}${L("M1.1 -1.05C1.8 -1.8 2.55 -.6 1.95 .45M-1.95 .45C-1.4 1.5 1.4 1.5 1.95 .5M-1.95 .4C-2.55 -.65 -1.8 -1.85 -1.1 -1.05", "#c98a4e", .3)}${F(kreis(-1, 1.3, .13) + kreis(.3, 1.42, .13) + kreis(1.5, 1.05, .12) + kreis(2.15, -.3, .12) + kreis(-2.15, -.2, .12), "#fdfcf9")}</g>`)
      + dreh("fu-pendel", 10, 12, L("M5.4 14.6C1 13 -.6 9 1.6 5.6C3.6 2.4 1.4 -1 -1.6 -3.4", "#b9b3a8", .26, `class="k-ohne"`)
        // Tornister
        + F(K("5.2,8! 6,7.2 14,7.2 15,8! 15.7,12 14.9,16.2! 5.3,16.2! 4.6,12"), T) + F("M14 7.2L15 8Q15.7 12 14.9 16.2H13.4Q14.6 11.4 14 7.2Z", Q)
        // Beine: das linke gestreckt, das rechte angewinkelt
        + glied("12.2,15.4,3.5 14.6,18,3.2 13.6,20.6,2.6 12.6,22.2,2.4", "13.2,15.4,1.5 15.5,18,1.3 14.5,20.6,1 13.5,22.2,.9", L("M12 20.6Q13.6 21.6 15 20.9", R, .6)) + F(K("11.4,21.9! 13.7,22.6! 13.5,23.6 12.4,24.7 10.2,24.8 9.4,24.1 10.9,23.3"), Q) + F("M9.4 24.1Q11.4 24.5 13.5 23.6Q12.8 24.8 11.6 24.9Q9.9 25.1 9.4 24.1Z", "#6d7687")
        + glied("8.2,15.4,3.5 6.9,18.6,3.1 6.4,21.4,2.5", "9.2,15.6,1.5 7.9,18.8,1.2 7.3,21.4,.8", L("M5.1 20Q6.5 20.8 7.9 20.3", R, .6)) + F(K("5.1,21.4! 7.6,21.6! 7.5,22.8 6.7,24 4.6,24.3 3.5,23.7 4.8,22.8"), Q) + F("M3.5 23.7Q5.6 24 7.5 22.8Q7 24.1 5.8 24.4Q3.9 24.7 3.5 23.7Z", "#6d7687")
        // schwebender Arm
        + glied("6.9,10.4,3 3.9,12.6,2.7 3,15.6,2.1", "7.3,11.3,1.2 4.9,13.2,1.1 3.8,15.7,.7", L("M2.6 13.4Q4 14.3 5.4 13.6", R, .55)) + F(K("2.1,15.5! 4,15.7! 4.2,16.9 3.4,18.3 2.8,18.2 2.5,17.2 1.8,17.6 1.5,17"), Q)
        // Rumpf
        + F(K("6.8,9.2 10,8.4 13.4,9.2 14.5,12 13.9,15.6 12.6,16.8 10.2,17.1 7.6,16.8 6.2,15.6 5.8,12"), W) + F(K("13.4,9.2! 14.5,12 13.9,15.6 12.6,16.8 10.4,17.1! 12.3,15 12.8,12"), D) + F(K("6.2,15.2! 10.2,16.1 13.9,15.2! 13.6,16.2 10.2,17.1 6.7,16.3"), T)
        + F("M7.6 11.6H12.3V14.4H7.6Z", "#dfe3e9") + F("M7.6 14.1H12.3V14.7H7.6Z", T) + F("M8 12H10V13H8Z", "#4f5d78") + F(kreis(10.8, 12.5, .38), R) + F(kreis(11.7, 12.5, .3), "#d8b25a") + L("M8.1 13.6H9.9M10.6 13.6H11.9", Q, .2)
        // winkender Arm
        + dreh("fu-as-w", 13.4, 10.6, glied("13.2,10.7,3 16.9,10.1,2.7 18.2,6.8,2.1", "13.3,11.8,1.1 17.6,11,1 19,7,.7", L("M16.9 8Q18.1 8.9 19.6 8.5", R, .55)) + F(K("17.1,6.7! 19.3,6.9! 19.8,5.2 20.7,4.4 20.3,4 19.5,4.3 19.6,2.6 19,2.5 18.7,3.9 18.3,2.3 17.7,2.4 17.9,4 17.1,2.9 16.6,3.3 17.2,4.8"), Q))
        // Helm mit Visier: Morgensonne und der Dom
        + F(K("5.8,5 6.8,2.2 10,.9 13.2,2.2 14.2,5 13.2,8 10,9.3 6.8,8"), W) + F(K("13.2,2.2! 14.2,5 13.2,8 10,9.3 7.2,8.4! 10.8,8.2 12.9,6.4 13.6,4"), D) + F(K("6.4,5.2 7.2,2.8 9.9,2 12.7,2.8 13.6,5.3 12.7,7.8 9.9,8.5 7.2,7.8"), "#b08c4c")
        + F(K("6.9,5.2 7.5,3.2 9.9,2.5 12.4,3.2 13.1,5.3 12.3,7.4 9.9,8 7.6,7.4"), "url(#fu-as-v)") + `<g clip-path="url(#fu-as-c)">${F(kreis(9.7, 6.7, 1.5), "#e9a07a") + F(kreis(9.7, 6.7, 1.05), "#f6cf9c") + F("M6.4 8.2V7.1Q7.4 6.9 8 7V6.4L8.25 5.9L8.5 6.4V6.7H9.1V5.6Q9.2 5 9.65 4.6V4.1H9.75V4.6Q10.2 5 10.3 5.6V6.7H10.9V6.3L11.15 5.8L11.4 6.3V7Q12.4 6.9 13.4 7.3V8.4Z", "#272c40")}</g>` + F(K("7.5,4.7! 7.9,3.5 9.3,3! 8.5,3.8 8.1,4.9!"), "#e9e4f2", `opacity=".75"`)
        + F("M5.3 4.2H6.1V6.2H5.3ZM13.9 4.2H14.7V6.2H13.9Z", Q), "--w:7deg;--d:6.5s"); })(), "fu-astro"),
    css: `.fu-astro{animation:fu-astro 40s ease-in-out infinite alternate}@keyframes fu-astro{from{transform:translate(0,0)}to{transform:translate(-9vw,5vh)}}
.fu-as-w{animation:fu-as-w 6s ease-in-out infinite}@keyframes fu-as-w{0%,8%{transform:rotate(14deg)}18%{transform:rotate(-9deg)}28%{transform:rotate(8deg)}38%{transform:rotate(-9deg)}48%{transform:rotate(8deg)}60%,100%{transform:rotate(14deg)}}
.fu-as-b{animation:fu-as-b 23s linear infinite}@keyframes fu-as-b{from{transform:rotate(0deg)}to{transform:rotate(-360deg)}}` },
  // Pegasus (ganz selten): galoppiert mit weitem Flügelschlag durch die Luft – und verliert ein Hufeisen
  { n: "pegasus", ort: "himmel", platz: "himmel-zug", stufe: 3,
    bild: zug(-60, .28, "0 -5 42 31", (() => { const W = "#fbf7ee", D = "#d3d7e0", T = "#b4bac8", FERN = "#bcc2d0", FD = "#a3aabc", M = "#d9a860", MD = "#b07f45", ML = "#efcd92";
      // Beine gibt es je einmal, oberes und unteres Glied; Füllung und Schattenton (color) setzt der Aufruf: nah hell, fern im Schattenton
      const huf = (x, y, w) => `<g transform="translate(${x} ${y}) rotate(${w})">${F("M-.6 -.15L.55 -.2L1.05 1.3H-.85Z", "#7d5f42")}${F("M-.8 .95L.95 .9L1.05 1.3H-.85Z", "#57432f")}</g>`, S = d => F(d, "currentColor"), G = d => `<path d="${d}"/>`;
      const bein = (v, fern) => { const q = n => `<use href="#fu-pg-${n}" ${fern ? `fill="${FERN}" color="${FD}"` : `fill="${W}" color="${D}"`}/>`, i = fern ? 2 : 1; return v ? dreh("fu-pg-v" + i, 25.4, 14.6, dreh(`fu-pg-v${i}u`, 32.3, 17.3, q("vu")) + q("vo")) : dreh("fu-pg-h" + i, 14, 14.2, dreh(`fu-pg-h${i}u`, 10.4, 20.5, q("hu")) + q("ho")); };
      return `<defs><g id="fu-pg-f">${SCHWUNGFEDERN}</g>`
        // Hinterbein: Keule, Unterschenkel, Sprunggelenk mit Fersenhöcker | Röhrbein, Fesselkopf, schräge Fessel, Huf
        + `<g id="fu-pg-ho">${G(K("10.8,13 13.6,11.2 17,12.2 18,15.2 17.1,17.6 14.8,19 12.6,20.3 11.2,21.5! 9.9,21.1 9.1,19.1! 10.6,18.5 11.2,16.6")) + S(K("18,15.2! 17.1,17.6 14.8,19 12.6,20.3 11.2,21.5 9.9,21.1! 11.4,19.6 13.6,18.2 16.2,17.2|9.1,19.1! 10.6,18.5 11.2,16.6! 11.3,18.2 9.9,19.8"))}</g>`
        + `<g id="fu-pg-hu">${huf(4.9, 24.6, 52) + G(K("9.2,19.2! 10.9,19.8 11.2,21.3 9.8,21.8 7.5,23.4 7.1,24.3 5.9,24.7 5,25.4! 4.2,24.2! 5.3,23.6 5.7,22.7 7,22 8.6,20.7")) + S(K("11.2,21.3! 9.8,21.8 7.5,23.4 7.1,24.3 5.9,24.7 5,25.4! 4.7,24.9! 5.9,24 6.9,23.1 9.2,21.3"))}</g>`
        // Vorderbein: Schulter und Unterarm, kantige Vorderfußwurzel | Röhrbein, Fesselkopf, Fessel, Huf
        + `<g id="fu-pg-vo">${G(K("22.8,12.4 26,11.6 28.4,13.2 30.4,15.2 32,16.3! 33.2,16.7! 33.3,17.9! 32.1,18.3! 30,17.6 27.4,17.6 24.2,17")) + S(K("23.2,15.2! 24.2,17 27.4,17.6 30,17.6 32.1,18.3! 33.3,17.9! 31.8,17.4 29.6,16.7 27,16.6"))}</g>`
        + `<g id="fu-pg-vu">${huf(30.1, 22.8, 34) + G(K("31.8,16.7! 33.2,16.9! 33.1,18.3 32.6,19 32,20.9 32.1,21.8 31.2,22.5 30.7,23.4! 29.5,22.6! 30.4,21.9 30.7,21 31.2,20.2 31.6,18.5")) + S(K("31.6,18.5! 31.2,20.2 30.7,21 30.4,21.9 29.5,22.6! 30,22.95! 30.9,22 31.4,20.9 32,18.9"))}</g></defs>`
        + `<g class="fu-pg-eisen k-ohne">${L("M-.8 .9C-1.6 -.2 -1.15 -1.4 0 -1.4S1.6 -.2 .8 .9", "#676b78", .62)}</g><g class="fu-pg-leib"><g transform="rotate(-5 20 14)">`
        // ferne Seite
        + `<g transform="translate(20.8 11.4)"><g class="fu-pg-fl2">${schwinge([FERN, FD], ["#cdd2dc", "", "", "#dfe2e8"], true)}</g></g>`
        + `<g transform="translate(.9 -.5) rotate(-13 25.4 14.6)">${bein(1, 1)}</g><g transform="translate(1 -.6) rotate(-27 14 14.2)">${bein(0, 1)}</g>`
        // Schweif
        + dreh("fu-pg-sw", 11.4, 12, F(K("12,11.4! 9.4,10.2 6.4,10.6 3.6,12.8 .6,13.2! 2.4,14.6 1,16.6! 4.4,16.6 3.4,18.6! 7,17.4 9.6,15 11.6,13.4!"), M) + F(K("11.6,12 8.4,11.9 5.6,13.4 3,14.4! 5.8,14.8 8.6,13.4|11.5,13 9,14.2 6.6,16 4,18! 7.4,16.8 9.8,14.8"), MD) + F(K("11.6,11.5! 9.2,10.6 6.4,11.1 3.8,12.8! 6.6,11.9 9.2,11.4"), ML))
        // Leib, Hals und Kopf, davor das ferne Ohr
        + F(K("31.5,3! 31.7,1 32.6,-.2! 33.1,1.6 32.7,3.4!"), FERN)
        + F(K("12,11.2 14.4,10.2 17.6,10.9 20.8,10.9 23.4,9.6 25.8,6.8 28.2,3.9 30.8,2.3 32.7,2.8 34.6,4.8 36.5,7 37.6,8.7 37.2,9.9 35.6,10 33.9,8.8 32.4,8.3 30.8,8.6 29.8,10 29.2,12 28.5,14.6 26.4,16.6 22.8,17.3 18.8,17 15.6,16 12.6,16.4 11.2,14.4"), W)
        + F(K("11.2,14.4 12.6,16.4 15.6,16 18.8,17 22.8,17.3 26.4,16.6 28.5,14.6 29.2,12! 27.4,14 24,15.2 19,14.9 14.8,14.2"), D) + F(K("15.6,16! 18.8,17 22.8,17.3 26.4,16.6! 22.8,16.4 18.8,16.2"), T)
        // Schatten unter der runden Ganasche, Kehle; Maul weich graurosa, Nüster, Maulspalte; Auge mit Lid
        + F(K("29.9,5.6! 29.9,7.2 30.8,8.15 32.2,8.05 33.3,7.1! 33.3,7.9 32.4,8.3 30.8,8.6 29.8,10 29.2,12! 27.8,11.6 28.4,8.4"), D) + F(K("33.3,7.2! 34.4,8 35.8,9.1! 35.6,10 33.9,8.8 32.9,8.35!"), D) + F(K("36.1,6.5! 37,7.6 37.6,8.7 37.2,9.9 35.6,10! 35.1,8.9 35.4,7.6"), "#eaded9") + F(K("35.2,9.1! 36.2,9.3 37.4,9.5! 37.2,9.9 35.6,10!"), "#c6b7bb") + F(K("36.6,7.8 37.1,8 37.1,8.5 36.6,8.4"), "#7d6f76") + L("M35.2 9.25Q35.9 9.4 36.6 9.25", "#8e8087", .2)
        + F("M32.75 4.75Q33.3 3.95 34.05 4.8Q33.4 5.35 32.75 4.75Z", "#2f2c33") + F(kreis(33.55, 4.5, .13), "#fff") + L("M32.5 4.55Q33.2 3.65 34.1 4.55", "#9a93a2", .24)
        + F(K("31.6,.9! 30,1.3 27.6,2.9 25.2,5.6 23,8.2 20.4,8.4! 21.6,9.6 19.8,10.8! 23.2,10.8 25,9.4! 24.8,10.9! 27,9 27.8,6.9! 28.2,7.9! 29.5,5.6 30.2,4.2! 30.8,4.8 32.1,4.3! 32,2.8"), M) + F(K("30.8,2.6! 28.6,4 26.4,6.8 24.2,9 21.8,10.2! 25,9 27.2,7 29,4.4|31.4,1.8! 30.9,3.2 31.4,4.3! 31.9,4 31.9,2.8"), MD) + F(K("30.3,2.7! 29.9,1.1 30.4,-.5! 31.5,1.1 31.6,2.6!"), W) + F(K("30.3,2.7! 29.9,1.1 30.4,-.5! 30.5,1.1 30.85,2.65!"), D) + F(K("30.9,1.4! 28.4,2.9 26,5.6 23.6,8.1! 25.6,7 27.6,4.6 29.6,2.6"), ML)
        // Schlagschatten des Flügels auf dem Rumpf, nahe Beine, naher Flügel, darüber die Schulter mit Deckfedern
        + F(K("21,10.8 25,11.4 27,13.4 26.4,16.6! 22.8,17.3 18.8,17 15.6,16! 13.4,14.8 13.4,12.6 15.6,11.1"), "#b3bbcc", `class="fu-pg-schatten"`) + bein(0) + bein(1)
        + `<g transform="translate(18 11.8)"><g class="fu-pg-fl1">${schwinge([W, D], ["#fdfaf3", "#c6ccd8", "#fffefa", "#f0ede8"])}</g></g>`
        + F(K("18.4,10.6! 20.4,10 23.2,10 24.9,11.4 24.8,13.4 23,14.8 20.6,14.5! 20.9,13.6 19,13.7! 19.6,12.7 17.8,12.3! 18.9,11.6"), D) + F(K("18.9,10.5! 20.4,9.9 23.2,9.9 24.9,11.3 24.7,13.1 23,14.3 21.2,14! 21.5,13.1 19.7,13.1! 20.2,12.2 18.6,11.8! 19.5,11.2"), W) + `</g></g>`; })(), { d: 36, v: -8 }),
    css: `.fu-pg-leib{animation:fu-pg-leib 2.5s ease-in-out infinite}@keyframes fu-pg-leib{0%,100%{transform:translate(0,0)}34%{transform:translate(0,1px)}66%{transform:translate(0,-.5px)}}
.fu-pg-fl1{animation:fu-pg-fl 2.5s linear infinite}.fu-pg-fl2{animation:fu-pg-fl 2.5s linear -.08s infinite}@keyframes fu-pg-fl{0%{transform:rotate(0deg) scale(1,1);animation-timing-function:ease-in-out}13%{transform:rotate(5deg) scale(1,1.02);animation-timing-function:ease-in}29%{transform:rotate(-66deg) scale(.66,.9)}35%{transform:rotate(-112deg) scale(-.66,.86);animation-timing-function:ease-out}46%{transform:rotate(-172deg) scale(-.98,.78);animation-timing-function:ease-in-out}56%{transform:rotate(-176deg) scale(-.95,.74);animation-timing-function:ease-in}71%{transform:rotate(-114deg) scale(-.62,.8)}77%{transform:rotate(-72deg) scale(.62,.84);animation-timing-function:ease-out}100%{transform:rotate(0deg) scale(1,1)}}
.fu-pg-schatten{animation:fu-pg-s 2.5s linear infinite}@keyframes fu-pg-s{0%,32%,76%,100%{opacity:0}41%,64%{opacity:1}}
.fu-pg-v1,.fu-pg-v2,.fu-pg-h1,.fu-pg-h2{animation:fu-pg-b 2.5s ease-in-out infinite}.fu-pg-v2{animation-delay:-.9s}.fu-pg-h1{animation-delay:-1.25s}.fu-pg-h2{animation-delay:-1.5s}@keyframes fu-pg-b{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(13deg)}}
.fu-pg-v1u,.fu-pg-v2u{animation:fu-pg-vu 2.5s ease-in-out infinite}.fu-pg-v2u{animation-delay:-1.05s}@keyframes fu-pg-vu{0%,100%{transform:rotate(-36deg)}50%{transform:rotate(26deg)}}
.fu-pg-h1u,.fu-pg-h2u{animation:fu-pg-hu 2.5s ease-in-out -1.25s infinite}.fu-pg-h2u{animation-delay:-1.9s}@keyframes fu-pg-hu{0%,100%{transform:rotate(22deg)}50%{transform:rotate(-6deg)}}
.fu-pg-sw{animation:fu-pg-sw 2.5s ease-in-out infinite}@keyframes fu-pg-sw{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(7deg)}}
.fu-pg-eisen{animation:fu-pg-e 10s linear infinite}@keyframes fu-pg-e{0%,24.5%{transform:translate(2.6px,23.4px) rotate(70deg);opacity:0}25%{transform:translate(2.4px,23.6px) rotate(70deg);opacity:1;animation-timing-function:cubic-bezier(.4,0,.8,.7)}54%{opacity:1}62%,100%{transform:translate(-9px,66px) rotate(-470deg);opacity:0}}` },
  // Fliegender Teppich (ganz selten): Jemand frühstückt im Morgenmantel bei der Zeitung, die Hausschuhe stehen ordentlich am Rand
  { n: "teppich", ort: "himmel", platz: "himmel-zug", stufe: 3,
    bild: zug(-48, .24, "0 4 41 18", wipp((() => { const b = WELLE.b, r = "#a5384a", rd = "#762335", g = "#e3bd74", bl = "#46688a", m = b / 2, q = (y, h, c) => F(`M-.04 ${y}h${f(b + .08)}v${h}h${f(-b - .08)}Z`, c);
      const auf = (x, innen) => `<g transform="translate(${f(x)} 0)"><g class="fu-tp-w" style="--v:${f(((x - 4.6) / WELLE.lang - 2) * WELLE.d)}s">${innen}</g></g>`, raute = (y, w, h, c) => F(`M${f(m - w)} ${y}L${f(m)} ${f(y - h)}L${f(m + w)} ${y}L${f(m)} ${f(y + h)}Z`, c);
      const fransen = (x, s) => L([.25, 1.1, 1.95, 2.8, 3.65, 4.5, 5.3].map((y, i) => `M${x} ${y}q${f(s * .8)} ${f(-.1 + i % 2 * .15)} ${f(s * 1.6)} ${f(.35 + i % 3 * .12)}`).join(""), "#efe0bd", .32);
      const bahn0 = q(0, 5.95, rd) + q(0, 5.5, r) + q(.4, .32, g) + q(4.78, .32, g) + q(.9, .75, bl) + q(3.85, .75, bl) + raute(1.28, .5, .26, g) + raute(4.22, .5, .26, g);
      return `<defs><g id="fu-tp-a">${bahn0 + raute(2.75, 1.15, .85, g) + raute(2.75, .7, .5, bl)}</g><g id="fu-tp-b">${bahn0 + F(kreis(m, 2.75, .45, .36), "#e39a86")}</g></defs><g transform="translate(5.4 12.6) skewX(-24)">` + Array.from({ length: WELLE.n }, (_, i) => { const e = WELLE.n - 1; return `<g transform="translate(${f(i * b)} 0)"><g class="fu-tp-w" style="--v:${f((i * b / WELLE.lang - 2) * WELLE.d)}s">` + (i ? i === e ? fransen(b, 1) : "" : fransen(0, -1))
          + `<use href="#fu-tp-${i % 2 || i === 0 || i === e ? "a" : "b"}"/>` + (i % e ? "" : F(`M${i ? b - .9 : .5} 0h.4V5.5h-.4Z`, g)) + `</g></g>`; }).join("") + `</g>`
        // Hausschuhe
        + auf(9, [[-1.4, 15], [-.1, 16.9]].map(([x, y]) => am(x, y, 1.15, F(K("-1.7,-.1 -1.4,-.45 0,-.35 1.6,-.5 2,-.05 1.5,.25 0,.2 -1.3,.2"), "#3a3230") + F(K("-1.55,-.3 -.9,-.6 .3,-.5 .1,-.15 -1,-.05"), "#e2c9a4") + F(K("-.35,-.1! -.15,-.95 .6,-1.35 1.5,-1 2,-.1! .8,.05"), "#3f7a74") + F(K("-.1,-.8! .6,-1.35 1.5,-1 1.9,-.4! 1,-.85"), "#72aaa1") + L("M-.35 -.15Q-.4 -.8 .25 -1.2", "#f5ecdc", .32))).join(""))
        // Gast: Pyjama, Morgenmantel, Zeitung, Kaffee
        + auf(16.4, E(1.4, 16.5, 4.8, .8, "#4a1420", `opacity=".4"`) + am(0, 20.5, 2.5, figur({ mantel: "#7d97bb", schnitt: "jacke", hose: "#e9dcc6", haut: HAUT[4], haar: "#6b4a34", bart: "kurz", brille: true, schatten: false, armV: [1.28, -3], armH: [1.75, -2.75],
            hinten: F(K("-.55,-2.5! -.75,-2.1 -1.25,-1.65! .2,-1.55 .4,-2.3!"), "#62799b"),
            beine: F(K("-.2,-2.3! .9,-2.35 2,-2.15 2.25,-1.85 1.7,-1.7 .4,-1.75!"), "#cdbda4") + F(K("-.6,-2.2 .6,-2.35 1.5,-2.15 1.75,-1.82 1.2,-1.58 -.2,-1.52 -.75,-1.7"), "#ece0cb") + F(K("-.1,-1.55! .9,-1.62 1.75,-1.82! 1.2,-1.58 -.2,-1.52"), "#c9b99f") + F(K("-.1,-1.85! .5,-1.95 .95,-1.75 .7,-1.5 -.1,-1.5!"), "#c8102e") + F(K("-.7,-2.35 .1,-2.2 .3,-1.9 -.15,-1.55 -1.25,-1.55! -.85,-1.95"), "#7d97bb"),
            vorn: F("M-.6 -2.62Q0 -2.44 .63 -2.62V-2.38Q0 -2.2 -.62 -2.38Z", "#566b8c") + F("M.28 -2.5L.5 -1.95L.34 -1.93L.16 -2.46Z", "#566b8c"),
            inHandH: F("M1.5 -4.25L3.05 -4.45L3.35 -2.5L1.85 -2.3Z", "#c9c4bb") + F("M1.42 -4.3L2.35 -4.35L2.62 -2.35L1.72 -2.28Z", "#fbf8f1") + F("M2.35 -4.35L3.05 -4.45L3.35 -2.5L2.62 -2.35Z", "#e9e5dc") + F("M1.55 -4.17L2.27 -4.21L2.3 -3.99L1.58 -3.95Z", "#2c2a2e") + F("M1.63 -3.72L2.33 -3.77L2.4 -3.22L1.7 -3.17Z", "#9fb4bf") + L("M1.74 -2.97L2.42 -3.02M1.77 -2.78L2.45 -2.83M1.8 -2.59L2.2 -2.62M2.52 -4.15L3 -4.22M2.56 -3.9L3.03 -3.97M2.6 -3.65L3.06 -3.72M2.64 -3.4L2.95 -3.45", "#a8a49c", .07),
            inHand: F("M1.2 -3.42H1.72L1.66 -2.98Q1.46 -2.88 1.26 -2.98Z", "#fdfcf9") + F("M1.5 -3.42H1.72L1.66 -2.98Q1.56 -2.93 1.5 -2.94Z", "#cfd4da") + E(1.46, -3.42, .26, .06, "#5b3d2c") })))
        // Tablett mit Kanne, Ei und Brötchen
        + auf(27.6, F(K("-3.6,15.2! 4.6,14.6! 5.4,16.4! -3,17.1!"), "#b58452") + F("M-3.6 15.2L4.6 14.6L5.4 16.4L5.4 16.75L-3 17.45L-3.05 17.1Z", "#8f6239") + F("M-3.25 15.4L4.4 14.85L5 16.2L-2.75 16.85Z", "#d3a671")
          + F("M-1.1 11.9Q-2.3 11.6 -2.3 12.9T-1.3 14.4L-1.3 13.9Q-1.9 13.6 -1.9 12.9T-1.1 12.4Z", "#c3cad4") + F(K("-1.3,11.6! .9,11.6! 1.5,13.6 1,15.6! -1.3,15.7! -1.8,13.6"), "#fbf8f1") + F(K(".1,11.6! .9,11.6! 1.5,13.6 1,15.6! -.2,15.65! .5,13.6"), "#cdd3dc") + F("M1.1 12.8L2.5 11.5L2.9 11.9L1.4 14.1Z", "#e3e5e8") + F("M-1.4 11.6Q-.2 10.4 1 11.6Z", "#e9eaec") + F(kreis(-.2, 10.8, .3), "#46688a") + F("M-1.65 12.9Q0 13.5 1.45 12.9L1.5 13.5Q0 14.1 -1.72 13.5Z", "#46688a")
          + F("M2.4 15.9L2.7 14.7H3.7L4 15.8Q3.2 16.1 2.4 15.9Z", "#46688a") + F(K("2.55,14.9 2.7,13.7 3.2,13.1 3.7,13.7 3.85,14.9 3.2,15.1"), "#f3dfc8") + F(K("3.2,13.1! 3.7,13.7 3.85,14.9 3.3,15.1! 3.5,14.2"), "#d9bd9f") + F(K("-3.1,16.3 -2.6,15.3 -1.4,15.2 -.6,16 -1,16.7 -2.4,16.9"), "#cf9452") + F(K("-2.5,15.7! -1.7,15.5 -1,15.9! -1.7,16"), "#efcf9a"))
        + `<g transform="translate(28.6 9.6)">${[0, -1.7].map(v => `<path class="fu-tp-d k-ohne" style="--v:${v}s" fill="#fff" d="${K("0,0! -1.2,-.6 -1.6,-1.6 -3.2,-2 -4.6,-3.2! -4.2,-1.8 -2.6,-1 -1.4,-.2")}"/>`).join("")}</g>`; })(), 2.9, -.8), { d: 32, v: -7 }),
    css: teppichwelle + `.fu-tp-w{animation:fu-tp-w ${WELLE.d}s linear var(--v) infinite}
.fu-tp-d{animation:fu-tp-d 3.4s ease-out var(--v) infinite}@keyframes fu-tp-d{0%{transform:translate(0,.6px) scale(.5,.5);opacity:0}25%{opacity:.85}100%{transform:translate(-3px,-1.6px) scale(1.25,1.1);opacity:0}}` },
  // Drachenflieger auf dem Weg ins Büro: Krawatte im Wind, die Aktentasche hängt am Gurt
  { n: "haengegleiter", ort: "himmel", platz: "himmel-zug", zeit: "fsh", wetter: "sb",
    bild: zug(-60, .24, "0 0 42 22", dreh("fu-hg-kipp", 19, 8,
      // Segel schräg von unten: die Nase voraus nach links, der ferne Flügel stark verkürzt, der nahe groß nach hinten gepfeilt
      F(K("3.2,7! 9.4,8.6 17,10.5! 20,10.7 27,9.5! 15,7.6"), "#cdb78f") + F(K("3.2,7! 9.4,8.6 17,10.5! 16.3,10.6! 9,9.1 3,7.3!"), "#a8602f")
      + F(K("3.2,7! 12,3.6 23,1.2 36.6,.4! 37.8,.9 37,2.1! 35.2,3.4 34.4,4.8! 32.4,5.6 31.4,7! 29.2,7.7 27.6,9.5! 15,8.1"), "#f6ead0")
      + F(K("37,2.1! 35.2,3.4 34.4,4.8! 32.4,5.6 31.4,7! 29.2,7.7 27.6,9.5! 15,8.1 3.2,7! 15,7.1 26,7.3! 29,5.8 32,3.9 36.6,.4! 37.8,.9"), "#e6d2ab")
      + F(K("12.2,3.55! 15.4,2.7! 25,7.35! 20.4,7.15!"), "#e7a468") + F(K("20.4,7.15! 25,7.35! 27.4,9! 24.6,9.15!"), "#cf8a4f")
      + F(K("3.2,7! 12,3.6 23,1.2 36.6,.4! 36.9,1! 23.4,2.2 12.8,4.7 4.6,7.1!"), "#d5793f") + F(K("3.2,7! 12,3.6 23,1.2 36.6,.4! 23,1.7 12.2,4.1"), "#ee9f62")
      + L("M17 2.6L29.6 8.1M22.2 1.9L32.6 6.1M27.6 1.5L34.9 4.1M8 5.9L21.4 8.8", "#b79c74", .13) + L("M12 7.2Q22 4.6 31 1.4", "#6b655f", .2) + F("M2.9 7L3.3 6.6L27.8 9.3L27.6 9.8Z", "#6f6862")
      // Trapez und Seile
      + L("M3.4 7.1L8.9 17M27.4 9.5L13.9 16M12 7.2L13.9 16M31 1.5L13.9 16", "#9a948c", .1) + L("M15.4 8.5L8.9 17", "#7b756e", .28) + L("M16.2 8.6L13.9 16", "#57524e", .36)
      // ferner Arm; Aktentasche am langen Riemen, Himmel dazwischen
      + F(S("14,13.7,1 11.2,15,.9 9.9,16.3,.6"), "#434f69") + F(kreis(9.7, 16.6, .44), "#c99f7e")
      + dreh("fu-hg-ta", 23.4, 13.6, L("M23.4 13.4L22.6 18.1M23.4 13.4L24.9 18", "#6b5138", .2) + L("M22.9 18.3Q23.8 17.3 24.7 18.2", "#5b3f2a", .32) + F("M21.3 18.3L26.2 18.1L26.6 21.4L21.2 21.6Z", "#9a6a42") + F("M24.9 18.15L26.2 18.1L26.6 21.4L24.8 21.5Z", "#744c2e") + F("M21.3 18.3L26.2 18.1L26.4 19.5Q23.9 20.4 21.2 19.7Z", "#b5835a") + F("M23.4 19.5H24.3V20.4H23.4Z", "#e3c079"))
      // Pilot im Anzug, waagerecht im Gurt
      + F(K("26.1,12! 28.2,11.7 29.1,10.7 29.8,11 29.6,12.7 28.5,13.7 26.2,13.6!"), "#7a4b30") + F(K("29.1,10.7! 29.8,11 29.6,12.7 28.5,13.7! 29.1,12.4"), "#4f3222")
      + F(K("13.4,12.6 15.6,11.6 18.8,11.6 22,11.8 26.7,11.9! 26.9,13.7! 22.4,14.5 18.6,15.1 15.2,15.2 13.4,14.6"), "#56647f") + F(K("13.4,14.1! 17.6,14 22.4,13.5 26.8,13.1! 26.9,13.7! 22.4,14.5 18.6,15.1 15.2,15.2 13.4,14.6"), "#3b465e") + F(K("13.8,12.4! 15.6,11.6 18.8,11.6 22,11.8! 18.6,12.3 15.8,12.5"), "#7685a1") + L("M26 12.1Q24.6 12.9 22.6 13", "#3b465e", .16)
      // schmale Gurte an Schulter, Brust und Oberschenkel; ihre Leinen laufen zum Haken am Kielrohr
      + L("M15.5 11.7L17.6 8.8M18.8 11.6L17.6 8.8M22.6 11.8L17.6 8.8", "#a9813a", .2) + F("M15.2 11.75L15.8 11.55Q16.5 13.4 16.3 15.2H15.7Q15.9 13.4 15.2 11.75ZM18.5 11.6H19.1Q19.7 13.2 19.4 15L18.8 15.05Q19.1 13.2 18.5 11.6ZM22.3 11.8H22.9Q23.3 13 23 14.4L22.4 14.5Q22.7 13 22.3 11.8Z", "#e0b85f") + L("M16.2 13.5L19.3 13.3", "#e0b85f", .42) + F("M17.2 8.5H18V9.3H17.2Z", "#57524e")
      // Kragen, Krawatte mit Knoten, Kopf, naher Arm
      + F(K("11.8,13.4! 13.3,12.3 14,13.1 13.5,14.7! 12.2,14.7"), "#fbf8f1") + `<g transform="translate(13.1 12.7)"><g class="fu-hg-kr">${F("M.1 -.3C1 -1.5 2 -1.75 3.2 -1.7C4.6 -1.65 5.5 -2.75 6.9 -2.75L8.4 -1.8L6.9 -1.05C5.8 -1.1 4.8 -.6 3.4 -.85C2.2 -1.05 1.3 -.8 .5 .2Z", "#c8102e") + F("M.5 .2C1.3 -.8 2.2 -1.05 3.4 -.85C4.8 -.6 5.8 -1.1 6.9 -1.05L8.4 -1.8L7 -1.6C5.8 -1.55 4.8 -1 3.3 -1.2C2 -1.35 1.1 -.9 .3 0Z", "#8f1a2c")}</g></g>` + F("M12.7 12.5L13.5 12.1L13.9 12.9L13.1 13.3Z", "#a50d27")
      + am(11.4, 12.9, 2.15, kopfbild({ s: -1, haut: HAUT[1], haar: "#4a3a2e", kopf: "helm", hut: "#f1ece1", brille: true }))
      + L("M8.7 17L14.2 16", "#57524e", .42) + F(S("14.6,13.3,1.7 16.4,14.7,1.5 14.1,16,1"), "#65748f") + F(S("14.5,14,.7 15.9,14.9,.7 14,16.3,.25"), "#3b465e") + F(kreis(13.4, 16.15, .55, .5), HAUT[1]) + F(K("14.4,15.3! 14.7,15.9! 14.1,16.3! 13.7,15.7!"), "#fbf8f1")), { d: 44, v: -11, nachLinks: true }),
    css: TREIBT("haengegleiter", 7, "-1vh", "1.6vh") + `
.fu-hg-kipp{animation:fu-hg-kipp 11s ease-in-out infinite}@keyframes fu-hg-kipp{0%,100%{transform:rotate(-3deg)}30%{transform:rotate(3.5deg)}48%{transform:rotate(2.5deg)}72%{transform:rotate(-5deg)}}
.fu-hg-ta{animation:fu-hg-ta 2.7s ease-in-out infinite alternate}@keyframes fu-hg-ta{from{transform:rotate(-4deg)}to{transform:rotate(6deg)}}
.fu-hg-kr{animation:fu-hg-kr 1.3s ease-in-out infinite}@keyframes fu-hg-kr{0%,100%{transform:rotate(2deg) scale(1,1)}35%{transform:rotate(-7deg) scale(.96,1.12)}68%{transform:rotate(5deg) scale(1.03,.85)}}` },
];
