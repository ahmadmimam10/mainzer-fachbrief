// Festmotive. Je Motiv: wo (himmel | vorn | stadt | ufer | wasser | buehne), teile (fertige Elemente mit class="f f-<name>"), css (eigene Regeln,
// Klassen beginnen mit f-<name>), kalender (o = Hintergrund im Fundstück-Kalender, m = Bild ohne die Hüllen f / f-h; k-ohne = zählt beim Einpassen nicht).
// Hier: Kürbisse, Laternenumzug, Ostern, Schneemann. Links vom Dom kommt das Licht von rechts, rechts vom Dom von links.
import { f, kreis, zufall, FUSS } from "./teile.mjs";
import { pfad, misch, imSchatten, dreh, kopfbild, armbild, figur, TINTE, HAUT } from "../funde/hilfen.mjs";
import { igel, moewe } from "../funde/tiere.mjs";

// ---- Werkzeug ----
// K: weiche geschlossene Form durch Punkte "x,y x,y …", ein ! hinter dem Punkt macht eine Ecke, | trennt mehrere Formen derselben Farbe
const K = t => t.split("|").map(form => { const P = form.trim().split(/\s+/).map(p => { const [x, y] = p.replace("!", "").split(",").map(Number); return { x, y, e: p.endsWith("!") }; }), n = P.length;
  const q = P.map((p, i) => { if (p.e) return [0, 0]; const a = P[(i + n - 1) % n], b = P[(i + 1) % n], d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, v = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`; for (let i = 0; i < n; i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36;
    d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }
  return pfad(d + "Z"); }).join("");
const F = (d, farbe, o) => `<path fill="${farbe}"${o ? ` opacity="${o}"` : ""} d="${d}"/>`;
const L = (d, farbe, w = .12) => `<path fill="none" stroke="${farbe}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const boden = (rx, x = 0, ry = .24) => `<ellipse cx="${f(x)}" cy="0" rx="${rx}" ry="${ry}" fill="#112" opacity=".15"/>`;
// Gruppe an einer Stelle; g negativ = gespiegelt
const an = (x, y, g, innen, w = 0) => `<g transform="translate(${f(x)} ${f(y)})${w ? ` rotate(${w})` : ""}${g === 1 ? "" : g < 0 ? ` scale(${g} ${-g})` : ` scale(${g})`}">${innen}</g>`;
const reihe = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");

// ---- Kürbisse ---- b = halbe Breite, h = Höhe, licht = 1: von rechts, -1: von links
const ORANGE = "#dd8638";
const kuerbis = ({ b = 2.2, h = 3, farbe = ORANGE, licht = 1, gesicht = "", stiel = [1, 0], neig = 0 }) => {
  // Die Rippen von außen nach innen; jede liegt mit einer dunklen Kante auf der vorigen, so entstehen die Furchen
  const rippe = ([q, w, oben, unten], i) => { const x = q * b, r = w * b, o = -h * oben, u = -h * unten, m = (o + u) / 2, t = q * licht, c = t >= 0 ? misch(farbe, "#ffdca6", .06 + t * .42) : imSchatten(farbe, .03 - t * .3), form = (d, k = 0) => pfad(`M${x - r - d + k} ${m}C${x - r - d + k} ${o + h * .1} ${x - r * .62 + k} ${o - d} ${x + k} ${o - d}C${x + r * .62 + k} ${o - d} ${x + r + d + k} ${o + h * .1} ${x + r + d + k} ${m}C${x + r + d + k} ${u - h * .08} ${x + r * .6 + k} ${u} ${x + k} ${u}C${x - r * .6 + k} ${u} ${x - r - d + k} ${u - h * .08} ${x - r - d + k} ${m}Z`);
    return (i > 1 ? F(form(.02, Math.sign(q || licht) * .07), imSchatten(farbe, q * licht > 0 ? .24 : .36)) + (q ? "" : F(form(.02, -licht * .07), imSchatten(farbe, .34))) : "") + F(form(0), c); };
  const R = [[-.76, .24, .8, .1], [.76, .24, .8, .1], [-.52, .3, .93, .03], [.52, .3, .93, .03], [-.26, .31, 1, .005], [.26, .31, 1, .005], [0, .29, .95, 0]].map(rippe).join("");
  return boden(f(b * 1.08), -licht * .25) + `<g${neig ? ` transform="rotate(${neig})"` : ""}>` + R
    // weiches Licht oben auf der Sonnenseite, Eigenschatten unten
    + F(K([.28, .55].map((q, i) => `${licht * q * b},${-h * (.93 - i * .07)} ${licht * (q + .13) * b},${-h * (.84 - i * .1)} ${licht * (q + .15) * b},${-h * .62} ${licht * (q + .04) * b},${-h * .76}`).join("|")), misch(farbe, "#fff0d6", .42), .6)
    + F(pfad(`M${-b * .97} ${-h * .3}C${-b * .6} ${-h * .1} ${b * .6} ${-h * .1} ${b * .97} ${-h * .3}C${b * .9} ${-h * .1} ${b * .7} ${-h * .02} ${b * .3} 0H${-b * .3}C${-b * .7} ${-h * .02} ${-b * .9} ${-h * .1} ${-b * .97} ${-h * .3}Z`), "#7c3a22", .16)
    + gesicht + (stiel ? an(0, -h * .94, stiel[0], STIEL(stiel[2]), stiel[1]) : "") + `</g>`; };
// Stiel: am Ansatz gespreizt, oben schräg abgeschnitten
const STIEL = (c = "#7f8a58") => F(K("-.62,.14 -.3,-.06 -.22,-.5 -.42,-.95 -.18,-1.16! .2,-1.04! .2,-.6 .3,-.1 .66,.12 .2,.06 0,.2 -.24,.06"), c) + F(K("-.62,.14 -.3,-.06 -.22,-.5 -.42,-.95 -.18,-1.16! -.1,-.8 -.04,-.3 -.24,.06"), imSchatten(c, .24)) + F(K("-.42,-1 -.18,-1.16 .2,-1.04 .08,-.92 -.2,-.88"), misch(c, "#f3ecc4", .5));
// Ausgeschnittenes: erst die Schnittkante im Schatten, darin das Kerzenlicht. fl = Takt des Flackerns
const schnitt = (formen, fl, mitte = [0, -1.3]) => F(formen, "#a24a22") + `<g transform="translate(.05 .09)">${F(formen, "#f6b64e")}<path class="f-kuerbisse-licht${fl}" fill="#ffe59a" d="${formen}"/></g>`;
const KUERBISSE = (() => {
  const auge = (x, y, w, h, k = 0) => `${x - w},${y + h * .5}! ${x + k},${y - h * .5}! ${x + w},${y + h * .5}! ${x},${y + h * .36}`;
  // zwinkert: ein Auge offen, eines ein Bogen, schiefes Lächeln mit einem Zahn
  const zwinker = schnitt(K(`${auge(-.95, -2.1, .46, .84, .1)}|.5,-1.86! .8,-2.16 1.2,-2.14 1.48,-1.84! 1.16,-1.98 .82,-1.99|-.16,-1.46! 0,-1.78! .16,-1.44!|-1.34,-1.22! -.9,-.98 -.52,-.88! -.48,-1.12! -.12,-1.08! -.1,-.84! .5,-.88 1.1,-1.12 1.62,-1.58! 1.3,-.84 .6,-.42 -.2,-.4 -.9,-.68`), 1);
  // verschlafen: Lider halb zu, kleiner Gähnmund
  const schlaf = schnitt(K("-1.22,-1.18! -.78,-1.34 -.3,-1.56! -.34,-1.18 -.66,-.98 -1,-1.02|1.22,-1.18! .78,-1.34 .3,-1.56! .34,-1.18 .66,-.98 1,-1.02|-.27,-.56 0,-.86 .27,-.56 .2,-.24 0,-.16 -.2,-.24"), 2);
  // grinst breit mit Zähnen
  const grins = schnitt(K(`${auge(-.9, -2.06, .5, .86, .24)}|${auge(.9, -2.06, .5, .86, -.24)}|-.18,-1.38! 0,-1.66! .18,-1.38!|-1.62,-1.42! -1.1,-1.06 -.72,-.95! -.66,-1.17! -.32,-1.12! -.3,-.88! .3,-.88! .32,-1.12! .66,-1.17! .72,-.95! 1.1,-1.06 1.62,-1.42! 1.42,-.86 .96,-.52! .9,-.72! .5,-.64! .46,-.38! 0,-.32 -.5,-.38 -.96,-.52 -1.42,-.86`), 3);
  // erschrickt: runde Augen, runder Mund
  const schreck = schnitt(kreis(-.48, -1.34, .25, .3) + kreis(.48, -1.34, .25, .3) + kreis(0, -.6, .24, .31), 2);
  // Hier wohnt jemand: Der Deckel hebt sich, eine Maus schaut heraus
  const maus = F(kreis(-.42, -.66, .3) + kreis(.42, -.66, .3), "#8f8580") + F(kreis(-.42, -.64, .19) + kreis(.42, -.64, .19), "#dba79e") + F(K("-.52,-.2 -.44,-.58 0,-.74 .44,-.58 .52,-.2 .34,.12 .3,.9! -.3,.9! -.34,.12"), "#a39a94") + F(K("-.24,0 0,-.16 .24,0 .14,.18 -.14,.18"), "#d8d0c8") + F(kreis(-.22, -.28, .085, .1) + kreis(.22, -.28, .085, .1), TINTE) + F(kreis(0, -.06, .08, .06), "#b86a66");
  const c = "#d9813a", deckel = F("M-1.12 .1L-.84 .28L-.56 .08L-.28 .32L0 .12L.28 .32L.56 .08L.84 .28L1.12 .1C1 -.3 .6 -.44 0 -.44C-.6 -.44 -1 -.3 -1.12 .1Z", c) + F("M-1.12 .1L-.84 .28L-.62 .12C-.6 -.14 -.4 -.36 -.1 -.44C-.66 -.44 -1 -.3 -1.12 .1Z", imSchatten(c, .2)) + F("M.3 -.42C.5 -.3 .6 -.1 .56 .08L.84 .28L1.12 .1C1.02 -.2 .76 -.36 .3 -.42Z", misch(c, "#ffdca6", .34)) + an(0, -.34, .85, STIEL("#8f8a58"), 6);
  const haus = kuerbis({ b: 2.05, h: 3.1, farbe: c, stiel: 0 }) + F(kreis(0, -2.84, 1.12, .32), "#efb872") + F(kreis(0, -2.81, 1.02, .24), "#7d3d22") + `<clipPath id="f-kuerbisse-loch"><path d="M-3 -8H3V-2.8H1.02A1.02 .24 0 0 1 -1.02 -2.8H-3Z"/></clipPath><g clip-path="url(#f-kuerbisse-loch)"><g class="f-kuerbisse-maus">${an(0, -2.8, 1, maus)}</g></g><g class="f-kuerbisse-deckel">${an(0, -2.86, 1, deckel)}</g>`;
  const ranke = L(pfad("M0 0C.9-.9 1.7-.7 1.9 0C2 .5 1.5 .6 1.4 .2C1.3-.3 2.1-.5 2.7 .1"), "#7f8a58", .15);
  const blatt = (c1, c2) => F(K("0,0! .3,-.5 .9,-.7! 1,-.4 1.7,-.5! 1.5,0 1.8,.3! 1,.3 .7,.5! .4,.2"), c1) + F("M0 0L1.5 -.1L.9 .12Z", c2);
  const laub = (x, g, w, c1, c2) => an(x, FUSS - .1, g, blatt(c1, c2), w);
  const k = (x, g, o, y = 0) => an(x, FUSS + y, g, typeof o === "string" ? o : kuerbis(o));
  const kiste = F("M-3.3 -2.5H3.3V0H-3.3Z", "#8f6d4b") + F("M-3.4 -2.6H3.4V-1.85H-3.4ZM-3.4 -1.62H3.4V-.9H-3.4ZM-3.4 -.68H3.4V0H-3.4Z", "#bd9468") + F("M-3.4 -2.02H3.4V-1.85H-3.4ZM-3.4 -1.06H3.4V-.9H-3.4ZM-3.4 -.16H3.4V0H-3.4Z", "#9c7650") + F("M2.6 -2.6H3.4V0H2.6Z", "#d3ab7c") + F("M-3.4 -2.6H-2.6V0H-3.4Z", "#94704c") + F(kreis(-3, -2.2, .1) + kreis(-3, -1.25, .1) + kreis(3, -2.2, .1) + kreis(3, -1.25, .1), "#6f5238");
  return `<g class="f f-kuerbisse">`
    + k(545.6, 1.85, { b: 2.35, h: 3.05, gesicht: zwinker, stiel: [1, -8] }) + an(549.2, FUSS - 3.6, 1.1, ranke) + k(552.9, 1.28, { b: 1.5, h: 2.1, farbe: "#e39a4a", gesicht: schreck, neig: 4, stiel: [.72, 14, "#a08f5c"] }) + laub(539.4, .9, 8, "#c98a3e", "#a86a2c") + laub(556, .8, -14, "#b9654a", "#8f4836")
    + an(568, FUSS, 1.02, boden(3.9, -.3) + kiste) + k(568, 1.45, { b: 1.95, h: 2.1, farbe: "#d98a48", gesicht: schlaf, stiel: [.72, -22] }, -2.62) + k(576.8, 1.72, haus) + laub(581.3, .85, -6, "#c98a3e", "#a86a2c")
    + k(697.2, 1.3, { b: 1.75, h: 1.75, farbe: "#8b9a72", licht: -1, stiel: [.8, 10, "#a89767"] }) + k(707.6, 1.85, { b: 2.4, h: 2.95, licht: -1, gesicht: grins, stiel: [1.05, 9] }) + an(711.4, FUSS - 2.6, 1, ranke) + k(715.7, 1.2, { b: 1.45, h: 1.65, farbe: "#eee5d3", licht: -1, neig: -5, stiel: [.7, -12, "#a89767"] }) + laub(701.1, .8, 4, "#b9654a", "#8f4836") + laub(718.8, .75, -10, "#c98a3e", "#a86a2c") + `</g>`;
})();
// „animation: “ mit Leerzeichen schreiben: Sonst findet intro-feste.mjs die Keyframes nicht
const KUERBISSE_CSS = `.f-kuerbisse-licht1,.f-kuerbisse-licht2,.f-kuerbisse-licht3{animation: f-kuerbisse-licht 3.1s ease-in-out infinite}.f-kuerbisse-licht2{animation-duration:4.3s;animation-delay:-1.4s}.f-kuerbisse-licht3{animation-duration:3.7s;animation-delay:-2.2s}
@keyframes f-kuerbisse-licht{0%,100%{opacity:.85}17%{opacity:.35}26%{opacity:.75}33%{opacity:.5}58%{opacity:1}71%{opacity:.6}80%{opacity:.9}}
.f-kuerbisse-deckel{transform-box:view-box;transform-origin:-1.1px -2.8px;animation: f-kuerbisse-deckel 9s ease-in-out infinite}
@keyframes f-kuerbisse-deckel{0%,12%,66%,100%{transform:translate(0,0) rotate(0deg)}17%{transform:translate(0,-.1px) rotate(-7deg)}24%{transform:translate(0,0) rotate(-2deg)}32%,57%{transform:translate(-.1px,-.25px) rotate(-34deg)}62%{transform:translate(0,0) rotate(3deg)}}
.f-kuerbisse-maus{animation: f-kuerbisse-maus 9s ease-in-out infinite}
@keyframes f-kuerbisse-maus{0%,28%,60%,100%{transform:translate(0,1.3px)}35%,41%{transform:translate(-.12px,-.1px)}46%,54%{transform:translate(.22px,-.16px)}}`;

// ---- Laternenumzug ---- Alle ziehen auf den Dom zu: links Blick nach rechts, rechts gespiegelt. So kommt das Licht immer von vorn.
// Laternen hängen mit dem Haken bei (0, 0); dahinter liegt ein weicher Schein
const PAPIERLICHT = (x, y, rx, ry = rx, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#f-laternen-licht)"${o < 1 ? ` opacity="${o}"` : ""}/>`;
const LATERNEN = {
  mond: () => F(K("-.1,.45! .75,.62 1.3,1.3 1.3,2.1 .75,2.8 -.15,2.95! .3,2.5 .42,2.05 .22,1.85! .5,1.62! .3,1.45 .28,1"), "#efc452") + F(K("-.1,.45! .75,.62 1.3,1.3 1.3,2.1 .75,2.8 -.15,2.95! .6,2.6 .98,1.9 .86,1.1 .4,.64"), "#d9a53c") + PAPIERLICHT(.7, 1.65, .7, 1) + L("M.5 1.42Q.64 1.52 .78 1.42M.42 2.22Q.58 2.34 .74 2.2", "#8a5f2a", .09),
  sonne: () => F(reihe(12, i => { const w = i * Math.PI / 6, p = (r, v) => `${f(Math.cos(w + v) * r)} ${f(1.75 + Math.sin(w + v) * r)}`, r = i % 2 ? 1.4 : 1.65; return `M${p(.9, -.24)}L${p(r, 0)}L${p(.9, .24)}Z`; }), "#e08a3e") + F(kreis(0, 1.75, 1), "#f2bd55") + PAPIERLICHT(0, 1.75, 1) + F(kreis(-.34, 1.62, .1, .13) + kreis(.34, 1.62, .1, .13), "#7a4a24") + L("M-.4 2.02Q0 2.42 .4 2.02", "#7a4a24", .11) + F(kreis(-.58, 1.98, .14, .1) + kreis(.58, 1.98, .14, .1), "#e5835a", .7),
  igel: () => F("M-1.5 2.55L-1.72 2.1L-1.4 2.05L-1.66 1.6L-1.24 1.6L-1.34 1.12L-.92 1.24L-.86 .76L-.5 1L-.28 .56L-.02 .92L.3 .6L.42 1.02L.84 .84L.8 1.3L1.2 1.3L1 1.8L1.1 2.55Z", "#86603f") + F("M-1.2 2.4L-.9 1.9L-1 2.5ZM-.6 2.3L-.3 1.7L-.4 2.4ZM-.1 1.9L.1 1.3L.14 1.95ZM-.85 1.75L-.6 1.35L-.62 1.85Z", "#b58a5c") + F(K(".6,1.5 1,1.62 1.35,2 1.85,2.28 1.8,2.46 1.3,2.62 .4,2.62 .3,2"), "#f0cf94") + PAPIERLICHT(0, 1.8, 1.1, .8, .5) + F(kreis(1.84, 2.33, .13) + kreis(1.08, 2.04, .1), "#3d3026"),
  // Der Mainzer Dom von Westen: Vierungsturm mit gestufter Haube, zwei schlanke Flankentürme, darunter das Querhaus mit Giebel
  dom: () => F("M-1.62 3.9V2.72L-1.44 2.56V1.62H-.96V2.5H-.72V1.34H.72V2.5H.96V1.62H1.44V2.56L1.62 2.72V3.9Z", "#c96a54") + F("M-1.62 3.9V2.72L-1.44 2.56V1.62H-1.28V3.9ZM-.72 2.5V1.34H-.5V3.9H-.7ZM.96 2.5V1.62H1.08V3.9H.96Z", "#a9503f")
    + F("M-1.54 1.64L-1.2 .9L-.86 1.64ZM.86 1.64L1.2 .9L1.54 1.64ZM-.84 1.4L-.62 1.14V.98Q-.56 .72-.2 .6V.42L0 .1L.2 .42V.6Q.56 .72 .62 .98V1.14L.84 1.4ZM-.72 2.66L0 2.2L.72 2.66Z", "#6d5a6b") + F("M.2 .6Q.56 .72 .62 .98V1.14L.84 1.4H.3L.24 1ZM1.2 .9L1.54 1.64H1.24Z", "#927b88") + F("M-.58 1.1H.58V.98H-.58Z", "#c96a54")
    + F("M-.52 2.1V1.68Q-.38 1.48-.24 1.68V2.1ZM-.14 2.1V1.68Q0 1.48 .14 1.68V2.1ZM.24 2.1V1.68Q.38 1.48 .52 1.68V2.1ZM-1.29 2.1V1.82H-1.11V2.1ZM1.11 2.1V1.82H1.29V2.1ZM-1.38 3.6V3.02Q-1.2 2.78-1.02 3.02V3.6ZM-.82 3.6V3.02Q-.64 2.78-.46 3.02V3.6ZM.46 3.6V3.02Q.64 2.78 .82 3.02V3.6ZM1.02 3.6V3.02Q1.2 2.78 1.38 3.02V3.6ZM-.27 3.9V3.1Q0 2.74 .27 3.1V3.9Z" + kreis(0, 2.5, .13), "#ffe08a") + PAPIERLICHT(0, 2.9, 1.5, 1.2, .55),
  lampion: () => { const c = ["#d6503f", "#efc452", "#5f93b0", "#efc452", "#d6503f"], w = [.62, 1, 1.15, 1.15, 1, .62]; return F("M-.55 .48H.55V.72H-.55ZM-.55 2.98H.55V3.22H-.55Z", "#5d4a3a") + c.map((q, i) => { const y = .72 + i * .452, a = w[i], b = w[i + 1], m = Math.max(a, b) + .1; return F(pfad(`M${-a} ${y}Q0 ${y + .16} ${a} ${y}Q${m} ${y + .22} ${b} ${y + .452}Q0 ${y + .62} ${-b} ${y + .452}Q${-m} ${y + .22} ${-a} ${y}Z`), q); }).join("") + PAPIERLICHT(0, 1.85, .95, 1.1); },
  pilz: () => F(K("-.42,1.9 -.5,2.6 -.6,3 0,3.14 .6,3 .5,2.6 .42,1.9"), "#f4e4c2") + F(K("-1.4,1.95! -1.3,1.1 -.6,.5 0,.4 .6,.5 1.3,1.1 1.4,1.95! .7,2.14 0,2.2 -.7,2.14"), "#cf4438") + PAPIERLICHT(0, 1.7, 1.2, 1.1) + F(kreis(-.75, 1.3, .22, .19) + kreis(.06, .86, .22, .17) + kreis(.82, 1.36, .2) + kreis(.1, 1.6, .24, .21) + kreis(-.4, 1.84, .14, .1), "#fbf3e2"),
  gans: () => F(K("-1.75,1.6! -1.1,1.8 -.4,1.62 .2,1.75 .5,1.3 .46,.8 .62,.46 .98,.36 1.24,.62 1.2,.9 .98,1.06 1.06,1.6 .92,2.3 .4,2.76 -.4,2.8 -1.1,2.5"), "#f8f2e6") + F(K("-1.2,2 -.5,1.84 .2,2.02 .1,2.34 -.5,2.5"), "#d9d2cf") + PAPIERLICHT(-.1, 2.2, .95, .6) + F("M1.2 .58L1.72 .84L1.16 .94Z", "#df8836") + F(kreis(.96, .66, .09), TINTE) + F("M-.2 2.78V3.16H.1L0 2.78ZM.2 2.78V3.16H.5L.38 2.78Z", "#df8836"),
  fisch: () => F("M-1 1.8L-1.9 1.1Q-1.6 1.8-1.9 2.5Z", "#4d8790") + F("M-.5 1.1Q.1 .4 .7 1.1ZM-.1 2.5L.5 2.9L.5 2.4Z", "#4d8790") + F(K("-1.2,1.8 -.5,1.12 .4,.96 1.2,1.32 1.65,1.84 1.2,2.32 .4,2.62 -.5,2.46"), "#74b3b4") + L("M-.55 1.35Q-.3 1.8-.55 2.24M-.1 1.18Q.16 1.8-.1 2.4M.36 1.16Q.6 1.8 .36 2.42", "#4d8790", .12) + PAPIERLICHT(0, 1.8, 1.1, .75) + F(kreis(1.02, 1.62, .2), "#fbf3e2") + F(kreis(1.06, 1.63, .1), TINTE),
  stern: () => { const p = (i, r) => { const w = -Math.PI / 2 + i * Math.PI / 5; return `${f(Math.cos(w) * r)} ${f(1.8 + Math.sin(w) * r)}`; }; return F("M" + Array.from({ length: 10 }, (_, i) => p(i, i % 2 ? .62 : 1.45)).join("L") + "Z", "#efc452") + F(reihe(5, i => `M0 1.8L${p(2 * i, 1.45)}L${p(2 * i + 1, .62)}Z`), "#d9a03c") + PAPIERLICHT(0, 1.8, .9); },
  // selbst gebastelt: aus der Zeitung gefaltet, mit der halben Sonne
  blatt: () => F("M-.95 .6H.95L1.1 2.95H-1.1Z", "#f8f1e0") + F("M-.95 .6H-.45L-.55 2.95H-1.1Z", "#ddd3c6") + F("M-.3 .82H.84V1.06H-.3Z", "#3d3934") + F("M-.28 2A.55 .55 0 0 1 .82 2Z", "#c8102e") + F("M-.32 2.2H.9V2.3H-.32ZM-.34 2.44H.92V2.54H-.34ZM-.36 2.68H.6V2.78H-.36ZM-.86 .95H-.56V1.05H-.86ZM-.9 1.3H-.58V1.4H-.9ZM-.92 1.65H-.6V1.75H-.92ZM-.94 2H-.62V2.1H-.94Z", "#a79d92") + PAPIERLICHT(.2, 1.8, .9, 1.1),
};
const LATERNE = (x, y, art, i, g = 1) => `<g transform="translate(${x} ${y})${g === 1 ? "" : ` scale(${g})`}"><g class="f-laternen-schwing" style="animation-delay:${f(-i * .73)}s"><circle class="f-laternen-schein" cx="0" cy="1.8" r="3" fill="url(#f-laternen-hof)" style="animation-delay:${f(-i * 1.1)}s"/>${L("M0 0V.6", "#6b5a48", .09)}${LATERNEN[art]()}</g></g>`;
// Kind im Anorak, 4,6 hoch, Blick nach rechts: Stiefel, Hose, Jacke, Schal, großer Kopf. Leib und Arm stehen nur einmal im Bild (use), jedes Kind
// bringt seine Farben als Variablen mit: j Jacke, h Hose, b Stiefel, c Schal, a Haut – jeweils Grund, 2 Schatten, 3 fern oder Licht
const abk = (c, o, l) => [c, imSchatten(c, o), l === undefined ? imSchatten(c, .26) : misch(c, "#fff0dc", l)];
const V = (d, v, strich) => `<path style="${strich ? `fill:none;stroke-width:${strich};stroke` : "fill"}:var(--${v})" d="${d}"/>`;
// Arm aus dem Baustein, seine gerechneten Töne durch Variablen ersetzt
const ARM = o => { const J = "#8899aa", A = "#e8c9a8", zu = { [misch(J, "#fff3e2", .07)]: "j", [imSchatten(J, .17)]: "j2", [imSchatten(J, .25)]: "j3", [A]: "a" }; return armbild({ mantel: J, haut: A, lang: .62, ...o }).replace(/fill="(#\w+)"/g, (_, c) => `style="fill:var(--${zu[c] || "a2"})"`); };
const LEIB = V(K("-.62,-1.1! 0,-1.1! -.04,-.3! -.56,-.3!"), "h2") + V(K("-.66,-.52! -.02,-.52! .02,-.2 .2,-.12 .2,0! -.66,0!"), "b2") + V(K("0,-1.1! .62,-1.1! .6,-.3! .08,-.3!"), "h") + V(K(".02,-.56! .64,-.56! .66,-.22 .9,-.13 .92,0! .02,0!"), "b") + V("M.02-.56H.64V-.42H.02Z", "b3")
  + V(K("-.5,-2.68 -.8,-2.1 -.92,-1.4 -.86,-.92! 0,-.8 .84,-.92! .84,-1.5 .72,-2.2 .5,-2.68 0,-2.8"), "j") + V(K("-.5,-2.68 -.8,-2.1 -.92,-1.4 -.86,-.92! -.3,-.83! -.42,-1.5 -.36,-2.2"), "j2") + V(K(".5,-2.5 .72,-2.1 .83,-1.5 .84,-.92! .58,-.87! .6,-1.6"), "j4") + V("M.3-2.55Q.38-1.7 .34-.86M-.88-1.5Q-.3-1.36 .2-1.4", "j3", .07);
const SCHAL = V(K("-.56,-2.82 0,-2.64 .5,-2.78 .62,-2.56 .1,-2.34 -.5,-2.46"), "c") + V(K("-.56,-2.82 -.2,-2.7 -.18,-2.38 -.5,-2.46|-.44,-2.56! -.1,-2.46! -.2,-1.7! -.58,-1.76!"), "c2") + ARM({ von: [.08, -2.25], bis: [1.12, -2.35] });
const kind = ({ jacke, hose = "#4b5261", stiefel = "#8a5f4a", muetze = "#d6503f", kopf = "muetze", haar = "#5a4232", haut = HAUT[0], schal = "#efc452", tx = 2.35, ty = -5.5, art, i, singt, hinten = [-.5, -1.3], haelt = "", brille, lg = 1 }) => { const ux = 1.12 - (tx - 1.12) * .26, uy = -2.35 - (ty + 2.35) * .26, farbe = { j: abk(jacke, .17), h: abk(hose, .24).slice(0, 2), b: abk(stiefel, .24, .3), c: abk(schal, .17).slice(0, 2), a: abk(haut, .14).slice(0, 2) };
  const stil = Object.entries(farbe).flatMap(([k, v]) => v.map((c, n) => `--${k}${n ? n + 1 : ""}:${c}`)).join(";") + `;--j4:${misch(jacke, "#fff0dc", .22)}`;
  return `<g style="${stil}">${boden(1.15, .05, .17)}${haelt}${hinten[0] === -.5 ? `<use href="#f-laternen-fern"/>` : ARM({ von: [-.3, -2.3], bis: hinten, fern: true, lang: .6 })}<use href="#f-laternen-leib"/>${L(`M${f(ux)} ${f(uy)}L${tx} ${ty}`, "#8a6a4a", .15)}`
    + an(.02, -3.38, 1.2, kopfbild({ kopf, hut: muetze, haar, haut, brille, band: schal }) + (singt ? F(kreis(.55, .37, .09, .13), "#7d3a38") : "")) + `<use href="#f-laternen-schal"/>${LATERNE(tx, ty, art, i, lg)}</g>`; };
const LATERNENUMZUG = (() => {
  let n = 0; const wer = (x, g, o, wieg = n % 3 + 1) => { const i = n++; return an(x, FUSS, g, `<g class="f-laternen-wieg${wieg}">${kind({ ...o, i })}</g>`); };
  const brezel = an(-1.3, -1.12, .56, L(pfad("M0 .5C-1.1 .5-1.3-.7-.5-.7C.1-.7 .5 .1 .8 .7M0 .5C1.1 .5 1.3-.7 .5-.7C-.1-.7-.5 .1-.8 .7"), "#b0713a", .34) + L(pfad("M-.95-.1C-.95-.6-.6-.66-.4-.6M.5-.62C.8-.6 .95-.4 .94-.1"), "#d79a58", .12));
  // Der Vater trägt die Kleinste auf den Schultern, und die trägt den Stern
  const vater = figur({ mantel: "#5d6f7e", hose: "#4a4a55", haar: "#4a3a2e", bart: "kurz", armV: [.52, -3.15], armH: [.1, -3.1] });
  const kleine = F(K("-.3,-5.2! .5,-5.2! .78,-4.4 .74,-3.6! .4,-3.55! .3,-4.3"), "#7b6a93") + F(K(".36,-3.75! .78,-3.75! .8,-3.45 1.06,-3.35 1.06,-3.2! .38,-3.2!"), "#c9a25a")
    + F(K("-.5,-6.7 -.72,-6 -.7,-5.1! 0,-4.95 .56,-5.1! .56,-5.9 .42,-6.7 0,-6.82"), "#d98a9a") + F(K("-.5,-6.7 -.72,-6 -.7,-5.1! -.26,-4.98! -.34,-5.9"), imSchatten("#d98a9a", .17)) + L("M.75-5.5L2.05-8.9", "#8a6a4a", .14) + an(0, -7.28, 1.02, kopfbild({ kopf: "muetze", hut: "#f2ead9", haar: "#8a5f3a", haut: HAUT[2] })) + F(K("-.5,-6.8 0,-6.62 .46,-6.76 .54,-6.54 .06,-6.34 -.46,-6.46"), "#7b9fb5") + armbild({ von: [.05, -6.25], bis: [.95, -6.05], mantel: "#d98a9a", haut: HAUT[2], lang: .52 });
  return `<g class="f f-laternen"><defs><radialGradient id="f-laternen-hof"><stop offset="0" stop-color="#ffe08a" stop-opacity=".75"/><stop offset=".45" stop-color="#ffdc8c" stop-opacity=".3"/><stop offset="1" stop-color="#ffdc8c" stop-opacity="0"/></radialGradient><radialGradient id="f-laternen-licht"><stop offset="0" stop-color="#fffbe0" stop-opacity=".9"/><stop offset="1" stop-color="#fff0b0" stop-opacity="0"/></radialGradient><g id="f-laternen-leib">${LEIB}</g><g id="f-laternen-schal">${SCHAL}</g><g id="f-laternen-fern">${ARM({ von: [-.3, -2.3], bis: [-.5, -1.3], fern: true, lang: .56 })}</g></defs>`
    // links, von hinten nach vorn
    + `<g class="f-laternen-igel">${an(535.6, FUSS, 1.05, igel({ gehen: false }))}</g>`
    + wer(540.5, 1.3, { jacke: "#6f8f7c", muetze: "#e0a542", schal: "#c9604e", art: "igel", singt: 1, tx: 2.85, ty: -5.7 })
    + wer(550.6, 1.46, { jacke: "#b36a58", muetze: "#4f6f8c", kopf: "zopf", haar: "#8a4f2e", schal: "#ece0c6", hose: "#5a5266", art: "mond", ty: -6 })
    + wer(559.2, 1.22, { jacke: "#6c86ab", muetze: "#c9604e", schal: "#e0b04c", haut: HAUT[3], haar: "#2f2724", art: "lampion", ty: -5.3, singt: 1 })
    + wer(569.6, 1.5, { jacke: "#d2a24a", hose: "#4d5a6b", muetze: "#5b7f72", schal: "#5b7f72", stiefel: "#4f6a86", art: "dom", tx: 2.85, ty: -6.95, lg: 1.15 })
    + wer(581.6, 1.28, { jacke: "#8b7aa0", muetze: "#e6c9a0", schal: "#d98a72", art: "pilz", ty: -5.4, hinten: [-1.2, -1.66], haelt: brezel })
    // rechts, gespiegelt
    + wer(700.6, -1.36, { jacke: "#5f8f93", muetze: "#d6503f", schal: "#f0e3c8", art: "sonne", ty: -5.7, singt: 1 })
    + wer(709.8, -1.24, { jacke: "#c98a4a", kopf: "zopf", haar: "#3a2c26", haut: HAUT[1], schal: "#6f8fb0", art: "fisch", tx: 3, ty: -5.5 })
    + an(721.6, FUSS, -1.3, `<g class="f-laternen-wieg2">${vater}${kleine}${LATERNE(2.05, -8.9, "stern", 7)}</g>`)
    + wer(734, -1.42, { jacke: "#7c8f6a", muetze: "#8a5f78", schal: "#8a5f78", art: "blatt", ty: -5.9, brille: 1 })
    + wer(742.9, -1.24, { jacke: "#b8697a", hose: "#55606e", muetze: "#f0e3c8", schal: "#6c86ab", haut: HAUT[3], haar: "#2f2724", art: "gans", tx: 2.95, ty: -5.7, singt: 1 }) + `</g>`;
})();
const LATERNEN_CSS = `.f-laternen-schwing{transform-box:view-box;transform-origin:0 0;animation: f-laternen-schwing 3.4s ease-in-out infinite}
@keyframes f-laternen-schwing{0%,100%{transform:rotate(-4deg)}28%{transform:rotate(5deg)}52%{transform:rotate(-2.5deg)}74%{transform:rotate(3deg)}}
.f-laternen-schein{animation: f-laternen-schein 4.2s ease-in-out infinite}
@keyframes f-laternen-schein{0%,100%{opacity:.85}22%{opacity:.6}31%{opacity:.8}60%{opacity:1}72%{opacity:.7}}
.f-laternen-wieg1,.f-laternen-wieg2,.f-laternen-wieg3{transform-box:view-box;transform-origin:0 0;animation: f-laternen-wieg 4.6s ease-in-out infinite}.f-laternen-wieg2{animation-duration:5.4s;animation-delay:-2s}.f-laternen-wieg3{animation-duration:5s;animation-delay:-3.4s}
@keyframes f-laternen-wieg{0%,100%{transform:rotate(-1.3deg)}50%{transform:rotate(1.5deg)}}
.f-laternen-igel{animation: f-laternen-igel 12s ease-in-out infinite}
@keyframes f-laternen-igel{0%,8%{transform:translate(-3.4px,0)}13%{transform:translate(-2.6px,-.1px)}18%{transform:translate(-1.8px,0)}23%{transform:translate(-.9px,-.1px)}28%,86%{transform:translate(0,0)}100%{transform:translate(-3.4px,0)}}`;

// ---- Ostern ---- Ei um (0, 0), 3,8 hoch; licht = 1: von rechts
const EI = "M0-1.95C1-1.95 1.48-.6 1.48 .35C1.48 1.3 .82 1.9 0 1.9C-.82 1.9-1.48 1.3-1.48 .35C-1.48-.6-1-1.95 0-1.95Z";
const band = (y, h, w = .34) => `M-1.6 ${f(y)}Q0 ${f(y + 2 * w)} 1.6 ${f(y)}V${f(y + h)}Q0 ${f(y + h + 2 * w)}-1.6 ${f(y + h)}Z`;
const tupf = (y, n, r, v = 0) => reihe(n, i => { const w = (i + .5 + v) / n * Math.PI - Math.PI / 2, x = Math.sin(w) * 1.38; return Math.cos(w) < .18 ? "" : kreis(x, y + .34 * (1 - (x / 1.6) ** 2), r * Math.max(.45, Math.cos(w)), r); });
const zacken = (y, h, n = 7) => "M" + Array.from({ length: n * 2 + 1 }, (_, i) => { const x = -1.6 + 3.2 * i / (2 * n); return `${f(x)} ${f(y + (i % 2 ? h : 0) + .34 * (1 - (x / 1.6) ** 2))}`; }).join("L");
const bluemchen = (x, y, r) => reihe(5, i => kreis(x + Math.cos(i * 1.257 - 1.57) * r * .62, y + Math.sin(i * 1.257 - 1.57) * r * .62, r * .46));
// Das Mainzer Rad: sechs Speichen, weiß auf Rot
const RAD = reihe(6, i => { const w = i * Math.PI / 3 + Math.PI / 6, c = Math.cos(w), s = Math.sin(w), p = (r, q) => `${f(c * r - s * q)} ${f(.15 + s * r + c * q)}`; return `M${p(0, -.1)}L${p(.9, -.14)}L${p(.9, .14)}L${p(0, .1)}Z`; });
const EIER = {
  rad: ["#c8303c", L(kreis(0, .15, .92), "#fbf6ea", .26) + F(RAD + kreis(0, .15, .24), "#fbf6ea")],
  ringel: ["#e9c667", F(band(-1.15, .3) + band(.55, .3), "#fbf6ea") + F(band(-.5, .62), "#6f9db5") + F(tupf(-.19, 6, .15), "#fbf6ea")],
  zacken: ["#8cb58a", L(zacken(-.85, .36), "#fbf6ea", .2) + L(zacken(.3, .36), "#fbf6ea", .2) + F(band(-.24, .24), "#4f7f62")],
  tupfen: ["#c98aa4", F(tupf(-1.15, 4, .2) + tupf(-.45, 5, .22, .5) + tupf(.3, 5, .23) + tupf(1.02, 4, .2, .5), "#fbf0ea")],
  blumen: ["#7ba3c4", F(bluemchen(-.5, -.5, .46) + bluemchen(.62, .2, .46) + bluemchen(-.46, .98, .42) + bluemchen(.34, -1.2, .32), "#fbf6ea") + F(kreis(-.5, -.5, .15) + kreis(.62, .2, .15) + kreis(-.46, .98, .14) + kreis(.34, -1.2, .1), "#edc04c")],
  // Mit Blatt und Zwiebelschale gefärbt: Das Blatt bleibt hell
  natur: ["#b3694a", F(K("0,-1.3! .2,-.9 .62,-.75! .4,-.45 .8,-.05! .36,.02 .6,.5! .14,.42 .08,1.3! -.08,1.3! -.14,.42 -.6,.5! -.36,.02 -.8,-.05! -.4,-.45 -.62,-.75! -.2,-.9"), "#e6bd92") + L("M0-.9V.9M0 .1L.4-.2M0 .1L-.4-.2M0-.4L.28-.62M0-.4L-.28-.62", "#b3694a", .07)],
  halb: ["#f6eedd", F(band(-1.2, .34), "#4f84b4") + L(zacken(-.45, .36).split("L").slice(0, 9).join("L"), "#4f84b4", .2) + F(kreis(.34, .62, .14, .2), "#4f84b4")],
  fastnacht: ["#fbf6ea", F(band(-2.4, .98), "#4f84b4") + F(band(-.5, .8), "#cf3f4a") + F(band(.3, 1.9), "#e9bd4e")],
  karo: ["#e59a62", F(band(-1.1, .28) + band(-.2, .3) + band(.7, .28), "#fbf0dc", .75) + F("M-.86-2Q-1.1 0-.8 2H-.5Q-.72 0-.5-2ZM-.14-2V2H.14V-2ZM.86-2Q1.1 0 .8 2H.5Q.72 0 .5-2Z", "#fbf0dc", .75)],
};
// Jedes Muster steht einmal in den defs, aufgestellt wird mit use; gespiegelt kommt das Licht von links
const ei = art => { const [c, m] = EIER[art]; return `<g id="f-ostern-ei-${art}">` + F(EI, c) + `<g clip-path="url(#f-ostern-ei)">${m}${F(pfad("M-1.6-2H-.5C-1-1 -1.1 .4-.5 1.2C-.1 1.66 .7 1.6 1.3 1.1L1.4 2.1H-1.6Z"), "#3a2a50", .15)}</g>` + F(pfad("M.45-1.5C.85-1.2 1.08-.7 1.14-.2C.9-.7 .66-1.1 .45-1.5Z"), "#fff", .5) + "</g>"; };
const OSTERN = (() => {
  const r = zufall(77), G = ["#6f9c5c", "#8db873", "#a9cc8c"], halm = [[], [], []];
  // Grasbüschel: schmale, gebogene Halme als Flächen
  const gras = (x, n, h) => { for (let i = 0; i < n; i++) { const q = (i + .5) / n * 2 - 1, bx = x + q * n * .17, hh = h * (1 - q * q * .45) * (.75 + r() * .4), t = bx + q * hh * .45 + (r() - .5) * .5; halm[Math.floor(r() * 3)].push(pfad(`M${f(bx - .13)} ${FUSS}Q${f(bx - .1)} ${f(FUSS - hh * .6)} ${f(t)} ${f(FUSS - hh)}Q${f(bx + .22)} ${f(FUSS - hh * .5)} ${f(bx + .13)} ${FUSS}Z`)); } return ""; };
  const wiese = () => halm.map((d, i) => { const t = d.length ? F(d.join(""), G[i]) : ""; halm[i] = []; return t; }).join("");
  const stell = (x, g, art, w = 0, licht = x < 640 ? 1 : -1, tief = 0) => an(x, FUSS, 1, boden(f(1.5 * g), -licht * .3, .2)) + an(x, FUSS - (Math.abs(w) > 50 ? 1.45 : 1.84 - Math.abs(w) * .004) * g + tief, licht * g, `<use href="#f-ostern-ei-${art}"/>`, w);
  // Osterglocken und Tulpen
  const GLOCKE = (s => L(pfad("M0 0C0-1.4 .1-2.4 .05-3.5C.1-3.9 .4-4 .62-3.9", s), "#6f9c5c", .18) + F(pfad("M-.1 0C-.5-1-.7-2-.6-2.9C-.3-2 0-1 .1 0ZM.1 0C.3-.9 .8-1.7 1-2.3C.9-1.4 .5-.6 .3 0Z", s), "#7fa968") + F(K([0, 1, 2, 3, 4, 5].map(i => { const w = i * 1.047 + .3, p = (q, v) => `${f(s * .72 + Math.cos(w + v) * q)},${f(-3.9 + Math.sin(w + v) * q)}`; return `${s * .72},-3.9! ${p(.56, -.42)} ${p(.98, 0)}! ${p(.56, .42)}`; }).join("|")), "#f0d15e") + F(pfad("M.56-4.14L1.14-4.32Q1.3-3.9 1.18-3.5L.6-3.64Q.44-3.9 .56-4.14Z", s), "#e29a38") + F(pfad("M1.14-4.32Q1.3-3.9 1.18-3.5Q.94-3.9 1.14-4.32Z", s), "#b9702a"))(1), glocke = s => `<use href="#f-ostern-glocke"${s < 0 ? ` transform="scale(-1 1)"` : ""}/>`;
  const STAENGEL =  L(pfad("M0 0C.1-1.2-.1-2 0-2.9"), "#6f9c5c", .18) + F(pfad("M0 0C-.6-.6-.9-1.5-.8-2.3C-.3-1.7 0-.9 .1 0ZM0 0C.5-.5 .8-1.1 .9-1.8C1-1 .6-.3 .2 0Z"), "#86b072"), tulpe = (c, s = 1) => `<use href="#f-ostern-stiel"${s < 0 ? ` transform="scale(-1 1)"` : ""}/>` + F(K("-.55,-3.2 -.5,-4.1! -.2,-3.75! 0,-4.3! .2,-3.75! .5,-4.1! .55,-3.2 .3,-2.8 -.3,-2.8"), c) + F(K("-.55,-3.2 -.5,-4.1! -.2,-3.5 -.06,-2.82! -.3,-2.8"), imSchatten(c, .17));
  // Der Hase von vorn: Er versteckt sich hinter dem Busch, nur die Ohren verraten ihn
  const fell = "#b08c68", dunkel = imSchatten(fell, .18), hellf = misch(fell, "#fff0dc", .34), creme = "#f1e4d0";
  const ohr = (form, innen) => F(K(form), fell) + F(K(innen), "#dcae9e");
  const hase = `<g class="f-ostern-ohr1">${ohr("-.9,-6.4 -1.55,-7.9 -1.6,-9.5 -1.1,-10.3 -.55,-9.4 -.2,-7.8 -.15,-6.5", "-.8,-6.7 -1.28,-8 -1.3,-9.3 -1.08,-9.7 -.76,-9.1 -.5,-7.8 -.46,-6.7")}</g><g class="f-ostern-ohr2">${ohr(".15,-6.5 .3,-8 .9,-9.3 1.5,-9.6! 2.4,-9.1! 2.7,-8.2 2.2,-8.2 1.7,-8.4! 1.2,-7.4 .9,-6.3", ".45,-6.7 .6,-7.9 1.1,-8.9 1.4,-8.9 1.34,-8.3 .9,-7.4 .72,-6.6")}${F(K("1.1,-9.42 1.5,-9.6! 2.4,-9.1! 2.7,-8.2 2.2,-8.2 1.7,-8.4! 1.6,-9"), dunkel)}</g>`
    + F(K("-1.5,-2 -1.3,-3.6 -.7,-4.4 .7,-4.4 1.3,-3.6 1.5,-2 1.4,0! -1.4,0!"), fell) + F(K("-.7,-3.9 0,-4.2 .7,-3.9 .8,-2 .6,0! -.6,0! -.8,-2"), creme)
    + F(K("-1.5,-5 -1.3,-6.1 -.6,-6.8 0,-6.9 .6,-6.8 1.3,-6.1 1.5,-5 1.15,-4.2 .5,-3.85 -.5,-3.85 -1.15,-4.2"), fell) + F(K(".62,-6.79! 1.3,-6.1 1.5,-5 1.15,-4.2 .5,-3.85! .96,-4.5 1.14,-5.3 .98,-6.2"), dunkel) + F(K("-1.4,-5.1 -1.22,-6 -.6,-6.66 -.1,-6.75 -.75,-6.1 -1.05,-5.2"), hellf)
    + F(K("-.86,-4.5 -.5,-5 0,-5.1 .5,-5 .86,-4.5 .6,-3.95 0,-3.78 -.6,-3.95"), creme) + F(kreis(-.72, -5.5, .21, .26) + kreis(.72, -5.5, .21, .26), "#33291f") + F(kreis(-.78, -5.6, .07) + kreis(.66, -5.6, .07), "#fff") + F(K("-.24,-5.02 0,-5.1 .24,-5.02 .1,-4.8 0,-4.72 -.1,-4.8"), "#b9736a") + L("M0-4.72V-4.52Q-.16-4.34-.36-4.42M0-4.52Q.16-4.34 .36-4.42", "#8a6450", .08) + F("M-.14-4.44H.14V-4.14H-.14Z", "#fdfaf2");
  const pfote = s => F(pfad("M.95-4.3C.8-3.9 .9-3 1.3-2.8H2.3C2.5-3.2 2.5-4 2.2-4.25C1.9-4.5 1.2-4.6 .95-4.3Z", s), s > 0 ? dunkel : fell) + L(pfad("M1.42-4.36V-4.04M1.84-4.34V-4.02", s), imSchatten(fell, .32), .08);
  const pinsel = L("M1.5-3.2L2.55-6.1", "#c99f6c", .2) + F("M2.38-6.06L2.72-5.94L2.98-6.7L2.64-6.82Z", "#a9a39c") + F(K("2.64,-6.82! 2.98,-6.7! 3.12,-7.2 3.02,-7.7! 2.68,-7.3"), "#4f84b4");
  // Busch aus Laubbüscheln mit gezacktem Rand, in denselben Tönen wie die Büsche am Ufer
  const laub = ([x, y, a, b], n, v) => { let d = ""; for (let i = 0; i < n; i++) { const w = (i + v) / n * 2 * Math.PI, w2 = w + .55 * 2 * Math.PI / n, w3 = w + 2 * Math.PI / n, q = (u, k) => `${f(x + Math.cos(u) * a * k)} ${f(y + Math.sin(u) * b * k)}`; d += `${i ? "" : `M${q(w, .86)}`}Q${q(w + .12, 1.06)} ${q(w2, 1.1)}Q${q(w2 + .1, .94)} ${q(w3, .86)}`; } return pfad(d + "Z"); };
  // Ein Ballen, im Busch mehrmals verwendet: erst alle Schattenränder, dann Ballen für Ballen das Laub im Licht
  const BALLEN = `<path id="f-ostern-laub1" fill="#75967f" d="${laub([0, 0, 1.5, 1.2], 13, 0)}"/><g id="f-ostern-laub2">${F(laub([-.1, -.12, 1.28, .98], 12, .4), "#8bac8d") + F(laub([-.3, -.3, .86, .6], 9, .5) + laub([.66, .1, .34, .24], 6, .2), "#a6c49c") + F(laub([-.46, -.44, .42, .26], 7, .7), "#c3d8ab")}</g>`;
  const ballen = [[-4.3, -1.45, 1.5, 1.15], [4.4, -1.4, 1.4, 1.1], [-2.7, -2.4, 1.6, 1.25], [2.8, -2.4, 1.6, 1.25], [-.9, -3, 1.5, 1.2], [1.1, -2.9, 1.5, 1.2], [-3.5, -1, 1.5, .9], [3.5, -.95, 1.5, .85], [-1.3, -1.6, 1.7, 1.1], [1.4, -1.5, 1.7, 1.1], [-1.9, -.75, 1.4, .65], [1.9, -.7, 1.4, .6], [0, -.8, 1.4, .7]];
  const setz = (k, [x, y, a, b], i) => `<use href="#f-ostern-laub${k}" transform="translate(${x} ${y}) scale(${f(a / 1.5 * (k === 1 && i % 2 ? -1 : 1))} ${f(b / 1.2)})"/>`;
  const busch = ballen.map((q, i) => setz(1, q, i)).join("") + F("M-5.2 0Q-5.5-.7-5-1.2H5Q5.5-.7 5.2 0Z", "#75967f") + ballen.map((q, i) => setz(2, q, i)).join("")
    + F(reihe(16, i => { const x = -4.9 + r() * 9.6, y = -.3 - r() * 3 * (1 - (x / 6.2) ** 2), w = r() * 3.14, c = Math.cos(w) * .26, s = Math.sin(w) * .26; return pfad(`M${f(x - c)} ${f(y - s)}Q${f(x - s * .7)} ${f(y + c * .7)} ${f(x + c)} ${f(y + s)}Q${f(x + s * .7)} ${f(y - c * .7)} ${f(x - c)} ${f(y - s)}Z`); }), "#e0eac0");
  // Farbtöpfe neben dem Ei, das noch nicht fertig ist
  const topf = (x, c) => an(x, FUSS, 1.2, F("M-.72-1.3H.72L.64 0H-.64Z", "#dcd8d0") + F("M.2-1.3H.72L.64 0H.24Z", "#b9b5b2") + F(kreis(0, -1.3, .72, .2), "#efece5") + F(kreis(0, -1.27, .6, .14), c) + F("M-.5-1.22Q-.4-.9-.36-.72Q-.28-.56-.2-.74Q-.2-1-.06-1.16Z", c));
  let t = `<g class="f f-ostern"><clipPath id="f-ostern-ei"><path d="${EI}"/></clipPath><clipPath id="f-ostern-oben"><path d="M-9-16H9V-1.5H-9Z"/></clipPath><defs>${BALLEN}<g id="f-ostern-glocke">${GLOCKE}</g><g id="f-ostern-stiel">${STAENGEL}</g>${Object.keys(EIER).map(ei).join("")}</defs>`;
  // links: Gruppen statt Perlenschnur
  gras(531.6, 9, 2.6); gras(546.4, 11, 2.8); gras(569, 8, 2.4); gras(585, 11, 2.9); t += wiese();
  t += an(528.4, FUSS, 1.05, glocke(1)) + an(534.6, FUSS, .95, tulpe("#d9646a")) + stell(531.6, 1, "tupfen", -7)
    + an(548.6, FUSS, 1.12, glocke(-1)) + stell(543.4, 1.06, "ringel", 6) + stell(547.2, .98, "rad", -5) + stell(567.8, .95, "zacken", 74) + an(571.4, FUSS, 1, tulpe("#edc04c"))
    + an(580.6, FUSS, 1, tulpe("#d9646a", -1)) + stell(583.4, 1.04, "blumen", -8) + stell(587.4, .96, "karo", 10) + an(590.2, FUSS, .95, glocke(-1));
  gras(529.8, 5, 1.2); gras(545.4, 6, 1.3); gras(550, 4, 1); gras(565.4, 5, 1); gras(585.4, 6, 1.2); t += wiese();
  // rechts: der Maler hinter seinem Busch
  gras(692, 8, 2.4); gras(730.8, 9, 2.6); gras(742, 9, 2.6); gras(754.6, 7, 2.4); t += wiese();
  t += stell(691.4, 1, "natur", -6) + an(694.6, FUSS, 1, tulpe("#edc04c")) + an(708.4, FUSS, 1.42, `<g clip-path="url(#f-ostern-oben)"><g class="f-ostern-hase"><g transform="translate(0 -.55)">${pinsel}${hase}${pfote(1)}${pfote(-1)}${F(K("-1.1,-4.95 -.8,-5.02 -.62,-4.8 -.86,-4.62 -1.1,-4.7"), "#4f84b4")}</g></g></g>` + busch) + stell(719.6, 1, "halb", 5) + topf(722.3, "#4f84b4") + topf(724.3, "#d9646a")
    + an(728, FUSS, 1.05, glocke(-1)) + stell(731, 1.04, "fastnacht", 5) + an(733.8, FUSS, 1, tulpe("#d9646a")) + stell(740.4, 1, "ringel", -80) + stell(744, 1, "tupfen", 7) + an(746.8, FUSS, 1.08, glocke(-1)) + stell(754.6, 1, "zacken", -6);
  gras(693.2, 5, 1.1); gras(701.6, 5, 1.1); gras(706.4, 6, 1.3); gras(713.6, 5, 1); gras(717.2, 5, 1.2); gras(729.6, 5, 1.1); gras(742.4, 6, 1.1); gras(753, 4, 1); t += wiese();
  return t + `</g>`;
})();
const OSTERN_CSS = `.f-ostern-hase{animation: f-ostern-hase 11s ease-in-out infinite}
@keyframes f-ostern-hase{0%,58%,100%{transform:translate(0,0)}63%,76%{transform:translate(0,4px)}84%,90%{transform:translate(0,2.1px)}}
.f-ostern-ohr1,.f-ostern-ohr2{transform-box:view-box;transform-origin:-.5px -6.4px;animation: f-ostern-ohr 5.5s ease-in-out infinite}.f-ostern-ohr2{transform-origin:.5px -6.4px;animation-delay:-3.1s}
@keyframes f-ostern-ohr{0%,40%,58%,100%{transform:rotate(0deg)}44%{transform:rotate(-7deg)}48%{transform:rotate(4deg)}52%{transform:rotate(-4deg)}}`;

// ---- Schneemann ---- steht rechts vom Dom, Licht von links
const SCHNEEMANN = (() => {
  const W = "#fbfaf7", S1 = "#dfe5ec", S2 = "#c3cedb", KOHLE = "#33302f";
  // Schneekugel; die Schattensicheln liegen in ihrer Form beschnitten
  const kugel = (nr, form, schatten, tief) => F(K(form), W) + `<clipPath id="f-schneemann-k${nr}"><path d="${K(form)}"/></clipPath><g clip-path="url(#f-schneemann-k${nr})">${F(K(schatten), S1)}${F(K(tief), S2)}</g>`;
  const ast = (d, dunkel) => F(K(d), "#7d6752") + F(K(dunkel), "#5f4d3e");
  const schal = (d, streifen) => F(d, "#c8102e") + F(streifen, "#fbf6ea");
  return `<g class="f f-schneemann" transform="translate(708 ${FUSS}) scale(1.5)"><ellipse cx=".7" cy="-.05" rx="3.9" ry=".22" fill="#6b7f95" opacity=".3"/>`
    // Besen
    + L("M-4.5-.4L-3.5-9.2", "#9a7650", .24) + F("M-3.9-8.7L-4.3-9.9L-4.56-11.2L-4.2-11L-4.1-11.5L-3.8-11.16L-3.56-11.66L-3.3-11.2L-2.96-11.5L-2.84-11.02L-2.44-11.1L-2.6-9.8L-3.1-8.6Z", "#b98f52") + F("M-3.9-8.7L-4.3-9.9L-4.56-11.2L-4.2-11L-4.1-11.5L-3.86-10L-3.6-8.7ZM-3.56-11.66L-3.4-10.2L-3.44-8.7L-3.62-10.1Z", "#d6b273") + F("M-2.96-11.5L-3.02-10L-3.2-8.7L-3.3-10ZM-2.44-11.1L-2.6-9.8L-3.1-8.6L-2.84-10Z", "#93703f") + F("M-4.06-9.2L-2.84-9.05L-2.9-8.8L-4-8.93ZM-3.96-8.76L-2.94-8.63L-3-8.4L-3.86-8.5Z", "#8a5a48")
    // hinterer Ast mit der Möwe
    + ast("1.2,-5.86! 2.5,-6.1 3.4,-6.62 4,-6.8! 4.95,-6.84! 4.95,-6.72! 4.1,-6.58! 3.66,-6.36! 4.3,-6.1! 4.24,-6! 3.36,-6.22! 2.5,-5.74 1.2,-5.5!", "1.2,-5.62! 2.5,-5.86 3.36,-6.32! 4.26,-6.04! 4.24,-6! 3.36,-6.22! 2.5,-5.74 1.2,-5.5!")
    + kugel(1, "-2.65,-2.15 -2.25,-3.5 -1.15,-4.35 .95,-4.35 2.2,-3.5 2.65,-2.15 2.3,-.8 1.4,0! -1.4,0! -2.3,-.8", "2,-3.8! 3.2,-3.4! 3.2,.3! -2.4,.3! -2,-.35! -.2,-.6 1.3,-1.2 2,-2.4", "2.55,-3! 3.2,-3! 3.2,.3! -.6,.3! -.5,-.2! 1,-.5 1.95,-1.3 2.4,-2.2")
    + kugel(2, "-1.75,-5.3 -1.5,-6.5 -.6,-7.1 .6,-7.1 1.5,-6.5 1.78,-5.3 1.4,-4.2 .6,-3.75 -.6,-3.75 -1.4,-4.2", "1.35,-6.8! 2.2,-6.8! 2.2,-3.4! -1.6,-3.4! -1.45,-4.1! -.1,-4.12 .95,-4.6 1.36,-5.5", "1.72,-6! 2.2,-6! 2.2,-3.4! -.7,-3.4! -.6,-3.86! .55,-4.05 1.3,-4.6 1.62,-5.3")
    + ast("-1.1,-5.72! -2.4,-5.68 -3.3,-6.12! -3.7,-6.9! -3.58,-6.94! -3.24,-6.34! -4.3,-6.56! -4.34,-6.44! -3.42,-6.02 -2.96,-5.78! -3.1,-5.2! -2.98,-5.18! -2.7,-5.6! -1.9,-5.38 -1.1,-5.38!", "-4.34,-6.44! -3.42,-6.02 -2.96,-5.78! -3.1,-5.2! -2.98,-5.18! -2.7,-5.6! -1.9,-5.38 -1.1,-5.38! -1.1,-5.5! -2,-5.5 -3,-5.94")
    + kugel(3, "-1.3,-8 -1.1,-9 -.4,-9.45 .45,-9.45 1.1,-9 1.32,-8 1,-7.1 .4,-6.75 -.4,-6.75 -1.02,-7.1", "1,-9.2! 1.8,-9.2! 1.8,-6.4! -1.3,-6.4! -1.1,-7.06! 0,-7.06 .75,-7.4 1.02,-8.1", "1.28,-8.5! 1.8,-8.5! 1.8,-6.4! -.3,-6.4! -.2,-6.84! .55,-7 1,-7.45 1.2,-8")
    + F(kreis(.05, -5.7, .19) + kreis(.1, -4.75, .19) + kreis(.1, -3.3, .2) + kreis(.06, -2.1, .2), KOHLE)
    // Schal in den Farben der 05er
    + schal(K("-1.25,-7.12 -.6,-6.86 .3,-6.8 1.2,-7.14 1.4,-6.7 .8,-6.26 -.1,-6.14 -1,-6.34 -1.45,-6.72"), K("-.62,-6.86! -.3,-6.8! -.36,-6.16! -.7,-6.22!|.34,-6.81! .66,-6.88! .72,-6.24! .36,-6.17!")) + F(K("1.2,-7.14 1.4,-6.7 .8,-6.26 -.1,-6.14 -1,-6.34 -1.3,-6.55 0,-6.42 .9,-6.66"), "#7a1020", .28)
    + `<g class="f-schneemann-schal">${schal(K("-.98,-6.6! -.4,-6.44! -.34,-5.2 -.56,-4.06! -1.24,-4.16! -1.02,-5.4"), "M-1.02-5.7L-.36-5.6L-.38-5.24L-1.06-5.34ZM-1.1-5L-.42-4.9L-.48-4.54L-1.17-4.64Z")}${L("M-1.2-4.12L-1.26-3.78M-.98-4.1L-1.02-3.74M-.78-4.06L-.8-3.7M-.58-4.04L-.58-3.68", "#c8102e", .11)}</g>`
    // Gesicht: Die Kohleaugen schielen zur Möwe
    + F(kreis(-.44, -8.45, .2, .23) + kreis(.5, -8.45, .2, .23), KOHLE) + `<g class="f-schneemann-blick">${F(kreis(-.36, -8.5, .07) + kreis(.58, -8.5, .07), "#fff")}</g>` + F(kreis(-.55, -7.5, .09) + kreis(-.3, -7.33, .09) + kreis(.02, -7.27, .09) + kreis(.34, -7.33, .09) + kreis(.6, -7.5, .09), KOHLE)
    + F(K("0,-8.2 .9,-8.14 2.3,-7.72! .9,-7.66 .02,-7.72 -.12,-7.96"), "#e08a3c") + F(K("2.3,-7.72! .9,-7.66 .02,-7.72 -.1,-7.88 .9,-7.84"), "#b9642a") + L("M.5-8.16L.54-7.98M1-8.08L1.04-7.9", "#b9642a", .08)
    // Zylinder, leicht schief, mit Schnee auf der Krempe
    + `<g transform="rotate(-7 0 -9.2)">${F(K("-1.02,-9.3! -1.12,-11.5! 0,-11.7 1.12,-11.5! 1.02,-9.3!"), "#45413f") + F(K(".3,-9.3! .5,-11.64! 1.12,-11.5! 1.02,-9.3!"), "#34302f") + F(K("-.9,-9.4! -.98,-11.3! -.66,-11.36! -.62,-9.4!"), "#5f5a57") + F("M-1.04-9.95Q0-9.7 1.05-9.95L1.02-9.4Q0-9.1-1.02-9.4Z", "#c8102e") + F("M.38-9.82Q.7-9.86 1.05-9.95L1.02-9.4Q.66-9.28 .34-9.24Z", "#96102a") + F(K("-1.75,-9.36 0,-9.14 1.75,-9.36 1.7,-9.08 0,-8.84 -1.7,-9.08"), "#3a3635") + F(K("-1.15,-11.5 -.7,-11.86 .1,-11.92 .7,-11.86 1.15,-11.5 .6,-11.56 .1,-11.46 -.5,-11.58|-1.78,-9.34 -1.4,-9.6 -1.02,-9.52 -1.02,-9.3 -1.4,-9.24|1.02,-9.5 1.5,-9.56 1.78,-9.34 1.4,-9.24 1.02,-9.3"), "#fdfcf9")}</g>`
    + an(4.24, -6.78, 1.12, `<g class="f-schneemann-moewe">${moewe(-1)}</g>`)
    // Schneewehe am Fuß
    + F(K("-3.6,0! -2.9,-.5 -2,-.42 -1,-.7 .2,-.44 1.4,-.66 2.6,-.36 3.6,0!"), W) + F(K("-1.4,0! .2,-.24 1.6,-.3 2.8,-.2 3.6,0!"), S1) + `</g>`;
})();
const SCHNEEMANN_CSS = `.f-schneemann-moewe{transform-box:view-box;transform-origin:0 -.3px;animation: f-schneemann-moewe 8s ease-in-out infinite}
@keyframes f-schneemann-moewe{0%,34%,62%,100%{transform:translate(0,0) rotate(0deg)}40%{transform:translate(-.2px,0) rotate(-9deg)}46%{transform:translate(-.2px,0) rotate(-5deg)}50%{transform:translate(-.35px,0) rotate(-20deg)}54%{transform:translate(-.1px,0) rotate(4deg)}}
.f-schneemann-blick{animation: f-schneemann-blick 8s ease-in-out infinite}
@keyframes f-schneemann-blick{0%,26%,74%,100%{transform:translate(-.16px,-.01px)}32%,66%{transform:translate(.06px,0)}}
.f-schneemann-schal{transform-box:view-box;transform-origin:-.7px -6.5px;animation: f-schneemann-schal 5.2s ease-in-out infinite}
@keyframes f-schneemann-schal{0%,40%,100%{transform:rotate(0deg)}55%{transform:rotate(7deg)}68%{transform:rotate(2deg)}80%{transform:rotate(5deg)}}`;

export default {
  kuerbisse: { wo: "ufer", css: KUERBISSE_CSS, teile: [KUERBISSE] },
  laternen: { wo: "ufer", css: LATERNEN_CSS, teile: [LATERNENUMZUG] },
  ostern: { wo: "ufer", css: OSTERN_CSS, teile: [OSTERN] },
  schneemann: { wo: "ufer", css: SCHNEEMANN_CSS, teile: [SCHNEEMANN] },
};
