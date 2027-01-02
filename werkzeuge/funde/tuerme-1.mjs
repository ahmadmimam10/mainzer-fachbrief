// Fundstücke an den Bonifaziustürmen. Sie liegen im Stadtband hinter den Häusern (wie die Türme selbst); die Maße
// kommen aus intro-boni.mjs: A = hoher Turm links (x 707…720,8, Dach y 8,6), BT = Turm rechts (x 724,2…736,1, Dach y 14,4).
// zelle(turm, geschoss, spalte) liefert ein Fenster (Geschoss 1 = unten, Spalte 0 = links).
import { A, BT, zelle, MAST, rechteck, FLIEGER_KALENDER } from "../intro-boni.mjs";
import { f, am, dreh, pfad, misch, imSchatten, figur, kopfbild, HAUT, beinbild, schuhbild, hand, kreis, L, F, E } from "./hilfen.mjs";
import { storch, kraehe } from "./tiere.mjs";

const ao = A.oben - .08, bo = BT.oben - .08;                                      // Dachkanten

// ---- Erleuchtete Fenster ----
// Jedes Fenster hat drei Scheiben (die Pfosten dazwischen bleiben frei). Scheibe k = 1 … 15 zählt in Turm B von links nach rechts durch:
// So lassen sich Bilder feiner zeichnen als mit ganzen Fenstern. Die Eckscheiben laufen wie das Glas bis in die Rundung.
const TEIL = [0, .36, .68, 1];
const scheibe = (t, n, k, von = .13, hoch = t.gh - .13) => { const c = (k - 1) / 3 | 0, i = (k - 1) % 3, z = zelle(t, n, c), a = i ? z.x + t.cw * TEIL[i] + .04 : c ? z.x : t.x + .14, e = i < 2 ? z.x + t.cw * TEIL[i + 1] - .04 : c < t.spalten - 1 ? z.x + t.cw : t.x + t.w - .24;
  return rechteck(a, z.y + von, e - a, hoch); };
const fenster = (t, n, c) => [1, 2, 3].map(i => scheibe(t, n, c * 3 + i)).join("");
const mitte = (t, n, k) => { const z = zelle(t, n, (k - 1) / 3 | 0), i = (k - 1) % 3; return [z.x + t.cw * (TEIL[i] + TEIL[i + 1]) / 2, z.y + t.gh]; };
// reihen = { Geschoss: [[von, bis], …] } in Scheiben → Liste [n, k]
const scheiben = reihen => Object.entries(reihen).flatMap(([n, l]) => l.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => [+n, a + i])));
// Was im Büro am Fenster steht: 1 Bildschirm, 2 Topfpflanze, 3 Aktenordner, 4 Lampe
const kram = (t, n, k, was) => { const [x, y] = mitte(t, n, k), p = (...l) => l.map(([a, b, w, h]) => rechteck(x + a, y - b, w, h)).join("");
  return [0, p([-.17, .36, .34, .22], [-.03, .14, .06, .14]), p([-.07, .16, .14, .16]) + `M${f(x)} ${f(y - .14)}Q${f(x - .24)} ${f(y - .2)} ${f(x - .2)} ${f(y - .42)}Q${f(x - .04)} ${f(y - .36)} ${f(x)} ${f(y - .2)}Q${f(x + .02)} ${f(y - .46)} ${f(x + .18)} ${f(y - .5)}Q${f(x + .22)} ${f(y - .22)} ${f(x)} ${f(y - .14)}Z`,
    p([-.18, .3, .08, .3], [-.08, .34, .08, .34], [.02, .28, .08, .28]), p([-.1, .04, .2, .04], [-.02, .32, .04, .3]) + `M${f(x - .14)} ${f(y - .28)}L${f(x - .05)} ${f(y - .46)}H${f(x + .05)}L${f(x + .14)} ${f(y - .28)}Z`][was]; };
// Licht im Büro: Grundton, hell unter der Decke, unten die Umrisse auf den Fensterbänken
const buero = (t, liste, [g, l, s], dinge = []) => F(liste.map(([n, k]) => scheibe(t, n, k)).join(""), g) + F(liste.map(([n, k]) => scheibe(t, n, k, .13, .26)).join(""), l)
  + (dinge.length ? F(dinge.map(([n, k, w]) => kram(t, n, k, w)).join(""), s) : "");
const PINK = ["#ec7f94", "#f8b3bd", "#c9546f"], GELB = ["#f7ce63", "#fde6a2", "#c28f3a"];

const DUNKEL = n => `.intro[data-funde~="${n}"] .bt-b .bt-licht{display:none}`;   // die übrigen Lichter in Turm B aus, damit das Bild zu erkennen ist

// Im Kalender-Vorschaubild steht oben links das Datum; bei Bildern aus Fenstern verdeckte es die oberste Reihe. Dort zwei Reihen Luft
// darüber (unsichtbar, zählt beim Einpassen mit); in der Großansicht ohne Datum fällt sie weg.
const luft = (n, oben, bild) => ({ bild: bild + `<path class="fu-${n}-luft" fill="none" d="${rechteck(BT.sx[2], zelle(BT, oben, 2).y - 2 * BT.fh + .13, BT.cw, BT.gh - .13)}"/>`, css: `.g-bild .fu-${n}-luft{display:none}` });

// ---- Herz ---- Ein Büro (rechter Bogen) brennt noch gewöhnlich gelb und stellt erst nach einem Augenblick um
const SPAET = scheiben({ 18: [[10, 12]] });
const HERZ = (() => { const alle = scheiben({ 18: [[3, 6], [10, 13]], 17: [[1, 15]], 16: [[2, 14]], 15: [[4, 12]], 14: [[7, 9]] }), rest = alle.filter(([n, k]) => !SPAET.some(([a, b]) => a === n && b === k));
  const [x, y] = mitte(BT, 16, 8), kopf = (a, h) => kreis(a, y - h, .13) + `M${f(a - .19)} ${f(y)}V${f(y - h + .3)}Q${f(a - .17)} ${f(y - h + .14)} ${f(a)} ${f(y - h + .14)}Q${f(a + .17)} ${f(y - h + .14)} ${f(a + .19)} ${f(y - h + .3)}V${f(y)}Z`;
  return buero(BT, rest, PINK, [[17, 2, 2], [17, 5, 1], [17, 11, 3], [17, 14, 4], [16, 3, 3], [16, 5, 4], [16, 12, 1], [15, 5, 1], [15, 11, 2], [18, 4, 2]])
    + `<path class="fu-hf-schlag" fill="#ffd9dc" d="${rest.map(([n, k]) => scheibe(BT, n, k)).join("")}"/>`
    + F(kopf(x - .22, .62) + kopf(x + .2, .68), "#a8405c")
    + buero(BT, SPAET, GELB, [[18, 11, 1]]) + `<g class="fu-hf-spaet">${buero(BT, SPAET, PINK, [[18, 11, 1]])}</g>`; })();

// ---- Smiley ---- zwinkert und streckt dabei die Zunge heraus. Halb heruntergelassene Jalousien runden Augen und Mund, der Lichtschein auf den
// Brüstungen verbindet die Reihen; hinter den Scheiben sieht man, wer das angestellt hat.
const SMILEY = (() => { const HELLGELB = ["#fbc945", "#ffe8a4"], ROT = ["#d9596a", "#e88a92"], DUNKLER = "#a8742a";
  // reihen = { Geschoss: [[von, bis, Teil], …] } in Scheiben; Teil: nichts = ganz, 1 = nur oben, -1 = nur unten hell
  const g = (reihen, [c, hell] = HELLGELB) => { const l = Object.entries(reihen).flatMap(([n, r]) => r.flatMap(([a, b, t]) => Array.from({ length: b - a + 1 }, (_, i) => [+n, a + i, t]))), h = (BT.gh - .13) / 2; return F(l.map(([n, k, t]) => scheibe(BT, n, k, t === -1 ? .13 + h : .13, t ? h : 2 * h)).join(""), c) + F(l.filter(x => x[2] !== -1).map(([n, k]) => scheibe(BT, n, k, .13, .24)).join(""), hell); };
  const schein = (l, c, o) => F(l.map(([n, a, b]) => { const x = mitte(BT, n, a)[0] - .25, y = zelle(BT, n, 0).y + BT.gh; return rechteck(x, y, mitte(BT, n, b)[0] - x + .25, BT.fh - BT.gh + .13); }).join(""), c, `opacity="${o}"`);
  const leute = l => F(l.map(([n, k, dx, h, arme]) => { const [x, y] = mitte(BT, n, k), a = x + dx; return kreis(a, y - h, .145) + `M${f(a - .23)} ${f(y)}V${f(y - h + .33)}Q${f(a - .21)} ${f(y - h + .17)} ${f(a)} ${f(y - h + .17)}Q${f(a + .21)} ${f(y - h + .17)} ${f(a + .23)} ${f(y - h + .33)}V${f(y)}Z` + arme.map(q => `M${f(a + q * .12)} ${f(y - h + .3)}L${f(a + q * .34)} ${f(y - h - .18)}L${f(a + q * .46)} ${f(y - h - .11)}L${f(a + q * .24)} ${f(y - h + .46)}Z`).join(""); }).join(""), DUNKLER);
  const auge = (a, b) => schein([[20, a, b], [19, a, b]], "#fbd978", ".62") + g({ 20: [[a, b, -1]], 19: [[a, b]], 18: [[a, b, 1]] });
  const mund = schein([[16, 2, 2], [16, 14, 14], [15, 4, 5], [15, 11, 12]], "#fbd978", ".62") + g({ 16: [[1, 1], [2, 2, -1], [14, 14, -1], [15, 15]], 15: [[2, 2, 1], [3, 3], [4, 4, -1], [12, 12, -1], [13, 13], [14, 14, 1]], 14: [[5, 5, 1], [6, 10], [11, 11, 1]] });
  const zunge = schein([[14, 7, 9]], "#cf5565", ".88") + g({ 14: [[7, 9, -1]], 13: [[7, 7, 1], [8, 8], [9, 9, 1]] }, ROT);
  return mund + auge(4, 6) + `<g class="fu-smiley-auf">${auge(10, 12)}</g><g class="fu-smiley-zu">${g({ 19: [[9, 13]] })}${zunge}</g>`
    + leute([[19, 5, -.06, .62, [1]], [14, 6, .1, .58, []], [14, 10, -.06, .62, [-1, 1]], [19, 11, .06, .6, [-1]]]); })();

// ---- Schlange ---- Spielfeld: Spalten 0 … 4, Geschosse 10 … 19; der Weg ist eine geschlossene Runde, ein Feld je Schritt
const WEG = (() => { const w = []; let [c, n] = [0, 10]; w.push([c, n]); for (const [r, z] of [["r", 4], ["o", 2], ["l", 3], ["o", 2], ["r", 3], ["o", 3], ["l", 2], ["o", 2], ["l", 2], ["u", 9]]) for (let i = 0; i < z; i++) { c += { r: 1, l: -1 }[r] || 0; n += { o: 1, u: -1 }[r] || 0; w.push([c, n]); } w.pop(); return w; })();
const SCHRITT = .32, LANG = 8, RUNDE = f(WEG.length * SCHRITT);
const SCHLANGE = (() => { const z0 = zelle(BT, 10, 0), N = WEG.length, [g, l, s] = ["#83b968", "#b3d995", "#55874a"], w = BT.cw, h = BT.gh - .13;
  // alle Teile sitzen im Feld (0, 0) … (w, h) und springen auf dem Weg von Fenster zu Fenster; der Kopf schaut in die Laufrichtung
  const feld = (d = "") => `<path fill="${g}" d="${[0, 1, 2].map(i => rechteck(w * TEIL[i] + (i && .04), 0, w * (TEIL[i + 1] - TEIL[i]) - (i && .04) - (i < 2 && .04), h)).join("")}"/>` + d;
  const schuppen = F([0, 1, 2].map(i => rechteck(w * TEIL[i] + (i && .04), 0, w * (TEIL[i + 1] - TEIL[i]) - (i && .04) - (i < 2 && .04), .24)).join(""), l) + F([.27, .8, 1.32].map(x => `M${f(x)} .36L${f(x + .17)} .58L${f(x)} .8L${f(x - .17)} .58Z`).join(""), s);
  const kopf = feld(F(rechteck(.04, .62, w - .04, .07), s) + F(kreis(1.2, .3, .17), "#fdfcf9") + F(kreis(1.25, .31, .09), "#2c2a2e")) + `<g class="fu-fs-zunge"><path fill="none" stroke="#d9455a" stroke-width=".1" d="M${f(w)} .66h.3l.2-.14M${f(w + .3)} .66l.2 .14"/></g>`;
  // Schwanz: Das dicke Ende zeigt immer zum nächsten Glied – liegend (nach links spiegelt sich das Feld), hinauf oder hinunter; die Fensterpfosten bleiben frei
  const halb = (P, x, s) => P.flatMap((p, i) => { const q = P[(i + 1) % P.length], a = s * (p[0] - x) >= 0, b = s * (q[0] - x) >= 0, m = [x, p[1] + (x - p[0]) / (q[0] - p[0]) * (q[1] - p[1])]; return a ? b ? [q] : [m] : b ? [m, q] : []; });
  const keil = (P, c) => F([0, 1, 2].map(i => halb(halb(P, w * TEIL[i] + (i && .04), 1), w * TEIL[i + 1] - (i < 2 && .04), -1)).filter(Q => Q.length > 2).map(Q => "M" + Q.map(q => q.map(f).join(" ")).join("L") + "Z").join(""), c);
  const schwanz = [["q", [[0, h * .36], [w, 0], [w, h], [0, h * .64]], [[0, h * .36], [w, 0], [w, .24], [0, h * .52]]], ["h", [[0, 0], [w, 0], [w * .62, h], [w * .38, h]], [[0, 0], [w, 0], [w * .91, .24], [w * .09, .24]]], ["r", [[w * .38, 0], [w * .62, 0], [w, h], [0, h]], [[w * .38, 0], [w * .62, 0], [w * .71, .24], [w * .29, .24]]]]
    .map(([k, P, Q]) => `<g class="fu-fs-${k}">${keil(P, g) + keil(Q, l)}</g>`).join("");
  const lage = k => { let t = "", vor; WEG.forEach(([c, n], i) => { const [C, M] = WEG[(i + 1) % N], da = +(k === (C !== c ? "q" : M > n ? "h" : "r")); if (da !== vor) t += `${f(i / N * 100)}%{opacity:${da}}`; vor = da; }); return `.fu-fs-${k}{animation:fu-fs-${k} ${RUNDE}s steps(1,end) var(--v) infinite}@keyframes fu-fs-${k}{${t}}`; };
  const x = c => f(BT.sx[c] - z0.x), y = n => f(-(n - 10) * BT.fh); let blick = 1;
  const weg = WEG.map(([c, n], i) => { const v = WEG[(i + 1) % N][0] - c; if (v) blick = v; return `${f(i / N * 100)}%{transform:translate(${f(+x(c) + (blick < 0 ? w : 0))}px,${y(n)}px) scale(${blick},1)}`; }).join("") + `100%{transform:translate(${x(0)}px,0px) scale(1,1)}`;
  const teile = Array.from({ length: LANG }, (_, i) => `<g class="fu-fs-teil" style="--v:${f(i * SCHRITT - RUNDE)}s">${i ? i === LANG - 1 ? schwanz : feld(schuppen) : kopf}</g>`).reverse().join("");
  // Äpfel: liegen da, bis der Kopf kommt, und beulen danach die Schlange aus, bis der Schwanz vorbei ist
  const apfel = (i, kl) => { const [c, n] = WEG[i], z = zelle(BT, n, c), a = z.x + w / 2, b = z.y + .62; return `<g class="${kl}">` + F(kreis(a, b + .04, .36, .34), "#d6485a") + F(`M${f(a - .36)} ${f(b + .04)}A.36 .34 0 0 0 ${f(a + .1)} ${f(b + .36)}Q${f(a - .2)} ${f(b + .2)} ${f(a - .2)} ${f(b - .24)}Q${f(a - .36)} ${f(b - .14)} ${f(a - .36)} ${f(b + .04)}Z`, "#ae3348") + F(`M${f(a)} ${f(b - .26)}Q${f(a + .06)} ${f(b - .52)} ${f(a + .32)} ${f(b - .46)}Q${f(a + .24)} ${f(b - .26)} ${f(a)} ${f(b - .26)}Z`, "#6f9a52") + `</g>`; };
  const p = i => f(i / N * 100), i1 = 12, i2 = 23;
  return { bild: `<g transform="translate(${f(z0.x)} ${f(z0.y + .13)})">${teile}</g>` + apfel(i1, "fu-fs-a1") + apfel(i2, "fu-fs-a2"),
    css: `.fu-fs-teil{animation:fu-fs-weg ${RUNDE}s steps(1,end) var(--v) infinite}@keyframes fu-fs-weg{${weg}}
${["q", "h", "r"].map(lage).join("")}
.fu-fs-zunge{opacity:0;animation:fu-fs-zunge 2.56s steps(1,end) infinite}@keyframes fu-fs-zunge{0%{opacity:0}60%{opacity:1}72%{opacity:0}80%{opacity:1}92%,100%{opacity:0}}
.fu-fs-a1,.fu-fs-a2{animation:fu-fs-a1 ${RUNDE}s steps(1,end) infinite}.fu-fs-a2{animation-name:fu-fs-a2}
@keyframes fu-fs-a1{0%{opacity:1}${p(i1)}%{opacity:.5}${p(i1 + LANG)}%{opacity:0}${p(i2)}%,100%{opacity:1}}@keyframes fu-fs-a2{0%{opacity:0}${p(i1)}%{opacity:1}${p(i2)}%{opacity:.5}${p(i2 + LANG)}%,100%{opacity:0}}` }; })();

// ---- Formen ----
// Weiche geschlossene Form durch Punkte "x,y x,y …"; ein ! hinter dem Punkt macht eine Ecke
const weich = t => { const P = t.trim().split(/\s+/).map(p => { const [x, y] = p.replace("!", "").split(",").map(Number); return { x, y, e: p.endsWith("!") }; }), n = P.length;
  const q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e) return [0, 0]; const l = Math.hypot(p.x - a.x, p.y - a.y) || 1, m = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / l * m + (b.x - p.x) / m * l, (p.y - a.y) / l * m + (b.y - p.y) / m * l], k = Math.hypot(...t) || 1; return [t[0] / k, t[1] / k]; });
  return pfad(`M${f(P[0].x)} ${f(P[0].y)}` + P.map((a, i) => { const j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36; return a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }).join("") + "Z"); };
// Glied von a nach b, Halbmesser r und q, runde Enden; die Schattenseite liegt rechts bzw. unten (das Licht kommt an den Türmen von links)
const glied = (a, b, r, q, farbe, dunkel) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], k = -u[1] + u[0] * .5 > 0 ? 1 : -1, n = [-u[1] * k, u[0] * k], p = (o, w) => `${f(o[0] + n[0] * w)} ${f(o[1] + n[1] * w)}`, d = k > 0 ? [0, 1] : [1, 0];
  return F(pfad(`M${p(a, r)}A${r} ${r} 0 0 ${d[1]} ${p(a, -r)}L${p(b, -q)}A${q} ${q} 0 0 ${d[1]} ${p(b, q)}Z`), farbe) + (dunkel ? F(pfad(`M${p(a, r)}L${p(b, q)}L${p(b, q * .1)}L${p(a, r * .1)}Z`), dunkel) : ""); };
// Gelenk zwischen a und b bei zwei gleich langen Knochen (l); seite = 1 oder -1: wohin es ausweicht
const knick = (a, b, l, seite, m = l) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), l + m - .01), t = (d * d + l * l - m * m) / (2 * d), h = Math.sqrt(Math.max(0, l * l - t * t)), e = Math.hypot(dx, dy); return [a[0] + dx / e * t - dy / e * h * seite, a[1] + dy / e * t + dx / e * h * seite]; };
const winkel = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, kurz = w => (w + 540) % 360 - 180;

// ---- Lichtwelle ---- eine La Ola durchs Hochhaus: Etage für Etage geht das Licht an, alle lehnen sich hinaus und reißen die Arme hoch
// (so groß, dass man sie vom Rhein aus sieht). Im 14. OG ist einer zu spät dran, merkt es und taucht wieder ab.
const OLA = (() => { const P = 8.5, START = .95, TAKT = .165, SPAET = 4.65, etagen = Array.from({ length: 19 }, (_, i) => i + 6).filter(n => n !== A.technik), y0 = zelle(A, 6, 0).y, sims = y0 + A.gh, R = A.x + A.w, p = s => f(s / P * 100);
  // jemand am Fenster, von vorn: Fensterbank bei y = 0, die Hände reichen bis -1,9; e, h = Ellbogen und Hand des linken Arms (rechts gespiegelt, wenn nichts anderes dasteht)
  const arm = (q, [e, h], c, haut) => F(kreis(h[0] + q * .02, h[1] - .07, .115, .135), haut) + glied(e, h, .125, .1, c, q > 0 ? imSchatten(c, .2) : "") + glied([q * .29, -.6], e, .15, .125, c, q > 0 ? imSchatten(c, .2) : "");
  const rumpf = c => F(weich("-.36,0! -.42,-.34 -.4,-.62 -.2,-.78 .2,-.78 .4,-.62 .42,-.34 .36,0!"), c) + F(weich(".36,0! .42,-.34 .4,-.62 .2,-.78! .1,-.5 .12,0!"), imSchatten(c, .2));
  const kopf = (haut, haar, form) => F(kreis(0, -1.08, .25, .29), haut) + F(weich(form || "-.28,-1.06! -.28,-1.34 0,-1.47 .28,-1.34 .28,-1.06! .2,-1.22 0,-1.27 -.2,-1.22"), haar) + F(kreis(0, -.93, .085, .06), "#6b3a34");
  const jubler = ({ c, haut = HAUT[1], haar = "#43302a", form, l = [[-.57, -1], [-.54, -1.62]], r, mehr = "" }) => arm(-1, l, c, haut) + arm(1, r || l.map(([x, y]) => [-x, y]), c, haut) + F("M-.1 -.86H.1V-.7H-.1Z", imSchatten(haut, .18)) + rumpf(c) + kopf(haut, haar, form) + mehr;
  const OFFEN = "-.3,-.66! -.33,-1.1 -.26,-1.38 0,-1.47 .26,-1.38 .33,-1.1 .3,-.66! .2,-.74! .22,-1.1 0,-1.3 -.22,-1.1 -.2,-.74!", leute = [
    jubler({ c: "#566a8c" }), jubler({ c: "#8d4f57", haut: HAUT[2], haar: "#5b3a2a", form: OFFEN, l: [[-.6, -.92], [-.66, -1.58]], r: [[.55, -1.04], [.42, -1.7]] }),
    jubler({ c: "#4c7773", haar: "#8a8078", l: [[-.55, -1.04], [-.4, -1.68]], r: [[.62, -.94], [.7, -1.56]] }), jubler({ c: "#75628a", haut: HAUT[3], haar: "#2f2728", l: [[-.62, -.96], [-.62, -1.6]] })];
  const mitten = A.sx.map(x => x + A.cw / 2), alle = Array.from({ length: 18 }, (_, i) => [6, i + 1]);
  // eine Etage: Schein auf der Brüstung, Fenster (um die Ecke herum dunkler), Leute davor
  const seite = [[.16, .6], [.9, 1.18], [1.26, 2.16], [2.46, 2.66]].map(([a, b]) => rechteck(R + a, y0 + .13, b - a, A.gh - .13)).join("");
  const licht = F(rechteck(A.x, sims, A.w + .1, .87), "#ffdf96", 'opacity=".6"') + F(rechteck(R + .1, sims, 2.7, .87), "#e9bd6c", 'opacity=".5"') + buero(A, alle, ["#f7c24d", "#fde39c"]) + F(seite, "#d9a33f");
  const etage = (id, l) => `<g id="${id}"><use href="#fu-lichtwelle-licht"/>` + l.map(([w, c, s]) => `<use href="#fu-lichtwelle-p${w}" transform="translate(${f(mitten[c])} ${f(sims)})${s < 0 ? " scale(-1 1)" : ""}"/>`).join("") + "</g>";
  // der Nachzügler, anderthalbmal so groß: Arme, Blick und Abtauchen bewegen sich einzeln
  const SN = 14, sx = 714.46, sy = zelle(A, SN, 0).y + A.gh, rot = "#c03a48", hk = HAUT[2], GS = 1.62;
  const einArm = q => `<g class="fu-lichtwelle-arm${q < 0 ? "l" : "r"}">` + arm(q, [[q * .58, -1], [q * .5, -1.64]], rot, hk) + "</g>";
  const spaet = `<g class="fu-lichtwelle-spaet k-ohne">` + F(rechteck(A.sx[3] - .1, sims - (SN - 6) * A.fh, 3.3, .87), "#ffdf96", 'opacity=".6"') + buero(A, [13, 14, 15, 10, 11, 12].map(k => [SN, k]), ["#f9c64f", "#fde7a8"]) + `</g><g class="k-ohne" clip-path="url(#fu-lichtwelle-sims)"><g class="fu-lichtwelle-taucht"><g transform="translate(${sx} ${f(sy)}) scale(${GS})">`
    + einArm(-1) + einArm(1) + F("M-.1 -.86H.1V-.7H-.1Z", imSchatten(hk, .18)) + rumpf(rot) + F("M-.1 -.79L0 -.62L.1 -.79L.16 -.74L.07 -.5L0 -.6L-.07 -.5L-.16 -.74Z", "#f3eee6") + F(kreis(0, -1.08, .25, .29), hk) + `<g class="fu-lichtwelle-blick">` + F(kreis(-.1, -1.1, .032, .045) + kreis(.1, -1.1, .032, .045), "#3d3230") + L("M-.17 -1.1a.07 .07 0 1 0 .14 0a.07 .07 0 1 0 -.14 0ZM.03 -1.1a.07 .07 0 1 0 .14 0a.07 .07 0 1 0 -.14 0ZM-.03 -1.11H.03", "#4a4449", .025) + F(kreis(0, -.93, .07, .055), "#7a3b38") + "</g>" + F(weich("-.28,-1.06! -.28,-1.34 0,-1.47 .28,-1.34 .28,-1.06! .2,-1.22 0,-1.27 -.2,-1.22"), "#7a5138") + "</g></g></g>";
  const T = SPAET, aus = `<path class="fu-lichtwelle-aus k-ohne" fill="#b6c6d4" d="${A.zellen.filter(z => z.n !== A.technik && z.z < .18).map(z => rechteck(z.c ? z.x : A.x + .11, z.y + .13, z.x + A.cw - (z.c ? z.x : A.x + .11), A.gh - .13)).join("")}"/>`;     // genau die Fenster, die intro-boni.mjs im Kalenderbild hell malt
  // Im Kalender näher heran: sechs Geschosse, durch die die Welle läuft. Die Kollegen springen hinter der Brüstung auf; einer trinkt lieber seinen Kaffee aus,
  // und eine kommt zu spät und jubelt allein
  const KAL = (() => { const DAUER = 8.5, V = .36, UNTEN = 12, mund = F("M-.13 -.98Q0 -.95 .13 -.98Q.11 -.79 0 -.79Q-.11 -.79 -.13 -.98Z", "#7a3b38") + F("M-.11 -.975Q0 -.95 .11 -.975L.09 -.92H-.09Z", "#fdfcf9"), augen = F(kreis(-.1, -1.12, .032, .045) + kreis(.1, -1.12, .032, .045), "#3d3230");
    // Ärmel und Rumpf gibt es einmal je Haltung: Die Farbe kommt vom Aufruf (color), der Schatten liegt als dunkler Hauch darüber
    const ARME = [[[[-.57, -1], [-.54, -1.62]], [[.57, -1], [.54, -1.62]]], [[[-.6, -.94], [-.66, -1.6]], [[.56, -1.04], [.44, -1.7]]], [[[-.55, -1.04], [-.42, -1.68]], [[.62, -.96], [.68, -1.56]]]], hauch = h => h.replace(/fill="#123456"/g, 'fill="#2b2238" opacity=".2"');
    const teile = ARME.map(([l, r], i) => `<g id="fu-lichtwelle-h${i}">` + hauch([[-1, l], [1, r]].map(([q, [e, h]]) => glied(e, h, .125, .1, "currentColor", q > 0 ? "#123456" : "") + glied([q * .29, -.6], e, .15, .125, "currentColor", q > 0 ? "#123456" : "")).join("") + F(weich("-.36,0! -.42,-.34 -.4,-.62 -.2,-.78 .2,-.78 .4,-.62 .42,-.34 .36,0!"), "currentColor") + F(weich(".36,0! .42,-.34 .4,-.62 .2,-.78! .1,-.5 .12,0!"), "#123456")) + "</g>").join("");
    const person = ({ c, a = 0, haut = HAUT[1], haar = "#43302a", form, vorn = "", hinten = "", brille, kragen = "" }) => hinten + F(ARME[a].map(([, h], i) => kreis(h[0] + (i ? .02 : -.02), h[1] - .07, .115, .135)).join(""), haut) + `<use href="#fu-lichtwelle-h${a}" color="${c}"/>` + F("M-.1 -.86H.1V-.72Q0 -.66 -.1 -.72Z", imSchatten(haut, .18)) + kragen + F(kreis(0, -1.08, .25, .29), haut) + F(kreis(-.25, -1.07, .045, .07) + kreis(.25, -1.07, .045, .07), imSchatten(haut, .08)) + F(weich(form || "-.28,-1.06! -.28,-1.34 0,-1.47 .28,-1.34 .28,-1.06! .2,-1.22 0,-1.27 -.2,-1.22"), haar) + augen + mund + (brille ? L("M-.18 -1.12a.08 .08 0 1 0 .16 0a.08 .08 0 1 0 -.16 0ZM.02 -1.12a.08 .08 0 1 0 .16 0a.08 .08 0 1 0 -.16 0ZM-.02 -1.13H.02", "#4a4449", .028) : "") + vorn;
    const hemd = F("M-.13 -.79L0 -.6L.13 -.79L.19 -.74L.08 -.5L0 -.6L-.08 -.5L-.19 -.74Z", "#f3eee6"), schlips = F("M-.05 -.6H.05L.09 -.14L0 -.03L-.09 -.14Z", "#b33c48"), LANG = "-.3,-.62! -.34,-1.1 -.27,-1.38 0,-1.48 .27,-1.38 .34,-1.1 .3,-.62! .2,-.72! .23,-1.1 .1,-1.3 -.12,-1.27 -.22,-1.1 -.2,-.72!";
    const streifen = [-.55, -.33, -.11, .11, .33, .55], bogen = x => -1.66 + .1 * (1 - (x / .62) ** 2), schal = F(`M-.66 ${f(bogen(-.66) - .11)}Q0 -1.66 .66 ${f(bogen(.66) - .11)}V${f(bogen(.66) + .11)}Q0 -1.42 -.66 ${f(bogen(-.66) + .11)}Z`, "#c8102e") + F(streifen.map(x => `M${f(x - .05)} ${f(bogen(x) - .09)}h.1v.2h-.1Z`).join(""), "#f6f1e8") + L("M-.72 -1.74V-1.5M.72 -1.74V-1.5", "#c8102e", .07);
    const blatt = (x, y, w) => `<g transform="translate(${x} ${y}) rotate(${w})">` + F("M-.15 -.2H.15V.2H-.15Z", "#fdfcf9") + L("M-.09 -.11H.09M-.09 -.03H.09M-.09 .05H.03", "#a9adb8", .03) + "</g>", tasse = F("M.58 -1.96H.86L.83 -1.66H.61Z", "#f3eee6") + F("M.75 -1.96H.86L.83 -1.66H.74Z", "#cfd3da") + L("M.6 -1.88Q.48 -1.84 .61 -1.74", "#dfe1e4", .05) + F("M.6 -1.97Q.66 -2.16 .6 -2.28Q.76 -2.2 .8 -2.04L.85 -1.97Z", "#8a5a3c") + F(kreis(.9, -2.22, .05) + kreis(.72, -2.38, .04), "#8a5a3c");
    const leute = [person({ c: "#566a8c", kragen: hemd + schlips }), person({ c: "#b0605f", haut: HAUT[2], haar: "#6a432c", form: LANG, a: 1 }),
      person({ c: "#4c7773", haar: "#9a938c", brille: true, kragen: hemd, a: 2, vorn: tasse }), person({ c: "#75628a", haut: HAUT[3], haar: "#2f2728", hinten: F(kreis(0, -1.5, .15), "#2f2728"), vorn: schal }),
      person({ c: "#c59a55", haar: "#c08f6c", form: "-.25,-1.04! -.24,-1.28 0,-1.38 .24,-1.28 .25,-1.04! .2,-1.24 0,-1.3 -.2,-1.24", vorn: F(weich("-.24,-1! -.2,-.8 0,-.74 .2,-.8 .24,-1! .15,-.98 .13,-.84 -.13,-.84 -.15,-.98"), "#5b4030"), a: 1, hinten: blatt(-.5, -1.98, -18) + blatt(.1, -2.06, 12) + blatt(.62, -1.92, 34) }),
      person({ c: "#7d9a78", haut: HAUT[0], haar: "#d9b777", form: LANG, a: 2, vorn: L("M-.25 -1.1Q-.28 -1.5 0 -1.52Q.28 -1.5 .25 -1.1M-.25 -1Q-.22 -.84 -.1 -.84", "#3f3b41", .05) + F(kreis(-.26, -1.07, .07, .09) + kreis(.26, -1.07, .07, .09), "#3f3b41") })];
    const faul = F(weich("-.5,0! -.5,-.36 -.42,-.62 -.18,-.74 .2,-.74 .42,-.6 .5,-.34 .52,0!"), "#8a7f78") + F(weich(".16,-.74! .42,-.6 .5,-.34 .52,0! .2,0! .24,-.4"), "#6f655f") + glied([.4, -.52], [.56, -.06], .14, .12, "#8a7f78", "#6f655f") + F("M-.1 -.84H.1V-.68H-.1Z", imSchatten(HAUT[1], .18)) + F(kreis(0, -1.02, .25, .29), HAUT[1]) + F(weich("-.28,-1! -.28,-1.28 0,-1.41 .28,-1.28 .28,-1! .22,-1.18 -.06,-1.2 -.2,-1.12"), "#6f665f") + L("M-.15 -1.05H-.06M.06 -1.05H.15", "#3d3230", .035) + L("M-.07 -.86H.08", "#8d5a4a", .035) + glied([-.4, -.5], [-.62, -.1], .14, .12, "#8a7f78") + glied([-.62, -.1], [-.3, -.62], .11, .09, "#8a7f78") + F(kreis(-.27, -.7, .1, .11), HAUT[1]) + F("M-.34 -.94H-.08L-.1 -.66H-.32Z", "#f3eee6") + F("M-.18 -.94H-.08L-.1 -.66H-.17Z", "#cfd3da");
    const plan = [[[5, 0], [2, 2], [1, 3], [4, 5]], [[3, 0], [0, 1], [5, 3], [2, 4]], [[1, 0], [4, 2], [0, 5]], [[2, 0], [3, 2], [1, 3], [5, 5]], [[0, 1], [5, 2], [4, 3], [3, 5]], [[4, 0], [1, 1], [2, 3], [0, 4]]], dy = n => `translate(0 ${f(-(n - 6) * A.fh)})`, zeit = i => `style="--v:${f(.15 + i * V)}s"`, wer = (q, c, s = 1) => `<use href="#fu-lichtwelle-k${q}" transform="translate(${f(mitten[c])} ${f(sims)})${s < 0 ? " scale(-1 1)" : ""}"/>`;
    return { bild: aus + `<path fill="none" d="${rechteck(707.1, zelle(A, 17, 0).y + 1.95, 12, 6.7)}"/><g class="k-ohne"><defs>${teile}<g id="fu-lichtwelle-klicht">${licht}</g>${leute.map((l, i) => `<g id="fu-lichtwelle-k${i}">${l}</g>`).join("")}<clipPath id="fu-lichtwelle-kc"><path d="${rechteck(A.x - 3, sims - 3.4, 22, 3.4)}"/></clipPath></defs>`
        + plan.map((_, i) => `<g transform="${dy(UNTEN + i)}"><g class="fu-lichtwelle-an" ${zeit(i)}><use href="#fu-lichtwelle-klicht"/></g></g>`).join("")
        + `<g transform="translate(${f(mitten[4])} ${f(sims - 8 * A.fh)})">${faul}</g>` + `<g transform="${dy(15)}"><g clip-path="url(#fu-lichtwelle-kc)"><g class="fu-lichtwelle-jubel" ${zeit(14)}>${wer(5, 4, -1)}</g></g></g>`
        + plan.map((l, i) => `<g transform="${dy(UNTEN + i)}"><g clip-path="url(#fu-lichtwelle-kc)"><g class="fu-lichtwelle-jubel" ${zeit(i)}>${l.map(([q, c], k) => wer(q, c, (i + k) % 2 && q !== 2 ? -1 : 1)).join("")}</g></g></g>`).join("") + `</g>`,
      css: `.fu-lichtwelle-jubel{animation:fu-lichtwelle-jubel ${DAUER}s ease-in-out var(--v) infinite both}@keyframes fu-lichtwelle-jubel{0%,45%,100%{transform:translate(0,2.5px)}4%{transform:translate(0,-.14px)}7%,13%,19%,25%,31%,37%{transform:translate(0,0)}10%,16%,22%,28%,34%{transform:translate(0,-.12px)}}.fu-lichtwelle-an{animation:fu-lichtwelle-an ${DAUER}s linear var(--v) infinite both}@keyframes fu-lichtwelle-an{0%,54%,100%{opacity:0}1.5%,38%{opacity:1}45%{opacity:.5}}`, zeit: 2.15 }; })();
  return { kal: KAL, bild: aus + `<defs><g id="fu-lichtwelle-licht">${licht}</g>${leute.map((l, i) => `<g id="fu-lichtwelle-p${i}">${l}</g>`).join("")}${etage("fu-lichtwelle-a", [[0, 0, 1], [1, 2, 1], [3, 4, 1]])}${etage("fu-lichtwelle-b", [[2, 1, 1], [0, 3, -1], [1, 5, -1]])}<clipPath id="fu-lichtwelle-sims"><path d="${rechteck(sx - 3, sy - 4, 6, 4)}"/></clipPath></defs>`
      + etagen.map((n, i) => `<use class="fu-lichtwelle-etage${n > 11 && n < 16 ? "" : " k-ohne"}" style="--v:${f(START + i * TAKT)}s" href="#fu-lichtwelle-${n % 2 ? "a" : "b"}" y="${f(-(n - 6) * A.fh)}"/>`).join("") + spaet,
    css: `.intro[data-funde~="lichtwelle"] .bt-a .bt-licht,.intro .fu-lichtwelle-aus{display:none}
.fu-lichtwelle-etage{opacity:0;animation:fu-lichtwelle-etage ${P}s steps(1,end) var(--v) infinite}@keyframes fu-lichtwelle-etage{0%{opacity:1}${p(TAKT)}%{opacity:.62}${p(2 * TAKT)}%{opacity:.34}${p(3 * TAKT)}%{opacity:.14}${p(4 * TAKT)}%,100%{opacity:0}}
.fu-lichtwelle-spaet{opacity:0;animation:fu-lichtwelle-spaet ${P}s steps(1,end) infinite}@keyframes fu-lichtwelle-spaet{0%{opacity:0}${p(T)}%{opacity:1}${p(T + 2.5)}%,100%{opacity:0}}
.fu-lichtwelle-taucht{opacity:0;animation:fu-lichtwelle-taucht ${P}s ease-out infinite}@keyframes fu-lichtwelle-taucht{0%,${p(T - .01)}%{opacity:0;transform:translateY(4px)}${p(T)}%{opacity:1;transform:translateY(4px)}${p(T + .2)}%{transform:translateY(-.25px)}${p(T + .36)}%,${p(T + 2.1)}%{transform:translateY(0)}${p(T + 2.35)}%{opacity:1;transform:translateY(4px)}${p(T + 2.36)}%,100%{opacity:0;transform:translateY(4px)}}
.fu-lichtwelle-arml,.fu-lichtwelle-armr{transform-box:view-box;transform-origin:-.29px -.6px;animation:fu-lichtwelle-arml ${P}s ease-in-out infinite}.fu-lichtwelle-armr{transform-origin:.29px -.6px;animation-name:fu-lichtwelle-armr}
@keyframes fu-lichtwelle-arml{0%,${p(T + 1.55)}%{transform:rotate(0deg)}${p(T + 2)}%,100%{transform:rotate(-118deg)}}@keyframes fu-lichtwelle-armr{0%,${p(T + 1.55)}%{transform:rotate(0deg)}${p(T + 2)}%,100%{transform:rotate(118deg)}}
.fu-lichtwelle-blick{animation:fu-lichtwelle-blick ${P}s ease-in-out infinite}@keyframes fu-lichtwelle-blick{0%,${p(T + .85)}%{transform:translateX(0)}${p(T + .95)}%,${p(T + 1.2)}%{transform:translateX(-.09px)}${p(T + 1.35)}%,${p(T + 1.6)}%{transform:translateX(.09px)}${p(T + 1.75)}%,100%{transform:translateX(0)}}` }; })();

// ---- Riesenaffe ---- (0, 0) = Dachkante von Turm A mitten über dem zweiten Fenster, der Mast steht bei x = 1,85
const AFFE = (() => { const X = 709.75, [g, l, s, d] = ["#6d5f61", "#8a7875", "#574b50", "#463c42"], [h, hs, hl] = ["#a88f84", "#8a736c", "#c0a698"], T = 12;
  // Arm mit der Banane: Ruhe vor der Brust, Biss am Mund
  const S = [-1.2, -2.7], H0 = [-.66, -1.22], H1 = [-.5, -1.74], E0 = knick(S, H0, 1.35, 1), E1 = knick(S, H1, 1.35, 1), ober = kurz(winkel(S, E1) - winkel(S, E0)), unter = kurz(winkel(E1, H1) - winkel(E0, H0)) - ober;
  const [bx, by] = H0, B = t => weich(t.trim().split(/\s+/).map(q => { const [u, v] = q.split(","); return `${f(bx + +u)},${f(by + +v.replace("!", ""))}${v.endsWith("!") ? "!" : ""}`; }).join(" "));
  const banane = F(B("-.16,-.3 -.14,-.9 .1,-1.36 .42,-1.56! .5,-1.44! .34,-1 .26,-.3"), "#f9f0d0") + F(B(".1,-.3 .16,-.9 .42,-1.56! .5,-1.44! .34,-1 .26,-.3"), "#e6d3a2") + F(B("-.2,.5 -.27,0 -.24,-.5 -.62,-.34! -.44,-.74 -.14,-.82 .02,-.3! .14,-.84! .5,-.62 .62,-.16! .34,-.36 .26,.1 .1,.56"), "#f0cb55") + F(B(".1,.5 .1,-.1 .14,-.84! .5,-.62 .62,-.16! .34,-.36 .26,.1 .1,.56"), "#d6a83c");
  const arm = dreh("fu-affe-ober", ...S, dreh("fu-affe-unter", ...E0, F(kreis(bx - .02, by + .02, .38), d) + dreh("fu-affe-banane", bx, by, banane) + glied(E0, [bx - .3, by + .06], .46, .32, g, s) + F([-.24, -.02, .2].map(a => pfad(`M${f(bx - .34)} ${f(by + a - .07)}Q${f(bx + .1)} ${f(by + a - .17)} ${f(bx + .33)} ${f(by + a - .02)}Q${f(bx + .34)} ${f(by + a + .13)} ${f(bx - .32)} ${f(by + a + .12)}Z`)).join(""), d)) + glied(S, E0, .6, .47, l, g));
  const fuss = q => F(weich(`${q * .98},1.5 ${q * 1.62},1.5 ${q * 1.78},1.95 ${q * 1.66},2.3 ${q * 1.25},2.36 ${q * .92},2.2 ${q * .7},2.24 ${q * .66},2.02 ${q * .86},1.86`), q < 0 ? h : hs) + F([1.08, 1.28, 1.48].map(a => pfad(`M${f(q * a - .025)} 2.1H${f(q * a + .025)}V2.36H${f(q * a - .025)}Z`)).join(""), "#6d5751");
  const bein = q => glied([q * 1.28, .1], [q * 1.3, 1.5], .54, .38, q < 0 ? g : s, q < 0 ? s : d) + fuss(q) + F(weich(`${q * .35},-.75 ${q * .9},-1.02 ${q * 1.55},-.8 ${q * 1.84},-.2 ${q * 1.65},.42 ${q * 1.1},.62 ${q * .62},.3 ${q * .3},0`), q < 0 ? l : g) + F(weich(q < 0 ? "-.35,-.75 -.3,0 -.62,.3 -1.1,.62 -1.5,.52 -1.1,.1 -.9,-.5" : "1.55,-.8 1.84,-.2 1.65,.42 1.1,.62 .62,.3 1.1,.16 1.5,-.3"), s);
  const auge = q => `M${f(q * .28 - .11)} -3.88a.11 .13 0 1 0 .22 0a.11 .13 0 1 0 -.22 0Z`;
  const kopf = F(weich("0,-5.12 .42,-4.95 .78,-4.45 .92,-3.85 .84,-3.3 .5,-2.85 0,-2.72 -.5,-2.85 -.84,-3.3 -.92,-3.85 -.78,-4.45 -.42,-4.95"), g) + F(weich("0,-5.12 .42,-4.95 .78,-4.45 .92,-3.85 .84,-3.3 .5,-2.85 .2,-2.74 .62,-3.4 .62,-4.1 .36,-4.7"), s) + F(weich("0,-5.12 -.42,-4.95 -.78,-4.45 -.9,-3.95 -.7,-4.2 -.4,-4.66 -.1,-4.9"), l)
    + F(kreis(-.93, -3.82, .17, .22) + kreis(.93, -3.82, .17, .22), hs) + F(weich("0,-4.14 .3,-4.34 .62,-4.16 .64,-3.8 .5,-3.58 .62,-3.3 .48,-2.95 0,-2.8 -.48,-2.95 -.62,-3.3 -.5,-3.58 -.64,-3.8 -.62,-4.16 -.3,-4.34"), h) + F(weich(".3,-4.34 .62,-4.16 .64,-3.8 .5,-3.58 .62,-3.3 .48,-2.95 .1,-2.82 .36,-3.2 .3,-3.6 .42,-3.9"), hs)
    + F(weich("-.5,-3.42 0,-3.56 .5,-3.42 .5,-3.08 0,-2.86 -.5,-3.08"), hl) + F(weich("-.7,-3.98 -.5,-4.2 -.22,-4.33 0,-4.26 .22,-4.33 .5,-4.2 .7,-3.98 .46,-4.1 .2,-4.2 0,-4.14 -.2,-4.2 -.46,-4.1"), d)
    + F(auge(-1) + auge(1) + "M-.2 -3.5Q-.12 -3.62 -.04 -3.5Q-.1 -3.44 -.2 -3.5ZM.04 -3.5Q.12 -3.62 .2 -3.5Q.1 -3.44 .04 -3.5Z" + "M-.32 -3.2Q0 -3.02 .34 -3.22Q0 -2.94 -.32 -3.2Z", "#2f282c") + F(kreis(-.32, -3.93, .04) + kreis(.24, -3.93, .04), "#fdfcf9");
  // rechter Arm am Mast, die Hand greift vor dem Mast herum
  const halt = glied([1.18, -2.7], [2.32, -3.3], .62, .46, g, s) + glied([2.32, -3.3], [1.95, -4.75], .46, .33, g, s) + F(weich("1.62,-5.16 1.9,-5.3 2.2,-5.1 2.24,-4.7 2,-4.5 1.66,-4.6"), d) + F([-5.12, -4.93, -4.74].map(y => pfad(`M1.56 ${f(y)}Q1.6 ${f(y - .1)} 1.86 ${f(y - .08)}L2 ${f(y)}L1.9 ${f(y + .08)}Q1.6 ${f(y + .1)} 1.56 ${f(y)}Z`)).join(""), h);
  const rumpf = F(weich("-.5,-3.3 -1.2,-3.2 -1.72,-2.6 -1.6,-1.6 -1.5,-.6 -1.2,.05 0,.16 1.2,.05 1.5,-.6 1.6,-1.6 1.72,-2.6 1.2,-3.2 .5,-3.3"), g) + F(weich(".5,-3.3 1.2,-3.2 1.72,-2.6 1.6,-1.6 1.5,-.6 1.2,.05 .5,.14 1,-.6 1.05,-1.7 .9,-2.6"), s) + F(weich("-1.2,-3.2 -1.72,-2.6 -1.6,-1.6 -1.42,-2.2 -1.1,-2.8 -.5,-3.1"), l)
    + F(weich("-.1,-2.5 -.72,-2.55 -.86,-1.9 -.7,-.8 0,-.45 .7,-.8 .86,-1.9 .72,-2.55"), h) + F(weich(".1,-2.5 .72,-2.55 .86,-1.9 .7,-.8 .1,-.48 .46,-1 .5,-1.8"), hs);
  // Doppeldecker, Nase rechts
  const [r, rd, c, cd] = ["#cf4f48", "#a53a3c", "#f5ecdc", "#d3c6b6"];
  const flieger = F("M-.3 -.94L1 -1.02L1.12 -.9L-.16 -.8Z", cd) + L("M.06 -.86V.24M.72 -.92V.2M.06 -.3L.72 .16", "#8d7d70", .07) + F(weich("1.3,-.3 1.42,0 1.3,.28 .5,.34 -.6,.18 -1.66,-.06 -1.66,-.18 -.6,-.3 .4,-.4"), r) + F(weich("1.42,0! 1.3,.28 .5,.34 -.6,.18 -1.66,-.06! -.6,.02 .5,.1"), rd) + F(weich("1.06,-.36 1.34,-.32 1.44,0 1.34,.28 1.06,.32"), "#a9a9b0") + F("M1.1 .06L1.43 .04Q1.42 .2 1.32 .28L1.1 .32Z", "#7f7f88")
    + F(weich("-1.66,-.1 -1.9,-.62 -1.66,-.78 -1.4,-.6 -1.12,-.24"), r) + F("M-1.84 -.5L-1.38 -.56L-1.27 -.42L-1.78 -.36Z", c) + F("M-1.98 -.14L-1.36 -.16L-1.3 -.06L-1.9 -.02Z", cd)
    + F(weich("-.5,-.62 -.94,-.74 -1.3,-.6! -1.2,-.5 -.86,-.52 -.5,-.46"), "#fdfcf9") + F(kreis(-.34, -.62, .2), HAUT[1]) + F(weich("-.56,-.6 -.5,-.84 -.28,-.86 -.16,-.68 -.34,-.66 -.44,-.46"), "#7a573e") + F("M-.1 -.36L.06 -.66L.12 -.64L-.02 -.34Z", "#dcebf1")
    + F("M-.42 -1.1L.94 -1.18L1.06 -1.04L-.28 -.94Z", c) + F("M-.28 -.94L1.06 -1.04L1.06 -.98L-.28 -.87Z", cd) + F("M-.34 .1L1.04 .02L1.16 .16L-.2 .26Z", c) + F("M-.2 .26L1.16 .16V.22L-.2 .33Z", cd) + L("M.44 .3L.62 .58M.86 .26L.62 .58", "#8d7d70", .08) + F(kreis(.62, .62, .2), "#4a4449") + F(kreis(.62, .62, .08), "#c9c2ba")
    + E(1.5, 0, .1, .66, "#8f9aa3", `opacity=".35"`) + `<ellipse class="fu-flimmer2" cx="1.5" cy="0" rx=".05" ry=".66" fill="#4a4449"/>`;
  // Runde um den Mast: vorn nach links, hinten nach rechts; in den Kurven sieht man ihn schräg von vorn bzw. hinten
  const N = 16, bahn = Array.from({ length: N + 1 }, (_, i) => { const a = i / N * 2 * Math.PI, t = i === N / 2 || i === N || !i ? 0 : -Math.sin(a), b = t ? Math.sign(t) * Math.max(.3, Math.abs(t) ** .6) : i === N / 2 ? .3 : -.3;
    const k = (p, q) => `${f(p)}%{transform:translate(${f(Math.cos(a) * 4.5)}px,${f(Math.sin(a) * 1.1)}px) scale(${f(q)},${f(1 + Math.sin(a) * .08)})}`; return i === N / 2 ? k(49.9, -.3) + k(50, .3) : k(i / N * 100, i === N ? .3 : b); }).join("");
  const runde = kl => `<g class="${kl}"><g transform="translate(${f(MAST + .2)} 1.95)"><g class="fu-affe-runde"><g transform="scale(.8)">${flieger}</g></g></g></g>`;
  // Büro unter den Füßen: Dort schaut er hinein, und dort wird er fotografiert (vorher ist es dunkel, auch wenn die Seite dort gerade Licht macht)
  const z = zelle(A, 24, 1), y = z.y + A.gh, licht = F(fenster(A, 24, 1), "#bccad5") + `<g class="fu-affe-licht">${buero(A, [[24, 4], [24, 5], [24, 6]], ["#f9d47c", "#fdeab4"])}` + F(kreis(X - .02, y - .56, .17) + `M${f(X - .27)} ${f(y)}Q${f(X - .27)} ${f(y - .38)} ${f(X - .02)} ${f(y - .38)}Q${f(X + .23)} ${f(y - .38)} ${f(X + .23)} ${f(y)}Z`, "#8f6a4c") + F(`M${f(X + .1)} ${f(y - .3)}L${f(X + .3)} ${f(y - .62)}L${f(X + .4)} ${f(y - .56)}L${f(X + .22)} ${f(y - .2)}Z`, "#8f6a4c") + F(rechteck(X + .2, y - .84, .26, .24), "#4a4449") + `<path class="fu-affe-blitz" fill="#fffdf4" d="${fenster(A, 24, 1)}"/></g>`;
  return { bild: runde("fu-affe-hinten") + licht + am(X, ao, 1, halt + rumpf + bein(1) + bein(-1) + `<g class="fu-affe-kopf">${kopf}</g>` + arm) + runde("fu-affe-vorn"),
    css: `.fu-affe-runde{animation:fu-affe-runde 10s linear -3.9s infinite}@keyframes fu-affe-runde{${bahn}}
.fu-affe-vorn{animation:fu-affe-vorn 10s steps(1,end) -3.9s infinite}@keyframes fu-affe-vorn{0%{opacity:1}50%,100%{opacity:0}}.fu-affe-hinten{animation:fu-affe-hinten 10s steps(1,end) -3.9s infinite}@keyframes fu-affe-hinten{0%{opacity:0}50%,100%{opacity:1}}
.fu-affe-ober{animation:fu-affe-ober ${T}s ease-in-out infinite}@keyframes fu-affe-ober{0%,6%{transform:rotate(0deg)}12%,16%{transform:rotate(${f(ober)}deg)}22%,72%{transform:rotate(0deg)}79%,84%{transform:rotate(${f(ober)}deg)}91%,100%{transform:rotate(0deg)}}
.fu-affe-unter{animation:fu-affe-unter ${T}s ease-in-out infinite}@keyframes fu-affe-unter{0%,6%{transform:rotate(0deg)}12%,16%{transform:rotate(${f(unter)}deg)}22%,72%{transform:rotate(0deg)}79%,84%{transform:rotate(${f(unter)}deg)}91%,100%{transform:rotate(0deg)}}
.fu-affe-banane{animation:fu-affe-banane ${T}s ease-in-out infinite}@keyframes fu-affe-banane{0%,6%{transform:rotate(0deg)}12%,16%{transform:rotate(${f(4 - ober - unter)}deg)}22%,72%{transform:rotate(0deg)}79%,84%{transform:rotate(${f(4 - ober - unter)}deg)}91%,100%{transform:rotate(0deg)}}
.fu-affe-kopf{transform-box:view-box;transform-origin:0px -2.8px;animation:fu-affe-kopf ${T}s ease-in-out infinite}@keyframes fu-affe-kopf{0%,26%{transform:translate(0,0) rotate(0deg) scale(1,1)}33%,58%{transform:translate(-.06px,.42px) rotate(-7deg) scale(1,.95)}66%,100%{transform:translate(0,0) rotate(0deg) scale(1,1)}}
.fu-affe-licht{opacity:0;animation:fu-affe-licht ${T}s steps(1,end) infinite}@keyframes fu-affe-licht{0%,32%{opacity:0}33%,62%{opacity:1}63%,100%{opacity:0}}
.fu-affe-blitz{opacity:0;animation:fu-affe-blitz ${T}s ease-out infinite}@keyframes fu-affe-blitz{0%,46%{opacity:0}46.5%,47.5%{opacity:1}51%,100%{opacity:0}}` }; })();

// Arm oder Bein aus zwei gleich langen Knochen (l), dessen Hand oder Fuß der Reihe nach an den orten liegt: Zeichnung und Regeln.
// takt = [[Prozent, Nummer des Orts], …], seite = wohin Ellbogen oder Knie ausweicht, malen(Wurzel, Gelenk, Ende) liefert [oberes, unteres Teil], v = Vorlauf
const gelenk = (kl, W, orte, l, seite, takt, dauer, malen, v = 0) => { const st = orte.map(H => { const E = knick(W, H, l, seite); return { H, E, o: winkel(W, E), u: winkel(E, H) }; }), o = st.map(q => f(kurz(q.o - st[0].o))), u = st.map((q, i) => f(kurz(q.u - st[0].u) - o[i]));
  const regel = (n, w) => `.${kl}${n}{animation:${kl}${n} ${dauer}s ease-in-out ${v ? f(v) + "s " : ""}infinite}@keyframes ${kl}${n}{${takt.map(([p, i]) => `${p}{transform:rotate(${w[i]}deg)}`).join("")}}`, [oben, unten] = malen(W, st[0].E, st[0].H);
  return { bild: dreh(kl + 1, ...W, dreh(kl + 2, ...st[0].E, unten) + oben), css: regel(1, o) + regel(2, u) }; };

// ---- Fassadenkletterer ---- im Profil an der linken Kante von Turm B, dort läuft die Führungsschiene der Fensterputzer hinauf. Hüfte bei (0, 0), die
// Schiene bei x = W. Helm, Gurt und Seil sitzen vorschriftsmäßig – Schlips und Aktentasche auch. Eine Runde: durchschnaufen, ferne Hand und ferner Fuß
// greifen höher, hochdrücken, naher Fuß, nachdrücken, nahe Hand. Was greift, bleibt an der Wand, während sich der Körper hebt.
const KLETTERER = (() => { const N = "fu-fassadenkletterer", G = .84, W = 1.35, T = 4.2, HUB = 1.9, RUNDEN = 16, K = 12, o = BT.oben, sims = zelle(BT, 12, 0).y + BT.gh, X = BT.x + .02 - W * G, Y = sims - (2.3 - HUB) * G, SEIL = X + .8 * G, [j, js, jl, jf] = ["#7190b3", "#567499", "#a3bbd4", "#4d678a"], [b, bs, bl] = ["#4b5368", "#394054", "#626b81"], haut = HAUT[1];
  // Hub des Körpers und Wege der Glieder in einer Runde (u = 0 … 1)
  const sanft = x => (x = Math.max(0, Math.min(1, x)), x * x * (3 - 2 * x)), teil = (u, a, e) => sanft((u - a) / (e - a)), hoch = u => 1.3 * teil(u, .54, .7) + .6 * teil(u, .8, .9);
  const ort = (x, y, a, e) => u => { const s = teil(u, a, e); return [x - .34 * Math.sin(Math.PI * s), y + hoch(u) - HUB * s]; };
  // Glied aus zwei Knochen (l, m): Zeichnung in der Ruhelage und Regeln; Zwischenbilder nur, wo sich die Bewegung krümmt
  const glieder = (kl, S, pos, l, m, seite, malen) => { const ZEIT = [0, .3, .36, .42, .46, .52, .54, .58, .62, .66, .7, .75, .8, .83, .86, .9, .95, 1], st = ZEIT.map(u => { const H = pos(u), E = knick(S, H, l, seite, m); return { E, H, o: winkel(S, E), u: winkel(E, H) }; });
    const A = st.map(q => kurz(q.o - st[0].o)), B = st.map((q, i) => kurz(kurz(q.u - st[0].u) - A[i])), duenn = w => { const nehmen = [0]; let a = 0; for (let i = 2; i < w.length; i++) { let gut = true; for (let k = a + 1; k < i; k++) if (Math.abs(w[a] + (w[i] - w[a]) * (ZEIT[k] - ZEIT[a]) / (ZEIT[i] - ZEIT[a]) - w[k]) > .7) gut = false; if (!gut) nehmen.push(a = i - 1); } return [...nehmen, w.length - 1]; };
    const regel = (n, w) => `.${kl}${n}{animation:${kl}${n} ${T}s linear infinite}@keyframes ${kl}${n}{${duenn(w).map(i => `${f(ZEIT[i] * 100)}%{transform:rotate(${f(w[i])}deg)}`).join("")}}`, [oben, unten] = malen(S, st[0].E, st[0].H);
    return { bild: dreh(kl + 1, ...S, dreh(kl + 2, ...st[0].E, unten) + oben), css: regel(1, A) + regel(2, B) }; };
  // Ärmel aufgekrempelt: Oberarm im Hemd, Unterarm bloß, die Faust um die Schiene geschlossen
  const faust = (x, y, c, d) => F(weich(`${f(x - .2)},${f(y + .1)} ${f(x - .17)},${f(y - .15)} ${f(x)},${f(y - .24)} ${f(x + .15)},${f(y - .18)} ${f(x + .17)},${f(y + .14)} ${f(x + .02)},${f(y + .21)}`), c) + L([-.09, .01, .1].map(a => `M${f(x - .02)} ${f(y + a)}H${f(x + .15)}`).join(""), d, .035);
  const arm = fern => (S, E, H) => { const p = t => [E[0] + (H[0] - E[0]) * t, E[1] + (H[1] - E[1]) * t], h = fern ? imSchatten(haut, .16) : haut; return [glied(S, E, .27, .22, fern ? jf : j, fern ? "" : js), glied(E, p(.94), .175, .125, h, fern ? "" : imSchatten(haut, .15)) + faust(H[0], H[1], h, fern ? "#a9805f" : "#b98a66") + glied(E, p(.24), .215, .215, fern ? jf : jl, fern ? "" : j)]; };
  const schuh = (x, y, c, d, w = 0) => `<g transform="rotate(${w} ${f(x)} ${f(y)})">` + F(weich(`${f(x - .36)},${f(y + .06)} ${f(x - .24)},${f(y - .24)}! ${f(x + .14)},${f(y - .22)}! ${f(x + .3)},${f(y - .02)} ${f(x + .46)},${f(y + .1)} ${f(x + .44)},${f(y + .32)}! ${f(x - .36)},${f(y + .32)}!`), c) + F(rechteck(x - .38, y + .24, .84, .1), d) + "</g>";
  const bein = fern => (S, E, H) => [glied(S, E, .36, .27, fern ? bs : b, fern ? "" : bs), schuh(...H, fern ? "#5f4032" : "#83563f", fern ? "#3d2c26" : "#54372a", fern ? 0 : -14) + glied(E, [H[0] - .04, H[1] - .1], .26, .18, fern ? bs : b, fern ? "" : bs)];
  const g = { af: glieder(N + "-af", [.22, -1.66], ort(W - .04, -1.2, .3, .42), 1, 1, 1, arm(true)), bf: glieder(N + "-bf", [.05, .03], ort(W - .5, 1.97, .4, .52), 1.1, 1.06, -1, bein(true)), bn: glieder(N + "-bn", [-.03, .05], ort(W - .44, .68, .7, .8), 1.1, 1.06, -1, bein(false)), an: glieder(N + "-an", [.3, -1.6], ort(W - .04, -3.1, .88, 1), 1, 1, 1, arm(false)) };
  const rumpf = F(weich("-.02,-2.04 -.34,-1.82 -.48,-1.2 -.46,-.44! .36,-.3! .48,-.9 .58,-1.5 .48,-1.9 .28,-2.06"), j) + F(weich(".1,-2.04 .28,-2.06 .48,-1.9 .58,-1.5 .48,-.9 .36,-.3! .02,-.37! .2,-1 .24,-1.6"), js) + F(weich("-.06,-2 -.34,-1.82 -.48,-1.2 -.46,-.6 -.36,-1.2 -.22,-1.7"), jl)
    + F(weich("-.47,-.5! -.6,-.04 -.42,.34 .06,.4 .34,.08 .37,-.34!"), b) + F(weich("-.47,-.5! -.6,-.04 -.42,.34 -.38,-.06 -.34,-.46!"), bl) + F("M-.49 -.58L.39 -.42L.38 -.2L-.5 -.36Z", "#8c3f4b") + L("M-.48 -.3Q-.52 .34 -.1 .54Q.26 .4 .36 -.1", "#8c3f4b", .12);
  const schlips = dreh("fu-pendel", .02, -1.98, F(weich(".1,-2.08! -.3,-2.24 -.74,-2.08 -1.3,-2.3! -1.46,-2.04! -1.3,-1.86! -.72,-1.76 -.3,-1.92 .04,-1.86!"), "#b33c48") + F(weich("-1.46,-2.04! -1.3,-1.86! -.72,-1.76 -.3,-1.92 .04,-1.86! -.3,-2.02 -.74,-1.9"), "#8c2f3a"), "--w:7deg;--d:.8s");
  const tasche = dreh("fu-pendel", -.5, -.4, L("M-.5 -.4V.84", "#6b635a", .1) + L("M-.78 1.1Q-.78 .84 -.5 .84Q-.22 .84 -.22 1.1", "#5f3f2a", .13) + F("M-.3 1.14L.1 .82L.22 1.34Z", "#fdfcf9") + F("M-1.1 1.1H.1L.16 2.02H-1.16Z", "#9a6742") + F("M-.2 1.1H.1L.16 2.02H-.16Z", "#7c4f33") + F("M-1.1 1.1H.1L.13 1.48Q-.5 1.76 -1.13 1.48Z", "#b27c52") + F("M-.63 1.5H-.37V1.76H-.63Z", "#e0bd68"), "--w:6deg;--d:1.3s");
  const kopf = `<g transform="rotate(-25 .2 -2.1)">${kopfbild({ x: .28, y: -2.74, haut, haar: "#5b4030", kopf: "helm", hut: "#cf3a3c", brille: true, hals: true })}</g>` + F(weich("-.12,-2.1! .08,-2.2 .44,-2.06! .42,-1.92 .16,-1.9"), "#e6ecf2");
  // Weg: Der Körper hebt sich in jeder Runde um HUB, außen zählt eine zweite Bewegung die Runden mit. Oben lässt er sich in zwei Runden am Seil hinunter.
  const L_ = HUB * G, zahl = `.${N}-weg{animation:${N}-weg ${f(RUNDEN * T)}s steps(1,end) infinite}@keyframes ${N}-weg{${Array.from({ length: K }, (_, i) => `${f(i * 100 / RUNDEN)}%{transform:translate(0,${f(-i * L_)}px)}`).join("")}${f(K * 100 / RUNDEN)}%{transform:translate(0,${f(-K * L_)}px);animation-timing-function:linear}${f((K + 1) * 100 / RUNDEN - .01)}%{transform:translate(0,${f(-(K / 2 - 1) * L_)}px)}${f((K + 1) * 100 / RUNDEN)}%{transform:translate(0,${f(-K / 2 * L_)}px);animation-timing-function:linear}99.99%,100%{transform:translate(0,${f(L_)}px)}}`;
  const hub = `.${N}-hub{animation:${N}-hub ${T}s linear infinite}@keyframes ${N}-hub{${[0, .54, .58, .62, .66, .7, .8, .83, .86, .9, 1].map(u => `${f(u * 100)}%{transform:translate(0,${f(-hoch(u))}px)}`).join("")}}`;
  const schiene = F(rechteck(BT.x - .15, o + .1, .15, 47 - o), "#8d8b97") + F(rechteck(BT.x - .15, o + .1, .05, 47 - o), "#c9c6cb") + F(Array.from({ length: 16 }, (_, i) => rechteck(BT.x - .2, sims + .3 - (i - 5) * BT.fh, .28, .14)).join(""), "#6d6b78");
  const rolle = L(`M${f(BT.x + 1.5)} ${f(o + .02)}L${f(SEIL)} ${f(o - .36)}M${f(BT.x + .5)} ${f(o - .06)}V${f(o - .25)}`, "#5f5d66", .17) + F(rechteck(BT.x + 1.05, o - .34, .7, .4), "#8f867a") + F(kreis(SEIL, o - .3, .17), "#4a4852") + F(kreis(SEIL, o - .3, .07), "#b9bcc4");
  return { bild: `<g class="k-ohne">${schiene}${L(`M${f(SEIL)} ${f(o - .3)}V47`, "#b9848a", .075)}${rolle}</g><g class="${N}-weg">` + am(X, Y, G, `<g class="${N}-hub">${g.af.bild}${g.bf.bild}${tasche}${L("M.36 -.32L.8 -.66", "#8c3f4b", .1) + F(kreis(.8, -.68, .1), "#c9c6cb")}${rumpf}${kopf}${schlips}${g.bn.bild}${g.an.bild}</g>`) + `</g>`,
    css: zahl + hub + "\n" + Object.values(g).map(x => x.css).join("\n") }; })();

// ---- Yoga ---- Baumhaltung auf dem Technikgeschoss von Turm B. Der Kollege kippt fast, der Storch daneben kann es am besten.
const YOGA = (() => { const N = "fu-dachyoga", G = .6, y = bo - 1.8, matte = (x, c) => F(`M${f(x - .86)} ${f(y - .1)}H${f(x + .78)}L${f(x + .84)} ${f(y)}H${f(x - .92)}Z`, c) + F(kreis(x + .82, y - .1, .1), misch(c, "#fff3e2", .25)) + F(rechteck(x - .9, y - .03, 1.72, .05), imSchatten(c, .25));
  // Baum: Das Knie steht weit draußen, der Fuß liegt an der Wade – dazwischen bleibt Himmel
  const baum = (hose, haut) => beinbild({ x: -.04, y: -2.05, hose, schuh: haut }) + glied([.1, -2], [1.42, -1.72], .29, .21, hose, imSchatten(hose, .2)) + F(pfad("M.42 -.98Q.12 -.9 .1 -.5Q.2 -.38 .32 -.46L.62 -.84Z"), haut) + glied([1.42, -1.72], [.52, -.86], .21, .15, hose, imSchatten(hose, .2));
  const ohneArm = o => { const t = figur({ ...o, klV: "fu-x" }); return t.slice(0, t.indexOf('<g class="fu-x"')); }, [r, rs] = ["#cf5f70", "#aa4a5e"], haut = HAUT[2], hs = imSchatten(haut, .16);
  // die Arme der Frau als Raute über dem Kopf, die Handflächen aneinander
  const raute = glied([-.4, -3.76], [-1.12, -4.78], .22, .17, rs) + glied([-1.12, -4.78], [.02, -5.96], .16, .11, hs), sie = raute + ohneArm({ mantel: r, hose: "#54506a", kopf: "zopf", haar: "#4b342a", kurzarm: true, haut, armH: [-.22, -2.1], schatten: false, beine: baum("#54506a", haut) })
    + glied([1.3, -4.74], [.16, -5.98], .17, .11, haut, hs) + glied([.42, -3.7], [1.3, -4.74], .2, .17, haut, hs) + glied([.42, -3.7], [.9, -4.27], .25, .24, r, rs) + F(weich("-.02,-5.9 .02,-6.4 .1,-6.62 .2,-6.4 .24,-5.9"), haut);
  const schlips = dreh(N + "-schlips", .24, -3.86, F("M.14 -3.92L.34 -3.94L.38 -3.72L.24 -3.7Z", "#7c2f3a") + F("M.26 -3.72H.37L.56 -2.8L.42 -2.56L.24 -2.78Z", "#9c3b46"));
  const er = figur({ mantel: "#93abc6", hose: "#4f5a70", kopf: "kurz", haar: "#6b6460", bart: "kurz", brille: true, haut: HAUT[1], armV: [1.86, -4.2], armH: [-1.72, -4.3], klV: N + "-armv", klH: N + "-armh", schatten: false, vorn: schlips, beine: baum("#4f5a70", HAUT[1]) });
  // Storch mit kräftigerem Schatten und breiteren Schwungfedern als sonst, sonst ginge er vor dem hellen Himmel unter
  const sm = storch({ s: -1, einbein: true, klHals: N + "-hals" }) + F(weich("-1.1,-3 -.7,-2.6 0,-2.38 .7,-2.42 .9,-2.6 .1,-2.72 -.6,-2.95"), "#b4bfcd") + F(weich("-.2,-2.86 .4,-3.16 1.1,-3.02 1.98,-2.1! 1.58,-2.16! 1.5,-1.96! 1,-2.24 .4,-2.36"), "#35323a") + F(weich(".2,-2.86 .6,-3.02 1.06,-2.92 1.4,-2.56 .9,-2.72"), "#5b5862");
  return { bild: matte(728.75, "#9b8db5") + matte(730.95, "#7fa8a3") + am(733.55, bo - 1.05, .42, sm)
      + am(728.75, y - .1, G, sie, "fu-pendel", "transform-box:view-box;transform-origin:0px 0px;--w:1deg;--d:3.4s") + am(730.85, y - .1, G, er, N + "-kippt"),
    css: `.intro[data-funde~="dachyoga"] .bt-warn circle:nth-child(3),.intro[data-funde~="dachyoga"] .bt-warn circle:nth-child(4){display:none}
.${N}-kippt{transform-box:view-box;transform-origin:0px 0px;animation:${N}-kippt 9s ease-in-out infinite}@keyframes ${N}-kippt{0%,14%,100%{transform:rotate(0deg)}21%{transform:rotate(4deg)}28%{transform:rotate(-9deg)}34%{transform:rotate(6deg)}41%{transform:rotate(-5deg)}47%{transform:rotate(9deg)}54%,59%{transform:rotate(18deg)}67%{transform:rotate(-7deg)}75%{transform:rotate(4deg)}83%{transform:rotate(-2deg)}}
.${N}-armv{animation:${N}-armv 9s ease-in-out infinite}@keyframes ${N}-armv{0%,14%,83%,100%{transform:rotate(0deg)}28%{transform:rotate(-26deg)}34%{transform:rotate(14deg)}47%{transform:rotate(-30deg)}51%{transform:rotate(16deg)}55%{transform:rotate(-44deg)}59%{transform:rotate(10deg)}67%{transform:rotate(-22deg)}75%{transform:rotate(6deg)}}
.${N}-armh{animation:${N}-armh 9s ease-in-out infinite}@keyframes ${N}-armh{0%,14%,83%,100%{transform:rotate(0deg)}28%{transform:rotate(-18deg)}34%{transform:rotate(22deg)}47%{transform:rotate(-12deg)}51%{transform:rotate(34deg)}55%{transform:rotate(-6deg)}59%{transform:rotate(30deg)}67%{transform:rotate(-12deg)}75%{transform:rotate(8deg)}}
.${N}-schlips{animation:${N}-schlips 9s ease-in-out infinite}@keyframes ${N}-schlips{0%,20%,83%,100%{transform:rotate(-4deg)}30%{transform:rotate(12deg)}47%{transform:rotate(4deg)}57%{transform:rotate(-30deg)}67%{transform:rotate(12deg)}}
.${N}-hals{animation:${N}-hals 9s ease-in-out infinite}@keyframes ${N}-hals{0%,48%,78%,100%{transform:rotate(0deg)}56%,70%{transform:rotate(-7deg)}}` }; })();

// ---- Antennenmonteur ---- steht am Querträger, lehnt sich weit in den Haltegurt und zieht die Schelle einer Richtantenne fest. Seine Brezel holt sich derweil die Krähe.
const MONTEUR = (() => { const N = "fu-antennenmonteur", G = .6, X = 712.06, Y = ao - 4.55, W = 20, a = W * Math.PI / 180, T = 6, ay = Y - 2.5, sy = Y - 1.86, lokal = (x, y) => { const u = (x - X) / G, v = (y - Y) / G; return [f(u * Math.cos(a) + v * Math.sin(a)), f(-u * Math.sin(a) + v * Math.cos(a))]; };
  const [nx, ny] = lokal(MAST + .16, sy), dreht = [-24, 22], ort = w => { const q = (w - W + 4) * Math.PI / 180; return [nx + Math.cos(q) * 1.16, ny + Math.sin(q) * 1.16]; }, [oj, ojs] = ["#d98a4b", "#b56c35"], haut = HAUT[1];
  // drei kräftige Züge, dann eine lange Pause
  const takt = [["0%,6%", 0], ["14%", 1], ["21%", 0], ["29%", 1], ["36%", 0], ["46%,84%", 1], ["100%", 0]];
  const schluessel = `<g transform="translate(${f(nx)} ${f(ny)}) rotate(${4 - W})">` + dreh(N + "-schluessel", 0, 0, F("M.16 -.13H1.66Q1.8 0 1.66 .13H.16Z", "#7f8a93") + F("M.16 -.13H1.66Q1.74 -.07 1.76 -.02H.16Z", "#c3cbd1") + F(weich(".26,-.18 .04,-.38 -.28,-.38! -.14,-.1! -.14,.1! -.28,.38! .04,.38 .26,.18"), "#7f8a93")) + "</g>";
  const arm = gelenk(N + "-arm", [-.3, -3.7], dreht.map(ort), .84, -1, takt, T, (w, e, h) => [glied(w, e, .25, .21, oj, ojs), F(kreis(h[0], h[1], .2, .19), haut) + glied(e, [h[0] * .9 + e[0] * .1, h[1] * .9 + e[1] * .1], .21, .16, oj, ojs)]);
  const gurt = F(pfad("M-.68 -2.5Q0 -2.34 .66 -2.5V-2.2Q0 -2.04 -.7 -2.2Z"), "#7c3f49") + L("M-.36 -2.3L-.3 -3.96M.3 -2.3L.2 -4", "#7c3f49", .13) + F("M.3 -2.4H.98L.9 -1.4Q.62 -1.3 .36 -1.4Z", "#6f5a47") + F("M.72 -2.4H.98L.9 -1.4L.68 -1.34Z", "#564537") + L("M.44 -2.4V-2.8M.62 -2.4L.66 -2.9", "#d9b04e", .12) + L("M.84 -2.4L.9 -2.74", "#8f9aa3", .1);
  const t = figur({ s: -1, mantel: oj, hose: "#55607a", kopf: "helm", hut: "#e6bf5f", haar: "#4b342a", haut, armH: lokal(MAST + .04, sy - .5), klV: "fu-x", vorn: gurt, schatten: false, beine: beinbild({ s: -1, x: .26, y: -2.05, hose: "#55607a", schuh: "", fern: true }) + beinbild({ s: -1, x: -.26, y: -2.05, hose: "#55607a", schuh: "" }) }), leib = t.slice(0, t.indexOf('<g class="fu-x"'));
  // die Schuhe stehen flach auf dem Träger, obwohl der Mann schräg im Gurt hängt
  const schuh = x => schuhbild({ s: -1, x, y: 0, schuh: "#4a3f3a" }), fuesse = am(X, Y, G, E(-.06, .02, .78, .09, "#4a4852", 'opacity=".5"') + schuh(.24) + schuh(-.2));
  const brezel = (x, y, r) => { const p = (u, v) => `${f(x + u * r)} ${f(y + v * r)}`, d = `M${p(.5, .62)}C${p(.1, .2)} ${p(-.3, -.1)} ${p(-.62, -.5)}C${p(-1, -.9)} ${p(-1.3, .1)} ${p(-.8, .5)}C${p(-.5, .8)} ${p(.5, .8)} ${p(.8, .5)}C${p(1.3, .1)} ${p(1, -.9)} ${p(.62, -.5)}C${p(.3, -.1)} ${p(-.1, .2)} ${p(-.5, .62)}`; return L(d, "#8f5527", r * .46) + L(d, "#c0803f", r * .28); };
  const kraehenbild = `<g class="${N}-kraehe">` + kraehe({ s: -1 }) + dreh("fu-pendel", -1.3, -1.2, brezel(-1.3, -.56, .68), "--w:9deg;--d:1.1s") + `</g>`;
  // Schelle mit der neuen Richtantenne: Sie ruckt bei jedem Zug am Schlüssel
  const antenne = dreh(N + "-ruckt", MAST, ay, L(`M${MAST} ${f(ay)}H${f(MAST - 2.1)}`, "#6b6973", .13) + L([.5, .86, 1.2, 1.54, 1.88].map((q, i) => `M${f(MAST - q)} ${f(ay - .66 + i * .07)}V${f(ay + .66 - i * .07)}`).join(""), "#7f7d88", .11));
  const schelle = F(rechteck(MAST - .32, ay - .1, .16, sy - ay + .24), "#5d5b64") + F(rechteck(MAST - .2, sy - .2, .4, .4) + rechteck(MAST - .2, ay - .14, .34, .28), "#77757d") + F(rechteck(MAST - .2, sy - .2, .14, .4) + rechteck(MAST - .2, ay - .14, .12, .28), "#c3c5cc"), haken = [X + G * (-.5 * Math.cos(a) + 2.34 * Math.sin(a)), Y + G * (-.5 * Math.sin(a) - 2.34 * Math.cos(a))];
  return { bild: am(710.62, ao - 5.05, .46, kraehenbild) + antenne + schelle + am(X, Y, G, `<g transform="rotate(${W})">${leib}</g>`) + fuesse
      + L(`M${f(MAST + .1)} ${f(Y - 1.3)}Q${f((MAST + haken[0]) / 2)} ${f((Y - 1.3 + haken[1]) / 2 + .07)} ${f(haken[0])} ${f(haken[1])}`, "#7c3f49", .11) + F(rechteck(MAST - .15, Y - 1.38, .3, .16), "#7c3f49") + am(X, Y, G, `<g transform="rotate(${W})">${schluessel}${arm.bild}</g>`),
    css: `.intro[data-funde~="antennenmonteur"] .bt-warn circle:nth-child(-n+2){display:none}
${arm.css}
.${N}-schluessel{animation:${N}-schluessel ${T}s ease-in-out infinite}@keyframes ${N}-schluessel{${takt.map(([p, i]) => `${p}{transform:rotate(${dreht[i]}deg)}`).join("")}}
.${N}-ruckt{animation:${N}-ruckt ${T}s ease-in-out infinite}@keyframes ${N}-ruckt{0%,6%{transform:rotate(-8deg)}14%{transform:rotate(-3deg)}21%{transform:rotate(-5deg)}29%{transform:rotate(0deg)}36%{transform:rotate(-2deg)}46%,90%{transform:rotate(1deg)}100%{transform:rotate(-8deg)}}
.${N}-kraehe{animation:${N}-kraehe 7s ease-in-out infinite}@keyframes ${N}-kraehe{0%,58%{transform:translate(0,0)}61%{transform:translate(-.1px,-.5px)}64%,70%{transform:translate(-.2px,0)}73%{transform:translate(-.1px,-.4px)}76%,100%{transform:translate(0,0)}}` }; })();

export default [
  // Diese beiden Szenen sind schon in der Seite gezeichnet (intro-boni.mjs)
  { n: "fensterputzer", ort: "boni", platz: "turm-b-fenster", dazu: ["putzer"] },
  { n: "turmflieger", ort: "boni", platz: "turm-a-wand", wetter: "sbr", dazu: ["flieger"], kalender: FLIEGER_KALENDER },
  // Fenster leuchten als Herz (immer am Valentinstag, sonst ab und zu)
  { n: "herzfenster", ort: "turm", platz: "turm-b-fenster", wetter: "sbrn", stufe: 2,
    bild: HERZ,
    css: DUNKEL("herzfenster") + `.fu-hf-schlag{opacity:0;animation:fu-hf-schlag 3.2s ease-in-out infinite}@keyframes fu-hf-schlag{0%,46%,100%{opacity:0}7%{opacity:.5}16%{opacity:.08}24%{opacity:.4}}
.fu-hf-spaet{animation:fu-hf-spaet 16s steps(1,end) infinite}@keyframes fu-hf-spaet{0%{opacity:0}17%{opacity:1}18%{opacity:0}19.5%,96%{opacity:1}97%,100%{opacity:0}}`,
    kalender: luft("herzfenster", 18, HERZ) },
  // Ein Smiley aus Fenstern, das zwinkert
  { n: "smiley", ort: "turm", platz: "turm-b-fenster", wetter: "sbrn", stufe: 2,
    bild: SMILEY,
    css: DUNKEL("smiley") + `.intro[data-funde~="smiley"] .bt-a .bt-licht{display:none}
.fu-smiley-auf{animation:fu-smiley-auf 6s steps(1,end) infinite}.fu-smiley-zu{opacity:0;animation:fu-smiley-zu 6s steps(1,end) infinite}
@keyframes fu-smiley-auf{0%{opacity:1}55%{opacity:0}88%,100%{opacity:1}}@keyframes fu-smiley-zu{0%{opacity:0}55%{opacity:1}88%,100%{opacity:0}}`,
    kalender: luft("smiley", 20, SMILEY) },
  // „Snake“ in den Bürofenstern
  { n: "fensterschlange", ort: "turm", platz: "turm-b-fenster", wetter: "sbrn", stufe: 3,
    bild: SCHLANGE.bild, css: DUNKEL("fensterschlange") + SCHLANGE.css },
  // Lichtwelle: Etage für Etage geht in Turm A das Licht an
  { n: "lichtwelle", ort: "turm", platz: "turm-a-fenster", wetter: "sbrn", stufe: 2,
    bild: OLA.bild, css: OLA.css, kalender: OLA.kal },
  // Ein Riesenaffe sitzt auf der Dachkante, hält sich am Mast und isst eine Banane; ein Doppeldecker umkreist ihn
  { n: "riesenaffe", ort: "turm", platz: "turm-a-dach", stufe: 3, bild: AFFE.bild, css: AFFE.css },
  // Fassadenkletterer am Seil
  { n: "fassadenkletterer", ort: "turm", platz: "turm-b-wand", stufe: 2, bild: KLETTERER.bild, css: KLETTERER.css },
  // Yoga auf dem Dach
  { n: "dachyoga", ort: "turm", platz: "turm-b-dach", zeit: "fs", wetter: "s", stufe: 2, bild: YOGA.bild, css: YOGA.css },
  // Am Mast wird geschraubt
  { n: "antennenmonteur", ort: "turm", platz: "turm-a-dach", stufe: 2, bild: MONTEUR.bild, css: MONTEUR.css },
];
