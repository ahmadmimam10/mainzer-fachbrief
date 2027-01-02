// Fundstücke auf den Dächern der Stadt. Koordinaten wie im Stadtband (1280 × 60, Horizont y = 60), Standorte siehe ../szene/LAGEPLAN.md.
//   links   Christuskirche 536…564 (Seitendach y 48, Kuppelmitte x 550) · Fachwerkgiebel, Spitze 568,5 / 49 · Walmdach, First x 575…581,5 auf y 47,
//           Schornstein 579,25…580,15 bis y 45,6 – dahinter freier Himmel. Licht von rechts.
//   rechts  St. Quintin 699…706 (Schallöffnung 701,65…703,55 / 39,3…43,7, Hahn auf 702,5 / 27,75) · Flachdach 721…728 (y 52) ·
//           Walmdach, First x 730,6…737,4 auf y 47. Licht von links.
import { f, am, dreh, hinher, figur, vogel, hand, beinbild, pfad, rumpfband, zufall, TINTE, HAUT, kreis, rechteck, L, F, E } from "./hilfen.mjs";
import { storch } from "./tiere.mjs";
import { sonnenschirm, tisch, glas, blumentopf, funkelstern } from "./dinge.mjs";

// ---- Werkzeug ----
// K: weiche geschlossene Form durch Punkte "x,y x,y …", ein ! hinter dem Punkt macht eine Ecke, | trennt Formen derselben Farbe (wie in tiere.mjs)
const punkte = t => t.trim().split(/\s+/).map(p => { const [x, y, w] = p.replace("!", "").split(",").map(Number); return { x, y, w, e: p.endsWith("!") }; });
const bahn = P => { const n = P.length, q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e) return [0, 0];
    const d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`;
  for (let i = 0; i < n; i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36;
    d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }
  return pfad(d); };
const K = (t, farbe, mehr) => F(t.split("|").map(x => bahn(punkte(x))).join(""), farbe, mehr);
// Schlauch entlang einer Mittellinie "x,y,Breite …", Enden rund oder (Breite 0) spitz; | trennt mehrere
const schlauch = t => t.split("|").map(x => { const P = punkte(x), n = P.length, l = [], r = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / d * p.w / 2, ny = (b.x - a.x) / d * p.w / 2;
    if (!p.w) { l.push({ x: p.x, y: p.y, e: true }); return; } l.push({ x: p.x + nx, y: p.y + ny }); r.unshift({ x: p.x - nx, y: p.y - ny }); }); return bahn([...l, ...r]); }).join("");
// Keyframes aus Sekunden: [[Sekunde (oder mehrere), "Regeln"], …] bei einer Dauer von T Sekunden
const kf = (name, T, l) => `@keyframes ${name}{${l.map(([t, s]) => `${[].concat(t).map(q => f(q / T * 100) + "%").join(",")}{${s}}`).join("")}}`;
const tf = (...l) => `transform:${l.join(" ")}`, weg = (x, y = 0) => `translate(${f(x)}px,${f(y)}px)`, grad = w => `rotate(${f(w)}deg)`, mass = (x, y = 1) => `scale(${f(x)},${f(y)})`;
const auge = (x, y, r = .075, farbe = "#2c2a2e") => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${farbe}"/><circle cx="${f(x + r * .3)}" cy="${f(y - r * .35)}" r="${f(r * .36)}" fill="#fdfcf9"/>`;
// Brezel um (x, y), rund 2 r breit
const brezel = (x, y, r) => { const d = "M-.42.5C-.1.34.34.1.66-.06C1-.26.86-.72.5-.7C.16-.68.04-.34 0-.06C-.04-.34-.16-.68-.5-.7C-.86-.72-1-.26-.66-.06C-.34.1.1.34.42.5"; return am(x, y, r, L(d, "#9c6030", .34) + L(d, "#c98a48", .2)); };

// ---- Dächer als Hintergrund im Fundstück-Kalender ----
const WALM_L = F("M573 50H584V64H573Z", "#f3e8db") + F("M573 50L575 47H581.5L584 50Z", "#a7aab6") + F("M581.5 47L584 50H581.9Z", "#c4c4cb") + F("M575 46.9H581.5V47.1H575Z", "#c0c2ca") + F("M579.25 45.7H580.15V47H579.25Z", "#d6998a") + F("M579.75 45.7H580.15V47H579.75ZM579.12 45.6H580.28V45.82H579.12Z", "#efc3ad") + F("M573 49.9H584V50.2H573Z", "#e3b3a2");
const WALM_R = F("M728 50H740V64H728Z", "#eecfc3") + F("M730 50L730.6 47H737.4L740 50Z", "#a7aab6") + F("M728 50L730.6 47L730 50Z", "#c4c4cb") + F("M730.6 46.9H737.4V47.1H730.6Z", "#c0c2ca") + F("M728 49.9H740V50.2H728Z", "#f3e4cf");
const FLACH_R = F("M706 47H721V66H706Z", "#f0e2d3") + F("M720.8 52H728.2V66H720.8Z", "#ecd5b2") + F("M720.8 52H728.2V52.4H720.8Z", "#f9ead0") + F("M728 50H740V66H728Z", "#eecfc3") + F("M728 50L730.6 47H737.4L740 50Z", "#a7aab6") + F("M706 46.9H721.4V47.3H706Z", "#e3b3a2");
const GIEBEL_L = F("M564 52L568.5 49L573 52V66H564Z", "#efdcbf") + F("M563.8 52.1L568.5 49L568.5 49.5L564.4 52.3Z", "#9da1b0") + F("M573.2 52.1L568.5 49L568.5 49.5L572.6 52.3Z", "#d0d1d6") + F("M566.7 50.7H570.3V50.95H566.7ZM564 52.1H573V52.4H564ZM567.4 50.7H567.7V52.2H567.4ZM569.3 50.7H569.6V52.2H569.3Z", "#bd8b7b");
const TURM = F("M699.1 35.4H705.9V64H699.1Z", "#e29480") + F("M699.1 35.4H699.65V64H699.1Z", "#f2b6a0") + F("M698.7 35.5Q699 32.9 701.05 32.75H703.95Q706 32.9 706.3 35.5Z", "#a7aab6") + F("M701.2 30H703.8V32.8H701.2Z", "#e29480") + F("M700.9 30.25Q701.3 29 702.4 28.75L702.5 27.6L702.6 28.75Q703.7 29 704.1 30.25Z", "#a7aab6") + F("M701.4 43.8V40.8Q701.6 39.8 702.6 39Q703.6 39.8 703.8 40.8V43.8Z", "#eeac95") + F("M701.65 43.7V40.82C701.65 40.06 702.07 39.64 702.6 39.3C703.13 39.64 703.55 40.06 703.55 40.82V43.7Z", "#857a86") + F("M699 44.5H706V44.75H699Z", "#f2b6a0") + F(kreis(702.5, 28.25, .22), "#dcb061");
const KUPPEL = F("M536 48H564V66H536Z", "#eadbc5") + F("M544.7 37H555.3V48H544.7Z", "#eadbc5") + F("M545.2 39.2H554.8V39.6H545.2ZM536 48H564V48.4H536Z", "#fbf0dc") + F("M546.05 37.3C546 34.7 547.3 32.7 549.05 32V28.6H550.95V32C552.7 32.7 554 34.7 553.95 37.3Z", "#c49b82") + F("M542.8 48V44.8Q543 43.9 543.8 43.8Q544.6 43.9 544.8 44.8V48Z", "#e0d0b9");

// ---- Katze und Spatz ----
// Die Katze schleicht an, der Spatz fliegt im letzten Moment über sie hinweg ans andere Ende des Firsts. Dann dasselbe zurück.
const DK = { T: 18, a: 733.1, b: 734.9, sr: 737.2, sl: 730.9 };
const DK_GANG = [[1.2, 2.4], [3.2, 4.4], [10, 11.2], [12, 13.2]];
const dkBein = (name, s) => kf(name, DK.T, [[0, tf(grad(0))], ...DK_GANG.flatMap(([a, b]) => { const n = 4, h = (b - a) / n; return [[a, tf(grad(0))], ...Array.from({ length: n - 1 }, (_, i) => [a + h * (i + 1), tf(grad(s * (i % 2 ? 12 : -14)))]), [b, tf(grad(0))]]; }), [DK.T, tf(grad(0))]]);
const schleichkatze = (() => { const g = "#d98a3d", s = "#b86f30", d = "#98592a", l = "#eab27a", hell = "#f6ddbd";
  const hinten = (x, c) => K(`${-1.5 + x},-.9 ${-1.1 + x},-1.2 ${-.66 + x},-.85 ${-.82 + x},-.48 ${-1.02 + x},-.3 ${-.62 + x},-.17 ${-.5 + x},0! ${-1.3 + x},0! ${-1.34 + x},-.3 ${-1.16 + x},-.52`, c), vorn = (x, c) => K(`${.62 + x},-1.1 ${1.12 + x},-1.05 ${1.06 + x},-.68 ${1.02 + x},-.3 ${1.4 + x},-.16 ${1.44 + x},0! ${.86 + x},0! ${.8 + x},-.34 ${.56 + x},-.7`, c);
  return dreh("fu-dk-b", -.8, -.9, hinten(.42, s)) + dreh("fu-dk-a", 1.1, -.9, vorn(.4, s))
    + dreh("fu-dk-schwanz", -1.5, -.95, F(schlauch("-1.3,-1,.3 -1.9,-.86,.25 -2.5,-.62,.22 -2.95,-.52,.2"), g) + dreh("fu-dk-spitze", -2.9, -.52, F(schlauch("-2.8,-.55,.2 -3.15,-.53,.2 -3.45,-.72,.17 -3.55,-.95,.1"), d)))
    + K("-1.72,-.85 -1.5,-1.24 -1,-1.38 -.3,-1.16 .3,-1.2 .72,-1.5 1.1,-1.42 1.5,-1.3 1.62,-.95 1.25,-.68 .6,-.5 -.3,-.48 -1.1,-.46 -1.6,-.6", g) + K("1.5,-.9 1.1,-.72 .5,-.66 -.4,-.68 -1,-.6 -1.1,-.46 -.3,-.42 .6,-.44 1.25,-.62", hell)
    + K(".66,-1.48 1.1,-1.42 1.5,-1.3 1.3,-1.24 .9,-1.3", l) + K("-1.28,-1.35 -1.12,-1.37 -.98,-.95! -1.2,-1.12|-.82,-1.34 -.66,-1.28 -.6,-.84! -.78,-1|-.38,-1.18 -.22,-1.16 -.2,-.78! -.36,-.92|.1,-1.2 .26,-1.2 .24,-.8! .1,-.94|.54,-1.42 .68,-1.48 .72,-1.02! .56,-1.16", s)
    + dreh("fu-dk-a", -1.1, -.9, hinten(0, g)) + dreh("fu-dk-b", .85, -.95, vorn(0, g))
    // Kopf: tief und vorgestreckt, Ohren nach vorn
    + K("1.92,-1.52 2.14,-1.94! 2.22,-1.4", s) + K("1.36,-1.05 1.4,-1.38 1.6,-1.6 1.92,-1.62 2.2,-1.44 2.34,-1.2 2.36,-1.05 2.2,-.88 1.9,-.78 1.55,-.82", g) + K("1.42,-1.46 1.5,-2.02! 1.84,-1.62 1.62,-1.5", g) + K("1.52,-1.58 1.55,-1.86! 1.7,-1.62", "#e9b3a4")
    + K("2.02,-1.06 2.35,-1.12 2.3,-.96 2.1,-.84 1.8,-.79 1.7,-.9", hell) + K("1.66,-1.66 1.78,-1.64 1.84,-1.4! 1.68,-1.5|1.42,-1.16 1.64,-1.16! 1.46,-1.06", s) + K("2.27,-1.2 2.39,-1.15 2.31,-1.07", "#c98279") + K("1.9,-1.28 2.03,-1.38 2.15,-1.24 2.02,-1.2", "#b9cf7a") + E(2.05, -1.28, .04, .075, "#1f1d20"); })();

// Spatz im Flug (Blick nach links wie sein sitzender Zwilling): gestreckt, Schwanz gefächert, beide Flügel schlagen
const flugspatz = (() => { const g = "#86694f", d = "#5f4936", h = "#dccbb4"; const fl = (c, x) => `<g transform="translate(${x} -.95)"><path class="fu-schlag" style="--d:.1s" fill="${c}" d="${pfad("M-.3 0C-.35-.6-.1-1.2 .25-1.55L.38-1.28L.56-1.34L.6-1.02L.76-1.02L.7-.68L.82-.62L.62-.2L.35 .05Z")}"/></g>`;
  return fl("#a08468", -.28) + K(".3,-.95 .95,-.98! 1.3,-1.12! 1.22,-.86! 1.3,-.7! .9,-.78 .35,-.66", d) + K("-.98,-1.0 -.8,-1.22 -.5,-1.24 -.1,-1.14 .4,-1 .62,-.86 .2,-.64 -.4,-.62 -.82,-.76", g) + K("-.95,-.92 -.6,-.9 -.1,-.82 .5,-.84 .2,-.62 -.4,-.6 -.82,-.74", h) + F("M-.94-1.08L-1.24-.97L-.94-.9Z", "#e0a04a") + auge(-.74, -1.05, .055) + fl(d, .02); })();

// ---- Krähe mit beweglichem Kopf ---- (Körper wie kraehe() in tiere.mjs)
const rabe = (kl, mehr = "") => { const g = "#3c3942", d = "#2b2930", l = "#6a6776";
  return L("M-.02 -.36L.02 -.04M-.12 0H.16M.28 -.36L.32 -.04M.18 0H.48", d, .075)
    + K("-1.55,-.2! -1,-.62 -.4,-.95 .05,-1.15 .42,-1.3 .78,-1.14 .84,-.85 .68,-.52 .3,-.32 -.2,-.3 -.7,-.34 -1.45,-.08!", g) + K(".34,-.92 -.1,-1.02 -.6,-.78 -1.34,-.28! -.7,-.4 -.05,-.4 .3,-.62", d)
    + K(".28,-.9 -.1,-.99 -.45,-.84 -.1,-.82|-.3,-.72 -.75,-.56 -1.1,-.36! -.7,-.5|.05,-.66 -.4,-.52 -.72,-.42! -.3,-.46", l)
    + dreh(kl, .5, -1.12, K(".14,-1.02 .28,-1.38 .5,-1.56 .78,-1.5 .93,-1.3 .88,-1.05 .7,-.84 .36,-.84", g) + K(".45,-1.47 .7,-1.45 .78,-1.38 .5,-1.38", l) + mehr + K(".84,-1.45 1.12,-1.4 1.4,-1.2! 1.1,-1.22 .86,-1.24", "#7a7480") + auge(.69, -1.33, .065, "#131215")); };

// ---- Glocke ---- Joch bei (0, 0), Mund bei y = 2.3, größte Breite 1.9
const glocke = kl => F("M-.62-.2H.62L.5.16H-.5Z", "#8a6a52") + F("M-.62-.2H.62L.58-.08H-.58Z", "#b08a6c") + F("M-.3.1H.3V.4H-.3Z", "#5d4a3a")
  + dreh(kl, 0, .7, L("M0 .7V2.3", "#4d4038", .13) + E(0, 2.44, .2, .22, "#4d4038"))
  + F("M-.16.28H.16L.42.44Q.56.56.58.86C.6 1.5.72 1.86.98 2.14V2.3Q0 2.5-.98 2.3V2.14C-.72 1.86-.6 1.5-.58.86Q-.56.56-.42.44Z", "#cfa55c") + F("M.16.28L.42.44Q.56.56.58.86C.6 1.5.72 1.86.98 2.14V2.3Q.7 2.37.36 2.39C.3 1.7.26.9.1.28Z", "#a67b42")
  + F("M-.3.4Q-.42.56-.42.9C-.42 1.5-.52 1.84-.7 2.12L-.44 2.17C-.24 1.7-.2 1-.14.38Z", "#f2dca6") + F("M-.58.8Q0 .92.58.8V.92Q0 1.04-.58.92ZM-.82 1.96Q0 2.14.82 1.96L.9 2.06Q0 2.25-.9 2.06Z", "#a67b42") + F("M-.98 2.3Q0 2.5.98 2.3Q0 2.16-.98 2.3Z", "#6b4d30");
// Läuten: n Schläge im Abstand h, langsam an- und ausschwingend, danach Ruhe bis T; w = größter Winkel
const laeuten = (name, T, h, n, w, v = 0) => kf(name, T, [[0, tf(grad(0))], ...Array.from({ length: n }, (_, i) => [(i + 1) * h + v, tf(grad((i % 2 ? w : -w) * Math.min(1, (i + 1.3) / 3, (n - i) / 4)))]), [[(n + 1) * h + v, T], tf(grad(0))]]);

// ---- Vergoldeter Hahn ---- steht bei (0, 0), Blick nach rechts
const goldhahn = (() => { const g = "#dcae4e", l = "#f6dd98", s = "#b98634", d = "#8f6428", r = "#c8102e";
  return L("M.08-.8L.02-.05M.42-.8L.44-.05M-.14 0H.24M.28 0H.66", d, .13)
    + F(schlauch("-.4,-1.5,.3 -.62,-2.6,.4 -1.02,-3.2,.38 -1.55,-3.36,.3 -2.1,-3.02,0|-.6,-1.25,.24 -1.02,-1.6,.34 -1.42,-1.66,.3 -1.72,-1.35,.2 -1.8,-.92,0"), s) + F(schlauch("-.5,-1.4,.3 -.86,-2.15,.4 -1.34,-2.58,.38 -1.9,-2.42,.3 -2.32,-1.8,0"), g) + F(schlauch("-.55,-1.3,.28 -.98,-1.86,.36 -1.44,-2.06,.32 -1.84,-1.8,.24 -2.04,-1.28,0"), g)
    + F(schlauch("-.62,-1.9,.1 -.96,-2.42,.12 -1.36,-2.7,.1 -1.8,-2.6,.05|-.72,-1.66,.1 -1.06,-2,.1 -1.46,-2.15,.08 -1.76,-1.98,.04|-.5,-2.1,.1 -.72,-2.78,.12 -1.1,-3.3,.09 -1.5,-3.44,.04"), l)
    + K(".1,-1.1 .6,-1 .62,-.66 .36,-.58 .02,-.64", s)
    + K("1.02,-3.04 1.28,-2.86 1.26,-2.56 1.36,-2.1 1.36,-1.55 1.06,-1.02 .5,-.68 -.1,-.72 -.6,-1 -.84,-1.36 -.72,-1.72 -.24,-1.66 .22,-1.84 .52,-2.2 .66,-2.66 .78,-2.96", g) + K("-.6,-1 -.1,-.72 .5,-.68 1.06,-1.02 1.3,-1.4 .9,-1.16 .4,-.98 -.1,-1.02 -.5,-1.26", s)
    + K("1.06,-3 1.28,-2.86 1.26,-2.56 1.36,-2.1 1.34,-1.6 1.16,-1.86 1.1,-2.3 1.04,-2.7", l) + K(".72,-1.72 .8,-1.4 .5,-1.1 .1,-.98 -.36,-1.02! -.16,-1.14! -.62,-1.22! -.34,-1.34! -.78,-1.5! -.2,-1.6 .3,-1.78", d) + K(".66,-1.64 .7,-1.42 .4,-1.34 -.1,-1.4 -.6,-1.48! -.1,-1.54 .3,-1.68|.58,-1.28 .2,-1.22 -.46,-1.24! 0,-1.3|.36,-1.1 .1,-1.05 -.2,-1.06! .1,-1.13", l)
    + L("M.72-2.7Q.66-2.3.44-2.02M.9-2.56Q.9-2.2.72-1.86M1.06-2.44Q1.14-2.1 1-1.74", s, .07)
    + K("1.22,-2.92! 1.64,-2.7! 1.22,-2.6!", s) + F("M.72-2.96L.6-3.4L.8-3.26L.9-3.62L1.06-3.3L1.26-3.5L1.26-2.98Q1-3.14.72-2.96Z", r) + K("1.2,-2.62 1.4,-2.5 1.38,-2.2 1.22,-2.18 1.14,-2.42", r) + `<circle cx="1.06" cy="-2.78" r=".075" fill="#5f431c"/>`; })();

// ---- Nest ---- Mulde auf einer Holzplatte, Zweige in drei Tönen kreuz und quer; Boden bei y = 0
const nest = (() => { const z = zufall(23), t = [[], [], []]; for (let i = 0; i < 60; i++) { const x = (z() - .5) * 3.5, h = 1 - Math.abs(x) / 2.3, y = -.06 - z() ** .8 * 1.04 * h, l = .45 + z() * .6, w = (z() - .5) * .7 + (x > 0 ? -.16 : .16); t[i % 3].push(`M${f(x - Math.cos(w) * l)} ${f(y - Math.sin(w) * l)}Q${f(x)} ${f(y + .1)} ${f(x + Math.cos(w) * l)} ${f(y + Math.sin(w) * l)}`); }
  return F("M-1.25-.02H1.25V.14H-1.25Z", "#9a7350") + K("-1.85,-.8 -1.1,-1 0,-1.06 1.1,-1 1.85,-.84 1.62,-.3 1,.02 -1,.02 -1.62,-.3", "#8d6b4b") + K("-1.85,-.8 -1.62,-.3 -1,.02 .8,.02 .2,-.16 -.8,-.3 -1.4,-.6", "#6d5038") + L(t[0].join(""), "#6a4d36", .1) + L(t[1].join(""), "#a98560", .09) + L(t[2].join(""), "#cbaa80", .08); })();
const kueken = (x, kl, v) => dreh(kl, x, -.7, K(`${x - .3},-.7 ${x - .28},-1.2 ${x - .1},-1.58 ${x + .2},-1.6 ${x + .34},-1.38 ${x + .28},-.7`, "#dcdad6") + K(`${x - .3},-.7 ${x - .28},-1.2 ${x - .1},-1.58 ${x - .06},-1.1 ${x - .04},-.7`, "#b9b9bd") + K(`${x + .27},-1.56! ${x + .86},-1.72! ${x + .32},-1.42`, "#5a5158") + K(`${x + .3},-1.42! ${x + .8},-1.48! ${x + .28},-1.3`, "#453e44") + auge(x + .16, -1.44, .06), `--v:${v}s`);

// ---- Vesperkorb ---- Weck, Worscht un Woi; Henkel bei y = -2.2, Boden bei y = 0
const vesper = L("M-.9-1C-.8-2.55 .8-2.55 .9-1", "#9a7547", .15) + F("M.1-.9V-1.75C.12-1.95.28-2 .29-2.2V-2.6H.5V-2.2C.51-2 .67-1.95.69-1.75V-.9Z", "#4f7d5c") + F("M.1-.9V-1.75C.12-1.95.28-2 .29-2.2V-2.3H.36C.36-1.9.24-1.8.24-1.6V-.9Z", "#3c6349") + F("M.27-2.64H.52V-2.24H.28Z", "#b8994f") + E(-.5, -1.12, .4, .32, "#d6a059") + F("M-.78-1.2Q-.5-1.45-.24-1.22Q-.5-1.34-.78-1.2Z", "#f0d9a8")
  + F("M-.96-1Q0-.76 .96-1L.76-.08Q0 .08-.76-.08Z", "#c39a63") + F("M-.96-1Q-.7-.9-.46-.87Q-.5-.4-.26 .01Q-.6 0-.76-.08Z", "#a17a49") + L("M-.84-.62Q0-.42.86-.62M-.8-.34Q0-.16.8-.34", "#dcbb8a", .1) + F("M-1.02-1.07Q0-.82 1.02-1.07L1-.91Q0-.66-1-.91Z", "#dcbb8a")
  + L("M-.1-.94C-.16-.3.66-.3.62-.96", "#b5604f", .27) + L("M-.06-.86C-.06-.44.5-.4.56-.84", "#d98d78", .08);

// ---- Waldkauz ---- Füße bei (0, 0), 3,1 hoch, schaut zum Betrachter; das Gesicht wandert um den Kopf herum
const KAUZ = { g: "#93745a", s: "#6f5644", l: "#b3937a", h: "#e6d3b6", d: "#57443a" };
const kauzfeder = F([[-.33, -1.46, .26], [-.1, -1.42, .3], [.13, -1.45, .28], [.35, -1.42, .24], [-.22, -1.12, .32], [.02, -1.06, .34], [.25, -1.1, .3], [-.4, -.98, .26], [.42, -.96, .24], [-.12, -.7, .26], [.15, -.72, .28], [-.3, -.66, .2], [.33, -.64, .18]].map(([x, y, l]) => `M${x} ${y}Q${f(x + .075)} ${f(y + l * .55)} ${x} ${f(y + l)}Q${f(x - .075)} ${f(y + l * .55)} ${x} ${y}Z`).join(""), KAUZ.s);
const kauz = K("-.62,-1.75 -.86,-1.1 -.66,-.35 -.28,-.06 .28,-.06 .66,-.35 .86,-1.1 .62,-1.75", KAUZ.g) + K("-.46,-1.7 -.56,-1 -.4,-.34 0,-.1 .4,-.34 .56,-1 .46,-1.7", KAUZ.h) + kauzfeder
  + K("-.6,-1.72 -.92,-1.15 -.84,-.5 -.52,0! -.48,-.6 -.5,-1.1", KAUZ.s) + K(".6,-1.72 .92,-1.15 .84,-.5 .52,0! .48,-.6 .5,-1.1", KAUZ.g) + K(".72,-1.5 .88,-1.1 .82,-.6 .74,-1", KAUZ.l)
  + F([[-.76, -1.2], [-.72, -.86], [-.64, -.52], [.64, -1.2], [.62, -.84], [.58, -.5]].map(([x, y]) => kreis(x, y, .075, .05)).join(""), KAUZ.h)
  + K("-.5,-.34 -.06,-.34 -.05,-.1 -.14,.06 -.42,.1 -.52,-.06|.5,-.34 .06,-.34 .05,-.1 .14,.06 .42,.1 .52,-.06", KAUZ.h) + K("-.5,-.34 -.36,-.3 -.38,-.02 -.42,.1 -.52,-.06|.2,-.3 .06,-.34 .05,-.1 .14,.06 .2,0", "#cbb391") + F([-.4, -.27, -.14, .14, .27, .4].map(x => `M${f(x - .045)} .03Q${x} -.02 ${f(x + .045)} .03L${f(x + .01)} .2Z`).join(""), KAUZ.d);
const kauzkopf = kreis(0, -2.18, .96, .84), kauzgesicht = K("0,-2.72 -.34,-2.86 -.72,-2.6 -.8,-2.14 -.56,-1.66 -.2,-1.5 0,-1.62 .2,-1.5 .56,-1.66 .8,-2.14 .72,-2.6 .34,-2.86", KAUZ.d) + K("0,-2.6 -.32,-2.78 -.66,-2.54 -.72,-2.14 -.5,-1.72 -.2,-1.58 0,-1.7 .2,-1.58 .5,-1.72 .72,-2.14 .66,-2.54 .32,-2.78", KAUZ.h)
  + K("0,-2.66 -.16,-2.78 -.1,-2.36 0,-2.08 .1,-2.36 .16,-2.78", KAUZ.g) + K("-.16,-2.44 -.34,-2.6 -.58,-2.52 -.34,-2.46 -.12,-2.14!|.16,-2.44 .34,-2.6 .58,-2.52 .34,-2.46 .12,-2.14!", "#fbf3e4") + F(kreis(-.36, -2.14, .27) + kreis(.36, -2.14, .27), "#b08a66")
  + dreh("fu-ek-auge", 0, -2.14, F(kreis(-.36, -2.14, .215) + kreis(.36, -2.14, .215), "#2c2a2e") + F(kreis(-.28, -2.22, .065) + kreis(.44, -2.22, .065), "#fdfcf9")) + K("0,-2.12 .13,-1.96 .09,-1.78 0,-1.62! -.09,-1.78 -.13,-1.96", "#d9b76a") + K("0,-2.12 -.13,-1.96 -.09,-1.78 0,-1.62! -.02,-1.9", "#b28f4b");

export default [
  // Eine Katze schleicht über den First, der Spatz wechselt jedes Mal rechtzeitig die Seite
  { n: "dachkatze", ort: "stadt", platz: "dach-r2", wetter: "sbn",
    bild: `<g transform="translate(0 47)"><g class="fu-dk-weg"><g transform="scale(.72)">${dreh("fu-dk-kehr", 0, 0, schleichkatze)}</g></g><g class="fu-dk-spatz"><g transform="scale(.56)">${dreh("fu-dk-dreh", 0, 0, `<g class="fu-dk-sitz">${vogel({ s: -1, farbe: "#86694f", bauch: "#dccbb4" })}</g><g class="fu-dk-flug">${flugspatz}</g>`)}</g></g></g>`,
    css: `.fu-dk-weg{animation:fu-dk-weg 18s ease-in-out infinite}${kf("fu-dk-weg", 18, [[[0, 1.2], tf(weg(DK.a))], [[2.4, 3.2], tf(weg(DK.a + 1))], [[4.4, 10], tf(weg(DK.b))], [[11.2, 12], tf(weg(DK.b - 1))], [[13.2, 18], tf(weg(DK.a))]])}
.fu-dk-kehr{animation:fu-dk-kehr 18s linear infinite}${kf("fu-dk-kehr", 18, [[[0, 7.6], tf(mass(1))], [[7.9, 16.4], tf(mass(-1))], [[16.7, 18], tf(mass(1))]])}
.fu-dk-a{animation:fu-dk-a 18s ease-in-out infinite}${dkBein("fu-dk-a", 1)}.fu-dk-b{animation:fu-dk-b 18s ease-in-out infinite}${dkBein("fu-dk-b", -1)}
.fu-dk-schwanz{animation:fu-dk-schwanz 4.5s ease-in-out infinite alternate}@keyframes fu-dk-schwanz{from{transform:rotate(-4deg)}to{transform:rotate(7deg)}}
.fu-dk-spitze{animation:fu-dk-spitze 3s ease-in-out infinite}@keyframes fu-dk-spitze{0%,55%,100%{transform:rotate(0)}64%,80%{transform:rotate(34deg)}72%,90%{transform:rotate(-16deg)}}
.fu-dk-spatz{animation:fu-dk-spatz 18s linear infinite}${kf("fu-dk-spatz", 18, [[[0, 1.9], tf(weg(DK.sr))], [2, tf(weg(DK.sr + .1, -.25))], [[2.1, 5.5], tf(weg(DK.sr + .1))], [5.8, tf(weg(DK.sr - .5, -1.6))], [6.3, tf(weg(DK.sr - 2.6, -3.1))], [6.8, tf(weg(DK.sl + 1.2, -2))], [7.1, tf(weg(DK.sl, -.3))], [[7.2, 14.3], tf(weg(DK.sl))], [14.6, tf(weg(DK.sl + .5, -1.6))], [15.1, tf(weg(DK.sl + 2.8, -3.1))], [15.6, tf(weg(DK.sr - 1.2, -2))], [15.9, tf(weg(DK.sr, -.3))], [[16, 18], tf(weg(DK.sr))]])}
.fu-dk-dreh{animation:fu-dk-dreh 18s linear infinite}${kf("fu-dk-dreh", 18, [[[0, 7.25], tf(mass(1))], [[7.35, 16.15], tf(mass(-1))], [[16.25, 18], tf(mass(1))]])}
.fu-dk-flug{animation:fu-dk-flug 18s linear infinite}${kf("fu-dk-flug", 18, [[[0, 5.5], "opacity:0"], [[5.6, 7.1], "opacity:1"], [[7.15, 14.3], "opacity:0"], [[14.4, 15.9], "opacity:1"], [[15.95, 18], "opacity:0"]])}.fu-dk-sitz{animation:fu-dk-sitz 18s linear infinite}${kf("fu-dk-sitz", 18, [[[0, 5.5], "opacity:1"], [[5.6, 7.1], "opacity:0"], [[7.15, 14.3], "opacity:1"], [[14.4, 15.9], "opacity:0"], [[15.95, 18], "opacity:1"]])}`,
    kalender: { hinter: WALM_R } },
  // Der Schornsteinfeger lässt Kugel und Stern in den Schornstein hinab, holt sie herauf und lupft den Zylinder
  { n: "schornsteinfeger", ort: "stadt", platz: "dach-l2", wetter: "sbn",
    bild: `<clipPath id="fu-sf-cp"><path d="M578 44.3H582V45.61H578Z"/></clipPath><g clip-path="url(#fu-sf-cp)"><g class="fu-sf-besen">` + L("M579.7 38V45.1", "#8a7350", .1) + L(Array.from({ length: 13 }, (_, i) => { const w = (i + .25) / 13 * 2 * Math.PI, c = Math.cos(w), q = Math.sin(w); return `M579.7 44.8L${f(579.7 + c * .62)} ${f(44.8 + q * .3)}`; }).join(""), "#4a464c", .065) + E(579.7, 44.78, .17, .1, "#6c6772") + F(kreis(579.7, 45.27, .19), "#55515a") + F(kreis(579.76, 45.21, .06), "#a7a3ab") + `</g></g>`
      + ["579.3,44.95 579.15,44.6 579.42,44.4 579.55,44.1 579.95,44.08 580.1,44.35 580.4,44.5 580.25,44.9 579.85,45.05", "579.45,44.9 579.4,44.6 579.65,44.35 580,44.45 580.15,44.75 579.85,44.98"].map(q => bahn(punkte(q))).map((d, i) => `<path class="fu-sf-russ k-ohne" style="--v:${f(-i * .35)}s;--x:${f(1 + i * .8)}px" fill="#77727c" d="${d}"/>`).join("")
      + am(576, 47, .58, vogel({ farbe: "#f2eee6", bauch: "#fdfcf9", schnabel: "#b9a08a", fluegel: "#55515a" }) + K("-.9,-.55 -.5,-.8 -.1,-.98 .2,-1.02 .1,-.8 -.3,-.66", "#45414a") + F(kreis(.36, -1.2, .1, .07) + kreis(.5, -.72, .07), "#77727c"))
      + am(578.4, 47, .68, figur({ mantel: "#34313a", hose: "#34313a", haar: "#5a4330", haut: HAUT[0], schnitt: "anzug", armV: [1.9, -4.02], armH: [-.25, -2.7], schatten: false,
          hinten: `<g class="fu-sf-hut">` + F("M.1-3.9L.34-4.2L.8-4.95L1.06-4.86L.72-3.95L.4-3.6Z", "#2b282f") + hand({ x: .98, y: -5.05, u: [.3, -1] }) + `</g>`,
          vorn: F(rumpfband(-2.3, -2.1), "#1f1d22") + F("M.2-2.24H.44V-2.02H.2Z", "#dcb061") + F([-3.2, -2.9, -2.6].map(y => kreis(.02, y, .065) + kreis(.38, y, .065)).join(""), "#e3b95e") + F("M-.3-4.06Q0-3.72 .28-3.98L.3-3.78Q0-3.5-.36-3.84Z", "#f6f1e7")
            + L(kreis(-.5, -2.75, .5, .72), "#8a7350", .2) + L(kreis(-.5, -2.75, .5, .72), "#c9ad7c", .07) + L("M-.62-3.42Q-.3-3.8 0-3.9", "#a58b62", .13) })
        + `<g class="fu-sf-hut">` + F("M-.42-5.1C-.38-5.6-.44-6.1-.52-6.52Q.08-6.7 .7-6.52C.62-6.1 .58-5.6 .62-5.1Z", "#3a3740") + F("M-.42-5.1C-.38-5.6-.44-6.1-.52-6.52Q-.38-6.58-.2-6.6C-.14-6.1-.14-5.6-.16-5.06Z", "#26242a") + F("M.3-6.58L.44-6.57C.4-6.1 .36-5.6 .38-5.08H.24C.26-5.6 .3-6.1 .3-6.58Z", "#77737f") + F("M-.41-5.34Q.1-5.22 .6-5.34L.62-5.04Q.1-4.94-.42-5.04Z", "#5d5866") + F("M-.84-5.24Q-.6-5.06 .1-5.05Q.82-5.06 1.06-5.28Q1-4.84 .1-4.82Q-.72-4.83-.84-5.24Z", "#2b282f") + F("M.2-5.05Q.82-5.06 1.06-5.28Q1.04-5.14 .96-5.06Q.7-4.96 .2-4.95Z", "#6b6672") + `</g>`),
    css: `.fu-sf-besen{animation:fu-sf-besen 12s ease-in-out infinite}${kf("fu-sf-besen", 12, [[[0, .6], tf(weg(0))], [1.6, tf(weg(0, 2.4))], [1.9, tf(weg(0, 1.9))], [2.2, tf(weg(0, 2.6))], [2.5, tf(weg(0, 2))], [2.8, tf(weg(0, 2.6))], [[4, 7.4], tf(weg(0))], [8.4, tf(weg(0, 2.4))], [8.8, tf(weg(0, 2))], [9.2, tf(weg(0, 2.6))], [[10.4, 12], tf(weg(0))]])}
.fu-sf-hut{transform-box:view-box;transform-origin:.1px -5px;animation:fu-sf-hut 12s ease-in-out infinite}${kf("fu-sf-hut", 12, [[[0, 4.1], tf(weg(0), grad(0))], [[4.7, 5.9], tf(weg(.34, -.62), grad(13))], [[6.5, 12], tf(weg(0), grad(0))]])}
.fu-sf-russ{animation:fu-sf-russ 12s ease-out var(--v) infinite}${kf("fu-sf-russ", 12, [[[0, 3.6], "transform:translate(0,.3px) scale(.5,.5);opacity:0"], [4.1, "transform:translate(.1px,-.3px) scale(1,1);opacity:.42"], [7.4, "transform:translate(var(--x),-3.2px) scale(2.2,2);opacity:0"], [12, "transform:translate(0,.3px) scale(.5,.5);opacity:0"]])}`.replace(".fu-sf-russ{", ".fu-sf-russ{transform-box:fill-box;transform-origin:50% 50%;"),
    kalender: { hinter: WALM_L } },
  // Storchennest auf dem Schornstein: Der Storch wirft den Kopf zurück und klappert; im Reisig steckt die Socke, die auf der Wäscheleine fehlt
  { n: "storchennest", ort: "stadt", platz: "dach-l3", zeit: "fs",
    bild: am(579.7, 45.49, 1, `<g transform="translate(-.35 -.85) scale(.93)">${storch({ klHals: "fu-sn-hals", klSchnabel: "fu-sn-schnabel" }).replace(/^<ellipse[^>]*>/, "").replaceAll("#d5dae1", "#bcc5d2")}</g>` + `<g transform="translate(1.9 0) scale(-1 1)">${kueken(.34, "fu-sn-kind", -.5)}${kueken(.98, "fu-sn-kind", 0)}</g>` + nest
      + am(-1.28, -.78, .62, F("M-.3-.1H.3L.34.85Q.36 1.05.16 1.14L-.62 1.3Q-.92 1.3-.9 1.02Q-.86.82-.6.78L-.3.66Z", "#f4eee4") + F("M-.3-.1H.3L.31.12H-.3ZM-.3.36H.32L.33.6L-.3.58ZM-.6.78L-.34.68Q-.2.96-.38 1.25L-.62 1.3Q-.92 1.3-.9 1.02Q-.86.82-.6.78Z", "#c8102e") + F("M-.3-.1H-.12V.7L-.3.66Z", "#3b2a30", `opacity=".16"`))),
    css: `.fu-sn-hals{animation:fu-sn-hals 9s ease-in-out infinite}${kf("fu-sn-hals", 9, [[[0, 3.1], tf(grad(0))], [3.3, tf(grad(6))], [[4, 6.4], tf(grad(-64))], [[7.2, 9], tf(grad(0))]])}
.fu-sn-schnabel{animation:fu-sn-schnabel 9s linear infinite}${kf("fu-sn-schnabel", 9, [[[0, 4], tf(grad(0))], ...Array.from({ length: 15 }, (_, i) => [4.08 + i * .15, tf(grad(i % 2 ? 1 : 15))]), [[6.4, 9], tf(grad(0))]])}
.fu-sn-kind{animation:fu-sn-kind 9s ease-in-out var(--v) infinite}${kf("fu-sn-kind", 9, [[[0, 1, 1.8], tf(weg(0), grad(0))], [1.4, tf(weg(0, -.22), grad(-9))], [2.2, tf(weg(0, -.25), grad(-12))], [[2.8, 7.6], tf(weg(0, .12), grad(4))], [8, tf(weg(0, -.2), grad(-8))], [9, tf(weg(0), grad(0))]])}`,
    kalender: { hinter: WALM_L } },
  // Wäsche über den Dächern: Hemd, Geschirrtuch, eine Socke (die andere Klammer hängt leer) und ein Trikot, das am liebsten selbst spielen würde
  { n: "waescheleine", ort: "stadt", platz: "dach-l3", zeit: "fs", wetter: "s",
    bild: (() => { const leine = x => 43.3 + .55 * (1 - ((x - 578.3) / 3.05) ** 2), stange = x => F(`M${x - .11} 47V43.1H${x + .11}V47ZM${x - .42} 43.1H${x + .42}V43.3H${x - .42}Z`, "#a58d72") + F(`M${x + .03} 47V43.3H${x + .11}V47ZM${x - .42} 43.1H${x + .42}V43.16H${x - .42}Z`, "#cdb599");
        const teil = (x, kl, v, innen) => am(x, leine(x) - .02, 1, innen, kl, `--v:${v}s`), klammer = (...xs) => F(xs.map(x => `M${f(x - .06)} ${f(leine(x) - .16)}H${f(x + .06)}V${f(leine(x) + .2)}H${f(x - .06)}Z`).join(""), "#c99a5c");
        return stange(575.25) + stange(581.35)
          + teil(576.45, "fu-wsl", 0, F("M-.5.02L-.3-.02Q0 .12.3-.02L.5.02L.78.55L.98 1.5L.74 1.58L.5.82L.54 2.1Q0 2.22-.54 2.1L-.5.82L-.74 1.58L-.98 1.5L-.78.55Z", "#c5d7e6") + F("M-.5.02L-.78.55L-.98 1.5L-.74 1.58L-.5.82L-.54 2.1Q-.3 2.16-.12 2.17C-.3 1.4-.1.8-.3-.02ZM.5.82L.54 2.1L.34 2.15C.44 1.6.34 1.2.5.82Z", "#9cb5cb") + F("M-.3-.02Q0 .12.3-.02L.16.3L0 .14L-.16.3Z", "#eef4f8") + F(kreis(.05, .6, .035) + kreis(.05, .95, .035) + kreis(.05, 1.3, .035) + kreis(.05, 1.65, .035), "#7e97ad"))
          + teil(577.97, "fu-wsl", -.5, F("M-.5 0H.5L.52 1.72Q.26 1.82 0 1.73Q-.26 1.64-.5 1.74Z", "#faf3e6") + F("M.5 0L.52 1.72Q.4 1.78.3 1.79C.36 1.2.26.6.34 0ZM-.14 0H0C-.06.6.04 1.2-.02 1.72L-.16 1.69C-.1 1.1-.2.6-.14 0Z", "#e0d8cf") + F("M-.5.22H.5V.3H-.5ZM-.5.4H.5V.44H-.5ZM-.5 1.3H.51V1.38H-.5ZM-.5 1.48H.51V1.52H-.5Z", "#8fabc4"))
          + teil(578.92, "fu-wsl", -.9, F("M-.15 0H.15L.17.62Q.18.72.08.77L-.3.87Q-.46.87-.45.72Q-.42.62-.3.6L-.15.54Z", "#f8f2e8") + F("M-.15 0H.15L.155.12H-.15ZM-.15.28H.16L.165.42H-.15ZM-.3.6L-.17.55Q-.1.7-.18.84L-.3.87Q-.46.87-.45.72Q-.42.62-.3.6Z", "#c8102e"))
          + teil(580.4, "fu-wsl fu-wsl-t", -1.1, dreh("fu-wsl-arm", -.45, .2, F("M-.5.02L-.92.66L-.56.92L-.4.66Z", "#efe8e0")) + dreh("fu-wsl-arm", .45, .2, F("M.5.02L.92.66L.56.92L.4.66Z", "#fdfaf4"), "--r:-16deg") + F("M-.5.02L-.24-.02Q0 .2.24-.02L.5.02L.52 1.86Q.26 1.98 0 1.88Q-.26 1.78-.52 1.88Z", "#c8102e") + F("M-.5.02L-.24-.02Q-.12.6-.24 1.1Q-.3 1.5-.2 1.82Q-.38 1.8-.52 1.88ZM.3.3Q.24.9.34 1.4L.3 1.93L.42 1.92Q.48 1 .3.3Z", "#9c1029") + F("M-.24-.02Q0 .2.24-.02L.3 0Q0 .32-.3 0Z", "#fdfaf4")
              + L("M-.1.62A.1.17 0 1 0-.1.96A.1.17 0 1 0-.1.62ZM.3.62H.12L.1.78Q.3.72.3.86Q.28 1 .09.95", "#fdfaf4", .075))
          + L("M575.25 43.28Q578.3 44.42 581.35 43.28", "#7d7266", .08) + klammer(576.12, 576.78, 577.55, 578.38, 578.92, 579.44, 580.02, 580.78); })(),
    css: `.fu-wsl{transform-box:view-box;transform-origin:0 0;animation:fu-wsl 6s ease-in-out var(--v) infinite}${kf("fu-wsl", 6, [[[0, 6], tf("skewX(-2deg)", mass(1))], [.9, tf("skewX(-15deg)", mass(1, .96))], [1.5, tf("skewX(-9deg)", mass(1))], [2.3, tf("skewX(-19deg)", mass(1, .93))], [3.4, tf("skewX(-3deg)", mass(1))], [4.2, tf("skewX(3deg)", mass(1))], [5.1, tf("skewX(-1deg)", mass(1))]])}
.fu-wsl-arm{animation:fu-wsl-arm .8s ease-in-out infinite alternate}@keyframes fu-wsl-arm{from{transform:rotate(-5deg)}to{transform:rotate(var(--r,22deg))}}
.fu-wsl-t{animation-duration:4s}`,
    kalender: { hinter: WALM_L } },
  // Drei Krähen: eine putzt sich, eine rückt der Brezel näher, die dritte schaut weg – und hat es trotzdem gemerkt
  { n: "kraehen", ort: "stadt", platz: "dach-r2", zeit: "hw", wetter: "sbrn",
    bild: brezel(735.35, 46.72, .42) + am(731.6, 47, .8, rabe("fu-kr-putz")) + `<g class="fu-kr-rueck">${am(733.55, 47, .8, rabe("fu-kr-blick"))}</g>`
      + am(736.95, 47, .86, `<g transform="scale(-1 1)">${rabe("fu-kr-wache", dreh("fu-kr-ruf", .84, -1.24, K(".82,-1.3 1.1,-1.24 1.34,-1.16! 1.06,-1.12 .84,-1.16", "#5b5660")))}</g>`),
    css: `.fu-kr-putz{animation:fu-kr-putz 12s ease-in-out infinite}${kf("fu-kr-putz", 12, [[[0, .4], tf(mass(-1), grad(-4))], [.7, tf(mass(-1), grad(11))], [1, tf(mass(-1), grad(6))], [1.3, tf(mass(-1), grad(11))], [1.6, tf(mass(-1), grad(7))], [1.9, tf(mass(-1), grad(11))], [2.6, tf(mass(-1), grad(0))], [[2.8, 7.6], tf(mass(1), grad(0))], [[7.8, 10], tf(mass(-1), grad(-4))], [10.3, tf(mass(-1), grad(11))], [10.7, tf(mass(-1), grad(6))], [11, tf(mass(-1), grad(11))], [12, tf(mass(-1), grad(-4))]])}
.fu-kr-rueck{animation:fu-kr-rueck 12s ease-in-out infinite}${kf("fu-kr-rueck", 12, [[[0, 1.2], tf(weg(0))], [1.35, tf(weg(.15, -.22))], [[1.5, 2.3], tf(weg(.3))], [2.45, tf(weg(.45, -.22))], [[2.6, 3.5], tf(weg(.6))], [3.65, tf(weg(.72, -.2))], [[3.8, 5.2], tf(weg(.85))], [5.4, tf(weg(.5, -.5))], [[5.6, 6], tf(weg(.15))], [6.15, tf(weg(.08, -.2))], [[6.3, 12], tf(weg(0))]])}
.fu-kr-blick{animation:fu-kr-blick 12s ease-in-out infinite}${kf("fu-kr-blick", 12, [[[0, 3.9], tf(mass(1), grad(0))], [[4.2, 4.9], tf(mass(1), grad(26))], [[5.2, 6.4], tf(mass(1), grad(-10))], [[6.6, 8.6], tf(mass(-1), grad(0))], [[8.8, 12], tf(mass(1), grad(0))]])}
.fu-kr-wache{animation:fu-kr-wache 12s ease-in-out infinite}${kf("fu-kr-wache", 12, [[[0, 4.3], tf(mass(-1), grad(-6))], [4.5, tf(mass(1), grad(-4))], [[4.8, 5.3], tf(mass(1), grad(10))], [5.5, tf(mass(1), grad(-4))], [[5.8, 6.3], tf(mass(1), grad(10))], [[6.8, 8.8], tf(mass(1), grad(0))], [[9, 12], tf(mass(-1), grad(-6))]])}
.fu-kr-ruf{animation:fu-kr-ruf 12s ease-in-out infinite}${kf("fu-kr-ruf", 12, [[[0, 4.5, 5.5, 6.5, 12], tf(grad(0))], [[4.8, 5.3], tf(grad(32))], [[5.8, 6.3], tf(grad(32))]])}`,
    kalender: { hinter: WALM_R } },
  // Dachterrasse: Zwei stoßen mit Weißwein an, einer hat dabei die Füße im Zuber
  { n: "dachterrasse", ort: "stadt", platz: "dach-r2", zeit: "s", wetter: "s",
    bild: am(724.45, 52, .6, (() => { const stuhl = s => { const X = d => pfad(d, s); return L(X("M-.72-3.3L-.5-1.66L.62-1.66M-.5-1.66L-.7-.06M.5-1.66L.62-.06"), "#7c8a86", .15) + L(X("M-.7-3.2L-.56-2.3"), "#a9b5b0", .24); };
        const gast = (s, o, h) => `<g transform="translate(${-s * 2.45} 0)">` + stuhl(s) + figur({ s, sitzen: true, schatten: false, armV: [s * 1.88, -3.92], klV: "fu-dte-arm", inHand: dreh("fu-dte-glas", s * 1.95, -3.92, glas({ s: -1, x: s * 2.17, y: -3.5, voll: .5 })), ...o }) + h + `</g>`;
        const nackt = [-.26, .26].map(x => beinbild({ x, y: -2.05, teil: "sitz", hose: HAUT[0], nackt: true, schuh: "", fern: x < 0 })).join("") + F("M-.4-2.28H1.1Q1.34-2.2 1.3-1.64H-.3Z", "#7f9bb3") + F("M-.4-1.84Q.4-1.72 1.28-1.78L1.3-1.64H-.3Z", "#64809a");
        return sonnenschirm({ s: -1, breite: 7.2, hoehe: 7.9, farbe: "#e3b64c" }) + `<g id="fu-dte-lb">${blumentopf({ s: -1, x: -4.55, pflanze: "lorbeer" })}</g><use href="#fu-dte-lb" transform="translate(8.35 0) scale(.84)"/>`
          + gast(-1, { mantel: "#c98b86", hose: "#efe6d8", kopf: "hut", hut: "#ead9b5", haar: "#7a5238", schuh: "#a5725a" }, "") + gast(1, { mantel: "#f3ede2", kurzarm: true, haar: "#8c8379", bart: "kurz", brille: true, beine: nackt }, F("M.55-.86H2.05L1.9 0H.7Z", "#8fb0c0") + F("M1.3-.86H2.05L1.9 0H1.4Z", "#6f93a6") + E(1.3, -.86, .76, .13, "#b7cdd6") + E(1.3, -.84, .62, .08, "#dcebf0"))
          + tisch({ s: -1, art: "bistro", breite: 1.9, hoehe: 2.5 }) + `<g class="fu-dte-kling">${funkelstern({ x: 0, y: -5.15, r: .85, farbe: "#fffdf0" })}</g>`; })()),
    css: `.fu-dte-arm{animation:fu-dte-arm 9s ease-in-out infinite}${kf("fu-dte-arm", 9, [[[0, 2.6], tf("rotate(calc(var(--fs,1) * 30deg))")], [3.6, tf("rotate(calc(var(--fs,1) * 0deg))")], [3.9, tf("rotate(calc(var(--fs,1) * 5deg))")], [[4.2, 5.6], tf("rotate(calc(var(--fs,1) * 1deg))")], [[6.8, 9], tf("rotate(calc(var(--fs,1) * 30deg))")]])}
.fu-dte-glas{animation:fu-dte-glas 9s ease-in-out infinite}${kf("fu-dte-glas", 9, [[[0, 2.6], tf("rotate(calc(var(--fs,1) * -30deg))")], [3.6, tf("rotate(calc(var(--fs,1) * 0deg))")], [3.9, tf("rotate(calc(var(--fs,1) * -5deg))")], [[4.2, 5.6], tf("rotate(calc(var(--fs,1) * -1deg))")], [[6.8, 9], tf("rotate(calc(var(--fs,1) * -30deg))")]])}
.fu-dte-kling{transform-box:fill-box;transform-origin:50% 50%;animation:fu-dte-kling 9s ease-out infinite}${kf("fu-dte-kling", 9, [[[0, 3.5], "transform:scale(.2,.2);opacity:0"], [3.8, "transform:scale(1,1);opacity:1"], [5.4, "transform:scale(.8,.8);opacity:.7"], [[6.2, 9], "transform:scale(.3,.3);opacity:0"]])}`,
    kalender: { hinter: FLACH_R } },
  // St. Quintin läutet: die große Glocke im geöffneten Schallfenster, die beiden kleinen oben in der Laterne gegeneinander
  { n: "glocken", ort: "stadt", platz: "dach-t", wetter: "sbrn",
    bild: F("M701.65 43.7V40.9H703.55V43.7Z", "#6d5f6b") + F("M701.65 43.7V40.9H701.9V43.7Z", "#564a56") + F("M701.65 41H703.55V41.24H701.65Z", "#a98266") + am(702.6, 41.15, .92, dreh("fu-gl-a", 0, 0, glocke("fu-gl-k")))
      + `<g class="k-ohne">` + [702.07, 703.13].map((x, i) => F(`M${f(x - .34)} 32.4V31.3Q${f(x - .3)} 31 ${x} 30.98Q${f(x + .3)} 31 ${f(x + .34)} 31.3V32.4Z`, "#6d5f6b") + am(x, 31.14, .4, dreh(i ? "fu-gl-c" : "fu-gl-b", 0, 0, glocke("fu-gl-k").replace(/<g class[\s\S]*?<\/g>/, "")))).join("") + `</g>`
      + [[1.75, .6], [3.1, .5], [4.5, .4]].map(([r, w], i) => `<path class="fu-gl-ton" style="--v:${f(i * .22)}s" fill="#fffdf2" d="${[-1, 1].map(s => pfad(`M${r} ${f(-r * .58)}Q${f(r + r * .36)} 0 ${r} ${f(r * .58)}Q${f(r + r * .36 - w)} 0 ${r} ${f(-r * .58)}Z`, s, 702.6, 42)).join("")}"/>`).join("")
      + am(700.4, 44.52, .62, vogel({ farbe: "#a3abb5", bauch: "#c9ced4", schnabel: "#c98a7a", fluegel: "#7f8894" })) + `<g class="fu-gl-huepf">${am(705.1, 44.52, .62, vogel({ s: -1, farbe: "#a3abb5", bauch: "#c9ced4", schnabel: "#c98a7a", fluegel: "#7f8894" }))}</g>`,
    css: `.fu-gl-a{animation:fu-gl-a 15s ease-in-out infinite}${laeuten("fu-gl-a", 15, 1, 11, 25)}.fu-gl-b{animation:fu-gl-b 15s ease-in-out infinite}${laeuten("fu-gl-b", 15, .7, 15, 15)}.fu-gl-c{animation:fu-gl-c 15s ease-in-out infinite}${laeuten("fu-gl-c", 15, .7, 15, -15)}
.fu-gl-k{animation:fu-gl-k 15s ease-in-out infinite}${laeuten("fu-gl-k", 15, 1, 11, -15, .18)}
.fu-gl-ton{transform-box:view-box;transform-origin:702.6px 42px;animation:fu-gl-ton 15s ease-out var(--v) infinite}${kf("fu-gl-ton", 15, [[0, tf(mass(.9, .9)) + ";opacity:0"], ...Array.from({ length: 5 }, (_, i) => [[1.9 + i * 2, tf(mass(.9, .9)) + ";opacity:0"], [2.5 + i * 2, tf(mass(1, 1)) + ";opacity:.95"], [3.85 + i * 2, tf(mass(1.1, 1.1)) + ";opacity:0"]]).flat(), [15, tf(mass(.9, .9)) + ";opacity:0"]])}
.fu-gl-huepf{animation:fu-gl-huepf 15s ease-in-out infinite}${kf("fu-gl-huepf", 15, [[0, tf(weg(0))], ...Array.from({ length: 5 }, (_, i) => [[2 + i * 2, tf(weg(0))], [2.15 + i * 2, tf(weg(0, -.42))], [2.3 + i * 2, tf(weg(0))]]).flat(), [15, tf(weg(0))]])}`,
    kalender: { hinter: TURM } },
  // Der große Wetterhahn: vergoldetes Blech, dreht sich ruckweise mit dem Wind. Die Sonne geht hinter dem Dom auf, also liegt links Norden.
  { n: "wetterhahn", ort: "stadt", platz: "dach-t", wetter: "sbrn",
    bild: am(702.5, 27.75, 1, F("M-.09 0L-.06-1.7H.06L.09 0Z", "#8f6428") + F(kreis(0, -.3, .25), "#dcae4e") + F(kreis(-.08, -.38, .09), "#fbeab8") + L("M-1.5-.95H1.5", "#a87a33", .12) + F(kreis(-1.5, -.95, .11) + kreis(1.5, -.95, .11), "#dcae4e")
      + L("M-1.66-.24V-.72L-1.34-.24V-.72M1.66-.64Q1.6-.74 1.5-.74Q1.34-.72 1.36-.6Q1.4-.5 1.52-.46Q1.68-.4 1.64-.3Q1.54-.18 1.34-.32", "#a87a33", .1)
      + `<g class="fu-wh-spatz">${am(1.28, -1, .46, vogel({ s: -1, farbe: "#86694f", bauch: "#dccbb4" }))}</g>`
      + `<g transform="translate(0 -1.75) scale(-.86 .86)">${dreh("fu-wh-kehr", 0, 0, L("M-2.3 .06H2.1", "#a87a33", .15) + F("M2-.24L2.7 .06L2 .36L2.16 .06Z", "#dcae4e") + F("M-2.7-.24H-2.16L-1.96 .06L-2.16 .36H-2.7L-2.5 .06Z", "#c8102e") + goldhahn)}</g>`),
    css: `.l-hahn{display:none}.fu-wh-kehr{animation:fu-wh-kehr 11s ease-in-out infinite}${kf("fu-wh-kehr", 11, [[[0, 1.1], tf(mass(1))], [1.35, tf(mass(.55))], [1.7, tf(mass(.72))], [1.95, tf(mass(.64))], [[2.5], tf(mass(-1))], [2.75, tf(mass(-.8))], [3, tf(mass(-1))], [3.2, tf(mass(-.94))], [[3.4, 6.2], tf(mass(-1))], [6.4, tf(mass(-.82))], [[6.7, 7.4], tf(mass(-1))], [7.9, tf(mass(.9))], [8.15, tf(mass(.7))], [8.4, tf(mass(1))], [8.6, tf(mass(.93))], [[8.8, 11], tf(mass(1))]])}
.fu-wh-spatz{transform-box:fill-box;transform-origin:50% 100%;animation:fu-wh-spatz 11s ease-in-out infinite}${kf("fu-wh-spatz", 11, [[[0, 1.9], tf(mass(1))], [[2.2, 3], tf(mass(1.08, .68))], [[3.5, 7.4], tf(mass(1))], [[7.7, 8.5], tf(mass(1.08, .68))], [[9, 11], tf(mass(1))]])}`,
    kalender: { hinter: TURM } },
  // Die Kuppel wird vergoldet: oben in aller Ruhe ein Feld nach dem anderen, in der Mitte geht ein Brett spazieren, das Vesper kommt am Seil
  { n: "geruest", ort: "stadt", platz: "dach-kuppel",
    bild: (() => { const P = [541.6, 544.35, 547.1], R = [45.3, 42.6, 39.9, 37.2], a = 541.25, b = 547.5, rohr = "#98a5b0", hell = "#d3dbe0";
        const dieFigur = (x, y, g, o) => am(x, y, g, figur({ schatten: false, ...o }));
        return F("M546.05 37.1C546.02 36.5 546.08 35.9 546.25 35.47Q546.42 34.85 546.62 34.5L546.8 34.62L546.95 34.2L547.15 34.4L547.34 34.05L547.5 34.35L547.68 34.2C547.42 35 547.28 36 547.24 37.1Z", "#dcb061") + F("M546.05 37.1C546.02 36.5 546.08 35.9 546.25 35.47L546.42 34.96L546.5 37.1Z", "#b98f4a") + F("M546.86 37.1C546.88 36.2 547 35.2 547.2 34.5L547.44 34.4C547.24 35.2 547.1 36.2 547.08 37.1Z", "#f8e2a2")
          // hintere Rohre, Bohlen, Leitern
          + L(P.map(x => `M${x + .42} 48V${x > 545 ? 37.4 : 34.9}`).join("") + `M${a} 44.3H${b}M${a} 41.6H${b}M${a} 38.9H${b}M${a} 36.1H545`, "#b6c0c8", .1) + L(["M541.95 47.8L543.2 45.3M542.5 47.8L543.75 45.3", "M544.9 45.2L546.1 42.6M545.45 45.2L546.65 42.6", "M541.95 42.5L543.2 39.9M542.5 42.5L543.75 39.9"].join(""), "#c79f6b", .11)
          + L([[542, 47.6, 45.3], [544.95, 45, 42.6], [542, 42.3, 39.9]].map(([x, y, o]) => [0, 1, 2, 3].map(i => `M${f(x + .12 + i * .3)} ${f(y - .25 - i * .6)}h.55`).join("")).join(""), "#c79f6b", .09)
          + F(R.map(y => rechteck(a, y, b - a, .3)).join(""), "#cfa873") + F(R.map(y => rechteck(a, y + .17, b - a, .13)).join(""), "#9d7a50")
          + hinher(am(0, 0, .46, figur({ gehen: true, mantel: "#dd8a4a", kopf: "helm", hut: "#f6f1e6", haut: HAUT[1], schatten: false, armH: [1.2, -4.1], hinten: F("M-2.7-4.5H3.3V-4.14H-2.7Z", "#dcb98a") + F("M-2.7-4.26H3.3V-4.14H-2.7Z", "#a98354") }), "fu-geht", "--fg:.46"), { von: 542.7, bis: 545.9, d: 15, y: 42.6, v: -1 })
          + dieFigur(545.5, 37.2, .48, { mantel: "#5f7f9f", hose: "#5f7f9f", schnitt: "pulli", kopf: "helm", hut: "#f4c542", bart: "kurz", armV: [1.5, -4], klV: "fu-ger-pinsel", inHand: L("M1.3-3.85L1.95-4.2", "#8a6238", .15) + F("M1.86-4.32L2.2-4.52Q2.42-4.42 2.3-4.2L1.98-4.06Z", "#f0cf7c"), armH: [-.1, -2.5] })
          + F("M544.5 36.72H544.95L544.9 37.2H544.55Z", "#b9c2c9") + F("M544.5 36.72H544.95V36.82H544.5Z", "#e9c469")
          // vordere Rohre: Ständer, Geländer, Diagonalen, Kupplungen, Fußplatten
          + L(P.map(x => `M${x} 48V${x > 545 ? 37 : 34.6}`).join("") + `M${a} 36.4H544.35M${a} 35.6H544.35M541.6 48L544.35 45.3M547.1 45.3L544.35 42.6M541.6 42.6L544.35 39.9M547.1 39.9L544.35 37.2M541.6 35H540.3`, rohr, .15) + L(P.map(x => `M${x + .04} 47.9V${x > 545 ? 37 : 34.6}`).join(""), hell, .05) + F(P.flatMap(x => R.map(y => rechteck(x - .14, y - .1, .28, .24))).join("") + P.map(x => rechteck(x - .3, 47.86, .6, .16)).join(""), "#7e8b96")
          // Vesper am Seil
          + `<clipPath id="fu-ger-cp"><path d="M538 35.1H541.4V50H538Z"/></clipPath><g clip-path="url(#fu-ger-cp)"><g class="fu-ger-korb">` + L("M540.3 24V45.3", "#8a7350", .08) + am(540.3, 46.6, .62, vesper) + `</g></g>` + F(kreis(540.3, 35.15, .24), "#7e8b96") + F(kreis(540.3, 35.15, .09), hell); })(),
    css: `.fu-ger-pinsel{animation:fu-ger-pinsel 7s ease-in-out infinite}${kf("fu-ger-pinsel", 7, [[[0, .6], tf(grad(0))], [1.3, tf(grad(-17))], [2, tf(grad(3))], [2.7, tf(grad(-17))], [3.4, tf(grad(3))], [4.1, tf(grad(-15))], [[4.8, 5.2], tf(grad(2))], [[5.8, 6.3], tf(grad(44))], [7, tf(grad(0))]])}
.fu-ger-korb{animation:fu-ger-korb 16s ease-in-out infinite}${kf("fu-ger-korb", 16, [[[0, 1], tf(weg(0))], [[7.5, 10.5], tf(weg(0, -8.6))], [[15, 16], tf(weg(0))]])}`,
    kalender: { hinter: KUPPEL } },
  // Ein Waldkauz auf dem Giebel dreht den Kopf bis ganz nach hinten und auf der anderen Seite wieder vor; dahinter nutzt eine Maus die Gelegenheit
  { n: "eule", ort: "stadt", platz: "dach-l2", zeit: "hw", wetter: "sbrn", stufe: 2,
    bild: `<g transform="translate(568.5 49) rotate(-33.7)"><g class="fu-ek-maus"><g transform="scale(.82)">` + L("M-.5-.1Q-.8-.2-.95-.02", "#a98a86", .06) + K("-.5,-.02 -.5,-.22 -.28,-.38 .08,-.34 .42,-.1! .3,-.01", "#8c8490") + F(kreis(.02, -.36, .1), "#b9a3a6") + F(kreis(.22, -.21, .035), "#2c2a2e") + `</g></g></g>`
      + am(568.5, 49.02, 1, kauz + F(kauzkopf, KAUZ.g) + F("M-.96-2.18A.96.84 0 0 0 .2-1.36Q-.5-1.6-.6-2.2Q-.66-2.7-.3-2.96Q-.94-2.8-.96-2.18Z", KAUZ.s) + F([[-.4, -2.6], [0, -2.7], [.4, -2.6], [-.5, -2.2], [-.1, -2.3], [.3, -2.25], [-.3, -1.85], [.15, -1.9], [.55, -1.95]].map(([x, y]) => `M${f(x - .08)} ${y}L${x} ${f(y + .2)}L${f(x + .08)} ${y}Z`).join(""), KAUZ.d) + F("M.5-2.85Q.92-2.6.93-2.1Q.8-2.5.5-2.85Z", KAUZ.l)
        + `<clipPath id="fu-ek-cp"><path d="${kauzkopf}"/></clipPath><g clip-path="url(#fu-ek-cp)">${dreh("fu-ek-gesicht", 0, -2.18, kauzgesicht)}</g>`),
    css: `.fu-ek-gesicht{animation:fu-ek-gesicht 13s ease-in-out infinite}${kf("fu-ek-gesicht", 13, [[[0, 2.2], tf(weg(0), mass(1)) + ";opacity:1"], [[2.8, 3.6], tf(weg(-.42), mass(.74)) + ";opacity:1"], [4, tf(weg(-1), mass(.1)) + ";opacity:1"], [4.01, tf(weg(-1), mass(.1)) + ";opacity:0"], [5.5, tf(weg(1), mass(.1)) + ";opacity:0"], [5.51, tf(weg(1), mass(.1)) + ";opacity:1"], [[6, 8.6], tf(weg(.42), mass(.74)) + ";opacity:1"], [8.85, tf(weg(1), mass(.1)) + ";opacity:1"], [8.86, tf(weg(1), mass(.1)) + ";opacity:0"], [9.1, tf(weg(-1), mass(.1)) + ";opacity:0"], [9.11, tf(weg(-1), mass(.1)) + ";opacity:1"], [[9.5, 13], tf(weg(0), mass(1)) + ";opacity:1"]])}
.fu-ek-auge{animation:fu-ek-auge 13s linear infinite}${kf("fu-ek-auge", 13, [[[0, .9, 1.15, 7, 7.25, 7.4, 7.65, 11, 11.3, 13], tf(mass(1))], [[1.02, 7.12, 7.52, 11.15], tf(mass(1, .08))]])}
.fu-ek-maus{animation:fu-ek-maus 13s linear infinite}${kf("fu-ek-maus", 13, [[[0, 3.9], tf(weg(-4.9), mass(1)) + ";opacity:0"], [4.1, tf(weg(-4.6), mass(1)) + ";opacity:1"], [5, tf(weg(-2.4), mass(1)) + ";opacity:1"], [[5.5, 7.9], tf(weg(-1.5), mass(1)) + ";opacity:1"], [8, tf(weg(-1.5), mass(-1)) + ";opacity:1"], [9, tf(weg(-4.7), mass(-1)) + ";opacity:1"], [[9.2, 13], tf(weg(-4.9), mass(-1)) + ";opacity:0"]])}`,
    kalender: { zeit: 2, hinter: GIEBEL_L } },
];
