// St. Stephan (hinten, x 786–822), Altstadtzeile (x 800–836) und Zitadelle mit Drususstein (x 838–866). Sonne steht links.
// Woran man St. Stephan erkennt: achteckiger Turm in hellem Rosé mit roten Kanten, große Glockenhaube aus Schiefer, rote offene Laterne;
// davor das Hallenschiff mit der Reihe steiler Zeltdächer, der Querhausgiebel, der Chor mit hohen Fenstern – alle in Chagall-Blau.
import { maler, re, poly, bogen, spitzbogen, kreis, balken, mix, ton, zufall, einzeln } from "./pinsel.mjs";

const BODEN = 57.6, TOENE = ["glanz", "licht", "grund", "schatten", "tief"];
/** zwei Stoffe mischen, mit Sonnen- und Schattenseite */
const misch = (a, b, t) => { const s = (p, q) => Object.fromEntries(TOENE.map(n => [n, mix(p[n], q[n], t)])); return { ...s(a, b), sonne: s(a.sonne, b.sonne || b), ab: s(a.ab, b.ab || b) }; };

// =====================================================================================================================
/** allein = ohne die Bäume des Stephansbergs, die in der Gesamtansicht rechts davon hinter der Altstadt stehen */
export const hinten = (v, seite = "links", allein = false) => {
  const m = maler(v, seite, "stephan-h"), { T } = m, P = misch(T.putz, T.rose, .7), R = T.rot, D = T.schiefer;
  const FIRST = 37, TRAUFE = 43, FUSS = BODEN;

  // ---- Bäume auf dem Stephansberg, hinter der Altstadtzeile ----
  if (!allein) { const baum = m.vorlage(n => n.baum(0, 0, { h: 6.4, b: 5.2, art: T.linde, saat: 6 }));
    m.setze(baum, [[826.2, 50.8]], { mass: 1.15 }).setze(baum, [[831.9, 51.8]], { spiegel: true }); }

  // ---- Chagall-Fenster: rotes Gewände, zartes Blau in treibenden Schwaden mit einzelnen warmen Tupfen, zwei Lanzetten und ein Rund ----
  const chagall = (liste, { h, stein = R, wand = P, g = .24 }) => { const G = T.blau, zart = mix(G.grund, G.himmel, .5), hell = [], mittel = [], tief = [], warm = [], stab = [], rund = [];
    for (const [x, y, b] of liste) { const z = zufall(Math.round(x * 31)), l = x - b / 2, e = l + b;
      for (let t = y + b * .9, i = 0; t < y + Math.min(h, 6.2); i++) { const d = b * (.34 + z() * .2), k = b * (.3 + z() * .5) * (i % 4 === 3 ? 1 : -1), c = b * .35 * (z() - .3);      // Schwade von Rand zu Rand, wechselnd dick und geneigt
        (i % 2 ? mittel : hell).push(`M${l} ${t}C${l + b * .35} ${t - c} ${l + b * .6} ${t + k + c} ${e} ${t + k}V${t + k + d * .5}C${l + b * .7} ${t + k + d * 1.3} ${l + b * .3} ${t + d * .4} ${l} ${t + d}Z`);
        if (b > .9 && i % 2) warm.push(kreis(l + b * (.24 + .52 * (i % 4 > 1)), t + d + .28, .12));
        if (i % 2 === 0) tief.push(`M${l + b * .2} ${t + d + .2}Q${l + b * .5} ${t + d * 1.2} ${e} ${t + d + k * .6 + .1}V${t + d + k * .6 + .34}Q${l + b * .5} ${t + d * 1.7} ${l + b * .2} ${t + d + .2}Z`); t += d + b * (.45 + z() * .25); }
      if (b > .9) { const k = y + b * 1.05, o = y + b * .58, w = b / 4; stab.push(`M${x} ${k}V${y + h}`); rund.push([0, 1].map(j => `M${l + j * b / 2} ${k}Q${l + j * b / 2 + .02} ${o + b * .2} ${l + j * b / 2 + w} ${o}Q${l + j * b / 2 + 2 * w - .02} ${o + b * .2} ${l + j * b / 2 + 2 * w} ${k}`).join("") + `M${x - b * .13} ${y + b * .42}A${b * .13} ${b * .13} 0 1 1 ${x - b * .13} ${y + b * .421}`); } }
    m.f(wand.schatten, liste.map(([x, y, b]) => spitzbogen(x - b / 2 - g + .16, y - g * .6, b + 2 * g, h + g)));
    m.f(stein.grund, liste.map(([x, y, b]) => spitzbogen(x - b / 2 - g, y - g * 1.3, b + 2 * g, h + g * 1.3)));
    m.f(G.grund, liste.map(([x, y, b]) => spitzbogen(x - b / 2, y, b, h))).f(zart, mittel).f(G.himmel, hell).f(G.tief, tief).f(T.rose.licht, warm);
    m.f(G.tief, liste.map(([x, y, b]) => re(x - b / 2, y + b * .7, Math.min(.1, b * .12), h - b * .7)));
    m.s(mix(stein.licht, G.sprosse, .3), .1, stab).s(mix(stein.licht, G.sprosse, .3), .1, rund); };

  // ---- Hauptdach vom Chor bis zum Westchor ----
  m.knauf([[789.9, FIRST]], { h: 1.2, r: .2 });
  m.s(T.eisen.grund, .1, `M789.9 35.8V34.1M789.3 34.8h1.2`);
  m.dach([[787.9, TRAUFE], [789.8, FIRST], [819.4, FIRST], [819.4, TRAUFE]], { grat: 0, saat: 4 });
  m.dach([[785.7, TRAUFE], [787.9, TRAUFE], [789.8, FIRST]], { seite: "sonne", grat: 0, saat: 2, traufe: false });
  m.dach([[819.4, TRAUFE], [819.4, FIRST], [822.3, TRAUFE]], { seite: "ab", grat: 0, saat: 3, traufe: false });
  m.f(m.schnee ? T.schnee.glanz : D.sonne.glanz, balken(787.9, TRAUFE, 789.8, FIRST, .14));

  // ---- Turm ----
  const x = 810.5, r = 4.05;
  m.wurf(poly([x + r, FIRST], [x + r + 1, FIRST], [x + r + 1, 38.9], [x + r, 39.6]), m.schnee ? .07 : .15);
  m.turm(x, r, 31, 40, P, { ecken: 8 });
  m.f(R.grund, [-.414, .414].map(s => re(x + r * s - .2, 31, .4, 9))).f(R.schatten, re(x + r - .28, 31, .28, 9)).f(R.sonne.grund, re(x - r, 31, .28, 9)).f(R.licht, [-.414, .414].map(s => re(x + r * s - .2, 31, .12, 9)));
  m.f(m.schnee ? T.schnee.licht : D.glanz, poly([x + r * .414, 39.9], [x + r * .414, 40.15], [x + r + .1, 39.35], [x + r + .1, 39.1])).f(m.schnee ? T.schnee.schatten : D.grund, poly([x + r * .414, 40.1], [x + r + .1, 39.3], [x + r + .1, 40.4], [x + r * .414, 40.4]));
  const sm = r * .7;
  m.bogenfenster([[x, 33.95], [x - sm - .05, 33.98, .95], [x + sm + .05, 33.98, .95]], { b: 1.55, h: 2.75, art: "zwilling", stein: R, wand: P, gewaende: .26 });
  m.fenster([[x - .62, 31.95, .62], [x + .62, 31.95, .62], [x - sm, 31.95, .55], [x + sm, 31.95, .55]], { h: .62, stein: R, wand: P, gewaende: .1, art: "ohne", bank: false, glas: T.dunkel });
  m.ring(x, r, 32.95, R, { h: .28, vor: .1, unter: .18, ecken: 8 });
  // Haube, Laterne, Kreuz
  m.haube(x, r, 31, 6.2, { profil: [[4.5, 31], [4.2, 30.6, 4.2, 30.1, 4.15, 29.6], [4.05, 27.4, 2.9, 25.6, 1.05, 24.8]], schneeab: .58 });
  if (m.schnee) m.s(T.schnee.tief, .12, "M811.56 24.8C812.85 25.35 813.8 26.5 814.25 27.75");      // hält den Umriss vor dem grauen Himmel
  m.gaube([[x, 29.3], [x - 2.7, 29.2], [x + 2.7, 29.2]], { g: .5, stein: R });
  m.ring(x, r, 30.95, R, { h: .34, vor: .32, unter: .3, ecken: 8 });
  m.turm(x, .95, 22.3, 24.9, R, { ecken: 8 });                                            // offene Laterne: der Morgenhimmel scheint durch
  const luft = [[x, .5], [x - .68, .32], [x + .68, .32]]; m.f(T.dunkel.himmel, luft.map(([a, b]) => bogen(a - b / 2, 22.75, b, 1.85))).f(T.dunkel.grund, luft.map(([a, b]) => re(a - b / 2, 22.95, b * .3, 1.65))).f(R.glanz, luft.map(([a, b]) => re(a - b / 2 - .05, 23.9, b + .1, .1)));
  m.haube(x, .95, 22.3, 1.6, { art: "glocke" });
  m.ring(x, .95, 24.7, R, { h: .26, vor: .2, unter: 0, ecken: 8 }).ring(x, .95, 22.2, R, { h: .22, vor: .16, unter: .12, ecken: 8 });
  m.kreuz(x, 20.8, 2.3, { kugel: .22, b: .2 });

  // ---- Mauern ----
  m.f(P.sonne.grund, re(786, TRAUFE, 2, FUSS - TRAUFE)).f(P.grund, re(788, TRAUFE, 31.4, FUSS - TRAUFE)).f(P.ab.grund, re(819.4, TRAUFE, 2.6, FUSS - TRAUFE));
  // ---- Reihe der steilen Zeltdächer über den Jochen ----
  const joche = [802, 805.6, 809.2].map(a => [a - 1.8, a, a + 1.8]);
  const hell = misch(D, D.sonne, .55);
  m.f(m.schnee ? T.schnee.tief : ton(D, -.62), poly([800.4, TRAUFE], [802, FIRST + .3], [804, 39], [805.6, FIRST + .3], [807.6, 39], [809.2, FIRST + .3], [812, TRAUFE]));
  for (const [a, b, c] of joche) m.dach([[a, TRAUFE], [b, FIRST + .3], [c, TRAUFE]], { stoff: hell, saat: Math.round(b), grat: .14 });
  m.f(P.schatten, re(788, TRAUFE, 31.4, .45)).f(P.sonne.schatten, re(786, TRAUFE, 2, .4));

  chagall([[789.9, 44.3, 1.5], [802, 44.6, 1.3], [805.6, 44.6, 1.3], [809.2, 44.6, 1.3], [814, 44.6, 1.3]], { h: 9 });
  chagall([[786.95, 44.5, .7]], { h: 9, stein: R.sonne, wand: P.sonne, g: .15 });
  // Strebepfeiler
  const pf = [788, 792, 800.3, 803.8, 807.4, 811, 816.6];
  m.f(P.schatten, pf.map(a => re(a + .3, 44.2, .25, 12))).f(R.grund, pf.map(a => re(a - .3, 44, .6, 12))).f(R.licht, pf.map(a => re(a - .3, 44, .2, 12))).f(D.licht, pf.map(a => poly([a - .36, 44.1], [a - .2, 43.6], [a + .2, 43.6], [a + .36, 44.1])));
  if (m.schnee) m.schneekante(pf.map(a => [a - .36, a + .36, 43.8]), .24);
  m.gesims(788, 819.4, 42.85, R, { h: .28, vor: 0, unter: 0, schneit: false }).gesims(785.6, 788, 42.85, R.sonne, { h: .28, vor: 0, unter: 0, schneit: false });

  // ---- Querhausgiebel ----
  const qa = 793, qb = 799.8, qm = 796.4;
  m.wurf(poly([qb, TRAUFE], [qb + .8, TRAUFE + .8], [qb + .8, FUSS], [qb, FUSS]), .14);
  m.f(ton(P, .25), poly([qa, TRAUFE], [qm, FIRST + .2], [qb, TRAUFE], [qb, FUSS], [qa, FUSS]));
  m.f(R.grund, re(qa, 43.4, .7, 13), re(qb - .7, 43.4, .7, 13)).f(R.sonne.licht, re(qa, 43.4, .22, 13)).f(R.licht, re(qb - .7, 43.4, .22, 13));
  chagall([[qm, 43, 1.9]], { h: 11, g: .28 });
  m.ochsenauge([[qm, 40.6]], { r: .36, stein: R, wand: P, gewaende: .18, glas: T.blau, kreuz: false });
  m.giebeldach(qa - .35, qb + .35, TRAUFE + .5, qm, FIRST - .1, { d: .5 });
  m.f(R.grund, re(qm - .09, FIRST - 1.3, .18, 1.3), re(qm - .4, FIRST - 1, .8, .18)).f(R.licht, kreis(qm, FIRST - 1.3, .2));
  return m.svg();
};

// =====================================================================================================================
export default v => {
  const m = maler(v, "links", "stephan"), { T } = m;
  altstadt(m, T); zitadelle(m, T);
  return m.svg();
};

function altstadt(m, T) {
  const wand = (W, x1, x2, yT, xs, ys) => m.f(W.grund, xs ? poly([x1, yT], [xs, ys], [x2, yT], [x2, BODEN], [x1, BODEN]) : re(x1, yT, x2 - x1, BODEN - yT));

  // 3 weißer Putz mit roten Eckquadern, traufständig, zwei Gauben (Dach liegt hinter den Giebeln der Nachbarn)
  m.schornstein(815.2, 45.6, .9, 2);
  m.dach([[811.2, 50.8], [811.2, 47], [817.4, 47], [817.4, 50.8]], { grat: 0, saat: 3 }).gaube([[813, 50.2], [815.6, 50.2]], { g: 1, art: "mansard" });
  wand(T.putz, 811.4, 817.2, 50.8);
  m.eckquader(811.4, 51.2, BODEN, 1, T.rot, { schmal: .75 }).eckquader(817.2, 51.2, BODEN, -1, T.rot, { schmal: .75 });
  m.fenster([[813, 51.9], [815.6, 51.9]], { b: .9, h: 1.5, art: "sprossen", wand: T.putz, verdachung: "platte" });
  m.gesims(811.4, 817.2, 50.7, T.rot, { h: .28, wand: T.putz, schneit: false }).gesims(811.4, 817.2, 54.05, T.rot, { h: .22, vor: 0, unter: .1, wand: T.putz });
  // Hausmadonna in ihrer Nische: blauer Mantel, Kind auf dem Arm, Strahlenkranz
  m.f(T.putz.schatten, bogen(813.88, 51.5, .84, 1.75)).f(T.gold.licht, kreis(814.3, 52.08, .27)).f(T.blau.tief, "M814.3 51.88C814.52 51.9 814.5 52.2 814.56 52.42C814.66 52.7 814.56 53 814.62 53.25H813.98C814.04 53 813.94 52.7 814.04 52.42C814.1 52.2 814.08 51.9 814.3 51.88Z").f(T.rose.glanz, kreis(814.3, 52.13, .12), "M814.3 52.4L814.42 53.25H814.18Z", kreis(814.47, 52.42, .09)).f(T.rot.licht, re(813.78, 53.25, 1.04, .17));
  m.ladenfront(812.1, 54.5, 4.4, BODEN - 54.5, "ft", { tuer: T.tuergruen });

  // 5 blaugrauer Putz, traufständig unter Ziegeln
  m.schornstein(827.4, 46.8, .9, 2, T.ziegel);
  m.dach([[822.8, 51.5], [822.8, 48], [829.8, 48], [829.8, 51.5]], { stoff: T.ziegel, art: "ziegel", grat: 0 }).gaube([[824.8, 50.8], [827.8, 50.8]], { g: 1.1, art: "schlepp", stoff: T.ziegel });
  wand(T.taube, 823, 829.6, 51.5);
  m.fenster([[824.3, 52.5], [826.3, 52.5], [828.3, 52.5]], { b: .8, h: 1.4, art: "sprossen", stein: T.putz, wand: T.taube });
  m.gesims(823, 829.6, 51.4, T.putz, { h: .28, wand: T.taube, schneit: false }).gesims(823, 829.6, 54.5, T.putz, { h: .2, vor: 0, unter: .1, wand: T.taube });
  m.ladenfront(823.5, 54.85, 5.6, BODEN - 54.85, "ftf", { form: "flach", stein: T.putz, wand: T.taube, tuer: T.tuerblau, markise: [0] });

  m.wurf(poly([823, 48.05], [823.9, 48.05], [823.9, 53.2], [823, 54.1]), .11);

  // 1 niedriges rosa Giebelhaus: darüber bleiben die Fenster der Kirche zu sehen
  wand(T.rose, 800, 805.2, 52, 802.6, 48.3);
  m.fenster([[801.4, 52.3], [803.8, 52.3]], { b: .8, h: 1.35, art: "sprossen", stein: T.putz, wand: T.rose, laeden: T.tuergruen, gewaende: .14 }).fenster([[802.6, 50, .7]], { h: .9, art: "fluegel", stein: T.putz, wand: T.rose, gewaende: .14 });
  m.ladenfront(800.5, 54.7, 4.2, BODEN - 54.7, "tf", { stein: T.rot, wand: T.rose, tuer: T.tuerrot }).giebeldach(799.8, 805.4, 52.3, 802.6, 48.2);

  // 2 Fachwerkgiebel, das Obergeschoss kragt ein wenig vor
  const C = T.creme;
  m.f(C.grund, poly([805.2, 50.4], [808.3, 45.6], [811.4, 50.4], [811.4, 54.1], [805.2, 54.1])).f(T.rot.grund, re(805.4, 54.2, 5.8, 3.4)).f(T.rot.schatten, re(805.4, 54, 5.8, .3), re(805.2, 54, .2, 3.6), re(811.2, 54, .2, 3.6));
  m.fachwerk(806.95, 47.85, 2.7, 2.6, { staender: [0, .28, .72, 1], schwelle: false }).fachwerk(805.2, 50.4, 6.2, 3.7, { staender: [0, .27, .5, .73, 1], riegel: [.62], kreuze: [0, 3] });
  m.fenster([[807.6, 51.1], [809, 51.1]], { b: .85, h: 1.35, stein: T.holz, wand: C, gewaende: .1, art: "sprossen" }).fenster([[808.3, 48.5, .85]], { h: 1, stein: T.holz, wand: C, gewaende: .1, art: "fluegel" });
  m.ladenfront(805.8, 54.5, 5, BODEN - 54.5, "ftf", { form: "flach", wand: T.rot, tuer: T.tuergruen }).giebeldach(804.9, 811.7, 50.8, 808.3, 45.4);

  // 4 hohes Haus mit geschweiftem Barockgiebel
  const S = T.salbei, mi = 820.1, giebel = (d) => `M${817.2 - d} 49.6V48.9C${818.6 - d} 48.9 ${818.1 - d} 47.3 ${819 - d * .7} 47.1V46.6Q${819 - d * .7} ${45.2 - d} ${mi} ${45.2 - d}Q${821.2 + d * .7} ${45.2 - d} ${821.2 + d * .7} 46.6V47.1C${822.1 + d} 47.3 ${821.6 + d} 48.9 ${823 + d} 48.9V49.6Z`;
  m.f(T.rot.licht, giebel(.2)).f(S.grund, giebel(-.05)); if (m.schnee) m.f(T.schnee.licht, "M819.1 45.9Q818.9 44.85 820.1 44.8Q821.3 44.85 821.1 45.9Q820.9 45.2 820.1 45.2Q819.3 45.25 819.1 45.9Z"); wand(S, 817.2, 823, 49.4);
  m.fenster([[818.7, 0], [821.5, 0]], { geschosse: [49.9, 52.2], b: .85, h: 1.45, art: "sprossen", wand: S }).fenster([[mi, 47, .75]], { h: 1.2, art: "fluegel", wand: S });
  m.gesims(817.2, 823, 49.05, T.rot, { h: .24, wand: S }).gesims(817.2, 823, 54.1, T.rot, { h: .22, vor: 0, unter: .1, wand: S });
  m.ladenfront(817.8, 54.5, 4.6, BODEN - 54.5, "tf", { wand: S, tuer: T.tuerrot });

  // 6 ockerfarbenes Giebelhaus mit Klappläden
  wand(T.ocker, 829.6, 836, 51.3, 832.8, 46.8);
  m.fenster([[831.3, 51.8], [834.3, 51.8]], { b: .85, h: 1.45, art: "sprossen", laeden: T.tuerrot, wand: T.ocker }).fenster([[832.8, 49.1, .8]], { h: 1, art: "fluegel", wand: T.ocker });
  m.gesims(829.6, 836, 54.2, T.rot, { h: .2, vor: 0, unter: .1, wand: T.ocker }).ladenfront(830.2, 54.6, 5.2, BODEN - 54.6, "fft", { wand: T.ocker, tuer: T.tuergruen }).giebeldach(829.3, 836.3, 51.7, 832.8, 46.7);
  // Ausleger der Weinstube: Kranz am Eisenarm
  m.s(T.eisen.schatten, .12, "M835.9 52.9H837.9M835.9 53.6L836.9 52.9M837.4 52.9V53.2").s(T.tuergruen.grund, .26, "M837.4 53.25A.42 .42 0 1 1 837.39 53.25").f(T.gold.grund, kreis(837.4, 53.68, .16));
}

function zitadelle(m, T) {
  const Z = T.bruch, R = T.rot;
  const SB = { glanz: Z.licht, licht: Z.grund, grund: ton(Z, -.3), schatten: Z.schatten, tief: Z.tief };      // abgewandte Flanke der Bastion
  // ---- Drususstein auf seiner Kuppe ----
  const W = m.schnee ? T.schnee : T.wiese;
  m.f(m.schnee ? W.schatten : W.grund, "M848 52.6C852 51.6 853.4 50 858.4 49.9C862.6 49.9 863.8 51.2 865.6 52.6Z").f(W.licht, "M850 52C852.6 51.4 853.8 50.2 857 50C855.6 50.8 854.4 51.8 853 52.2Z");
  const x = 858.6, prof = [[2.8, 50.9], [2.72, 49.7], [2.5, 48.9], [2.2, 47.9], [2.05, 46.4], [1.9, 44.8], [1.7, 43.8], [1.5, 43.1]], z = zufall(12), toene = {};
  m.rund(x, prof, Z, { sohle: "flach", hell: .15 });
  const breite = y => { let i = 1; while (i < prof.length - 1 && prof[i][1] > y) i++; const [a, b] = prof[i - 1], [c, d] = prof[i]; return a + (c - a) * (y - b) / (d - b); };
  for (let y = 43.1; y < 50.7; y += .33) { const w = breite(y + .16);                                                    // Bruchsteinlagen bis an den zerzausten Rand
    for (let u = -w + .1 - z() * .24; u < w - .15;) { const l = .3 + z() * .55, e = Math.min(u + l, w + z() * .12), q = z(), s = (u + e) / 2 / w; if (q < .6 || u < -w) { const t = s < -.45 ? [.55, .1] : s < .25 ? [.4, -.2] : [.05, -.5], c = ton(Z, t[q < .28 ? 0 : 1]); (toene[c] = toene[c] || []).push(re(Math.round(u * 20) / 20 + x, Math.round(y * 100) / 100, e - u - .05, .27)); } u = e; } }
  for (const [c, d] of Object.entries(toene)) m.f(c, d);
  m.f(Z.licht, poly([x - 1.55, 43.25], [x - 1.2, 42.95], [x - .5, 43.08], [x, 42.9], [x + .7, 43.02], [x + 1.2, 43.05], [x + 1.5, 43.3]));
  if (m.schnee) m.schneekante([[x - 1.5, x + 1.45, 43.05]], .28);
  m.f(R.schatten, bogen(x + .2, 46.2, .76, 1.45)).f(T.dunkel.tief, bogen(x + .36, 46.42, .46, 1.15));

  // ---- Kommandantenbau: zwei Flügel mit Walmdach auf der Mauer, dazwischen zurückgesetzt der niedrige Mittelbau über dem Tor ----
  const P = T.putz;
  m.dach([[842.4, 50.2], [843, 48.3], [846.4, 48.3], [847, 50.2]], { grat: 0, saat: 4 });
  m.f(P.schatten, re(842.9, 50.2, 3.7, 2.4)).f(P.tief, re(842.9, 50.2, 3.7, .32));
  for (const [x1, x2, saat] of [[838.2, 842.9, 7], [846.6, 851.3, 11]]) { const mi = (x1 + x2) / 2;
    m.schornstein(x2 - 1.9, 44.6, .55, 1.4);
    m.walmdach(x1 - .35, x2 + .35, 48.1, x1 + 1, x2 - 1, 45.2, { saat }).gaube([[mi - .95, 47.7], [mi + .95, 47.7]], { g: .78, art: "mansard" });
    m.f(P.grund, re(x1, 48.1, x2 - x1, 4.3)).eckquader(x1, 48.45, 52.2, 1, R, { schmal: .65 }).eckquader(x2, 48.45, 52.2, -1, R, { schmal: .65 });
    m.fenster([mi - .82, mi + .82].map(a => [a]), { geschosse: [48.75, 50.65], b: .68, h: 1.02, stein: R, wand: P, art: "fluegel" }).gesims(x1, x2, 48, R, { h: .28, wand: P, schneit: false }); }

  // ---- Bastion ----
  m.f(Z.grund, re(838, 52.2, 13, BODEN - 52.2)).quader(838, 52.8, 13, 4.8, Z, { lage: .42, laenge: .8, anteil: .45, aus: [[842.3, 50.8, 5, 7]] });
  m.f(Z.sonne.grund, poly([851, 52.2], [858, 52.2], [858, BODEN], [850.4, BODEN])).f(SB.grund, poly([858, 52.2], [866, 52.2], [866.4, BODEN], [858, BODEN]));
  m.quader(851.2, 53, 6.2, 4.6, Z.sonne, { lage: .42, laenge: .8, anteil: .45 }).quader(858.7, 53, 7.2, 4.6, SB, { lage: .42, laenge: .8, anteil: .4 });
  m.eckquader(858, 52.9, BODEN, -1, R.sonne, { schmal: .8 }).eckquader(858, 52.9, BODEN, 1, { ...R, licht: ton(R, .1), grund: ton(R, -.25) }, { schmal: .8 });
  m.gesims(838, 851, 52.2, R, { h: .32, vor: 0, wand: Z }).gesims(850.9, 858, 52.2, R.sonne, { h: .32, vor: 0, wand: Z.sonne }).gesims(858, 866.1, 52.2, { ...R, glanz: R.licht, licht: R.grund, grund: R.schatten }, { h: .32, vor: 0, unter: 0 });
  m.busch(864.2, 52.3, 2.4).busch(851.4, 52.3, 1.8, { saat: 5 });
  // Torbau aus Rotsandstein: Rustika, zwei Pilaster, Dreiecksgiebel mit dem Mainzer Rad
  m.f(R.grund, re(842.6, 51.2, 4.3, BODEN - 51.2)).quader(842.6, 52.1, 4.3, 5.5, R, { lage: .6, laenge: 1.1, anteil: .55 });
  m.f(R.licht, bogen(843.35, 53.1, 2.8, 4.5)).f(T.dunkel.tief, bogen(843.72, 53.47, 2.06, 4.13)).f(T.dunkel.grund, bogen(844.4, 54.6, 1.38, 3));
  for (const a of [842.45, 846.35]) m.f(R.licht, re(a, 51.5, .7, BODEN - 51.5)).f(R.glanz, re(a, 51.5, .22, BODEN - 51.5)).f(R.schatten, re(a + .7, 51.8, .16, BODEN - 51.8));
  m.f(R.schatten, poly([842.2, 51.3], [844.75, 49.5], [847.3, 51.3])).f(R.licht, poly([842.2, 51.3], [844.75, 49.5], [847.3, 51.3], [846.7, 51.3], [844.75, 49.92], [842.8, 51.3])).f(P.licht, kreis(844.75, 50.7, .3)).f(R.grund, kreis(844.75, 50.7, .12));
  m.gesims(842.3, 847.2, 51.2, R, { h: .34, vor: .2 });
  return m;
}

/** grobe Flächen für die Spiegelung im Rhein: Farbe und Eckpunkte */
/** einzeln (sichten.mjs) */
export const teile = { stephan: (v, seite) => hinten(v, seite, true), altstadt: einzeln("st-a", "links", altstadt), zitadelle: einzeln("st-z", "links", zitadelle) };

export const spiegel = [
  ["#f0d9cd", [[786, 43], [822, 43], [822, 57.6], [786, 57.6]]], ["#a7aab6", [[785.7, 43], [789.8, 37], [819.4, 37], [822.3, 43]]],
  ["#eccfc2", [[806.4, 31], [814.6, 31], [814.6, 38], [806.4, 38]]], ["#a7aab6", [[806, 31], [807, 27.2], [809.6, 24.8], [811.4, 24.8], [814, 27.2], [815, 31]]],
  ["#ecdccb", [[800, 51], [808.3, 45.6], [820.1, 45.2], [836, 51], [836, 57.6], [800, 57.6]]],
  ["#f4e6dc", [[838.2, 48.1], [839.2, 45.2], [841.9, 45.2], [842.9, 48.1], [842.9, 52.2], [838.2, 52.2]]], ["#f4e6dc", [[846.6, 48.1], [847.6, 45.2], [850.3, 45.2], [851.3, 48.1], [851.3, 52.2], [846.6, 52.2]]], ["#cfbca1", [[838, 52.2], [866, 52.2], [866.4, 57.6], [838, 57.6]]],
  ["#cbb699", [[855.9, 50.9], [857.1, 43.1], [860.1, 43.1], [861.4, 50.9]]]];
