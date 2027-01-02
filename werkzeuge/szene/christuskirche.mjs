// Christuskirche (x 536–564) in der Achse der Kaiserstraße: schlanker Tambour mit Fensterkranz und Ochsenaugen, braune Kupferkuppel,
// Laterne mit goldenem Kreuz, gerippte Ecktürmchen, steiler Querhausgiebel mit Rose und hohem Rundbogenfenster.
// Feste Punkte: Seitenteile Oberkante y 48 (x 536–541 und 559–564 frei), Kuppelmitte x 550, Laternenspitze y 27,5, Kreuz bis y 24,5.
import { maler, re, poly, bogen, kreis, ton } from "./pinsel.mjs";

const M = 550, RAD = Math.PI / 180;
/** Stelle auf einem runden Körper: Winkel w (0 = zum Betrachter), auf derselben gewölbten Linie wie die Gesimse. → [x, y, Verkürzung] */
const auf = (x, R, w, y) => [x + R * Math.sin(w * RAD), y - R * Math.cos(w * RAD) * (60 - y) * .0024, Math.cos(w * RAD)];

export default (v, licht = "rechts") => {
  const m = maler(v, licht, "christuskirche"), { T } = m, F = T.creme, S = T.creme.sonne, K = T.kupfer, W = { ...F, grund: ton(F, -.1) };      // W = Seitenteile, eine Spur zurück
  const ACHSEN = [-60, -30, 0, 30, 60], PFEILER = [-75, -45, -15, 15, 45, 75];           // Fenster, Augen und Gauben bzw. Pfeiler und Rippen übereinander

  /** feine Linien auf einem Drehkörper, die dem Profil folgen: Rippen, Blechnähte */
  const rippen = (x, profil, winkel, farbe, breite, n = m) => n.s(farbe, breite, winkel.map(w => "M" + profil.map((p, i) => { const q = []; for (let j = 0; j < p.length; j += 2) q.push(auf(x, p[j], w * m.S, p[j + 1]).slice(0, 2).join(" ")); return (i ? p.length > 2 ? "C" : "L" : "") + q.join(" "); }).join("")));
  const schlitze = (x, R, y, b, h, n = m) => n.f(T.dunkel.grund, [-45, 0, 45].map(w => auf(x, R, w, y)).map(([a, c, k]) => bogen(a - b * k / 2, c, b * k, h)));

  // ---- Laterne: Schaft und Haube in einem Profil ----
  m.rund(M, [[.8, 32.2], [.8, 29], [1, 28.7, .9, 28.15, .36, 27.95], [.2, 27.85, .14, 27.7, .1, 27.5]], K);
  schlitze(M, .8, 29.85, .5, 1.8); m.f(T.dunkel.himmel, bogen(M - .25, 29.83, .5, 1.8)).ring(M, .8, 29.1, K, { h: .28, vor: .2, unter: 0 });

  // ---- Kuppel: Rippen über den Pfeilern des Tambours, Gauben in den Fensterachsen ----
  const kuppel = [[3.95, 37.3], [4, 34.7, 2.7, 32.7, .95, 32]], R4 = [-45, -15, 15, 45];
  m.rund(M, kuppel, K, { bahnen: 9, sohle: "flach" });
  rippen(M, kuppel, R4.map(w => w - .8), K.schatten, .1); rippen(M, kuppel, R4.map(w => w + .8), K.glanz, .08);
  if (m.schnee) m.schneerund(M, kuppel, { ab: .46 });
  m.ochsenauge([-60, 0, 60].map(w => auf(M, 3.75, w, 35.3)), { r: .24, gewaende: .15, stein: K, kreuz: false });
  m.ring(M, .95, 31.85, K, { h: .3, vor: .12, unter: 0 });

  // ---- Tambour in einem Profil: Kranz der Ochsenaugen, darunter Zwillingsfenster zwischen Pfeilern ----
  m.rund(M, [[4.75, 45], [4.7, 39.5], [4.3, 39.4], [4.3, 37.1]], F, { sohle: "flach", hell: -.07 });
  m.ochsenauge(ACHSEN.map(w => auf(M, 4.3, w, 38.35)), { r: .44, gewaende: .2 }).ochsenauge(R4.map(w => auf(M, 4.3, w, 38.35)), { r: .15, gewaende: .1, kreuz: false });
  m.ring(M, 4.2, 36.95, F, { h: .36, vor: .22 });
  m.bogenfenster(ACHSEN.map(w => auf(M, 4.7, w, 40.45)).map(([x, y, k]) => [x, y, 1.54 * k]), { b: 1.54, h: 3.15, art: "zwilling", bank: false });
  const pf = PFEILER.map(w => { const [x, y, k] = auf(M, 4.76, w, 39.8), b = Math.max(.42 * k, .2); return [x - b / 2, y, b]; }), g = k => pf.map(([x, y, b]) => re(x - b * .2, y + k, b * 1.4, .15));
  m.f(F.schatten, pf.slice(1).map(([x, y, b]) => m.schlag(x, y, b, 3.8, b * .5))).f(F.licht, pf.map(([x, y, b]) => re(x, y, b, 3.8))).f(F.glanz, pf.map(([x, y, b]) => m.sonnenkante(x, y, b, 3.8, b * .3)), g(0), g(3.65));
  // die ganze Schattenseite samt Fenstern und Pfeilern etwas zurücknehmen, Grenze auf einer Tonstufe des Körpers
  const seite = (R, y0, y1) => { const [x, y] = auf(M, R, -38.57 * m.S, y0), l = M - m.S * R; return poly([l, y0], [x, y], [x, y1 + y - y0], [l, y1]); };
  m.wurf(seite(4.3, 37.31, 39.3) + seite(4.7, 39.5, 43.8), .12);
  m.ring(M, 4.75, 39.2, F, { h: .4, vor: .28 });
  m.f(F.licht, Array.from({ length: 21 }, (_, i) => { const [x, y, k] = auf(M, 4.9, i * 7.5 - 75, 39.62); return re(x - .1 * k, y, .2 * k, .22); }));        // Konsolen

  // ---- Schieferdächer der Arme ----
  const D = m.schnee ? [T.schnee.schatten, T.schnee.licht, T.schnee.grund, T.schnee.glanz] : [T.schiefer.grund, T.schiefer.sonne.grund, T.schiefer.schatten, T.schiefer.sonne.glanz];
  m.f(D[0], poly([540.9, 48.3], [543.6, 46], [546, 46], [546, 48.3])).f(D[1], poly([559.1, 48.3], [556.4, 46], [554, 46], [554, 48.3])).f(D[2], poly([540.8, 48.3], [543.6, 45.9], [543.9, 46], [541.2, 48.3])).f(D[3], poly([559.2, 48.3], [556.4, 45.9], [556.2, 46], [558.9, 48.3]));

  // ---- Sockelring, darunter der achteckige Unterbau ----
  m.ring(M, 4.75, 43.6, F, { h: .3, unter: .2 });
  m.turm(M, 5.3, 44.8, 49, F, { ecken: 8, hell: -.2 }).ring(M, 5.3, 44.6, F, { h: .36, ecken: 8 });

  m.wurf(poly([549.3, 44.9], [548.9, 44.5], [544.9, 48.2], [546, 48.2]), .13);                                                                     // Schatten des Giebels

  // ---- Ecktürmchen ----
  const tx = 543.8; m.setze(m.vorlage(n => {
    n.rund(tx, [[1, 48.6], [1, 45.3], [1.05, 44.7, .7, 44.05, .2, 43.9]], F); schlitze(tx, 1, 46.3, .38, 1.2, n);
    const haube = [[1, 45.3], [1.05, 44.7, .7, 44.05, .2, 43.9]]; rippen(tx, haube, [-52, -18], F.schatten, .08, n); rippen(tx, haube, [18, 52], F.glanz, .08, n);
    if (m.schnee) n.schneerund(tx, haube, { ab: .3 });
    n.ring(tx, 1, 45.3, F, { h: .28, vor: .18, unter: 0 }).f(F.schatten, kreis(tx, 43.68, .22)).f(F.glanz, kreis(tx + m.S * .06, 43.62, .12));
  }), [[], [2 * (M - tx)]]);

  // ---- Seitenteile: Brüstung, Kranzgesims mit Zahnschnitt, hohe Fenster, gequadertes Untergeschoss ----
  const KR = 562.9, GURT = 54.1, auge = [539.1, 542.4];                                   // KR = Kante zur besonnten Schmalseite
  m.f(W.grund, re(536, 48.1, 10, 9.5), re(554, 48.1, KR - 554, 9.5)).f(S.grund, re(KR, 48.1, 564 - KR, 9.5));
  m.quader(536, GURT + .4, 8.9, 2.5, W, { lage: .5, anteil: .6, kraft: .6, fuge: false, aus: auge.map(x => [x - .7, 54.8, 1.4, 2]) }).quader(555.5, GURT + .4, KR - 555.5, 2.5, W, { lage: .5, anteil: .6, kraft: .6, fuge: false, aus: auge.map(x => [x + 17.8, 54.8, 1.4, 2]) });
  const fugen = (a, b) => [55, 55.5, 56, 56.5].map(y => `M${a} ${y}H${b}`), fuge = ton(F, -.3);
  m.s(fuge, .07, fugen(536, KR));
  m.lisene([536.5, 537.3, 562.55], 49.2, GURT, F, { b: .46 });
  m.setze(m.vorlage(n => n.lisene(540.75, 49.2, GURT, F, { b: .46 }).bogenfenster(auge.map(x => [x, 50.4]), { b: 1.54, h: 3.1, art: "zwilling", wand: W }).bogenfenster(auge.map(x => [x, 55.1]), { b: .7, h: 1.3, wand: W, gewaende: .16 })), [[], [18.5]]);
  m.f(S.glanz, bogen(563.1, 50.5, .66, 3.1)).f(T.dunkel.sonne.grund, bogen(563.23, 50.65, .4, 2.85));
  for (const [a, b, st, wand] of [[536, KR, F, W], [KR, 564, S, S]]) m.gesims(a, b, 48.8, st, { h: .32, vor: 0, zahn: .15, wand, schneit: false }).gesims(a, b, GURT, st, { h: .28, vor: 0, unter: .15 }).f(st.licht, re(a, 56.9, b - a, .7)).f(st.glanz, re(a, 56.9, b - a, .12));
  m.f(F.licht, re(536, 48, KR - 536, .8)).s(F.schatten, .36, `M536.5 48.5H${KR}`, ".14 .2").f(F.glanz, re(536, 48, KR - 536, .2)).f(S.licht, re(KR, 48, 564 - KR, .8)).f(S.glanz, re(KR, 48, 564 - KR, .2));
  if (m.schnee) m.schneekante([[536, 546, 48], [554, 564, 48]], .26);

  // ---- Querhaus: steiler Giebel vor dem Unterbau ----
  const L = 544.9, R = 554.7, TR = 49.3, SP = 44.2;
  m.wurf(poly([L, 57.6], [L, 49.9], [L - 1, 50.9], [L - 1, 57.6]), .13);
  m.f(F.grund, poly([L, TR], [M, SP], [R + .4, TR], [R + .4, 57.6], [L, 57.6])).f(S.grund, re(R, TR, .5, 8.3));
  m.ochsenauge([[M, 47]], { r: .55 });
  // großer Rundbogen mit drei Lanzetten und Auge
  m.f(F.schatten, bogen(M - 2.25 - m.S * .2, 48.7, 4.5, 5.4)).f(F.glanz, bogen(M - 2.25, 48.6, 4.5, 5.5)).f(F.schatten, bogen(M - 2, 48.85, 4, 5.3)).f(ton(F, -.2), bogen(M - 1.85, 49, 3.7, 5.1));
  m.bogenfenster([[M - 1.14, 51, .82], [M, 50.9], [M + 1.14, 51, .82]], { b: .95, h: 3.25, gewaende: .08, bank: false }).ochsenauge([[M, 49.95]], { r: .38, gewaende: .1, kreuz: false });
  m.lisene([L + .4, L + 1.3, R - 1.3, R - .4], TR + .3, GURT, F, { b: .46 });
  m.s(fuge, .07, fugen(L, R)).gesims(L, R, GURT, F, { h: .3, vor: .1, unter: .2 }).f(F.licht, re(L, 56.9, R - L, .7)).f(F.glanz, re(L, 56.9, R - L, .12)).f(S.glanz, re(R + .05, GURT, .55, .2), re(R, 56.9, .5, .12)).f(S.licht, re(R, 57, .5, .6));
  m.bogenfenster([[M - 2.9, 55.1], [M + 2.9, 55.1]], { b: .7, h: 1.3, gewaende: .16 }).tuer(M, 54.95, 1.5, 2.65, { stein: F, wand: F, stoff: T.tuerrot, stufen: 2 });
  for (const [a, b] of [[L, L + 1.7], [R - 1.7, R + .5]]) m.gesims(a, b, TR, F, { h: .34, vor: .12, unter: .2, schneit: false });
  m.giebeldach(L - .35, 555.35, TR + .05, M, SP, { stoff: { ...F, schatten: F.licht, licht: F.glanz }, d: .6 });
  m.f(F.licht, re(M - .12, SP - .9, .24, 1), re(M - .36, SP - .72, .72, .22));
  return m.kreuz(M, 27.5, 3, { kugel: .28 }).svg();
};

/** grobe Flächen für die Spiegelung im Rhein: Farbe und Eckpunkte */
export const spiegel = [["#c9a58e", [[546, 37.2], [547.2, 33.8], [549.2, 32], [549.2, 28.8], [550.8, 28.8], [550.8, 32], [552.8, 33.8], [554, 37.2]]], ["#eadbc5", [[545.3, 37.2], [554.7, 37.2], [555.2, 48], [544.8, 48]]], ["#e7d6c0", [[536, 48], [562.9, 48], [562.9, 57.6], [536, 57.6]]], ["#f8ead6", [[562.9, 48], [564, 48], [564, 57.6], [562.9, 57.6]]], ["#f3e6d2", [[544.9, 49.3], [550, 44.3], [555.1, 49.3], [555.1, 57.6], [544.9, 57.6]]]];
