// Fundstücke am Rheinufer, Teil 3 (für den Jahreskalender 2027): Fastnacht, Sport, Straßenkunst und Buden.
// Bauweise wie in ufer-szenen.mjs: um x = 0 gezeichnet, höchstens 16 breit, Boden bei y = 0.
import { f, am, dreh, fahrt, hinher, figur, armbild, beinbild, vogel, rad, rumpfband, rumpfform, misch, imSchatten, TINTE, HAUT, kreis, L, F, E, schatten, amUfer, FUSS } from "./hilfen.mjs";
import { geht, steht, pendel, TRET, kurbelwerk, radler, ente, taube } from "./teile.mjs";
import { tisch, glas, funkelstern } from "./dinge.mjs";

const U = (b, innen, x = 0) => amUfer(schatten(b, x) + innen);
const ROT = "#c8102e", BLAU = "#2f5fa8", GELB = "#efbf45", WEISS = "#fbf8f1";       // Fastnachtsfarben
const sch = (c, o = .17) => imSchatten(c, o), li = (c, o = .25) => misch(c, "#fff3e2", o);
const reihe = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const brezel = (x, y, g = 1) => am(x, y, g, L("M0 .34Q-.8 .3 -.62 -.34Q-.42 -.78 0 -.3Q.42 -.78 .62 -.34Q.8 .3 0 .34M-.3 .28L.22 -.5M.3 .28L-.22 -.5", "#a8672a", .2) + L("M-.56 -.3Q-.4 -.62 -.06 -.34", "#cf9450", .07));

// Gesicht von vorn, Mitte bei (0, 0), Halbmesser rund .6. zu: Augen geschlossen
const gesicht = (haut, { zu = false, mund = "M-.17 .33Q0 .46 .17 .33" } = {}) => { const S = imSchatten(haut, .15);
  return F("M-.24 .4H.24V.95Q0 1.12-.24 .95Z", S) + E(-.58, .03, .11, .15, S) + E(.58, .03, .11, .15, haut) + F("M-.57-.14C-.59-.56-.32-.7 0-.7C.32-.7 .59-.56 .57-.14C.57 .28 .32 .62 0 .64C-.32 .62-.57 .28-.57-.14Z", haut)
    + F("M-.57-.14C-.59-.5-.4-.66-.2-.69C-.44-.3-.4 .3-.08 .63C-.36 .58-.57 .26-.57-.14Z", S, `opacity=".6"`) + E(-.32, .2, .13, .09, "#e2452f", `opacity=".16"`) + E(.34, .2, .13, .09, "#e2452f", `opacity=".16"`)
    + (zu ? L("M-.34-.01Q-.23 .08-.12-.01M.12-.01Q.23 .08 .34-.01", TINTE, .055) : F(kreis(-.22, -.02, .06, .085) + kreis(.22, -.02, .06, .085), TINTE)) + L("M-.02 .12Q.06 .2 .07 .13" + mund, misch(haut, "#8a3a2e", .5), .05); };
// Ein Glied von a über b nach c als Fläche, an jedem Gelenk mit eigener halber Breite
const glied = (a, b, c, [r0, r1, r2], farbe) => { const n = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; }, u = n(a, b), v = n(b, c), w = [(u[0] + v[0]), (u[1] + v[1])], lw = Math.hypot(...w) || 1, m = [w[0] / lw, w[1] / lw], k = Math.min(1.5, 1 / Math.max(.5, m[0] * u[0] + m[1] * u[1]));
  const p = (q, e, r) => `${f(q[0] + e[0] * r)} ${f(q[1] + e[1] * r)}`; return F(`M${p(a, u, r0)}Q${p(b, m, r1 * k * 1.06)} ${p(c, v, r2)}A${r2} ${r2} 0 0 1 ${p(c, v, -r2)}L${p(b, m, -r1 * k)}L${p(a, u, -r0)}A${r0} ${r0} 0 0 1 ${p(a, u, r0)}Z`.replace(/Q(\S+ \S+) /, "L$1L"), farbe); };

// ---- Schwellkopp ---- Kopf aus Pappmaché, um (0, 0), rund 5,6 breit und 6,4 hoch
const SCHWELL = (() => { const H = "#edc09a", S = sch(H, .14), T = sch(H, .27), G = li(H, .45), HAAR = "#a85a2c";
  const kappe = [["M-1.95-2.5L-2.15-3.75Q-1.7-4.05-1.2-4.16L-1.02-2.86Z", sch(BLAU, .12)], ["M-1.02-2.86L-1.2-4.16Q-.5-4.34 .1-4.3L.1-3.02Z", WEISS], ["M.1-3.02V-4.3Q.8-4.28 1.36-4.08L1.14-2.88Z", ROT], ["M1.14-2.88L1.36-4.08Q1.9-3.9 2.16-3.64L1.86-2.56Z", GELB]].map(([d, c]) => F(d, c)).join("");
  return F("M-1.5-2.3C-2.7-2.3-3.2-1.2-2.9-.3C-3.3 .3-2.9 1.3-2.2 1.3L-1.2 .4Z", sch(HAAR, .18))
    + F("M-2.45-.4C-2.6-2.2-1.5-3.1 .1-3.1C1.6-3.1 2.4-2.3 2.4-1.1C2.45-.7 2.7-.3 2.84 .3C3.05 1.2 2.86 2 2.2 2.62C1.7 3.1 1.1 3.3 .3 3.24C-1.2 3.2-2.1 2.3-2.32 1.1Z", H)
    // Schatten hinten und unter dem Kinn, Stirnfalte; Papierlagen
    + F("M-2.45-.4C-2.6-2.2-1.5-3.1 .1-3.1C-1.3-2.4-1.7-1.2-1.5 .4C-1.3 1.9-.4 2.7 1.3 3.14Q.9 3.28 .3 3.24C-1.2 3.2-2.1 2.3-2.32 1.1Z", S) + F("M.2 2.72Q1.3 3 2.26 2.3Q1.9 3.26 .7 3.24Q.3 3 .2 2.72Z", S)
    + F("M-.9-1.9L.1-2.3L.3-1.8L-.7-1.5ZM-1.5 1.1L-.6 .8L-.5 1.5L-1.2 1.7Z", G, `opacity=".4"`)
    // Ohr und Locken
    + F("M-1.5-.5C-2.1-.9-2.5-.3-2.3 .3C-2.2 .9-1.8 1.1-1.4 .8Z", H) + L("M-1.66-.18Q-2.1-.3-2.02 .2Q-1.96 .5-1.72 .5", T, .13)
    + F("M-.9-2.9C-2.2-3.1-3-2.2-2.72-1.5C-3.1-1.1-2.9-.5-2.3-.5C-2.1-.2-1.6-.3-1.56-.7C-1.1-.9-1.1-1.3-1.3-1.5C-.8-1.7-.5-2.2-.7-2.6Z", HAAR) + L("M-2.3-1.9Q-1.9-2.4-1.5-2.1M-2.4-1.1Q-2-1.5-1.7-1.2M-1.5-2.6Q-1.1-2.7-1-2.4", li(HAAR, .3), .12)
    // Wangen
    + E(.28, .75, .62, .5, "#dd6a56", `opacity=".55"`) + E(.36, .66, .36, .28, "#e88b74", `opacity=".6"`)
    // Mund: weit offen, oben die Zahnreihe, dahinter schaut der Träger heraus
    + F("M.1 1.14C.9 1.5 2.1 1.44 2.86 .8C2.98 1.9 2.3 2.72 1.5 2.7C.7 2.66 .2 2 .1 1.14Z", "#4a2428") + F("M.1 1.14C.9 1.5 2.1 1.44 2.86 .8Q2.9 1.2 2.78 1.56Q1.5 2 .22 1.66Q.1 1.4 .1 1.14Z", WEISS) + L("M.64 1.36V1.76M1.14 1.46V1.86M1.66 1.46V1.84M2.16 1.32V1.74M2.58 1.06V1.6", "#d8cfc2", .07)
    + F("M.72 2.34Q1.5 2.06 2.24 2.28Q1.9 2.7 1.5 2.7Q1.06 2.68 .72 2.34Z", "#c9555a") + `<g class="fu-skp-aug">` + F(kreis(1.24, 2.08, .13, .1) + kreis(1.72, 2.06, .13, .1), "#f3e6d8") + F(kreis(1.28, 2.08, .06) + kreis(1.76, 2.06, .06), "#2c2a2e") + `</g>` + L("M.0 1.02Q.02 1.24 .14 1.34M2.96 .68Q2.98 .9 2.88 1", T, .14)
    // Augen mit schweren Lidern, Brauen
    + F(kreis(.66, -.86, .5, .62) + kreis(1.9, -.9, .42, .58), WEISS) + F(kreis(.86, -.76, .25, .3) + kreis(2.05, -.8, .22, .28), "#3f7aa0") + F(kreis(.9, -.74, .13, .16) + kreis(2.08, -.78, .12, .15), "#2c2a2e") + F(kreis(.97, -.86, .06) + kreis(2.14, -.9, .055), "#fff")
    + F("M.14-.9C.14-1.3 .4-1.5 .68-1.5C.96-1.5 1.16-1.24 1.18-.94Q.66-1.26 .14-.9ZM1.46-.98C1.5-1.34 1.7-1.5 1.92-1.5C2.16-1.5 2.34-1.26 2.34-.94Q1.94-1.26 1.46-.98Z", S) + F("M-.02-1.74Q.5-2.36 1.2-1.86Q.6-2-.02-1.74ZM1.5-1.9Q2-2.3 2.5-1.72Q2-2 1.5-1.9Z", HAAR, `stroke="${HAAR}" stroke-width=".16" stroke-linejoin="round"`)
    // Knollennase
    + F("M1.2-.34C1.3-.7 1.66-.76 1.9-.5C2.6-.56 3.24-.1 3.14 .44C3.04 .98 2.4 1.1 1.94 .96C1.5 1.06 1.06 .86 1.06 .44C1.06 .1 1.16-.1 1.2-.34Z", "#dd8068") + F("M1.06 .44C1.06 .1 1.16-.1 1.2-.34C1.4 .2 1.9 .6 3.02 .74Q2.6 1.1 1.94 .96C1.5 1.06 1.06 .86 1.06 .44Z", "#c4634f") + F("M2.1-.28Q2.74-.34 2.84 .14Q2.5-.1 2.1-.28Z", "#f0a890")
    // am Nacken ist die Farbe ab: darunter Zeitung
    + F("M-1.72 1.6L-1.02 1.44L-.7 1.9L-.92 2.5L-1.5 2.3Z", "#efe9de") + L("M-1.46 1.72L-1.02 1.62M-1.42 1.92L-.94 1.81M-1.32 2.1L-.92 2.01M-1.2 2.28L-.96 2.22", "#8f877b", .07) + F("M-1.44 1.58L-1.06 1.49L-1.03 1.57L-1.42 1.66Z", ROT)
    // Komiteemütze mit Schellen
    + `<g transform="rotate(-7)">` + kappe + F("M-2.15-3.75Q-1.7-4.05-1.2-4.16L-1.02-2.86L-1.95-2.5L-2.02-2.94Z", "#213", `opacity=".14"`) + F("M-2.05-2.24Q0-3.24 1.96-2.3L1.9-2.7Q0-3.5-2.0-2.68Z", WEISS) + F("M-2.05-2.24Q0-3.24 1.96-2.3L1.95-2.4Q0-3.34-2.04-2.36Z", "#d8cfc2")
    + F(kreis(-2.2, -3.72, .24) + kreis(2.2, -3.6, .24), "#d9a52e") + F(kreis(-2.12, -3.8, .08) + kreis(2.28, -3.68, .08), "#fbe9b4") + `</g>`; })();
const KRAUSE = (() => { const n = 9, d = reihe(n, i => `A.34 .36 0 0 1 ${f(-1.9 + (i + 1) * 3.8 / n)} ${f(-.1 + .34 * Math.sin((i + 1) / n * Math.PI))}`); return F(`M-1.9-.1${d}Q0-.75-1.9-.1Z`, WEISS) + L(reihe(n - 1, i => `M${f(-1.9 + (i + 1) * 3.8 / n)} ${f(-.1 + .34 * Math.sin((i + 1) / n * Math.PI))}L${f((-1.9 + (i + 1) * 3.8 / n) * .7)}-.3`), "#cfc6bb", .09); })();

// ---- Gardist ---- Dreispitz und Trommel
const DREISPITZ = am(.08, -4.66, 1, // Federbusch hinten, dann Hut
  F("M.3-1C.1-1.8-.5-2.3-.2-3C.1-3.3 .5-3.1 .6-2.7C.8-2.1 .7-1.5 .52-1Z", WEISS) + F("M.3-1C.1-1.8-.5-2.3-.2-3Q-.1-3.1 .04-3.14C-.16-2.5 .3-1.7 .4-1Z", "#d9d4d3") + F("M.3-1Q.22-1.3 .07-1.6Q.4-1.72 .68-1.55Q.62-1.24 .52-1Z", ROT)
  + F("M-.62-.5C-.6-1-.2-1.2 .1-1.2C.5-1.2 .7-.9 .72-.5Z", "#2f3340") + F("M-1.16-.66C-.8-.36-.3-.24 .1-.26C.6-.26 1.1-.38 1.42-.72C1.1-.8 .86-.98 .5-1.22C.2-1.4-.1-1.34-.34-1.16C-.6-.96-.84-.8-1.16-.66Z", "#3a3f4e") + F("M-1.16-.66C-.8-.36-.3-.24 .1-.26C.6-.26 1.1-.38 1.42-.72C1-.5 .5-.46 .1-.46C-.4-.46-.8-.5-1.16-.66Z", "#272a35")
  + L("M-1.16-.66C-.84-.8-.6-.96-.34-1.16C-.1-1.34 .2-1.4 .5-1.22C.86-.98 1.1-.8 1.42-.72", GELB, .1) + F(kreis(.44, -.86, .19), WEISS) + F(kreis(.44, -.86, .11), ROT));
const TROMMEL = `<g transform="translate(1.72 -1.72) rotate(14)">` + F("M-.82-.62V.62A.82 .24 0 0 0 .82 .62V-.62Z", BLAU) + F("M-.82-.62V.62Q-.7 .78-.4 .83V-.45Z", sch(BLAU, .22)) + F("M-.76 .66L-.52-.46L-.27 .78L0-.4L.27 .8L.54-.46L.76 .68Q0 1-.76 .66Z", ROT) + L("M-.76 .6L-.52-.44L-.27 .74L0-.38L.27 .74L.54-.44L.76 .6", WEISS, .07)
  + F("M-.88-.7V-.46A.88 .25 0 0 0 .88-.46V-.7ZM-.88 .46V.68A.88 .25 0 0 0 .88 .68V.46A.88 .25 0 0 1-.88 .46Z", "#d9a52e") + F("M-.88-.7V-.46Q-.7-.3-.4-.24V-.5ZM-.88 .46V.68Q-.7 .84-.4 .9V.68Q-.7 .62-.88 .46Z", "#b3832a") + E(0, -.7, .88, .25, "#d9a52e") + E(0, -.71, .78, .2, "#f6efe0") + `</g>`;

// ---- Hüpfkästchen ---- Vier Hüpfer hin, im fünften dreht er sich in der Luft um, vier zurück. Jeder Hüpfer: landen, federn, kurz auf einem Bein balancieren,
// Schwung holen, flacher Bogen. Weg, Höhe und Beugung laufen getrennt; die Winkel des Standbeins sind zur Beugung gerechnet, so bleibt der Fuß liegen.
const HKW = 1.5, HK = (() => { const N = 10, AB = 54, T = .95, W = HKW / 1.2, V = -7.13; let weg = "";
  for (let i = 0; i < N; i++) { const q = i % 5 === 4, vor = i < 5, s = vor ? 1 : -1, a = vor ? Math.min(i, 4) : 9 - i, b = q ? a : a + s, z = (x, s) => `{transform:translate(${f(x * W)}px,0) scale(${s},1)}`;
    weg += `${i * N}%,${f((i + AB / 100) * N)}%${z(a, s)}` + (q ? `${f((i + .64) * N)}%${z(a, s)}${f((i + .88) * N)}%${z(a, -s)}` : "") + `${f((i + 1) * N - .01)}%${z(b, q ? -s : s)}`; }
  const G = 180 / Math.PI, knie = d => { let a = 0, h = 0; for (; a < 1; a += .002) { h = Math.asin(.95 * Math.sin(a) / 1.1); if (2.05 - .95 * Math.cos(a) - 1.1 * Math.cos(h) >= d) break; } return d ? [a * G, h * G] : [0, 0]; };
  const B = [[0, .05], [9, .3], [24, .06], [36, .09], [47, .28], [AB, 0], [94, 0], [100, .05]], kf = (n, l) => `@keyframes fu-huepfkaestchen-${n}{${l.map(([p, w]) => `${p}%{transform:${w}}`).join("")}}`, r = w => `rotate(${f(w)}deg)`;
  const teile = { k: B.map(([p, d]) => [p, `translate(0,${d}px)`]), o: B.map(([p, d]) => [p, r(-knie(d)[0])]), u: B.map(([p, d]) => [p, r(knie(d)[0] + knie(d)[1])]),
    f: [[0, r(0)], [50, r(0)], [60, r(20)], [80, r(14)], [95, r(-5)], [100, r(0)]], b: [[0, r(-2)], [12, r(9)], [30, r(-7)], [47, r(-13)], [60, r(12)], [80, r(6)], [100, r(-2)]],
    v: [[0, r(-12)], [12, r(9)], [30, r(-5)], [47, r(12)], [72, r(-20)], [100, r(-12)]], h: [[0, r(10)], [12, r(-9)], [30, r(3)], [47, r(-11)], [72, r(15)], [100, r(10)]], m: [[0, r(-14)], [16, r(12)], [34, r(-6)], [50, r(13)], [76, r(-17)], [100, r(-14)]],
    t: [[0, r(-44)], [10, r(4)], [20, r(0)], [50, r(0)], [66, r(8)], [84, r(-34)], [100, r(-44)]], s: [[0, "scale(1,1)"], [AB, "scale(1,1)"], [77, "scale(.66,1)"], [100, "scale(1,1)"]] };
  return `.fu-huepfkaestchen-weg{animation:fu-huepfkaestchen-weg ${f(N * T)}s linear ${V}s infinite}@keyframes fu-huepfkaestchen-weg{${weg}100%{transform:translate(0px,0) scale(1,1)}}
` + Object.keys(teile).map(k => `.fu-huepfkaestchen-${k}`).join() + `,.fu-huepfkaestchen-y{animation:fu-huepfkaestchen-k ${T}s ease-in-out ${V}s infinite}` + Object.entries(teile).map(([k, l]) => (k === "k" ? "" : `.fu-huepfkaestchen-${k}{animation-name:fu-huepfkaestchen-${k}}`) + kf(k, l)).join("")
    + `.fu-huepfkaestchen-y{animation-name:fu-huepfkaestchen-y}@keyframes fu-huepfkaestchen-y{0%,100%{transform:translate(0,0)}${AB}%{transform:translate(0,0);animation-timing-function:cubic-bezier(.33,.67,.67,1)}77%{transform:translate(0,-.56px);animation-timing-function:cubic-bezier(.33,0,.67,.33)}}`; })();
// Kästchen i in die Schräge gelegt: u quer, v von hinten nach vorn (je 0 … 1)
const hkp = (i, u, v) => `${f(-4.15 + i * HKW + .18 * (1 - v) + u * HKW)} ${f(-.32 + .46 * v)}`, hkz = (i, d) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, u, v) => hkp(i, .36 + .28 * u, .2 + .6 * v));

// ---- Kreidebild ---- Kniet am Boden und malt: der Oberkörper ist um die Hüfte gekippt; kn() rechnet einen Punkt der Szene in dessen Maße um
const KN = { x: -.72, y: -1.02, w: 56 }, kn = (x, y) => { const a = -KN.w * Math.PI / 180, p = x - KN.x, q = y - KN.y; return [f(p * Math.cos(a) - q * Math.sin(a)), f(p * Math.sin(a) + q * Math.cos(a) - 2.05)]; };
const kniet = (o, hose, schuh) => F("M-1.9-.5C-1.9-.2-1.75 0-1.5 0H-1.2L-1.24-.42Z", schuh) + F("M-1.4-.42C-.8-.5-.2-.5 .2-.5Q.56-.46 .54-.2Q.5 0 .2 0H-1.4Z", sch(hose, .2)) + F("M-1.16-1.5C-.8-1.72-.3-1.5-.1-1.16L.56-.34Q.6-.04 .3-.02Q0 0-.3-.2L-1.1-.56Q-1.4-1.1-1.16-1.5Z", hose) + F("M-1.3-.9Q-1.1-.6-.8-.56Q-.2-.42 .5-.1Q.4 0 .3-.02Q0 0-.3-.2L-1.1-.56Q-1.24-.76-1.3-.9Z", sch(hose, .2))
  + `<g transform="translate(${KN.x} ${KN.y}) rotate(${KN.w}) translate(0 2.05)">${figur({ hose, schatten: false, beine: "", ...o })}</g>`;
// Bild und Platten liegen flach am Boden: x = Breite an der Vorderkante, y von 0 (vorn) bis -5 (hinten, um den Anteil c schmaler); alles läuft auf einen Fluchtpunkt zu.
// Auf dem Bildschirm ist das Ganze nur 1,34 tief (hoch). Der Dom ist wie bei echter Straßenmalerei in die Länge gezogen, damit er von vorn stimmt.
const KB = { y: .15, tief: 5, hoch: 1.34, c: .27 }, kbp = (x, y) => [x * (1 + KB.c * y / KB.tief), KB.y + KB.hoch * y / KB.tief];
// Plattenreihen in gleichen Abständen, in der Flucht nach hinten immer enger; kfugen(a, b) = die Fugen zwischen x = a und b
const KREIH = Array.from({ length: 7 }, (_, j) => { const k = KB.c / (1 - KB.c); return f(-KB.tief * (1 - 1 / (1 + k * j / 6)) / KB.c); });
const kfugen = (a, b) => KREIH.slice(1, 6).map(y => `M${a} ${y}H${b}`).join("") + KREIH.slice(0, 6).map((y, j) => Array.from({ length: 9 }, (_, i) => f(-9.3 + i * 1.85 + j % 2 * .92)).filter(x => x > a && x < b).map(x => `M${x} ${y}V${KREIH[j + 1]}`).join("")).join("");
const flach = s => s.replace(/ d="([^"]+)"/g, (_, d) => { let px = 0, py = 0, r = ""; for (const [, b, z] of d.matchAll(/([MLHVQCZ])([^MLHVQCZ]*)/g)) { const n = (z.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number); if (b === "Z") { r += "Z"; continue; }
    const q = b === "H" ? n.map(x => [x, py]) : b === "V" ? n.map(y => [px, y]) : Array.from({ length: n.length / 2 }, (_, i) => [n[2 * i], n[2 * i + 1]]); [px, py] = q[q.length - 1]; r += (b === "H" || b === "V" ? "L" : b) + q.map(p => kbp(...p).map(f).join(" ")).join(" "); } return ` d="${r}"`; });
// Der Mainzer Dom in Kreide, Blick von Süden: links die Westgruppe mit dem großen Vierungsturm, rechts die Ostgruppe (wird gerade ausgemalt). Grundlinie y = -.5, x -1,1 … 3,9
const KREIDEDOM = (() => { const R = "#f8dccb", RS = "#d38f7e", DA = "#3f5686", DH = "#8ba3cf", FE = "#7a3b44", U = -.5;
  const turm = (x, b, y, u = U) => `M${f(x - b)} ${u}V${y}H${f(x + b)}V${u}Z`, seite = (x, b, y, u = U) => `M${f(x + b * .3)} ${u}V${y}H${f(x + b)}V${u}Z`, spitz = (x, b, y, h) => `M${f(x - b)} ${y}L${x} ${f(y - h)}L${f(x + b)} ${y}Z`, hell = (x, b, y, h) => `M${f(x - b)} ${y}L${x} ${f(y - h)}L${f(x - b * .25)} ${y}Z`;
  const fenster = l => L(l.map(([x, o, u]) => `M${x} ${o}V${u}`).join(""), FE, .08);
  const west = F(turm(-.82, .17, -2.9) + turm(.82, .17, -2.9) + turm(0, .46, -3.2) + turm(0, 1.1, -1.7) + turm(1.72, .66, -1.45), R) + F(seite(-.82, .17, -2.9) + seite(.82, .17, -2.9) + seite(0, .46, -3.2) + turm(.96, .14, -1.7) + turm(1.72, .66, -.8), RS)
    + F(spitz(-.82, .26, -2.9, 1.15) + spitz(.82, .26, -2.9, 1.15) + "M-.58 -3.2C-.5 -3.68 -.28 -3.72 -.2 -4.02H.2C.28 -3.72 .5 -3.68 .58 -3.2Z" + spitz(0, .28, -4.02, .95) + "M-1.24 -1.7L-1 -2.35H1L1.24 -1.7ZM1.1 -1.45L1.2 -2.2H2.4V-1.45Z", DA)
    + F(hell(-.82, .26, -2.9, 1.15) + hell(.82, .26, -2.9, 1.15) + hell(0, .28, -4.02, .95) + "M-.58 -3.2C-.5 -3.68 -.28 -3.72 -.2 -4.02H-.06C-.08 -3.7 -.22 -3.62 -.24 -3.2ZM-1.24 -1.7L-1 -2.35H-.66L-.8 -1.7Z", DH)
    + fenster([[-.26, -2.9, -2.65], [0, -2.9, -2.65], [.26, -2.9, -2.65], [-.78, -1.3, -1], [-.4, -1.3, -1], [0, -1.3, -1], [.4, -1.3, -1], [1.35, -1.15, -1.1], [1.72, -1.15, -1.1], [2.09, -1.15, -1.1]]);
  const ost = F(turm(2.43, .14, -2.3) + turm(3.67, .14, -2.3) + turm(3.05, .36, -2.5) + turm(3.05, .8, -1.65), R) + F(seite(2.43, .14, -2.3) + seite(3.67, .14, -2.3) + seite(3.05, .36, -2.5) + turm(3.74, .11, -1.65), RS)
    + F(spitz(2.43, .22, -2.3, .9) + spitz(3.67, .22, -2.3, .9) + "M2.6 -2.5C2.66 -2.95 2.84 -3.2 3.05 -3.85C3.26 -3.2 3.44 -2.95 3.5 -2.5ZM2.13 -1.65L2.32 -2.15H3.78L3.97 -1.65Z", DA) + F(hell(2.43, .22, -2.3, .9) + hell(3.67, .22, -2.3, .9) + "M2.6 -2.5C2.66 -2.95 2.84 -3.2 3.05 -3.85Q2.9 -3 2.9 -2.5Z", DH)
    + fenster([[2.86, -2.25, -2.2], [3.05, -2.25, -2.2], [3.24, -2.25, -2.2], [2.55, -1.25, -1], [2.88, -1.25, -1], [3.21, -1.25, -1], [3.52, -1.25, -1]]);
  // Vorzeichnung der Ostgruppe
  const riss = L("M2.25 -.5V-1.65H3.85V-.5M2.29 -1.65V-2.3L2.43 -3.15L2.57 -2.3V-1.65M3.53 -1.65V-2.3L3.67 -3.15L3.81 -2.3V-1.65M2.69 -1.65V-2.5C2.7 -2.95 2.84 -3.2 3.05 -3.85C3.26 -3.2 3.4 -2.95 3.41 -2.5V-1.65M2.69 -2.5H3.41", "#fffdf6", .06);
  return west + riss + `<g class="fu-kreidebild-ost">${ost}</g>`; })();

// ---- Lastenrad ---- Kiste vorn, Rahmen nach unten gekröpft; Sattel, Lenker und Tretlager passen zu radler()
const KIND = (x, y, { haut, haar, mantel, helm, schlaeft }, g = .74) => am(x, y, g, F("M-1 1.9C-1 1.1-.8 .8-.4 .7L-.26 .2H.2V.74C.66 .8 .82 1.2 .84 1.9Z", sch(haut)) + F("M-1 1.9C-1 1.1-.8 .8-.4 .7Q-.1 1 .2 .74C.66 .8 .82 1.2 .84 1.9Z", mantel) + F("M-1 1.9C-1 1.1-.8 .8-.4 .7C-.6 1-.5 1.5-.5 1.9Z", sch(mantel))
    + F("M-.5-.3H.52C.56 0 .6 .04 .7 .12Q.76 .22 .62 .25C.66 .5 .5 .64 .34 .62C.1 .6-.1 .46-.2 .26Z", haut) + F("M-.64-.3H.24Q.1-.1 .06 .12L-.12-.06Q-.3 0-.24 .2Q-.26 .36-.4 .42Q-.66 .2-.64-.3Z", haar) + E(-.1, .08, .1, .13, sch(haut)) + E(.34, .22, .13, .09, "#e2452f", `opacity=".16"`) + L("M-.26-.3L.04 .32L.3 .62", "#4a4540", .05)
    + (schlaeft ? L("M.3-.02Q.4 .06 .5-.02", TINTE, .06) + E(.52, .42, .06, .07, "#8a3a3a") : F(kreis(.4, -.03, .065, .09), TINTE) + L("M.44 .4Q.56 .44 .62 .34", "#a5624e", .05))
    + F("M-.8-.16C-.9-.7-.5-1.02 .02-1.02C.48-1.02 .78-.74 .8-.32Q.2-.42-.5-.06Q-.72 0-.8-.16Z", helm) + F("M-.8-.16C-.9-.7-.5-1.02 .02-1.02C-.4-.86-.6-.56-.42-.1L-.5-.06Q-.72 0-.8-.16Z", sch(helm)) + F("M-.3-.44Q-.3-.76 .04-.86L-.1-.5ZM.12-.54Q.14-.76 .36-.82L.36-.56Z", sch(helm, .45)));
const lastenrad = (() => { const HOLZ = "#cda06a", HS = sch(HOLZ), M = "#3f6f86", MS = sch(M, .22);
  return rad(-1.45, -1, .95, { d: .7 }) + rad(4.75, -.68, .66, { d: .49 }) + L("M-2.55-.95C-2.55-1.64-2.07-2.13-1.45-2.13C-1.1-2.13-.77-1.98-.55-1.68M3.98-.95C4.06-1.44 4.4-1.6 4.8-1.58C5.2-1.56 5.5-1.3 5.6-.98", MS, .13) + F("M-2.66-1.5L-2.5-1.58L-2.44-1.3L-2.62-1.24Z", "#d6243a")
    + L("M-1.45-1.1L.05-1.27M-1.45-.9L.05-.83", "#6b645a", .05) + L("M.05-1.05L-1.45-1L-.42-2.3M1.3-.7L1.5-.16M1.5-.14H1.24", MS, .11)
    // langer, tiefer Holm zur vorderen Gabel
    + L("M.05-1.05L-.44-2.42M-.37-2.2C.2-2.1 .7-1.7 1.14-1.1M.05-1.05Q.5-.64 1.3-.62H3.6Q4-.66 4.16-1.1L4.3-1.9", M, .19) + L("M4.34-2.06L4.24-1.7C4.34-1.3 4.5-1 4.75-.68", M, .14) + L("M1.14-1.1L.98-2.56", M, .17) + L("M1.2-.9L1.5-.46H4.2L4.7-.66", "#8d867b", .06)
    + L("M-.44-2.4L-.47-2.56M.98-2.55L.9-2.86C1.1-2.92 1.35-2.86 1.6-2.96", "#a9a59d", .1) + F("M-.92-2.66C-.8-2.72-.6-2.66-.36-2.68C-.2-2.69-.06-2.68 .02-2.62C-.1-2.55-.3-2.54-.5-2.48C-.7-2.42-.94-2.48-.92-2.66Z", TINTE) + L("M1.14-2.99L1.56-2.98", TINTE, .15)
    // hintere Kistenwand, Kinder: eins schläft, eins hält das Windrad
    + F("M1.62-2.5H4.2L4.1-2.2H1.7Z", sch(HOLZ, .42))
    + `<g transform="rotate(-20 2.2 -2.3)">` + KIND(2.24, -3.3, { haut: HAUT[1], haar: "#3a2a20", mantel: "#d9a441", helm: "#7fb0a0", schlaeft: 1 }) + `</g>`
    + KIND(3.4, -3.42, { haut: HAUT[0], haar: "#a8622e", mantel: "#5f93b8", helm: "#d8485a" }) + L("M4.34-2.9L4.5-4", "#b98a55", .08) + armbild({ von: [3.62, -2.68], bis: [4.34, -2.94], mantel: "#5f93b8", haut: HAUT[0], lang: .56 })
    + dreh("fu-dreh", 4.5, -4.04, [ROT, GELB, BLAU, WEISS].map((c, i) => `<g transform="rotate(${i * 90} 4.5 -4.04)">` + F("M4.5-4.04V-4.84Q4.94-4.74 5.02-4.4Z", c) + F("M4.5-4.04L5.02-4.4Q4.84-4.18 4.5-4.04Z", sch(c, .2)) + `</g>`).join("") + F(kreis(4.5, -4.04, .1), "#8a5f38"), "--d:1.5s")
    // Kiste aus Holz
    + F("M1.52-2.5H4.28L4-.78H1.78Z", HOLZ) + F("M1.52-2.5H2L2.16-.78H1.78ZM1.72-1.1H4.05L4-.78H1.78Z", HS) + L("M1.6-1.94H4.18M1.68-1.4H4.1", sch(HOLZ, .28), .05) + L("M1.5-2.5H4.3", li(HOLZ, .5), .15) + F(kreis(2.98, -1.67, .34), WEISS) + F("M2.72-1.56A.26 .26 0 0 1 3.24-1.56Z", ROT) + F("M4.3-2.1L4.56-2.16Q4.64-2.02 4.56-1.88L4.3-1.92Z", "#fff0b8")
    + F(kreis(-1.45, -1, .14) + kreis(4.75, -.68, .11), TINTE) + kurbelwerk; })();

// ---- Blumen ----
const BL = (x, y, r, n = 5) => reihe(n, i => { const a = i * 2 * Math.PI / n - 1.57; return kreis(x + Math.cos(a) * r * .58, y + Math.sin(a) * r * .58, r * .47); });
// Viele Blüten sparsam: jedes Blütenblatt ist ein Punkt mit runden Enden
const PKT = (x, y) => `M${f(x)} ${f(y)}h0`, BP = (x, y, r, n = 5) => reihe(n, i => { const a = i * 2 * Math.PI / n - 1.57; return PKT(x + Math.cos(a) * r * .58, y + Math.sin(a) * r * .58); });
// Eimer mit Strauß: Standpunkt (x, y), art bestimmt Blüte und Farbe
const eimer = (x, y, art, farbe, g = 1) => { const p = { rund: [[-.42, -1.42], [0, -1.72], [.42, -1.4], [-.2, -1.16], [.24, -1.1]], tulpe: [[-.44, -1.5], [-.1, -1.8], [.26, -1.74], [.5, -1.36], [.04, -1.36]], sonne: [[-.36, -1.72], [.38, -1.6], [.04, -2.3]], rispe: [[-.46, -1.5], [-.2, -1.86], [.08, -2], [.34, -1.8], [.54, -1.42]] }[art], S = sch(farbe, .17);
  const bl = { rund: () => L(p.map(([a, b]) => BP(a, b, .31)).join(""), farbe, .3) + L(p.map(q => PKT(...q)).join(""), farbe === WEISS ? "#e0b043" : li(farbe, .6), .18), sonne: () => L(p.map(([a, b]) => BP(a, b, .5, 9)).join(""), farbe, .24) + L(p.map(q => PKT(...q)).join(""), farbe, .6) + L(p.map(q => PKT(...q)).join(""), "#6b4a30", .36),
    tulpe: () => F(p.map(([a, b]) => `M${f(a - .17)} ${f(b - .24)}q.1 .1 .17-.04q.08 .14 .17 .04q.09 .4-.17 .42q-.26-.02-.17-.42Z`).join(""), farbe) + F(p.map(([a, b]) => `M${f(a - .17)} ${f(b - .24)}q.1 .24 .17 .42q-.26-.02-.17-.42Z`).join(""), S),
    rispe: () => L(p.map(([a, b]) => PKT(a, b - .22) + PKT(a * .97, b - .04) + PKT(a * .92, b + .14) + PKT(a * .86, b + .3)).join(""), farbe, .22) + L(p.map(([a, b]) => PKT(a * .97 - .05, b + .02) + PKT(a * .9 - .05, b + .22)).join(""), S, .1) }[art]();
  return am(x, y, g, L(p.map(([a, b]) => `M${f(a * .3)}-.6L${a} ${b}`).join(""), "#6f9a5c", .08) + `<use href="#fu-blu-laub"/>` + bl + `<use href="#fu-blu-topf"/>`); };

// Kürzer schreiben: keine führenden Nullen, kein Abstand vor dem Minus, runde Strichenden einmal für das ganze Stück
const knapp = s => `<g stroke-linecap="round" stroke-linejoin="round">${s.replaceAll(' stroke-linecap="round" stroke-linejoin="round"', "").replace(/stroke-width="0\./g, 'stroke-width=".').replace(/ d="([^"]+)"/g, (_, d) => ` d="${d.replace(/(^|[^\d.])0\.(?=\d)/g, "$1.").replace(/(^|[^\d.])0\.(?=\d)/g, "$1.").replace(/ -/g, "-").replace(/([A-Za-z]) /g, "$1").replace(/(\.\d+) (?=\.)/g, "$1")}"`)}</g>`;

// ---- Nordic Walking ---- Die Stöcke setzen in Schrittstellung auf, bleiben mit der Spitze am Boden stehen, bis der Arm hinten ist, und schwingen dann knapp
// über dem Pflaster vor. Winkel von Arm und Stock je Zwölftel des Doppelschritts gerechnet: p = 0 Arm hinten, .5 vorn. Der ferne Arm läuft einen Schritt versetzt.
const NWK = (() => { const S = [.22, -3.7], b = [.56, 1.2], P = 3.2, G = 180 / Math.PI, hinten = 58, vorn = -25, n = 12;
  const lage = p => { const t = (hinten + vorn) / 2 + (hinten - vorn) / 2 * Math.cos(2 * Math.PI * p), a = t / G, hub = -.13 * Math.sin(2 * Math.PI * p) ** 2, hx = b[0] * Math.cos(a) - b[1] * Math.sin(a), hy = S[1] + hub + b[0] * Math.sin(a) + b[1] * Math.cos(a), yt = p > 0 && p < .5 ? -.34 * Math.sin(2 * Math.PI * p) : .02;
    return { t, w: Math.atan2(yt - hy, -Math.sqrt(P * P - (yt - hy) ** 2)) * G }; };
  const h0 = [S[0] + b[0], S[1] + b[1]], w0 = Math.atan2(-h0[1], -Math.sqrt(P * P - h0[1] ** 2)) * G, kf = (name, w) => `@keyframes ${name}{${Array.from({ length: n + 1 }, (_, i) => `${f(i / n * 100)}%{transform:rotate(${f(w(lage(i / n)))}deg)}`).join("")}}`;
  // Stock in Ruhelage: Griff an der Hand, Spitze hinten am Boden
  const u = [Math.cos(w0 / G), Math.sin(w0 / G)], pt = (l, q = 0) => `${f(h0[0] + u[0] * l - u[1] * q)} ${f(h0[1] + u[1] * l + u[0] * q)}`;
  const stock = (farbe, hell) => L(`M${pt(-.1)}L${pt(P - .1)}`, farbe, .11) + L(`M${pt(.5)}L${pt(1.1)}`, hell, .11) + L(`M${pt(-.28)}L${pt(.24)}`, TINTE, .2) + L(`M${pt(P - .16)}L${pt(P)}`, TINTE, .19);
  // Faust um den Griff
  const faust = (haut, c) => F(`M${pt(-.16, -.14)}Q${pt(-.2, .13)} ${pt(-.04, .2)}Q${pt(.16, .22)} ${pt(.2, .08)}Q${pt(.24, -.1)} ${pt(.14, -.17)}Q${pt(0, -.22)} ${pt(-.16, -.14)}Z`, haut) + L(`M${pt(-.02, .16)}L${pt(-.02, -.02)}M${pt(.1, .15)}L${pt(.1, -.02)}`, c, .04);
  return { S, H: h0, stock, faust, css: `.fu-nordic-walking-a,.fu-nordic-walking-s{animation:fu-nordic-walking-a calc(var(--takt,.5s) * 2) linear infinite}.fu-nordic-walking-s{animation-name:fu-nordic-walking-s}.fu-nordic-walking-f .fu-nordic-walking-a,.fu-nordic-walking-f .fu-nordic-walking-s{animation-delay:calc(var(--takt,.5s) * -1)}` + kf("fu-nordic-walking-a", q => q.t) + kf("fu-nordic-walking-s", q => q.w - w0 - q.t) }; })();
// Figur ohne ihre eigenen Arme (die zeichnet das Stück selbst, mit passenden Schultern)
const ohneArme = o => figur({ ...o, klV: "fu-ohne", klH: "fu-ohne", armV: [.6, -2.2], armH: [-.5, -2.2] }).replace(/<g class="fu-ohne"[^>]*>.*?<\/g>/g, "");
// Arm ohne die offene Hand (die ersten n Pfade), wenn eine Faust darüberkommt
const ohneHand = (s, n) => s.replace(new RegExp(`^(<path[^>]*>){${n}}`), "");

// ---- Pantomime ---- Die Hände liegen flach an der unsichtbaren Scheibe (Handgelenk bei x = PAN_X), eine löst sich, setzt um, die andere folgt.
// Oberarm, Unterarm und Hand drehen sich getrennt; die Winkel sind zu den Stellen an der Scheibe gerechnet.
const PAN_X = 1.8, PAN = (() => { const A = .9, G = 180 / Math.PI, ab = (a, b) => b.map((x, i) => x - a[i]);
  const winkel = ([sx, sy], [x, y]) => { const dx = x - sx, dy = y - sy, d = Math.min(Math.hypot(dx, dy), 2 * A - .001), p = Math.atan2(dy, dx) + Math.acos(d / 2 / A), ex = sx + A * Math.cos(p), ey = sy + A * Math.sin(p); return [p * G, Math.atan2(y - ey, x - ex) * G, ex, ey]; };
  // Umsetzen von y1 nach y2 zwischen den Zeitpunkten a und b (in %): abheben, Bogen, auflegen
  const um = (y1, y2, a, b) => [[0, 0], [.2, .24], [.5, .34], [.8, .2], [1, 0]].map(([t, x]) => [f(a + (b - a) * t), [PAN_X - x, y1 + (y2 - y1) * (3 * t * t - 2 * t * t * t)]]);
  const arm = (kl, S, folge, mantel, haut, fern) => { const w0 = winkel(S, folge[0][1]), [, , ex, ey] = w0, [hx, hy] = folge[0][1], M = imSchatten(mantel, fern ? .25 : 0), kf = [["a", w => w[0] - w0[0]], ["b", w => w[1] - w0[1] - (w[0] - w0[0])], ["c", w => w0[1] - w[1]]];
    // Ärmel: Röhre von a nach b, beim nahen Arm mit Schatten auf der Unterseite
    const roh = (a, b, r) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = b[0] < a[0] ? -1 : 1, n = [-(b[1] - a[1]) / l * k, (b[0] - a[0]) / l * k], p = (q, w) => `${f(q[0] + n[0] * w)} ${f(q[1] + n[1] * w)}`; return L(`M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}`, fern ? M : li(mantel, .1), r) + (fern ? "" : F(`M${p(a, .03)}L${p(b, .03)}V${f(b[1] + n[1] * .1)}L${p(b, r / 2)}L${p(a, r / 2)}Z`, sch(mantel))); }, H = fern ? sch(haut, .07) : haut;
    const hand = am(hx, hy, 1, F("M-.14 .12C-.22-.04-.2-.18-.16-.3L-.18-.52Q-.14-.6-.07-.54L-.05-.38L-.07-.62Q-.02-.72 .04-.63L.05-.39L.07-.58Q.13-.66 .16-.57L.15-.28C.17-.14 .15 0 .11 .12Z", H) + F("M-.14-.02L-.33-.2Q-.37-.32-.27-.32L-.12-.2Z", H) + L("M-.06-.36V-.28M.05-.37V-.28M-.15-.16Q-.1-.1-.1 0", sch(haut, .3), .035));
    return { css: kf.map(([k, w]) => `.fu-pantomime-${kl}${k}{animation:fu-pantomime-${kl}${k} 7s linear infinite}@keyframes fu-pantomime-${kl}${k}{${folge.map(([p, q]) => `${p}%{transform:rotate(${f(w(winkel(S, q)))}deg)}`).join("")}}`).join(""),
      bild: dreh(`fu-pantomime-${kl}a`, ...S, dreh(`fu-pantomime-${kl}b`, ex, ey, dreh(`fu-pantomime-${kl}c`, hx, hy, hand) + roh([ex, ey], [hx - (hx - ex) * .1, hy - (hy - ey) * .1], .34)) + roh(S, [ex, ey], .44)) }; };
  const nah = arm("n", [.5, -3.66], [[0, [PAN_X, -4.5]], ...um(-4.5, -3.5, 8, 22), ...um(-3.5, -4.5, 50, 64), [100, [PAN_X, -4.5]]], "#4a5068", "#fbf7f0");
  const fern = arm("f", [.3, -3.62], [[0, [PAN_X, -4.1]], ...um(-4.1, -3, 28, 42), ...um(-3, -4.1, 78, 92), [100, [PAN_X, -4.1]]], "#4a5068", "#fbf7f0", true);
  return { nah, fern }; })();

export default [
  // Mainzer Schwellkopp: Träger unter einem riesigen Kopf aus Pappmaché. Im Mund sieht man ihn herausschauen.
  { n: "schwellkopp", ort: "ufer", platz: "ufer-weg", zeit: "w", stufe: 3, spiegeln: true,
    bild: hinher(am(0, 0, 1.2, figur({ mantel: BLAU, hose: ROT, kopf: "glatze", haut: WEISS, armV: [1.34, -2.7], armH: [-1.3, -2.75], schwung: true, gehen: true, schuh: "#4a3a30",
        vorn: F(kreis(.3, -3.3, .1) + kreis(.3, -2.8, .1) + kreis(.3, -2.3, .1), GELB) }), "fu-geht", "--fg:1.2;--takt:.6s")
      + dreh("fu-pendel", 0, -4.9, am(-.1, -4.75, 1, KRAUSE) + am(-.1, -7.66, .88, SCHWELL), "--w:2.4deg;--d:.6s"), { von: 520, bis: 574, d: 60, y: FUSS }),
    css: `.fu-skp-aug{transform-box:fill-box;transform-origin:50% 50%;animation:fu-skp-aug 4.6s linear infinite}@keyframes fu-skp-aug{0%,46%,50%,88%,92%,100%{transform:translate(0,0) scale(1,1)}48%,90%{transform:translate(0,0) scale(1,.1)}}` },
  // Gardist mit Trommel: weiße Hose, blauer Rock mit roten Aufschlägen, Dreispitz – und ein Ranzen, wie es sich für die Ranzengarde gehört
  { n: "gardist", ort: "ufer", platz: "ufer-weg", zeit: "w", stufe: 2, spiegeln: true,
    bild: hinher(geht(0, { mantel: BLAU, hose: WEISS, kopf: "kurz", haar: "#ddd8d2", haut: HAUT[4], schuh: "#2f2c30", armV: [1.42, -2.72], klV: "fu-gard-a", armH: [1.82, -2.72], klH: "fu-gard-b",
        hinten: F("M-.5-4.4C-.9-4.3-1-3.9-.86-3.3Q-.7-3.5-.6-3.9Z", "#c9c3bd"),
        // Schöße mit rotem Umschlag, Bauch in weißer Weste, Kreuzriemen, Patronentasche mit Fleischworscht
        vorn: F("M-.68-2.5C-.9-1.9-1.1-1.3-1.06-.86L-.3-.94C-.16-1.4 0-1.7 .1-2.1Z", BLAU) + F("M-1.06-.86L-.3-.94Q-.24-1.2-.14-1.4Q-.6-1.5-.72-2Q-1-1.4-1.06-.86Z", ROT) + F("M.3-4C.94-3.8 1.44-3.2 1.38-2.6C1.3-2.04 .9-1.84 .3-1.82L.06-2.9Z", WEISS) + F("M1.39-2.8C1.36-2.1 .9-1.84 .3-1.82L.2-2.24Q1.04-2.1 1.39-2.8Z", "#d8d2d0") + F("M.24-4L.56-3.86C.5-3.1 .54-2.5 .42-1.86L0-1.88C.2-2.6 .1-3.4 .24-4Z", ROT) + F(kreis(.34, -3.3, .06) + kreis(.36, -2.9, .06) + kreis(.34, -2.5, .06), GELB)
          + L("M-.5-3.94Q.3-3.2 1.06-2.5", WEISS, .19) + L("M.2-3.9Q-.3-3-.74-2.3", WEISS, .19) + L("M-1.1-2.02C-1.36-2.3-1.2-2.6-.9-2.5C-.7-2.4-.7-2.1-.86-2", "#c4604c", .2) + F("M-1.16-2.06H-.42L-.5-1.34H-1.1Z", "#3a3436") + F("M-1.16-2.06H-.42L-.45-1.76Q-.8-1.6-1.14-1.76Z", "#57494a") + F(kreis(-.79, -1.68, .07), GELB) + F("M-.34-4.06Q0-3.7 .34-4.02L.3-3.72Q0-3.5-.34-3.76Z", ROT) + TROMMEL,
        inHand: L("M1.2-2.8L1.98-2.44", "#8a5f38", .11) + F(kreis(2, -2.43, .1), "#c99f6c") + F("M.9-2.94L1.16-3.06L1.3-2.64L1.04-2.52Z", ROT), inHandH: L("M1.66-2.8L2.3-2.3", "#8a5f38", .11) + F(kreis(2.32, -2.28, .1), "#c99f6c") }).replace(/<\/g><\/g>$/, t => DREISPITZ + t), { von: 706, bis: 754, d: 40, y: FUSS }),
    css: `.fu-gard-a,.fu-gard-b{animation:fu-gard 2s ease-in-out infinite}.fu-gard-b{animation-name:fu-gard2}@keyframes fu-gard{0%,25%,50%,75%,87.5%,100%{transform:rotate(3deg)}12.5%,37.5%,62.5%,81%,94%{transform:rotate(-15deg)}}@keyframes fu-gard2{0%,25%,50%,75%,100%{transform:rotate(-15deg)}12.5%,37.5%,62.5%,87.5%{transform:rotate(2deg)}}` },
  // Zwei mit Walking-Stöcken: Sie geht wie im Lehrbuch, er trägt seine Stöcke spazieren und isst eine Brezel
  { n: "nordic-walking", ort: "ufer", platz: "ufer-weg", spiegeln: true,
    bild: hinher(am(-3, 0, 1.3, L("M1.02-3.02L-1.95-4.98M.98-2.86L-2-4.52", "#66646b", .11) + L("M1.02-3.02L.66-3.26M.98-2.86L.6-3.08", TINTE, .2) + L("M-1.84-4.91L-1.95-4.98M-1.88-4.46L-2-4.52", TINTE, .19)
          + armbild({ von: [-.06, -3.66], bis: [.84, -2.98], mantel: "#5f8f86", fern: true })
          + ohneArme({ mantel: "#5f8f86", hose: "#4b4f5e", kopf: "kappe", hut: "#f0ece3", haar: "#a79d92", bart: "kurz", schuh: "#b9b1a6", gehen: true, vorn: F(rumpfband(-3.6, -3.32), "#e9e4d8") })
          + dreh("fu-nordic-walking-iss", .3, -3.7, brezel(1.04, -3.6, .62) + armbild({ von: [.3, -3.7], bis: [.92, -3.4], mantel: "#5f8f86" })), "fu-geht", "--fg:1.3;--tn:.4167")
      + am(2, 0, 1.3, `<g class="fu-nordic-walking-f">` + dreh("fu-nordic-walking-a", NWK.S[0] - .24, NWK.S[1], `<g transform="translate(-.24 0)">` + ohneHand(armbild({ von: NWK.S, bis: NWK.H, mantel: "#d8586a", haut: HAUT[4], fern: true }), 1) + dreh("fu-nordic-walking-s", ...NWK.H, NWK.stock("#66646b", "#8b898f") + NWK.faust(sch(HAUT[4], .14), sch(HAUT[4], .4))) + `</g>`) + `</g>`
          + ohneArme({ mantel: "#d8586a", hose: "#3b4152", kopf: "zopf", haar: "#b9b0a6", haut: HAUT[4], schuh: "#e9e4d8", gehen: true, vorn: F(rumpfband(-3.5, -3.2), "#f4ede2") + F("M-.66-2.52Q0-2.4 .64-2.5L.66-2.3Q0-2.2-.68-2.3Z", "#4a4540") })
          + dreh("fu-nordic-walking-a", ...NWK.S, ohneHand(armbild({ von: NWK.S, bis: NWK.H, mantel: "#d8586a", haut: HAUT[4] }), 2) + dreh("fu-nordic-walking-s", ...NWK.H, NWK.stock("#77757c", "#b9b6b6") + NWK.faust(HAUT[4], sch(HAUT[4], .34)))), "fu-geht", "--fg:1.3;--tn:.5556"), { von: 700, bis: 756, d: 26, y: FUSS }),
    css: NWK.css + `
.fu-nordic-walking-iss{animation:fu-nordic-walking-iss 5s ease-in-out infinite}@keyframes fu-nordic-walking-iss{0%,9%,92%,100%{transform:rotate(-34deg)}20%,80%{transform:rotate(0deg)}}` },
  // Yoga am Ufer, die Haltung heißt Baum – ein Spatz nimmt das wörtlich
  { n: "yoga", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "sb",
    bild: U(2.3, F("M-2.5-.2H2.3L2.5 0H-2.5Z", "#a58bbf") + F("M-2.5-.06H2.5V.06H-2.5Z", "#846c9e")
      + am(0, -.1, 1.3, dreh("fu-pendel", -.14, 0, (() => { const H = "#3f5568", T = "#5fa39a", K = HAUT[1], KS = sch(K, .16), HA = "#4f342a";
          const arm = s => glied([s * .46, -3.72], [s * .84, -4.74], [s * .07, -5.66], [.17, .14, .1], s < 0 ? KS : K) + F(s < 0 ? "M-.2-5.5Q-.24-5.86 0-6.2V-5.36Z" : "M.2-5.5Q.24-5.86 0-6.2V-5.36Z", s < 0 ? KS : K);
          return F("M-.52-2.16L-.3-.3Q-.42-.02-.5 0H.16Q.14-.2 .02-.34L.2-2.06Z", H) + F("M-.52-2.16L-.3-.3Q-.2-.26-.12-.26C-.2-1-.16-1.6-.24-2.1Z", sch(H, .2)) + F("M-.34-.32Q-.56-.06-.62 0H.2Q.2-.2 .04-.34Z", K)
            // angewinkeltes Bein: Oberschenkel zur Seite, Fuß am Standbein
            + F("M.1-2.3C.7-2.26 1.3-2 1.62-1.64Q1.76-1.4 1.5-1.26L.16-.98L.1-1.3L.98-1.54L.1-1.78Z", H) + F("M1.62-1.64Q1.76-1.4 1.5-1.26L.16-.98L.1-1.3L1.1-1.52Q1.4-1.56 1.62-1.64Z", sch(H, .2)) + F("M.2-1.34Q-.1-1.36-.3-1.12Q-.34-.96-.2-.92Q.06-.9 .24-1Z", K)
            + arm(-1) + arm(1) + F("M-.24-4L-.52-3.9Q-.66-3.6-.5-3.1C-.42-2.8-.56-2.4-.6-2.04Q0-1.8 .6-2.04C.56-2.4 .42-2.8 .5-3.1Q.66-3.6 .52-3.9L.24-4Q0-3.66-.24-4Z", T) + F("M-.24-4L-.52-3.9Q-.66-3.6-.5-3.1C-.42-2.8-.56-2.4-.6-2.04Q-.4-1.94-.2-1.9C-.3-2.5-.1-3.1-.32-3.9Z", sch(T)) + F("M-.57-2.3Q0-2.1 .57-2.3L.6-2.04Q0-1.8-.6-2.04Z", sch(T, .3))
            + F(kreis(.46, -5.26, .3, .28), sch(HA, .2)) + am(0, -4.66, 1, gesicht(K, { zu: true }) + F("M-.62 .0C-.72-.6-.36-.86 0-.86C.36-.86 .72-.6 .62 0C.56-.3 .44-.46 .1-.56C-.2-.42-.5-.36-.62 0Z", HA) + F("M-.64-.3Q0-.62 .64-.3L.65-.44Q0-.78-.65-.44Z", "#d8586a"))
            + `<g class="fu-yog-spatz">` + am(.02, -6.08, .62, dreh("fu-yog-dreh", .1, 0, vogel({ farbe: "#8a6a4c", bauch: "#e4d8c8", schnabel: "#5a5048" }))) + `</g>`; })(), "--w:1deg;--d:3.1s"))
      + F("M3.5-1.12V-.1Q3.5 0 3.62 0H4.1Q4.22 0 4.22-.1V-1.12Q4.2-1.3 4.02-1.36H3.7Q3.52-1.3 3.5-1.12Z", "#8fb9cc") + F("M3.5-1.12V-.1Q3.5 0 3.62 0H3.72V-1.36Q3.52-1.3 3.5-1.12Z", "#6f9ab0") + F("M3.66-1.66H4.06V-1.34H3.66Z", "#efe9dd")),
    css: `.fu-yog-spatz{animation:fu-yog-sp 13s ease-in-out infinite}@keyframes fu-yog-sp{0%,4%{transform:translate(3.2px,-3px);opacity:0}7%{opacity:1}11%{transform:translate(0,-.5px)}12.5%,86%{transform:translate(0,0);opacity:1}92%{opacity:1}97%,100%{transform:translate(-3.4px,-3px);opacity:0}}
.fu-yog-dreh{animation:fu-yog-dr 13s linear infinite}@keyframes fu-yog-dr{0%,26%{transform:scale(-1,1)}26.4%,52%{transform:scale(1,1)}52.4%,70%{transform:scale(-1,1)}70.4%,100%{transform:scale(-1,1)}}` },
  // Seilspringen; die Ente macht mit
  { n: "seilspringen", ort: "ufer", platz: "ufer-*", zeit: "fsh", wetter: "sb",
    bild: amUfer(`<g class="fu-seilspringen-sch">` + schatten(1.3) + `</g>` + (() => { const K = HAUT[4], KS = sch(K, .15), HA = "#8a5230", T = "#f0c04c", J = "#5b86a8";
        // Das Seil und sein Nachziehen: dieselbe Bahn, zweimal kurz verspätet, breiter und blasser – so bleibt es auch in den schnellen Lagen zu sehen
        const seil = (kl, c) => [[.075, .46, .2], [.038, .32, .36], [0, .17, 1]].map(([v, w, o]) => `<g class="fu-seilspringen-${kl}"${v ? ` style="--v:${v}s"` : ""}><g transform="translate(0 -2.5)"><g class="fu-seilspringen-um"${v ? ` style="--v:${v}s"` : ""}>` + L(kl === "v" ? "M-1.36 0C-2.16-5.76 2.16-5.76 1.36 0" : "M-1.36 0C-1.9-5.6 1.9-5.6 1.36 0", c, w, o < 1 ? `opacity="${o}"` : "") + `</g></g></g>`).join("");
        const zopf = s => dreh("fu-seilspringen-z" + (s < 0 ? "l" : "r"), s * .5, -4.7, F(`M${s * .46}-4.96C${s * 1}-4.96 ${s * 1.1}-4.4 ${s * .98}-3.86Q${s * .86}-3.56 ${s * .7}-3.7C${s * .84}-4.1 ${s * .74}-4.5 ${s * .46}-4.6Z`, s < 0 ? sch(HA) : HA) + F(`M${s * .68}-3.96L${s * 1.02}-3.84L${s * .98}-3.7L${s * .66}-3.8Z`, "#d8485a"));
        const bein = s => F(`M${s * .06}-1.9L${s * .5}-1.86C${s * .56}-1.4 ${s * .46}-.9 ${s * .36}-.34H${s * .12}C${s * .1}-.9 ${s * .02}-1.4 ${s * .06}-1.9Z`, s < 0 ? KS : K) + F(`M${s * .1}-.7L${s * .42}-.68L${s * .36}-.3H${s * .12}Z`, "#f4ede2") + F(`M${s * .1}-.36H${s * .38}Q${s * .46}-.1 ${s * .44} 0H${s * .1}Q${s * .04}-.2 ${s * .1}-.36Z`, s < 0 ? sch("#d8485a") : "#d8485a");
        const arm = s => glied([s * .52, -3.62], [s * .8, -2.86], [s * 1.28, -2.5], [.19, .15, .1], s < 0 ? KS : K) + F(`M${s * .34}-3.94Q${s * .66}-3.9 ${s * .8}-3.3L${s * .44}-3.12Z`, s < 0 ? sch(T) : T) + L(`M${s * 1.18}-2.64L${s * 1.42}-2.4`, "#8a5f38", .2);
        return am(0, 0, .98, `<g class="fu-seilspringen-hoch">` + seil("h", "#a3303f") + dreh("fu-seilspringen-bein", 0, -1.9, bein(-1) + bein(1)) + arm(-1) + arm(1) + F("M-.24-3.98Q-.6-3.94-.58-3.5L-.52-2.6H.52L.58-3.5Q.6-3.94 .24-3.98Q0-3.7-.24-3.98Z", T)
            // Latzkleid, der Rock hebt sich
            + dreh("fu-seilspringen-rock", 0, -2.7, F("M-.36-3.4H.36L.5-2.7C.7-2.3 .9-1.9 .98-1.6Q.5-1.36 0-1.44Q-.5-1.36-.98-1.6C-.9-1.9-.7-2.3-.5-2.7Z", J) + F("M-.36-3.4H-.12L-.2-2.7C-.3-2.2-.4-1.8-.4-1.42Q-.7-1.46-.98-1.6C-.9-1.9-.7-2.3-.5-2.7ZM.2-2.6C.34-2.2 .4-1.8 .4-1.42L.56-1.45C.5-1.9 .4-2.3 .2-2.6Z", sch(J))) + L("M-.34-3.4L-.36-3.94M.34-3.4L.36-3.94", J, .13) + F(kreis(-.26, -3.26, .06) + kreis(.26, -3.26, .06), GELB)
            + zopf(-1) + zopf(1) + am(0, -4.66, 1, gesicht(K, { mund: "" }) + F("M-.2 .28Q0 .36 .2 .28Q.14 .5 0 .5Q-.14 .5-.2 .28Z", "#9a3a3e") + F("M-.63 .0C-.74-.6-.38-.88 0-.88C.38-.88 .74-.6 .63 0C.56-.34 .36-.4 0-.42C-.36-.4-.56-.34-.63 0Z", HA) + L("M0-.86V-.44", sch(HA, .3), .05) + F("M.1-.8Q.44-.76 .54-.4Q.36-.62 .1-.8Z", li(HA, .25)))
            + seil("v", ROT) + `</g>`); })()
      + am(3.9, 0, .86, `<g class="fu-seilspringen-esch">` + schatten(1) + `</g><g class="fu-seilspringen-ente">` + ente({ farbe: "#9aa0a4", bauch: "#d5d3cf", kopf: "#4d7a66", gehen: false, s: -1 }).replace(/<ellipse[^>]*opacity="\.1\d*"[^>]*>/, "") + `</g>`)),
    // Ein Umlauf je Sekunde: zur vollen Sekunde ist das Seil unten, das Kind in der Luft; zweimal je acht Sekunden springt die Ente mit
    css: `.fu-seilspringen-um{animation:fu-seilspringen-um 1s ease-in-out var(--v,0s) infinite}@keyframes fu-seilspringen-um{0%,100%{transform:scale(1,-.73)}50%{transform:scale(1,1)}}
.fu-seilspringen-h,.fu-seilspringen-v{animation:fu-seilspringen-v 1s linear var(--v,0s) infinite}.fu-seilspringen-h{animation-name:fu-seilspringen-h}@keyframes fu-seilspringen-v{0%,49.9%{opacity:0}50%,100%{opacity:1}}@keyframes fu-seilspringen-h{0%,49.9%{opacity:1}50%,100%{opacity:0}}
.fu-seilspringen-hoch{animation:fu-seilspringen-ho 1s infinite}@keyframes fu-seilspringen-ho{0%,100%{transform:translate(0,-.72px);animation-timing-function:cubic-bezier(.33,0,.67,.33)}30%{transform:translate(0,0)}38%{transform:translate(0,.07px)}70%{transform:translate(0,0);animation-timing-function:cubic-bezier(.33,.67,.67,1)}}
.fu-seilspringen-sch{transform-box:fill-box;transform-origin:50% 50%;animation:fu-seilspringen-sc 1s ease-in-out infinite}@keyframes fu-seilspringen-sc{0%,100%{transform:scale(.68)}34%,66%{transform:scale(1)}}
.fu-seilspringen-bein{animation:fu-seilspringen-be 1s ease-in-out infinite}@keyframes fu-seilspringen-be{0%,100%{transform:scale(1,.88)}30%,70%{transform:scale(1,1)}}
.fu-seilspringen-rock{animation:fu-seilspringen-ro 1s ease-in-out infinite}@keyframes fu-seilspringen-ro{0%,38%,78%,100%{transform:scale(1,1)}18%{transform:scale(1.16,.9)}}
.fu-seilspringen-zl,.fu-seilspringen-zr{animation:fu-seilspringen-zr 1s ease-in-out infinite}.fu-seilspringen-zl{animation-name:fu-seilspringen-zl}@keyframes fu-seilspringen-zr{0%,72%{transform:rotate(-8deg)}22%{transform:rotate(-58deg)}46%{transform:rotate(4deg)}100%{transform:rotate(-8deg)}}@keyframes fu-seilspringen-zl{0%,72%{transform:rotate(8deg)}22%{transform:rotate(58deg)}46%{transform:rotate(-4deg)}100%{transform:rotate(8deg)}}
.fu-seilspringen-ente,.fu-seilspringen-esch{animation:fu-seilspringen-en 8s infinite}@keyframes fu-seilspringen-en{0%,46%,54%,58.5%,66.5%,100%{transform:translate(0,0);animation-timing-function:cubic-bezier(.33,.67,.67,1)}50%,62.5%{transform:translate(0,-.62px);animation-timing-function:cubic-bezier(.33,0,.67,.33)}}
.fu-seilspringen-esch{transform-box:fill-box;transform-origin:50% 50%;animation-name:fu-seilspringen-es}@keyframes fu-seilspringen-es{0%,46%,54%,58.5%,66.5%,100%{transform:scale(1)}50%,62.5%{transform:scale(.72)}}` },
  // Hüpfkästchen: Auf dem Weg ins Amt kommt einer nicht daran vorbei, die Erfinderin schaut genau hin
  { n: "huepfkaestchen", ort: "ufer", platz: "ufer-*", zeit: "fsh", wetter: "sb",
    bild: amUfer(`<g transform="translate(-.5 0)">` + F(`M${hkp(5, 0, 0)}C4.5-.32 4.4 .14 ${hkp(5, 0, 1)}Z`, "#cfe0ea") + ["#e08a98", "#8fb9d8", "#efcf72", "#9cc79a", "#e0a07c"].map((c, i) => F(`M${hkp(i, 0, 0)}L${hkp(i, 1, 0)}L${hkp(i, 1, 1)}L${hkp(i, 0, 1)}Z`, c)).join("")
      + L(reihe(6, i => `M${hkp(i, 0, 0)}L${hkp(i, 0, 1)}`) + `M${hkp(0, 0, 0)}L${hkp(5, 0, 0)}C4.5-.32 4.4 .14 ${hkp(5, 0, 1)}L${hkp(0, 0, 1)}`, "#fffdf6", .085)
      + L(["M.3 .25L.6 0L.6 1", "M.1 .25Q.2 0 .5 0Q.95 0 .85 .35Q.7 .6 .1 1L.95 1", "M.1 .1Q.8 -.1 .8 .25Q.7 .45 .4 .48Q.95 .5 .9 .75Q.8 1.05 .1 .92", "M.7 1L.7 0L.05 .7L1 .7", "M.9 0L.2 0L.15 .45Q.9 .35 .9 .7Q.8 1.05 .05 .95"].map((d, i) => hkz(i, d)).join(""), "#fffdf6", .07)
      + am(-3.4, -.06, 1.2, dreh("fu-huepfkaestchen-weg", 0, 0, `<g class="fu-huepfkaestchen-s" style="transform-box:view-box;transform-origin:0px 0px">` + E(.05, .02, .95, .15, "#112", `opacity=".16"`) + `</g><g class="fu-huepfkaestchen-y">` + dreh("fu-huepfkaestchen-f", .1, -.3, beinbild({ teil: "unter", x: .1, y: -.5, lang: .5, hose: "#566378", schuh: "#4a3a30" }))
          + `<g class="fu-huepfkaestchen-k">` + figur({ mantel: "#66748c", hose: "#66748c", schnitt: "anzug", kopf: "kurz", haar: "#8f857b", brille: true, armV: [1.26, -3.42], klV: "fu-huepfkaestchen-v", armH: [-1.24, -3.1], klH: "fu-huepfkaestchen-h", schatten: false, schuh: "#4a3a30",
          vorn: F("M-.25-4.05Q0-3.76 .23-4L.26-3.66L.18-3L-.03-3.5Z", "#f4efe6") + dreh("fu-huepfkaestchen-t", .1, -3.84, F("M.02-3.9H.2L.18-3.72L.28-2.9L.14-2.7L0-2.9L.05-3.72Z", ROT)) + F("M-.25-4.05L-.42-3.82L-.32-3.56L.17-2.98L.03-3.5ZM.23-4L.42-3.84L.17-2.98Z", "#7c8aa2"),
          inHandH: dreh("fu-huepfkaestchen-m", -1.24, -3.06, L("M-1.44-2.96Q-1.24-3.2-1.04-2.96", "#5a3a26", .1) + F("M-1.96-2.94H-.52Q-.44-2.94-.44-2.86V-2.04Q-.44-1.94-.54-1.94H-1.94Q-2.04-1.94-2.04-2.04V-2.86Q-2.04-2.94-1.96-2.94Z", "#8a5a38") + F("M-2.04-2.5Q-1.24-2.3-.44-2.5V-2.04Q-.44-1.94-.54-1.94H-1.94Q-2.04-1.94-2.04-2.04Z", "#6f452a") + F("M-1.34-2.52H-1.14V-2.28H-1.34Z", GELB)),
          beine: dreh("fu-huepfkaestchen-b", -.1, -2.05, `<g transform="translate(-.1 -2.05) rotate(-14)"><g transform="translate(0 .86) rotate(86)">` + beinbild({ teil: "unter", lang: 1.05, hose: "#66748c", schuh: "#4a3a30", fern: true }) + `</g>` + beinbild({ teil: "ober", hose: "#66748c", fern: true }) + `</g>`)
            + dreh("fu-huepfkaestchen-o", .1, -2.05, dreh("fu-huepfkaestchen-u", .1, -1.1, beinbild({ teil: "unter", x: .1, y: -1.1, hose: "#66748c", schuh: "" })) + beinbild({ teil: "ober", x: .1, y: -2.05, hose: "#66748c" })) }) + `</g></g>`))
      + am(6, 0, .92, figur({ s: -1, mantel: "#e0a13c", hose: "#5b7a98", kopf: "zopf", haar: "#2f2724", haut: HAUT[3], schuh: "#d8485a", armV: [-.62, -2.95], armH: [.3, -2.9], inHand: L("M-.74-3.1L-.96-3.3", "#f6e9ea", .16) }), "fu-huepf", "--d:3.8s;--h:-.3px") + `</g>`),
    css: HK },
  // Kreidebild: Straßenmalerei auf den Platten, mit Klebeband abgeteilt. Der Taube fehlt die Erfahrung mit Kunst: Sie pickt nach der gemalten Brezel.
  { n: "kreidebild", ort: "ufer", platz: "ufer-*", zeit: "fsh", wetter: "sb",
    bild: amUfer((() => { const an = (x, y, g, h, s) => s.replace(/ d="([^"]+)"/g, (_, d) => ` d="${d.replace(/([MLHVQCZ])([^MLHVQCZ]*)/g, (_, c, z) => c + (z.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number).map((v, i) => f(c === "V" || (c !== "H" && i % 2) ? y + v * h : x + v * g)).join(" "))}"`);
        const z = (i, a, b) => (i * a % b) / b, strich = (n, fn, c, w) => L(reihe(n, fn), c, w);
        return flach(F("M-7.3 -.55H7.7V-5.25H-7.3Z", "#e1cfba") + L(kfugen(-7.3, 7.7), "#c5af99", .06)
          // Himmel mit ausgefranstem Rand, darüber helle Strichlagen; rechts fehlt er noch, dort liegt das blanke Pflaster
          + F("M-3.35 -.4V-4.95H2L2.9 -4.8L3.7 -4.95L4.6 -4.72L5.3 -4.92L4.9 -4.2L5.5 -3.7L4.8 -3.1L5.1 -2.5L4.5 -1.8L4.8 -1.1L4.4 -.4Z", "#74a9c9")
          + strich(17, i => { const x = -3.2 + i * .47, y = -1.1 - z(i, 5, 7) * 2.7; return `M${f(x)} ${f(y)}L${f(x + .3)} ${f(y - 1)}`; }, "#b1d6e5", .07)
          + F("M-2 -.5C-1.95 -2.4 -.6 -4.3 1.25 -4.3C3.1 -4.3 4.4 -2.4 4.45 -.5Z", "#c92f3f") + strich(7, i => `M${f(1 + i * .3)} ${f(-2.9 - z(i, 3, 4) * .3)}L${f(1.15 + i * .26)} ${f(-3.85 + Math.abs(i - 1) * .16)}`, "#ea8a84", .06)
          + F("M-3.35 -.52H4.9L5.3 -.4L4.9 -.3L5.1 -.12H-3.35Z", "#4a82aa") + strich(6, i => { const x = -3.1 + i * 1.3, y = -.24 - z(i, 2, 3) * .22; return `M${f(x)} ${f(y)}Q${f(x + .45)} ${f(y - .12)} ${f(x + .9)} ${f(y)}Q${f(x + 1.35)} ${f(y + .12)} ${f(x + 1.7)} ${f(y)}`; }, "#b9dbe9", .05)
          + KREIDEDOM
          + an(5.3, -1.75, .9, 1.75, L("M0 .34Q-.8 .3-.62-.34Q-.42-.78 0-.3Q.42-.78 .62-.34Q.8 .3 0 .34M-.3 .28L.22-.5M.3 .28L-.22-.5", "#b9722f", .14) + L("M-.56-.2Q-.44-.56-.2-.5M.2-.5Q.44-.56 .56-.2M-.4 .22Q0 .36 .4 .22", "#eec27c", .055))
          // Die Plattenfugen scheinen durch die Kreide, obenauf das Klebeband
          + L(kfugen(-3.3, 6.1), "#3b3e58", .05, `opacity=".16"`) + F("M-3.58 .12H6.36V-.22H-3.58ZM-3.6 -4.78H6.4V-5.02H-3.6ZM-3.5 .12H-3.31V-5.2H-3.5ZM6.11 .12H6.3V-5.15H6.11Z", "#fffaf0")); })()
      + am(-4.25, 0, 1.24, schatten(1.7, -.3) + kniet({ mantel: "#e3dccf", haut: HAUT[1], kopf: "dutt", haar: "#3a2a26", armV: kn(1.84, -.62), armH: kn(1.02, -.12), klV: "fu-kreidebild-arm", kurzarm: false,
          vorn: F(rumpfform(), "#e3dccf") + F("M-.62-2.62C-.61-2.36-.69-2.2-.7-1.96Q0-1.82 .7-1.97C.7-2.25 .63-2.45 .63-2.72L.5-3.4H-.2L-.5-2.8Z", "#5b7f9c") + L("M-.1-3.4L-.3-3.98M.44-3.4L.26-3.98", "#5b7f9c", .16) + F("M-.3-2.3L-.02-2.5L.1-2.2L-.16-2.06Z", "#d98a78", `opacity=".8"`) + F("M.3-2.9L.46-3L.5-2.7Z", WEISS),
          inHand: (([x, y], [a, c]) => L(`M${x} ${y}L${a} ${c}`, "#fffdf6", .13))(kn(1.94, -.56), kn(2.08, -.4)) }, "#5b7f9c", "#4a4540"))
      // Kasten mit Kreiden
      + `<g transform="translate(-1 0)">` + F("M-6.9-.56H-5.3L-5.4 0H-6.8Z", "#c39a63") + F("M-6.9-.56H-6.5L-6.46 0H-6.8ZM-6.88-.2H-5.33L-5.4 0H-6.8Z", "#a47d4b") + L("M-6.64-.6V-.86M-5.68-.6V-.94", ROT, .18) + L("M-6.4-.6V-1M-5.92-.6V-.82", "#6f9fc4", .18) + L("M-6.16-.6V-.88", GELB, .18) + `</g>`
      + schatten(1, 6.5) + am(6.42, .07, .95, taube(-1, -.65, 34))),
    css: `.fu-kreidebild-arm{animation:fu-kreidebild-arm 9s ease-in-out infinite}@keyframes fu-kreidebild-arm{0%,8%,16%,24%,32%,40%,70%,78%,100%{transform:rotate(-5deg)}4%,12%,20%,28%,36%,74%,82%{transform:rotate(6deg)}46%,64%{transform:rotate(9deg)}}
.fu-kreidebild-ost{animation:fu-kreidebild-ost 14s linear both}@keyframes fu-kreidebild-ost{0%,12%{opacity:0}18%,26%{opacity:.5}34%,44%{opacity:.85}56%,100%{opacity:1}}` },
  // Pantomime in der unsichtbaren Kiste: Er tastet die Scheibe ab, die Blume am Hut stößt am Deckel an, die Taube sitzt obendrauf
  { n: "pantomime", ort: "ufer", platz: "ufer-*", stufe: 2, wetter: "sb",
    bild: U(2, F("M-2.9 0V-8.1H2.62V0Z", "#a3c6d6", `opacity=".17"`) + L("M-2.9 0V-8.1H2.62V0", "#fff", .13, `opacity=".6"`) + L("M-2.81 0V-8.01H2.53V0", "#8fb3c4", .06, `opacity=".6"`)
      + am(0, 0, 1.3, PAN.fern.bild + `<g transform="rotate(3)">` + ohneArme({ mantel: "#4a5068", hose: "#3f4250", kopf: "kurz", haut: "#fbf7f0", haar: "#2f2b2c", schuh: "#2f2b2c", schatten: false,
        vorn: F(rumpfform(), "#4a5068") + F([-3.72, -3.28, -2.84, -2.4].map(y => rumpfband(y, y + .24)).join(""), "#f6f1e7") + F("M-.69-2.2Q0-2.1 .68-2.2L.7-1.97Q0-1.82-.7-1.96Z", "#3f4250") + L("M-.36-2.1Q-.46-3-.3-3.94M.4-2.1Q.5-3 .3-3.92", ROT, .15) + F("M-.3-4.06Q0-3.76 .28-4L.3-3.8Q0-3.56-.34-3.84Z", "#3f4250") })
        // Schminke, Melone mit Blume
        + L("M.47-4.95V-4.84M.47-4.56V-4.42", "#2f2b2c", .055) + L("M.5-4.28Q.6-4.22 .7-4.3", ROT, .075)
        + L("M.24-5.4C.2-5.9 .24-6.08 .5-6.08C.74-6.08 .86-6 .94-5.84", "#6f9a5c", .075) + pendel(.94, -5.9, F(BL(1, -5.66, .25), "#d8485a") + F(kreis(1, -5.66, .085), GELB), 8, 1.9)
        + am(.08, -4.66, 1, F("M-.6-.4C-.66-1.02-.3-1.22 .04-1.22C.4-1.22 .7-1 .64-.42Z", "#4a4650") + F("M-.6-.4C-.66-1.02-.3-1.22 .04-1.22C-.24-1.1-.34-.8-.3-.4Z", "#33303a") + F("M-.94-.52C-.8-.3-.4-.3 0-.34C.5-.36 .84-.34 1.02-.6C.9-.2 .5-.14 0-.16C-.5-.14-.9-.2-.94-.52Z", "#33303a") + F("M-.62-.62Q0-.5 .65-.64L.64-.42Q0-.3-.6-.4Z", ROT)) + `</g>` + PAN.nah.bild)
      // Glanz auf der Scheibe, wenn eine Hand aufkommt; Taube auf dem Deckel; zweite Melone für die Münzen
      + `<g class="fu-pantomime-glas">` + F("M2.64-7.6L2.9-7.85V-5.2L2.64-4.9ZM2.64-4.5L2.9-4.8V-3.5L2.64-3.2Z", "#fff") + `</g>` + am(-1.5, -8.14, 1, taube(1, -1.2, 24))
      + F("M-4.5-.52C-4.48-.14-4.3 0-3.8 0C-3.3 0-3.12-.14-3.1-.52Z", "#4a4650") + F("M-4.5-.52L-4.45-.24Q-3.8-.12-3.15-.24L-3.1-.52Z", ROT) + E(-3.8, -.54, .74, .14, "#33303a") + F(kreis(-3.96, -.58, .15, .08) + kreis(-3.6, -.56, .13, .07), GELB) + F("M-4.8-.56Q-3.8-.24-2.8-.56Q-3.04-.34-3.16-.32Q-3.8-.22-4.44-.32Z", "#4a4650")),
    css: PAN.nah.css + PAN.fern.css + `
.fu-pantomime-glas{animation:fu-pantomime-g 7s ease-out infinite}@keyframes fu-pantomime-g{0%,21%,41%,63%,91%{opacity:.16}23%,43%,65%,93%{opacity:.95}34%,54%,80%,100%{opacity:.16}}` },
  // Lebende Statue: Johannes Gutenberg in Bronze auf einer umgedrehten Weinkiste. Klimpert es, zwinkert er und hebt die Letter.
  { n: "lebende-statue", ort: "ufer", platz: "ufer-*", stufe: 2, wetter: "sb",
    bild: U(2.1, (() => { const B = "#b08a55", S = "#8c6a40", T = "#6d5134", H = "#d3b27c", HO = "#c9a066";
        return F("M-1.6-1.4H1.6V0H-1.6Z", HO) + F("M-1.6-1.4H-1.2V0H-1.6ZM-1.6-.74H1.6V-.66H-1.6ZM-1.6-.12H1.6V0H-1.6Z", sch(HO, .22)) + F("M-1.68-1.5H1.68V-1.3H-1.68Z", li(HO, .3)) + F([[-.22, -1.05], [.02, -1.05], [.26, -1.05], [-.1, -.87], [.14, -.87], [.02, -.69]].map(p => kreis(...p, .12)).join(""), "#8a5a74") + F("M.02-1.16Q.2-1.34 .4-1.2Q.24-1.08 .02-1.16Z", "#7d9a52")
          + am(0, -1.5, 1.24, figur({ mantel: B, hose: S, haut: H, haar: S, schuh: T, kopf: "kurz", schatten: false, armV: [1.5, -3.16], klV: "fu-stat-arm", armH: [.86, -2.5],
            inHand: F("M1.4-3.98H1.96V-3.2H1.4Z", "#dfe3e4") + F("M1.4-3.98H1.52V-3.2H1.4Z", "#a9b1b6") + L("M1.84-3.84V-3.4M1.84-3.84H1.74Q1.58-3.82 1.6-3.72Q1.62-3.63 1.84-3.63H1.72Q1.54-3.6 1.56-3.5Q1.58-3.4 1.84-3.4", ROT, .075),
            vorn: F("M-.3-4.05C-.76-3.94-.84-3.5-.82-3C-.84-2-1-1.1-1.04-.26Q-.1-.02 .92-.26C.9-1.2 .78-2.2 .74-3C.78-3.5 .66-3.92 .26-4.02Z", B) + F("M-.3-4.05C-.76-3.94-.84-3.5-.82-3C-.84-2-1-1.1-1.04-.26Q-.7-.14-.4-.12C-.44-1.2-.2-2.2-.3-3C-.36-3.4-.5-3.7-.3-4.05ZM.0-2.3C-.02-1.5-.06-.8-.1-.1L.1-.1C.1-.9 .1-1.6 0-2.3Z", S) + F("M.14-3.98L.5-3.92C.62-3 .6-1.4 .74-.2L.34-.12C.3-1.4 .36-2.8 .14-3.98Z", H) + F("M.14-3.98L.24-3.96C.46-2.8 .4-1.4 .46-.14L.34-.12C.3-1.4 .36-2.8 .14-3.98Z", S) + F("M-.78-2.56Q0-2.36 .75-2.54L.76-2.34Q0-2.16-.8-2.36Z", T) + L("M-.1-2.3L-.16-1.6M-.1-2.3L.04-1.7", T, .08)
              // Bibel im Arm
              + `<g transform="rotate(-12 .8 -2.9)">` + F("M.4-3.5H1.34V-2.28H.4Z", T) + F("M1.3-3.44H1.42V-2.34H1.3Z", H) + F("M.5-3.4H1.2V-3.3H.5ZM.5-2.48H1.2V-2.38H.5ZM.78-3.1H.94V-2.66H.78ZM.66-2.98H1.06V-2.84H.66Z", H) + `</g>` })
            // Kopf mit langem Bart und Pelzmütze
            .replace(/(<\/g>)?$/, "$1") + `<g class="fu-stat-lid">` + F("M.28-4.84H.64V-4.58H.28Z", H) + L("M.34-4.7Q.46-4.6 .58-4.7", T, .06) + `</g>` + F("M.2-4.52C.3-4.3 .6-4.34 .74-4.4C.84-4 .8-3.5 .62-3.1Q.54-2.96 .48-3.1Q.36-2.84 .26-3.08C.06-3.4-.12-4-.14-4.4Q.04-4.34 .2-4.52Z", S) + L("M.3-4.16Q.3-3.6 .36-3.2M.54-4.14Q.58-3.6 .5-3.24", H, .06) + F("M.38-4.34Q.56-4.42 .76-4.28Q.56-4.3 .46-4.2Z", H)
            + F("M-.66-5.1C-.9-5.5-.6-5.8 .0-5.82C.6-5.86 1.02-5.6 .84-5.1Z", B) + F("M-.66-5.1C-.9-5.5-.6-5.8 .0-5.82C-.3-5.7-.44-5.4-.3-5.1Z", S) + F("M-.84-5.1Q-.9-5.36-.68-5.34Q-.56-5.48-.4-5.38Q-.24-5.52-.08-5.42Q.1-5.54 .24-5.42Q.42-5.52 .54-5.4Q.72-5.46 .8-5.32Q1-5.28 .96-5.06Q1-4.86 .8-4.86Q.62-5-.0-4.98Q-.5-4.96-.66-4.78Q-.92-4.84-.84-5.1Z", T) + L("M-.56-5.2V-5.04M-.24-5.26V-5.1M.1-5.28V-5.12M.44-5.26V-5.1M.72-5.18V-5.02", H, .06))
          // Sammelbüchse, Kind, Münze
          + F("M2.5-.84H3.7V0H2.5Z", "#7f93a0") + F("M2.5-.84H2.86V0H2.5Z", "#65788a") + E(3.1, -.84, .6, .15, "#4f5f6e") + `<g class="fu-stat-mz">` + E(3.12, -.95, .15, .15, GELB) + `</g>` + am(5.4, 0, .92, figur({ s: -1, mantel: "#d8586a", hose: "#56647c", kopf: "zopf", haar: "#a8622e", armV: [-1.2, -3.1], klV: "fu-stat-wurf" }), "fu-stat-kind"); })()),
    css: `.fu-stat-arm{animation:fu-stat-a 9s ease-in-out infinite}@keyframes fu-stat-a{0%,27%,80%,100%{transform:rotate(0deg)}36%,70%{transform:rotate(-38deg)}44%{transform:rotate(-30deg)}50%{transform:rotate(-40deg)}}
.fu-stat-lid{animation:fu-stat-l 9s linear infinite}@keyframes fu-stat-l{0%,39%,50%,55%,62%,100%{opacity:0}40%,49.9%,55.1%,61.9%{opacity:1}}
.fu-stat-mz{animation:fu-stat-m 9s linear infinite}@keyframes fu-stat-m{0%,16%{transform:translate(1px,-2.1px);opacity:0}16.5%{transform:translate(1px,-2.1px);opacity:1}19%{transform:translate(.5px,-2.9px);opacity:1}24%{transform:translate(0,0);opacity:1}25%,100%{transform:translate(0,.1px);opacity:0}}
.fu-stat-wurf{animation:fu-stat-w 9s ease-in-out infinite}@keyframes fu-stat-w{0%,10%,30%,100%{transform:rotate(-30deg)}14%{transform:rotate(-40deg)}17%,20%{transform:rotate(20deg)}}
.fu-stat-kind{animation:fu-stat-k 9s infinite}@keyframes fu-stat-k{0%,40%,46%,52%,100%{transform:translate(0,0)}43%,49%{transform:translate(0,-.5px)}}` },
  // Zauberer mit Zylinder und Kaninchen – unter dem Tischtuch stehen die Hinterpfoten
  { n: "zauberer", ort: "ufer", platz: "ufer-*", stufe: 2,
    bild: U(2.4, am(-1.5, 0, 1.3, figur({ mantel: "#4a4458", hose: "#4a4458", schnitt: "anzug", haar: "#2f2a2c", schuh: "#2f2a2c", armV: [1.5, -3.7], klV: "fu-zaub-arm", armH: [-1.62, -3.9], schatten: false,
          // Umhang, am hinteren Arm aufgespannt
          hinten: F("M.1-4C-.5-4-1.2-3.96-1.66-3.9C-2-3-2.1-1.7-1.86-.5Q-1.5-.74-1.2-.5Q-.9-.74-.6-.46Q-.3-.7 .1-.5L.3-2.2Z", "#a63a4c") + F("M-.6-4C-.9-2.9-1-1.6-.9-.58Q-1.06-.6-1.2-.5Q-1.5-.74-1.86-.5C-2.1-1.7-2-3-1.66-3.9ZM-.3-3.4C-.5-2.4-.5-1.4-.6-.46Q-.3-.7 .1-.5L.3-2.2Z", "#8a2c40") + F("M-1.66-3.9C-2-3-2.1-1.7-1.86-.5L-1.72-.58C-1.9-1.7-1.8-2.9-1.5-3.92Z", "#3a3448"),
          inHand: L("M1.34-3.62L2.5-4.14", "#3a3448", .12) + L("M2.3-4.05L2.5-4.14", WEISS, .13) }) + F("M-.36-4.1Q0-3.7 .36-4.04L.5-3.84Q.1-3.5-.5-3.86Z", "#3a3448") + F("M.3-3.78L.02-3.96V-3.56ZM.3-3.78L.56-3.94V-3.56Z", ROT) + L("M.52-4.36Q.76-4.3 .92-4.52M.5-4.36Q.66-4.28 .7-4.3", "#2f2a2c", .09))
      // Tischbeine, Kaninchen im Hut, Tischtuch davor
      + am(2.5, 0, 1, L("M-.8-2.4V-.06M.8-2.4V-.06", "#6b4a3a", .18) + `<g class="fu-zaub-fuss">` + F("M-.5-.5H-.14V-.16Q.02-.12 .04 0H-.48Z M.1-.5H.46V-.16Q.62-.12 .64 0H.12Z", "#f6f1ea") + F("M-.48-.1H.04V0H-.48ZM.12-.1H.64V0H.12Z", "#cfc6c4") + `</g>`
        + E(0, -4.22, .78, .2, "#2a262e") + `<g class="fu-zaub-hase">` + F("M-.42-5.3C-.66-5.9-.6-6.7-.36-6.84C-.1-6.7-.06-6-.12-5.4ZM.1-5.4C.06-6 .2-6.7 .46-6.76C.7-6.6 .6-5.9 .38-5.3Z", "#f6f1ea") + F("M-.34-5.5C-.48-5.9-.44-6.4-.34-6.56C-.22-6.3-.18-5.9-.2-5.5ZM.18-5.5C.18-5.9 .3-6.4 .44-6.5C.5-6.2 .42-5.8 .32-5.5Z", "#e3a9a4")
          + F("M0-5.66C.4-5.66 .6-5.3 .58-4.94C.66-4.6 .5-4.3 .5-3.6H-.5C-.5-4.3-.66-4.6-.58-4.94C-.6-5.3-.4-5.66 0-5.66Z", "#f6f1ea") + F("M-.1-5.65C-.44-5.62-.6-5.3-.58-4.94C-.66-4.6-.5-4.3-.5-3.6H-.2C-.3-4.4-.46-5-.1-5.65Z", "#d6cecd") + F(kreis(-.24, -5.06, .08, .1) + kreis(.26, -5.06, .08, .1), TINTE) + F("M-.1-4.86H.12L.01-4.74Z", "#d98a8a") + L("M.01-4.74V-4.64M-.2-4.78L-.54-4.84M-.2-4.7L-.52-4.66M.24-4.78L.56-4.84M.24-4.7L.55-4.66", "#a89c98", .04) + F("M-.1-4.62H.12V-4.44H-.1Z", "#fff") + `</g>`
        + F("M-.78-4.22A.78 .2 0 0 0 .78-4.22L1.1-4.28Q.9-3.86 .56-3.82L.52-2.7H-.52L-.56-3.82Q-.9-3.86-1.1-4.28Z", "#3d3844") + F("M-.56-3.82L-.52-2.7H-.2L-.26-3.84Z", "#2a262e") + F("M-.56-3.7Q0-3.56 .56-3.7L.55-3.4Q0-3.26-.55-3.4Z", "#a63a4c") + F("M-1.1-4.28Q-.9-3.94-.5-3.88Q0-3.8 .5-3.88Q.9-3.94 1.1-4.28Q.9-4.12 .74-4.12Q0-3.94-.74-4.12Q-.9-4.12-1.1-4.28Z", "#55505e")
        + F("M-1-2.84H1L1.14-2.62L1.2-.62Q1-.46 .8-.62Q.6-.8 .4-.62Q.2-.46 0-.62Q-.2-.8-.4-.62Q-.6-.46-.8-.62Q-1-.8-1.2-.62L-1.14-2.62Z", "#6f7fa8") + F("M-1.14-2.62L-1.2-.62Q-1-.8-.8-.62L-.84-2.62ZM-.4-2.62L-.4-.62Q-.2-.8 0-.62V-2.62ZM.4-2.62V-.62Q.6-.8 .8-.62L.7-2.62Z", "#5b6a92") + F("M-1-2.84H1L1.14-2.62H-1.14Z", "#8a99bd") + F([[-.62, -1.9], [.2, -1.5], [.92, -2.1], [-.2, -2.2], [.56, -1]].map(([x, y]) => `M${x} ${f(y - .16)}L${f(x + .05)} ${f(y - .05)}L${f(x + .16)} ${y}L${f(x + .05)} ${f(y + .05)}L${x} ${f(y + .16)}L${f(x - .05)} ${f(y + .05)}L${f(x - .16)} ${y}L${f(x - .05)} ${f(y - .05)}Z`).join(""), GELB)
        + `<g class="fu-zaub-stern">` + funkelstern({ x: -.9, y: -5.3, r: .55, farbe: GELB }) + funkelstern({ x: 1.05, y: -5.9, r: .4, farbe: GELB }) + funkelstern({ x: 1.2, y: -4.9, r: .28, farbe: WEISS }) + `</g>`), .4),
    css: `.fu-zaub-hase{animation:fu-zaub-h 8s ease-in-out infinite}@keyframes fu-zaub-h{0%,34%,92%,100%{transform:translate(0,3px)}41%{transform:translate(0,-.15px)}44%,82%{transform:translate(0,0)}}
.fu-zaub-fuss{animation:fu-zaub-f 8s ease-in-out infinite}@keyframes fu-zaub-f{0%,34%,92%,100%{transform:translate(0,0)}41%,82%{transform:translate(0,-.3px)}}
.fu-zaub-arm{animation:fu-zaub-a 8s ease-in-out infinite}@keyframes fu-zaub-a{0%,18%,90%,100%{transform:rotate(-26deg)}24%{transform:rotate(2deg)}27%{transform:rotate(-10deg)}31%{transform:rotate(4deg)}40%,80%{transform:rotate(-14deg)}}
.fu-zaub-stern{transform-box:fill-box;transform-origin:50% 60%;animation:fu-zaub-s 8s ease-out infinite}@keyframes fu-zaub-s{0%,31%,78%,100%{transform:scale(.4);opacity:0}38%{transform:scale(1.05);opacity:1}64%{transform:scale(1);opacity:.85}}` },
  // Trinkhalle mit Zeitungen, Eisfahne und Stammgast; auf dem Dach schläft die Katze
  { n: "kiosk", ort: "ufer", platz: "ufer-*",
    bild: U(4, (() => { const W = "#f2e6d0", M = "#7fa9a0", MS = sch(M, .18), H = "#4c4650";
        const buchst = "M0 0V-1M.52-1L.04-.48L.54 0M.96 0V-1M1.74-1A.34 .5 0 1 0 1.74 0A.34 .5 0 1 0 1.74-1ZM3.06-.86Q2.84-1.06 2.6-.94Q2.36-.74 2.6-.56L2.9-.44Q3.14-.24 2.9-.06Q2.6 .08 2.4-.14M3.56 0V-1M4.08-1L3.6-.48L4.1 0";
        // Katze, Schrift, Dach
        return am(-2.06, -7.86, .98, L(buchst, ROT, .22)) + L("M-2.3-7.72H2.2M-2-7.72V-7.5M1.9-7.72V-7.5", "#8d867b", .09)
          // Innenraum mit Regal
          + F("M-4.1-7H2V0H-4.1Z", W) + F("M-3.5-6.1H1.4V-2.7H-3.5Z", "#5d5560") + F("M-3.5-6.1H1.4V-5.9H-3.5ZM-3.5-4.62H1.4V-4.5H-3.5Z", "#453f49") + F("M-3.2-4.62V-5.3Q-3.1-5.5-3.1-5.7H-2.94Q-2.94-5.5-2.84-5.3V-4.62ZM-.1-4.62V-5.3Q0-5.5 0-5.7H.16Q.16-5.5 .26-5.3V-4.62Z", "#6f9a7c") + F("M-2.7-4.62V-5.24Q-2.6-5.4-2.6-5.6H-2.46Q-2.46-5.4-2.36-5.24V-4.62Z", "#b98a55") + F("M.44-4.62V-5.3H.84V-4.62Z", "#d98a78") + F("M.92-4.62V-5.16H1.28V-4.62Z", GELB)
          + am(-1.1, 1.5, 1.2, figur({ mantel: "#b96a50", kopf: "dutt", haar: "#c9c2b8", brille: true, beine: "", schatten: false, armV: [1.3, -3.7], armH: [.9, -3.64] }))
          // Brüstung mit Kacheln, Theke, Bonbongläser
          + F("M-4.1-2.7H2V0H-4.1Z", M) + F("M-4.1-2.7H-3.5V0H-4.1ZM-3.5-2.7H1.4V-2.44H-3.5ZM-4.1-.26H2V0H-4.1Z", MS) + L("M-3.5-1.9H2M-3.5-1.1H2M-2.3-2.4V-.3M-1.1-2.4V-.3M.1-2.4V-.3M1.3-2.4V-.3", MS, .05) + F("M-4.1-7H-3.5V-2.7H-4.1Z", sch(W, .12)) + F("M-3.8-2.9H1.8V-2.62H-3.8Z", "#c39a63") + F("M-3.8-2.7H1.8V-2.62H-3.8Z", "#94703f") + F("M-3.3-2.9V-3.5H-2.7V-2.9Z", "#dfe9ea") + F("M-3.26-2.9V-3.3H-2.74V-2.9Z", "#d8586a") + F("M-3.34-3.64H-2.66V-3.48H-3.34Z", ROT)
          + [[-2.8, 1], [-1.66, 1], [-.5, 1]].map(([x]) => F(`M${f(x - .42)}-2.2H${f(x + .42)}V-1H${f(x - .42)}Z`, WEISS) + F(`M${f(x - .32)}-2.1H${f(x + .32)}V-1.98H${f(x - .32)}Z`, "#2f2b2c") + F(`M${f(x - .24)}-1.52A.24 .24 0 0 1 ${f(x + .24)}-1.52Z`, ROT) + L(`M${f(x - .3)}-1.36H${f(x + .3)}M${f(x - .3)}-1.2H${f(x + .1)}`, "#b5aea4", .06)).join("")
          + F("M.5-.98H1.7V-.8H.5ZM.56-.8H1.66V-.62H.56ZM.5-.62H1.7V-.44H.5ZM.56-.44H1.66V-.26H.56Z", WEISS) + F("M.5-.86H1.7V-.8H.5ZM.56-.68H1.66V-.62H.56ZM.5-.5H1.7V-.44H.5ZM.56-.32H1.66V-.26H.56Z", "#cfc6bb") + L("M1.1-1V-.26", ROT, .07)
          // Vordach mit runder Ecke und Markise
          + F("M-4.5-7.5H2.5Q2.9-7.5 2.9-7.24Q2.9-6.98 2.5-6.98H-4.5Q-4.9-6.98-4.9-7.24Q-4.9-7.5-4.5-7.5Z", "#faf4e6") + F("M-4.86-7.14H2.86Q2.8-6.98 2.5-6.98H-4.5Q-4.8-6.98-4.86-7.14Z", "#c9bda6") + F("M-4.1-6.98H2V-6.76H-4.1Z", "#5a3c4a", `opacity=".22"`)
          + F("M-3.5-6.5H1.4L1.9-5.5Q1.56-5.2 1.22-5.5Q.88-5.2 .54-5.5Q.2-5.2-.14-5.5Q-.48-5.2-.82-5.5Q-1.16-5.2-1.5-5.5Q-1.84-5.2-2.18-5.5Q-2.52-5.2-2.86-5.5Q-3.2-5.2-3.54-5.5Q-3.77-5.28-4-5.5Z", WEISS) + F("M-3.5-6.5H-2.96L-3.36-5.5Q-3.68-5.2-4-5.5ZM-2.42-6.5H-1.88L-2.1-5.5Q-2.42-5.2-2.74-5.5ZM-1.33-6.5H-.79L-.82-5.5Q-1.15-5.2-1.48-5.5ZM-.24-6.5H.3L.45-5.5Q.13-5.2-.2-5.5ZM.85-6.5H1.4L1.9-5.5Q1.56-5.2 1.22-5.5Z", "#cf4a50")
          + am(-3.5, -7.48, 1, F("M-1-.0C-1.1-.5-.6-.84 0-.8C.3-.8 .5-.74 .62-.7L.68-.98L.9-.8L1.14-.96L1.16-.62Q1.28-.3 1.06-.06L.9 0Z", "#8f8078") + F("M-1 0C-1.06-.3-.9-.5-.7-.62C-.8-.3-.4-.14 .2-.16L.5 0Z", "#746660") + L("M.78-.4Q.86-.34 .94-.4M1.04-.4Q1.1-.35 1.16-.4", TINTE, .05) + `<g class="fu-kio-schw">` + L("M-.84-.1Q-.96 .5-.8 .74Q-.74 .9-.9 1", "#8f8078", .22) + `</g>`)
          // Eisfahne
          + L("M-4.1-5.3L-6.2-6.2", "#8d867b", .12) + `<g class="fu-kio-fahne">` + F("M-6.16-6.14L-4.66-5.5V-3.3Q-5-3.5-5.4-3.5Q-5.8-3.5-6.16-3.84Z", WEISS) + F("M-6.16-6.14L-5.8-5.98Q-5.9-4.8-5.74-3.6L-6.16-3.84Z", "#d8d2d0") + F("M-5.72-4.9H-5.02L-5.36-3.84Z", "#d6a059") + F(kreis(-5.56, -5.02, .26) + kreis(-5.18, -4.96, .24), "#e79aa4") + F(kreis(-5.38, -5.26, .24), "#f3dfa0") + `</g>`
          // Stehtisch und Stammgast mit Schoppen und Worscht
          + tisch({ x: 4.5, breite: 1.9, hoehe: 3.3, art: "bistro" }) + F("M3.86-3.44H4.84Q4.7-3.32 4.35-3.32Q4-3.32 3.86-3.44Z", WEISS) + L("M4.02-3.56Q4.3-3.78 4.66-3.54", "#b9584a", .22)
          + am(6.3, 0, 1.3, figur({ s: -1, mantel: "#6f7d5c", hose: "#57504a", kopf: "kappe", hut: "#857664", haar: "#b9b0a6", haut: HAUT[4], armV: [-1.06, -3], klV: "fu-kio-arm", armH: [-.8, -2.72], vorn: F("M.3-4.08Q0-3.72-.3-4.02L-.4-3.68Q-.1-3.36 .4-3.76ZM-.34-3.7L-.08-3.6L-.14-2.7L-.46-2.74Z", ROT) + F("M-.37-3.4L-.1-3.34L-.12-3.14L-.39-3.18ZM-.43-2.94L-.13-2.9L-.14-2.7L-.46-2.74Z", WEISS),
            inHand: dreh("fu-kio-glas", -1.06, -3, glas({ s: -1, x: -1.18, y: -2.62, art: "schoppen", voll: .6 })) }) + F("M-.5-4.44Q-.7-4.5-.86-4.36Q-.7-4.3-.5-4.34Q-.34-4.3-.24-4.4Z", "#b9b0a6")); })(), -.6),
    css: `.fu-kio-arm{animation:fu-kio-a 9s ease-in-out infinite}@keyframes fu-kio-a{0%,30%,62%,100%{transform:rotate(0deg)}40%,54%{transform:rotate(74deg)}}.fu-kio-glas{animation:fu-kio-g 9s ease-in-out infinite}@keyframes fu-kio-g{0%,30%,62%,100%{transform:rotate(0deg)}40%{transform:rotate(-60deg)}46%,52%{transform:rotate(-36deg)}}
.fu-kio-fahne{transform-box:fill-box;transform-origin:0 0;animation:fu-kio-f 2.6s ease-in-out infinite alternate}@keyframes fu-kio-f{from{transform:skewX(-4deg)}to{transform:skewX(5deg)}}
.fu-kio-schw{transform-box:fill-box;transform-origin:50% 0;animation:fu-kio-s 7s ease-in-out infinite}@keyframes fu-kio-s{0%,60%,76%,100%{transform:rotate(0deg)}66%{transform:rotate(16deg)}71%{transform:rotate(-10deg)}}` },
  // Blumenkarren: Die Hummel nimmt den Strohhut der Verkäuferin für das beste Angebot
  { n: "blumenstand", ort: "ufer", platz: "ufer-*", zeit: "fs",
    bild: U(4, (() => { const HO = "#a9764a", HS = sch(HO), G = "#7fa184", D = ["#d8586a", "#f0c04c", WEISS, "#a58bbf", "#ec9a7c"];
        return `<defs>` + F("M-.34-.66C-.74-.8-.76-1.2-.56-1.3Q-.3-1.16-.2-.86Q-.16-1.2 .1-1.3Q.2-1.1 .16-.88Q.4-1.2 .64-1.14Q.66-.8 .32-.66Z", "#7d9f5c", `id="fu-blu-laub"`) + `<g id="fu-blu-topf">` + F("M-.4-.72H.4L.3 0H-.3Z", "#9fb0b6") + F("M-.4-.72H-.12L-.1 0H-.3Z", "#7f9299") + F("M-.44-.78H.44V-.68H-.44Z", "#c3ced0") + `</g></defs>` + L("M-4.3-2.9V-6.6M1.9-2.9V-6.6", "#8a6440", .17)
          // hintere Reihe auf der Stufe
          + F("M-4.1-3.5H1.7V-2.8H-4.1Z", sch(HO, .3)) + eimer(-3.5, -3.4, "rispe", D[3], 1.05) + eimer(-2.1, -3.4, "sonne", D[1], 1.05) + eimer(-.6, -3.4, "tulpe", D[0], 1.05) + eimer(.95, -3.4, "rund", D[2], 1.05)
          // Wagenkasten, Deichsel, Räder
          + F("M-4.5-2.9H2.1V-2.66H-4.5Z", li(HO, .35)) + F("M-4.4-2.66H2L1.8-1.5H-4.2Z", HO) + F("M-4.4-2.66H2V-2.5H-4.4ZM-4.4-2.66H-4L-3.84-1.5H-4.2ZM-4.3-2.06H1.9V-2H-4.3Z", HS) + L("M1.9-1.8C2.4-1.9 2.6-2.4 2.9-2.5", HO, .18)
          + L("M1.2-1.5V-.04M-.1-1.5V-.5", HS, .2) + F("M-2.1-2.5H-.3V-1.72H-2.1Z", "#4b5551") + L("M-1.86-2.24H-.9M-1.86-1.98H-1.2", "#e9ece6", .07) + F(BL(-.6, -2.1, .2), "#f0c04c") + rad(-2.9, -1.12, 1.1, { speichen: 10, farbe: "#7a5434", d: 0 }).replace(/ class="fu-dreh"/, "")
          // am Boden
          + eimer(-.72, .04, "rund", D[4], 1.02) + eimer(.42, .06, "tulpe", D[1], 1.02)
          // Markise
          + F(`M-4.3-7.5H1.9L2.7-6.3${"q-.43 .4-.87 0".repeat(9)}Z`, WEISS) + F(reihe(5, i => `M${f(-4.3 + i * 1.378)}-7.5h.69L${f(-5.1 + i * 1.734 + .867)}-6.3q-.43 .4-.87 0Z`), G) + F(`M-5-6.45H2.6L2.7-6.3${"q-.43 .4-.87 0".repeat(9)}Z`, "#5a3c4a", `opacity=".13"`)
          // Verkäuferin bindet einen Strauß
          + am(4.1, 0, 1.3, figur({ s: -1, mantel: "#e9dfcc", hose: "#5b6f8a", kopf: "lang", haar: "#b0682f", armV: [-.95, -3.1], armH: [-1.05, -2.94], klV: "fu-blu-arm",
              vorn: F(rumpfform(-1), "#e9dfcc") + F("M.5-3.4L-.44-3.5L-.66-2.6L-.78-1.1Q-.1-.9 .58-1.14L.56-2.6Z", "#6f9178") + F("M.5-3.4L.2-3.43L.26-2.6L.2-1.02Q.42-1.06 .58-1.14L.56-2.6Z", sch("#6f9178")) + L("M.3-3.4L.2-3.96M-.36-3.46L-.3-3.96", "#6f9178", .13),
              inHandH: L("M-1.1-2.3L-1.08-3", "#6f9a5c", .24) + F("M-1.64-3.3C-1.44-3.6-.84-3.6-.64-3.3L-1-2.8Z", "#7d9f5c") + L(BP(-1.5, -3.56, .25) + BP(-.8, -3.56, .25), D[0], .24) + L(BP(-1.16, -3.76, .28), WEISS, .27) + L(PKT(-1.16, -3.76) + PKT(-1.5, -3.56) + PKT(-.8, -3.56), GELB, .16) })
            // Strohhut mit Blüte
            + am(-.06, -4.73, 1, `<g transform="rotate(7)">` + F("M-1.2-.4C-.8-.24 .6-.2 1.1-.56Q1.3-.44 1.16-.3C.6-.0-.6-.06-1.2-.24Q-1.34-.34-1.2-.4Z", "#c9a45c") + F("M-.64-.4C-.66-.96-.3-1.14 .02-1.14C.4-1.14 .66-.94 .62-.44C.3-.3-.3-.26-.64-.4Z", "#e3c684") + F("M.1-1.14C.44-1.12 .66-.92 .62-.44Q.5-.38 .36-.36C.44-.7 .3-1 .1-1.14Z", "#c9a45c") + F("M-.65-.58Q0-.44 .64-.62L.62-.44C.3-.3-.3-.26-.64-.4Z", "#6f9178") + F(BL(-.42, -.66, .24), "#d8586a") + F(kreis(-.42, -.66, .08), GELB) + `</g>`))
          // Hummel
          + `<g class="fu-blu-hum"><g class="fu-wipp" style="--d:.5s;--h:-.16px">` + E(-.08, -.26, .2, .12, "#fff", `opacity=".8" transform="rotate(-24 -.08 -.26)"`) + E(.12, -.27, .18, .11, "#fff", `opacity=".8" transform="rotate(24 .12 -.27)"`) + E(0, 0, .32, .23, "#3a3230") + F("M-.1-.22Q.02-.24 .12-.21Q.18 0 .12 .21Q.02 .24-.1 .22Q-.04 0-.1-.22Z", GELB) + F("M.22-.16Q.32-.1 .32 0Q.32 .1 .22 .16Q.18 0 .22-.16Z", WEISS) + `</g></g>`; })(), .2),
    css: `.fu-blu-arm{animation:fu-blu-a 5s ease-in-out infinite}@keyframes fu-blu-a{0%,40%,70%,100%{transform:rotate(0deg)}48%,60%{transform:rotate(-9deg)}54%{transform:rotate(4deg)}}
.fu-blu-hum{animation:fu-blu-h 14s ease-in-out infinite}@keyframes fu-blu-h{0%,18%,100%{transform:translate(3.3px,-7.2px)}24%{transform:translate(1.6px,-5.6px)}30%{transform:translate(2.2px,-4.9px)}38%{transform:translate(.2px,-5.3px)}44%,54%{transform:translate(-1.2px,-5.9px)}62%{transform:translate(-3.4px,-5.7px)}74%{transform:translate(0,-5px)}86%{transform:translate(2.2px,-6.2px)}94%{transform:translate(3.3px,-7.2px)}}` },
  // Lastenrad mit zwei Kindern: eins hält das Windrad, eins verschläft die Fahrt
  { n: "lastenrad", ort: "ufer", platz: "ufer-weg",
    bild: fahrt(am(0, 0, 1.22, schatten(3.9, 1.5) + radler({ mantel: "#c98a4a", hose: "#4b5570", helm: "#f0ece3", haar: "#3a2c26", bart: "kurz", haut: HAUT[1], fahrzeug: lastenrad })), { von: 480, bis: 800, d: 30, v: -9, y: FUSS }), css: TRET },
].map(x => ({ ...x, bild: knapp(x.bild) }));
