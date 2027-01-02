// Fundstücke am Himmel. Jedes ist ein kleines eigenes Bild (viewBox frei wählbar), das mit himmel() an eine Stelle
// gesetzt wird oder mit zug() quer über den Himmel zieht. Lage in % der Logofläche: t negativ = über dem Logo.
import { f, dreh, himmel, zug, kopfbild, misch, imSchatten, TINTE, HAUT, kreis, L, F, E } from "./hilfen.mjs";
import { pendel, wipp, propeller, schweb, moewe, storch, FLUGZEUG } from "./teile.mjs";
import { korb } from "./dinge.mjs";
import { K, schlauch, schlag } from "./neu-himmel-1.mjs";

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
    + F("M39.4 17.2H53.3Q55.9 18 55.2 20.1Q53.8 22.4 50 22.4H43Q39.6 22.2 38.6 20.1Q38.3 18 39.4 17.2Z", "#f2eee6") + F("M38.6 20.1H55.2Q53.8 22.4 50 22.4H43Q39.6 22.2 38.6 20.1Z", "#c8102e") + F("M39.7 21.3H54.1Q52.6 22.4 50 22.4H43Q40.9 22.3 39.7 21.3Z", "#9a1a30") + F("M39 17.5Q46 18.4 54.6 17.8L54.3 17.4L53.3 17.1H39.4Z", "#8f92a0", `opacity=".7"`)
    + F(fenster.map(x => `M${x} 18.3h2v1.6h-2Z`).join("") + "M51.5 18.3H53.6Q55 18.7 54.7 19.9H51.5Z", "#5d7488") + koepfe.map(([x, c], i) => F(kreis(x, 19.15, .46), HAUT[i]) + F(`M${f(x - .5)} 19.15A.5 .5 0 0 1 ${f(x + .5)} 19.1Q${x} 18.85 ${f(x - .2)} 19.3Z`, c)).join("") + F(fenster.map(x => `M${x} 18.3h.9l-.7 1.6h-.2Z`).join("") + "M52.9 18.3H53.6Q55 18.7 54.75 19.7Z", "#b9ccd6", `opacity=".8"`)
    + F("M38.6 17.3Q46 17.9 54.2 17.3L53.2 16.7H39.6Z", "#8f92a0") + dreh("fu-zp-tuch", 50.3, 19.7, L("M50.1 19.7L52 21.1", "#d9a982", .42) + F("M51.9 20.9Q52.6 20 53.9 20.8Q54.8 21.4 55.8 20.9Q55.4 22.6 54 22.6Q52.6 22.3 52 21.4Z", "#6f9cc0") + F("M53.1 20.4L53.9 20.8L53.3 22.5L52.5 22.1ZM54.7 21.1L55.3 21.05L54.9 22.35L54.3 22.58Z", "#f4efe4"))
    // Halteleine am Bug, blinder Passagier auf dem Rücken
    + L("M61.8 11.2C62.6 14 61.4 16.5 62.2 19.5", "#7d7468", .2) + `<g transform="translate(31 3.9) scale(1.7)">${moewe(-1).replace(/#fbf9f4/g, "#f1efec").replace(/#aab4be/g, "#8e9aa6")}</g>` + `<circle class="fu-blink" style="--d:1.1s" cx="7.3" cy=".8" r=".4" fill="#e2452f"/>`;
})();

// Brezel: knusprige Arme, aufgesprungener Bauch unten, Salz
const BREZEL = L("M-1.7 1.9C-1 1 .1 .4 .6 -.7C1 -1.8 1.5 -2.5 2.3 -2.4C3.6 -2.2 3.6 .1 2.7 1.4C2 2.4 1 2.7 0 2.7C-1 2.7 -2 2.4 -2.7 1.4C-3.6 .1 -3.6 -2.2 -2.3 -2.4C-1.5 -2.5 -1 -1.8 -.6 -.7C-.1 .4 1 1 1.7 1.9", "#8a4a24", 1.15) + L("M1.1 -1.9C1.6 -2.6 2.7 -2.7 3.05 -1.6M-3.05 -.1C-3.3 -1.7 -2.7 -2.7 -1.8 -2.5M-.4 -.5C.1 .4 .9 .9 1.4 1.5M.2 -.1L-.9 .9", "#b8703a", .5)
  + F("M-2.7 1.3Q0 2.7 2.7 1.3Q2.4 3.7 0 3.8Q-2.4 3.7 -2.7 1.3Z", "#8a4a24") + F("M-2 2.2Q0 3 2 2.2Q1.3 3.3 0 3.3Q-1.3 3.3 -2 2.2Z", "#f0d3a0") + F([[-2.9, -1.4], [-2.6, .3], [2.9, -.9], [2.5, .8], [1.9, -2.3], [.1, .3], [-1.9, -2.2], [-1.2, 1.3], [1.3, 1.3]].map(([x, y]) => kreis(x, y, .17)).join(""), "#fdfcf9");
// Ufo: Die Sonne steht rechts von ihm; es hat schon bessere Tage gesehen (Flicken, Pflaster)
const UFO = (() => {
  const g = "#93b886", gs = imSchatten(g, .2);
  return `<defs><linearGradient id="fu-uf-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe694" stop-opacity=".95"/><stop offset=".6" stop-color="#ffeaa0" stop-opacity=".5"/><stop offset="1" stop-color="#ffeaa0" stop-opacity="0"/></linearGradient></defs>`
    + `<g class="fu-uf-strahl"><path fill="url(#fu-uf-g)" opacity=".55" d="M14.5 17.5L5 42H35L25.5 17.5Z"/><path fill="url(#fu-uf-g)" d="M16.5 17.5L11 42H29L23.5 17.5Z"/></g>` + `<g class="fu-uf-brezel">${BREZEL}</g>`
    // Kugeln des Fahrwerks, Unterseite mit Luke; der Strahl wärmt das Blech
    + F(kreis(11, 17.5, 1.5) + kreis(29, 17.5, 1.5), "#858b90") + F(kreis(11.4, 17.1, .8) + kreis(29.4, 17.1, .8), "#c3c7c3")
    + F("M4 13.9C7 18.3 13 19.6 20 19.6C27 19.6 33 18.3 36 13.9Z", "#8b979d") + F("M6.5 16.3C10 18.8 15 19.6 20 19.6C25 19.6 30 18.8 33.5 16.3C29 17.7 25 18 20 18C15 18 11 17.7 6.5 16.3Z", "#6d7a84") + `<g class="fu-uf-strahl">${F("M8.4 17.5C12 19.2 16 19.6 20 19.6C24 19.6 28 19.2 31.6 17.5C27 18.4 24 18.6 20 18.6S13 18.4 8.4 17.5Z", "#e9c978", `opacity=".85"`)}</g>` + E(20, 18.2, 4.6, .9, "#4b5560") + `<g class="fu-uf-strahl">${E(20, 18.25, 3.9, .62, "#ffe79a")}</g>`
    // Glaskuppel: Er hat sich schon das Lätzchen umgebunden
    + F("M13.2 9.8C13 4.5 15.5 1.7 20 1.7C24.5 1.7 27 4.5 26.8 9.8Z", "#d3e3e8", `opacity=".8"`) + F("M13.2 9.8C13 4.5 15.5 1.7 20 1.7C16.8 2.8 15.2 5.6 15.5 9.8Z", "#a9c0ca", `opacity=".6"`)
    + `<g transform="translate(20 9.1) scale(.86) translate(-20 -10.2)"><g class="fu-uf-er">` + F("M16.9 10.5Q17 8.7 18.6 8.5H21.4Q23 8.7 23.1 10.5Z", gs) + F("M18 8.4Q20 9.3 22 8.4L22.3 10.5H17.7Z", "#fdfcf9") + F("M18 8.4L17.7 10.5H19.2L19.3 8.85Q18.6 8.7 18 8.4Z", "#d9dce0") + F(sonne(20, 10.2, .7), ROT)
      + L("M18.9 4.1Q18.7 3.2 17.9 2.9M21.1 4.1Q21.3 3.2 22.1 2.9", g, .28) + F(kreis(17.8, 2.9, .36) + kreis(22.2, 2.9, .36), g) + F("M20 3.5C22 3.5 23 4.7 22.8 6.2C22.6 7.7 21.3 8.8 20 8.8C18.7 8.8 17.4 7.7 17.2 6.2C17 4.7 18 3.5 20 3.5Z", g) + F("M19 3.6C17.6 3.9 17 5 17.2 6.2C17.4 7.7 18.7 8.8 20 8.8Q20.6 8.8 21.2 8.4C19 8.2 17.8 6 19 3.6Z", gs) + F("M21.4 3.8C22.5 4.2 23 5.1 22.8 6.2Q22.7 6.9 22.3 7.5Q22.6 5.4 21.4 3.8Z", "#b5d3a6")
      + `<g class="fu-uf-auge">` + F("M17.7 5.7C18.2 5.3 19.3 5.7 19.5 6.6C19.5 7.1 18.9 7.2 18.4 6.9Q17.7 6.4 17.7 5.7ZM22.3 5.7C21.8 5.3 20.7 5.7 20.5 6.6C20.5 7.1 21.1 7.2 21.6 6.9Q22.3 6.4 22.3 5.7Z", "#2f2c31") + F(kreis(18.6, 6.05, .17) + kreis(21.6, 6, .17), "#fdfcf9") + `</g>` + L("M19.4 7.8Q20 8.2 20.6 7.8", "#567a4d", .2) + `</g></g>`
    + F("M25.9 8.5C25.9 5 24.4 2.9 22 2.3C24 3.8 24.7 5.8 24.7 8.5Z", "#fffdf6", `opacity=".85"`) + L("M20 1.7V.3", "#7f8a90", .3) + F(kreis(20, .2, .4), "#c9473f")
    // Oberschale aus genieteten Blechen, rechts im Licht
    + F("M4 13.9C7 11.7 12 10 20 10C28 10 33 11.7 36 13.9C33 15.4 27 16.1 20 16.1C13 16.1 7 15.4 4 13.9Z", "#c3cac5") + F("M4 13.9C7 11.7 12 10 20 10Q14 11.5 12.2 15.7C8.5 15.3 5.7 14.7 4 13.9Z", "#a3afb1") + F("M36 13.9C33 11.7 28 10 20 10Q25 11.5 26.8 15.8C31 15.5 34 14.9 36 13.9Z", "#e4e4d9") + F("M36 13.9C33 11.7 28 10 20 10C28.5 10.4 32.6 12 34.4 14.5Q35.3 14.2 36 13.9Z", "#fbeed3")
    + E(20, 10.2, 7.4, 1.05, "#97a2a4") + E(20, 9.9, 7.1, .85, "#dfe1da") + E(20, 9.9, 6.3, .55, "#aab3b3") + L("M17.2 11.2Q16.3 13.3 16.3 16M22.8 11.2Q23.7 13.3 23.7 16M10.8 11.4Q8.8 12.8 8.6 15.2M29.2 11.4Q31.2 12.8 31.4 15.2", "#7f8a90", .16, `opacity=".7"`)
    + F("M24.6 11.9L27.8 12L28.2 13.5L24.9 13.4Z", "#c9b48f") + F("M24.6 11.9L27.8 12L27.85 12.2L24.66 12.1Z", "#e6d6b4") + F([[25, 12.3], [27.5, 12.35], [25.2, 13.15], [27.8, 13.2]].map(([x, y]) => kreis(x, y, .13)).join(""), "#7f6c4d") + F("M10.6 12L13.2 13.1L12.9 13.75L10.3 12.65ZM12.1 11.6L12.7 11.85L11.4 14.1L10.8 13.85Z", "#ead0ad") + F(kreis(11.75, 12.87, .2), "#cfae84")
    + F([7.2, 12, 17.2, 22.8, 28, 32.8].map((x, i) => kreis(x, [13.7, 14.6, 14.7, 14.7, 14.6, 13.7][i], .95, .7)).join(""), "#626d76") + [0, 1, 2].map(k => `<g class="fu-blink" style="--d:.7s;--v:${f(-k * .45)}s">` + F([k, k + 3].map(i => kreis([7.2, 12, 17.2, 22.8, 28, 32.8][i], [13.7, 14.6, 14.7, 14.7, 14.6, 13.7][i], .68, .46)).join(""), "#ffd36b") + `</g>`).join("");
})();

// Gleitschirm: Kappe aus Luftkammern entlang eines Bogens; u = 0 Oberkante … 1 Unterkante
const KAPPE = (() => {
  const n = 14, pt = (i, u) => { const t = i / n * 2 - 1, a = t * 1.28, d = 3.9 * (1 - .72 * t * t), x = 17 + 16 * Math.sin(a) / Math.sin(1.28), y = 12.6 - 11 * Math.cos(a); return [x - Math.sin(a) * d * u, y + Math.cos(a) * d * u]; }, q = p => p.map(f).join(" ");
  const kammer = (i, u, v, w) => { const a = pt(i, u), b = pt(i + 1, u), m = pt(i + .5, u - w), c = pt(i + 1, v), e = pt(i, v), z = pt(i + .5, v + w * .6); return `M${q(a)}Q${q(m)} ${q(b)}L${q(c)}Q${q(z)} ${q(e)}Z`; };
  const R = "#d0524a", W = "#f7efe0", G = "#e6b655", farbe = i => { const k = Math.min(i, n - 1 - i); return k < 1 ? G : k < 3 ? R : k < 5 ? W : R; }, ton = i => i > 8 ? imSchatten(farbe(i), i > 11 ? .2 : .12) : i < 3 ? misch(farbe(i), "#fff3dc", .14) : farbe(i), je = (fkt, farben) => { const m = {}; for (let i = 0; i < n; i++) { const c = farben(i); m[c] = (m[c] || "") + fkt(i); } return Object.entries(m).map(([c, d]) => F(d, c)).join(""); };
  // Öffnungen der Luftkammern: flache Schlitze, zu den Flügelenden schmaler
  const schlitz = i => { const h = .1 * (1 - .6 * Math.abs((i + .5) / n * 2 - 1)), a = pt(i + .2, .65 - h), b = pt(i + .8, .65 - h), c = pt(i + .8, .65 + h), e = pt(i + .2, .65 + h), o = pt(i + .5, .62 - h), u = pt(i + .5, .68 + h); return `M${q(a)}Q${q(o)} ${q(b)}L${q(c)}Q${q(u)} ${q(e)}Z`; };
  // Leinen: je zwei laufen in einer Gabel zusammen, die Gabeln zu den beiden Tragegurten
  const gabel = [.5, 2.7, 5].map(i => { const l = pt(i, 1), r = pt(i + 1.5, 1), ziel = [15.1, 26.6], m = [(l[0] + r[0]) / 2 * .5 + ziel[0] * .5, (l[1] + r[1]) / 2 * .5 + ziel[1] * .5]; return [l, r, m, ziel]; }), sp = p => [34 - p[0], p[1]];
  const leinen = gabel.flatMap(g => [g, g.map(sp)]).map(([l, r, m, z]) => `M${q(l)}L${q(m)}L${q(r)}M${q(m)}L${q(z)}`).join("");
  return L(leinen, "#857b72", .17) + je(i => kammer(i, .45, 1, 0), i => imSchatten(ton(i), .3)) + je(i => kammer(i, 0, .62, .07), ton) + F(Array.from({ length: n / 2 }, (_, i) => kammer(i * 2 + 1, .02, .62, .05)).join(""), "#5a3a52", `opacity=".09"`) + je(schlitz, i => farbe(i) === W ? "#a89da3" : farbe(i) === G ? "#a67c3c" : "#8f3a40") + F(Array.from({ length: n - 4 }, (_, i) => { const a = pt(i + 2.15, .1), b = pt(i + 2.85, .1), m = pt(i + 2.5, .02), e = pt(i + 2.5, .24); return `M${q(a)}Q${q(m)} ${q(b)}Q${q(e)} ${q(a)}Z`; }).join(""), "#fffaf0", `opacity=".45"`);
})();
// Pilot von vorn, wie der Schirm: sitzt zurückgelehnt im Gurtzeug, die Sohlen zeigen zu uns; er schaut nach dem Korb an der Leine
const PILOT = (() => { const jacke = "#4f7f9c", js = imSchatten(jacke, .22), gurt = "#454b56", hose = "#6a5f57", hs = imSchatten(hose, .25), sohle = "#8a4a34", haut = HAUT[0], beide = d => d + d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => f(34 - x) + " " + y);
  return L(beide("M15.1 26.6L15.9 30.6"), "#4d5a66", .3)
    // Gurtschale, Rumpf, Ärmel zu den Steuerleinen
    + F("M13.9 31.4Q14.1 30.2 15.4 30H18.6Q19.9 30.2 20.1 31.4L20.4 34.6Q20 36 17 36T13.6 34.6Z", gurt) + F("M14.9 29.2Q15.5 28.5 17 28.5T19.1 29.2L19.3 33.6H14.7Z", jacke) + F("M17.9 28.55Q18.7 28.7 19.1 29.2L19.3 33.6H18Z", js) + F(beide("M15.2 28.9L16 33.6H16.6L16 28.7Z"), gurt) + F("M14.8 31.5H19.2V32.1H14.8Z", gurt)
    + L("M15.2 29.5L13.5 29L14.3 26.4", jacke, 1.15) + L("M18.8 29.5L20.5 29L19.7 26.4", js, 1.15) + F(kreis(14.4, 25.9, .56) + kreis(19.6, 25.9, .56), haut)
    // Kopf mit Helm, leicht geneigt
    + `<g transform="rotate(-9 17 28.4)">` + F("M15.7 26.9Q15.7 28.9 17 29T18.3 26.9Z", haut) + F("M17.6 28.9Q18.3 28.4 18.3 26.9H17.7Z", imSchatten(haut, .16)) + F("M15.35 27.1C15.1 25 15.9 24 17 24S18.9 25 18.65 27.1Q17 26.5 15.35 27.1Z", "#e6b655") + F("M17.5 24.05C18.5 24.3 18.85 25.3 18.65 27.1Q18.1 26.8 17.6 26.72Q18 25 17.5 24.05Z", "#c4923a") + F("M15.9 27.25Q17 26.95 18.1 27.25L17.95 27.95Q17.5 28.05 17.15 27.6H16.85Q16.5 28.05 16.05 27.95Z", "#3d3a42") + L("M16.55 28.5Q17 28.75 17.45 28.45", "#a5604c", .16) + `</g>`
    // Beine zum Betrachter hin: kurze Oberschenkel, Unterschenkel baumeln versetzt
    + pendel(17, 34, F("M14.5 33.6Q15 32.8 16.6 33.1L16.7 35.3L16.1 38H14.5L14.3 35.2Z", hose) + F("M14.5 33.6L14.3 35.2L14.5 38H15L15 34.4Z", hs) + F("M17.3 33.1Q19 32.8 19.5 33.6L19.9 35.4L19.9 37.2H18.2L17.5 35.3Z", hs) + F("M14.1 37.9Q14.1 37.4 14.7 37.4H16Q16.6 37.4 16.6 37.9L16.5 39.2Q16.4 39.8 15.4 39.8T14.2 39.2Z", sohle) + F("M14.5 38H16.2L16.1 39.2H14.6Z", "#a86a4c") + F("M17.9 36.9Q17.9 36.4 18.5 36.4H19.8Q20.4 36.4 20.4 36.9L20.3 38.1Q20.2 38.7 19.2 38.7T18 38.1Z", imSchatten(sohle, .15)) + F("M18.3 37H20L19.9 38.1H18.4Z", "#925a41"), 4, 1.7); })();

// Rettungshubschrauber nach der Bauart, die an der Mainzer Uniklinik steht (Heckrotor im Ring, Kufen, viel Glas); „77“ am Ausleger
const HUBSCHRAUBER = (() => {
  const G = "#ecc566", S = "#d3a94f", D = "#b68c45", H = "#f7dd97", GLAS = "#6f8ea3", HELL = "#bcd3dd";
  // Besatzung im Brustbild, Schultern auf y = -2.9, die Jacke verschwindet unter der Fensterkante; stoff mit Leuchtstreifen
  const crew = (s, k, arm) => F(`M-1.75 0C-1.85 -1.5 -1.7 -2.6 -.8 -2.95Q0 -3.2 .8 -2.95C1.7 -2.6 1.85 -1.5 1.75 0Z`, "#c4524a") + F(s < 0 ? "M.6 -3.02Q.8 -2.95 .8 -2.95C1.7 -2.6 1.85 -1.5 1.75 0H.7Q1 -1.8 .6 -3.02Z" : "M-.6 -3.02Q-.8 -2.95 -.8 -2.95C-1.7 -2.6 -1.85 -1.5 -1.75 0H-.7Q-1 -1.8 -.6 -3.02Z", "#9c3a3c") + F("M-1.82 -1.3H1.82V-.75H-1.79Z", "#f3e9cf") + F("M-.62 -3.05Q0 -2.6 .62 -3.05L.5 -3.4H-.5Z", "#f3e9cf") + kopfbild({ s, x: 0, y: -4.05, ...k }) + arm;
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
    + `<g transform="translate(9.7 12.9) scale(1.12)">` + L("M-3.4 .2L-3 -1.5", "#3d3934", .3) + crew(-1, { kopf: "helm", hut: "#f2eee6" }, L("M-.1 -2.3Q-.9 -1.5 -1.5 -1.25L-2.7 -1.6", "#d2655b", .78) + F(kreis(-2.95, -1.68, .36, .32), HAUT[0])) + `</g>` + `<g transform="translate(15.5 12.95) scale(1.1)">` + crew(1, { kopf: "zopf", haar: "#8a5a3c", haut: HAUT[1], band: "#f2eee6" }, "") + `</g>`
    // Teddy, halb zu ihr gedreht, eine Tatze an der Scheibe
    + `<g transform="rotate(-7 22.6 11)">` + F("M20.9 12.9Q20.6 10.8 22.6 10.6Q24.7 10.7 24.5 12.9ZM24 10.9Q25.2 10.4 25.2 9.2Q24.8 8.7 24.3 9.1L23.5 10.4Z", "#a87445") + F(kreis(21.2, 7.9, .6) + kreis(23.9, 7.75, .55) + kreis(22.5, 9, 1.5, 1.35), "#b98352") + F("M23.2 7.8C24.4 8.4 24.4 9.8 23.2 10.2C22.6 10.4 21.8 10.4 21.4 10C22.8 10 23.6 9 23.2 7.8Z", "#a06c3f") + F(kreis(22, 9.55, .72, .54) + kreis(21.2, 7.9, .28) + kreis(23.9, 7.75, .24) + kreis(24.85, 9.2, .22), "#e7c79c") + F(kreis(21.5, 8.75, .17) + kreis(22.6, 8.72, .17) + kreis(21.85, 9.35, .22, .16), "#3d3934") + F("M21.4 10.6L22.3 11.05L23.2 10.6V11.5L22.3 11.1L21.4 11.55Z", ROT) + `</g>` + F("M19.6 12.5L23 6H23.9L20.5 12.5ZM24.2 12.2L26 8.6L26.3 9.4L24.9 12.05Z", HELL, `opacity=".28"`)
    + F("M4.7 9.8C5.9 8 8 6.7 10.6 6.2L8.3 9.5Q6.3 9.7 4.7 9.8ZM13.25 6H14.8L13.5 9.5ZM18.6 6H20L18.6 8.7Z", HELL, `opacity=".75"`) + L("M12.8 5.2L13.1 12.8V16.5M18 5.3V16.7M26.4 8.2L27.3 12", D, .2) + L("M16 13.5H17M19 13.3H20", D, .3)
    + L("M33 8.6H34.3L33.5 10M34.9 8.5H36.2L35.4 9.8", "#3d3934", .26)
    // Kufen
    + L("M11.6 16.6L10.3 19.8M23 16.7L24.3 19.8", "#5a544e", .55) + L("M4.6 18.6Q5.3 19.9 7 19.9H28.3", "#5a544e", .6) + L("M12.6 16.7L12 18.9M22 16.8L22.6 18.9M9.5 18.9H26.5", "#8b857c", .3)
    // Rotor
    + F("M18.7 3.2L19.1 1.8H21.3L21.7 3.2Z", "#6b655f") + `<defs><linearGradient id="fu-hs-r"><stop offset="0" stop-color="#6f6963" stop-opacity="0"/><stop offset=".38" stop-color="#6f6963" stop-opacity=".7"/><stop offset=".62" stop-color="#6f6963" stop-opacity=".7"/><stop offset="1" stop-color="#6f6963" stop-opacity="0"/></linearGradient></defs>` + E(20.2, 1.5, 19.5, .6, "#6f6963", `opacity=".13"`) + `<path class="fu-flimmer2" fill="url(#fu-hs-r)" d="M.8 1.5L19 1.1H21.4L39.6 1.5L21.4 1.9H19Z"/>` + F("M19 1.2Q20.2 .5 21.4 1.2V1.9H19Z", "#5a544e")
    + F("M14.1 16.7H15.9L15.5 17.4H14.5Z", D) + `<circle class="fu-blink" style="--d:.55s" cx="15" cy="17.5" r=".42" fill="#e2452f"/>` + `<circle class="fu-blink" style="--d:.55s;--v:-.55s" cx="45.8" cy=".55" r=".35" fill="#e2452f"/>`;
})();

// Storch: derselbe wie bei den Tieren, aber er segelt lange und schlägt nur ab und zu; im Tuch schaut ein neugieriges Kind heraus
// ---- Storch ---- segelt lange mit erhobenen Schwingen und schlägt nur ab und zu; für den Abschlag gibt es eine eigene, nach hinten gestrichene Form
const feder = (x, y, u, v, b) => { const l = Math.hypot(u - x, v - y), a = (u - x) / l, c = (v - y) / l, p = (t, q) => `${f(x + a * t * l - c * q * b)} ${f(y + c * t * l + a * q * b)}`; return `M${p(0, .36)}C${p(.5, .6)} ${p(.9, .56)} ${p(1, 0)}C${p(.9, -.5)} ${p(.5, -.6)} ${p(0, -.36)}Z`; };
const STORCH = (() => { const fern = { w: "#dfe4ea", s: "#c9d0d9", d: "#6f6e79", h: "#7f7e89" }, nah = { w: "#fcfaf6", s: "#d8dde5", d: "#34323a", h: "#4b4953" };
  const auf = t => F("M21.6 -1.2C18.8 1.6 15.6 7 14 12.2L16.8 12.8L21.2 4Z", t.d) + F([[21.6, -.4, 17, -6.2, 1.9], [20.6, .2, 14, -5.6, 2], [19.8, 1.4, 11.7, -4, 2.1], [19, 3, 10.4, -1.8, 2.1], [18.4, 4.8, 10, .6, 2.1], [17.8, 6.6, 10.3, 3.2, 2.1], [17.2, 8.3, 11.2, 5.9, 2.1], [16.6, 9.8, 12.2, 8.4, 2], [16.2, 11, 13, 10.8, 1.9]].map(a => feder(...a)).join(""), t.d) + F([[20.6, .2, 14.8, -5.1, .8], [19, 3, 11.2, -1.4, .8], [17.8, 6.6, 11, 3.5, .8], [16.6, 9.8, 12.8, 8.6, .8]].map(a => feder(...a)).join(""), t.h)
    + F("M28.2 12C27.9 8 26.4 4.4 24.6 1.4C23.5 -.4 22 -1.8 20.4 -2.2C20.7 1 20.1 4.4 18.9 7.4C18 9.5 16.9 11.2 15.6 12.5Q21.6 15.6 28.2 12Z", t.w) + F("M20.4 -2.2C20.7 1 20.1 4.4 18.9 7.4C18 9.5 16.9 11.2 15.6 12.5Q17.2 12.4 18.4 11.2C20.8 8.6 22.4 4.8 22.3 .2C21.7 -1 21 -1.9 20.4 -2.2Z", t.s) + F("M28.2 12C27.9 8 26.4 4.4 24.6 1.4L23.9 .5C24.6 4 25.6 8.4 28.2 12Z", t.s, `opacity=".7"`);
  const ab = t => F("M19.6 22C17.4 20.4 15.6 16.6 14.8 12.6L17.4 11.8L20.6 18Z", t.d) + F([[17, 13.6, 10.6, 13.4, 1.9], [17.2, 15, 9.4, 15.6, 2], [17.6, 16.4, 8.8, 17.8, 2.1], [18, 17.8, 8.8, 20, 2.1], [18.4, 19.2, 9.4, 22.2, 2.1], [18.8, 20.4, 10.8, 24.4, 2], [19.4, 21.2, 12.8, 26, 1.9]].map(a => feder(...a)).join(""), t.d) + F([[17.2, 15, 10.2, 15.4, .8], [18, 17.8, 9.7, 19.8, .8], [18.8, 20.4, 11.6, 23.8, .8]].map(a => feder(...a)).join(""), t.h)
    + F("M28.4 11.6C28.2 14.8 26.6 17.8 24 20C22.4 21.3 20.6 22.2 18.8 22.4C19 20.2 18.6 17.8 17.8 15.8C17.2 14.2 16.6 12.8 15.6 11.9Q22 9 28.4 11.6Z", t.w) + F("M18.8 22.4C19 20.2 18.6 17.8 17.8 15.8C17.2 14.2 16.6 12.8 15.6 11.9C18.8 13.2 21.4 17 21.2 21.5Q20 22.2 18.8 22.4Z", t.s);
  const paar = t => dreh("fu-st-auf", 22, 12.4, auf(t)) + dreh("fu-st-ab", 22, 12.4, ab(t)), rot = "#c8452f", rs = "#9c3225";
  return `<g transform="translate(13.2 1.9) skewX(-14) scale(.7 .84)">${paar(fern)}</g>`
    // Beine nach hinten gestreckt: Gelenk, hängende Zehen; Schwanz
    + L("M13.5 16.2L8.4 17L2.4 18.4", rs, .75) + F(kreis(8.2, 17.05, .62, .52), rs) + L("M2.4 18.4L-.2 18.5M2.4 18.4L.2 19.6M2.4 18.4L1.3 20.1", rs, .42) + L("M14 15.6L9 15.9L3.2 16.9", rot, .8) + F(kreis(8.8, 15.95, .66, .56), rot) + L("M3.2 16.9L.4 16.8M3.2 16.9L.8 18M3.2 16.9L2 18.7", rot, .44)
    + F("M14.5 12.8L8.6 12.9Q6.6 13.3 6.9 14.3T8.2 15.4L15 16.3Z", "#eceef1") + F("M6.9 14.3L15 15.2V16.3L8.2 15.4Q7.1 15.2 6.9 14.3Z", "#cfd6de")
    // Rumpf, gestreckter Hals, Kopf
    + F("M12 15.2C13.4 12.6 17.6 11 22.6 10.8C26.6 10.7 29.4 11.2 32 11.2C34.4 11.1 36 10.5 37.6 9.7L38.4 12C36.4 12.6 34 13 32 14.2C29.2 16.6 25 17.6 20.4 17.4C16.8 17.2 13.8 16.6 12 15.2Z", "#fcfaf6") + F("M12 15.2C15 15.8 20 16 24.6 15.2C28.4 14.5 31 12.9 34.6 12.1C36 11.8 37.4 11.6 38.3 11.3L38.4 12C36.4 12.6 34 13 32 14.2C29.2 16.6 25 17.6 20.4 17.4C16.8 17.2 13.8 16.6 12 15.2Z", "#d8dde5")
    + F("M36.6 10.6C36.8 9 38.2 8.3 39.6 8.5C41 8.7 41.8 9.5 41.8 10.5C41.6 11.8 40.4 12.5 39 12.4C37.6 12.3 36.6 11.7 36.6 10.6Z", "#fcfaf6") + F("M36.7 11.1C38 11.6 40 11.7 41.7 11C41.4 11.9 40.4 12.5 39 12.4C37.8 12.3 36.9 11.9 36.7 11.1Z", "#d8dde5") + F("M39.3 9.7Q40.4 9.2 41.6 10Q40.6 10.7 39.4 10.3Z", "#3a3437") + F(kreis(39.9, 9.95, .42), "#2c2a2e") + F(kreis(40.05, 9.8, .15), "#fdfcf9")
    + F("M41.2 10.8L47.4 12.3L46.4 12.7L40.8 11.9Z", rs)
    + pendel(45.9, 12.4, F("M45.9 12.4C45.2 14.5 41.3 16.2 41.3 20.2C41.3 23.4 43.6 24.9 46 24.9C48.6 24.9 50.8 23.3 50.8 20.2C50.8 16.3 46.7 14.5 45.9 12.4Z", "#cbdbe4") + F("M45.9 12.4C46.7 14.5 50.8 16.3 50.8 20.2C50.8 23.3 48.6 24.9 46 24.9Q44.4 24.9 43.2 24.2C47.5 24 49.3 20.8 47.9 17.8C47.2 16.2 46.1 14.7 45.9 12.4Z", "#aec4d2") + L("M45.6 13.6C44.9 15.2 43.3 16.1 42.6 17.8M46.2 13.8C46.7 15.2 48.4 16.6 49.2 18.2", "#8ca6b8", .22)
      + F("M43.3 19.7C43.3 17.6 44.6 16.3 46.2 16.3C47.9 16.3 49.1 17.6 49.1 19.7Q48.7 22.3 46.2 22.3Q43.7 22.3 43.3 19.7Z", "#7e98ab") + F(kreis(46.3, 19.5, 2.05), HAUT[2]) + F("M47.4 17.75A2.05 2.05 0 0 1 45 21.1C47 21.2 48.2 19.5 47.4 17.75Z", "#e0b79b") + F("M44.15 18.9C44 17 45.1 16.2 46.4 16.2C47.8 16.3 48.7 17.4 48.45 18.9Q46.3 18 44.15 18.9Z", "#e6b655") + F("M44.05 18.7Q46.3 17.7 48.55 18.7L48.45 19.4Q46.3 18.5 44.15 19.4Z", "#cf9a3a") + F(kreis(46.3, 15.9, .62), "#f7e2ae")
      + `<g class="fu-st-blick">` + F(kreis(45.9, 20, .24, .3) + kreis(47.3, 20, .24, .3), "#2f2c31") + `</g>` + F(kreis(45.3, 20.7, .3, .2) + kreis(47.8, 20.7, .28, .2), "#e2856f", `opacity=".5"`) + L("M46.3 20.9Q46.65 21.2 47 20.9", "#a5604c", .18)
      + F("M41.3 20.3C43 21 44 21.7 46.2 21.7C48.3 21.7 49.4 21 50.8 20.3C50.8 23.3 48.6 24.9 46 24.9C43.6 24.9 41.3 23.4 41.3 20.3Z", "#cbdbe4") + F("M50.8 20.3C50.8 23.3 48.6 24.9 46 24.9Q44.4 24.9 43.2 24.2C47 24 48.8 23 49.3 20.95Q50.1 20.65 50.8 20.3Z", "#aec4d2") + F(kreis(44.4, 21.5, .5, .42) + kreis(48.1, 21.45, .5, .42), HAUT[2])
      // der Knoten liegt um den Schnabel
      + F("M45.9 13.4Q43.6 15.2 42.9 13.9Q43.2 12.6 45.9 12.6Q48.7 12.5 49.2 13.7Q48.6 15.1 45.9 13.4Z", "#aec4d2"), 7, 1.5)
    + F("M41.3 9.6L48.4 12.1L46.8 12.45L41.2 11.3Z", rot) + F("M41.3 9.6L48.4 12.1L41.3 10.2Z", "#e07a5c") + F("M44.8 10.75Q45.9 10.7 46.7 11.4L47 13.3Q45.9 14 44.9 13.3Z", "#cbdbe4") + F("M46 10.95Q46.4 11.1 46.7 11.4L47 13.3Q46.5 13.65 46 13.65Z", "#aec4d2")
    + paar(nah); })();

// ---- Graugänse ---- im Keil, gezeichnet mit Blick nach rechts und als Ganzes gespiegelt. Die letzte trägt einen Schal, hinkt hinterher und muss sich beeilen
const GAENSE = (() => {
  const g = "#9a8d7f", gs = "#7f7367", gl = "#b5a99b", d = "#5d534c", dl = "#756a61", hell = "#f7f3eb", silber = "#c5c6c9";
  // Schwinge: silbriger Vorflügel, braune Decken, dunkle Schwungfedern; an der runden Spitze liegen die Handschwingen dicht, erst die Enden lösen sich
  const arm = F(K("1.2,.6! -1.8,.6 -2.7,-.5 -2.9,-2 -2.7,-3.6 -2.4,-4.9 -1.2,-5.4 1,-5.5 1,-2.6!"), d) + L("M-2.6 -1.2L-.9 -1M-2.7 -2.5L-.8 -2.2M-2.6 -3.8L-.6 -3.4", dl, .14) + F(K("2.2,.4! 2.8,-1.8 2.75,-4.1 2.1,-5.2 .4,-5.5 -.5,-5! -.8,-3 -1.5,-1 -1.1,.7!"), g) + F(K("2.2,.4! 2.8,-1.8 2.75,-4.1 2.2,-5.1 1.5,-5.3! 1.6,-2.6 .9,.6!"), silber);
  const HF = [[1.8, 1.7, -2.9, 1.2, -5.3, .7, -6.7], [1.1, .8, -3, 0, -5.4, -.5, -6.6], [.4, 0, -2.8, -1, -5, -1.5, -6.1], [-.4, -.9, -2.4, -1.9, -4.3, -2.4, -5.2], [-1.1, -1.7, -1.8, -2.6, -3.3, -3.1, -4.1]];
  const hand = HF.map(([x, a, b, c, e, h, i]) => F(schlauch(`${x},.5,1.6 ${a},${b},1.5 ${c},${e},1.3 ${h},${i},.72`), d) + L(`M${f(a - .66)} ${b}Q${f(c - .6)} ${e} ${f(h - .3)} ${f(i + .3)}`, dl, .15)).reverse().join("") + F(K("2.75,.1! 2.8,-1.5 2.2,-3.6 1.2,-2.8 .1,-1.5 -.5,.2!"), g) + F(K("2.75,.1! 2.8,-1.5 2.2,-3.6 1.7,-2 1.6,.1!"), silber);
  const leib = F("M-3.9 -.7L-6.1 -.62L-5.9 -.1L-6.15 .36L-3.9 .5Z", d) + F("M-5.5 -.65L-6.1 -.62L-5.9 -.1L-6.15 .36L-5.6 .4Z", hell) + F(K("-4.3,-.6! -2.8,-1.1 -.6,-1.5 1.6,-1.55 3.2,-1.2 4.3,-.5 4.1,.4 3.3,1.2 1.7,1.8 -.5,1.75 -2.6,1.15 -4.3,.45!"), g)
    + F(K("-3.1,-1! -4.6,-.7! -4.7,-.1! -3.3,-.3!"), hell) + F(K("-4.5,.1! -3,.3 -1.9,.75 -1.7,1.45! -2.9,1.05 -4.4,.5!"), hell) + F(K("-1.9,.65 0,.95 2,.8 4.1,.1 3.9,.75 2.9,1.45 1.4,1.84 -.4,1.78 -1.8,1.42"), gl) + F(K("-1.8,1.42 0,1.5 2,1.35 3.6,.8 2.9,1.45 1.4,1.84 -.4,1.78"), gs)
    + L("M-2.2 .1Q-1.4 .62 -.5 .6M-1.2 -.2Q-.2 .36 1 .28M.4 -.4Q1.3 .02 2.4 -.14", gl, .16) + L("M-2.6 1.3L-3.7 1.25M-2.2 1.5L-3.2 1.56", "#d98a5c", .34);
  const hals = F(schlauch("2.6,-.3,2.3 4.3,-.72,1.6 5.8,-.98,1.24 7.1,-1.1,1.12"), g) + F(schlauch("3.4,.3,.7 4.6,-.18,.5 5.9,-.55,.36 7.1,-.72,.26"), gs) + L("M4.2 -1.3L4.9 -.6M5 -1.42L5.6 -.76M5.8 -1.46L6.3 -.86", gs, .15)
    + F("M8 -1.62Q8.8 -1.6 9.6 -1.02Q9.5 -.74 8.7 -.66L8 -.7Z", "#dd8640") + F("M8.1 -.98L9.5 -.92Q9.3 -.72 8.7 -.66L8 -.7Z", "#bd6a2c") + F("M9.32 -1.2Q9.56 -1.1 9.6 -1.02Q9.56 -.86 9.36 -.8Z", hell) + F(K("6.5,-1.6 7.3,-1.86 8.05,-1.66 8.35,-1.15 8.05,-.68 7.4,-.54 6.5,-.6"), "#8d8073") + F(kreis(7.65, -1.28, .27), "#d9935f") + F(kreis(7.65, -1.28, .17), "#2c2a2e");
  const teil = { l: leib + hals, a: arm, h: hand }, u = k => `<use href="#fu-gaenseteil-${k}"/>`;
  const schal = F(K("4.1,-1.75! 5.2,-1.75! 5.5,-.25! 4.4,.1!"), "#c73a46") + F("M4.42 -1.75H4.8L5.1 -.12L4.74 0Z", "#f3efe9"), ende = `<g class="fu-gaense-schal">` + F(K("4.9,-.95! 3.6,-.5 2.2,-.95 .8,-.3 -.8,-.75 -2.6,-.2! -2.5,.9! -.9,.4 .7,.85 2.2,.15 3.6,.55 5.1,-.1!"), "#c73a46") + F(K("3.5,-.5! 2.7,-.77! 2.75,.28! 3.5,.53!|1.4,-.56! .6,-.28! .7,.83! 1.5,.5!|-.9,-.74! -1.8,-.5! -1.7,.62! -.9,.4!"), "#f3efe9") + L("M-2.6 -.05L-3.3 .05M-2.58 .25L-3.3 .36M-2.55 .55L-3.25 .68M-2.52 .82L-3.15 .98", "#c73a46", .16) + `</g>`;
  const fl = (x, y, nah) => `<g transform="translate(${x} ${y})"><g class="fu-gaense-${nah ? "" : "f"}hand">${u("h")}</g><g class="fu-gaense-${nah ? "" : "f"}arm">${u("a")}</g></g>`;
  const gans = (x, y, m, v, letzte) => `<g${letzte ? ` class="fu-gaense-letzte"` : ""}><g transform="translate(${x} ${y}) scale(${m})" style="--v:${v}s"><g class="fu-wipp" style="--d:${letzte ? .28 : .44}s;--h:-.45px"><g opacity=".8">${fl(1.2, -1.1)}</g>${u("l")}${fl(.3, -.9, 1)}${letzte ? ende + schal : ""}</g></g></g>`;
  return `<defs>${Object.entries(teil).map(([k, w]) => `<g id="fu-gaenseteil-${k}">${w}</g>`).join("")}</defs><g transform="translate(72 0) scale(-1 1)">`
    + gans(31.4, 7.4, .74, -.5) + gans(42.4, 11.6, .76, -.28) + gans(53.4, 16, .78, -.1) + gans(64, 20.6, .8, 0) + gans(48.4, 27.6, .81, -.34) + gans(37, 31.8, .82, -.62) + gans(24, 35.6, .84, -.2, 1) + `</g>`;
})();

// ---- Schleppflugzeug ---- Hochdecker leicht von unten: Die nahe Tragfläche kommt auf uns zu, die ferne schaut unter dem Rumpf hervor; das Seil hängt bei x = 76,9 … 78, y = 8,4
const SCHLEPPER = (() => { const rot = "#d0303f", tief = "#a3202f", weiss = "#fdfcf9", grau = "#cdd4d8";
  return L("M76.9 8.4H78.2", "#5f564c", .2) + F("M86.4 9.8L91.2 9.6L93.2 11.5Q93 12 92.2 12L88.6 12.1Q87.8 12 87.5 11.5Z", "#c5cbd0") + F("M87.3 11.2L92.9 11.2L93.2 11.5Q93 12 92.2 12L88.6 12.1Q87.8 12 87.5 11.5Z", "#a8505a")
    + L("M90 9.8L89.7 11.9", "#857d76", .28) + F(kreis(89.5, 12.2, .74), "#6b655f")
    + F("M77.8 7.9L83.4 6.8Q84.9 5.1 86.3 4.9H90.3L92.2 6.8L94.5 7.1Q95.8 7.4 95.8 8.4Q95.7 9.6 94.4 9.9L90.5 10.5Q84 10.3 78 8.9Q77.4 8.4 77.8 7.9Z", weiss) + F("M77.6 8.3Q86 8.3 91.2 7.7L94.5 7.1Q95.8 7.4 95.8 8.4Q95.7 9.6 94.4 9.9L90.5 10.5Q84 10.3 78 8.9Q77.6 8.6 77.6 8.3Z", rot) + F("M78 8.9Q85 9.6 90.6 9.5Q94 9.3 95.7 8.9Q95.4 9.7 94.4 9.9L90.5 10.5Q84 10.3 78 8.9Z", tief) + F("M77.8 7.95L83.4 6.85L84 7.2L77.7 8.3Z", "#dfe3e5")
    + F("M77.3 8.5C76.2 6.6 75.8 4.3 76.8 3.8C78.6 3.3 79.4 5.9 81.4 7.3L80.6 8.1Z", rot) + F("M77.3 8.5C76.2 6.6 75.8 4.3 76.8 3.8Q77.3 3.7 77.7 3.9C77.2 5.4 77.6 7 78.3 8.4Z", tief) + F("M77.9 6.9A.76 .76 0 0 1 79.4 6.9Z", weiss) + F("M76 8.3Q76.1 7.8 77 7.7L81.2 7.9Q81.6 8.2 80.9 8.45L77 8.7Q76.1 8.6 76 8.3Z", "#e9ebec") + F("M76 8.3L81.3 8.2Q81.4 8.3 80.9 8.45L77 8.7Q76.1 8.6 76 8.3Z", "#b9c2c9")
    + F("M84.3 6.8Q85.4 5.5 86.4 5.4V7.1L84.4 7.2ZM86.8 5.4H89.4V7L86.8 7.1ZM89.8 5.4H90.2L91.6 6.8L89.8 6.95Z", "#8fb4c9") + F(kreis(88.3, 6.35, .55), HAUT[1]) + F("M87.4 7.08Q87.8 6.75 88.4 6.8L89 7.02Z", "#4b5261") + F("M87.75 6.5Q87.5 5.72 88.3 5.7Q88.9 5.72 88.88 6.05L88.2 6.15L88.1 6.6Z", "#4a3a2e") + F(kreis(88.2, 6.35, .19), "#f4c542") + F("M87 5.4H87.7L86.9 6.4ZM90 5.4L90.3 5.68L90.1 6.9H89.8V5.8Z", "#dcebf1")
    // nahe Tragfläche: sitzt breit auf dem Kabinendach, Streben zum Rumpf
    + F("M84.9 5.3L83.1 2.5Q83 1.9 83.8 1.75L89 1.45Q89.9 1.45 90.3 2L92.1 4.9Q92 5.3 91.4 5.35Q88 5.7 84.9 5.3Z", "#eff0ef") + F("M84.9 5.3L83.1 2.5Q83 1.9 83.8 1.75L84.9 1.7L87 5.5Q86 5.45 84.9 5.3Z", grau) + F("M91.4 5.35Q88 5.7 84.9 5.3L84.6 4.85Q88 5.2 92 4.72L92.1 4.9Q92 5.3 91.4 5.35Z", "#9aa5ac") + F("M83.5 3.1L83.1 2.5Q83 1.9 83.8 1.75L89 1.45Q89.9 1.45 90.3 2L90.7 2.65Q87 3.1 83.5 3.1Z", rot) + F("M89 1.45Q89.9 1.45 90.3 2L92.1 4.9L91.3 5L89.3 1.9Z", weiss, `opacity=".75"`)
    + L("M87.9 9.4L85.9 4.1M88.4 9.4L89.6 3.9", "#6f7a83", .34) + L("M87.8 9.3L85.85 4.2", "#aeb7bd", .1)
    + F("M89.8 9.9L91.6 9.8L91.2 11.9H90.7Z", "#8b9299") + F(kreis(90.9, 12.2, 1), TINTE) + F(kreis(90.9, 12.2, .42), "#cfc8be") + F("M78.6 8.9H79.4L79.15 9.3H78.85Z", "#8b9299") + F(kreis(79, 9.45, .36), TINTE) + F("M92.7 8H93.7V8.24H92.7ZM92.7 8.5H93.7V8.74H92.7Z", "#8f1628") + FLUGZEUG.slice(FLUGZEUG.indexOf("#8f1628") + 11); })();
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
    bild: schweb(108, -62, .2, "0 0 34 40", pendel(17, 5, KAPPE + pendel(14, 34.6, L("M14 34.6L12.2 38.6", "#6f665f", .2) + `<g transform="translate(12 42.4) scale(1.75)">${korb({ inhalt: "picknick" }).replace(/^<ellipse[^>]*>/, "")}</g>`, 6, 2.1) + PILOT, 5, 2.9), "fu-gleit"),
    css: `.fu-gleit{animation:fu-gleit 22s ease-in-out infinite alternate}@keyframes fu-gleit{0%{transform:translate(-9vw,-4vh)}50%{transform:translate(-1vw,1vh)}100%{transform:translate(-6vw,5vh)}}` },
  // Rettungshubschrauber
  { n: "hubschrauber", ort: "himmel", platz: "himmel-zug", wetter: "sbr",
    bild: zug(-58, .34, "0 0 48 21", wipp(`<g transform="rotate(-3 24 11)">${HUBSCHRAUBER}</g>`, 1.7, -.45), { d: 26, v: -8, nachLinks: true }) },
  // Der Storch bringt ein Bündel
  { n: "storch", ort: "himmel", platz: "himmel-zug", zeit: "fs", stufe: 2,
    bild: zug(-66, .33, "0 -6 54 32", wipp(STORCH, 1.7, -.5), { d: 42, v: -12 }),
    css: (() => { let a = "0%,58%{transform:scale(1,.78);opacity:1}30%{transform:scale(1,.7)}", b = "0%{transform:scale(1,.12);opacity:0}"; for (const t of [62, 72, 82]) { a += `${t}%{transform:scale(1,1);opacity:1}${t + 2.6}%{transform:scale(1,.14);opacity:1}${t + 2.7}%{transform:scale(1,.14);opacity:0}${t + 7.3}%{transform:scale(1,.14);opacity:0}${t + 7.4}%{transform:scale(1,.14);opacity:1}`; b += `${t + 2.6}%{transform:scale(1,.14);opacity:0}${t + 2.7}%{transform:scale(1,.14);opacity:1}${t + 5}%{transform:scale(1,1);opacity:1}${t + 7.3}%{transform:scale(1,.14);opacity:1}${t + 7.4}%{transform:scale(1,.14);opacity:0}`; }
      return `.fu-st-auf{animation:fu-st-auf 8s linear infinite}@keyframes fu-st-auf{${a}93%{transform:scale(1,.96);opacity:1}100%{transform:scale(1,.78);opacity:1}}.fu-st-ab{animation:fu-st-ab 8s linear infinite}@keyframes fu-st-ab{${b}100%{transform:scale(1,.12);opacity:0}}`; })()
      + `.fu-st-blick{transform-box:fill-box;transform-origin:50% 50%;animation:fu-st-blick 5.5s ease-in-out infinite}@keyframes fu-st-blick{0%,30%,100%{transform:translate(0,0) scale(1,1)}36%,58%{transform:translate(-.45px,.15px) scale(1,1)}64%{transform:translate(0,0) scale(1,1)}80%{transform:translate(0,0) scale(1,1)}82%{transform:translate(0,0) scale(1,.1)}84%{transform:translate(0,0) scale(1,1)}}`, kalender: { zeit: 2.4 } },
  // Gänse ziehen im Keil
  { n: "gaense", ort: "himmel", platz: "himmel-zug", zeit: "fh",
    bild: zug(-70, .5, "0 0 72 34", GAENSE, { d: 36, v: -10, nachLinks: true }),
    css: schlag("gaense", { h: 4.8, d: .88, oben: 60, unten: -30, blick: 12, hinten: [3, 12], teile: ["arm", "hand", "farm", "fhand"] })
  + `.fu-gaense-letzte{animation:fu-gaense-letzte 9s ease-in-out infinite}@keyframes fu-gaense-letzte{0%,100%{transform:translate(5px,1px)}45%{transform:translate(0,-.6px)}60%{transform:translate(-.6px,0)}}.fu-gaense-letzte :is(.fu-gaense-arm,.fu-gaense-hand,.fu-gaense-farm,.fu-gaense-fhand){animation-duration:.56s}`
  + `.fu-gaense-schal{transform-origin:4.9px -.5px;animation:fu-gaense-schal .42s ease-in-out infinite alternate}@keyframes fu-gaense-schal{from{transform:rotate(-5deg) skewY(5deg)}to{transform:rotate(5deg) skewY(-6deg)}}` },
  // Ein kleines Flugzeug schleppt das Banner mit dem Zeitungskopf
  { n: "bannerflieger", ort: "himmel", platz: "himmel-zug", zeit: "fs", wetter: "s", stufe: 2,
    bild: zug(-60, .8, "0 0 98 17", wipp(L("M78 8.4Q70 9.1 62.6 8.5L60 4.7M62.6 8.5L60 12.3", "#7a6a58", .18) + `<g class="fu-bf-banner">` + F("M8 4.6Q21 3 34 4.6T60 4.6V12.4Q47 14 34 12.4T8 12.4L10.4 8.5Z", "#fdfcf9", `stroke="#b9b1a3" stroke-width=".18"`)
      // Wellen im Tuch: wo es sich wegdreht, liegt weicher Schatten, auf dem Bauch der Welle Licht
      + F("M27 3.94C31.4 6.2 32.6 9.6 31 12.03L39.4 13.06C41.2 9.6 38.6 6.6 32.6 4.44Z", "#8a8794", `opacity=".09"`) + F("M28.8 4.06C33 6.6 34 9.6 32.8 12.25L37.2 12.8C38.4 9.6 35.6 6.6 30.6 4.2Z", "#8a8794", `opacity=".13"`) + F("M8 4.6L11.3 4.24C10.2 6.9 10.6 9.6 12 11.94L8 12.4L10.4 8.5ZM60 4.6V12.4L56.4 12.84C58.8 9.8 58.8 7.2 56.2 5.06Z", "#8a8794", `opacity=".16"`) + L("M60 4.1V12.9", "#7a6a58", .4) + F(kreis(60, 4.1, .34) + kreis(60, 12.9, .34), "#5f564c")
      // halbe Sonne und Zeilen folgen der Welle; der rote Punkt steht, wo er im Titel steht
      + F("M12.9 9.62Q16.9 9.2 21 9.55C21 7.2 19.4 5.66 17 5.62C14.6 5.62 12.9 7.3 12.9 9.62Z", ROT) + L("M25.4 6.5Q29.4 6.56 32.8 7M35 7.28Q40.6 7.84 46.2 7.62", "#4a464c", 1.15) + F(kreis(48.4, 7.86, .78), ROT) + L("M25.4 9.5Q28 9.52 30.2 9.76M31.8 9.96Q34.6 10.3 36.8 10.44M38.4 10.54Q42.6 10.7 47 10.42M48.6 10.3L51.6 10", "#8b868a", .62) + `</g>` + SCHLEPPER
      // der Pilot fährt den Schal aus dem Fenster spazieren
      + `<g class="fu-bf-schal">` + F("M87.7 6.9C86.3 6.3 85 7.4 83.5 6.7C82.7 6.4 82 6.7 81.3 7.1L81.5 7.9C82.4 7.5 83 7.3 83.7 7.6C85.2 8.2 86.3 7.2 87.6 7.6Z", "#fdfcf9") + F("M86.6 6.8C86 6.8 85.5 7 84.9 7L85 7.8C85.6 7.8 86.1 7.5 86.7 7.45ZM83.9 6.85L83.1 6.6L83.2 7.45L84 7.7ZM82.2 6.7L81.3 7.1L81.5 7.9L82.3 7.55Z", "#3f6f9c") + `</g>`, 2.8, -.5), { d: 48, v: -14 }),
    css: `.fu-bf-banner{transform-box:fill-box;transform-origin:100% 50%;animation:fu-bf 1.6s ease-in-out infinite alternate}@keyframes fu-bf{from{transform:skewY(-2.5deg)}to{transform:skewY(2.5deg) scaleX(.97)}}
.fu-bf-schal{transform-box:fill-box;transform-origin:100% 50%;animation:fu-bf-schal .7s ease-in-out infinite alternate}@keyframes fu-bf-schal{from{transform:skewY(-7deg)}to{transform:skewY(8deg) scaleX(.95)}}` },
];
