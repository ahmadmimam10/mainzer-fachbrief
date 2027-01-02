// Fundstücke am Rheinufer, Teil 3 (für den Jahreskalender 2027): Leute und Tiere auf der Promenade.
// Um x = 0 gezeichnet, höchstens 16 breit, Boden bei y = 0.
import { f, am, dreh, fahrt, hinher, figur, vogel, rad, TINTE, HAUT, L, F, E, kreis, schatten, amUfer, FUSS, pfad, misch, imSchatten, kopfbild, armbild, beinbild, hand } from "./hilfen.mjs";
import { geht, pendel, TRET, kurbelwerk, radler, raedchen, ente, taube } from "./teile.mjs";
import { bank, flasche } from "./dinge.mjs";

// ---- Werkzeug ----
// K: weiche geschlossene Form durch Punkte "x,y x,y …"; ein ! hinter dem Punkt macht eine Ecke, | trennt Formen derselben Farbe.
// schlauch: Band entlang einer Mittellinie "x,y,breite …", Breite 0 = Spitze. (Wie in tiere.mjs.)
const punkte = t => t.trim().split(/\s+/).map(p => { const [x, y, w] = p.replace("!", "").split(",").map(Number); return { x, y, w, e: p.endsWith("!") }; });
const bahn = P => { const n = P.length, q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e) return [0, 0];
    const d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`;
  for (let i = 0; i < n; i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36;
    d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }
  return pfad(d); };
const K = t => t.split("|").map(x => bahn(punkte(x))).join("");
const schlauch = t => { const P = punkte(t), n = P.length, l = [], r = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / d * p.w / 2, ny = (b.x - a.x) / d * p.w / 2;
    if (!p.w) { l.push({ x: p.x, y: p.y, e: true }); return; } l.push({ x: p.x + nx, y: p.y + ny }); r.unshift({ x: p.x - nx, y: p.y - ny }); }); return bahn([...l, ...r]); };
const W = (t, farbe, mehr) => F(K(t), farbe, mehr), Sch = (t, farbe) => F(schlauch(t), farbe);
const auge = (x, y, r = .075, farbe = "#2c2a2e") => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${farbe}"/><circle cx="${f(x + r * .3)}" cy="${f(y - r * .35)}" r="${f(r * .36)}" fill="#fdfcf9"/>`;
const U = (b, innen, x = 0) => amUfer(schatten(b, x) + innen);
const PAPIER = "#fdfcf9", ROT = "#c8102e";

// ---- Rikscha ---- Kutschkasten mit Verdeck hinter dem Fahrer; Maße wie das Fahrrad in fahrzeuge.mjs
const rikscha = (d = 1.05) => { const lack = ROT, tief = imSchatten(lack, .22), rahmen = "#5d6a6b", creme = "#f3e7d0";
  return `<g id="fu-rikscha-rad">${rad(1.45, -1, .95, { d, farbe: "#4a4540" })}</g>`
    // Rahmen, Gabel, Lenker, Sattel
    + L("M.05 -1.05L-1.7 -1M-.45 -2.25L-1.5 -1.05", imSchatten(rahmen, .2), .13) + L("M-.45 -2.5L.05 -1.05L1.05 -2.1L1.45 -1M-.4 -2.1H1M1.06 -2.1L.9 -2.84Q1.2 -2.9 1.6 -2.96", rahmen, .16)
    + L("M.92 -1.9C1.25 -2.16 1.78 -2.14 2.16 -1.83Q2.36 -1.66 2.46 -1.42", lack, .13) + F(pfad("M-.92-2.66C-.8-2.72-.6-2.66-.36-2.68C-.2-2.69-.06-2.68 .02-2.62C-.1-2.55-.3-2.54-.5-2.48C-.7-2.42-.94-2.48-.92-2.66Z"), TINTE) + L("M1.14 -2.99L1.56 -2.98", TINTE, .15) + F("M1.14 -2.5L1.42 -2.58Q1.52 -2.42 1.42 -2.25L1.16 -2.33Z", "#fff0b8")
    // Verdeck von innen, ferner Holm, Rückenlehne
    + L("M-1.95 -2.2V-5.7", "#8a7d6e", .1) + W("-4.95,-5.9! -4.9,-3.2! -4.3,-2.4! -4.1,-3.2 -4.2,-4.3 -4.3,-5.9!", "#d9c8a8")
    // Fahrgäste: er hinten, sie vorn mit dem Glas
    + am(-2.6, -.86, .82, W("-.25,-4 -.66,-3.5 -.6,-2!  .66,-2! .64,-3.5 .25,-4", "#8a9a86") + kopfbild({ x: .08, y: -4.66, hals: true, kopf: "hut", hut: "#d8c49a", haar: "#a8a199", bart: "kurz" }))
    + am(-3.72, -.86, .82, W("-.25,-4 -.68,-3.5 -.62,-2! .66,-2! .64,-3.5 .25,-4", "#7d93ad") + W("-.25,-4 -.68,-3.5 -.62,-2! -.2,-2! -.12,-3", "#677b94") + kopfbild({ x: .08, y: -4.66, hals: true, kopf: "dutt", haar: "#b9b2aa", brille: true, haut: HAUT[2], band: "#7d93ad" }) + Sch(".28,-3.6,.48 .46,-2.86,.42 1,-3.1,.34", "#8fa4bb") + F("M1.24 -3.4H1.3V-2.9H1.44V-2.84H1.1V-2.9H1.24Z", "#a9bfc8") + F("M1.05 -4.05C.95 -3.7 1 -3.38 1.27 -3.36C1.54 -3.38 1.59 -3.7 1.49 -4.05Z", "#e4eef1") + F("M1.01 -3.72H1.53C1.54 -3.5 1.44 -3.38 1.27 -3.38C1.1 -3.38 1 -3.5 1.01 -3.72Z", "#e6c95f") + hand({ x: 1.16, y: -3.18, u: [1, -.4], haut: HAUT[2] }))
    // Decke über den Knien
    + W("-3.9,-2.75! -3.2,-2.86 -2.2,-2.8 -1.5,-2.6 -1.3,-2.1 -1.34,-1.2! -3.9,-1.2!", "#c9ad7c") + W("-1.95,-2.74! -1.5,-2.6 -1.3,-2.1 -1.34,-1.2! -1.75,-1.2! -1.66,-2.1", "#b0935f") + L("M-3.3 -2.5Q-2.3 -2.52 -1.5 -2.25M-2.6 -2.8Q-2.3 -2 -2.34 -1.2", "#e7d6b3", .09)
    // Kasten: hinten hoch, vorn zum Trittbrett ausgeschnitten
    + W("-5.1,-3.5! -4.75,-3.56 -4.4,-3.2 -4,-2.75 -3.2,-2.62 -2.7,-2.4 -2.3,-1.7 -1.9,-1.22 -1.1,-1.2! -1.12,-.92! -1.9,-.84 -4,-.84 -4.7,-1.1 -5.05,-2", lack)
    + W("-5.08,-2.4 -4.7,-1.55 -3.9,-1.3 -2.2,-1.26 -1.5,-1.2 -1.1,-1.2! -1.12,-.92! -1.9,-.84 -4,-.84 -4.7,-1.1 -5.05,-2", tief) + L("M-5.06 -3.52Q-4.7 -3.56 -4.4 -3.2C-4.15 -2.85 -3.9 -2.7 -3.2 -2.62C-2.6 -2.5 -2.5 -2 -2.3 -1.7Q-2.05 -1.25 -1.14 -1.22", creme, .1)
    + `<use href="#fu-rikscha-rad" x="-4.95"/>` + L("M-4.66 -1.14A1.17 1.17 0 0 1 -2.34 -1.14", creme, .13)
    // Verdeck mit Volant, naher Holm, Fähnchen
    + L("M-4.55 -3.3V-5.7", "#a2947f", .11) + W("-5.3,-5.66! -4.9,-6.3 -3.4,-6.62 -1.9,-6.3 -1.4,-5.66!", creme) + W("-5.3,-5.66! -4.9,-6.3 -3.9,-6.58 -4.35,-6.1 -4.4,-5.66!", "#dccba9") + L("M-3.4 -6.6V-5.7M-2.4 -6.48Q-2.15 -6.1 -2.14 -5.7", "#dccba9", .06)
    + F("M-5.3 -5.72H-1.4V-5.45" + Array.from({ length: 6 }, (_, i) => `q-.33 .36 -.65 0`).join("") + "Z", lack) + F("M-5.3 -5.72H-4.65V-5.45q-.33 .36 -.65 0Z", tief)
    + kurbelwerk; };

// ---- Hauskaninchen und Wildkaninchen ---- kürzere, runde Ohren, kleiner als der Hase in tiere.mjs
const kaninchenkopf = (c, v = 0) => { const t = [c, misch(c, "#5c4a44", .3), misch(c, "#fffaf2", .55)]; return dreh("fu-kaninchen-ohr", -.1, -.3, Sch("-.16,-.25,.18 -.36,-.68,.3 -.56,-1.05,.28 -.68,-1.26,.1", t[1]), `--v:${f(v - .15)}s`)
    + W("-.44,0 -.36,-.34 -.02,-.5 .32,-.38 .54,-.14 .62,.08 .52,.26 .2,.37 -.14,.35 -.38,.22", c) + W(".3,.06 .6,.06 .52,.26 .2,.37 .02,.36 .08,.18", t[2])
    + dreh("fu-kaninchen-ohr", -.1, -.3, Sch("-.1,-.28,.2 -.16,-.72,.34 -.26,-1.14,.32 -.34,-1.38,.12", c) + Sch("-.1,-.46,.08 -.15,-.76,.15 -.23,-1.1,.12", misch(c, "#eab3a4", .6)), `--v:${v}s`) + W(".53,-.02 .66,.06 .56,.12", "#b0756c") + auge(.2, -.1, .09); };
const kaninchen = ({ farbe, steht, v }) => { const s = misch(farbe, "#5c4a44", .24), h = misch(farbe, "#fffaf2", .55);
  return schatten(1.1) + (steht ? W("-.72,-.36 -1,-.56 -1.12,-.32 -.98,-.1 -.7,-.1", "#f6f0e6") + W("-.84,-.5 -.7,-1.1 -.36,-1.65 -.05,-1.95 .32,-1.9 .46,-1.4 .46,-.8 .36,-.12 -.5,-.05", farbe) + W(".18,-1.8 .42,-1.6 .46,-.8 .38,-.35 .2,-.7 .14,-1.3", h) + W("-.74,-.3 -.62,-.82 -.14,-.9 .16,-.58 .16,-.2 .72,-.15 .8,0! -.5,0!", s) + W(".08,-1.45 .3,-1.55 .48,-1.32 .72,-1.14 .72,-1 .54,-1.02 .24,-1.16", farbe) + `<g transform="translate(.2 -2.2)">${kaninchenkopf(farbe, v)}</g>`
    : W("-.98,-.4 -1.24,-.66 -1.38,-.4 -1.26,-.16 -.96,-.12", "#f6f0e6") + W("-1.1,-.45 -1,-1.05 -.55,-1.44 .05,-1.42 .5,-1.4 .9,-1.3 1,-.9 .86,-.45 .9,-.13 1.08,-.09 1.1,0! .5,0! -.8,0! -1.05,-.12", farbe) + W(".78,-1.1 .98,-.9 .86,-.45 .68,-.28 .5,-.6", h) + W("-.9,-.3 -.84,-.82 -.38,-1.04 .06,-.76 .08,-.34 0,-.17 .5,-.14 .56,0! -.76,0!", s) + `<g transform="translate(.85 -1.55)">${kaninchenkopf(farbe, v)}</g>`); };

// ---- Gans, Gössel ---- Füße laufen mit fu-geht, der Leib wiegt sich
const fuss = (x, y, kl, c, g = 1) => dreh(kl, x, -y, W(`${x - .08 * g},${-y - .05} ${x + .08 * g},${-y - .05} ${x + .07 * g},${-.16 * g} ${x + .42 * g},${-.04 * g}! ${x + .4 * g},0! ${x - .1 * g},0!`, c));
const watschel = (innen, takt, v = 0) => `<g class="fu-pendel" style="transform-box:fill-box;transform-origin:50% 100%;--w:3.5deg;--d:${takt}s;--v:${v}s"><g class="fu-geht" style="--takt:${takt}s">${innen}</g></g>`;
const GANS = (() => { const weiss = "#fbf8f1", grau = "#8c8073", gs = "#6f6459", kuehl = "#d3d3da"; return schatten(1.5) + watschel(fuss(.42, .7, "fu-b2", "#c9742f", 1.1) + fuss(-.02, .7, "fu-b1", "#e0893a", 1.1)
    + W("-2.25,-1.95! -1.6,-2 -.7,-2.18 .3,-2.1 1.05,-1.85 1.35,-1.35 1.1,-.85 .5,-.58 -.3,-.56 -.95,-.78 -1.55,-1.3", weiss) + W("1.35,-1.3 1.1,-.85 .5,-.58 -.3,-.56 -.95,-.78 -1.4,-1.15 -.6,-1 .3,-.95 1,-1.15", kuehl)
    + W("-1.95,-1.9! -1.2,-2.04 -.3,-2.12 .45,-1.9 .5,-1.5 .1,-1.15 -.6,-1.12 -1.2,-1.4", grau) + W("-1.7,-1.72! -.9,-1.72 -.1,-1.6 .3,-1.3 .1,-1.15 -.6,-1.12 -1.2,-1.4", gs) + L("M-1.3 -1.62Q-.6 -1.58 -.1 -1.4M-1 -1.38Q-.5 -1.32 -.1 -1.22", "#b8ad9f", .07)
    + Sch(".75,-1.6,1 1.12,-2.15,.62 1.2,-2.8,.42 1.28,-3.5,.42", grau) + Sch(".55,-1.75,.5 .9,-2.2,.26 1.02,-2.8,.16 1.1,-3.4,.12", gs) + W(".4,-2.06 .8,-1.9 1.25,-1.98 1.42,-1.6 1.35,-1.15 .9,-1 .4,-1.3", weiss)
    + W("1.02,-3.5 1.1,-3.86 1.42,-4.04 1.76,-3.92 1.94,-3.68 1.86,-3.46 1.55,-3.34 1.2,-3.3", grau) + W("1.84,-3.86! 2.1,-3.72 2.42,-3.5 2.4,-3.38 2.1,-3.38 1.8,-3.42!", "#e08a3c") + W("1.82,-3.56 2.4,-3.44 2.4,-3.38 2.1,-3.38 1.8,-3.42!", "#bf6c2a") + auge(1.56, -3.74, .085), .34); })();
const goessel = (v, kopf = 0) => { const c = "#dcbf62", s = "#a8904a", h = "#efdc96"; return schatten(.8) + watschel(fuss(.24, .4, "fu-b2", "#b87236", .7) + fuss(-.06, .4, "fu-b1", "#cf8440", .7)
    + W("-.98,-.95 -.6,-1.08 0,-1.14 .55,-1.05 .74,-.75 .52,-.42 0,-.3 -.5,-.38 -.84,-.64", c) + W("-.98,-.95 -.6,-1.08 0,-1.12 .2,-.86 -.1,-.66 -.6,-.68", s) + W(".7,-.66 .52,-.42 0,-.3 -.5,-.38 -.1,-.5 .36,-.56", h)
    + dreh("fu-pendel", .4, -.9, Sch(".34,-.85,.56 .56,-1.25,.34 .62,-1.6,.32", c) + Sch(".16,-.95,.24 .44,-1.3,.12 .48,-1.6,.1", s) + W(".36,-1.66 .44,-1.94 .72,-2.04 .98,-1.9 1.04,-1.68 .88,-1.52 .58,-1.48", c) + W(".36,-1.7 .44,-1.94 .72,-2.04 .92,-1.95 .7,-1.84 .52,-1.68", s) + W("1,-1.86! 1.2,-1.74 1.34,-1.62 1,-1.58!", "#6b5a4a") + auge(.8, -1.78, .07), `--w:${kopf || 4}deg;--d:.9s;--v:${v}s`), .2, v); };

// ---- Waschbär ---- sitzt am Eimer, der Kopf schaut zum Betrachter
const WB = { g: "#8f8a88", s: "#6f6a6b", d: "#4b474b", l: "#b9b3ad", w: "#f0ebe2" };

// ---- Fuchsschwanz ---- hängt am Ring bei (0, 0) und weht nach links; die hintere Hälfte mit der weißen Spitze schwingt nach
const FUCHSSCHWANZ = (() => { const o = "#cf7a3a", d = "#ab5f30", h = "#e6a468", w = "#f9f2e8", ws = "#dccfc2";
  const spitze = W("-1.3,.3 -1.78,.56 -1.98,1.02 -2,1.36! -1.9,1.34! -2.04,1.78 -2.3,2.24! -1.98,2.22! -2.1,2.46! -1.54,2.2 -1.14,1.72! -1.1,1.5! -.9,1.16 -.84,.72", o) + W("-.84,.72 -.9,1.16 -1.1,1.5! -1.14,1.72! -1.54,2.2 -1.3,1.5 -1.24,.9", d)
    + F("M-1.99 1.5L-1.84 1.74L-1.72 1.5L-1.56 1.78L-1.42 1.52L-1.26 1.72L-1.16 1.5L-1.14 1.72Q-1.5 2.26-2.1 2.46L-1.98 2.22L-2.3 2.24Q-2.04 1.9-1.99 1.5Z", w) + F("M-1.42 1.52L-1.26 1.72L-1.16 1.5L-1.14 1.72Q-1.5 2.26-2.1 2.46Q-1.54 2.06-1.42 1.52Z", ws);
  return dreh("fu-pendel", -1.3, .6, spitze, "--w:9deg;--d:.64s;--v:-.36s") + W("0,-.06! -.3,-.17 -.62,-.17! -.6,-.11! -1.16,-.02 -1.5,.12! -1.44,.17! -1.78,.5 -1.9,.9 -1.5,1.24 -1,1.1 -.86,.72! -.76,.76! -.6,.4 -.28,.15 0,.06!", o)
    + W("0,.06! -.28,.15 -.6,.4 -.76,.76! -.86,.72! -1,1.1 -1.3,1.2 -1.16,.66 -.84,.3 -.4,.06", d) + L("M-.5 -.06Q-1.16 .04 -1.5 .5M-.78 .06Q-1.24 .24 -1.44 .66", h, .08); })();

export default [
  // Fahrrad-Rikscha: Der Fahrer tritt, hinten wird angestoßen – verschüttet wird nichts
  { n: "rikscha", ort: "ufer", platz: "ufer-weg", zeit: "fsh", stufe: 2,
    bild: fahrt(am(.9, 0, 1.2, `<g style="--tp:1.5s">` + schatten(4, -1.2) + radler({ mantel: "#7fa08f", hose: "#4d5560", helm: "#efe6d4", haut: HAUT[3], haar: "#262321", fahrzeug: rikscha() }) + `</g>`), { von: 480, bis: 800, d: 46, v: -12, y: FUSS }), css: TRET },
  // Domherr auf dem E-Roller: eine Hand am Lenker, eine am Hut
  { n: "e-roller", ort: "ufer", platz: "ufer-weg",
    bild: fahrt(schatten(2.3) + raedchen(-1.75, .42, .3) + L("M1.72 -.5L.98 -4.2", "#6f9c7c", .26) + L("M1.8 -.5L1.06 -4.2", "#8fbb98", .1) + F("M-1.7 -.72H1.3L1.62 -.5Q1.3 -.42 1.1 -.42H-1.5Z", "#4b4a4c") + F("M-1.6 -.8H1.24V-.68H-1.7Z", "#6f9c7c") + L("M-2.26 -.62Q-2.1 -1 -1.66 -.98L-1.3 -.76", "#4b4a4c", .13) + F("M-2.4 -.86L-2.2 -.98L-2.12 -.76L-2.3 -.66Z", ROT)
      + raedchen(1.8, .42, .3) + L("M1.34 -.98Q1.72 -1.12 2.1 -.86", "#6f9c7c", .13) + L("M.72 -4.2H1.24", TINTE, .2) + F("M1.1 -3.9L1.44 -3.84Q1.5 -3.66 1.36 -3.54L1.16 -3.56Z", "#fff0b8")
      + am(-.32, -.76, 1.2, (() => { const g = "#5a5563", s = "#413d49", l = "#6c6676", lila = "#96588f";
        return hand({ x: -.66, y: -5.34, u: [.5, -1], fern: true }) + W("-.3,-3.25! -1,-3.6 -1.56,-4.02 -1.58,-4.26 -1.06,-5.14! -.7,-5! -1.02,-4.3 -.36,-3.95!", s)
          + F("M-.5 -.36C-.54 -.22 -.57 -.1 -.55 0H.2C.32 0 .32 -.11 .22 -.15Q.02 -.2 -.14 -.38ZM.46 -.36C.42 -.22 .39 -.1 .41 0H1.16C1.28 0 1.28 -.11 1.18 -.15Q.98 -.2 .82 -.38Z", TINTE)
          + dreh("fu-pendel", -.3, -2.2, W("-.5,-2.4 -.2,-2 -.1,-.5! -.8,-.62! -1.4,-.95! -1.75,-1.02! -1.15,-1.6", s), "--w:5deg;--d:.23s")
          + dreh("fu-pendel", -.5, -2.6, W("-.45,-2.76! -1.1,-2.84 -1.6,-2.62 -2.2,-2.74! -2.14,-2.36! -1.6,-2.28 -1.05,-2.46 -.45,-2.36!", lila) + W("-.45,-2.5! -1.05,-2.62 -1.6,-2.42 -2.17,-2.52! -2.14,-2.36! -1.6,-2.28 -1.05,-2.46 -.45,-2.36!", "#77426f"), "--w:7deg;--d:.31s")
          + W("-.25,-4.06! -.62,-3.8 -.68,-3.3 -.58,-2.7 -.7,-1.6 -.95,-.56! -.3,-.3 .4,-.24 .98,-.34! .9,-1.4 .62,-2.5 .66,-3.3 .58,-3.78 .23,-4.02!", g) + W("-.25,-4.06! -.62,-3.8 -.68,-3.3 -.58,-2.7 -.7,-1.6 -.95,-.56! -.45,-.36! -.3,-1.6 -.2,-2.7 -.28,-3.4", s) + F("M.34 -2.3Q.6 -1.3 .62 -.3L.5 -.28Q.5 -1.3 .3 -2.3ZM.02 -2.3Q.1 -1.3 .06 -.26L-.06 -.27Q0 -1.3 -.06 -2.3Z", s)
          + F(pfad("M-.59-2.78Q0-2.62 .63-2.78L.62-2.36Q0-2.2-.6-2.36Z"), lila) + F([-3.66, -3.4, -3.14, -2.88, -2.1, -1.8, -1.5, -1.2, -.9].map((y, i) => `M${f(i < 4 ? .36 : .46 + (i - 4) * .06)} ${y}h.1v.1h-.1Z`).join(""), lila)
          + kopfbild({ x: .1, y: -4.66, hals: true, kopf: "hut", hut: "#45414d", haar: "#b9b2aa", brille: true }) + F("M-.2 -3.98Q.06 -3.74 .34 -3.96L.34 -3.76Q.06 -3.56 -.22 -3.78Z", PAPIER)
          + armbild({ von: [.3, -3.7], bis: [1.06, -2.9], mantel: l }); })()), { von: 500, bis: 780, d: 15, v: -3, y: FUSS }) },
  // Seniorin mit Rollator: Fanschal, Einkauf, Ballhupe und ein Fuchsschwanz an der Antenne
  { n: "rollator", ort: "ufer", platz: "ufer-weg", spiegeln: true,
    bild: hinher(am(-.8, 0, 1, L("M1 -2.02L2.3 -.5M2.1 -2.02L1.02 -.5", "#8f8a82", .15)
      // Antenne am Rahmen, vom Fahrtwind gebogen
      + dreh("fu-pendel", 2.74, -1.6, L("M2.74 -1.6Q3.3 -4.2 3 -6.5", "#57524d", .09) + F(kreis(2.99, -6.55, .1), "#57524d") + `<g transform="translate(3 -6.3)">` + dreh("fu-pendel", 0, 0, FUCHSSCHWANZ, "--w:6deg;--d:.8s") + `</g>`, "--w:1.6deg;--d:.7s")
      + geht(-.8, { mantel: "#7f8f9f", hose: "#5f564c", kopf: "dutt", haar: "#b5aea6", haut: HAUT[2], brille: true, armH: [1.02, -2.62], armV: [.9, -2.58], hinten: dreh("fu-pendel", -.4, -3.8, F(pfad("M-.3-4C-.8-4-1-3.74-1.42-3.84L-1.9-3.72L-1.78-3.24C-1.3-3.36-1-3.3-.3-3.5Z"), ROT) + F(pfad("M-.72-3.92L-.92-3.85L-.9-3.35L-.7-3.4ZM-1.2-3.8L-1.42-3.84L-1.36-3.34L-1.16-3.34ZM-1.9-3.72L-1.78-3.24L-1.66-3.27L-1.72-3.76Z"), PAPIER), "--w:5deg;--d:.7s"), vorn: F(pfad("M-.42-4.02Q0-3.5 .42-3.96L.46-3.66Q0-3.2-.48-3.7Z"), ROT) + F(pfad("M-.42-4.02Q-.3-3.88-.12-3.76L-.16-3.42Q-.36-3.54-.48-3.7Z"), "#a00f26") + F(pfad("M0-3.62L.14-3.6L.16-3.3L0-3.3ZM-.34-3.9L-.22-3.82L-.28-3.5L-.42-3.62Z"), PAPIER) }, 1.2)
      // Gestell: Holm vom Griff zum Vorderrad, Hinterbein, Sitz, Korb
      + L("M.1 -3.1H.5Q.86 -3.1 .96 -2.8L1.14 -2.02L2.44 -.5", "#b9b4aa", .17) + L("M2.2 -2.02L1.16 -.5", "#a5a097", .15) + L("M.04 -3.1H.58", TINTE, .22) + L("M.34 -2.84Q.64 -2.82 .76 -2.6", "#6b645a", .07)
      // Ballhupe; dann die Faust um den Griff
      + L("M.84 -3.34L.8 -2.98", "#8a6a2c", .1) + L("M.62 -3.44L1.04 -3.44", "#c2943e", .12) + F("M.98 -3.53Q1.24 -3.55 1.42 -3.8V-3.08Q1.24 -3.33 .98 -3.35Z", "#dbae50") + F("M.98 -3.41Q1.24 -3.38 1.42 -3.38V-3.08Q1.24 -3.33 .98 -3.35Z", "#b3832f") + F(kreis(.5, -3.45, .22, .17), "#3a3532") + F(kreis(.45, -3.51, .07, .04), "#6d6661")
      + F("M.1 -3.26Q.28 -3.34 .44 -3.25Q.52 -3.1 .44 -2.93Q.28 -2.86 .12 -2.93Q.05 -3.1 .1 -3.26Z", HAUT[2]) + L("M.2 -2.9V-3.03M.3 -2.89V-3.03M.4 -2.92V-3.03", "#c79d84", .04)
      + F("M.98 -2.16H2.3V-1.92H.98Z", "#4b4a4c")
      + am(2.35, -1.5, .78, flasche({ x: -.2, y: -.5 }) + L("M.3 -.9L.62 -2.3M.42 -.9L.86 -2.2", "#dfe6c8", .17) + W(".5,-1.9 .4,-2.7! .66,-2.5 .72,-3! .86,-2.5 1.16,-2.7! .98,-2.1 .8,-1.8", "#7f9f5c") + W(".7,-1.95 .72,-3! .86,-2.5 1.16,-2.7! .98,-2.1", "#64854a") + F("M-.96 -1Q0 -.8 .96 -1L.78 .1H-.78Z", "#c39a63") + F("M-.96 -1Q0 -.8 .96 -1L.92 -.76Q0 -.56 -.92 -.76Z", "#dcbb87") + L("M-.8 -.44H.84M-.78 -.16H.8", "#9c7646", .1))
      + raedchen(1.1, .44, .9) + raedchen(2.46, .44, .9)), { von: 709, bis: 740, d: 38, y: FUSS }) },
  // Dackel mit einem Stock, der länger ist als er selbst; vorn fährt eine Meise mit
  { n: "dackel", ort: "ufer", platz: "ufer-weg", spiegeln: true,
    bild: hinher(am(-1.1, 0, 1, (() => { const g = "#a8683a", s = "#85502c", ferne = "#6d4024", l = "#c98d58", h = "-2.1,-1.2 -1.6,-1.35 -1.2,-1 -1.38,-.55 -1.4,-.2 -1.16,-.13 -1.1,0! -1.66,0! -1.72,-.36 -2,-.75", v = ".98,-1.1 1.5,-1.2 1.52,-.75 1.4,-.45 1.42,-.19 1.62,-.12 1.66,0! 1.08,0! 1.1,-.4 .96,-.75", dx = (t, a) => t.replace(/(-?[\d.]+),/g, (_, x) => f(+x + a) + ",");
      const holz = "#a98a66", hs = "#7f6446";
      return schatten(2.2) + `<g class="fu-geht" style="--takt:.15s">` + dreh("fu-b2", -1.4, -.95, W(dx(h, .36), ferne)) + dreh("fu-b1", 1.5, -.9, W(dx(v, .32), ferne)) + pendel(-2, -1.45, Sch("-1.8,-1.45,.34 -2.5,-1.7,.22 -3.05,-2.3,0", g), 14, .17)
        + W("-2.1,-1.45 -1.6,-1.78 -.6,-1.7 .5,-1.7 1.3,-2.05 1.95,-2.1 2.08,-1.6 1.86,-.95 1.35,-.6 .5,-.64 -.7,-.72 -1.5,-.68 -2.08,-1", g) + W("2.06,-1.5 1.86,-.95 1.35,-.6 .5,-.64 -.7,-.72 -1.5,-.68 -.6,-.98 .5,-.98 1.4,-1.1", l) + W("-2.05,-1.5 -1.6,-1.78 -.6,-1.7 .5,-1.7 1.1,-1.92 .8,-1.5 -.3,-1.35 -1.3,-1.4", s)
        + dreh("fu-b1", -1.75, -.95, W(h, g)) + dreh("fu-b2", 1.2, -.9, W(v, g))
        + dreh("fu-pendel", 1.5, -1.9, W("1.5,-2 1.56,-2.55 1.9,-2.95 2.35,-3 2.72,-2.72 3.2,-2.52 3.62,-2.4 3.68,-2.18 3.3,-2.02 2.7,-1.88 2.1,-1.7 1.7,-1.6", g) + W("2.65,-2.28 3.2,-2.3 3.66,-2.22 3.3,-2.02 2.7,-1.88 2.1,-1.7 2.1,-1.95", l) + auge(2.44, -2.58, .09)
          + W("1.62,-1.72! 1.86,-1.64 2.16,-1.7! 2.2,-1.5 1.86,-1.4 1.58,-1.5!", ROT)
          // der Ast: dicker Bruch hinten, vorn kahle Zweige mit Knospen (das Stück kommt zu jeder Jahreszeit)
          + F("M.3 -1.42L.42 -1.72L3 -2.16L5.3 -2.66L6.6 -3.3L6.66 -3.2L5.5 -2.5L3 -1.92L.5 -1.4Z", holz) + F("M.3 -1.42L.36 -1.57L3 -2.04L5.4 -2.58L6.66 -3.2L5.5 -2.5L3 -1.92L.5 -1.4Z", hs) + L("M1.3 -1.8L1 -2.14", holz, .11) + E(.4, -1.57, .07, .16, "#e0c8a0", `transform="rotate(20 .4 -1.57)"`)
          + F(["5.2,-3,.09 5.62,-3.14,.07 6.02,-3.56,0", "6.28,-2.42,.09 6.66,-2.22,.06 7.02,-2.16,0", "6.5,-3.2,.1 6.96,-3.2,.07 7.44,-3.4,0"].map(schlauch).join(""), hs)
          + F(["4.4,-2.34,.18 5,-2.82,.14 5.42,-3.34,.1 5.56,-4.08,0", "5.45,-2.56,.17 6.1,-2.4,.12 6.7,-2.46,.09 7.28,-2.72,0", "6.3,-3.1,.15 6.8,-3.38,.11 7.12,-3.94,0"].map(schlauch).join(""), holz)
          + F(["5.53,-3.9,.06 5.57,-4.06,.14 5.61,-4.32,0", "5.94,-3.47,.05 6.04,-3.58,.12 6.2,-3.76,0", "7.06,-3.82,.06 7.13,-3.96,.14 7.25,-4.19,0", "7.32,-3.34,.05 7.46,-3.4,.12 7.68,-3.5,0", "7.16,-2.67,.05 7.3,-2.73,.12 7.52,-2.84,0", "6.92,-2.18,.05 7.05,-2.16,.11 7.28,-2.12,0", "5.36,-3.14,.05 5.27,-3.26,.12 5.19,-3.44,0", "6.82,-3.34,.05 6.75,-3.48,.12 6.73,-3.66,0", "6.2,-2.42,.05 6.25,-2.56,.1 6.36,-2.7,0"].map(schlauch).join(""), "#8a5f4b")
          + W("2.3,-1.96! 2.9,-1.94! 3.4,-2.02! 3.46,-1.88 3.2,-1.74 2.72,-1.66 2.24,-1.66", imSchatten(g, .12)) + W("2.3,-1.78 2.72,-1.74 3.3,-1.84 3.2,-1.74 2.72,-1.66 2.24,-1.66", imSchatten(g, .3)) + W("2.5,-2.5 3,-2.6 3.5,-2.42 3.62,-2.24 3.3,-2.14 2.9,-2.12 2.5,-2.16", g) + L("M3.5 -2.16Q3.1 -2.08 2.6 -2.12", "#5f3820", .05) + W("3.44,-2.52 3.7,-2.5 3.78,-2.32 3.62,-2.2 3.44,-2.3", TINTE)
          + am(4.1, -2.42, .62, `<g class="fu-dackel-meise">` + vogel({ farbe: "#7ba0b8", bauch: "#ecd06a", schnabel: "#57525a", s: -1 }) + F("M-.76 -1.06L-.5 -1.1L-.3 -1L-.36 -.94L-.56 -1.02Z", TINTE) + `</g>`)
          + W("1.68,-2.84 1.98,-2.86 2.14,-2.45 2.08,-1.8 1.84,-1.42 1.56,-1.6 1.5,-2.2", s), "--w:2deg;--d:.3s") + `</g>`; })()), { von: 520, bis: 567, d: 38, y: FUSS }),
    css: `.fu-dackel-meise{animation:fu-dackel-meise 5s ease-in-out infinite}@keyframes fu-dackel-meise{0%,40%,62%,100%{transform:translate(0,0)}44%{transform:translate(0,-.5px)}48%{transform:translate(0,0)}52%{transform:translate(0,-.4px)}56%{transform:translate(0,0)}}` },
  // Gänsemarsch: Der Dritte in der Reihe gehört nicht zur Familie
  { n: "gaensemarsch", ort: "ufer", platz: "ufer-weg", zeit: "fsh", spiegeln: true,
    bild: hinher(am(1, 0, 1, GANS) + am(-2.45, 0, 1, goessel(0)) + am(-4.15, 0, 1, goessel(-.07)) + am(-6.1, 0, .86, `<g class="fu-pendel" style="transform-box:fill-box;transform-origin:50% 100%;--w:3deg;--d:.22s">${schatten(.9)}${taube(1, 0, 4)}</g>`) + am(-8, 0, 1, goessel(-.12, 9)), { von: 714, bis: 752, d: 48, y: FUSS }) },
  // Zwei Wildkaninchen und ein Zylinder, aus dem Ohren wachsen
  { n: "kaninchen", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "sb",
    bild: U(1.3, `<clipPath id="fu-cp-kaninchen"><rect x="-3" y="-6" width="6" height="4.3"/></clipPath>` + E(0, -1.78, 1.04, .26, "#2f2c33") + `<g clip-path="url(#fu-cp-kaninchen)"><g class="fu-kaninchen-hut">${am(.02, -1.9, 1.08, kaninchenkopf("#f4efe7", -1))}</g></g>`
      + F(pfad("M-.72-1.66Q0-1.44 .72-1.66C.66-1.1 .68-.5 .76-.08Q0 .14-.76-.08C-.68-.5-.66-1.1-.72-1.66Z"), "#4b4753") + F(pfad("M-.72-1.66Q-.5-1.58-.14-1.55C-.3-1-.34-.5-.16 .05Q-.5 .02-.76-.08C-.68-.5-.66-1.1-.72-1.66Z"), "#38353f") + F(pfad("M-.69-1.52Q0-1.3 .69-1.52L.68-1.14Q0-.92-.68-1.14Z"), ROT) + F(pfad("M-.69-1.52Q-.5-1.44-.18-1.41Q-.25-1.2-.28-1.02Q-.5-1.06-.68-1.14Z"), "#a00f26") + F(pfad("M-1.1-1.8Q0-1.4 1.1-1.8Q1.06-1.62 .7-1.55Q0-1.38-.7-1.55Q-1.06-1.62-1.1-1.8Z"), "#5e5967")
      + `<g class="fu-kaninchen-weg">${am(-3, 0, 1.06, kaninchen({ farbe: "#b39a7c", v: -2 }))}</g>` + `<g class="fu-kaninchen-her">${am(3, 0, 1.06, `<g transform="scale(-1 1)">${kaninchen({ farbe: "#9c8f86", steht: true, v: -3.4 })}</g>`)}</g>`),
    css: `.fu-kaninchen-ohr{animation:fu-kaninchen-ohr 5s ease-in-out var(--v,0s) infinite}@keyframes fu-kaninchen-ohr{0%,62%,76%,100%{transform:rotate(0deg)}66%{transform:rotate(-13deg)}70%{transform:rotate(3deg)}}
.fu-kaninchen-hut{animation:fu-kaninchen-hut 9s ease-in-out infinite}@keyframes fu-kaninchen-hut{0%,8%,94%,100%{transform:translate(0,2.2px)}18%,26%{transform:translate(0,.9px)}32%,86%{transform:translate(0,0)}}
.fu-kaninchen-weg{animation:fu-kaninchen-weg 9s ease-in-out infinite}@keyframes fu-kaninchen-weg{0%,31%,96%,100%{transform:translate(0,0)}33%{transform:translate(-.25px,-.7px)}35%,90%{transform:translate(-.5px,0)}93%{transform:translate(-.25px,-.3px)}}
.fu-kaninchen-her{animation:fu-kaninchen-her 9s ease-in-out infinite}@keyframes fu-kaninchen-her{0%,33%,96%,100%{transform:translate(0,0)}35%{transform:translate(.1px,-.5px)}37%,90%{transform:translate(.2px,0)}}` },
  // Maulwurf mit Brille schaut aus dem Hügel. Den Wurm hinter sich sieht er trotzdem nicht.
  { n: "maulwurf", ort: "ufer", platz: "ufer-*", zeit: "fsh", stufe: 2,
    bild: amUfer(schatten(3.3, 1) + schatten(1.7, -3.8) + `<clipPath id="fu-cp-maulwurf"><rect x="-6" y="-7" width="12" height="6.9"/></clipPath><g clip-path="url(#fu-cp-maulwurf)">`
      // Wurm im kleinen Hügel
      + `<g class="fu-maulwurf-wurm">` + L("M-3.76 -.3C-3.8 -.7 -3.9 -1.1 -3.7 -1.6Q-3.46 -2.1 -3.02 -1.96", "#d99a8b", .34) + L("M-3.68 -.3C-3.7 -.7 -3.78 -1.1 -3.6 -1.55", "#c17f72", .12) + L("M-3.84 -.95L-3.6 -1.02M-3.82 -1.25L-3.56 -1.22", "#eab9ab", .1) + `<circle cx="-3.08" cy="-2.02" r=".06" fill="${TINTE}"/></g>`
      + E(1, -1.5, 1.35, .3, "#4f3a2b") + `<g class="fu-maulwurf-auf">`
      + W("-.15,-.3! -.2,-1 0,-2.4 .45,-3.3 1.05,-3.62 1.7,-3.35 2.1,-2.5 2.2,-1 2.15,-.3!", "#56525c") + W("-.15,-.3! -.2,-1 0,-2.4 .45,-3.3 1,-3.6 .55,-2.9 .4,-1.6 .5,-.3!", "#423f48") + W("1.1,-1.9 1.9,-2 2.16,-1.2 2.15,-.3! .9,-.3!", "#6a6570")
      // Schnauze, Brille, Pfoten
      + W("1.35,-2.9 1.9,-2.95 2.5,-2.72 2.9,-2.44 2.84,-2.24 2.3,-2.12 1.6,-2.16", "#6a6570") + W("2.55,-2.66 2.86,-2.64 3.02,-2.42 2.86,-2.22 2.56,-2.28", "#e0a090") + L("M2.2 -2.18Q2 -2.02 1.72 -2.06", "#35323a", .07)
      + `<g class="fu-maulwurf-brille">` + L("M.5 -2.96L1.16 -2.94", "#8a5a34", .11) + `<circle cx="2.14" cy="-3.02" r=".36" fill="#e6f0ee" stroke="#8a5a34" stroke-width=".11"/><circle cx="1.46" cy="-2.92" r=".46" fill="#eff6f4" stroke="#a46c3e" stroke-width=".13"/><circle cx="1.56" cy="-2.88" r=".2" fill="#2c2a2e"/><circle cx="1.63" cy="-2.95" r=".07" fill="#fff"/><circle cx="2.2" cy="-3" r=".15" fill="#2c2a2e"/><circle cx="2.25" cy="-3.05" r=".05" fill="#fff"/></g>`
      + W(".9,-3.66 1.2,-3.82 1.5,-3.6 1.3,-3.44 1,-3.5", "#7d5b41") + `</g>`
      // der große Hügel, davor liegen die Grabhände auf dem Rand
      + W("-2.1,.1! -1.7,-.5 -1,-.85 -.5,-1.4 0,-1.42 .5,-1.3 1.1,-1.26 1.7,-1.34 2.3,-1.44 2.7,-1.1 3.2,-.6 3.8,-.35 4.1,.1!", "#8a674a") + W("-2.1,.1! -1.7,-.5 -1,-.85 -.5,-1.4 -.3,-1.42 -.2,-.9 -.6,-.5 -.3,.1!|1,-.8 1.6,-.95 1.5,-.66 1.1,-.6|2.5,-.5 3.1,-.62 2.9,-.3 2.4,-.3", "#6f503a") + W(".1,-.66 .5,-.9 .7,-.62 .4,-.45|1.9,-.95 2.3,-1.12 2.4,-.84 2,-.74|1.7,-.34 2,-.46 2.1,-.22 1.8,-.16", "#a58262")
      + W("-5.3,.1! -4.8,-.5 -4.2,-.86 -3.6,-.9 -3.1,-.66 -2.6,-.3 -2.3,.1!", "#8a674a") + W("-5.3,.1! -4.8,-.5 -4.2,-.86 -4,-.5 -4.2,.1!", "#6f503a") + W("-3.7,-.5 -3.4,-.6 -3.3,-.38 -3.6,-.3", "#a58262") + `</g>`
      + `<g class="fu-maulwurf-hand">` + [-.1, 1.95].map(x => W(`${x - .1},-1.66 ${x + .2},-1.8 ${x + .55},-1.72 ${x + .78},-1.4 ${x + .84},-.95! ${x + .62},-1.12! ${x + .54},-.84! ${x + .36},-1.08! ${x + .2},-.84! ${x + .08},-1.14! ${x - .12},-1!`, "#e0a090") + L(`M${f(x + .05)} -1.3L${f(x + .55)} -1.34`, "#c07f72", .07)).join("") + `</g>`
      + W("-2.25,-.05 -2.05,-.2 -1.85,-.08 -1.95,.04 -2.2,.04|4.3,-.02 4.45,-.2 4.65,-.1 4.6,.04|4.9,0 5,-.1 5.1,0 5,.05", "#7d5b41")),
    css: `.fu-maulwurf-auf{animation:fu-maulwurf-auf 12s ease-in-out infinite}@keyframes fu-maulwurf-auf{0%,2%,94%,100%{transform:translate(0,2.7px)}7%{transform:translate(0,1.3px)}12%{transform:translate(0,1.5px)}18%,86%{transform:translate(0,0)}}
.fu-maulwurf-hand{animation:fu-maulwurf-hand 12s ease-out infinite}@keyframes fu-maulwurf-hand{0%,16%{transform:translate(0,-.5px);opacity:0}17%{transform:translate(0,-.5px);opacity:1}20%,84%{transform:translate(0,0);opacity:1}87%{transform:translate(0,-.35px);opacity:1}88%,100%{transform:translate(0,-.35px);opacity:0}}
.fu-maulwurf-brille{animation:fu-maulwurf-brille 12s ease-in-out infinite}@keyframes fu-maulwurf-brille{0%,46%,72%,100%{transform:translate(0,0)}52%,62%{transform:translate(.14px,.16px)}66%{transform:translate(0,-.04px)}}
.fu-maulwurf-wurm{animation:fu-maulwurf-wurm 12s ease-in-out infinite}@keyframes fu-maulwurf-wurm{0%,25%,80%,100%{transform:translate(0,1.7px)}31%,33%{transform:translate(0,.9px)}38%,74%{transform:translate(0,0)}}` },
  // Pfau schlägt sein Rad, der Spatz daneben auch
  { n: "pfau", ort: "ufer", platz: "ufer-*", zeit: "fs", stufe: 3, wetter: "sb",
    bild: U(1.6, `<defs><g id="fu-pfau-feder">` + F(pfad("M-.1 0C-.16-1.6-.5-2.8-.52-3.7C-.52-4.2-.3-4.5 0-4.54C.3-4.5 .52-4.2 .52-3.7C.5-2.8 .16-1.6 .1 0Z"), "#5f9a82") + F(pfad("M0 0C.03-1.6 .1-3 0-4.54C.3-4.5 .52-4.2 .52-3.7C.5-2.8 .16-1.6 .1 0Z"), "#4d8673")
      + E(0, -3.84, .36, .44, "#c9b26a") + E(0, -3.78, .26, .32, "#8fb7a0") + E(0, -3.72, .2, .23, "#3f8aa0") + E(0, -3.66, .12, .14, "#2c3f6b") + `</g></defs>`
      + `<g transform="translate(-.2 -1.9)">` + Array.from({ length: 7 }, (_, g) => g - 3).map(g => { const u = (r, m, gr) => Array.from({ length: m }, (_, i) => `<use href="#fu-pfau-feder" transform="rotate(${f(g * 30 + (i - (m - 1) / 2) * 30 / m)})${gr === 1 ? "" : `scale(${gr})`}"/>`).join("");
        const b = (g * 30 - 17) * Math.PI / 180, e = (g * 30 + 17) * Math.PI / 180, p = (r, w) => `${f(Math.sin(w) * r)} ${f(-Math.cos(w) * r)}`;
        return `<g class="fu-pfau-facher" style="--w:${f(-g * 27)}deg">` + u(4, 3, 1) + F(`M0 0L${p(3.3, b)}A3.3 3.3 0 0 1 ${p(3.3, e)}Z`, "#4d8673") + u(3, 3, .8) + u(2, 2, .6) + F(`M0 0L${p(1.2, b)}A1.2 1.2 0 0 1 ${p(1.2, e)}Z`, "#86a06c") + `</g>`; }).join("") + `</g>`
      // Flügel, Beine, Leib von vorn, Kopf im Profil
      + W("-.8,-2.3 -1.5,-1.8 -1.7,-1.1 -1.3,-.75 -.7,-1", "#b98a5c") + W(".5,-2.3 1.1,-1.8 1.3,-1.1 .9,-.75 .3,-1", "#a87a4e") + L("M-1.35 -1.7L-1.1 -1M-1.1 -1.95L-.85 -1.1M1 -1.7L.8 -1", "#8a6340", .08)
      + L("M-.5 -.9L-.46 -.05M-.74 0L-.46 -.06L-.2 0M.14 -.9L.16 -.05M-.1 0L.16 -.06L.44 0", "#8d8274", .11)
      + dreh("fu-pfau-hals", -.2, -1.4, W("-1.05,-1.5 -.85,-2.3 -.58,-3 -.5,-3.7 -.42,-4.2 -.02,-4.34 .2,-4.05 .12,-3.5 .16,-3 .46,-2.3 .66,-1.5 .4,-.85 -.2,-.62 -.8,-.85", "#3f6fa8") + W("-1.05,-1.5 -.85,-2.3 -.58,-3 -.5,-3.7 -.42,-4.2 -.3,-3.4 -.35,-2.6 -.62,-1.7 -.5,-.95 -.2,-.62 -.8,-.85", "#2f568a") + W("-.1,-3.1 .12,-2.4 .5,-1.6 .3,-1 .1,-1.7", "#5585b8")
        + L("M-.24 -4.3L-.66 -4.86M-.18 -4.32L-.4 -5M-.1 -4.34L-.1 -5.04M-.02 -4.34L.2 -4.96", "#3f6fa8", .06) + [[-.68, -4.9], [-.41, -5.06], [-.1, -5.12], [.21, -5.02]].map(([x, y]) => E(x, y, .11, .11, "#2f568a")).join("") + W(".1,-4.2! .36,-4.14 .66,-3.9! .36,-3.9 .1,-3.84!", "#5d564e") + W(".1,-4.2! .36,-4.14 .66,-3.9! .36,-4.02 .1,-4.02!", "#857c70") + W("-.28,-4.14 0,-4.22 .14,-4.1 -.02,-4.03|-.2,-3.9 .08,-3.9 .1,-3.8 -.1,-3.78", "#f2ece0") + auge(-.02, -4.06, .07))
      // Spatz mit eigenem Rad
      + am(5.3, 0, .8, schatten(.8) + `<g transform="translate(.55 -.6)">` + `<g class="fu-pfau-spatz">` + [-58, -35, -12, 11, 34].map((w, i) => `<g transform="rotate(${w + 14})">` + F(pfad("M-.05 0L-.17-1.05Q0-1.22 .17-1.05L.05 0Z"), i % 2 ? "#a8835c" : "#8d6c4a") + `</g>`).join("") + `</g></g>` + vogel({ s: -1, farbe: "#9a7753", bauch: "#e2d5c0", schnabel: "#57525a" }))),
    css: `.fu-pfau-facher{animation:fu-pfau-facher 14s ease-in-out infinite}@keyframes fu-pfau-facher{0%,3%,97%,100%{transform:rotate(var(--w))}13%{transform:rotate(calc(var(--w) * -.03))}15%,88%{transform:rotate(0deg)}48%{transform:rotate(0deg)}49%{transform:rotate(1.4deg)}50%{transform:rotate(-1.2deg)}51%{transform:rotate(1.4deg)}52%{transform:rotate(-1.2deg)}53%{transform:rotate(1deg)}54%{transform:rotate(0deg)}}
.fu-pfau-hals{animation:fu-pfau-hals 14s ease-in-out infinite}@keyframes fu-pfau-hals{0%,10%,100%{transform:rotate(0deg)}18%,60%{transform:rotate(-3deg)}68%,84%{transform:rotate(6deg)}}
.fu-pfau-spatz{animation:fu-pfau-spatz 14s ease-in-out infinite}@keyframes fu-pfau-spatz{0%,22%,92%,100%{transform:rotate(60deg) scale(.3,.9)}26%,86%{transform:rotate(0deg) scale(1,1)}}` },
  // Waschbär macht Wäsche
  { n: "waschbaer", ort: "ufer", platz: "ufer-*", zeit: "hw", stufe: 2,
    bild: U(2.6, schatten(1.4, -4.4) + schatten(.5, 4.9) // Papierkorb, Stecken und Leine
      + L("M4.9 .1L4.7 -4.6", "#9a7b58", .2) + L("M4.84 .1L4.64 -4.6", "#7d6143", .07) + L("M-4.3 -3.5Q0 -3.5 4.7 -4.3", "#8d847a", .07)
      + F(pfad("M-5.4-3.1H-3.4L-3.56 0H-5.24Z"), "#6c8a74") + F(pfad("M-5.4-3.1H-4.9L-4.84 0H-5.24Z"), "#567060") + L("M-4.55 -2.7V-.3M-4.15 -2.7L-4.2 -.3M-3.78 -2.7L-3.88 -.3", "#86a38d", .1) + F(pfad("M-5.56-3.4Q-4.4-3.6-3.24-3.4L-3.3-3H-5.5Z"), "#4f6858") + F(pfad("M-5.5-3.32Q-4.4-3.54-3.3-3.32Q-4.4-3.16-5.5-3.32Z"), "#3c4f44")
      // Wäsche: Ringelsocke, Serviette
      + pendel(2.5, -3.95, W("2.3,-3.96! 2.86,-4.02! 2.84,-3 3.2,-2.72 3.1,-2.42 2.7,-2.4 2.34,-2.74", PAPIER) + F(pfad("M2.31-3.6L2.86-3.66L2.85-3.4L2.32-3.34ZM2.32-3.08L2.85-3.14V-2.96L2.96-2.88L2.34-2.78Z"), ROT), 5, 1.7) + pendel(3.8, -4.15, F(pfad("M3.46-4.1L4.34-4.24L4.38-3Q4.1-2.9 3.9-3Q3.7-3.06 3.5-2.94Z"), "#8fb0c4") + F(pfad("M3.46-4.1L3.66-4.13L3.7-3.02L3.5-2.94Z"), "#7394a8"), 5, 1.9, -.6) + F("M2.5 -4.18h.12v.34h-.12ZM3.6 -4.36h.12v.34h-.12ZM4.12 -4.42h.12v.34h-.12Z", "#c99f6c")
      // Schwanz mit Ringen
      + dreh("fu-pendel", -1.5, -.4, Sch("-1,-.45,.7 -1.9,-.4,.9 -2.7,-.8,.95 -3.1,-1.6,.8 -3,-2.3,.3", WB.g) + W("-1.62,-.86! -1.86,-.88! -1.94,.03! -1.7,.04!|-2.16,-.96! -2.38,-1.08! -2.58,-.24! -2.34,-.1!|-2.52,-1.22! -2.62,-1.42! -3.4,-1.02! -3.2,-.66!|-2.68,-1.62! -2.72,-1.82! -3.5,-1.78! -3.52,-1.5!", WB.d) + Sch("-3.1,-2,.66 -3.06,-2.2,.5 -2.96,-2.45,0", WB.d), "--w:4deg;--d:1.9s")
      // Leib
      + W("-1.6,-.5 -1.55,-1.4 -1.1,-2.3 -.4,-2.9 .5,-2.7 .95,-1.9 .95,-.9 .9,-.16 1.05,0! -1.2,0! -1.52,-.14", WB.g) + W("-1.6,-.5 -1.55,-1.4 -1.1,-2.3 -.6,-2.75 -.85,-1.8 -.9,-.8 -.5,0! -1.2,0! -1.52,-.14", WB.s) + W(".1,-2.5 .7,-2.3 .95,-1.7 .95,-.9 .86,-.3 .4,-.6 .15,-1.5", WB.l) + W("-1.1,-.1 -1,-.8 -.4,-1 .05,-.66 .1,-.24 .6,-.2 .7,0! -1,0!", WB.s) + W(".05,-.2 .6,-.2 .72,0! .05,0!", WB.d)
      // Eimer
      + `<g class="fu-waschbaer-reib">` + Sch(".55,-2.25,.55 1.25,-2.35,.46 1.9,-1.9,.34", WB.s) + `</g>`
      + F(pfad("M.95-1.5H3.05L2.82-.06Q2 .1 1.18-.06Z"), "#a9b3b8") + F(pfad("M.95-1.5H1.5L1.62 0Q1.36-.02 1.18-.06Z"), "#8a959c") + F(pfad("M2.6-1.5H2.8L2.64-.03L2.46-.01Z"), "#cbd3d6") + L("M1.06 -.95Q2 -.78 2.95 -.95M1.16 -.3Q2 -.14 2.85 -.3", "#8a959c", .07) + E(2, -1.52, 1.08, .2, "#8a959c") + W("1.05,-1.55 1.1,-1.82 1.4,-1.96 1.62,-2.12 1.95,-2 2.3,-2.14 2.62,-1.92 2.95,-1.78 2.96,-1.54 2.4,-1.4 1.6,-1.4", "#fbfaf7") + W("1.3,-1.62 1.6,-1.74 1.9,-1.6 2.3,-1.76 2.7,-1.6 2.4,-1.44 1.6,-1.44", "#dfe5ea")
      + `<g class="fu-waschbaer-reib" style="--v:-.2s">` + Sch(".3,-2.1,.66 1.05,-1.95,.54 1.72,-1.86,.4", WB.g) + Sch(".25,-1.92,.2 1.05,-1.74,.16 1.7,-1.72,.12", WB.s) + W("1.5,-2.06 1.9,-2.06 2.08,-1.84 1.96,-1.64 1.6,-1.62", WB.d) + `</g>` + [[1.5, -2], [2.2, -2.1], [2.7, -1.9]].map(([x, y], i) => `<circle class="fu-auf" style="--d:3.4s;--v:${-i * 1.15}s;--h:-1.5px;--x:${i % 2 ? -.2 : .3}px" cx="${x}" cy="${y}" r="${[.13, .1, .15][i]}" fill="#f4f8fa"/>`).join("")
      // Kopf von vorn
      + `<g class="fu-waschbaer-kopf">` + W("-.95,-4.1 -.98,-4.72 -.6,-4.88 -.3,-4.5|.95,-4.5 1.2,-4.88 1.6,-4.72 1.55,-4.1", WB.s) + W("-.82,-4.2 -.82,-4.6 -.6,-4.7 -.42,-4.4|1.04,-4.4 1.24,-4.7 1.45,-4.6 1.44,-4.2", WB.w)
      + W("-.95,-4 -.5,-4.44 .3,-4.6 1.1,-4.44 1.55,-4 1.85,-3.4! 1.5,-3.1 .95,-2.7 .3,-2.5 -.35,-2.7 -.9,-3.1 -1.25,-3.4!", WB.g) + W("-.8,-3.95 -.35,-4.2 .12,-4 .3,-3.7 .48,-4 .95,-4.2 1.4,-3.95 1.7,-3.45! 1.3,-3.05 .9,-2.75 .3,-2.55 -.3,-2.75 -.7,-3.05 -1.1,-3.45!", WB.w)
      + W("-1.02,-3.42 -.72,-3.8 -.25,-3.84 .08,-3.6 .06,-3.3 -.3,-3.08 -.75,-3.1|1.62,-3.42 1.32,-3.8 .85,-3.84 .52,-3.6 .54,-3.3 .9,-3.08 1.35,-3.1", WB.d) + W(".18,-4.56 .42,-4.56 .4,-3.9 .3,-3.5 .2,-3.9", WB.s)
      + `<circle cx="-.3" cy="-3.48" r=".2" fill="#fdfcf9"/><circle cx=".9" cy="-3.48" r=".2" fill="#fdfcf9"/><g class="fu-waschbaer-auge"><circle cx="-.3" cy="-3.48" r=".12" fill="#2c2a2e"/><circle cx=".9" cy="-3.48" r=".12" fill="#2c2a2e"/></g>` + W(".1,-3.2 .3,-3.26 .5,-3.2 .42,-3.02 .3,-2.96 .18,-3.02", TINTE) + L("M.3 -2.96V-2.84M.12 -2.78Q.3 -2.88 .48 -2.78", "#857a78", .06) + `</g>`),
    css: `.fu-waschbaer-reib{animation:fu-waschbaer-reib 7s linear var(--v,0s) infinite}@keyframes fu-waschbaer-reib{0%,8%,16%,24%,32%,76%,84%,92%,100%{transform:translate(0,0)}4%,12%,20%,28%,80%,88%,96%{transform:translate(.16px,.1px)}}
.fu-waschbaer-kopf{transform-box:fill-box;transform-origin:50% 90%;animation:fu-waschbaer-kopf 7s ease-in-out infinite}@keyframes fu-waschbaer-kopf{0%,34%,78%,100%{transform:translate(.1px,.12px) rotate(7deg)}39%,74%{transform:translate(0,0) rotate(0deg)}}
.fu-waschbaer-auge{animation:fu-waschbaer-auge 7s ease-in-out infinite}@keyframes fu-waschbaer-auge{0%,34%,80%,100%{transform:translate(.05px,.07px)}39%,52%{transform:translate(0,0)}55%,62%{transform:translate(-.07px,0)}65%,72%{transform:translate(.07px,0)}}` },
  // Altes Paar: unten Hand in Hand, oben halten beide dieselbe Brezel fest und keiner lässt los; ihre Füße reichen nicht bis zum Boden
  { n: "bankpaar", ort: "ufer", platz: "ufer-*",
    bild: amUfer(am(0, 0, 1.25, bank({ breite: 5.6 })
      + (() => { const schuh = (x, y, c) => F(pfad(`M${f(x - .2)} ${f(y - .3)}H${f(x + .2)}C${f(x + .3)} ${f(y - .1)} ${f(x + .3)} ${y} ${x} ${y}C${f(x - .3)} ${y} ${f(x - .3)} ${f(y - .1)} ${f(x - .2)} ${f(y - .3)}Z`), c);
        const er = (() => { const m = "#7f8c6e", h = "#665e55", hs = imSchatten(h, .2), T = d => F(pfad(d), m);
          // ein Bein steht, das andere liegt darüber und wippt
          return F(pfad("M.06-1.75H.62L.52-.25H.18Z"), hs) + schuh(.35, 0, TINTE)
            + dreh("fu-pendel", .74, -1.82, F(pfad("M1-1.2L1.26-1.28L1.34-.96L1.06-.88Z"), "#b7ada0") + F(pfad("M1.04-1.02L1.34-1.1C1.44-.94 1.7-.86 1.76-.7Q1.74-.56 1.58-.58L1.12-.66Q1-.82 1.04-1.02Z"), TINTE) + F(pfad("M.5-1.8C.52-2.1 .92-2.14 1-1.86L1.3-1.18L.98-1.06Z"), h) + F(pfad("M.5-1.8L.6-1.9L1.1-1.1L.98-1.06Z"), hs), "--w:4deg;--d:1.3s")
            + F(pfad("M-.74-2.3C-.9-2-.88-1.66-.68-1.5C-.3-1.38 .3-1.46 .72-1.56C1-1.62 1.08-1.9 .94-2.08C.8-2.26 .4-2.32 0-2.34Z"), misch(h, "#fff3e2", .12)) + F(pfad("M-.82-1.86C-.84-1.7-.8-1.58-.68-1.5C-.3-1.38 .3-1.46 .72-1.56Q.94-1.62 1-1.8Q.4-1.62-.1-1.64Q-.6-1.64-.82-1.86Z"), h)
            + T("M-.3-4.05C-.66-3.98-.86-3.84-.88-3.44C-.9-2.9-.84-2.5-.84-2.05Q0-1.86 .84-2.05C.84-2.5 .9-2.9 .88-3.44C.86-3.84 .66-3.98 .3-4.05Q0-3.7-.3-4.05Z") + F(pfad("M-.3-4.05Q0-3.7 .3-4.05L.1-3.1H-.06Z"), "#efe6d8") + F(pfad("M-.3-4.05C-.66-3.98-.86-3.84-.88-3.44C-.9-2.9-.84-2.5-.84-2.05Q-.6-1.98-.36-1.95C-.44-2.6-.3-3.2-.44-3.7ZM-.02-3.1H.06L.05-1.92H-.02Z"), imSchatten(m, .2)); })();
        const sie = (() => { const m = "#9c5f78", s = imSchatten(m, .2); return [-.34, .3].map((x, i) => dreh("fu-pendel", x, -1.7, F(pfad(`M${x - .2}-1.8H${x + .2}L${x + .13}-.62H${x - .13}Z`), i ? "#d9b79c" : "#c9a58c") + schuh(x, -.42, "#6d4a55"), `--w:9deg;--d:1.5s;--v:${i ? -.9 : 0}s`)).join("")
            + F(pfad("M-.3-4C-.62-3.94-.8-3.8-.82-3.4C-.84-3-.62-2.8-.64-2.5C-.8-2.2-.94-1.8-.94-1.32Q-.5-1.16 0-1.24Q.5-1.16 .94-1.32C.94-1.8 .8-2.2 .64-2.5C.62-2.8 .84-3 .82-3.4C.8-3.8 .62-3.94 .3-4Q0-3.7-.3-4Z"), m) + F(pfad("M.3-4Q.62-3.94 .8-3.6C.84-3 .62-2.8 .64-2.5C.8-2.2 .94-1.8 .94-1.32Q.7-1.24 .46-1.22C.5-1.9 .2-2.3 .3-2.7C.4-3.2 .5-3.5 .3-4ZM-.36-2.2C-.3-1.9-.42-1.5-.4-1.22L-.28-1.22C-.26-1.6-.2-1.9-.36-2.2Z"), s) + F(pfad("M-.3-4Q0-3.7 .3-4L.34-3.86Q0-3.54-.34-3.86Z"), "#efe6d8"); })();
        const ring = "M0 .5C-.98 .52-1.02-.2-.72-.5C-.44-.76-.14-.5 0-.3C.14-.5 .44-.76 .72-.5C1.02-.2 .98 .52 0 .5M-.5 .38C-.3 .2-.1-.16 .26-.5M.5 .38C.3 .2 .1-.16-.26-.5";
        const brezel = L(ring, "#9a5a26", .27) + L(ring, "#cf8d45", .18) + L("M-.58 .33C-.34 .56 .34 .56 .58 .33", "#cf8d45", .25) + L("M-.4 .44Q0 .54 .4 .44", "#f3deb4", .08) + L("M-.84-.2Q-.8-.44-.56-.5M.34-.54Q.56-.62 .72-.4", "#e9b777", .05) + F([[-.9, .06], [-.3, -.52], [.56, -.46], [.9, .1], [-.02, -.18], [.3, .16]].map(([x, y]) => kreis(x, y, .04)).join(""), "#fdf8ee");
        return `<g transform="translate(-1.1 0)">${er}</g><g transform="translate(1.05 0)">${sie}</g>`
          + armbild({ von: [.34, -3.55], bis: [.04, -2.22], s: -1, mantel: "#9c5f78", lang: .76 }) + armbild({ von: [-.42, -3.6], bis: [-.02, -2.16], mantel: "#7f8c6e", lang: .8 })
          + dreh("fu-bankpaar-er", -1.1, -3.9, kopfbild({ x: -1.14, y: -4.68, hals: true, kopf: "kappe", hut: "#8d8172", haar: "#c4bdb4", bart: true, brille: true })) + dreh("fu-bankpaar-sie", 1.05, -3.8, kopfbild({ s: -1, x: 1.18, y: -4.58, hals: true, kopf: "dutt", haar: "#c4bdb4", haut: HAUT[2], band: "#9c5f78" }))
          + `<g class="fu-bankpaar-zieh">` + am(-.03, -3.14, .98, brezel) + armbild({ von: [-1.8, -3.6], bis: [-.84, -3.06], mantel: "#7f8c6e", lang: .8 }) + armbild({ von: [1.74, -3.5], bis: [.78, -3.04], s: -1, mantel: "#9c5f78", haut: HAUT[2], lang: .76 }) + `</g>`; })())),
    css: `.fu-bankpaar-zieh{animation:fu-bankpaar-zieh 7s ease-in-out infinite}@keyframes fu-bankpaar-zieh{0%,18%,60%,100%{transform:translate(0,0)}26%,34%{transform:translate(-.12px,.02px)}40%{transform:translate(-.03px,0)}46%,54%{transform:translate(.13px,.02px)}68%,74%{transform:translate(-.1px,0)}}
.fu-bankpaar-er{animation:fu-bankpaar-er 7s ease-in-out infinite}@keyframes fu-bankpaar-er{0%,18%,60%,100%{transform:rotate(0deg)}26%,36%{transform:rotate(-4deg)}46%,56%{transform:rotate(4deg)}}
.fu-bankpaar-sie{animation:fu-bankpaar-sie 7s ease-in-out infinite}@keyframes fu-bankpaar-sie{0%,18%,62%,100%{transform:rotate(0deg)}26%,34%{transform:rotate(-4deg)}46%,54%{transform:rotate(4deg)}72%,86%{transform:rotate(-6deg)}}` },
  // Nickerchen: Der Bauch hebt sich, dann das Boniblatt
  { n: "nickerchen", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "sb",
    bild: amUfer(am(0, 0, 1.2, bank({ breite: 7.6 })
      + (() => { const h = "#8a94a3", hs = "#6f7888", m = "#9fb7a4", ms = imSchatten(m, .18), so = "#efe2c6";
        return Sch("0,-2.3,.64 -1.5,-2.26,.54 -2.8,-2.22,.4", hs) + Sch("-2.72,-2.2,.38 -3.02,-2.3,.4 -3.14,-2.8,.32", so) + E(-3.17, -2.98, .1, .12, "#e0a98a")
          + `<g class="fu-nickerchen-bauch">` + W("-.35,-1.98! -.42,-2.5 -.02,-3.05 .65,-3.4 1.35,-3.22 2,-2.86 2.4,-2.4 2.4,-1.98!", m) + W("-.35,-1.98! -.4,-2.35 .4,-2.24 1.4,-2.26 2.4,-2.3 2.4,-1.98!", ms) + L("M.3 -3.24Q.2 -2.7 .34 -2.3", ms, .06) + `</g>`
          + Sch("-1.08,-3.5,.5 -1.42,-2.8,.42 -1.66,-2.24,.36", h) + Sch("-.92,-3.3,.16 -1.24,-2.76,.14 -1.5,-2.2,.12", hs) + Sch(".14,-2.36,.72 -.5,-3,.62 -1.06,-3.56,.5", h) + Sch(".2,-2.14,.26 -.4,-2.7,.2 -.86,-3.28,.14", hs) + W("-1.5,-2.36 -1.86,-2.36 -2.3,-2.2 -2.36,-1.98! -1.48,-1.98!", so)
          + `<g transform="translate(2.96 -2.5) rotate(90)">` + kopfbild({ s: -1, bart: true, haar: "#8a6a4c", hals: true }) + `</g>`
          + `<g class="fu-nickerchen-blatt">` + F(pfad("M2-3.4L2.3-3.62Q3-3.84 3.9-3.66L4.16-3.3L3-3.3Z"), "#cfc9bf") + F(pfad("M2-3.4Q2.5-3.62 3.06-3.42L3.1-2.5Q2.4-2.7 1.72-2.4Z"), PAPIER) + F(pfad("M3.06-3.42Q3.64-3.62 4.16-3.3L4.42-2.4Q3.7-2.72 3.1-2.5Z"), "#f0ece4") + F(pfad("M3.06-3.42L3.3-3.5L3.34-2.56L3.1-2.5Z"), "#d9d4cb")
            + L("M2.14 -3.16Q2.5 -3.28 2.88 -3.2M2.08 -2.96Q2.5 -3.08 2.9 -3M2.02 -2.76Q2.5 -2.88 2.92 -2.8", "#b5aea4", .06) + F(pfad("M3.4-3.38Q3.74-3.42 4.04-3.24L4.08-3.1Q3.74-3.28 3.41-3.24Z"), "#3a3734") + F(pfad("M3.5-2.72A.26 .26 0 0 1 4.02-2.7Q3.76-2.76 3.5-2.72Z"), ROT) + `</g>`
          + dreh("fu-pendel", 1.95, -2.66, Sch("1.95,-2.66,.52 1.86,-2,.44 1.72,-1.45,.34", m) + Sch("1.8,-2.6,.16 1.72,-2,.14 1.6,-1.45,.1", ms) + hand({ x: 1.67, y: -1.22, u: [-.2, 1] }), "--w:3deg;--d:2.4s")
          + [-2.9, -2.1].map(x => F(pfad(`M${x - .3}-.42C${x - .36}-.2 ${x - .36}-.1 ${x - .34} 0H${x + .5}C${x + .62} 0 ${x + .62}-.14 ${x + .5}-.18C${x + .3}-.24 ${x + .16}-.24 ${x + .06}-.44Z`), "#7a5a42") + E(x - .12, -.42, .18, .05, "#4f3a2b")).join(""); })())),
    css: `.fu-nickerchen-bauch{transform-box:fill-box;transform-origin:50% 100%;animation:fu-nickerchen-bauch 4.8s ease-in-out infinite}@keyframes fu-nickerchen-bauch{0%,100%{transform:scale(1,.94)}45%,52%{transform:scale(1,1.08)}}
.fu-nickerchen-blatt{transform-box:fill-box;transform-origin:100% 100%;animation:fu-nickerchen-blatt 4.8s ease-in-out infinite}@keyframes fu-nickerchen-blatt{0%,46%,96%,100%{transform:translate(0,0) rotate(0deg)}60%,80%{transform:translate(0,-.16px) rotate(9deg)}66%,74%{transform:translate(0,-.14px) rotate(7deg)}}` },
  // Vorlesestunde: Zwei Kinder und eine Ente hören zu
  { n: "vorleserin", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "sb",
    bild: amUfer(am(-.35, 0, .96, F("M-4.9 -.42H6.1L6.9 .1H-5.7Z", "#d9838a") + F("M-5.6 .02L6.78 .02L6.9 .1H-5.7Z", "#b8656d") + F("M-3.9 -.42H-3.1L-3.7 .02H-4.6ZM-2.1 -.42H-1.3L-1.6 .02H-2.5ZM-.3 -.42H.5L.5 .02H-.4ZM1.5 -.42H2.3L2.6 .02H1.7ZM3.3 -.42H4.1L4.7 .02H3.8ZM5.1 -.42H5.9L6.6 .02H5.7ZM-5.2 -.24H6.4L6.5 -.14H-5.4Z", "#f6e6dc", `opacity=".75"`)
      // Ente, der Junge mit angezogenen Knien
      + am(5.85, -.16, .74, ente({ schwimmt: true, s: -1 }))
      + am(4, 1.4, .86, figur({ s: -1, schatten: false, mantel: "#b9a6c6", kopf: "kurz", haar: "#5f4330", haut: HAUT[1], armH: [-1.05, -2.5], armV: [-1.1, -2.44], beine: Sch("-.1,-2.05,.5 -.9,-2.7,.48 -1.2,-3,.44", "#5f6f86") + Sch("-1.16,-3.02,.46 -1.3,-2.5,.4 -1.35,-1.95,.34", "#5f6f86") + F(pfad("M-1.12-2.02H-1.5C-1.7-1.94-1.86-1.86-1.84-1.72H-1.12Z"), "#8a5a42") }))
      // die Kleine auf dem Bauch, Kinn in den Händen
      + `<g transform="translate(-.4 0)">` + `<g class="fu-vorleserin-fuss">` + Sch("2.9,-.5,.42 3.1,-1.1,.36 3.02,-1.5,.28", "#4f5f7a") + W("2.86,-1.46 3.16,-1.44 3.2,-1.86 3.06,-1.98 2.9,-1.84", "#e0b24c") + `</g>` + `<g class="fu-vorleserin-fuss" style="--v:-.8s">` + Sch("3,-.46,.44 3.5,-.98,.38 3.55,-1.36,.28", "#62749a") + W("3.38,-1.32 3.7,-1.34 3.76,-1.74 3.62,-1.86 3.46,-1.72", "#edc46a") + `</g>`
      + Sch(".55,-1.05,.5 1.1,-.72,.72 1.8,-.5,.72", "#e7b650") + Sch(".7,-.78,.2 1.2,-.5,.3 1.9,-.32,.3", "#c9973a") + Sch("1.7,-.5,.72 2.4,-.46,.7 3.1,-.4,.46", "#62749a") + Sch("1.8,-.28,.3 2.5,-.26,.26 3.1,-.28,.2", "#4f5f7a")
      + am(.3, -1.9, .9, kopfbild({ s: -1, kopf: "zopf", haar: "#a8683a", band: ROT })) + Sch(".62,-.95,.34 .42,-.5,.32 .12,-.16,.3", "#e7b650") + Sch(".12,-.2,.26 -.02,-.7,.24 -.06,-1.15,.2", "#e7b650") + hand({ x: -.06, y: -1.34, u: [0, -1], s: -1, haut: HAUT[0] }) + `</g>`
      // die Vorleserin: Rock über den untergeschlagenen Beinen, Buch auf dem Schoß, die freie Hand erzählt mit
      + am(-3.5, 1.96, 1.18, figur({ schatten: false, mantel: "#7d93ad", kopf: "lang", haar: "#8a4f32", brille: true, armH: [1.22, -2.75], armV: [1.66, -4.2], klV: "fu-vorleserin-arm",
        beine: W("1.9,-1.98 2.3,-1.94 2.66,-1.8 2.62,-1.7! 1.9,-1.7!", HAUT[0]) + W("-.72,-2.15 0,-2.45 .7,-2.5 1.4,-2.35 2,-2.08 2.1,-1.72! -.95,-1.72! -1,-1.95", "#c9ad7c") + W("-.95,-1.72! -1,-1.95 -.5,-1.95 .4,-1.9 1.3,-1.98 2,-2.02 2.1,-1.72!", "#ab8f60") + L("M.3 -2.4Q.9 -2.2 1.1 -1.9", "#ab8f60", .08) }))
      + `<g transform="translate(-2.1 -1.46)">` + F(pfad("M-.66-.84Q-.3-.94 0-.72Q.34-.94 .74-.84V-.74L0-.5L-.66-.74Z"), PAPIER) + F(pfad("M-.72-.78L0-.56V.34L-.72 .12Z"), "#45759a") + F(pfad("M0-.56L.8-.78V.12L0 .34Z"), "#5f93b8") + F(pfad("M0-.56L.1-.59V.31L0 .34L-.08 .31V-.58Z"), "#345a78") + F("M.26 -.16A.2 .2 0 0 1 .62 -.26Z", "#f4d58a") + `</g>` + hand({ x: -2.26, y: -1.14, u: [1, .1], haut: HAUT[0] }))),
    css: `.fu-vorleserin-arm{animation:fu-vorleserin-arm 7s ease-in-out infinite}@keyframes fu-vorleserin-arm{0%,30%,70%,100%{transform:rotate(14deg)}38%{transform:rotate(-14deg)}46%{transform:rotate(-4deg)}54%{transform:rotate(-16deg)}62%{transform:rotate(-8deg)}}
.fu-vorleserin-fuss{transform-box:fill-box;transform-origin:40% 100%;animation:fu-vorleserin-fuss 1.7s ease-in-out var(--v,0s) infinite alternate}@keyframes fu-vorleserin-fuss{from{transform:rotate(-10deg)}to{transform:rotate(16deg)}}` },
  // Federball: Der Enkel springt, die Großmutter hat die Handtasche am Arm
  { n: "federball", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "sb",
    bild: (() => { const schlaeger = (x, y, w) => `<g transform="translate(${x} ${y}) rotate(${w})">` + L("M0 .2V-.95", "#8a5f38", .13) + L("M0 -.5V-1.05", "#6b655f", .08) + E(0, -1.62, .46, .6, "#fff", `fill-opacity=".35"`) + `<path fill="none" stroke="#a79f94" stroke-width=".04" d="M-.3 -2.05V-1.2M-.1 -2.2V-1.04M.1 -2.2V-1.04M.3 -2.05V-1.2M-.44 -1.8H.44M-.45 -1.55H.45M-.38 -1.3H.38"/>` + `<ellipse cx="0" cy="-1.62" rx=".46" ry=".6" fill="none" stroke="${ROT}" stroke-width=".11"/></g>`;
      return U(1.3, `<g class="fu-federball-enkel">` + am(-4.5, 0, 1.12, figur({ schatten: false, mantel: "#e0b24c", kurzarm: true, kopf: "kurz", haar: "#6b4a2e", haut: HAUT[1], armV: [1, -4.7], armH: [-1.5, -3.5], klV: "fu-federball-a", inHand: schlaeger(1.02, -4.74, 24),
          beine: beinbild({ teil: "ober", x: -.2, y: -2.05, hose: "#62749a", fern: true }).replace(/^/, `<g transform="rotate(38 -.2 -2.05)">`) + `</g><g transform="translate(-.78 -1.3) rotate(74)">` + beinbild({ teil: "unter", x: 0, y: 0, hose: HAUT[1], nackt: true, schuh: "" }) + F(pfad("M-.2 .74C-.24 .88-.27 1-.25 1.1H.5C.62 1.1 .62 .99 .52 .95C.38 .89 .26 .9 .16 .72Z"), "#f2ece0") + `</g>`
            + `<g transform="rotate(-14 .2 -2.05)">` + beinbild({ teil: "unter", x: .22, y: -1.1, hose: HAUT[1], nackt: true, schuh: "" }) + F(pfad("M.02-.36C-.02-.22-.05-.1-.03 0H.72C.84 0 .84-.11 .74-.15C.6-.21 .48-.2 .38-.38Z"), "#fdfcf9") + beinbild({ teil: "ober", x: .22, y: -2.05, hose: "#62749a" }) + `</g>` })) + `</g>`
        + `<ellipse cx="4.6" cy="0" rx="1.3" ry=".2" fill="#112" opacity=".14"/>` + am(4.6, 0, 1.16, figur({ s: -1, schatten: false, rock: true, mantel: "#8c7aa8", kopf: "dutt", haar: "#c4bdb4", haut: HAUT[2], brille: true, strumpf: "#d8b59a", armH: [.9, -2.9], armV: [-1.5, -4.3], klV: "fu-federball-b", inHand: schlaeger(-1.52, -4.34, -16),
          inHandH: L("M.72 -2.8Q.6 -1.9 .56 -1.7M.72 -2.8Q1 -2 1.1 -1.7", "#5f4636", .08) + F(pfad("M.3-1.74H1.34L1.44-.94Q.84-.84 .22-.94Z"), "#8a5f46") + F(pfad("M.3-1.74H1.34L1.38-1.44Q.84-1.3 .27-1.44Z"), "#a5755a") + F("M.76 -1.5h.16v.16h-.16Z", "#e5c35c") }))
        + `<g class="fu-federball-ball">` + F(pfad("M-.2 0L-.62-.3Q-.74 0-.62 .3Z"), "#f4f1ea") + F(pfad("M-.2 0L-.66-.02Q-.68 .2-.62 .3Z"), "#cfccd2") + L("M-.56 -.22L-.24 -.02M-.6 0H-.24M-.56 .22L-.24 .02", "#b9b3ab", .035) + F("M-.24 -.13H-.1A.13 .13 0 0 1 -.1 .13H-.24Z", ROT) + `</g>`, -4.5); })(),
    css: (() => { const A = [-2.45, -7.35], B = [2.25, -7], hoch = 1.2, k = [], p = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - 4 * hoch * u * (1 - u)]; let vor = null;
      for (const [a, b, t0] of [[A, B, 0], [B, A, 50]]) for (let i = 0; i <= 8; i++) { const u = i / 8, [x, y] = p(a, b, u), [x2, y2] = p(a, b, u + .01); let w = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI; if (vor !== null) { while (w - vor > 180) w -= 360; while (w - vor < -180) w += 360; } vor = w; k.push(`${f(t0 + u * 49)}%{transform:translate(${f(x)}px,${f(y)}px) rotate(${Math.round(w)}deg)}`); }
      return `.fu-federball-ball{animation:fu-federball-ball 3.6s linear infinite}@keyframes fu-federball-ball{${k.join("")}100%{transform:translate(${A[0]}px,${A[1]}px) rotate(${Math.round(vor)}deg)}}
.fu-federball-a{animation:fu-federball-a 3.6s ease-in-out infinite}@keyframes fu-federball-a{0%,100%{transform:rotate(0deg)}9%{transform:rotate(42deg)}34%,70%{transform:rotate(14deg)}88%{transform:rotate(-34deg)}}
.fu-federball-b{animation:fu-federball-b 3.6s ease-in-out infinite}@keyframes fu-federball-b{0%,22%{transform:rotate(0deg)}42%{transform:rotate(16deg)}50%{transform:rotate(-4deg)}57%{transform:rotate(-20deg)}78%,100%{transform:rotate(0deg)}}
.fu-federball-enkel{animation:fu-federball-enkel 3.6s linear infinite}@keyframes fu-federball-enkel{0%,100%{transform:translate(0,-.5px);animation-timing-function:ease-in}11%,80%{transform:translate(0,.1px)}90%{transform:translate(0,-.2px)}}`; })() },
];
