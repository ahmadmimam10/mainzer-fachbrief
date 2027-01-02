// Fundstücke am Rheinufer, Teil 1: wer unterwegs ist (Leute, Fahrzeuge, Tiere). Regeln und Bausteine: hilfen.mjs.
import { f, am, dreh, fahrt, hinher, figur, vogel, kopfbild, armbild, hand, beinbild, schuhbild, pfad, misch, imSchatten, FUSS, TINTE, HAUT, kreis, L, F, E, schatten } from "./hilfen.mjs";
import { geht, ente, fuchs, TRET, radler, raedchen, kinderwagen } from "./teile.mjs";
import { becher, flasche, zeitung } from "./dinge.mjs";

// ---- Werkzeug ----
const P = (d, farbe, mehr = "") => `<path fill="${farbe}" d="${pfad(d)}"${mehr ? " " + mehr : ""}/>`;            // Fläche, nur große Buchstaben
const Z = (d, farbe, w, mehr = "") => `<path fill="none" stroke="${farbe}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${pfad(d)}"${mehr ? " " + mehr : ""}/>`;
// W: weiche geschlossene Form durch Punkte "x,y x,y …"; ein ! hinter dem Punkt macht eine Ecke, | trennt mehrere Formen derselben Farbe
const W = t => t.split("|").map(u => { const p = u.trim().split(/\s+/).map(q => { const [x, y] = q.replace("!", "").split(",").map(Number); return { x, y, e: q.endsWith("!") }; }), n = p.length;
  const r = p.map((q, i) => { if (q.e) return [0, 0]; const a = p[(i + n - 1) % n], b = p[(i + 1) % n], c = Math.hypot(q.x - a.x, q.y - a.y) || 1, d = Math.hypot(b.x - q.x, b.y - q.y) || 1, v = [(q.x - a.x) / c * d + (b.x - q.x) / d * c, (q.y - a.y) / c * d + (b.y - q.y) / d * c], l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l]; });
  return `M${f(p[0].x)} ${f(p[0].y)}` + p.map((a, i) => { const j = (i + 1) % n, b = p[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36; return a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + r[i][0] * l)} ${f(a.y + r[i][1] * l)} ${f(b.x - r[j][0] * l)} ${f(b.y - r[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }).join("") + "Z"; }).join("");
// Farbstufen: g Grund, s Schatten, d tiefer Schatten, l Licht
const ton = (c, o = .17) => ({ g: c, s: imSchatten(c, o), d: imSchatten(c, o * 2), l: misch(c, "#fff3e2", .3) });
// Schrittweite für das Tempo v (Einheiten je Sekunde) und die Größe g, nachgemessen: So steht der Standfuß still, statt nach hinten zu rutschen.
const schritt = (v, g, takt = .72) => [takt, `--fw:${f(v * takt / (1.87 * g))}`];
// Umdrehung eines Rads mit Halbmesser r (im Maßstab g) bei Tempo v, in Sekunden
const umlauf = (r, v, g = 1) => f(2 * Math.PI * r * g / v);

// ---- Bewegungsspuren ---- kurve: glatte Kurve durch [[t, Werte …], …] über eine Periode 0…1, ohne Überschwingen
const kurve = tab => t => { const n = tab.length; t = (t % 1 + 1) % 1; let i = tab.findIndex(q => q[0] > t); i = (i < 0 ? n : i) - 1; if (i < 0) i = n - 1;
  const an = k => { const j = (k % n + n) % n; return [tab[j][0] + Math.floor(k / n), tab[j]]; }, [t0, a] = an(i), [t1, b] = an(i + 1), tt = t < t0 ? t + 1 : t, h = t1 - t0 || 1, u = (tt - t0) / h;
  return a.slice(1).map((_, k) => { const w = q => an(q)[1][k + 1], st = q => { const [x0] = an(q - 1), [x1] = an(q), [x2] = an(q + 1), m0 = (w(q) - w(q - 1)) / (x1 - x0 || 1), m1 = (w(q + 1) - w(q)) / (x2 - x1 || 1); return m0 * m1 <= 0 ? 0 : 2 * m0 * m1 / (m0 + m1); };
    const m0 = st(i) * h, m1 = st(i + 1) * h, p = w(i), q = w(i + 1); return p + u * m0 + u * u * (3 * (q - p) - 2 * m0 - m1) + u * u * u * (2 * (p - q) + m0 + m1); }); };
// @keyframes aus einer Spur; was ohnehin auf der Geraden zwischen zwei Schritten liegt, fällt weg (tol = erlaubte Abweichung)
const spur = (name, N, fn, text, tol = .7) => { const w = Array.from({ length: N + 1 }, (_, i) => fn(i / N)), da = new Set([0, N]);
  const teile = (a, b) => { let best = 0, j = 0; for (let i = a + 1; i < b; i++) { const u = (i - a) / (b - a), e = Math.max(...w[i].map((x, k) => Math.abs(x - w[a][k] - (w[b][k] - w[a][k]) * u) / (Array.isArray(tol) ? tol[k] : tol))); if (e > best) { best = e; j = i; } } if (best > 1) { da.add(j); teile(a, j); teile(j, b); } };
  teile(0, N); return `@keyframes ${name}{${[...da].sort((a, b) => a - b).map(i => `${Math.round(i / N * 1000) / 10}%{transform:${text(...w[i].map(x => Math.round(x * 100) / 100))}}`).join("")}}`; };
const grad = n => Math.round(n) + "deg", drehe = a => `rotate(${grad(a)})`, schieb = (x, y) => `translate(${x}px,${y}px)`;
// Bein aus Ober- und Unterschenkel und Fuß, das einem vorgegebenen Weg folgt: fuss(t) = [x, y, Winkel] des Ballens (Boden y = 0), huefte(t) = [x, y] –
// beides gegen die Mitte der Figur. So steht der Fuß am Boden wirklich still. Liefert das CSS für die Klassen fu-<kz>-o, -u, -s.
const OBER = .95, WADE = .82, FERSE = .28, BALLEN = .27, HUEFTE = -2.05;
const beinweg = (kz, N, fuss, huefte, { ober = OBER, wade = WADE, ferse = FERSE, ballen = BALLEN, knie = 1, tol = 1.2 } = {}) => { const fn = t => { const [bx, by, w] = fuss(t), [hx, hy] = huefte(t), q = w * Math.PI / 180, c = Math.cos(q), s = Math.sin(q);
    const px = bx - ballen * c + ferse * s - hx, py = by - ballen * s - ferse * c - hy, D = Math.hypot(px, py), d = Math.min(D, ober + wade - .004), l = (ober * ober - wade * wade + d * d) / (2 * d), h = Math.sqrt(Math.max(0, ober * ober - l * l)) * knie, ex = px / D, ey = py / D, kx = ex * l + ey * h, ky = ey * l - ex * h, zx = ex * d, zy = ey * d;
    const a = Math.atan2(-kx, ky) * 180 / Math.PI, b = Math.atan2(kx - zx, zy - ky) * 180 / Math.PI; return [a, b - a, w - b]; };
  return ["o", "u", "s"].map((n, i) => spur(`fu-${kz}-${n}`, N, t => [fn(t)[i]], drehe, i === 2 ? tol * 2 : tol)).join(""); };
const beinlauf = (kz, x, { hose, schuh, fern, v = "" } = {}) => dreh(`fu-${kz}-o${v}`, x, HUEFTE, dreh(`fu-${kz}-u${v}`, x, HUEFTE + OBER, dreh(`fu-${kz}-s${v}`, x, HUEFTE + OBER + WADE, schuhbild({ x, y: 0, schuh: fern ? imSchatten(schuh, .25) : schuh }))
  + beinbild({ teil: "unter", x, y: HUEFTE + OBER, hose, schuh: "", fern })) + beinbild({ teil: "ober", x, y: HUEFTE, hose, fern }));
const laeuft = (kl, dauer, v = "") => { const [a, b = ""] = kl.split("|"); return ["o", "u", "s"].map(n => `.fu-${a}-${n}${b}{animation:fu-${a}-${n} ${dauer}s linear ${v} infinite}`).join(""); };


// ---- Joggerin ---- läuft mit Flugphase; hinter ihr rennt eine Nilgans, wie sie am Mainzer Ufer ihr Revier verteidigt
const JT = .7, JV = 280 / 28 / 1.3, JS = .32, JA = .84, JB = JA - JS * JT * JV;
const JFUSS = (() => { const k = kurve([[JS, JB, 0, 40], [.43, -1.15, -.62, 88], [.56, -.55, -1.02, 84], [.7, .42, -.72, 34], [.86, 1.02, -.22, -4], [1, JA, 0, 0]].map(q => q[0] === 1 ? [.9999, ...q.slice(1)] : q)); return t => { t = (t % 1 + 1) % 1; return t <= JS ? [JA - t * JT * JV, 0, Math.max(0, (t / JS - .5) * 80)] : k(t); }; })();
const JHUB = t => .15 + .09 * Math.cos(4 * Math.PI * (t - JS / 2));
const joggerin = () => { const o = { hose: "#3b4150", schuh: "#f0b94a" };
  return schatten(1.2) + `<g class="fu-jg-hub">` + beinlauf("jg", -.1, { ...o, fern: true, v: "2" }) + beinlauf("jg", .1, o)
    + `<g transform="rotate(10 0 -2.05)">` + figur({ mantel: "#dd6a72", hose: "#3b4150", kopf: "zopf", haar: "#6b4a2e", beine: "", schatten: false, armV: [.98, -3.16], armH: [.28, -2.86], klV: "fu-jg-av", klH: "fu-jg-ah",
      // die Jacke zieht im Laufwind nach hinten: Saum flattert, zwei Zugfalten von der Achsel zur Hüfte, Taille
      hinten: dreh("fu-jg-saum", -.5, -2.3, P(W("-.3,-2.7! -.64,-2.46 -.82,-2.2 -1.12,-2.02! -1,-1.84! -.7,-1.79 -.3,-1.8!"), "#b9505b")),
      vorn: P(W(".34,-3.36! .1,-2.86 -.34,-2.4 -.62,-2.28! -.2,-2.6 .08,-3.02|.5,-2.96! .3,-2.5 -.1,-2.12 -.46,-1.98! .06,-2.24 .36,-2.62"), "#c2555f") + P(W("-.72,-3.3! -.54,-2.9 -.56,-2.5 -.72,-2.2! -.44,-2.5 -.42,-2.9"), "#a8444f") })
    + `</g></g>`; };
const JCSS = spur("fu-jg-hub", 16, t => [JHUB(t)], y => schieb(0, y), .012) + beinweg("jg", 32, JFUSS, t => [0, HUEFTE + JHUB(t)])
  + `.fu-jg-hub{animation:fu-jg-hub ${JT}s linear infinite}` + laeuft("jg", JT) + laeuft("jg|2", JT, `-${JT / 2}s`)
  + `.fu-jg-av,.fu-jg-ah{animation:fu-jg-arm ${JT / 2}s ease-in-out -.06s infinite alternate}.fu-jg-ah{animation-delay:-${f(JT / 2 + .06)}s}.fu-jg-saum{animation:fu-jg-saum ${JT / 2}s ease-in-out infinite alternate}@keyframes fu-jg-saum{from{transform:rotate(-7deg)}to{transform:rotate(9deg)}}@keyframes fu-jg-arm{from{transform:rotate(44deg)}to{transform:rotate(-22deg)}}`;

// Nilgans im Laufschritt: Hals lang, Schnabel auf, Flügel halb offen. Füße laufen wie bei der Joggerin auf dem Boden mit.
const GG = .95, GT = .32, GV = 10 / GG, GS = .36, GA = .6, GB = GA - GS * GT * GV;
const GFUSS = (() => { const k = kurve([[GS, GB, 0, 40], [.5, -.78, -.4, 95], [.68, -.1, -.62, 60], [.86, .66, -.3, 0], [.9999, GA, 0, 0]]); return t => { t = (t % 1 + 1) % 1; return t <= GS ? [GA - t * GT * GV, 0, Math.max(0, (t / GS - .5) * 80)] : k(t); }; })();
const GH = -1.12, GO = { ober: .5, wade: .62, ferse: .06, ballen: .3, knie: -1 };
const nilgans = () => { const bein = (x, fern) => { const v = fern ? "2" : "", c = fern ? "#b0665f" : "#d98a80"; return dreh("fu-ng-o" + v, x, GH, dreh("fu-ng-u" + v, x, GH + .5, dreh("fu-ng-s" + v, x, 0, P(`M${x - .08}-.14Q${x + .1}-.16 ${x + .46}-.04L${x + .5} 0H${x - .12}Z`, c)) + Z(`M${x} ${GH + .5}V-.06`, c, .13)) + Z(`M${x} ${GH}V${GH + .5}`, c, .17)); };
  const fl = (c, d, w) => P(W("-.1,-1.85 .5,-2.1 .5,-1.7 -.2,-1.5 -.9,-1.55"), c) + P(W(".45,-2.1 .2,-2.75 -.35,-3.2 -1.1,-3.5 -1.9,-3.5! -1.7,-3.2! -2,-3.1! -1.72,-2.86! -1.9,-2.68! -1.5,-2.5! -1.55,-2.25! -1.1,-2.12! -.8,-1.7 -.1,-1.6"), d) + w;
  return schatten(1.5) + `<g class="fu-ng-hub">` + bein(-.02, true)
    + dreh("fu-ng-fl", .2, -1.8, `<g transform="translate(.4 .04) rotate(14 .2 -1.8)">${P(W(".45,-2.1 .2,-2.75 -.35,-3.2 -1.1,-3.5 -1.9,-3.5! -1.7,-3.2! -2,-3.1! -1.72,-2.86! -1.5,-2.5! -1.1,-2.12! -.8,-1.7 -.1,-1.6"), "#57493f")}</g>`)
    + bein(.08) + P(W("-2.2,-1.72! -1.5,-1.95 -.6,-2.08 .4,-2.12 1,-1.95 1.06,-1.55 .7,-1.14 .1,-.92 -.6,-1 -1.3,-1.36"), "#ad8d69") + P(W("-2.25,-1.78! -1.6,-1.98 -1.2,-1.96 -1.3,-1.6 -1.7,-1.52"), "#4d4039") + P(W(".95,-1.4 .7,-1.14 .1,-.92 -.6,-1 -1.3,-1.36 -.5,-1.3 .2,-1.26"), "#87694b")
    // Hals, Kopf mit dunklem Augenfleck, offener Schnabel
    // Der Hals steigt schräg an: Der Kopf steht so über der Hecke vor der hellen Wand
    + dreh("fu-ng-kopf", .8, -1.75, `<g transform="rotate(-9 .6 -1.7)">` + P(W(".1,-1.9 .5,-2.16 .98,-2.5 1.5,-2.9 1.9,-3.2 2.24,-3.34 2.56,-3.22 2.66,-2.98 2.5,-2.76 2.16,-2.72 1.76,-2.44 1.36,-1.96 1,-1.46 .6,-1.24"), "#b8966f") + P(W("2.5,-2.78! 2.16,-2.72 1.76,-2.44 1.36,-1.96 1,-1.46 .6,-1.24 .86,-1.6 1.3,-2.16 1.7,-2.62 2.1,-2.86"), "#93734f") + P(W("1.06,-2.56 1.24,-2.7 1.56,-2.36 1.42,-2.16"), "#74432f")
      + P(W("2.1,-3.1 2.34,-3.26 2.56,-3.1 2.46,-2.88 2.2,-2.9"), "#74432f") + `<g transform="translate(-.06 -.88)">` + `<circle cx="2.44" cy="-2.19" r=".075" fill="#f0a24a"/><circle cx="2.45" cy="-2.19" r=".045" fill="${TINTE}"/>` + P("M2.64-2.24Q2.9-2.26 3.1-2.16L2.68-2.07Z", "#cf7a76") + P("M2.64-2.04L2.98-1.94Q2.8-1.88 2.58-1.94Z", "#b4625f") + "</g></g>")
    // naher Flügel: weißes Vorderfeld, grüner Spiegel, schwarze Schwingen
    + dreh("fu-ng-fl", .2, -1.8, P(W(".5,-1.98 .3,-2.7 -.25,-3.2 -1,-3.55 -1.85,-3.62! -1.62,-3.34! -2,-3.26! -1.7,-3! -1.94,-2.78! -1.55,-2.6! -1.66,-2.34! -1.2,-2.2! -1,-1.8 -.3,-1.5 .3,-1.56"), "#46403f") + P(W(".5,-1.98 .3,-2.66 -.2,-3.08 -.75,-3.3 -.86,-2.86 -.62,-2.34 -.5,-1.86 -.2,-1.56 .3,-1.56"), "#f4efe6") + P(W("-.75,-3.3 -.9,-3.36 -1.1,-2.8 -.96,-2.2 -.72,-1.9 -.5,-1.86 -.62,-2.34 -.86,-2.86"), "#5f8a72") + P(W(".5,-1.98 .42,-2.34 .2,-1.96 -.3,-1.74 -.45,-1.7 -.2,-1.5 .3,-1.52"), "#9d6a48")) + `</g>`; };
const GCSS = beinweg("ng", 20, GFUSS, t => [0, GH + .1 + .05 * Math.cos(4 * Math.PI * (t - GS / 2))], GO) + laeuft("ng", GT) + laeuft("ng|2", GT, `-${GT / 2}s`)
  + `.fu-ng-hub{animation:fu-ng-hub ${GT / 4}s ease-in-out -${f(GS / 2 * GT)}s infinite alternate}@keyframes fu-ng-hub{from{transform:translate(0,.15px)}to{transform:translate(0,.05px)}}
.fu-ng-fl{animation:fu-ng-fl .3s ease-in-out infinite alternate}@keyframes fu-ng-fl{from{transform:rotate(-7deg)}to{transform:rotate(12deg)}}
.fu-ng-kopf{animation:fu-ng-kopf 6s ease-in-out infinite}@keyframes fu-ng-kopf{0%,30%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}62%{transform:rotate(-2deg)}72%{transform:rotate(6deg)}}
.fu-ng-nah{animation:fu-ng-nah 6s ease-in-out infinite}@keyframes fu-ng-nah{0%,100%{transform:translate(-1.5px,0)}55%,78%{transform:translate(0,0)}}`;

// ---- Skater ---- auf dem Weg ins Amt: Hemd, Schlips über der Schulter, Aktentasche. Zweimal anschieben, rollen, Ollie. Ein Durchgang dauert 5 Sekunden.
const ST = 5, SG = 1.12, SV = 280 / 24 / SG;
// Brett [Höhe, Neigung], Rumpf [x, y der Hüfte über dem Boden, Neigung]
const BRETT = kurve([[0, 0, 0], [.58, 0, 0], [.6, -.25, -27], [.65, -1.35, -6], [.69, -1.3, 3], [.735, 0, 0], [.97, 0, 0]]);
const SR = kurve([[0, 0, -2.16, 4], [.08, .32, -2.02, 15], [.13, .3, -2.08, 15], [.2, .1, -2.14, 6], [.27, .32, -2.02, 15], [.32, .3, -2.08, 15], [.42, 0, -2.16, 2], [.5, -.04, -2.16, 1], [.575, .08, -1.72, 17], [.605, .02, -2.5, 4], [.65, .08, -3.1, 9], [.7, .05, -2.95, 10], [.735, .05, -2.32, 8], [.775, .1, -1.74, 19], [.86, 0, -2.12, 4]]);
// Schub: Der hintere Fuß setzt neben dem Brett auf, drückt sich am stehenden Boden ab und kommt zurück
const STOSS = t0 => { const d = 1.9 / SV / ST; return [[t0 - .05, -.62, -.47, 0], [t0 - .012, .62, -.26, -6], [t0, .5, 0, 0], [t0 + d, .5 - 1.9, 0, 38], [t0 + d + .03, -1.75, -.62, 62], [t0 + d + .075, -.62, -.47, 0]]; };
const SFUSS = (() => { const tab = [0, ...[.1, .29]].flatMap(t => t ? STOSS(t) : [[0, -.62, -.47, 0]]), k = kurve([...tab, [.5, -.62, -.47, 0]]), d = 1.9 / SV / ST;
  return [t => { const s = [.1, .29].find(a => t >= a && t <= a + d); if (s) return [.5 - (t - s) * ST * SV, 0, Math.max(0, ((t - s) / d - .45) * 69)]; if (t < .47) return k(t); return aufBrett(-.62, t); }, t => aufBrett(.86, t)]; })();
function aufBrett(x, t) { const [y, w] = BRETT(t), q = w * Math.PI / 180, r = 1.02; /* dreht um die hintere Achse */ return [-r + (x + r) * Math.cos(q) + .47 * Math.sin(q), y + (x + r) * Math.sin(q) - .47 * Math.cos(q), w]; }
const skater = () => { const hemd = "#b9cfe0", o = { hose: "#5b6273", schuh: "#6a4a36" };
  const deckel = "#3d383b", holz = "#b06f3c", tasche = P("M-1.02-2.02H.5Q.62-2.02 .62-1.9V-.98Q.62-.86 .5-.86H-1.02Q-1.14-.86-1.14-.98V-1.9Q-1.14-2.02-1.02-2.02Z", "#9a6a45") + P("M-1.14-1.5V-.98Q-1.14-.86-1.02-.86H.5Q.62-.86 .62-.98V-1.5Q-.26-1.2-1.14-1.5Z", "#7d5436") + Z("M-.5-2.04Q-.5-2.3-.26-2.3Q-.02-2.3-.02-2.04", "#6b472e", .11) + P("M-.38-1.5H-.14V-1.22H-.38Z", "#e2c071");
  return schatten(1.7) + `<g class="fu-sk-brett">` + P("M-1.86-.9Q-2.02-.96-2.02-.8C-1.84-.44-1.5-.26-1.1-.26H1.1C1.5-.26 1.84-.44 2.02-.8Q2.02-.96 1.86-.9C1.6-.6 1.36-.5 1.1-.5H-1.1C-1.36-.5-1.6-.6-1.86-.9Z", holz) + P("M-2.02-.8C-1.84-.44-1.5-.26-1.1-.26H1.1C1.5-.26 1.84-.44 2.02-.8C1.74-.46 1.4-.36 1.1-.36H-1.1C-1.4-.36-1.74-.46-2.02-.8Z", "#7c4a26") + Z("M-1.9-.86C-1.62-.58-1.36-.49-1.1-.49H1.1C1.36-.49 1.62-.58 1.9-.86", deckel, .13)
    + P("M-1.16-.36H-.72L-.8-.24H-1.08ZM.72-.36H1.16L1.08-.24H.8Z", "#8d8a86") + [-.98, .98].map(x => `<circle cx="${x}" cy="-.21" r=".21" fill="#c8102e"/><circle cx="${x}" cy="-.21" r=".08" fill="#f6e6dc"/>`).join("") + `</g>`
    + `<g class="fu-sk-ort">` + beinlauf("sh", -.12, { ...o, fern: true }) + beinlauf("sv", .12, o)
    + dreh("fu-sk-rumpf", 0, HUEFTE, dreh("fu-sk-binder", .05, -3.95, P(W(".16,-4.06! -.3,-4.16 -.9,-4.02 -1.5,-4.2 -2.1,-4.02! -1.96,-3.72! -1.5,-3.84 -.9,-3.68 -.3,-3.84 .1,-3.8!"), "#c8102e") + P(W("-.9,-4.02 -1.5,-4.2 -2.1,-4.02! -1.96,-3.72! -1.5,-3.84 -1.2,-3.98"), "#a30d27"))
      + figur({ mantel: hemd, hose: o.hose, kopf: "kurz", haar: "#4a382c", brille: true, bart: "kurz", beine: "", schatten: false, armV: [1.35, -3.28], armH: [-1.74, -3.16], klV: "fu-sk-av", klH: "fu-sk-ah", inHandH: `<g transform="translate(-1.52 -1.02) scale(.94)">${tasche}</g>`,
        // Hemd hängt hinten aus der Hose und flattert, an der Hüfte staucht es sich
        hinten: dreh("fu-sk-saum", -.45, -2.3, P(W("-.2,-2.6! -.66,-2.4 -1,-2.16 -1.5,-2.14! -1.3,-1.84! -.8,-1.74 -.2,-1.84!"), imSchatten(hemd, .2))), vorn: P(W("-.64,-2.66! -.2,-2.5 .3,-2.52 .62,-2.7! .3,-2.38 -.2,-2.34|-.2,-2.2! .2,-2.1 .64,-2.3! .3,-2.02"), imSchatten(hemd, .17)) })) + `</g>`; };
const SCSS = spur("fu-sk-ort", 100, t => { const [x, y] = SR(t); return [x, y - HUEFTE]; }, schieb, .06) + spur("fu-sk-rumpf", 50, t => [SR(t)[2]], drehe, 1.5)
  + spur("fu-sk-brett", 100, t => { const [y, w] = BRETT(t), q = w * Math.PI / 180, r = 1.02, yy = .18; return [-r + r * Math.cos(q) - yy * Math.sin(q), y + r * Math.sin(q) - yy + yy * Math.cos(q), w]; }, (x, y, w) => `translate(${x}px,${y}px) ${drehe(w)}`, [.07, .07, 2])
  + beinweg("sh", 200, SFUSS[0], t => { const [x, y] = SR(t); return [x - .12, y]; }, { tol: 3 }) + beinweg("sv", 100, SFUSS[1], t => { const [x, y] = SR(t); return [x + .12, y]; }, { tol: 3 })
  + `.fu-sk-ort{transform:translate(0,-.47px)}.fu-sk-ort,.fu-sk-rumpf,.fu-sk-brett,.fu-sk-av,.fu-sk-ah,.fu-sh-o,.fu-sh-u,.fu-sh-s,.fu-sv-o,.fu-sv-u,.fu-sv-s{animation:fu-sk-ort ${ST}s linear -4.75s infinite}` + ["sk-rumpf", "sk-brett", "sk-av", "sk-ah", "sh-o", "sh-u", "sh-s", "sv-o", "sv-u", "sv-s"].map(n => `.fu-${n}{animation-name:fu-${n}}`).join("")
  + `@keyframes fu-sk-av{0%,20%,42%,100%{transform:rotate(0deg)}10%,30%{transform:rotate(22deg)}57%{transform:rotate(38deg)}65%{transform:rotate(-46deg)}76%{transform:rotate(14deg)}}@keyframes fu-sk-ah{0%,20%,42%,100%{transform:rotate(0deg)}10%,30%{transform:rotate(-12deg)}57%{transform:rotate(-20deg)}65%{transform:rotate(38deg)}76%{transform:rotate(-8deg)}}
.fu-sk-saum{animation:fu-sk-saum .42s ease-in-out infinite alternate}@keyframes fu-sk-saum{from{transform:rotate(-9deg)}to{transform:rotate(8deg)}}
.fu-sk-binder{animation:fu-sk-binder .34s ease-in-out infinite alternate}@keyframes fu-sk-binder{from{transform:rotate(-5deg)}to{transform:rotate(7deg)}}`;

// ---- Radfahrer ---- vorn im Korb Weck, Worscht un Woi, hinten auf dem Gepäckträger fährt ein Spatz mit
const radtempo = (d, g) => ({ d: umlauf(.97, 320 / d, g), tp: f(umlauf(.97, 320 / d, g) * 2.5) });            // Strecke 320, Übersetzung 2,5
const radfahrer = d => { const T = radtempo(d, 1.25), korb = ton("#c39a63"), weck = ton("#d9a355"), wurst = ton("#b5543f");
  const weckle = (x, y, w) => `<g transform="translate(${x} ${y}) rotate(${w})">` + P("M-.44 .06C-.5-.22-.24-.36 0-.34C.26-.36 .5-.2 .44 .08C.36 .26-.36 .26-.44 .06Z", weck.g) + P("M-.44 .06C-.3 .14 .2 .16 .44 .08C.36 .26-.36 .26-.44 .06Z", weck.s) + P("M-.3-.14Q0-.3 .32-.15Q0-.16-.3-.14Z", "#f3d79c") + `</g>`;
  const fracht = `<g transform="rotate(9 2.3 -2.9)">${flasche({ x: 2.34, y: -2.66, kapsel: "#d9c58a" })}</g>` + weckle(1.78, -3.28, -14) + weckle(2.72, -3.2, 12) + weckle(2.28, -3.44, 4)
    + Z("M1.55-3.02V-2.5", "#5f574d", .09) + P("M1.3-3.08H3.16L2.94-2.06Q2.24-1.96 1.56-2.06Z", korb.g) + P("M1.38-2.7L3.08-2.72L2.94-2.06Q2.24-1.96 1.56-2.06Z", korb.s)
    + Z("M1.58-2.94L1.74-2.1M1.96-2.96L2.04-2.06M2.3-2.97V-2.04M2.64-2.96L2.54-2.06M2.94-2.94L2.78-2.1", korb.d, .07) + Z("M1.42-2.72Q2.24-2.62 3.04-2.74M1.5-2.4Q2.24-2.3 2.98-2.42", korb.l, .07) + Z("M1.24-3.06Q2.24-2.96 3.22-3.08", korb.l, .17)
    // Ring Fleischworscht hängt über dem Korbrand: Der obere Bogen liegt innen, der Rand läuft davor durch
    + Z("M2.44-3.02C2.28-2.5 2.44-2 2.84-1.94C3.24-2 3.36-2.5 3.14-3.04", wurst.d, .32) + Z("M2.44-3.04C2.28-2.54 2.44-2.06 2.84-2C3.2-2.06 3.32-2.5 3.12-3.06", wurst.g, .23) + Z("M2.42-2.7C2.4-2.36 2.54-2.12 2.8-2.08", wurst.l, .07) + Z("M1.24-3.06Q2.24-2.96 3.22-3.08", korb.l, .17) + Z("M1.28-3Q2.24-2.9 3.18-3.02", korb.d, .05);
  return `<g style="--tp:${T.tp}s">` + schatten(2.6) + dreh("fu-rf-spatz", -1.45, -2.28, am(-1.45, -2.3, .56, vogel({ farbe: "#9a7450", bauch: "#d9cbb6", schnabel: "#5b5048" })))
    + radler({ d: T.d, rahmen: "#4d7f86", mantel: "#93a8bf", hose: "#5a5f6e", haar: "#8d8479", bart: true, helm: "#7f9aa3", schuh: "#6a4a36", dazu: " " }) + `<g transform="translate(.24 .04)">${fracht}</g></g>`; };
const RCSS = TRET + `.fu-rf-spatz{animation:fu-rf-spatz 5s ease-in-out -.6s infinite}@keyframes fu-rf-spatz{0%,24%,46%,100%{transform:translate(0,0) rotate(0deg)}28%{transform:translate(0,-.5px) rotate(-7deg)}32%,36%{transform:translate(0,0) rotate(0deg)}41%{transform:translate(0,-.3px) rotate(4deg)}70%,82%{transform:translate(0,0) rotate(-11deg)}88%{transform:translate(0,0) rotate(3deg)}}`;

// ---- Zeitungsbote ---- greift in die Tasche, holt Schwung und wirft. Das Blatt fliegt in hohem Bogen zu den Häusern, landet und bleibt dort liegen.
const BT = 3.2, BV = 320 / 22 / 1.25, SCHULTER = [.44, -4.15];
const bote = () => { const T = radtempo(22, 1.25), jacke = "#5d8290", tasche = ton("#c8102e"), arm = armbild({ von: SCHULTER, bis: [1.34, -3], mantel: jacke, haut: HAUT[1], lang: .78 });
  let r = radler({ d: T.d, rahmen: "#3f4c63", mantel: jacke, hose: "#4b5261", haut: HAUT[1], haar: "#2f2620", helm: "#f0e4cb", schuh: "#f0ebe0", dazu: P(W("-1.95,-3.66! -1.2,-3.5 -.3,-3.62! -.22,-2.5 -.42,-2.12 -1.2,-2.02 -1.9,-2.16 -2.02,-2.5"), tasche.d)
      + [[-1.66, -3.5, -27], [-.82, -3.62, 24], [-1.24, -3.98, -5]].map(([x, y, w]) => `<g transform="translate(${x} ${y}) rotate(${w})">${P("M-.23 .6V-.4H.23V.6Z", "#fdfcf9") + P("M-.23 .6V-.4H-.02V.6Z", "#bcc5d2") + P("M-.23-.4A.23 .12 0 1 0 .23-.4A.23 .12 0 1 0-.23-.4Z", "#f1eee8") + P("M-.14-.4A.14 .065 0 1 0 .14-.4A.14 .065 0 1 0-.14-.4Z", "#8b8f9b")}</g>`).join("")
      + P(W("-2,-3.36! -1.2,-3.18 -.26,-3.32! -.2,-2.5 -.4,-2.1 -1.2,-2 -1.9,-2.14 -2.04,-2.5"), tasche.g) + P(W("-2,-2.9 -1.2,-2.5 -.24,-2.7! -.2,-2.5 -.4,-2.1 -1.2,-2 -1.9,-2.14 -2.04,-2.5"), tasche.s) + P("M-1.62-2.5A.46 .46 0 0 1-.7-2.5Z", "#fdf3e8") + Z("M-.34-3.3Q.3-3.9 .6-4.36", tasche.d, .17) });
  // der Arm am Lenker wird durch einen beweglichen ersetzt (radler() zeichnet ihn zuletzt)
  const fest = armbild({ von: [f(-.4 + .28 * Math.cos(21 * Math.PI / 180) + 1.62 * Math.sin(21 * Math.PI / 180)), f(-2.74 + .28 * Math.sin(21 * Math.PI / 180) - 1.62 * Math.cos(21 * Math.PI / 180))], bis: [1.34, -3], mantel: jacke, haut: HAUT[1], lang: .78 });
  if (!r.endsWith(fest)) throw new Error("zeitungsbote: Arm des Radlers hat sich geändert"); r = r.slice(0, -fest.length);
  const blatt = g => zeitung({ art: "rolle", g });
  return `<g style="--tp:${T.tp}s">` + `<g class="fu-zb-flug">${blatt(1)}</g>` + schatten(2.6) + r + dreh("fu-zb-arm", ...SCHULTER, `<g class="fu-zb-hand" transform="translate(1.42 -2.94) rotate(-40)">${blatt(1)}</g>` + arm) + `</g>`; };
// Flugbahn im Maßstab des Radlers: von der Hand weg (Zeit W), im Bogen nach hinten, am Boden bleibt das Blatt zurück
const WURF = .5, LANDE = .78, HANDX = 1.5, HANDY = -5.3, FALL = 4.75;
const BCSS = TRET + (() => { const dauer = (LANDE - WURF) * BT, ax = -BV / dauer, flug = t => { const s = (t - WURF) * BT; if (t <= WURF) return [HANDX, HANDY, -20, 1]; if (t <= LANDE) { const u = s / dauer; return [HANDX + .5 * ax * s * s, HANDY - 10 * u * (1 - u) + FALL * u * u, -20 - 700 * u, 1 - .3 * u]; } return [HANDX - .5 * BV * dauer - (s - dauer) * BV, HANDY + FALL, -720, .7]; };
  return spur("fu-zb-flug", 100, flug, (x, y, w, g) => `translate(${x}px,${y}px) rotate(${grad(w)}) scale(${g})`, [.12, .1, 9, .05]) + `.fu-zb-flug{opacity:0;animation:fu-zb-flug ${BT}s linear -1.7s infinite,fu-zb-da ${BT}s linear -1.7s infinite}@keyframes fu-zb-da{0%,49.9%{opacity:0}50%,92%{opacity:1}100%{opacity:0}}
.fu-zb-arm{animation:fu-zb-arm ${BT}s ease-in-out -1.7s infinite}@keyframes fu-zb-arm{0%,8%{transform:rotate(0deg)}22%,32%{transform:rotate(104deg)}42%{transform:rotate(112deg);animation-timing-function:cubic-bezier(.5,0,.9,.6)}50%{transform:rotate(-98deg);animation-timing-function:ease-out}57%{transform:rotate(-114deg)}74%,100%{transform:rotate(0deg)}}
.fu-zb-hand{opacity:0;animation:fu-zb-hand ${BT}s linear -1.7s infinite}@keyframes fu-zb-hand{0%,26.9%{opacity:0}27%,49.9%{opacity:1}50%,100%{opacity:0}}`; })();

// ---- Köpfchen ---- Kopf für kleine Fahrgäste und Kinder (Halbmesser .6, Mitte bei x/y), viel knapper als kopfbild(). haar = Haarfarbe, hut = Mützenfarbe,
// art: "muetze" (Bommelmütze) | "haube" (ohne Bommel, passt das ganze Jahr) | "kappe" | "sonne" (Sonnenhut) | "zopf" | "lang" | "" ; schlaeft = Auge zu. Die Formen stehen einmal in KOPFFORM und werden nur eingefärbt.
const FORMEN = { g: "M-.56-.05C-.56-.42-.3-.62 .04-.62C.36-.62 .55-.42 .55-.16Q.58 0 .69 .1Q.74 .22 .6 .24C.64 .5 .5 .62 .3 .62C-.1 .62-.56 .4-.56-.05Z", h: "M.5-.34C.24-.42 .1-.24 .04 .06Q-.08-.1-.2 0Q-.26 .1-.18 .2L-.36 .4C-.7 .14-.74-.36-.46-.64C-.12-.92 .48-.86 .56-.52Q.57-.4 .5-.34Z",
  z: "M-.44-.42C-.8-.6-1.06-.4-1.02 0C-1.04 .22-.94 .36-.84 .4C-.8 .1-.66 0-.5-.06Z", l: "M-.5-.4C-.78-.1-.74 .5-.82 .9Q-.4 1.02-.12 .8L.05-.2Z",
  m: "M-.68-.2C-.76-.68-.42-.92 0-.92C.44-.92 .7-.68 .66-.3Z", n: "M-.74-.36Q0-.54 .7-.46Q.8-.34 .72-.22Q0-.32-.68-.1Q-.82-.2-.74-.36Z", k: "M-.66-.2C-.74-.68-.4-.9 .02-.9C.44-.9 .66-.66 .66-.38Q1-.36 1.1-.18Q.7-.28 .3-.22Q-.2-.3-.66-.2Z", p: "M.3-.24Q.4-.36 .66-.38Q1-.36 1.1-.18Q.7-.28 .3-.24Z",
  s: "M-.56-.36C-.56-.8-.3-.96 .02-.96C.36-.96 .58-.78 .58-.42Q.9-.3 .98-.12Q0-.36-.96-.02Q-.86-.24-.56-.36Z", t: "M-.56-.36Q0-.56 .58-.42L.6-.34Q0-.44-.58-.24Z", o: "M-.25-.98A.19 .19 0 1 0 .13-.98A.19 .19 0 1 0-.25-.98Z", b: "M-.48 1.5C-.54 .8-.38 .44 0 .42C.4 .44 .54 .8 .48 1.5Z", c: "M-.48 1.5C-.54 .8-.38 .44 0 .42Q-.24 .8-.16 1.5Z" };
const kopfform = arten => `<defs>${[...arten].map(k => `<path id="fu-k-${k}" d="${pfad(FORMEN[k])}"/>`).join("")}<g id="fu-k-a">${E(.3, .25, .15, .11, "#dd6a5a", `opacity=".3"`)}<circle cx=".39" cy="-.04" r=".08" fill="${TINTE}"/></g></defs>`;
const fk = (k, farbe) => `<use href="#fu-k-${k}"${farbe ? ` fill="${farbe}"` : ""}/>`;
// rumpf = Farbe der Schultern (Rumpf bis 1,5 unter der Kopfmitte)
const koepfchen = ({ x, y, g = 1, s = 1, haut = HAUT[0], haar = "#4a3a2e", hut = "#d6a94a", art = "", schlaeft, w = 0, rumpf }) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s < 0 ? `-${g} ` : ""}${g})">` + (rumpf ? fk("b", rumpf) + fk("c", imSchatten(rumpf)) : "") + (w ? `<g transform="rotate(${w} -.1 .5)">` : "")
  + (art === "zopf" ? fk("z", haar) : art === "lang" ? fk("l", imSchatten(haar)) : "") + fk("g", haut) + fk("h", haar) + (schlaeft ? E(.3, .25, .15, .11, "#dd6a5a", `opacity=".3"`) + `<path fill="none" stroke="${TINTE}" stroke-width=".07" d="M.28-.02Q.38 .08 .5-.02"/>` : fk("a"))
  + (art === "muetze" || art === "haube" ? (art === "haube" ? "" : fk("o", misch(hut, "#fffdf8", .75))) + fk("m", hut) + fk("n", imSchatten(hut, .15)) : art === "kappe" ? fk("k", hut) + fk("p", imSchatten(hut, .2)) : art === "sonne" ? fk("s", hut) + fk("t", imSchatten(hut, .22)) : "") + (w ? "</g>" : "") + `</g>`;
// Rad, das einmal in <defs> steht (vorlage) und mehrmals rollt
const radvorlage = (id, r) => `<g id="${id}">${raedchen(0, r, 0)}</g>`, rollt = (id, x, r, d) => dreh("fu-dreh", x, -r, `<use href="#${id}" x="${x}"/>`, `--d:${d}s`);

// ---- Kehrmaschine ---- kompakte Maschine der Stadtreinigung: Kabine vorn, Kehrgutbehälter hinten, zwei Tellerbesen am Ausleger.
// Der Fahrer hört Musik und nickt mit. Vor ihm liegt Konfetti von der letzten Fastnacht.
const KV = 340 / 56;
const kehrmaschine = () => { const O = ton("#dc9450", .15), G = ton("#6d6861"), glas = "#c9dae0", faden = "#c9ae7c";
  // Tellerbesen: Nabe, Teller, dichter Borstenkranz; die Borsten wandern, als drehte er sich
  const besen = (x, c, kl) => { const n = q => f(x + q); return L(`M${x} -1.16V-.8`, "#57524c", .24) + F(`M${n(-.42)} -.86Q${x} -.98 ${n(.42)} -.86L${n(.66)} -.56H${n(-.66)}Z`, "#6b665f") + F(`M${n(-.66)} -.6Q${x} -.5 ${n(.66)} -.6L${n(1.02)} -.04Q${x} .12 ${n(-1.02)} -.04Z`, c)
    + `<g clip-path="url(#fu-km-b${kl})"><g class="fu-km-borste">${L(Array.from({ length: 15 }, (_, i) => `M${n(-1.05 + i * .15)} -.6L${n(-1.58 + i * .225)} .06`).join(""), imSchatten(c, .26), .07)}</g></g>` + L(`M${n(-.64)} -.58Q${x} -.48 ${n(.64)} -.58`, "#45413d", .1); };
  const klip = (x, kl) => `<clipPath id="fu-km-b${kl}"><path d="M${f(x - .66)} -.6H${f(x + .66)}L${f(x + 1.02)} -.04Q${x} .12 ${f(x - 1.02)} -.04Z"/></clipPath>`, rd = x => `<circle cx="${x}" cy="-.82" r=".82" fill="#45413d"/>` + dreh("fu-dreh", x, -.82, `<circle cx="${x}" cy="-.82" r=".5" fill="#d9d5cd"/>` + F([0, 1, 2, 3, 4].map(i => kreis(x + Math.sin(i * 1.257) * .31, -.82 - Math.cos(i * 1.257) * .31, .09)).join(""), "#7d786f") + `<circle cx="${x}" cy="-.82" r=".13" fill="#8f8a80"/>`, `--d:${umlauf(.82, KV)}s`);
  const schnipsel = [["#2c5aa8", "M0-.24L.24-.3L.28-.12L.05-.08ZM1.3-.12L1.48-.16L1.5-.02L1.34 0Z"], ["#f6f2ea", "M.6-.16L.82-.1L.76 .06L.55 .02ZM1.86-.34L2.04-.3L2-.18L1.84-.2Z"], ["#c8102e", "M1.05-.3L1.26-.37L1.32-.18L1.1-.14ZM.3-.02L.48-.06L.5 .06L.34 .08Z"], ["#edc14c", "M1.65-.15L1.87-.1L1.8 .06L1.6 .02ZM.4-.38L.58-.34L.54-.22L.38-.24Z"]];
  return `<defs>${klip(3.35, "a") + klip(4.15, "b")}</defs>` + E(0, 0, 4.6, .24, "#112", `opacity=".16"`)
    // Konfetti rollt dem Besen entgegen und verschwindet darunter
    + [0, 1, 2].map(i => `<g class="fu-km-konfetti" style="animation-delay:${f(-i * .42 - .1)}s">${schnipsel.map(([c, d], k) => `<path transform="translate(${f(k * .1 * (i - 1))} ${f(-.2 + ((i + k) % 3) * .05)})" fill="${c}" d="${d}"/>`).join("")}</g>`).join("")
    + besen(4.15, imSchatten(faden, .24), "b") + Z("M2.6-1.5L3.3-1.34H4.15V-1.1", "#57524c", .22)
    // Fahrgestell, Saugmund mit Schlauch
    + P("M-3.9-1.7H3V-.9H2.6L2.2-.6H-3.3L-3.9-1Z", G.g) + P("M-3.9-1.2H3V-.9H2.6L2.2-.6H-3.3L-3.9-1Z", G.d) + P("M-.95-.9H.55L.8-.1H-1.2Z", "#4a4540") + Z("M-1-.62H.62M-1.06-.4H.7", "#6b645a", .07)
    // Behälter mit gewölbter Haube, Stoß- und Warnstreifen
    + P("M-4.3-1.62C-4.46-2.6-4.44-3.7-4.2-4.5Q-4.08-4.96-3.5-5H-.1Q.3-5 .3-4.6V-1.62Z", O.g) + P("M-4.3-1.62C-4.46-2.6-4.44-3.7-4.2-4.5Q-4.08-4.96-3.5-5H-3.1C-3.6-4.7-3.66-3.4-3.56-2.5H.3V-1.62Z", O.s) + P("M-3.5-5H-.1Q.3-5 .3-4.6Q-1.6-4.78-4.14-4.66Q-4-4.98-3.5-5Z", O.l)
    + Z("M-3.5-4.2H-.3M-3.5-3.88H-.3", O.s, .11) + P("M-4.38-2.2H.3V-1.62H-4.3Z", "#f6f0e4") + F("M-4.37 -2.2h.5l-.5 .5ZM-3.3 -2.2h.58l-.58 .58h-.58ZM-2.14 -2.2h.58l-.58 .58h-.58ZM-.98 -2.2h.58l-.58 .58h-.58ZM.18 -2.2h.12v.46l-.12 .12h-.58Z", "#c8453f")
    // Mainzer Rad: zwei Räder, durch ein Kreuz verbunden
    + P("M-2.42-3.66H-1.3V-2.94C-1.3-2.6-1.6-2.46-1.86-2.36C-2.12-2.46-2.42-2.6-2.42-2.94Z", "#c8102e") + F(kreis(-2.06, -3.3, .2) + kreis(-1.62, -2.82, .2), "#f6f0e4") + L("M-2.06 -3.3L-1.62 -2.82M-1.94 -2.98L-1.74 -3.14", "#f6f0e4", .09) + F(kreis(-2.06, -3.3, .1) + kreis(-1.62, -2.82, .1), "#c8102e")
    + Z("M.1-4.5C.7-5 .3-3.2 .36-2.6C.4-1.9-.4-1.9-.3-1", "#5b564f", .3) + Z("M.24-4.5L.44-4.4M.24-3.9L.5-3.86M.2-3.3L.46-3.26M.22-2.7L.5-2.62", "#837c72", .06)
    // Kabine: Dach, Rückwand, Boden; dazwischen Glas mit dem Fahrer
    + P("M.72-5.1H2.62C2.96-4.4 3.3-3.2 3.4-2.3H.72Z", glas)
    + P("M.84-2.2V-3.5Q.86-3.9 1.06-3.9Q1.26-3.86 1.24-3.4L1.2-2.2Z", "#57524c") + P("M1.16-2.1C1.1-2.9 1.14-3.4 1.5-3.56C1.9-3.66 2.1-3.4 2.14-3L2.2-2.1Z", "#4f7f8c") + P("M1.16-2.1C1.1-2.9 1.14-3.4 1.5-3.56C1.34-3 1.5-2.6 1.6-2.1Z", imSchatten("#4f7f8c")) + Z("M1.72-3.14L2.2-2.6L2.72-2.84", "#5c8f9d", .32) + `<circle cx="2.74" cy="-2.86" r=".13" fill="${HAUT[1]}"/>` + Z("M2.66-2.4L2.9-3.1", "#3d3934", .12)
    + dreh("fu-km-nick", 1.6, -3.6, `<g transform="translate(1.72 -4.14) scale(.74)">${kopfbild({ haut: HAUT[1], haar: "#8a8078", bart: "kurz", hals: true })}<path fill="none" stroke="#35322f" stroke-width=".14" d="M-.1-.1C-.34-1 .3-1.1 .1-.84"/>${P("M-.34-.16Q-.1-.3 .06-.12Q.14 .12 .02 .32Q-.16 .44-.34 .3Q-.44 .06-.34-.16Z", "#c8102e")}</g>`)
    + F("M1.5 -5.1H2.1L1.5 -2.3H.95Z", "#fff", `opacity=".28"`) + P("M2.62-5.1L2.78-5.1C3.14-4.3 3.46-3.2 3.56-2.3H3.4C3.3-3.2 2.96-4.4 2.62-5.1Z", "#9fb6bf")
    + P("M.4-5.3H.8V-2.3H3.56Q3.72-1.9 3.66-1.5H.4Z", O.g) + P("M.4-1.9H3.68Q3.7-1.7 3.66-1.5H.4ZM.4-5.3H.54V-1.5H.4Z", O.s) + P("M.3-5.34Q.34-5.6 .7-5.62H2.7Q3.04-5.56 3.06-5.16Q1.7-5.28 .3-5.14Z", O.l) + P("M.3-5.24Q1.7-5.34 3.06-5.24V-5.1H.3Z", O.s) + Z("M1.9-2.3V-1.5M1.3-2.06H1.6", O.d, .07)
    + P("M3.36-2.12Q3.64-2.14 3.66-1.9Q3.66-1.74 3.4-1.74Q3.26-1.94 3.36-2.12Z", "#fff6dc") + P("M3.02-3.9H3.3V-3.2H3.06Z", "#57524c")
    // Rundumleuchte
    + P("M1.26-5.6H1.94V-5.74H1.26Z", "#57524c") + P("M1.34-5.72C1.32-6.2 1.44-6.26 1.6-6.26C1.76-6.26 1.88-6.2 1.86-5.72Z", "#e9a23a") + `<path class="fu-blink" style="--d:.55s" fill="#ffe59a" d="M1.4 -5.74C1.38 -6.1 1.5 -6.2 1.6 -6.2C1.72 -6.2 1.8 -6.1 1.8 -5.74Z"/>`
    + rd(-2.7) + rd(1.72) + besen(3.35, faden, "a")
    // ein Schnipsel ist immer entwischt
    + F("M-3.2 -5.04l.26 -.06l.05 .17l-.26 .05Z", "#2c5aa8") + F("M-.75 -4.98l.22 -.1l.08 .16l-.22 .08Z", "#f6f2ea"); };
const KCSS = `.fu-km-borste{animation:fu-km-borste .16s linear infinite}@keyframes fu-km-borste{from{transform:translate(.16px,0)}to{transform:translate(0,0)}}
.fu-km-konfetti{transform:translate(5px,0);animation:fu-km-konfetti 1.26s linear infinite}@keyframes fu-km-konfetti{0%{transform:translate(${f(3.9 + KV * 1.26)}px,0);opacity:0}14%{opacity:1}96%{opacity:1}100%{transform:translate(3.9px,0);opacity:0}}
.fu-km-nick{animation:fu-km-nick 4.8s ease-in-out infinite}@keyframes fu-km-nick{0%,10%,20%,30%,40%,50%,62%,100%{transform:rotate(-2deg)}5%,15%,25%,35%,45%,55%{transform:rotate(9deg)}80%{transform:rotate(-5deg)}}`;

// ---- Bimmelbahn ---- rote Lok mit zwei offenen Wagen. Alle schauen nach vorn, nur ein Kind nicht: Es winkt nach hinten.
const ZV = 350 / 62;
const bimmelbahn = () => { const R = ton("#c43a3f"), C = ton("#f4ead6", .1), M = ton("#dcb04f"), D = "#55504a", holz = ton("#b98a5a");
  // ein Wagen ist einmal gezeichnet und steht zweimal da; Räder und Leute kommen einzeln dazu. Er schaukelt ein wenig, die Räder nicht.
  const pf = [.16, 1.68, 3.2, 4.72].map(x => `M${x}-1.95V-4.2`).join("");
  const innen = P("M.1-4.3H4.8V-1.9H.1Z", "#7b6a5c", `opacity=".13"`) + Z("M.5-1.9L.42-2.9M2.02-1.9L1.94-2.9M3.54-1.9L3.46-2.9", holz.g, .2);
  const aussen = P("M0-2.04H4.88Q4.96-1.3 4.8-.72H.08Q-.08-1.3 0-2.04Z", C.g) + P("M-.02-1.14H4.9Q4.88-.9 4.8-.72H.08Q0-.9-.02-1.14Z", R.g) + P("M0-.92H4.86L4.8-.72H.08Z", R.s) + Z("M-.06-2.02H4.94", holz.l, .15) + Z("M.5-1.6H1.7M3.18-1.6H4.38", C.s, .09) + P("M1.98-1.32A.46 .46 0 0 1 2.9-1.32Z", R.g) + Z(pf, D, .11)
    // Dach mit Volant
    + P("M-.3-4.16Q2.44-4.96 5.18-4.16L5.14-3.98H-.26Z", R.l) + P("M-.3-4.16Q2.44-4.6 5.18-4.16V-3.98H-.3Z", R.g) + F(`M-.3 -3.99` + "q.228 .42 .457 0".repeat(12) + "Z", C.g) + F("M-.3 -3.99" + "q.228 .42 .457 0h.457".repeat(6) + "Z", R.s);
  const wagen = (x0, v, wer) => `<g transform="translate(${x0} 0)">` + Z("M4.8-.86H5.5", D, .14) + `<g class="fu-wipp" style="--d:.55s;--h:-.07px;--v:${v}s"><use href="#fu-bb-i"/>${wer}<use href="#fu-bb-w"/></g>` + [.95, 3.9].map(x => rollt("fu-bb-r", x, .46, umlauf(.46, ZV))).join("") + `</g>`;
  const sitzt = (i, k) => koepfchen({ x: .98 + i * 1.52, y: -3.04, g: .72, ...k });
  const kind = dreh("fu-bb-wink", .66, -2.3, L("M.66 -2.3L.2 -2.74L.1 -3.3", "#e0b64c", .24) + L("M.1 -3.34L.07 -3.5", HAUT[0], .2)) + koepfchen({ x: .9, y: -2.8, g: .66, s: -1, art: "kappe", hut: "#5b84b5", haar: "#8a5a34", rumpf: "#e0b64c" });
  return `${kopfform("ghzlkpstbc")}<defs>${radvorlage("fu-bb-r", .46) + radvorlage("fu-bb-q", .5)}<g id="fu-bb-i">${innen}</g><g id="fu-bb-w">${aussen}</g></defs>` + schatten(8.3, -3.7)
    + wagen(-12, 0, kind + sitzt(1, { haar: "#cfc8c0", art: "lang", haut: HAUT[2], rumpf: "#8a6a92" }) + sitzt(2, { hut: "#a9946c", art: "sonne", haar: "#9a9188", rumpf: "#5f8a72" }))
    + wagen(-6.45, -.3, sitzt(0, { haar: "#2f2620", haut: HAUT[1], rumpf: "#6b87a8" }) + sitzt(1, { haar: "#b5653a", art: "zopf", rumpf: "#d9a04c", s: -1, x: 2.36, w: 6 }) + sitzt(2, { hut: "#7f9fc0", art: "kappe", haut: HAUT[3], rumpf: "#7d9a6a", g: .58, y: -2.7, x: 4.05, w: -12 })
      // das Kleine zeigt aufs Wasser
      + L("M4.2 -2.3L4.66 -2.02L5.12 -2.5", "#6d8a5c", .22) + L("M5.12 -2.52L5.28 -2.72", HAUT[3], .18))
    // Lok: Führerhaus, Kessel, Dom, Schornstein, Lampe, Kuhfänger
    + P("M-.9-4.5H1.3V-.75H-.9Z", R.g) + P("M-.9-4.5H-.5V-.75H-.9ZM-.9-1.6H1.3V-.75H-.9Z", R.s) + P("M-.44-4.2H.94V-2.56H-.44Z", "#cfdde2") + `${koepfchen({ x: .24, y: -3.42, g: .64, art: "kappe", hut: "#47566e", haar: "#8a8078", rumpf: "#47566e" })}` + P("M-.44-2.62H.94V-2.5H-.44Z", M.s)
    + P("M-1.24-4.48Q.2-5.02 1.66-4.48V-4.3H-1.24Z", C.g) + P("M-1.24-4.46H1.66V-4.3H-1.24Z", C.s)
    + P("M1.3-3.02H3.9Q4.06-3.02 4.06-2.8V-1.42H1.3Z", R.g) + P("M1.3-3.02H3.9Q4.06-3.02 4.06-2.72H1.3Z", R.l) + P("M1.3-1.94H4.06V-1.42H1.3Z", R.s) + P("M1.62-3.04H1.78V-1.4H1.62ZM3.06-3.04H3.22V-1.4H3.06Z", M.g) + P("M4.02-2.94H4.2Q4.34-2.2 4.2-1.5H4.02Z", D)
    + P("M2-3C2-3.5 2.1-3.56 2.34-3.56C2.58-3.56 2.68-3.5 2.68-3Z", M.g) + P("M2-3C2-3.5 2.1-3.56 2.34-3.56Q2.14-3.4 2.18-3Z", M.s)
    + P("M3.36-3H3.84L3.9-4.2L4.14-4.5V-4.66H3.06V-4.5L3.3-4.2Z", D) + P("M3.06-4.66H4.14V-4.5L4.1-4.44H3.1L3.06-4.5Z", M.g) + P("M3.36-3H3.5L3.46-4.2L3.3-4.44H3.16L3.3-4.2Z", "#3b3733")
    + P("M-.9-1.46H4.3V-1.1H-.9Z", C.g) + P("M-.9-1.1H4.3V-.72H-.9Z", D) + P("M4.1-1.2L5.1-.16H4.1Z", R.g) + Z("M4.26-1L4.3-.2M4.5-.78L4.56-.2M4.74-.52L4.8-.2", R.d, .07) + P("M4.16-2.5H4.5Q4.66-2.3 4.5-2.06H4.16Z", M.s) + P("M4.46-2.52Q4.68-2.28 4.46-2.04Q4.34-2.28 4.46-2.52Z", "#fff6dc")
    + P("M.02-1.9A.4 .4 0 0 1 .82-1.9Z", C.g)
    // Glocke am Bügel
    + Z("M2.64-3.1V-3.9Q2.86-4.14 3.06-3.9", D, .07) + dreh("fu-bb-glocke", 2.86, -4, P("M2.78-4H2.94C3.04-3.86 3.02-3.66 3.14-3.52H2.58C2.7-3.66 2.68-3.86 2.78-4Z", M.l) + `<circle cx="2.86" cy="-3.48" r=".07" fill="${D}"/>`)
    + raedchen(.1, .62, umlauf(.62, ZV)) + [2.2, 3.5].map(x => rollt("fu-bb-q", x, .5, umlauf(.5, ZV))).join("")
    + [0, 1, 2].map(i => `<g class="fu-auf" style="--d:2.7s;--v:${f(-i * .9)}s;--x:-3.2px;--h:-1.7px;--o:1"><path fill="#fdfcf9" d="M3.1 -4.8a.3 .3 0 0 1 .1 -.55a.42 .42 0 0 1 .78 -.1a.33 .33 0 0 1 .12 .63Z"/><path fill="#b3bfcd" d="M3.1 -4.8a.3 .3 0 0 1 -.16 -.4q.24 .24 .5 .14t.44 -.06t.42 -.02a.33 .33 0 0 1 -.2 .32Z"/></g>`).join(""); };
const ZCSS = `.fu-bb-glocke{animation:fu-bb-glocke 4s ease-in-out -.4s infinite}@keyframes fu-bb-glocke{0%,46%,100%{transform:rotate(0deg)}4%,14%,24%{transform:rotate(26deg)}9%,19%,29%{transform:rotate(-26deg)}35%{transform:rotate(12deg)}40%{transform:rotate(-5deg)}}
.fu-bb-wink{animation:fu-bb-wink 5s ease-in-out infinite}@keyframes fu-bb-wink{0%,20%,64%,100%{transform:rotate(-14deg)}28%,44%,56%{transform:rotate(22deg)}36%,50%{transform:rotate(-8deg)}}`;

// ---- Entenfamilie ---- fünf Küken im Gänsemarsch. Das letzte entdeckt ein Stück Brezel, pickt, merkt, dass alle weg sind, und rennt hinterher.
// Die Küken trippeln genau so schnell, wie sie vorankommen; EP ist ein Drittel einer Strecke, damit der Trödler beim Wenden wieder in der Reihe ist.
const EG = 1.13, EV = 40 / 46 * 2 / EG, EP = f(46 / 6), EA = .26, EB = .47, EC = .72;
const KUEKEN = ente({ farbe: "#f0cf63", bauch: "#f8e7a8", gehen: false }).replace(/^<ellipse[^>]*\/>/, "").replace(/<path fill="#dc8336"[^>]*\/>/, ""), leib = `<use href="#fu-ek-k"/>`;      // ohne Füße und Schatten
const kueken = (v, w = 0) => {
  const fuss = (x, kl, c) => dreh(kl, x, -.44, F(`M${f(x - .08)} -.5h.16l-.01 .36l.3 .1v.04h-.46Z`, c)), paar = `<g class="fu-geht" style="--takt:.13s;animation:none">${fuss(.34, "fu-b2", "#c9702c") + fuss(.02, "fu-b1", "#dc8336")}</g>`;
  return schatten(.85) + paar + `<g class="fu-pendel" style="transform-box:fill-box;transform-origin:50% 100%;--w:4deg;--d:.13s;--v:${v}s">${w ? `<g transform="rotate(${w} .1 -.5)">${leib}</g>` : leib}</g>`; };
const troedler = () => { const fuss = (x, c, w = 0) => `<g transform="rotate(${w} ${x} -.44)">${F(`M${f(x - .08)} -.5h.16l-.01 .36l.3 .1v.04h-.46Z`, c)}</g>`, steht = fuss(.34, "#c9702c") + fuss(.02, "#dc8336");
  const lauf = (t, kl) => `<g class="fu-ek-${kl}"><g class="fu-geht" style="--takt:${t}s;animation:none">${dreh("fu-b2", .34, -.44, fuss(.34, "#c9702c")) + dreh("fu-b1", .02, -.44, fuss(.02, "#dc8336"))}</g></g>`;
  return schatten(.85) + lauf(.13, "geht") + `<g class="fu-ek-steht">${steht}</g>` + lauf(.09, "rennt") + dreh("fu-ek-leib", .1, -.5, leib + `<g class="fu-ek-rennt">` + dreh("fu-ek-flug", .2, -.9, P(W(".34,-.98 0,-1.16 -.5,-1.62 -.98,-1.6! -.86,-1.34! -1,-1.14! -.7,-1 -.66,-.8! -.2,-.66 .2,-.7"), "#e3ba4a") + P(W(".34,-.98 0,-1.16 -.42,-1.5 -.3,-1.1 0,-.86"), "#f6dd86")) + `</g>`); };
const brezel = Z("M-.34-.94C-.12-.6 .12-.52 .34-.22C.56 .02 .98-.22 .88-.62C.78-1.02 .4-1.1 0-1.1C-.4-1.1-.78-1.02-.88-.62C-.98-.22-.56 .02-.34-.22C-.12-.52 .12-.6 .34-.94", "#a5602c", .19) + Z("M-.72-.84C-.56-1.04-.3-1.12 0-1.12C.26-1.12 .5-1.06 .66-.92", "#d49a5c", .08) + F("M-.56 -1.08l.1 .03l-.03 .07l-.1 -.03ZM.36 -1.14l.1 .03l-.03 .07l-.1 -.03ZM-.1 -.6l.1 .03l-.03 .07l-.1 -.03ZM.84 -.5l.09 .03l-.03 .07l-.09 -.03Z", "#fdfaf0");
// Lichtkante auf Rücken und Scheitel, damit sich die braune Ente von der Hecke löst
const MUTTER = ente({ farbe: "#8f6c48", bauch: "#d6bf98" }).replace("--takt:.26s", "--takt:.3s").replace("<circle", P(W("-1.44,-1.17! -.6,-1.2 .1,-1.18 .44,-1.24! .3,-1.08 -.3,-1.1 -.9,-1.06|.47,-1.5! .6,-1.76 .84,-1.84 1.08,-1.74! .84,-1.72 .66,-1.62"), "#cdae82") + "<circle");
const entenfamilie = () => `<defs><g id="fu-ek-k">${KUEKEN}</g></defs><g transform="scale(${EG})"><g class="fu-ek-brezel">${am(-2.62, .02, .74, brezel)}</g>` + am(3.3, 0, 1.3, MUTTER) + [[1.16, .6, 0], [-.08, .53, -13], [-1.56, .58, 9], [-2.6, .54, 0]].map(([x, g, w], i) => am(x, 0, g, kueken(-i * .05, w))).join("") + `<g class="fu-ek-zurueck">${am(-3.7, 0, .6, troedler())}</g></g>`;
const ECSS = (() => { const weg = EV * (EB - EA) * EP, p = n => f(n * 100), an = (n, z = "linear") => `.fu-ek-${n}{animation:fu-ek-${n} ${EP}s ${z} infinite}`, zeig = (n, ...ab) => `${an(n)}@keyframes fu-ek-${n}{${ab.map(([t, o]) => `${p(t)}%{opacity:${o}}`).join("")}}`;
  return an("zurueck") + `@keyframes fu-ek-zurueck{0%,${p(EA)}%{transform:translate(0,0)}${p(EB)}%{transform:translate(${f(-weg)}px,0)}${p(EC)}%,100%{transform:translate(0,0)}}`
    + an("brezel") + `@keyframes fu-ek-brezel{0%{transform:translate(${f(EV * EP * EA)}px,0);opacity:0}15%{opacity:0}20%{opacity:1}78%{opacity:1}${p(.86)}%,100%{transform:translate(${f(-EV * EP * (.86 - EA))}px,0);opacity:0}}`
    + zeig("geht", [0, 1], [EA, 1], [EA + .001, 0], [EC, 0], [EC + .001, 1], [1, 1]) + `.fu-ek-steht,.fu-ek-rennt{opacity:0}` + zeig("steht", [0, 0], [EA, 0], [EA + .001, 1], [EB, 1], [EB + .001, 0], [1, 0]) + zeig("rennt", [0, 0], [EB, 0], [EB + .001, 1], [EC, 1], [EC + .001, 0], [1, 0])
    + an("leib", "ease-in-out") + `@keyframes fu-ek-leib{0%,${p(EA)}%{transform:rotate(0deg)}30%{transform:rotate(38deg)}33%{transform:rotate(12deg)}36%{transform:rotate(38deg)}39%{transform:rotate(0deg)}44%{transform:rotate(-9deg)}49%{transform:rotate(9deg)}${p(EC - .02)}%{transform:rotate(11deg)}${p(EC + .04)}%,100%{transform:rotate(0deg)}}
.fu-ek-flug{animation:fu-ek-flug .12s ease-in-out infinite alternate}@keyframes fu-ek-flug{from{transform:rotate(-16deg)}to{transform:rotate(26deg)}}`; })();

// ---- Fuchs ---- schnürt mit einem Ring Fleischworscht davon, bleibt stehen, schaut einen direkt an und geht weiter.
const FP = 9, FGEH = .68, FTAKT = .51, FVW = 2 * 1.4 * Math.sin(24 * Math.PI / 180) * 1.25 / (FTAKT / 2), FV = FVW * FGEH, FD = f(280 / FV);
const wurstring = (x, y, g = 1) => { const c = ton("#b5543f"); return `<g transform="translate(${x} ${y}) scale(${g})">` + Z("M-.1 0C-.6 .1-.74 .62-.5 .96C-.24 1.3 .3 1.3 .54 .94C.76 .58 .6 .1 .14 0", c.d, .32) + Z("M-.1-.02C-.58 .08-.7 .6-.47 .92C-.22 1.24 .28 1.24 .5 .9C.7 .56 .56 .1 .14-.02", c.g, .23) + Z("M-.56 .44C-.54 .74-.34 1 0 1.03", c.l, .07) + Z("M-.08-.04L-.02-.2M.12-.04L.1-.2", "#efe2c8", .09) + `</g>`; };
const fuchsstueck = () => { const fell = "#cf7d42", weiss = "#f6ecdf", dunkel = "#4a342b";
  const tier = fuchs({ farbe: fell, gehen: false, klKopf: "fu-fx-kopf" }).replace(/class="fu-b([12])"/g, 'class="fu-fx-b$1"').replace(/(<g class="fu-fx-kopf")/, `<g class="fu-fx-seite">${wurstring(2.72, -1.62, .62)}</g>$1`);
  // Kopf von vorn auf kurzem Hals mit weißem Brustfell: schmale Schnauze, weiße Backen, beide Ohren. Der Ring klemmt unter dem Oberkiefer.
  const sch = imSchatten(weiss, .16);
  const vorn = P(W(".86,-2.05 1.3,-2.3 1.9,-2.2 2.2,-1.8 2.16,-1.4 1.9,-1.02 1.56,-.82! 1.3,-1 1,-1.3"), fell) + P(W("1.2,-1.66 2.18,-1.7 2.12,-1.3 1.84,-.96 1.56,-.74! 1.36,-.98 1.2,-1.3"), weiss) + P(W("1.1,-1.64 2.2,-1.66 2.02,-1.32 1.68,-1.14 1.34,-1.28"), imSchatten(weiss, .17))
    + `<g transform="translate(1.7 -2.16) scale(.86)">` + P(W("-.74,-.3 -.82,-1.16! -.1,-.56|.74,-.3 .82,-1.16! .1,-.56"), fell) + P(W("-.8,-.82 -.82,-1.16! -.52,-.9|.8,-.82 .82,-1.16! .52,-.9"), dunkel) + P(W("-.64,-.42 -.68,-.84! -.3,-.54|.64,-.42 .68,-.84! .3,-.54"), "#e6c3ac")
    + P(W("0,-.66 .5,-.52 .78,-.1 .98,.22! .56,.42 .2,.66 0,.7 -.2,.66 -.56,.42 -.98,.22! -.78,-.1 -.5,-.52"), fell) + `<g transform="translate(0 .56)">${wurstring(0, 0, .74)}</g>` + P(W(".98,.22! .6,.46 .24,.78 0,.86 -.24,.78 -.6,.46 -.98,.22! -.5,.12 -.18,.22 0,.1 .18,.22 .5,.12"), weiss) + P(W("-.98,.22! -.6,.46 -.24,.78 0,.86 -.2,.66 -.56,.36|.24,.78 0,.86 -.24,.78 0,.76"), sch) + P(W("-.2,-.6 0,-.64 .2,-.6 .1,-.1 .14,.3 0,.36 -.14,.3 -.1,-.1"), misch(fell, "#fff0dc", .2))
    + P(W("-.16,.48 0,.44 .16,.48 .09,.65 0,.7 -.09,.65"), "#35302e") + Z("M0 .68V.76M0 .76Q-.08 .82-.16 .78M0 .76Q.08 .82 .16 .78", "#8d7466", .045)
    + dreh("fu-fx-lid", 0, .02, `<circle cx="-.36" cy=".02" r=".11" fill="#2c2a2e"/><circle cx=".36" cy=".02" r=".11" fill="#2c2a2e"/><circle cx="-.33" cy="-.02" r=".037" fill="#fff"/><circle cx=".39" cy="-.02" r=".037" fill="#fff"/>`) + `</g>`;
  return `<g class="fu-fx-hull">${am(0, 0, 1.25, `<g transform="translate(0 .05)">${tier}<g class="fu-fx-blick">${vorn}</g></g>`)}</g>`; };
const FCSS = (() => { const v = 5 - (FGEH + .13) * FP, n = Math.round(FP * FGEH / FTAKT), p = x => Math.round(x * 1000) / 10, weg = f((FVW - FV) * FP * FGEH / 2), bein = (name, halb) => { const k = ["0%{transform:rotate(0deg) scale(1,1)}"];
    for (let i = 0; i < n; i++) { const t = q => p((i + q) / n * FGEH); if (halb) { k.push(`${t(.25)}%{transform:rotate(-${i ? 24 : 20}deg) scale(1,1)}`, `${t(.75)}%{transform:rotate(23deg) scale(1,1)}`); if (i < n - 1) k.push(`${t(1)}%{transform:rotate(0deg) scale(1,.8)}`); }
      else { k.push(`${t(.25)}%{transform:rotate(23deg) scale(1,1)}`, `${t(.5)}%{transform:rotate(0deg) scale(1,.8)}`, `${t(.75)}%{transform:rotate(-24deg) scale(1,1)}`); } }
    k.push(`${p(FGEH)}%,100%{transform:rotate(0deg) scale(1,1)}`); return `@keyframes ${name}{${k.join("")}}`; }, an = (kl, z = "linear") => `.fu-fx-${kl}{animation:fu-fx-${kl} ${FP}s ${z} ${f(v)}s infinite}`, a = p(FGEH + .025), b = p(FGEH + .03), c = p(.97), d = p(.975);
  return an("hull") + `@keyframes fu-fx-hull{0%,100%{transform:translate(${-weg}px,0)}${p(FGEH)}%{transform:translate(${weg}px,0)}}` + an("b1") + an("b2") + bein("fu-fx-b1", 0) + bein("fu-fx-b2", 1)
    + `.fu-fx-kopf,.fu-fx-seite{animation:fu-fx-seite ${FP}s linear ${f(v)}s infinite}@keyframes fu-fx-seite{0%,${a}%{opacity:1}${b}%,${c}%{opacity:0}${d}%,100%{opacity:1}}` + `.fu-fx-blick{opacity:0}` + an("blick") + `@keyframes fu-fx-blick{0%,${a}%{opacity:0}${b}%,${c}%{opacity:1}${d}%,100%{opacity:0}}`
    + an("lid") + `@keyframes fu-fx-lid{0%,84%,87%,100%{transform:scale(1,1)}85.5%{transform:scale(1,.1)}}`; })();

// ---- Kitawagen ---- Krippenwagen mit fünf Kindern: Eines winkt, eines schläft. Vorneweg sichert ein Großer mit der Kelle den Weg.
const KITV = 42 / 44 * 2;
const kitawagen = () => { const B = ton("#6f9ea0"), H = ton("#d2a86c"), D = "#5f5b55";
  const kind = (x, y, rumpf, k) => koepfchen({ x, y, g: .82, rumpf, ...k });
  const reihe = (d, v, innen) => `<g class="fu-wipp" style="--d:${d}s;--h:-.1px;--v:${v}s">${innen}</g>`;
  return kopfform("ghkpstbc") + `<defs>${radvorlage("fu-kw-r", .64)}</defs>` + geht(-4.5, { mantel: "#96708a", kopf: "dutt", haar: "#8a4a2e", hose: "#4f5a70", armV: [1.42, -3.02], armH: [1.3, -2.94] }, 1.3, ...schritt(KITV, 1.3))
    + schatten(3.4, 1) + Z("M-1.7-1.3L-2.5-3.7Q-2.58-3.9-2.8-3.92", D, .16) + P("M-1.55-3.2H3.75V-1.2H-1.55Z", B.d)
    // hintere Bank
    + reihe(.72, 0, dreh("fu-kw-wink", 3.05, -3.4, hand({ x: 3.62, y: -5.02, u: [-.3, -1], haut: HAUT[1] }) + P("M3.3-3.1L2.86-3.5L3.5-4.26L3.46-4.78L3.84-4.82Q4-4.36 3.86-4.1Z", "#d98f5a") + P("M3.3-3.1L3.16-3.28L3.74-4.14L3.66-4.8L3.84-4.82Q4-4.36 3.86-4.1Z", "#b87747")) + kind(-.35, -4.05, "#8a79a8", { hut: "#c8102e", art: "kappe", haar: "#6b4a2e" }) + kind(1.22, -4.4, "#d8b65a", { s: -1, haut: HAUT[3], haar: "#2f2620" }) + kind(2.85, -4.02, "#d98f5a", { haut: HAUT[1], hut: "#6f9dc4", art: "sonne", haar: "#3b2a22" }))
    // vordere Bank
    + reihe(.72, -.36, kind(-1, -3.3, "#7d9a6a", { hut: "#ecc868", art: "sonne", haar: "#a8713c" }) + kind(.7, -3.2, "#b9808c", { hut: "#f3ead6", art: "sonne", haar: "#b5653a", schlaeft: true, w: 20, haut: HAUT[2] }))
    // Kasten aus Holz mit Zierleiste, Tür und Sonne
    + P("M-1.85-2.5H4L3.82-.92Q3.8-.78 3.6-.78H-1.4Q-1.62-.78-1.64-.92Z", B.g) + P("M-1.73-1.5H3.9L3.82-.92Q3.8-.78 3.6-.78H-1.4Q-1.62-.78-1.64-.92Z", B.s) + Z("M-1.9-2.5H4.06", H.g, .3) + Z("M.06-2.3V-.84M2-2.3V-.84", B.d, .07) + P("M.52-1.38A.5 .5 0 0 1 1.52-1.38Z", "#f0cf63") + Z("M.3-1.56L.44-1.52M.44-2L.56-1.88M1.02-2.18V-2.02M1.6-2L1.48-1.88M1.74-1.56L1.6-1.52", "#f0cf63", .09)
    + [-.72, 2.86].map(x => rollt("fu-kw-r", x, .64, umlauf(.64, KITV))).join("")
    + geht(6.3, { mantel: "#d9a04c", hose: "#4b5261", kopf: "kappe", hut: "#6a93bd", haar: "#6b4a2e", armV: [1.3, -4.1], armH: [-.55, -2.5], inHand: Z("M1.3-3.8V-5.2", "#f6f2ea", .14) + `<circle cx="1.3" cy="-5.75" r=".58" fill="#f6f2ea"/><circle cx="1.3" cy="-5.75" r=".42" fill="#c8102e"/>` }, .92, ...schritt(KITV, .92, .6)); };
const KWCSS = `.fu-kw-wink{animation:fu-kw-wink 4.2s ease-in-out infinite}@keyframes fu-kw-wink{0%,34%,86%,100%{transform:rotate(4deg)}42%,58%,74%{transform:rotate(26deg)}50%,66%{transform:rotate(-8deg)}}`;

// ---- Kinderwagen ---- Der Vater schiebt mit einer Hand und hält sich mit der anderen am Kaffee fest. Das Kind ist längst wach und liest Zeitung.
const WV = 42 / 40 * 2;
const wagenstueck = () => geht(-2.6, { mantel: "#7e8f74", hose: "#56617a", kopf: "kurz", haar: "#3b2e26", haut: HAUT[1], bart: "kurz", armV: [1.34, -4.02], armH: [.9, -3.02], inHand: becher({ x: 1.42, y: -3.68, dampf: true }) }, 1.3, ...schritt(WV, 1.3))
  + kopfform("ghmn") + am(.8, 0, 1.3, schatten(1.9) + koepfchen({ x: .1, y: -2.84, g: .66, s: -1, art: "haube", hut: "#efd9a0", haar: "#d9b27a", haut: HAUT[2] })
    // das Blatt schräg vor sich, beide Händchen am Rand, die Augen sieht man
    + `<g class="fu-wg-blatt"><g transform="rotate(-13 -.9 -2.7)">${zeitung({ x: -.98, y: -2.86, g: .66 })}<circle cx="-.55" cy="-2.62" r=".14" fill="${HAUT[2]}"/><circle cx="-.6" cy="-3.2" r=".12" fill="${imSchatten(HAUT[2], .1)}"/></g></g>` + kinderwagen({ farbe: "#5b7fa0", decke: "#ecd9a8", d: umlauf(.52, WV, 1.3) }))
  // die schiebende Hand greift um den Bügel
  + am(-2.6, 0, 1.3, P("M.5-3.24L.84-3.2L.86-2.9L.5-2.86Z", "#6b7b62") + hand({ x: 1, y: -3.05, u: [1, .14], haut: HAUT[1] }));
const WCSS = `.fu-wg-blatt{animation:fu-wg-blatt 7s ease-in-out -.5s infinite}@keyframes fu-wg-blatt{0%,12%,44%,100%{transform:translate(0,0) rotate(0deg)}20%,36%{transform:translate(.3px,-.22px) rotate(4deg)}50%{transform:translate(0,.08px) rotate(-1.5deg)}}`;

// Jede Fahrt beginnt so, dass das Stück in den ersten Sekunden links vom Logo zu sehen ist und dort auch aufführt, was es kann.
export default [
  // Eine Nilgans verteidigt ihr Ufer gegen die Joggerin
  { n: "joggerin", ort: "ufer", platz: "ufer-weg",
    bild: fahrt(am(1.5, 0, 1.3, joggerin()) + `<g class="fu-ng-nah">${am(-3.5, 0, GG, nilgans())}</g>`, { von: 500, bis: 780, d: 28, y: FUSS }), css: JCSS + GCSS },
  // Heimweg vom Markt mit Weck, Worscht un Woi
  { n: "radfahrer", ort: "ufer", platz: "ufer-weg", zeit: "fsh",
    bild: fahrt(am(0, 0, 1.25, radfahrer(19)), { von: 480, bis: 800, d: 19, y: FUSS }), css: RCSS },
  // Zeitungsbote: wirft im Vorbeifahren gerollte Boniblätter
  { n: "zeitungsbote", ort: "ufer", platz: "ufer-weg", stufe: 2,
    bild: fahrt(am(0, 0, 1.25, bote()), { von: 480, bis: 800, d: 22, y: FUSS }), css: BCSS, kalender: { zeit: 3.5 } },
  // Kehrmaschine der Stadtreinigung
  { n: "kehrmaschine", ort: "ufer", platz: "ufer-weg", wetter: "sbr",
    bild: fahrt(kehrmaschine(), { von: 470, bis: 810, d: 56, y: FUSS }), css: KCSS },
  // Bimmelbahn für Ausflügler
  { n: "bimmelbahn", ort: "ufer", platz: "ufer-weg", zeit: "fs", stufe: 2,
    bild: fahrt(bimmelbahn(), { von: 465, bis: 815, d: 62, y: FUSS }), css: ZCSS },
  // Mit Schlips und Aktentasche auf dem Brett ins Amt
  { n: "skater", ort: "ufer", platz: "ufer-weg", zeit: "fsh",
    bild: fahrt(am(0, 0, SG, skater()), { von: 500, bis: 780, d: 24, y: FUSS }), css: SCSS, kalender: { zeit: 3.5 } },
  // Entenmutter mit Küken; das letzte trödelt an einer Brezel und rennt hinterher
  { n: "entenfamilie", ort: "ufer", platz: "ufer-weg", zeit: "f", wetter: "sbr", spiegeln: true,
    bild: hinher(entenfamilie(), { von: 712, bis: 752, d: 46, y: FUSS }), css: ECSS, kalender: { zeit: 2.6 } },
  // Fuchs mit Fleischworscht, bleibt stehen und schaut her
  { n: "fuchs", ort: "ufer", platz: "ufer-weg", zeit: "hw", wetter: "sbn", stufe: 2,
    bild: fahrt(fuchsstueck(), { von: 500, bis: 780, d: FD, y: FUSS }), css: FCSS, kalender: { css: ".fu-fx-hull{animation:none}" } },
  // Krippenwagen einer Kita: Erzieherin schiebt, ein Kind geht mit der Kelle voraus
  { n: "kitawagen", ort: "ufer", platz: "ufer-weg", zeit: "fsh", spiegeln: true,
    bild: hinher(kitawagen(), { von: 714, bis: 756, d: 44, y: FUSS }), css: KWCSS },
  // Vater mit Kaffee, das Kind liest Zeitung
  { n: "kinderwagen", ort: "ufer", platz: "ufer-weg", spiegeln: true,
    bild: hinher(wagenstueck(), { von: 712, bis: 754, d: 40, y: FUSS }), css: WCSS },
];
