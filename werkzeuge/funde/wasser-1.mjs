// Fundstücke auf dem Rhein. Im Wasserbild liegt der Horizont (die Uferkante) bei y = 0, nach unten kommt das Wasser näher.
// Stücke mit Platz "wasser-*" werden um x = 0 gezeichnet (bis etwa 20 breit) und bekommen den linken oder rechten Platz.
// Gemeinsame Bewegungen fürs Wasser stehen in hilfen.mjs: fu-treib (treiben), fu-glitz (Glitzerstreifen), fu-kiel (Kielwasser),
// fu-ring (Ringe auf dem Wasser).
import { f, am, dreh, fahrt, hinher, kopfbild, armbild, beinbild, rumpfform, pfad, TINTE, HAUT, kreis, L, F, E } from "./hilfen.mjs";
import { pendel, moewe, katze, schwan, aufWasser, spiegel, schaukel, treib, ueberWasser, ring, kiel, tropfen, bogen, welle, wasserlinie } from "./teile.mjs";

// ---- Werkzeug ----
// K: weiche geschlossene Formen durch Punkte "x,y x,y …" (mehrere mit | getrennt); ein ! hinter dem Punkt macht eine Ecke
const punkte = t => t.trim().split(/\s+/).map(p => { const [x, y, w] = p.replace("!", "").split(",").map(Number); return { x, y, w, e: p.endsWith("!") }; });
const weich = P => { const n = P.length, q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e) return [0, 0];
    const d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`;
  for (let i = 0; i < n; i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36; d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }
  return pfad(d); };
const K = t => t.split("|").map(x => weich(punkte(x))).join("");
// Schlauch entlang einer Mittellinie "x,y,breite …" (Hals, Fischleib); Breite 0 = Spitze
const schlauch = t => { const P = punkte(t), n = P.length, l = [], r = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / d * p.w / 2, ny = (b.x - a.x) / d * p.w / 2;
    if (!p.w) { l.push({ x: p.x, y: p.y, e: true }); return; } l.push({ x: p.x + nx, y: p.y + ny }); r.unshift({ x: p.x - nx, y: p.y - ny }); }); return weich([...l, ...r]); };
// Schrift aus wenigen Strichen (Grundlinie y, Höhe h) als Pfad zum Nachziehen
const ABC = { A: "0 1 .32 0 .64 1|.13 .68 .51 .68", B: "0 .5 .36 .5 .5 .25 .36 0 0 0 0 1 .42 1 .58 .76 .42 .5", E: ".5 0 0 0 0 1 .5 1|0 .5 .42 .5", I: ".12 0 .12 1", L: "0 0 0 1 .48 1", N: "0 1 0 0 .58 1 .58 0", O: ".18 0 .42 0 .6 .25 .6 .75 .42 1 .18 1 0 .75 0 .25 .18 0", P: "0 1 0 0 .4 0 .56 .25 .4 .52 0 .52", T: "0 0 .6 0|.3 0 .3 1", Z: "0 0 .56 0 0 1 .58 1" };
const schrift = (wort, x, y, h, luecke = .3) => [...wort].map(b => { const d = ABC[b].split("|").map(z => z.split(" ").map((n, i) => f(i % 2 ? y - h + n * h : x + n * h)).reduce((t, n, i) => t + (i ? i % 2 ? " " : "L" : "M") + n, "")).join(""); x += ({ I: .24, L: .48, E: .5 }[b] || .6) * h + luecke * h; return d; }).join("");

// ---- Papierschiff ---- Rumpf aus zwei Wänden mit Mittelfalz, darin das hochgefaltete Dreieck
const KAEFER = F(K("-.34,0! -.34,-.16 -.12,-.34 .14,-.28 .22,0!"), "#c8102e") + F(K(".16,0! .14,-.22 .32,-.22 .4,-.06 .36,0!"), TINTE) + F(kreis(-.16, -.2, .05) + kreis(.03, -.13, .05) + kreis(-.2, -.06, .045), TINTE) + L("M.34 -.18L.48 -.32", TINTE, .035);
const PAPIERSCHIFF = F("M-3.1 -1.52L-.4 -1.06L3.2 -1.72L1.6 -.5H-1.6Z", "#bfb9ae")
  + F("M.15 -3.75L-1.6 -.86L.45 -.5Z", "#fdfcf9") + F("M.15 -3.75L.45 -.5L1.85 -1Z", "#d9d3c8") + F("M.15 -3.75L.45 -.5L.68 -.54Z", "#c6c0b4")
  // Spalten und ein Bild auf dem Dreieck
  + L("M-.36 -2.6L.1 -2.56M-.5 -2.36L.12 -2.3M-.66 -2.1L.16 -2.02M-.8 -1.85L-.4 -1.81M-.96 -1.6L-.38 -1.54M-1.1 -1.35L-.36 -1.27", "#aab0b3", .09) + F("M-.2 -1.76L.22 -1.7L.28 -1.12L-.18 -1.18Z", "#9fb3bd") + F("M-.19 -1.34L-.02 -1.52L.1 -1.4L.18 -1.48L.27 -1.3L.28 -1.12L-.18 -1.18Z", "#7f958f")
  + L("M.62 -2.1L.98 -2.16M.66 -1.84L1.14 -1.94M.7 -1.58L1.3 -1.72M.74 -1.32L1.46 -1.5", "#aaa69f", .08)
  // Bordwände, unten zieht das Papier Wasser
  + F("M-3.1 -1.52L.45 -.74L.5 .5L-1.7 .4Z", "#f8f5ee") + F("M.45 -.74L3.2 -1.72L2 .3L.5 .5Z", "#dcd6cb") + F("M.45 -.74L3.2 -1.72L3.1 -1.55L.46 -.5Z", "#e9e4db")
  + F("M-2.2 -.24Q-1.7 -.3 -1.2 -.1T-.1 -.1T.47 -.08L.5 .5L-1.7 .4Z", "#d3d3cf") + F("M.47 -.08Q.9 -.3 1.3 -.18T2.35 -.36L2 .3L.5 .5Z", "#bcbcb8")
  + `<g transform="matrix(1 .17 0 1 0 0)">` + L(schrift("BONIBLATT", -2.34, -.34, .4, .18), "#37332f", .075) + L("M-2.3 -.16H.32", "#c8102e", .1) + `</g>` + L("M.8 -.5L2.4 -.98M.84 -.26L2.1 -.62", "#aaa69f", .08);

// ---- Gummiente ---- schaut nach rechts, Wasserlinie y = 0
const GUMMIENTE = (() => { const g = "#f2cb55", l = "#f8e196", s = "#dfae40", t = "#c69234";
  const kopf = "1.5,-4.85 2.45,-4.45 2.85,-3.55 2.6,-2.7 2,-2.2 1,-2.15 .3,-2.7 .08,-3.6 .5,-4.45";
  return F(K("-3.85,-3.05! -3.2,-2.5 -2.3,-2.12 -1.2,-2.2 0,-2.5 1.6,-2.5 2.8,-1.95 3.15,-1 2.85,-.1 2,.6 -1.6,.6 -2.8,-.1 -3.3,-1.1 -3.7,-2.2"), g)
    // Licht auf Rücken und Schwanz, Schatten am Bauch und unter dem Kopf
    + F(K("-3.85,-3.05! -3.2,-2.5 -2.3,-2.12 -1.2,-2.2 -.2,-2.45 -.9,-1.95 -2.2,-1.75 -3.2,-2.1"), l)
    + F(K("-3.52,-1.7 -2.75,-.72 -1.4,-.36 .2,-.3 1.9,-.5 3.14,-1.2 2.85,-.1 2,.6 -1.6,.6 -2.8,-.1 -3.3,-1.1"), s) + F("M-2.72 0Q0 -.5 2.84 -.06V.6H-2.5Z", t)
    + F(K("-.1,-2.5 .5,-2.2 1.4,-1.95 2.3,-2.1 2.75,-2 2.1,-1.5 1,-1.5 .2,-1.9"), s)
    // Flügel, als Wulst geprägt
    + F(K("-2.35,-1.5 -1.5,-1.88 -.5,-1.78 .3,-1.3 .42,-.85 -.1,-.62 -1,-.62 -1.7,-.8 -1.95,-1.15! -2.35,-1.2!"), s) + F(K("-2.35,-1.5 -1.5,-1.88 -.5,-1.78 .2,-1.38 -.1,-1.05 -.9,-.95 -1.6,-1.1 -2,-1.4"), l) + F(K("-2.2,-1.45 -1.4,-1.68 -.5,-1.6 .22,-1.2 .1,-.86 -.9,-.8 -1.55,-.96 -1.85,-1.28"), g)
    + F(K(kopf), g) + F(K("2.84,-3.5! 2.6,-2.7 2,-2.2 1,-2.15 .3,-2.7 .12,-3.3! .7,-2.86 1.4,-2.66 2.2,-2.84"), s) + F(K("1.5,-4.84 2.1,-4.66 2.25,-4.4 1.4,-4.35 .7,-3.85 .4,-3.3 .2,-3.85 .6,-4.52"), l)
    // Schnabel, Auge
    + F(K("2.5,-3.02! 3.2,-2.98 3.95,-3.1! 3.8,-2.72 3.2,-2.48 2.55,-2.58!"), "#b9562a") + F(K("2.46,-3.55 3,-3.72 3.5,-3.78 4.3,-3.92! 4.25,-3.4 3.7,-3.06 3,-2.95 2.42,-3.02"), "#e2823f") + F(K("2.6,-3.52 3.2,-3.66 4.3,-3.92! 4.2,-3.68 3.4,-3.44 2.7,-3.36"), "#f0a568")
    + E(1.98, -3.72, .3, .38, "#fdf6dc") + E(2.03, -3.7, .22, .29, TINTE) + E(2.1, -3.82, .07, .09, "#fff")
    // zwei Pflaster über Kreuz
    + [-38, 46].map((w, i) => `<g transform="translate(1.55 -1) rotate(${w})">` + F("M-.72 -.2H.72A.2 .2 0 0 1 .72 .2H-.72A.2 .2 0 0 1 -.72 -.2Z", i ? "#fbe9d6" : "#e6cdb2") + (i ? F("M-.27 -.2H.27V.2H-.27Z", "#eed3b8") + F(kreis(-.55, 0, .035) + kreis(-.7, .07, .035) + kreis(-.7, -.08, .035) + kreis(.55, 0, .035) + kreis(.7, .07, .035) + kreis(.7, -.08, .035), "#c9a684") : "") + `</g>`).join(""); })();

// ---- Fischsprung ---- ein Lachs, gerade entworfen (erst Länge mit dem Maul rechts, dann quer, Bauch positiv) und über den Rücken gebogen, wie er im Sprung liegt
const biege = t => K(t.replace(/(-?[\d.]+),(-?[\d.]+)/g, (_, s, n) => { const w = s / 5, r = 5 - n; return f(r * Math.sin(w)) + "," + f(5 - r * Math.cos(w)); }));
const LACHS = pendel(-2.2, .52, F(biege("-2.2,-.2! -2.75,-.66 -3.45,-1.4! -3.25,-.55 -3.12,0 -3.25,.55 -3.45,1.45! -2.75,.72 -2.2,.22!"), "#6b8591") + F(biege("-2.5,-.3! -3,-.78 -3.4,-1.32! -3.1,-.4 -2.95,0 -3.1,.5 -3.38,1.34! -2.95,.35 -2.75,0"), "#4a6473"), 13, .14)
  // Rücken-, Fett-, Bauch- und Afterflosse gespreizt
  + F(biege("1.05,-.6! .85,-1.2 .3,-1.62! .1,-1.2 -.2,-.62!|-1.45,-.38! -1.75,-.76 -2.05,-.72! -1.85,-.28!"), "#4a6473") + F(biege("-.1,.6! -.45,1.12 -1,1.35! -.9,.9 -.65,.5!|-1.2,.4! -1.55,.92 -2.1,1.06! -2,.62 -1.75,.28!"), "#6b8591")
  + F(biege("2.95,.02 2.5,-.33 1.9,-.55 1,-.74 0,-.76 -1,-.56 -1.8,-.32 -2.35,-.22! -2.35,.24! -1.8,.32 -1,.54 0,.76 1,.78 1.9,.62 2.55,.36! 2.3,.16!"), "#a9bdc4") + F(biege("2.95,.02! 2.5,-.33 1.9,-.55 1,-.74 0,-.76 -1,-.56 -1.8,-.32 -2.35,-.22! -2.35,-.04! -1.6,-.12 -.6,-.27 .5,-.36 1.5,-.3 2.3,-.1"), "#4a6473")
  + F(biege("1.6,-.1 .6,-.16 -.8,-.06 -2.1,.04 -.8,.14 .6,.12"), "#d8aaa0") + F(biege("2.5,.38! 2,.34 1.2,.36 0,.38 -1.2,.3 -2.35,.14! -2.35,.24! -1.8,.32 -1,.54 0,.76 1,.78 1.9,.62"), "#f4f0e6")
  // offenes Maul: Unterkiefer mit Haken, Kiemendeckel, Auge, Brustflosse, Tupfen
  + F(biege("2.3,.16! 2.95,.4 2.9,.58! 2.4,.52 2.05,.52!"), "#dfe3de") + F(biege("2.95,.02! 2.2,.14 2.9,.4! 2.55,.2"), "#7a4b48") + F(biege("1.78,-.46! 2.02,0 1.78,.5! 1.66,.46! 1.84,0 1.64,-.44!"), "#6b8591") + F(biege("1.5,.34! 1.15,1 .45,1.42! .62,.85 1.05,.4!"), "#6b8591") + F(biege("1.5,.34! 1.05,.75 .45,1.42! .62,.85 1.05,.4!"), "#4a6473")
  + F(biege("1.25,-.5 1.33,-.42 1.25,-.34 1.17,-.42|.7,-.58 .78,-.5 .7,-.42 .62,-.5|.15,-.5 .24,-.41 .15,-.32 .06,-.41|-.4,-.52 -.32,-.44 -.4,-.36 -.48,-.44|-.95,-.36 -.87,-.28 -.95,-.2 -1.03,-.28"), "#2f4553") + (([x, y]) => F(kreis(x, y, .17), "#f4f0e6") + F(kreis(x + .03, y, .1), TINTE))([2.18, .36]);
// Libelle mit zwei Flügelpaaren, das ferne blasser; der lange Hinterleib zeigt nach links
const LIBELLE = `<g class="fu-fischsprung-fluegel">` + F(K("-.05,-.1! -.55,-.62 -1.25,-.98 -1.5,-.86 -1.2,-.6 -.5,-.25|.2,-.12! .3,-.75 .75,-1.35 .98,-1.3 .92,-.95 .5,-.35"), "#c9dbe1", `opacity=".8"`) + F(K("-.02,-.08! -.6,-.38 -1.35,-.55 -1.55,-.38 -1.3,-.22 -.5,-.08|.18,-.1! .55,-.6 1.15,-1 1.38,-.88 1.2,-.55 .6,-.15"), "#f3f7f7") + L("M-.1 -.12Q-.8 -.35 -1.45 -.42M.22 -.12Q.7 -.6 1.28 -.86", "#9db8c2", .05) + `</g>`
  + F(K("-1.75,.2 -1.1,0 -.3,-.1 .1,-.16 .4,-.06 .3,.12 0,.14 -.5,.06 -1.1,.12 -1.72,.3"), "#5f8a98") + F(K("-1.75,.3 -1.1,.1 -.4,.05 .1,.13 .3,.12 0,.15 -.5,.09 -1.1,.14"), "#41636f") + F(kreis(.5, -.02, .17), "#41636f") + F(kreis(.55, -.06, .06), "#c9dbe1") + L("M.05 .12L.12 .34M.2 .1L.32 .3", "#41636f", .05);
// Wasserkrone: fünf ungleiche Zungen, nach außen gebogen, am Fuß kühl; die Tropfen fliegen weiter als das Wasser
const KRONE = F(K("-1.3,.16! -1.55,-.35 -2.25,-.75! -1.5,-.72 -1.02,-.35 -1.02,-1.05 -1.5,-1.85! -.72,-1.35 -.42,-.5 -.2,-1.35 -.32,-2.7! .28,-1.75 .4,-.55 .72,-1.1 1.35,-1.5! 1.08,-.9 1,-.32 1.4,-.55 2.05,-.55! 1.6,-.2 1.35,.16! 0,.36"), "#fdfdfb") + F(K("-1.3,.16! -1,-.12 -.72,-.5 -.5,-.1 -.25,-.02 0,-.75 .2,-.08 .5,-.1 .8,-.4 .95,-.06 1.35,.16! 0,.36"), "#b4cfdd");
const SPRITZER = F(kreis(-2, -1.35, .15) + kreis(-1.25, -2.35, .11) + kreis(-.55, -3.15, .13) + kreis(.45, -2.35, .1) + kreis(1.05, -2, .15) + kreis(1.95, -1.15, .11) + kreis(2.35, -.95, .08), "#fdfdfb");
// Tropfen, die dem Lachs vom Schwanz perlen
const PERLEN = F([[0, 0, .19], [.34, .62, .13], [-.3, .95, .15], [.12, 1.5, .1]].map(([x, y, r]) => `M${x} ${f(y - r * 2.2)}Q${f(x + r)} ${f(y - r * .5)} ${f(x + r)} ${y}A${r} ${r} 0 0 1 ${f(x - r)} ${y}Q${f(x - r)} ${f(y - r * .5)} ${x} ${f(y - r * 2.2)}Z`).join(""), "#fdfdfb");

// ---- Flaschenpost ---- Rheingauer Schlegelflasche, liegend gezeichnet (Hals nach rechts)
const POSTFLASCHE = F("M-2.6 -.5Q-2.6 -.78 -2.3 -.78H-.1C.9 -.76 1.3 -.42 1.95 -.32L2.85 -.28V.28L1.95 .32C1.3 .42 .9 .76 -.1 .78H-2.3Q-2.6 .78 -2.6 .5Z", "#8fc1a2") + F("M-2.6 -.5Q-2.6 -.78 -2.3 -.78Q-2.05 -.4 -2.05 0T-2.3 .78Q-2.6 .78 -2.6 .5Z", "#6fa588")
  // eingerolltes Blatt mit Siegelband
  + F("M-1.85 -.46L.35 -.5Q.52 0 .35 .5L-1.85 .46Q-1.68 0 -1.85 -.46Z", "#f8f1e0") + F("M-1.78 .14L.43 .12Q.42 .34 .35 .5L-1.85 .46Q-1.78 .3 -1.78 .14Z", "#ddd2ba") + E(.35, 0, .17, .5, "#cdbf9f") + E(.35, 0, .09, .28, "#f8f1e0") + F("M-.95 -.48H-.62Q-.5 0 -.62 .48H-.95Q-.83 0 -.95 -.48Z", "#c8102e")
  // Glas davor: Schatten unten, Licht oben, Mündung und Korken
  + F("M-2.3 .78H-.1C.9 .76 1.3 .42 1.95 .32L2.85 .28V.1L1.9 .14C1.2 .22 .8 .5 -.1 .52H-2.5Q-2.55 .78 -2.3 .78Z", "#5f967a", `opacity=".8"`) + F("M-2.2 -.66H-.1C.7 -.64 1.2 -.4 1.7 -.28Q1 -.38 .5 -.46T-2.2 -.52Z", "#eef8f0", `opacity=".9"`)
  + F("M2.82 -.24H3.55Q3.66 0 3.55 .24H2.82Z", "#c2925f") + F("M2.82 .06H3.6L3.55 .24H2.82Z", "#9a6d42") + F("M2.5 -.4H2.9V.4H2.5Z", "#7fb394") + F("M2.5 .12H2.9V.4H2.5Z", "#5f967a");

// ---- Polizeiboot ---- Wasserschutzpolizei: Mitte bei x = 0, Wasserlinie y = 0, Bug rechts
const POLIZEIBOOT = (() => { const w = "#f7f5ef", ws = "#d6dade", b = "#3d6796", bs = "#2b4a72", g = "#dbe07a", glas = "#7d9cad", glasL = "#b9cfd8";
  // beschlagnahmt: ein Flamingo zum Aufblasen
  const flamingo = F(K("-5.25,-1.5 -5.1,-2.02 -4.2,-2.12 -3.3,-2 -3.1,-1.5"), "#e0939f") + F(K("-5,-1.75 -4.9,-2.02 -4.2,-2.12 -3.5,-2.04 -4.2,-1.95"), "#f3bcc3") + F(schlauch("-3.55,-1.7,.42 -3.28,-2.25,.36 -3.55,-2.8,.32 -3.66,-3.3,.34 -3.3,-3.62,.44 -3.02,-3.5,.4"), "#e0939f") + F(schlauch("-3.68,-2.6,.1 -3.8,-3.2,.12 -3.5,-3.66,.12 -3.2,-3.74,.06"), "#f3bcc3")
    + F(K("-3,-3.66! -2.7,-3.46 -2.66,-3.12! -2.88,-3.2 -3.02,-3.3!"), "#fbf6ea") + F(K("-2.78,-3.4! -2.66,-3.12! -2.84,-3.18!"), TINTE) + F(kreis(-3.2, -3.58, .06), TINTE);
  return `<g transform="translate(-.84 -.22) scale(.85)">${flamingo}</g>`
    // Reling achtern, Flagge
    + L("M-5.7 -1.2V-2.1H-2.9M-4.9 -1.2V-2.1M-4 -1.2V-2.1", "#aab2b8", .09) + L("M-5.75 -1.2L-6.05 -3.3", "#8d867b", .11) + dreh("fu-pz-fahne", -6, -3.1, F("M-6.03 -3.25Q-6.5 -3.42 -6.9 -3.2T-7.6 -3.25L-7.55 -3L-5.99 -2.97Z", "#4a4540") + F("M-6 -2.98Q-6.5 -3.15 -6.87 -2.95T-7.55 -3L-7.5 -2.75L-5.97 -2.7Z", "#c8453f") + F("M-5.97 -2.71Q-6.45 -2.88 -6.84 -2.68T-7.5 -2.75L-7.45 -2.5L-5.94 -2.43Z", "#e3b94e"))
    // Mast mit Radar und Antennen
    + F("M-1.5 -4.1L-1.15 -5.9H-.85L-.5 -4.1Z", ws) + L("M-1.25 -5.2H-.1M-1.02 -5.9V-7.1M-1.7 -4.2L-2.1 -6.2", "#8f99a1", .09) + dreh("fu-pz-radar", -.1, -5.4, F("M-.95 -5.55H.75Q.85 -5.4 .75 -5.28H-.95Q-1.05 -5.4 -.95 -5.55Z", "#fdfcf9") + F("M-.95 -5.4H.8L.75 -5.28H-.95Z", "#b9c2c9"))
    // Aufbau mit schrägen Scheiben
    + F("M-2.9 -1.1V-3.7Q-2.9 -4.1 -2.5 -4.15H2.15Q2.4 -4.15 2.55 -3.95L3.6 -2.2L4.1 -1.1Z", w) + F("M-2.9 -2.05H3.68L4.1 -1.1H-2.9Z", ws) + F("M-3.15 -4.1H2.5Q2.75 -4.1 2.7 -4.28L2.3 -4.36H-2.85Q-3.15 -4.32 -3.15 -4.1Z", "#fdfcf9") + F("M-3.15 -4.1H2.62L2.5 -3.94H-2.85Z", "#a9b2b9")
    + F("M-2.45 -3.7H-1.25V-2.35H-2.45ZM-.95 -3.7H.45V-2.35H-.95ZM.8 -3.7H2.2L3.05 -2.35H.8Z", glas) + F("M-2.45 -3.7H-1.9L-2.45 -2.9ZM1.5 -3.7H2.2L2.5 -3.22L2.1 -2.35H.95Z", glasL)
    + `<g transform="translate(1.35 -3.08) scale(.72)">` + F("M-.95 1.02C-.9 .6 -.6 .42 -.36 .4L.24 .46C.5 .5 .66 .7 .68 1.02Z", "#35496b") + kopfbild({ hals: true, kopf: "kappe", hut: "#35496b", haar: "#6b4a2e", haut: HAUT[0] }) + `</g>` + F("M.8 -2.42H3L3.1 -2.2H.8Z", w) + F("M2.35 -3.7H2.5L3.45 -2.1H3.2Z", "#fdfcf9")
    // Blaulicht
    + F("M.75 -4.34H1.95V-4.5H.75Z", "#8f99a1") + F("M.85 -4.5V-4.75Q.85 -5 1.1 -5H1.6Q1.85 -5 1.85 -4.75V-4.5Z", "#3f74c4") + `<g class="fu-pz-licht">` + F(kreis(1.35, -4.75, 1.3, 1.05) + kreis(1.35, -4.75, .8, .66), "#9dbdf3", `opacity=".22"`) + F("M.95 -4.5V-4.72Q.95 -4.9 1.12 -4.9H1.58Q1.75 -4.9 1.75 -4.72V-4.5Z", "#dceaff") + `</g>`
    // Rumpf mit Sprung: Deckskante, Blau, Leuchtstreifen, Schatten
    + F("M-6 -1.25C-3 -1.1 2 -1.05 4.2 -1.3Q5.8 -1.5 7.3 -1.95Q6.5 -.6 5.3 .45H-5.8Q-6.1 -.4 -6 -1.25Z", b) + F("M-6.02 -.12Q0 .08 5.95 -.18L5.3 .45H-5.8Q-5.98 .1 -6.02 -.12Z", bs) + F("M-6 -1.32C-3 -1.18 2 -1.12 4.2 -1.37Q5.8 -1.58 7.35 -2.05L7.2 -1.76Q5.8 -1.33 4.2 -1.14C2 -.9 -3 -.95 -6.03 -1.08Z", "#fdfcf9")
    + F("M3.4 -1.07L4.5 -1.18L3.35 .3H2.1ZM5 -1.25L5.55 -1.35L4.3 .3H3.8Z", g) + F("M-6.05 -.42Q-4.5 -.34 -3.3 -.32V-.04Q-4.7 -.06 -6.03 -.14Z", g) + L(schrift("POLIZEI", -2.6, -.24, .58, .36), "#fdfcf9", .135)
    // Reling am Bug, Fender, Rettungsring
    + L("M3.9 -1.32V-2.2Q5.4 -2.35 6.9 -2.85L7.1 -2.02M4.95 -1.42V-2.3M6 -1.66V-2.54", "#aab2b8", .09) + L("M-5.3 -1.15V-.55M-3.9 -1.1V-.5", "#5b5650", .05) + F("M-5.48 -.6Q-5.3 -.72 -5.12 -.6V.1Q-5.3 .2 -5.48 .1ZM-4.08 -.55Q-3.9 -.67 -3.72 -.55V.14Q-3.9 .24 -4.08 .14Z", "#4a4540"); })();
const GISCHT = F("M5.05 .3C5.5 -.1 6 -.62 6.7 -.5C7.2 -.4 7.5 0 8.1 .28C7.4 .22 7 .1 6.75 .3Q5.9 .55 5.05 .3Z", "#fff", `opacity=".95"`) + F("M5.9 .1Q6.5 -.2 6.9 .05Q6.5 .05 6.2 .28Z", "#c6dcea");
// ---- Ruderachter ---- Alle acht sitzen mit dem Rücken zum Bug. Weil sie im genau gleichen Zug rudern, bewegt sich die ganze Mannschaft als EINE Zeichnung:
// Scheren um die Sitzlinie legt alle Oberkörper zugleich vor und zurück, Scheren um die Dollen zieht alle Riemen durch.
const ACHT = [0, 1, 2, 3, 4, 5, 6, 7], ACHTER = (() => { const X = i => -5.3 + i * 1.55, alle = (d, w = ACHT) => w.map(i => pfad(d, 1, X(i), 0)).join("");
  const teint = [[0, 2, 5], [1, 4, 7], [3, 6]], haare = [[0, 3], [1, 5, 7], [2, 4, 6]], ht = ["#4a3a2e", "#c79a58", "#2f2a29"];
  const gesicht = "M-.52-2.52C-.56-2.72-.42-2.92-.16-2.94C.14-2.96 .3-2.76 .3-2.5C.3-2.24 .16-2.1 .1-2.06V-1.8H-.24V-2.02C-.4-2-.5-2.06-.5-2.22L-.62-2.36Z", haar = "M-.52-2.72C-.58-2.96-.34-3.1-.06-3.08C.26-3.06 .4-2.84 .36-2.56C.34-2.4 .28-2.28 .2-2.22Q.18-2.34 .12-2.46C.06-2.6-.02-2.52-.06-2.46Q-.06-2.62-.14-2.7Q-.34-2.76-.52-2.72Z";
  const koerper = F(alle("M-.34-1.94Q0-2.06 .26-1.92Q.5-1.76 .46-1.3Q.42-.9 .34-.5H-.38Q-.3-.9-.42-1.3Q-.5-1.76-.34-1.94Z"), "#cf4650") + F(alle("M.06-1.99Q.5-1.9 .46-1.3Q.42-.9 .34-.5H.02C.14-1 .2-1.5 .06-1.99Z"), "#a83341") + F(alle("M-.43-1.42Q0-1.26 .47-1.4L.46-1.2Q0-1.06-.41-1.22Z"), "#fbf6ee");
  const koepfe = teint.map((w, i) => F(alle(gesicht, w), [HAUT[0], HAUT[1], HAUT[3]][i])).join("") + haare.map((w, i) => F(alle(haar, w), ht[i])).join("") + F(ACHT.map(i => kreis(X(i) + .06, -2.4, .09, .12)).join(""), "#c98f72") + F(ACHT.map(i => kreis(X(i) - .36, -2.5, .05)).join("") + alle("M-.54-2.2Q-.44-2.16-.34-2.22L-.36-2.18Q-.46-2.12-.54-2.2Z"), TINTE);
  const arme = L(ACHT.map(i => `M${f(X(i) - 1)} -1.06L${f(X(i) - .84)} -.7`).join(""), "#efe6d6", .12) + F(alle("M-.2-1.9C.02-1.96 .18-1.8 .12-1.6Q-.3-1.1-.86-.92L-.94-1.08Q-.5-1.36-.3-1.66Z"), HAUT[0]) + F(alle("M-.3-1.9C0-2 .24-1.86 .14-1.58L-.06-1.34L-.36-1.56Z"), "#e0606a");
  const riemen = L(ACHT.filter(i => i % 2 === 0).map(i => `M${f(X(i) - .64)} 0V1.3`).join(""), "#efe6d6", .11) + F(alle("M-.78 1.16L-.52 1.16L-.46 1.86L-.84 1.86Z", [0, 2, 4, 6]), "#c8102e");
  const fern = F(alle("M-.86-1.04L-.2-1.12V-1.05L-.86-.97ZM-1.3-1.08L-.84-1.1V-.9L-1.3-.92Z", [1, 3, 5, 7]), "#c49aa0");
  // Steuerfrau mit Kappe und Sprechgarnitur, Blick nach vorn
  const steuer = `<g transform="translate(-7.9 .1)">` + F("M-.4-1.5Q-.1-1.72 .22-1.52Q.46-1.3 .42-.5H-.5Q-.56-1.2-.4-1.5Z", "#4f7396") + F("M-.4-1.5L-.16-1.62Q-.3-1.1-.2-.5H-.5Q-.56-1.2-.4-1.5Z", "#3b5977") + F("M.02-1.4L.3-1.24L.78-.84L.66-.7L.02-1Z", "#62879f") + `<g transform="translate(-.02 -2.02) scale(.66)">${F(K("-.5,-.3 -.95,-.2 -1.15,.4 -1.05,.95! -.8,.5 -.5,.2"), "#8a5a34")}${kopfbild({ kopf: "kappe", hut: "#fbf6ee", haar: "#8a5a34", hals: true })}</g>` + L("M.02 -1.96Q.14 -1.72 .38 -1.74", "#57524c", .04) + `</g>`;
  // Galionsfigur: eine Ente fährt auf dem Vorschiff mit
  const ente = F(K("7.5,-.95! 7.95,-.9 8.4,-1 8.75,-.8 8.6,-.42 7.9,-.4 7.62,-.6"), "#8a6a48") + F(K("7.95,-.82 8.3,-.84 8.4,-.62 7.95,-.55 7.66,-.78!"), "#6d5138") + F(K("8.42,-.86 8.42,-1.2 8.66,-1.38 8.9,-1.24 8.88,-1.04 8.76,-.92 8.76,-.7 8.5,-.62"), "#3f6b56") + F("M8.42 -.92L8.78 -.9L8.77 -.8L8.44 -.8Z", "#f6f0e4") + F("M8.86 -1.24L9.2 -1.1L8.86 -1.04Z", "#dcb04a") + F(kreis(8.72, -1.2, .04), TINTE);
  const rumpf = F("M-9.5 -.42Q-8.6 -.62 -7.9 -.64H7.4Q8.8 -.6 10 -.24Q8.7 .14 7 .22H-7.4Q-8.8 .1 -9.5 -.42Z", "#fbf8f1") + F("M-9.3 -.3Q0 .02 9.7 -.3Q8.6 .14 7 .22H-7.4Q-8.7 .1 -9.3 -.3Z", "#ccd2d6") + F("M-9 -.38Q0 -.2 9.2 -.36L9 -.28Q0 -.08 -8.8 -.26Z", "#c8102e") + F(kreis(10, -.24, .15), "#fdfcf9") + F(ACHT.map(i => pfad("M-.98-.62H-.3L-.44-.82H-.84Z", 1, X(i), 0)).join(""), "#8f99a1");
  return { koerper, koepfe, arme, riemen, fern, steuer, ente, rumpf, pfuetzen: F([0, 2, 4, 6].map(i => kreis(X(i) - 1.7, 1.2, .62, .17) + kreis(X(i) - 1.7, 1.18, .46, .09)).join(""), "#fff", `fill-rule="evenodd"`) }; })();
// Ein Schlag dauert 2,2 s: bis 38 % Durchzug, dann Ausheben und gemächlich vorrollen. Die Werte passen Schulter, Hand und Kopf aufeinander ab.
const RUDERZUG = (() => { const kf = (n, auslage, endzug, hoch = "") => `.fu-ra-${n}{animation:fu-ra-${n} 2.2s linear infinite}@keyframes fu-ra-${n}{0%,100%{transform:${auslage};animation-timing-function:cubic-bezier(.4,0,.5,1)}38%{transform:${endzug}}44%{transform:${hoch ? endzug.replace("1,1)", hoch) : endzug};animation-timing-function:ease-in-out}94%{transform:${hoch ? auslage.replace("1,1)", hoch) : auslage}}}`;
  return [kf("leib", "translate(-.35px,0) skewX(20deg)", "translate(.35px,0) skewX(-16deg)"), kf("kopf", "translate(-1.1px,.12px)", "translate(.92px,.05px)"), kf("arm", "translate(-1.11px,0) skewX(-3.8deg)", "translate(1.2px,0) skewX(11.3deg)"),
    kf("riemen", "skewX(36deg) scale(1,1)", "skewX(-34deg) scale(1,1)", "1,.74)"), kf("fern", "translate(.95px,0)", "translate(-.9px,0)"), kf("zug", "translate(-.14px,0)", "translate(.16px,0)"),
    ".fu-ra-pf{animation:fu-ra-pf 2.2s linear infinite}@keyframes fu-ra-pf{0%,34%{transform:translate(0,0);opacity:0}40%{opacity:.85}100%{transform:translate(-5px,0);opacity:0}}"].join("\n"); })();
// ---- Stehpaddlerin ---- steht barfuß auf dem Brett; Oberkörper, Arme und Paddel gehören zusammen und klappen aus der Hüfte (0, -2.05)
const PADDLERIN = (() => { const haut = HAUT[0], mantel = "#e58a52", oben = [1.24, -4.92], unten = [1.42, -3.1];
  const stange = L("M1.1 -5.02L1.5 -5.12M1.3 -5.05L2.06 .62", "#4f4a46", .13) + F(K("1.92,.1! 2.2,.06! 2.42,.5 2.5,1.3 2.34,1.56 2.1,1.56 1.9,1.3 1.86,.6"), "#f4efe4") + F(K("2.06,.08! 2.2,.06! 2.42,.5 2.5,1.3 2.34,1.56 2.24,1.5 2.3,.9"), "#cfd0cd");
  const beine = beinbild({ x: -.3, y: -2.05, hose: haut, nackt: true, fern: true, schuh: "" }) + beinbild({ x: .28, y: -2.05, hose: haut, nackt: true, schuh: "" }) + F(K("-.62,-2.2! .62,-2.2! .6,-1.5 .55,-1.12! -.02,-1.1! -.1,-1.4 -.16,-1.12! -.64,-1.14! -.66,-1.6"), "#41597a") + F(K("-.62,-2.2! -.3,-2.2! -.3,-1.13! -.64,-1.14! -.66,-1.6"), "#2f4460");
  const fern = armbild({ von: [-.2, -3.65], bis: oben, mantel, haut, kurzarm: true, fern: true }), nah = armbild({ von: [.34, -3.62], bis: unten, mantel, haut, kurzarm: true });
  const leib = F("M-.28 -4.6L-.34 -3.86Q0 -3.5 .3 -3.9L.3 -4.3Z", "#cca88e") + F(rumpfform(), mantel) + F(K("-.3,-4.02! -.66,-3.8 -.68,-3.3 -.6,-2.7 -.7,-1.97! -.26,-1.91! -.3,-2.5 -.16,-3.1 -.3,-3.6"), "#c9733f") + F("M-.28 -4.03Q0 -3.66 .28 -3.98L.22 -4Q0 -3.78 -.24 -4.06Z", "#c9733f") + kopfbild({ x: .08, y: -4.66, kopf: "zopf", haar: "#7a4e30", haut, band: "#c8102e" });
  return { beine, fern, nah, stange, leib }; })();
const BRETT = F("M-5.2 -.42Q-3 -.66 .6 -.66Q3.6 -.64 5.3 -1.06Q4.5 -.1 2.9 .14H-3.9Q-4.9 .02 -5.2 -.42Z", "#f7f3ea") + F("M-5.16 -.36Q-3 -.3 .6 -.3Q3.8 -.32 5.1 -.86Q4.4 -.1 2.9 .14H-3.9Q-4.9 .02 -5.16 -.36Z", "#5d93a6") + F("M-5 -.16Q0 -.02 4.5 -.34Q3.9 .02 2.9 .14H-3.9Q-4.7 .06 -5 -.16Z", "#3f7186") + F("M-2.3 -.64Q-.8 -.68 .9 -.66L1 -.56H-2.2Z", "#b9b4aa");
// ---- Schwanentretboot ---- aus glattem Kunststoff, mit Naht, aufgemaltem Auge und Bootsnummer
const TRETSCHWAN = (() => { const w = "#fbfaf6", s = "#d9dee4", t = "#b9c2cd", naht = "#a9b3bf";
  const leute = (x, y, g, o, farbe, dunkel, mehr = "") => `<g transform="translate(${x} ${y}) scale(${g})">` + F(K("-.72,2.4! -.74,1.3 -.5,.72 0,.56 .44,.74 .62,1.3 .6,2.4!"), farbe) + F(K("-.72,2.4! -.74,1.3 -.5,.72 -.24,.62 -.36,1.3 -.2,2.4!"), dunkel) + kopfbild({ hals: true, ...o }) + mehr + `</g>`;
  return { hinten: F(K("-4.6,-1.5! -3.6,-2.6 -1.4,-2.9 1.4,-2.5 2.4,-1.3!"), t)
      + leute(.55, -3.9, .92, { kopf: "kurz", haar: "#3a302a", haut: HAUT[1], bart: "kurz", brille: true }, "#7fa08c", "#64866f")
      + leute(-.95, -3.72, .92, { kopf: "lang", haar: "#a5673c", haut: HAUT[0] }, "#d9a24e", "#b98238"),
    hals: F(schlauch("3,-.8,2 4.1,-1.9,1.3 4.35,-3.2,.95 3.75,-4.6,.84 3.6,-5.7,.86 4.2,-6.55,1 4.7,-6.6,1"), w) + F(schlauch("2.9,-1.3,.6 3.72,-2.1,.34 3.96,-3.2,.26 3.36,-4.6,.2 3.24,-5.7,.16 3.7,-6.5,.1"), s) + F(K("3.9,-6.9 4.5,-7.3 5.25,-7.1 5.6,-6.55 5.3,-6.05 4.5,-5.95 3.95,-6.3"), w) + F(K("4.1,-6.2 4.8,-6.25 5.5,-6.35 5.3,-6.05 4.5,-5.95"), s)
      + F(K("5.35,-6.85! 6,-6.5 6.95,-5.95! 6.6,-5.68 5.9,-5.85 5.3,-6.12!"), "#e08a45") + F(K("5.34,-6.3! 6.1,-6.1 6.95,-5.95! 6.6,-5.68 5.9,-5.85 5.3,-6.12!"), "#b9642c") + F(K("4.95,-6.75! 5.3,-7.02 5.56,-6.84 5.62,-6.5 5.44,-6.1 5.34,-6.5"), "#35323a")
      + E(4.78, -6.7, .2, .25, "#35323a") + E(4.84, -6.78, .07, .08, "#fff") + L("M4.52 -7.02Q4.75 -7.12 4.98 -7.02", "#35323a", .06),
    rumpf: F(K("-5.5,-3.3! -4.9,-3.05 -4.2,-3.3 -2.9,-3.35 -1.7,-2.9 -1.2,-2.15! 1.6,-2.15! 2.3,-2.3 3.2,-2.1 4.3,-1.7 4.75,-.9 4.4,0! 3.9,.4! -4.1,.4! -4.6,-.3 -4.9,-1.4 -5.2,-2.4"), w)
      + F("M-4.86 -1.3Q-3.6 -.62 0 -.6T4.73 -1.1Q4.7 -.5 4.4 0L3.9 .4H-4.1L-4.62 -.4Z", s) + F("M-4.68 -.56Q0 -.24 4.6 -.56L4.4 0L3.9 .4H-4.1L-4.58 -.3Z", t)
      // Flügel als Bordwand, in drei Federreihen gepresst
      + F(K("-4.9,-2.4! -3.9,-2.95 -2.5,-2.9 -1.2,-2.3 .2,-2.05 1.5,-1.95 1.92,-1.5! 1.3,-.95 -.6,-.72 -2.6,-.78! -2.45,-1! -3.9,-1.2! -3.6,-1.45! -4.6,-1.75! -4.2,-1.95!"), s)
      + F(K("-4.9,-2.5! -3.9,-3.08 -2.5,-3.02 -1.2,-2.42 .2,-2.17 1.5,-2.07 1.82,-1.66 1.2,-1.16 -.6,-.95 -2.4,-1! -2.2,-1.24! -3.7,-1.42! -3.4,-1.68! -4.5,-1.95! -4.1,-2.15!"), w) + L("M-3.5 -2.2Q-2 -2.05 -.6 -1.75M-2.9 -1.62Q-1.6 -1.55 .1 -1.35", naht, .07)
      + L("M-4.75 -.62Q0 -.34 4.6 -.62", naht, .06) + F(kreis(2.9, -1.3, .52), "#c8102e") + L(kreis(2.9, -1.45, .12) + kreis(2.9, -1.14, .15), "#fdfcf9", .1) }; })();
// ---- Biber ---- schwimmt nach rechts, den Ast im Maul; er schleift ihn neben sich her
const BIBER = (() => { const g = "#8a6845", s = "#694b33", d = "#4b3526", l = "#ab8862", k = "#57483f", blatt = (x, y, w, q) => { const a = w * Math.PI / 180, c = Math.cos(a) * q, t = Math.sin(a) * q; return `M${f(x)} ${f(y)}Q${f(x + c * .45 - t * .42)} ${f(y + t * .45 + c * .42)} ${f(x + c)} ${f(y + t)}Q${f(x + c * .45 + t * .42)} ${f(y + t * .45 - c * .42)} ${f(x)} ${f(y)}Z`; };
  const fahne = dreh("fu-bi-fahne", -5.05, -2.12, F("M-5.55 -2.2Q-5 -1.96 -4.5 -2.02Q-4.64 -1.5 -4.46 -.98Q-4.95 -.84 -5.55 -1.06Q-5.42 -1.6 -5.55 -2.2Z", "#d2293f") + F("M-5.14 -2.05L-4.98 -2.02Q-5.16 -1.5 -4.98 -.94L-5.2 -.97Q-5.3 -1.5 -5.14 -2.05Z", "#a81d33"));
  return { schwanz: pendel(-2.5, -.1, F(K("-2.3,-.3! -2.9,-.42 -3.8,-.4 -4.5,-.16 -4.55,.1! -2.3,.2!"), k) + F(K("-2.9,-.34 -3.8,-.33 -4.3,-.14 -3.4,-.2"), "#7d6c61"), 3, 1.3),
    leib: F(K("-2.9,.2! -2.55,-.55 -1.7,-1.22 -.5,-1.42 .6,-1.2 1.5,-.6 2,.2!"), g) + F(K("-2.9,.2! -2.6,-.35 -1.5,-.55 -.1,-.5 1.1,-.36 2,.2!"), s) + F(K("-2,-.9 -1.3,-1.22 -.5,-1.32 .4,-1.12 -.6,-1.12"), l) + L("M-1.7 -.86L-1.3 -.7M-.9 -.95L-.5 -.78M0 -.88L.4 -.68M-1.2 -.5L-.85 -.36M-.2 -.48L.15 -.34", d, .07),
    kopf: F(kreis(1.3, -1.62, .26, .28), s) + F(K("1.04,-.3 .96,-1.05 1.32,-1.62 1.95,-1.72 2.55,-1.48 3.05,-1.05 3.1,-.6 2.7,-.24 1.9,0 1.3,.06"), g) + F(K("1,-.6 1.5,-.44 2.2,-.5 2.9,-.56 2.7,-.24 1.9,0 1.3,.06 1.02,-.2"), s) + F(K("1.45,-1.55 1.95,-1.66 2.5,-1.44 2.85,-1.16 2.2,-1.3"), l)
      + F(kreis(1.42, -1.56, .25, .27), g) + F(kreis(1.45, -1.53, .14, .15), d) + F(K("2.35,-1 2.8,-1.1 3.1,-.9 3.1,-.6 2.75,-.5 2.4,-.62"), l) + F("M2.78 -.62H3.04L3 -.28H2.82Z", "#e39a3e") + F(K("2.82,-1.32 3.1,-1.24 3.2,-1 3.02,-.88 2.86,-1.02"), "#33281f") + F(kreis(2.22, -1.2, .12), "#2a211c") + F(kreis(2.26, -1.24, .04), "#fff") + L("M2.6 -.78L2.3 -.72M2.62 -.7L2.36 -.58", d, .035),
    ende: F(K("3.05,-.56! 3.72,-.56 3.84,-.4 3.72,-.24 3.05,-.22!"), "#a77d50") + F(K("3.05,-.36! 3.8,-.36 3.72,-.24 3.05,-.22!"), "#7c5836") + E(3.74, -.4, .09, .15, "#e3c79a"),
    ast: F(schlauch("2.6,-.4,.3 1,-.6,.27 -1,-.95,.24 -3,-1.45,.2 -4.6,-2,.15 -5.9,-2.5,0"), "#a77d50") + F(schlauch("2.6,-.3,.1 1,-.5,.1 -1,-.85,.08 -3,-1.37,.06 -4.6,-1.95,0"), "#7c5836") + L("M-2.4 -1.28Q-2.7 -1.7 -3.3 -2.1M-3.6 -1.52Q-3.9 -2.2 -4.4 -2.6", "#8d6740", .1)
      + F(blatt(-2.7, -1.55, -70, .95) + blatt(-3.3, -2.1, -150, 1) + blatt(-3.2, -2, -95, .9) + blatt(-4.4, -2.6, -110, .95) + blatt(-4.35, -2.55, 190, .95) + blatt(-5.85, -2.48, 200, .95) + blatt(-3.9, -1.66, 140, .85), "#8fb169") + F(blatt(-2.95, -1.8, 215, .8) + blatt(-4.05, -2.3, -50, .8) + blatt(-5.8, -2.48, -105, .8) + blatt(-2.3, -1.06, 130, .7), "#6c9150"),
    fahne }; })();

// ---- Graureiher ---- steht auf Buhnensteinen, Blick nach rechts
const REIHER = (() => { const g = "#a7b4c0", s = "#8492a1", l = "#c9d2d9", d = "#4d5865", hell = "#eceff0", sw = "#33363f", bein = "#8d8058";
  const hals = (t, schatten, striche) => F(schlauch(t), hell) + F(schlauch(schatten), "#c3ccd3") + L(striche, sw, .1);
  return { kopf: F("M.72 -.32L2.62 .12L.74 .16Z", "#e0a94a") + F("M.72 -.02L2.62 .12L.74 .16Z", "#b98232") + F(K("-.24,.12 -.1,-.3 .3,-.46 .68,-.34 .92,-.1 .7,.16 .2,.26"), hell) + F(K("-.1,.14 .3,.1 .84,.04 .7,.16 .2,.26 -.16,.26"), "#c3ccd3") + F(K(".62,-.3 .2,-.36 -.2,-.2 -.9,.02 -1.55,.44! -1,.24 -1.3,.56! -.6,.2 -.1,.02 .3,-.12"), sw) + F(kreis(.56, -.1, .11), "#f0c75a") + F(kreis(.58, -.1, .06), "#22242a"),
    halsA: hals(".3,-3.4,.9 1.05,-3.9,1.05 1.72,-4.55,.7 1.9,-5.15,.5 1.5,-5.75,.42 1.38,-6.35,.4 1.62,-6.85,.44", "1.1,-4.2,.3 1.44,-4.7,.16 1.64,-5.15,.13 1.26,-5.75,.1 1.18,-6.35,.09 1.4,-6.8,.06", "M1.98 -4.5L2.06 -4.82M2.08 -5.08L2.02 -5.34M1.82 -5.58L1.68 -5.84M1.56 -6.06L1.54 -6.32"),
    halsB: hals(".2,-3.5,.9 1.05,-3.82,1.05 1.9,-3.7,.66 2.7,-3.05,.48 3.2,-2.3,.42 3.5,-1.6,.42", "1.3,-3.5,.2 1.9,-3.4,.16 2.5,-2.85,.12 3,-2.2,.1 3.3,-1.6,.06", "M2.3 -3.62L2.56 -3.42M2.9 -3.08L3.1 -2.84M3.28 -2.5L3.42 -2.24"),
    leib: F(K("-1.9,-3.1! -2.75,-2.1! -1.7,-2.28 -.7,-2.45 -.7,-3"), d) + F(K("-2.1,-2.75! -1.3,-3.55 -.3,-4.15 .7,-4.4 1.45,-4.15 1.6,-3.6 1.2,-2.95 .3,-2.55 -.6,-2.5 -1.4,-2.55"), g) + F(K("1.58,-3.5 1.2,-2.95 .3,-2.55 -.6,-2.5 -1.4,-2.55 -.4,-2.82 .7,-3.1"), l)
      + F(K("1.05,-3.95 .5,-4.15 -.5,-3.9 -1.5,-3.2 -2.5,-2.25! -1.5,-2.62! -1.35,-2.42! -.5,-2.75! -.3,-2.6! .5,-3.05 1.05,-3.45"), s) + F(K(".95,-3.98 .4,-4.12 -.5,-3.84 -1.35,-3.22! -.6,-3.3! -.4,-3.12! .4,-3.3 .95,-3.6"), g) + F(K("-1.5,-3.05 -2.5,-2.25! -1.5,-2.62! -1.45,-2.35! -.75,-2.66 -1.1,-2.85"), d) + F(K("-1.75,-2.7 -1.2,-2.85 -1.1,-2.42 -1.65,-2.38"), d) + F(K("1.3,-4.28 1.72,-3.95 1.62,-3.4 1.25,-3.5 1.06,-3.9"), sw)
      + F(K("1.35,-3.9 1.72,-3.8 1.85,-3.2 1.62,-2.5! 1.55,-2.95! 1.4,-2.4! 1.3,-3.1"), hell),
    beine: L("M.62 -2.7L.72 -1.5L.6 -.4M.6 -.38L1 -.3M.6 -.38L.3 -.3", "#756a48", .15) + L("M.08 -2.65L.14 -1.45L0 -.35M0 -.32L.44 -.24M0 -.32L-.34 -.24", bein, .17) + F(kreis(.72, -1.5, .12, .16), "#756a48") + F(kreis(.14, -1.45, .13, .17), bein),
    fisch: F(K(".1,-.02! .5,-.3 1.05,-.22 1.35,0 1.05,.22 .5,.24"), "#9fb4bf") + F(K(".1,-.02! .5,.02 1.35,0 1.05,.22 .5,.24"), "#e8ecea") + F("M.2 -.02L-.3 -.34L-.18 0L-.3 .3Z", "#748c99") + F(kreis(1.1, -.06, .05), TINTE),
    steine: F(K("-4.6,.2! -4.3,-.5 -3.4,-.72 -2.5,-.5 -2.1,.2!|-1.75,.2! -1.5,-.2 -.6,-.36 .8,-.36 1.7,-.2 2,.2!|-2.6,.2! -2.3,-.22 -1.8,-.28 -1.4,.2!"), "#a8a097") + F(K("-4.3,-.48 -3.4,-.72 -2.55,-.52 -3.3,-.5|-1.48,-.2 -.6,-.36 .8,-.36 1.66,-.2 .2,-.2"), "#cfc8bd") + F(K("-4.6,.2! -4.45,-.1 -3.3,-.14 -2.2,-.06 -2.1,.2!|-1.75,.2! -1.6,.02 0,-.02 1.85,.02 2,.2!"), "#7f8a80"),
    schild: L("M-3.45 -.5V-4.1", "#8f99a1", .2) + L("M-3.4 -.5V-4.1", "#b9c2c9", .07) + F(kreis(-3.45, -4.9, 1.12), "#c8102e") + F(kreis(-3.45, -4.9, .84), "#fdfcf9") + F(K("-4.1,-4.86! -3.7,-5.14 -3.2,-5.04 -2.9,-4.84 -3.2,-4.64 -3.7,-4.6"), "#3a3f48") + F("M-3.98 -4.86L-4.22 -5.14V-4.56Z", "#3a3f48") + F(kreis(-3.14, -4.9, .05), "#fdfcf9") + L("M-4.06 -5.5L-2.84 -4.3", "#c8102e", .2) }; })();

export default [
  // Schwäne, Frachtschiff und Segelboot sind auch Festmotive: gezeichnet in feste/wasser.mjs
  { n: "schwaene", ort: "fest", platz: "wasser-l", wetter: "sbr", dazu: ["schwaene"] },
  { n: "frachtschiff", ort: "fest", platz: ["wasser-l", "wasser-weg"], wetter: "sbrn", dazu: ["frachtschiff"] },
  { n: "segelboot", ort: "fest", platz: "wasser-l", zeit: "fs", dazu: ["segelboot"] },
  // Papierschiffchen, aus dem Boniblatt gefaltet; ein Marienkäfer klettert in den Ausguck und wieder hinunter
  { n: "papierschiff", ort: "wasser", platz: "wasser-*", wetter: "sbr",
    bild: aufWasser(treib(spiegel(2.5) + ueberWasser("papier", schaukel(PAPIERSCHIFF
        + `<g transform="translate(-1.6 -.86) rotate(-58.8)"><g class="fu-pa-kaefer">` + KAEFER + `</g></g>`, 2.9, 0, 2.6)) + wasserlinie(-2.1, 2.3, .05), 6, 34), 8, 1.25),
    css: `.fu-pa-kaefer{animation:fu-pa-kaefer 16s linear infinite}@keyframes fu-pa-kaefer{0%,4%{transform:translate(.5px,0) scale(1,1)}20%,24%{transform:translate(1.9px,0) scale(1,1)}36%,58%{transform:translate(3.1px,0) scale(1,1)}59%{transform:translate(3.1px,0) scale(-1,1)}94%{transform:translate(.5px,0) scale(-1,1)}96%,100%{transform:translate(.5px,0) scale(1,1)}}` },
  // Eine riesige Gummiente treibt vorbei – so groß, dass eine Möwe auf ihrem Kopf Platz nimmt. Dicht ist sie erst wieder seit dem Flicken
  { n: "gummiente", ort: "wasser", platz: "wasser-*", stufe: 2,
    bild: aufWasser(treib(spiegel(3.4) + ring(0, 3.9, "--d:4.4s") + ueberWasser("gummi", schaukel(GUMMIENTE
        + `<g class="fu-huepf" style="--d:5.6s;--h:-.5px"><g transform="translate(1.3 -4.72) scale(.66)">${moewe(-1)}</g></g>`, 3.8, 0, 1.8)) + wasserlinie(-3.1, 3.2, .05), 5, 40), 9, 1.16) },
  // Ein Lachs springt nach einer Libelle, hin und wieder zurück – und sie weicht jedes Mal um Haaresbreite aus
  { n: "fischsprung", ort: "wasser", platz: "wasser-*", zeit: "fsh", wetter: "sbr",
    bild: aufWasser((() => { const halb = -4.2, N = "fu-fischsprung-", teil = (n, innen, v) => `<g class="${N + n}"${v ? ` style="animation-delay:${f(v)}s"` : ""}>${innen}</g>`, zeichen = (n, innen) => `<g id="${N + n}">${innen}</g>`, wieder = n => `<use href="#${N + n}"/>`;
      const stelle = (x, k, s, v) => `<g transform="translate(${x} 0)">` + teil("krone", k, v) + teil("spritzer", s, v) + `</g>`, ringe = (x, v) => ring(x, 2.1, `animation-delay:${v}s`, N + "ring") + ring(x, 1.25, `animation-delay:${v}s`, N + "ring2");
      const perlen = (p, v) => [[-3.35, -.9, 0], [-3.1, -2.5, .13], [-2.2, -3.9, .33]].map(([x, y, w], i) => `<g transform="translate(${x} ${y})">` + teil("perlen", i ? wieder("tropfen") : p, v + w) + `</g>`).join("");
      return teil("schatten", F("M-2.2 .1Q-.6 -.32 1.2 -.12L2 -.38Q1.8 .1 2 .5L1.2 .24Q-.6 .46 -2.2 .1Z", "#1f4666", `opacity=".17"`)) + ringe(-3.5, 0) + ringe(3.5, halb)
        + ueberWasser("fisch", teil("bahn", zeichen("lachs", `<g transform="scale(1.12)">${LACHS}</g>`)) + perlen(zeichen("tropfen", PERLEN), 0) + `<g transform="scale(-1 1)">` + teil("bahn", wieder("lachs"), halb) + perlen(wieder("tropfen"), halb) + `</g>`)
        + stelle(-3.5, zeichen("wasser", KRONE), zeichen("gischt", SPRITZER), 0) + stelle(3.5, wieder("wasser"), wieder("gischt"), halb) + teil("libelle", `<g class="fu-wipp" style="--d:.8s;--h:-.25px">${LIBELLE}</g>`); })(), 9.1, 1.24),
    // Ein Umlauf dauert 8,4 s: Sprung nach rechts um 0,75 s, Sprung zurück um 4,95 s
    css: `.fu-fischsprung-bahn{animation:fu-fischsprung-bahn 8.4s linear infinite}@keyframes fu-fischsprung-bahn{${bogen(-4.1, 4.1, 4.2, 1.7, 0, 18, 6)}}
.fu-fischsprung-schatten{animation:fu-fischsprung-schatten 8.4s ease-in-out infinite}@keyframes fu-fischsprung-schatten{0%{transform:translate(-3.9px,0) scale(-1,1);animation-timing-function:linear}9%{transform:translate(0,0) scale(-.66,.8);animation-timing-function:linear}18%{transform:translate(3.9px,0) scale(-1,1)}29%{transform:translate(5.4px,.1px) scale(-1,1)}33%{transform:translate(5.5px,.2px) scale(1,1)}50%{transform:translate(3.9px,0) scale(1,1);animation-timing-function:linear}59%{transform:translate(0,0) scale(.66,.8);animation-timing-function:linear}68%{transform:translate(-3.9px,0) scale(1,1)}79%{transform:translate(-5.4px,.1px) scale(1,1)}83%{transform:translate(-5.5px,.2px) scale(-1,1)}100%{transform:translate(-3.9px,0) scale(-1,1)}}
.fu-fischsprung-ring,.fu-fischsprung-ring2{transform-box:fill-box;transform-origin:50% 50%;animation:fu-fischsprung-ring 8.4s ease-out infinite}.fu-fischsprung-ring2{animation-name:fu-fischsprung-ring2}
@keyframes fu-fischsprung-ring{0%,1%{transform:scale(.2);opacity:0}2%{opacity:.8}16%{transform:scale(1);opacity:0}16.1%,65%{transform:scale(.2);opacity:0}66.5%{opacity:.95}90%,100%{transform:scale(1.35);opacity:0}}
@keyframes fu-fischsprung-ring2{0%,4%{transform:scale(.2);opacity:0}5%{opacity:.7}18%{transform:scale(1);opacity:0}18.1%,69%{transform:scale(.2);opacity:0}70.5%{opacity:.9}94%,100%{transform:scale(1.5);opacity:0}}
.fu-fischsprung-krone{animation:fu-fischsprung-krone 8.4s ease-out infinite}@keyframes fu-fischsprung-krone{0%,.8%{transform:scale(.5,.1);opacity:0}1.4%{opacity:1}3.6%{transform:scale(.8,.72);opacity:1;animation-timing-function:ease-in}7.5%{transform:scale(1,.1);opacity:0}64%{transform:scale(.5,.1);opacity:0}64.8%{opacity:1}68.6%{transform:scale(1,1);opacity:1;animation-timing-function:ease-in}74%,100%{transform:scale(1.25,.1);opacity:0}}
.fu-fischsprung-spritzer{animation:fu-fischsprung-spritzer 8.4s ease-out infinite}@keyframes fu-fischsprung-spritzer{0%,1%{transform:translate(0,.4px) scale(.4,.2);opacity:0}1.6%{opacity:1}5%{transform:translate(0,0) scale(.85,.8);opacity:1;animation-timing-function:ease-in}9%{transform:translate(0,.5px) scale(1,.3);opacity:0}64.2%{transform:translate(0,.4px) scale(.4,.2);opacity:0}65%{opacity:1}70.4%{transform:translate(0,0) scale(1.05,1);opacity:1;animation-timing-function:ease-in}77%,100%{transform:translate(0,.6px) scale(1.25,.3);opacity:0}}
.fu-fischsprung-perlen{opacity:0;animation:fu-fischsprung-perlen 8.4s linear infinite}@keyframes fu-fischsprung-perlen{0%,5.5%{transform:translate(0,-.3px);opacity:0;animation-timing-function:ease-in}7%{opacity:1}12.5%{opacity:1}15.5%,100%{transform:translate(.3px,3.4px);opacity:0}}
.fu-fischsprung-fluegel{transform-box:fill-box;transform-origin:50% 100%;animation:fu-fischsprung-fluegel .09s linear infinite alternate}@keyframes fu-fischsprung-fluegel{from{transform:scale(1,1)}to{transform:scale(.94,.66)}}
.fu-fischsprung-libelle{animation:fu-fischsprung-libelle 8.4s ease-in-out infinite}@keyframes fu-fischsprung-libelle{0%,4.5%{transform:translate(2.1px,-4.7px) rotate(-4deg)}8.5%{transform:translate(1.3px,-6.3px) rotate(-22deg)}16%{transform:translate(1px,-6.1px) rotate(-6deg)}40%,54.5%{transform:translate(-2.1px,-4.7px) rotate(4deg)}58.5%{transform:translate(-1.3px,-6.3px) rotate(20deg)}66%{transform:translate(-1px,-6.1px) rotate(4deg)}92%,100%{transform:translate(2.1px,-4.7px) rotate(-4deg)}}`,
    kalender: { zeit: 4.9 } },                                                   // im Kalender: der Lachs am höchsten Punkt, die Libelle gerade entwischt
  // Flaschenpost: Die Flasche steht schräg im Wasser und dümpelt. Am Hals hängt ein Zettel: EILT
  { n: "flaschenpost", ort: "wasser", platz: "wasser-*", wetter: "sbr", stufe: 2,
    bild: `<defs><g id="fu-fp-fl">${POSTFLASCHE}</g><clipPath id="fu-fp-tief"><rect x="-9" y="0" width="18" height="9"/></clipPath></defs>` + aufWasser(treib(spiegel(2.2, .8) + ring(0, 2.3, "--d:3.8s")
      + `<g clip-path="url(#fu-fp-tief)" opacity=".28">` + dreh("fu-fp-wiegt", 0, 0, `<use href="#fu-fp-fl"/>`) + `</g>` + ueberWasser("flasche", dreh("fu-fp-wiegt", 0, 0, `<use href="#fu-fp-fl"/>`))
      + dreh("fu-fp-mit", 0, 0, dreh("fu-pendel", 2.1, -1.5, L("M1.98 -1.98Q1.8 -1.6 2.1 -1.22Q2.38 -1.5 2.3 -1.8", "#7a6a58", .07) + F("M1.4 -1.06L1.62 -1.24H2.6L2.8 -1.06V-.3H1.4Z", "#fdf9ef") + F("M1.4 -.42H2.8V-.3H1.4Z", "#ddd5c5") + F(kreis(2.1, -1.13, .05), "#a8a195") + L(schrift("EILT", 1.58, -.53, .4, .2), "#c8102e", .1), `--w:5deg;--d:2.1s`))
      + wasserlinie(-1.5, 1.1, .04), 6, 44), 8.5, 1.2),
    css: `.fu-fp-wiegt{animation:fu-fp-wiegt 2.6s ease-in-out infinite alternate}@keyframes fu-fp-wiegt{from{transform:translate(-.1px,-.3px) rotate(-24deg)}to{transform:translate(-.1px,-.5px) rotate(-30deg)}}
.fu-fp-mit{animation:fu-fp-mit 2.6s ease-in-out infinite alternate}@keyframes fu-fp-mit{from{transform:translate(.05px,.14px)}to{transform:translate(-.05px,-.12px)}}` },
  // Wasserschutzpolizei mit Blaulicht; auf dem Achterdeck steht ein beschlagnahmter Flamingo
  { n: "polizeiboot", ort: "wasser", platz: "wasser-weg", wetter: "sbrn",
    bild: fahrt(am(0, 0, .86, spiegel(6.4, 1) + kiel(-5.9, 8, .1, 4) + ueberWasser("polizei", schaukel(`<g transform="translate(0 -.3) rotate(-1.6)">${POLIZEIBOOT}</g>`, 2.6, 0, .9, .18)) + wasserlinie(-6, 4.6, .06)
      + `<g class="fu-wipp" style="--d:.7s;--h:-.14px">${GISCHT}</g>` + tropfen(3, i => `--d:1s;--v:${f(-i * .33)}s;--x:1.1px;--h:-.7px;--o:.9`, 7.3, -.3, .15)), { von: 500, bis: 780, d: 21, v: -4, y: 10 }),
    css: `.fu-pz-licht{animation:fu-pz-licht 1.3s steps(1,end) infinite}@keyframes fu-pz-licht{0%{opacity:1}9%{opacity:0}18%{opacity:1}27%,100%{opacity:0}}
.fu-pz-radar{animation:fu-pz-radar 1.6s ease-in-out infinite alternate}@keyframes fu-pz-radar{from{transform:scale(1,1)}to{transform:scale(.18,1)}}
.fu-pz-fahne{animation:fu-pz-fahne .5s ease-in-out infinite alternate}@keyframes fu-pz-fahne{from{transform:rotate(-5deg) skewY(-4deg)}to{transform:rotate(4deg) skewY(5deg)}}` },
  // Der Ruderachter zieht durch: alle acht im selben Schlag – durchziehen, ausheben, vorrollen
  { n: "ruderachter", ort: "wasser", platz: "wasser-weg", zeit: "fsh",
    bild: fahrt(spiegel(7.6, .9) + kiel(-9.3, 7, .1, 3) + `<g class="fu-ra-pf">${ACHTER.pfuetzen}</g><g class="fu-ra-zug"><g class="fu-ra-fern">${ACHTER.fern}</g>${ACHTER.steuer}${ACHTER.ente}<g class="fu-ra-kopf">${ACHTER.koepfe}</g><g class="fu-ra-leib">${ACHTER.koerper}</g><g class="fu-ra-arm">${ACHTER.arme}</g>${ACHTER.rumpf}` + wasserlinie(-8, 8, .14)
      + `<g transform="translate(0 -.72)"><g class="fu-ra-riemen">${ACHTER.riemen}</g></g>` + `</g>`, { von: 500, bis: 780, d: 25, v: -7, y: 10 }),
    css: RUDERZUG },
  // Stehpaddlerin: klappt aus der Hüfte, zieht das Paddel durch und gleitet ein Stück. Vorn am Bug sitzt die Katze und hält Ausschau
  { n: "stehpaddler", ort: "wasser", platz: "wasser-*", zeit: "fs",
    bild: hinher(spiegel(4.4, .8) + kiel(-4.6, 4, .1, 2) + `<path class="fu-sp-ring" fill="#fff" fill-rule="evenodd" d="${kreis(.6, 1.3, 1, .27)}${kreis(.6, 1.27, .86, .18)}"/>`
      + schaukel(BRETT + am(3.5, -.74, .66, katze({ farbe: "#a79f98", auge: "#d9b64a", sitzt: true })) + am(-1.3, -.56, 1, PADDLERIN.beine + dreh("fu-sp-leib", 0, -2.05, dreh("fu-sp-arm", 0, -3.6, PADDLERIN.fern) + PADDLERIN.leib + dreh("fu-sp-arm", 0, -3.6, PADDLERIN.stange + PADDLERIN.nah))), 3, 0, 1.1, .14) + wasserlinie(-4.2, 4, .08),
      { von: -6.4, bis: 6.4, d: 46, y: 9 }),
    css: `.fu-sp-leib{animation:fu-sp-leib 3s ease-in-out infinite}@keyframes fu-sp-leib{0%,8%{transform:rotate(9deg)}45%{transform:rotate(1deg)}100%{transform:rotate(9deg)}}
.fu-sp-arm{animation:fu-sp-arm 3s ease-in-out infinite}@keyframes fu-sp-arm{0%{transform:rotate(-16deg)}8%{transform:rotate(-9deg)}45%{transform:rotate(17deg)}58%{transform:rotate(6deg)}88%,100%{transform:rotate(-16deg)}}
.fu-sp-ring{transform-box:fill-box;transform-origin:50% 50%;animation:fu-sp-ring 3s ease-out infinite}@keyframes fu-sp-ring{0%,44%{transform:translate(0,0) scale(.3);opacity:0}50%{opacity:.85}96%,100%{transform:translate(-2.4px,0) scale(1.2);opacity:0}}` },
  // Tretboot in Schwanenform – und hinterher schwimmt ein echter Schwan, der sich verliebt hat
  { n: "schwanentretboot", ort: "wasser", platz: "wasser-*", zeit: "fs", wetter: "s", stufe: 2,
    bild: hinher(`<g transform="translate(1.1 0)">` + spiegel(4.6, .9) + kiel(-4.1, 2, .2, 2)
      + ueberWasser("tretschwan", schaukel(am(0, 0, .9, TRETSCHWAN.hinten + TRETSCHWAN.hals + TRETSCHWAN.rumpf), 3.4, 0, 1.3)) + wasserlinie(-4, 4, .05) + `</g>`
      + `<g transform="translate(-6.2 .5)">` + spiegel(1.3, .6) + `<g class="fu-wipp" style="--d:1.5s;--h:.14px">` + am(0, 0, .56, schwan({ klHals: "fu-st-hals" })) + `</g>` + `</g>`,
      { von: -5.4, bis: 5.4, d: 64, y: 10 }),
    css: `.fu-st-hals{animation:fu-st-hals 7s ease-in-out infinite}@keyframes fu-st-hals{0%,30%,62%,100%{transform:rotate(0deg)}38%,42%{transform:rotate(15deg)}48%{transform:rotate(4deg)}54%{transform:rotate(14deg)}}` },
  // Ein Biber schleppt einen Ast. Weil die Ladung hinten übersteht, hängt vorschriftsmäßig ein rotes Tuch daran
  { n: "biber", ort: "wasser", platz: "wasser-*", wetter: "sbr", stufe: 2,
    bild: hinher(am(1, 0, .98, spiegel(3.4, .7) + kiel(-3.2, 4, .15, 3) + ueberWasser("biber", `<g class="fu-wipp" style="--d:1.1s;--h:.13px">` + BIBER.schwanz + dreh("fu-bi-ast", 2.9, -.4, BIBER.ast + BIBER.fahne) + BIBER.leib + dreh("fu-bi-kopf", 1.2, -.3, BIBER.kopf + BIBER.ende) + `</g>`)
      + wasserlinie(-2.6, 3.4, .05) + F("M2.5 .14Q3.3 -.16 4.1 .36Q3.4 .2 2.5 .3Z", "#fff", `opacity=".9"`)), { von: -7, bis: 7, d: 38, y: 8.5 }),
    css: `.fu-bi-kopf{animation:fu-bi-kopf 6s ease-in-out infinite}@keyframes fu-bi-kopf{0%,52%,100%{transform:rotate(0deg)}60%{transform:rotate(-5deg)}66%{transform:rotate(-1deg)}73%,80%{transform:rotate(-6deg)}}
.fu-bi-ast{animation:fu-bi-ast 1.9s ease-in-out infinite alternate}@keyframes fu-bi-ast{from{transform:rotate(-1deg)}to{transform:rotate(1.4deg)}}
.fu-bi-fahne{animation:fu-bi-fahne 1.2s ease-in-out infinite alternate}@keyframes fu-bi-fahne{from{transform:rotate(-5deg) skewX(-5deg)}to{transform:rotate(7deg) skewX(4deg)}}` },
  // Graureiher auf den Buhnensteinen, neben dem Schild „Angeln verboten“: steht lange still – dann stößt er zu und hat einen Fisch
  { n: "reiher", ort: "wasser", platz: "wasser-*", wetter: "sbr",
    bild: aufWasser(spiegel(3.2, .8) + `<path class="fu-rh-platsch" fill="#fff" fill-rule="evenodd" d="${kreis(3.75, .1, 1.2, .32)}${kreis(3.75, .07, 1.06, .24)}"/>` + REIHER.schild + REIHER.steine + wasserlinie(-4.5, 1.9, .1) + `<defs><g id="fu-rh-k">${REIHER.kopf}</g></defs>` + REIHER.beine
      + ueberWasser("reiher", dreh("fu-rh-leib", .3, -2.7, `<g class="fu-rh-b" opacity="0">` + `` + REIHER.halsB + `<g transform="translate(3.55 -1.5) rotate(50)"><use href="#fu-rh-k"/></g>` + `</g>`
        + `<g class="fu-rh-a">` + dreh("fu-rh-hals", 1.3, -4.2, dreh("fu-rh-nick", 1.6, -6.85, `<g transform="translate(1.72 -6.95)"><use href="#fu-rh-k"/><g class="fu-rh-fisch" opacity="0"><g transform="translate(1.95 .35) rotate(74) translate(-.65 0)">${REIHER.fisch}</g></g></g>`) + REIHER.halsA) + `</g>` + REIHER.leib)), 9.2, 1.06),
    css: `.fu-rh-leib{animation:fu-rh-leib 11s ease-in-out infinite}@keyframes fu-rh-leib{0%,8%{transform:rotate(0deg)}30%,37.5%{transform:rotate(7deg)}39%,42%{transform:rotate(13deg)}47%,100%{transform:rotate(0deg)}}
.fu-rh-hals{animation:fu-rh-hals 11s ease-in-out infinite}@keyframes fu-rh-hals{0%,10%{transform:rotate(0deg)}32%,42%{transform:rotate(12deg)}48%,56%{transform:rotate(-3deg)}62%,70%{transform:rotate(-9deg)}78%,100%{transform:rotate(0deg)}}
.fu-rh-nick{animation:fu-rh-nick 11s ease-in-out infinite}@keyframes fu-rh-nick{0%,10%{transform:rotate(0deg)}32%,42%{transform:rotate(16deg)}48%,55%{transform:rotate(4deg)}60%,68%{transform:rotate(-34deg)}76%,84%{transform:rotate(0deg)}87%,91%{transform:rotate(9deg)}95%,100%{transform:rotate(0deg)}}
.fu-rh-a{animation:fu-rh-a 11s steps(1,end) infinite}@keyframes fu-rh-a{0%{opacity:1}38.6%{opacity:0}42.5%,100%{opacity:1}}
.fu-rh-b{animation:fu-rh-b 11s steps(1,end) infinite}@keyframes fu-rh-b{0%{opacity:0}38.6%{opacity:1}42.5%,100%{opacity:0}}
.fu-rh-fisch{animation:fu-rh-fisch 11s steps(1,end) infinite}@keyframes fu-rh-fisch{0%{opacity:0}42.5%{opacity:1}64%,100%{opacity:0}}
.fu-rh-platsch{transform-box:fill-box;transform-origin:50% 50%;animation:fu-rh-platsch 11s ease-out infinite}@keyframes fu-rh-platsch{0%,38.6%{transform:scale(.3);opacity:0}39.6%{opacity:.9}55%,100%{transform:scale(1.3);opacity:0}}` },
];
