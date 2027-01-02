// Ganz außen (x 0–300 und 990–1280), nur auf sehr breiten Bildschirmen zu sehen: links Kastel und Neustadt, rechts Kostheim mit Weinberg.
// Wenige Haustypen als Vorlagen, für Sonne rechts gezeichnet; rechts vom Dom stehen dieselben Häuser gespiegelt, damit stimmt dort auch das Licht.
// Die Wandfarbe liegt unter der Vorlage und wechselt von Haus zu Haus. Jede Vorlage beginnt bei x = 0.
import { maler, re, poly, balken, mix } from "./pinsel.mjs";

const B = 57.6;

function typen(m) {
  const { T } = m, R = T.rot, P = T.putz, t = {}, neu = (n, b, wand, z) => { let id; t[n] = { get id() { return id = id || m.vorlage(z); }, b, wand }; };      // Vorlagen entstehen erst, wenn sie gebraucht werden
  // Gründerzeit: drei Geschosse, Gesimse und Eckquader in Rotsandstein, Mansarddach mit Gauben
  neu("gruender", 11, [[0, 48.6, 11, B - 48.6]], n => {
    n.schornstein(8.2, 44.6, .8, 1.6).dach([[-.2, 48.6], [.7, 45.8], [10.3, 45.8], [11.2, 48.6]], { saat: 3 }).gaube([[2, 48.3], [4.35, 48.3], [6.65, 48.3], [9, 48.3]], { g: .9, art: "mansard" });
    n.fenster([2, 4.35, 6.65, 9].map(x => [x, 0]), { b: .85, h: 1.5, geschosse: [49.8, 52.6, 55.1], stein: R, wand: P, verdachung: [["segment"], ["platte"], [null]] });
    n.eckquader(0, 49.1, B, 1, R, { hoch: 1 }).eckquader(11, 49.1, B, -1, R, { hoch: 1 }).gesims(0, 11, 48.5, R, { h: .3, vor: .1, wand: P, schneit: false }).gesims(0, 11, 54.4, R, { h: .22, vor: 0, unter: .1, wand: P });
  });
  // Altstadt: schmaler Giebel zur Straße
  neu("giebel", 6.4, [[0, 50.6, 6.4, B - 50.6], [[0, 50.6], [3.2, 46.4], [6.4, 50.6]]], n => {
    n.fenster([[3.2, 48.6, .75]], { h: .95, stein: R, wand: P, art: "fluegel" }).fenster([[1.7, 51.3], [4.7, 51.3]], { b: .85, h: 1.45, art: "sprossen", stein: R, wand: P, laeden: T.tuergruen, gewaende: .15 });
    n.gesims(0, 6.4, 53.5, R, { h: .2, vor: 0, unter: .1, wand: P }).ladenfront(.3, 54, 5.8, B - 54, "tf", { wand: P, tuer: T.tuerrot }).giebeldach(-.3, 6.7, 50.95, 3.2, 46.4);
  });
  // Winzerhaus: breit und niedrig, Ziegeldach, daneben die Hofmauer mit Rundbogentor
  neu("winzer", 13.4, [[0, 52, 8.6, B - 52]], n => {
    n.schornstein(2, 47.9, .8, 1.6).dach([[-.3, 52], [.5, 49.2], [8.1, 49.2], [8.9, 52]], { stoff: T.ziegel, art: "ziegel", saat: 6 }).gaube([[2.6, 51.6], [6, 51.6]], { g: .9, art: "schlepp", stoff: T.ziegel });
    n.fenster([1.6, 4.35, 7.1].map(x => [x, 52.9]), { b: .75, h: 1.25, art: "sprossen", stein: R, wand: P, laeden: T.tuergruen, gewaende: .13 }).tuer(4.35, 55.1, 1, B - 55.1, { wand: P }).fenster([[1.6, 55.4], [7.1, 55.4]], { b: .75, h: 1.25, art: "fluegel", stein: R, wand: P, gewaende: .13 });
    n.f(T.bruch.grund, re(8.6, 54.2, 4.8, B - 54.2)).f(T.bruch.licht, re(8.6, 54.2, 4.9, .3)).f(T.bruch.schatten, re(8.6, 54.5, 4.8, .14)).tuer(11, 54.9, 2, B - 54.9, { wand: T.bruch, stufen: 0, oberlicht: false, stoff: T.holz }); if (n.schnee) n.schneekante([[8.6, 13.5, 54.2]]);
  });
  // Scheune: Fachwerk über Bruchstein, großes Tor
  neu("scheune", 8, [[0, 52, 8, 3.4]], n => {
    n.dach([[-.3, 52], [.5, 48.9], [7.5, 48.9], [8.3, 52]], { stoff: T.ziegel, art: "ziegel", saat: 9 }).fachwerk(0, 52, 8, 3.1, { staender: [0, .28, .72, 1], riegel: [.5], kreuze: [0, 2] }).f(T.bruch.grund, re(0, 55.1, 8, B - 55.1)).f(T.bruch.licht, re(0, 55.1, 8, .14));
    n.f(T.holz.schatten, re(2.3, 53, 3.4, B - 53)).f(T.holz.licht, re(2.5, 53.2, 1.45, 4.4), re(4.05, 53.2, 1.45, 4.4)).s(T.holz.grund, .07, "M2.95 53.2V57.6M3.45 53.2V57.6M4.55 53.2V57.6M5.05 53.2V57.6").f(T.holz.grund, balken(2.5, 57.3, 3.95, 53.5, .18), balken(5.5, 57.3, 4.05, 53.5, .18));
  });
  // Dorfkirche: Turm mit Spitzhelm, Schiff mit Schieferdach
  neu("kirche", 15, [[0, 51.5, 11, B - 51.5]], n => {
    n.dach([[-.3, 51.6], [.7, 47.4], [11, 47.4], [11, 51.6]], { saat: 2 }).f(P.schatten, re(0, 51.6, 11, .35)).bogenfenster([2, 4.9, 7.8].map(x => [x, 52.7]), { b: 1, h: 3, stein: R, wand: P }).f(R.grund, re(0, 57, 11, .6));
    n.f(P.grund, re(10.6, 45.2, 3.1, B - 45.2)).f(P.sonne.grund, re(13.7, 45.2, 1.3, B - 45.2)).eckquader(10.6, 45.6, B, 1, R, { schmal: .7, hoch: 1 }).eckquader(13.7, 45.6, B, -1, R, { schmal: .7, hoch: 1 });
    n.bogenfenster([[12.15, 46.4]], { b: .9, h: 1.9, art: "schall", stein: R, wand: P }).bogenfenster([[14.35, 46.4]], { b: .5, h: 1.9, art: "offen", stein: R.sonne, wand: P.sonne, sonne: true, gewaende: .12, bank: false }).tuer(12.15, 54.3, 1.2, B - 54.3, { wand: P }).gesims(10.6, 15, 49.6, R, { h: .24, vor: .08, unter: .12, wand: P });
    n.dach([[10.3, 45.3], [12.8, 39.6], [14, 45.3]], { first: 0, grat: .1, schneeanteil: .45, saat: 1 }).dach([[12.8, 39.6], [13.9, 45.3], [15.3, 45.3]], { seite: "sonne", art: "glatt", first: 0, grat: .1, schneeanteil: .45 }).kreuz(12.8, 39.9, 1.7, { kugel: .16, b: .16 });
  });
  neu("baum", 3, [], n => n.baum(1.5, B, { h: 4.4, b: 3.4, art: T.linde, saat: 3 }));
  return t;
}

// [Typ, Lücke davor, Wandstoff, Größe] von außen nach innen
const LINKS = [["baum", 0], ["winzer", -1.4, "ocker"], ["scheune", .3, "putz"], ["baum", -.6, , .85], ["giebel", -.8, "rose"], ["giebel", .4, "putz", 1.06], ["baum", -.7], ["kirche", -.6, "putz"], ["baum", -1, , 1.1], ["gruender", -.4, "ocker"], ["gruender", 0, "taube", 1.04], ["giebel", 0, "salbei"], ["baum", -.5, , .9],
  ["gruender", -.3, "rose", 1.05], ["winzer", .1, "putz"], ["baum", -1.6, , 1.05], ["gruender", -.6, "putz"], ["gruender", 0, "salbei", 1.06], ["giebel", 0, "ocker", .96], ["giebel", .3, "taube", 1.05], ["baum", -.6], ["gruender", -.4, "rose"], ["scheune", .4, "ocker"], ["baum", -.8, , 1.12], ["gruender", -.5, "taube", 1.06], ["gruender", 0, "ocker"], ["giebel", .1, "putz"], ["gruender", .2, "salbei", 1.03], ["giebel", 0, "rose", 1.08], ["baum", -1], ["scheune", -.3, "putz", .96], ["giebel", .4, "taube"], ["gruender", .1, "ocker", 1.05], ["baum", -.6], ["winzer", -.5, "rose"], ["gruender", .3, "putz", .97], ["giebel", 0, "salbei", 1.05], ["winzer", .8, "ocker"]];
const RECHTS = [["baum", 0, , 1.1], ["winzer", -.6, "putz"], ["giebel", .3, "ocker"], ["giebel", .3, "salbei", 1.06], ["baum", -.7], ["scheune", -.3, "putz"], ["winzer", .5, "rose", 1.04], ["baum", -.9, , 1.05], ["kirche", -.4, "putz"], ["baum", -.9, , .9], ["giebel", -.3, "putz", 1.04], ["winzer", .2, "taube"], ["baum", -1.2], ["giebel", -.6, "rose"], ["gruender", .1, "putz", .94], ["baum", -.6, , 1.1], ["scheune", -.2, "ocker", 1.05], ["winzer", .5, "salbei"], ["giebel", .4, "ocker", 1.04], ["baum", -.8, , .9], ["scheune", -.2, "putz"], ["baum", -.7, , 1.05], ["winzer", -.3, "ocker"]];

// Weinberg ganz rechts: Rebzeilen den Hang hinauf, oben ein Weinbergshäuschen (Sonne links, deshalb ein eigenes Blatt)
function weinberg(v) {
  const m = maler(v, "links", "rand-w"), { T } = m, H = T.wiese, hang = x => 57.4 - 10.8 * (1 - Math.cos(Math.min(1, Math.max(0, (x - 1170) / 96)) * Math.PI)) / 2, rebe = m.schnee || v === "winter" ? T.rinde : T.busch;
  let rand = "M1170 57.6"; for (let x = 1170; x <= 1280; x += 10) rand += `L${x} ${hang(x).toFixed(1)}`;
  m.schornstein(1256, 42.6, .5, 1).dach([[1254, 45], [1254.6, 42.9], [1256.2, 42.9], [1257.1, 45]], { art: "glatt" }).dach([[1254.6, 42.9], [1254, 45], [1252.8, 45]], { seite: "sonne", art: "glatt", first: 0 });
  m.f(T.putz.grund, re(1254, 45, 2.9, 3)).f(T.putz.sonne.grund, re(1253, 45, 1, 3.4)).f(T.tuergruen.grund, re(1255.1, 45.5, .8, 2)).f(T.tuergruen.licht, re(1255.1, 45.5, .3, 2));
  m.f(m.schnee ? T.schnee.grund : H.grund, rand + "V57.6Z").f(m.schnee ? T.schnee.licht : H.licht, rand + [1280, 1270, 1260, 1250, 1240, 1230, 1220, 1210, 1200, 1190, 1180].map(x => `L${x} ${(hang(x) + .5).toFixed(1)}`).join("") + "Z");
  // Zeilen laufen zum Hang hin zusammen, jeder Stock ein runder Tupfen
  const z = [[]];
  for (let i = 0; i < 19; i++) { const u = 1208 + i * 4.8, o = 1217.6 + i * 3.7, q = n => +n.toFixed(1), y = q(hang(o) + 1), mx = q((u + o) / 2 + .8), my = q((57.3 + y) / 2 - .5); if (57.3 - y < 1) continue; z[0].push(`M${u} 57.3Q${mx} ${my} ${o} ${y}`); }
  z.forEach(d => m.s(mix(rebe.grund, rebe.schatten, .4), .66, d, "0 .72 .2 .8", true)); m.s(rebe.licht, .26, z.flat().map(d => d.replace(/(1[12]\d\d\.?\d*) ([\d.]+)/g, (_, x, y) => `${(x - .14).toFixed(1)} ${(y - .1).toFixed(1)}`)), "0 .72 .2 .8", true);
  return m.svg();
}

/** eine Reihe Häuser von x0 an nach rechts; spiegel = Licht von links. Gibt die rechte Kante zurück */
const reihe = (m, t, liste, x0, spiegel) => { const { T } = m; let x = x0; for (const [n, luecke, stoff, g = 1] of liste) { const { id, b, wand } = t[n], l = x + luecke, dy = B * (1 - g), X = d => spiegel ? l + b * g - d * g : l + d * g, Y = y => y * g + dy;
  if (stoff) for (const w of wand) m.f(T[stoff].grund, Array.isArray(w[0]) ? poly(...w.map(([a, y]) => [X(a), Y(y)])) : re(X(w[0]), Y(w[1]), (spiegel ? -1 : 1) * w[2] * g, w[3] * g));
  m.setze(id, [[spiegel ? l + b * g : l, dy]], { spiegel, mass: g }); x = Math.round((l + b * g) * 10) / 10; } return x; };
/** kleine Häusergruppe für die Tagesansichten (sichten.mjs): liste wie oben, x0 = linke Kante. seite = wo die Sonne steht */
export const zeile = (v, liste, x0, seite = "rechts", kuerzel = "rz") => { const m = maler(v, "rechts", kuerzel); reihe(m, typen(m), liste, x0, seite === "links"); return m.svg(); };

const rand = {};
export default v => { const m = maler(v, "rechts", "rand"), t = typen(m); for (const n in t) t[n].id;      // alle Vorlagen in fester Reihenfolge anlegen
  const a = reihe(m, t, LINKS, -1, false), c = reihe(m, t, RECHTS, 990.5, true);
  if (a > 302 || c > 1192) throw new Error(`Häuserzeile zu lang: ${a} / ${c}`); rand.ende = [a, c];
  return m.svg() + weinberg(v); };

/** grobe Flächen für die Spiegelung im Rhein: Farbe und Eckpunkte */
export const spiegel = [["#e9dccb", [[0, 50], [300, 50], [300, 57.6], [0, 57.6]]], ["#e9dccb", [[990, 51], [1190, 51], [1190, 57.6], [990, 57.6]]], ["#bcd49f", [[1190, 57.6], [1280, 47], [1280, 57.6]]]];
