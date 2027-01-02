// Pinselkasten für die Stadt am Rhein: Formen, Farben, Fenster, Dächer, Türme, Schnee. Anleitung mit Beispielen: REGELN.md
//
//   import { maler, re, poly, bogen } from "./pinsel.mjs";
//   export default v => { const m = maler(v, "rechts", "schloss"), { T } = m; m.f(T.rot.grund, re(…)); …; return m.svg(); };
//
// maler(Variante, Lichtseite, Kürzel) gibt ein Malblatt. „rechts“ = Sonne steht rechts (alles links vom Dom), „links“ = Sonne steht links
// (alles rechts vom Dom). Alle Bauteile drehen Schatten, Lichtkanten, Spiegelungen, Gauben, Hauben und Kronen damit von selbst um.
// In der Variante „schnee“ legen Gesimse, Dächer, Hauben, Gauben, Schornsteine und Fensterbänke ihren Schnee selbst auf.

// =====================================================================================================================
// 1. Zahlen und Pfade
// =====================================================================================================================
const RAD = Math.PI / 180;
const text = n => { if (Object.is(n, -0) || Math.abs(n) < 1e-9) n = 0; return String(Math.round(n * 100) / 100).replace(/^(-?)0\./, "$1."); };
/** Zahlen so eng wie möglich aneinanderreihen: „1 -.5.25“ */
const reihe = zs => { let s = ""; for (const n of zs) { const t = text(n); if (s && !(t[0] === "-" || (t[0] === "." && /\.\d*$/.test(s)))) s += " "; s += t; } return s; };
/** Zufall mit festem Startwert: gleiche Zahl, gleiche Zeichnung */
export const zufall = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/** fester „Zufall“ aus einer Stelle im Bild (0…1), damit Spiegelungen von Fenster zu Fenster wechseln */
export const streu = (x, y = 0) => { const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return n - Math.floor(n); };

// Pfadtext → Teilpfade mit absoluten Befehlen (M L Q C A). Groß- und Kleinbuchstaben sind erlaubt.
function lies(d) {
  const aus = []; let t = null, x = 0, y = 0, sx = 0, sy = 0;
  for (const m of d.matchAll(/([MLHVQCAZmlhvqcaz])([^MLHVQCAZmlhvqcaz]*)/g)) {
    let b = m[1]; const gross = b.toUpperCase(), rel = b !== gross, w = (m[2].match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || []).map(Number);
    if (gross === "Z") { if (t) t.zu = true; x = sx; y = sy; continue; }
    const n = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7 }[gross];
    for (let i = 0; i + n <= w.length; i += n) {
      const q = w.slice(i, i + n), ox = rel ? x : 0, oy = rel ? y : 0;
      if (gross === "M" && !i) { x = sx = q[0] + ox; y = sy = q[1] + oy; aus.push(t = { x, y, seg: [], zu: false }); continue; }
      if (!t || t.zu) aus.push(t = { x: sx, y: sy, seg: [], zu: false });
      if (gross === "H") { x = q[0] + ox; t.seg.push(["L", x, y]); } else if (gross === "V") { y = q[0] + oy; t.seg.push(["L", x, y]); }
      else if (gross === "A") { x = q[5] + ox; y = q[6] + oy; t.seg.push(["A", q[0], q[1], q[2], q[3], q[4], x, y]); }
      else { const p = q.map((v, j) => v + (j % 2 ? oy : ox)); x = p[n - 2]; y = p[n - 1]; t.seg.push([gross === "M" ? "L" : gross, ...p]); }
    }
  }
  return aus.filter(t => t.seg.length);
}
// Stützpunkte eines Teilpfads (für Laufrichtung und Umriss)
function stuetzen(t) {
  const p = [[t.x, t.y]]; let x = t.x, y = t.y;
  for (const s of t.seg) {
    if (s[0] === "A") { let [, rx, ry, , gr, sw, u, v] = s; rx = Math.abs(rx) || 1e-6; ry = Math.abs(ry) || 1e-6;
      const a = (x - u) / 2 / rx, b = (y - v) / 2 / ry, l = a * a + b * b, k = l > 1 ? Math.sqrt(l) : 1; rx *= k; ry *= k; const A = a / k, B = b / k, q = Math.sqrt(Math.max(0, (1 - A * A - B * B) / (A * A + B * B || 1))) * (gr === sw ? -1 : 1), cx = q * B, cy = -q * A;
      const w0 = Math.atan2(B - cy, A - cx); let w1 = Math.atan2(-B - cy, -A - cx) - w0; if (sw && w1 < 0) w1 += 2 * Math.PI; if (!sw && w1 > 0) w1 -= 2 * Math.PI;
      for (let i = 1; i < 6; i++) p.push([(x + u) / 2 + (cx + Math.cos(w0 + w1 * i / 6)) * rx, (y + v) / 2 + (cy + Math.sin(w0 + w1 * i / 6)) * ry]); x = u; y = v; }
    else { for (let i = 1; i < s.length - 2; i += 2) p.push([s[i], s[i + 1]]); x = s[s.length - 2]; y = s[s.length - 1]; }
    p.push([x, y]);
  }
  return p;
}
const flaecheninhalt = p => p.reduce((a, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return a + x * v - u * y; }, 0) / 2;
// Teilpfad rückwärts laufen lassen
function wende(t) {
  const z = [[t.x, t.y], ...t.seg.map(s => [s[s.length - 2], s[s.length - 1]])], n = z.length - 1;
  return { x: z[n][0], y: z[n][1], zu: t.zu, seg: t.seg.map((s, i) => { const [x, y] = z[i]; return s[0] === "L" ? ["L", x, y] : s[0] === "Q" ? ["Q", s[1], s[2], x, y] : s[0] === "C" ? ["C", s[3], s[4], s[1], s[2], x, y] : ["A", s[1], s[2], s[3], s[4], 1 - s[5], x, y]; }).reverse() };
}
const gedreht = (t, xm) => ({ x: 2 * xm - t.x, y: t.y, zu: t.zu, seg: t.seg.map(s => s[0] === "A" ? ["A", s[1], s[2], -s[3], s[4], 1 - s[5], 2 * xm - s[6], s[7]] : s.map((v, i) => i % 2 ? 2 * xm - v : v)) });
const schreib = t => `M${t.x} ${t.y}` + t.seg.map(s => s[0] + s.slice(1).join(" ")).join("") + (t.zu ? "Z" : "");
/** Pfad an der Senkrechten x = xm spiegeln */
export const spiegle = (d, xm) => lies(d).map(t => schreib(gedreht(t, xm))).join("");
/** Fläche mit echten Löchern (Brückenfachwerk, durchbrochene Laterne): loch(außen, innen, innen …) */
export const loch = (aussen, ...innen) => "~" + [[aussen, 1], ...innen.flat().map(d => [d, -1])].map(([d, r]) => lies(d).map(t => schreib(Math.sign(flaecheninhalt(stuetzen(t)) || 1) === r ? t : wende(t))).join("")).join("");

// Teilpfade kurz aufschreiben: alles relativ, gerundet auf 1/faktor-Raster (100 = Hundertstel, 20 = Zwanzigstel als ganze Zahlen)
function knapp(teile, offen, grob) {
  const r = grob ? n => Math.round(n * 20) : n => Math.round(n * 100) / 100, mal = grob ? 20 : 1;
  let x = 0, y = 0, aus = "", letzt = "";
  const raus = (k, z) => { const s = reihe(z); aus += k === letzt && k !== "m" ? (s[0] === "-" || (s[0] === "." && /\.\d*$/.test(aus)) ? s : " " + s) : k + s; letzt = k; };
  for (const t of teile) {
    const X = r(t.x), Y = r(t.y), ab = "M" + reihe([X, Y]), rel = "m" + reihe([X - x, Y - y]); aus += aus && rel.length < ab.length ? rel : ab; letzt = "M"; x = X; y = Y;
    for (const s of t.seg) {
      const nx = r(s[s.length - 2]), ny = r(s[s.length - 1]), dx = Math.round((nx - x) * 100) / 100, dy = Math.round((ny - y) * 100) / 100;
      if (s[0] === "L") { if (!dx && !dy) continue; if (!dy) raus("h", [dx]); else if (!dx) raus("v", [dy]); else raus("l", [dx, dy]); }
      else if (s[0] === "A") raus("a", [Math.round(s[1] * mal * 100) / 100, Math.round(s[2] * mal * 100) / 100, s[3], s[4], s[5], dx, dy]);
      else { const z = []; for (let i = 1; i < s.length - 2; i += 2) z.push(r(s[i]) - x, r(s[i + 1]) - y); raus(s[0].toLowerCase(), [...z, dx, dy].map(n => Math.round(n * 100) / 100)); }
      x = nx; y = ny;
    }
    if (offen && t.zu) { aus += "z"; x = r(t.x); y = r(t.y); letzt = "z"; }   // bei reinen Flächen schließt der Browser selbst
  }
  return aus;
}

// Viele gleich hohe (oder gleich breite) Rechtecke einer Farbe lassen sich als dicke Striche halb so lang aufschreiben – sieht genau gleich aus
function alsStriche(teile, kopf) {
  const farbe = (kopf.match(/^<path fill="(#\w+)"$/) || [])[1]; if (!farbe) return [teile, ""];
  const h100 = n => Math.round(n * 100), masse = teile.map(t => { if (!t.zu || t.seg?.length !== 3 || t.seg.some(s => s[0] !== "L")) return null; const [a, b, c] = t.seg; return a[2] === t.y && a[1] > t.x && b[1] === a[1] && b[2] > a[2] && c[1] === t.x && c[2] === b[2] ? { t, b: a[1] - t.x, h: b[2] - t.y } : null; });
  const zahl = {}; for (const m of masse) if (m) { zahl["h" + h100(m.h)] = (zahl["h" + h100(m.h)] || 0) + 1; zahl["b" + h100(m.b)] = (zahl["b" + h100(m.b)] || 0) + 1; }
  const gruppen = {}, rest = []; teile.forEach((t, i) => { const m = masse[i]; if (!m) return rest.push(t); const H = "h" + h100(m.h), B = "b" + h100(m.b), k = zahl[H] >= zahl[B] ? H : B; (gruppen[k] = gruppen[k] || []).push(m); });
  let aus = ""; for (const [k, g] of Object.entries(gruppen)) { if (g.length < (g.length === teile.length ? 3 : 6)) { rest.push(...g.map(m => m.t)); continue; } const quer = k[0] === "h"; aus += `<path stroke="${farbe}" stroke-width="${text(+k.slice(1) / 100)}" d="${knapp(g.map(({ t, b, h }) => quer ? { x: t.x, y: t.y + h / 2, seg: [["L", t.x + b, t.y + h / 2]] } : { x: t.x + b / 2, y: t.y, seg: [["L", t.x + b / 2, t.y + h]] }), true)}"/>`; }
  return [rest, aus];
}

// =====================================================================================================================
// 2. Grundformen – liefern Pfadtext, Laufrichtung ist gleichgültig (das Malblatt dreht alles in eine Richtung)
// =====================================================================================================================
/** Rechteck; negative Breite oder Höhe ist erlaubt */
export const re = (x, y, b, h) => { if (b < 0) { x += b; b = -b; } if (h < 0) { y += h; h = -h; } return b && h ? `M${x} ${y}H${x + b}V${y + h}H${x}Z` : ""; };
/** Vieleck: poly([x,y],[x,y],…) */
export const poly = (...p) => "M" + p.map(q => q[0] + " " + q[1]).join("L") + "Z";
/** Rundbogenöffnung, (x, y) = linke obere Ecke des Kastens, y ist der Scheitel */
export const bogen = (x, y, b, h) => `M${x} ${y + h}V${y + b / 2}A${b / 2} ${b / 2} 0 0 1 ${x + b} ${y + b / 2}V${y + h}Z`;
/** flacher Stichbogen mit Stichhöhe s */
export const stichbogen = (x, y, b, h, s = b * .22) => `M${x} ${y + h}V${y + s}Q${x + b / 2} ${y - s} ${x + b} ${y + s}V${y + h}Z`;
/** gotischer Spitzbogen */
export const spitzbogen = (x, y, b, h) => `M${x} ${y + h}V${y + b * .8}C${x} ${y + b * .4} ${x + b * .22} ${y + b * .18} ${x + b / 2} ${y}C${x + b * .78} ${y + b * .18} ${x + b} ${y + b * .4} ${x + b} ${y + b * .8}V${y + h}Z`;
export const kreis = (x, y, r, ry = r) => `M${x - r} ${y}A${r} ${ry} 0 0 1 ${x + r} ${y}A${r} ${ry} 0 0 1 ${x - r} ${y}Z`;
/** Kreisabschnitt über der Sehne [x1,x2] auf Höhe y, Stichhöhe h (Segmentgiebel) */
export const abschnitt = (x1, x2, y, h) => { const a = Math.abs(x2 - x1) / 2, r = (a * a + h * h) / 2 / h; return `M${x1} ${y}A${r} ${r} 0 0 ${x2 > x1 ? 1 : 0} ${x2} ${y}Z`; };
/** Balken von Punkt zu Punkt mit Breite w (Fachwerk, Streben, Seile) */
export const balken = (x1, y1, x2, y2, w = .25) => { const l = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / l * w / 2, ny = (x2 - x1) / l * w / 2; return poly([x1 + nx, y1 + ny], [x2 + nx, y2 + ny], [x2 - nx, y2 - ny], [x1 - nx, y1 - ny]); };
/** beidseitig spitz auslaufender Streif (Glanz, Schatten auf Wiesen) */
export const linse = (a, b, y, h, v = 0) => { const m = (a + b) / 2 + v * (b - a); return `M${a} ${y}Q${m} ${y - h} ${b} ${y}Q${m} ${y + h} ${a} ${y}Z`; };
/** Wasserwelle: spitz auslaufend, leicht S-förmig; s = 1 oder -1 */
export const welle = (a, b, y, h, s = 1) => { const l = b - a; return s > 0 ? `M${a} ${y}C${a + l * .3} ${y - h * 1.1} ${a + l * .62} ${y - h * .2} ${b} ${y}C${a + l * .72} ${y + h * 1.2} ${a + l * .34} ${y + h * .55} ${a} ${y}Z` : `M${a} ${y}C${a + l * .38} ${y - h * .2} ${a + l * .7} ${y - h * 1.1} ${b} ${y}C${a + l * .66} ${y + h * .55} ${a + l * .28} ${y + h * 1.2} ${a} ${y}Z`; };
/** Ast mit wechselnder Stärke: Punkte [x, y, Breite]. streif = 1: nur der schmale Streif auf der Lichtseite (rechts oben; das Malblatt spiegelt) */
export const ast = (p, streif = 0) => {
  const n = p.map((_, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; });
  const k = n.reduce((q, [x, y]) => q + x - y * .8, 0) > 0 ? 1 : -1, t = streif ? .3 : -1;
  const A = p.map(([x, y, w], i) => [x + n[i][0] * w / 2 * k, y + n[i][1] * w / 2 * k]), B = p.map(([x, y, w], i) => [x + n[i][0] * w / 2 * k * t, y + n[i][1] * w / 2 * k * t]).reverse();
  const zug = q => { if (q.length < 3) return `L${q[1].join(" ")}`; let s = ""; for (let i = 1; i < q.length - 1; i++) { const e = i === q.length - 2 ? q[i + 1] : [(q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2]; s += `Q${q[i].join(" ")} ${e.join(" ")}`; } return s; };
  return `M${A[0].join(" ")}${zug(A)}L${B[0].join(" ")}${zug(B)}Z`; };
/** Laubpolster: Ellipse mit gezackt-gerundetem Blattrand, n = Zahl der Blattzacken, z = zufall(n) */
export const laub = (cx, cy, rx, ry, n, z, tief = .2) => { const v = [], t = [], o = z() * 6.28; for (let i = 0; i < n; i++) { const a = o + i / n * 6.2832 + (z() - .5) * .25, g = 1 - tief * (.6 + z() * .8), s = a + (.5 + (z() - .5) * .3) * 6.2832 / n, q = 1 + (z() - .5) * .16; v.push([cx + Math.cos(a) * rx * g, cy + Math.sin(a) * ry * g]); t.push([cx + Math.cos(s) * rx * q, cy + Math.sin(s) * ry * q, cx + Math.cos(a + .1) * rx * 1.06, cy + Math.sin(a + .1) * ry * 1.06]); }
  return `M${v[0].join(" ")}` + t.map((q, i) => `Q${q[2]} ${q[3]} ${q[0]} ${q[1]}L${v[(i + 1) % n].join(" ")}`).join("") + "Z"; };
/** einzelnes Blatt: Mitte, halbe Länge, Winkel */
export const blaettchen = (x, y, g, a) => { const c = Math.cos(a) * g, s = Math.sin(a) * g; return `M${x - c} ${y - s}Q${x + s * .7} ${y - c * .7} ${x + c} ${y + s}Q${x - s * .7} ${y + c * .7} ${x - c} ${y - s}Z`; };
/** weich geschwungener Linienzug durch Punkte (ohne M am Anfang): für Schneekanten, Hügel, Kronenränder */
export const weich = p => { let d = ""; for (let i = 1; i < p.length - 1; i++) { const e = i === p.length - 2 ? p[i + 1] : [(p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2]; d += `Q${p[i].join(" ")} ${e.join(" ")}`; } return d || `L${p[p.length - 1].join(" ")}`; };
/** Fenster auf einem runden Körper: umlauf(Mitte, Radius, [-60,-30,0,30,60], Breite) → [[x, verkürzte Breite, Winkel], …] */
export const umlauf = (x, R, winkel, b = 1) => winkel.map(w => [x + R * Math.sin(w * RAD), b * Math.cos(w * RAD), w]);

// =====================================================================================================================
// 3. Farben. Jeder Stoff hat fünf Töne: glanz · licht · grund · schatten · tief.
//    T.rot = Wand zum Betrachter, T.rot.sonne = zur Sonne gedrehte Wand, T.rot.ab = von der Sonne abgewandte Wand.
// =====================================================================================================================
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
export const mix = (a, b, t) => "#" + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, "0")).join("");
const TOENE = ["glanz", "licht", "grund", "schatten", "tief"];
const STOFFE = {
  rot:        ["#f5d0bb", "#eabaa3", "#dea591", "#c68d7e", "#a9756b"],   // Mainzer Rotsandstein: Schloss, Theater, Gewände, Pfeiler
  leuchtrot:  ["#f8cfb9", "#eeac95", "#e29480", "#cb7d70", "#ab685f"],   // St. Quintin
  rosa:       ["#fbe0d4", "#f2cabd", "#e8b7aa", "#d09c93", "#af827c"],   // St. Peter
  creme:      ["#fff6e4", "#faebd2", "#eddcc4", "#d3c1ae", "#b4a399"],   // heller Sandstein: Christuskirche
  putz:       ["#fffaf0", "#fbf2e5", "#f4e8d9", "#dbcdc3", "#beb0ab"],   // weißer Putz: Türme, Altstadt
  ocker:      ["#fff3da", "#f9e7c9", "#f0d9b6", "#d8bf9e", "#b7a085"],
  rose:       ["#fdefe5", "#f8e0d4", "#f0d1c5", "#d7b6ac", "#b69892"],
  salbei:     ["#f5f4e6", "#e9ecdb", "#dae0cd", "#bfc7b6", "#9ea798"],
  taube:      ["#f2f3f1", "#e3e7e8", "#d2d9dd", "#b7bfc7", "#979faa"],
  natur:      ["#f4efe4", "#e9e2d5", "#dad2c5", "#bfb7ad", "#9f9892"],   // Rathaus
  bruch:      ["#f0e0c6", "#e0cdb0", "#cbb699", "#ad9982", "#8f7e6f"],   // Drususstein, Zitadelle
  holz:       ["#d3a795", "#c0907f", "#a97c6f", "#8f6a62", "#7a5a54"],   // Fachwerk
  schiefer:   ["#d8d8db", "#c0c2ca", "#a7aab6", "#8f93a2", "#7b7f90"],
  ziegel:     ["#f0cdb0", "#e1af92", "#d09a82", "#b68070", "#986a5f"],
  kupfer:     ["#e6c5a8", "#d8b094", "#c49b82", "#a78170", "#8d6e63"],   // braune Kuppel der Christuskirche
  patina:     ["#dbe6d8", "#c0d3c7", "#a7c0b5", "#8ba69f", "#748e8a"],   // grünes Kupfer
  stahl:      ["#dbe0dd", "#bfc8c6", "#a3aeaf", "#8a959a", "#76818a"],   // Brückenbögen, Kran
  eisen:      ["#c6c5c9", "#abaab1", "#8d8c95", "#777680", "#66656f"],   // Geländer, Laternen, Fallrohre, Knäufe
  gold:       ["#fdeec0", "#f5d992", "#dcb061", "#c09553", "#a37f4b"],   // nur Kreuze und Hähne
  kai:        ["#f6ebdd", "#e6d9ca", "#d8c9ba", "#c2b2a7", "#a3958f"],
  tuerrot:    ["#cfa097", "#b98479", "#9f6c63", "#8a5d56", "#754f4a"],
  tuergruen:  ["#c9d5c8", "#abbcac", "#8ea295", "#788c82", "#667a73"],
  tuerblau:   ["#c6d0d8", "#a9b6c3", "#8c9bac", "#768597", "#657384"],
  rinde:      ["#f3e9d6", "#d9ccb8", "#beb09e", "#a09387", "#877b73"],
};
// zur Sonne gedrehte Wände: von Hand gemischt, wo es auf den Farbton ankommt, sonst errechnet
const SONNE = {
  rot:        ["#fdebda", "#f9dac5", "#f2c8b2", "#dba894", "#bb8979"],
  leuchtrot:  ["#fde3d0", "#f8cab5", "#f2b6a0", "#db9683", "#b87a6c"],
  rosa:       ["#fff0e6", "#fbe2d6", "#f6d3c6", "#dfb3a7", "#bc938a"],
  creme:      ["#fffaee", "#fff3df", "#f9e9d3", "#e0cfba", "#c0aea1"],
  putz:       ["#fffdf7", "#fff8ec", "#fcf1e3", "#e5d7cb", "#c7b8b1"],
  schiefer:   ["#eae6e4", "#d8d6d9", "#c4c4cb", "#a7a9b4", "#8e909e"],
};
const LAUB = { // Glanz, Licht, Grund, Schatten, Tief – im Winter trägt nur noch der Busch (immergrün) Laub
  platane: { fruehling: ["#e9efbf", "#cfe0a6", "#b3cf94", "#98b988", "#81a47e"], sommer: ["#d6e2ae", "#b6cf99", "#98ba8b", "#80a580", "#6d9176"], herbst: ["#f9e6b8", "#edcd92", "#dbb17a", "#c0946a", "#a17c60"] },
  linde:   { fruehling: ["#f2f3c4", "#dfe8ab", "#c6d898", "#a9c187", "#91ab7c"], sommer: ["#e4e8b4", "#c9d898", "#adc588", "#91ae79", "#7c9a6d"], herbst: ["#fbeebb", "#f2d990", "#e3c176", "#c8a266", "#a9875c"] },
  ahorn:   { fruehling: ["#f0efc6", "#dde0b0", "#c5cf9f", "#a8b78e", "#8fa080"], sommer: ["#dfe3b0", "#bfd09a", "#a0bb8b", "#86a47d", "#728f72"], herbst: ["#f8d3ac", "#eab288", "#d6926f", "#b97861", "#986356"] },
  bluete:  { fruehling: ["#fff1ee", "#fbdfdd", "#f3c9ca", "#dcaeb2", "#bd949b"], sommer: ["#d9e4b4", "#bbd2a0", "#9dbd90", "#85a784", "#719279"], herbst: ["#f7dcae", "#ecc08c", "#daa473", "#be8764", "#9d705a"] },
  busch:   { fruehling: ["#e0eac0", "#c3d8ab", "#a6c49c", "#8bac8d", "#75967f"], sommer: ["#d3e0b8", "#b4cda6", "#98b798", "#80a089", "#6d8d7d"], herbst: ["#ecdcae", "#d8c795", "#bcb085", "#9d9776", "#837f68"], winter: ["#d5dccb", "#bac6b6", "#a0afa2", "#899a8f", "#76877f"] },
  wiese:   { fruehling: ["#eef1c4", "#d9e8b2", "#c2d9a2", "#a7c390", "#90ae82"], sommer: ["#e4ecc0", "#d4e3b0", "#bcd49f", "#a2c18f", "#8bab80"], herbst: ["#f1e8c2", "#e2dbad", "#cdca9a", "#b1b189", "#98997a"], winter: ["#ebeadf", "#dcdccd", "#cacdbc", "#b0b5a5", "#979d90"] },
};
const KAHL = Object.keys(LAUB).filter(n => !LAUB[n].winter);                              // Laubbäume: stehen im Winter und bei Schnee ohne Laub
for (const a of Object.values(LAUB)) a.schnee = a.winter || (a.winter = a.herbst);
// Leichte Umstimmung aller Baustoffe je Variante: Herbst etwas wärmer, Winter kühler, Schneewetter kühl und gedämpft
const STIMMUNG = { fruehling: null, sommer: null, herbst: ["#f2cf9d", .05], winter: ["#dfe3ec", .1], schnee: ["#dce2eb", .2] };
const KENNUNG = { fruehling: "f", sommer: "s", herbst: "h", winter: "w", schnee: "x" };   // steckt in den Kennungen, damit man mehrere Varianten nebeneinander ansehen kann
const tafeln = {};
/** Farbtafel einer Variante: farben("herbst").rot.grund … (im Malblatt als m.T) */
export function farben(v) {
  if (tafeln[v]) return tafeln[v];
  const st = STIMMUNG[v], um = (c, k = 1) => st ? mix(c, st[0], st[1] * k) : c, satz = (a, k) => Object.fromEntries(TOENE.map((n, i) => [n, um(a[i], k)])), T = {};
  const warm = v === "schnee" ? "#f4efec" : "#ffeedb", k = v === "schnee" ? 1.3 : 1, kraft = v === "schnee" ? .7 : 1;     // bei Schneewetter ist die Sonnenseite nur noch hell, kaum warm
  for (const [n, a] of Object.entries(STOFFE)) { T[n] = satz(a); T[n].sonne = satz(SONNE[n] || a.map((c, i) => mix(c, warm, [.55, .5, .45, .36, .28][i] * kraft)), k); T[n].ab = satz(a.map((c, i) => mix(c, "#85809a", [.2, .2, .19, .15, .1][i]))); }
  for (const [n, a] of Object.entries(LAUB)) { T[n] = satz(v === "herbst" && n !== "wiese" ? a[v].map(c => mix(c, "#efe3cf", .2)) : a[v], .6); T[n].kahl = KAHL.includes(n) && (v === "winter" || v === "schnee"); }
  // Glas: himmel = Spiegelung, grund, tief = Schatten der Leibung, sprosse; .sonne = Scheiben auf der Sonnenseite; warm = einzelne Morgenscheibe
  T.glas = { himmel: um("#d2dbe0"), grund: um("#a5abb8"), tief: um("#8b8e9f"), sprosse: um("#eadfd7"), warm: v === "schnee" ? "#fbe6c4" : "#ffe4b6" };
  T.glas.sonne = { himmel: um("#f3ebe2"), grund: um("#cccbd0"), tief: um("#aaa4ae"), sprosse: um("#d9bba9"), warm: T.glas.warm };
  T.dunkel = { himmel: um("#c9c0be"), grund: um("#9d9296"), tief: um("#857a81"), sprosse: um("#d9cbbd"), warm: T.glas.warm };                        // Kirchenfenster, Schallöffnungen, Durchblicke
  T.dunkel.sonne = { himmel: um("#dcd2cb"), grund: um("#b3a7a7"), tief: um("#978b8f"), sprosse: um("#e6d8c9"), warm: T.glas.warm };
  T.blau = { himmel: um("#b9cbe3"), grund: um("#8fa5c9"), tief: um("#788cb2"), sprosse: um("#d6dbe2"), warm: um("#c9d6ea") }; T.blau.sonne = { ...T.blau, himmel: um("#cfdcec"), grund: um("#a9bbd8") };   // Chagall-Fenster von St. Stephan
  T.schnee = { glanz: "#ffffff", licht: "#f8fafc", grund: "#eef2f6", schatten: "#d7dfe9", tief: "#bfcbd9" };
  return tafeln[v] = T;
}
/** stufenloser Ton eines Stoffs: -1 tief, -.5 Schatten, 0 Grund, .5 Licht, 1 Glanz */
export const ton = (stoff, l) => { const t = [stoff.tief, stoff.schatten, stoff.grund, stoff.licht, stoff.glanz], q = Math.max(0, Math.min(4, (l + 1) * 2)), i = Math.min(3, Math.floor(q)); return mix(t[i], t[i + 1], q - i); };
// Helligkeit auf einem runden Körper: 0° = zum Betrachter, +90° = Rand zur Sonne. Hellste Stelle bei 55°, der Rand selbst fällt leicht ab.
const rundlicht = w => { const l = Math.cos((w - 55) * RAD) * 1.15 - .5; return l < -.45 ? -.45 + (l + .45) * .5 : l; };
/** Wölbung waagerechter Ringe: über dem Horizont (y = 60) sieht man sie von unten, je höher, desto stärker */
const woelb = y => Math.max(0, 60 - y) * .0024;

// Profile von Drehkörpern: [[r, y], …] von unten nach oben, Sechsereinträge sind Kurven
const ende = p => p.length > 2 ? [p[4], p[5]] : p;
const teile = (p0, p, t) => { const [a, b, c, d, e, g] = p, l = (u, v) => u + (v - u) * t, x1 = l(p0[0], a), y1 = l(p0[1], b), xm = l(a, c), ym = l(b, d), x2 = l(c, e), y2 = l(d, g), u1 = l(x1, xm), v1 = l(y1, ym), u2 = l(xm, x2), v2 = l(ym, y2), x = l(u1, u2), y = l(v1, v2); return [[x1, y1, u1, v1, x, y], [u2, v2, x2, y2, e, g]]; };
// Stück eines Profils von Höhe y = von (unten) bis y = bis (oben)
function profilstueck(profil, von, bis) {
  const schnitt = (pr, y) => { let i = 1; while (i < pr.length - 1 && ende(pr[i])[1] > y) i++; const p0 = ende(pr[i - 1]), p = pr[i]; if (p.length === 2) { const t = Math.max(0, Math.min(1, (y - p0[1]) / (p[1] - p0[1] || 1))), q = [p0[0] + (p[0] - p0[0]) * t, y]; return [[...pr.slice(0, i), q], [q, ...pr.slice(i)]]; }
    let u = 0, o = 1; for (let k = 0; k < 22; k++) { const h = (u + o) / 2; if (ende(teile(p0, p, h)[0])[1] > y) u = h; else o = h; } const [a, b] = teile(p0, p, (u + o) / 2); return [[...pr.slice(0, i), a], [ende(a), b, ...pr.slice(i + 1)]]; };
  let r = profil; if (von < profil[0][1] - .001) r = schnitt(r, von)[1]; if (bis > ende(profil[profil.length - 1])[1] + .001) r = schnitt(r, bis)[0]; return r;
}

// =====================================================================================================================
// 4. Das Malblatt
// =====================================================================================================================
/** ein Gebäude einzeln, für die Tagesansichten (sichten.mjs): einzeln("hl-g", "rechts", zeichne) → (Variante, Sonnenseite) => SVG. Ohne Angabe gilt die Seite, für die es gezeichnet ist */
export const einzeln = (kuerzel, licht, zeichne) => (v, seite = licht) => { const m = maler(v, seite, kuerzel); zeichne(m, m.T); return m.svg(); };
export function maler(variante = "sommer", lichtseite = "rechts", kuerzel = "x") {
  if (!STIMMUNG.hasOwnProperty(variante)) throw new Error(`unbekannte Variante „${variante}“`);
  if (lichtseite !== "rechts" && lichtseite !== "links") throw new Error(`Lichtseite „${lichtseite}“: nur „rechts“ oder „links“`);
  const T = farben(variante), S = lichtseite === "links" ? -1 : 1, schnee = variante === "schnee", zaehler = { n: 0 }, defs = [];

  const pruefe = c => { if (typeof c !== "string" || !/^#[0-9a-f]{6}$/i.test(c)) throw new Error(`Farbe fehlt oder ist falsch geschrieben: ${typeof c === "object" ? "ganzer Stoff statt Ton (z. B. T.rot.grund)" : c}`); };

  function neuesBlatt() {
    const dinge = [];                                       // in Malreihenfolge: { k: Schlüssel, art, teile, kaesten } oder fertiges SVG
    const schneidet = (a, b) => a[0] < b[2] - .005 && b[0] < a[2] - .005 && a[1] < b[3] - .005 && b[1] < a[3] - .005;
    // Flächen gleicher Farbe wandern in EINEN Pfad, auch über andere Farben hinweg – aber nur, wenn dazwischen nichts Gemaltes im Weg liegt
    const leg = (k, kopf, teil, kasten) => {
      for (let i = dinge.length - 1; i >= 0; i--) { const e = dinge[i]; if (e.k === k) { e.teile.push(teil); e.kaesten.push(kasten); return; } if (e.kaesten.some(q => schneidet(q, kasten))) break; }
      dinge.push({ k, kopf, teile: [teil], kaesten: [kasten] });
    };
    const kasten = (p, r = 0) => [Math.min(...p.map(q => q[0])) - r, Math.min(...p.map(q => q[1])) - r, Math.max(...p.map(q => q[0])) + r, Math.max(...p.map(q => q[1])) + r];
    const m = {
      T, S, v: variante, schnee, licht: lichtseite,
      /** Fläche(n) in einer Farbe. Reihenfolge der Aufrufe = Malreihenfolge. Zusammenfassen geschieht von selbst. */
      f(farbe, ...d) { return m.fl(farbe, 1, ...d); },
      /** wie f, aber mit Deckkraft – sparsam verwenden */
      fl(farbe, deck, ...d) {
        pruefe(farbe);
        for (const q of d.flat(9)) { if (!q) continue; const fest = q[0] === "~", ts = lies(fest ? q.slice(1) : q); if (/NaN|undefined/.test(q)) throw new Error("Pfad mit NaN: " + q.slice(0, 80)); if (!ts.length) continue;
          const kopf = `<path fill="${farbe}"${deck < 1 ? ` fill-opacity="${text(deck)}"` : ""}`, k = "f" + kopf;
          if (fest) { const gesamt = { seg: [], mehr: ts }; leg(k, kopf, gesamt, kasten(ts.flatMap(stuetzen))); continue; }
          for (const t of ts) { const p = stuetzen(t); leg(k, kopf, flaecheninhalt(p) < 0 ? wende(t) : t, kasten(p)); } }
        return m; },
      /** Strich(e): für Serien feiner Linien (Sprossen, Schiefer, Geländer). strich = Muster wie ".3 .2" */
      s(farbe, breite, d, strich = "", rundes = false) {
        pruefe(farbe);
        const kopf = `<path${lies([d].flat(9).join("")).every(t => t.seg.length === 1 && t.seg[0][0] === "L") ? "" : ' fill="none"'} stroke="${farbe}" stroke-width="${text(breite)}"${strich ? ` stroke-dasharray="${strich}"` : ""}${rundes ? ' stroke-linecap="round"' : ""}`, q = [d].flat(9).join(""); if (/NaN|undefined/.test(q)) throw new Error("Strich mit NaN: " + q.slice(0, 80));
        for (const t of lies(q)) leg("s" + kopf, kopf, t, kasten(stuetzen(t), breite / 2)); return m; },
      /** fertiges SVG einfügen; kasten [x0,y0,x1,y1] sagt, wo es liegt */
      roh(svg, k = [-1e9, -1e9, 1e9, 1e9]) { dinge.push({ k: null, svg, kaesten: [k] }); return m; },
      /** kühler Schlagschatten bzw. warmer Lichtschein über Fertiges – höchstens zwei, drei je Gebäude */
      wurf: (d, deck = .13) => m.fl("#6f6a78", deck, d), schein: (d, deck = .3) => m.fl(schnee ? "#ffffff" : "#fff0dc", deck, d),
      /** Vorlage einmal zeichnen: const id = m.vorlage(b => b.f(…).fenster(…)); dann m.setze(id, [[dx, dy], …]). Runde Teile in der Vorlage
          an einer echten Stelle im Bild zeichnen und nur versetzen (ihre Wölbung hängt von der Höhe über dem Horizont ab) */
      vorlage(zeichne) { const b = neuesBlatt(); zeichne(b); const id = `${kuerzel}-${KENNUNG[variante]}${++zaehler.n}`, k = b.umriss(); defs.push(`<g id="${id}">${b.innen()}</g>`); zaehler[id] = k; return id; },
      setze(id, orte, { spiegel = false, mass = 1 } = {}) { const k = zaehler[id]; for (const [dx = 0, dy = 0] of orte) { const x = text(Math.round(dx * 100) / 100), y = text(Math.round(dy * 100) / 100);
        const q = spiegel ? [dx - k[2] * mass, dy + k[1] * mass, dx - k[0] * mass, dy + k[3] * mass] : [dx + k[0] * mass, dy + k[1] * mass, dx + k[2] * mass, dy + k[3] * mass];
        dinge.push({ k: null, svg: `<use href="#${id}"${spiegel || mass !== 1 ? ` transform="translate(${x} ${y})scale(${spiegel ? "-" : ""}${text(mass)}${spiegel || mass !== 1 ? " " + text(mass) : ""})"` : (x !== "0" ? ` x="${x}"` : "") + (y !== "0" ? ` y="${y}"` : "")}/>`, kaesten: [q] }); } return m; },
      /** alles, was in zeichne gemalt wird, im groben Raster (1/20 Einheit, ganze Zahlen): spart bei Laub und Ästen ein Viertel */
      grob(zeichne) { const b = neuesBlatt(); zeichne(b); dinge.push({ k: null, svg: `<g transform="scale(.05)">${b.innen(true)}</g>`, kaesten: [b.umriss()] }); return m; },
      umriss: () => dinge.flatMap(e => e.kaesten).reduce((a, k) => [Math.min(a[0], k[0]), Math.min(a[1], k[1]), Math.max(a[2], k[2]), Math.max(a[3], k[3])], [1e9, 1e9, -1e9, -1e9]),
      innen: grob => dinge.map(e => { if (e.svg !== undefined) return e.svg; const alle = e.teile.flatMap(t => t.mehr || [t]), offen = e.k[0] === "s", [teile, striche] = grob || offen || e.teile.some(t => t.mehr) ? [alle, ""] : alsStriche(alle, e.kopf);
        const kopf = grob ? e.kopf.replace(/(stroke-width|stroke-dasharray)="([^"]+)"/g, (_, a, w) => `${a}="${w.split(" ").map(n => text(Math.round(n * 200) / 10)).join(" ")}"`) : e.kopf; return (teile.length ? `${kopf} d="${knapp(teile, offen, grob)}"/>` : "") + striche; }).join(""),
      svg: () => (defs.length ? `<defs>${defs.join("")}</defs>` : "") + m.innen(),
    };
    /** Stelle „d Einheiten zur Sonne hin“ von xm aus: X(xm)(+1) liegt auf der Sonnenseite */
    m.X = xm => d => xm + S * d;
    /** Pfad, der für Sonne RECHTS gezeichnet ist, bei Bedarf an xm umdrehen */
    m.zurSonne = (xm, d) => S > 0 ? d : spiegle(d, xm);
    /** Streifen der Breite d an der Sonnenkante bzw. an der Schattenkante des Rechtecks (x, y, b, h) */
    m.sonnenkante = (x, y, b, h, d = .15) => S > 0 ? re(x + b - d, y, d, h) : re(x, y, d, h);
    m.schattenkante = (x, y, b, h, d = .15) => S > 0 ? re(x, y, d, h) : re(x + b - d, y, d, h);
    /** Schlagstreif außen neben einem vorspringenden Teil, auf der sonnenabgewandten Seite */
    m.schlag = (x, y, b, h, d = .2) => S > 0 ? re(x - d, y, d, h) : re(x + b, y, d, h);
    bauteile(m); return m;
  }

  // ===================================================================================================================
  // 5. Bauteile
  // ===================================================================================================================
  function bauteile(m) {
    const { f, s: strich } = m, sn = T.schnee;

    // ---------- Schnee ----------
    /** Schneepolster auf waagerechten Kanten: [[x1, x2, y], …]; y = Oberkante des Gesimses, d = Dicke. Oben weich gewellt, unten unregelmäßig */
    m.schneekante = (liste, d = .26, saat = 1) => { const weiss = [], blau = [];
      for (const [x1, x2, y] of liste) { const z = zufall(saat + Math.round(x1 * 13 + y * 7)), b = x2 - x1, e = Math.min(.32, b * .3); let o = `M${x1} ${y + .05}C${x1 - .06} ${y - d * .75} ${x1 + e * .35} ${y - d} ${x1 + e} ${y - d}`;
        for (let x = x1 + e; x < x2 - e - .01;) { const n = x + 2 + z() * 2.6 > x2 - e - 1 ? x2 - e : x + 2 + z() * 2.6; o += `Q${(x + n) / 2} ${y - d * (.8 + z() * .5)} ${n} ${y - d}`; x = n; }
        o += `C${x2 - e * .35} ${y - d} ${x2 + .06} ${y - d * .75} ${x2} ${y + .05}`;
        for (let x = x2; x > x1 + .01;) { const n = x - .7 - z() * 1.7 < x1 + .5 ? x1 : x - .7 - z() * 1.7; o += `Q${(x + n) / 2} ${y + d * (.1 + z() * .55)} ${n} ${y + .05}`; x = n; }
        weiss.push(o + "Z"); blau.push(re(x1 + .04, y, b - .08, .06 + d * .28)); }
      return f(sn.schatten, blau).f(sn.licht, weiss); };
    /** Schneekappe auf einer Kugel oder einem Knauf */
    m.schneekappe = (liste) => f(sn.licht, liste.map(([x, y, r]) => `M${x - r} ${y - r * .1}A${r} ${r} 0 0 1 ${x + r} ${y - r * .1}Q${x + r * .6} ${y - r * .55} ${x + r * .1} ${y - r * .3}Q${x - r * .5} ${y - r * .05} ${x - r} ${y - r * .1}Z`));
    /** Schneedecke auf einer Dachfläche (gewölbtes Vieleck): an der Traufe bleibt ein Streifen Schiefer frei, die Unterkante läuft weich gewellt,
        unter der Decke zeichnen sich die Steinlagen ab.
        rand = Höhe des freien Streifens; anteil < 1 = nur der untere Teil trägt Schnee (steile Turmdächer) */
    m.schneeflaeche = (p, { rand = .42, seite = "front", anteil = 1, saat = 3, stoff = T.schiefer } = {}) => {
      const yo = Math.min(...p.map(q => q[1])), yu = Math.max(...p.map(q => q[1])), z = zufall(saat + Math.round(p[0][0] * 3)), start = anteil < 1 ? yu - (yu - yo) * anteil : yo;
      const quer = y => { const x = []; p.forEach(([a, b], i) => { const [c, e] = p[(i + 1) % p.length]; if ((b <= y && e >= y) || (e <= y && b >= y)) { if (b === e) x.push(a, c); else x.push(a + (c - a) * (y - b) / (e - b)); } }); return [Math.min(...x), Math.max(...x)]; };
      const u = yu - rand, [l, r] = quer(u), rund = (n, a) => Math.round(n * a) / a, welle_ = [[r, u]]; for (let x = r - .4 - z() * .6, i = 0; x > l + .35; x -= .55 + z() * 1.1, i++) welle_.push([x, u + rand * (i % 2 ? -.3 - z() * .25 : .28 + z() * .3)]); welle_.push([l, u]);
      let kopf; if (anteil >= 1) { const o = p.filter(q => q[1] < u - .01), m_ = (l + r) / 2, li = o.filter(q => q[0] <= m_).sort((a, b) => b[1] - a[1]), rechts = o.filter(q => q[0] > m_).sort((a, b) => a[1] - b[1]); kopf = [...li, ...rechts].map(q => "L" + q.join(" ")).join(""); }
      else { const [a, b] = quer(start), w = [[a, start]]; for (let x = a + .3 + z() * .4, i = 0; x < b - .25; x += .45 + z() * .7, i++) w.push([x, start + (i % 2 ? .25 + z() * .4 : -.35 - z() * .6) * Math.min(1, (b - a) / 3)]); w.push([b, start]); kopf = `L${a} ${start}` + weich(w); }
      const ganz = t => `M${l} ${u}${kopf}L${r} ${u}${weich(welle_.map(([x, y]) => [x, y + t]))}Z`, [dunkel, hell] = { front: [sn.tief, mix(sn.grund, sn.schatten, .3)], sonne: [sn.tief, sn.licht], ab: [mix(sn.tief, stoff.schatten, .25), sn.schatten] }[seite];
      f(dunkel, ganz(.13)).f(hell, ganz(0));
      let hauch = ""; for (let y = Math.max(yo, start) + .6; y < u - .25; y += .46) { const [a, b] = quer(y); for (let x = a + .5 + z() * 3.4; x < b - .7; x += 1.6 + z() * 5) hauch += `M${rund(x, 20)} ${rund(y, 100)}h${rund(Math.min(.35 + z() * 1.1, b - .3 - x), 20)}`; }
      if (hauch) strich(seite === "ab" ? mix(sn.schatten, sn.tief, .7) : sn.schatten, .08, hauch);
      return m; };

    // ---------- Wände, Gesimse, Mauerwerk ----------
    /** Gesims mit Glanzkante, Körper, feiner Kehle und Schatten darunter. vor = Überstand je Seite, unter = Höhe des Schattens, zahn = Zahnschnitt */
    m.gesims = (x1, x2, y, stoff, { h = .4, vor = .18, unter = .28, zahn = 0, wand = stoff, schneit = true } = {}) => { const a = x1 - vor, b = x2 - x1 + 2 * vor;
      if (unter) f(wand.schatten, re(x1, y + h, x2 - x1, unter));
      if (zahn) strich(stoff.licht, zahn, `M${x1 + .1} ${y + h + zahn / 2}H${x2 - .1}`, `${text(zahn)} ${text(zahn)}`);
      f(stoff.licht, re(a, y, b, h)).f(stoff.glanz, re(a, y, b, h * .36)); if (h >= .3) f(stoff.grund, re(a + vor * .4, y + h * .7, b - vor * .8, h * .3));
      if (schnee && schneit) m.schneekante([[a, a + b, y]], Math.min(.3, h * .55 + .06)); return m; };
    /** Lisene/Pilaster: Mitte x, von y0 bis y1, mit Kapitell und Fuß */
    m.lisene = (xs, y0, y1, stoff, { b = .4, kapitell = true } = {}) => { xs = [xs].flat(); const h = y1 - y0;
      f(stoff.schatten, xs.map(x => m.schlag(x - b / 2, y0, b, h, b * .55))).f(stoff.licht, xs.map(x => re(x - b / 2, y0, b, h))).f(stoff.glanz, xs.map(x => m.sonnenkante(x - b / 2, y0, b, h, b * .3)));
      if (kapitell) f(stoff.glanz, xs.map(x => re(x - b * .72, y0 + .06, b * 1.44, .14) + re(x - b * .66, y1 - .16, b * 1.32, .16))).f(stoff.schatten, xs.map(x => re(x - b * .55, y0 + .2, b * 1.1, .07))); return m; };
    /** Quaderlagen Ton in Ton: nur einzelne Steine treten einen Hauch heller oder dunkler hervor, keine Fugenlinien.
        aus = Rechtecke [x, y, b, h] (Fenster, Türen), die frei bleiben. kraft 0…1 */
    m.quader = (x, y, b, h, stoff, { lage = .58, laenge = 1.5, anteil = .28, kraft = .38, aus = [], saat = 5, fuge = true } = {}) => { const z = zufall(saat + Math.round(x * 7 + y)), hell = [], dunkel = [], fu = []; const frei = (a, c, d, e) => !aus.some(([p, q, r, t]) => a < p + r && a + d > p && c < q + t && c + e > q);
      for (let j = 0, yy = y; yy < y + h - lage * .4; j++, yy += lage) { const hh = Math.min(lage, y + h - yy) - .06; for (let xx = x - z() * laenge; xx < x + b - .1;) { const l = laenge * (.65 + z() * .7), a = Math.max(x, xx), e = Math.min(x + b, xx + l) - .06, q = z(); if (e - a > .25 && frei(a, yy, e - a, hh)) { if (q < anteil * .55) hell.push(re(a, yy, e - a, hh)); else if (q < anteil) dunkel.push(re(a, yy, e - a, hh)); else if (fuge && q > .72) fu.push(`M${a} ${yy + hh + .03}H${e}`); } xx += l; } }
      f(mix(stoff.grund, stoff.licht, kraft), hell).f(mix(stoff.grund, stoff.schatten, kraft * .55), dunkel); if (fu.length) strich(mix(stoff.grund, stoff.schatten, kraft * .8), .05, fu); return m; };
    /** rote Eckquader: x = Gebäudekante, richtung = 1 (Steine reichen nach rechts) oder -1 (nach links) */
    m.eckquader = (x, y0, y1, richtung, stoff = T.rot, { lang = .95, kurz = .6, hoch = .72, fuge = .09, schmal = 1 } = {}) => { const q = [], n = Math.max(1, Math.round((y1 - y0) / hoch)), h = (y1 - y0) / n, zurSonne = richtung === -S;
      for (let i = 0; i < n; i++) { const b = (i % 2 ? kurz : lang) * schmal; q.push([richtung > 0 ? x : x - b, y0 + i * h, b, h - fuge]); }
      f(stoff.schatten, q.map(([a, c, b, e]) => re(a, c + e, b, fuge))).f(stoff.grund, q.map(a => re(...a))).f(zurSonne ? stoff.glanz : stoff.licht, q.map(([a, c, b, e]) => zurSonne ? m.sonnenkante(a, c, b, e, .16) : re(a, c, b, .12))); return m; };
    /** Fachwerkfeld (x, y, b, h) mit dunklen Hölzern.
        staender = Stellen der Ständer (Anteil 0…1 oder Anzahl), riegel = Höhen (0…1), kreuze = Felder mit Andreaskreuz, streben = Felder mit Strebe ("/" oder "\\") als {Feld: Zeichen} */
    m.fachwerk = (x, y, b, h, { staender = 4, riegel = [], kreuze = [], streben = {}, stoff = T.holz, w = .26, schwelle = true } = {}) => { const st = (Array.isArray(staender) ? staender : Array.from({ length: staender }, (_, i) => i / (staender - 1))).map(t => x + w / 2 + t * (b - w)), yu = riegel.length ? y + h * riegel[riegel.length - 1] : y; const schraeg = [];
      const feld = i => [st[i] + w / 2, st[i + 1] - w / 2], o = riegel.length ? y + h * riegel[0] + w / 2 : y + w, u = y + h - w;
      for (const i of kreuze) { const [a, c] = feld(i); schraeg.push(balken(a, yu + w / 2, c, u, w * .72), balken(c, yu + w / 2, a, u, w * .72)); }
      for (const [i, z] of Object.entries(streben)) { const [a, c] = feld(+i); schraeg.push(z === "/" ? balken(a, u, c, y + w, w * .8) : balken(a, y + w, c, u, w * .8)); }
      const senk = st.map(q => re(q - w / 2, y, w, h)), waag = [...(schwelle ? [re(x, y, b, w), re(x, y + h - w * 1.15, b, w * 1.15)] : []), ...riegel.map(t => re(x, y + h * t - w * .4, b, w * .8))];
      f(stoff.grund, schraeg, senk, waag).f(stoff.licht, st.map(q => m.sonnenkante(q - w / 2, y + w, w, h - w * 2, w * .28)), schwelle ? [re(x, y, b, .09), re(x, y + h - w * 1.15, b, .1)] : []); return m; };

    // ---------- Fenster ----------
    // Spiegelung des Himmels: schräge Oberkante, zur Sonne hin ansteigend, von Fenster zu Fenster anders hoch, jedes vierte bleibt leer
    const spiegelung = (l, y, b, h, i = 0) => { const q = streu(l * 1.7 + i, y), a = [.34, .62, .48, 0, .76, .55, .4, .66][Math.floor(q * 8)]; if (!a) return ""; const t = S > 0 ? [l, l + b] : [l + b, l], o = Math.min(.96, a + b / h * .34); return poly([t[0], y + h], [t[0], y + h * (1 - a)], [t[1], y + h * (1 - o)], [t[1], y + h]); };
    const verdachung = (art, x, y, b, g, st) => { const q = b / 2 + g + .15, yb = y - g - .15, teile = { schatten: [], licht: [], glanz: [] }, X = m.X(x);                 // y = Oberkante der Öffnung
      teile.schatten.push(re(x - q + .1, yb, 2 * q - .2, .1)); teile.licht.push(re(x - q, yb - .15, 2 * q, .15));
      if (art === "dreieck") { const h = q * .48; teile.licht.push(poly([x - q, yb - .15], [x, yb - .15 - h], [x + q, yb - .15])); teile.glanz.push(poly([X(q), yb - .15], [x, yb - .15 - h], [x, yb - .15 - h + .17], [X(q - .3), yb - .15])); teile.schatten.push(poly([x - q * .6, yb - .2], [x, yb - .15 - h * .66], [x + q * .6, yb - .2])); }
      else if (art === "segment") { const h = q * .4; teile.licht.push(abschnitt(x - q, x + q, yb - .15, h)); teile.glanz.push(m.zurSonne(x, `M${x} ${yb - .15 - h}Q${x + q * .6} ${yb - .15 - h} ${x + q} ${yb - .15}H${x + q - .26}Q${x + q * .5} ${yb - h} ${x} ${yb - h + .02}Z`)); teile.schatten.push(abschnitt(x - q * .66, x + q * .66, yb - .2, h * .55)); }
      else teile.glanz.push(re(x - q, yb - .15, 2 * q, .07));
      return teile; };
    /** Fenster mit geradem Sturz. liste = [[x, y, Breite?], …], x = Mitte, y = Oberkante der Öffnung.
        art: "kreuz" (Kreuzstock) · "sprossen" (2 × 3 Scheiben) · "fluegel" (nur Mittelpfosten) · "ohne"
        verdachung: "dreieck" · "segment" · "platte" · Liste davon (reihum) · laeden: Stoff der Klappläden, z. B. T.tuergruen
        sonne: true auf der Sonnenwand · warm: Nummern der warm spiegelnden Scheiben (nur Sonnenseite, höchstens zwei je Haus)
        geschosse: [y1, y2, …] statt y in der Liste: Fensterkörper wird als Vorlage einmal geschrieben; verdachung darf dann [je Geschoss][reihum] sein */
    m.fenster = (liste, { b = 1, h = 1.6, stein = T.rot, wand = stein, art = "kreuz", verdachung: vd = null, laeden = null, gewaende = .2, bank = true, sonne = false, warm = [], geschosse = null, glas = T.glas } = {}) => {
      const g = sonne ? glas.sonne || glas : glas, q = gewaende, F = liste.map(([x, y = 0, w = b]) => ({ x, y, w, l: x - w / 2 })), ld = h * .5;
      const koerper = (n, F) => {
        n.f(wand.schatten, F.map(({ l, y, w }) => m.schlag(l - q, y - .1, w + 2 * q, h + .2, .2)));
        if (laeden) { const lb = F[0].w * .5; n.f(wand.schatten, F.map(({ l, y, w }) => m.schlag(l - q - lb, y + .1, lb, h, .1) + re(l - q - lb, y + h, w + 2 * q + 2 * lb, .1))).f(laeden.grund, F.map(({ l, y, w }) => re(l - q - lb, y - .04, lb, h + .06) + re(l + w + q, y - .04, lb, h + .06))).f(laeden.licht, F.map(({ l, y, w }) => m.sonnenkante(l - q - lb, y - .04, lb, h + .06, .09) + m.sonnenkante(l + w + q, y - .04, lb, h + .06, .09)));
          n.s(laeden.schatten, lb * .56, F.map(({ l, y, w }) => `M${l - q - lb / 2} ${y + .12}v${h * .36}m0 ${h * .1}v${h * .34}M${l + w + q + lb / 2} ${y + .12}v${h * .36}m0 ${h * .1}v${h * .34}`), ".06 .1"); }
        n.f(stein.licht, F.map(({ l, y, w }) => re(l - q, y - q, w + 2 * q, h + q))).f(stein.glanz, F.map(({ l, y, w }) => re(l - q, y - q, w + 2 * q, .07) + m.schattenkante(l - .06, y, w + .12, h, .06)));
        n.f(g.grund, F.map(({ l, y, w }) => re(l, y, w, h))); };
      const kreuz = (n, F) => { const a = F.map(({ x, y, l, w }) => `M${x} ${y}v${h}` + (art === "kreuz" ? `M${l} ${y + h * .36}h${w}` : art === "sprossen" ? `M${l} ${y + h / 3}h${w}M${l} ${y + h * 2 / 3}h${w}` : "")); n.f(g.tief, F.map(({ l, y, w }) => re(l, y, w, .15) + m.sonnenkante(l, y, w, h, .1))); if (art !== "ohne") n.s(g.sprosse, .1, a);
        if (art === "kreuz") { const fein = F.filter(e => e.w > 1.15).map(({ l, y, w }) => `M${l + w / 4} ${y}v${h}M${l + w * 3 / 4} ${y}v${h}M${l} ${y + h * .68}h${w}`); if (fein.length) n.s(mix(g.sprosse, g.himmel, .45), .05, fein); }
        if (bank) { n.f(wand.schatten, F.map(({ l, y, w }) => re(l - q, y + h + .15, w + 2 * q, .1))).f(stein.glanz, F.map(({ l, y, w }) => re(l - q - .1, y + h, w + 2 * q + .2, .15))); if (schnee) n.schneekante(F.map(({ l, y, w }) => [l - q - .08, l + w + q + .08, y + h]), .15); } };
      const spiegel = (n, F, von = 0) => { const k = F.map(({ l, y, w }, i) => [spiegelung(l, y, w, h), i + von]); n.f(g.himmel, k.filter(e => !warm.includes(e[1])).map(e => e[0])); const wm = F.filter((_, i) => warm.includes(i + von)); if (wm.length) n.f(g.warm, wm.map(({ l, y, w }) => re(l, y + h * .1, w, h * .9))); };
      const dach = (n, F, arten) => { if (!arten) return; const a = [arten].flat(), t = { schatten: [], licht: [], glanz: [] }; F.forEach(({ x, y, w }, i) => { const e = a[i % a.length]; if (e) for (const [k, d] of Object.entries(verdachung(e, x, y, w, q, stein))) t[k].push(...d); }); n.f(wand.schatten, t.schatten.filter((_, i) => i % (a.every(e => e === "platte") ? 1 : 2) === 0)).f(stein.licht, t.licht).f(stein.glanz, t.glanz).f(mix(wand.grund, wand.schatten, .6), t.schatten.filter((_, i) => i % 2 && !a.every(e => e === "platte")));
        if (schnee) n.schneekante(F.filter((_, i) => a[i % a.length] === "platte").map(({ x, y, w }) => [x - w / 2 - q - .15, x + w / 2 + q + .15, y - q - .3]), .14); };
      if (!geschosse) { koerper(m, F); spiegel(m, F); kreuz(m, F); dach(m, F, vd); return m; }
      const null_ = F.map(e => ({ ...e, y: 0 })), A = m.vorlage(n => koerper(n, null_)), C = m.vorlage(n => kreuz(n, null_)), orte = geschosse.map(y => [0, y]);
m.setze(A, orte); geschosse.forEach((y, i) => spiegel(m, F.map(e => ({ ...e, y })), i * F.length)); m.setze(C, orte); if (!vd) return m;
      const muster = {}; geschosse.forEach((y, i) => { const arten = Array.isArray(vd) && Array.isArray(vd[0]) ? vd[i % vd.length] : vd, k = JSON.stringify(arten); (muster[k] = muster[k] || { arten, ys: [] }).ys.push(y); });
      for (const { arten, ys } of Object.values(muster)) if (ys.length > 1) m.setze(m.vorlage(n => dach(n, null_, arten)), ys.map(y => [0, y])); else dach(m, F.map(e => ({ ...e, y: ys[0] })), arten);
      return m; };

    /** Fenster mit Bogen. liste wie oben (y = Scheitel der Öffnung).
        stein = Gewände, wand = Mauer, in der es sitzt (für den Schatten); stufe: true = zweifach gestuftes Gewände (Christuskirche)
        art: "einfach" · "zwilling" (zwei Bögen mit Auge unter gemeinsamem Überfang) · "schall" (Schallläden) · "offen" (leere dunkle Öffnung) · form: "rund" · "spitz" */
    m.bogenfenster = (liste, { b = 1, h = 2, stein = T.creme, wand = stein, art = "einfach", form = "rund", gewaende = .2, glas = T.dunkel, bank = true, sonne = false, stufe = false } = {}) => { const g = sonne ? glas.sonne || glas : glas, o = form === "spitz" ? spitzbogen : bogen, q = gewaende, rahmen = wand === stein ? stein.glanz : stein.licht, F = liste.map(([x, y, w = b]) => ({ x, y, w, l: x - w / 2, k: w / b }));
      f(wand.schatten, F.map(({ l, y, w, k }) => o(l - q * k - S * .17, y - q * .5, w + 2 * q * k, h + q * .5))).f(rahmen, F.map(({ l, y, w, k }) => o(l - q * k, y - q, w + 2 * q * k, h + q)));
      if (stufe) f(stein.schatten, F.map(({ l, y, w, k }) => o(l - q * .45 * k, y - q * .45, w + q * .9 * k, h + q * .45)));
      if (art === "zwilling") { const c = F.map(({ x, y, w, l, k }) => { const e = w * .41, t = y + w * .36; return { l, x, y, w, e, t, hh: y + h - t }; });
        f(mix(stein.grund, stein.schatten, .55), F.map(({ l, y, w }) => o(l, y, w, h))).f(g.grund, c.map(({ l, w, e, t, hh, x, y }) => o(l + w * .05, t, e, hh) + o(l + w * .54, t, e, hh) + kreis(x, y + w * .25, w * .13))).f(g.himmel, c.map(({ l, w, e, t, hh }) => { const q = [l + w * .05, l + w * .54]; return q.map(a => poly([S > 0 ? a : a + e, t + hh], [S > 0 ? a : a + e, t + hh * .62], [S > 0 ? a + e : a, t + hh * .44], [S > 0 ? a + e : a, t + hh])); }))
          .f(g.tief, c.map(({ l, w, e, t, hh }) => [l + w * .05, l + w * .54].map(a => m.sonnenkante(a, t + e / 2, e, hh - e / 2, Math.min(.1, e * .25))))); }
      else { f(g.grund, F.map(({ l, y, w }) => o(l, y, w, h)));
        if (art === "einfach") { f(g.himmel, F.map(({ l, y, w }) => { const a = [.3, .46, .58, .38][Math.floor(streu(l, y) * 4)], t = S > 0 ? [l, l + w] : [l + w, l]; return poly([t[0], y + h], [t[0], y + h * (1 - a)], [t[1], y + h * (.86 - a)], [t[1], y + h]); })).f(g.tief, F.map(({ l, y, w }) => m.sonnenkante(l, y + w / 2, w, h - w / 2, Math.min(.12, w * .2)))); const gross = F.filter(e => e.w > .7); if (gross.length) strich(g.sprosse, .08, gross.map(({ x, y, l, w }) => `M${x} ${y + .05}V${y + h}M${l} ${y + w / 2}h${w}` + (h > 2 * w ? `M${l} ${y + w / 2 + (h - w / 2) / 2}h${w}` : ""))); }
        if (art === "schall") { const n = Math.max(3, Math.round((h - b * .3) / .34)); f(g.tief, F.map(({ l, y, w }) => m.sonnenkante(l, y + w / 2, w, h - w / 2, w * .16))); strich(g.himmel, .1, F.map(({ l, y, w }) => Array.from({ length: n }, (_, i) => { const yy = y + b * .36 + (h - b * .36) * (i + .5) / n, e = yy < y + w / 2 ? w / 2 - Math.sqrt(Math.max(0, w * w / 4 - (y + w / 2 - yy) ** 2)) : 0; return `M${l + e + w * .06} ${yy}H${l + w - e - w * .06}`; }).join(""))); }
        if (art === "offen") f(g.tief, F.map(({ l, y, w }) => m.sonnenkante(l, y + w / 2, w, h - w / 2, w * .24))); }
      if (bank) { f(wand.schatten, F.map(({ l, y, w }) => re(l - q, y + h + .15, w + 2 * q, .1))).f(stein.glanz, F.map(({ l, y, w }) => re(l - q - .05, y + h, w + 2 * q + .1, .15))); if (schnee) m.schneekante(F.map(({ l, y, w }) => [l - q, l + w + q, y + h]), .14); }
      return m; };
    /** Ochsenauge: [[x, y, Verkürzung?], …] mit Radius r der Öffnung */
    m.ochsenauge = (liste, { r = .5, stein = T.creme, wand = stein, gewaende = .24, glas = T.dunkel, kreuz = true, sonne = false } = {}) => { const g = sonne ? glas.sonne || glas : glas, R = r + gewaende;
      f(wand.schatten, liste.map(([x, y, c = 1]) => kreis(x - S * .12 * c, y + .08, R * c, R))).f(wand === stein ? stein.glanz : stein.licht, liste.map(([x, y, c = 1]) => kreis(x, y, R * c, R))).f(g.grund, liste.map(([x, y, c = 1]) => kreis(x, y, r * c, r))).f(g.himmel, liste.map(([x, y, c = 1]) => m.zurSonne(x, `M${x - r * c * .94} ${y + r * .34}L${x + r * c * .94} ${y - r * .34}A${r * c} ${r} 0 0 1 ${x - r * c * .94} ${y + r * .34}Z`)));
      if (kreuz) strich(g.sprosse, .08, liste.map(([x, y, c = 1]) => `M${x} ${y - r}v${2 * r}M${x - r * c} ${y}h${2 * r * c}`)); return m; };
    /** Erdgeschoss mit Bögen: Schaufenster und Tür. felder = Zeichen je Bogen: "f" Schaufenster, "t" Tür, "l" geschlossener Laden, "o" offener Durchgang; markise = Nummern der Bögen mit Markise */
    m.ladenfront = (x, y, b, h, felder = "ftf", { stein = T.rot, wand = T.putz, tuer = T.tuergruen, sockel = .5, markise = [], markisenstoff = T.rose, form = "rund", sonne = false } = {}) => { const n = felder.length, a = b / n, w = a * .72, g = sonne ? T.glas.sonne : T.glas, o = form === "flach" ? (x, y, b, h) => stichbogen(x, y, b, h) : bogen, q = Math.min(.2, a * .09), L = i => x + a * i + (a - w) / 2;
      const alle = [...felder].map((z, i) => ({ z, i, l: L(i), y: y + q, hh: h - q }));
      f(wand.schatten, alle.map(e => o(e.l - q - S * .16, e.y - q * .5, w + 2 * q, e.hh + q * .5))).f(stein.licht, alle.map(e => o(e.l - q, e.y - q, w + 2 * q, e.hh + q)));
      const fe = alle.filter(e => e.z === "f"), tu = alle.filter(e => e.z === "t"), la = alle.filter(e => e.z === "l"), of = alle.filter(e => e.z === "o");
      f(g.grund, fe.map(e => o(e.l, e.y, w, e.hh - sockel))).f(g.himmel, fe.map(e => { const t = S > 0 ? [e.l, e.l + w] : [e.l + w, e.l], u = e.y + e.hh - sockel, v = .3 + .35 * streu(e.l, y); return poly([t[0], u], [t[0], u - e.hh * .1 - v * .5], [t[1], u - e.hh * .2 - v], [t[1], u]); })).f(g.tief, fe.map(e => m.sonnenkante(e.l, e.y + w / 2, w, e.hh - sockel - w / 2, .1)));
      if (fe.length) strich(g.sprosse, .09, fe.map(e => `M${e.l} ${e.y + w * .42}h${w}M${e.l + w / 2} ${e.y}V${e.y + w * .42}M${e.l + w / 3} ${e.y + w * .42}V${e.y + e.hh - sockel}M${e.l + w * 2 / 3} ${e.y + w * .42}V${e.y + e.hh - sockel}`));
      f(stein.grund, fe.map(e => re(e.l, e.y + e.hh - sockel, w, sockel))).f(stein.glanz, fe.map(e => re(e.l - .05, e.y + e.hh - sockel, w + .1, .12)));
      for (const [l, st] of [[tu, tuer], [la, tuer]]) { f(st.grund, l.map(e => o(e.l, e.y, w, e.hh))).f(st.licht, l.map(e => m.sonnenkante(e.l + w * .08, e.y + w * .46, w * .84, e.hh - w * .5, w * .34))).f(st.tief, l.map(e => re(e.l + w / 2 - .03, e.y + w * .44, .07, e.hh - w * .44))); }
      f(g.himmel, tu.map(e => o(e.l + w * .1, e.y + w * .09, w * .8, w * .36))); f(stein.glanz, tu.map(e => re(e.l, e.y + w * .44, w, .1))); f(T.dunkel.tief, of.map(e => o(e.l, e.y, w, e.hh))).f(T.dunkel.grund, of.map(e => m.schattenkante(e.l, e.y + w / 2, w, e.hh - w / 2, w * .3)));
      const mk = alle.filter(e => markise.includes(e.i)); if (mk.length) { f(markisenstoff.grund, mk.map(e => poly([e.l, e.y + w * .28], [e.l + w, e.y + w * .28], [e.l + w + .16, e.y + w * .74], [e.l - .16, e.y + w * .74]))).f(markisenstoff.glanz, mk.map(e => [0, 2, 4].map(i => poly([e.l + w * i / 5, e.y + w * .28], [e.l + w * (i + 1) / 5, e.y + w * .28], [e.l - .16 + (w + .32) * (i + 1) / 5, e.y + w * .74], [e.l - .16 + (w + .32) * i / 5, e.y + w * .74])))).f(markisenstoff.schatten, mk.map(e => re(e.l - .16, e.y + w * .74, w + .32, .09))); if (schnee) m.schneekante(mk.map(e => [e.l - .05, e.l + w + .05, e.y + w * .36]), .16); }
      return m; };
    /** einzelne Tür mit Bogen oder geradem Sturz, x = Mitte, y = Scheitel, stufen = Zahl der Stufen davor */
    m.tuer = (x, y, b, h, { stein = T.rot, wand = T.putz, stoff = T.tuergruen, form = "rund", oberlicht = true, stufen = 1, gewaende = .24 } = {}) => { const l = x - b / 2, q = gewaende, o = form === "gerade" ? re : form === "spitz" ? spitzbogen : bogen, k = y + b * (form === "gerade" ? .3 : .48), u = y + h - stufen * .2;
      f(wand.schatten, o(l - q - S * .18, y - q * .5, b + 2 * q, h + q * .5)).f(stein.licht, o(l - q, y - q, b + 2 * q, h + q)).f(stein.glanz, m.sonnenkante(l - q, y + b / 2, b + 2 * q, h - b / 2, q * .5)).f(stoff.schatten, o(l, y, b, h)).f(stoff.grund, re(l + .08, k, b - .16, u - k)).f(stoff.licht, m.sonnenkante(l + .08, k + .1, b - .16, u - k - .1, b * .38)).f(stoff.tief, re(x - .04, k, .08, u - k));
      if (oberlicht) f(T.glas.himmel, o(l + .12, y + .12, b - .24, k - y - .22)); f(stein.glanz, re(l, k - .1, b, .12), Array.from({ length: stufen }, (_, i) => re(l - q - .12 * i, y + h - .2 * (stufen - i), b + 2 * q + .24 * i, .1))).f(stein.schatten, Array.from({ length: stufen }, (_, i) => re(l - q - .12 * i, y + h - .2 * (stufen - i) + .1, b + 2 * q + .24 * i, .1))); return m; };

    // ---------- Dächer ----------
    // waagerechte Lagen in einem gewölbten Vieleck, als gestrichelte feine Linien in drei Mustern (sehr kurz im Text)
    const lagen = (p, schritt, breite, farbe, muster, saat, weg = .25) => { const yo = Math.min(...p.map(q => q[1])), yu = Math.max(...p.map(q => q[1])), z = zufall(saat), d = muster.map(() => ""); let i = 0;
      for (let y = yo + schritt * .9; y < yu - .18; y += schritt, i++) { const x = []; p.forEach(([a, b], j) => { const [c, e] = p[(j + 1) % p.length]; if ((b < y && e >= y) || (e < y && b >= y)) x.push(a + (c - a) * (y - b) / (e - b)); }); if (x.length < 2) continue; const l = Math.min(...x) + weg + z() * .9, r = Math.max(...x) - weg; if (r - l > .3) d[i % muster.length] += `M${Math.round(l * 10) / 10} ${Math.round(y * 100) / 100}H${Math.round(r * 10) / 10}`; }
      muster.forEach((s, j) => d[j] && strich(farbe, breite, d[j], s)); };
    /** Dachfläche als gewölbtes Vieleck. seite: "front" · "sonne" (Walm zur Sonne) · "ab" (abgewandt); art: "schiefer" · "ziegel" · "blech" · "glatt"
        first/grat = Lichtkanten am First und an der Kante zur Sonne (Breite, 0 = keine); steil: 0…1 Anteil der Fläche, auf dem Schnee liegen bleibt */
    m.dach = (p, { stoff = T.schiefer, seite = "front", art = "schiefer", first = .2, grat = .16, schneeanteil = 1, rand = .42, saat = 7, traufe = true } = {}) => { const st = seite === "sonne" ? stoff.sonne : seite === "ab" ? stoff.ab : stoff, yo = Math.min(...p.map(q => q[1])), yu = Math.max(...p.map(q => q[1])), xm = p.reduce((a, q) => a + q[0], 0) / p.length, z = zufall(saat + Math.round(xm)), hoch = yu - yo;
      f(st.grund, poly(...p));
      const quer = y => { const x = []; p.forEach(([a, b], j) => { const [c, e] = p[(j + 1) % p.length]; if ((b < y && e >= y) || (e < y && b >= y)) x.push(a + (c - a) * (y - b) / (e - b)); }); return x.length < 2 ? null : [Math.min(...x), Math.max(...x)]; };
      if (!schnee || schneeanteil < 1) { const inhalt = Math.abs(flaecheninhalt(p));
        if (art === "schiefer" || art === "ziegel") { // einzelne Steine eine Spur heller oder dunkler, dann die Lagen
          const hell = [], dunkel = [], eng = art === "ziegel" ? .36 : .46, n = Math.round(Math.min(inhalt * .4, 10 + inhalt * .1)); for (let i = 0; i < n; i++) { const r = Math.floor(z() * hoch / eng), y = yo + eng * .9 + r * eng - eng, q = quer(y + eng * .5); if (!q || q[1] - q[0] < 1) continue; const l = .35 + z() * .65, x = q[0] + .35 + z() * (q[1] - q[0] - .7 - l); if (y > yo + .15 && x + l < q[1] - .2 && x > q[0] + .2 && y + eng < yu - .1) (z() < .5 ? hell : dunkel).push(re(x, y + .04, l, eng - .06)); }
          f(mix(st.grund, st.licht, .45), hell).f(mix(st.grund, st.schatten, .32), dunkel);
          if (art === "schiefer") lagen(p, .46, .07, mix(st.grund, st.schatten, .85), [".62 .2 .34 .46 .8 .26 .44 .7", ".4 .3 .9 .22 .5 .6", ".3 .24 .56 .4 1 .34 .42 .9 .7 .2"], saat); else lagen(p, .36, .09, mix(st.grund, st.schatten, .8), [".2 .08 .2 .08 .2 .3", ".2 .08 .2 .5 .2 .08", ".2 .08 .2 .08 .2 .08 .2 .44"], saat); }
        if (art === "blech") { const [l, r] = quer(yu - .05) || [0, 0], n = Math.max(2, Math.round((r - l) / .7)); strich(mix(st.grund, st.schatten, .7), .07, Array.from({ length: n - 1 }, (_, i) => { const a = (i + 1) / n, q = quer(yo + .05) || [xm, xm]; return `M${q[0] + (q[1] - q[0]) * a} ${yo + .05}L${l + (r - l) * a} ${yu - .05}`; })); } }
      if (schnee) m.schneeflaeche(p, { seite, stoff, rand: Math.min(rand, hoch * .2), anteil: schneeanteil, saat });
      // Kanten: First hell, Kante zur Sonne hell, abgewandte Kante im Schatten, unter der Traufe ein dunkler Strich
      const kl = schnee ? sn.glanz : st.glanz; p.forEach((a, i) => { const b = p[(i + 1) % p.length]; if (Math.abs(a[1] - b[1]) < .01) { if (first && Math.abs(a[1] - yo) < .01 && a[0] !== b[0]) f(kl, re(Math.min(a[0], b[0]) - .05, yo - .05, Math.abs(a[0] - b[0]) + .1, first)); return; }
        const [o, u] = a[1] < b[1] ? [a, b] : [b, a], sonnig = ((o[0] + u[0]) / 2 - xm) * S > 0, d = (sonnig ? 1 : -1) * S; if (!grat) return; if (seite === "ab" && sonnig) return;
        if (sonnig) f(kl, poly([o[0] + d * .03, o[1] - .03], [u[0] + d * .03, u[1]], [u[0] - d * grat * 1.25, u[1]], [o[0] - d * grat, o[1] - .03])); else if (seite === "front") f(schnee ? sn.schatten : st.schatten, poly([o[0], o[1]], [u[0], u[1]], [u[0] - d * grat * 2.2, u[1]], [o[0] - d * grat, o[1]])); });
      if (traufe) { const q = p.filter(a => Math.abs(a[1] - yu) < .01).map(a => a[0]); if (q.length > 1) f(st.tief, re(Math.min(...q), yu - .13, Math.max(...q) - Math.min(...q), .13)); } return m; };
    /** Walmdach von vorn: Traufe [x1, x2] auf yT, First [f1, f2] auf yF. walm = sichtbare Breite der seitlichen Walmflächen an der Traufe */
    m.walmdach = (x1, x2, yT, f1, f2, yF, { stoff = T.schiefer, art = "schiefer", walm = 1, saat = 7, rand = .42 } = {}) => { const a = S > 0 ? [x1, f1, 1] : [x2, f2, -1], c = S > 0 ? [x2, f2, -1] : [x1, f1, 1];
      m.dach([[x1, yT], [f1, yF], [f2, yF], [x2, yT]], { stoff, art, saat, rand, grat: 0, first: 0 });
      const wa = poly([a[0], yT], [a[1], yF], [a[1] + a[2] * walm * .22, yF], [a[0] + a[2] * walm, yT]), wc = poly([c[0], yT], [c[1], yF], [c[1] + c[2] * walm * .22, yF], [c[0] + c[2] * walm, yT]);
      if (schnee) f(sn.schatten, wa).f(sn.glanz, wc).f(stoff.grund, re(Math.min(x1, x2), yT - .22, x2 - x1, .22)).f(stoff.tief, re(x1, yT - .1, x2 - x1, .1)); else f(stoff.schatten, wa).f(stoff.sonne.grund, wc).f(stoff.tief, re(x1, yT - .13, x2 - x1, .13)).f(stoff.sonne.glanz, balken(c[0] + c[2] * walm, yT - .13, c[1] + c[2] * walm * .22, yF, .12));
      return f(schnee ? sn.glanz : stoff.glanz, re(f1, yF - .02, f2 - f1, .2)); };
    /** Giebel zum Betrachter: nur die Dachkanten (Ortgang) als schmale Schieferborde über der Giebelwand, Spitze (xs, ys) */
    m.giebeldach = (x1, x2, yT, xs, ys, { stoff = T.schiefer, d = .5 } = {}) => { const k = (a, c) => poly([a, yT], [xs, ys], [xs, ys + d * 1.05], [a + Math.sign(xs - a) * d * Math.abs(xs - a) / (yT - ys) * 1.05, yT]), [ab, so] = S > 0 ? [x1, x2] : [x2, x1];
      f(stoff.schatten, k(ab)).f(stoff.licht, k(so)).f(stoff.glanz, poly([so, yT], [xs, ys], [xs, ys + .16], [so + Math.sign(xs - so) * .24, yT]));
      if (schnee) { const q = (a, c, t) => { const r = Math.sign(a - xs); return `M${a + r * .06} ${yT - .06}Q${(a + xs) / 2 + r * .1} ${(yT + ys) / 2 - .34} ${xs} ${ys - .2}V${ys + t}Q${(a + xs) / 2 - r * .1} ${(yT + ys) / 2 + t * .9} ${a - r * .2} ${yT - .02}Z`; }; f(sn.schatten, q(ab, 0, .2)).f(sn.licht, q(so, 0, .2)); } return m; };
    /** Gauben: [[x, y], …], y = Fußpunkt auf der Dachfläche, g = Größe (Breite der Stirn).
        art: "giebel" (kleines Satteldach, Schloss) · "mansard" (stehendes Fenster mit Segmentbogen, Bürgerhaus) · "schlepp" (flaches Schleppdach) */
    m.gaube = (liste, { g = 1, art = "giebel", stein = T.putz, stoff = T.schiefer, glas = T.glas } = {}) => {
      if (liste.length > 2) return m.setze(m.vorlage(n => n.gaube([[0, 0]], { g, art, stein, stoff, glas })), liste);                    // ab drei Stück nur einmal aufschreiben
      const t = { keil: [], wand: [], hell: [], glas: [], himmel: [], ab: [], sonne: [], kreuz: [], schnee: [], blau: [] };
      for (const [x, y] of liste) { const X = m.X(x), h = g * (art === "mansard" ? 1.35 : art === "schlepp" ? .75 : .92), w = g / 2, o = y - h;
        t.keil.push(poly([X(-w - g * .62), y], [X(-w), o + g * .1], [X(-w), y])); t.wand.push(re(x - w, o, g, h)); t.hell.push(m.sonnenkante(x - w, o, g, h, g * .2));
        const gb = g * .56, gh = h * (art === "schlepp" ? .6 : .72), gy = art === "mansard" ? o + h * .14 : o + h * .2; t.glas.push(re(x - gb / 2, gy, gb, gh)); t.himmel.push(poly([X(-gb / 2), gy + gh], [X(-gb / 2), gy + gh * .62], [X(gb / 2), gy + gh * .3], [X(gb / 2), gy + gh])); if (g > .75) t.kreuz.push(`M${x} ${gy}v${gh}M${x - gb / 2} ${gy + gh * .4}h${gb}`);
        if (art === "giebel") { const s = o - g * .56; t.wand.push(poly([x - w, o + .02], [x, s + g * .1], [x + w, o + .02])); t.ab.push(poly([X(-w * 1.36), o + g * .08], [x, s - g * .12], [x, s + g * .18], [X(-w), o + g * .1])); t.sonne.push(poly([X(w * 1.36), o + g * .08], [x, s - g * .12], [x, s + g * .18], [X(w), o + g * .1])); if (schnee) t.schnee.push(`M${X(-w * 1.42)} ${o + g * .06}Q${X(-w * .7)} ${s + g * .02} ${x} ${s - g * .26}Q${X(w * .7)} ${s + g * .02} ${X(w * 1.42)} ${o + g * .06}Q${X(w * .8)} ${o - g * .12} ${x} ${s + g * .12}Q${X(-w * .8)} ${o - g * .1} ${X(-w * 1.42)} ${o + g * .06}Z`); }
        else if (art === "mansard") { t.ab.push(abschnitt(x - w * 1.3, x + w * 1.3, o + .05, g * .36)); t.sonne.push(m.zurSonne(x, `M${x} ${o + .05 - g * .36}Q${x + w * .95} ${o - g * .28} ${x + w * 1.3} ${o + .05}H${x + w * .9}Q${x + w * .6} ${o - g * .1} ${x} ${o - g * .16}Z`)); if (schnee) t.schnee.push(`M${x - w * 1.34} ${o + .02}Q${x - w * .8} ${o - g * .52} ${x} ${o - g * .52}Q${x + w * .8} ${o - g * .52} ${x + w * 1.34} ${o + .02}Q${x + w * .5} ${o - g * .2} ${x} ${o - g * .14}Q${x - w * .6} ${o - g * .22} ${x - w * 1.34} ${o + .02}Z`); }
        else { t.ab.push(poly([x - w * 1.25, o + .08], [x + w * 1.25, o + .08], [x + w * 1.05, o - g * .22], [x - w * 1.05, o - g * .22])); t.sonne.push(re(x - w * 1.25, o, w * 2.5, .1)); if (schnee) t.schnee.push(poly([x - w * 1.2, o], [x + w * 1.2, o], [x + w * 1.05, o - g * .32], [x - w * 1.05, o - g * .32])); } }
      f(schnee ? sn.tief : stoff.tief, t.keil).f(stein.grund, t.wand).f(stein.glanz, t.hell).f(glas.tief, t.glas).f(mix(glas.grund, glas.himmel, .5), t.himmel); if (t.kreuz.length) strich(glas.sprosse, .07, t.kreuz); f(art === "schlepp" ? stoff.licht : stoff.schatten, t.ab).f(stoff.glanz, t.sonne); if (t.schnee.length) f(sn.licht, t.schnee); return m; };
    /** Schornstein: linke obere Ecke (x, y), Breite, Höhe; reicht bis y + h hinter die Dachfläche (vor dem Dach zeichnen oder unten bündig am First enden) */
    m.schornstein = (x, y, b, h, stoff = T.rot, { platte = true, toepfe = 0 } = {}) => { f(stoff.schatten, re(x, y, b, h)).f(stoff.licht, m.sonnenkante(x, y, b, h, b * .42)).f(stoff.grund, re(x, y + .2, b, .14)); if (toepfe) f(T.ziegel.schatten, Array.from({ length: toepfe }, (_, i) => re(x + b * (i + .5) / toepfe - .09, y - .32, .18, .34)));
      if (platte) f(stoff.glanz, re(x - .12, y - .04, b + .24, .2)); if (schnee) m.schneekante([[x - .14, x + b + .14, y - .03]], .24); return m; };

    // ---------- Runde und achteckige Körper ----------
    const ACHTECK = [[-1, 0, rundlicht(-45)], [-.414, .586, .1], [.414, .586, .62], [1, 0]];
    // Zahl der Tonstufen: immer ungerade, damit eine Bahn genau zum Betrachter schaut, und für Körper und Gesimse gleich, damit die Stufen übereinander liegen
    const stufen = R => R < .7 ? 3 : R < 3 ? 5 : 7;
    /** Drehkörper aus einem Profil: [[r, y], …] von unten nach oben; ein Eintrag mit sechs Zahlen ist eine Kurve [r1,y1, r2,y2, r,y].
        ecken = 0 rund, 8 achteckig (drei sichtbare Flächen). kanten = eigene Flächen von der Schatten- zur Sonnenseite: [[s, Tiefe, Helligkeit, Stoff?], …],
        s = -1…1 über die Breite, letzter Eintrag nur [1, 0] (rechteckiger Erker in Schrägsicht: siehe schloss.mjs). hell = Aufhellung (-1…1), sohle = "flach": Unterkante gerade statt gewölbt, bahnen = Zahl der Tonstufen oder Liste ihrer Grenzwinkel, von/bis = Winkel (-90 Schattenrand … 90 Sonnenrand) */
    m.rund = (x, profil, stoff, { ecken = 0, kanten = ecken === 8 ? ACHTECK : null, hell = 0, bahnen = 0, von = -90, bis = 90, farbe = null, sohle = "" } = {}) => { const R = Math.max(...profil.map(p => p.length > 2 ? p[4] : p[0])), n = bahnen || stufen(R);
      const ww = Array.isArray(n) ? n : Array.from({ length: n + 1 }, (_, i) => von + (bis - von) * i / n), grenze = kanten || ww.map((w, i) => [Math.sin(w * RAD), Math.cos(w * RAD), rundlicht((w + (ww[i + 1] ?? w)) / 2)]);
      const yu = profil[0][1], ort = (r, y, [s, t]) => [x + S * r * s, sohle && y === yu ? y : y - r * t * woelb(y)], rauf = g => profil.map((p, i) => i ? p.length > 2 ? "C" + [ort(p[0], p[1], g), ort(p[2], p[3], g), ort(p[4], p[5], g)].map(q => q.join(" ")).join(" ") : "L" + ort(p[0], p[1], g).join(" ") : ort(p[0], p[1], g).join(" ")).join("");
      const runter = g => { let d = ""; for (let i = profil.length - 1; i > 0; i--) { const p = profil[i], z = ende(profil[i - 1]); d += p.length > 2 ? "C" + [ort(p[2], p[3], g), ort(p[0], p[1], g), ort(z[0], z[1], g)].map(q => q.join(" ")).join(" ") : "L" + ort(z[0], z[1], g).join(" "); } return d; };
      const hoch = ende(profil[profil.length - 1]), tief = profil[0], quer = ([r, y], g, sw) => { const e = sohle && y === yu ? 0 : woelb(y) * r; return (kanten || e < .02 ? "L" : `A${r} ${e} 0 0 ${S > 0 ? sw : 1 - sw} `) + ort(r, y, g).join(" "); };
      // jede Bahn reicht unter die nächste, damit keine Fugen durchscheinen
      for (let i = 0; i < grenze.length - 1; i++) { const a = grenze[i], e = grenze[Math.min(i + (i < grenze.length - 2 ? 2 : 1), grenze.length - 1)]; const eck = kanten && i < grenze.length - 2, mitte = eck ? quer(hoch, grenze[i + 1], 1) : "", mitte2 = eck ? quer(tief, grenze[i + 1], 0) : "";
        f(farbe || ton(a[3] || stoff, a[2] + hell), `M${rauf(a)}${mitte}${quer(hoch, e, 1)}${runter(e)}${mitte2}${quer(tief, a, 0)}Z`); }
      return m; };
    /** Schnee auf einem Drehkörper. ab = ab welchem Anteil der Höhe er liegt (Kuppeln, Hauben: oben auf) · bis = nur bis zu dieser Höhe (steile Spitzen: unten am Fuß) */
    m.schneerund = (x, profil, { ab = .45, bis = 1, saat = 9 } = {}) => { const yu = profil[0][1], yo = ende(profil[profil.length - 1])[1], R = profil[0][0], z = zufall(saat + Math.round(x)), hoehe = t => yu - (yu - yo) * t;
      const ort = (r, y, w) => [x + S * r * Math.sin(w * RAD), y - r * Math.cos(w * RAD) * woelb(y)], punkt = (w, t, dy = 0) => { const y = hoehe(Math.max(.004, Math.min(.996, t))), r = profilstueck(profil, y, yo)[0][0], q = ort(r, y, w); return [q[0], q[1] + dy]; };
      // unregelmäßige Wellen: mal eng, mal weit, mal kaum zu sehen
      const enge = R < 1.5 ? 40 : R < 3 ? 24 : 15, unten = ab > 0, grenze = unten ? ab : bis, k = Math.min(.11, .42 / (yu - yo) + .02), w = [-90], h = [grenze - k * .4]; for (let a = -90 + enge * .6, i = 0; a < 88; a += enge * (.5 + z() * 1.1), i++) { w.push(a); h.push(grenze + (i % 2 ? 1 : -1) * k * (.15 + z())); } w.push(90); h.push(grenze - k * .3);
      const auf = (p, a) => p.map((q, i) => i ? q.length > 2 ? "C" + [ort(q[0], q[1], a), ort(q[2], q[3], a), ort(q[4], q[5], a)].map(e => e.join(" ")).join(" ") : "L" + ort(...q, a).join(" ") : ort(...q, a).join(" ")).join("");
      const zurueck = (p, a) => { let d = ""; for (let i = p.length - 1; i > 0; i--) { const q = p[i], e = ende(p[i - 1]); d += q.length > 2 ? "C" + [ort(q[2], q[3], a), ort(q[0], q[1], a), ort(...e, a)].map(e => e.join(" ")).join(" ") : "L" + ort(...e, a).join(" "); } return d; };
      const decke = (farbe, von, dy) => { const i0 = Math.max(0, w.findLastIndex(a => a <= von + enge * .3)), a0 = w[i0], a1 = 90, rand = w.slice(i0).map((a, i) => punkt(a, h[i0 + i], dy)), n = w.length - 1;
        if (unten) { const oben = ende(profil[profil.length - 1]), e = oben[0] * woelb(oben[1]); f(farbe, `M${auf(profilstueck(profil, hoehe(h[i0]), yo), a0)}${e > .02 ? `A${oben[0]} ${e} 0 0 ${S > 0 ? 1 : 0} ` : "L"}${ort(...oben, a1).join(" ")}${zurueck(profilstueck(profil, hoehe(h[n]), yo), a1)}${weich([...rand].reverse())}Z`); }
        else { const e = R * woelb(yu); f(farbe, `M${auf(profilstueck(profil, yu, hoehe(h[i0])), a0)}L${rand[0].join(" ")}${weich(rand)}${zurueck(profilstueck(profil, yu, hoehe(h[n])), a1)}${e > .02 ? `A${R} ${e} 0 0 ${S > 0 ? 0 : 1} ` : "L"}${ort(R, yu, a0).join(" ")}Z`); } };
      if (unten) decke(sn.tief, -90, .14); decke(sn.schatten, -90, 0); decke(sn.grund, -36, 0); decke(sn.licht, R < 1.5 ? 18 : R < 3 ? 12 : 16, 0); return m; };
    /** gerader runder oder achteckiger Turmkörper von y0 (oben) bis y1. Oben bis unter das nächste Gesims durchziehen, das Gesims danach malen */
    m.turm = (x, R, y0, y1, stoff, mehr = {}) => m.rund(x, [[R, y1], [R, y0]], stoff, { sohle: "flach", ...mehr });
    /** gewölbtes Gesims um einen runden oder achteckigen Körper; R = Radius des Körpers darunter, y = Oberkante. NACH Körper, Haube und Kuppel malen */
    m.ring = (x, R, y, stoff, { h = .4, vor = .25, unter = .3, ecken = 0 } = {}) => { const n = stufen(R), w = i => -90 + 180 * i / n, grob = n === 7 ? [0, 2, 4, 7] : n === 5 ? [0, 1, 3, 5] : [0, 1, 2, 3], fein = n === 7 ? [0, 1, 2, 3, 4, 7] : grob;      // gleiche Stufen wie der Körper, zur Sonne hin zusammengefasst
      if (unter) m.rund(x, [[R, y + h + unter], [R, y + h]], stoff, { ecken, hell: -.34, bahnen: grob.map(w) }); m.rund(x, [[R + vor, y + h], [R + vor, y]], stoff, { ecken, hell: .2, bahnen: fein.map(w) }); m.rund(x, [[R + vor, y + h * .36], [R + vor, y]], stoff, ecken ? { ecken, hell: .5 } : { farbe: stoff.glanz, von: -90 + 180 / n * (n - 1) / 2, bis: 89, bahnen: 1 });
      if (schnee) { const r = R + vor, e = woelb(y) * r, d = Math.min(.26, h * .6); f(sn.licht, `M${x - r - .03} ${y + .05}Q${x - r} ${y - d} ${x - r * .8} ${y - d - e * .6}Q${x} ${y - d * 1.1 - e * 1.35} ${x + r * .8} ${y - d - e * .6}Q${x + r} ${y - d} ${x + r + .03} ${y + .05}Q${x + r * .55} ${y - e * .9 + .14} ${x + r * .1} ${y - e + .05}Q${x - r * .5} ${y - e * .9 + .16} ${x - r - .03} ${y + .05}Z`); } return m; };
    /** Profile für Hauben, von y (Traufe) um h nach oben. Arten: "welsch" gedrungen und glockig (Schloss) · "zwiebel" (St. Peter) · "glocke" halbrund (St. Quintin, St. Stephan) · "kegel" · "zelt" geschweift spitz */
    m.haubenprofil = (R, y, h, art = "welsch") => ({
      welsch: [[R * 1.16, y], [R * 1.02, y - h * .1, R * .96, y - h * .16, R * .93, y - h * .26], [R * .9, y - h * .62, R * .62, y - h * .84, R * .2, y - h * .9], [R * .1, y - h * .92, R * .06, y - h * .96, R * .04, y - h]],
      zwiebel: [[R * .92, y], [R * 1.02, y - h * .06, R * 1.3, y - h * .16, R * 1.28, y - h * .34], [R * 1.24, y - h * .6, R * .6, y - h * .66, R * .5, y - h * .86], [R * .47, y - h * .92, R * .47, y - h * .96, R * .46, y - h]],
      glocke: [[R * 1.1, y], [R * 1.0, y - h * .08, R * .97, y - h * .16, R * .95, y - h * .26], [R * .9, y - h * .7, R * .6, y - h * .95, R * .22, y - h]],
      kegel: [[R * 1.12, y], [R * .04, y - h]],
      zelt: [[R * 1.16, y], [R * .8, y - h * .12, R * .5, y - h * .42, R * .05, y - h]],
    })[art];
    /** Haube samt Graten: fertig gezeichnet, im Schnee mit Kappe. schneeab = ab welcher Höhe (0…1) Schnee liegt, null = keiner */
    m.haube = (x, R, y, h, { art = "welsch", stoff = T.schiefer, ecken = 8, grate = true, schneeab = .36, profil = null } = {}) => { const p = profil || m.haubenprofil(R, y, h, art);
      m.rund(x, p, stoff, { ecken });
      const spitz = art === "kegel" || art === "zelt";
      if (grate) { const g = ecken === 8 ? [[-.414, .586, stoff.tief, .07], [.414, .586, stoff.glanz, .09]] : [-50, -18, 18, 50].map(w => [Math.sin(w * RAD), Math.cos(w * RAD), w < 0 ? stoff.tief : stoff.licht, .06]), ort = (r, yy, s, t) => `${x + S * r * s} ${yy - r * t * woelb(yy)}`;
        for (const [s, t, c, b] of g) strich(c, b, "M" + p.map((q, i) => i ? q.length > 2 ? `C${ort(q[0], q[1], s, t)} ${ort(q[2], q[3], s, t)} ${ort(q[4], q[5], s, t)}` : "L" + ort(q[0], q[1], s, t) : ort(q[0], q[1], s, t)).join("")); }
      if (schnee && schneeab !== null) m.schneerund(x, p, spitz ? { ab: 0, bis: .3 } : { ab: schneeab });
      m.rund(x, [[p[0][0], y], [p[0][0], y - .14]], stoff, { ecken, hell: schnee ? 0 : .4 }); return m; };
    /** Kuppel mit Rippen: Fußradius R auf y, Höhe h, oben offener Ring vom Radius r für die Laterne */
    m.kuppel = (x, R, y, h, { stoff = T.kupfer, r = R * .24, rippen = 8, schneeab = .42 } = {}) => { const p = [[R, y], [R * 1.0, y - h * .5, R * .68, y - h * .88, r, y - h]]; m.rund(x, p, stoff, { bahnen: 9, sohle: "flach" });
      const ww = Array.from({ length: rippen - 1 }, (_, i) => -90 + 180 * (i + 1) / rippen); for (const w of ww) { const a = 1.1 + .5 * Math.cos(w * RAD); m.rund(x, p, stoff, { von: w - a, bis: w, bahnen: 1, farbe: ton(stoff, rundlicht(w) - .45) }); m.rund(x, p, stoff, { von: w, bis: w + a, bahnen: 1, farbe: ton(stoff, rundlicht(w) + .42) }); }
      if (schnee) m.schneerund(x, p, { ab: schneeab }); return m; };
    /** dunkler Knauf auf Stange: (x, y) = Fuß der Stange, h = Stangenhöhe, r = Kugel */
    m.knauf = (liste, { h = 1, r = .2, stoff = T.eisen } = {}) => { if (liste.length > 2) return m.setze(m.vorlage(n => n.knauf([[0, 0]], { h, r, stoff })), liste); f(stoff.schatten, liste.map(([x, y]) => poly([x - .09, y], [x - .04, y - h], [x + .04, y - h], [x + .09, y]) + kreis(x, y - h, r))).f(stoff.licht, liste.map(([x, y]) => kreis(x + S * r * .32, y - h - r * .3, r * .42))); if (schnee) m.schneekappe(liste.map(([x, y]) => [x, y - h, r * 1.05])); return m; };
    /** goldenes Kreuz, (x, y) = Fuß, h = Höhe; kugel = Radius der Kugel am Fuß */
    m.kreuz = (x, y, h = 2.4, { kugel = .3, stoff = T.gold, b = .24 } = {}) => { const q = y - (kugel ? kugel * 2 : 0), a = h * .32, k = y - h + h * .28; if (kugel) f(stoff.grund, kreis(x, y - kugel, kugel)).f(stoff.glanz, kreis(x + S * kugel * .3, y - kugel * 1.3, kugel * .4)); f(stoff.grund, re(x - b / 2, y - h, b, h - (kugel ? kugel * 1.6 : 0)), re(x - a, k - b / 2, 2 * a, b)).f(stoff.licht, m.sonnenkante(x - b / 2, y - h, b, h - (kugel ? kugel * 1.9 : 0), b * .4), re(x, k - b / 2, S * a, b * .4)); return m; };
    /** Geländer oder Balkongitter von x1 bis x2, y = Handlauf, h = Höhe */
    m.gitter = (x1, x2, y, h = .7, { stoff = T.eisen, abstand = .26 } = {}) => { strich(stoff.grund, h, `M${x1} ${y + h / 2}H${x2}`, `.07 ${text(abstand - .07)}`); f(stoff.schatten, re(x1 - .05, y, x2 - x1 + .1, .1), re(x1, y + h - .07, x2 - x1, .07)).f(stoff.licht, re(x1 - .05, y, x2 - x1 + .1, .04)); if (schnee) m.schneekante([[x1 - .05, x2 + .05, y]], .13); return m; };
    /** Balkon: Platte auf zwei Konsolen mit Gitter; x = Mitte, y = Oberkante der Platte */
    m.balkon = (x, y, b, { stein = T.rot, hoehe = .72 } = {}) => { f(stein.schatten, re(x - b / 2 - S * .25, y + .2, b, .34)).f(stein.tief, [-1, 1].map(s => poly([x + s * b * .36 - .14, y + .2], [x + s * b * .36 + .14, y + .2], [x + s * b * .36 + .1, y + .52], [x + s * b * .36 - .06, y + .52]))).f(stein.licht, re(x - b / 2, y, b, .22)).f(stein.glanz, re(x - b / 2, y, b, .08)); return m.gitter(x - b / 2 + .05, x + b / 2 - .05, y - hoehe, hoehe); };
    /** Regenfallrohre: [[x, y0, y1], …] mit Trichter und Schellen */
    m.fallrohr = (liste, wand = T.rot, stoff = T.eisen) => { const c = mix(stoff.grund, wand.schatten, .5); f(wand.schatten, liste.map(([x, a, e]) => m.schlag(x - .07, a + .2, .14, e - a - .2, .09))).f(c, liste.map(([x, a, e]) => re(x - .07, a, .14, e - a) + poly([x - .17, a], [x + .17, a], [x + .07, a + .26], [x - .07, a + .26]))).f(mix(stoff.licht, wand.licht, .5), liste.map(([x, a, e]) => m.sonnenkante(x - .07, a + .26, .14, e - a - .26, .05))); return m; };

    // ---------- Laub ----------
    /** Laubkrone aus Polstern [dx, dy, rx, ry], von hinten oben nach vorn unten; (x, y) = Ursprung, für Sonne rechts gedacht, dreht sich selbst.
        art = T.platane, T.linde, T.ahorn, T.bluete, T.busch; Laubbäume sind im Winter kahl, dann malt krone() nichts. Innerhalb von m.grob(b => b.krone(…)) verwenden, spart ein Viertel. */
    m.krone = (x, y, polster, art = T.platane, { saat = 21, zacken = 12, funken = 1 } = {}) => { if (art.kahl) return m; const z = zufall(saat), P = (c, d) => f(c, m.zurSonne(x, d)), q = polster.map(([a, b, rx, ry]) => [x + a, y + b, rx, ry]);
      for (const [a, b, rx, ry] of q) { P(art.schatten, laub(a, b, rx, ry, zacken, z, .17)); P(art.grund, laub(a + rx * .14, b - ry * .18, rx * .84, ry * .78, zacken - 2, z, .2)); P(art.licht, laub(a + rx * .37, b - ry * .37, rx * .54, ry * .47, Math.max(5, zacken - 3), z, .28)); }
      const gl = [], du = [], hl = []; for (const [a, b, rx, ry] of q) { for (let i = 0; i < Math.round(3 * funken); i++) { const w = z() * 6.28; gl.push(blaettchen(a + rx * (.45 + .4 * Math.cos(w)), b - ry * (.5 + .4 * Math.sin(w)), .12 + z() * .08, z() * 3)); } for (let i = 0; i < Math.round(2 * funken); i++) { du.push(blaettchen(a - rx * (.4 + z() * .4), b + ry * (.1 + z() * .6), .15 + z() * .1, z() * 3)); hl.push(blaettchen(a - rx * .45 * z(), b - ry * .6 * z(), .14 + z() * .08, z() * 3)); } }
      P(art.tief, du.join("")); P(art.licht, hl.join("")); P(art.glanz, gl.join("")); return m; };
    /** kleiner Laubbaum für Lücken zwischen Häusern, Fuß auf (x, y), h = Höhe, b = Kronenbreite. Im Winter von selbst kahl, bei Schnee mit weißen Ästen.
        Andere saat = anderer Baum (je 3 bis 4 KB; gleiche Bäume über vorlage/setze mit mass wiederholen). Die großen Platanen der Promenade stehen in ufer.mjs. */
    m.baum = (x, y, { h = 7, b = 5, art = T.linde, saat = 4 } = {}) => { const z = zufall(saat), R = T.rinde, kh = h * .7, my = y - h + kh / 2, st = .062 * h, P = d => m.zurSonne(x, d), gabel = y - h * .3, wank = (z() - .5) * .07 * h;
      const sitz = [[0, -.72, .5, .3], [-.5, -.42, .52, .34], [.48, -.46, .54, .36], [-.05, -.3, .6, .36], [-.72, .08, .42, .34], [.7, .05, .44, .34], [-.3, .22, .56, .36], [.34, .26, .54, .34], [-.55, .56, .4, .26], [.5, .58, .42, .26]].filter((_, i) => h > 6.5 || (i !== 3 && i !== 7)).map(([a, c, rx, ry]) => [(a + (z() - .5) * .2) * b / 2, my - y + (c + (z() - .5) * .14) * kh / 2, rx * b / 2 * (.9 + z() * .24), ry * kh / 2 * (.95 + z() * .3)]);
      const stamm = [[x, y, st * 1.9], [x + wank * .2, y - h * .05, st * 1.2], [x + wank, y - h * .18, st], [x + wank * .6, gabel, st * 1.1]], zx = x + wank * .6;
      // Gerüst: fünf Hauptäste, daran Zweige und Reiser; im Sommer sieht man davon nur, was unter der Krone hervorschaut
      const lage = [[], [], []], oben = []; const wuchs = (px, py, w, l, tiefe) => { const ex = px + Math.cos(w) * l, ey = py + Math.sin(w) * l, k = (z() - .5) * .35 * l, cx = (px + ex) / 2 - Math.sin(w) * k, cy = (py + ey) / 2 + Math.cos(w) * k + (tiefe ? .03 * l : .12 * l); lage[tiefe].push(`M${px} ${py}Q${cx} ${cy} ${ex} ${ey}`); if (tiefe < 2) oben.push(`M${px + (ex - px) * .3} ${py + (ey - py) * .3 - .06}Q${cx} ${cy - .1} ${px + (ex - px) * .85} ${py + (ey - py) * .85 - .1}`);
        if (tiefe < 2) for (let i = 0; i < (tiefe ? 3 : 4); i++) { const t = tiefe ? .35 + i * .32 : .3 + i * .235, u = 1 - t, qx = u * u * px + 2 * u * t * cx + t * t * ex, qy = u * u * py + 2 * u * t * cy + t * t * ey, neu = w + (i % 2 ? 1 : -1) * (.45 + z() * .4); wuchs(qx, qy, neu + (-Math.PI / 2 - neu) * .18, l * (tiefe ? .5 : .46) * (1 - t * .25) * (.8 + z() * .4), tiefe + 1); } };
      const neigung = [-.98, -.5, -.06, .46, .95], haupt = neigung.map(a => { const w = -Math.PI / 2 + a * Math.min(1.1, b / h * 1.35) + (z() - .5) * .16; return [w, 1 / Math.hypot(Math.cos(w) / (b * .5), Math.sin(w) / (kh * .86)) * .72]; });
      return m.grob(n => { for (const [w, l] of haupt) wuchs(zx, gabel + .12, w, art.kahl ? l : l * .7, art.kahl ? 0 : 1);
        if (art.kahl) n.s(mix(R.grund, R.schatten, .3), .012 * h, lage[2], "", true).s(mix(R.grund, R.schatten, .8), .022 * h, lage[1], "", true).s(R.schatten, .042 * h, lage[0], "", true);
        else n.f(art.tief, laub(x, my + kh * .14, b * .4, kh * .28, 14, z)).s(R.schatten, .04 * h, lage[1], "", true);
        n.f(R.schatten, ast(stamm)).f(R.licht, S > 0 ? ast(stamm, 1) : spiegle(ast(stamm.map(([a, c, w]) => [2 * x - a, c, w]), 1), x));
        if (schnee) n.s(sn.licht, .016 * h, oben, "", true).f(sn.licht, kreis(zx, gabel + .02, st * .5, st * .28));
        n.krone(x, y, sitz, art, { saat: saat + 40, zacken: h > 6.5 ? 10 : 9, funken: h > 4.5 ? .5 : 0 }); }); };
    /** kleiner Busch auf Höhe y, Breite b */
    m.busch = (x, y, b = 3.4, { art = T.busch, saat = 8 } = {}) => { const k = b / 4.6; m.grob(n => { n.krone(x, y, [[-1.3, -1, 1.2, .95], [1.1, -1.15, 1.35, 1.1], [-.1, -1.5, 1.3, 1], [.3, -.65, 1.6, .7]].map(p => p.map(v => v * k)), art, { saat, zacken: k > .6 ? 10 : 8, funken: k > .6 ? .5 : 0 });
      if (schnee) n.f(sn.schatten, laub(x - .9 * k, y - 1.75 * k, 1.15 * k, .42 * k, 9, zufall(saat)), laub(x + 1 * k, y - 1.95 * k, 1.25 * k, .46 * k, 9, zufall(saat + 1))).f(sn.licht, laub(x - .84 * k, y - 1.85 * k, 1.05 * k, .36 * k, 8, zufall(saat)), laub(x + 1.06 * k, y - 2.06 * k, 1.12 * k, .4 * k, 8, zufall(saat + 1))); }); return m; };
  }
  return neuesBlatt();
}
