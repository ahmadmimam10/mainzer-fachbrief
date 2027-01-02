// Ferne Stadt (ganze Breite) im Morgendunst hinter der vorderen Reihe: nur Umriss, drei blasse Töne, kaum Fenster.
// Von links: Industrie und Kraftwerk an der Ingelheimer Aue, Hochhäuser am Hartenberg, Neustadt-Blöcke, hinter dem Dom nur niedrige Dächer,
// rechts die Oberstadt mit Wasserturm, die Universität auf ihrem Hügel, dahinter Weisenau und Kostheim.
// Der Himmel über y 46 bleibt bei x 586 frei (Baukran). Hinter St. Peter, Schloss, Christuskirche, St. Quintin und St. Stephan bleibt es niedrig.
import { maler, re, poly, mix, zufall } from "./pinsel.mjs";

export default v => {
  const m = maler(v, "rechts", "fern"), { T } = m, z = zufall(7), N = m.schnee ? "#eef1f5" : "#f8ebe0";      // N = Dunst
  const wand = mix(mix(T.putz.schatten, T.taube.grund, .5), N, .42), hell = mix(wand, mix(T.putz.sonne.licht, N, .5), .55), dach = mix(mix(T.schiefer.licht, T.schiefer.grund, .35), N, .3), decke = m.schnee ? mix(T.schnee.grund, N, .3) : dach;      // decke = Dächer, bei Schnee weiß
  const W = [], H = [], D = [], K = [], F = [], s = x => x < 640 ? 1 : -1, r = n => Math.round(n * 10) / 10;
  const koerper = (x, y, b, d = b * .24, u = 60) => { W.push(re(x, y, b, u - y)); H.push(s(x + b / 2) > 0 ? re(r(x + b - d), y, r(d), u - y) : re(x, y, r(d), u - y)); };
  const block = (x, y, b) => { koerper(x, y, b); D.push(re(x - .15, y - .3, b + .3, .3)); };                                       // Flachdach
  const haus = (x, y, b, h = 2.2, w = 1.2) => { koerper(x, y, b); D.push(poly([x - .2, y], [r(x + w), r(y - h)], [r(x + b - w), r(y - h)], [x + b + .2, y])); };
  const giebel = (x, y, b, h = b * .55) => { koerper(x, y, b); D.push(poly([x - .2, y], [r(x + b / 2), r(y - h)], [x + b + .2, y])); };
  const hoch = (x, y, b, lagen = 5) => { koerper(x, y, b, b * .34); D.push(re(r(x + b * .25), y - .7, r(b * .4), .7)); const l = (b * .66 - .8) / 1, x0 = s(x) > 0 ? x + .4 : x + b * .34 + .4; for (let i = 0; i < lagen; i++) F.push(`M${r(x0)} ${r(y + 1.2 + i * 1.5)}h${r(l)}`); };
  const schlot = (x, y, b = .8) => { W.push(poly([x - b * .7, 60], [x - b / 2, y], [x + b / 2, y], [x + b * .7, 60])); K.push(re(x - b / 2, y, b, .5), re(x - b / 2, y + 1.3, b, .5)); };
  const turm = (x, y, b, spitz, t = 1) => { koerper(x - b / 2, y, b, b * .34); K.push(t ? poly([x - b / 2 - .15, y], [x, spitz], [x + b / 2 + .15, y]) : `M${x - b / 2 - .1} ${y}Q${x - b * .5} ${y - 1.8} ${x} ${y - 2.2}Q${x + b * .5} ${y - 1.8} ${x + b / 2 + .1} ${y}Z`); if (!t) K.push(poly([x - .25, y - 2], [x, spitz], [x + .25, y - 2])); };
  // Häuserzeile: unregelmäßige Firste zwischen x1 und x2 um die Höhe y
  const zeile = (x1, x2, y, hub = 1.4) => { for (let x = x1; x < x2 - 2;) { const b = Math.min(r(4 + z() * 5), r(x2 - x)), yy = r(y + (z() - .5) * 2 * hub), a = z(); a < .34 ? block(x, yy - .6, b) : a < .74 ? haus(x, yy, b, r(1.6 + z()), r(.7 + z())) : giebel(x, yy, Math.min(b, 5)); x = r(x + (a < .74 ? b : Math.min(b, 5)) + (z() < .25 ? .8 : 0)); } };

  // ---- links: Kastel, Ingelheimer Aue, Hartenberg, Neustadt ----
  zeile(0, 128, 47.2, 1.5); turm(20, 42.4, 2.6, 37); hoch(84, 41, 5, 4);
  koerper(132, 45, 10, 2); koerper(143, 42.6, 6, 1.4); [[151, 43.6], [154.2, 43.6], [157.4, 43.6]].forEach(([x, y]) => koerper(x, y, 2.9, .8)); schlot(139, 31); schlot(146, 28.6, .9); schlot(163, 33.4, .7); schlot(165, 33.4, .7);
  zeile(167, 300, 47.4, 1.6); turm(214, 41.5, 2.8, 35); hoch(262, 41.6, 5, 4);
  zeile(300, 346, 48); hoch(351, 37, 5); hoch(358.5, 38.4, 5); hoch(372, 34.6, 4.6, 7); hoch(379.5, 36, 4.6, 6); koerper(387, 40.2, 15, 1.4); for (let i = 1; i < 5; i++) K.push(re(387 + i * 3, 40.2, .35, 7)); D.push(re(386.9, 39.8, 15.2, .4));
  zeile(345, 404, 48.6); zeile(404, 462, 48.2); turm(409, 43.4, 2.4, 37.8); block(454, 46.4, 7);
  zeile(484, 534, 49.6, .8); zeile(534, 598, 50, .9); block(590.5, 47.6, 6);
  // ---- Mitte und rechts ----
  zeile(598, 700, 50.6, .8); block(684, 48.2, 6); zeile(744, 786, 49.6, .9);
  zeile(820, 872, 48.8, 1.2); hoch(842, 39.6, 4.8); hoch(849.6, 41, 4.8, 4); block(856, 44.4, 10);                                 // Universität
  // Wasserturm der Oberstadt: schlanker Schaft, vorkragender Behälter, Haube
  koerper(828.6, 42, 2.8, .9); koerper(827.9, 38.6, 4.2, 1.3); K.push(re(827.7, 41.6, 4.6, .4), "M827.6 38.7Q828.2 36.2 830 35.6Q831.8 36.2 832.4 38.7Z", re(829.85, 34.4, .3, 1.4));
  zeile(872, 908, 49.4, 1.3); turm(899, 43.4, 2.6, 37.4, 0);                                            // hinter der Südbrücke frei, damit man das Fachwerk sieht
  schlot(1014, 35.4, .8); koerper(1016, 43.8, 7, 1.6); koerper(1023.6, 45.2, 3, .8); koerper(1027, 45.2, 3, .8);                       // Zementwerk Weisenau
  zeile(992, 1170, 48.9, 1.4); turm(1078, 42.6, 2.6, 37.4); hoch(1104, 42.6, 5, 3); turm(1148, 43, 2.6, 38.6, 0); zeile(1170, 1184, 50.4);

  m.f(wand, W).f(hell, H).f(decke, D).f(dach, K).s(mix(wand, dach, .5), .36, F);
  // Baumkronen im Dunst schließen die Zeile nach unten ab
  let b = "M0 60V54"; for (let x = 0; x < 1280;) { const w = r(2.6 + z() * 3.4), y = r(53.6 + z() * 1.6); b += `Q${r(x + w * .1)} ${r(y - 1.7 - z())} ${r(x + w / 2)} ${r(y - 1.5)}T${r(x + w)} ${y}`; x = r(x + w); }
  m.f(mix(m.schnee ? T.schnee.schatten : v === "winter" ? T.rinde.licht : T.busch.licht, N, m.schnee ? .4 : .52), b + "V60Z");
  return m.svg();
};
