// Holzturm (x 760–769) und Rathaus (x 771–799), Licht von links.
// Holzturm nach den Fotos: weißer Schaft mit roten Eckquadern, unten die große Spitzbogendurchfahrt, darüber das gekuppelte Paar gotischer
// Fenster, dann vier Reihen kleiner Spitzbogenfenster, zwei dünne rote Gurte. Ecktürmchen auf roten Kragsteinen, sehr steiles Walmdach mit
// kurzem First und zwei Knäufen. Das vierte Türmchen steht wie auf den Fotos hinter dem Dach. Traufe y 37, Spitze y 27.
// Rathaus (Arne Jacobsen): gefaltete Natursteinfront, Pfeiler und tief liegende dunkle Fensterfelder im Wechsel, geschlossener Mittelblock, Oberkante y 49,5.
import { maler, re, poly, spitzbogen, kreis, weich, mix, ton, einzeln } from "./pinsel.mjs";

const BODEN = 57.6;

// Was man durch die Durchfahrt von der hinteren, um (b - w) nach links versetzten Öffnung sieht: Schnitt zweier gleicher Spitzbögen
function durchblick(x, y, b, h, w) {
  const p = [[0, .8], [0, .4], [.22, .18], [.5, 0]], m = (a, c, t) => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t];
  const teil = t => { const a = m(p[0], p[1], t), c = m(p[1], p[2], t), d = m(p[2], p[3], t), e = m(a, c, t); return [a, e, m(e, m(c, d, t), t)]; };
  let u = 0, o = 1; for (let i = 0; i < 20; i++) { const t = (u + o) / 2; if (teil(t)[2][0] * b < w / 2) u = t; else o = t; }
  const [A, B, C] = teil(u), L = q => `${x + q[0] * b} ${y + q[1] * b}`, R = q => `${x + w - q[0] * b} ${y + q[1] * b}`;
  return `M${x} ${y + h}V${y + .8 * b}C${L(A)} ${L(B)} ${L(C)}C${R(B)} ${R(A)} ${x + w} ${y + .8 * b}V${y + h}Z`;
}

function turm(m) {
  const { T } = m, F = T.putz, S = T.putz.sonne, R = T.rot, RS = T.rot.sonne, RK = { ...R, licht: mix(R.grund, R.schatten, .25), glanz: R.licht }, L = 760.6, E = 763.1, X = 768.5;      // linke Kante, vordere Ecke, rechte Kante; RK = kräftigeres Rot der Gewände

  // ---- Dach: besonnter Walm links, Langseite vorn ----
  m.dach([[763.8, 28], [E, 37], [L, 37]], { seite: "sonne", grat: .14, first: 0, saat: 5, schneeanteil: .45 });
  m.dach([[763.8, 28], [766.1, 28], [X, 37], [E, 37]], { grat: .16, saat: 11, schneeanteil: .45 });
  if (m.schnee) m.f(T.schiefer.schatten, poly([766.1, 28.15], [767.3, 32.65], [767.02, 32.5], [765.94, 28.15]));      // oben ist es zu steil für Schnee: Schattenkante bleibt Schiefer
  m.gaube([[764.85, 36.5], [766.3, 36.5]], { g: .62, stein: T.schiefer }).gaube([[765.1, 32.4]], { g: .46, stein: T.schiefer });
  m.knauf([[763.85, 28.05], [766.05, 28.05]], { h: .85, r: .19 });

  // ---- Schaft ----
  m.f(F.grund, re(E, 37, X - E, BODEN - 37)).f(S.grund, re(L, 37, E - L, BODEN - 37));
  m.f(F.schatten, re(E, 37, X - E, .5)).f(S.schatten, re(L, 37, E - L, .4));
  const q = { lang: .66, kurz: .42, hoch: .62 };
  m.eckquader(E, 37.3, BODEN, 1, R, q).eckquader(X, 37.3, BODEN, -1, R, q).eckquader(E, 37.3, BODEN, -1, RS, { ...q, schmal: .6 }).eckquader(L, 37.3, BODEN, 1, RS, { ...q, schmal: .6 });

  // ---- Fenster ----
  const reihen = [38.3, 40.8, 43.3, 46.7], klein = { b: .5, h: 1.15, form: "spitz", bank: false };
  m.bogenfenster(reihen.flatMap(y => [[764.8, y], [766.8, y]]), { ...klein, stein: RK, wand: F });
  m.bogenfenster(reihen.slice(1).map(y => [761.85, y, .36]), { ...klein, stein: RS, wand: S, sonne: true });
  m.bogenfenster([[764.96, 50.2], [766.64, 50.2]], { b: 1, h: 2.5, form: "spitz", art: "zwilling", stein: RK, wand: F, bank: false });
  m.f(T.dunkel.tief, kreis(765.8, 49.2, .13));

  // ---- Durchfahrt: man schaut schräg hinein, rechts die innere Wand mit Morgenlicht, links ein Stück der hellen Straße dahinter ----
  const [x0, y0, b, h] = [764.2, 54.25, 3.2, 3.35], g = .26;
  m.f(F.schatten, spitzbogen(x0 - .1, y0 - .1, b + g + .24, h + .1)).f(RK.licht, spitzbogen(x0 - g, y0 - g * 1.2, b + 2 * g, h + g * 1.2));
  m.f(mix(T.dunkel.grund, T.dunkel.himmel, .6), spitzbogen(x0, y0, b, h)).f(T.dunkel.grund, spitzbogen(x0, y0 + .12, b - .6, h - .12)).f(mix(T.dunkel.himmel, F.glanz, .55), durchblick(x0, y0, b, h, 1.5));

  // ---- Gurte und Traufe ----
  for (const y of [45.3, 53.2]) m.gesims(E, X, y, R, { h: .24, vor: .1, unter: .14, wand: F }).gesims(L, E, y, RS, { h: .24, vor: .1, unter: .12, wand: S });
  m.gesims(E, X, 36.85, R, { h: .24, vor: .1, unter: 0, schneit: false }).gesims(L, E, 36.85, RS, { h: .24, vor: .1, unter: 0, schneit: false });

  // ---- Ecktürmchen: einmal gezeichnet, dreimal gesetzt ----
  const x = 768, r = .95, tuermchen = m.vorlage(n => {
    n.rund(x, [[.28, 39.1], [.34, 38.5, .9, 38.3, .95, 37.3]], R, { ecken: 8 }).turm(x, r, 34.7, 37.3, F, { ecken: 8 });
    n.f(R.grund, [-1, -.414, .414, 1].map(s => re(x + s * r - (s < 0 ? 0 : .1) - (Math.abs(s) < 1 ? (s < 0 ? .05 : -.05) : 0), 34.9, .1, 2.2)));
    n.f(R.licht, [[0, .42], [-.68, .28], [.68, .28]].map(([s, b]) => spitzbogen(x + s * r - b / 2 - .06, 35.35, b + .12, 1.1))).f(T.dunkel.tief, [[0, .3], [-.68, .18], [.68, .18]].map(([s, b]) => spitzbogen(x + s * r - b / 2, 35.5, b, .85)));
    n.f(F.schatten, [[0, .36], [-.68, .2], [.68, .2]].map(([s, b]) => spitzbogen(x + s * r * .96 - b / 2, 37.42, b, .62)));
    n.ring(x, r, 37, R, { h: .28, vor: .08, unter: .1, ecken: 8 }).haube(x, r, 34.8, 3.3, { art: "kegel" }).knauf([[x, 31.6]], { h: .5, r: .15 });
  });
  m.setze(tuermchen, [[-7], [-4.9], []]);
}

function rathaus(m) {
  const { T } = m, W = T.natur, S = W.sonne, fuge = mix(W.grund, W.schatten, .5), FB = 2.5, PB = 1.1, FO = 51.3, FU = 56.8, oben = 49.95, hoch = 49.6;
  const felder = [773.6, 777.2, 783.5, 787.1, 790.7, 794.3], bronze = mix(W.tief, T.eisen.grund, .6);
  // ---- Baukörper: besonnte Schmalseite, gefaltete Front (die Oberkante steigt über jedem Fensterfeld an und fällt am Pfeiler zurück) ----
  m.f(S.grund, re(771, oben, 1.6, BODEN - oben)).f(W.grund, re(772.6, oben, 26.4, BODEN - oben));
  m.f(ton(W, -.22), felder.map(x => poly([x, oben], [x + FB, hoch], [x + FB, FO], [x, FO])));
  const pfeiler = felder.filter(x => x !== 777.2).map(x => [x + FB, x === 794.3 ? 2.2 : PB]);
  m.f(W.licht, pfeiler.map(([x, b]) => poly([x, hoch], [x + PB, oben], [x + b, oben], [x + b, BODEN], [x, BODEN])), re(772.6, oben, 1, BODEN - oben));
  m.f(W.grund, pfeiler.map(([x, b]) => re(x + .5, oben, b - .5, BODEN - oben)), re(773.1, oben, .5, BODEN - oben));
  m.f(W.glanz, [...felder.map(x => poly([x, oben], [x + FB, hoch], [x + FB, hoch + .13], [x, oben + .13])), ...pfeiler.map(([x]) => poly([x, hoch], [x + PB, oben], [x + PB, oben + .13], [x, hoch + .13]))], re(771, oben, 2.6, .13), re(797.9, oben, 1.1, .13));

  // ---- Fensterfelder: tief liegend, dunkle Brüstungsbänder aus Bronze ----
  m.f(T.glas.grund, felder.map(x => re(x, FO, FB, FU - FO)));
  m.f(mix(T.glas.grund, T.glas.himmel, .6), felder.map((x, i) => { const [a, c] = [[.4, 1.2], [1.6, 1.9], [.3, 1.9], [2, 1.3], [.9, 1.6], [.3, 1.1]][i]; return poly([x, FO + a + 1.3], [x + FB, FO + a], [x + FB, FO + a + c], [x, FO + a + c + 1.3]); }));
  const feld = m.vorlage(n => { const x = felder[0], b = [0, 1, 2, 3].map(i => FO + .95 + i * 1.4);
    n.f(bronze, b.map(y => re(x, y, FB, .45))).f(mix(bronze, W.licht, .4), b.map(y => re(x, y, FB, .08))).s(bronze, .08, [1, 2, 3, 4].map(i => `M${x + FB * i / 5} ${FO}V${FU}`));
    n.f(T.glas.tief, re(x, FO, FB, .3), m.sonnenkante(x, FO, FB, FU - FO, .24)); });
  m.setze(feld, felder.map(x => [x - felder[0]]));

  // ---- Mittelblock: geschlossene Natursteinwand, springt vor ----
  const MO = 49.5; m.f(W.schatten, re(783.5, MO + .5, .25, FU - MO));
  m.f(W.grund, re(779.7, MO, 3.8, BODEN - MO)).f(W.licht, re(779.7, MO, 1.2, BODEN - MO));
  // einzelne Platten eine Spur heller oder dunkler, genau im Fugenraster: [Spalte, Lage]
  const platte = ([i, j]) => re(780.9 + i * .85, 49.95 + j * .55, .85, .55);
  m.f(mix(W.grund, W.licht, .45), [[0, 1], [2, 0], [1, 3], [2, 5], [0, 8], [1, 10]].map(platte), re(797.4, 52.15, .8, .55), re(798.2, 54.9, .8, .55)).f(mix(W.grund, W.schatten, .25), [[1, 1], [0, 5], [2, 7], [1, 8], [2, 11]].map(platte), re(798.2, 51.05, .8, .55), re(797.4, 53.8, .8, .55));
  // Plattenfugen im Raster
  const wand = [[771, 1.6], [772.6, 1], ...pfeiler, [779.7, 3.8]], lagen = Array.from({ length: 12 }, (_, i) => 50.5 + i * .55);
  m.s(fuge, .05, wand.map(([x, b]) => lagen.map(y => `M${x} ${y}h${b}`).join("")) + [771.8, 780.9, 781.75, 782.6, 797.4, 798.2].map(x => `M${x} 49.95V56.6`).join(""));
  m.f(W.glanz, re(779.6, MO, 4, .14));

  // ---- Plateau ----
  m.f(W.schatten, re(771, 56.6, 28, .2)).f(W.licht, re(770.8, 56.8, 28.4, .8)).f(W.glanz, re(770.8, 56.8, 28.4, .15));
  if (m.schnee) { // Schnee folgt der gefalteten Oberkante
    const grat = xs => xs.flatMap(x => [[x, oben], [x + FB, hoch]]), links = [[771, oben], ...grat(felder.slice(0, 2))], rechts = [...grat(felder.slice(2)), [797.9, oben], [799, oben]];
    const decke = (p, d, u) => { const e = p.length - 1; return `M${p[0].join(" ")}L${p[0][0]} ${p[0][1] - d * .6}` + weich([[p[0][0], p[0][1] - d * .6], [p[0][0] + .3, p[0][1] - d], ...p.slice(1, e).map(([x, y]) => [x, y - d]), [p[e][0] - .2, p[e][1] - d], [p[e][0], p[e][1] - d * .6]]) + [...p].reverse().map(([x, y]) => `L${x} ${y + u}`).join("") + "Z"; };
    for (const p of [links, rechts]) m.f(T.schnee.schatten, decke(p, .1, .2)).f(T.schnee.licht, decke(p, .32, .08));
    m.schneekante([[779.6, 783.6, MO], [770.8, 799.2, 56.8]], .26); }

  // ---- drei Fahnenmasten; die Fahnen selbst wehen leise und stehen deshalb in leben.mjs ----
  const mast = m.vorlage(n => { const x = 781.6; n.f(T.stahl.grund, re(x - .11, 43.5, .22, 13.4)).f(T.stahl.glanz, n.sonnenkante(x - .11, 43.5, .22, 13.4, .08)).knauf([[x, 43.6]], { h: .15, r: .18 }); });
  m.setze(mast, MASTEN.map(x => [x - 781.6]));      // vor Eckpfeiler, Pfeiler und Mittelblock; rechts bleibt St. Stephan frei
}

/** Fahnenmasten vor dem Rathaus (x); die Fahnen hängen ab y 44 */
export const MASTEN = [773.1, 776.65, 780.2];
export default v => { const m = maler(v, "links", "holzturm"); rathaus(m); turm(m); return m.svg(); };

/** beide einzeln (sichten.mjs) */
export const teile = { holzturm: einzeln("ho-t", "links", turm), rathaus: einzeln("ho-r", "links", rathaus) };

/** grobe Flächen für die Spiegelung im Rhein: Farbe und Eckpunkte */
export const spiegel = [
  ["#a7aab6", [[763.8, 28], [766.1, 28], [768.5, 37], [760.6, 37]]], ["#c0c2ca", [[760, 34.8], [761, 31.5], [762, 34.8]]], ["#8f93a2", [[767, 34.8], [768, 31.5], [769, 34.8]]],
  ["#fcf1e3", [[760.1, 34.8], [763.1, 34.8], [763.1, 57.6], [760.6, 57.6]]], ["#ecd6c6", [[763.1, 37], [768.6, 37], [768.5, 57.6], [763.1, 57.6]]],
  ["#dad2c5", [[771, 49.8], [799, 49.8], [799, 57.6], [771, 57.6]]], ["#b4b6bd", [[773.6, 51.3], [797, 51.3], [797, 56.8], [773.6, 56.8]]], ["#f0d79b", [[772, 45.2], [780, 45.2], [780, 48.6], [772, 48.6]]],
];
