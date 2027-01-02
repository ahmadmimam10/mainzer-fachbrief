// Die Hügel hinter der Stadt (ganze Breite, zwei Lagen). Was sofort „hier“ sagt: links der bewaldete Taunus, rechts Rheinhessen mit
// Rebzeilen, die den Hang hinunterlaufen, hellen Wirtschaftswegen und dem weißen Wingertshäuschen („Trullo“), ganz rechts am Horizont
// der breite Rücken des Donnersbergs. Die Kammlinien kommen aus funde/hilfen.mjs – dort oben laufen Schafe, Hirsche und Wanderer,
// deshalb bleibt die Kuppe des fernen Hügels (x 660–880) frei von Bäumen.
import { maler, mix, zufall, kreis, balken, re, poly, laub } from "./pinsel.mjs";
import { huegelFern, huegelNah } from "../funde/hilfen.mjs";

// ---- Linien über das Land -------------------------------------------------------------------------------------------
/** Kurvenzug durch fn von x0 nach x1 (auch rückwärts), trifft fn an jeder Stützstelle genau und dazwischen auf wenige Hundertstel */
const zug = (fn, x0, x1, schritt = 40) => { const n = Math.max(1, Math.round(Math.abs(x1 - x0) / schritt)), d = (x1 - x0) / n, st = x => (fn(x + .05) - fn(x - .05)) / .1; let s = "";
  for (let i = 0; i < n; i++) { const a = x0 + d * i, b = a + d; s += `C${a + d / 3} ${fn(a) + st(a) * d / 3} ${b - d / 3} ${fn(b) - st(b) * d / 3} ${b} ${fn(b)}`; } return s; };
/** Fläche zwischen zwei Linien; unten darf auch eine feste Höhe sein */
const land = (oben, unten, x0, x1, schritt) => `M${x0} ${oben(x0)}${zug(oben, x0, x1, schritt)}` + (typeof unten === "number" ? `V${unten}H${x0}Z` : `L${x1} ${unten(x1)}${zug(unten, x1, x0, schritt)}Z`);
/** Streifen, der an beiden Enden spitz ausläuft und dem Gelände folgt: Felder, Lichter, Schattenfalten */
const streif = (fn, x0, x1, ab, d, schritt = (x1 - x0) / 2) => { const m = x => Math.sin(Math.PI * Math.max(0, Math.min(1, (x - x0) / (x1 - x0)))); return land(x => fn(x) + ab - m(x) * d * .35, x => fn(x) + ab + m(x) * d * .65, x0, x1, schritt); };
/** Waldsaum: runde Kronen dicht an dicht entlang fn; g = mittlere Kronenbreite, tief = wie weit der Wald den Hang hinunterreicht */
const wald = (z, fn, x0, x1, g, tief) => { let y = fn(x0) + .3, s = `M${x0} ${y}`; const kronen = [];
  for (let x = x0; x < x1 - .2;) { let w = g * (.55 + z() * .95); if (x + w > x1 - g * .4) w = x1 - x; const rand = Math.min(1, (x - x0 + w) / (3 * g), (x1 - x) / (3 * g)), h = w * (.3 + z() * .16) * (.5 + .5 * rand), e = fn(x + w) + .3 - (z() - .5) * .25 * rand * g;
    s += `Q${x + w * (.42 + z() * .16)} ${(y + e) / 2 - 2 * h} ${x + w} ${e}`; kronen.push([x + w / 2, (y + e) / 2, w, h]); x += w; y = e; }
  const m = x => 1 - (2 * (x - x0) / (x1 - x0) - 1) ** 2; return [s + zug(x => fn(x) + .3 + tief * m(x), x1, x0, (x1 - x0) / 5) + "Z", kronen]; };
/** Licht auf einzelnen Kronen, zur Sonne hin versetzt (s = 1: Sonne rechts) */
const kappen = (z, kronen, s, anteil = .6) => kronen.filter(k => k[2] > 1.2 && z() < anteil).map(([x, y, w, h]) => `M${x - s * w * .08} ${y - h * .82}Q${x + s * w * .3} ${y - h * .9} ${x + s * w * .34} ${y - h * .15}Q${x + s * w * .16} ${y - h * .5} ${x - s * w * .08} ${y - h * .82}Z`).join("");

// ---- Farben: die Töne des Pinselkastens, je weiter weg, desto mehr Morgenluft darin -----------------------------------
const TOENE = ["glanz", "licht", "grund", "schatten", "tief"];
const fern = (stoff, hauch, t) => Object.fromEntries(TOENE.map(n => [n, mix(stoff[n], hauch, t)]));
/** warme Luft vor dem Horizont, kühle über den Wäldern */
const luft = (T, v) => v === "schnee" ? [T.schnee.grund, T.schnee.schatten] : [mix(T.rose.licht, T.creme.licht, .5), mix(T.taube.licht, T.creme.licht, v === "herbst" ? .5 : .3)];
/** Laub des Waldes; kahle Wälder stehen als graubrauner Flaum da */
const laubton = (T, art, hauch, t) => T[art].kahl ? fern(Object.fromEntries(TOENE.map(n => [n, mix(T.rinde[n], T.busch[n], .3)])), hauch, t * .9) : fern(T[art], hauch, t);

// =====================================================================================================================
// Ferner Hügel
// =====================================================================================================================
const glocke = (x, m, b) => Math.exp(-(((x - m) / b) ** 2));
const taunus = x => 47.6 - 4.6 * glocke(x, 318, 62) - 2.6 * glocke(x, 420, 60) - 1.5 * glocke(x, 236, 40) + .35 * Math.sin(x / 17);
const donnersberg = x => 51.5 - 6 * glocke(x, 1196, 46) - 2.2 * glocke(x, 1150, 26) + .3 * Math.sin(x / 15);

export const ferne = v => {
  const m = maler(v, "links", "huegel-f"), { T } = m, [warm, kuehl] = luft(T, v), w = m.schnee, z = zufall(7);
  const W = w ? fern(T.schnee, T.taube.licht, .1) : fern(T.wiese, mix(warm, kuehl, .6), .5), B = laubton(T, "busch", mix(kuehl, T.taube.grund, .25), w ? .5 : .55), B2 = Object.fromEntries(TOENE.map(n => [n, mix(B[n], W[n], .4)])), blau = mix(T.taube.grund, warm, .55), blau2 = mix(mix(T.taube.grund, T.wiese.grund, .3), warm, .48);
  // Horizont: links der Taunus mit dem Feldberg, rechts der breite Donnersberg
  m.grob(n => n.f(blau, land(taunus, 55, 170, 640, 47), land(donnersberg, 58, 1080, 1280, 33)).f(blau2, land(x => taunus(x) + 2.2 + 1.3 * Math.sin(x / 41 + 1), 55, 240, 600, 60), land(x => donnersberg(x) + 2.4, 58, 1110, 1260, 50)));
  // der Hügel selbst: helle Kuppe, darunter zwei Geländefalten
  const F = huegelFern;
  m.grob(n => { n.f(W.licht, land(F, 60, 0, 1280)); n.f(mix(W.licht, W.grund, .55), land(x => F(x) + 2.6 + 1.5 * Math.sin(x / 37 + .4), 60, 0, 1280, 64));
  n.f(W.grund, land(x => F(x) + 6.2 + 1.8 * Math.sin(x / 45 + 2.2), 60, 0, 1280, 64));
  // Hänge zur Sonne in der Bildmitte fangen Licht
  n.f(W.glanz, streif(F, 655, 728, .9, 1.5), streif(F, 120, 205, .9, 1.4), streif(F, 975, 1003, .5, .8)); });
  // Felder: Getreide, Brache, Wiese als lange Streifen am Hang
  const acker = w ? T.schnee.schatten : mix(mix(T.ocker.grund, T.wiese.licht, v === "sommer" ? .2 : .45), warm, .42), gruen = mix(W.grund, B.licht, .4);
  m.grob(n => n.f(acker, streif(F, 716, 772, 4.2, 1.1), streif(F, 790, 868, 2.1, 1), streif(F, 1016, 1104, 2, 1.1), streif(F, 210, 300, 2.4, 1), streif(F, 404, 484, 2.4, 1.2)).f(gruen, streif(F, 742, 806, 2.5, .8), streif(F, 905, 1010, 4.2, 1.1), streif(F, 436, 505, 4.2, 1)));
  // Wälder: links bis auf den Kamm, rechts nur am Fuß des Hangs und in Gehölzen
  const saum = (fn, x0, x1, g, tief, s, farbe = B, anteil = .3) => { const [d, k] = wald(z, fn, x0, x1, g, tief); m.grob(n => n.f(farbe.grund, d).f(w ? T.schnee.grund : farbe.licht, kappen(z, k, s, anteil))); };
  saum(x => F(x) + .3, 0, 168, 3, 3.4, 1); saum(x => F(x) + 1.2, 318, 400, 3, 2.4, 1);
  const fuss = x => F(x) + 9 + 2 * glocke(x, 735, 22);
  saum(fuss, 652, 752, 2.3, 3.2, -1, B, .6); saum(x => fuss(x) + 1.3 + .4 * Math.sin(x / 5), 648, 736, 2, 3, -1, B2, .5);
  saum(x => F(x) + .5, 986, 1040, 3, 1.9, -1); saum(x => F(x) + 1.4, 884, 930, 2, 2, -1);
  return m.svg();
};

// =====================================================================================================================
// Naher Hügel
// =====================================================================================================================
const N = huegelNah;
/** Stelle im Weinberg: u = Rebzeile (Abstand auf dem Kamm), s = 0 Kamm … 1 Talgrund. Die Zeilen laufen von der Kuppe (Mitte) fächerförmig in der Falllinie herab */
const hang = (mitte, fach) => (u, s) => { const x = mitte + (u - mitte) * (1 + fach * s), y = N(x); return [x, y + (61.5 - y) * s]; };

export const huegel = v => {
  const m = maler(v, "links", "huegel"), { T } = m, [warm, kuehl] = luft(T, v), w = m.schnee, z = zufall(23), kahl = v === "winter" || w;
  const W = w ? fern(T.schnee, T.taube.licht, .04) : fern(T.wiese, mix(warm, kuehl, .5), .28), BU = laubton(T, "busch", kuehl, .3), LI = laubton(T, "linde", kuehl, .32), PL = laubton(T, "platane", kuehl, .32), AH = laubton(T, v === "fruehling" ? "bluete" : "ahorn", kuehl, .34);
  m.grob(n => n.f(W.grund, land(N, 60, 0, 1280)).f(W.licht, streif(N, 560, 790, 1, 1.9), streif(N, 130, 320, .9, 1.6), streif(N, 1190, 1290, .9, 1.6)));

  // ---- Weinberge: heller Boden, darauf Rebzeilen, die nach unten weiter und breiter werden; dazwischen Wirtschaftswege ----
  const erde = w ? T.schnee.licht : mix(mix(T.bruch.licht, T.wiese.licht, { fruehling: .6, sommer: .6, herbst: .35, winter: .66 }[v]), warm, .3), weg = w ? T.schnee.grund : mix(T.kai.licht, warm, .5);
  const reben = (w ? [T.rinde.grund, T.rinde.grund, T.rinde.grund] : { fruehling: [T.linde.grund, T.wiese.schatten, T.linde.schatten], sommer: [T.wiese.schatten, T.linde.schatten, T.platane.grund], herbst: [T.linde.grund, T.ahorn.licht, T.linde.schatten], winter: [T.rinde.grund, T.rinde.schatten, T.rinde.grund] }[v]).map(c => mix(c, warm, w ? .3 : kahl ? .42 : .28));
  /** Weinberg um eine Kuppe herum: Zeilen in der Falllinie (stueck) oder quer dazu (quer), Wege, gemeinsamer Boden */
  const berg = (mitte, fach) => { const P = hang(mitte, fach), dicke = kahl ? [.09, .13] : [.2, .3];
    const rand = (s, u0, u1, n = 10) => Array.from({ length: n + 1 }, (_, i) => P(u0 + (u1 - u0) * i / n, s)), zone = (u0, u1, s0, s1, n) => poly(...rand(s0, u0, u1, n), ...rand(s1, u1, u0, n));
    return { P, zone, stueck: (u0, u1, s0, s1, farbe, du = 1.1) => { const d = [], g = du / 1.05; for (let u = u0 + .3; u < u1 - .25; u += du) { const [a, b] = P(u, s0), [c, e] = P(u, s1), [k, l] = dicke.map(q => q * g); d.push(poly([a - k, b], [a + k, b], [c + l, e], [c - l, e])); } m.grob(n => n.f(farbe, d)); },
      quer: (u0, u1, s0, s1, farbe, n) => { const d = []; for (let i = 0; i < n; i++) { const p = rand(s0 + (s1 - s0) * (i + .5) / n, u0, u1, 2), b = dicke[0]; d.push(poly(...p.map(([x, y]) => [x, y - b]), ...p.reverse().map(([x, y]) => [x, y + b]))); } m.grob(q => q.f(farbe, d)); } }; };
  const [r1, r2, r3] = reben, A = berg(792, .6), D = berg(1056, .8);
  m.grob(n => n.f(erde, A.zone(715, 874, .045, .65, 9), D.zone(1004, 1108, .1, .6, 5)));
  A.stueck(717, 734, .06, .32, r1); A.stueck(735, 752, .055, .31, r2); A.stueck(753, 771, .05, .3, r1); A.stueck(772, 790, .05, .3, r3); A.quer(791, 812, .05, .3, r1, 6); A.stueck(813, 832, .055, .31, r2); A.stueck(833, 852, .06, .32, r1); A.stueck(853, 872, .08, .33, r3);
  // darunter meist Häuser davor: wenige, breite Zeilen quer zum Hang
  A.quer(726, 742, .37, .63, r3, 5); A.stueck(743, 757, .37, .64, r1, 1.5); A.quer(758, 774, .37, .62, r2, 5); A.stueck(775, 788, .37, .62, r1, 1.5); A.quer(789, 822.5, .37, .63, r3, 5); A.quer(824, 840, .37, .63, r1, 5); A.quer(842, 859, .38, .64, r3, 4);
  D.quer(1006, 1033, .12, .56, r1, 4); D.stueck(1035, 1073, .12, .56, r3, 2.9); D.quer(1075, 1106, .12, .56, r2, 4);
  // Wirtschaftswege: quer durch den Hang und hinunter in die Stadt
  m.grob(n => n.f(weg, A.zone(712, 876, .325, .36, 9), poly(A.P(752.1, .05), A.P(752.9, .05), A.P(753.3, .34), A.P(743.1, .7), A.P(741.9, .7), A.P(752, .34))));

  // ---- links: Wald in zwei Staffeln, darunter Gärten und Streuobst am Hang ----
  const saum = (fn, x0, x1, g, tief, art, s) => { const [d, k] = wald(z, fn, x0, x1, g, tief); m.grob(n => n.f(art.grund, d).f(w ? T.schnee.grund : art.licht, kappen(z, k, s, .32))); };
  saum(x => N(x) + .4, 0, 176, 3.6, 5, PL, 1); saum(x => N(x) + 3.6, 18, 134, 5, 6, LI, 1);
  const beet = mix(erde, W.licht, .4); m.grob(n => n.f(beet, streif(N, 186, 246, 2.6, 1.3), streif(N, 236, 318, 4.4, 1.3)).f(mix(W.grund, BU.licht, .5), streif(N, 206, 286, 3.7, .6), streif(N, 270, 336, 2, .6)));

  // ---- Gehölze: dichte kleine Gruppen ohne sichtbare Stämme, mehrfach gesetzt; winters graubrauner Flaum mit feinem Geäst ----
  const gruppe = (kronen, saat) => m.vorlage(b => b.grob(n => { const q = zufall(saat), S = -1;
    n.f(mix(W.schatten, BU.schatten, .5), `M-2.4 .1Q0 -.5 2.6 .1Q0 .45 -2.4 .1Z`);
    for (const [x, y, rx, ry, art] of kronen) { const ecken = rx > .8 ? 9 : 7; if (kahl) { n.f(mix(art.grund, W.grund, .3), laub(x, y, rx, ry, ecken + 1, q, .2)); if (w) n.f(T.schnee.licht, laub(x + S * .1, y - ry * .5, rx * .66, ry * .38, 7, q, .22)); else n.f(mix(art.licht, W.licht, .4), laub(x + S * rx * .25, y - ry * .3, rx * .55, ry * .5, 7, q, .25)); }
      else n.f(art.schatten, laub(x, y, rx, ry, ecken, q, .16)).f(art.grund, laub(x + S * rx * .16, y - ry * .18, rx * .78, ry * .74, ecken, q, .18)).f(art.licht, laub(x + S * rx * .36, y - ry * .38, rx * .45, ry * .4, 6, q, .24)); } }));
  const hain = gruppe([[.9, -1.3, 1.1, 1.3, PL], [-.85, -1, 1.2, 1, LI], [.5, -.5, .95, .6, AH]], 5), hecke = gruppe([[-.95, -.55, 1.15, .62, BU], [.7, -.6, 1.2, .72, LI]], 12);
  const auf = (P, ...o) => o.map(([u, s]) => P(u, s));
  const unten = (...o) => o.map(([x, d]) => [x, N(x) + d]);
  m.setze(hain, [...auf(A.P, [711, .24], [876, .3], [747.5, .69]), ...auf(D.P, [1108, .25]), ...unten([181, 1.9], [228, 4.4], [262, 2.6], [301, 4.6])]);
  m.setze(hecke, [...auf(A.P, [714.5, .345], [770.5, .345], [834, .345]), ...unten([244, 2.2], [553, 1.1], [690, 1])]);
  trullo(m, ...A.P(754.9, .15), warm);
  return m.svg();
};

/** Trullo: weiß gekalktes Rundhäuschen mit Kegelhaube aus Bruchstein und Knauf, wie es in Rheinhessen in den Wingerten steht. (x, y) = Fuß */
function trullo(m, x, y, warm) {
  const { T } = m, P = fern(T.putz, warm, .12), K = fern(T.bruch, T.putz.licht, .55), X = m.X(x);
  m.f(mix(T.wiese.schatten, warm, .3), `M${x - 1.5} ${y + .05}Q${x + .5} ${y - .4} ${x + 2.5} ${y + .15}Q${x + .6} ${y + .4} ${x - 1.5} ${y + .05}Z`);
  const wand = [[1.2, y + .12], [1.1, y - 1.5]], haube = [[1.36, y - 1.45], [1.2, y - 2.1, .8, y - 3, .2, y - 3.5]];
  m.rund(x, wand, P, { sohle: "flach", bahnen: 3 }); m.rund(x, haube, K, { bahnen: 3 }); m.f(P.schatten, re(x - 1.18, y - 1.4, 2.36, .2));
  m.f(T.holz.schatten, `M${X(.0) - .33} ${y + .08}v-.95q.33 -.42 .66 0v.95Z`).f(K.licht, kreis(x, y - 3.66, .24));
  if (m.schnee) m.schneerund(x, haube, { ab: .3 });
}
