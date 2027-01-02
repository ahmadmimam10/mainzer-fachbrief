// Fundstücke an den Bonifaziustürmen. Sie liegen im Stadtband hinter den Häusern (wie die Türme selbst); die Maße
// kommen aus intro-boni.mjs: A = hoher Turm links (x 707…720,8, Dach y 8,6), BT = Turm rechts (x 724,2…736,1, Dach y 14,4).
// zelle(turm, geschoss, spalte) liefert ein Fenster (Geschoss 1 = unten, Spalte 0 = links).
import { A, BT, zelle, MAST, rechteck } from "../intro-boni.mjs";
import { f, am, dreh, pfad, misch, imSchatten, figur, HAUT, beinbild, hand, kreis, L, F, E } from "./hilfen.mjs";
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
const luft = (n, oben, bild) => ({ bild: bild + `<path class="fu-${n}-luft" fill="none" d="${fenster(BT, oben + 2, 2)}"/>`, css: `.g-bild .fu-${n}-luft{display:none}` });

// ---- Herz ---- Ein Büro (rechter Bogen) brennt noch gewöhnlich gelb und stellt erst nach einem Augenblick um
const SPAET = scheiben({ 18: [[10, 12]] });
const HERZ = (() => { const alle = scheiben({ 18: [[3, 6], [10, 13]], 17: [[1, 15]], 16: [[2, 14]], 15: [[4, 12]], 14: [[7, 9]] }), rest = alle.filter(([n, k]) => !SPAET.some(([a, b]) => a === n && b === k));
  const [x, y] = mitte(BT, 16, 8), kopf = (a, h) => kreis(a, y - h, .13) + `M${f(a - .19)} ${f(y)}V${f(y - h + .3)}Q${f(a - .17)} ${f(y - h + .14)} ${f(a)} ${f(y - h + .14)}Q${f(a + .17)} ${f(y - h + .14)} ${f(a + .19)} ${f(y - h + .3)}V${f(y)}Z`;
  return buero(BT, rest, PINK, [[17, 2, 2], [17, 5, 1], [17, 11, 3], [17, 14, 4], [16, 3, 3], [16, 5, 4], [16, 12, 1], [15, 5, 1], [15, 11, 2], [18, 4, 2]])
    + `<path class="fu-hf-schlag" fill="#ffd9dc" d="${rest.map(([n, k]) => scheibe(BT, n, k)).join("")}"/>`
    + F(kopf(x - .22, .62) + kopf(x + .2, .68), "#a8405c")
    + buero(BT, SPAET, GELB, [[18, 11, 1]]) + `<g class="fu-hf-spaet">${buero(BT, SPAET, PINK, [[18, 11, 1]])}</g>`; })();

// ---- Smiley ---- zwinkert und streckt dabei die Zunge heraus
const SMILEY = (() => { const g = r => buero(BT, scheiben(r), GELB);
  return g({ 19: [[4, 6]], 18: [[4, 6]], 16: [[1, 2], [14, 15]], 15: [[2, 5], [11, 14]], 14: [[4, 12]] })
    + `<g class="fu-smi-auf">${g({ 19: [[10, 12]], 18: [[10, 12]] })}</g><g class="fu-smi-zu">${g({ 18: [[9, 13]] })}${buero(BT, scheiben({ 13: [[9, 11]] }), ["#d9596a", "#e88a92"])}</g>`; })();

// ---- Schlange ---- Spielfeld: Spalten 0 … 4, Geschosse 10 … 19; der Weg ist eine geschlossene Runde, ein Feld je Schritt
const WEG = (() => { const w = []; let [c, n] = [0, 10]; w.push([c, n]); for (const [r, z] of [["r", 4], ["o", 2], ["l", 3], ["o", 2], ["r", 3], ["o", 3], ["l", 2], ["o", 2], ["l", 2], ["u", 9]]) for (let i = 0; i < z; i++) { c += { r: 1, l: -1 }[r] || 0; n += { o: 1, u: -1 }[r] || 0; w.push([c, n]); } w.pop(); return w; })();
const SCHRITT = .32, LANG = 8, RUNDE = f(WEG.length * SCHRITT);
const SCHLANGE = (() => { const z0 = zelle(BT, 10, 0), N = WEG.length, [g, l, s] = ["#83b968", "#b3d995", "#55874a"], w = BT.cw, h = BT.gh - .13;
  // alle Teile sitzen im Feld (0, 0) … (w, h) und springen auf dem Weg von Fenster zu Fenster; der Kopf schaut in die Laufrichtung
  const feld = (d = "") => `<path fill="${g}" d="${[0, 1, 2].map(i => rechteck(w * TEIL[i] + (i && .04), 0, w * (TEIL[i + 1] - TEIL[i]) - (i && .04) - (i < 2 && .04), h)).join("")}"/>` + d;
  const schuppen = F([0, 1, 2].map(i => rechteck(w * TEIL[i] + (i && .04), 0, w * (TEIL[i + 1] - TEIL[i]) - (i && .04) - (i < 2 && .04), .24)).join(""), l) + F([.27, .8, 1.32].map(x => `M${f(x)} .36L${f(x + .17)} .58L${f(x)} .8L${f(x - .17)} .58Z`).join(""), s);
  const kopf = feld(F(rechteck(.04, .62, w - .04, .07), s) + F(kreis(1.2, .3, .17), "#fdfcf9") + F(kreis(1.25, .31, .09), "#2c2a2e")) + `<g class="fu-fs-zunge"><path fill="none" stroke="#d9455a" stroke-width=".1" d="M${f(w)} .66h.3l.2-.14M${f(w + .3)} .66l.2 .14"/></g>`;
  const schwanz = F(`M0 ${f(h * .34)}L${f(w)} 0V${f(h)}L0 ${f(h * .66)}Z`, g) + F(`M0 ${f(h * .34)}L${f(w)} 0V.24L0 ${f(h * .5)}Z`, l);
  const x = c => f(BT.sx[c] - z0.x), y = n => f(-(n - 10) * BT.fh); let blick = 1;
  const weg = WEG.map(([c, n], i) => { const v = WEG[(i + 1) % N][0] - c; if (v) blick = v; return `${f(i / N * 100)}%{transform:translate(${f(+x(c) + (blick < 0 ? w : 0))}px,${y(n)}px) scale(${blick},1)}`; }).join("") + `100%{transform:translate(${x(0)}px,0px) scale(1,1)}`;
  const teile = Array.from({ length: LANG }, (_, i) => `<g class="fu-fs-teil" style="--v:${f(i * SCHRITT - RUNDE)}s">${i ? i === LANG - 1 ? schwanz : feld(schuppen) : kopf}</g>`).reverse().join("");
  // Äpfel: liegen da, bis der Kopf kommt, und beulen danach die Schlange aus, bis der Schwanz vorbei ist
  const apfel = (i, kl) => { const [c, n] = WEG[i], z = zelle(BT, n, c), a = z.x + w / 2, b = z.y + .62; return `<g class="${kl}">` + F(kreis(a, b + .04, .36, .34), "#d6485a") + F(`M${f(a - .36)} ${f(b + .04)}A.36 .34 0 0 0 ${f(a + .1)} ${f(b + .36)}Q${f(a - .2)} ${f(b + .2)} ${f(a - .2)} ${f(b - .24)}Q${f(a - .36)} ${f(b - .14)} ${f(a - .36)} ${f(b + .04)}Z`, "#ae3348") + F(`M${f(a)} ${f(b - .26)}Q${f(a + .06)} ${f(b - .52)} ${f(a + .32)} ${f(b - .46)}Q${f(a + .24)} ${f(b - .26)} ${f(a)} ${f(b - .26)}Z`, "#6f9a52") + `</g>`; };
  const p = i => f(i / N * 100), i1 = 12, i2 = 23;
  return { bild: `<g transform="translate(${f(z0.x)} ${f(z0.y + .13)})">${teile}</g>` + apfel(i1, "fu-fs-a1") + apfel(i2, "fu-fs-a2"),
    css: `.fu-fs-teil{animation:fu-fs-weg ${RUNDE}s steps(1,end) var(--v) infinite}@keyframes fu-fs-weg{${weg}}
.fu-fs-zunge{opacity:0;animation:fu-fs-zunge 2.56s steps(1,end) infinite}@keyframes fu-fs-zunge{0%{opacity:0}60%{opacity:1}72%{opacity:0}80%{opacity:1}92%,100%{opacity:0}}
.fu-fs-a1,.fu-fs-a2{animation:fu-fs-a1 ${RUNDE}s steps(1,end) infinite}.fu-fs-a2{animation-name:fu-fs-a2}
@keyframes fu-fs-a1{0%{opacity:1}${p(i1)}%{opacity:.5}${p(i1 + LANG)}%{opacity:0}${p(i2)}%,100%{opacity:1}}@keyframes fu-fs-a2{0%{opacity:0}${p(i1)}%{opacity:1}${p(i2)}%{opacity:.5}${p(i2 + LANG)}%,100%{opacity:0}}` }; })();

// ---- Lichtwelle ---- eine La Ola durchs Hochhaus: Mit dem Licht reißen alle die Arme hoch. Im 13. OG ist einer zu spät dran.
const OLA = (() => { const y0 = zelle(A, 6, 0).y, jubel = (x, h, d = 0) => { const y = y0 + A.gh; return kreis(x, y - h, .135) + `M${f(x - .17)} ${f(y)}V${f(y - h + .33)}L${f(x - .3 - d)} ${f(y - h - .1)}L${f(x - .19 - d)} ${f(y - h - .16)}L${f(x - .1)} ${f(y - h + .16)}H${f(x + .1)}L${f(x + .22)} ${f(y - h - .18)}L${f(x + .33)} ${f(y - h - .12)}L${f(x + .17)} ${f(y - h + .33)}V${f(y)}Z`; };
  const alle = Array.from({ length: 18 }, (_, i) => [6, i + 1]), leute = l => F(l.map(([c, a, h, d]) => jubel(A.sx[c] + a, h, d)).join(""), "#b98552"), [g, l] = ["#f9d47c", "#fdeab4"];
  const bild = (id, li, le) => `<g id="${id}">${buero(A, li, [g, l])}${leute(le)}</g>`;
  const etagen = Array.from({ length: 19 }, (_, i) => i + 6).filter(n => n !== A.technik), gang = n => f((n - 6) * .15);
  return { bild: `<defs>${bild("fu-lw-a", alle, [[0, .45, .56], [1, .3, .6], [1, 1, .5, .04], [2, .75, .6], [3, .5, .54], [4, .35, .6], [4, 1.05, .56], [5, .7, .52]])}${bild("fu-lw-b", alle, [[0, .8, .5], [1, .7, .58], [2, .3, .52], [2, 1, .6], [3, .95, .58], [4, .7, .54], [5, .35, .6], [5, 1, .5]])}${bild("fu-lw-c", alle.slice(3), [[1, .4, .56], [2, .7, .6], [3, .5, .5], [3, 1.05, .6], [5, .6, .58]])}</defs>`
      + etagen.map(n => `<use class="fu-lw-etage" style="--v:${f(+gang(n) - 9)}s" href="#fu-lw-${n === 20 ? "c" : n % 2 ? "b" : "a"}" y="${f(-(n - 6) * A.fh)}"/>`).join("")
      + `<g class="fu-lw-spaet"><g transform="translate(0 ${f(-7 * A.fh)})">${buero(A, [[6, 13], [6, 14], [6, 15]], [g, l, ""])}${leute([[4, .75, .58, .04]])}</g></g>`,
    css: `.fu-lw-etage{opacity:0;animation:fu-lw-etage 9s ease-out var(--v) infinite}@keyframes fu-lw-etage{0%{opacity:0}2%,7%{opacity:1}16%,100%{opacity:0}}
.fu-lw-spaet{opacity:0;animation:fu-lw-spaet 9s ease-out infinite}@keyframes fu-lw-spaet{0%,44%{opacity:0}45%,52%{opacity:1}60%,100%{opacity:0}}` }; })();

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

// ---- Fassadenkletterer ---- von hinten gesehen, zwischen den zwei Pfeilern der Schattenseite; Hüfte bei (0, 0). Er hat Helm, Gurt und
// Magnesiabeutel – und die Aktentasche dabei. Hände und Füße bleiben am Beton, während sich der Körper hochdrückt.
const KLETTERER = (() => { const G = .44, X = 734.96, Y = 37.5, HUB = .8, T = 3, K = 13, [j, js, jl] = ["#e3b04b", "#c08c36", "#f0c56e"], [b, bs] = ["#5b6378", "#464d60"];
  // ein Glied: Wurzel, Griffhöhe, Seite; drei Stellungen (frisch gegriffen, einmal, zweimal hochgedrückt)
  const regeln = []; const greif = (kl, W, x, y, l, seite, malen, halb) => { const st = [0, 1, 2].map(i => { const H = [x, y + i * HUB], E = knick(W, H, l, seite); return { H, E, o: winkel(W, E), u: winkel(E, H) }; }), o = st.map(q => f(kurz(q.o - st[0].o))), u = st.map((q, i) => f(kurz(q.u - st[0].u) - o[i]));
    const k = w => `0%{transform:rotate(${w[0]}deg)}20%,50%{transform:rotate(${w[1]}deg)}70%,76%{transform:rotate(${w[2]}deg)}96%,100%{transform:rotate(${w[0]}deg)}`, v = halb ? `${-T / 2}s ` : "";
    regeln.push(`.fu-kl-${kl}1{animation:fu-kl-${kl}1 ${T}s ease-in-out ${v}infinite}@keyframes fu-kl-${kl}1{${k(o)}}.fu-kl-${kl}2{animation:fu-kl-${kl}2 ${T}s ease-in-out ${v}infinite}@keyframes fu-kl-${kl}2{${k(u)}}`);
    const [oben, unten] = malen(W, st[0].E, st[0].H); return dreh(`fu-kl-${kl}1`, ...W, dreh(`fu-kl-${kl}2`, ...st[0].E, unten) + oben); };
  const arm = (W, E, H) => [glied(W, E, .27, .23, j, js), hand({ x: H[0], y: H[1] - .05, u: [H[0] - E[0], H[1] - E[1]], s: H[0] < 0 ? -1 : 1, haut: HAUT[1] }) + glied(E, [H[0] * .93 + E[0] * .07, H[1] * .86 + E[1] * .14], .22, .17, j, js)];
  const bein = (W, E, H) => [glied(W, E, .33, .26, b, bs), F(weich(`${H[0] - .2},${H[1] - .2} ${H[0] + .2},${H[1] - .2} ${H[0] + .24},${H[1] + .18} ${H[0]},${H[1] + .3} ${H[0] - .24},${H[1] + .18}`), "#c75348") + glied(E, [H[0], H[1] - .1], .25, .17, b, bs)];
  const glieder = greif("la", [-.5, -1.72], -1.42, -3.3, 1, 1, arm, 0) + greif("ra", [.5, -1.72], 1.42, -3.3, 1, -1, arm, 1) + greif("lb", [-.27, 0], -1.34, .5, 1.12, -1, bein, 1) + greif("rb", [.27, 0], 1.34, .5, 1.12, 1, bein, 0);
  const rumpf = F(weich("-.3,-2.06 .3,-2.06 .66,-1.9 .72,-1.5 .56,-.8 .5,.02! 0,.1 -.5,.02! -.56,-.8 -.72,-1.5 -.66,-1.9"), j) + F(weich(".3,-2.06 .66,-1.9 .72,-1.5 .56,-.8 .5,.02! .1,.09! .24,-.8 .3,-1.5"), js) + F(weich("-.3,-2.06 -.66,-1.9 -.72,-1.5 -.6,-1 -.5,-1.5 -.3,-1.84"), jl)
    + F(weich("-.5,0! -.55,.3 -.3,.42 0,.3 .3,.42 .55,.3 .5,0!"), b) + F("M-.53 -.1Q0 .02 .53 -.1L.54 .1Q0 .22 -.54 .1Z", "#8b3f45") + L("M-.5 .12Q-.5 .5 -.08 .42M.5 .12Q.5 .5 .08 .42", "#8b3f45", .1);
  const beutel = F("M-.22 -.06H.22L.26 .42Q0 .54 -.26 .42Z", "#4f9094") + F("M.05 -.06H.22L.26 .42Q.14 .5 .02 .49Z", "#3c7579") + F(kreis(0, -.07, .23, .08), "#fdfcf9");
  const kopf = F("M-.2 -2.4H.2V-1.98Q0 -1.86 -.2 -1.98Z", imSchatten(HAUT[1], .2)) + F(kreis(-.57, -2.66, .1, .15) + kreis(.57, -2.66, .1, .15), HAUT[1]) + F(weich("-.56,-2.9 .56,-2.9 .54,-2.5 .3,-2.2 0,-2.14 -.3,-2.2 -.54,-2.5"), "#5b4030") + F(weich("-.66,-2.72! -.7,-3.1 -.42,-3.5 0,-3.62 .42,-3.5 .7,-3.1 .66,-2.72! 0,-2.62"), "#d4463f") + F(weich(".1,-3.6 .42,-3.5 .7,-3.1 .66,-2.72! .28,-2.66! .36,-3.1"), "#a93538") + F("M-.3 -3.2L-.12 -3.34V-2.96L-.32 -2.92ZM.12 -3.34L.3 -3.2L.32 -2.92L.12 -2.96Z", "#8f2f35") + F(weich("-.42,-3.46 -.1,-3.58 -.26,-3.4 -.52,-3.1"), "#e88078");
  const tasche = dreh("fu-pendel", 0, .2, L("M0 .3V1.72", "#6b635a", .1) + L("M-.26 1.96Q-.26 1.72 0 1.72Q.26 1.72 .26 1.96", "#5f3f2a", .12) + F("M.2 2L.62 1.7L.72 2.2Z", "#fdfcf9") + F("M-.74 1.96H.74L.8 2.96H-.8Z", "#9a6742") + F("M.34 1.96H.74L.8 2.96H.4Z", "#7c4f33") + F("M-.74 1.96H.74L.77 2.38Q0 2.66 -.77 2.38Z", "#b27c52") + F("M-.12 2.4H.12V2.64H-.12Z", "#e0bd68"), "--w:5deg;--d:1.5s");
  // Weg: je Runde zweimal hochdrücken, oben durchschnaufen, am Seil wieder hinunter
  const ende = 82, p = t => f(t / K * ende), weg = Array.from({ length: K }, (_, i) => [[0, 0], [.2, 1], [.5, 1], [.7, 2]].map(([t, h]) => `${p(i + t)}%{transform:translate(0,${f(-(2 * i + h) * HUB)}px)}`).join("")).join("") + `${ende}%,86%{transform:translate(0,${f(-2 * K * HUB)}px)}97%,100%{transform:translate(0,0)}`;
  const o = BT.oben;
  return { bild: `<g class="k-ohne">` + L(`M${X} ${f(o)}V47`, "#b8474f", .08) + F(rechteck(X - .32, o - .12, .64, .2), "#77757d") + F(kreis(X, o + .12, .16), "#4a4449") + `</g>` + am(X, Y, G, `<g class="fu-kl-weg">${glieder}${rumpf}${tasche}${beutel}${kopf}</g>`),
    css: `.fu-kl-weg{animation:fu-kl-weg ${f(K * T / ende * 100)}s ease-in-out infinite}@keyframes fu-kl-weg{${weg}}\n` + regeln.join("\n") }; })();

// ---- Yoga ---- Baumhaltung auf dem Technikgeschoss von Turm B. Der Kollege kippt fast, der Storch daneben kann es am besten.
const YOGA = (() => { const G = .45, y = bo - 1.8, matte = (x, c) => F(`M${f(x - .92)} ${f(y - .1)}H${f(x + .8)}L${f(x + .86)} ${f(y)}H${f(x - .98)}Z`, c) + F(kreis(x + .84, y - .1, .1), misch(c, "#fff3e2", .25)) + F(rechteck(x - .96, y - .03, 1.8, .05), imSchatten(c, .25));
  const baum = (hose, haut) => beinbild({ x: -.02, y: -2.05, hose, schuh: haut }) + glied([.16, -2], [1.06, -1.42], .28, .23, hose, imSchatten(hose, .2)) + F(pfad("M.3 -1.2Q.04 -1.12 -.02 -.78Q.08 -.66 .2 -.72L.44 -1.02Z"), haut) + glied([1.06, -1.42], [.36, -1.06], .22, .16, hose, imSchatten(hose, .2));
  const sie = figur({ mantel: "#d76a78", hose: "#54506a", kopf: "dutt", haar: "#4b342a", kurzarm: true, haut: HAUT[2], armV: [.34, -6.36], armH: [.08, -6.34], schatten: false, beine: baum("#54506a", HAUT[2]) });
  const schlips = dreh("fu-yo-schlips", .24, -3.86, F("M.14 -3.92L.34 -3.94L.38 -3.72L.24 -3.7Z", "#9c3b46") + F("M.26 -3.72H.37L.56 -2.8L.42 -2.56L.24 -2.78Z", "#b8474f"));
  const er = figur({ mantel: "#e6e9ec", hose: "#5f6b80", kopf: "kurz", haar: "#77706c", bart: "kurz", brille: true, haut: HAUT[1], armV: [1.8, -4.34], armH: [-1.5, -4.6], klV: "fu-yo-armv", klH: "fu-yo-armh", schatten: false, vorn: schlips, beine: baum("#5f6b80", HAUT[1]) });
  return { bild: matte(728, "#9b8db5") + matte(730.14, "#7fa8a3") + am(732.45, bo - 1.05, .36, storch({ s: -1, einbein: true, klHals: "fu-yo-hals" }))
      + am(728, y - .1, G, sie, "fu-pendel", "transform-box:view-box;transform-origin:0px 0px;--w:1deg;--d:3.4s") + am(730.04, y - .1, G, er, "fu-yo-kippt"),
    css: `.fu-yo-kippt{transform-box:view-box;transform-origin:0px 0px;animation:fu-yo-kippt 9s ease-in-out infinite}@keyframes fu-yo-kippt{0%,100%{transform:rotate(1deg)}10%{transform:rotate(-2deg)}20%{transform:rotate(3deg)}29%{transform:rotate(-5deg)}38%{transform:rotate(7deg)}45%{transform:rotate(-8deg)}54%,58%{transform:rotate(15deg)}65%{transform:rotate(-6deg)}73%{transform:rotate(4deg)}82%{transform:rotate(-2deg)}}
.fu-yo-armv{animation:fu-yo-armv 9s ease-in-out infinite}@keyframes fu-yo-armv{0%,20%,82%,100%{transform:rotate(0deg)}29%{transform:rotate(-16deg)}38%{transform:rotate(12deg)}45%{transform:rotate(-30deg)}50%{transform:rotate(14deg)}54%{transform:rotate(-36deg)}58%{transform:rotate(8deg)}65%{transform:rotate(-20deg)}73%{transform:rotate(6deg)}}
.fu-yo-armh{animation:fu-yo-armh 9s ease-in-out infinite}@keyframes fu-yo-armh{0%,20%,82%,100%{transform:rotate(0deg)}29%{transform:rotate(-12deg)}38%{transform:rotate(20deg)}45%{transform:rotate(-14deg)}50%{transform:rotate(30deg)}54%{transform:rotate(-8deg)}58%{transform:rotate(28deg)}65%{transform:rotate(-10deg)}73%{transform:rotate(8deg)}}
.fu-yo-schlips{animation:fu-yo-schlips 9s ease-in-out infinite}@keyframes fu-yo-schlips{0%,29%,82%,100%{transform:rotate(-4deg)}45%{transform:rotate(8deg)}56%{transform:rotate(-26deg)}65%{transform:rotate(10deg)}}
.fu-yo-hals{animation:fu-yo-hals 9s ease-in-out infinite}@keyframes fu-yo-hals{0%,48%,78%,100%{transform:rotate(0deg)}56%,70%{transform:rotate(-7deg)}}` }; })();

// ---- Antennenmonteur ---- steht am unteren Querträger, hängt im Haltegurt und zieht eine Schelle fest. Seine Brezel holt sich derweil die Krähe.
const MONTEUR = (() => { const G = .44, X = 712.12, Y = ao - 4.55, W = 9, a = W * Math.PI / 180, lokal = (x, y) => { const u = (x - X) / G, v = (y - Y) / G; return [f(u * Math.cos(a) + v * Math.sin(a)), f(-u * Math.sin(a) + v * Math.cos(a))]; };
  const hv = lokal(MAST + .28, Y - 1.72), hh = lokal(MAST + .05, Y - 1.3), g1 = lokal(MAST - .1, Y - .92), [wx, wy] = hv;
  const schluessel = `<g transform="translate(${wx} ${wy}) rotate(-14)">` + F("M-1.02 -.1H.5Q.62 0 .5 .1H-1.02Z", "#8f9aa3") + F("M-1.02 -.1H.5Q.56 -.06 .58 -.02H-1.02Z", "#c3cbd1") + F(weich("-.96,-.16 -1.16,-.34 -1.42,-.34! -1.3,-.1! -1.3,.1! -1.42,.34! -1.16,.34 -.96,.16"), "#8f9aa3") + F([-.2, -.05, .1].map(q => pfad(`M${q} -.13Q${f(q + .07)} -.2 ${f(q + .13)} -.13V.12Q${f(q + .06)} .19 ${q} .12Z`)).join(""), HAUT[1]) + `</g>`;
  const gurt = F(pfad("M-.68 -2.5Q0 -2.34 .66 -2.5V-2.2Q0 -2.04 -.7 -2.2Z"), "#8b3f45") + L("M-.36 -2.3L-.3 -3.96M.3 -2.3L.2 -4", "#8b3f45", .13) + F("M.3 -2.4H.98L.9 -1.4Q.62 -1.3 .36 -1.4Z", "#6f5a47") + F("M.72 -2.4H.98L.9 -1.4L.68 -1.34Z", "#564537") + L("M.44 -2.4V-2.8M.62 -2.4L.66 -2.9", "#d98f3e", .12) + L("M.84 -2.4L.9 -2.74", "#8f9aa3", .1);
  const mann = figur({ s: -1, mantel: "#d98a4b", hose: "#55607a", kopf: "helm", hut: "#f4f1ea", haar: "#4b342a", haut: HAUT[1], armV: hv, armH: hh, klV: "fu-am-dreht", inHand: schluessel, vorn: gurt, schatten: false });
  const brezel = (x, y, r) => { const p = (u, v) => `${f(x + u * r)} ${f(y + v * r)}`, d = `M${p(.5, .62)}C${p(.1, .2)} ${p(-.3, -.1)} ${p(-.62, -.5)}C${p(-1, -.9)} ${p(-1.3, .1)} ${p(-.8, .5)}C${p(-.5, .8)} ${p(.5, .8)} ${p(.8, .5)}C${p(1.3, .1)} ${p(1, -.9)} ${p(.62, -.5)}C${p(.3, -.1)} ${p(-.1, .2)} ${p(-.5, .62)}`; return L(d, "#8f5527", r * .46) + L(d, "#c0803f", r * .28); };
  const kraehenbild = `<g class="fu-am-kraehe">` + kraehe({ s: -1 }) + dreh("fu-pendel", -1.3, -1.2, brezel(-1.3, -.62, .6), "--w:9deg;--d:1.1s") + `</g>`;
  // Schelle mit der neuen Richtantenne: Sie ruckt bei jedem Zug am Schlüssel
  const ay = Y - 1.85, antenne = dreh("fu-am-ruckt", MAST, ay, L(`M${MAST} ${f(ay)}H${f(MAST - 1.72)}`, "#77757d", .1) + L([.42, .74, 1.02, 1.3, 1.58].map((q, i) => `M${f(MAST - q)} ${f(ay - .5 + i * .05)}V${f(ay + .5 - i * .05)}`).join(""), "#8d8c95", .08));
  const schelle = F(rechteck(MAST - .17, Y - 2.02, .34, .34), "#77757d") + F(rechteck(MAST - .17, Y - 2.02, .12, .34), "#b9bcc4") + F(rechteck(MAST - .34, Y - 1.92, .2, .14), "#5d5b64");
  return { bild: am(710.66, ao - 5.05, .42, kraehenbild) + antenne + schelle
      + L(`M${f(MAST + .1)} ${f(Y - .99)}L${f(X + .17)} ${f(Y - .98)}`, "#8b3f45", .09) + am(X, Y, G, `<g transform="rotate(${W})">${mann}</g>`) + F(rechteck(MAST - .13, Y - 1.06, .26, .14), "#8b3f45"),
    css: `.fu-am-dreht{animation:fu-am-dreht 5s ease-in-out infinite}@keyframes fu-am-dreht{0%,8%{transform:rotate(7deg)}16%{transform:rotate(-7deg)}24%{transform:rotate(7deg)}34%{transform:rotate(-8deg)}42%{transform:rotate(7deg)}54%,80%{transform:rotate(-9deg)}100%{transform:rotate(7deg)}}
.fu-am-ruckt{animation:fu-am-ruckt 5s ease-in-out infinite}@keyframes fu-am-ruckt{0%,8%{transform:rotate(-5deg)}16%{transform:rotate(-1deg)}24%{transform:rotate(-2.5deg)}34%{transform:rotate(1deg)}42%{transform:rotate(-1deg)}54%,80%{transform:rotate(0deg)}100%{transform:rotate(-5deg)}}
.fu-am-kraehe{animation:fu-am-kraehe 7s ease-in-out infinite}@keyframes fu-am-kraehe{0%,58%{transform:translate(0,0)}61%{transform:translate(-.1px,-.5px)}64%,70%{transform:translate(-.2px,0)}73%{transform:translate(-.1px,-.4px)}76%,100%{transform:translate(0,0)}}` }; })();

export default [
  // Diese beiden Szenen sind schon in der Seite gezeichnet (intro-boni.mjs)
  { n: "fensterputzer", ort: "boni", platz: "turm-b-fenster", dazu: ["putzer"] },
  { n: "turmflieger", ort: "boni", platz: "turm-a-wand", wetter: "sbr", dazu: ["flieger"] },
  // Fenster leuchten als Herz (immer am Valentinstag, sonst ab und zu)
  { n: "herzfenster", ort: "turm", platz: "turm-b-fenster", wetter: "sbrn", stufe: 2,
    bild: HERZ,
    css: DUNKEL("herzfenster") + `.fu-hf-schlag{opacity:0;animation:fu-hf-schlag 3.2s ease-in-out infinite}@keyframes fu-hf-schlag{0%,46%,100%{opacity:0}7%{opacity:.5}16%{opacity:.08}24%{opacity:.4}}
.fu-hf-spaet{animation:fu-hf-spaet 16s steps(1,end) infinite}@keyframes fu-hf-spaet{0%{opacity:0}17%{opacity:1}18%{opacity:0}19.5%,96%{opacity:1}97%,100%{opacity:0}}`,
    kalender: luft("herzfenster", 18, HERZ) },
  // Ein Smiley aus Fenstern, das zwinkert
  { n: "smiley", ort: "turm", platz: "turm-b-fenster", wetter: "sbrn", stufe: 2,
    bild: SMILEY,
    css: DUNKEL("smiley") + `.fu-smi-auf{animation:fu-smi-auf 6s steps(1,end) infinite}.fu-smi-zu{opacity:0;animation:fu-smi-zu 6s steps(1,end) infinite}
@keyframes fu-smi-auf{0%{opacity:1}72%{opacity:0}92%,100%{opacity:1}}@keyframes fu-smi-zu{0%{opacity:0}72%{opacity:1}92%,100%{opacity:0}}`,
    kalender: luft("smiley", 19, SMILEY) },
  // „Snake“ in den Bürofenstern
  { n: "fensterschlange", ort: "turm", platz: "turm-b-fenster", wetter: "sbrn", stufe: 3,
    bild: SCHLANGE.bild, css: DUNKEL("fensterschlange") + SCHLANGE.css },
  // Lichtwelle: Etage für Etage geht in Turm A das Licht an
  { n: "lichtwelle", ort: "turm", platz: "turm-a-fenster", wetter: "sbrn", stufe: 2,
    bild: OLA.bild, css: OLA.css,
    kalender: { zeit: 2, css: `svg.k-band:has(.fu-lichtwelle)>rect{fill:#3f4b5c}svg.k-band:has(.fu-lichtwelle)>image{filter:brightness(.5) saturate(.75)}` } },
  // Ein Riesenaffe sitzt auf der Dachkante, hält sich am Mast und isst eine Banane; ein Doppeldecker umkreist ihn
  { n: "riesenaffe", ort: "turm", platz: "turm-a-dach", stufe: 3, bild: AFFE.bild, css: AFFE.css },
  // Fassadenkletterer am Seil
  { n: "fassadenkletterer", ort: "turm", platz: "turm-b-wand", stufe: 2, bild: KLETTERER.bild, css: KLETTERER.css },
  // Yoga auf dem Dach
  { n: "dachyoga", ort: "turm", platz: "turm-b-dach", zeit: "fs", wetter: "s", stufe: 2, bild: YOGA.bild, css: YOGA.css },
  // Am Mast wird geschraubt
  { n: "antennenmonteur", ort: "turm", platz: "turm-a-dach", stufe: 2, bild: MONTEUR.bild, css: MONTEUR.css },
];
