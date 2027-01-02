// Die Bonifaziustürme im Stadtbild des Intros (daher der Name „Boniblatt“): zwei Bürotürme am Hauptbahnhof, von der
// Rheinseite aus rechts neben dem Dom. Gezeichnet in Logo-Einheiten des Stadtbands (Breite 1280, Höhe 60, Horizont unten).
// Am 20. OG von Turm A (vier Etagen unter der obersten) hängt immer der Balkon. Darauf steht je Aufruf
//   raucher  zwei Kollegen: Sie ziehen abwechselnd an der Zigarette, die Glut leuchtet auf, sie blasen den Rauch aus
//   kaffee   drei Kolleginnen in der Kaffeepause: Sie nippen reihum, erzählen mit der freien Hand, nicken und lachen
// (gezielt mit ?boni=raucher bzw. ?boni=kaffee, ?boni=aus = leerer Balkon). Weitere Szenen kommen als Fundstück des Tages:
//   putzer   Fensterputzer in seiner Gondel: putzt an Turm B Geschoss um Geschoss herunter
//   flieger  ein Papierflieger aus einem Amtsschreiben, geworfen aus dem 20. OG
// Immer dabei: Bürolichter, die nach und nach an- und ausgehen, rote Flugwarnleuchten; im Advent ein Lichterbaum aus Fenstern.

import { maler, re, poly, mix, streu } from "./szene/pinsel.mjs";
import { am, figur, kopfbild, hand, pfad, misch, imSchatten } from "./funde/hilfen.mjs";

const f = n => +n.toFixed(2);
const zufall = seed => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const rechteck = (x, y, w, h) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
const SOCKEL = 57.5;                               // Oberkante Erdgeschoss; darunter verdecken die Häuser der Stadt die Türme
const KRONE = 1.5;                                 // geschlossenes Band unter der Dachkante

// Ein Turm: nur Maße und Fensterzellen (daran hängen Lichter und Fundstücke), gezeichnet wird in fassade().
// kern = geschlossener Streifen in der Mitte der Vorderseite.
function turm({ x, w, s, oben, geschosse, spalten, kern = 0, technik, r }) {
  const fh = (SOCKEL - oben - KRONE) / geschosse, m = .45, g = .16, luecken = spalten - 1 - (kern ? 1 : 0);
  const cw = (w - 2 * m - kern - luecken * g) / spalten, gh = fh * .56;
  const t = { x, w, s, oben, fh, cw, gh, geschosse, spalten, kern, technik, zellen: [] };
  const sx = t.sx = [];
  for (let c = 0, cx = x + m; c < spalten; c++) { sx.push(cx); cx += cw + (kern && c === spalten / 2 - 1 ? kern : g); }
  for (let n = 1; n <= geschosse; n++) for (let c = 0; c < spalten; c++) t.zellen.push({ n, c, x: sx[c], y: SOCKEL - n * fh + fh * .24, z: r() });   // Fensterband im Geschoss n (1 = 1. OG)
  return t;
}

const r = zufall(41);
const A = turm({ x: 707, w: 11, s: 2.8, oben: 8.6, geschosse: 24, spalten: 6, kern: .9, technik: 11, r });
const BT = turm({ x: 724.2, w: 9.4, s: 2.5, oben: 14.4, geschosse: 21, spalten: 5, technik: 8, r });
const zelle = (t, n, c) => t.zellen.find(z => z.n === n && z.c === c);

// Bürolichter: einige brennen schon, andere gehen nacheinander an, wenige wieder aus, ein paar flackern im Takt.
// Das Technikgeschoss hat keine Fenster.
function lichter(t, schonAn = .06) {
  let fest = "", mehr = "", einzeln = "";
  for (const z of t.zellen) {
    if (z.n === t.technik) continue;
    const links = z.c ? z.x + .07 : t.x + .12, d = rechteck(links, z.y + .13, z.x + t.cw - .07 - links, t.gh - .13);   // das Eckfenster läuft um die runde Ecke
    if (z.z < schonAn) fest += d;
    else if (z.z < .15) einzeln += `<path class="bt-an" style="--v:${f(2.2 + r() * 13)}s" d="${d}"/>`;
    else if (z.z < .18) einzeln += `<path class="bt-aus" style="--v:${f(5 + r() * 12)}s" d="${d}"/>`;
    else if (z.z < .2) einzeln += `<path class="bt-flack" style="--v:${f(r() * 8)}s;--d:${f(11 + r() * 14)}s" d="${d}"/>`;
    else if (z.z < .32) mehr += d;
  }
  return `<g class="bt-licht"><path d="${fest}"/><path class="bt-mehr" d="${mehr}"/>${einzeln}</g>`;
}

// Lichterbaum im Advent: Fenster von Turm B bilden einen Baum mit Stern
const BAUM = (() => {
  const reihen = { 20: [2], 19: [2], 18: [1, 2, 3], 17: [1, 2, 3], 16: [0, 1, 2, 3, 4], 15: [0, 1, 2, 3, 4], 14: [2], 13: [2] };
  let d = "", stern = "";
  for (const z of BT.zellen) if (reihen[z.n]?.includes(z.c)) { const k = rechteck(z.x, z.y + .13, BT.cw, BT.gh - .13); if (z.n === 20) stern += k; else d += k; }
  return `<g class="bt-baum"><path fill="#ffd77a" d="${stern}"/><path fill="#9fd08a" d="${d}"/></g>`;
})();

// ---- Die ruhende Zeichnung: heller Waschbeton mit durchlaufenden Pfeilern, runde Ecken mit umlaufendem Glas, auf halber Höhe das
//      dunkle Technikband über einem geschlossenen Betonfeld, oben die hohe Betonkrone. Handschrift und Farben: szene/REGELN.md.
//      Die Sonne steht links. Die Türme stehen hinter der Altstadt: alle Töne liegen eine Spur im Morgendunst.
const ax = A.x, ao = A.oben - .08, bx = BT.x, bo = BT.oben - .08, MAST = ax + 4.6;
function stoffe(m) {
  const { T, schnee } = m, D = schnee ? "#e4e9f0" : "#f7ebe0", d = (c, k = .1) => mix(c, D, k), toene = ["glanz", "licht", "grund", "schatten", "tief"], satz = s => Object.fromEntries(toene.map(n => [n, d(s[n])]));
  const beton = (s, q, k) => Object.fromEntries(toene.map(n => [n, d(mix(s[n], mix(q.stahl[n], q.eisen[n], .5), k))])), mit = (a, b, k) => Object.fromEntries(toene.map(n => [n, mix(a[n], b[n], k)])), glas = (a, b) => d(mix(mix(a, b, .5), T.stahl.licht, .3), .06), G = T.glas, B = T.blau;
  return { N: beton(T.natur, T, .32), S: beton(mit(T.natur.sonne, T.natur, .4), T, .05), AB: beton(T.natur.ab, { stahl: T.stahl.ab, eisen: T.stahl.ab }, .4), E: satz(T.eisen),       // Waschbeton: kühler und grauer als der Naturstein am Rathaus
    // Glas von dunkel (spiegelt die Stadt) bis hell (spiegelt den Himmel)
    G: [glas(G.tief, B.tief), glas(G.grund, B.grund), glas(mix(G.grund, G.himmel, .5), mix(B.grund, B.himmel, .5)), glas(G.himmel, B.himmel), mix(glas(G.himmel, B.himmel), T.schnee.licht, .5)], LEIB: glas(mix(G.tief, T.eisen.grund, .3), B.tief) };
}
// Rechteck, beschnitten auf den Streifen zwischen zwei Geraden, die zur Sonne hin ansteigen (y = a + k · x … y = b + k · x)
const streif = (x, y, b, h, a, e, k) => { let p = [[x, y], [x + b, y], [x + b, y + h], [x, y + h]];
  for (const [c, s] of [[a, 1], [e, -1]]) { const q = [], w = ([u, v]) => s * (v - c - k * u); p.forEach((o, i) => { const n = p[(i + 1) % p.length], A = w(o), B = w(n); if (A >= 0) q.push(o); if (A * B < 0) { const t = A / (A - B); q.push([o[0] + (n[0] - o[0]) * t, o[1] + (n[1] - o[1]) * t]); } }); p = q; if (!p.length) return ""; }
  return poly(...p); };

function fassade(m, t, wolken) {
  const { x, w, s, oben, fh, cw, gh, sx, geschosse: N_, spalten, kern, technik } = t, { N, S, AB, E, G, LEIB } = stoffe(m), R = x + w, Z = R + s, UNTEN = 60;
  const yf = n => SOCKEL - n * fh + fh * .24, letzte = sx[spalten - 1];
  // Pfeiler der Front (linke Kante), sitzen auf den Fugen zwischen den Fenstern
  const pf = []; for (let c = 0; c < spalten - 1; c++) { const a = sx[c] + cw, e = sx[c + 1]; if (e - a > .5) pf.push([a, .32], [e - .32, .32]); else pf.push([a - .07, .3]); }
  const P0 = pf[0][0], P1 = pf[pf.length - 1][0] + .3, ps = [R + .62, Z - .62];            // letzte zwei: Pfeiler der Schattenseite
  // Betonton entlang der Abwicklung: runde Ecke links in der Sonne, Front, runde Ecke rechts, Schattenseite, hintere Ecke
  const zonen = [[x, x + .28, S.grund], [x + .28, x + 1.05, S.licht], [x + 1.05, P0, S.grund], [P0, P1, mix(N.grund, N.licht, .5)], [P1, R - .5, N.grund], [R - .5, R + .1, mix(N.grund, AB.grund, .55)], [R + .1, Z - .3, AB.grund], [Z - .3, Z, AB.schatten]];
  const wand = (y, h, q = m, rand = 0) => zonen.forEach(([a, e, c], i) => q.f(c, re(a + (i ? 0 : rand), y, e - a - (i ? 0 : rand) - (i === zonen.length - 1 ? rand : 0), h)));

  // Rumpf: im Fensterband springt der Umriss etwas zurück, die Brüstungen stehen vor
  m.f(G[1], re(x + .12, oben + KRONE, Z - x - .24, UNTEN - oben - KRONE));

  // Glas: Himmel von oben nach unten dunkler, dazu große schräge Wolkenstreifen über die ganze Fassade
  for (const q of t.zellen) { if (q.n === technik) continue;
    const links = q.c === 0, rechts = q.c === spalten - 1, a = links ? x + .12 : q.x, e = rechts ? R + .1 : q.x + cw, hell = q.n / N_ * 1.5 + .75 - q.c * .09 + (streu(q.n * 3.1, q.c * 7.3 + x) - .5) * .8 + (links ? .5 : rechts ? -.5 : 0), i = Math.max(0, Math.min(3, Math.round(hell)));
    m.f(G[i], re(a, q.y, e - a, gh));
    for (const [o, u] of wolken) m.f(G[i + 1], streif(a, q.y, e - a, gh, oben + o - .8 * x, oben + u - .8 * x, .8));
    if (q.z > .34 && q.z < .47) m.f(mix(N.glanz, G[3], .35), re(q.x + .07, q.y, cw - .14, .13 + (gh - .13) * (.3 + (q.z - .34) * 3.6)));         // Jalousie
  }
  for (let n = 1; n <= N_; n++) if (n !== technik) m.f(G[streu(n, x) > .6 ? 1 : 0], re(R + .1, yf(n), Z - .12 - R - .1, gh));

  // Ein Geschoss als Vorlage: Schatten unter der Brüstung, Fensterteilung, Brüstung mit heller Oberkante
  const y0 = yf(1), stab = mix(N.grund, G[2], .45), linien = (yo, h) => sx.map(c => [c + cw * .36, c + cw * .68].map(l => `M${f(l)} ${yo}v${h}`).join("")).join("") + `M${f(R - .2)} ${yo}v${h}M${f(R + 1.22)} ${yo}v${h}`;
  const geschoss = m.vorlage(q => {
    q.f(LEIB, re(x + .12, y0, Z - x - .24, .13)).s(stab, .06, linien(f(y0 + .13), f(gh - .13)));
    wand(y0 + gh, fh - gh, q); q.f(N.glanz, re(P0, y0 + gh, P1 - P0, .1)).f(S.glanz, re(x, y0 + gh, P0 - x, .1)).f(N.licht, re(P1, y0 + gh, R - P1, .1));
    if (q.schnee) q.schneekante([[x, P0, y0 + gh + .02], ...pf.slice(0, -1).map(([a, b], i) => [a + b, pf[i + 1][0], y0 + gh + .02]).filter(([a, b]) => b - a > .5), [P1, R + .2, y0 + gh + .02]], .1);
  });
  m.setze(geschoss, Array.from({ length: N_ }, (_, i) => i + 1).filter(n => n !== technik).map(n => [0, -(n - 1) * fh]));

  // Technikgeschoss: dunkles Lamellenband unter der Brüstung, darunter geschlossener Beton mit Plattenfugen
  const yt = yf(technik), TB = .84; wand(yt + TB, fh - TB); m.f(E.grund, re(x + .12, yt, Z - x - .24, TB)).f(E.schatten, re(x + .12, yt, Z - x - .24, .16), re(R - .1, yt, s - .02, TB)).s(mix(E.grund, N.grund, .4), .06, `${[.32, .48, .64].map(d => `M${f(x + .12)} ${f(yt + d)}H${f(Z - .12)}`).join("")}`);
  m.f(N.glanz, re(P0, yt + TB, P1 - P0, .08)).f(S.glanz, re(x, yt + TB, P0 - x, .08));

  // Erdgeschoss: zurückgesetztes dunkles Glas unter einem Vordach
  m.f(G[0], re(x + .12, SOCKEL, Z - x - .24, UNTEN - SOCKEL)).f(LEIB, re(x + .12, SOCKEL, Z - x - .24, .5)).f(N.glanz, re(x, SOCKEL - .1, R - x, .22)).f(AB.licht, re(R, SOCKEL - .1, s, .22));

  // Krone: zwei Plattenreihen mit Fugen, oben eine feine helle Kante; die Ecken fallen in der Untersicht leicht ab
  const k1 = yf(N_), fuge = f(oben + .98), ecke = (a, e, c, i) => i === 0 ? `M${f(a)} ${f(k1)}V${f(oben + .3)}Q${f(a)} ${f(oben)} ${f(e)} ${f(oben)}V${f(k1)}Z` : i === zonen.length - 1 ? `M${f(a)} ${f(k1)}V${f(oben)}Q${f(e)} ${f(oben)} ${f(e)} ${f(oben + .3)}V${f(k1)}Z` : re(a, oben, e - a, k1 - oben);
  zonen.forEach(([a, e, c], i) => m.f(c, ecke(a, e, c, i)));
  const platten = sx.flatMap(c => [c + cw / 2]).concat(x + .28, R + .1, R + 1.25);
  m.s(N.schatten, .06, `M${f(x)} ${fuge}H${f(R + .1)}` + platten.filter(p => p < R).map(p => `M${f(p)} ${f(oben + .14)}V${f(k1)}`).join("")).s(AB.schatten, .06, `M${f(R + .1)} ${fuge}H${f(Z)}M${f(R + 1.25)} ${f(oben + .14)}V${f(k1)}`);
  m.f(S.glanz, re(x + .28, oben, P0 - x - .28, .14)).f(N.glanz, re(P0, oben, R - .5 - P0, .14)).f(AB.licht, re(R - .5, oben, s + .2, .14));

  // Pfeiler: laufen von unten bis in die Krone, links eine Sonnenkante, rechts ein schmaler Schatten auf Glas und Brüstung
  const po = oben + .42;
  if (kern) { const [a, e] = [sx[spalten / 2 - 1] + cw, sx[spalten / 2]]; m.f(mix(N.schatten, N.grund, .4), re(a, po, e - a, UNTEN - po)).f(N.grund, re(a + .42, po, e - a - .74, UNTEN - po)); }
  m.wurf(pf.map(([a, b]) => re(a + b, po + .1, .14, UNTEN - po)).join("") + ps.map(a => re(a + .24, po + .1, .1, UNTEN - po)).join(""), .2);
  m.f(N.licht, pf.map(([a, b]) => re(a, po, b, UNTEN - po))).f(S.glanz, pf.map(([a]) => re(a, po, .12, UNTEN - po))).f(AB.licht, ps.map(a => re(a, po, .24, UNTEN - po)));
}

// Dachaufbauten: Technikgeschosse mit Lüftungslamellen, Antennenmast mit Funkfeldern und Schüssel, schlanke Stabantennen
function dach(m) {
  const { N, S, AB, E } = stoffe(m);
  const kasten = (x, y, b, h, s, lam) => { m.f(N.grund, re(x, y, b, h)).f(S.licht, re(x, y, .3, h)).f(AB.grund, re(x + b, y, s, h)).f(N.glanz, re(x - .08, y, b + .08, .16)).f(AB.licht, re(x + b, y, s + .08, .16)).f(N.schatten, re(x, y + .16, b, .1));
    if (lam) { const y1 = y + .55, hl = h - .95; m.f(mix(N.schatten, E.grund, .35), re(x + .7, y1, b * .36, hl), re(x + b * .55, y1, b * .36, hl)).s(N.grund, .07, Array.from({ length: Math.round(hl / .26) }, (_, i) => `M${f(x + .7)} ${f(y1 + .2 + i * .26)}h${f(b * .36)}M${f(x + b * .55)} ${f(y1 + .2 + i * .26)}h${f(b * .36)}`).join("")); }
    if (m.schnee) m.schneekante([[x - .08, x + b + s + .08, y]], .26); };
  const stab = (x, y, h) => m.f(E.grund, poly([x - .07, y + .1], [x - .03, y - h], [x + .03, y - h], [x + .07, y + .1]));
  stab(ax + 1.3, ao, 2.6); stab(ax + 12.3, ao, 2.2); stab(bx + 1, bo, 1.9); stab(bx + 10.6, bo, 2.3);
  kasten(ax + 9.2, ao - 1.5, 1.6, 1.58, .7); kasten(ax + 2.3, ao - 2.5, 5.4, 2.58, 1.3, 1);
  kasten(bx + 7.3, bo - 1.05, 1.5, 1.13, .6); kasten(bx + 1.9, bo - 1.9, 4.6, 1.98, 1.1, 1);
  stab(ax + 6.9, ao - 2.5, 1.7); stab(bx + 5.9, bo - 1.9, 1.5);
  // Mast auf Turm A (an ihm hängen Fundstücke: Spitze, Querträger und Fuß bleiben an ihrer Stelle)
  const y = ao - 2.5, My = MAST;
  m.s(E.licht, .05, `M${f(My)} ${f(y - 3.4)}L${f(ax + 2.7)} ${f(y)}M${f(My)} ${f(y - 3.4)}L${f(ax + 6.5)} ${f(y)}`);
  m.f(E.grund, poly([My - .15, y], [My - .07, y - 4.6], [My + .07, y - 4.6], [My + .15, y])).f(E.licht, poly([My - .15, y], [My - .07, y - 4.6], [My - .02, y - 4.6], [My - .06, y]));
  m.f(E.grund, re(My - .95, y - 2.05, 1.9, .1), re(My - .6, y - 3.05, 1.2, .1)).f(E.licht, [-.95, .95].map(d => re(My + d - .11, y - 2.55, .22, .85)), [-.6, .6].map(d => re(My + d - .09, y - 3.45, .18, .65))).f(N.glanz, [-.95, .95].map(d => re(My + d - .11, y - 2.55, .09, .85)), [-.6, .6].map(d => re(My + d - .09, y - 3.45, .08, .65)));
  m.f(E.grund, `M${f(My - .2)} ${f(y - .95)}h.2v.1h-.2Z`).f(N.schatten, `M${f(My - .28)} ${f(y - 1.35)}A.3 .46 0 0 1 ${f(My - .28)} ${f(y - .45)}Q${f(My - .12)} ${f(y - .9)} ${f(My - .28)} ${f(y - 1.35)}Z`).f(N.glanz, `M${f(My - .28)} ${f(y - 1.35)}A.3 .46 0 0 0 ${f(My - .28)} ${f(y - .45)}Q${f(My - .16)} ${f(y - .9)} ${f(My - .28)} ${f(y - 1.35)}Z`);
  // kleiner Mast auf Turm B
  const q = bo - 1.9, Mb = bx + 3.1; m.f(E.grund, poly([Mb - .1, q], [Mb - .05, q - 2.3], [Mb + .05, q - 2.3], [Mb + .1, q]), re(Mb - .5, q - 1.55, 1, .09)).f(N.glanz, [-.5, .5].map(d => re(Mb + d - .08, q - 1.85, .16, .6)));
  // Ständer der Warnleuchten an den Dachkanten
  m.f(E.grund, [[ax + .5, ao], [ax + A.w + A.s - .5, ao], [bx + BT.w + BT.s - .5, bo]].map(([x, y]) => re(x - .05, y - .5, .1, .6)));
}
const WARN = `<g class="bt-warn"><circle class="bt-hof" cx="${MAST}" cy="${f(ao - 7.3)}" r="1.05"/><circle cx="${MAST}" cy="${f(ao - 7.3)}" r=".32"/>`
  + `<circle class="bt-hof" cx="${f(bx + 3.1)}" cy="${f(bo - 4.35)}" r=".85"/><circle cx="${f(bx + 3.1)}" cy="${f(bo - 4.35)}" r=".28"/>`
  + `<circle cx="${f(ax + .5)}" cy="${f(ao - .6)}" r=".18"/><circle cx="${f(ax + A.w + A.s - .5)}" cy="${f(ao - .6)}" r=".18"/><circle cx="${f(bx + BT.w + BT.s - .5)}" cy="${f(bo - .6)}" r=".18"/></g>`;

// ---- Raucherbalkon im 20. OG von Turm A (vier Etagen unter der obersten), an der linken Gebäudekante ----
const ETAGE = 20, BODEN = SOCKEL - (ETAGE - 1) * A.fh, BL = 702;                   // Fußboden und linke Kante des Balkons
const TUER = zelle(A, ETAGE, 0);
const TAKT = 8, PAUSE = 10;                                                         // Sekunden je Zug an der Zigarette / je Schluck Kaffee
// Leute am Geländer, gebaut aus den Figuren der Fundstücke (funde/hilfen.mjs: Füße bei (0, 0), gut 5 hoch), hier mit Gelenken:
// Ober- und Unterarm drehen sich um Schulter und Ellbogen, Zigarette bzw. Becher gegenläufig dazu, damit sie richtig zum Gesicht stehen.
// s = Blickrichtung, k = Größe, ding: "zig" = Zigarette, "becher" = Kaffeebecher, v = Vorlauf, d = Takt des Wiegens.
const GR = .47, SCHULTER = [.3, -3.7], MUND = [.72, -4.31], NACKEN = [.02, -3.95];
// Ellbogen zu einer Hand: Ober- und Unterarm je .82 lang, der Ellbogen hängt nach unten
const ellbogen = ([hx, hy]) => { const [sx, sy] = SCHULTER, dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy), h = Math.sqrt(Math.max(0, .6724 - d * d / 4)); return [sx + dx / 2 - dy / d * h, sy + dy / 2 + dx / d * h]; };
const grad = ([a, b], [c, d]) => Math.atan2(d - b, c - a) * 180 / Math.PI, kurz = w => (w + 540) % 360 - 180;
// verjüngtes Armstück von a nach b (Halbmesser r, q), dazu die Schattenseite unten
const armteil = (a, b, r, q, s, hell, dunkel) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [-u[1], u[0]], p = (o, t, w) => `${f(o[0] + u[0] * t + n[0] * w)} ${f(o[1] + u[1] * t + n[1] * w)}`;
  return `<path fill="${hell}" d="${pfad(`M${p(a, 0, r)}A${r} ${r} 0 0 1 ${p(a, 0, -r)}L${p(b, 0, -q)}A${q} ${q} 0 0 1 ${p(b, 0, q)}Z`, s)}"/><path fill="${dunkel}" d="${pfad(`M${p(a, 0, r)}L${p(b, 0, q)}L${p(b, .05, q * .25)}L${p(a, 0, r * .25)}Z`, s)}"/>`; };
// kurze dichte Locken über dem Schopf: dunkle Ringel am Umriss, einzelne helle Bögen
const locken = (s, x, y, haar) => { const R = [[.5, -.5, .12], [.34, -.68, .15], [.1, -.78, .17], [-.16, -.78, .15], [-.39, -.66, .17], [-.56, -.45, .15], [-.63, -.2, .15], [-.6, .04, .13], [-.5, .24, .11]];
  return `<path fill="${haar}" d="${R.map(([a, b, r]) => pfad(`M${f(a - r)} ${b}A${r} ${r} 0 1 1 ${f(a + r)} ${b}A${r} ${r} 0 1 1 ${f(a - r)} ${b}Z`, s, x, y)).join("")}"/>`
    + `<path fill="none" stroke="${misch(haar, "#f3dfcc", .2)}" stroke-width=".05" stroke-linecap="round" d="${[[.3, -.72], [.06, -.82], [-.22, -.78], [-.45, -.6], [.12, -.62], [-.14, -.6], [-.38, -.4], [-.58, -.2]].map(([a, b]) => pfad(`M${f(a - .09)} ${f(b + .03)}Q${a} ${f(b - .1)} ${f(a + .1)} ${b}`, s, x, y)).join("")}"/>`; };
function mensch({ x, s, k = 1, mantel, hose, haar, haut = "#e8c9a8", kopf = "kurz", bart, brille, rock, kragen, ding = "zig", band = "#c8102e", v, d }) {
  const g = GR * k, kaffee = ding === "becher", st = `--v:${v}s`, dr = (kl, [a, b], innen, w) => `<g class="${kl}" style="transform-origin:${f(s * a)}px ${f(b)}px;${st}${w ? ";" + w : ""}">${innen}</g>`, w = n => `--w:${f(n * s)}deg`;
  // Ruhe: Hand am Handlauf · oben: Filter an den Lippen bzw. Becherrand am Mund
  const H0 = kaffee ? [1.3, -2.62] : [1.32, -2.5], H1 = kaffee ? [1.2, -4.22] : [1, -4.2], E0 = ellbogen(H0), E1 = ellbogen(H1);
  const ober = kurz(grad(SCHULTER, E1) - grad(SCHULTER, E0)), ganz = kurz(grad(E1, H1) - grad(E0, H0)), dreht = (kaffee ? -56 : 52) - ganz;      // Becher kippt, Zigarette legt sich waagerecht
  const dunkel = /^#[0-4]/.test(mantel), hell = dunkel ? misch(mantel, "#efe3d8", .17) : misch(mantel, "#fff3e2", .1), schatten = dunkel ? misch(mantel, "#efe3d8", .02) : imSchatten(mantel, .17);
  // Dienstausweis am Band, dazu Hemdkragen oder Schal
  const vorn = `<path fill="none" stroke="${misch(band, "#ffffff", .25)}" stroke-width=".08" d="${pfad("M-.12-3.92L.2-2.95L.3-3.9", s)}"/><path fill="#fbf8f2" d="${pfad("M.07-2.98H.36V-2.56H.07Z", s)}"/><path fill="${imSchatten(haut, .1)}" d="${pfad("M.13-2.9H.23V-2.76H.13Z", s)}"/>`
    + (kragen ? `<path fill="${kragen}" d="${pfad(kaffee ? "M-.4-4.08Q0-3.72 .36-4.02L.38-3.76Q0-3.42-.46-3.8Z" : "M-.34-4.1L-.02-3.78L.02-3.5L-.34-3.72ZM.28-4.05L.1-3.78L.12-3.52L.38-3.78Z", s)}"/>` : "");
  const kp = { s, haut, haar, kopf, bart, brille }, kx = s * .08, ky = -4.66, teil = kopfbild({ ...kp, x: kx, y: ky, band }).replaceAll(misch(haut, haar, .55), misch(haut, haar, .76));   // Bart etwas dunkler
  // Der Kopf bekommt sein eigenes Gelenk, der vordere Arm wird neu gebaut: beides aus der fertigen Figur herauslösen
  let leib = figur({ ...kp, mantel, hose, rock, vorn, hut: band, schatten: false, schuh: "#3d3934", armH: kaffee ? [-s * .38, -2.5] : undefined, klH: kaffee ? "bt-geste" : "", klV: "bt-arm0" });
  leib = leib.slice(0, leib.indexOf('<g class="bt-arm0"'));
  const kopf0 = kopfbild({ ...kp, x: kx, y: ky, band: mantel }), i = leib.lastIndexOf(kopf0); if (i < 0) throw new Error("intro-boni.mjs: Kopf nicht gefunden – passt figur() in funde/hilfen.mjs noch zu kopfbild()?"); leib = leib.slice(0, i);
  const zopf = kopf === "zopf" ? dr("bt-zopf", [-.55, -5.08], `<path fill="${misch(haar, "#fff3e2", .1)}" d="${pfad("M-.5-5.1C-.86-5.1-.94-4.74-.9-4.36C-.88-3.98-1-3.68-1.24-3.5C-1.16-3.84-1.26-4.18-1.24-4.6C-1.2-5-.88-5.28-.5-5.22Z", s)}"/>`) : "";
  const u = [s * (H0[0] - E0[0]), H0[1] - E0[1]], [hx, hy] = H0, greift = hand({ x: f(s * hx), y: hy, u, s, haut });
  // Zigarette: zeigt in Ruhe schräg nach oben, vom Filter in der Hand zur Glut
  const r = -54 * Math.PI / 180, an = t => [hx + .1 + Math.cos(r) * t, hy + Math.sin(r) * t], spitze = an(.62), bo = hy - .46;
  const sache = kaffee
    ? dr("bt-bech", H0, `<path fill="#fbf8f2" d="${pfad(`M${hx - .27} ${bo}H${hx + .27}L${hx + .19} ${hy + .36}H${hx - .19}Z`, s)}"/><path fill="#ddd5ca" d="${pfad(`M${hx - .27} ${bo}H${hx - .1}L${hx - .07} ${hy + .36}H${hx - .19}Z`, s)}"/><path fill="${band}" d="${pfad(`M${hx - .245} ${hy - .2}H${hx + .245}L${hx + .21} ${hy + .14}H${hx - .21}Z`, s)}"/><path fill="#6b625a" d="${pfad(`M${hx - .3} ${bo - .1}H${hx + .3}V${bo + .02}H${hx - .3}Z`, s)}"/>`, w(dreht))
    : dr("bt-zig", H0, `<path fill="none" stroke="#d8cabd" stroke-width=".17" d="${pfad(`M${an(-.22).map(f).join(" ")}L${spitze.map(f).join(" ")}`, s)}"/><path fill="none" stroke="#fffdf9" stroke-width=".11" d="${pfad(`M${an(-.22).map(f).join(" ")}L${spitze.map(f).join(" ")}`, s)}"/><path fill="none" stroke="#d9a468" stroke-width=".13" d="${pfad(`M${an(-.22).map(f).join(" ")}L${an(.02).map(f).join(" ")}`, s)}"/><circle class="bt-glut" style="--v:${v}s" cx="${f(s * spitze[0])}" cy="${f(spitze[1])}" r=".09"/>`, w(dreht));
  const unterarm = dr(kaffee ? "bt-arm2" : "bt-arm", E0, sache + greift + armteil(E0, [hx - (hx - E0[0]) * .17, hy - (hy - E0[1]) * .17], .21, .165, s, hell, schatten), w(ganz - ober));
  const arm = dr(kaffee ? "bt-arm2" : "bt-arm", SCHULTER, unterarm + armteil(SCHULTER, E0, .25, .21, s, hell, schatten), w(ober));
  const X = a => f(x + s * a * g), Y = b => f(BODEN + b * g);
  return {
    figur: `<g class="bt-m" style="transform-origin:${f(x)}px ${f(BODEN)}px;--d:${d}s">` + am(x, BODEN, f(g), `<g${kaffee ? ` class="bt-lacht"` : ""} style="${st};--g:${-86 * s}deg">` + leib + dr(kaffee ? "bt-kopf2" : "bt-kopf", NACKEN, zopf + teil + (kopf === "kurz" && bart ? locken(s, kx, ky, haar) : ""), `--k:${(kaffee ? -8 : -11) * s}deg`) + arm + `</g>`) + `</g>`,
    // Rauch: feiner Faden von der Zigarette (solange die Hand unten ist) und drei Wölkchen beim Ausatmen.
    // Kaffee: Dampf über dem Becher, solange er am Geländer steht.
    rauch: kaffee ? `<path class="bt-dampf" style="--v:${v}s" d="M${X(hx)} ${Y(bo - .3)}c.16-.2-.14-.4 0-.62s.14-.36-.02-.6"/>`
      : `<path class="bt-faden" style="--v:${v}s" d="M${X(spitze[0])} ${f(Y(spitze[1]) - .07)}c.2-.28-.18-.56 0-.86s.18-.5-.02-.84"/>`
      + [0, 1, 2].map(i => `<circle class="bt-hauch" style="--s:${s};--v:${f(v + i * .28)}s" cx="${X(MUND[0] + .1)}" cy="${Y(MUND[1])}" r="${f(.15 + i * .03)}"/>`).join("") };
}
// Zwei Kollegen beim Rauchen: links der Herausgeber (dunkle, leicht lockige Haare, kurzer Bart, dunkles Hemd), rechts ein Kollege
const M1 = mensch({ x: 703.45, s: 1, k: 1.02, mantel: "#343a48", hose: "#5b6272", haar: "#2a211c", haut: "#d9a982", kragen: "#4b5263", bart: "kurz", v: 0, d: 5.3 });
const M2 = mensch({ x: 706.1, s: -1, mantel: "#b4604c", hose: "#4a4a55", haar: "#8a6244", haut: "#edcdb0", kragen: "#efe4d8", v: -4, d: 6.4 });
// Drei Kolleginnen in der Kaffeepause: Sie nippen reihum am Becher, erzählen mit der freien Hand, nicken und lachen
const F1 = mensch({ x: 702.95, s: 1, k: .96, ding: "becher", mantel: "#d3a24e", hose: "#3f3a44", haar: "#3b2a22", kragen: "#f3ece0", kopf: "lang", rock: true, band: "#c8102e", v: 0, d: 5.6 });
const F2 = mensch({ x: 704.95, s: -1, k: .98, ding: "becher", mantel: "#3f868b", hose: "#3f4654", haar: "#c9a15c", kragen: "#e9e2d4", kopf: "zopf", band: "#e39a58", v: -3.6, d: 6.2 });
const F3 = mensch({ x: 706.35, s: -1, k: .93, ding: "becher", mantel: "#a35372", hose: "#4a4038", haar: "#8a4a2e", haut: "#e3b48f", kragen: "#f3dde3", kopf: "dutt", rock: true, band: "#3f868b", v: -6.9, d: 5.1 });
// Der Balkon selbst ist immer da (balkonplatte); darauf stehen je Aufruf die Raucher oder die Kaffeerunde.
const BALKON = `<g class="bt-balkon">`
  + `<g class="bt-raucher">${M1.figur}${M2.figur}</g><g class="bt-kaffee">${F1.figur}${F2.figur}${F3.figur}</g>`
  // Glasbrüstung mit Handlauf und Pfosten (vor den Beinen)
  + `<path fill="#c9d6dc" opacity=".4" d="${rechteck(BL + .1, BODEN - .96, 707 - BL - .1, .92)}"/><path fill="#fff" opacity=".4" d="M${f(BL + .75)} ${f(BODEN - .96)}h.5l-.5 .92h-.5ZM${f(BL + 3.65)} ${f(BODEN - .96)}h.28l-.5 .92h-.28Z"/>`
  + `<path fill="#a9a7ae" d="${[.02, 1.67, 3.32, 4.9].map(a => rechteck(BL + a, BODEN - 1, .09, 1)).join("")}"/><path fill="#8d8c95" d="${rechteck(BL - .04, BODEN - 1.08, 5.04, .13)}"/><path fill="#e6e0d8" d="${rechteck(BL - .04, BODEN - 1.08, 5.04, .05)}"/>`
  + `<g class="bt-raucher">${M1.rauch}${M2.rauch}</g><g class="bt-kaffee">${F1.rauch}${F2.rauch}${F3.rauch}</g></g>`;

// ---- Fensterputzer an Turm B: eine Gondel an zwei Auslegern auf dem Dach. Er zieht den Abzieher rückwärts gehend über zwei Fenster, danach
//      geht es ein Geschoss tiefer; darüber bleiben die Scheiben blank. Im Büro daneben hat jemand von innen ein Gesicht auf die beschlagene
//      Scheibe gemalt – da kommt er nicht dran.
const PG = .52, PT = 7, PV = 1, GESCHOSSE = [18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 7, 6, 5], PD = PT * GESCHOSSE.length;       // Größe, Sekunden je Geschoss, Vorlauf, Weg (das 8. OG hat keine Fenster)
const pzTeil = (x, n, a, b) => rechteck(x + a, zelle(BT, n, 0).y + .13, b - a, BT.gh - .13), [PX1, PX2] = [BT.sx[2], BT.sx[3] + BT.cw], PY = zelle(BT, GESCHOSSE[0], 0).y, PB = PY + .13 + (BT.gh - .13) / 2 + 4.05 * PG;      // geputzte Breite, Fensterband, Boden der Gondel
const SPROSSEN = [2, 3].flatMap(c => [.36, .68].map(a => BT.sx[c] + BT.cw * a)).concat(BT.sx[3] - .08), PWEG = PX2 - PX1, PFX = PX1 - 2.35 * PG;
const PUTZER = (() => {
  const F = (c, d, o) => `<path fill="${c}"${o ? ` opacity="${o}"` : ""} d="${d}"/>`, q = (...l) => l.map(([x, y, w, h]) => rechteck(x, PB + y, w, h)).join(""), linie = (c, w, d) => `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
  const l = 726.1, r = 731.7, s1 = l + .5, s2 = r - .5, dach = BT.oben - .08, [hell, grund, dunkel, tief] = ["#dccaa4", "#bba47b", "#96825e", "#6c5f4a"], stahl = "#5f5d66";
  const rahmen = y => linie("#8d9aa6", .07, SPROSSEN.map(x => `M${f(x)} ${f(y)}V${f(y + BT.gh)}`).join(""));
  const glanz = (x, y) => `M${f(x)} ${f(y + BT.gh)}l.5 -1h.22l-.5 1Z`;
  // blank geputzte Fenster über der Gondel: eine helle Fläche, die nur durch die Scheiben scheint und nach jedem Geschoss ein Stück weiter reicht
  const blank = `<clipPath id="bt-pz-fenster"><path d="${Array.from({ length: 17 }, (_, i) => i + 5).filter(n => n !== BT.technik).flatMap(n => [2, 3].map(c => pzTeil(BT.sx[c], n, 0, BT.cw))).join("")}"/></clipPath><g class="k-ohne" clip-path="url(#bt-pz-fenster)"><g class="bt-blank">` + F("#7d868c", rechteck(PX1, PY, PWEG, 34), ".34") + F("#e6f3fa", rechteck(PX1, PY - 34, PWEG, 34)) + F("#fdfeff", Array.from({ length: 14 }, (_, i) => glanz(PX1 + .3 + (i * 1.27) % 2.4, PY - (i + 1) * BT.fh)).join("")) + linie("#a9b9c6", .07, SPROSSEN.map(x => `M${f(x)} ${f(PY - 34)}V${f(PY)}`).join("")) + "</g></g>";
  // das Büro daneben: beschlagene Scheibe, ein Gesicht, die Hand mit dem Finger
  const bx4 = BT.sx[4], g = [bx4 + .62, PY + .66], buero = F("#f0cf8a", pzTeil(bx4, GESCHOSSE[0], 0, BT.cw + .1)) + F("#fbf3df", pzTeil(bx4, GESCHOSSE[0], 0, BT.cw + .1), ".62") + F("#a5714f", `M${f(g[0] + .62)} ${f(g[1] - .1)}a.18 .21 0 1 0 .36 0a.18 .21 0 1 0 -.36 0Z`) + F("#5d4334", `M${f(g[0] + .6)} ${f(g[1] - .12)}q.02 -.26 .22 -.26q.2 0 .2 .3q-.02 .12 -.08 .16q.02 -.18 -.08 -.24q-.14 .06 -.26 .04Z`) + F("#55708f", `M${f(g[0] + .36)} ${f(PY + BT.gh)}L${f(g[0] + .52)} ${f(g[1] + .2)}Q${f(g[0] + .8)} ${f(g[1] + .1)} ${f(g[0] + 1.04)} ${f(g[1] + .26)}V${f(PY + BT.gh)}Z`) + linie("#a5714f", .09, `M${f(g[0] + .5)} ${f(g[1] + .3)}L${f(g[0] + .36)} ${f(g[1] + .08)}`)
    + linie("#7c5a3c", .065, `M${f(g[0] - .32)} ${f(g[1])}a.32 .33 0 1 0 .64 0a.32 .33 0 1 0 -.64 0M${f(g[0] - .11)} ${f(g[1] - .1)}v.02M${f(g[0] + .11)} ${f(g[1] - .1)}v.02M${f(g[0] - .17)} ${f(g[1] + .08)}q.17 .17 .34 0`);
  // zwei Ausleger auf der Dachkante, daran die Seile
  const ausleger = (x, k) => F(stahl, `M${f(x + k * .62)} ${f(dach)}L${f(x + k * .52)} ${f(dach - 1.16)}H${f(x + k * .4)}L${f(x + k * .42)} ${f(dach)}Z`) + linie(stahl, .13, `M${f(x + k * .46)} ${f(dach - 1.1)}L${f(x)} ${f(dach - .96)}M${f(x + k * .5)} ${f(dach - .5)}L${f(x + k * .14)} ${f(dach - .98)}`) + F(dunkel, rechteck(x + k * .55 - .3, dach - .3, .6, .36)) + F(hell, rechteck(x + k * .55 - .3, dach - .3, .6, .09)) + F("#3f3d45", `M${f(x - .14)} ${f(dach - .92)}a.14 .14 0 1 0 .28 0a.14 .14 0 1 0 -.28 0Z`);
  const abzieher = F("#4a4852", pfad("M1.5 -4.3L2.16 -4.2V-3.9L1.52 -4Z")) + F("#3a3840", pfad("M2.1 -5.06H2.32V-3.04H2.1Z")) + F("#cfd5da", pfad("M2.28 -5.02H2.44V-3.08H2.28Z"));
  const latz = ["#455672", "#35435b"], mann = figur({ mantel: "#c2484b", hose: latz[0], haut: "#e0b48d", haar: "#5a4234", kopf: "helm", hut: "#e8c063", schatten: false, armV: [1.72, -4.15], armH: [-.95, -2.14], klV: "bt-wisch", inHand: abzieher,
    vorn: F(latz[0], pfad("M-.66 -1.9L-.62 -2.66L-.36 -2.86Q.1 -2.74 .5 -2.9L.64 -2.66L.7 -1.92Q0 -1.78 -.66 -1.9Z")) + F(latz[1], pfad("M-.66 -1.9L-.62 -2.66L-.36 -2.86L-.2 -2.82Q-.3 -2.3 -.2 -1.84Z")) + linie(latz[0], .15, pfad("M-.3 -2.8L-.34 -3.86M.42 -2.84L.34 -3.82")) });
  // die Scheibe, an der er gerade arbeitet: matt, und rechts vom Abzieher schon blank; davor läuft der Schaum
  const scheibe = `<clipPath id="bt-pz-scheibe"><path d="${[2, 3].map(c => pzTeil(BT.sx[c], GESCHOSSE[0], 0, BT.cw)).join("")}"/></clipPath><g class="bt-matt"><g clip-path="url(#bt-pz-scheibe)">` + F("#8b959c", rechteck(PX1, PY, PWEG, BT.gh)) + F("#a3abb0", `M${f(PX1)} ${f(PY + .5)}q.5 -.4 1 -.1t1 -.1t1.4 .1V${f(PY + .86)}q-.6 -.2 -1.2 .04t-1.1 -.04t-1.1 .1Z`)
    + `<g class="bt-bahn">` + F("#e6f3fa", rechteck(PX1, PY, PWEG + .1, BT.gh)) + F("#fdfeff", [.5, 1.75, 2.3].map(a => glanz(PX1 + a, PY)).join("")) + F("#fdfeff", [[-.1, .2, .17], [-.26, .36, .14], [-.1, .5, .18], [-.3, .66, .17], [-.12, .8, .19], [-.34, .95, .2], [-.06, 1.02, .2], [-.6, 1.05, .14]].map(([a, b, k]) => `M${f(PX1 + a - k)} ${f(PY + b)}a${k} ${k} 0 1 0 ${2 * k} 0a${k} ${k} 0 1 0 ${-2 * k} 0Z`).join("")) + "</g>" + rahmen(PY) + "</g></g>";
  const korb = F(stahl, q([s1 - .07, -1.95, .14, 1.95], [s2 - .07, -1.95, .14, 1.95])) + F("#4a4852", q([s1 - .2, -1.62, .4, .46], [s2 - .2, -1.62, .4, .46])) + F("#85838c", q([s1 - .2, -1.62, .4, .1], [s2 - .2, -1.62, .4, .1])) + F(tief, q([l + .08, -1, r - l - .16, 1]));
  const vorn = F(dunkel, q([l + .2, .04, r - l - .4, .14])) + F(tief, q([l + .2, .11, r - l - .4, .07])) + F(grund, q([l, -.64, r - l, .7])) + F(hell, q([l, -.64, r - l, .11])) + F(dunkel, q([l, -.06, r - l, .12], ...[1, 2, 3].map(i => [l + i * (r - l) / 4, -.5, .05, .44]))) + F(grund, q(...[0, 1, 2, 3, 4].map(i => [l + i * (r - l - .1) / 4, -1, .1, .4]))) + F(hell, q([l - .06, -1.08, r - l + .12, .12])) + F(dunkel, q([l - .06, -.97, r - l + .12, .05]));
  const eimer = F("#6f8ba6", `M${f(r - .84)} ${f(PB - 1)}h.56l-.08 .6h-.4Z`) + F("#8fa8bf", `M${f(r - .84)} ${f(PB - 1)}h.2l-.02 .6h-.1Z`) + F("#fdfeff", [[-.74, -1.02, .12], [-.56, -1.08, .14], [-.38, -1.02, .12]].map(([a, b, k]) => `M${f(r + a - k)} ${f(PB + b)}a${k} ${k} 0 1 0 ${2 * k} 0a${k} ${k} 0 1 0 ${-2 * k} 0Z`).join(""));
  return `<g class="bt-putzer">${blank}${buero}<g class="k-ohne">${ausleger(s1, -1)}${ausleger(s2, 1)}</g><clipPath id="bt-pz-seil"><path d="${rechteck(l - 2, dach - .92, r - l + 4, 50)}"/></clipPath><g clip-path="url(#bt-pz-seil)"><g class="bt-gondel"><g class="k-ohne">${linie("#6f6c75", .09, `M${f(s1)} ${f(PB - 60)}V${f(PB - 1.9)}M${f(s2)} ${f(PB - 60)}V${f(PB - 1.9)}`)}</g>${scheibe}${korb}<g class="bt-geht">${am(f(PFX), f(PB), PG, mann)}</g>${vorn}${eimer}</g></g></g>`; })();

// ---- Papierflieger aus dem 20. OG: ein gefaltetes Amtsschreiben mit Stempel. Der Kollege lehnt noch im Fenster, neben sich den Stapel Nachschub.
//      Erst Schwung, eine kleine Schleife über Turm B, dann gleitet das Blatt in leichten Wellen nach rechts davon.
const FENSTER = zelle(A, ETAGE, 5), FT = 13, FV = .9;                               // Fenster, Sekunden je Runde, Vorlauf
const fl_ = (c, d) => `<path fill="${c}" d="${d}"/>`, li_ = (c, w, d) => `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
const FALTBLATT = (() => { const F = fl_, linie = li_, g = Math.PI / 180, [gier, hoch, v] = [15 * g, 30 * g, Math.tan(15 * g)];
  // räumlich gebaut und schräg von oben gesehen: x = nach vorn, y = zum Betrachter, z = nach oben; die Flügel stehen leicht V-förmig
  const roh = (x, y, z) => { const d = x * Math.sin(gier) + y * Math.cos(gier); return [x * Math.cos(gier) - y * Math.sin(gier), d * Math.sin(hoch) - z * Math.cos(hoch)]; }, n = roh(2.5, 0, 0), k = roh(-2.3, 0, 0), a = -Math.atan2(n[1] - k[1], n[0] - k[0]);
  const P = (x, y, z = Math.abs(y) * v) => { const [X, Y] = roh(x, y, z); return `${f(1.2 * (X * Math.cos(a) - Y * Math.sin(a)))} ${f(1.2 * (X * Math.sin(a) + Y * Math.cos(a)))}`; }, form = (...p) => "M" + p.join("L") + "Z";
  const N = P(2.5, 0), K = P(-2.3, 0), hinten = y => P(-2.3 - .16 * Math.abs(y), y);                // Nase, Heck, Hinterkante der Flügel
  const kante = (x, t) => -t * (2.5 - x) / 5.1 * 1.78;                                              // Flügelbreite an der Stelle x (t = Anteil)
  const zeilen = [[-2, .2, .68], [-1.72, .2, .66], [-1.44, .2, .42], [-.9, .2, .7], [-.62, .2, .66], [-.34, .2, .6]].map(([x, e, b]) => `M${P(x, kante(x, e))}L${P(x, kante(x, b))}`).join("");
  const kreis = (x, y, r) => form(...Array.from({ length: 14 }, (_, i) => P(x + r * Math.cos(i / 7 * Math.PI), y + r * Math.sin(i / 7 * Math.PI))));
  return F("#fbfbf8", form(N, K, hinten(-1.78))) + F("#dde4ec", form(N, hinten(-1.3), hinten(-1.78))) + linie("#8f9bab", .11, zeilen) + F("#c8102e", kreis(-1.5, -1.04, .36) + kreis(-1.5, -1.04, .25)).replace("<path ", '<path fill-rule="evenodd" ') + linie("#c8102e", .1, [0, 1, 2].map(i => i * Math.PI / 3).map(w => `M${P(-1.5 + .28 * Math.cos(w), -1.04 + .28 * Math.sin(w))}L${P(-1.5 - .28 * Math.cos(w), -1.04 - .28 * Math.sin(w))}`).join(""))
    + F("#8c9cb2", form(N, K, P(-2.1, 0, -1.1))) + F("#66768e", form(N, K, P(-2.2, 0, -.56))) + F("#d5dde7", form(N, K, hinten(1.78))) + F("#b7c3d2", form(N, hinten(1.2), hinten(1.78))); })();
const WERFER = { mantel: "#6f8fb3", hose: "#4b5261", haut: "#e0b48d", haar: "#4a3a2e", brille: true, schatten: false, beine: "", armV: [1.82, -4.3], armH: [1.1, -2.12], vorn: fl_("#a5414c", pfad("M.12 -3.86L.34 -3.88L.5 -2.9L.34 -2.66L.16 -2.9Z")) };
const FLIEGER = (() => {
  // der Werfer: lehnt über der Brüstung, der Arm schwingt beim Wurf nach vorn
  const F = fl_, wx = FENSTER.x + .62, wy = FENSTER.y + A.gh, G = .5, mann = figur({ ...WERFER, klV: "bt-wurf" });
  const fenster = F("#fddc93", rechteck(FENSTER.x + .07, FENSTER.y + .13, A.cw - .14, A.gh - .13)) + am(f(wx), f(wy + 2.02 * G), G, mann) + F("#efe7dc", rechteck(FENSTER.x - .1, wy - .04, A.cw + .2, .2));
  const stapel = F("#fdfcf9", rechteck(FENSTER.x - .1, wy - .36, .5, .34)) + F("#c9d1da", rechteck(FENSTER.x + .22, wy - .36, .18, .34) + rechteck(FENSTER.x - .1, wy - .24, .5, .04) + rechteck(FENSTER.x - .1, wy - .13, .5, .04));
  return fenster + stapel + `<g class="bt-flieger">${FALTBLATT}</g>`; })();
// Für den Kalender näher heran: Der Werfer schaut seinem Blatt nach, in den Fenstern daneben hebt die Jury ihre Wertungstafeln. Zwei frühere Versuche
// liegen auf Turm B. Ausgeschnitten wird auf den unsichtbaren Rahmen, alles andere zählt dabei nicht mit.
const FLIEGER_KAL = (() => { const F = fl_, y = FENSTER.y + A.gh, licht = c => F("#fddc93", rechteck(A.sx[c] + .07, FENSTER.y + .13, A.cw - .14, A.gh - .13)), bank = c => F("#efe7dc", rechteck(A.sx[c] - .1, y - .04, A.cw + .2, .2));
  const jury = (c, o, zahl, w, dx = -.12) => { const G = .6; return licht(c) + am(f(A.sx[c] + A.cw / 2 + dx), f(y + 2.02 * G), G, `<g transform="translate(.22 -6) rotate(${w})">${F("#b5aea4", rechteck(-.74, -.62, 1.48, 1.3))}${F("#fdfcf9", rechteck(-.74, -.66, 1.44, 1.26))}${li_("#3d3934", .19, zahl)}</g>` + figur({ schatten: false, beine: "", armV: [.84, -5.22], armH: [-.42, -5.22], ...o })) + bank(c); };
  const G = .74, wurf = am(f(FENSTER.x + .5), f(y), G, `<g transform="rotate(7)"><g transform="translate(0 2.02)">${figur({ ...WERFER, armH: [.98, -2.3], klV: "bt-wurfk" })}</g></g>`), stapel = F("#fdfcf9", rechteck(FENSTER.x - .08, y - .4, .44, .38)) + F("#c9d1da", rechteck(FENSTER.x + .2, y - .4, .16, .38) + rechteck(FENSTER.x - .08, y - .28, .44, .04) + rechteck(FENSTER.x - .08, y - .15, .44, .04));
  const liegt = (x, y, w, s) => `<g transform="translate(${x} ${y}) rotate(${w}) scale(${s})"><use href="#fu-turmflieger-blatt"/></g>`;
  return `<path fill="none" d="${rechteck(711.8, 14, 13, 7.33)}"/><g class="k-ohne">` + liegt(726.1, 13.9, 14, .3) + liegt(725.1, 20.9, 62, .27)
    + jury(2, { mantel: "#8a7f78", hose: "#4b5261", haut: "#e8c9a8", haar: "#8f8982", bart: "kurz", brille: true }, "M.14 .36V-.38L-.3 .12H.34", -5) + jury(3, { mantel: "#b0605f", haut: "#f0d3b8", haar: "#6a432c", kopf: "lang" }, "M.24 -.16a.23 .22 0 1 0 -.46 0a.23 .22 0 1 0 .46 0V.06Q.22 .36 -.14 .37", 3) + jury(4, { mantel: "#5f8a7c", haut: "#b9835c", haar: "#2f2728", kopf: "dutt" }, "M-.44 -.24L-.26 -.38V.37M.26 -.38C.02 -.38 -.02 -.18 -.02 0C-.02 .18 .02 .37 .26 .37C.5 .37 .54 .18 .54 0C.54 -.18 .5 -.38 .26 -.38", -3, -.2)
    + licht(5) + wurf + bank(5) + stapel + `<g class="bt-fliegerk"><g id="fu-turmflieger-blatt">${FALTBLATT}</g></g></g>`; })();
// Flugbahn als Keyframes: Lage, Neigung (die Nase folgt der Bahn) und beim Wurf von klein auf groß, weil das Blatt aus dem Fenster auf uns zu kommt
const FLUG = (() => { const p = [], [x0, y0] = [FENSTER.x + 1.5, FENSTER.y - .5], [cx, cy, R] = [731.2, 3.7, 3.3];
  const zug = (a, b, c, d, t0, t1, n, e = u => u) => { for (let i = 0; i < n; i++) { const u = e(i / n), w = 1 - u, k = [w ** 3, 3 * w * w * u, 3 * w * u * u, u ** 3], q = [0, 1].map(j => k[0] * a[j] + k[1] * b[j] + k[2] * c[j] + k[3] * d[j]), r = [0, 1].map(j => 3 * w * w * (b[j] - a[j]) + 6 * w * u * (c[j] - b[j]) + 3 * u * u * (d[j] - c[j])); p.push([t0 + (t1 - t0) * i / n, ...q, Math.atan2(r[1], r[0]) * 180 / Math.PI]); } };
  zug([x0, y0], [x0 + 2.4, y0 - 4], [cx - 7.6, cy + R + .5], [cx, cy + R], 0, 1.3, 7, u => 1 - (1 - u) ** 1.5);
  for (let i = 0; i < 16; i++) { const t = i / 16, w = t * 2 * Math.PI + .42 * Math.sin(t * 2 * Math.PI); p.push([1.3 + 1.6 * t, cx + R * Math.sin(w) + 1.6 * t, cy + R * Math.cos(w), -w * 180 / Math.PI]); }
  const e = [cx + 1.6, cy + R]; zug(e, [e[0] + 4, e[1]], [e[0] + 5, e[1] - 2], [e[0] + 8, e[1] - .6], 2.9, 4.9, 4); zug([e[0] + 8, e[1] - .6], [e[0] + 11, e[1] + .8], [e[0] + 12, e[1] + 3.6], [e[0] + 16, e[1] + 3.6], 4.9, 7.3, 5); zug([e[0] + 16, e[1] + 3.6], [e[0] + 20, e[1] + 3.6], [e[0] + 22, e[1] + 6], [e[0] + 27, e[1] + 9], 7.3, 10, 5);
  const z = p[p.length - 1]; p.push([10, e[0] + 27, e[1] + 9, z[3] + 2]);
  const s = (t, mehr, x, y, w, k = "") => `${f(t / FT * 100)}%{${mehr}transform:translate(${f(x)}px,${f(y)}px) rotate(${f(w)}deg)${k}}`, [, sx, sy, sw] = p[0], l = p[p.length - 1];
  return `0%{opacity:0;transform:translate(${f(sx)}px,${f(sy)}px) rotate(${f(sw)}deg) scale(.3)}` + s(.12, "opacity:1;", p[0][1] * .6 + p[1][1] * .4, p[0][2] * .6 + p[1][2] * .4, sw, " scale(.45)") + p.slice(1).map(([t, x, y, w], i) => s(t, t >= 9.2 && t < 9.9 ? "opacity:1;" : "", x, y, t > 2.89 ? w - 360 : w, ` scale(${f(Math.min(1, .55 + i * .15))})`)).join("") + `${f(10.4 / FT * 100)}%,100%{opacity:0;transform:translate(${f(l[1] + 1.5)}px,${f(l[2] + 1)}px) rotate(${f(l[3] - 360)}deg) scale(1)}`; })();

// ---- Zwei Teile: was ruht, steht als Bild in docs/bilder/szene/tuerme-*.svg (werkzeuge/szene-bauen.mjs); was sich bewegt (Lichter,
//      Warnleuchten, Menschen auf dem Balkon), liegt als kleine Zeichnung darüber. Die Häuser der Stadt stehen als eigenes Bild davor.
// Der Balkon ohne Leute: auskragende Betonplatte auf einer Konsole, Standaschenbecher, warmes Licht hinter der Balkontür
function balkonplatte(m) {
  const { N, S, AB, E } = stoffe(m), b = 707 - BL;
  m.f(m.T.glas.warm, re(A.x + .12, TUER.y + .13, TUER.x + A.cw - .19 - A.x, A.gh - .13)).f(mix(m.T.glas.warm, N.grund, .5), re(TUER.x + A.cw * .5 - .03, TUER.y + .13, .06, A.gh - .13));
  m.f(AB.grund, poly([BL + .9, BODEN + .3], [707, BODEN + .3], [707, BODEN + 1.6])).f(AB.schatten, re(BL + .25, BODEN + .3, b - .25, .1));
  m.f(N.grund, re(BL, BODEN, b, .32)).f(N.licht, re(BL, BODEN, b, .1)).f(S.grund, re(BL, BODEN + .1, .2, .22)).f(N.schatten, re(BL + .2, BODEN + .24, b - .2, .08));
  m.f(E.grund, re(BL + .38, BODEN - .8, .08, .8), re(BL + .24, BODEN - .95, .36, .18)).f(E.licht, re(BL + .24, BODEN - .95, .12, .18));
  if (m.schnee) m.schneekante([[BL - .05, 707, BODEN]], .2).schneekante([[BL + .22, BL + .62, BODEN - .95]], .14);
}
export const tuermeBild = v => { const m = maler(v, "links", "bt"), { N, AB, G } = stoffe(m);
  // Flachbau zwischen den Türmen (schaut nur zwischen den Häusern der Stadt hervor)
  m.f(N.grund, re(703.5, 53.4, 36, 6.6)).f(G[1], re(704.2, 54.4, 34.6, .9), re(704.2, 56.4, 34.6, .9)).f(N.glanz, re(703.3, 53.2, 36.4, .24));
  dach(m); fassade(m, A, [[3, 9.5], [12, 13.6], [25, 31], [33.5, 34.6]]); fassade(m, BT, [[-2, 2.5], [11, 16.5], [18.5, 20], [31, 34]]);
  if (m.schnee) m.schneekante([[ax + .1, ax + A.w + A.s - .1, A.oben], [bx + .1, bx + BT.w + BT.s - .1, BT.oben]], .3);
  balkonplatte(m);
  const dunst = m.schnee ? "#eef1f5" : "#fdf1e4";                                     // zum Boden hin verschwinden die Türme im Morgendunst
  m.roh(`<defs><linearGradient id="bt-dunst" x1="0" y1="28" x2="0" y2="58" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${dunst}" stop-opacity="0"/><stop offset="1" stop-color="${dunst}" stop-opacity=".42"/></linearGradient></defs><path fill="url(#bt-dunst)" d="M${ax} 28h${f(A.w + A.s)}v32H${ax}ZM${bx} 28h${f(BT.w + BT.s)}v32H${bx}Z"/>`);
  return m.svg(); };
export const BONI_LEBEN = `<defs><linearGradient id="bt-fg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`
  + `<g class="bt-a">${lichter(A)}</g><g class="bt-b">${lichter(BT)}</g>${BAUM}` + WARN + BALKON;
export const BONI_SVG = `<svg class="bt" viewBox="0 0 1280 60">${BONI_LEBEN}</svg>`;

export const BONI_CSS = `
.bt-licht{fill:#fddc93;fill-opacity:.88}.bt-baum{display:none}
.intro:not([data-wetter="sonne"]) .bt-mehr{fill:#f8d98f}.intro[data-wetter="sonne"] .bt-mehr{display:none}
.bt-an{animation:bt-an .5s ease var(--v) both}.bt-aus{animation:bt-an .5s ease var(--v) reverse both}
.bt-flack{animation:bt-flack var(--d) steps(1,end) var(--v) infinite}
@keyframes bt-an{from{opacity:0}to{opacity:1}}
@keyframes bt-flack{0%,44%{opacity:0}45%,88%{opacity:1}89%,100%{opacity:0}}
.bt-warn{fill:#e8463c;animation:bt-warn 2.6s ease-in-out infinite}.bt-hof{opacity:.22}
@keyframes bt-warn{0%,100%{opacity:.25}10%,24%{opacity:1}34%{opacity:.25}}
.intro[data-fest~="tannenbaum"] .bt-baum{display:inline;animation:bt-an .8s ease 2.4s both}
.intro[data-fest~="tannenbaum"] .bt-b .bt-licht{display:none}
.bt-m,.bt-kopf,.bt-kopf2,.bt-arm,.bt-arm2,.bt-zig,.bt-bech,.bt-geste,.bt-zopf,.bt-wisch{transform-box:view-box}
.bt-m{animation:bt-wiegen var(--d) ease-in-out infinite alternate}
@keyframes bt-wiegen{from{transform:rotate(-1.4deg)}to{transform:rotate(1.7deg)}}
.bt-arm,.bt-zig{animation:bt-zug ${TAKT}s cubic-bezier(.45,0,.3,1) var(--v) infinite}
@keyframes bt-zug{0%,8%{transform:rotate(0deg)}19%,31%{transform:rotate(var(--w))}43%,66%{transform:rotate(0deg)}69%{transform:rotate(calc(var(--w) * -.05))}71%{transform:rotate(0deg)}73%{transform:rotate(calc(var(--w) * -.04))}76%,100%{transform:rotate(0deg)}}
.bt-kopf{animation:bt-kopf ${TAKT}s ease-in-out var(--v) infinite}
@keyframes bt-kopf{0%,40%{transform:rotate(0deg)}48%,60%{transform:rotate(var(--k))}70%,82%{transform:rotate(0deg)}86%{transform:rotate(calc(var(--k) * -.5))}90%{transform:rotate(0deg)}94%{transform:rotate(calc(var(--k) * -.4))}98%,100%{transform:rotate(0deg)}}
.bt-glut{fill:#f9822f;transform-box:fill-box;transform-origin:50% 50%;animation:bt-glut ${TAKT}s ease-in-out var(--v) infinite}
@keyframes bt-glut{0%,19%{transform:scale(1);opacity:.7}23%,29%{transform:scale(1.6);opacity:1}37%,100%{transform:scale(1);opacity:.7}}
.bt-faden{fill:none;stroke:url(#bt-fg);stroke-width:.08;stroke-linecap:round;transform-box:fill-box;transform-origin:50% 100%;animation:bt-faden 1.9s ease-in-out infinite alternate,bt-fadenweg ${TAKT}s linear var(--v) infinite}
@keyframes bt-faden{from{transform:skewX(-9deg) scaleY(.94)}to{transform:skewX(11deg) scaleY(1.1)}}
@keyframes bt-fadenweg{0%,6%{opacity:1}9%,43%{opacity:0}50%,100%{opacity:1}}
.bt-hauch{fill:#fdfcfa;opacity:0;transform-box:fill-box;transform-origin:50% 50%;animation:bt-hauch ${TAKT}s ease-out var(--v) infinite}
@keyframes bt-hauch{0%,47%{opacity:0;transform:translate(0,0) scale(.3)}50%{opacity:.85;transform:translate(calc(var(--s) * .15px),-.15px) scale(.6)}
  63%{opacity:.55;transform:translate(calc(var(--s) * .55px),-1.3px) scale(1.8)}78%{opacity:.25;transform:translate(calc(var(--s) * .4px + .7px),-2.6px) scale(2.7)}90%,100%{opacity:0;transform:translate(calc(var(--s) * .3px + 1.6px),-3.7px) scale(3.3)}}
/* Kaffeerunde: Schluck (Arm hoch, Becher kippt, Kopf leicht zurück), danach erzählen, nicken, lachen */
.bt-lacht{animation:bt-lachen ${PAUSE}s ease-in-out var(--v) infinite}
@keyframes bt-lachen{0%,70%{transform:translateY(0)}72%{transform:translateY(-0.15px)}74%{transform:translateY(0)}76%{transform:translateY(-0.13px)}78%{transform:translateY(0)}80%{transform:translateY(-0.08px)}82%,100%{transform:translateY(0)}}
.bt-arm2,.bt-bech{animation:bt-schluck ${PAUSE}s cubic-bezier(.45,0,.3,1) var(--v) infinite}
@keyframes bt-schluck{0%,5%{transform:rotate(0deg)}15%,19%{transform:rotate(calc(var(--w) * .93))}22%,27%{transform:rotate(var(--w))}39%,100%{transform:rotate(0deg)}}
.bt-kopf2{animation:bt-kopf2 ${PAUSE}s ease-in-out var(--v) infinite}
@keyframes bt-kopf2{0%,17%{transform:rotate(0deg)}22%,27%{transform:rotate(var(--k))}35%,50%{transform:rotate(0deg)}54%{transform:rotate(calc(var(--k) * -.7))}58%{transform:rotate(0deg)}62%{transform:rotate(calc(var(--k) * -.6))}66%,70%{transform:rotate(0deg)}75%,80%{transform:rotate(calc(var(--k) * .8))}86%,100%{transform:rotate(0deg)}}
.bt-geste{animation:bt-geste ${PAUSE}s ease-in-out var(--v) infinite}
@keyframes bt-geste{0%,42%{transform:rotate(0deg)}48%{transform:rotate(var(--g))}52%{transform:rotate(calc(var(--g) * .6))}56%{transform:rotate(var(--g))}60%{transform:rotate(calc(var(--g) * .7))}64%{transform:rotate(calc(var(--g) * .95))}72%,100%{transform:rotate(0deg)}}
.bt-zopf{animation:bt-zopf 3.1s ease-in-out infinite alternate}
@keyframes bt-zopf{from{transform:rotate(-7deg)}to{transform:rotate(8deg)}}
.bt-dampf{fill:none;stroke:url(#bt-fg);stroke-width:.09;stroke-linecap:round;transform-box:fill-box;transform-origin:50% 100%;animation:bt-faden 2.3s ease-in-out infinite alternate,bt-dampfweg ${PAUSE}s linear var(--v) infinite}
@keyframes bt-dampfweg{0%,4%{opacity:.9}7%,40%{opacity:0}47%,100%{opacity:.9}}
.bt-gondel{animation:bt-gondel ${PD}s ease-in-out ${PV}s infinite both}
@keyframes bt-gondel{${GESCHOSSE.map((n, i) => { const p = a => f((i + a) / GESCHOSSE.length * 100), y = k => f((GESCHOSSE[0] - k) * BT.fh), m = GESCHOSSE[i + 1]; return (i ? `${p(-.12)}%,` : "0%,") + (m ? `${p(.6)}%` : "100%") + `{transform:translateY(${y(n)}px)}`; }).join("")}}
.bt-geht{animation:bt-geht ${PT}s ease-in-out ${PV}s infinite both}
@keyframes bt-geht{0%,2%{transform:translateX(${f(PWEG)}px)}52%,62%{transform:translateX(0)}88%,100%{transform:translateX(${f(PWEG)}px)}}
.bt-wisch{animation:bt-wisch ${PT}s ease-in-out ${PV}s infinite both}
@keyframes bt-wisch{0%,53%{transform:rotate(0deg)}62%,84%{transform:rotate(56deg)}96%,100%{transform:rotate(0deg)}}
.bt-matt{animation:bt-matt ${PT}s linear ${PV}s infinite both}
@keyframes bt-matt{0%,55.9%{opacity:1}56%,89%{opacity:0}94%,100%{opacity:1}}
.bt-bahn{animation:bt-bahn ${PT}s ease-in-out ${PV}s infinite both}
@keyframes bt-bahn{0%,2%{transform:translateX(${f(PWEG + .1)}px)}52%,88%{transform:translateX(0)}88.1%,100%{transform:translateX(${f(PWEG + .1)}px)}}
.bt-blank{animation:bt-blank ${PD}s steps(1,end) ${PV}s infinite both}
@keyframes bt-blank{0%{transform:translateY(0)}${GESCHOSSE.map((n, i) => `${f((i + .56) / GESCHOSSE.length * 100)}%{transform:translateY(${f((GESCHOSSE[0] - n + 1) * BT.fh)}px)}`).join("")}}
.bt-flieger{animation:bt-flieger ${FT}s linear ${FV}s infinite both}
@keyframes bt-flieger{${FLUG}}
.bt-wurf{animation:bt-wurf ${FT}s ease-out ${FV}s infinite both}
@keyframes bt-wurf{0%{transform:rotate(-58deg)}1.6%,18%{transform:rotate(0deg)}24%,80%{transform:rotate(38deg)}97%{transform:rotate(-64deg)}100%{transform:rotate(-58deg)}}
`;

// ---- Für den Fundstück-Kalender (über intro-funde.mjs): die Türme als ruhiges Bild (docs/bilder/kalender-tuerme.svg, ohne
//      Bewegung) als Hintergrund der Stücke an den Türmen, dazu die Turm-Szenen putzer und flieger als eigene Bilder.
//      Regeln und Keyframes kommen aus BONI_CSS, damit Kalender und Startbild gleich laufen.
export const TUERME_RAHMEN = [698, -1, 44, 61.5];                                   // Ausschnitt des Bilds in Einheiten des Stadtbands
export const TUERME_BILD = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${TUERME_RAHMEN.join(" ")}" width="${TUERME_RAHMEN[2] * 8}" height="${TUERME_RAHMEN[3] * 8}">`
  + `<style>.bt-licht{fill:#fddc93;fill-opacity:.88}.bt-baum,.bt-raucher,.bt-kaffee,.bt-putzer,.bt-flieger,.bt-schnee,.bt-mehr,.bt-flack,.bt-warn,.bt-hof{display:none}</style>${tuermeBild("sommer")}${BONI_LEBEN}</svg>\n`;
// dasselbe ohne die Lichter in Turm B (docs/bilder/kalender-tuerme-b.svg) – für Bilder aus Fenstern, die im Startbild die übrigen Lichter dort ausschalten
export const TUERME_BILD_B = TUERME_BILD.replace("</style>", ".bt-b .bt-licht{display:none}</style>");
const regel =(sel, neu = sel) => { const i = BONI_CSS.lastIndexOf(sel + "{"); if (i < 0) throw new Error(`intro-boni.mjs: Regel „${sel}“ fehlt`); return neu + BONI_CSS.slice(i + sel.length, BONI_CSS.indexOf("}", i) + 1); };
const bewegung = (...namen) => namen.map(n => { const m = new RegExp(`@keyframes ${n}\\{(?:[^{}]*\\{[^{}]*\\})*[^{}]*\\}`).exec(BONI_CSS); if (!m) throw new Error(`intro-boni.mjs: Keyframes „${n}“ fehlen`); return m[0]; }).join("\n");
export const BONI_BILDER = {
  putzer: { o: "turm", m: PUTZER, c: [regel(".bt-gondel"), regel(".bt-geht"), ".bt-wisch{transform-box:view-box}" + regel(".bt-wisch"), regel(".bt-matt"), regel(".bt-bahn"), regel(".bt-blank"), bewegung("bt-gondel", "bt-geht", "bt-wisch", "bt-matt", "bt-bahn", "bt-blank")].join("\n"), z: 3 },
  // Der Papierflieger aus dem 20. OG; im Kalender steht er näher am Geschehen (FLIEGER_KALENDER)
  flieger: { o: "turm", m: FLIEGER, c: [regel(".bt-flieger"), regel(".bt-wurf"), bewegung("bt-flieger", "bt-wurf")].join("\n"), z: 3 },
};

// Der Papierflieger im Kalender: nah an den Fenstern, aus denen er kommt, drei aus dem Büro halten Wertungstafeln hoch
export const FLIEGER_KALENDER = { bild: FLIEGER_KAL, zeit: 2.3, css: `.bt-fliegerk{animation:bt-fliegerk 10s linear infinite}@keyframes bt-fliegerk{${[[0, 718.3, 17.5, -30, .34], [3, 718.9, 16.9, -30, .44], [10, 720.4, 15.9, -22, .55], [18, 721.7, 15.35, -10, .58], [28, 722.7, 15.3, 4, .58], [38, 723.6, 15.5, 0, .58], [48, 724.9, 15, -16, .58], [60, 727.4, 13.7, -20, .58], [72, 730.5, 12.8, -12, .58]].map(([p, x, y, w, s]) => `${p}%{opacity:${p ? 1 : 0};transform:translate(${x}px,${y}px) rotate(${w}deg) scale(${s})}`).join("")}73%,100%{opacity:0;transform:translate(718.3px,17.5px) rotate(-30deg) scale(.34)}}
.bt-wurfk{transform-box:view-box;animation:bt-wurfk 10s ease-out infinite}@keyframes bt-wurfk{0%{transform:rotate(-58deg)}3%,30%{transform:rotate(0deg)}40%,82%{transform:rotate(34deg)}96%{transform:rotate(-64deg)}100%{transform:rotate(-58deg)}}` };

// Läuft im Browser: Auf dem Balkon stehen je Aufruf die Raucher oder die Kaffeerunde (?boni=raucher / ?boni=kaffee,
// ?boni=aus = niemand). Weitere Szenen an den Türmen (putzer, flieger) kommen über die Fundstücke des Tages dazu.
export function boniSzene(intro, q) {
  const teile = q.has("boni") ? q.get("boni").split(",") : [];
  if (!teile.some(t => t === "raucher" || t === "kaffee" || t === "aus")) teile.push(Math.random() < .5 ? "raucher" : "kaffee");
  intro.dataset.boni = teile.join(" ");
  // Wer heute nicht auf dem Balkon steht, kommt ganz aus der Seite: Verstecktes rechnete der Browser sonst trotzdem bei jedem Bild mit.
  ["raucher", "kaffee"].forEach(t => { if (!teile.includes(t)) intro.querySelectorAll(".bt-" + t).forEach(x => x.remove()); });
}

// Maße der Türme für die Fundstücke (werkzeuge/funde/tuerme.mjs)
export { A, BT, zelle, SOCKEL, KRONE, BODEN, BL, ETAGE, MAST, rechteck };
