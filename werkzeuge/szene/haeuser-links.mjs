// Altstadthäuser links vom Dom (x 564–690). Feste Punkte: Giebelspitze 568,5 / 49 (Traufe 52) · Walmdach 573–584 (Traufe 50), First flach
// x 575–581,5 auf y 47, Schornstein x 579,25–580,15 bis y 45,6 – dort sitzen Eule, Storchennest und Schornsteinfeger.
// Vorbild für das Walmdachhaus ist das Haus am Fuß von St. Quintin: weißer Putz, rote Stichbogengauben, grüne Läden dicht an dicht, rotes
// Gurtband, darunter Bögen auf roten Pfeilern. Das Giebelhaus trägt Fachwerk über einem Erdgeschoss aus Sandstein, wie am Kirschgarten.
// Ab x 584 nur noch niedrige, ruhige Häuser; zwischen 604 und 676 verdeckt sie das Logo.
import { maler, re, poly, kreis, zufall, mix, einzeln } from "./pinsel.mjs";

const B = 57.6;
// Blumenkästen unter Fenstern: [[Mitte, Oberkante, Breite], …]; im Sommer Geranien, im Frühling Gelb, im Herbst Heide, im Winter Tannengrün
function blumen(m, liste, wand, saat = 2) {
  const { T, v } = m, z = zufall(saat), kalt = v === "winter" || v === "schnee", bl = { fruehling: T.gold.licht, sommer: T.leuchtrot.schatten, herbst: mix(T.rose.tief, T.leuchtrot.schatten, .45) }[v];
  m.f(wand.schatten, liste.map(([x, y, b]) => re(x - b / 2, y + .3, b, .12))).f(T.tuergruen.schatten, liste.map(([x, y, b]) => re(x - b / 2, y + .06, b, .26)));
  const laub = [], rot = [];
  for (const [x, y, b] of liste) { const n = Math.round(b / .2); for (let i = 0; i < n; i++) { const a = x - b / 2 + (i + .5) * b / n; laub.push(kreis(a, y + .04, .15, .12 + z() * .06)); if (bl && z() < .72) rot.push(kreis(a + (z() - .5) * .1, y - .03 + z() * .16, .08)); } }
  m.f(T.busch.schatten, laub); if (bl) m.f(bl, rot); if (m.schnee) m.schneekante(liste.map(([x, y, b]) => [x - b / 2, x + b / 2, y - .02]), .12);
}

// Walmdachhaus in leichter Schrägansicht: Front 573–581,9, besonnte Schmalseite bis 584
function walmhaus(m) {
  const { T } = m, P = T.putz, S = P.sonne, L = 573, E = 581.9, R = 584, achsen = [575.1, 577.45, 579.8];
  m.schornstein(579.25, 45.64, .9, 1.5);
  m.dach([[L - .15, 50], [575, 47], [581.5, 47], [E, 50]], { grat: .1, saat: 4 }).dach([[581.5, 47], [E, 50], [R + .15, 50]], { seite: "sonne", grat: .1, first: 0, saat: 6 });
  m.gaube(achsen.map(x => [x, 49.72]), { g: .95, art: "mansard", stein: T.rot });
  m.f(P.grund, re(L, 50, E - L, B - 50)).f(S.grund, re(E, 50, R - E, B - 50));
  m.eckquader(L, 50.4, 53.3, 1).eckquader(E, 50.4, 53.3, -1).eckquader(E, 50.4, 53.3, 1, T.rot.sonne, { schmal: .5 });
  m.fenster(achsen.map(x => [x, 51.1]), { b: .8, h: 1.5, art: "sprossen", laeden: T.tuergruen, wand: P });
  m.fenster([[583.1, 51.1], [583.1, 54.9]], { b: .7, h: 1.5, art: "sprossen", stein: T.rot.sonne, wand: S, sonne: true, warm: [0], gewaende: .16 });
  blumen(m, achsen.map(x => [x, 52.66, 1.1]), P);
  // Pfeiler aus Sandstein bis zum Kämpfer der Bögen, dann die Bögen
  m.f(T.rot.grund, re(L, 55, E - L, B - 55)).f(T.rot.sonne.grund, re(E, 56.9, R - E, B - 56.9)).f(T.rot.licht, re(L, 54.9, E - L, .14)).f(T.rot.sonne.licht, re(E, 56.86, R - E, .14));
  m.ladenfront(573.925, 53.95, 7.05, B - 53.95, "ftf", { markise: [0, 2], markisenstoff: T.ocker });
  m.gesims(L, E, 53.3, T.rot, { h: .24, vor: .06, unter: .14, wand: P }).gesims(E, R, 53.3, T.rot.sonne, { h: .24, vor: 0, unter: .12, wand: S });
  m.gesims(L, E, 49.95, T.rot, { h: .3, vor: 0, unter: .3, wand: P, schneit: false }).gesims(E, R, 49.95, T.rot.sonne, { h: .3, vor: 0, unter: .22, wand: S, schneit: false });
}

// Fachwerk-Giebelhaus: Spitze 568,5 / 49, Obergeschoss kragt über dem Sandsteinsockel leicht vor
function giebelhaus(m) {
  const { T } = m, W = T.ocker, H = T.holz, L = 564, R = 573, x = 568.5;
  m.f(W.grund, poly([L, 52], [x, 49], [R, 52], [R, 54.6], [L, 54.6]));
  m.f(T.rot.schatten, re(L, 54.4, R - L, B - 54.4)).f(T.rot.grund, re(L + .25, 54.4, R - L - .5, B - 54.4));      // Randstreifen: Schattenfuge zu den Nachbarn
  m.fachwerk(L, 51.95, 9, 2.5, { staender: [0, .17, .39, .61, .83, 1], riegel: [.66], streben: { 0: "/", 4: "\\" } });
  m.fachwerk(566.9, 50.15, 3.2, 1.8, { staender: [0, .3, .7, 1], riegel: [.05], schwelle: false });
  m.fenster([[x, 52.35, 1.1], [566.55, 52.35, .8], [570.45, 52.35, .8]], { h: 1.2, stein: H, wand: W, gewaende: .14, bank: false });
  m.f(H.grund, re(568, 51.5, 1, .18)).fenster([[x, 50.58, .74]], { h: .92, stein: H, wand: H, gewaende: .13, art: "fluegel", bank: false });
  m.f(T.rot.schatten, re(L + .25, 54.45, R - L - .5, .32)).f(H.schatten, Array.from({ length: 11 }, (_, i) => re(L + .3 + i * .82, 54.42, .24, .24)));
  m.ladenfront(564.6, 54.95, 7.8, B - 54.95, "ftf", { form: "flach", tuer: T.tuerrot, wand: T.rot });
  m.wurf(poly([R, 52.3], [R, B], [R - .55, B - .6], [R - .55, 52.6]), .12);                 // Schatten des höheren Nachbarn
  m.giebeldach(L - .2, R + .2, 52.13, x, 49, { d: .42 });
}

// Niedrige Häuser, je Gruppe rund 20 Einheiten breit; Firste zwischen y 52 und 53
function zeileLinks(m) {
  const { T } = m;
  // Ziegeldach, rosé
  m.dach([[584, 54.5], [584, 52.2], [591, 52.2], [591, 54.5]], { stoff: T.ziegel, art: "ziegel", grat: 0 }).gaube([[586, 54], [589, 54]], { g: .9, art: "schlepp", stoff: T.ziegel });
  m.f(T.rose.grund, re(584, 54.5, 7, B - 54.5)).f(T.rose.schatten, re(584, 54.5, 7, .3)).f(T.rose.ab.licht, re(584, 57.2, 7, .4)).fenster([[585.7, 55.3], [589.3, 55.3]], { b: .8, h: 1.3, art: "sprossen", stein: T.creme, wand: T.rose, laeden: T.tuergruen }).tuer(587.5, 55.3, .9, B - 55.3, { stein: T.creme, wand: T.rose, form: "gerade", stoff: T.tuerrot });
  // Schieferdach, salbei
  m.schornstein(601.6, 52.02, .6, .8).dach([[596.4, 54.7], [596.4, 52.6], [604, 52.6], [604, 54.7]], { grat: 0 }).gaube([[598.6, 54.35], [600.7, 54.35]], { g: .7, stein: T.rot });
  m.f(T.salbei.grund, re(596.4, 54.7, 7.6, B - 54.7)).f(T.salbei.schatten, re(596.4, 54.7, 7.6, .3)).f(T.rot.licht, re(596.4, 57.2, 7.6, .4)).fenster([597.9, 600.1].map(x => [x, 55.4]), { b: .8, h: 1.2, art: "sprossen", stein: T.creme, wand: T.salbei }).tuer(602.4, 55.4, .9, B - 55.4, { stein: T.creme, wand: T.salbei, form: "gerade", stoff: T.tuerblau });
  // kleiner Giebel, blaugrau
  m.f(T.taube.grund, poly([591, 54.2], [593.7, 52], [596.4, 54.2], [596.4, B], [591, B])).fenster([[592.5, 55.2], [594.9, 55.2]], { b: .8, h: 1.3, art: "sprossen", wand: T.taube }).fenster([[593.7, 53.3, .6]], { h: .75, art: "fluegel", gewaende: .14, wand: T.taube }).f(T.rot.licht, re(591, 57.15, 5.4, .45)).giebeldach(590.8, 596.6, 54.35, 593.7, 52, { d: .36 });
}
function zeileRechts(m) {
  const { T } = m;
  m.dach([[683, 54.5], [683, 52.3], [690, 52.3], [690, 54.5]], { stoff: T.ziegel, art: "ziegel", grat: 0 }).gaube([[685, 54], [688, 54]], { g: .9, art: "schlepp", stoff: T.ziegel });
  m.f(T.ocker.grund, re(683, 54.5, 7, B - 54.5)).f(T.ocker.schatten, re(683, 54.5, 7, .3)).f(T.rot.licht, re(683, 57.2, 7, .4)).fenster([[684.7, 55.3], [688.3, 55.3]], { b: .8, h: 1.3, art: "sprossen", stein: T.creme, wand: T.ocker, laeden: T.tuergruen }).tuer(686.5, 55.3, .9, B - 55.3, { stein: T.creme, wand: T.ocker, form: "gerade", stoff: T.tuergruen });
  m.schornstein(671.8, 52.02, .6, .8).dach([[670, 54.7], [670, 52.6], [677.4, 52.6], [677.4, 54.7]], { grat: 0 }).gaube([[673.6, 54.35], [675.7, 54.35]], { g: .7, stein: T.rot });
  m.f(T.rose.grund, re(670, 54.7, 7.4, B - 54.7)).f(T.rose.schatten, re(670, 54.7, 7.4, .3)).f(T.rose.ab.licht, re(670, 57.2, 7.4, .4)).fenster([673.7, 675.9].map(x => [x, 55.4]), { b: .8, h: 1.2, art: "sprossen", stein: T.creme, wand: T.rose }).tuer(671.5, 55.4, .9, B - 55.4, { stein: T.creme, wand: T.rose, form: "gerade", stoff: T.tuerrot });
  m.f(T.putz.grund, poly([677.4, 54.2], [680.2, 52], [683, 54.2], [683, B], [677.4, B])).fenster([[679, 55.2], [681.4, 55.2]], { b: .8, h: 1.3, art: "sprossen", wand: T.putz }).fenster([[680.2, 53.3, .6]], { h: .75, art: "fluegel", gewaende: .14, wand: T.putz }).f(T.rot.licht, re(677.4, 57.15, 5.6, .45)).giebeldach(677.2, 683.2, 54.35, 680.2, 52, { d: .36 });
}

export default v => {
  const l = maler(v, "rechts", "haeuser-links"), r = maler(v, "links", "haeuser-links-r");       // rechts vom Dom kommt das Licht von links
  l.setze(l.vorlage(zeileLinks), [[0], [20], [40]]); walmhaus(l); giebelhaus(l);
  r.setze(r.vorlage(zeileRechts), [[-20], [0]]);
  return r.svg() + l.svg();
};

/** jedes Haus einzeln (sichten.mjs) */
export const teile = { giebelhaus: einzeln("hl-g", "rechts", giebelhaus), walmhaus: einzeln("hl-w", "rechts", walmhaus), zeileLinks: einzeln("hl-l", "rechts", zeileLinks), zeileRechts: einzeln("hl-r", "links", zeileRechts) };

/** grobe Flächen für die Spiegelung im Rhein: Farbe und Eckpunkte */
export const spiegel = [["#efdcbf", [[564, 52], [568.5, 49.2], [573, 52], [573, 54.5], [564, 54.5]]], ["#e3b3a2", [[564.2, 54.5], [572.8, 54.5], [572.8, 57.6], [564.2, 57.6]]], ["#aeb1bc", [[573, 50], [575, 47], [581.5, 47], [584, 50]]],
  ["#f3e8db", [[573, 50], [584, 50], [584, 57.6], [573, 57.6]]], ["#d6a893", [[584, 52.3], [591, 52.3], [591, 54.5], [584, 54.5]]], ["#ead7cd", [[584, 54.5], [604, 54.5], [604, 57.6], [584, 57.6]]], ["#d6a893", [[683, 52.4], [690, 52.4], [690, 54.5], [683, 54.5]]], ["#eddcca", [[676, 54.5], [690, 54.5], [690, 57.6], [676, 57.6]]]];
