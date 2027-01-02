// Festmotive. Je Motiv: wo (himmel | vorn | stadt | ufer | wasser | buehne), teile (fertige Elemente mit class="f f-<name>"), css (eigene Regeln,
// Klassen beginnen mit f-<name>), kalender (o = Hintergrund im Fundstück-Kalender, m = Bild ohne die Hüllen f / f-h; k-ohne = zählt beim Einpassen nicht).
import { f, kreis, zufall, himmel, packe } from "./teile.mjs";
import { pfad, misch, imSchatten } from "../funde/hilfen.mjs";

// In den Regeln steht hinter animation: ein Leerzeichen – daran erkennt intro-feste.mjs (regelnFuer) die Keyframes, die in die Motivdatei gehören.

// ---- Werkzeug ----
// K: weiche geschlossene Formen durch Punkte "x,y x,y …" (mehrere mit | getrennt); ein ! hinter dem Punkt macht eine Ecke
const punkte = t => t.trim().split(/\s+/).map(p => { const [x, y, w] = p.replace("!", "").split(",").map(Number); return { x, y, w, e: p.endsWith("!") }; });
const bahn = (P, offen) => { const n = P.length, q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e || offen && (!i || i === n - 1)) return [0, 0];
    const d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`;
  for (let i = 0; i < (offen ? n - 1 : n); i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36;
    d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }
  return pfad(d); };
export const K = t => t.split("|").map(x => bahn(punkte(x))).join("");
// Schlauch entlang einer Mittellinie "x,y,breite …" (Geweih, Zipfel, Hals); Breite 0 = Spitze
const schlauch = t => t.split("|").map(z => { const P = punkte(z), n = P.length, l = [], r = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / d * p.w / 2, ny = (b.x - a.x) / d * p.w / 2;
    if (!p.w) { l.push({ x: p.x, y: p.y, e: true }); return; } l.push({ x: p.x + nx, y: p.y + ny }); r.unshift({ x: p.x - nx, y: p.y - ny }); }); return bahn([...l, ...r]); }).join("");
const P = (d, farbe, mehr = "") => `<path fill="${farbe}" d="${d}"${mehr ? " " + mehr : ""}/>`;
const S = (d, farbe, w, mehr = "") => `<path fill="none" stroke="${farbe}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"${mehr ? " " + mehr : ""}/>`;
const verlauf = (id, r, stufen) => `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${r}">${stufen.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? "" : ` stop-opacity="${a}"`}/>`).join("")}</radialGradient>`;

// ---- Feuerwerk ----
// Jeder Funke fliegt eine Wurfbahn: erst schnell nach außen, dann zieht ihn das Gewicht nach unten. Gezeichnet wird das letzte Stück dieser Bahn als
// Tropfen, der nach außen dicker wird; die Farbe kommt aus EINEM Verlauf um die Mitte. strahlen = viele Bahnen als ein Pfad.
const ort = ([w, r, g], u) => [Math.cos(w) * r * u, Math.sin(w) * r * u + g * u * u];
const strahl = (b, u0, u1, w0, w1) => { const [x0, y0] = ort(b, u0), [x1, y1] = ort(b, u1), h = (u1 - u0) / 2, cx = x0 + Math.cos(b[0]) * b[1] * h, cy = y0 + (Math.sin(b[0]) * b[1] + 2 * b[2] * u0) * h;
  const n = (ax, ay, bx, by, q) => { const l = Math.hypot(bx - ax, by - ay) || 1; return [-(by - ay) / l * q / 2, (bx - ax) / l * q / 2]; }, a = n(x0, y0, cx, cy, w0), m = n(x0, y0, x1, y1, (w0 + w1) / 2), e = n(cx, cy, x1, y1, w1);
  return pfad(`M${f(x0 + a[0])} ${f(y0 + a[1])}Q${f(cx + m[0])} ${f(cy + m[1])} ${f(x1 + e[0])} ${f(y1 + e[1])}A${f(w1 / 2)} ${f(w1 / 2)} 0 0 0 ${f(x1 - e[0])} ${f(y1 - e[1])}Q${f(cx - m[0])} ${f(cy - m[1])} ${f(x0 - a[0])} ${f(y0 - a[1])}Z`); };
const faecher = (n, r, g, seed, streu = .2) => { const z = zufall(seed); return Array.from({ length: n }, (_, i) => { const w = (i + .5 + (z() - .5) * .55) * 2 * Math.PI / n - Math.PI / 2; return [w, r * (1 - streu * z()), g * (.85 + z() * .3)]; }); };
const punkteAuf = (B, u, g, jeder = 1, rest = 0) => B.filter((_, i) => i % jeder === rest).map((b, i) => { const [x, y] = ort(b, u + (i % 3) * .05); return kreis(x, y, g * (i % 2 ? .75 : 1)); }).join("");
const ZACK = (x, y, g) => pfad(`M${f(x)} ${f(y - g)}Q${f(x)} ${f(y)} ${f(x + g)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + g)}Q${f(x)} ${f(y)} ${f(x - g)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - g)}Z`);
// Nachglühen: Was verglüht, fällt als kurzer dünner Tropfen auf derselben Bahn weiter, jeder Funke unterschiedlich weit
const rieseln = (B, seed, jeder, rest, w = .34) => { const z = zufall(seed); return B.filter((_, i) => i % jeder === rest).map(([a, r, g]) => { const u = .8 + z() * .42, q = [a + (z() - .5) * .12, r, g + 3]; return strahl(q, u, u + .09 + z() * .12, .05, w * (.7 + z() * .5)); }).join(""); };
// Ablauf einer Rakete (8 s): steigen, Blitz, Büschel geht auf und sinkt, dann glimmen die Funken nach und rieseln; dazwischen bleibt der Himmel leer
const rakete = (v, farbe, buesch, glut, glut2) => `<g style="--v:${v}s"><g class="f-feuerwerk-auf"><path fill="${farbe}" opacity=".45" d="M-.16 0C-.5 4 .5 7 .1 12C.9 7 0 4 .3 0Z"/><path fill="${farbe}" d="${kreis(.07, 0, .5, .7)}"/></g>`
  + `<circle class="f-feuerwerk-blitz" r="7" fill="url(#f-feuerwerk-hof)"/><g class="f-feuerwerk-buesch">${buesch}</g><g class="f-feuerwerk-glut"><g class="f-feuerwerk-flirr">${glut}</g><g class="f-feuerwerk-flirr f-feuerwerk-flirr2">${glut2}</g></g></g>`;
const sterne = (B, n, r, u, g) => B.filter((_, i) => i % n === r).map(q => ZACK(...ort(q, u), g)).join("");
const WEIDE = (() => { const a = faecher(29, 19, 8, 5, .3), b = faecher(19, 12.5, 5.2, 9, .34);
  return rakete(-7, "#c98a2e", `<defs>${verlauf("f-feuerwerk-hof", 7, [[0, "#fffdf2"], [.35, "#fff2c8", .8], [1, "#ffe9b0", 0]])}${verlauf("f-feuerwerk-gold", 23, [[.04, "#f6dc97", 0], [.3, "#f2cc6c", .8], [.62, "#e2a83e"], [1, "#b8761e"]])}</defs>`
    + P(b.map(q => strahl(q, .16, 1, .1, .46)).join(""), "url(#f-feuerwerk-gold)", `opacity=".8"`) + P(a.map(q => strahl(q, .16, 1, .1, .62)).join("") + punkteAuf(a, .5, .2, 2), "url(#f-feuerwerk-gold)"),
    P(rieseln(a, 4, 2, 0), "#c98a2e") + P(sterne(a, 6, 1, 1.16, 1.2), "#dfa33a"), P(rieseln(a, 8, 2, 1) + rieseln(b, 6, 2, 0, .28), "#dfa33a") + P(sterne(b, 5, 2, 1.1, 1), "#c98a2e")); })();
const PAEONIE = (() => { const a = faecher(32, 18.5, 2.4, 21, .14), b = faecher(19, 11.5, 1.6, 33, .16), c = faecher(9, 5.2, .6, 41, .2);
  return rakete(-1.7, "#6f86b8", `<defs>${verlauf("f-feuerwerk-blau", 20, [[.15, "#c9d6ee", 0], [.45, "#9db4de", .7], [.8, "#6d8cc6"], [1, "#4a69a8"]])}${verlauf("f-feuerwerk-rose", 13, [[.1, "#f3cdd8", 0], [.5, "#e39ab0", .85], [1, "#c9607f"]])}</defs>`
    + P(a.map(q => strahl(q, .42, 1, .08, .76)).join(""), "url(#f-feuerwerk-blau)") + P(b.map(q => strahl(q, .4, 1, .08, .66)).join(""), "url(#f-feuerwerk-rose)") + P(c.map(q => kreis(...ort(q, 1), .42)).join(""), "#e3b04a"),
    P(rieseln(a, 14, 2, 0, .4), "#5f7dba") + P(sterne(a, 7, 2, 1.1, 1.2), "#7f9ace"), P(rieseln(a, 18, 2, 1, .4), "#86a0d2") + P(rieseln(b, 16, 2, 0), "#c9607f") + P(sterne(a, 9, 5, 1.05, 1), "#7f9ace")); })();
// Die dritte zeichnet das Mainzer Doppelrad an den Himmel
const DOPPELRAD = (() => { const m = [9.3, 8.5], R = 8.2, w0 = Math.atan2(m[1], m[0]); let d = "", naben = "", ring = [];
  // kleiner Komet: Kopf bei (x, y), der Schweif zeigt zur Nabe (nx, ny) und hängt ein wenig durch
  const komet = (x, y, nx, ny, l, g) => { const q = Math.hypot(x - nx, y - ny) || 1, ux = (x - nx) / q, uy = (y - ny) / q; return `M${f(x - uy * g)} ${f(y + ux * g)}L${f(x - ux * l)} ${f(y - uy * l - .2)}L${f(x + uy * g)} ${f(y - ux * g)}A${g} ${g} 0 0 1 ${f(x - uy * g)} ${f(y + ux * g)}Z`; };
  for (const s of [-1, 1]) { const cx = s * m[0], cy = s * m[1]; naben += kreis(cx, cy, .85);
    for (let i = 0; i < 24; i++) { const w = i * Math.PI / 12 + w0, x = cx + Math.cos(w) * R, y = cy + Math.sin(w) * R; d += komet(x, y, cx, cy, 1.7, .5); ring.push([x, y]); }
    for (let i = 0; i < 6; i++) { const w = i * Math.PI / 3 + w0, c = Math.cos(w), e = Math.sin(w); for (const q of [.34, .6]) d += komet(cx + c * R * q, cy + e * R * q, cx, cy, 1.6, .42); } }
  for (const t of [-3, -1.4, 1.4, 3]) d += kreis(Math.cos(w0) * t, Math.sin(w0) * t, .5); for (const t of [-3.4, -1.75, 0, 1.75, 3.4]) d += kreis(-Math.sin(w0) * t, Math.cos(w0) * t, .5);
  const fall = (r, l) => ring.filter((_, i) => i % 3 === r).map(([x, y]) => `M${f(x - .05)} ${f(y + .8)}L${f(x - .26)} ${f(y + l)}A.26 .26 0 0 0 ${f(x + .26)} ${f(y + l)}L${f(x + .05)} ${f(y + .8)}Z`).join("");
  return rakete(-4.3, "#c8102e", P(d, "#cb2540") + P(naben, "#e3a93c"), P(fall(0, 2.4), "#cb2540"), P(fall(1, 3), "#da6476") + P(ring.filter((_, i) => i % 9 === 4).map(([x, y]) => ZACK(x, y + 2, 1.1)).join(""), "#da6476")); })();
const FEUERWERK_CSS = `.f-feuerwerk-auf,.f-feuerwerk-blitz,.f-feuerwerk-buesch,.f-feuerwerk-glut{transform-box:view-box;transform-origin:0 0;animation: f-feuerwerk-auf 8s linear var(--v,0s) infinite}
.f-feuerwerk-blitz{animation-name: f-feuerwerk-blitz}.f-feuerwerk-buesch{animation-name: f-feuerwerk-buesch}.f-feuerwerk-glut{animation-name: f-feuerwerk-glut}
.f-feuerwerk-flirr{animation: f-feuerwerk-flirr .42s ease-in-out infinite alternate}.f-feuerwerk-flirr2{animation-delay:-.42s;animation-duration:.56s}
@keyframes f-feuerwerk-auf{0%{transform:translate(0,30px) scale(1,.5);opacity:0;animation-timing-function:cubic-bezier(.2,.6,.5,1)}2%{opacity:1}11%{transform:translate(0,0) scale(1,1);opacity:1}13%,100%{transform:translate(0,-.6px) scale(1,.2);opacity:0}}
@keyframes f-feuerwerk-blitz{0%,10.5%{transform:scale(.1);opacity:0}12%{transform:scale(1);opacity:1}19%,100%{transform:scale(1.5);opacity:0}}
@keyframes f-feuerwerk-buesch{0%,11%{transform:translate(0,0) scale(.05);opacity:0;animation-timing-function:cubic-bezier(.1,.75,.25,1)}12%{opacity:1}26%{transform:translate(0,.3px) scale(.96);opacity:1}40%{opacity:1}58%{transform:translate(0,1.6px) scale(1.04);opacity:0}100%{transform:translate(0,1.6px) scale(1.04);opacity:0}}
@keyframes f-feuerwerk-glut{0%,24%{transform:translate(0,-.6px) scale(.96);opacity:0}36%{opacity:1}62%{opacity:.95}88%,100%{transform:translate(.8px,5px) scale(1.05);opacity:0}}
@keyframes f-feuerwerk-flirr{from{opacity:.35}to{opacity:1}}`;

// ---- Dreikönigsstern ----
// Gefalteter Stern, leicht geneigt: Die lange Zacke weist nach links unten auf den Dom. Jede Zacke hat eine helle und eine dunkle Flanke. Der Schweif
// kommt schmal aus der Mitte und löst sich in Strähnen auf; darauf reiten drei verschiedene Kronen, die letzte rutscht schon.
const zacken = (Z, ri, b) => { let hell = "", dunkel = ""; for (const [grad, l] of Z) { const w = grad * Math.PI / 180, p = (a, r) => `${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}`;
    for (const s of [-1, 1]) { const q = w + s * Math.PI / 2, d = `M0 0L${p(w + s * b, ri)}L${p(w, l)}Z`; if (-Math.cos(q) - 1.2 * Math.sin(q) > 0) hell += d; else dunkel += d; } } return [hell, dunkel]; };
const KRONEN = [[26.2, 9.2, 1.6, -3], [37.2, 11.1, 1.3, 7], [48.4, 16.1, 1.36, 24]];
// Kronen um 0/0, rund 4 breit: Zackenkrone, Bügelkrone mit Kappe, flacher Reif mit Steinen. Das Licht kommt vom Stern, also von links.
const KREIF = "M-1.65 .45Q0 1.05 1.65 .45L1.58 1.2Q0 1.8 -1.58 1.2Z", KREIF_S = "M.5 .7Q1.15 .65 1.65 .45L1.58 1.2Q1.1 1.42 .5 1.48Z";
const KRONENBILD = [
  P("M-1.65 .5L-2.15 -1.15L-1.2 -.25L-1 -1.5L-.35 -.1L0 -1.7L.35 -.1L1 -1.5L1.2 -.25L2.15 -1.15L1.65 .5Q0 1.1 -1.65 .5Z", "#e3ad42") + P("M0 -1.7L.35 -.1L1 -1.5L1.2 -.25L2.15 -1.15L1.65 .5Q.9 .78 .1 .8Z", "#c98e2e") + P(KREIF, "#edc468") + P(KREIF_S, "#c48b30")
    + P(kreis(-2.15, -1.25, .27) + kreis(-1, -1.62, .27) + kreis(0, -1.84, .32) + kreis(1, -1.62, .27) + kreis(2.15, -1.25, .27), "#d79b34") + P(kreis(-.95, 1.02, .2, .22) + kreis(.95, 1.02, .2, .22), "#b8455a") + P(kreis(0, 1.16, .24), "#5b7fae"),
  P("M-1.6 .6C-1.95 -.7 -1.1 -1.6 0 -1.5C1.1 -1.6 1.95 -.7 1.6 .6Q0 1.2 -1.6 .6Z", "#b85a6a") + P("M.3 -1.5C1.3 -1.45 1.9 -.6 1.6 .6L.5 .8C1 -.2 .9 -1 .3 -1.5Z", "#9a4458") + S("M-1.6 .5C-2.1 -.8 -1.2 -1.95 0 -1.5C1.2 -1.95 2.1 -.8 1.6 .5M0 -1.5V.7", "#e6b44c", .34) + S("M0 -1.5C1.2 -1.95 2.1 -.8 1.6 .5", "#cf9636", .34) + P(KREIF, "#edc468") + P(KREIF_S, "#c48b30") + P(kreis(0, -1.85, .36), "#edc468") + P("M-.11 -2.95H.11V-2.7H.38V-2.48H.11V-2.1H-.11V-2.48H-.38V-2.7H-.11Z", "#cf9636") + P(kreis(-.9, 1.03, .18) + kreis(0, 1.16, .18) + kreis(.9, 1.03, .18), "#fbf3df"),
  P("M-1.95 -.15Q0 -1 1.95 -.15L1.6 .5Q0 1 -1.6 .5Z", "#a8742c") + P("M-1.95 -.2L-1.5 .05L-1.25 -.55L-.95 .22L-.35 .32L0 -.5L.35 .32L.95 .22L1.25 -.55L1.5 .05L1.95 -.2L1.7 1Q0 1.75 -1.7 1Z", "#e3ad42") + P("M.35 .32L.95 .22L1.25 -.55L1.5 .05L1.95 -.2L1.7 1Q1.1 1.3 .4 1.37Z", "#c48b30") + S("M-1.7 .45Q0 1.1 1.7 .45", "#f3d68c", .16) + P(kreis(-1.05, .83, .19) + kreis(1.05, .83, .19), "#5f8f6c") + P(kreis(0, .98, .22), "#b8455a")];
const STERN = (() => { const [h1, d1] = zacken([[-80, 9.6], [10, 8.6], [100, 13.6], [190, 7.8]], 2.5, Math.PI / 4), [h2, d2] = zacken([[-35, 5.3], [55, 5.1], [145, 5.3], [235, 5]], 1.75, .62);
  // Strähne "Winkel, Länge, Breite, Bogen": beginnt spitz in der Sternmitte, ist nach gut einem Drittel am breitesten und läuft spitz aus
  const straehne = ([w, l, b, k]) => { const c = Math.cos(w), s = Math.sin(w), q = (x, y) => `${f(12 + c * x - s * y)} ${f(12.6 + s * x + c * y)}`; return `M${q(.6, 0)}C${q(l * .3, -b)} ${q(l * .62, k * .3 - b)} ${q(l, k)}C${q(l * .62, k * .3 + b * .7)} ${q(l * .3, b * .8)} ${q(.6, 0)}Z`; };
  const SCHLEIER = [[-.02, 33, 2.5, 1.2], [.17, 47, 3.1, 3], [.36, 37, 2.5, 4]], A = [[.01, 39, .95, 1.8], [.15, 46, 1.25, 2.8], [.3, 42, 1.1, 3.8], [.47, 25, .75, 3]], B = [[-.09, 26, .7, 1], [.08, 33, .8, 2], [.22, 38, 1, 3.2], [.39, 31, .8, 3.6]];
  const zug = (B, kl, mehr = "") => `<path class="f-stern-schweif${kl}" fill="url(#f-stern-zug)"${mehr} d="${B.map(straehne).join("")}"/>`, z = zufall(29), staub = [0, 1].map(() => Array.from({ length: 11 }, () => { const r = 11 + z() * 32, w = .02 + z() * .36 + r * .0022; return [12 + Math.cos(w) * r, 12.6 + Math.sin(w) * r, .17 + z() * .17]; }).filter(([x, y]) => KRONEN.every(([a, b, g]) => Math.hypot(a - x, b - y) > 2.6 * g)));
  return `<defs><radialGradient id="f-stern-zug" gradientUnits="userSpaceOnUse" cx="12" cy="12.6" r="47"><stop offset=".08" stop-color="#e0a638" stop-opacity=".95"/><stop offset=".45" stop-color="#eabb58" stop-opacity=".68"/><stop offset=".8" stop-color="#f0cd80" stop-opacity=".3"/><stop offset="1" stop-color="#f3d791" stop-opacity="0"/></radialGradient><radialGradient id="f-stern-hof"><stop offset="0" stop-color="#fff0b8" stop-opacity=".95"/><stop offset=".5" stop-color="#fdeab8" stop-opacity=".45"/><stop offset="1" stop-color="#fdeab8" stop-opacity="0"/></radialGradient></defs>`
    + `<circle class="f-stern-hof" cx="12" cy="12.6" r="13" fill="url(#f-stern-hof)"/>` + `<path fill="url(#f-stern-zug)" opacity=".42" d="${SCHLEIER.map(straehne).join("")}"/>` + zug(A, "") + zug(B, " f-stern-schweif2")
    + staub.map((s, i) => `<path class="f-stern-schweif f-stern-schweif${i + 2}" fill="#d0902c" d="${s.map(([x, y, g], j) => j % 4 ? kreis(x, y, g) : ZACK(x, y, g * 3.4)).join("")}"/>`).join("")
    + KRONEN.map(([x, y, g, w], i) => `<g transform="translate(${x} ${y}) rotate(${w}) scale(${g})"><g class="f-stern-krone" style="animation-delay:${f(-i * 1.1)}s">${KRONENBILD[i]}</g></g>`).join("")
    + `<g transform="translate(12 12.6)">${P(h2, "#e6b145")}${P(d2, "#bd7f26")}${P(h1, "#fae097")}${P(d1, "#d79833")}<path class="f-stern-blitz" fill="#fffbe9" opacity="0" d="${ZACK(0, 0, 4)}"/></g>`; })();
const STERN_CSS = `.f-stern-hof,.f-stern-blitz{transform-box:fill-box;transform-origin:50% 50%;animation: f-stern-hof 3.6s ease-in-out infinite alternate}.f-stern-blitz{animation: f-stern-blitz 5.2s ease-in-out infinite}
.f-stern-schweif{animation: f-stern-schweif 2.6s ease-in-out infinite alternate}.f-stern-schweif2{animation-delay:-1.3s}.f-stern-schweif3{animation-duration:3.4s;animation-delay:-2s}
.f-stern-krone{transform-box:fill-box;transform-origin:50% 50%;animation: f-stern-krone 3.3s ease-in-out infinite alternate}
@keyframes f-stern-hof{from{transform:scale(.86);opacity:.7}to{transform:scale(1.06);opacity:1}}
@keyframes f-stern-blitz{0%,52%,100%{transform:scale(.35) rotate(0deg);opacity:0}64%{transform:scale(1) rotate(8deg);opacity:1}80%{transform:scale(.5) rotate(20deg);opacity:0}}
@keyframes f-stern-schweif{from{opacity:.55}to{opacity:1}}
@keyframes f-stern-krone{from{transform:translate(-.3px,.35px) rotate(-5deg)}to{transform:translate(.3px,-.35px) rotate(6deg)}}`;

// ---- Schlitten ----
// Rentier, Blick nach rechts gezeichnet (Mitte des Leibs bei 0/0), Galopp: gestreckter Sprung, dann alle Beine unter dem Bauch. Jedes Bein hat zwei Glieder.
const REN = { f: "#8b6c55", l: "#a98a70", s: "#6d5342", d: "#584438", hell: "#efe5d6", hs: "#d3c3b1", huf: "#3a322f", horn: "#b8946c", hornD: "#927152" };
const nimm = (id, mehr = "") => `<use href="#f-schlitten-${id}"${mehr ? " " + mehr : ""}/>`;
const gelenk = (kl, x, y, innen, v = "") => `<g class="f-schlitten-${kl}" style="${v}transform-origin:${f(x)}px ${f(y)}px">${innen}</g>`;
const bein = (kl, x, y, kx, ky, farbe, socke, v) => gelenk(kl + "o", x, y, gelenk(kl + "u", x + kx, y + ky, `<g transform="translate(${f(x + kx)} ${f(y + ky)})">${nimm(kl + "u", `fill="${farbe}"`)}${nimm("so", `fill="${socke}"`)}${nimm("hf")}</g>`) + nimm(kl + "o", `fill="${farbe}" x="${f(x)}" y="${f(y)}"`), v + ";");
const VO = "-.95,-1.2 .8,-1.4 .95,.2 .5,1.5 .4,2.75 -.36,2.75 -.5,1.4 -1,.2", VU = "-.36,-.15 .38,-.15 .28,1.1 .24,2.3 .36,3 -.34,3 -.25,2.2 -.28,1.1", HO = "-1.5,-1.3 1.2,-1.2 1.5,.3 .5,1.6 -.37,2.95 -1,2.8 -.85,1.4 -1.55,.3", HU = "-.36,-.3 .3,-.1 .3,1.1 .26,2.3 .38,3 -.34,3 -.24,2.1 -.32,1.1";
const GEWEIH = "6,-4.9,.62 5.1,-6.2,.52 4.4,-7.9,.46 4.8,-9.5,.4 6,-10.6,0|4.45,-8.3,.34 3.5,-9.3,.3 3.3,-10.5,0|4.9,-6.7,.34 3.7,-7.2,.28 2.9,-8,0|4.9,-9.6,.3 4.6,-10.5,.24 4.9,-11.3,0|6.1,-5.2,.5 7,-6.3,.46 7.9,-6.7,0|6.9,-6.2,.3 7.1,-7,.26 7.5,-7.5,0";
// Was an beiden Tieren gleich ist, steht einmal in <defs>
const REN_TEILE = Object.entries({
  vo: `<path d="${K(VO)}"/>`, vu: `<path d="${K(VU)}"/>`, ho: `<path d="${K(HO)}"/>`, hu: `<path d="${K(HU)}"/>`, so: `<path d="${K("-.3,2.15 .29,2.15 .35,2.85 -.32,2.9")}"/>`, hf: P(K("-.38,2.8! .38,2.75! .68,3.5! -.42,3.55!"), REN.huf), gw: `<path d="${schlauch(GEWEIH)}"/>`,
  leib: ""
    // Wedel, Leib, heller Spiegel und Bauch
    + P(K("-4.2,-1.3 -5,-2.2 -5.9,-2.1 -5.5,-1.2 -4.6,-.3"), REN.hell)
    + P(K("-4.7,-.5 -4.3,-1.6 -2.9,-2.05 -.4,-1.75 1.9,-2.05 3.3,-2.9 4.7,-4.1 5.7,-4.6 6.6,-3.5 5.9,-2.2 5.1,-.9 4.5,.7 3.1,1.5 1,1.45 -1,.95 -3,1.1 -4.4,.5"), REN.f)
    + P(K("-4.3,-1.6 -2.9,-2.05 -.4,-1.75 1.9,-2.05 3.3,-2.9 4.5,-3.95! 3.6,-2.3 2,-1.45 -.4,-1.15 -2.9,-1.4"), REN.l)
    + P(K("4.5,.7 3.1,1.5 1,1.45 -1,.95 -2.6,1.08! -1.2,.35 .8,.75 2.8,.7"), REN.s)
    + P(K("-4.75,-.6 -4.35,-1.5 -3.9,-.8 -3.9,.2 -4.4,.5"), REN.hell),
  keule: P(K("-4.5,-1.1 -2.9,-1.6 -1.9,-.7 -2.3,.5 -3.4,1.1 -4.3,.3"), REN.f),
  kopf: ""
    // Mähne am Hals
    + P(K("6.3,-3.3 6.1,-2.3! 5.9,-2.1 5.8,-1.2! 5.4,-1.2 5.2,-.1! 4.7,-.4 4.3,.4! 3.9,-.5 3.8,-1.7 4.5,-3 5.4,-3.9"), REN.hell)
    + P(K("4.3,.4! 3.9,-.5 3.8,-1.7 4.5,-3 5,-3.5! 4.7,-2.2 4.6,-1.2"), REN.hs)
    // Ohr hinten, Kopf, Maul
    + P(K("5.5,-4.7 4.5,-5 3.9,-4.5! 4.7,-4.1"), REN.s)
    + P(K("5.1,-3.9 5.5,-4.9 6.4,-5.2 7.1,-4.8 7.9,-4.1 8.9,-3.7 9.15,-3.05 8.7,-2.6 7.7,-2.65 6.7,-2.9 5.8,-3"), REN.f)
    + P(K("5.8,-3 6.7,-2.9 7.7,-2.65 8.7,-2.6 9.1,-2.95! 8,-3.15 6.9,-3.5 5.8,-3.7"), REN.hs) + P(K("5.5,-4.85 6.4,-5.2 7.1,-4.8 7.9,-4.1! 7,-4.45 6.2,-4.75"), REN.l)
    + P(kreis(6.95, -4.15, .24, .27), "#2c2a2e") + P(kreis(7.02, -4.24, .08), "#fdfcf9"),
  geschirr: ""
    // Geschirr: Brustgurt, Bauchgurt, Glöckchen
    + P(K("2.3,-2.25! 3,-2.65! 4,-1.1 4.95,-.3! 4.65,.5! 3.3,-.7"), "#b5303e") + P("M.5 -1.82L1.3 -1.92Q1.55 -.2 1.35 1.48L.55 1.38Q.8 -.2 .5 -1.82Z", "#b5303e") + P("M1 -1.88L1.3 -1.92Q1.55 -.2 1.35 1.48L1.05 1.44Q1.25 -.2 1 -1.88Z", "#8f2330")
    + P(kreis(4.3, .1, .36) + kreis(3.3, -1, .3) + kreis(1, -2.05, .36), "#e3ac3c"),
}).map(([n, x]) => x.replace(/^<path (?=[^>]*\/>$)/, `<path id="f-schlitten-${n}" `).replace(/^(?!<path id)(.*)$/, `<g id="f-schlitten-${n}">$1</g>`)).join("");
const rentier = (rot, v) => { const V = `--v:${v}s`, F = `--v:${f(v + .09)}s`;
  return `<g class="f-schlitten-leib" style="${V}">`
    + bein("h", -2.7, .1, -.65, 2.8, REN.d, REN.hs, F) + bein("v", 3.7, .5, 0, 2.65, REN.d, REN.hs, F)
    + nimm("gw", `fill="${REN.hornD}" transform="translate(.9 .25)"`)
    + nimm("leib")
    + bein("h", -3.2, -.1, -.65, 2.8, REN.f, REN.hell, V) + nimm("keule")
    + bein("v", 3.3, .4, 0, 2.65, REN.f, REN.hell, V)
    + nimm("kopf")
    + P(rot ? kreis(9, -3.3, .62) : K("8.6,-3.85 9.1,-3.65 9.2,-3.05 8.8,-2.9 8.55,-3.3"), rot ? "#d3273c" : "#3a322f") + (rot ? P(kreis(8.85, -3.52, .18), "#f0909a") : "")
    + nimm("gw", `fill="${REN.horn}"`)
    + nimm("geschirr") + `</g>`; };
const ROT = "#b93344", ROT_S = "#8f2533", ROT_L = "#d15c66", GOLD = "#e0ac45", GOLD_S = "#b27c27";
const SCHLITTEN = (() => {
  const gespann = (x, y, rot, v) => `<g transform="translate(${x} ${y}) scale(-1.14 1.14)">${rentier(rot, v)}</g>`;
  const wanne = "49.4,13.6 49,12.3 49.9,11.3 51.3,11.7 52.1,13.3 53.4,14.7 56.5,15.2 60,14.8 62.6,13.2 64.2,10.3 65.6,7.8 67.8,6.9 69.2,8 68.7,9.3 67.7,9.9! 67.8,13.2 66.8,16.9 64,19 59,19.6 53.6,19.4 50.3,17.8 48.8,15.6";
  return `<defs>${REN_TEILE}</defs><g class="f-schlitten-zug">`
    // Zugleinen hängen durch
    + S("M49.8 14.5Q43 16.2 34 13.4M27 13.6Q21 15.6 13.5 13.6", "#7d5b45", .3)
    + gespann(11.4, 12.6, true, -.25) + gespann(32, 12.3, false, -.62)
    + S("M52.2 11.1Q45 12.8 38.4 9.7Q34 10.3 30.9 9.9M26.6 11.2Q21.5 12.8 17.4 9.9Q14 10.5 10.3 10.3", "#7d5b45", .22)
    + `<g class="f-schlitten-wiege">`
    // hintere Kufe
    + S("M50.2 20.4Q47.5 20.3 47.6 18.4M50.2 20.4H66.5", "#8a6a3a", .5)
    // Sack: grober Stoff, oben schauen Päckchen, Brezel und eine Flasche Wein heraus
    + `<g transform="translate(1.8 .2) rotate(9 62 7)">${P("M59.7 2.9L62.7 1.9L63.9 5.6L60.9 6.6Z", "#7d98ad")}${P("M62.7 1.9L63.9 5.6L62.9 5.95L61.7 2.23Z", "#63809a")}${P("M60.9 2.5L61.5 2.3L62.7 6L62.1 6.2Z", "#f0e6d4")}</g>`
    + P("M64.6 .8L65.8 .95L65.65 2.3Q66.8 2.9 66.6 4.4L66.2 8L63.3 7.6L63.8 4Q64 2.7 64.5 2.2Z", "#5d7a5b") + P("M65.3 .9L65.8 .95L65.65 2.3Q66.8 2.9 66.6 4.4L66.2 8L65.4 7.9L65.8 4.4Q65.9 3 65.1 2.4Z", "#48624a") + P("M64.6 .5L65.85 .65L65.75 1.6L64.48 1.45Z", "#8e2f4a") + P("M63.85 4.3L66.45 4.65L66.2 6.6L63.6 6.3Z", "#f0e6d4")
    + `<g transform="translate(60.4 4.5) rotate(-6) scale(.98)">${S("M-.9 1.35C-.6 .7 .2 .4 .45 -.5C.6 -1.3 1 -1.75 1.5 -1.7C2.3 -1.6 2.5 -.5 2.1 .4C1.7 1.3 .9 1.8 0 1.8C-.9 1.8 -1.7 1.3 -2.1 .4C-2.5 -.5 -2.3 -1.6 -1.5 -1.7C-1 -1.75 -.6 -1.3 -.45 -.5C-.2 .4 .6 .7 .9 1.35", "#9c5c28", .62)}${S("M-2.1 -.2C-2.4 -1.1 -1.9 -1.9 -1.2 -1.55M1.1 -1.6C1.7 -1.8 2.2 -1.1 2.1 -.3", "#c68745", .24)}${P(kreis(-2.1, 0, .1) + kreis(-1.5, -1.65, .1) + kreis(1.5, -1.65, .1) + kreis(2.15, .05, .1) + kreis(0, .25, .1), "#fbf4e6")}</g>`
    + P(K("58.2,14.5 57.7,10.8 58.3,8.2 59,6.6 60.5,6.1 63,6.3 65.8,6.9 66.7,8.8 67.2,11.5 66.5,15"), "#a98b68") + P(K("66.7,8.8 67.2,11.5 66.5,15 62.5,15! 64.5,11.5 64.8,8 65.8,6.9"), "#8a6e50") + P(K("58.6,7.3 61,7.5 63.5,7.3 66.3,7.8 65.9,6.7 63,6 60.3,5.8"), "#c4a882") + P("M60.3 8.3Q60.1 10.5 60.8 12.5Q59.7 10.5 60.3 8.3ZM63.2 8.2Q63.5 10.5 62.9 12.8Q62.7 10.5 63.2 8.2Z", "#8a6e50")
    // der Nikolaus
    + P(K("53.3,16 53.5,12.6 54.3,10.4 56,9.7 57.8,10.5 58.6,13 58.7,16"), ROT) + P(K("56.9,9.9 57.8,10.5 58.6,13 58.7,16 56.6,16! 57.2,12.5"), ROT_S)
    + P(K("53.9,7.4 55,6.8 56.9,7.4 57,8.9 56,9.9 54.2,9.6 53.7,8.6"), "#eccaac") + P(K("55.7,7.4 57.2,7.3 58.1,8.2 57.7,9.7 56.3,9.9! 56.2,8.6"), "#f6f1e8") + P(kreis(54.7, 8.25, .17, .2), "#2c2a2e") + P(kreis(55.15, 8.8, .42, .3), "#e2a08c") + S("M54.3 7.8Q54.7 7.55 55.15 7.75", "#fdfcf9", .24)
    + P(K("54,9.3! 55,9.4 56.2,9.3 57.3,8.3! 57.6,10.2 56.5,11.8 54.9,12.9! 53.8,11.8 53.5,10.3"), "#f6f1e8") + P(K("57.3,8.3! 57.6,10.2 56.5,11.8 54.9,12.9! 55.9,11.3 56.3,9.7"), "#dcd6d2") + P(K("53.1,9.5! 53.9,8.85 55.2,9.05 56.1,9.8! 54.9,10 54,9.7"), "#fdfcf9") + P(kreis(53.7, 8.6, .46, .4), "#d98f80")
    + P(K("54.1,7.3! 54.3,5.6 55.8,4.7 57.3,4.9 58.7,6 59.7,6.3 60.2,7.2 59,7.7 57.8,7.3 57,7.7!"), ROT) + P(K("57,7.7! 57.8,7.3 59,7.7 60.2,7.2 59.7,6.3! 58.5,6.7 57.4,6.1 56.3,6.9"), ROT_S) + P(kreis(60.2, 7.3, .72), "#f6f1e8") + P(K("53.7,7.3 54,6.7 55.7,6.9 57.1,7.4 57.3,8.1 56.8,8.4 55.3,7.9 53.9,7.9"), "#f6f1e8")
    // Arm mit den Zügeln
    + P(schlauch("57,11.3,1.9 55.8,13.4,1.8 53.7,11.8,1.3"), ROT_L) + P(kreis(52.5, 10.9, .8), "#4f5a52") + P(schlauch("53.8,12,1.75 53.1,11.4,1.75"), "#f6f1e8")
    // Wanne: geschwungen, innen hell abgesetzt
    + P(K(wanne), ROT) + P(K("48.8,15.6 50.3,17.8 53.6,19.4 59,19.6 64,19 66.8,16.9 67.8,13.2 67.7,9.9! 66.3,13.6 64.3,16.3 60,17.7 54.5,17.6 51,16.6"), ROT_S)
    + P(K("65.6,7.8 67.8,6.9 69.2,8 68.7,9.3 67.7,9.9! 68.3,8.6 67.3,8.1 65.9,9.1 64.7,11.4 63.1,13.8 60,15.5! 56.5,15.8 53.1,15.3 51.5,13.8 50.7,12.4 50,12.6 49.9,13.5! 49.1,13.4 49,12.3 49.9,11.3 51.3,11.7 52.1,13.3 53.4,14.7 56.5,15.2 60,14.8 62.6,13.2 64.2,10.3"), GOLD)
    + S("M54 17.2C56.5 15.9 58 18.6 60 17.1C61.5 15.9 63 17.6 64.6 15.4", GOLD, .34) + P(kreis(53.7, 17.3, .34) + kreis(64.7, 15.2, .34), GOLD)
    // Kufe mit Schnecke vorn, zwei geschwungene Stützen
    + S("M53 19Q52.3 20.3 53 21.8M63.5 18.8Q64.3 20.2 63.5 21.8", GOLD_S, .62) + S("M69 20.6Q68 21.9 65.5 21.9H50Q45.9 21.9 45.8 18.7Q45.9 16.7 47.5 16.9Q48.6 17.2 48.2 18.3Q47.7 18.9 47.2 18.4", GOLD_S, .72) + S("M65.5 21.7H50Q46.2 21.7 46 18.7", GOLD, .26)
    // Laterne am Bug
    + `<g class="f-schlitten-laterne"><circle cx="48" cy="12.9" r="2.6" fill="url(#f-schlitten-schein)"/></g>` + S("M49.7 11.4Q48.7 10.3 48 11.3", GOLD_S, .28) + P("M47.3 11.9L48 11.2L48.7 11.9V14H47.3Z", "#fbe3a0") + P("M47.1 11.9L48 11L48.9 11.9ZM47.1 13.9H48.9V14.35H47.1Z", "#5b4a3a")
    + `</g></g>`.replace(/^/, `<defs><radialGradient id="f-schlitten-schein"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></radialGradient></defs>`); })();
// Die doppelte Klasse braucht es, weil die Datei eines später geladenen Himmelsmotivs die Grundregel .f-h>svg noch einmal mitbringt und die Fahrt sonst anhält.
const SCHLITTEN_CSS = `.f-schlitten.f-schlitten>svg{animation: i-ein 1s ease 1.6s both,f-fahrt 18s linear 1.6s infinite}
.f-schlitten-vo,.f-schlitten-vu,.f-schlitten-ho,.f-schlitten-hu,.f-schlitten-leib{transform-box:view-box;animation: f-schlitten-vo 1.05s ease-in-out var(--v,0s) infinite}
.f-schlitten-vu{animation-name: f-schlitten-vu}.f-schlitten-ho{animation-name: f-schlitten-ho}.f-schlitten-hu{animation-name: f-schlitten-hu}.f-schlitten-leib{transform-origin:0 0;animation-name: f-schlitten-leib}
.f-schlitten-zug{animation: f-schlitten-zug 5.2s ease-in-out infinite alternate}
.f-schlitten-wiege{transform-box:fill-box;transform-origin:45% 100%;animation: f-schlitten-wiege 2.1s ease-in-out infinite alternate}
.f-schlitten-laterne{animation: f-schlitten-laterne 1.7s ease-in-out infinite alternate}
@keyframes f-schlitten-vo{0%,100%{transform:rotate(-66deg)}50%{transform:rotate(38deg)}}
@keyframes f-schlitten-vu{0%,45%,100%{transform:rotate(4deg)}72%{transform:rotate(98deg)}88%{transform:rotate(40deg)}}
@keyframes f-schlitten-ho{0%,100%{transform:rotate(46deg)}50%{transform:rotate(-52deg)}}
@keyframes f-schlitten-hu{0%,72%,100%{transform:rotate(12deg)}26%{transform:rotate(-58deg)}50%{transform:rotate(-12deg)}}
@keyframes f-schlitten-leib{0%,100%{transform:translate(0,-.35px) rotate(-3deg)}50%{transform:translate(0,.45px) rotate(3.5deg)}}
@keyframes f-schlitten-zug{from{transform:translate(0,-.9px) rotate(-.8deg)}to{transform:translate(0,.9px) rotate(.8deg)}}
@keyframes f-schlitten-wiege{from{transform:rotate(-1.4deg)}to{transform:rotate(1.4deg)}}
@keyframes f-schlitten-laterne{from{opacity:.55}to{opacity:1}}`;

// ---- Fledermäuse ----
// Flughaut in drei Feldern (die Morgensonne scheint ein wenig hindurch), Arm und Finger als Knochen. Vier verschiedene Tiere: eines legt sich in die Kurve,
// eines schleppt seinen Kürbiseimer voll Süßem, eines fliegt von der Seite gesehen vorbei, und das letzte hat nur Augen für den Eimer.
const FELL = "#5b4a46", FELL_H = "#84706a", KNOCHEN = "#43373f", HAUT1 = "#5f505a", HAUT2 = "#716069", HAUT3 = "#84737c";
// Die Haut reicht innen bis unter den Leib, damit beim Abschlag kein Spalt aufgeht
const SCHWINGE = P("M-.6 -1.2Q3.8 -1.5 6.2 -4.3Q11.5 -4.3 15 .5Q11.7 .2 10.5 3.9Q8.5 2 6.1 4.7Q3.6 2.9 -.9 4.1Z", HAUT3) + P("M6.2 -4.3Q9 -1.2 10.5 3.9Q8.5 2 6.1 4.7Q3.6 2.9 -.9 4.1L-.6 -1.2Q3.8 -1.5 6.2 -4.3Z", HAUT2) + P("M6.2 -4.3Q6.7 .5 6.1 4.7Q3.6 2.9 -.9 4.1L-.6 -1.2Q3.8 -1.5 6.2 -4.3Z", HAUT1)
  + P("M.4 -1Q2.4 -.3 3.3 .1Q4.6 -1.5 5.9 -4.3Q5.7 -5 6.1 -5.6Q6.5 -5.2 6.45 -4.55Q11.6 -4.6 15 .5Q11.3 -3.9 6.7 -3.95Q9.4 -1 10.5 3.9Q8.8 -.6 6.4 -3.5Q6.9 .8 6.1 4.7Q6.3 .8 5.85 -3Q4.9 -.7 3.6 .9Q2 .6 .4 .6Z", KNOCHEN);
// Kopf von vorn, Mitte 0/-2.7. ohr = Winkel linkes, rechtes Ohr; blick = Pupillen [x, y]
const FKOPF = ([ol, or], [bx, by]) => [[-1, ol], [1, or]].map(([s, w]) => `<g transform="translate(${s} -3.4) rotate(${w}) scale(${s} 1)">${P(K(".55,.5 .95,-1.2 .55,-2.5! -.3,-1.3 -.65,0"), "#4a3b3a")}${P(K(".4,0 .55,-1.75! -.3,-.3"), "#b48d86")}</g>`).join("")
  + P(K("0,-3.95 .7,-3.95 1.3,-3.45 1.55,-2.65 1.2,-1.75 0,-1.15 -1.2,-1.75 -1.55,-2.65 -1.3,-3.45 -.7,-3.95"), FELL) + P(K("0,-2.55 .65,-2.15 .85,-1.65 0,-1.15 -.85,-1.65 -.65,-2.15"), FELL_H)
  // Mund: dunkler Spalt mit zwei hellen Zähnchen
  + P("M-.62 -1.82Q0 -1.5 .62 -1.82Q.4 -1.2 0 -1.2Q-.4 -1.2 -.62 -1.82ZM-.27 -2.33Q0 -2.5 .27 -2.33Q.2 -2 0 -1.98Q-.2 -2 -.27 -2.33Z", "#2c2a2e") + P("M-.46 -1.75L-.34 -1.3L-.16 -1.67ZM.46 -1.75L.34 -1.3L.16 -1.67Z", "#f4efe4")
  + P(kreis(-.66, -2.88, .39) + kreis(.66, -2.88, .39), "#efc35c") + P(kreis(f(-.66 + bx), f(-2.88 + by), .2) + kreis(f(.66 + bx), f(-2.88 + by), .2), "#2c2a2e");
const FUESSE = P("M-.95 2.7L-.3 2.9L-.36 4.9L-.78 4.9ZM.95 2.7L.3 2.9L.36 4.9L.78 4.9Z", KNOCHEN);
const KRALLEN = P("M-.9 4.7Q-.58 4.45 -.26 4.7L-.3 5.5L-.43 5.05L-.57 5.65L-.7 5.05L-.88 5.5ZM.9 4.7Q.58 4.45 .26 4.7L.3 5.5L.43 5.05L.57 5.65L.7 5.05L.88 5.5Z", KNOCHEN);
// Von vorn: flug = [Winkel der Flügel, Winkel des Leibs], kopf = [Neigung, Ohren, Blick]
const FLEDER = (nr, v, [wf, wl], [wk, ohr, blick], eimer) => `<defs><g id="f-fledermaeuse-s${nr}">${SCHWINGE}</g></defs><g transform="rotate(${wf})"><g class="f-fledermaeuse-leib" style="--v:${v}s">${[1, -1].map(s => `<g transform="scale(${s} 1)"><g class="f-fledermaeuse-fl"><use href="#f-fledermaeuse-s${nr}"/></g></g>`).join("")}`
  + `<g transform="rotate(${wl} 0 -1)">${P("M-1 2.6Q-1.5 3.8 -1.25 4.7L-.5 4.3L0 5L.5 4.3L1.25 4.7Q1.5 3.8 1 2.6Z", HAUT1)}${eimer ? FUESSE + EIMER + KRALLEN : P("M-.9 2.8L-.45 2.9L-.6 4.1L-.35 4.6L-.66 4.35L-.8 4.75L-.9 4.3L-1.15 4.55L-.98 4ZM.9 2.8L.45 2.9L.6 4.1L.35 4.6L.66 4.35L.8 4.75L.9 4.3L1.15 4.55L.98 4Z", KNOCHEN)}`
  + P(K("0,-2.6 1.35,-1.7 1.7,.2 1.1,2.5 0,3.5 -1.1,2.5 -1.7,.2 -1.35,-1.7"), FELL) + P(K("0,-1.6 .9,-.9 1,.6 .5,2! .25,1.6! 0,2.4! -.25,1.6! -.5,2! -1,.6 -.9,-.9"), FELL_H) + `</g>`
  + `<g transform="translate(0 .35) scale(1.24) rotate(${wk} 0 -2)">${FKOPF(ohr, blick)}</g></g></g>`;
// Der Eimer hängt an einem Bügel in den Krallen; oben schauen Lutscher und Bonbons heraus
const EIMER = `<g class="f-fledermaeuse-eimer">${P("M-2.2 8.3Q0 7 2.2 8.3L1.8 9H-1.8Z", "#6f3a1c")}${S("M.9 8.2L1.5 6.5", "#f4efe4", .24)}${P(kreis(1.66, 5.9, .86), "#d76a7c")}${S("M1.35 5.9Q1.7 5.5 1.95 5.95Q1.9 6.45 1.5 6.35", "#f0c9c8", .16)}${P("M-1.75 7.75L-1.35 7.1L-.2 7.25L-.1 8.1L-1.3 8.3Z", "#7fa3c4")}${P("M-1.35 7.1L-1.9 6.75L-1.95 7.4L-1.62 7.55Z", "#a9c3d8")}${P("M-.2 8.4L.1 7.5L1 7.6L1 8.5Z", "#8fb27c")}`
  + S("M-2.15 8.6C-2.3 3.9 2.3 3.9 2.15 8.6", KNOCHEN, .3) + P(K("0,8.35 1.1,8.55 2.1,8.3! 3,9.3 2.95,11.3 1.7,12.7 0,12.5 -1.7,12.7 -2.95,11.3 -3,9.3 -2.1,8.3! -1.1,8.55"), "#dd8236") + P(K("2.1,8.3! 3,9.3 2.95,11.3 1.7,12.7! 2.1,11.5 2.1,9.5|-.75,8.45! .75,8.45! 1.05,10.4 .6,12.55! -.6,12.55! -1.05,10.4"), "#c96d2a") + P(K("-2.1,8.3! -3,9.3 -2.95,11.1 -2.4,12.1! -2.6,10.4 -2.35,9"), "#eb9c52")
  + P("M-1.85 10.3L-1.25 9.3L-.5 10.3ZM1.85 10.3L1.25 9.3L.5 10.3ZM-1.85 11L-1.05 11.25L-.6 11L0 11.35L.6 11L1.05 11.25L1.85 11Q1.1 12.2 0 12.1Q-1.1 12.2 -1.85 11Z", "#5f3320") + `</g>`;
// Von der Seite: der Leib liegt waagerecht in der Luft, gezeichnet mit Blick nach rechts. Die nahe Schwinge schlägt vor, die ferne hinter dem Leib.
const SEITE_FL = (a, b, c) => P("M1.4 .6C3.4 -1.2 3 -4.4 1.9 -6.9C.4 -9.6 -2.2 -11.1 -5.4 -11.6C-4.6 -9.8 -5.4 -8.2 -8 -7.2C-6.5 -5.6 -6.8 -3.9 -8.4 -2.2C-6.4 -1.9 -4.9 -.7 -4.2 1.3Z", a) + P("M1.9 -6.9C-.6 -7.9 -4.4 -8.3 -8 -7.2C-6.5 -5.6 -6.8 -3.9 -8.4 -2.2C-6.4 -1.9 -4.9 -.7 -4.2 1.3L1.4 .6C3.4 -1.2 3 -4.4 1.9 -6.9Z", b) + P("M1.9 -6.9C-1.4 -6.6 -5.6 -5 -8.4 -2.2C-6.4 -1.9 -4.9 -.7 -4.2 1.3L1.4 .6C3.4 -1.2 3 -4.4 1.9 -6.9Z", c)
  + P("M.9 .5C.2 -1.4 -.3 -2.4 -.5 -3.2C.3 -4.4 1 -5.6 1.5 -6.9C.1 -9.3 -2.3 -10.9 -5.4 -11.6C-1.9 -11.3 .6 -9.9 2.1 -7.6Q2.9 -7.9 3.3 -8.6Q3.5 -7.5 2.5 -6.7C2 -5.2 1.4 -4.1 .7 -3.1C1 -2.2 1.6 -1.2 2.1 -.2ZM1.9 -7.1C-.8 -8.1 -4.4 -8.2 -8 -7.2C-4.4 -7.9 -.9 -7.5 1.6 -6.5ZM1.8 -6.9C-1.6 -6.8 -5.7 -5.3 -8.4 -2.2C-5.5 -4.8 -1.7 -6.2 1.5 -6.3Z", KNOCHEN);
const FLEDER_SEITE = v => `<g transform="translate(.5 3) scale(-1.34 1.34) rotate(-10)"><g class="f-fledermaeuse-leib" style="--v:${v}s"><g transform="translate(3.4 -.9) rotate(-20) scale(-.72 1.16)"><g class="f-fledermaeuse-seit">${SEITE_FL("#9c8d98", "#8f808b", "#82737e")}</g></g>`
  // Schwanzhaut und Füße, Leib, Hals, Bauch
  + P("M-3.6 -.5L-7 .2L-6.5 .9L-7.3 1.6L-5.9 1.8L-3 1.7Z", HAUT1) + P("M-4.4 1.2L-6.3 2.3L-6.9 2.1L-6.6 2.55L-7 2.95L-6.35 2.8L-6.1 3.2L-5.9 2.7L-3.6 1.9Z", KNOCHEN)
  + P(K("-4.9,.9 -3.8,-.5 -1,-1.3 1.8,-1.6 3.6,-1.5 3.8,.5 2.3,1.9 -.5,2.4 -3.3,2"), FELL) + P(K("-3.6,1.5 -.8,1.5 1.8,.7 3.3,-.3! 3.7,.8 2.3,1.9 -.5,2.4 -2.8,2.1"), FELL_H)
  // Kopf im Profil: fernes Ohr, Schnauze, nahes Ohr, Auge, Grinsen mit Zahn
  + `<g transform="translate(.5 .5) rotate(4) scale(1.06)">` + P(K("4.3,-2.6 4.5,-4.9 5.4,-6.3! 5.9,-4.6 5.4,-2.6"), "#4a3b3a") + P(K("2.4,-.9 2.9,-2.6 4.4,-3.2 5.8,-2.7 6.6,-1.9 7.6,-1.6 7.95,-1 7.5,-.3 6.4,.1 4.9,.6 3.2,.4"), FELL) + P(K("5.6,-.9 6.5,-1.3 7.6,-1.45 7.9,-.95 7.5,-.3 6.4,.1 5.4,.15"), FELL_H)
  + P("M7.45 -1.72Q8.1 -1.6 8.02 -1.1Q7.55 -1.05 7.45 -1.72ZM5.7 -.75Q6.7 -.3 7.6 -.62Q6.7 .25 5.9 -.15Q5.6 -.4 5.7 -.75Z", "#2c2a2e") + P("M6.9 -.48L7.02 .08L7.25 -.53Z", "#f4efe4")
  + P(K("2.7,-1.9 2.2,-4.2 2.9,-6.2! 4.2,-4.6 4.5,-2.5 3.7,-1.5"), "#4a3b3a") + P(K("3.1,-2.3 2.75,-4 3,-5.2! 3.8,-4.1 3.9,-2.5"), "#b48d86") + P(kreis(5.5, -1.7, .45), "#efc35c") + P(kreis(5.66, -1.68, .23), "#2c2a2e") + "</g>"
  + `<g transform="translate(-.5 -.2) rotate(-4) scale(1.1 1.06)"><g class="f-fledermaeuse-seit">${SEITE_FL(HAUT3, HAUT2, HAUT1)}</g></g></g></g>`;
const FLEDERN = [
  himmel("fledermaeuse", -26, -6, .2, "-40vw", `<g transform="translate(16 6)">${FLEDER(0, 0, [-13, 24], [4, [-6, 4], [.1, .06]])}</g>`, "0 0 32 14"),
  himmel("fledermaeuse", 98, -22, .17, "40vw", `<g transform="translate(16 6)">${FLEDER(1, -.77, [5, -5], [-3, [-4, 10], [0, .12]], 1)}</g>`, "0 0 32 14"),
  himmel("fledermaeuse", 118, 8, .15, "40vw", `<g transform="translate(16 6)">${FLEDER_SEITE(-1.5)}</g>`, "0 0 32 14"),
  himmel("fledermaeuse", 8, -42, .15, "-40vw", `<g transform="translate(16 6)">${FLEDER(3, -2.3, [11, 14], [-9, [20, 26], [.17, .1]])}</g>`, "0 0 32 14")];
const FLEDER_CSS = `.f-fledermaeuse-fl{transform-box:view-box;transform-origin:.8px -.6px;animation: f-fledermaeuse-fl 2.6s ease-in-out var(--v,0s) infinite}
.f-fledermaeuse-seit{transform-box:view-box;transform-origin:0 .6px;animation: f-fledermaeuse-seit 2.6s ease-in-out var(--v,0s) infinite}
.f-fledermaeuse-leib{animation: f-fledermaeuse-leib 2.6s ease-in-out var(--v,0s) infinite}
.f-fledermaeuse-eimer{transform-box:view-box;transform-origin:0 5.1px;animation: f-fledermaeuse-eimer 1.3s ease-in-out infinite alternate}
@keyframes f-fledermaeuse-fl{0%,16%,32%{transform:rotate(-24deg) scale(1,1)}8%,24%,40%{transform:rotate(27deg) scale(.9,1)}52%{transform:rotate(-7deg) scale(1,1)}84%{transform:rotate(-12deg) scale(1,1)}100%{transform:rotate(-24deg) scale(1,1)}}
@keyframes f-fledermaeuse-seit{0%,16%,32%{transform:rotate(-4deg) scale(1,1)}8%,24%,40%{transform:rotate(10deg) scale(1,-.62)}52%{transform:rotate(-6deg) scale(1,.72)}84%{transform:rotate(-8deg) scale(1,.84)}100%{transform:rotate(-4deg) scale(1,1)}}
@keyframes f-fledermaeuse-leib{0%,16%,32%{transform:translate(0,.9px)}8%,24%,40%{transform:translate(0,-.9px)}52%{transform:translate(0,-.5px)}100%{transform:translate(0,.9px)}}
@keyframes f-fledermaeuse-eimer{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}`;

// ---- Nikolausmütze ---- über Laterne und Kreuz der Christuskirche gestülpt (Mitte 550, Laterne bis 27,5, Kreuz bis 24,5; die Kuppel beginnt bei 32).
// Man sieht von unten hinauf: Der Pelzrand wölbt sich nach oben. Das Kreuz beult den Stoff aus, und das Preisschild hängt noch dran.
const MUETZE = `<g transform="translate(0 .3)">` + P(K("547.35,31.3! 547.55,29.2 548.15,27 548.45,25.75 548.75,24.9 549.35,24.1 550.1,23.45 551.25,23.1 552.45,23.6 553.25,24.75 553.75,26.2 553.95,27.4! 553.1,26.95 552.55,26.35! 552.35,27.4 552.45,29.2 552.7,31.3!"), "#c22b3d")
  // Sonnenseite rechts, Schatten links, Falten vom ausgebeulten Stoff und unter dem Umschlag
  + P(K("551.25,23.1 552.45,23.6 553.25,24.75 553.75,26.2 553.95,27.4! 553.3,26.1 552.45,24.9 551.3,24.25 550.2,24.15 549.55,24.1! 550.1,23.45"), "#dc5a63") + P(K("552.55,26.35! 552.35,27.4 552.45,29.2 552.7,31.3! 551.7,31.1! 551.65,29.2 551.75,27.6 552,26.5"), "#d8505c")
  + P(K("547.35,31.3! 547.55,29.2 548.15,27 548.45,25.75 548.75,24.9 549.35,24.1! 549.05,25.3 549.15,26.2 548.95,27.5 548.55,29.2 548.6,31.3!"), "#99202f")
  + P(K("552.55,26.35! 551.6,26 550.9,25.3 550.55,24.85! 550.85,25.9 551.6,26.9 552.3,27.5!|549.05,25.55! 549.9,26.2 550.5,27.6 550.55,29.4! 550.1,27.9 549.6,26.9|551.75,27.6! 551.1,28.3 550.9,29.6 551,30.9! 551.35,29.4"), "#99202f")
  // Pelzrand, etwas zottelig
  + P(K("546.85,32.75 546.5,32.25 546.65,31.55 547.15,31.1 547.75,30.85 548.5,30.5 549.25,30.45 550,30.3 550.8,30.42 551.5,30.5 552.2,30.85 552.85,31.1 553.35,31.55 553.5,32.25 553.15,32.75 552.5,32.65 551.9,32.25 551,32.05 550,31.95 549,32.05 548.1,32.25 547.5,32.65"), "#f7f2ea") + P(K("546.85,32.75 546.5,32.25 546.65,31.55! 546.95,32.05 547.6,32 548.6,31.55 550,31.4 551.4,31.55 552.4,31.95 553,32.35 553.15,32.75! 552.5,32.65 551.9,32.25 551,32.05 550,31.95 549,32.05 548.1,32.25 547.5,32.65"), "#d6cfd1")
  + `<g class="f-nikolaus-schild">${S("M547.3 32.4Q547.1 32.8 547.1 33.2", "#6b5f58", .12)}${P("M547.1 33L547.65 33.45V34.95H546.55V33.45Z", "#fbf6ea")}${P("M546.8 33.95H547.4V34.1H546.8ZM546.8 34.35H547.25V34.5H546.8Z", "#a59a92")}</g>`
  + `<g class="f-nikolaus-bommel">${""}${P(K("553.9,26.85 554.5,27.1 554.75,27.75 554.5,28.4 553.9,28.65 553.3,28.4 553.05,27.75 553.3,27.1"), "#f7f2ea")}${P(K("553.05,27.75 553.3,27.1! 553.45,27.85 554,28.2 554.5,28.4! 553.9,28.65 553.3,28.4"), "#d6cfd1")}</g></g>`;
const MUETZE_CSS = `.f-nikolaus-bommel{transform-box:view-box;transform-origin:553.6px 26.3px;animation: f-nikolaus-bommel 6.5s ease-in-out infinite}
.f-nikolaus-schild{transform-box:view-box;transform-origin:547.5px 32px;animation: f-nikolaus-schild 5s ease-in-out infinite}
@keyframes f-nikolaus-bommel{0%,46%,100%{transform:rotate(0deg)}54%{transform:rotate(-14deg)}63%{transform:rotate(9deg)}72%{transform:rotate(-5deg)}80%{transform:rotate(2deg)}}
@keyframes f-nikolaus-schild{0%,100%{transform:rotate(0deg)}22%{transform:rotate(13deg)}40%{transform:rotate(-9deg)}58%{transform:rotate(6deg)}76%{transform:rotate(-3deg)}}`;

// ---- Wimpelketten ---- am oberen Bildrand, als gekachelter Hintergrund in zwei Lagen: Jeder zweite Wimpel hängt in der hinteren Lage und schwingt für sich.
// Genähte Wimpel: Saum um die Schnur, eine helle und eine dunkle Falte; jede Form steht einmal in der Kachel (h… = für helle Stoffe) und wird eingefärbt.
// motiv = Zeichnung auf dem Stoff (Mitte 0/6), schwer = Zeichnung am Zipfel, statt = ganz eigener Wimpel, extra = einmaliges Bild über der Kette.
const SAUM = b => `M${-b - .1} -1C${-b * .5} -1.45 ${b * .4} -.65 ${b + .1} -1.1C${b + .25} -.3 ${b + .1} .9 ${b - .5} 1.7C${b * .4} 2.05 ${-b * .4} 1.25 ${-b + .45} 1.65C${-b - .05} .9 ${-b - .25} -.2 ${-b - .1} -1Z`;
const SPITZ = [["M-8.5 0H8.5Q5.4 8 .6 18Q-4.8 9.5 -8.5 0Z", "M2.2 0C4.4 5 1.6 11 .6 18Q5.4 8 8.5 0Z", "M-8.5 0H-5.4C-4.6 5.5 -2.4 11 .6 18Q-4.8 9.5 -8.5 0Z"]];
// Kirchenfähnchen: glatt, vom Wind zur Seite geschwungen, mit umgeschlagener Spitze, mit flachem Ausschnitt (für den Kelch). 4 = Rückseite des Umschlags, 5 = Schattenkante unten
const BANNER = [["M-7.5 0H7.5Q6.7 8 7.7 17.5L.2 13.6L-7.3 17.8Q-8 8 -7.5 0Z", "M2.6 0Q4.6 7 2.8 14.95L7.7 17.5Q6.7 8 7.5 0Z", "M-7.5 0H-5Q-5.8 8 -4.9 16.45L-7.3 17.8Q-8 8 -7.5 0Z", "", "M7.7 17.5L.2 13.6L-7.3 17.8L-7.4 16.9L.2 12.7L7.6 16.5Z"],
  ["M-7.5 0H7.5C6.5 6 8.6 11.5 10.6 16.2C7.4 15.8 4.6 14.8 2.3 12.8C.6 15 -1.9 17 -5 17.9C-4.6 12 -8.3 7 -7.5 0Z", "M1.6 0C.4 5 4.2 8.5 5 14.75C6.6 15.6 8.4 16 10.6 16.2C8.6 11.5 6.5 6 7.5 0Z", "M-7.5 0H-4.6C-5.6 6.5 -2.3 11 -2.5 16.7C-3.3 17.3 -4.1 17.6 -5 17.9C-4.6 12 -8.3 7 -7.5 0Z", "", "M10.6 16.2C7.4 15.8 4.6 14.8 2.3 12.8C.6 15 -1.9 17 -5 17.9L-4.95 17C-2 16 .4 14.1 2.25 11.9C4.6 13.8 7.3 14.9 10.2 15.3Z"],
  ["M-7.5 0H7.5Q6.9 6 7.4 11.6L3.3 15.2L.2 13.6L-7.3 17.8Q-8 8 -7.5 0Z", "M2.4 0Q4.4 6.5 3 12.5L3.3 15.2L7.4 11.6Q6.9 6 7.5 0Z", "M-7.5 0H-5Q-5.8 8 -4.9 16.45L-7.3 17.8Q-8 8 -7.5 0Z", "M7.4 11.6L3.3 15.2C2.5 13.4 2 11.5 1.9 9.4C3.7 10.3 5.5 11 7.4 11.6Z", "M3.3 15.2L.2 13.6L-7.3 17.8L-7.4 16.9L.2 12.7L2.9 14.1Z"],
  ["M-7.5 0H7.5Q6.7 8 7.7 18.6L.1 15.9L-7.3 18.9Q-8 8 -7.5 0Z", "M3.6 0Q5.4 8 4.2 17.35L7.7 18.6Q6.7 8 7.5 0Z", "M-7.5 0H-5Q-5.8 8 -4.9 17.9L-7.3 18.9Q-8 8 -7.5 0Z", "", "M7.7 18.6L.1 15.9L-7.3 18.9L-7.4 18L.1 15L7.6 17.6Z"]];
const kachelbild = (w, h, t) => `url("data:image/svg+xml,${packe(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${t.replace(/"/g, "'")}</svg>`)}")`;
const kette = (name, { farben, form = SPITZ, breite = 400, wahl = () => 0, kuehl, motiv = {}, schwer = {}, statt = {}, schnur = "#84766a", dazu = "", extra = "" }) => { const n = breite / 25, z = zufall(name.length * 7), lagen = ["", ""], tief = x => { const u = x % 200 / 200; return 1.2 + 4 * 9 * u * (1 - u); }, da = [new Set(), new Set()];
  for (let i = 0; i < n; i++) { const x = (i + .5) * 25, y = tief(x), c = farben[i % farben.length], hell = /^#f/.test(c), w = Math.atan((tief(x + 1) - y)) * 57.3 * .8 + (z() - .5) * 5, id = (hell ? "h" : "b") + wahl(i), q = z() < .5 ? -.9 : .9, ort = `translate(${f(x)} ${f(y)}) rotate(${f(w)})`;
    if (statt[i]) { lagen[i % 2] += `<g transform="translate(${f(x)} ${f(y)})">${statt[i]}</g>`; continue; } da[i % 2].add(id);
    lagen[i % 2] += `<use href="#${id}" fill="${c}" transform="${ort} scale(${q} .96)"/>` + (motiv[i] || schwer[i] ? `<g transform="${ort}">${motiv[i] || ""}${schwer[i] || ""}</g>` : ""); }
  const stoffe = s => `<defs>${[...s].map(id => { const F = form[+id[1]], h = id[0] === "h", o = a => `opacity="${a}"`; const saum = SAUM(form === SPITZ ? 8.5 : 7.5); return `<g id="${id}"><path d="${F[0]}"/>${h && kuehl ? P(F[1], "#d5d1d9") + (F[4] ? P(F[4], "#c9c5d0") : "") : P(F[1], "#1c0a1e", o(h ? .09 : .16)) + (F[4] ? P(F[4], "#5a3510", o(.16)) : "")}${P(F[2], h ? "#fff" : "#fffaf0", o(h ? .7 : .28))}${F[3] ? P(F[3], h ? "#dedae1" : "#7a4a14", h ? "" : o(.3)) : ""}<path d="${saum}"/>${P(saum, h && kuehl ? "#bdb8c6" : "#1c0a1e", o(h && kuehl ? .55 : h ? .07 : .1))}</g>`; }).join("")}</defs>`;
  let s = `M0 1.2`; for (let x = 100; x < breite; x += 200) s += `Q${x} 19.2 ${x + 100} 1.2`; let knoten = ""; for (let x = 0; x <= breite; x += 200) knoten += kreis(x, 1.2, 1.3);
  const bild = [stoffe(da[0]) + lagen[0] + dazu, stoffe(da[1]) + S(s, schnur, .9) + P(knoten, schnur) + lagen[1]].map(t => kachelbild(breite, 31, t));
  return { wo: "buehne", teile: [`<div class="f f-wimpel f-${name}" aria-hidden="true"><i class="f-wimpel-b"></i><i class="f-wimpel-a"></i>${extra}</div>`], css: `.intro[data-fest~="${name}"] .f-${name}{display:block}.f-${name} .f-wimpel-a{background-image:${bild[0]}}.f-${name} .f-wimpel-b{background-image:${bild[1]}}
.f-wimpel.f-wimpel{height:31px;animation: f-herab .9s cubic-bezier(.2,.9,.3,1.2) 1.4s both}.f-wimpel-a,.f-wimpel-b{position:absolute;inset:0;background-repeat:repeat-x;background-position:50% 0;transform-origin:50% 0;animation: f-wimpel-wind 7.3s ease-in-out infinite}.f-wimpel-b{animation-duration:8.9s;animation-delay:-3.1s}
@keyframes f-wimpel-wind{0%,100%{transform:skewX(-2deg)}22%{transform:skewX(3.5deg)}38%{transform:skewX(.5deg)}55%{transform:skewX(4deg)}78%{transform:skewX(-3deg)}}` }; };
// Was auf den Wimpeln ist: närrische Elf und Schellen, Kelch mit Hostie, Trauben mit Weinlaub, Kinderbilder
const ELF = P("M-3.1 4.3L-1.3 3V10H-2.7V5.2L-3.1 5.5ZM.8 4.3L2.6 3V10H1.2V5.2L.8 5.5Z", "#c43a48");
const SCHELLE = P(kreis(.5, 18, 1.55), "#dfae48") + P("M-.8 18.6A1.55 1.55 0 0 0 1.95 18.4Q.6 19.1 -.8 18.6Z", "#ab7a28") + P(kreis(0, 17.5, .4), "#f7e2a4");
// Die Hostie steht im Strahlenkranz über der breiten Kuppa
const KELCH = P(Array.from({ length: 9 }, (_, i) => { const w = (i * 27 - 198) * Math.PI / 180, c = Math.cos(w), s = Math.sin(w), l = i % 2 ? 3.5 : 4.1; return `M${f(c * 2.5 - s * .3)} ${f(5.5 + s * 2.5 + c * .3)}L${f(c * l)} ${f(5.5 + s * l)}L${f(c * 2.5 + s * .3)} ${f(5.5 + s * 2.5 - c * .3)}Z`; }).join(""), "#dda63e")
  + P(kreis(0, 5.5, 2.15), "#d79e35") + P(kreis(0, 5.5, 1.72), "#fffdf5") + P("M-.24 4.4H.24V5.15H1V5.63H.24V6.9H-.24V5.63H-1V5.15H-.24Z", "#cf9636")
  + P("M-3.2 7.6H3.2C3.2 9.7 2 10.9 .6 11.2L.5 11.7Q1 12 .5 12.4L.7 13.2L2.5 14.1V14.6H-2.5V14.1L-.7 13.2L-.5 12.4Q-1 12 -.5 11.7L-.6 11.2C-2 10.9 -3.2 9.7 -3.2 7.6Z", "#c98b2b") + P("M.9 7.6H3.2C3.2 9.7 2 10.9 .6 11.2L.5 11.7Q1 12 .5 12.4L.7 13.2L2.5 14.1V14.6H.6Q0 12.6 .1 11.3Q1 10 .9 7.6Z", "#9d6719") + P("M-3.2 7.6H3.2L3.1 8.2H-3.1Z", "#f0cc7a");
const beeren = (x, y, g = 1) => { const B = [[-1.7, 0], [0, -.2], [1.7, 0], [-.9, 1.5], [.9, 1.5], [0, 3]], k = (q, dx = 0, dy = 0) => B.map(([a, b]) => kreis(x + (a + dx) * g, y + (b + dy) * g, q * g)).join(""); return P(k(1.02), "#7d4a72") + P(k(.4, -.3, -.35), "#a97ba0") + S(`M${f(x)} ${f(y - .8 * g)}L${f(x + .3 * g)} ${f(y - 2.3 * g)}`, "#7c6a42", .5); };
// Weinblatt mit fünf Lappen, Stiel bei 0/0
const LAUB = (x, y, w, g, c = "#86a05c") => `<g transform="translate(${x} ${y}) rotate(${w}) scale(${g})">${P("M0 .8C-1.8 -.8 -3.8 -.2 -4.4 1.8L-3.3 2.1L-4.3 4.4L-2.5 4.3L-2.3 6.3L-.9 5.7L0 8.2L.9 5.7L2.3 6.3L2.5 4.3L4.3 4.4L3.3 2.1L4.4 1.8C3.8 -.2 1.8 -.8 0 .8Z", c)}${P("M0 .8L0 8.2L.9 5.7L2.3 6.3L2.5 4.3L4.3 4.4L3.3 2.1L4.4 1.8C3.8 -.2 1.8 -.8 0 .8Z", imSchatten(c, .17))}${S("M0 1V6M0 2.2L-2.4 3.6M0 2.2L2.4 3.6", misch(c, "#fffbe6", .45), .28)}</g>`;
const RANKE = [[14, 2.2, 40, .82, "#86a05c"], [1, -1.5, -28, .95, "#98ad66"], [188, 1.5, 30, .85, "#7b9553"], [200, -1.5, -12, .95, "#98ad66"], [212, 2, -40, .8, "#86a05c"], [388, 1.5, 24, .85, "#7b9553"], [401, -1.5, -28, .95, "#98ad66"]].map(a => LAUB(...a)).join("") + S("M24 3C27 6 30 4 28.5 2.5C27 1.5 25.5 4 28 6.5M176 3.5C173 7 170 5 171.5 3.3C173 2 174.5 5 172 7.5M224 3C227 6 230 4 228.5 2.5C227 1.5 225.5 4 228 6.5", "#8fa25c", .6);
// Kinderbilder, mit dem Pinsel und dem Finger gemalt: nichts ist gerade, kein Strahl so lang wie der andere
const weissF = "#fdfaf2", FARBTOPF = ["#d9697c", "#ecc36a", "#7fb0d6", "#8fc087", "#f6ecd8", "#b2a1c8", "#d9697c", "#7fb0d6", "#ecc36a", "#f6ecd8", "#7fb0d6", "#e0a67c", "#8fc087", "#d9697c", "#f6ecd8", "#7fb0d6"];
const SONNE = P(K("-.3,4.2 1.4,4.4 2.2,5.9 1.7,7.7 .1,8.3 -1.7,7.6 -2.1,5.9 -1.5,4.6"), weissF) + S("M-.5 3.1L-.9 2.3M1.9 3.9L3.2 2.9M3.1 5.8L4.6 5.5M2.6 7.9L3.3 8.9M.5 9.3L.3 11.2M-1.9 8.6L-2.6 9.5M-3 6.6L-4.1 7M-2.5 4.5L-3.9 3.5", weissF, .75);
const TUPFEN = P(K("-4.3,3.2 -3.1,3 -2.8,4.3 -4,4.7") + kreis(-.1, 3.9, 1.05, .9) + K("2.9,3.3 4.1,3 4.4,4.2 3.2,4.6") + K("-2.5,6.2 -1.2,6.4 -1.4,7.8 -2.7,7.5") + kreis(1.9, 7.3, .95, 1.1) + K("-.5,9.8 .7,9.6 1,10.9 -.2,11.3"), weissF);
const HERZ = P(K("-.3,4.9! -1.3,3.4 -3.2,3.1 -4.1,4.7 -3.2,7 -1.5,8.9 .5,11.1! 1.6,9 3.3,7.1 3.9,5 3.1,3.7 1.5,3.5"), weissF);
const HANDDRUCK = P(K("-2.1,10.4 -2.3,8.6 -1.4,7.5 .2,7.1 1.9,7.7 2.3,9.3 1.5,11.1 0,11.7 -1.4,11.4"), weissF) + P(schlauch("1.6,8.9,1.5 2.9,6.9,1.3 3.9,5.1,1.1|.8,8.2,1.5 1.4,5.4,1.35 1.9,3,1.15|-.2,8.2,1.5 -.3,5.1,1.35 -.4,2.3,1.15|-1.1,8.6,1.5 -2,6.1,1.35 -2.7,3.5,1.15|-1,10.5,1.7 -2.8,8.9,1.4 -4,7.1,1.2"), weissF);
const STREIFEN = S("M-5.2 3.4Q-1 4.2 5.1 3.3M-3.9 6.3Q.5 5.7 3.9 6.5M-2.2 9.1Q.4 9.6 2.6 8.9", weissF, 1.35);
// Kopffüßler, wie ihn Vierjährige malen: Arme und Beine wachsen aus dem Kopf
const KOPFFUESSLER = S("M.1 2.9C1.7 2.8 2.8 4 2.6 5.6C2.5 7.1 1.2 8 -.2 7.9C-1.8 7.8 -2.8 6.6 -2.6 5.1C-2.5 3.8 -1.5 2.9 .3 3.1M-.9 7.9L-1.3 11.3L-2.3 11.5M.7 7.9L1.1 12L2.1 12M-2.6 5.9L-4.6 4.5M2.6 6L4.5 7.4", "#4f74a6", .62) + S("M-1.1 6.1Q.1 7.4 1.3 5.9", "#c8505f", .6) + P(kreis(-.95, 4.8, .42) + kreis(.85, 4.7, .36), "#4f74a6");
const BLUME = S("M.3 8C.5 10 .2 11.5 .3 13.2M.4 11.4Q1.6 11.2 2.2 9.9", "#7fa866", .7) + P(K("-.2,2.6 .9,2.5 1.1,4.4 -.1,4.5|2.4,3.7 3,5 1.4,5.7 1,4.6|1.9,7.9 .8,8.3 .1,6.6 1.2,6.3|-1.8,7.8 -2.4,6.9 -.8,5.9 -.2,6.8|-2.5,4.6 -1.7,3.4 -.3,4.4 -.8,5.5"), "#cf6375") + P(kreis(.25, 5.5, 1), "#ecc36a");
// Einer ist abgerissen: Ein Fetzen vom Saum hängt noch an der Schnur, Fäden dazwischen, und jemand hat ihn mit der Wäscheklammer wieder drangemacht
const ABGERISSEN = (c => P("M-9 -1.1C-7.2 -1.5 -5.6 -.9 -4.2 -1L-4.6 .4L-4 1.2L-5.1 1.5L-5.3 2.9L-6.2 1.7L-7 3.2L-7.5 1.7L-8.6 1.9Q-9.4 .4 -9 -1.1Z", imSchatten(c, .1)) + S("M-6.2 1.8C-6.6 3.4 -5.6 4.6 -6.3 6.2M-5 1.6C-4.5 2.8 -5.2 3.6 -4.6 4.9M-7.9 1.8Q-8.3 3.2 -7.7 4", imSchatten(c, .1), .32)
  + P("M6.2 -1.7C7.4 -1.3 8.1 .2 8.6 1.7C9.4 7 9.9 12.5 9.2 18.9C3.6 16.4 -2.6 12 -7.4 7.6L-6.5 7.3L-6.7 6.1L-5.2 6.5L-4.9 5.4L-3.6 5.7C-1.4 4.6 1.3 2 2.9 -1.2Q4.6 -2 6.2 -1.7Z", c) + P("M6.2 -1.7C7.4 -1.3 8.1 .2 8.6 1.7C9.4 7 9.9 12.5 9.2 18.9L7.8 18.2C8 12 7.2 5.5 4.9 .6ZM4 1C2.6 5 1 8 -2.2 11.4L-3.4 10.5C0 7.6 2.4 4.6 4 1Z", imSchatten(c, .17)) + P("M4.4 1.2C5.6 6 5.9 11.5 5.3 16.9L3.6 16C4.6 11 4.7 6 4.4 1.2Z", misch(c, "#fffaf0", .28))
  // Klammer: zwei Hölzer, oben gespreizt, Feder in der Mitte
  + `<g transform="translate(4.7 -.4) rotate(6) scale(1.12)">${P("M-2.3 -4.6L-1.1 -4.8L.1 -1L0 3.9L-.9 4.2L-1.5 1.2Z", "#dfc197")}${P("M2.3 -4.6L1.1 -4.8L-.1 -1L0 3.9L.9 4.2L1.5 1.2Z", "#c49f6c")}${P("M-1.75 -1.2H1.75V-.55H-1.75ZM-1.6 -.15H1.6V.4H-1.6Z", "#5f5a58")}</g>`)("#8fc087");
// Der Spatz auf der Schnur beugt sich vor und beäugt die Hostie auf dem Fähnchen neben ihm
const SPATZ = `<svg class="f-wimpel-spatz" viewBox="0 0 16 16" width="16" height="16" style="position:absolute;left:calc(50% + 91px);top:.4px;overflow:visible"><g class="f-wimpel-wippt">${P("M13.6 3.4L9.4 5.6L10.2 7.1L14.3 4.9Z", "#6f5847")}${S("M8 8.7L7.9 10.2M9.4 8.6L9.5 10.1", "#8a5f4c", .55)}${P(K("3.9,4.9 5.6,3.4 8.2,3.5 10.4,4.9! 10.7,6.9 9.2,8.6 6.8,9 4.6,7.8"), "#cbbca8")}${P(K("4.9,3.7 7.4,2.8 9.8,3.7 11.6,4.9! 9.8,6.6 7.6,7.1 5.7,5.9"), "#8f6a4d")}${P("M6.6 4.6Q8.7 4.4 11.4 5Q9.3 6.6 7.4 6.2Z", "#6b4d39")}${P("M6.9 4.35Q8 4 9.2 4.3L9 4.85Q7.9 4.6 7 4.95Z", "#f1e6d6")}
<g class="f-wimpel-spatzkopf">${P(K("3,2.6 4.8,1.6 6.6,2.5 6.9,4.5 5.6,6.2 3.6,6.1 2.4,4.6"), "#d8cbb9")}${P(K("2.4,3.5! 3,2.4 4.8,1.5 6.6,2.4 7.1,4.3 6.4,5.2! 5.6,3.9 4,3.4"), "#8b8078")}${P("M5.1 3.6Q6.5 3.4 7.1 4.3Q6.9 5.4 6 5.8Q6.3 4.6 5.1 3.6Z", "#7d4a35")}${P("M2.7 3.9L.9 5.3L2.9 5.1Z", "#4b4441")}${P("M2.6 4.9Q3.6 5 4.4 6.3Q3.1 6.4 2.6 4.9Z", "#3f3836")}${P(kreis(3.9, 3.95, .48), "#2c2a2e")}${P(kreis(3.75, 3.8, .15), "#fdfcf9")}</g></g></svg>`;
const SPATZ_CSS = `
.f-wimpel-wippt{transform-box:view-box;transform-origin:8.7px 10px;animation: f-wimpel-wippt 7.3s ease-in-out infinite}.f-wimpel-spatzkopf{transform-box:view-box;transform-origin:6px 5px;animation: f-wimpel-spatzkopf 6.4s ease-in-out infinite}
@keyframes f-wimpel-wippt{0%,30%,44%,74%,100%{transform:rotate(-6deg)}34%{transform:rotate(-20deg)}39%{transform:rotate(-17deg)}80%{transform:rotate(-2deg)}}
@keyframes f-wimpel-spatzkopf{0%,26%,48%,100%{transform:rotate(0deg)}29%,45%{transform:rotate(-14deg)}60%,70%{transform:rotate(9deg)}}`;

// ---- Konfetti ---- fällt über die Niederschlagslagen .n3/.n4 der Seite, dazwischen trudeln acht einzelne Stücke (.f-konfetti). Fastnachtsfarben
// Blau, Weiß, Rot, Gelb; die weißen sind Scheibchen aus dem Bürolocher, aus bedrucktem Papier gestanzt: Zeilen, ein halber Buchstabe, ein Eck Rot.
// Die Kacheln liegen mittig und sind in Schwaden gestreut, hinter dem Logo fällt weniger.
const KB = "#5f86bd", KR = "#d0596b", KG = "#e8bd5c", DUNKEL = "#1c0a1e";
// Luftschlange: ein Band in Schraubenwindungen, von leicht oben gesehen. W = Umkehrpunkte [x, y], vorn die helle Seite, hinten die dunkle Innenseite;
// die Windungen werden nach unten weiter, am Schluss läuft das Band lang aus.
const LOCKE = (c, W, b, ende) => { const teil = (q, a, e) => { const t = (p, u) => { const m = (i, j) => [p[i][0] + (p[j][0] - p[i][0]) * u, p[i][1] + (p[j][1] - p[i][1]) * u], [A, B, C] = [m(0, 1), m(1, 2), m(2, 3)], l = (x, y) => [x[0] + (y[0] - x[0]) * u, x[1] + (y[1] - x[1]) * u], D = l(A, B), E = l(B, C), F = l(D, E); return [[p[0], A, D, F], [F, E, C, p[3]]]; }; const r = e < 1 ? t(q, e)[0] : q; return a > 0 ? t(r, a / e)[1] : r; };
  const band = (q, b0 = b, b1 = b) => { const v = (p, h) => `${f(p[0])} ${f(p[1] + h)}`; return pfad(`M${v(q[0], 0)}C${v(q[1], 0)} ${v(q[2], 0)} ${v(q[3], 0)}L${v(q[3], b1)}C${v(q[2], (b0 + 2 * b1) / 3)} ${v(q[1], (2 * b0 + b1) / 3)} ${v(q[0], b0)}Z`); };
  const B = W.slice(0, -1).map((p, i) => { const q = W[i + 1], k = Math.abs(q[0] - p[0]) * (i % 2 ? -.34 : .34); return [p, [p[0], p[1] + k], [q[0], q[1] + k], q]; }), vorn = B.filter((_, i) => i % 2 === 0), l = W.at(-1), zipfel = schlauch([[0, .1, 0], [.35, b * 1.25, b * .6], ...ende.map(([x, y, w]) => [x, y, w * b])].map(([x, y, w]) => `${f(l[0] + x)},${f(l[1] + y)},${f(w)}`).join(" "));
  return P(B.filter((_, i) => i % 2).map(q => band(q)).join(""), imSchatten(c, .3)) + P(vorn.map(q => band(q)).join("") + zipfel, c) + P(vorn.map(q => band(teil(q, .62, 1))).join(""), imSchatten(c, .13)) + P(vorn.map(q => band(teil(q, .12, .4))).join(""), misch(c, "#fffaf0", .28)); };
// Umkehrpunkte: Weite von a bis e, Steigung von s bis t, n halbe Windungen (gerade, damit das Ende vorn herunterhängt)
const WIND = (n, a, e, s, t) => { let y = 0; return Array.from({ length: n + 1 }, (_, i) => { const u = i / n, x = (a + (e - a) * u) * (i % 2 ? 1 : -1); if (i) y += s + (t - s) * u * u; return [x, y]; }); };
const LANG = [[2.6, 5.2, .9], [4.6, 7.8, .9], [3.6, 11, .8], [.6, 13.4, .75], [-.2, 16.6, .6], [1.8, 20.4, 0]];
const LOCKEN = [() => LOCKE(KB, WIND(8, 2.5, 4.9, 1.7, 4.2), 1.55, LANG), () => LOCKE(KR, WIND(6, 2.8, 5.6, 1.9, 5.2), 1.75, LANG.map(([x, y, w]) => [x * -.5 + 2, y * 1.2, w])), () => LOCKE(KG, WIND(10, 2.2, 4.2, 1.5, 3.3), 1.35, LANG.map(([x, y, w]) => [x * .8, y * .8, w]))];
// Locherscheibe, Halbmesser 3.4: Zeilen laufen waagerecht und sind am Rand abgeschnitten; Lücken zwischen den Wörtern
const ZEILE = (y, L, h = .8) => { const r = Math.sqrt(3.3 ** 2 - Math.max(Math.abs(y), Math.abs(y + h)) ** 2); let x = -r, d = ""; for (const g of [...L, r]) { const e = Math.min(g, r); if (e > x) d += `M${f(x)} ${f(y)}H${f(e)}v${h}H${f(x)}Z`; x = g + .55; } return d; };
const SCHEIBE = innen => P(kreis(.35, .5, 3.4), "#b4b3c4") + P(kreis(0, 0, 3.4), "#fdfcf7") + innen;
const SCHEIBEN = [SCHEIBE(P(ZEILE(-2.15, [-.5]) + ZEILE(-.4, [-1.5, 1.4]) + ZEILE(1.35, [.3]), "#7d7885")),
  SCHEIBE(P("M-1.5 -3.05Q-.8 -3.35 0 -3.4C1.9 -3.3 2.7 -2.4 2.5 -1.3Q2.35 -.5 1.4 -.15Q2.9 .2 2.75 1.95L2.2 2.6Q1.4 3.2 .4 3.38H-.4L-1.5 3.05ZM.1 -2.2V-.75Q1 -.75 1 -1.5Q1 -2.2 .1 -2.2ZM.1 .6V2.3Q1.25 2.3 1.2 1.4Q1.15 .6 .1 .6Z", "#57525e", `fill-rule="evenodd"`) + P("M-3.3 -.6H-2.2V.05H-3.4ZM-3.1 .9H-2.2V1.55H-2.95Z", "#7d7885")),
  SCHEIBE(P("M-3.37 -.45A3.4 3.4 0 0 1 3.37 -.45Z", "#cf3f52") + P(ZEILE(-1.75, [.5]), "#fdf3ee") + P(ZEILE(.55, [-1]) + ZEILE(2, [.4], .7), "#7d7885"))];
// Papierchen: gewölbte Scheibe und gewölbter Streifen, in der Kachel je einmal, eingefärbt über fill
const RUND = `<path d="${kreis(0, 0, 2.5)}"/>` + P("M-2.5 0A2.5 2.5 0 0 0 2.5 0Q0 1.5 -2.5 0Z", DUNKEL, `opacity=".16"`) + P("M-2.2 -1.2A2.5 2.5 0 0 1 1.2 -2.2Q-.9 -1.9 -2.2 -1.2Z", "#fffaf0", `opacity=".35"`);
const STREIF = `<path d="M-3.2 -1.3Q0 -2.6 3.2 -1.3V1.5Q0 .2 -3.2 1.5Z"/>` + P("M.7 -1.92Q2.1 -1.75 3.2 -1.3V1.5Q2.1 1.05 .7 .88Z", DUNKEL, `opacity=".16"`);
// Damit sich auf breiten Bildschirmen nichts sichtbar wiederholt, ist eine Kachel vier Felder breit (4 × b), jedes mit denselben Papierchen, aber gespiegelt oder gedreht
// und in der Höhe versetzt (was unten hinausragt, kommt oben wieder herein): So steht kein Papierchen neben seinem Doppelgänger. [Spiegelung x, y, Lage x in b, y in h];
// die Mitte der Kachel ist die linke Kante des dritten Felds.
const KFELD = [[-1, 1, 1, .4], [-1, -1, 2, 1.15], [1, 1, 2, 0], [1, -1, 3, 1.65]];
const kopien = (b, h, [x, y]) => KFELD.map(([sx, sy, dx, dy]) => [sx * x + dx * b, sy * y + dy * h]), vierfach = (b, h) => KFELD.flatMap(([sx, sy, dx, dy]) => (dy ? [dy, dy - 1] : [0]).map(q => `<use href="#f" transform="translate(${dx * b} ${f(q * h)})scale(${sx} ${sy})"/>`)).join("");
// streuen: n Orte je Feld in Schwaden (Mitte x/y, Halbmesser), an der linken Kante (hinter dem Logo) dünner, mit Mindestabstand auch zu den Nachbarfeldern; frei = Plätze der
// Luftschlangen in der ganzen Kachel
const streuen = (b, h, n, seed, schwaden, abstand, frei = []) => { const z = zufall(seed), O = [], da = [], w = 4 * b, um = (a, c, g) => { const d = Math.abs(a - c) % g; return Math.min(d, g - d); };
  const fern = (K, L, g) => K.every(([p, q]) => L.every(([a, c, r = g]) => Math.hypot(um(p, a, w), um(q, c, h)) > r));
  for (let i = 0; i < 20000 && O.length < n; i++) { const x = 9 + z() * (b - 18), y = 9 + z() * (h - 18), dicht = Math.max(.07, ...schwaden.map(([a, c, r]) => Math.exp(-(((x - a) / r) ** 2 + (um(y, c, h) / r / 1.25) ** 2)))) * (x < 105 ? .4 : 1);
    if (z() >= dicht) continue; const K = kopien(b, h, [x, y]);
    if (fern(K, da, abstand) && fern(K, frei)) { O.push([x, y, z]); da.push(...K); } } return O; };
const KONFETTI_VORN = (() => { const b = 470, h = 960;
  // Luftschlangen: [x, y, Größe, Drehung, Art, gespiegelt], jede einzeln gesetzt, hinter dem Logo keine
  const L = [[96, 180, 1.55, 12, 0], [330, 690, 1.5, -14, 1, 1], [508, 330, 1.7, 16, 2], [655, 40, 1.45, -10, 0, 1], [706, 800, 1.6, -18, 1], [1196, 560, 1.6, 14, 0], [1262, 130, 1.5, -16, 2, 1], [1420, 860, 1.5, 10, 1, 1], [1560, 420, 1.65, -8, 0, 1], [1772, 660, 1.5, 18, 2], [1800, 60, 1.55, -12, 1]];
  const O = streuen(b, h, 72, 61, [[190, 120, 100], [380, 300, 110], [150, 470, 95], [400, 640, 105], [230, 840, 90]], 17, L.map(([x, y]) => [x, y + 30, 40]));
  const farbig = [KB, KR, KG].map(() => ""), scheiben = []; O.forEach(([x, y, z], i) => { const wo = `transform="translate(${Math.round(x)} ${Math.round(y)})rotate(`;
    if (i % 6 === 2) scheiben.push(`<use href="#l${[0, 2, 0, 1, 0, 2, 0][(i - 2) / 6 % 7]}" ${wo}${Math.round(z() * 56 - 28)})scale(1.5 ${f(1.2 + z() * .3)})"/>`);
    else { const art = z() < .58 ? "a" : "b"; farbig[[0, 1, 2, 0, 1, 0, 2][i % 7]] += `<use href="#${art}" ${wo}${Math.round(z() * 180)})scale(${f(1.35 + z() * .4)} ${f(.7 + z() * .85)})"/>`; } });
  return kachelbild(4 * b, h, `<defs><g id="a">${RUND}</g><g id="b">${STREIF}</g>${SCHEIBEN.map((t, i) => `<g id="l${i}">${t}</g>`).join("")}${LOCKEN.map((t, i) => `<g id="s${i}">${t()}</g>`).join("")}<g id="f">${farbig.map((t, i) => `<g fill="${[KB, KR, KG][i]}">${t}</g>`).join("")}${scheiben.join("")}</g></defs>${vierfach(b, h)}`
    + L.map(([x, y, g, d, i, s]) => `<use href="#s${i}" transform="translate(${x} ${y})rotate(${d})scale(${s ? -g : g} ${g})"/>`).join("")); })();
// hintere Lage: nur farbige Papierchen, je Farbe ein Pfad
const KONFETTI_HINTEN = (() => { const b = 410, h = 880, F = [[KB, ""], [KR, ""], [KG, ""]]; streuen(b, h, 68, 17, [[150, 90, 80], [330, 260, 85], [120, 430, 80], [320, 600, 80], [170, 780, 75]], 12).forEach(([x, y, z], i) => { const a = z() * Math.PI, g = 2.1 + z() * .8, k = g * (.4 + z() * .6), c = Math.cos(a) * g, s = Math.sin(a) * g;
    F[[0, 1, 2, 0, 1][i % 5]][1] += i % 3 ? `M${f(x - c)} ${f(y - s)}a${f(g)} ${f(k)} ${Math.round(a * 57.3)} 1 0 ${f(2 * c)} ${f(2 * s)}a${f(g)} ${f(k)} ${Math.round(a * 57.3)} 1 0 ${f(-2 * c)} ${f(-2 * s)}Z` : `M${f(x - c)} ${f(y - s)}l${f(2 * c)} ${f(2 * s)}l${f(-s * .9)} ${f(c * .9)}l${f(-2 * c)} ${f(-2 * s)}Z`; });
  return kachelbild(4 * b, h, `<defs><g id="f">${F.map(([c, d]) => P(d, misch(c, "#eef1f1", .18))).join("")}</g></defs>${vierfach(b, h)}`); })();
// Die acht einzelnen: [links in %, Höhe ohne Bewegung in vh, Dauer, Vorlauf, Abdrift in vw, Größe, Bild, wendet]
const EINZELN = [[6, 30, 13, -4, 3, 2.1, LOCKEN[1]()], [17, 62, 11, -8.5, 2, 2.1, SCHEIBEN[1], 1], [28, 14, 12, -1.5, -3, 2.3, `<g fill="${KB}">${STREIF}</g>`, 1], [37, 78, 10.5, -6, -2, 2, `<g fill="${KG}">${RUND}</g>`, 1], [66, 22, 12, -3.4, 3, 1.9, `<g fill="${KR}">${STREIF}</g>`, 1], [75, 52, 14, -9.6, -3, 2, LOCKEN[0]()], [84, 12, 11, -2.2, 2, 2.1, SCHEIBEN[2], 1], [93, 70, 13.5, -7, -3, 1.9, LOCKEN[2]()]]
  .map(([x, y, d, v, w, g, bild, wendet], i) => `<i class="f-konfetti-fall" style="left:${x}%;--y:${y}vh;--w:${w}vw;--d:${d}s;--v:${v}s"><svg class="f-konfetti-pendel" viewBox="-5 -5 10 10" width="${f(10 * g)}" height="${f(10 * g)}" style="animation-duration:${f(1.7 + i % 4 * .37)}s">${wendet ? `<g transform="rotate(${[0, -14, 30, 0, 64, 0, 18, 0][i]})"><g class="f-konfetti-wende" style="animation-duration:${f(1.3 + i % 3 * .45)}s">${bild}</g></g>` : bild}</svg></i>`).join("");
const KONFETTI_CSS = `.intro.intro[data-fest~="konfetti"] .n3{display:block;background-image:${KONFETTI_VORN};--kx:1880px;--ky:960px;--kd:14.6s;opacity:1}
.intro.intro[data-fest~="konfetti"] .n4{display:block;background-image:${KONFETTI_HINTEN};--kx:1640px;--ky:880px;--kd:21.6s;opacity:.85}
.intro.intro[data-fest~="konfetti"] .n3,.intro.intro[data-fest~="konfetti"] .n4{--kr:0;inset:calc(var(--ky) * -1) -24px 0;background-position:50% 0;animation: i-fall var(--kd) linear infinite}
.intro.intro[data-fest~="konfetti"] .n3::before,.intro.intro[data-fest~="konfetti"] .n4::before{content:none}
.intro[data-fest~="konfetti"] .f-konfetti{display:block}
.f-konfetti{position:absolute;inset:0;z-index:1;overflow:hidden;pointer-events:none;opacity:calc(1 - var(--ip,0) * 2.6);animation:i-ein 1.4s ease 1s both}
.f-konfetti-fall{position:absolute;top:var(--y);animation: f-konfetti-fall var(--d) linear var(--v) infinite}
.f-konfetti-pendel{display:block;overflow:visible;transform-origin:50% -60%;animation: f-konfetti-pendel 2s ease-in-out infinite alternate}
.f-konfetti-wende{transform-box:view-box;transform-origin:0 0;animation: f-konfetti-wende 1.6s ease-in-out infinite alternate}
@keyframes f-konfetti-fall{from{transform:translate(0,calc(-16vh - var(--y)))}to{transform:translate(var(--w),calc(108vh - var(--y)))}}
@keyframes f-konfetti-pendel{from{transform:translate(-8px,-2px) rotate(-15deg)}to{transform:translate(8px,2px) rotate(15deg)}}
@keyframes f-konfetti-wende{from{transform:scale(1,1)}to{transform:scale(1,-.9)}}`;

// ---- Wenn Feste zusammenfallen ---- Jede Regel landet in der Datei des Motivs, das sie in data-fest nennt (intro-feste.mjs, regelnFuer).
// Weihnachten: Der Schlitten fliegt oben durch, der Stern steht gespiegelt links unter seiner Bahn, über der Christuskirche; die Papierflieger zum Ferienbeginn
// bleiben dann am Boden. Muttertag und Himmelfahrt: Der Ballon macht den Herzen Platz. 11. 11.: Zieht der Laternenumzug, fällt nur die vordere Lage Konfetti und
// jedes zweite einzelne Stück. Johannisnacht und Sommerferien: Auf breiten Bildschirmen segelt das Boot links am Riesenrad vorbei.
const ZUSAMMEN_CSS = `
.intro[data-fest~="schlitten"] .f-stern{--fx:-26vw!important;left:-34%;top:-21%;transform:scaleX(-1)}
@media (min-aspect-ratio:1/1){.intro[data-fest~="schlitten"] .f-stern{left:-92%;top:-2%}}
.intro[data-fest~="schlitten"] .f-papierflieger{display:none}
.intro[data-fest~="herzen"] .f-heissluftballon{left:114%;top:-72%}
@media (min-aspect-ratio:1/1){.intro[data-fest~="herzen"] .f-heissluftballon{left:min(200%,calc(50% + 50vw - 84px));top:-29%}}
.intro.intro[data-fest~="konfetti"][data-fest~="laternen"] .n4,.intro[data-fest~="konfetti"][data-fest~="laternen"] .f-konfetti-fall:nth-child(2n){display:none}
@media (min-width:700px){.intro[data-fest~="riesenrad"] .f-segelboot{translate:-36px 0}}`;

export default {
  feuerwerk: { wo: "himmel", css: FEUERWERK_CSS, teile: [
    himmel("feuerwerk", -36, -42, .5, "-30vw", WEIDE, "-24 -24 48 56"),
    himmel("feuerwerk f2", 88, -64, .46, "30vw", PAEONIE, "-24 -24 48 56"),
    himmel("feuerwerk f3", 27, -72, .34, "0vw", DOPPELRAD, "-24 -24 48 56")] },
  stern: { wo: "himmel", css: STERN_CSS, teile: [himmel("stern", 84, -60, .36, "26vw", STERN, "0 0 52 26")] },
  schlitten: { wo: "himmel", css: SCHLITTEN_CSS + ZUSAMMEN_CSS, teile: [`<div class="f f-h f-schlitten" style="--t:-58%;--tb:-29%;--g:.62;--fx:0vw"><svg viewBox="0 0 70 24">${SCHLITTEN}</svg></div>`] },
  fledermaeuse: { wo: "himmel", css: FLEDER_CSS, teile: FLEDERN },
  nikolaus: { wo: "stadt", css: MUETZE_CSS, teile: [`<g data-haus="christus"><g class="f f-nikolaus">${MUETZE}</g></g>`] },
  "wimpel-fastnacht": kette("wimpel-fastnacht", { farben: ["#c84452", "#fbf7ee", "#4f76ae", "#ebbf57"], motiv: { 1: ELF, 9: ELF }, schwer: Object.fromEntries([0, 2, 4, 6, 8, 10, 12, 14].map(i => [i, SCHELLE])) }),
  "wimpel-bunt": kette("wimpel-bunt", { breite: 800, farben: [...FARBTOPF.slice(8), ...FARBTOPF], motiv: { 9: SONNE, 1: KOPFFUESSLER, 3: TUPFEN, 5: HERZ, 11: HANDDRUCK, 13: STREIFEN, 21: HERZ, 24: SONNE, 26: HANDDRUCK, 29: TUPFEN, 30: BLUME }, statt: { 20: ABGERISSEN } }),
  "wimpel-gelbweiss": (k => ({ ...k, css: k.css + SPATZ_CSS }))(kette("wimpel-gelbweiss", { breite: 800, kuehl: true, farben: ["#ecc35c", "#fbf8ee"], form: BANNER, wahl: i => i % 8 === 3 ? 3 : [0, 0, 1, 0, 2, 1, 0, 2, 0, 1, 0, 0, 1, 2, 0, 1][(i * 5 + (i >> 3)) % 16], motiv: { 3: KELCH, 11: KELCH, 19: KELCH, 27: KELCH }, extra: SPATZ })),
  "wimpel-wein": kette("wimpel-wein", { farben: ["#96465e", "#f3ead4", "#90a468"], motiv: { 1: beeren(0, 4.9, 1.3), 7: beeren(0, 4.9, 1.3), 13: beeren(0, 4.9, 1.3) }, schnur: "#8b7a55", dazu: RANKE }),
  konfetti: { wo: "buehne", css: KONFETTI_CSS, teile: [`<div class="f f-konfetti" aria-hidden="true">${EINZELN}</div>`] },
};
