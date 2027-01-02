// Linker Rand der Stadt (x 300–462), Sonne rechts. Von links: Zollhafen (Wippkran und Weinlager), Theodor-Heuss-Brücke, Staatstheater,
// Gründerzeithaus. Nach den Fotos:
// Brücke: flache genietete Bogenträger mit Andreaskreuzen, darüber dünne Stützen, helles Gesimsband mit Geländer, leicht gewölbte Fahrbahn,
//         Pfeiler aus Rotsandstein auf breiten, gestuften Füßen, über jedem Pfeiler ein mehrarmiger Kandelaber.
// Theater: vorgewölbte Mitte mit fünf Bögen und fünf hohen Bogenfenstern, zwei kantige Eckbauten mit flachen Zeltdächern, dahinter die Glaskuppel.
// Zollhafen: hoher Gitterkran, dessen Ausleger nach links überkippt; dahinter das lange Weinlager (rote Pfeiler, ockerfarbene Felder, Mittelgiebel).
import { maler, re, poly, balken, kreis, umlauf, weich, mix } from "./pinsel.mjs";

const BODEN = 57.6, r2 = n => Math.round(n * 100) / 100;
// Stück der Parabel y = yc + k·(x – xm)² von x1 bis x2 als genau passende Kurve; weiter = ohne M (zum Anhängen)
const parabel = (xm, yc, k) => { const y = x => yc + k * (x - xm) ** 2; return { y, zug: (x1, x2, d = 0, weiter = false) => `${weiter ? "L" : "M"}${x1} ${r2(y(x1) + d)}Q${(x1 + x2) / 2} ${r2(y(x1) + d + k * (x1 - xm) * (x2 - x1))} ${x2} ${r2(y(x2) + d)}` }; };
const band = (a, b, x1, x2, da = 0, db = 0) => a.zug(x1, x2, da) + b.zug(x2, x1, db, true) + "Z";

// =============================================================== Theodor-Heuss-Brücke ===============================================================
function bruecke(v) {
  const m = maler(v, "rechts", "links-b"), { T } = m, F = T.rot, S = T.rot.sonne, E = T.stahl;
  const pfeiler = [340.6, 366.3, 394.2, 420], bahn = parabel(380.3, 50.7, .0005), fern = mix(E.grund, E.licht, .55);      // bahn = Oberkante Fahrbahn
  const felder = 12;
  for (let i = 0; i < 3; i++) {
    const a = pfeiler[i] + 1.3, e = pfeiler[i + 1] - 1.3, xm = (a + e) / 2, hb = (e - a) / 2, yo = bahn.y(xm) + .84, yu = yo + .82;
    const oben = parabel(xm, yo, (55.4 - yo) / hb ** 2), unten = parabel(xm, yu, (56.6 - yu) / hb ** 2), x = j => r2(a + (e - a) * j / felder);
    const innen = [1, 2, 3, 4, 8, 9, 10, 11], hoch = innen.filter(j => oben.y(x(j)) > bahn.y(x(j)) + 1);
    // hintere Stützen blass, Untersicht des Bogens dunkel, dann der vordere Träger: dunkler Grund, helle Gurte, Pfosten und Kreuze
    m.s(fern, .14, hoch.map(j => `M${x(j) - .5} ${r2(bahn.y(x(j)) + .6)}V${r2(oben.y(x(j)) + .2)}`));
    m.f(E.tief, band(unten, parabel(xm, yu + .34, (56.75 - yu - .34) / hb ** 2), a, e));
    m.f(E.schatten, band(oben, unten, a, e));
    const X = []; for (let j = 0; j < felder; j++) { const p = x(j), q = x(j + 1); X.push(`M${p} ${r2(oben.y(p))}L${q} ${r2(unten.y(q))}M${p} ${r2(unten.y(p))}L${q} ${r2(oben.y(q))}`); }
    m.s(E.licht, .1, X).s(E.licht, .14, Array.from({ length: felder - 1 }, (_, j) => `M${x(j + 1)} ${r2(oben.y(x(j + 1)))}V${r2(unten.y(x(j + 1)))}`));
    m.s(E.grund, .2, hoch.map(j => `M${x(j)} ${r2(bahn.y(x(j)) + .6)}V${r2(oben.y(x(j)))}`)).s(E.glanz, .07, hoch.map(j => `M${r2(x(j) + .08)} ${r2(bahn.y(x(j)) + .7)}V${r2(oben.y(x(j)))}`));
    m.s(E.licht, .2, [oben.zug(a, e, .04), unten.zug(a, e, -.04)]).s(mix(E.grund, E.licht, .25), .07, [oben.zug(a, e, .06), unten.zug(a, e, -.02)], ".07 .2").s(m.schnee ? T.schnee.licht : E.glanz, m.schnee ? .16 : .07, [oben.zug(a, e, -.05)]);
  }
  // ---- Pfeiler: schlanker Schaft, gestufter Fuß, rechts die besonnte Seite ----
  const P = m.vorlage(n => {
    const k = (b, y0, y1, b2 = b) => { n.f(F.grund, poly([-b / 2, y0], [b * .2, y0], [b2 * .2, y1], [-b2 / 2, y1])).f(S.grund, poly([b * .2, y0], [b / 2, y0], [b2 / 2, y1], [b2 * .2, y1])); };
    k(2.3, 51.6, 55); k(2.9, 54.9, 55.7); k(3.3, 55.7, 56.4, 3.7); k(4.1, 56.5, BODEN, 4.4);
    n.f(F.schatten, re(-1.15, 51.6, 1.61, .5), poly([-1.15, 51.6], [-.95, 51.6], [-.95, 54.9], [-1.15, 54.9])).f(S.schatten, re(.46, 51.6, .69, .4));
    n.f(mix(F.grund, F.licht, .6), re(-.7, 52.6, .8, .48), re(-.3, 53.7, .75, .48), re(-1.3, 56.75, 1.1, .36)).f(mix(F.grund, F.schatten, .4), re(-.95, 53.15, .6, .48), re(-.3, 57.1, 1, .4));
    for (const [b, y] of [[2.9, 54.75], [3.4, 55.6], [4.2, 56.4]]) n.f(F.licht, re(-b / 2, y, b * .7, .2)).f(S.glanz, re(b * .2, y, b * .3, .2)).f(F.schatten, re(-b / 2 + .1, y + .2, b * .7 - .1, .12)).f(S.schatten, re(b * .2, y + .2, b * .3 - .1, .1));
    if (n.schnee) n.schneekante([[-1.45, 1.45, 54.75], [-2.1, 2.1, 56.4]], .16); });
  m.setze(P, pfeiler.slice(0, 3).map(x => [x]));
  // ---- Brückenkopf am Mainzer Ufer ----
  m.f(F.grund, re(418.2, 52, 3.4, BODEN - 52)).f(S.grund, re(421.6, 52, 1.2, BODEN - 52)).quader(418.3, 52.6, 3.2, 3.8, F).f(F.schatten, re(418.2, 52.2, 2.5, .45));
  m.gesims(418, 421.6, 56.5, F, { h: .3, vor: 0, unter: .15 }).gesims(421.6, 423, 56.5, S, { h: .3, vor: 0, unter: .15 });
  // ---- Fahrbahn und Geländer folgen der leichten Wölbung ----
  const A = 336, Z = 421, zug = d => bahn.zug(A, Z, d);
  m.s(E.schatten, .34, [zug(.62)]).s(E.grund, .1, [zug(.5)]).s(E.licht, .42, [zug(.24)]).s(E.glanz, .14, [zug(.08)]);
  m.s(T.eisen.licht, .8, [zug(-.42)], ".08 .22").s(T.eisen.grund, .8, [zug(-.42)], ".14 2.26").s(T.eisen.schatten, .12, [zug(-.82)]);
  if (m.schnee) m.s(T.schnee.licht, .16, [zug(-.92)]).s(T.schnee.licht, .14, [zug(-.02)]);
  // ---- steinerner Endpfosten am Ufer ----
  m.f(F.grund, re(420.7, 50.3, .9, 2.5)).f(S.grund, re(421.6, 50.3, 1.2, 2.5)).f(F.schatten, re(420.7, 50.3, .9, .22)).f(S.schatten, re(421.6, 50.3, 1.2, .2)).f(F.glanz, re(420.55, 50, 1.05, .28)).f(S.glanz, re(421.6, 50, 1.35, .28));
  if (m.schnee) m.schneekante([[420.55, 422.95, 50]], .24);
  // ---- Kandelaber ----
  const arm = (w, h, auf) => [-1, 1].map(s => `M${s * .27} ${r2(-h + .4)}C${s * .3} ${r2(-h - auf)} ${s * w} ${r2(-h - auf)} ${s * w} ${r2(-h + .55)}`), lampe = (x, y, g = 1) => poly([x - .06 * g, y], [x + .06 * g, y], [x + .22 * g, y + .36 * g], [x - .22 * g, y + .36 * g]);
  const gross = m.vorlage(n => { const h = 5.6, D = T.eisen; n.s(D.grund, .13, [arm(1.45, h, .6), arm(.76, h, .1)]).f(D.grund, re(-.34, -h + .1, .14, h - .1), re(.2, -h + .1, .14, h - .1), re(-.34, -3.4, .68, .1), re(-.34, -h + .5, .68, .1)).f(D.licht, re(-.24, -h + .1, .04, h - .1), re(.3, -h + .1, .04, h - .1)).f(D.schatten, re(-.44, -.16, .88, .16), [-1.45, -.76, .76, 1.45].map(x => lampe(x, -h + .55))).f(T.glas.warm, [-1.45, -.76, .76, 1.45].map(x => re(x - .16, -h + .91, .32, .12)));
    if (n.schnee) n.s(T.schnee.licht, .1, [-1, 1].map(s => `M${s * .5} ${-h - .3}Q${s * .87} ${-h - .54} ${s * 1.24} ${-h - .27}`)); });
  const klein = m.vorlage(n => { const h = 3.9, D = T.eisen; n.s(D.grund, .11, [`M0 ${-h + .7}C.1 ${-h - .1} .75 ${-h - .1} .75 ${-h + .5}`]).f(D.grund, re(-.06, -h, .12, h)).f(D.schatten, lampe(.75, -h + .48, .9)).f(T.glas.warm, re(.6, -h + .8, .3, .1)); });
  m.setze(gross, pfeiler.map(x => [x, r2(bahn.y(x))]));
  m.setze(klein, [0, 1, 2].flatMap(i => [1, 2].map(j => r2(pfeiler[i] + (pfeiler[i + 1] - pfeiler[i]) * j / 3))).map(x => [x, r2(bahn.y(x))]));
  return m.svg();
}

// ================================================================== Staatstheater ==================================================================
function theater(v) {
  const m = maler(v, "rechts", "links-t"), { T } = m, F = T.rot, S = T.rot.sonne, x = 437, R = 9.7, RAND = 58, w0 = y => (60 - y) * .0024;
  // ---- Glaskuppel: gläserne Schale mit feinem Raster ----
  const g = T.glas, GL = { glanz: g.sonne.himmel, licht: mix(g.himmel, g.sonne.himmel, .45), grund: g.himmel, schatten: mix(g.himmel, g.grund, .5), tief: mix(g.himmel, g.grund, .85) };
  const KR = 7.2, kup = [[KR, 47.4], [KR, 45.9], [KR - .15, 44.6, 5.6, 43.75, 3.6, 43.14]], ort = (r, y, w) => [r2(x + r * Math.sin(w * Math.PI / 180)), r2(y - r * Math.cos(w * Math.PI / 180) * w0(y))];
  const auf = (w, a = false) => `${a ? "L" : "M"}${ort(KR, 47.4, w).join(" ")}L${ort(KR, 45.9, w).join(" ")}C${ort(KR - .15, 44.6, w).join(" ")} ${ort(5.6, 43.75, w).join(" ")} ${ort(3.6, 43.14, w).join(" ")}`;
  m.rund(x, kup, GL, { bahnen: 9 });
  const naht = [-72, -58, -45, -33, -22, -11, 0, 11, 22, 33, 45, 58, 72], scheibe = (w1, w2, y) => poly(ort(KR, y, w1), ort(KR, y, w2), ort(KR, y - 1.3, w2), ort(KR, y - 1.3, w1));   // einzelne Scheiben spiegeln anders
  m.f(GL.tief, scheibe(-45, -33, 47.2), scheibe(-11, 0, 47.2), scheibe(-72, -58, 47.2)).f(GL.schatten, scheibe(-22, -11, 47.2), scheibe(11, 22, 47.2), scheibe(22, 33, 47.2)).f(GL.glanz, scheibe(33, 45, 47.2));
  m.s(mix(T.stahl.licht, GL.glanz, .35), .07, naht.map(w => auf(w)));
  for (const [r, y] of [[KR, 45.9], [6.55, 44.66], [3.6, 43.14]]) m.s(T.stahl.licht, .1, [`M${r2(x - r)} ${y}A${r} ${r2(r * w0(y))} 0 0 1 ${r2(x + r)} ${y}`]);
  if (m.schnee) m.schneerund(x, kup, { ab: .66 });
  // ---- hinterer Flügel links, Eckbauten und besonnte Schmalseite ----
  m.f(F.schatten, re(424.1, 49.4, 1.4, BODEN - 49.4)).gesims(424.1, 425.4, 49.2, F, { h: .3, vor: .1, unter: 0 });
  const L = [425.2, 429.4], Re = [444.6, 448.5], SE = 450;
  for (const [a, b] of [L, Re]) m.f(F.grund, re(a, 48, b - a, BODEN - 48));
  m.f(S.grund, re(Re[1], 48, SE - Re[1], BODEN - 48));
  m.quader(L[0], 49.3, 3.4, 4.2, F, { anteil: .4 }).quader(Re[0], 49.3, 3.9, 4.2, F, { anteil: .4 }).f(F.schatten, re(426, 49.2, 2, .9), re(445.9, 49.2, 2, .9)).f(F.licht, re(426, 50.1, 2, .1), re(445.9, 50.1, 2, .1));
  m.fenster([[427, 54.7], [446.9, 54.7]], { b: .9, h: 1.7, stein: F }).fenster([[449.3, 50, .6]], { h: 2.2, stein: S, sonne: true, warm: [0], gewaende: .14 });
  // ---- Turmaufsätze mit flachen Zeltdächern ----
  const DACH = { ...T.stahl, grund: mix(T.stahl.grund, T.stahl.licht, .5) }; DACH.sonne = T.stahl.sonne;
  const aufsatz = (a, b, e) => { m.f(F.licht, re(a + .2, 45.5, b - a - .4, 2.7)).f(F.schatten, re(a + .2, 45.5, b - a - .4, .32)); if (e) m.f(S.licht, re(b - .2, 45.5, e - b, 2.7)).f(S.schatten, re(b - .2, 45.5, e - b, .26)); const M = (a + b) / 2, z = (e || b) + .25;
    m.fenster([-.72, 0, .72].map(d => [M + d, 46.35]), { b: .42, h: .95, stein: F, art: "ohne", gewaende: .12, bank: false });
    m.dach([[a - .25, 45.5], [M, 44.3], [b + (e ? -.1 : .25), 45.5]], { stoff: DACH, art: "glatt", first: 0 }); if (e) m.dach([[M, 44.3], [b - .1, 45.5], [z, 45.5]], { stoff: DACH, art: "glatt", seite: "sonne", first: 0, grat: .1 }); m.f(T.holz.schatten, re(a - .25, 45.48, z - a + .25, .16)).knauf([[M, 44.35]], { h: .45, r: .13 }); };
  aufsatz(...L); aufsatz(...Re, SE);
  m.gesims(L[0], L[1], 47.9, F, { vor: .2 }).gesims(Re[0], Re[1], 47.9, F, { vor: 0 }).gesims(Re[1], SE, 47.9, S, { vor: 0 }).f(S.glanz, re(SE, 47.9, .18, .4));
  m.gesims(L[0], L[1], 53.5, F, { h: .25, vor: .08 }).gesims(Re[0], Re[1], 53.5, F, { h: .25, vor: 0 }).gesims(Re[1], SE, 53.5, S, { h: .25, vor: 0 });
  // ---- vorgewölbte Mitte ----
  const W = [-37, -17.5, 0, 17.5, 37], grenzen = [-RAND, -47, -27, -8.7, 8.7, 27, 47, RAND], rund = (p, o = {}) => m.rund(x, p, F, { bahnen: grenzen, ...o });
  m.wurf(poly([428.8, 48.4], [428.8, 57.2], [427.9, 56.2], [427.9, 48.4]), .15);
  rund([[R, BODEN], [R, 46.9]], { sohle: "flach" });
  const ringe = (y, h, vor, u = .25) => { rund([[R, y + h + u], [R, y + h]], { hell: -.34 }); rund([[R + vor, y + h], [R + vor, y]], { hell: .2 }); rund([[R + vor, y + h * .36], [R + vor, y]], { hell: .5 }); };
  // Schneepolster auf einem gewölbten Gesims der Mitte
  const ringschnee = (r, y, d = .24) => { if (!m.schnee) return; const p = (w, t) => ort(r, y + t, w), o = [-RAND, -50, -36, -20, -5, 9, 24, 40, 51, RAND], k = o.map((w, i) => p(w, i % 9 ? -d * (i % 2 ? .8 : 1.15) : 0)), u = o.map((w, i) => p(w, i % 2 ? .12 : -.01)).reverse(); m.f(T.schnee.licht, `M${k[0].join(" ")}${weich(k)}L${u[0].join(" ")}${weich(u)}Z`); };
  // Pfeilervorlagen zwischen den Fenstern
  const vor = [-47, -27.2, -8.7, 8.7, 27.2, 47];
  for (const w of vor) { const [a, b] = [x + R * Math.sin(w * Math.PI / 180), .7 * Math.cos(w * Math.PI / 180)]; m.lisene([r2(a)], 48.4, 53.2, F, { b: r2(b) }); }
  const reihe = (y, b) => umlauf(x, R, W, b).map(([a, c]) => [r2(a), y, r2(c)]);
  m.bogenfenster(reihe(49.1, 1.45), { b: 1.45, h: 3.7, stein: F, glas: T.glas, bank: false });
  m.bogenfenster(reihe(54.3, 1.5), { b: 1.5, h: 3.1, stein: F, art: "offen", bank: false });
  // Stufen vor den Bögen
  rund([[R + .55, BODEN], [R + .55, 57.3]], { sohle: "flach", hell: -.1 }); rund([[R + .55, 57.42], [R + .55, 57.3]], { hell: .5 });
  ringe(53.3, .3, .5); ringe(47.9, .45, .35, .3); ringschnee(R + .35, 47.9);
  m.gitter(x - 6.9, x + 6.9, 52.45, .62);
  // ---- helles Spruchband am Balkon, wie es fast immer dort hängt ----
  m.f(T.putz.licht, `M432.9 52.55Q437 52.4 441.1 52.55V53.2Q437 53.05 432.9 53.2Z`).s(T.leuchtrot.grund, .2, ["M433.5 52.86Q437 52.73 440.5 52.86"], ".36 .1 .22 .1 .5 .26 .18 .1 .42 .12 .3 .3");
  // ---- Balustrade ----
  rund([[R - .1, 47.8], [R - .1, 47]], { hell: -.5 });
  m.s(F.licht, .62, [`M${x - 8} 47.25A${R} .5 0 0 1 ${x + 8} 47.25`], ".2 .18"); rund([[R + .05, 46.95], [R + .05, 46.75]], { hell: .5 }); ringschnee(R + .05, 46.75);
  return m.svg();
}

// ================================================================= Gründerzeithaus =================================================================
function haus(v) {
  const m = maler(v, "rechts", "links-h"), { T } = m, W = T.ocker, Q = T.rot, a = 451, k = 459.2, e = 461, YT = 49.2;
  m.schornstein(453.4, 44.9, .9, 1.4);
  m.dach([[a - .1, YT], [a + .6, 46.7], [k - .2, 46.7], [k, YT]], { grat: .1, first: 0 }).dach([[k - .2, 46.7], [k, YT], [e, YT], [e - .5, 46.7]], { seite: "sonne", first: 0, grat: .1 });
  m.dach([[a + .5, 46.75], [a + 1.6, 46], [k - 1, 46], [k - .15, 46.75]], { art: "glatt", grat: .1 }).dach([[k - 1, 46], [k - .15, 46.75], [e - .4, 46.75]], { art: "glatt", seite: "sonne", first: 0, grat: .1 });
  const ax = [452.5, 455.1, 457.7];
  m.gaube(ax.map(x => [x, 48.95]), { g: 1.05, art: "mansard", stein: Q });
  m.f(W.grund, re(a, YT, k - a, BODEN - YT)).f(W.sonne.grund, re(k, YT, e - k, BODEN - YT));
  m.f(Q.grund, re(a, 54.3, k - a, BODEN - 54.3)).f(Q.sonne.grund, re(k, 54.3, e - k, BODEN - 54.3));
  m.eckquader(a, 49.7, 54.2, 1, Q);
  m.fenster(ax.map(x => [x, 0]), { b: 1, h: 1.35, geschosse: [50, 52.65], stein: Q, wand: W, art: "sprossen", verdachung: [[null], ["segment", "dreieck", "segment"]] });
  m.fenster([[460.15, 0, .6]], { h: 1.35, geschosse: [50, 52.65], stein: Q.sonne, wand: W.sonne, sonne: true, warm: [1], gewaende: .14 });
  m.ladenfront(a + .2, 54.55, 7.8, BODEN - 54.55, "ftf", { wand: Q, markise: [0, 2], markisenstoff: T.salbei });
  m.gesims(a, k, 49, Q, { h: .32, vor: .1, zahn: .12, wand: W, schneit: false }).gesims(k, e, 49, Q.sonne, { h: .32, vor: .05, wand: W.sonne, schneit: false });
  m.gesims(a, k, 54.15, Q, { h: .26, vor: .06, unter: .14 }).gesims(k, e, 54.15, Q.sonne, { h: .26, vor: .03, unter: .14 });
  return m.svg();
}

// ==================================================================== Zollhafen ====================================================================
function weinlager(v) {
  const m = maler(v, "rechts", "links-w"), { T } = m, Z = T.rot, O = T.ocker, a = 308.8, k = 336.6, e = 338, YT = 49.6, G = [319, 329.2], M = 324.1;
  m.f(T.taube.grund, re(G[0] - .6, 47.9, 1.9, 1.8), re(G[1] - 1.3, 47.9, 1.9, 1.8)).f(T.taube.glanz, re(G[0] - .6, 47.9, 1.9, .2), re(G[1] - 1.3, 47.9, 1.9, .2)); if (m.schnee) m.schneekante([[G[0] - .6, G[0] + 1.3, 47.9], [G[1] - 1.3, G[1] + .6, 47.9]], .22);
  m.f(O.grund, re(a, YT, k - a, BODEN - YT), poly([G[0], YT], [M, 46.9], [G[1], YT])).f(Z.sonne.grund, re(k, YT, e - k, BODEN - YT));
  const wand = [310.2, 312.3, 314.4, 316.5, 331.3, 333.2, 335.1], mitte = [-3.2, -1.6, 0, 1.6, 3.2].map(d => M + d), alle = [...wand, ...mitte];
  const pf = [309.15, 311.25, 313.35, 315.45, 317.6, 330.2, 332.25, 334.15, 336.1, ...[-4.3, -2.4, -.8, .8, 2.4, 4.3].map(d => M + d)];
  m.f(Z.grund, pf.map(x => re(x - .32, YT, .64, BODEN - YT)), re(G[0], YT, .9, BODEN - YT), re(G[1] - .9, YT, .9, BODEN - YT)).f(Z.licht, pf.map(x => m.sonnenkante(x - .32, YT, .64, BODEN - YT, .14))).f(Z.grund, re(a, 55.1, k - a, BODEN - 55.1));
  m.fenster(alle.map(x => [x, 0]), { b: .72, h: 1.1, geschosse: [51.15, 53.25], stein: Z, wand: O, gewaende: .1, art: "fluegel" });
  m.bogenfenster(alle.map(x => [x, 55.75]), { b: .95, h: 1.85, stein: Z, art: "offen", bank: false, gewaende: .14 });
  m.fenster([-1.5, 0, 1.5].map(d => [M + d, 48.6]), { b: .55, h: .7, stein: Z, wand: O, gewaende: .1, art: "ohne", bank: false });
  m.fenster([[337.3, 0, .5]], { h: 1.1, geschosse: [51.15, 53.25], stein: Z.sonne, sonne: true, gewaende: .1, art: "fluegel" });
  m.gesims(a, k, 55, Z, { h: .25, vor: 0, unter: .12 }).gesims(k, e, 55, Z.sonne, { h: .25, vor: 0, unter: .12 });
  m.gesims(a, G[0], YT, Z, { h: .3, vor: .05 }).gesims(G[1], k, YT, Z, { h: .3, vor: .05 }).gesims(k, e, YT, Z.sonne, { h: .3, vor: .05 }).gesims(G[0], G[1], 50.1, Z, { h: .22, vor: 0, unter: .12 });
  m.giebeldach(G[0] - .3, G[1] + .3, YT + .1, M, 46.7, { stoff: T.schiefer, d: .34 });
  return m.svg();
}
function kran(v) {
  const m = maler(v, "rechts", "links-k"), { T } = m, P = T.patina, E = T.stahl;
  // Gitterträger von (x1,y1) bis (x2,y2), Breite w1→w2, n Felder: zwei Gurte, Streben im Zickzack
  const gitter = (x1, y1, x2, y2, w1, w2, n, c, d = .2) => { const l = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / l / 2, ny = (x2 - x1) / l / 2, p = (t, s) => { const w = (w1 + (w2 - w1) * t) * s; return [r2(x1 + (x2 - x1) * t + nx * w), r2(y1 + (y2 - y1) * t + ny * w)]; };
    let z = ""; for (let i = 0; i <= n; i++) z += (i ? "L" : "M") + p(i / n, i % 2 ? 1 : -1).join(" "); m.s(c.grund, .11, [z.replace(/L/g, (_, i) => "L")]);
    const h = p(0, 1)[0] > p(0, -1)[0] ? 1 : -1; m.f(c.schatten, balken(...p(0, -h), ...p(1, -h), d)).f(c.licht, balken(...p(0, h), ...p(1, h), d)); };
  const fuss = [309.9, 52.2], spitze = [304.2, 35.8], ende = [300.7, 41.2], heck = [312.8, 47], kopf = [305.8, 35.25];
  gitter(...heck, ...kopf, .5, .4, 11, P, .15);
  gitter(...fuss, ...spitze, 1.5, .5, 13, P);
  gitter(305.8, 35.4, ...ende, .5, .3, 7, P, .15);
  m.f(P.schatten, balken(...spitze, ...kopf, .25), balken(heck[0], heck[1], 312.4, 50.5, .3), balken(heck[0], heck[1], 310.2, 50.3, .22)).f(P.tief, kreis(...kopf, .25), kreis(...spitze, .25), kreis(...ende, .22), kreis(...heck, .3));
  m.s(T.eisen.licht, .08, [`M${ende[0]} ${ende[1]}V47.6`]).f(T.eisen.grund, re(ende[0] - .14, 47.6, .28, .5));
  // Maschinenhaus, Drehkranz, Portal
  m.f(E.licht, re(310.9, 50, 3.9, 2.3)).f(E.sonne.licht, re(314.2, 50, .6, 2.3)).f(E.schatten, re(310.9, 52.1, 3.9, .2)).f(T.glas.grund, re(311.6, 50.7, .6, .6), re(312.4, 50.7, .6, .6), re(313.2, 50.7, .6, .6)).f(E.glanz, re(310.8, 49.85, 4.1, .2));
  m.f(P.grund, re(308.9, 52.3, 4.3, .7)).f(P.licht, re(308.9, 52.3, 4.3, .22)).f(P.schatten, re(309.3, 53, 3.5, .3));
  m.f(P.schatten, balken(310.2, 53.2, 309.6, 57.4, .28), balken(311.9, 53.2, 312.5, 57.4, .28)).f(P.grund, balken(309.6, 53.2, 308, 57.4, .4), balken(312.5, 53.2, 314.1, 57.4, .4), re(308.7, 55.2, 4.7, .24)).f(P.licht, balken(312.65, 53.2, 314.25, 57.4, .12));
  m.f(P.tief, re(307.5, 57.2, 1.2, .4), re(313.5, 57.2, 1.2, .4));
  if (m.schnee) m.schneekante([[310.8, 314.9, 49.85]], .22);
  return m.svg();
}

export const teile = { bruecke, weinlager, kran, theater, haus };
export default v => Object.values(teile).map(t => t(v)).join("");

/** grobe Flächen für die Spiegelung im Rhein: Farbe und Eckpunkte */
export const spiegel = [["#ecd2b4", [[308.6, 49.6], [319, 49.6], [324.1, 46.9], [329.2, 49.6], [338, 49.6], [338, 57.6], [308.6, 57.6]]], ["#bfc8c6", [[338, 51.5], [380, 50.7], [422, 51.5], [422, 52.4], [338, 52.4]]], ["#dea591", [[365, 52], [367.6, 52], [368.4, 57.6], [364.2, 57.6]]], ["#dea591", [[392.9, 52], [395.5, 52], [396.3, 57.6], [392.1, 57.6]]],
  ["#dea591", [[425.2, 45.5], [450, 45.5], [450, 57.6], [425.2, 57.6]]], ["#d2dbe0", [[430, 46.8], [432.5, 43.8], [441.5, 43.8], [444, 46.8]]], ["#a7aab6", [[451, 49.2], [452.6, 46], [459.4, 46], [461, 49.2]]], ["#f0d9b6", [[451, 49.2], [461, 49.2], [461, 57.6], [451, 57.6]]]];
