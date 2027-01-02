// Kurfürstliches Schloss (x 486–530), Rheinfront in leichter Schrägansicht: lange Front zum Betrachter, rechte Schmalseite in der
// Morgensonne. Musterbau für die anderen Gebäude. Traufe y 46, First y 40, Fuß y 57,6.
// Nach den Fotos: drei Geschosse über einem Sockel, breite und schmale Achsen im Wechsel, Giebelchen und Segmentbögen im Wechsel,
// Eckerker, die erst über dem Erdgeschoss auf gestuften Konsolen vorkragen, flache Glockenhauben mit dunklen Knäufen,
// zwei Balkone übereinander, Regenfallrohre, zwei Reihen kleiner Gauben.
import { maler, re, poly, ton } from "./pinsel.mjs";

export default (v, licht = "rechts") => {
  const m = maler(v, licht, "schloss"), { T } = m, F = T.rot, S = T.rot.sonne;        // F = Front, S = besonnte Schmalseite
  const L = 487.3, E = 520, R = 528.5, BODEN = 57.6;                                     // linke Kante, vordere Ecke, rechte Kante
  const G2 = 49.5, G1 = 53.2, SO = 56.5, reihen = [47.4, 51.1, 54.7], h = 1.6;          // Gurtgesimse, Sockelgesims, Fensterreihen
  const achse = i => 491.8 + i * 3, feld = i => 490.3 + i * 3;
  const front = Array.from({ length: 9 }, (_, i) => [achse(i), 0, i % 2 ? .9 : 1.4]), seite = [[523.3, 0, .8], [525.4, 0, .8]];

  // ---- Dach: Langseite und besonnter Walm; Erker und Traufgesims decken später seine Unterkante ----
  m.schornstein(505.1, 38.5, 1.5, 1.7, F);
  m.dach([[L, 46], [497.4, 40], [518.8, 40], [E, 46]], { grat: .2, saat: 11 });
  m.dach([[518.8, 40], [E, 46], [R, 46]], { seite: "sonne", grat: 0, first: 0, saat: 5 });
  m.f(m.schnee ? T.schnee.glanz : T.schiefer.sonne.licht, poly([518.7, 39.95], [518.9, 39.95], [E + .1, 46], [E - .1, 46])).f(m.schnee ? T.schnee.glanz : T.schiefer.sonne.glanz, poly([518.8, 39.95], [519.05, 39.95], [R + .15, 46], [R - .12, 46]));
  m.gaube([[500.4, 42.75], [504.9, 42.75], [509.4, 42.75], [513.9, 42.75]], { g: .6, stein: F });
  m.gaube([0, 1, 2, 3, 4, 5].map(i => [494.2 + i * 4.5, 45.1]), { g: .78, stein: F }).gaube([[524, 45.1]], { g: .7, stein: S });
  m.knauf([[497.4, 40], [518.85, 40], [488.05, 43.8], [519.9, 43.8], [528.2, 43.8]], { h: 1.1 });      // First und (hinter den Hauben) Eckerker

  // ---- Mauern: zur Sonne hin wird die lange Front von Feld zu Feld eine Spur heller ----
  for (let i = 0; i < 9; i += 3) m.f(ton(F, -.12 + i * .03), re(i ? feld(i) : L, 46, E - (i ? feld(i) : L), BODEN - 46));
  m.f(S.grund, re(E, 46, R - E, BODEN - 46));
  m.quader(E, 53.62, R - E, 2.9, S, { lage: .48, laenge: .8, fuge: false, aus: seite.map(([x]) => [x - .75, 53.6, 1.5, 2.8]) });
  m.f(F.schatten, re(L, 46, E - L, .56)).f(S.schatten, re(E, 46, R - E, .45));            // Schatten unter der Traufe

  // ---- Lisenen: ein Geschoss als Vorlage für alle drei (unten verdeckt das Sockelgesims den Fuß) ----
  const lis = Array.from({ length: 8 }, (_, i) => feld(i + 1)), geschoss = m.vorlage(n => n.lisene(lis, 0, 3.3, F, { b: .4 }));
  m.setze(geschoss, [[0, 46.2], [0, 49.9], [0, 53.6]]);

  // ---- Fenster ----
  m.fenster(front, { h, geschosse: reihen, stein: F, verdachung: [["dreieck", "segment"], ["segment", "dreieck"], ["dreieck", "segment"]] });

  // ---- Gesimse und Sockel ----
  m.f(F.grund, re(L, SO, E - L, BODEN - SO)).f(S.grund, re(E, SO, R - E, BODEN - SO));
  m.setze(m.vorlage(n => n.gesims(L, E, G2, F, { vor: 0, unter: .2 }).gesims(E, R, G2, S, { vor: 0, unter: .2 })), [[], [0, G1 - G2]]);
  m.gesims(L - .12, E, SO, F, { h: .24, vor: 0, unter: .12 }).gesims(E, R + .12, SO, S, { h: .24, vor: 0, unter: .1 });
  m.fallrohr([[feld(3) + .5, 46.3, BODEN], [feld(7) + .5, 46.3, BODEN]], F);
  m.setze(m.vorlage(n => n.balkon(achse(6), G2 - .12, 2.1, { stein: F })), [[], [0, G1 - G2]]);
  m.gesims(L, E, 45.72, F, { vor: 0, zahn: .14, unter: .3, schneit: false }).gesims(E, R, 45.72, S, { vor: 0, zahn: .12, unter: .22, schneit: false });

  // ---- Eckerker: Kästen mit Frontseite (xa–xk) und besonnter Seite (xk–xb); der linke zeigt nur seine Front ----
  const erker = [[486.4, 489.7, 489.7], [526.75, 527.35, 529.65], [517.75, 520.75, 522.05]], FH = { ...F, grund: ton(F, .16) };      // vorn eine Spur heller als die Wand
  m.wurf(poly([517.75, 46.2], [517.75, 54.3], [517, 53.4], [517, 46.2]) + poly([526.75, 46.2], [526.75, 54.3], [526.3, 53.7], [526.3, 46.2]), .15);
  for (const [xa, xk, xb] of erker) { const x = (xa + xb) / 2, r = (xb - xa) / 2, mit = xk < xb, kanten = mit ? [[-1, 0, 0, FH], [(xk - x) / r, .2, 0, S], [1, 0]] : [[-1, 0, -.7, F], [-.86, .1, 0, FH], [1, 0]], koerper = (p, hell = 0) => m.rund(x, p, F, { kanten, hell });
    // Konsole in Stufen, läuft auf die Gebäudeecke zu
    koerper([[r * .1, 55.5], [r * .16, 55, r * .52, 55.2, r * .52, 54.66]], -.32); koerper([[r * .6, 54.66], [r * .6, 54.5]], .45);
    koerper([[r * .58, 54.5], [r * .62, 54, r * .92, 54.2, r * .92, 53.75]], -.24); koerper([[r, 53.75], [r, 45.8]]);
    m.f(F.schatten, re(xa, 46.1, xk - xa, .5)); if (mit) m.f(S.schatten, re(xk, 46.1, xb - xk, .4)); }
  // Ecksäulen, Fenster und Gesimse aller drei Erker zusammen
  const [A, B, C] = erker, saeulen = m.vorlage(n => { for (const [xa, xk, xb] of erker) { n.f(F.licht, [xa + .06, xk - .34].map(x => re(x, 0, .3, 3.3))).f(F.glanz, [xa + .26, xk - .14].map(x => re(x, 0, .1, 3.3)), [xa, xk - .4].map(x => re(x, 0, .42, .13) + re(x, 3.14, .42, .16))); if (xk < xb) n.f(S.glanz, re(xb - .24, 0, .2, 3.3), re(xk, 0, .14, 3.3)); } });
  m.setze(saeulen, [[0, 46.3], [0, 49.9]]);
  m.fenster([A, C].map(([a, k]) => [(a + k) / 2, 0, 1]), { h, geschosse: reihen.slice(0, 2), stein: F, verdachung: ["segment"] });
  const sonnig = { h, stein: S, sonne: true, gewaende: .15 };                            // alle Fenster der Sonnenseite; zwei Scheiben spiegeln warm
  m.fenster([...seite, [(B[1] + B[2]) / 2, 0, .8], [(C[1] + C[2]) / 2, 0, .4]], { ...sonnig, geschosse: reihen.slice(0, 2), warm: [2, 5], verdachung: ["segment", "dreieck", "segment", null] });
  m.fenster(seite.map(([x, , b]) => [x, reihen[2], b]), { ...sonnig, verdachung: ["segment", "dreieck"] });
  const gurte = y => n => { for (const [xa, xk, xb] of erker) { n.gesims(xa, xk, y, F, { vor: .14, schneit: y > 46 }); if (xk < xb) n.gesims(xk, xb, y, S, { vor: .14, unter: .22, schneit: y > 46 }); } };
  m.setze(m.vorlage(gurte(G2)), [[], [0, G1 - G2]]); gurte(45.72)(m);
  const haube = m.vorlage(n => n.haube(488.05, 1.64, 45.8, 2.05));
  return m.setze(haube, erker.map(([a, , b]) => [(a + b) / 2 - 488.05])).svg();
};

/** grobe Flächen für die Spiegelung im Rhein: Farbe und Eckpunkte */
export const spiegel = [["#a7aab6", [[487.3, 46], [497.4, 40], [518.8, 40], [528.5, 46]]], ["#e3b3a2", [[486.4, 46], [520.7, 46], [520.7, 57.6], [487.3, 57.6]]], ["#f2cdb9", [[520.7, 46], [529.6, 46], [528.5, 57.6], [520.7, 57.6]]], ["#a7aab6", [[486, 45.9], [488, 43.8], [490, 45.9]]], ["#a7aab6", [[526.4, 45.9], [528.2, 43.8], [530, 45.9]]]];
