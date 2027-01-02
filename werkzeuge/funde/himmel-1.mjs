// Fundstücke am Himmel. Jedes ist ein kleines eigenes Bild (viewBox frei wählbar), das mit himmel() an eine Stelle
// gesetzt wird oder mit zug() quer über den Himmel zieht. Lage in % der Logofläche: t negativ = über dem Logo.
import { f, dreh, himmel, zug, figur, kopfbild, beinbild, misch, imSchatten, TINTE, HAUT, kreis, L, F, E } from "./hilfen.mjs";
import { pendel, wipp, propeller, schweb, moewe, gans, storch, FLUGZEUG } from "./teile.mjs";
import { korb } from "./dinge.mjs";

const ROT = "#c8102e", sonne = (x, y, r) => `M${f(x - r)} ${f(y)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`;

// Zeppelin: Rumpf aus Längsbahnen. Jede Naht ist der Umriss, in der Höhe auf den Anteil s gestaucht (-1 oben … 1 unten)
const ZY = 11, bug = (s, auf) => { const y = h => f(ZY + h * s); return auf ? `C60.6 ${y(5.4)} 51 ${y(7.6)} 38 ${y(7.6)}C24 ${y(7.6)} 14 ${y(4.6)} 5 ${ZY}Z` : `M5 ${ZY}C14 ${y(4.6)} 24 ${y(7.6)} 38 ${y(7.6)}C51 ${y(7.6)} 60.6 ${y(5.4)} 62 ${ZY}`; };
const bahnen = (a, b) => bug(a) + bug(b, true);
const ZEPPELIN = (() => {
  const s = [-1, -.9, -.68, -.38, -.04, .3, .6, .83, 1], ton = ["#fffdf8", "#f8f5ee", "#efece6", "#e5e3df", "#d8d7d7", "#c9c9cd", "#b9bac2", "#a9abb7"];
  const spant = "M15 6.80Q12.90 11 15 15.20M21.5 5.04Q20.05 11 21.5 16.96M29 3.85Q28.30 11 29 18.15M43.5 3.55Q44.25 11 43.5 18.45M50.5 4.30Q51.95 11 50.5 17.70";
  const fenster = [41.4, 43.9, 46.4, 48.9], koepfe = [[42.3, "#4a3a2e"], [47.1, "#b5b0aa"], [49.7, "#8a5a3c"]];
  return F("M16.5 7.3Q12 4.2 9.8 1.2Q7.6 .6 6.4 1.3Q5.6 5 6.3 9.9Z", "#c4c6cd") + F("M8.4 8.9L8.1 .85Q7.1 .85 6.4 1.3Q5.6 5 6.3 9.9Z", ROT) + F("M16.5 14.7Q12 17.8 9.8 20.8Q7.6 21.4 6.4 20.7Q5.6 17 6.3 12.1Z", "#9da0ac") + F("M8.4 13.1L8.1 21.15Q7.1 21.15 6.4 20.7Q5.6 17 6.3 12.1Z", "#a01b31")
    + s.slice(0, -1).map((a, i) => F(bahnen(a, s[i + 1]), ton[i])).join("") + L(spant, "#8f8f99", .14, `opacity=".55"`)
    + F("M56.5 5.91C59.7 7.21 61.5 9.3 62 11C61.5 12.7 59.7 14.79 56.5 16.09Q59 11 56.5 5.91Z", "#5a5a72", `opacity=".13"`)
    // rote Binde, halbe Sonne des Boniblatts
    + F(sonne(36, 11.3, 2.9), ROT) + L("M31.8 12.4H40.2", "#3d3934", .5) + L("M33 13.5H39", "#3d3934", .3)
    + F("M17 10.3Q12 9.9 8.8 9.9L3.9 11.6Q3.7 12.5 4.3 12.9L9.6 12.6Z", "#eceae6") + F("M17 10.3L9.6 12.6L4.3 12.9Q3.8 12.6 3.8 12.2L9.3 11.9Z", "#a9abb7") + F("M7.4 10.35L3.9 11.6Q3.7 12.5 4.3 12.9L6.5 12.78Z", ROT)
    // Motorgondeln
    + L("M24.7 16.6L25.3 18.4M27.4 16.9L27 18.4", "#7f818d", .28) + F("M23.4 19Q23.7 18.2 25 18.1H27.8Q29.2 18.4 29.3 19.1Q29.1 20 27.6 20.1H25Q23.7 20 23.4 19Z", "#c9c9cd") + F("M23.4 19.1Q26 19.7 29.3 19.1Q29.1 20 27.6 20.1H25Q23.7 20 23.4 19.1Z", "#8f92a0") + propeller(23, 19.1, 1.9)
    // Kabine mit Gästen; einer winkt mit dem Taschentuch
    + F("M38 17.6H53.4Q55.7 18.3 54.9 20Q53.6 22.3 50 22.3H42.6Q39.6 22.1 38 17.6Z", "#f2eee6") + F("M38.9 20.1H54.85Q53.5 22.3 50 22.3H42.6Q40.2 22.1 38.9 20.1Z", "#c8102e") + F("M40.3 21.3H53.6Q52.2 22.3 50 22.3H42.6Q41.2 22.2 40.3 21.3Z", "#9a1a30")
    + F(fenster.map(x => `M${x} 18.3h2v1.6h-2Z`).join("") + "M51.5 18.3H53.6Q55 18.7 54.7 19.9H51.5Z", "#5d7488") + koepfe.map(([x, c], i) => F(kreis(x, 19.15, .46), HAUT[i]) + F(`M${f(x - .5)} 19.15A.5 .5 0 0 1 ${f(x + .5)} 19.1Q${x} 18.85 ${f(x - .2)} 19.3Z`, c)).join("") + F(fenster.map(x => `M${x} 18.3h.9l-.7 1.6h-.2Z`).join("") + "M52.9 18.3H53.6Q55 18.7 54.75 19.7Z", "#b9ccd6", `opacity=".8"`)
    + F("M37.7 17.2H53.5Q54.3 17.4 54.6 18H38Z", "#a9abb7") + dreh("fu-zp-tuch", 50.3, 19.7, L("M50.2 19.7L51.3 20.3", "#d9a982", .36) + F("M51.2 20.2Q51.7 19.4 52.7 20Q53.2 20.4 53.9 20Q53.6 21.3 52.6 21.3Q51.7 21.1 51.3 20.5Z", "#fffdf8"))
    // Halteleine am Bug, blinder Passagier auf dem Rücken
    + L("M61.8 11.2C62.6 14 61.4 16.5 62.2 19.5", "#7d7468", .2) + `<g transform="translate(31.5 3.95) scale(1.25)">${moewe(-1)}</g>` + `<circle class="fu-blink" style="--d:1.1s" cx="7.3" cy=".8" r=".4" fill="#e2452f"/>`;
})();

// Brezel: knusprige Arme, aufgesprungener Bauch unten, Salz
const BREZEL = L("M-1.7 1.9C-1 1 .1 .4 .6 -.7C1 -1.8 1.5 -2.5 2.3 -2.4C3.6 -2.2 3.6 .1 2.7 1.4C2 2.4 1 2.7 0 2.7C-1 2.7 -2 2.4 -2.7 1.4C-3.6 .1 -3.6 -2.2 -2.3 -2.4C-1.5 -2.5 -1 -1.8 -.6 -.7C-.1 .4 1 1 1.7 1.9", "#8a4a24", 1.15) + L("M1.1 -1.9C1.6 -2.6 2.7 -2.7 3.05 -1.6M-3.05 -.1C-3.3 -1.7 -2.7 -2.7 -1.8 -2.5M-.4 -.5C.1 .4 .9 .9 1.4 1.5M.2 -.1L-.9 .9", "#b8703a", .5)
  + F("M-2.7 1.3Q0 2.7 2.7 1.3Q2.4 3.7 0 3.8Q-2.4 3.7 -2.7 1.3Z", "#8a4a24") + F("M-2 2.2Q0 3 2 2.2Q1.3 3.3 0 3.3Q-1.3 3.3 -2 2.2Z", "#f0d3a0") + F([[-2.9, -1.4], [-2.6, .3], [2.9, -.9], [2.5, .8], [1.9, -2.3], [.1, .3], [-1.9, -2.2], [-1.2, 1.3], [1.3, 1.3]].map(([x, y]) => kreis(x, y, .17)).join(""), "#fdfcf9");
const UFO = (() => {
  const g = "#93b886", gs = imSchatten(g, .2);
  return `<defs><linearGradient id="fu-uf-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeaa0" stop-opacity=".85"/><stop offset="1" stop-color="#ffeaa0" stop-opacity="0"/></linearGradient></defs>`
    + `<g class="fu-uf-strahl"><path fill="url(#fu-uf-g)" opacity=".55" d="M14.5 17.5L6 37H34L25.5 17.5Z"/><path fill="url(#fu-uf-g)" d="M16.5 17.5L11.5 37H28.5L23.5 17.5Z"/></g>` + `<g class="fu-uf-brezel">${BREZEL}</g>`
    // Kugeln des Fahrwerks, Unterseite mit Luke
    + F(kreis(11, 17.5, 1.5) + kreis(29, 17.5, 1.5), "#8a8f92") + F(kreis(10.7, 17.1, .8) + kreis(28.7, 17.1, .8), "#b6bbb9")
    + F("M4 13.9C7 18.3 13 19.6 20 19.6C27 19.6 33 18.3 36 13.9Z", "#929ea2") + F("M6.5 16.3C10 18.8 15 19.6 20 19.6C25 19.6 30 18.8 33.5 16.3C29 17.7 25 18 20 18C15 18 11 17.7 6.5 16.3Z", "#74818a") + E(20, 18.2, 4.6, .9, "#4b5560") + `<g class="fu-uf-strahl">${E(20, 18.25, 3.9, .62, "#ffe79a")}</g>`
    // Glaskuppel: Er hat sich schon das Lätzchen umgebunden
    + F("M13.2 9.8C13 4.5 15.5 1.7 20 1.7C24.5 1.7 27 4.5 26.8 9.8Z", "#d7e6ea", `opacity=".8"`)
    + `<g transform="translate(20 9.1) scale(.86) translate(-20 -10.2)"><g class="fu-uf-er">` + F("M16.9 10.5Q17 8.7 18.6 8.5H21.4Q23 8.7 23.1 10.5Z", gs) + F("M18 8.4Q20 9.3 22 8.4L22.3 10.5H17.7Z", "#fdfcf9") + F("M20.6 8.8Q21.4 8.7 22 8.4L22.3 10.5H20.8Z", "#d9dce0") + F(sonne(20, 10.2, .7), ROT)
      + L("M18.9 4.1Q18.7 3.2 17.9 2.9M21.1 4.1Q21.3 3.2 22.1 2.9", g, .28) + F(kreis(17.8, 2.9, .36) + kreis(22.2, 2.9, .36), g) + F("M20 3.5C22 3.5 23 4.7 22.8 6.2C22.6 7.7 21.3 8.8 20 8.8C18.7 8.8 17.4 7.7 17.2 6.2C17 4.7 18 3.5 20 3.5Z", g) + F("M21 3.6C22.4 3.9 23 5 22.8 6.2C22.6 7.7 21.3 8.8 20 8.8Q19.4 8.8 18.8 8.4C21 8.2 22.2 6 21 3.6Z", gs)
      + `<g class="fu-uf-auge">` + F("M17.7 5.7C18.2 5.3 19.3 5.7 19.5 6.6C19.5 7.1 18.9 7.2 18.4 6.9Q17.7 6.4 17.7 5.7ZM22.3 5.7C21.8 5.3 20.7 5.7 20.5 6.6C20.5 7.1 21.1 7.2 21.6 6.9Q22.3 6.4 22.3 5.7Z", "#2f2c31") + F(kreis(18.3, 6, .17) + kreis(21.1, 6.1, .17), "#fdfcf9") + `</g>` + L("M19.4 7.8Q20 8.2 20.6 7.8", "#567a4d", .2) + `</g></g>`
    + F("M14.1 8.5C14.1 5 15.6 2.9 18 2.3C16 3.8 15.3 5.8 15.3 8.5Z", "#fffefb", `opacity=".75"`) + L("M20 1.7V.3", "#7f8a90", .3) + F(kreis(20, .2, .4), "#c9473f")
    // Oberschale aus genieteten Blechen
    + F("M4 13.9C7 11.7 12 10 20 10C28 10 33 11.7 36 13.9C33 15.4 27 16.1 20 16.1C13 16.1 7 15.4 4 13.9Z", "#c6ccc5") + F("M4 13.9C7 11.7 12 10 20 10Q15 11.5 13.2 15.8C9 15.5 6 14.9 4 13.9Z", "#e0e2d9") + F("M36 13.9C33 11.7 28 10 20 10Q26 11.5 27.8 15.7C31.5 15.3 34.3 14.7 36 13.9Z", "#aab4b4")
    + E(20, 10.2, 7.4, 1.05, "#97a2a4") + E(20, 9.9, 7.1, .85, "#dfe1da") + E(20, 9.9, 6.3, .55, "#aab3b3") + L("M17.2 11.2Q16.3 13.3 16.3 16M22.8 11.2Q23.7 13.3 23.7 16M10.8 11.4Q8.8 12.8 8.6 15.2M29.2 11.4Q31.2 12.8 31.4 15.2", "#7f8a90", .16, `opacity=".7"`)
    + F([7.2, 12, 17.2, 22.8, 28, 32.8].map((x, i) => kreis(x, [13.7, 14.2, 14.5, 14.5, 14.2, 13.7][i], .95, .7)).join(""), "#626d76") + [0, 1, 2].map(k => `<g class="fu-blink" style="--d:.7s;--v:${f(-k * .45)}s">` + F([k, k + 3].map(i => kreis([7.2, 12, 17.2, 22.8, 28, 32.8][i], [13.7, 14.2, 14.5, 14.5, 14.2, 13.7][i], .68, .46)).join(""), "#ffd36b") + `</g>`).join("");
})();

// Gleitschirm: Kappe aus Luftkammern entlang eines Bogens; u = 0 Oberkante … 1 Unterkante
const KAPPE = (() => {
  const n = 14, pt = (i, u) => { const t = i / n * 2 - 1, a = t * 1.28, d = 3.9 * (1 - .72 * t * t), x = 17 + 16 * Math.sin(a) / Math.sin(1.28), y = 12.6 - 11 * Math.cos(a); return [x - Math.sin(a) * d * u, y + Math.cos(a) * d * u]; }, q = p => p.map(f).join(" ");
  const kammer = (i, u, v, w) => { const a = pt(i, u), b = pt(i + 1, u), m = pt(i + .5, u - w), c = pt(i + 1, v), e = pt(i, v), z = pt(i + .5, v + w * .6); return `M${q(a)}Q${q(m)} ${q(b)}L${q(c)}Q${q(z)} ${q(e)}Z`; };
  const R = "#d0524a", W = "#f7efe0", G = "#e6b655", farbe = i => { const k = Math.min(i, n - 1 - i); return k < 1 ? G : k < 3 ? R : k < 5 ? W : R; }, je = (fkt, farben) => { const m = {}; for (let i = 0; i < n; i++) { const c = farben(i); m[c] = (m[c] || "") + fkt(i); } return Object.entries(m).map(([c, d]) => F(d, c)).join(""); };
  const schlitz = i => { const a = pt(i + .16, .56), b = pt(i + .84, .56), c = pt(i + .84, .74), e = pt(i + .16, .74), o = pt(i + .5, .5), u = pt(i + .5, .8); return `M${q(a)}Q${q(o)} ${q(b)}L${q(c)}Q${q(u)} ${q(e)}Z`; };
  // Leinen: je zwei laufen in einer Gabel zusammen, die Gabeln zu den beiden Tragegurten
  const gabel = [.5, 2.7, 5].map(i => { const l = pt(i, 1), r = pt(i + 1.5, 1), ziel = [15.3, 25.5], m = [(l[0] + r[0]) / 2 * .5 + ziel[0] * .5, (l[1] + r[1]) / 2 * .5 + ziel[1] * .5]; return [l, r, m, ziel]; }), sp = p => [34 - p[0], p[1]];
  const leinen = gabel.flatMap(g => [g, g.map(sp)]).map(([l, r, m, z]) => `M${q(l)}L${q(m)}L${q(r)}M${q(m)}L${q(z)}`).join("");
  return L(leinen, "#857b72", .17) + je(i => kammer(i, .45, 1, 0), i => imSchatten(farbe(i), .3)) + je(i => kammer(i, 0, .62, .07), farbe) + F(Array.from({ length: n / 2 }, (_, i) => kammer(i * 2 + 1, .02, .62, .05)).join(""), "#5a3a52", `opacity=".09"`) + F(Array.from({ length: n }, (_, i) => schlitz(i)).join(""), "#4b3d48") + F(Array.from({ length: n - 4 }, (_, i) => { const a = pt(i + 2.15, .1), b = pt(i + 2.85, .1), m = pt(i + 2.5, .02), e = pt(i + 2.5, .24); return `M${q(a)}Q${q(m)} ${q(b)}Q${q(e)} ${q(a)}Z`; }).join(""), "#fffaf0", `opacity=".45"`);
})();
const PILOT = `<g transform="translate(16.55 34.3) scale(1.6)">` + L("M-.78 -5.5L-.25 -3.7M1.34 -5.5L.4 -3.7", "#4d5a66", .12)
  + figur({ sitzen: true, mantel: "#4f7f9c", hose: "#5b5148", schuh: "#8a4a34", kopf: "helm", hut: "#e6b655", haar: "#6b4a30", schatten: false, armV: [1.3, -5.35], armH: [-.8, -5.4],
    hinten: F("M-.55 -3.9Q-1.5 -3.5 -1.45 -2.2Q-1.35 -1.1 -.4 -1.05H1.3Q1.75 -1.1 1.7 -1.5H-.2Z", "#4d5a66") + F("M-.9 -3.65Q-1.5 -3.2 -1.45 -2.2Q-1.35 -1.1 -.4 -1.05H1.3Q1.5 -1.08 1.6 -1.2Q-.6 -1.2 -.95 -2.1Q-1.15 -2.9 -.9 -3.65Z", "#38434d"),
    beine: pendel(.9, -1.9, [-1, 1].map(i => beinbild({ x: i * .26, y: -2.05, teil: "sitz", hose: "#5b5148", schuh: "#8a4a34", fern: i < 0 })).join(""), 3, 1.7),
    vorn: L("M-.35 -3.95L.1 -2.2M.35 -3.9L-.3 -2.35", "#38434d", .17) }) + `</g>`;

// Rettungshubschrauber nach der Bauart, die an der Mainzer Uniklinik steht (Heckrotor im Ring, Kufen, viel Glas); „77“ am Ausleger
const HUBSCHRAUBER = (() => {
  const G = "#efbd3c", S = "#cf9a2c", D = "#a87823", H = "#f9d46c", GLAS = "#6f8ea3", HELL = "#bcd3dd";
  return F("M34.2 9.2L37.8 8.9V9.7L34.2 10Z", D)
    // Triebwerk, Zelle mit Ausleger
    + F("M12.8 5.5Q13.6 3.3 17 3H24.3Q27.7 3.2 30 7Z", S) + F("M12.8 5.5Q13.6 3.3 17 3H24.3Q26 3.1 27.3 4Q20 3.4 15.5 5.6Z", G) + F("M26.3 4.3H28L29.2 5.7H27Z", "#4a4540")
    + F("M3 12.5C3.1 9 7 5.4 12.6 5H24.2C27.2 5.2 29 7 31.5 7.4L40.3 7.7V10.3L31.5 11.3C30 13.9 27.7 16.5 24 16.8H10.6C6 16.8 2.9 15.3 3 12.5Z", G) + F("M12.6 5H24.2C27.2 5.2 29 7 31.5 7.4L40.3 7.7V8.3L31 8.2C28.6 7.9 26.6 5.9 24 5.8H11C11.5 5.2 12 5.05 12.6 5Z", H)
    + F("M3 12.7C8 14.8 22 14.8 28.5 12.2L40.3 9.7V10.3L31.5 11.3C30 13.9 27.7 16.5 24 16.8H10.6C6 16.8 2.9 15.3 3 12.7Z", S) + F("M3.3 14C8 15.9 22 16 29.3 13.9C27.9 15.6 26.3 16.65 24 16.8H10.6C7 16.8 4.2 15.9 3.3 14Z", D)
    + F("M3.05 11.9Q12 14 24 13Q28 12.6 31.2 10.7L40.3 9.4V9.8L31.4 11.3Q28.5 13.2 24 13.7Q12 14.7 3.05 12.7Z", "#c8102e") + F("M3.1 11.5Q12 13.6 24 12.6Q28 12.2 31.2 10.3L40.3 9V9.4L31.2 10.7Q28 12.6 24 13Q12 14 3.05 11.9Z", "#fdfcf9")
    // Leitwerk mit Ringrotor
    + F("M39 7.7Q42 6.8 43.2 4.4L44.7 .9Q45.7 .5 46.9 .9L46.7 5.6Q47.5 8 46.6 10.3Q45.3 12.6 42.7 12Q40.6 11.5 39 10.3Z", G) + F("M44.7 .9Q45.7 .5 46.9 .9L46.82 2.7H43.95Z", "#c8102e") + F("M46.9 .9L46.7 5.6Q47.5 8 46.6 10.3Q45.3 12.6 42.7 12Q41.6 11.7 40.7 11.3C45 11.7 46.2 8 45.7 5.7L45.9 .7Q46.4 .7 46.9 .9Z", S)
    + F(kreis(43.5, 8.6, 2.45), D) + F(kreis(43.5, 8.6, 2.1), "#4a4540") + dreh("fu-dreh", 43.5, 8.6, F([0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3, p = (r, w) => `${f(43.5 + Math.cos(a + w) * r)} ${f(8.6 + Math.sin(a + w) * r)}`; return `M${p(.3, -.3)}L${p(2, -.12)}L${p(2, .22)}L${p(.3, .5)}Z`; }).join(""), "#b9b3a8"), "--d:.9s") + F(kreis(43.5, 8.6, .55), "#8b857c")
    // Kanzel, Türen, Besatzung; im hinteren Fenster fährt ein Teddy mit
    + F("M3.65 11.1C4.4 8.6 7.4 6.3 11.8 5.9L12.3 12.3Q7.5 12.2 3.65 11.1ZM13.2 6H17.4V12.5Q15.3 12.55 13.6 12.4ZM18.6 6H23.6Q25.5 6.4 26.3 8.2L26.9 11.5Q23.5 12.45 18.6 12.5Z", GLAS)
    + `<g transform="translate(9.5 13.6) scale(1.16)">` + F("M-1.5 -.9Q-1.4 -3.3 .2 -3.4Q1.7 -3.2 1.7 -.8Z", "#c9473f") + F("M.3 -3.4Q1.7 -3.2 1.7 -.8H.7Q1 -2.6 .3 -3.4Z", "#a33436") + kopfbild({ s: -1, x: 0, y: -4.15, kopf: "helm", hut: "#f2eee6" }) + `</g>` + `<g transform="translate(15.6 13.7) scale(1.16)">` + F("M-1.6 -.9Q-1.5 -3.3 .1 -3.4Q1.6 -3.2 1.6 -.8Z", "#c9473f") + kopfbild({ s: -1, x: 0, y: -4.15, kopf: "zopf", haar: "#8a5a3c" }) + `</g>`
    + `<g transform="translate(22.3 12.5) scale(.86) translate(-22.3 -12.45)">`+ F(kreis(21.1, 8.2, .62) + kreis(23.5, 8.2, .62) + kreis(22.3, 9.2, 1.45, 1.3) + "M20.6 12.45Q20.5 10.6 22.3 10.5Q24.2 10.6 24.1 12.3Z", "#b98352") + F(kreis(22.3, 9.75, .66, .5) + kreis(21.1, 8.2, .3) + kreis(23.5, 8.2, .3), "#e7c79c") + F(kreis(21.8, 9, .17) + kreis(22.85, 9, .17) + kreis(22.3, 9.55, .2, .15), "#3d3934") + F("M21.4 10.55L22.3 11L23.2 10.55V11.5L22.3 11.05L21.4 11.5Z", ROT) + `</g>`
    + F("M4.7 9.8C5.9 8 8 6.7 10.6 6.2L8.3 9.5Q6.3 9.7 4.7 9.8ZM13.25 6H14.8L13.5 9.5ZM18.6 6H20L18.6 8.7Z", HELL, `opacity=".75"`) + L("M12.8 5.2L13.1 12.8V16.5M18 5.3V16.7M26.4 8.2L27.3 12", D, .2) + L("M16 13.5H17M19 13.3H20", D, .3)
    + L("M33 8.6H34.3L33.5 10M34.9 8.5H36.2L35.4 9.8", "#3d3934", .26)
    // Kufen
    + L("M11.6 16.6L10.3 19.8M23 16.7L24.3 19.8", "#5a544e", .55) + L("M4.6 18.6Q5.3 19.9 7 19.9H28.3", "#5a544e", .6) + L("M12.6 16.7L12 18.9M22 16.8L22.6 18.9M9.5 18.9H26.5", "#8b857c", .3)
    // Rotor
    + F("M18.7 3.2L19.1 1.8H21.3L21.7 3.2Z", "#6b655f") + E(20.2, 1.5, 19.5, .55, TINTE, `opacity=".1"`) + `<path class="fu-flimmer2" fill="${TINTE}" opacity=".8" d="M.8 1.5L19 1.15H21.4L39.6 1.5L21.4 1.85H19Z"/>` + F("M19 1.2Q20.2 .5 21.4 1.2V1.9H19Z", "#5a544e")
    + `<circle class="fu-blink" style="--d:.55s" cx="15" cy="17.1" r=".45" fill="#e2452f"/>` + `<circle class="fu-blink" style="--d:.55s;--v:-.55s" cx="45.8" cy=".55" r=".35" fill="#e2452f"/>`;
})();

// Storch: derselbe wie bei den Tieren, aber er segelt lange und schlägt nur ab und zu; im Tuch schaut ein neugieriges Kind heraus
const STORCH = `<g transform="translate(22.6 13) scale(3)">` + storch({ flug: true }).replace(/class="fu-wipp" style="[^"]*"/, 'class="fu-wipp" style="--d:3.4s;--h:-.25px"').replace(/class="fu-schlag" style="[^"]*"/g, 'class="fu-st-schwinge"') + `</g>`
  + pendel(45.9, 12.4, F("M45.9 12.6Q43.5 10.4 42.9 11.7Q43.4 13.1 45.9 12.9Q48.5 13.1 49.1 11.8Q48.4 10.3 45.9 12.6Z", "#aec4d2") + F("M45.9 12.4C45.2 14.5 41.3 16.2 41.3 20.2C41.3 23.4 43.6 24.9 46 24.9C48.6 24.9 50.8 23.3 50.8 20.2C50.8 16.3 46.7 14.5 45.9 12.4Z", "#cbdbe4") + F("M45.9 12.4C46.7 14.5 50.8 16.3 50.8 20.2C50.8 23.3 48.6 24.9 46 24.9Q44.4 24.9 43.2 24.2C47.5 24 49.3 20.8 47.9 17.8C47.2 16.2 46.1 14.7 45.9 12.4Z", "#aec4d2") + L("M45.6 13.6C44.9 15.2 43.3 16.1 42.6 17.8M46.2 13.8C46.7 15.2 48.4 16.6 49.2 18.2", "#8ca6b8", .22)
    + F("M43.3 19.7C43.3 17.6 44.6 16.3 46.2 16.3C47.9 16.3 49.1 17.6 49.1 19.7Q48.7 22.3 46.2 22.3Q43.7 22.3 43.3 19.7Z", "#7e98ab") + F(kreis(46.3, 19.5, 2.05), HAUT[2]) + F("M47.4 17.75A2.05 2.05 0 0 1 45 21.1C47 21.2 48.2 19.5 47.4 17.75Z", "#e0b79b") + F("M44.15 18.9C44 17 45.1 16.2 46.4 16.2C47.8 16.3 48.7 17.4 48.45 18.9Q46.3 18 44.15 18.9Z", "#e6b655") + F("M44.05 18.7Q46.3 17.7 48.55 18.7L48.45 19.4Q46.3 18.5 44.15 19.4Z", "#cf9a3a") + F(kreis(46.3, 15.9, .62), "#f7e2ae")
    + `<g class="fu-st-blick">` + F(kreis(45.9, 20, .24, .3) + kreis(47.3, 20, .24, .3), "#2f2c31") + `</g>` + F(kreis(45.3, 20.7, .3, .2) + kreis(47.8, 20.7, .28, .2), "#e2856f", `opacity=".5"`) + L("M46.3 20.9Q46.65 21.2 47 20.9", "#a5604c", .18)
    + F("M41.3 20.3C43 21 44 21.7 46.2 21.7C48.3 21.7 49.4 21 50.8 20.3C50.8 23.3 48.6 24.9 46 24.9C43.6 24.9 41.3 23.4 41.3 20.3Z", "#cbdbe4") + F("M50.8 20.3C50.8 23.3 48.6 24.9 46 24.9Q44.4 24.9 43.2 24.2C47 24 48.8 23 49.3 20.95Q50.1 20.65 50.8 20.3Z", "#aec4d2") + F(kreis(44.4, 21.5, .5, .42) + kreis(48.1, 21.45, .5, .42), HAUT[2]), 7, 1.5);

// Gänse im Keil. Die letzte trägt einen Schal, hinkt hinterher und muss sich beeilen
const GAENSE = (() => {
  const einer = (i, takt = .42) => gans({ s: -1, klein: true, takt, v: f(-i * .13) });
  const keil = [[7, 17.5], [15.6, 13.2], [16.4, 21.6], [24.8, 9.6], [25.6, 25.4], [34, 6.2]];
  return keil.map(([x, y], i) => `<g transform="translate(${x} ${y}) scale(.8)">${einer(i)}</g>`).join("")
    + `<g class="fu-gs-letzte"><g transform="translate(37 29.5) scale(.8)">${einer(3, .24)}` + F("M-3.4 -.9L-2.4 -.85L-2.2 .45L-3.3 .35Z", "#cf3f4a") + `<g class="fu-gs-schal">` + F("M-3.1 .1C-2 .5 -1.4 1.6 0 1.5C.9 1.4 1.5 1.9 2.3 1.7L2.5 2.6C1.6 2.9 .8 2.3 0 2.45C-1.7 2.7 -2.5 1.3 -3.3 .9Z", "#cf3f4a") + F("M-1.9 .8L-1.2 1.25L-1.5 2.1L-2.3 1.6ZM.1 1.5L.9 1.55L.9 2.42L.1 2.44Z", "#f7efe0") + `</g></g></g>`;
})();

export default [
  // Diese Zeichnungen gibt es schon (intro-feste.mjs)
  { n: "heissluftballon", ort: "fest", platz: "himmel-r", zeit: "fsh", wetter: "s", dazu: ["heissluftballon"] },
  { n: "regenbogen", ort: "fest", platz: ["himmel-r", "huegel-r"], zeit: "fsh", wetter: "s", stufe: 2, dazu: ["regenbogen"] },
  { n: "flugzeug", ort: "fest", platz: "himmel-zug", wetter: "s", dazu: ["flugzeug"] },
  { n: "papierflieger", ort: "fest", platz: "himmel-zug", dazu: ["papierflieger"] },
  { n: "ballontraube", ort: "fest", platz: "himmel-r", dazu: ["luftballons"] },
  { n: "drachen", ort: "fest", platz: "himmel-l", zeit: "h", dazu: ["drachen"] },
  { n: "schmetterlinge", ort: "fest", platz: "vorn", zeit: "fs", dazu: ["schmetterlinge"] },
  // Zeppelin: zieht ganz gemächlich vorbei und wiegt sich dabei kaum merklich
  { n: "zeppelin", ort: "himmel", platz: "himmel-zug", stufe: 2,
    bild: zug(-64, .56, "0 0 64 23", pendel(33, 11, wipp(ZEPPELIN, 4.4, -.5), .9, 7), { d: 95, v: -30 }),
    css: `.fu-zp-tuch{animation:fu-zp-tuch 7s ease-in-out infinite}@keyframes fu-zp-tuch{0%,40%,84%,100%{transform:rotate(0deg)}50%{transform:rotate(-38deg)}58%{transform:rotate(-8deg)}66%{transform:rotate(-38deg)}74%{transform:rotate(-8deg)}}` },
  // Ufo: saust heran, schwebt, leuchtet mit seinem Strahl – und ist plötzlich wieder weg
  { n: "ufo", ort: "himmel", platz: "himmel-l", wetter: "sb", stufe: 3,
    bild: schweb(-30, -58, .26, "0 0 40 36", UFO, "fu-uf"), kalender: { zeit: 7 },
    css: `.fu-uf{animation:fu-uf 18s ease-in-out infinite}
@keyframes fu-uf{0%,3%{transform:translate(-46vw,-18vh) rotate(14deg) scale(.15);opacity:0}4%{opacity:1;animation-timing-function:cubic-bezier(.2,.7,.2,1)}12%{transform:translate(0,0) rotate(-5deg) scale(1);opacity:1}15%{transform:translate(0,0) rotate(2deg) scale(1)}18%{transform:translate(0,0) rotate(0deg) scale(1)}30%{transform:translate(.6vw,-.6vh) rotate(1.2deg) scale(1)}43%{transform:translate(-.5vw,.4vh) rotate(-1.2deg) scale(1)}55%{transform:translate(.2vw,-.2vh) rotate(0deg) scale(1)}62%{transform:translate(0,0) rotate(-8deg) scale(1);opacity:1;animation-timing-function:cubic-bezier(.6,0,.9,.4)}69%{transform:translate(46vw,-24vh) rotate(-16deg) scale(.12);opacity:1}70%,100%{transform:translate(46vw,-24vh) rotate(-16deg) scale(.12);opacity:0}}
.fu-uf-strahl{animation:fu-uf-s 18s linear infinite}@keyframes fu-uf-s{0%,18%,54%,100%{opacity:0}21%,51%{opacity:1}36%{opacity:.75}}
.fu-uf-brezel{animation:fu-uf-b 18s ease-in-out infinite}@keyframes fu-uf-b{0%,20%{transform:translate(20px,37px) rotate(-16deg) scale(.9);opacity:0}24%{transform:translate(20px,34px) rotate(-10deg) scale(.95);opacity:1}37%{transform:translate(20px,28px) rotate(12deg) scale(.95);opacity:1}46%{transform:translate(20px,23px) rotate(-8deg) scale(.9);opacity:1}51%{transform:translate(20px,17px) rotate(0deg) scale(.5);opacity:1}52%,100%{transform:translate(20px,16px) rotate(0deg) scale(.4);opacity:0}}
.fu-uf-er{animation:fu-uf-er 18s ease-in-out infinite}@keyframes fu-uf-er{0%,51%,58%,100%{transform:translate(0,0)}52.5%{transform:translate(0,-.9px)}54%{transform:translate(0,0)}55.5%{transform:translate(0,-.6px)}}
.fu-uf-auge{transform-box:fill-box;transform-origin:50% 50%;animation:fu-uf-a 4.2s linear infinite}@keyframes fu-uf-a{0%,91%,100%{transform:scale(1,1)}95%{transform:scale(1,.1)}}` },
  // Gleitschirm: pendelt sacht unter dem Schirm, die Beine baumeln
  { n: "gleitschirm", ort: "himmel", platz: "himmel-r", zeit: "fsh",
    bild: schweb(108, -62, .2, "0 0 34 40", pendel(17, 5, KAPPE + PILOT + pendel(15.6, 32.4, L("M15.6 32.4L15.4 36.4", "#6f665f", .16) + `<g transform="translate(15.4 39.5) scale(1.5)">${korb({ inhalt: "picknick" }).replace(/^<ellipse[^>]*>/, "")}</g>`, 5, 2.1), 5, 2.9), "fu-gleit"),
    css: `.fu-gleit{animation:fu-gleit 22s ease-in-out infinite alternate}@keyframes fu-gleit{0%{transform:translate(-9vw,-4vh)}50%{transform:translate(-1vw,1vh)}100%{transform:translate(-6vw,5vh)}}` },
  // Rettungshubschrauber
  { n: "hubschrauber", ort: "himmel", platz: "himmel-zug", wetter: "sbr",
    bild: zug(-58, .34, "0 0 48 21", wipp(`<g transform="rotate(-3 24 11)">${HUBSCHRAUBER}</g>`, 1.7, -.45), { d: 26, v: -8, nachLinks: true }) },
  // Der Storch bringt ein Bündel
  { n: "storch", ort: "himmel", platz: "himmel-zug", zeit: "fs", stufe: 2,
    bild: zug(-66, .33, "0 -6 54 32", wipp(STORCH, 1.7, -.5), { d: 42, v: -12 }),
    css: `.fu-st-schwinge{transform-box:fill-box;transform-origin:50% 100%;animation:fu-st-schwinge 8s ease-in-out infinite}@keyframes fu-st-schwinge{0%,66%,100%{transform:scale(1,.55)}30%{transform:scale(1,.48)}50%{transform:scale(1,.58)}70%{transform:scale(1,1)}76%{transform:scale(1,-.5)}82%{transform:scale(1,1)}88%{transform:scale(1,-.5)}94%{transform:scale(1,.9)}}
.fu-st-blick{transform-box:fill-box;transform-origin:50% 50%;animation:fu-st-blick 5.5s ease-in-out infinite}@keyframes fu-st-blick{0%,30%,100%{transform:translate(0,0) scale(1,1)}36%,58%{transform:translate(-.45px,.15px) scale(1,1)}64%{transform:translate(0,0) scale(1,1)}80%{transform:translate(0,0) scale(1,1)}82%{transform:translate(0,0) scale(1,.1)}84%{transform:translate(0,0) scale(1,1)}}` },
  // Gänse ziehen im Keil
  { n: "gaense", ort: "himmel", platz: "himmel-zug", zeit: "fh",
    bild: zug(-70, .5, "0 0 72 34", GAENSE, { d: 36, v: -10, nachLinks: true }),
    css: `.fu-gs-letzte{animation:fu-gs-letzte 9s ease-in-out infinite}@keyframes fu-gs-letzte{0%,100%{transform:translate(9px,1px)}45%{transform:translate(0,-.6px)}60%{transform:translate(-.6px,0)}}
.fu-gs-schal{transform-box:fill-box;transform-origin:0 60%;animation:fu-gs-schal .4s ease-in-out infinite alternate}@keyframes fu-gs-schal{from{transform:skewY(-9deg)}to{transform:skewY(9deg)}}` },
  // Ein kleines Flugzeug schleppt das Banner mit dem Zeitungskopf
  { n: "bannerflieger", ort: "himmel", platz: "himmel-zug", zeit: "fs", wetter: "s", stufe: 2,
    bild: zug(-60, .8, "0 0 98 17", wipp(L("M78 8.4Q70 9.1 62.6 8.5L60 4.7M62.6 8.5L60 12.3", "#7a6a58", .18) + `<g class="fu-bf-banner">` + F("M8 4.6Q21 3 34 4.6T60 4.6V12.4Q47 14 34 12.4T8 12.4L10.4 8.5Z", "#fdfcf9", `stroke="#b9b1a3" stroke-width=".18"`)
      // Wellen im Tuch: wo es sich wegdreht, liegt Schatten
      + F("M28.5 4.05C33 6.8 34.2 9.6 33.2 12.34L37.6 12.84C38.2 9.5 34.6 6 28.5 4.05ZM8 4.6L10.9 4.28C10 6.9 10.4 9.6 11.7 11.98L8 12.4L10.4 8.5ZM60 4.6V12.4L57.2 12.74C59 9.8 59 7.2 57 4.96Z", "#8a8794", `opacity=".16"`) + L("M60 4.1V12.9", "#7a6a58", .4) + F(kreis(60, 4.1, .34) + kreis(60, 12.9, .34), "#5f564c")
      + F("M13.4 10.6a4 4 0 0 1 8 0Z", ROT) + L("M26 7.2H52M26 9.8H45", "#2c2a2e", 1.2) + `<circle cx="54.6" cy="10" r=".85" fill="#c8102e"/></g>` + FLUGZEUG
      // der Pilot fährt den Schal aus dem Fenster spazieren
      + `<g class="fu-bf-schal">` + F("M87.7 6.9C86.3 6.3 85 7.4 83.5 6.7C82.7 6.4 82 6.7 81.3 7.1L81.5 7.9C82.4 7.5 83 7.3 83.7 7.6C85.2 8.2 86.3 7.2 87.6 7.6Z", "#fdfcf9") + F("M86.6 6.8C86 6.8 85.5 7 84.9 7L85 7.8C85.6 7.8 86.1 7.5 86.7 7.45ZM83.9 6.85L83.1 6.6L83.2 7.45L84 7.7ZM82.2 6.7L81.3 7.1L81.5 7.9L82.3 7.55Z", "#3f6f9c") + `</g>`, 2.8, -.5), { d: 48, v: -14 }),
    css: `.fu-bf-banner{transform-box:fill-box;transform-origin:100% 50%;animation:fu-bf 1.6s ease-in-out infinite alternate}@keyframes fu-bf{from{transform:skewY(-2.5deg)}to{transform:skewY(2.5deg) scaleX(.97)}}
.fu-bf-schal{transform-box:fill-box;transform-origin:100% 50%;animation:fu-bf-schal .7s ease-in-out infinite alternate}@keyframes fu-bf-schal{from{transform:skewY(-7deg)}to{transform:skewY(8deg) scaleX(.95)}}` },
];
