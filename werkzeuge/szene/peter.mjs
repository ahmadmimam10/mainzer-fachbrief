// St. Peter (x 462–484), Schauseite zum Betrachter, rechts dahinter die besonnte Langseite des Schiffs. Spitzen y 24, Fuß y 57,6.
// Nach den Fotos: zwei schlanke Türme, Glockengeschoss mit abgeschrägten Ecken und geschweiftem Traufgesims, darüber gedrungene
// Zwiebel, schlanke Laterne, kleine Zwiebel, goldene Kugel, Kreuz und Hahn; dazwischen die Fassade mit Giebel, Figur und Blendbogen.
import { maler, re, poly, bogen, kreis, ton, mix } from "./pinsel.mjs";

export default (v, licht = "rechts") => {
  const m = maler(v, licht, "peter"), { T } = m, F = T.rosa, S = T.rosa.sonne, D = T.schiefer, sn = T.schnee;     // F = Front, S = besonnte Seite
  const BODEN = 57.6, A = 465.1, AB = 11.9, M = A + AB / 2;                              // Mitte linker Turm, Abstand der Türme, Mitte der Fassade
  const G2 = 45.2, G1 = 50.8, SO = 56.7;                                                 // Gesims unter dem Glockengeschoss, Gurtgesims, Sockel

  // ---- Langseite des Schiffs und Dach: vorn abgewalmt, First läuft nach hinten rechts ----
  m.dach([[464.6, 47], [M, 42], [477.5, 47]], { grat: 0, first: 0, saat: 4 });
  m.dach([[M, 42], [475.4, 42], [483.8, 47], [477.5, 47]], { seite: "sonne", saat: 5 });
  m.f(m.schnee ? sn.glanz : D.sonne.glanz, poly([M - .1, 41.95], [M + .1, 41.95], [477.6, 47], [477.35, 47]));
  m.f(ton(S, -.1), re(478, 47, 5.6, BODEN - 47)).f(S.schatten, re(478, 47.2, 5.6, .5));
  m.bogenfenster([[481, 49], [482.7, 49]], { b: .8, h: 5.4, stein: S, sonne: true, gewaende: .16, glas: T.dunkel });
  m.f(S.grund, re(478, SO, 5.75, BODEN - SO)).gesims(478, 483.65, SO, S, { h: .22, vor: .05, unter: .1 }).gesims(478, 483.6, 46.9, S, { vor: .2, unter: 0, schneit: false });

  // ---- Fassade zwischen den Türmen ----
  const fl = 467.3, fr = 475;
  m.f(ton(F, -.14), re(fl, 46.6, fr - fl, BODEN - 46.6)).f(F.grund, re(M - 1.9, 46.6, 3.8, BODEN - 46.6));
  m.f(F.grund, poly([M - 2.1, 46.5], [M, 45.05], [M + 2.1, 46.5]));
  m.lisene([M - 2.85, M - 1.95, M + 1.95, M + 2.85], 47.1, G1, F, { b: .4 });
  m.f(F.licht, bogen(M - 1.4, 47.3, 2.8, 3.5)).f(mix(F.grund, F.schatten, .35), bogen(M - 1.22, 47.48, 2.44, 3.3));
  m.f(F.schatten, kreis(M - .08, 49.66, .7, .46)).f(F.glanz, kreis(M, 49.6, .7, .46)).f(T.dunkel.grund, kreis(M, 49.6, .58, .35)).f(T.dunkel.himmel, `M${M - .56} 49.7L${M + .56} 49.46A.58 .35 0 0 1 ${M - .56} 49.7Z`);
  const braue = d => `M${M - .95} ${49 + d}Q${M - .55} ${48.95 + d} ${M - .3} ${48.72 + d}Q${M} ${48.45 + d} ${M + .3} ${48.72 + d}Q${M + .55} ${48.95 + d} ${M + .95} ${49 + d}L${M + .8} ${49.12 + d}H${M - .8}Z`;
  m.f(F.schatten, braue(.12)).f(F.glanz, braue(0));
  m.gesims(fl, fr, 46.5, F, { vor: 0, unter: .25 });
  m.f(F.schatten, poly([M - 2.1, 46.5], [M, 45.25], [M + 2.1, 46.5])).f(F.grund, poly([M - 1.5, 46.5], [M, 45.6], [M + 1.5, 46.5]));
  m.f(F.licht, poly([M - 2.3, 46.5], [M, 45], [M, 45.35], [M - 1.75, 46.5])).f(F.glanz, poly([M + 2.3, 46.5], [M, 45], [M, 45.35], [M + 1.75, 46.5]));
  // Portal
  m.lisene([M - 2.75, M + 2.75], G1 + .68, SO, F, { b: .4 });
  m.tuer(M, 52.9, 1.7, BODEN - 52.9, { stein: F, wand: F, stoff: T.tuerrot, stufen: 2 }).lisene([M - 1.45, M + 1.45], 52.4, SO + .5, F, { b: .36 });
  m.gesims(M - 1.75, M + 1.75, 52.1, F, { h: .3, unter: 0 });
  m.gesims(fl, fr, G1, F, { vor: 0 });
  if (m.schnee) m.f(sn.schatten, poly([M - 2.4, 46.5], [M, 44.84], [M, 45.1], [M - 2.05, 46.5])).f(sn.licht, poly([M + 2.4, 46.5], [M, 44.84], [M, 45.1], [M + 2.05, 46.5]));
  // Petrus auf dem Giebel, Vasen daneben
  const P = (...z) => z.map(q => typeof q === "string" ? q : `${M + q[0]} ${q[1]} `).join("");
  m.f(F.grund, poly([M - .46, 45.3], [M - .34, 44.6], [M + .34, 44.6], [M + .46, 45.3])).f(F.glanz, re(M - .44, 44.48, .88, .14), poly([M + .12, 44.6], [M + .34, 44.6], [M + .46, 45.3], [M + .2, 45.16]));
  m.s(T.holz.grund, .1, `M${M - .5} 44.5V42.55`);
  m.f(F.schatten, P("M", [-.42, 44.48], "Q", [-.22, 44], [-.34, 43.6], "L", [-.6, 43.5], "Q", [-.66, 43.3], [-.5, 43.28], "L", [-.36, 43.3], "Q", [-.3, 43.02], [0, 42.98], "L", [.2, 44.48], "Z"));
  m.f(F.glanz, P("M", [-.1, 44.48], "Q", [-.2, 43.9], [-.02, 43.5], "Q", [-.16, 43.2], [-.1, 43], "Q", [.3, 42.94], [.38, 43.3], "Q", [.5, 43.6], [.34, 43.8], "Q", [.32, 44.2], [.44, 44.48], "Z")).f(F.grund, P("M", [-.02, 43.5], "Q", [.1, 43.72], [.36, 43.76], "L", [.3, 43.9], "Q", [.04, 43.8], [-.02, 43.5], "Z", "M", [.08, 44.48], "Q", [.02, 44.1], [.14, 43.9], "Q", [.12, 44.2], [.2, 44.48], "Z"));
  m.f(F.schatten, kreis(M, 42.8, .2, .25)).f(F.glanz, kreis(M + .05, 42.75, .15, .18));
  if (m.schnee) m.schneekappe([[M, 42.76, .22]]).schneekante([[M - .46, M + .46, 44.5]], .12);
  const umriss = "M-.13 -.45Q-.36 -.8 -.15 -1.08L-.08 -1.16Q-.18 -1.35 0 -1.6Q.18 -1.35 .08 -1.16L.15 -1.08Q.36 -.8 .13 -.45Z";
  const vase = m.vorlage(b => { b.f(F.schatten, re(-.24, -.45, .48, .45), umriss).f(F.glanz, re(-.02, -.45, .26, .45), "M0 -.45Q-.05 -.8 .02 -1.1Q-.02 -1.3 0 -1.6Q.18 -1.35 .08 -1.16L.15 -1.08Q.36 -.8 .13 -.45Z", re(-.28, -.5, .56, .1)); if (b.schnee) b.f(sn.licht, "M-.3 -.46Q-.3 -.66 -.16 -.62L.16 -.62Q.3 -.66 .3 -.46Z", "M-.13 -1.32Q-.1 -1.6 0 -1.68Q.14 -1.5 .13 -1.3Q0 -1.42 -.13 -1.32Z"); });
  m.setze(vase, [[M - 2.4, 46.5], [M + 2.4, 46.5]]);

  // ---- Türme: einmal gezeichnet, zweimal gesetzt ----
  const turm = m.vorlage(n => {
    const x = A, eck = [[-1, 0, -.42, F], [-.62, .78, 0, F], [.62, .78, 0, S], [1, 0]], haut = [[-1, 0, -.52], [-.5, .8, .05], [.5, .8, .62], [1, 0]];
    const ring = (r, y, h, stoff) => { n.rund(x, [[r, y + h], [r + .08, y]], stoff, { kanten: haut, hell: -.1 }); n.rund(x, [[r + .08, y + h * .45], [r + .1, y]], stoff, { kanten: haut, hell: .35 }); };
    const grat = (p, q) => "M" + p.map((z, i) => { let d = i ? z.length > 2 ? "C" : "L" : ""; for (let j = 0; j < z.length; j += 2) d += `${x + q * z[j]} ${z[j + 1] - z[j] * .8 * (60 - z[j + 1]) * .0024} `; return d; }).join("");
    const haube = (p, ab) => { n.rund(x, p, D, { kanten: haut }).s(D.tief, .07, grat(p, -.5)).s(D.glanz, .09, grat(p, .5)); if (n.schnee) n.schneerund(x, p, { ab }); };
    // Unterbau: zwei Geschosse, schmale Seite in der Sonne
    const xa = x - 2.6, xk = x + 1.8, xb = x + 2.6;
    n.f(F.grund, re(xa, G2, xk - xa, BODEN - G2)).f(S.grund, re(xk, G2, xb - xk, BODEN - G2)).f(F.schatten, re(xa, G2, .14, BODEN - G2));
    n.lisene([xa + .45, xk - .3], G2 + .78, G1, F, { b: .46 }).lisene([xa + .45, xk - .3], G1 + .68, SO, F, { b: .46 });
    n.fenster([[x - .35, 47.6]], { b: 1.15, h: 2.1, stein: F, art: "sprossen", verdachung: ["segment"] }).fenster([[x - .35, 52.9]], { b: 1.15, h: 2.5, stein: F, art: "sprossen", verdachung: ["platte"] });
    for (const [y, h] of [[G2, .5], [G1, .4], [SO, .24]]) n.gesims(xa, xk, y, F, { h, vor: .12 }).gesims(xk, xb, y, S, { h, vor: .12 });
    // große Zwiebel mit ausschwingendem Fuß
    haube([[2.35, 41.2], [2.1, 40.4, 1.95, 39.6, 1.9, 38.5]], 1.1);
    haube([[1.9, 38.5], [2.35, 38.2, 2.62, 37.7, 2.55, 37.1], [2.45, 36, 1.3, 36, 1.2, 34.6]], .5);
    ring(1.9, 38.45, .2, D);
    // Glockengeschoss
    n.rund(x, [[2.5, G2], [2.5, 41.1]], F, { kanten: eck, sohle: "flach" });
    n.f(F.grund, `M${x - 1.55} 41.2V40.8C${x - 1} 40.7 ${x - .7} 39.8 ${x} 39.8C${x + .7} 39.8 ${x + 1} 40.7 ${x + 1.55} 40.8V41.2Z`);
    n.bogenfenster([[x, 41.7]], { b: 1.3, h: 2.9, art: "schall", stein: F });
    n.lisene([x - 1.3, x + 1.3], 41.3, G2, F, { b: .3 });
    const kurve = d => `${x - 2.7} ${41 + d}L${x - 1.6} ${40.75 + d}C${x - 1} ${40.65 + d} ${x - .7} ${39.7 + d} ${x} ${39.7 + d}C${x + .7} ${39.7 + d} ${x + 1} ${40.65 + d} ${x + 1.6} ${40.75 + d}L${x + 2.7} ${41 + d}`, zurueck = d => `L${x + 2.7} ${41 + d}L${x + 1.6} ${40.75 + d}C${x + 1} ${40.65 + d} ${x + .7} ${39.7 + d} ${x} ${39.7 + d}C${x - .7} ${39.7 + d} ${x - 1} ${40.65 + d} ${x - 1.6} ${40.75 + d}L${x - 2.7} ${41 + d}Z`;
    n.f(F.schatten, `M${kurve(.2)}${zurueck(.55)}`).f(F.licht, `M${kurve(0)}${zurueck(.36)}`).f(F.glanz, `M${kurve(0)}${zurueck(.14)}`);
    if (n.schnee) n.f(sn.licht, `M${kurve(-.17)}${zurueck(.05)}`);
    n.setze(vase, [[x - 2.1, G2], [x + 2.1, G2]]);
    // Laterne und kleine Zwiebel
    n.rund(x, [[1.2, 34.5], [1.2, 31]], F, { kanten: eck });
    const schlitz = (a, y, b, h) => `M${a} ${y + b / 2}A${b / 2} ${b / 2} 0 0 1 ${a + b} ${y + b / 2}V${y + h - b / 2}A${b / 2} ${b / 2} 0 0 1 ${a} ${y + h - b / 2}Z`;
    n.f(F.glanz, re(x - .52, 31.6, 1.04, 2.6)).f(F.schatten, schlitz(x - .36, 31.8, .72, 2.1)).f(T.glas.grund, schlitz(x - .26, 31.9, .52, 1.9)).f(T.glas.himmel, `M${x - .26} 33L${x + .26} 32.7V33.54A.26 .26 0 0 1 ${x - .26} 33.54Z`);
    ring(1.35, 34.3, .42, T.rot); if (n.schnee) n.schneekante([[x - 1.45, x + 1.45, 34.26]], .15);
    haube([[1.25, 31], [1.55, 30.6, 1.5, 30.2, 1.42, 29.8], [1.25, 29, .5, 29.2, .32, 28.2]], .5);
    ring(1.45, 30.9, .5, T.rot);
    n.rund(x, [[.3, 28.3], [.06, 27]], D, { bahnen: 3 });
    ring(.34, 28.2, .16, D);
    // goldene Kugel, feines Kreuz und Hahn
    const G = T.gold, h = (a, b) => `${x + a} ${24.68 + b}`;
    n.f(G.grund, re(x - .08, 24.6, .16, 2), re(x - .55, 25.5, 1.1, .16), kreis(x, 26.95, .36), `M${h(-.5, -.34)}Q${h(-.62, -.72)} ${h(-.3, -.68)}Q${h(-.24, -.44)} ${h(-.04, -.44)}Q${h(.06, -.46)} ${h(.08, -.6)}L${h(.1, -.74)}L${h(.19, -.66)}L${h(.28, -.74)}L${h(.32, -.62)}L${h(.46, -.54)}L${h(.33, -.5)}Q${h(.38, -.1)} ${h(.06, .04)}H${x - .06}Q${h(-.3, -.04)} ${h(-.34, -.36)}Q${h(-.4, -.46)} ${h(-.5, -.34)}Z`);
    n.f(G.licht, re(x, 25.5, .55, .07), re(x + .02, 24.7, .06, 1.9)).f(G.glanz, kreis(x + .12, 26.84, .15));
  });
  m.wurf(poly([474.4, 46.9], [474.4, BODEN], [473.7, BODEN], [473.7, 47.6]), .13);
  return m.setze(turm, [[], [AB, 0]]).svg();
};

/** grobe Flächen für die Spiegelung im Rhein: Farbe und Eckpunkte */
export const spiegel = [["#a7aab6", [[463, 47], [471, 42], [475.4, 42], [483.9, 47]]], ["#ecc0b3", [[462.5, 46], [479.6, 46], [479.6, 57.6], [462.5, 57.6]]], ["#f6d3c6", [[479.6, 47], [483.6, 47], [483.6, 57.6], [479.6, 57.6]]]];
