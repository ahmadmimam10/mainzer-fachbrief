// Häuser rechts vom Dom (x 706–758), zwischen St. Quintin und Holzturm. Sonne von links.
//   706–721  Giebelhaus nach Art des „Römischen Kaisers“: weißer Putz, Rotsandstein, Giebel mit Voluten, Erker über dem Portal. Spitze 713,5 / 42
//   721–728  niedriger Zwischenbau, Flachdach genau auf y 52 (Dachterrasse)
//   728–740  Walmdachhaus, First flach x 730,6–737,4 auf y 47 (dort laufen Katze und Krähen: kein Schornstein, nichts über dem First)
//   740–748  schmales Fachwerkhaus, Spitze 744 / 44
//   748–758  niedriges Haus mit Bögen, Oberkante y 53 – wie das Haus mit den grünen Läden, das an St. Quintin lehnt
import { maler, re, poly, bogen, kreis, mix, ton, einzeln } from "./pinsel.mjs";
const B = 57.6;

export default v => {
  const m = maler(v, "links", "haeuser-rechts"), { T } = m;
  zwischenbau(m, T); walmhaus(m, T); bogenhaus(m, T); fachwerkhaus(m, T); giebelhaus(m, T);
  return m.svg();
};

function giebelhaus(m, T) {
  const W = T.putz, R = T.rot, x = 713.5, l = 706, r = 721, T1 = 46.9, G2 = 50.45, G1 = 53.95;
  m.f(W.grund, poly([l, 47], [x, 42], [r, 47], [r, B], [l, B]));
  m.f(W.schatten, m.schattenkante(l, 47, r - l, B - 47, .22));
  m.giebeldach(l - .3, r + .3, 47.2, x, 42, { d: .5 });
  // ---- Giebelfeld: Mittelteil mit Zwillingsfenster, seitlich Voluten, darüber Gesims und Auge ----
  m.fenster([[x - .6, 45], [x + .6, 45]], { b: .75, h: .95, art: "fluegel", stein: R, wand: W, gewaende: .15 });
  for (const s of [-1, 1]) { const X = (a, b) => `${x + s * a} ${b}`, hell = s < 0;      // Volute: oben eingerollt am Fenster, unten ausgerollt auf dem Gesims
    m.f(W.schatten, `M${X(1.5, 46.9)}L${X(1.5, 44.9)}C${X(2.3, 44.8)} ${X(2.35, 45.75)} ${X(2.95, 46.02)}C${X(3.5, 46.25)} ${X(4.5, 46.05)} ${X(4.6, 46.9)}Z`);
    m.f(hell ? R.licht : R.grund, `M${X(1.35, 46.9)}L${X(1.35, 44.85)}C${X(2.1, 44.75)} ${X(2.2, 45.65)} ${X(2.8, 45.95)}C${X(3.4, 46.2)} ${X(4.35, 46)} ${X(4.45, 46.9)}Z`);
    m.f(hell ? R.grund : mix(R.grund, R.schatten, .55), `M${X(1.35, 46.9)}L${X(1.35, 45.3)}C${X(1.95, 45.3)} ${X(2, 46)} ${X(2.6, 46.28)}C${X(3, 46.45)} ${X(3.35, 46.45)} ${X(3.45, 46.9)}Z`).f(hell ? R.glanz : R.licht, kreis(x + s * 3.85, 46.52, .24), kreis(x + s * 1.75, 45.13, .2)).f(hell ? R.grund : R.schatten, kreis(x + s * 3.85, 46.52, .09)); }
  m.gesims(x - 1.9, x + 1.9, 44.55, R, { h: .26, vor: .1, unter: .15, wand: W });
  m.ochsenauge([[x, 43.75]], { r: .32, stein: R, wand: W, gewaende: .16, kreuz: false });
  // ---- Wand ----
  m.eckquader(l, T1 + .35, B, 1).eckquader(r, T1 + .35, B, -1);
  const achsen = [[708.15, 0], [710.3, 0], [716.7, 0], [718.85, 0]];
  m.fenster(achsen, { b: 1, h: 1.65, geschosse: [48.15, 51.7], stein: R, wand: W, verdachung: ["platte"] });
  m.gesims(l, r, G2, R, { h: .24, vor: .06, unter: .14, wand: W }).gesims(l, r, G1, R, { h: .28, vor: .08, unter: .16, wand: W });
  m.gesims(l, r, T1, R, { h: .32, vor: .34, unter: .24, wand: W });
  m.ladenfront(l + .9, 54.35, 13.2, B - 54.35, "fftff", { stein: R, wand: W, tuer: T.tuergruen, sockel: .6 });
  // ---- Erker über dem Portal ----
  const e = 1.75, FH = { ...R, grund: ton(R, .2) }, kanten = [[-1, 0, -.5, R], [-.62, .5, 0, FH], [.62, .5, 0, R.sonne], [1, 0]], k = (p, hell = 0) => m.rund(x, p, R, { kanten, hell });
  m.wurf(poly([x + e, 47.5], [x + e + .55, 47.9], [x + e + .55, 54.2], [x + e, 53.8]), .16);
  k([[e * .35, 54.6], [e * .5, 54.3, e * .9, 54.35, e * .95, 53.8]], -.3); k([[e, 53.85], [e, 47.4]]);
  const fe = e * .62;
  m.fenster([[x - fe / 2 - .03, 0], [x + fe / 2 + .03, 0]], { b: .82, h: 1.75, geschosse: [48.25, 51.65], stein: FH, wand: R, gewaende: .1, bank: false });
  m.fenster([[x - e * .81, 0, .34]], { h: 1.75, geschosse: [48.25, 51.65], stein: R.sonne, gewaende: .07, sonne: true, art: "ohne", bank: false });
  m.fenster([[x + e * .81, 0, .34]], { h: 1.75, geschosse: [48.25, 51.65], stein: R, gewaende: .07, art: "ohne", bank: false });
  for (const y of [50.5, 53.6]) { k([[e + .1, y + .26], [e + .1, y]], .35); }
  k([[e + .2, 47.5], [e + .2, 47.2]], .4);
  const dach = [[e + .25, 47.25], [e, 47, e - .35, 46.55, .6, 46.25]], D = T.schiefer;
  m.rund(x, dach, D, { kanten: [[-1, 0, -.5, D], [-.62, .5, 0, D], [.62, .5, 0, D.sonne], [1, 0]] }); if (m.schnee) m.schneerund(x, dach, { ab: .3 });
}

function zwischenbau(m, T) {
  const W = T.ocker, R = T.creme, l = 720.8, r = 728.2;
  m.f(W.grund, re(l, 52, r - l, B - 52));
  m.fenster([[723.2, 53.05], [724.95, 53.05], [726.7, 53.05]], { b: 1, h: 1.2, art: "kreuz", stein: R, wand: W });
  m.ladenfront(721.9, 55, 6, B - 55, "ft", { form: "flach", stein: R, wand: W, tuer: T.tuerrot, sockel: .35, markise: [0], markisenstoff: T.rose });
  m.wurf(poly([721, 52.4], [722, 53.2], [722, B], [721, B]), .14);
  m.gesims(l, r, 52, R, { h: .42, vor: 0, unter: .24, wand: W });
}

function walmhaus(m, T) {
  const W = T.rose, R = T.creme, l = 728, k = 730, r = 740, D = T.schiefer;
  m.dach([[k - .15, 50], [730.6, 47], [737.4, 47], [r + .2, 50]], { grat: 0, saat: 9 }).dach([[l - .25, 50], [730.6, 47], [k - .15, 50]], { seite: "sonne", grat: .12, first: 0, saat: 5 });
  m.gaube([[732.2, 49.6], [735, 49.6], [737.8, 49.6]], { g: .95, art: "mansard" });
  m.f(W.grund, re(k, 50, r - k, B - 50)).f(W.sonne.grund, re(l, 50, k - l, B - 50));
  const a = [731.9, 735, 738.1];
  m.fenster(a.map(q => [q, 0]), { b: .95, h: 1.5, geschosse: [51.15], art: "sprossen", laeden: T.tuergruen, stein: R, wand: W });
  m.fenster([[729, 51.15, .75]], { h: 1.5, art: "sprossen", stein: R.sonne, wand: W.sonne, sonne: true, warm: [0] }).fenster([[729, 54.7, .75]], { h: 1.5, art: "sprossen", stein: R.sonne, wand: W.sonne, sonne: true });
  m.gesims(k, r, 53.55, R, { h: .24, vor: 0, unter: .14, wand: W }).gesims(l, k, 53.55, R.sonne, { h: .24, vor: .05, unter: .12, wand: W.sonne });
  m.fenster([[731.9, 54.7], [738.1, 54.7]], { b: .95, h: 1.5, art: "sprossen", stein: R, wand: W }).tuer(735, 54.3, 1.25, B - 54.3, { stein: R, wand: W, stoff: T.tuerblau, stufen: 2 });
  m.fallrohr([[739.55, 50.2, B]], W);
  m.gesims(k, r, 49.9, R, { h: .32, vor: 0, unter: .28, wand: W, schneit: false }).gesims(l, k, 49.9, R.sonne, { h: .32, vor: .1, unter: .22, wand: W.sonne, schneit: false });
}

function fachwerkhaus(m, T) {
  const W = T.putz, H = T.holz, l = 740, r = 748, x = 744;
  m.f(W.grund, poly([l, 48], [x, 44], [r, 48], [r, B], [l, B]));
  m.fachwerk(l, 51.2, r - l, 3, { staender: [0, .2, .38, .62, .8, 1], riegel: [.62], kreuze: [0, 4] });
  m.fachwerk(l, 48, r - l, 3.1, { staender: [0, .2, .38, .62, .8, 1], riegel: [.62], streben: { 0: "/", 4: "\\" } });
  m.fachwerk(742.1, 46.1, 3.8, 1.95, { staender: [0, .3, .7, 1] });
  m.fenster([[x, 0, 1.3], [742.25, 0, .85], [745.75, 0, .85]], { h: 1.35, geschosse: [48.45, 51.65], stein: H, wand: W, gewaende: .13 });
  m.fenster([[x, 46.65]], { b: .8, h: .95, stein: H, wand: W, gewaende: .13, art: "fluegel" });
  m.f(H.schatten, re(l, 51.1, r - l, .16)).f(T.rot.grund, re(l + .1, 54.2, r - l - .2, B - 54.2)).f(H.grund, re(l - .1, 54.1, r - l + .2, .26)).f(H.licht, re(l - .1, 54.1, r - l + .2, .09)).f(T.rot.schatten, re(l + .1, 54.36, r - l - .2, .22));
  m.ladenfront(l + .5, 54.55, r - l - 1, B - 54.55, "tff", { form: "flach", stein: T.rot, wand: T.rot, tuer: T.tuerrot });
  m.giebeldach(l - .3, r + .3, 48.3, x, 44, { stoff: T.ziegel, d: .5 });
}

function bogenhaus(m, T) {
  const W = T.putz, R = T.rot, l = 748, r = 758;
  m.walmdach(l - .1, r + .2, 54.5, l + .3, 756.6, 53, { walm: .8 });
  m.f(W.grund, re(l, 54.5, r - l, B - 54.5));
  m.ladenfront(l + .4, 54.95, r - l - .8, B - 54.95, "fftf", { stein: R, wand: W, markise: [0, 1], markisenstoff: T.ocker, tuer: T.tuergruen, sockel: .4 });
  m.gesims(l, r, 54.4, R, { h: .24, vor: .05, unter: .18, wand: W, schneit: false });
  m.wurf(poly([l, 54.6], [l + .9, 55.3], [l + .9, B], [l, B]), .14);
}

/** jedes Haus einzeln (sichten.mjs) */
export const teile = { giebelhaus: einzeln("hr-g", "links", giebelhaus), zwischenbau: einzeln("hr-z", "links", zwischenbau), walmhaus: einzeln("hr-w", "links", walmhaus), fachwerkhaus: einzeln("hr-f", "links", fachwerkhaus) };

export const spiegel = [["#f0e2d3", [[706, 47], [713.5, 42], [721, 47], [721, 57.6], [706, 57.6]]], ["#ecd5b2", [[721, 52], [728, 52], [728, 57.6], [721, 57.6]]], ["#a7aab6", [[728, 50], [730.6, 47], [737.4, 47], [740, 50]]], ["#eecfc3", [[728, 50], [740, 50], [740, 57.6], [728, 57.6]]], ["#dcc1b2", [[740, 48], [744, 44], [748, 48], [748, 57.6], [740, 57.6]]], ["#e9d8c8", [[748, 53], [758, 54.3], [758, 57.6], [748, 57.6]]]];
