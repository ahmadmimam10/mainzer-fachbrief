// St. Quintin (x 690–706): links das Schiff mit steilem Schieferdach, rechts der leuchtend rote Turm. Sonne von links.
// Nach den Fotos: schlichter viereckiger Putzturm mit gemalten Quaderfugen und dünnen Gurten, Spitzbogenfenster mit breiten hellen
// Schallbrettern, darüber die Fensterchen der Türmerwohnung mit offenen Läden, flache geschweifte Schieferhaube mit zwei Gäubchen,
// offene rote Laterne mit Zwillingsbögen, eigene kleine Haube, lange Stange mit goldener Kugel und Hahn.
// Feste Punkte: Schallöffnung Mitte 702,5 / 41,5 (dort schwingen Glocken) · Hahn oben auf 702,5 / 27.
import { maler, re, poly, spitzbogen, kreis, mix, ton } from "./pinsel.mjs";

export default (v, licht = "links") => {
  const m = maler(v, licht, "quintin"), { T } = m, F = T.leuchtrot, S = F.sonne, D = T.schiefer;
  const BODEN = 57.6, x = 702.5, L = 699.1, K = 699.65, R = 705.9, G = 50.3;             // Turm: Rückkante, vordere Ecke, rechte Kante; G = Gurt und Traufe
  const A = 690, E = 691.5;                                                               // Schiff: linke Kante, vordere Ecke
  const bau = mix(F.grund, F.schatten, .22), fuge = mix(F.grund, F.schatten, .55);
  // Viereck in Schrägansicht: breite Front, schmaler Streif zur Sonne (Anteile wie am Turm)
  const ecke = 1 - 2 * (K - L) / (R - L), eckig = (f, s, tiefe = .16) => [[-1, 0, 0, f], [ecke, tiefe, 0, s], [1, 0]];

  // ---- Schiff: Dach, Wand, Strebepfeiler, hohe Spitzbogenfenster ----
  m.dach([[E - .15, G], [692.9, 46], [L + .3, 46], [K, G]], { grat: 0, saat: 12 });
  m.dach([[A - .25, G], [692.9, 46], [E - .15, G]], { seite: "sonne", grat: .14, first: 0, saat: 5 });
  m.gaube([[694.3, 49.5], [697.2, 49.5]], { g: .7, stein: T.creme }).gaube([[695.8, 47.95]], { g: .55, stein: T.creme });
  m.f(bau, re(E, G, K - E, BODEN - G)).f(S.schatten, re(A, G, E - A, BODEN - G)).f(S.grund, re(A, G, E - A, BODEN - G));
  const hoch = [693.55, 697.35];
  lagen(E, K, G + .9, 56.4, bau); m.quader(E, G + .5, K - E, 6, { ...F, grund: bau }, { lage: .5, laenge: 1, anteil: .2, fuge: false, aus: hoch.map(a => [a - .9, 51.5, 1.8, 4.6]) });
  m.gesims(E, K, G - .05, F, { h: .28, vor: 0, schneit: false }).gesims(A, E, G - .05, S, { h: .28, vor: .1, unter: .2, schneit: false });
  for (const a of hoch) gotisch(a, 51.9, 1.05, 3.9);
  m.bogenfenster([[690.75, 52.1]], { b: .5, h: 3.6, form: "spitz", stein: S, sonne: true, gewaende: .14 });
  m.gesims(E, K, 56.6, F, { h: .2, vor: 0, unter: .12 }).gesims(A, E, 56.6, S, { h: .2, vor: .1, unter: .1 });
  for (const [a, b] of [[695.15, .6], [E - .05, .55]]) strebe(a, b, 51.3);
  function strebe(a, b, o) { m.f(F.schatten, m.schlag(a, o + .5, b, BODEN - o - .5, .3)).f(F.grund, re(a, o + .4, b, BODEN - o - .4)).f(S.grund, m.sonnenkante(a, o + .4, b, BODEN - o - .4, .2)).f(S.glanz, poly([a - .06, o + .5], [a + b / 2, o], [a + b + .06, o + .5])); if (m.schnee) m.f(T.schnee.schatten, `M${a - .1} ${o + .58}Q${a + b / 2} ${o + .1} ${a + b + .1} ${o + .58}V${o + .46}L${a + b / 2} ${o}L${a - .1} ${o + .46}Z`).f(T.schnee.licht, `M${a - .12} ${o + .5}Q${a + b * .1} ${o + .02} ${a + b / 2} ${o - .2}Q${a + b * .9} ${o + .02} ${a + b + .12} ${o + .5}Q${a + b * .75} ${o + .24} ${a + b / 2} ${o + .2}Q${a + b * .3} ${o + .3} ${a - .12} ${o + .5}Z`); }

  // ---- Turm ----
  m.f(F.grund, re(K, 35.4, R - K, BODEN - 35.4)).f(S.grund, poly([L, 35.4], [K, 35.4], [K, G], [L + .25, 46], [L, 46]));
  const schall = [x + .1, 39.3];
  lagen(K, R - .3, 38.3, 44.3, F.grund); lagen(K, R - .3, 45.4, 50.1, F.grund); lagen(K, R - .3, 51.1, 56.4, F.grund);
  m.quader(K + .1, 35.9, R - K - .1, 20.6, F, { lage: .5, laenge: 1.05, anteil: .2, kraft: .42, fuge: false, aus: [[701.2, 38.8, 2.8, 5.4], [700, 36.3, 5.6, 1.5], [701.4, 51, 2.5, 5], [L, 44.4, 8, .6], [L, 50, 8, .6]] });
  m.f(mix(F.grund, F.schatten, .45), re(R - .3, 35.4, .3, BODEN - 35.4)).f(S.licht, re(K, 35.9, .1, BODEN - 35.9));
  m.f(F.schatten, re(K, 35.4, R - K, .5)).f(S.schatten, re(L, 35.4, K - L, .45));
  // Schallöffnung: Maßwerk im Bogen, darunter breite helle Bretter
  const [sx, sy] = schall, sb = 1.9, sh = 4.4, n = 4;
  m.f(F.schatten, spitzbogen(sx - sb / 2 - .12, sy - .1, sb + .5, sh + .1)).f(F.licht, spitzbogen(sx - sb / 2 - .22, sy - .24, sb + .44, sh + .24)).f(T.dunkel.tief, spitzbogen(sx - sb / 2, sy, sb, sh));
  masswerk(sx, sy, sb, F.grund, .16, .05); m.f(F.grund, re(sx - .08, sy + 1.5, .16, sh - 1.5));
  for (let i = 0; i < n; i++) { const y = sy + 1.62 + i * .72; m.f(T.putz.schatten, re(sx - sb / 2, y + .28, sb, .1)).f(T.putz.grund, re(sx - sb / 2, y, sb, .28)); if (m.schnee) m.f(T.schnee.glanz, re(sx - sb / 2, y, sb, .12)); }
  // Türmerwohnung mit offenen Läden
  m.fenster([[701.25, 36.55], [704.2, 36.55]], { b: .62, h: .85, art: "fluegel", stein: T.creme, wand: F, laeden: T.salbei, gewaende: .1, bank: false });
  // Schlitz und unteres Fenster
  m.f(T.dunkel.tief, re(x + .1, 46.9, .45, .75)).f(F.licht, re(x, 47.65, .65, .12));
  gotisch(x + .15, 51.5, 1.2, 4.3);
  for (const y of [44.6, G, 56.6]) m.gesims(K, R, y, F, { h: .2, vor: .06, unter: .16 });
  strebe(699.3, .65, 50.9);
  m.f(S.glanz, re(L - .05, 44.6, K - L, .2)); if (m.schnee) m.schneekante([[L - .08, K, 44.6]], .17);

  // ---- Haube, Laterne, Spitze ----
  const r = (R - L) / 2, haube = [[r + .42, 35.45], [r + .05, 35.2, r - .12, 35, r - .16, 34.5], [r - .3, 33.5, r - .95, 32.95, 1.45, 32.75]];
  m.rund(x, haube, D, { kanten: [[-1, 0, 0, D], [ecke - .035, .16, m.schnee ? 0 : .9, D], [ecke, .16, 0, D.sonne], [1, 0]] });      // mit heller Gratlinie
  if (m.schnee) m.schneerund(x, haube, { ab: .4 });
  const kante = y => x - (y > 34.5 ? r - .16 + (y - 34.5) * .25 : r - .2 - (34.5 - y) ** 2 * .42) * ecke;      // Grat der Haube: hier beginnen die Schieferlagen der Front
  if (!m.schnee) m.s(mix(D.grund, D.schatten, .85), .07, [33.3, 33.75, 34.2, 34.65, 35.05].map((y, i) => `M${kante(y) + .4 + i % 2 * .35} ${y}H${x + r - .55 - (34.9 - Math.min(y, 34.9)) ** 2 * .45}`), ".6 .25 .35 .5 .8 .3");
  m.f(D.tief, re(x - r - .42, 35.4, 2 * r + .84, .16));
  m.gaube([[700.9, 34.55], [704.3, 34.55]], { g: .6, stein: T.rot });
  const q = 1.3, lat = eckig(F, S, .2);
  m.rund(x, [[q + .2, 32.8], [q + .2, 32.45]], F, { kanten: lat });
  m.rund(x, [[q, 32.5], [q, 30.3]], F, { kanten: lat });
  const k = x - q * ecke, mitte = (k + x + q) / 2, ob = .74;
  m.f(T.dunkel.tief, [-1, 1].map(s => `M${mitte + s * .53 - ob / 2} 32.4V31.35A${ob / 2} ${ob / 2} 0 0 1 ${mitte + s * .53 + ob / 2} 31.35V32.4Z`));
  m.f(T.dunkel.grund, [-1, 1].map(s => re(mitte + s * .53 + .07, 31.35, ob / 2 - .07, 1.05)));
  for (const s of [-1, 1]) { const a = mitte + s * .53; m.f(T.eisen.licht, `M${a - .24} 31.98Q${a - .15} 31.85 ${a - .14} 31.6Q${a - .12} 31.36 ${a} 31.36Q${a + .12} 31.36 ${a + .14} 31.6Q${a + .15} 31.85 ${a + .24} 31.98Z`).f(T.eisen.schatten, re(a - .03, 31, .06, .36), kreis(a, 32.02, .06)); }      // die kleinen Glocken der Laterne
  m.rund(x, [[q + .3, 30.5], [q + .3, 30.2]], F, { kanten: lat, hell: .3 });
  const klein = [[q + .32, 30.25], [q + .1, 30.05, q, 29.9, q - .05, 29.7], [q - .15, 29.2, .7, 28.95, .1, 28.75]];
  m.rund(x, klein, D, { kanten: eckig(D, D.sonne) }); if (m.schnee) m.schneerund(x, klein, { ab: .4 });
  m.f(T.eisen.schatten, poly([x - .12, 28.9], [x - .04, 27.6], [x + .04, 27.6], [x + .12, 28.9]));
  m.f(T.gold.grund, kreis(x, 28.25, .22)).f(T.gold.glanz, kreis(x - .07, 28.18, .08));
  // Der Wetterhahn sitzt auf 702,5 / 27,75 und steht in leben.mjs (HAHN): Am Tag des Fundstücks „Wetterhahn“ macht er dem großen Platz
  return m.svg();

  /** gemalte Quaderfugen: waagerechte Lagen als ruhige, unterbrochene Linien */
  function lagen(a, b, o, u, grund) { const d = ["", ""]; for (let y = o, i = 0; y < u; y += .62, i++) d[i % 2] += `M${a + .15 + i * .7 % 1.3} ${y}H${b - .1}`; d.forEach((q, i) => m.s(mix(grund, F.schatten, .42), .06, q, i ? "1.1 .12 .9 .7" : ".8 .12 1.2 .12 1 1.3")); }
  /** Maßwerk im Spitzbogen: zwei kleine Spitzbögen und ein Rund darüber */
  function masswerk(a, y, b, farbe, w, bein = .22) { const t = y + b * .86, q = b / 4 - w * .25, bo = s => `M${a + s * q - q} ${t + b * bein}C${a + s * q - q} ${t} ${a + s * q - q * .5} ${t - b * .14} ${a + s * q} ${t - b * .22}C${a + s * q + q * .5} ${t - b * .14} ${a + s * q + q} ${t} ${a + s * q + q} ${t + b * bein}`; m.s(farbe, w, [bo(-1), bo(1), kreis(a, y + b * .42, b * .17)]); }
  /** hohes Kirchenfenster mit Mittelpfosten und Maßwerk */
  function gotisch(a, y, b, h) { m.bogenfenster([[a, y, b]], { b: b * .69, h, art: "ohne", form: "spitz", stein: F, gewaende: .15, bank: false }); m.f(T.dunkel.himmel, poly([a - b / 2, y + h], [a - b / 2, y + h * .5], [a + b / 2, y + h * .36], [a + b / 2, y + h])).f(T.dunkel.tief, re(a - b / 2, y + b * .8, .12, h - b * .8)).f(F.glanz, re(a - b / 2 - .25, y + h, b + .5, .15)); masswerk(a, y, b, T.dunkel.sprosse, .09); m.s(T.dunkel.sprosse, .09, `M${a} ${y + b}V${y + h}`).s(mix(T.dunkel.sprosse, T.dunkel.himmel, .5), .05, [.46, .64, .82].map(t => `M${a - b / 2} ${y + h * t}h${b}`)); if (m.schnee) m.schneekante([[a - b / 2 - .22, a + b / 2 + .22, y + h]], .14); }
};

/** Wetterhahn, schaut zur Sonne; (a, b) = Bauch unten, Kamm auf b - .75 */
function hahn(m, a, b) { const { T } = m;
    const p = (X, Y) => `${a + X} ${b + Y}`;
    m.f(T.gold.grund, `M${p(-.66, -.47)}L${p(-.5, -.56)}Q${p(-.47, -.68)} ${p(-.34, -.66)}Q${p(-.24, -.62)} ${p(-.22, -.5)}Q${p(-.16, -.34)} ${p(.06, -.34)}Q${p(.14, -.66)} ${p(.42, -.74)}Q${p(.62, -.78)} ${p(.72, -.62)}Q${p(.58, -.66)} ${p(.5, -.58)}Q${p(.68, -.58)} ${p(.74, -.4)}Q${p(.58, -.46)} ${p(.48, -.38)}Q${p(.6, -.34)} ${p(.6, -.18)}Q${p(.5, -.26)} ${p(.38, -.2)}Q${p(.26, .02)} ${p(-.02, .02)}Q${p(-.34, 0)} ${p(-.42, -.26)}L${p(-.46, -.43)}Z`);
    m.f(T.leuchtrot.schatten, `M${p(-.5, -.58)}L${p(-.5, -.7)}L${p(-.42, -.64)}L${p(-.38, -.75)}L${p(-.32, -.65)}L${p(-.24, -.7)}L${p(-.25, -.58)}Q${p(-.38, -.68)} ${p(-.5, -.58)}Z`, `M${p(-.5, -.44)}Q${p(-.52, -.32)} ${p(-.45, -.3)}L${p(-.42, -.42)}Z`);
    m.f(T.gold.licht, `M${p(-.4, -.44)}Q${p(-.36, -.16)} ${p(-.06, -.1)}Q${p(-.28, -.22)} ${p(-.28, -.48)}Z`);
}
/** der kleine ruhende Wetterhahn für leben.mjs */
export const HAHN = () => { const m = maler("sommer", "links", "quintin-hahn"); hahn(m, 702.5, 27.75); return m.svg(); };

/** grobe Flächen für die Spiegelung im Rhein */
export const spiegel = [["#a7aab6", [[690, 50.3], [692.9, 46], [699.1, 46], [699.1, 50.3]]], ["#e6a593", [[690, 50.3], [699.1, 50.3], [699.1, 57.6], [690, 57.6]]], ["#e9a18e", [[699.1, 35.4], [705.9, 35.4], [705.9, 57.6], [699.1, 57.6]]], ["#a7aab6", [[698.8, 35.5], [700.4, 32.8], [704.6, 32.8], [706.2, 35.5]]], ["#e29480", [[701.2, 32.8], [701.2, 30], [703.8, 30], [703.8, 32.8]]]];
