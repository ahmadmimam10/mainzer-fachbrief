// Uferpromenade über die ganze Breite: Kaimauer (Oberkante der Abdeckplatte genau y 58,4 – darauf stehen Leute), Weg, Wiese, geschnittene
// Platanen in drei Kronen, Linden, Kirschbäume, Säulenpappeln, Büsche, Beete, Laternen, Bänke, Poller.
// Alle Bäume und Dinge sind für Sonne RECHTS um x = 0 gezeichnet und stehen rechts vom Dom gespiegelt: So stimmt das Licht auf beiden Seiten.
// Jede Jahreszeit hat eigene Zeichnungen: Die Platanen behalten ihr Gerüst und tragen Frühlingslaub, Sommerdach, Herbstgold oder die kahlen Fäuste.
import { maler, re, poly, kreis, ast, laub, linse, weich, blaettchen, balken, mix, zufall, abschnitt } from "./pinsel.mjs";

const KAI = 58.4, FUSS = 57.95, MITTE = 640;

// =====================================================================================================================
// Platanen: ein festes Gerüst je Baum. Kurze, dicke, geknickte Äste, an jedem Ende und an jedem Knick eine Faust vom jährlichen Schnitt
// =====================================================================================================================
/** knorriger Ast: von (x, y) in Richtung w (Grad, 0 = senkrecht nach oben, + = rechts), Länge l, Dicke d. An den Knicken Seitenäste, tiefe = wie oft sie sich noch teilen */
const knorr = (z, x, y, w, l, d, tiefe = 1) => {
  const n = Math.max(2, Math.round(l / .9)), p = [[x, y, d]], aeste = [p], faeuste = [], RAD = Math.PI / 180; let s = w > 0 ? -1 : 1;
  for (let i = 1; i <= n; i++) { const t = i / n, a = w * (.62 + 1.0 * t - .5 * t * t) + s * (12 + z() * 13), k = l / n * (.85 + z() * .3); s = -s; x += Math.sin(a * RAD) * k; y -= Math.cos(a * RAD) * k; const b = d * (1 - .48 * t); p.push([x, y, b]);
    if (i < n && tiefe) { const u = a * .6 + s * (40 + z() * 22), q = .75 + z() * .5 + (1 - t) * .7; if (tiefe > 1 || q > 1.15) { const k2 = knorr(z, x, y, u, q * 1.25, b * .72, tiefe - 1); aeste.push(...k2.aeste); faeuste.push(...k2.faeuste); } else { const ex = x + Math.sin(u * RAD) * q, ey = y - Math.cos(u * RAD) * q; aeste.push([[x, y, b * .76], [x + (ex - x) * .5 + s * .1, y + (ey - y) * .5 + .05, b * .6], [ex, ey, b * .55]]); faeuste.push([ex, ey, .21 + z() * .07]); } }
    else if (i < n && z() < .6) faeuste.push([x + s * b * .35, y - b * .3, .17 + z() * .04]); }
  faeuste.push([x, y, (tiefe ? .27 : .22) + z() * .06]); return { aeste, faeuste, haupt: p };
};
const geruest = (saat, stamm, haupt) => { const z = zufall(saat), g = { stamm, aeste: [], faeuste: [], haupt: [] }; for (const [x, y, w, l, d] of haupt) { const k = knorr(z, x, y, w, l, d); g.haupt.push(k.haupt); g.aeste.push(...k.aeste); g.faeuste.push(...k.faeuste); } return g; };
const PLATANEN = {
  // breiter, flacher Schirm
  platane1: { ...geruest(4, [[0, 0, 1.35], [.02, -.45, .98], [-.04, -2, .84], [0, -3.3, .96]], [[-.2, -3.2, -62, 4.2, .58], [-.12, -3.4, -33, 4.1, .54], [0, -3.5, -3, 3.9, .5], [.14, -3.4, 30, 4.1, .54], [.22, -3.1, 60, 4.3, .58]]),
    polster: [[-1.9, -7.5, 1.75, 1.1], [1.7, -7.65, 1.9, 1.15], [-.1, -7.95, 1.8, 1], [-3.35, -6.35, 1.4, 1], [3.35, -6.45, 1.45, 1.05], [-1.6, -6.4, 1.6, 1], [1.75, -6.35, 1.7, 1.05], [.1, -6.75, 1.55, 1], [-2.75, -5.35, 1.4, .68], [2.9, -5.35, 1.4, .7], [-.6, -5.45, 1.45, .62]], kern: [0, -5.5, 3.6, 1.1] },
  // schräg gewachsen, zwei Stockwerke
  platane2: { ...geruest(11, [[0, 0, 1.25], [.03, -.45, .9], [.16, -1.9, .8], [.06, -3.5, .92]], [[-.12, -3.3, -62, 3.8, .54], [0, -3.7, -27, 4.1, .54], [.12, -3.8, 9, 4.3, .5], [.2, -3.5, 42, 4, .54], [.24, -3, 64, 3.9, .48]]),
    polster: [[.5, -8.1, 1.7, 1.05], [-1.3, -7.6, 1.6, 1.05], [2.1, -7.2, 1.55, 1.05], [-2.85, -6.25, 1.35, .95], [.35, -6.8, 1.7, 1.05], [-1.1, -6.1, 1.5, .95], [3.25, -5.8, 1.3, .9], [1.6, -5.75, 1.5, .85], [-2.6, -5.15, 1.25, .62], [3.1, -4.75, 1.05, .55]], kern: [.1, -5.5, 3.2, 1.05] },
  // jünger, rund, schmaler
  platane3: { ...geruest(23, [[0, 0, 1.05], [.02, -.4, .76], [-.06, -1.7, .66], [0, -3, .76]], [[-.16, -2.9, -58, 3, .46], [-.06, -3.1, -20, 3.5, .46], [.08, -3.15, 16, 3.6, .44], [.17, -2.9, 56, 3.1, .46]]),
    polster: [[-.2, -7.35, 1.5, .95], [-1.55, -6.55, 1.4, 1], [1.45, -6.7, 1.45, 1], [-2.35, -5.35, 1.15, .85], [0, -6.05, 1.5, .95], [2.3, -5.45, 1.2, .9], [-1.05, -5, 1.35, .75], [1.1, -4.95, 1.35, .75]], kern: [0, -4.9, 2.5, .95] },
};

/** Stamm mit heller Lichtseite und den großen abgeplatzten Rindenschuppen der Platane */
const platanenstamm = (n, R, p, saat, schnee) => { const z = zufall(saat), h = [], t = [], hoch = -p[p.length - 1][1];
  for (let y = .55, i = 0; y < hoch - .3; y += .42 + z() * .2, i++) { const s = i % 2 ? 1 : -1; h.push(laub(s * (.06 + z() * .16) + .05, -y, .1 + z() * .06, .24 + z() * .12, 6, z, .14)); if (i % 2) t.push(laub(-s * (.16 + z() * .1), -y - .12, .07 + z() * .04, .15 + z() * .08, 5, z, .15)); }
  n.f(R.schatten, ast(p)).f(R.grund, ast(p.map(([x, y, w]) => [x + w * .11, y, w * .74]))).f(R.licht, ast(p.map(([x, y, w]) => [x + w * .29, y, w * .34]))).f(R.schatten, t).f(mix(R.licht, R.glanz, .45), h);
  if (schnee) n.f("#f8fafc", `M${-p[0][2] * .72} .1Q${-p[0][2] * .5} -.24 ${-p[0][2] * .1} -.13Q${p[0][2] * .4} -.26 ${p[0][2] * .66} .1Z`); };

const HERBST = [["linde", "platane"], ["platane", "ahorn"], ["linde", "ahorn"]];          // zwei, drei Farben je Krone: Gold, Ocker, Rost
const platane = (n, T, v, art) => { const P = PLATANEN[art], nr = +art.slice(-1), R = T.rinde, L = T.platane, kahl = L.kahl, schnee = v === "schnee", z = zufall(60 + nr);
  const { aeste, faeuste, polster, kern } = P;
  if (!kahl) {
    const licht = v === "fruehling" ? .86 : v === "herbst" ? .92 : 1;                       // im Frühling luftiger, im Herbst schon etwas dünner
    if (v !== "fruehling") n.f(L.tief, laub(...kern, 18, z));
    const gy = P.stamm[P.stamm.length - 1][1], sicht = P.haupt.map(a => a.slice(0, 4).map(([x, y, w]) => [x * .8, gy + (y - gy) * 1.5, w]));   // unter dem Laub stehen die Äste steiler
    n.f(R.schatten, sicht.map(a => ast(a))); platanenstamm(n, R, P.stamm, nr * 7, false); n.f(R.licht, sicht.map(a => ast([[a[0][0] * .7 + .08, gy + .55, a[0][2] * .7], ...a.slice(1)], 1)));
    const pol = polster.map(([a, b, c, d]) => [a, b, c * licht, d * licht]);
    if (v === "herbst") { const [A, B] = HERBST[nr - 1]; pol.forEach((q, i) => n.krone(0, 0, [q], i % 3 === (nr % 3) ? T[B] : T[A], { saat: 20 + i + nr * 30, zacken: 11, funken: .7 })); }
    else n.krone(0, 0, pol, L, { saat: 20 + nr, zacken: 12, funken: 1 });
    return; }
  // Winter: das ganze Gerüst mit Fäusten
  const faustton = mix(R.tief, T.holz.schatten, .45), reis = []; for (const [x, y, r] of faeuste) if (r > .22 && z() < .5) for (let i = 0; i < 3; i++) { const w = x * .12 + (i - 1) * .55 + (z() - .5) * .3, l = .25 + z() * .3; reis.push(`M${x} ${y - r * .5}Q${x + w * l * .9} ${y - r - l * .5} ${x + w * l * .9} ${y - r - l}`); }
  n.s(mix(R.grund, R.schatten, .5), .07, reis, "", true);
  n.f(R.schatten, aeste.map(a => ast(a)));
  platanenstamm(n, R, P.stamm, nr * 7, schnee);
  n.f(R.licht, aeste.map(a => P.haupt.includes(a) ? ast([[a[0][0] * .7 + .08, a[0][1] + .5, a[0][2] * .7], ...a.slice(1)], 1) : ast(a, 1)));
  n.f(faustton, faeuste.map(([x, y, r]) => [laub(x, y, r, r * .95, 7, z, .2), laub(x - r * .55, y - r * .5, r * .5, r * .5, 5, z, .15)])).f(R.schatten, faeuste.map(([x, y, r]) => laub(x + r * .3, y - r * .25, r * .55, r * .5, 6, z, .2)));
  if (schnee) n.f(T.schnee.licht, aeste.filter(a => a[0][2] > .24).map(a => { const q = a.map(([x, y, w]) => [x - w * .05, y - w * .42, w * .5]); q[0][2] *= .5; return ast(q); }), faeuste.filter(a => a[2] > .2).map(([x, y, r]) => laub(x, y - r * .7, r * .95, r * .52, 5, z, .1)));
};

// =====================================================================================================================
// Die anderen Bäume
// =====================================================================================================================
const LINDE = [[0, -7.5, 1.15, .95], [-1.1, -6.7, 1.3, 1], [1.15, -6.65, 1.35, 1.05], [0, -6, 1.45, 1], [-1.8, -5.35, 1.15, 1], [1.85, -5.3, 1.2, 1], [-.5, -4.75, 1.5, .95], [1.05, -4.4, 1.35, .85], [-1.65, -4.05, 1.1, .72]];
const KIRSCHE = [[-.9, -5.1, 1.25, .8], [.95, -5.2, 1.3, .85], [-2.05, -4.05, 1.1, .78], [0, -4.5, 1.45, .85], [2.1, -4.15, 1.15, .8], [-1, -3.4, 1.25, .62], [1.15, -3.45, 1.3, .62]];
const PAPPEL = [[0, -9.1, .5, .95], [-.3, -7.9, .68, 1.05], [.3, -7.3, .74, 1.1], [-.38, -6.2, .8, 1.15], [.4, -5.5, .84, 1.15], [-.4, -4.3, .88, 1.15], [.38, -3.5, .88, 1.1], [-.2, -2.4, .86, .95]];
const laubbaum = (n, T, R, art, polster, stamm, aeste, { saat, zacken = 10, kern }) => { const z = zufall(saat); if (kern) n.f(art.tief, laub(...kern, 14, z)); n.f(R.schatten, [stamm, ...aeste].map(a => ast(a))).f(R.licht, ast(stamm, 1)); n.krone(0, 0, polster, art, { saat, zacken, funken: .7 }); };
/** kahler Laubbaum mit feinem Reisig. leit = Hauptäste [x, y, Winkel, Länge, Dicke], alles endet in der Hülle [Mitte x, y, rx, ry] */
const kahl = (n, T, R, stamm, leit, [hx, hy, hrx, hry], saat, schnee) => { const z = zufall(saat), lage = [[], [], []], weiss = [], RAD = Math.PI / 180, drin = (x, y) => ((x - hx) / hrx) ** 2 + ((y - hy) / hry) ** 2;
  const wuchs = (x, y, w, l, d, t) => { let e = l; while (e > .3 && drin(x + Math.sin(w * RAD) * e, y - Math.cos(w * RAD) * e) > 1) e *= .9; const s = z() < .5 ? 1 : -1, ex = x + Math.sin(w * RAD) * e, ey = y - Math.cos(w * RAD) * e, mx = (x + ex) / 2 + Math.cos(w * RAD) * e * .09 * s, my = (y + ey) / 2 + Math.sin(w * RAD) * e * .09 * s;
    if (t < 2) { lage[t].push(ast([[x, y, d], [mx, my, d * .72], [ex, ey, d * .34]])); weiss.push(ast([[x, y - d * .4, d * .2], [mx - d * .1, my - d * .36, d * .46], [ex, ey - d * .1, d * .2]])); } else lage[2].push(`M${x} ${y}Q${mx} ${my} ${ex} ${ey}`);
    if (t < 2) for (let i = 0, m = t ? 4 : 6; i < m; i++) { const q = .28 + .66 * i / (m - 1), u = 1 - q; wuchs(u * u * x + 2 * u * q * mx + q * q * ex, u * u * y + 2 * u * q * my + q * q * ey, (w + (i % 2 ? 1 : -1) * (28 + z() * 20)) * .88, e * (t ? .5 : .46) * (1.1 - q * .35) * (.8 + z() * .4), d * .5, t + 1); } };
  for (const [x, y, w, l, d] of leit) wuchs(x, y, w, l, d, 0);
  n.s(mix(R.grund, R.schatten, .35), .07, lage[2], "", true).f(mix(R.grund, R.schatten, .85), lage[1]).f(R.schatten, lage[0], ast(stamm)).f(R.licht, ast(stamm, 1)); if (schnee) n.f(T.schnee.licht, weiss, `M${-stamm[0][2] * .72} .1Q${-stamm[0][2] * .4} -.22 0 -.12Q${stamm[0][2] * .4} -.24 ${stamm[0][2] * .68} .1Z`); };
const linde = (n, T, v) => T.linde.kahl ? (kahl(n, T, T.rinde, [[0, 0, .95], [0, -.4, .62], [-.05, -1.9, .5], [0, -2.9, .46]], [[0, -2.7, -3, 5.4, .42], [-.05, -2.3, -42, 3.6, .3], [.08, -2.45, 40, 3.7, .3], [0, -3.3, -26, 4, .28], [.05, -3.5, 25, 4, .28]], [0, -5.4, 2.7, 2.8], 4, v === "schnee"), n.f(mix(T.rinde.tief, T.holz.schatten, .4), laub(.95, -5.95, .42, .27, 9, zufall(2), .25)), n.s(T.rinde.grund, .06, "M.6 -5.9L1.3 -6M.7 -6.05L1.25 -5.8"), v === "schnee" && n.f(T.schnee.licht, laub(.95, -6.17, .36, .13, 7, zufall(2), .1)))
  : laubbaum(n, T, T.rinde, T.linde, LINDE.map(([a, b, c, d]) => v === "fruehling" ? [a, b, c * .9, d * .9] : [a, b, c, d]), [[0, 0, .95], [0, -.4, .62], [-.05, -1.9, .5], [0, -3.8, .46]], [[[0, -2.3, .34], [-.8, -3.3, .26], [-1.4, -4, .2]], [[0, -2.5, .34], [.8, -3.4, .26], [1.3, -4.1, .2]]], { saat: 33, kern: [0, -3.9, 1.9, .75] });
const kirsche = (n, T, v) => { const S = [[0, 0, .8], [.04, -.35, .52], [-.08, -1.3, .44], [0, -2, .46]]; if (T.bluete.kahl) return kahl(n, T, T.rinde, S, [[-.08, -1.7, -58, 2.9, .3], [.06, -1.75, 56, 3, .3], [-.05, -1.95, -22, 3.6, .32], [.06, -1.95, 20, 3.6, .32]], [0, -3.7, 2.75, 2.05], 12, v === "schnee");
  laubbaum(n, T, { ...T.rinde, licht: T.rinde.grund, schatten: mix(T.rinde.tief, T.holz.schatten, .35) }, T.bluete, KIRSCHE, S, [[[-.05, -1.9, .36], [-.9, -2.8, .28], [-1.9, -3.5, .2]], [[.05, -1.8, .36], [.9, -2.7, .28], [1.8, -3.4, .2]], [[0, -2.1, .3], [.1, -3.2, .22], [0, -4.2, .18]]], { saat: 14, kern: v === "fruehling" ? null : [0, -3.5, 1.9, .6] }); };
const pappel = (n, T, v) => { const R = T.rinde, z = zufall(3);
  if (T.platane.kahl) { const fern = [], nah = [], weiss = []; for (let i = 0; i < 26; i++) { const y = -1.3 - i * .3 - z() * .15, s = i % 2 ? 1 : -1, b = (.5 + z() * .5) * (1 - Math.max(0, i - 12) * .05) * s, h = Math.min(1.5 + z() * 1.3, 9.9 + y + z() * .3), d = `M0 ${y}C${b * .7} ${y - h * .22} ${b} ${y - h * .5} ${b * .9} ${y - h}`; (z() < .5 ? fern : nah).push(d, `M${b * .74} ${y - h * .38}Q${b * .6} ${y - h * .6} ${b * .5} ${y - h * .95}`); weiss.push(`M${b * .2} ${y - h * .1 - .08}C${b * .7} ${y - h * .26 - .06} ${b * .95} ${y - h * .44} ${b * .92} ${y - h * .6}`); }
    n.s(mix(R.licht, R.grund, .7), .08, fern, "", true).s(mix(R.grund, R.schatten, .7), .09, nah, "", true).f(R.schatten, ast([[0, 0, .7], [0, -.4, .42], [.03, -4, .3], [0, -9.9, .06]])).f(R.licht, ast([[0, 0, .7], [0, -.4, .42], [.03, -4, .3], [0, -6.8, .18]], 1)); if (v === "schnee") n.s(T.schnee.licht, .09, weiss, "", true); return; }
  n.f(R.schatten, ast([[0, 0, .7], [0, -.4, .44], [0, -2.4, .36]])); const A = v === "herbst" ? T.linde : mixArt(T.busch, T.platane, .5); n.f(A.tief, laub(-.1, -1.75, .7, .5, 9, z)); n.krone(0, 0, PAPPEL, A, { saat: 5, zacken: 9, funken: .5 }); };
const mixArt = (a, b, t) => Object.fromEntries(["glanz", "licht", "grund", "schatten", "tief"].map(k => [k, mix(a[k], b[k], t)]));

const BAEUME = { platane1: (n, T, v) => platane(n, T, v, "platane1"), platane2: (n, T, v) => platane(n, T, v, "platane2"), platane3: (n, T, v) => platane(n, T, v, "platane3"), linde, kirsche, pappel };
const pflanze = (m, art) => m.grob(n => BAEUME[art](n, m.T, m.v));
/** derselbe Baum für Fundstücke: Fuß auf y 57,95, Licht nach der Seite des Doms. art: platane1 · platane2 · platane3 · linde · kirsche · pappel. Kommt ohne Kennungen aus */
export const baumbild = (v, x, art = "platane1") => { if (!BAEUME[art]) throw new Error(`unbekannter Baum „${art}“`); const m = maler(v, "rechts", "baum"); pflanze(m, art); return `<g transform="translate(${x} ${FUSS})${x > MITTE ? "scale(-1 1)" : ""}">${m.svg()}</g>`; };

// =====================================================================================================================
// Büsche, Beete und Dinge am Weg – alle um x = 0, Fuß auf y = 0
// =====================================================================================================================
/** niedrige Hecke aus runden Polstern, l lang, oben halbwegs gleichmäßig geschnitten */
const hecke = (m, l, saat) => { const T_ = m.T.schnee, z = zufall(saat), p = []; for (let x = .7; x < l - .5; x += .78) p.push([x + (z() - .5) * .2, -.52 - z() * .1, .74 + z() * .14, .56 + z() * .1]);
  m.grob(n => n.krone(0, 0, [...p.filter((_, i) => i % 2), ...p.filter((_, i) => i % 2 === 0)], m.T.busch, { saat, zacken: 9, funken: .35 }));
  if (m.schnee) for (const [c, d] of [[T_.tief, .1], [T_.licht, 0]]) m.f(c, p.map(([x, y, a, b], i) => laub(x, y - b * .82 + d, a * .92, .24, 8, zufall(saat + i), .12))); };
/** Blumenbeet: Tulpen, Sommerstauden, Astern; im Winter Reisig und Gras */
const beet = (m, v, l, saat) => { const { T } = m, z = zufall(saat), B = T.busch, erde = mix(T.rinde.tief, T.holz.grund, .4), blueten = { fruehling: [["#e9a59c", "#f6d6c9"], ["#f0cf8d", "#fbebc4"]], sommer: [["#e3a9b4", "#f5d8d8"], ["#b9b0d2", "#dcd6e6"]], herbst: [["#c98d7c", "#e6bba4"], ["#d9b06f", "#f0d7a2"]] }[v];
  m.f(mix(erde, T.wiese.schatten, .35), `M0 .12Q${l * .2} -.2 ${l / 2} -.18Q${l * .8} -.2 ${l} .12Z`);
  if (!blueten) { if (v === "winter") m.s(mix(T.wiese.tief, T.rinde.grund, .6), .08, Array.from({ length: Math.round(l * 2.4) }, (_, i) => { const x = .3 + i * (l - .6) / (l * 2.4); return `M${x} .02q${(z() - .5) * .2} -.3 ${(z() - .5) * .5} ${-.45 - z() * .3}`; }), "", true); else m.f(T.schnee.schatten, `M0 .14Q${l * .2} -.2 ${l * .45} -.22Q${l * .8} -.26 ${l} .14Z`).f(T.schnee.licht, `M.2 .06Q${l * .24} -.3 ${l * .5} -.3Q${l * .82} -.3 ${l - .1} .02Q${l * .7} -.08 ${l * .5} -.02Q${l * .25} .04 .2 .06Z`); return; }
  const n = Math.round(l * 1.5), q = Array.from({ length: n }, (_, i) => [.35 + (l - .7) * i / (n - 1) + (z() - .5) * .2, -.55 - z() * .4, i % 2]);
  if (v === "fruehling") { m.f(B.grund, q.map(([x, y]) => blaettchen(x - .1, y * .45, .26, -1.2) + blaettchen(x + .12, y * .4, .24, -1.9))).s(B.schatten, .07, q.map(([x, y]) => `M${x} 0V${y}`)); [0, 1].forEach(i => m.f(blueten[i][0], q.filter(e => e[2] === i).map(([x, y]) => `M${x - .17} ${y - .3}Q${x - .08} ${y - .16} ${x} ${y - .32}Q${x + .08} ${y - .16} ${x + .17} ${y - .3}Q${x + .22} ${y + .08} ${x} ${y + .1}Q${x - .22} ${y + .08} ${x - .17} ${y - .3}Z`)).f(blueten[i][1], q.filter(e => e[2] === i).map(([x, y]) => kreis(x + .07, y - .12, .06, .12)))); }
  else { m.f(B.schatten, q.map(([x, y]) => laub(x, y * .35, .42, -y * .5, 7, z, .2))).f(B.grund, q.map(([x, y]) => laub(x + .08, y * .5, .3, -y * .34, 6, z, .25))); [0, 1].forEach(i => { const e = q.filter(a => a[2] === i); m.f(blueten[i][0], e.map(([x, y]) => laub(x, y, .2, .17, 6, z, .25) + laub(x - .22, y + .24, .14, .12, 5, z, .25))).f(blueten[i][1], e.map(([x, y]) => kreis(x + .05, y - .05, .09))); }); } };
/** alte Gaslaterne */
const laterne = m => { const { T } = m, E = T.eisen, c = [mix(E.schatten, T.tuergruen.tief, .35), mix(E.grund, T.tuergruen.grund, .35)];
  m.f(c[0], poly([-.34, .05], [-.3, -.35], [-.16, -.5], [-.13, -1.25], [.13, -1.25], [.16, -.5], [.3, -.35], [.34, .05]), re(-.085, -4.35, .17, 3.2), re(-.18, -1.35, .36, .12), re(-.16, -2.9, .32, .09), re(-.5, -3.92, 1, .09), poly([-.14, -4.5], [.14, -4.5], [.2, -4.28], [-.2, -4.28]));
  m.f(c[1], re(.02, -4.3, .06, 3), poly([.04, 0], [.05, -.4], [.16, -.42], [.24, 0]));
  m.f(m.schnee || m.v === "winter" ? "#fbe3b4" : mix(T.glas.himmel, "#ffeccb", .55), poly([-.24, -4.5], [-.42, -5.4], [.42, -5.4], [.24, -4.5])).f(mix(T.glas.himmel, T.glas.grund, .3), poly([-.24, -4.5], [-.42, -5.4], [-.14, -5.4], [-.08, -4.5]));
  m.s(c[0], .07, "M-.24 -4.5L-.42 -5.4M.24 -4.5L.42 -5.4M-.08 -4.5L-.14 -5.4M.08 -4.5L.14 -5.4").f(c[0], poly([-.56, -5.38], [.56, -5.38], [.28, -5.78], [-.28, -5.78]), re(-.17, -5.95, .34, .2), kreis(0, -6.06, .1)).f(E.licht, poly([.1, -5.42], [.5, -5.42], [.25, -5.74], [.08, -5.74]));
  if (m.schnee) m.f(T.schnee.licht, `M-.58 -5.4Q-.5 -5.95 -.2 -6Q0 -6.24 .2 -6Q.5 -5.95 .58 -5.4Q.3 -5.62 0 -5.54Q-.3 -5.64 -.58 -5.4Z`, `M-.4 .1Q-.2 -.22 0 -.16Q.25 -.24 .42 .1Z`).f(T.schnee.licht, re(-.46, -3.99, .3, .08), re(.16, -3.99, .3, .08)); };
/** Parkbank von vorn: helle Holzlatten auf Eisenfüßen */
const bank = m => { const { T } = m, H = mixArt(T.holz, T.rinde, .3), E = T.eisen; m.f(E.schatten, [-1.25, 1.25].map(x => re(x - .07, -1.32, .14, .9) + poly([x - .07, -.55], [x + .07, -.55], [x + .2, .03], [x + .06, .03]) + poly([x - .07, -.55], [x + .07, -.55], [x - .06, .03], [x - .2, .03])));
  m.f(H.grund, [-1.4, -1.12, -.84].map(y => re(-1.55, y, 3.1, .2)), re(-1.6, -.56, 3.2, .16)).f(H.licht, [-1.4, -1.12, -.84].map(y => re(-1.55, y, 3.1, .07)), re(-1.6, -.62, 3.2, .1)).f(H.tief, re(-1.5, -.4, 3, .06));
  if (m.schnee) m.schneekante([[-1.56, 1.56, -1.4]], .26).schneekante([[-1.62, 1.62, -.6]], .22, 5); };
/** Poller zum Festmachen, steht auf der Kaimauer */
const poller = m => { const { T } = m, E = T.eisen; m.f(E.tief, re(-.3, -.1, .6, .12)).f(E.schatten, poly([-.19, 0], [-.15, -.5], [.15, -.5], [.19, 0]), `M-.3 -.5Q-.34 -.78 0 -.8Q.34 -.78 .3 -.5Z`).f(E.licht, re(.03, -.48, .08, .4), `M.02 -.74Q.24 -.72 .22 -.54H.06Z`); if (m.schnee) m.f(T.schnee.licht, `M-.33 -.58Q-.3 -1 0 -1Q.3 -1 .33 -.58Q.1 -.72 -.33 -.58Z`); };
/** die Stele aus rotem Sandstein auf der Wiese am Rheinufer */
const stele = m => { const { T } = m, F = T.rot; m.f(T.kai.schatten, re(-.95, -.22, 1.9, .3)).f(T.kai.licht, re(-.95, -.24, 1.9, .12)).f(F.schatten, poly([-.72, -.24], [-.72, -2.5], [.3, -2.56], [.3, -.24])).f(F.licht, poly([.3, -.24], [.3, -2.56], [.72, -2.48], [.72, -.24])).f(F.grund, re(-.56, -2.3, .7, 1.9)).f(F.tief, re(-.24, -2.53, .07, 2.3)).s(F.schatten, .05, "M-.56 -1.8h.7M-.56 -1.1h.7"); if (m.schnee) m.schneekante([[-.74, .74, -2.5]], .28).schneekante([[-.97, .97, -.24]], .2, 3); };

// =====================================================================================================================
// Was wo steht. Rechts vom Dom wird gespiegelt. Frei bleiben St. Peter, Schloss, Christuskirche, St. Quintin, Holzturm, Brücken
// und die Bühne der täglichen Fundstücke (528–546, 550–574, 707–726, 732–753).
// =====================================================================================================================
const P1 = "platane1", P2 = "platane2", P3 = "platane3", L = "linde", K = "kirsche", S = "pappel";
/** [Art, x, Maßstab] von hinten nach vorn */
export const BESTAND = [
  [S, 5], [P2, 15], [P1, 24.6, .97], [P3, 33.4], [L, 47], [K, 58], [K, 63.6, .88], [P1, 77], [P3, 85.4, 1.04], [P2, 94], [L, 112], [S, 124], [S, 126.6, .9], [S, 129, .97], [P1, 143], [P2, 152.6, .96], [K, 168], [L, 181, .95], [P3, 196], [P1, 204.6], [P2, 214, .98],
  [L, 231], [K, 242, .95], [S, 252, .95], [P1, 265], [P3, 273.6], [L, 288, 1.03], [K, 304, .85], [K, 334, .8],
  [S, 423.2, .92], [P3, 454.2, .96], [S, 484.9, .86], [K, 533, .94], [P2, 580.2, .96], [P1, 589.4, .98], [P3, 598],
  [P3, 686, 1.02], [K, 729.3, .86], [L, 756.4, .84], [P2, 800.6, .9], [P3, 820.4, .95], [L, 829, .93], [S, 837.2, .9], [L, 865.4, .74], [P1, 884.5], [P2, 894, .97], [P3, 901.4],
  [S, 992], [S, 994.6, .88], [P3, 1005], [P1, 1013.4], [L, 1029], [K, 1041, .95], [P2, 1056], [P1, 1065.4, .97], [P3, 1074], [L, 1092, 1.02], [K, 1104], [S, 1117], [P1, 1131], [P2, 1140.6, .98], [L, 1157], [K, 1169, .92], [P3, 1182], [P2, 1190.6], [P1, 1200, 1.02], [S, 1216, .94], [L, 1229], [K, 1241, .95], [P2, 1255], [P3, 1263.6], [S, 1275, .96],
];
const DINGE = {
  laterne: [40.5, 69.5, 103, 136, 161, 188, 222.5, 258, 281, 316, 444, 466.5, 493.3, 594, 691.6, 771.2, 795.4, 846, 877.5, 912, 1000, 1035, 1083, 1111, 1148, 1176, 1209, 1235, 1269],
  bank: [20, 52.5, 90, 118, 147.8, 174.6, 209.5, 236, 269.4, 295, 448.6, 497.4, 519.4, 584.8, 776.4, 788.6, 805, 872.5, 889.4, 1009.4, 1047, 1061, 1098, 1136, 1163, 1195.4, 1223, 1259.4],
  busch: [9.6, 42.6, 54, 72, 100.6, 106, 133, 158, 176, 190, 225, 247, 279, 298.5, 311, 325, 346, 358.5, 371, 388, 405, 413, 431, 461, 477.5, 575.3, 694.4, 704, 758.6, 824, 843, 855, 861.5, 908, 915, 929, 941, 958, 972, 984, 998, 1022, 1036.6, 1051, 1080, 1087, 1110, 1124, 1151, 1175, 1207, 1222, 1236, 1248, 1270],
  hecke: [28, 82, 148, 200, 270, 351, 379, 396, 436, 505, 511.2, 538, 558, 565.4, 712, 718.6, 740, 808, 850, 890, 936, 950, 964, 1010, 1062, 1134, 1187],
  beet: [64, 166, 239, 364, 470, 500.6, 522.6, 731.5, 782.6, 795.2, 834, 870, 925, 1043, 1106, 1171, 1243],
  poller: [60, 140, 218, 300, 344, 400, 455, 487, 592, 699, 758, 812, 860, 920, 980, 1070, 1145, 1230], stele: [442, 1028],
};
const RINGE = [36, 98, 172, 244, 318, 376, 418, 449, 500, 577, 690, 729, 778, 831, 885, 945, 1018, 1090, 1160, 1214];

/** Treppe zum Wasser in der Kaimauer, Breite b, Oberkante auf y 58,4 */
const treppe = (m, b) => { const { T } = m, k = T.kai, n = 5, h = (60 - KAI) / n; m.f(k.schatten, re(-b / 2, KAI, b, 60 - KAI));
  for (let i = 0; i < n; i++) { const y = KAI + i * h; m.f(mix(k.grund, k.schatten, .5 + i * .14), re(-b / 2, y, b, h)).f(m.schnee ? T.schnee.licht : i ? k.licht : k.glanz, re(-b / 2, y, b, h * .42)); }
  m.f(k.grund, [-1, 1].map(s => re(s * (b / 2 + .25) - .28, KAI, .56, 1.6))).f(k.glanz, [-1, 1].map(s => re(s * (b / 2 + .25) - .34, KAI, .68, .22))).f(k.tief, poly([b / 2, KAI + .1], [b / 2, 60], [b / 2 - .5, 60], [b / 2 - .1, KAI + .2])).f(k.schatten, [-1, 1].map(s => re(s * (b / 2 + .25) - .28, KAI + .22, .56, .1)));
  if (m.schnee) m.schneekante([-1, 1].map(s => [s * (b / 2 + .25) - .34, s * (b / 2 + .25) + .34, KAI]), .24); };
/** Kaimauer, l Einheiten lang: Abdeckplatten, drei Steinlagen mit einzelnen roten Quadern, dunkler Saum an der Wasserlinie */
const mauer = (m, l) => { const { T } = m, k = T.kai, z = zufall(31), hell = [], dunkel = [], rot = [], fugen = [], platten = [], o = KAI + .36, lagen = [o, o + .44, o + .86, 60];
  m.f(k.grund, re(0, o, l, 60 - o));
  for (let j = 0; j < 3; j++) { const y = lagen[j], h = lagen[j + 1] - y; for (let x = 0; x < l - .01;) { let b = 1.1 + z() * 1.7; if (x + b > l - .9) b = l - x; const q = j === 1 && (!x || x + b > l - .01) ? 1 : z(), r = re(x, y, b, h); if (q < .2) hell.push(r); else if (q < .42) dunkel.push(r); else if (q < .5) rot.push(r); x += b; if (j !== 1 || x < l - .01) fugen.push(`M${x} ${y}v${h}`); } }
  m.f(mix(k.grund, k.licht, .7), hell).f(mix(k.grund, k.schatten, .5), dunkel).f(mix(k.grund, T.rot.grund, .5), rot);
  m.s(k.schatten, .07, fugen).s(k.schatten, .06, lagen.slice(1, 3).map(y => `M0 ${y}H${l}`));
  m.f(mix(k.schatten, T.busch.tief, .3), `M0 60V59.76${weich(Array.from({ length: 41 }, (_, i) => [i * l / 40, 59.76 + (i % 40 ? (z() - .5) * .16 : 0)]))}V60Z`);
  m.f(k.schatten, re(0, o, l, .14)).f(k.licht, re(0, KAI, l, .36)).f(k.glanz, re(0, KAI, l, .14)); for (let x = 2.4; x < l; x += 2.6 + z() * 1.2) platten.push(`M${x} ${KAI + .04}v.32`); m.s(k.schatten, .07, platten); };
/** Halteringe für Boote */
const ring = m => { const { T } = m; m.f(T.eisen.grund, re(-.14, 59, .28, .16)).s(T.eisen.schatten, .09, `M-.2 59.32A.2 .22 0 1 0 .2 59.32A.2 .22 0 1 0 -.2 59.32`); };
/** Pegellatte und die Tafel für Rheinkilometer 498 */
const pegel = m => { const { T } = m; m.f(T.putz.glanz, re(-.2, 58.5, .4, 1.5)).f(T.leuchtrot.schatten, Array.from({ length: 5 }, (_, i) => re(i % 2 ? -.2 : 0, 58.56 + i * .28, .2, .14)), re(-.02, 58.5, .04, 1.5)).f(T.kai.schatten, re(-.28, 58.5, .08, 1.5)); };
const kilometer = m => { const { T } = m; m.f(T.eisen.schatten, re(-.06, -1.2, .12, 1.25)).f(T.eisen.grund, re(-.84, -2.2, 1.68, 1.04)).f(T.putz.glanz, re(-.78, -2.14, 1.56, .92)).s(T.eisen.tief, .09, "M-.36 -1.45V-1.95L-.62 -1.6H-.28M.1 -1.7H-.1V-1.95H.1V-1.45H-.1M.32 -1.95H.54V-1.45H.32V-1.95M.32 -1.7H.54"); if (m.schnee) m.schneekante([[-.84, .84, -2.2]], .2); };

/** was am Ufer der Gesamtansicht steht; die Tagesansichten (sichten.mjs) bringen ihre eigene Bepflanzung mit: { baeume, dinge, ringe, treppen, pegel, kilometer } */
const GESAMT = { baeume: BESTAND, dinge: DINGE, ringe: RINGE, treppen: [120, 474, 785, 1100], pegel: [596.6, 1040], kilometer: [480.4] };
export default (v, { baeume, dinge, ringe = [], treppen = [], pegel: latten = [], kilometer: tafeln = [] } = GESAMT) => {
  const m = maler(v, "rechts", "ufer"), { T } = m, schnee = m.schnee, W = schnee ? T.schnee : T.wiese, k = T.kai, z = zufall(77), B = 1280;
  const setz = (id, x, g = 1, y = FUSS) => m.setze(id, [[x, y]], { mass: g, spiegel: x > MITTE });
  const reihe = (zeichne, orte, y = FUSS) => { const id = m.vorlage(zeichne); for (const x of orte) setz(id, x, 1, y); };

  // ---- Wiese mit weicher Oberkante ----
  const kante = (y, t, s) => { const q = zufall(s), p = [[0, y]]; for (let x = 8; x < B - 6; x += 9 + q() * 12) p.push([x, y + (q() - .5) * t]); p.push([B, y]); return `M0 ${y}${weich(p)}V58.3H0Z`; };
  m.f(mix(W.grund, W.schatten, schnee ? .8 : .6), kante(57.05, .4, 3)).f(W.grund, kante(57.3, .36, 9));
  reihe(n => hecke(n, 4.6, 5), (dinge.hecke || []), 57.7);
  // ---- Weg über der Mauer, lange Baumschatten von der Sonne weg, Halme ----
  m.f(schnee ? mix(W.grund, W.schatten, .55) : mix(k.licht, T.ocker.licht, .5), re(0, 58.06, B, .4));
  if (schnee) { const spur = []; for (const [a, b] of [[486, 530], [572, 612], [668, 700], [744, 800], [60, 130], [240, 300], [826, 880], [1010, 1090]]) for (let x = a, i = 0; x < b; x += .62, i++) spur.push(`M${x} ${58.12 + (i % 2) * .09}h.26`); m.s(W.tief, .07, spur); }
  m.f(schnee ? W.schatten : mix(W.grund, W.schatten, .75), baeume.map(([art, x, g = 1]) => { const s = x > MITTE ? 1 : -1, b = { linde: 5, kirsche: 4.6, pappel: 4.4 }[art] || 7; return linse(x - s * .7, x + s * b * 1.15 * g, FUSS - .06, .32); }));
  const bahn = (l, zeichne) => m.setze(m.vorlage(zeichne), Array.from({ length: B / l }, (_, i) => [i * l]));       // wiederholt sich erst nach l Einheiten
  if (!schnee) bahn(128, n => { const halme = [[], []], tupf = [[], []]; for (let x = 1.5; x < 127; x += 2.2 + z() * 4.2) { const y = 57.45 + z() * .55; halme[z() < .5 ? 0 : 1].push(`M${x} ${y}l${(z() - .5) * .3} -.45M${x + .22} ${y}l${.06 + z() * .2} -.36`); }
    n.s(W.schatten, .09, halme[0]).s(W.licht, .09, halme[1]); if (v === "fruehling" || v === "sommer") { for (let x = 3; x < 126; x += (v === "sommer" ? 7 : 3) + z() * 8) tupf[z() < .6 ? 0 : 1].push(kreis(x, 57.5 + z() * .4, .1)); n.f("#fffaf0", tupf[0]).f(v === "sommer" ? "#fffaf0" : "#f3d489", tupf[1]); } });

  // ---- Bäume und Büsche ----
  const baum = {}; for (const [art, x, g = 1] of baeume) setz(baum[art] = baum[art] || m.vorlage(n => pflanze(n, art)), x, g);
  const b1 = m.vorlage(n => n.busch(0, 0, 3.2)), b2 = m.vorlage(n => n.busch(0, 0, 2.3, { saat: 15 })); (dinge.busch || []).forEach((x, i) => setz(i % 5 % 2 ? b2 : b1, x));

  // ---- Blütenblätter unter den Kirschen, Herbstlaub unter allen Bäumen ----
  const streu = (arten, farben, n) => { const id = m.vorlage(b => farben.forEach(c => b.f(c, Array.from({ length: n }, () => blaettchen((z() + z() - 1) * 4.2 - .4, -.22 + z() * .66, .16 + z() * .07, z() * 3))))); for (const [art, x, g = 1] of baeume) if (arten.includes(art)) setz(id, x, g); };
  if (v === "fruehling") streu([K], [T.bluete.licht, T.bluete.grund], 7);
  if (v === "herbst") { streu([P1, L, S], [T.linde.grund, T.linde.licht, T.platane.schatten], 7); streu([P2, P3, K], [T.ahorn.grund, T.platane.grund, T.linde.grund], 7); }

  // ---- Beete und Dinge am Weg ----
  reihe(n => beet(n, v, 4.4, 6), (dinge.beet || []), 57.92); reihe(stele, (dinge.stele || [])); reihe(laterne, (dinge.laterne || [])); reihe(bank, (dinge.bank || []));

  // ---- Kaimauer ----
  bahn(128, n => mauer(n, 128));
  const r = m.vorlage(ring); m.setze(r, ringe.map(x => [x]));
  if (schnee) bahn(128, n => n.schneekante([[-.2, 47, KAI], [46.6, 90, KAI], [89.6, 128.3, KAI]], .26));
  const tr = m.vorlage(n => treppe(n, 5)); for (const x of treppen) setz(tr, x, 1, 0);
  const pg = m.vorlage(pegel); m.setze(pg, latten.map(x => [x])); m.setze(m.vorlage(kilometer), tafeln.map(x => [x, FUSS + .1]));
  reihe(poller, (dinge.poller || []), KAI + .08);
  return m.svg();
};

const KRONEN = { fruehling: ["#b3cf94", "#c6d898", "#f3c9ca"], sommer: ["#98ba8b", "#adc588", "#9dbd90"], herbst: ["#dbb17a", "#e3c176", "#daa473"], winter: ["#beb09e", "#beb09e", "#beb09e"], schnee: ["#d5d2cf", "#d5d2cf", "#d5d2cf"] };
/** grobe Flächen für die Spiegelung im Rhein, je Variante: Kronen (Farbe, Eckpunkte) */
export const spiegelung = (v, baeume = BESTAND) => baeume.map(([art, x, g = 1]) => { const [b, u, o, i] = { platane1: [4.2, 4.8, 8.6, 0], platane2: [3.7, 4.6, 8.8, 0], platane3: [3, 4.4, 8, 0], linde: [2.6, 3.5, 8.2, 1], kirsche: [2.8, 2.9, 5.8, 2], pappel: [1, 1.5, 9.8, 0] }[art], y = h => +(FUSS - h * g).toFixed(1), q = d => +(x + d * b * g).toFixed(1); return [KRONEN[v][i], [[q(-1), y((u + o) / 2)], [q(-.5), y(o)], [q(.5), y(o)], [q(1), y((u + o) / 2)], [q(.6), y(u)], [q(-.6), y(u)]]]; });
export const spiegel = spiegelung("sommer");
