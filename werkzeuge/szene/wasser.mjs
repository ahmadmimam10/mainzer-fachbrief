// Der Rhein vor der Stadt (Lage „wasser“, Band 1280 × 50, y = 0 ist die Uferlinie), dazu alles, was die Seite auf dem Wasser bewegt:
// WELLEN (ziehen langsam hin und her), SCHIFF (Ausflugsschiff), WASSERDINGE (Regenringe, Eisschollen, Laub). Der Blauverlauf kommt aus der Seite.
//
// Spiegelbild: Jede Datei der Stadt nennt in `spiegel` ihre groben Farbflächen. Zeile für Zeile wird bestimmt, welche Farbe dort vorn liegt, und
// daraus werden einzelne, beidseitig spitze Wellenstücke – am Ufer dicht, nach vorn schmaler, lockerer und blasser.
// Das Bild liegt genau unter der Stadt: Es muss in der Seite gleich breit sein wie die Stadtlagen (--L * 10 * --nah).
import { maler, farben, mix, re, poly, welle, linse, kreis, zufall, weich } from "./pinsel.mjs";
import { spiegel as rand } from "./rand.mjs";
import { spiegel as links } from "./links.mjs";
import { spiegel as peter } from "./peter.mjs";
import { spiegel as schloss } from "./schloss.mjs";
import { spiegel as christus } from "./christuskirche.mjs";
import { spiegel as hausL } from "./haeuser-links.mjs";
import { spiegel as quintin } from "./quintin.mjs";
import { spiegel as hausR } from "./haeuser-rechts.mjs";
import { spiegel as holzturm } from "./holzturm.mjs";
import { spiegel as stephan } from "./stephan.mjs";
import { spiegel as rechts } from "./rechts.mjs";
import { spiegelung as baeume } from "./ufer.mjs";

const B = 1280, STAUCH = .37, RUHE = [574, 706];                 // vor dem Logo liegt die aufgeschlagene Zeitung, dort bleibt das Wasser frei
const klemm = (n, a, b) => Math.max(a, Math.min(b, n));

// ---- Was sich spiegelt, von hinten nach vorn ----
const TUERME = [["#b2bbcf", [[707, 8.6], [720.8, 8.6], [720.8, 57.6], [707, 57.6]]], ["#c0c7d7", [[724.2, 14.4], [736.7, 14.4], [736.7, 57.6], [724.2, 57.6]]]];
const PETER = [465.1, 477].flatMap(x => [["#a7aab6", [[x - 1.9, 38], [x - 2.1, 35], [x - .9, 32], [x - .3, 26], [x + .3, 26], [x + .9, 32], [x + 2.1, 35], [x + 1.9, 38]]], ["#ecc0b3", [[x - 1.9, 46.5], [x - 1.9, 37.6], [x + 1.9, 37.6], [x + 1.9, 46.5]]]]);
const STADT = [...TUERME, ...rand, ...links, ...PETER, ...peter, ...schloss, ...christus, ...hausL, ...quintin, ...hausR, ...stephan, ...holzturm.filter(([c]) => c !== "#f0d79b"), ...rechts];   // ohne die Fahnen vor dem Rathaus

/** Schnitt eines Vielecks mit der Waagerechten y → [x1, x2] */
const schnitt = (p, y) => { let a = 1e9, b = -1e9; for (let i = 0; i < p.length; i++) { const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length]; if ((y1 <= y) === (y2 <= y)) continue; const x = x1 + (x2 - x1) * (y - y1) / (y2 - y1); a = Math.min(a, x); b = Math.max(b, x); } return b > a ? [a, b] : null; };
/** sichtbare Farbstücke einer Zeile: vorn deckt hinten ab */
const zeile = (flaechen, y) => { let s = []; for (const [farbe, p] of flaechen) { const q = schnitt(p, y); if (!q) continue; const [a, b] = q; s = s.flatMap(t => t.b <= a || t.a >= b ? [t] : [{ ...t, b: a }, { ...t, a: b }].filter(u => u.b - u.a > .01)); s.push({ farbe, a, b }); }
  s.sort((p, q) => p.a - q.a); return s.reduce((l, t) => { const v = l[l.length - 1]; if (v && v.farbe === t.farbe && t.a - v.b < .3) v.b = t.b; else l.push({ ...t }); return l; }, []); };

// Wellenstücke im Raster von 1/20 Einheit als ganze Zahlen: halb so viel Text
const G = n => Math.round(n * 20), paar = z => z.map((n, i) => (i && n >= 0 ? " " : "") + n).join("");
/** beidseitig spitzes, leicht geschwungenes Stück von a bis b, Dicke d, neig = Höhenunterschied der Enden */
const stueck = (a, b, y, d, neig, bauch) => { const l = G(b - a), h = d * 20 * .68, n = G(neig); if (l < 4) return ""; const r = Math.round;
  if (l < 64 || l > 330) return `M${G(a)} ${G(y)}q${paar([r(l * (.36 + bauch * .28)), r(-h * 1.2), l, n])} ${paar([r(-l * (.38 + bauch * .28)), r(h * 1.25), -l, -n])}`;
  return `M${G(a)} ${G(y)}c${paar([r(l * (.16 + bauch * .2)), r(-h * (1 - bauch * .5)), r(l * (.72 + bauch * .14)), r(-h * (.5 + bauch * .5)) + n, l, n])}c${paar([r(-l * (.14 + bauch * .18)), r(h * (1 - bauch * .4)), r(-l * .76), r(h * (.6 + bauch * .4)) - n, -l, -n])}`; };

/** stadt = Flächen, die sich spiegeln (hinten zuerst), baeume = Bestand am Ufer, ruhe = Bereich vor der aufgeschlagenen Zeitung, der frei bleibt */
export default (v, { stadt = STADT, baeume: bestand, ruhe = RUHE } = {}) => {
  const T = farben(v), schnee = v === "schnee", kalt = schnee || v === "winter", z = zufall(498), lagen = {};
  const mal = (farbe, deck, d) => { if (!d) return; const k = farbe + "|" + deck; (lagen[k] = lagen[k] || []).push(d); };
  const leg = () => { const s = Object.entries(lagen).map(([k, d]) => { delete lagen[k]; const [c, o] = k.split("|"); return `<path fill="${c}" fill-opacity="${o.replace(/^0/, "")}" d="${d.join("")}"/>`; }).join(""); return `<g transform="scale(.05)">${s}</g>`; };
  const ruhig = x => x > ruhe[0] - 2 && x < ruhe[1] - 5;
  const daecher = { "#a7aab6": 1, "#aeb1bc": 1, "#c0c2ca": 1 };
  // im Wasser sind die Farben etwas satter und kühler als am Haus, sonst stünden sie als graue Schlieren da
  const nass = c => { if (schnee) return mix(daecher[c] ? "#eef2f6" : c, "#c3cedb", daecher[c] ? .15 : .34); return mix(c, v === "winter" ? "#b9c4d2" : "#b5b6c8", v === "winter" ? .24 : .12); };
  // Kronen etwas breiter und tiefer als am Ufer, damit vom Baum im Wasser mehr bleibt als ein Strich
  const gruen = baeume(v, bestand).map(([c, p]) => { const m = (p[0][0] + p[3][0]) / 2, u = p[4][1]; return [c, p.map(([x, y]) => [m + (x - m) * 1.12, y === u ? Math.min(56.9, y + 2.4) : y])]; });
  const flaechen = [...stadt, ...gruen, [schnee ? "#eef2f6" : T.wiese.schatten, [[0, 56.9], [B, 56.9], [B, 58.5], [0, 58.5]]]];

  // ---- Spiegelbild der Stadt ----
  for (let y = 1.05, j = 0; y < 19.4; j++) {
    const schritt = .46 + y * .034, voll = klemm(1.02 - y * .033, .42, 1), deck = y < 2.8 ? .78 : y < 5.4 ? .66 : y < 9 ? .55 : y < 13.5 ? .46 : .36;
    for (const s of zeile(flaechen, 60 - y / STAUCH)) {
      const breit = s.b - s.a, aussen = s.b < 395 || s.a > 885; if (breit < .35) continue;
      // ganz außen (nur auf sehr breiten Bildschirmen zu sehen) längere und weniger Stücke
      const teil = aussen ? 30 : 8.8; if (aussen && breit < 8 && (j + Math.round(s.a)) % 3 === 0) continue; let x = s.a;
      while (x < s.b - .3) {
        let l = breit < teil * 1.35 ? s.b - x : teil * (.55 + z() * .9); if (s.b - x - l < 2.4) l = s.b - x;
        const m = x + l / 2, wank = Math.sin(y * 2.3 + m * .05) * (.1 + y * .032), rand = (.1 + y * .03) * (z() - .3), luecke = l > 5 ? z() * y * .11 : 0;
        const weg = ruhig(m) ? y > 2 || z() < .5 : z() > 1.12 - y * .024 && breit > 3;
        // einzelne Stücke eine Spur heller oder dunkler: Fenster, Gesimse und Himmel mischen sich im Wasser
        const q = z(), farbe = aussen || q < .62 ? nass(s.farbe) : q < .82 ? mix(nass(s.farbe), "#8f93ab", .24) : mix(nass(s.farbe), "#fff6ea", .42);
        if (!weg) mal(farbe, ruhig(m) ? .34 : deck, stueck(x - rand + wank, x + l + rand + wank - luecke, y + (z() - .5) * .16, schritt * voll * (.72 + z() * .62), (z() - .5) * .22, z()));
        x += l;
      }
    }
    y += schritt;
  }
  const bild = leg();

  // ---- Widerschein der Kaimauer: ruhiges Band mit gewellter Unterkante, dunkler Saum direkt an der Wand ----
  const band = (y, t, weite, s) => { const q = zufall(s), p = [[0, y]]; for (let x = 6; x < B - 5; x += weite * (.5 + q())) p.push([x, y + (p.length % 2 ? 1 : -1) * t * (.4 + q() * .6)]); p.push([B, y]); return `M0 0V${y}${weich(p)}V0Z`; };
  const mauer = maler(v, "rechts", "wasser"), k = T.kai, tief = kalt ? "#8fa3b4" : "#8aa5b5";
  mauer.fl(mix(k.grund, "#b4c6d2", schnee ? .5 : .34), .9, band(.56, .2, 6, 5)).fl(mix(k.tief, tief, .4), .6, band(.2, .07, 11, 8));

  // ---- Lichtkanten zwischen den Spiegelungen: der Himmel schaut durch ----
  const himmel = schnee ? "#f4f8fb" : "#f6f9fa";
  for (let i = 0; i < 150; i++) { const y = 1.3 + z() * z() * 21, x = 300 + z() * 680, l = (1.8 + z() * 5) * (1 + y * .05); if (x + l > ruhe[0] - 3 && x < ruhe[1] + 1) continue; mal(himmel, y < 8 ? .6 : .42, stueck(x, x + l, y, .13 + y * .013, (z() - .5) * .16, z())); }

  // ---- Sonnenglitzer zur Bildmitte hin ----
  const sonne = schnee ? "#fffdf8" : kalt ? "#fff3e2" : "#fff2dc", glut = schnee ? "#f8efe6" : kalt ? "#fde3cc" : "#ffe0bd";
  for (let i = 0; i < 84; i++) { const s = i % 2 ? 1 : -1, y = 1.7 + Math.pow(z(), 1.3) * 25, weit = -Math.log(1 - z() * .97) * (13 + y * .5), l = (.5 + z() * z() * 2.4) * (1 + y * .035), x = (s > 0 ? ruhe[1] + 1.5 : ruhe[0] - 1.5) + s * (weit + l / 2); mal(i % 3 ? sonne : glut, i % 3 ? .92 : .8, stueck(x - l / 2, x + l / 2, y, .1 + l * .05 + y * .005, (z() - .5) * .08, .5)); }
  return bild + mauer.svg() + leg();
};

// =====================================================================================================================
// Ziehende Wellen: zwei Pfade (Flächen), vor dem Logo frei, auch wenn die Seite sie um 6 Einheiten verschiebt. Nur bis y = 27: Weiter unten
// geht das Wasser in das Papier der Seite über, dort stünden sie als einzelne Striche neben dem Titel
// =====================================================================================================================
const FREI = (a, b, rand = 0) => b < RUHE[0] - rand || a > RUHE[1] + rand;
export const WELLEN = (() => {
  const z = zufall(61), d = { blau: "", weiss: "" }, f = n => +n.toFixed(2); let n = 0;
  const setze = (hell, a, b, y, h, s) => { n++; if (y < 27) d[hell ? "weiss" : "blau"] += welle(f(a), f(b), f(y), f(h), s); };
  for (let i = 0; n < 92; i++) {
    const y = 2.2 + Math.pow(z(), 1.5) * 36, x = i % 5 ? 330 + z() * 620 : z() * B, l = (4 + z() * 12) * (.7 + y * .035), hell = z() < .45, h = .11 + y * .0095;
    if (!FREI(x - 4, x + l + 8, 7)) continue;
    setze(hell, x, x + l, y, h, i % 2 ? 1 : -1);
    // manche Wellen haben eine kürzere Begleiterin, leicht versetzt
    if (z() < .45) { const u = x + l * (.3 + z() * .4), w = l * (.35 + z() * .25), q = y + h * 2.6 + .25; if (FREI(u, u + w, 7)) setze(hell, u, u + w, q, h * .75, i % 2 ? -1 : 1); }
  }
  const kurz = s => s.replace(/-?\d+\.?\d*/g, q => String(+(+q).toFixed(2)));
  return { blau: kurz(d.blau), weiss: kurz(d.weiss) };
})();

// =====================================================================================================================
// Ausflugsschiff der Rheinschifffahrt: Bug links, Sonne links (rechts vom Dom). Wasserlinie y = 4,6. Rumpf gezeichnet bei x 715–741,5, es fährt
// bei x 707–733 (dazu ±4 in der Seite): So ist es auch auf dem Handy ganz zu sehen (bis x 742) und verdeckt das Logo nicht (bis x 699)
// =====================================================================================================================
export const SCHIFF = (() => {
  const m = maler("sommer", "links", "schiff"), { T } = m, P = T.putz, L = T.leuchtrot, E = T.eisen, GL = T.glas;
  // Spiegelbild und Kielwasser
  m.fl("#7d9cb6", .3, welle(716.4, 742.4, 4.95, .5, -1)).fl(P.glanz, .7, welle(717.6, 740.6, 5.15, .3, 1), welle(719.5, 734, 5.85, .2, -1), welle(724, 739, 6.5, .14, 1)).fl(L.schatten, .35, welle(719, 738.6, 5.45, .1, 1));
  // Sonnendeck: Masten, Sonnensegel, Steuerhaus, Schornstein
  m.f(E.grund, [723.4, 726.4, 729.6, 732.6, 735.6].map(x => re(x, -.35, .12, 1.3)));
  m.f(P.glanz, "M723 -.3Q729.5 -.72 736.2 -.3V-.06H723Z").f(P.schatten, re(723, -.1, 13.2, .1));
  m.f(P.grund, poly([719.9, 1], [720.2, -.55], [722.5, -.55], [722.5, 1])).f(P.glanz, poly([719.9, 1], [720.2, -.55], [720.7, -.55], [720.6, 1])).f(GL.grund, poly([720.15, .3], [720.25, -.25], [722.3, -.25], [722.3, .3])).f(GL.himmel, poly([720.15, .3], [720.25, -.25], [721, -.25], [720.7, .3])).s(P.licht, .1, "M721 -.25V.3M721.7 -.25V.3").f(P.glanz, re(719.8, -.78, 3, .24));
  m.f(E.schatten, re(721.2, -2.3, .1, 1.55), re(720.85, -1.8, .8, .07));
  m.f(P.licht, poly([732.9, -.5], [733.1, -1.75], [734.5, -1.75], [734.6, -.5])).f(L.grund, poly([733, -1.1], [733.07, -1.5], [734.53, -1.5], [734.56, -1.1])).f(E.schatten, re(733, -1.86, 1.6, .15));
  for (const [x, c, h] of [[724.5, T.tuerblau, 0], [725.3, T.rose, .1], [728.2, T.tuergruen, 0], [730.9, T.ocker, .05], [731.6, T.tuerrot, 0], [736.6, T.tuerblau, .08]]) m.f(c.grund, `M${x - .24} 1V${.42 + h}Q${x} ${.18 + h} ${x + .24} ${.42 + h}V1Z`).f("#d9ae97", kreis(x, .14 + h, .14));   // Fahrgäste an Deck
  m.s(E.licht, .07, "M722.6 .38H737.4M722.6 .68H737.4").s(E.licht, .06, Array.from({ length: 16 }, (_, i) => `M${722.9 + i * .95} .36V1`));
  // Salondeck mit Fensterband
  m.f(P.grund, poly([718.4, 2.75], [719.1, 1], [738, 1], [738.3, 2.75])).f(P.glanz, re(718.6, .9, 19.8, .22)).f(P.schatten, re(719, 1.12, 19.1, .1));
  const f = Array.from({ length: 11 }, (_, i) => 719.5 + i * 1.66);
  m.f(GL.grund, f.map(x => re(x, 1.45, 1.36, .78))).f(GL.himmel, f.map((x, i) => poly([x, 1.45], [x + .5 + (i % 3) * .2, 1.45], [x + .15 + (i % 3) * .2, 2.23], [x, 2.23])));
  // Achterdeck mit Reling
  m.f(P.licht, re(738.2, 2.2, 2.9, .1)).s(P.schatten, .08, Array.from({ length: 4 }, (_, i) => `M${738.9 + i * .68} 2.25V2.8`));
  // Rumpf mit Sprung: am Bug höher, roter Streifen, Bullaugen, Wasserpass
  m.f(P.glanz, "M715.3 2.1Q720 2.72 727 2.74H741.5Q741.5 3.9 740.4 4.6H718.1Q716.2 3.7 715.3 2.1Z").f(P.grund, "M716.6 3.62Q720 3.86 727 3.86H741.3Q741 4.25 740.4 4.6H718.1Q717.2 4.2 716.6 3.62Z");
  m.f(L.tief, "M715.7 2.75Q720 3.2 727 3.2H741.45V3.5H727Q720 3.5 715.9 3.08Z").f("#9a5a58", "M717.7 4.38H740.7Q740.6 4.5 740.4 4.6H718.1Z");
  m.f(E.grund, Array.from({ length: 9 }, (_, i) => kreis(721.6 + i * 2, 3.86, .13)));
  // Bugreling, Anker, Heckfahne in den Farben der Stadt (weiß-rot)
  m.s(E.licht, .07, "M715.5 1.5Q717 1.85 718.7 1.95M715.55 1.5V2.1M716.6 1.75V2.3M717.7 1.9V2.45").f(E.tief, re(717.3, 3.05, .18, .45));
  m.s(E.schatten, .1, "M741.1 2.7L742 .4").f(L.schatten, "M742 .45Q742.9 .2 743.5 .55T745 .5V1Q744.2 1.3 743.5 1T741.8 .95Z").f(P.glanz, "M741.8 .95Q742.9 .7 743.5 1T745 1V1.5Q744.2 1.75 743.5 1.5T741.6 1.45Z");
  // Bugwelle und Kielwasser
  m.f("#fdfefe", "M717 4.72Q718 4.1 719.4 4.5Q721.5 4.5 724 4.72Q720 5 717 4.72Z", welle(729, 738, 4.68, .14, 1), "M739.6 4.66Q741 4.25 742.4 4.5Q745 4.5 748 4.8Q744 5.02 739.6 4.66Z", welle(744, 752, 5.35, .14, 1), welle(742.5, 747.5, 5.75, .1, -1));
  return `<g class="i-schiff"><g transform="translate(-8.5)">${m.svg()}</g></g>`;
})();

// =====================================================================================================================
// Je nach Wetter und Jahreszeit auf dem Wasser
// =====================================================================================================================
/** Stellen übers Wasser verteilt, hinten dicht und klein, vorn größer; mitte = Anteil im sichtbaren Bereich */
const stellen = (n, saat, y0, y1, breit, abstand) => { const z = zufall(saat), aus = []; for (let t = 0; aus.length < n && t < 4000; t++) { const x = 380 + z() * 520, y = y0 + Math.pow(z(), 1.35) * (y1 - y0), g = .62 + y * .028; if (!FREI(x - breit * g, x + breit * g, 2) || aus.some(q => Math.hypot(q.x - x, (q.y - y) * 3.2) < abstand * (g + q.g) / 2)) continue; aus.push({ x, y, g, s: x > RUHE[1] ? 1 : -1 }); } return [aus.sort((a, b) => a.y - b.y), z]; };
export const WASSERDINGE = (() => {
  const r1 = n => String(+n.toFixed(2)).replace(/^(-?)0\./, "$1.");
  const [ro, zr] = stellen(12, 23, 3.5, 31, 4, 26);
  const regen = `<g>${ro.map(({ x, y, g }, i) => `<ellipse class="w-ring" cx="${r1(x)}" cy="${r1(y)}" rx="${r1(3 * g)}" ry="${r1(.78 * g)}" style="animation-delay:-${((i * 1.37 + zr() * .5) % 3.6).toFixed(1)}s"/>`).join("")}</g>`;

  // Eisschollen: unregelmäßige Platte, dicke Kante zum Wasser, weiche Schneeauflage, zarter Schatten im Wasser
  const [so, zs] = stellen(24, 41, 3, 34, 6, 15), eis = maler("schnee", "rechts", "eis"), E = { kante: "#a9bccd", hell: "#dbe5ee", schnee: "#fdfefe", schatten: "#8fa6b8" };
  for (const { x, y, g, s } of so) { const b = (1.5 + zs() * zs() * 4.6) * g, h = b * (.15 + zs() * .07), dick = .16 + .11 * g, n = 6 + Math.floor(zs() * 4), v = zs() * .6;
    const p = Array.from({ length: n }, (_, i) => { const w = (i + v + (zs() - .5) * .45) / n * 6.283, k = .76 + zs() * .34; return [x + Math.cos(w) * b * k, y + Math.sin(w) * h * k]; });
    const q = k => p.map(([a, c]) => [x + (a - x) * k, y + (c - y) * k]), vorn = p.map(([a, c]) => [a, c + (c > y - h * .35 ? dick : 0)]);
    eis.fl(E.schatten, .3, linse(x - b * 1.08, x + b * 1.05, y + h + dick * .8, h * .75)).f(E.kante, poly(...vorn)).f(E.hell, poly(...p));
    const sch = q(.87).map(([a, c]) => [a - s * b * .03, c - .1 * g]), mitte = (a, c) => [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
    eis.f(E.schnee, `M${mitte(sch[n - 1], sch[0]).join(" ")}` + sch.map((a, i) => `Q${a.join(" ")} ${mitte(a, sch[(i + 1) % n]).join(" ")}`).join("") + "Z");
    if (zs() < .5) { const a = x + (zs() < .5 ? -1 : 1) * (b + .9 * g), c = y + (zs() - .2) * h, w = (.35 + zs() * .4) * g; if (FREI(a - w, a + w, 1)) eis.f(E.kante, poly([a - w, c], [a - w * .6, c + w * .5], [a + w * .7, c + w * .46], [a + w, c])).f(E.schnee, poly([a - w, c], [a - w * .3, c - w * .32], [a + w * .6, c - w * .24], [a + w, c], [a + w * .3, c + w * .2], [a - w * .5, c + w * .2])); } }

  // Laub: Platane (gezackt), Linde und Weide, flach auf dem Wasser, jedes mit einem kleinen Schatten; manche ziehen einen Ring
  const [ho, zh] = stellen(34, 77, 2.6, 30, 2, 9), lb = maler("herbst", "rechts", "laub"), TON = [["#d79a62", "#edc08c"], ["#c47f5c", "#dda382"], ["#dcb768", "#f0d799"], ["#b97460", "#d3998a"]];
  ho.forEach(({ x, y, g }, i) => { const [c, hell] = TON[i % 4], gr = g * (.82 + zh() * .4), w = zh() * 6.28, dreh = ([a, b]) => [x + (a * Math.cos(w) - b * Math.sin(w)) * gr, y + (a * Math.sin(w) + b * Math.cos(w)) * gr * .56];
    const form = i % 3 ? [[-1.1, 0], [-.6, -.42], [.1, -.5], [.7, -.25], [1.15, 0], [.7, .25], [.1, .5], [-.6, .42]] : [[-.95, .05], [-.55, -.3], [-.7, -.85], [-.1, -.6], [.25, -1], [.45, -.42], [1.15, -.35], [.75, 0], [1.15, .35], [.45, .42], [.25, 1], [-.1, .6], [-.7, .85], [-.55, .3]];
    const halb = form.slice(0, Math.floor(form.length / 2) + 1), stiel = [dreh([-.5, 0]), dreh([-1.7, .2])];
    lb.fl("#7f9db0", .4, linse(x - 1.3 * gr, x + 1.3 * gr, y + .5 * gr, .34 * gr)).f(c, i % 3 ? `M${dreh(form[0]).join(" ")}Q${dreh([0, -1]).join(" ")} ${dreh(form[4]).join(" ")}Q${dreh([0, 1]).join(" ")} ${dreh(form[0]).join(" ")}Z` : poly(...form.map(dreh)));
    lb.f(hell, i % 3 ? `M${dreh(form[0]).join(" ")}Q${dreh([0, -1]).join(" ")} ${dreh(form[4]).join(" ")}Q${dreh([0, -.1]).join(" ")} ${dreh(form[0]).join(" ")}Z` : poly(...halb.map(dreh))).s(c, .1 * gr, `M${stiel[0].join(" ")}L${stiel[1].join(" ")}`);
    if (i % 5 === 1) lb.s("#ffffff", .1, `M${r1(x - 2.3 * gr)} ${r1(y + .25)}A${r1(2.3 * gr)} ${r1(.62 * gr)} 0 0 0 ${r1(x + 2.3 * gr)} ${r1(y + .25)}`); });
  return { regen, schnee: `<g>${eis.svg()}</g>`, herbst: `<g>${lb.svg()}</g>` };
})();
