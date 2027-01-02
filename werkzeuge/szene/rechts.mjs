// Rechter Rand der Stadt (x 868–990): Eisenturm, vier Altstadthäuser, Südbrücke mit Regionalzug. Sonne steht links.
// Eisenturm nach den Fotos: weiß, rote Eckquader, kleine rot gerahmte Fenster in zwei Achsen, ein Gesims, steiles Walmdach mit zwei Knäufen und
// rot-weiß gewinkeltem Lukenladen, links und rechts angelehnte Flügel mit steilen Dächern, rote Konsolen über dem breiten Tor.
// Südbrücke, wie sie heute steht: gerade K-Fachwerkträger (keine Bögen), davor auf der Mainzer Seite die beiden runden Zinnentürme aus rotem Sandstein.
import { maler, re, poly, bogen, kreis, mix, ton, einzeln } from "./pinsel.mjs";

const B = 57.6;

function eisenturm(m) {
  const { T } = m, W = T.putz, S = W.sonne, kraeftig = t => ({ glanz: t.licht, licht: mix(t.grund, t.licht, .2), grund: mix(t.grund, t.schatten, .35), schatten: mix(t.schatten, t.tief, .2), tief: t.tief });
  const R = kraeftig(T.rot), RS = kraeftig(T.rot.sonne);                                // die Steine sind frisch gestrichen: eine Spur kräftiger als am Schloss
  const L = 870.1, K = 871.7, E = 877.2, TR = 38.5;                                      // Sonnenkante, vordere Ecke, rechte Kante, Traufe
  const fl = [[868, 869, 871.8], [877.2, 877.2, 880]], FT = 51.3;                         // Flügel: Sonnenkante, Ecke, rechte Kante; Traufe
  // Dach des Turms
  m.dach([[871.5, TR], [873.2, 34.7], [875.5, 34.7], [877.5, TR]], { grat: .14, first: .14, saat: 4, schneeanteil: .55 });
  m.dach([[873.2, 34.7], [871.5, TR], [869.9, TR]], { seite: "sonne", grat: .1, first: 0, saat: 6, schneeanteil: .55 });
  m.f(m.schnee ? T.schnee.glanz : T.schiefer.sonne.glanz, poly([873.1, 34.7], [873.28, 34.7], [871.62, TR], [871.42, TR]));
  m.knauf([[873.3, 34.8], [875.4, 34.8]], { h: .62, r: .14 });
  // Lukenerker mit rot-weiß gewinkeltem Laden
  m.f(T.schiefer.tief, poly([875, 38.3], [875, 36.1], [875.9, 38.3])).f(R.schatten, re(873.95, 35.9, 1.1, 2.4)).f(W.glanz, re(874.12, 36.15, .76, 2));
  m.s(R.schatten, .17, [0, 1, 2, 3].map(i => `M874.12 ${36.72 + i * .48}L874.5 ${36.4 + i * .48}L874.88 ${36.72 + i * .48}`));
  m.giebeldach(873.75, 875.25, 36.15, 874.5, 35.25, { d: .24 });
  // Mauern
  m.f(W.grund, re(K, TR, E - K, B - TR)).f(S.grund, re(L, TR, K - L, FT - TR));
  m.quader(K + .8, 39.3, E - K - 1.6, 14.4, W, { lage: .5, laenge: 1, anteil: .2, fuge: false, kraft: .3 });
  m.f(W.schatten, re(K, TR, E - K, .36)).f(S.schatten, re(L, TR, K - L, .3));
  m.eckquader(K, TR + .3, B, 1, R, { lang: .75, kurz: .46, hoch: .62 }).eckquader(E, TR + .3, B, -1, R, { lang: .7, kurz: .42, hoch: .62 }).eckquader(K, TR + .3, FT, -1, RS, { lang: .42, kurz: .24, hoch: .62 }).eckquader(L, TR + .3, FT, 1, RS, { lang: .3, kurz: .18, hoch: .62 });
  m.gesims(K, E, 45.8, R, { h: .2, vor: .08, unter: .12, wand: W }).gesims(L, K, 45.8, RS, { h: .2, vor: .05, unter: .1, wand: S });
  // Fenster: schmale Reihe rechts, links wechseln schmale und große
  const f = { stein: R, wand: W, art: "ohne", gewaende: .16 };
  m.fenster([[873.3, 39.9], [873.3, 42.3], [875.75, 40.8], [875.75, 43.1], [875.75, 47.9], [873.2, 51.5]], { ...f, b: .5, h: 1.05 });
  m.fenster([[873.5, 44.7], [873.5, 47.5]], { ...f, b: .84, h: 1.25, art: "kreuz", gewaende: .26 }).fenster([[875.6, 51.2]], { ...f, b: .8, h: 1.5, art: "kreuz" });
  // Flügel: Dächer lehnen sich an den Turm
  m.wurf(poly([K + .1, 51.5], [K + .55, 52], [K + .55, B], [K + .1, B]), .1);
  m.dach([[869, FT], [870, 47.2], [871, 47.2], [872, FT]], { grat: .12, first: .12, saat: 8, schneeanteil: .6 }).dach([[870, 47.2], [869, FT], [867.8, FT]], { seite: "sonne", grat: .08, first: 0, saat: 9, schneeanteil: .6 });
  m.dach([[877.2, 47.2], [877.7, 47.2], [880.25, FT], [877.2, FT]], { grat: .12, first: .12, saat: 5, schneeanteil: .6 });
  m.gaube([[870.5, 50.3], [878.2, 50.3]], { g: .5, stein: W });
  for (const [a, k, e] of fl) { m.f(W.grund, re(k, FT, e - k, B - FT)).f(W.schatten, re(k, FT, e - k, .3)); if (k > a) m.f(S.grund, re(a, FT, k - a, B - FT)).f(S.schatten, re(a, FT, k - a, .24)).eckquader(k, FT + .2, B, -1, RS, { lang: .4, kurz: .24, hoch: .6 }); }
  m.eckquader(869, FT + .2, B, 1, R, { lang: .62, kurz: .38, hoch: .6 }).eckquader(880, FT + .2, B, -1, R, { lang: .62, kurz: .38, hoch: .6 });
  m.f(W.schatten, re(871.62, FT + .2, .1, B - FT - .2), re(877.2, FT, .22, B - FT));
  m.fenster([[870.7, 52], [878.5, 52]], { ...f, b: .6, h: .95, art: "fluegel" });
  // Konsolen und Tor
  m.setze(m.vorlage(n => n.f(W.schatten, re(.24, 0, .2, .7)).f(R.licht, re(-.28, 0, .56, .2), re(-.2, .2, .4, .22)).f(R.grund, poly([-.14, .42], [.14, .42], [.1, .72], [-.1, .72])).f(R.glanz, re(-.28, 0, .56, .07))), [[870.7, 53.7], [872.6, 53.5], [874.45, 53.2], [876.3, 53.5], [878.5, 53.7]]);
  m.f(W.schatten, bogen(872.72, 54.1, 3.7, 3.5)).f(R.licht, bogen(872.6, 54.05, 3.7, 3.55)).f(R.grund, bogen(872.82, 54.27, 3.26, 3.33)).f(R.schatten, bogen(872.98, 54.43, 2.94, 3.17));
  m.f(T.dunkel.tief, bogen(873.1, 54.55, 2.7, 3.05)).f(T.dunkel.grund, `M874.9 54.63A1.35 1.35 0 0 1 875.8 55.9V${B}H875V55.9Z`).f(mix(W.grund, T.dunkel.himmel, .35), bogen(873.5, 55.5, 1.5, 2.1)).f(W.licht, bogen(873.5, 55.5, 1.36, 2.1));
  m.f(R.glanz, m.zurSonne(874.45, `M874.45 54.05A1.85 1.85 0 0 1 876.3 55.9V${B}H876.16V55.9A1.71 1.71 0 0 0 874.45 54.19Z`));
}

function haeuser(m) {
  const { T } = m, R = T.rot, geb = (W, x1, x2, t, xs, ys) => m.f(W.grund, poly([x1, t], [xs, ys], [x2, t], [x2, B], [x1, B]));
  // 1 Giebelhaus in Salbei
  geb(T.salbei, 880.8, 886.6, 50.3, 883.7, 46);
  m.fenster([[883.7, 48.2, .8]], { h: 1, stein: T.creme, wand: T.salbei, art: "fluegel" }).fenster([[882.3, 50.9], [885.1, 50.9]], { b: .85, h: 1.5, stein: T.creme, wand: T.salbei, art: "sprossen" });
  m.gesims(880.8, 886.6, 53.1, T.creme, { h: .24, vor: .05, unter: .1, wand: T.salbei }).ladenfront(881, 53.7, 5.4, B - 53.7, "tf", { stein: T.creme, wand: T.salbei, tuer: T.tuerblau });
  m.giebeldach(880.5, 886.9, 50.65, 883.7, 46);
  // 2 breites Haus mit Ziegeldach und grünen Läden
  m.schornstein(891.3, 45.9, .8, 1.6).walmdach(886.4, 894.2, 50.6, 888.2, 892.4, 47.2, { stoff: T.ziegel, art: "ziegel", walm: .9 }).gaube([[888.9, 50.2], [891.7, 50.2]], { g: .9, art: "schlepp", stoff: T.ziegel });
  m.f(T.ocker.grund, re(886.7, 50.6, 7.2, B - 50.6)).f(T.ocker.schatten, re(886.7, 50.6, 7.2, .4));
  m.fenster([[888.1, 51.5], [890.3, 51.5], [892.5, 51.5]], { b: .76, h: 1.35, art: "sprossen", stein: R, wand: T.ocker, laeden: T.tuergruen, gewaende: .14 });
  m.ladenfront(886.9, 54, 6.8, B - 54, "ftf", { wand: T.ocker, tuer: T.tuerrot, form: "flach", markise: [0] });
  // 3 schmaler Fachwerkgiebel
  geb(T.putz, 894.1, 898.9, 50.3, 896.5, 46.3);
  m.fachwerk(894.1, 50.3, 4.8, 3.3, { staender: [0, .5, 1], riegel: [.62], kreuze: [0, 1], w: .24 }).fachwerk(895.3, 48.4, 2.4, 1.9, { staender: [0, 1], w: .22 });
  m.fenster([[895.35, 50.7], [897.65, 50.7]], { b: .8, h: 1.2, stein: T.holz, wand: T.putz, gewaende: .13 }).fenster([[896.5, 48.9]], { b: .76, h: .9, stein: T.holz, wand: T.putz, gewaende: .13, art: "fluegel" });
  m.f(R.grund, re(894.1, 53.6, 4.8, B - 53.6)).ladenfront(894.3, 53.9, 4.4, B - 53.9, "ft", { wand: R, tuer: T.tuergruen }).giebeldach(893.8, 899.2, 50.65, 896.5, 46.3);
  // 4 niedriges Haus mit Mansarddach
  m.dach([[899, 51.4], [899.7, 48.6], [904.3, 48.6], [905, 51.4]], { saat: 3 }).gaube([[900.5, 51.1], [902, 51.1], [903.5, 51.1]], { g: .86, art: "mansard" });
  m.f(T.rose.grund, re(899.2, 51.4, 5.6, B - 51.4)).gesims(899.2, 904.8, 51.3, R, { h: .26, vor: .1, unter: .2, wand: T.rose, schneit: false }).eckquader(904.8, 51.8, B, -1, R, { lang: .7, kurz: .44 });
  m.fenster([[900.4, 52.4], [902, 52.4], [903.6, 52.4]], { b: .76, h: 1.35, art: "sprossen", wand: T.rose, gewaende: .14 }).tuer(902, 54.9, 1.05, B - 54.9, { wand: T.rose, stufen: 1, stoff: T.tuergruen }).fenster([[900.4, 55.1], [903.6, 55.1]], { b: .76, h: 1.35, art: "sprossen", wand: T.rose, gewaende: .14 });
}

function bruecke(m) {
  const { T } = m, R = T.rot, ST = T.stahl, O = 48, U = 51.7, W = 25, X0 = 912, FELD = W / 10;                 // Ober- und Untergurt, Öffnungsweite
  // K-Fachwerk eines Felds: von jedem Ständer laufen zwei Streben aus seiner Mitte zu den Gurten des nächsten, zur Brückenmitte hin gespiegelt
  const stab = (x0, oben, unten) => { const y = (oben + unten) / 2; let p = "", k = ""; for (let i = 0; i <= 10; i++) { const x = x0 + i * FELD; p += `M${x} ${oben}V${unten}`; if (i < 10) { const [a, b] = i < 5 ? [x + FELD, x] : [x, x + FELD]; k += `M${b} ${oben}L${a} ${y}L${b} ${unten}`; } } return [p, k]; };
  // hinterer Zinnenturm und hinterer Träger, blass
  turm(m, 911, 1.85, 42.9, 1);
  const hinten = mix(ST.licht, T.putz.grund, .35), h = m.vorlage(n => { const [p] = stab(0, O - .35, U - .3); n.s(hinten, .13, p).f(hinten, re(0, O - .45, W, .2)); });
  m.setze(h, [0, 1, 2].map(i => [X0 + .7 + i * W]));
  // Zug zwischen den Trägern
  const rot = mix(T.leuchtrot.schatten, T.tuerrot.grund, .1), rh = T.leuchtrot.grund, zx = 916.5, l = 6.3, y = 49.45, zh = 1.95;
  const wagen = i => zx + i * (l + .16), nase = `M${zx} ${y + zh}V${y + 1.1}Q${zx + .1} ${y} ${zx + 1.1} ${y}H${zx + l}V${y + zh}Z`, heck = `M${wagen(2)} ${y + zh}V${y}H${wagen(2) + l - 1.1}Q${wagen(2) + l - .1} ${y} ${wagen(2) + l} ${y + 1.1}V${y + zh}Z`;
  m.f(T.eisen.grund, re(zx + .4, y + zh - .1, 3 * l - .5, .3)).f(T.eisen.licht, re(zx + 1, y - .14, l - 1.4, .2), re(wagen(1) + .4, y - .14, l - .8, .2), re(wagen(2) + .4, y - .14, l - 1.4, .2));
  m.f(rot, nase, re(wagen(1), y, l, zh), heck).f(rh, `M${zx + .3} ${y + .4}Q${zx + .55} ${y} ${zx + 1.1} ${y}H${zx + l}v.16H${zx + .5}Z`, re(wagen(1), y, l, .16), re(wagen(2), y, l - 1.1, .16)).f(T.putz.licht, re(zx, y + 1.42, 3 * l + .32, .13));
  m.f(T.glas.grund, re(zx + 1.5, y + .42, l - 1.8, .72), re(wagen(1) + .3, y + .42, l - .6, .72), re(wagen(2) + .3, y + .42, l - 1.8, .72)).f(T.glas.sonne.himmel, `M${zx + .2} ${y + 1}Q${zx + .35} ${y + .42} ${zx + .9} ${y + .42}V${y + 1}Z`);
  m.f(T.glas.himmel, [0, 1, 2].flatMap(i => [1.8, 3.1, 4.3].map(d => poly([wagen(i) + d, y + 1.14], [wagen(i) + d, y + .8], [wagen(i) + d + .7, y + .42], [wagen(i) + d + .7, y + 1.14]))));
  m.f(rh, [0, 1, 2].flatMap(i => [2.6, 5].map(d => re(wagen(i) + d - (i === 2 ? 1 : 0), y + .3, .62, 1.12)))).f(T.glas.grund, [0, 1, 2].flatMap(i => [2.6, 5].map(d => re(wagen(i) + d + .12 - (i === 2 ? 1 : 0), y + .46, .38, .66))));
  // vordere Träger
  const vorn = m.vorlage(n => { const [p, k] = stab(0, O, U); n.s(ST.schatten, .15, k).s(ST.grund, .22, p).f(ST.licht, re(0, O - .15, W, .3)).f(ST.glanz, re(0, O - .15, W, .1)).f(ST.grund, re(0, U - .1, W, .5)).f(ST.licht, re(0, U - .1, W, .14)).f(ST.schatten, re(0, U + .4, W, .14)).f(ST.grund, poly([0, O - .15], [.3, O - .15], [.3, U], [0, U]), re(W - .3, O - .15, .3, U - O)); if (n.schnee) n.schneekante([[0, W, O - .15]], .16); });
  m.setze(vorn, [0, 1, 2].map(i => [X0 + i * W]));
  // Pfeiler aus Sandstein, nach unten breiter, mit Kopfplatte
  const pfeiler = m.vorlage(n => { n.f(R.grund, poly([-1.1, 52.5], [1.1, 52.5], [1.5, B], [-1.5, B])).f(R.sonne.grund, poly([-1.1, 52.5], [-.45, 52.5], [-.7, B], [-1.5, B])).f(R.schatten, re(-1.1, 52.5, 2.2, .3)).s(mix(R.grund, R.schatten, .6), .07, "M-.5 53.7H1.1M-.5 54.7H1.2M-.6 55.7H1.3M-.6 56.7H1.4").f(R.licht, re(-1.35, 52.15, 2.7, .42)).f(R.glanz, re(-1.35, 52.15, 2.7, .14)); if (n.schnee) n.schneekante([[-1.35, 1.35, 52.15]], .16); });
  m.setze(pfeiler, [[X0 + W], [X0 + 2 * W]]);
  // Widerlager am anderen Ufer
  m.f(R.grund, re(986.4, 51.9, 4.2, B - 51.9)).f(R.sonne.grund, re(985.8, 51.9, .9, B - 51.9)).quader(986.9, 52.6, 3.7, 4.6, R, { lage: .7, laenge: 1.4, fuge: false }).gesims(985.8, 990.6, 51.7, R, { h: .34, vor: .12 }).gitter(987, 990.5, 50.9, .8);
  // Rampe und vorderer Zinnenturm
  m.f(R.schatten, re(904.8, 52.2, 2, B - 52.2)).gesims(904.8, 906.4, 52, R, { h: .3, vor: 0 });
  turm(m, 907.6, 2.15, 41.9, 0);
}
// Brückenturm: runder Turm aus rotem Sandstein mit auskragendem Zinnenkranz, daran ein niedrigerer runder Treppenturm. x = Mitte, r = Halbmesser, y = Oberkante der Zinnen
function turm(m, x, r, y, fern) {
  const { T } = m, blass = s => Object.fromEntries(Object.entries(s).map(([k, c]) => [k, typeof c === "string" ? mix(c, T.putz.grund, .34) : c && typeof c === "object" ? blass(c) : c])), R = fern ? blass(T.rot) : T.rot;
  const einer = (x, r, y, breit) => { const q = r + .3;
    m.turm(x, r, y + 1.9, B, R).rund(x, [[r, y + 2.1], [q, y + 1.5], [q, y + .75]], R, { sohle: "flach" });
    const w = breit ? [-72, -46, -16, 16, 46, 72] : [-64, -20, 20, 64];
    w.forEach((g, i) => { const s = Math.sin(g * Math.PI / 180), c = Math.cos(g * Math.PI / 180), b = (breit ? .74 : .5) * Math.max(.5, c), X = x + q * s * .93 - b / 2; m.f(g < -20 ? R.glanz : g < 30 ? R.licht : R.grund, re(X, y, b, .85)).f(g < 30 ? R.glanz : R.licht, re(X, y, b, .14)); });
    const n = Math.round(r * 4.4); m.f(R.schatten, Array.from({ length: n }, (_, i) => { const g = (-78 + 156 * i / (n - 1)) * Math.PI / 180, b = .32 * Math.max(.4, Math.cos(g)); return bogen(x + (r + .16) * Math.sin(g) - b / 2, y + 1.62, b, .42); }));
    if (m.schnee) m.schneekante(w.filter((_, i) => i % 2 === (breit ? 0 : 1)).map(g => { const X = x + q * Math.sin(g * Math.PI / 180) * .93; return [X - .36, X + .36, y]; }), .2); };
  einer(x, r, y, true);
  if (!fern) { m.ring(x, r, y + 8.6, R, { h: .32, vor: .12 }); m.quader(x - r * .35, y + 2.9, r * .78, 5.2, R, { lage: .5, laenge: .95, anteil: .26, fuge: false }).quader(x - r * .35, y + 9.4, r * .78, 4.6, R, { lage: .5, laenge: .95, anteil: .26, fuge: false });
    m.bogenfenster([[x - .25, y + 3.3]], { b: .74, h: 2.3, stein: R, art: "einfach", gewaende: .2 }).bogenfenster([[x - .25, y + 10.1]], { b: .74, h: 2.1, stein: R, art: "einfach", gewaende: .2 }); }
  einer(x + r + .55, r * .52, y + 2.5, false);
  if (!fern) m.f(T.dunkel.grund, [0, 1, 2].map(i => re(x + r + .36, y + 6 + i * 3, .26, .95)));
}

export default v => { const m = maler(v, "links", "rechts"); bruecke(m); haeuser(m); eisenturm(m); return m.svg(); };

/** einzeln (sichten.mjs) */
export const teile = { eisenturm: einzeln("re-e", "links", eisenturm), altstadthaeuser: einzeln("re-h", "links", haeuser), suedbruecke: einzeln("re-b", "links", bruecke) };

/** grobe Flächen für die Spiegelung im Rhein: Farbe und Eckpunkte */
export const spiegel = [["#f4e8d9", [[868, 51.3], [870.2, 51.3], [870.2, 38.5], [877.2, 38.5], [877.2, 51.3], [880, 51.3], [880, 57.6], [868, 57.6]]], ["#a7aab6", [[870, 38.5], [873.2, 34.7], [875.5, 34.7], [877.4, 38.5]]], ["#dae0cd", [[880.8, 50.3], [883.7, 46], [886.6, 50.3], [886.6, 57.6], [880.8, 57.6]]], ["#f0d9b6", [[886.7, 48], [893.9, 48], [893.9, 57.6], [886.7, 57.6]]], ["#f0d1c5", [[894.1, 49], [904.8, 49], [904.8, 57.6], [894.1, 57.6]]], ["#dea591", [[905.4, 41.9], [909.8, 41.9], [909.8, 44.4], [913, 44.4], [913, 57.6], [905.4, 57.6]]], ["#bfc8c6", [[912, 48], [987, 48], [987, 52.3], [912, 52.3]]]];
