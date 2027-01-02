// Fundstücke am Rheinufer, Teil 2: viele Tiere und wer mit ihnen unterwegs ist. Regeln: LIES-MICH.md, Bausteine: hilfen.mjs, tiere.mjs, dinge.mjs.
import { f, am, dreh, hinher, figur, vogel, pfad, misch, imSchatten, schuhbild, FUSS, TINTE, HAUT, kreis, L, F, E, schatten, amUfer } from "./hilfen.mjs";
import { geht, pendel, hund, katze, igel, eichhoernchen, taube, moewe } from "./teile.mjs";
import { regenschirm, becher } from "./dinge.mjs";

// ---- Werkzeug ----
// K: weiche Form durch Punkte "x,y x,y …" (! = Ecke, | trennt Formen derselben Farbe); Z: Schlauch entlang "x,y,breite …" (Breite 0 = Spitze)
const punkte = t => t.trim().split(/\s+/).map(p => { const [x, y, w] = p.replace("!", "").split(",").map(Number); return { x, y, w, e: p.endsWith("!") }; });
const bahn = P => { const n = P.length, q = P.map((p, i) => { if (p.e) return [0, 0]; const a = P[(i + n - 1) % n], b = P[(i + 1) % n], d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1,
    t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`; P.forEach((a, i) => { const j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36;
    d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }); return pfad(d); };
const K = t => t.split("|").map(x => bahn(punkte(x))).join("");
const Z = t => { const P = punkte(t), l = [], r = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, x = -(b.y - a.y) / d * p.w / 2, y = (b.x - a.x) / d * p.w / 2;
  if (!p.w) l.push({ x: p.x, y: p.y, e: true }); else { l.push({ x: p.x + x, y: p.y + y }); r.unshift({ x: p.x - x, y: p.y - y }); } }); return bahn([...l, ...r]); };
const blick = (x, y, r = .08) => F(kreis(x, y, r), "#2c2a2e") + F(kreis(x + r * .3, y - r * .35, r * .36), "#fdfcf9");
// Ablauf in Sekunden: [[sek, x, y, grad, sx, sy] …] (was fehlt, bleibt wie ohne Bewegung); sicht: [[sek, 0|1] …] schaltet hart um
const lauf = (name, d, schritte) => `@keyframes ${name}{${schritte.map(([t, x = 0, y = 0, w = 0, sx = 1, sy = 1, e]) => `${f(t / d * 100)}%{transform:translate(${f(x)}px,${f(y)}px) rotate(${f(w)}deg) scale(${f(sx)},${f(sy)})${e ? ";animation-timing-function:" + e : ""}}`).join("")}}`;
const sicht = (name, d, schritte, blende = .06) => { let k = "", vor = schritte[0][1]; schritte.forEach(([t, o], i) => { if (i && o !== vor) k += `${f((t - blende) / d * 100)}%{opacity:${vor}}`; k += `${f(t / d * 100)}%{opacity:${o}}`; vor = o; }); return `@keyframes ${name}{${k}${f(100)}%{opacity:${vor}}}`; };
const gedreht = ([x, y], w, [mx, my] = [0, 0]) => { const c = Math.cos(w * Math.PI / 180), s = Math.sin(w * Math.PI / 180); return [mx + (x - mx) * c - (y - my) * s, my + (x - mx) * s + (y - my) * c]; };
const ROT = "#c8102e";

// ---- Gassi ---- Rauhbeiniger Dackel im Geschirr, zieht mit dem ganzen Leib (Blick nach rechts, Rückenring bei .72/-1.72)
const dackel = (() => { const g = "#57413a", s = "#443230", b = "#c58a54", bs = "#a56f42";
  const hinten = (x, c, p, kl) => `<g transform="translate(${x} 0)">` + dreh(kl, -1.5, -1, F(K("-1.95,-1.15 -1.5,-1.45 -1.08,-1.1 -1.15,-.72 -1.36,-.48 -1.34,-.14 -1.1,-.1 -1.04,0! -1.58,0! -1.64,-.34 -1.9,-.72"), c) + F(K("-1.63,-.38 -1.36,-.42 -1.34,-.14 -1.1,-.1 -1.04,0! -1.58,0!"), p)) + "</g>";
  const vorn = (x, c, p, kl) => `<g transform="translate(${x} 0)">` + dreh(kl, 1.15, -1, F(K(".86,-1.15 1.3,-1.25 1.5,-.85 1.36,-.45 1.36,-.14 1.6,-.1 1.66,0! 1.1,0! 1.1,-.4 .9,-.75"), c) + F(K("1.08,-.52 1.38,-.52 1.36,-.14 1.6,-.1 1.66,0! 1.1,0!"), p)) + "</g>";
  return schatten(2.4) + `<g class="fu-geht" style="--takt:.17s">` + hinten(.34, s, bs, "fu-b2") + vorn(.32, s, bs, "fu-b1")
    + pendel(-1.9, -1.35, F(Z("-1.7,-1.3,.4 -2.35,-1.5,.28 -2.95,-1.95,.18 -3.3,-2.5,0"), g), 12, .17)
    + F(K("-2.05,-1.2 -1.8,-1.62 -1.1,-1.68 -.2,-1.55 .6,-1.62 1.2,-1.95 1.75,-2.2 2.1,-1.85 1.95,-1.25 1.5,-.68 1,-.52 .2,-.66 -.8,-.74 -1.5,-.62 -1.95,-.8"), g)
    + F(K("1.9,-1.35 1.5,-.68 1,-.52 .2,-.66 -.8,-.74 -1.3,-.64 -.6,-.92 .4,-.88 1.2,-1"), s) + F(K("1.98,-1.5 1.86,-1.1 1.5,-.68 1.3,-.62 1.55,-1.2 1.75,-1.6"), b)
    + hinten(0, g, b, "fu-b1") + vorn(0, g, b, "fu-b2")
    + F(K(".5,-1.66! .82,-1.72! .98,-1.3 1,-.9 .94,-.53! .66,-.56! .7,-1 .66,-1.4|.88,-1.36! 1.3,-1.3 1.98,-1.62! 1.99,-1.34! 1.4,-1.02 .94,-1.08!"), ROT) + F(K(".82,-1.72! .98,-1.3 1,-.9 .94,-.53! .84,-.54! .88,-.9 .84,-1.3 .7,-1.7!"), "#9c0e26") + F(kreis(.72, -1.76, .11), "#d8d2c8")
    + F(K("1.62,-2.15 1.78,-2.58 2.16,-2.76 2.52,-2.6 2.9,-2.38 3.4,-2.22 3.46,-2.02 3.1,-1.86 2.5,-1.8 2,-1.74 1.68,-1.88"), g) + F(K("2.3,-2.14 2.8,-2.22 3.42,-2.14 3.44,-2 3.1,-1.86 2.5,-1.8 2.1,-1.78 2.08,-1.95"), b) + F(K("2.36,-2.6 2.5,-2.62 2.6,-2.5 2.44,-2.48"), b)
    + F(K("2.55,-1.86 2.95,-1.9 2.92,-1.6 2.74,-1.46 2.6,-1.6"), "#d9807c") + F(K("3.22,-2.3 3.42,-2.32 3.52,-2.2 3.42,-2.08 3.26,-2.14"), TINTE) + blick(2.38, -2.38, .085)
    + pendel(1.95, -2.55, F(K("1.74,-2.62 2.04,-2.62 2.14,-2.2 1.98,-1.75 1.62,-1.5 1.34,-1.6 1.36,-1.95 1.58,-2.3"), s), 7, .17) + "</g>"; })();
const gassi = (() => { const neig = -11, g = 1.3, mx = -3.7, dx = 2.6, dg = 1.12, [hx, hy] = gedreht([1.84 * g, -3.42 * g], neig), ring = [dx + .72 * dg, -1.8 * dg];
  return `<g transform="translate(${mx} 0) rotate(${neig})">` + geht(0, { mantel: "#6f8199", hose: "#55504f", kopf: "hut", hut: "#6e6a52", haar: "#b4aca4", bart: "kurz", armV: [1.84, -3.42], armH: [-1.55, -3.5],
      inHandH: am(-1.68, -3.16, 1, becher({ farbe: "#d9b36a" })) + [0, 1].map(i => `<path class="fu-auf" style="--d:2.6s;--v:${-i * 1.1 - .3}s;--x:-${.5 + i * .4}px;--h:${-.6 - i * .25}px;--o:1" fill="#7a5238" d="${kreis(-1.72 - i * .1, -4, .11, .15)}"/>`).join("") }) + "</g>"
    + L(`M${f(mx + hx - .22)} ${f(hy - .2)}Q${f(mx + hx - .34)} ${f(hy + .12)} ${f(mx + hx - .05)} ${f(hy + .2)}`, "#a81b30", .15) + L(`M${f(mx + hx - .1)} ${f(hy)}L${f(ring[0])} ${f(ring[1])}`, "#a81b30", .13) + am(dx, 0, dg, dackel); })();

// ---- Igel ---- Platanenblatt: Mitte des Blatts bei 0/0, Stiel nach unten
const PLATANENBLATT = (() => { const r = "0,-1.5! .26,-.95 .36,-.78! .98,-1.12! .86,-.62 .8,-.44! 1.36,-.1! .74,.1 .5,.18! .62,.5! .1,.4", l = r.split(" ").slice(1).reverse().map(p => "-" + p).join(" ");
  return F(K(r + " " + l), "#d99c45") + F(K("0,-1.5! " + "0,.42! " + l), "#c27f3a") + L("M0 .9Q.05 .6 0 .3V-1.15M0 .25L.95 -.12M0 .25L-.95 -.12M0 .05L.72 -.82M0 .05L-.72 -.82", "#f0cd8c", .07); })();

// ---- Schlitten ---- Davoser Schlitten, Kufen auf y = 0, Sitzfläche bei y = -1.1, Seil vorn bei 2.55/-1.2
const SCHLITTEN = (() => { const kufe = "M-2.75 -.1H1.55C2.35 -.1 2.62 -.6 2.5 -1.2";
  return L("M-2.5 -.28H1.75C2.5 -.3 2.75 -.75 2.66 -1.3M-1.6 -.3V-1M.95 -.3V-1", "#7f5433", .19) + L("M-2.75 .02H1.6", "#8d959c", .08) + L(kufe, "#b3794a", .22)
    + F("M-1.98 -.95L-1.86 -.18H-1.56L-1.44 -.95ZM.72 -.95L.84 -.18H1.14L1.26 -.95Z", "#a56d40") + F("M-2.7 -1.3H2.3L2.55 -1.14V-.98H-2.7Z", "#c99462") + F("M-2.7 -1.1H2.55V-.94H-2.7Z", "#99653a") + F("M-2.7 -1.22H2.42L2.46 -1.18H-2.7Z", "#a9744a"); })();
const SCHNEEMANN = F(kreis(0, -.86, .92, .88), "#f4f6f8") + F(K("-.92,-.86 -.7,-1.4 -.5,-1 -.1,-.5 .5,-.32 .78,-.42 .5,-.06 0,.02 -.6,-.14"), "#c3cfdc") + F(kreis(.04, -2.1, .6), "#f4f6f8") + F(K("-.56,-2.1 -.4,-2.5 -.3,-2.1 .05,-1.75 .5,-1.75 .2,-1.5 -.3,-1.6"), "#c3cfdc")
  + F(kreis(.3, -2.24, .07) + kreis(.42, -1.16, .07) + kreis(.44, -.82, .07), "#3a363c") + F("M.52 -2.16L1.18 -2L.52 -1.94Z", "#e08a3c") + F(K("-.56,-1.78! 0,-1.54 .6,-1.74! .66,-1.5! 0,-1.28 -.6,-1.54!|-.44,-1.56! -.16,-1.46! -.3,-.72! -.62,-.8!"), ROT) + F("M-.4 -1.2L-.22 -1.16L-.26 -.98L-.45 -1.02Z", "#f6f1e8")
  + F(K("-.52,-2.32! -.4,-2.72 0,-2.9 .4,-2.74 .58,-2.38! .02,-2.5"), "#8a8177") + F(K("-.6,-2.3! 0,-2.55 .66,-2.36! .64,-2.2! 0,-2.38 -.58,-2.14!"), "#a39a8e");
const FAEUSTLING = (x, y, w, c, b) => `<g transform="translate(${x} ${y}) rotate(${w})">` + F(K("-.3,-.2 .1,-.24 .36,-.1 .36,.1 .1,.22 -.3,.18"), c) + F(K("-.06,-.14 .04,-.36 .2,-.34 .16,-.12"), c) + F("M-.36 -.22H-.2V.22H-.36Z", b) + "</g>";
const schlittenkind = (() => { const g = 1.3, zx = 4.1, [hx, hy] = gedreht([-1.5 * g, -2.72 * g], 7), sx = -3.6, hose = "#4f5a70", bein = (x, c, d) => F(Z(`${-.1 + x},-2.05,.66 ${.5 + x},-2.36,.6 ${.95 + x},-2.42,.54 ${1.25 + x},-2.1,.46 ${1.45 + x},-1.92,.4`), c) + `<g transform="translate(${1.5 + x} -1.72) rotate(-14)">${schuhbild({ schuh: d })}</g>`;
  return `<g transform="translate(${zx} 0) rotate(7)">` + geht(0, { mantel: "#56758a", hose: "#47434c", kopf: "muetze", hut: "#8fa5b0", haar: "#6b4a34", armH: [-1.5, -2.72], inHandH: FAEUSTLING(-1.5, -2.7, 140, "#7d5a48", "#5f4436"), inHand: FAEUSTLING(.62, -2.2, 78, "#8d6752", "#6d4f3f") }) + "</g>" + L(`M${f(zx + hx)} ${f(hy)}Q${f((zx + hx + sx + 2.55) / 2 + .1)} ${f((hy - 1.2) / 2 + .35)} ${f(sx + 2.55)} -1.15`, "#8a7460", .11)
    + `<g transform="translate(${sx} 0)">` + E(0, 0, 3, .2, "#223", `opacity=".14"`) + `<g class="fu-sk-huckel">` + SCHLITTEN + `<g class="fu-sk-mann">` + am(-1.82, -1.14, 1, SCHNEEMANN) + "</g>"
    + am(.42, .62, 1, figur({ sitzen: true, mantel: "#dfae4d", hose, kopf: "muetze", hut: "#5b8a72", haar: "#a5713f", schatten: false, armV: [1.62, -3.3], armH: [-1.2, -2.8], inHand: FAEUSTLING(1.62, -3.3, -8, "#5b8a72", "#47705c"), inHandH: FAEUSTLING(-1.18, -2.72, 110, "#4d7762", "#3f6452"), beine: bein(.14, imSchatten(hose, .25), "#4a3a30") + bein(-.04, hose, "#6b5140") })) + "</g></g>"
    + [0, 1, 2].map(i => `<path class="fu-auf" style="--d:1.3s;--v:${-i * .43}s;--x:-${1.1 + i * .3}px;--h:${-.5 - i * .15}px;--o:.95" fill="#fff" d="${kreis(-6.3, -.14, .2, .14)}${kreis(-6.1, -.08, .14, .1)}"/>`).join(""); })();

// ---- Zu zweit unterm Schirm ---- Er hält ihn so weit über sie, dass ihm die Traufe in den Kragen tropft
const schirmpaar = (() => { const er = -1.75, sie = 1.75, h = [1.34, -3.5], hx = er + h[0] * 1.3, hy = h[1] * 1.3;
  return geht(sie, { mantel: "#cf9d55", hose: "#4b5468", kopf: "lang", haar: "#7d4a30", schuh: "#6b4a3a", armV: [1.5, -3.25], armH: [-1.62, -3.15] }, 1.2)
    + `<g class="fu-wipp" style="--d:.9s;--h:-.14px">` + am(hx, hy, 1.22, regenschirm({ neig: 23, breite: 5.6 })) + "</g>"
    + geht(er, { mantel: "#70808c", hose: "#3f434e", kopf: "kurz", haar: "#2f2724", haut: HAUT[1], brille: true, armV: h, vorn: F(K("-.68,-3.5 -.5,-3.95 -.25,-4.03 -.12,-3.7 -.2,-3.2 -.36,-3.32 -.44,-2.85 -.62,-3"), "#4f5d69") })
    + [0, 1, 2].map(i => `<path class="fu-auf" style="--d:1.05s;--v:${-i * .35}s;--x:${[-.05, .1, -.15][i]}px;--h:3.5px;--o:1" fill="#7f9fb8" d="M${f(-1.72 - i * .22)} -9q.24 .46 0 .62q-.24 -.16 0 -.62Z"/>`).join("")
    + [0, 1].map(i => `<path class="fu-auf" style="--d:.7s;--v:${-i * .35}s;--x:${i ? -.7 : .1}px;--h:-.6px;--o:.9" fill="#7f9fb8" d="${kreis(-2.3, -5.3, .13)}"/>`).join(""); })();

// ---- Freitag, der 13. ---- Buckel: die Katze sieht die Maus kommen; die läuft unter ihr hindurch
const BUCKEL = (() => { const g = "#33302f", s = "#262321", d = "#1f1d1e", l = "#4c484a", R = "-1.38,-1.55 -1.28,-2.2 -.86,-2.86 -.2,-3.16 .42,-2.98 .92,-2.5 1.24,-2.05".split(" ").map(p => p.split(",").map(Number));
  // gesträubtes Fell: Zacken entlang des Rückens, nach hinten geneigt
  let haar = ""; for (let i = 0; i < R.length - 1; i++) for (let t = 0; t < 1; t += .34) { const [a, b] = [R[i], R[i + 1]], x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, q = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / q, uy = (b[1] - a[1]) / q; haar += `M${f(x - ux * .12)} ${f(y - uy * .12 + .08)}L${f(x + uy * .32 - ux * .1)} ${f(y - ux * .32 - uy * .1)}L${f(x + ux * .2)} ${f(y + uy * .2 + .08)}Z`; }
  const vorn = x => K(`${.62 + x},-1.9 ${1.18 + x},-1.95 ${1.2 + x},-1 ${1.12 + x},-.2 ${1.32 + x},-.12 ${1.36 + x},0! ${.88 + x},0! ${.9 + x},-.5 ${.74 + x},-1.2`), hinten = x => K(`${-1.4 + x},-1.7 ${-.68 + x},-1.9 ${-.66 + x},-1.35 ${-.92 + x},-.85 ${-.94 + x},-.2 ${-.72 + x},-.12 ${-.68 + x},0! ${-1.16 + x},0! ${-1.2 + x},-.45 ${-1.26 + x},-.85 ${-1.4 + x},-1.2`);
  return schatten(1.5) + F(vorn(-.24) + hinten(.26), d)
    + pendel(-1.25, -1.8, F(Z("-1.1,-1.75,.34 -1.55,-2.3,.56 -1.72,-3,.72 -1.62,-3.75,.6 -1.4,-4.3,0"), g) + F("M-1.9 -2.5L-2.18 -2.72L-1.94 -2.8L-2.24 -3.1L-1.98 -3.16L-2.2 -3.5L-1.9 -3.48L-2 -3.86L-1.6 -3.6L-1.5 -2.6ZM-1.2 -2.5L-1.14 -2.86L-1.3 -2.8L-1.12 -3.3L-1.34 -3.2L-1.2 -3.7L-1.5 -3.5Z", g), 3, .35)
    + F(haar, g) + F(K("-1.4,-1.5 -1.28,-2.2 -.86,-2.86 -.2,-3.14 .42,-2.98 .92,-2.56 1.5,-2.42 1.9,-2.1 1.7,-1.62 1.2,-1.45 .76,-1.42 .36,-1.82 -.12,-2 -.5,-1.75 -.72,-1.3 -1.15,-1.15"), g) + F(K("1.15,-1.6 .72,-1.42 .36,-1.82 -.12,-2 -.5,-1.75 -.72,-1.3 -.7,-1.75 -.2,-2.22 .4,-2.1 .8,-1.72"), s) + F(vorn(0) + hinten(0), g)
    + `<g transform="translate(.35 .1) rotate(9 1.3 -2)">` + F(K("1.5,-2.3 1.3,-2.84! 1.88,-2.38"), d) + F(K("1.05,-1.95 1.1,-2.28 .84,-2.72! 1.46,-2.46 1.76,-2.42 1.98,-2.22 2.1,-2.02 2.14,-1.9 2.04,-1.74 1.78,-1.6 1.4,-1.56 1.14,-1.7"), g) + F(K("1.12,-2.4 .96,-2.62! 1.28,-2.47"), "#6b5a5c")
    + F(K("1.84,-1.9 2.13,-1.94 2.04,-1.74 1.78,-1.62 1.56,-1.64"), l) + F(K("2.06,-2 2.17,-1.96 2.1,-1.88"), "#8d7477") + F(kreis(1.8, -2.1, .17), "#f4c542") + E(1.84, -2.1, .05, .13, "#1f1d20") + L("M2 -1.84L2.5 -1.94M2 -1.78L2.46 -1.72", "#8b8789", .035) + "</g>"; })();
const MAUS = F(Z("-.6,-.22,.12 -1.1,-.1,.09 -1.5,-.25,.06 -1.9,-.15,0"), "#b08d84") + `<g class="fu-geht" style="--takt:.09s">` + dreh("fu-b1", -.35, -.25, F(kreis(-.3, -.07, .16, .08), "#b08d84")) + dreh("fu-b2", .35, -.25, F(kreis(.38, -.07, .14, .08), "#b08d84"))
  + F(K("-.72,-.3 -.5,-.66 -.05,-.74 .35,-.62 .72,-.36 .84,-.22 .6,-.1 0,-.06 -.55,-.08"), "#8d8580") + F(K(".8,-.2 .6,-.1 0,-.06 -.55,-.08 -.1,-.2 .4,-.22"), "#c9c1ba") + F(kreis(.2, -.72, .2), "#7a726e") + F(kreis(.22, -.7, .12), "#d9aba0") + F(kreis(.52, -.4, .06), "#2c2a2e")
  + F("M.7 -.3L1.32 -.52L1.36 -.1L.76 -.06Z", "#f2cc62") + F("M.76 -.06L1.36 -.1L1.35 -.22L.74 -.17Z", "#d9a83f") + F(kreis(1.08, -.33, .06) + kreis(1.2, -.2, .04), "#d9a83f") + "</g>";
// Strecke von 500 nach 800 mit einer Pause bei 572; die eigene Regel fu-sw-weg ersetzt die gleichmäßige Fahrt von fu-fahrt
const KATZE = (() => { const tempo = 5.5, von = 500, bis = 800, halt = 72 / tempo, dauer = 3.6, d = (bis - von) / tempo + dauer, v = -(halt - 3.5), ende = halt + dauer;
  const P = t => +(t / d * 100).toFixed(3) + "%", O = o => `{opacity:${o}}`, R = (w, h) => `{transform:scale(${w},${h})}`, S = `--dk:${f(d)}s;--vk:${f(v)}s`;
  return { bild: `<g transform="translate(0 ${FUSS})"><g class="fu-fahrt fu-sw-weg" style="${S}"><g class="fu-sw-maus">` + am(0, .1, 1.15, `<g transform="scale(-1 1)">${MAUS}</g>`) + "</g>" + am(0, 0, 1.3, `<g class="fu-sw-geht">${katze({ takt: .3 })}</g><g class="fu-sw-steht"><g class="fu-sw-hoch">${BUCKEL}</g></g>`) + "</g></g>",
    css: `.fu-fahrt.fu-sw-weg{animation:fu-sw-weg var(--dk) linear var(--vk) infinite}@keyframes fu-sw-weg{0%{transform:translate(${von}px,0);opacity:0}4%{opacity:1}${P(halt)},${P(ende)}{transform:translate(${von + 72}px,0)}96%{opacity:1}100%{transform:translate(${bis}px,0);opacity:0}}
.fu-sw-geht{animation:fu-sw-geht var(--dk) linear var(--vk) infinite}@keyframes fu-sw-geht{0%,${P(halt + .03)}${O(1)}${P(halt + .06)},${P(ende - .06)}${O(0)}${P(ende - .03)},100%${O(1)}}
.fu-sw-steht{animation:fu-sw-steht var(--dk) linear var(--vk) infinite}@keyframes fu-sw-steht{0%,${P(halt)}${O(0)}${P(halt + .03)},${P(ende - .03)}${O(1)}${P(ende)},100%${O(0)}}
.fu-sw-hoch{transform-box:fill-box;transform-origin:50% 100%;animation:fu-sw-hoch var(--dk) ease-out var(--vk) infinite}@keyframes fu-sw-hoch{0%,${P(halt)}${R(1.08, .74)}${P(halt + .35)}${R(.97, 1.06)}${P(halt + .6)},${P(ende - .5)}${R(1, 1)}${P(ende)},100%${R(1.08, .76)}}
.fu-sw-maus{animation:fu-sw-maus var(--dk) linear var(--vk) infinite}@keyframes fu-sw-maus{0%,${P(halt - .6)}{transform:translate(14px,0);opacity:0}${P(halt - .3)}{transform:translate(12.4px,0);opacity:1}${P(halt + .7)}{transform:translate(4.6px,0)}${P(halt + 1.7)}{transform:translate(-.3px,0)}${P(ende - .5)}{transform:translate(-8px,0);opacity:1}${P(ende - .1)},100%{transform:translate(-10.4px,0);opacity:0}}` }; })();

// ---- Eichhörnchen ---- sammelt auf allen Vieren; gehortet wird, was rund ist – auch ein Weinkorken
const EICH_SUCHT = (() => { const g = "#b8643a", s = imSchatten(g, .18), fe = imSchatten(g, .3), l = misch(g, "#fff0dc", .3), w = "#f6ead9";
  return schatten(1.5) + pendel(-.8, -.4, F(K("-.7,-.4 -1.3,-.45 -1.8,-.95 -1.9,-1.65 -1.62,-2.2 -1.72,-2.7 -1.4,-3.12 -.9,-3.08 -.66,-2.7 -.8,-2.45! -1.06,-2.36 -1.12,-1.9 -1.16,-1.4 -.9,-.95 -.6,-.75"), g) + F(K("-.7,-.4 -1.3,-.45 -1.8,-.95 -1.9,-1.65 -1.62,-2.2 -1.72,-2.7 -1.5,-3.05 -1.42,-2.6 -1.32,-2.1 -1.48,-1.5 -1.2,-.8"), s) + F(K("-1.28,-2.84 -1,-2.9 -.82,-2.68 -1,-2.58 -1.18,-2.5 -1.24,-2.66"), l), 3, 1.1)
    + F(K(".1,-.7 .4,-.72 .48,-.32 .7,-.1 .74,0! .38,0! .26,-.3|-.5,-.3 0,-.3 .36,-.12 .38,0! -.4,0!"), fe)
    + F(K("-1.06,-.45 -1.02,-1 -.58,-1.4 0,-1.4 .5,-1.14 .9,-.78 .82,-.44 .4,-.3 -.3,-.26 -.8,-.24"), g) + F(K(".88,-.6 .7,-.38 .3,-.28 -.2,-.26 .1,-.46 .5,-.56"), w) + F(K("-.95,-.28 -.9,-.84 -.48,-1.04 -.12,-.74 -.16,-.28 .14,-.14 .16,0! -.74,0!"), s)
    + `<g class="fu-eich-such"><g transform="translate(1.05 -.84) rotate(36)">` + F(K("-.02,-.3 .08,-.84! .2,-.34"), fe) + F(K("-.38,0 -.3,-.32 .02,-.44 .32,-.3 .5,-.08 .58,.1 .46,.24 .1,.34 -.24,.28"), g) + F(K(".26,.1 .56,.12 .46,.24 .1,.34 -.06,.32"), w) + F(K("-.28,-.26 -.24,-.92! 0,-.4"), g) + F(K("-.26,-.6 -.24,-.92! -.13,-.62"), fe) + F(K(".5,0 .61,.07 .52,.14"), TINTE) + blick(.17, -.08, .085) + "</g></g>"
    + F(K(".42,-.75 .74,-.78 .84,-.38 1.06,-.1 1.1,0! .74,0! .6,-.3"), g); })();
const NUSS = (x, y, r = .2) => F(kreis(x, y - r * .92, r, r * .92), "#a8713f") + F(K(`${x - r},${f(y - r * 1.2)} ${x - r * .7},${f(y - r * 1.9)} ${x},${f(y - r * 2.1)} ${x + r * .7},${f(y - r * 1.9)} ${x + r},${f(y - r * 1.2)} ${x},${f(y - r * 1.35)}`), "#6f4c31");
const HORT = NUSS(1.62, 0) + NUSS(2.04, .02, .19) + NUSS(1.84, -.32, .18) + F("M2.42 -.03Q2.36 -.17 2.42 -.31L3.08 -.35Q3.16 -.17 3.08 .01Z", "#dcb98a") + F("M2.42 -.03L2.41 -.12L3.12 -.13Q3.12 -.05 3.08 .01Z", "#bd9565") + F(kreis(3.07, -.17, .08, .18), "#8e3a50") + F(kreis(2.62, -.24, .035) + kreis(2.8, -.17, .035) + kreis(2.9, -.27, .03), "#a67c4e");

// ---- Möwe mit Brezel ----
// Brezel um 0/0, 2,5 breit: dicker aufgesprungener Bauch unten, dünne Ärmchen übereinander, Hagelsalz
const BREZEL = F(Z("-.5,.66,.2 -.2,.3,.24 .05,.02,.26 .4,-.42,.3 .82,-.66,.34 1.15,-.3,.4 1.05,.28,.46 .58,.74,.54 0,.88,.58 -.58,.74,.54 -1.05,.28,.46 -1.15,-.3,.4 -.82,-.66,.34 -.4,-.42,.3"), "#b06a34") + F(Z("-.84,-.68,.3 -.4,-.44,.3 -.04,0,.26 .22,.32,.24 .52,.66,.22"), "#b06a34")
  + F(Z("1.3,-.2,.1 1.2,.35,.14 .65,.9,.18 0,1.06,.2 -.65,.9,.18 -1.2,.35,.14 -1.3,-.2,.1") + "M-.1 .06L.1 -.16L.14 -.1L-.04 .14Z", "#874b25") + F(Z("-.55,.72,0 -.25,.84,.14 .25,.84,.14 .55,.72,0"), "#ecc78f") + F(Z("-1,-.5,.05 -.8,-.72,.1 -.5,-.56,.05") + Z(".55,-.6,.05 .82,-.74,.1 1.05,-.52,.05"), "#d08d52")
  + F([[-.95, .1], [-1.1, -.15], [-.68, .52], [.72, .5], [.98, .12], [1.08, -.2], [.55, -.46], [-.6, -.5], [.1, -.02]].map(([x, y]) => `M${x - .06} ${y}l.06 -.06l.06 .06l-.06 .06Z`).join(""), "#fbf7ee");
const FLIEGT = (() => { const w = "#fbf9f4", g = "#d5dbe1", gr = "#aab4be", sw = "#45444a", schwinge = (c, e, v) => `<g class="fu-schlag" style="--d:.3s;--v:${v}s">` + F(K(".75,.1 .9,-.9 .55,-2 -.2,-3 -1.3,-3.85! -1.25,-3.3 -.95,-2.3 -.85,-1.2 -.7,.1"), e) + F(K(".75,.1 .9,-.9 .55,-2 -.2,-3 -.65,-3.35 -.7,-2.8 -.45,-1.9 -.4,-.9 -.35,.1"), c) + F(K("-.15,-2.95! -1.3,-3.85! -1.28,-3.2 -1.08,-2.66! -.6,-2.8"), sw) + "</g>";
  return `<g transform="translate(.32 -.12)">` + schwinge(imSchatten(gr, .16), g, -.02) + "</g>" + F(K("-1.5,-.12 -2.3,-.3! -2.5,.05! -2.4,.3! -1.5,.3"), w) + F(K("-1.6,.14 -2.42,.14! -2.4,.3! -1.4,.34"), g) + L("M-1 .42L-1.75 .52M-.95 .5L-1.6 .64", "#d98f72", .12)
    + F(K("-1.7,-.02 -.9,-.34 .1,-.42 .9,-.42 1.3,-.72 1.7,-.78 2,-.58 1.98,-.3 1.6,-.06 1.1,.3 .2,.52 -.8,.46"), w) + F(K("1.85,-.2 1.5,0 1.1,.3 .2,.52 -.8,.46 -1.6,.1 -.6,.24 .4,.24 1.1,-.02"), g)
    + F(K("1.94,-.62! 2.25,-.54 2.5,-.3! 2.3,-.32 1.96,-.36!"), "#e6b244") + F("M2.34 -.4L2.5 -.3L2.3 -.32Z", "#c8412e") + blick(1.7, -.52, .075) + schwinge(gr, w, 0); })();

// ---- Frisbee ---- ein Hund mit beweglichen Beinen: hb = hinten, vb = vorn
const FRIS = (() => { const d = 8, HX = 5.2, hg = 1.08, mx = -5.6, g = 1.3, schulter = [.3, -3.7], ruhe = [1.42, -3.3];
  const arm = [[0, 0], [.35, 40], [.6, 52], [.95, -8], [1.25, -34], [2.1, -6], [5.9, -6], [6.5, -16], [6.72, 6], [7.1, 0], [8, 0]], faust = w => { const [x, y] = gedreht([ruhe[0] + .6, ruhe[1] - .1], w, schulter); return [mx + x * g, y * g]; };
  // Hund (schaut nach links): Lage [sek, x, y, Neigung]; nach links springen heißt Drehung im Uhrzeigersinn
  const ort = [[0, 0, 0, 0], [1.2, 0, 0, 0], [1.55, .25, 0, -3], [2.05, -1.5, -3, 24], [2.5, -2.3, 0, -9], [2.75, -2.3, 0, 0], [5.3, -2.3, 0, 0], [5.5, -2.2, -.06, -5], [5.75, -2.3, -.14, 7], [6.1, -2.3, 0, 0], [6.9, -2.3, 0, 0], [7.15, -1.5, -.5, 4], [7.35, -1, 0, 0], [7.55, -.5, -.45, 4], [7.75, 0, 0, 0], [8, 0, 0, 0]];
  const maul = (i, dx = 0) => { const [, x, y, w] = ort[i], [a, b] = gedreht([-3 * hg, -1.98 * hg], w); return [HX + x + a + dx, y + b]; }, ab = faust(-8), fang = maul(3), wurf = maul(12 - 0), an = faust(-16); wurf[0] = maul(8)[0]; wurf[1] = maul(8)[1];
  const b = (w, t) => t.map(([s, x]) => [s, 0, 0, x * w]), scheibe = E(0, 0, .8, .2, "#a50d27") + E(0, -.06, .8, .17, ROT) + E(0, -.09, .46, .08, "#dd5565");
  let i = 0; const tier = hund({ farbe: "#bd8453", dunkel: "#7d5238", gehen: false, maul: `<g class="fu-fris-maul" transform="translate(3 -1.98)">${scheibe}</g>` }).replace(/fu-b[12]/g, () => ["fu-fris-hb", "fu-fris-vb", "fu-fris-hb", "fu-fris-vb"][i++]).replace(/<ellipse[^>]*opacity[^>]*>/, "");
  const A = n => `.${n}{animation:${n} ${d}s ease-in-out infinite}`;
  return { bild: amUfer(am(mx, 0, g, figur({ mantel: "#7d9bb5", hose: "#565d6b", kopf: "kappe", hut: "#e2c27e", haar: "#5a3d2c", kurzarm: true, armV: ruhe, klV: "fu-fris-arm", inHand: `<g class="fu-fris-hand" transform="translate(${f(ruhe[0] + .6)} ${ruhe[1] - .1})">${scheibe}</g>` }))
      + `<g transform="translate(${HX} 0)"><g class="fu-fris-sch">${E(0, 0, 2.3, .22, "#112", `opacity=".14"`)}</g><g class="fu-fris-hund">${am(0, 0, hg, `<g transform="scale(-1 1)">${tier}</g>`)}</g></g>` + `<g class="fu-fris-flug">${scheibe}</g>`),
    css: [A("fu-fris-arm"), lauf("fu-fris-arm", d, b(1, arm)), A("fu-fris-hund"), lauf("fu-fris-hund", d, ort.map(([t, x, y, w]) => [t, x, y, w, 1, 1, t === 1.55 ? "ease-out" : t === 2.05 ? "ease-in" : ""])),
      A("fu-fris-sch"), lauf("fu-fris-sch", d, ort.map(([t, x, y]) => [t, x, 0, 0, 1 + y * .1, 1])),
      A("fu-fris-hb"), lauf("fu-fris-hb", d, b(1, [[0, 0], [1.2, 0], [1.55, -14], [1.8, 62], [2.05, 58], [2.5, -12], [2.75, 0], [6.9, 0], [7.15, 30], [7.35, 0], [7.55, 30], [7.75, 0], [8, 0]])), A("fu-fris-vb"), lauf("fu-fris-vb", d, b(1, [[0, 0], [1.2, 0], [1.55, 16], [1.8, -58], [2.05, -66], [2.5, -18], [2.75, 0], [6.9, 0], [7.15, -24], [7.35, 0], [7.55, -24], [7.75, 0], [8, 0]])),
      `.fu-fris-flug{animation:fu-fris-flug ${d}s linear infinite}@keyframes fu-fris-flug{` + [[0, ...ab, 0], [.94, ...ab, 0], [.95, ...ab, 1], [1.3, ab[0] + (fang[0] - ab[0]) * .36, ab[1] - 1.5, 1], [1.7, ab[0] + (fang[0] - ab[0]) * .72, fang[1] - .5, 1], [2.05, ...fang, 1], [2.06, ...fang, 0], [5.74, ...wurf, 0], [5.75, ...wurf, 1], [6.1, wurf[0] + (an[0] - wurf[0]) * .4, wurf[1] - 2, 1], [6.5, ...an, 1], [6.51, ...an, 0], [8, ...an, 0]].map(([t, x, y, o]) => `${+(t / d * 100).toFixed(3)}%{transform:translate(${f(x)}px,${f(y)}px) rotate(${t > .9 && t < 1.4 ? -10 : t > 5.7 && t < 6.2 ? 9 : 0}deg);opacity:${o}}`).join("") + "}",
      `.fu-fris-maul{animation:fu-fris-maul ${d}s linear infinite}`, sicht("fu-fris-maul", d, [[0, 0], [2.06, 1], [5.76, 0]], .01), `.fu-fris-hand{animation:fu-fris-hand ${d}s linear infinite}`, sicht("fu-fris-hand", d, [[0, 1], [.96, 0], [6.52, 1]], .01)].join("\n") }; })();

// ---- Mähroboter ---- 4,2 lang, Räder auf y = 0; auf dem Deckel (-.2/-1.5) ein Vogel
const MAEHER = (() => { const g = "#8f9b98", s = "#6d7876", l = "#c3cbc6", d = "#47494c", reifen = Array.from({ length: 12 }, (_, i) => { const w = i * Math.PI / 6; return `M${f(-1.15 + Math.cos(w) * .52)} ${f(-.66 + Math.sin(w) * .52)}L${f(-1.15 + Math.cos(w) * .68)} ${f(-.66 + Math.sin(w) * .68)}`; }).join("");
  return E(0, 0, 2.3, .2, "#112", `opacity=".16"`) + F(kreis(1.45, -.3, .3), "#3a3b3e") + F(K("-2.05,-.36! -2,-.7 -1.2,-.92 1.5,-.8 2.1,-.6 2.12,-.34! 1.7,-.22! -1.8,-.22!"), d)
    + F(K("-2.1,-.55! -2.02,-1.1 -1.5,-1.44 -.5,-1.56 .6,-1.5 1.5,-1.2 2.05,-.8 2.16,-.5! 1.2,-.56 -.4,-.62"), g) + F(K("-1.8,-1.18 -1.4,-1.42 -.5,-1.55 .6,-1.5 1.45,-1.22 1.7,-1.05 .6,-1.24 -.6,-1.3"), l) + F(K("2.16,-.5! 2.1,-.74 1.2,-.78 -.5,-.8 -2.09,-.72! -2.1,-.55! -.4,-.6 1.2,-.54"), s)
    + F(K("-.75,-1.5! -.6,-1.66! .24,-1.64! .42,-1.5! -.2,-1.44"), d) + F("M.98 -1.02L1.5 -.94L1.48 -.84L.96 -.92Z", d)
    + dreh("fu-mr-rad", -1.15, -.66, F(kreis(-1.15, -.66, .62), "#3a3b3e") + L(reifen, "#3a3b3e", .14) + F(kreis(-1.15, -.66, .36), g) + L("M-1.15 -.96V-.36M-1.41 -.81L-.89 -.51M-1.41 -.51L-.89 -.81", s, .07) + F(kreis(-1.15, -.66, .12), d)) + F(kreis(1.45, -.3, .13), g)
    + `<circle class="fu-mr-auge" cx="1.86" cy="-.84" r=".13" fill="#f4b942"/>`; })();
const GRAS = (x, h, n, c, saat = 1) => F(Array.from({ length: n }, (_, i) => { const q = x + (i - (n - 1) / 2) * .19, k = h * (.62 + .38 * Math.abs(Math.sin(i * 2.3 + saat))), b = Math.sin(i * 1.7 + saat) * .36 + (i - (n - 1) / 2) * .09; return `M${f(q - .09)} 0Q${f(q)} ${f(-k * .6)} ${f(q + b)} ${f(-k)}Q${f(q + b * .4 + .12)} ${f(-k * .5)} ${f(q + .09)} 0Z`; }).join(""), c);
const BLAETTER = (x, y, r, v) => Array.from({ length: 10 }, (_, i) => { const w = (i + v) * Math.PI / 5, c = Math.cos(w), s = Math.sin(w), p = (q, t) => `${f(x + c * q * r - s * t * r)} ${f(y + (s * q * r + c * t * r) * .86)}`; return `M${p(.2, .08)}C${p(.5, .26)} ${p(.95, .24)} ${p(1, 0)}C${p(.95, -.24)} ${p(.5, -.26)} ${p(.2, -.08)}Z`; }).join("");
const MARGERITE = (x, y, r) => F(BLAETTER(x, y + .03, r * .97, .5), "#b9c2cc") + F(BLAETTER(x, y, r, 0), "#fdfcf9") + E(x, y, r * .32, r * .28, "#f0b93c") + E(x - r * .05, y + r * .08, r * .24, r * .16, "#d89a2b");
const BLUME = F(K("2.5,0! 2.62,-1 2.5,-2.1 2.64,-2.1 2.76,-1 2.68,0!"), "#6d9a55") + F(K("2.64,-.7! 3,-1.1 3.35,-1.2! 3.15,-.8 2.68,-.5!"), "#7fae62") + `<g transform="rotate(-8 2.56 -2.5)">${MARGERITE(2.56, -2.56, .95)}</g>`;

// ---- Tauben ---- Täuberich balzt: Kropf gebläht, Schwanz gefächert am Boden
const TAEUBER = F(K("-1.72,-.02! -1.86,-.3! -1,-.9 -.2,-.95 -.2,-.45 -1,-.12"), "#5d6570") + L("M-.02 -.3L.02 -.02M-.16 0L.02 -.02L.2 0M.3 -.3L.34 -.02M.16 0L.34 -.02L.52 0", "#c0625a", .07)
  + F(K("-1.5,-.3! -1,-.85 -.4,-1.2 .2,-1.42 .75,-1.4 1.04,-1.05 .95,-.62 .55,-.3 0,-.2 -.6,-.24 -1.3,-.12!"), "#98a1ac") + F(K("1.02,-.9 .95,-.62 .55,-.3 0,-.2 -.5,-.22 .1,-.4 .7,-.6"), "#b6bdc6") + F(K(".05,-1.1 -.4,-1.14 -.95,-.82 -1.4,-.36! -.7,-.4 -.1,-.46 .2,-.75"), "#c0c7cf") + F(K("-.42,-1.08 -.26,-1.12 -.2,-.8 -.3,-.48 -.46,-.46 -.36,-.76|-.8,-.9 -.66,-.96 -.58,-.7 -.68,-.44 -.84,-.42 -.74,-.66"), "#555c67")
  + `<g class="fu-tb-hals">` + F(K("-.04,-1.2 .08,-1.72 .34,-2.1 .7,-2.16 1,-1.9 1.2,-1.45 1.16,-1.02 1,-.72! .86,-.86! .68,-.66! .5,-.82! .3,-.7! .2,-.9"), "#8b8da4") + F(K(".02,-1.2 .08,-1.72 .34,-2.1 .7,-2.16 1,-1.9 1.2,-1.45 1.14,-1.06 .7,-.98 .25,-1.02"), "#90799b") + F(K(".08,-1.66 .34,-2.1 .7,-2.16 1,-1.9 1.16,-1.56 .7,-1.42 .3,-1.45"), "#6c9484") + F(K(".14,-1.7 .36,-2.08 .5,-1.7 .36,-1.2 .3,-.95 .05,-1.15"), "#5d6f78", `opacity=".5"`)
  + F(K(".34,-2 .42,-2.34 .68,-2.48 .94,-2.36 1,-2.12 .86,-1.96 .56,-1.9"), "#98a1ac") + F(K(".97,-2.28! 1.14,-2.2 1.24,-2.06! .98,-2.08!"), "#5a5350") + F(K(".96,-2.32 1.07,-2.25 1,-2.2"), "#f1ece4") + F(kreis(.78, -2.24, .085), "#cf7a3a") + F(kreis(.79, -2.24, .045), "#2c2a2e") + "</g>";
// angebissene Brotscheibe, fast so groß wie der Spatz
const BROT = `<g transform="rotate(7)">` + F(K("-.56,0! -.58,-.55 -.82,-.72 -.84,-1.1 -.5,-1.36 0,-1.3 .42,-1.38! .5,-1.12 .76,-.98! .84,-.78 .6,-.55 .62,0!"), "#a5682f") + F(K("-.44,-.1! -.46,-.6 -.7,-.78 -.7,-1.06 -.44,-1.23 0,-1.17 .32,-1.24! .42,-1.04 .68,-.88! .7,-.78 .48,-.6 .5,-.1!"), "#f1dbb0") + F(K("-.44,-.1! -.46,-.6 -.7,-.78 -.7,-1.06 -.5,-.8 -.3,-.55 -.28,-.1!"), "#e0c08c")
  + F(kreis(-.16, -.84, .1, .07) + kreis(.2, -.62, .08, .06) + kreis(-.06, -.36, .09, .07) + kreis(.3, -.92, .06) + kreis(.3, -.3, .06), "#d3ad74") + "</g>";

export default [
  // Gassi gehen: Der Dackel bestimmt das Tempo, der Kaffee schwappt
  { n: "gassi", ort: "ufer", platz: "ufer-weg", wetter: "sbr", spiegeln: true, bild: hinher(gassi, { von: 713, bis: 754, d: 30, y: FUSS }) },
  // Herbst: Das Kleine hat sich eingedeckt
  { n: "igel", ort: "ufer", platz: "ufer-weg", zeit: "h", wetter: "sbr", spiegeln: true,
    bild: hinher(am(1.4, 0, 1.4, igel({ takt: .2 }) + `<g transform="translate(-.95 -1.5) rotate(-38) scale(.5)">${PLATANENBLATT}</g>`)
      + `<g class="fu-ig-nach">` + am(-3.1, 0, .82, igel({ takt: .13, farbe: "#8a6d50" }) + `<g class="fu-geht" style="--takt:.13s"><g transform="translate(-.3 -1.42) rotate(-62) scale(1.34)">${PLATANENBLATT}</g></g>`) + "</g>", { von: 711, bis: 740, d: 50, y: FUSS }),
    css: `.fu-ig-nach{animation:fu-ig-nach 7s ease-in-out infinite}` + lauf("fu-ig-nach", 7, [[0], [3, -1], [3.9, -1.1], [5, .1], [7]]) },
  // Winter: Auf dem Schlitten fährt noch einer mit
  { n: "schlittenkind", ort: "ufer", platz: "ufer-weg", zeit: "w", wetter: "n", spiegeln: true, bild: hinher(schlittenkind, { von: 714, bis: 754, d: 38, y: FUSS }),
    css: `.fu-sk-huckel{animation:fu-sk-huckel 5s ease-in-out infinite}` + lauf("fu-sk-huckel", 5, [[0], [1.5], [1.7, 0, -.2, -4], [1.95, 0, -.12, 2], [2.2], [5]])
      + `\n.fu-sk-mann{transform-box:fill-box;transform-origin:50% 100%;animation:fu-sk-mann 5s ease-in-out infinite}` + lauf("fu-sk-mann", 5, [[0], [1.6], [1.85, 0, -.3, -6], [2.15, 0, 0, 5], [2.5, 0, 0, -2], [2.8], [5]]) },
  { n: "schirmpaar", ort: "ufer", platz: "ufer-weg", wetter: "r", spiegeln: true, bild: hinher(schirmpaar, { von: 712, bis: 754, d: 38, y: FUSS }) },
  { n: "schwarze-katze", ort: "ufer", platz: "ufer-weg", wetter: "sbrn", am: "fr13", stufe: 3, ...KATZE },
  { n: "eichhoernchen", ort: "ufer", platz: "ufer-*", zeit: "hw", wetter: "sbn",
    bild: amUfer(am(-.6, 0, 1.5, `<g class="fu-eich-sitzt">` + eichhoernchen({ klKopf: "fu-eich-kopf" }) + `</g><g class="fu-eich-geht"><g class="fu-eich-vor">${EICH_SUCHT}</g></g>` + HORT)),
    css: `.fu-eich-kopf{animation:fu-eich-kopf 11s linear infinite}` + lauf("fu-eich-kopf", 11, [[0], ...[1, 1.9, 4.3, 5.2].flatMap(t => [0, .12, .24, .36, .48, .6].map((q, i) => [t + q, 0, 0, i % 2 ? 7 : 0])), [6, 0, 0, 0], [11]])
      + `\n.fu-eich-such{transform-box:view-box;transform-origin:.7px -.8px;animation:fu-eich-such 11s ease-in-out infinite}` + lauf("fu-eich-such", 11, [[0], [7], [7.25, 0, 0, 14], [7.5, 0, 0, 2], [7.75, 0, 0, 14], [8, 0, 0, 2], [9.2], [9.4, 0, 0, 12], [9.6], [11]])
      + `\n.fu-eich-vor{animation:fu-eich-vor 11s ease-in-out infinite}` + lauf("fu-eich-vor", 11, [[0, -.5], [6.1, -.5], [6.5, -.5], [6.65, -.2, -.3], [6.8, .1], [8.6, .1], [8.8, -.2, -.25], [9, -.5], [11, -.5]])
      + `\n.fu-eich-sitzt{animation:fu-eich-sitzt 11s linear infinite}` + sicht("fu-eich-sitzt", 11, [[0, 1], [6.1, 0], [10, 1]]) + `\n.fu-eich-geht{animation:fu-eich-geht 11s linear infinite}` + sicht("fu-eich-geht", 11, [[0, 0], [6.1, 1], [10, 0]]) },
  // Die Möwe hat eine Brezel erbeutet und kommt damit kaum hoch; die andere wartet darunter
  { n: "moewe-brezel", ort: "ufer", platz: "ufer-*",
    bild: amUfer(am(-4.4, 0, 1.55, `<g transform="rotate(-5)">${moewe(1)}</g>`, "fu-mb-huepf") + F(kreis(-.4, -.08, .12, .09) + kreis(.9, -.06, .09, .07) + kreis(1.5, -.09, .13, .1), "#b9773a")
      + `<g class="fu-mb-flug">` + am(1.6, -6, 1.3, `<g class="fu-wipp" style="--d:.3s;--h:-.35px;--v:-.3s">` + dreh("fu-pendel", 2.2, -.86, `<g transform="translate(2.54 .24) rotate(32) scale(1.08)">${BREZEL}</g>`, "--w:5deg;--d:.9s") + `<g transform="rotate(-13)">${FLIEGT}</g></g>`) + "</g>"),
    css: `.fu-mb-flug{animation:fu-mb-flug 8s ease-in-out infinite}` + lauf("fu-mb-flug", 8, [[0, 0, 0], [1.6, .6, 1.5, 3], [3.4, -.3, -.9, -4], [5, .2, -.2], [6.4, .9, 1.1, 3], [8]])
      + `\n.fu-mb-huepf{animation:fu-mb-huepf 8s ease-out infinite}` + lauf("fu-mb-huepf", 8, [[0], [1.1], [1.25, 0, .05, 0, 1.06, .9], [1.5, .9, -1.1, -12], [1.8, 1.3, 0, 0, 1.05, .92], [2], [6, 1.2], [6.1, 1.2, .05, 0, 1.06, .9], [6.35, .7, -.9, -10], [6.6], [8]].map(s => s[0] === 2 ? [2, 1.2] : s)) },
  // Frisbee: Der Hund fängt – und wirft zurück
  { n: "frisbeehund", ort: "ufer", platz: "ufer-*", zeit: "fs", stufe: 2, ...FRIS, kalender: { zeit: 1.9 } },
  // Der Mähroboter macht einen Bogen um die Margerite, der Vogel fährt mit
  { n: "maehroboter", ort: "ufer", platz: "ufer-*", zeit: "fs",
    bild: amUfer(`<g class="fu-mr-fahrt">` + am(0, 0, 1.15, MAEHER + `<g class="fu-huepf" style="--d:3.7s;--h:-.35px">` + am(-.2, -1.62, 1.05, vogel({ farbe: "#6f5f52", bauch: "#d98a5a", schnabel: "#6b5a48" })) + "</g>"
      + [0, 1, 2].map(i => `<path class="fu-auf" style="--d:1s;--v:${-i * .33}s;--x:-${1 + i * .3}px;--h:-${.5 + i * .3}px;--o:.95" fill="#7fae62" d="M-2 -.15q-.02 -.3 .2 -.5q.04 .32 -.2 .5ZM-2.4 -.1q.06 -.24 .36 -.26q-.1 .26 -.36 .26Z"/>`).join("")) + "</g>" + GRAS(2.66, 1.5, 9, "#7fae62") + dreh("fu-pendel", 2.6, 0, BLUME, "--w:3deg;--d:1.9s") + GRAS(2.5, .95, 7, "#96c178", 3)),
    css: `.fu-mr-fahrt{animation:fu-mr-fahrt 17s ease-in-out infinite}` + lauf("fu-mr-fahrt", 17, [[0, -5], [2.8, -.9], [3.6, -.9], [4.2, -1.5], [4.6, -1.5], [5.4, -.4, -.6], [7.4, 4.3, -.6], [8.2, 5.1], [8.9, 5.1], [8.95, 5.1, 0, 0, -1], [9.6, 5.1, 0, 0, -1], [10.6, 4, -.6, 0, -1], [13.4, -1.2, -.6, 0, -1], [14.3, -2.4, 0, 0, -1], [16.1, -5, 0, 0, -1], [16.5, -5, 0, 0, -1], [16.55, -5], [17, -5]])
      + `\n.fu-mr-rad{animation:fu-mr-rad 17s ease-in-out infinite}` + lauf("fu-mr-rad", 17, [[0], [2.8, 0, 0, 340], [3.6, 0, 0, 340], [4.2, 0, 0, 290], [4.6, 0, 0, 290], [8.2, 0, 0, 840], [9.6, 0, 0, 840], [16.1, 0, 0, 1680], [17, 0, 0, 1680]])
      + `\n.fu-mr-auge{animation:fu-mr-auge 17s linear infinite}` + sicht("fu-mr-auge", 17, [[0, .25], [2.9, 1], [3.15, .25], [3.4, 1], [3.65, .25], [3.9, 1], [4.6, .25]]) },
  // Der Täuberich balzt, sie frisst, und der Spatz holt sich das Brot
  { n: "tauben", ort: "ufer", platz: "ufer-*", wetter: "sbr",
    bild: amUfer(am(-.3, 0, .94, E(-5.9, 0, 1.9, .2, "#112", `opacity=".12"`) + E(-2, 0, 1.9, .2, "#112", `opacity=".12"`) + E(2.4, 0, 2, .22, "#112", `opacity=".12"`) + am(-5.9, 0, 1.45, taube(1, -.9)) + am(-2.1, 0, 1.45, taube(-1, -2.4)) + am(2.4, 0, 1.36, TAEUBER, "fu-tb-balz")
      + `<g class="fu-tb-weck">` + am(5.45, 0, 1.05, BROT) + `</g><g class="fu-tb-spatz">` + am(7, 0, .95, vogel({ s: -1, farbe: "#94704e", bauch: "#dccfbd", schnabel: "#4f4843", fluegel: "#6f4f38" }) + F(K("-.62,-.9 -.42,-.94 -.34,-.7 -.5,-.58"), "#4a3d36")) + "</g>"
      + F(kreis(-3.95, -.1, .14, .1) + kreis(-3.5, -.06, .11, .08) + kreis(-4.35, -.05, .1, .07) + kreis(-3.7, .02, .12, .09), "#c8954e"))),
    css: `.fu-tb-balz{animation:fu-tb-balz 8s ease-in-out infinite}` + lauf("fu-tb-balz", 8, [[0, 0, 0, 0, -1], [2.6, 0, 0, 0, -1], [2.68, 0, 0, 0, 1], [4.2, 0, 0, 0, 1], [4.28, 0, 0, 0, -1], [8, 0, 0, 0, -1]])
      + `\n.fu-tb-hals{transform-box:fill-box;transform-origin:30% 90%;animation:fu-tb-hals 2s ease-in-out infinite}` + lauf("fu-tb-hals", 2, [[0], [.45, 0, 0, 22, 1.08, .96], [.8, 0, 0, 14, 1.1, 1], [1.25], [2]])
      + `\n.fu-tb-spatz{animation:fu-tb-spatz 10s ease-in-out infinite}@keyframes fu-tb-spatz{` + [[0, 1.2, 0, 0], [.4, 1.2, 0, 1], [1.2, 1.2, 0, 1], [1.35, .6, -.7, 1], [1.5, 0, 0, 1], [3, 0, 0, 1], [3.15, .3, -.3, 1], [3.3, .5, 0, 1], [4.1, .5, 0, 1], [4.3, .9, -.35, 1], [4.5, 1.1, 0, 1], [7.4, 1.1, 0, 1], [7.7, 1.8, -.4, 1], [8, 2.4, 0, 0], [10, 1.2, 0, 0]].map(([t, x, y, o]) => `${f(t * 10)}%{transform:translate(${x}px,${y}px);opacity:${o}}`).join("") + "}"
      + `\n.fu-tb-weck{animation:fu-tb-weck 10s ease-in-out infinite}@keyframes fu-tb-weck{` + [[0, 0, 0, 1], [3, 0, 0, 1], [3.15, .3, -.16, 1], [3.3, .5, 0, 1], [4.1, .5, 0, 1], [4.3, .9, -.2, 1], [4.5, 1.1, 0, 1], [7.4, 1.1, 0, 1], [7.7, 1.8, -.25, 1], [8, 2.4, 0, 0], [8.1, 0, 0, 0], [9.6, 0, 0, 1], [10, 0, 0, 1]].map(([t, x, y, o]) => `${f(t * 10)}%{transform:translate(${x}px,${y}px);opacity:${o}}`).join("") + "}" },
];
