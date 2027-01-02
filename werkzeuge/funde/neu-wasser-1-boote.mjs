// Kleine Boote und Badende auf dem Rhein (Teil von neu-wasser-1.mjs). Wasserlinie bei y = 0, um x = 0 gezeichnet.
import { f, am, dreh, fahrt, hinher, figur, kopfbild, armbild, hand, rumpfform, pfad, TINTE, HAUT, kreis, L, F, E } from "./hilfen.mjs";
import { pendel, aufWasser, spiegel, schaukel, treib, ring, kiel, tropfen, welle, wasserlinie, tretwerk, bootsrumpf, ruder, igel, ente, fisch } from "./teile.mjs";

// ---- Werkzeug ----
// K: weiche geschlossene Formen durch Punkte "x,y x,y …" (mehrere mit | getrennt); ein ! hinter dem Punkt macht eine Ecke
const punkte = t => t.trim().split(/\s+/).map(p => { const [x, y, w] = p.replace("!", "").split(",").map(Number); return { x, y, w, e: p.endsWith("!") }; });
const weich = P => { const n = P.length, q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e) return [0, 0];
    const d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`;
  for (let i = 0; i < n; i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36; d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }
  return pfad(d + "Z"); };
const G = (t, farbe, mehr) => F(t.split("|").map(x => weich(punkte(x))).join(""), farbe, mehr);
// Schlauch entlang einer Mittellinie "x,y,breite …" (Arm, Bein, Hals, Schwanz); Breite 0 = Spitze
const S = (t, farbe, mehr) => F(t.split("|").map(s => { const P = punkte(s), n = P.length, l = [], r = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / d * p.w / 2, ny = (b.x - a.x) / d * p.w / 2;
    if (!p.w) { l.push({ x: p.x, y: p.y, e: true }); return; } l.push({ x: p.x + nx, y: p.y + ny }); r.unshift({ x: p.x - nx, y: p.y - ny }); }); return weich([...l, ...r]); }).join(""), farbe, mehr);
const setz = (x, y, w, innen, g = 1) => `<g transform="translate(${x} ${y})${w ? ` rotate(${w})` : ""}${g === 1 ? "" : ` scale(${g})`}">${innen}</g>`;
// Was tiefer als t unter der Wasserlinie liegt, sieht man nicht
const bisWasser = (name, innen, t = 0) => `<clipPath id="fu-${name}-w"><path d="M-30 -40H30V${t}H-30Z"/></clipPath><g clip-path="url(#fu-${name}-w)">${innen}</g>`;
// Tiere auf Knie und Ball: ohne den Standschatten vom Ufer
const schwebt = t => t.replace(/<ellipse[^>]*opacity="\.12"[^>]*\/>/, "");
// Gischt mit ausgerissenen Enden: durchscheinende Fahne, fester Kern; flackert um (x, y)
const gischt = (name, x, y, fahne, kern) => dreh(`fu-${name}-gischt`, x, y, G(fahne, "#fff", `opacity=".72"`) + G(kern, "#fff"));
const GISCHT = name => `.fu-${name}-gischt{animation:fu-${name}-gischt .26s ease-in-out infinite alternate}@keyframes fu-${name}-gischt{from{transform:scale(.95,.86)}to{transform:scale(1.04,1.08)}}`;
// Zwei Glieder, deren Ende einer Bahn folgt (Hand am Paddel): Winkel in n Schritten vorab berechnet, 0 = hängt gerade nach unten, der Ellbogen bleibt unten.
// von = Schulter, lang = Länge je Glied, ort(t) = Ort der Hand für t = 0 … 1. Liefert die Regeln für die Klassen …-o und …-u.
const glied = (name, von, lang, ort, d, n = 12) => { const z = x => f(Math.round(x * 1800 / Math.PI) / 10), o = [], u = [];
  for (let i = 0; i <= n; i++) { const [x, y] = ort(i / n), dx = x - von[0], dy = y - von[1], q = Math.acos(Math.min(1, Math.hypot(dx, dy) / 2 / lang)), p = f(i / n * 100) + "%{transform:rotate("; o.push(p + z(Math.atan2(-dx, dy) + q) + "deg)}"); u.push(p + z(-2 * q) + "deg)}"); }
  return [["o", o], ["u", u]].map(([k, w]) => `.fu-${name}-${k}{animation:fu-${name}-${k} ${d}s linear infinite}@keyframes fu-${name}-${k}{${w.join("")}}`).join(""); };
// Kürzer schreiben: runde Linienenden einmal außen statt an jeder Linie, in den Pfaden .5 statt 0.5 und kein Leerzeichen vor einem Minus
const RUND = ` stroke-linecap="round" stroke-linejoin="round"`, kurz = x => ({ ...x, bild: `<g${RUND}>` + x.bild.replaceAll(RUND, "").replace(/ d="[^"]+"/g, d => d.replace(/\b0\./g, ".").replace(/ -/g, "-")) + "</g>" });
// Rücken des Rumpfs aus figur() im Schatten
const RUECKEN = "-.25,-4.05! -.66,-3.7 -.66,-3 -.6,-2.5 -.7,-1.9! -.2,-1.88! -.14,-2.5 -.2,-3.1 -.34,-3.6";

export default [
  // Tretboot der alten Schule: Sie strampelt. Er hat die Füße auf ihre Rückenlehne gelegt und isst Eis.
  (() => { const g = "#e8bb58", l = "#f4d78e", s = "#c79640", t = "#86683a", w = "#f8f3e9", ws = "#dcd7d4", wt = "#b7b6bc", haut = HAUT[0], hs = "#cdaa8c", hemd = "#4f8a8b", hemds = "#3d7073", hose = "#566178";
    const T = tretwerk("tretboot-t", [1.32, -1.2], [0, -2.05], .5), speichen = [0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180), q = Math.sin(a * Math.PI / 180), p = r => `${f(c * r)} ${f(q * r)}`; return [`M${p(-.9)}L${p(.9)}`, `M${p(-.98)}L${p(-.6)}M${p(.6)}L${p(.98)}`]; });
    const rad = L(speichen.map(x => x[0]).join(""), "#8b9197", .08) + `<circle r=".62" fill="none" stroke="#a7acb0" stroke-width=".1"/>` + L(speichen.map(x => x[1]).join(""), "#b5563f", .2) + F(kreis(0, 0, .16), "#5d6268");
    const er = am(-1.8, .03, .95, S(".8,-2.65,.32 1.2,-2.9,.3 1.62,-3.14,.22", hs) + G("1.5,-3.04 1.74,-3.04 1.84,-3.3 1.78,-3.7 1.62,-3.84 1.5,-3.68 1.54,-3.36", hs)
      + `<g transform="rotate(-36 0 -2)">` + F(rumpfform(), hemd) + G(RUECKEN, hemds) + `</g>`
      + G("-.82,-1.72 -.5,-2.12 .1,-2.36 .78,-2.74 1.04,-2.4 .5,-1.95 0,-1.66 -.5,-1.5", hose) + S(".8,-2.45,.36 1.12,-2.68,.34 1.5,-2.96,.24", haut) + G("1.36,-2.84 1.62,-2.86 1.72,-3.12 1.66,-3.52 1.5,-3.67 1.38,-3.5 1.42,-3.2", haut) + S(".8,-2.36,.12 1.2,-2.66,.1 1.55,-2.88,.06", hs)
      + setz(-1.33, -4.26, -16, kopfbild({ haar: "#6b4a35", kopf: "hut", hut: "#e9d9ae", bart: "kurz", hals: true }) + F("M.2 -.16H.64Q.68 .14 .46 .16Q.24 .16 .2 -.16Z", "#33313a") + L("M.22 -.12L-.1 -.1", "#33313a", .05))
      + dreh("fu-tretboot-eis", -.76, -3.55, F("M-.36 -3.74H.16L-.1 -2.96Z", "#d6a163") + F("M-.08 -3.74H.16L-.1 -2.96Z", "#b98348") + F(kreis(-.24, -3.9, .25), "#f6ecd2") + F(kreis(.05, -3.92, .24), "#df8f93") + F(kreis(-.1, -4.2, .25), "#eba9aa") + armbild({ von: [-.76, -3.55], bis: [-.1, -3.36], mantel: hemd, haut, kurzarm: true })));
    const sie = am(.72, .2, .95, T.bein("#4c4a5e", true, { schuh: "#efe8dc" }) + `<g class="fu-tretboot-nickt">` + figur({ sitzen: true, beine: "", schatten: false, mantel: "#cf6a55", kurzarm: true, haut: HAUT[1], haar: "#4a3328", kopf: "dutt", armV: [1.24, -3.2], armH: [1.2, -3.05], vorn: L("M1.72 -1.2L1.26 -3.24", "#8b9197", .13) + F(kreis(1.24, -3.32, .17), TINTE) }) + `</g>` + T.bein("#4c4a5e", false, { schuh: "#f6f1e7" }));
    return { n: "tretboot", ort: "wasser", platz: "wasser-*", zeit: "fs", wetter: "sb",
      bild: hinher(`<g style="--tp:1.3s">` + spiegel(4.9, .9) + kiel(-5.4, 3, .25, 1)
        + schaukel(G("1.5,-1.3! 3.2,-1.5 4.4,-1.72 5.15,-1.9! 5.28,-1.72 4.95,-1.1 4.3,-.5 3.5,-.2! 1.5,-.2!", wt)
          // Schaufelrad unter der Haube, darauf das Mainzer Rad
          + F("M-5.5 -.84A1.28 1.28 0 0 1 -2.94 -.84Z", t) + setz(-4.22, -.82, 0, dreh("fu-dreh", 0, 0, rad, "--d:2.6s"))
          + F("M-5.62 -.98A1.4 1.4 0 0 1 -2.82 -.98Z", g) + F("M-5.62 -.98A1.4 1.4 0 0 1 -4.22 -2.38A1.9 1.9 0 0 0 -4.9 -.98Z", s) + F("M-5.5 -1.5A1.4 1.4 0 0 1 -2.94 -1.5L-3.14 -1.4A1.2 1.2 0 0 0 -5.3 -1.4Z", l) + F(kreis(-4.2, -1.48, .46), "#c8102e") + `<circle cx="-4.2" cy="-1.48" r=".27" fill="none" stroke="${w}" stroke-width=".09"/>` + L("M-4.2 -1.75V-1.21M-4.43 -1.61L-3.97 -1.35M-4.43 -1.35L-3.97 -1.61", w, .07)
          // Bank und Sitz aus einem Guss
          + G("-3.1,-.9! -3.1,-1.5 -2.7,-1.66 -1.3,-1.66 -.74,-1.72 -.66,-2.2 -.72,-2.62 -.56,-2.8 -.34,-2.7 -.2,-2.1 .1,-1.68 .9,-1.6 1.3,-1.45 1.45,-.9!", g) + G("-3.1,-.9! -3.1,-1.34 -1.2,-1.36 -.5,-1.5 .2,-1.34 1.38,-1.2! 1.45,-.9!", s) + L("M-2.8 -1.6H-.8", l, .1)
          + F("M1.3 -1.3H2.4V-.9H1.3Z", t) + er + sie
          + G("2.3,-.9! 2.26,-1.5 2.45,-1.98 2.9,-2.06 3.4,-1.75 3.95,-1.4 4.4,-1.2!", g) + G("2.3,-.9! 2.26,-1.5 2.38,-1.86 2.62,-1.5 3,-1.25 4.4,-1.2!", s) + L("M3.2 -1.6V-2.4H4.24V-1.3", "#9aa0a5", .1)
          // naher Schwimmkörper
          + G("-3.5,-.6 -3.34,-.98 -2.6,-1.08 0,-1.08 2.6,-1.12 3.9,-1.32 4.75,-1.52! 4.9,-1.32 4.5,-.7 3.7,-.1 2.9,.2! -3,.2! -3.42,-.1", w) + G("-3.52,-.42 0,-.34 2.8,-.42 4.4,-.86! 4.2,-.5 3.7,-.1 2.9,.2! -3,.2! -3.42,-.1", ws) + F("M-3.5 -.76Q0 -.72 2.7 -.78Q3.9 -.9 4.84 -1.24L4.72 -1.02Q3.8 -.68 2.7 -.58Q0 -.52 -3.52 -.56Z", g) + L("M-4.22 -.82L-3.1 -.7", "#7d8389", .15), 3.2, 0, 1.3, .14)
        + tropfen(2, i => `--d:1.3s;--v:${f(-i * .65)}s;--x:${f(-.7 - i * .5)}px;--h:${f(-.9 - i * .4)}px;--o:.95`, -5.25, -.1, .15) + F(welle(-6.3, -3.2, .12, .62), "#fff", `opacity=".92"`) + wasserlinie(-3.3, 4.2, .1) + `</g>`, { von: -5, bis: 5, d: 64, y: 9 }),
      css: T.css.replace(/\.fu-kurbel\{[^}]*\}\.fu-kurbel \.fu-kurbel\{[^}]*\}/, "") + `
.fu-tretboot-nickt{transform-box:view-box;transform-origin:0px -2px;animation:fu-tretboot-nickt .65s ease-in-out infinite}@keyframes fu-tretboot-nickt{0%,100%{transform:rotate(5deg)}50%{transform:rotate(8deg)}}
.fu-tretboot-eis{animation:fu-tretboot-eis 5s ease-in-out infinite}@keyframes fu-tretboot-eis{0%,24%,62%,100%{transform:rotate(0deg)}34%,38%,46%,52%{transform:rotate(-13deg)}42%{transform:rotate(-8deg)}}` }; })(),
  // Schlauchboot mit Außenborder: hinten der Kapitän, vorn die Galionsfigur
  (() => { const g = "#de804c", l = "#eeab80", s = "#bd6339", t = "#8c452c", st = "#4a4f57", fell = "#b27d4e", fl = "#ecdcc4", fd = "#7a4f30", weste = "#e7c157";
    const ohr = (farbe, w) => dreh("fu-schlauchboot-ohr", .72, -2.62, G(".9,-2.78 .5,-3.02 0,-3.14 -.5,-3 -.68,-2.72 -.3,-2.6 .2,-2.42 .62,-2.34", farbe), w);
    const hundchen = am(2.35, -1.3, 1, pendel(-1.3, -.5, S("-1.2,-.4,.34 -1.75,-.95,.28 -1.95,-1.6,.2 -1.85,-2,0", fell), 14, .2) + ohr("#5f3c25", "animation-delay:-.1s")
      + G("-1.5,.5! -1.6,-.4 -1.2,-1 -.45,-1.5 .2,-1.75 .8,-1.5 .98,-.9 .85,-.2 .7,.5!", fell) + G("-1.1,.5! -1.2,-.5 -.88,-1.16 -.3,-1.58! .14,-1.2 .36,-.6 .42,0 .42,.5!", weste) + G("-1.1,.5! -1.2,-.5 -.88,-1.16 -.62,-.5 -.5,.5!", "#c49a3a") + L("M-.02 -1.35Q.2 -.5 .16 .4M-.95 -1.14Q-.82 -1.5 -.5 -1.46", "#8d6c2c", .11)
      + S(".5,-.95,.5 .95,-.62,.34 1.4,-.66,.3 1.62,-.62,.26", fell) + G("0,-1.5 .1,-2.1 .3,-2.55 .7,-2.85 1.15,-2.85 1.42,-2.62 1.85,-2.5 2.15,-2.42 2.22,-2.2 2.05,-2 1.6,-1.95 1.25,-1.85 1.05,-1.5 .8,-1.2", fell) + G("1.35,-2.34 1.8,-2.36 2.22,-2.26 2.05,-2 1.6,-1.95 1.25,-1.85 1.1,-1.5 .95,-1.2 .7,-1.5 1.05,-2.05", fl)
      + G("1.95,-2 1.72,-1.72 1.35,-1.56 1.18,-1.7 1.4,-1.9", "#d4838a") + F(kreis(2.14, -2.42, .14, .12), TINTE) + L("M1.14 -2.46Q1.27 -2.6 1.42 -2.46", TINTE, .08) + ohr(fd, ""));
    const kapitaen = am(-1.75, .78, .95, figur({ sitzen: true, beine: "", schatten: false, mantel: "#3f5a78", haar: "#c9c4bb", bart: true, kopf: "kurz", armV: [.9, -2.35], armH: [-1.4, -2.72] })
      + setz(.08, -4.66, 0, G("-.68,-.4 -.86,-.78 -.45,-1.06 .2,-1.12 .78,-.94 .68,-.44! 0,-.6", "#faf6ee") + G("-.68,-.4 -.86,-.78 -.45,-1.06 -.5,-.7 -.36,-.52", "#d6d5d8") + F("M-.67 -.24Q0 -.44 .66 -.32L.68 -.52Q0 -.66 -.69 -.44Z", "#2f3a4d") + F("M.44 -.36Q.86 -.36 1.06 -.08Q.76 -.2 .44 -.18Z", "#2c2a2e") + F(kreis(.34, -.48, .1), "#d9b052")));
    return { n: "schlauchboot", ort: "wasser", platz: "wasser-weg",
      bild: fahrt(spiegel(4.6, .9) + kiel(-4.4, 7, .3, 3) + gischt("schlauchboot", -4.1, .2, "-4,.25! -5,-.6 -6.1,-1.2 -7.2,-1.15! -6.5,-.8 -7.3,-.45! -6.3,-.3 -6.9,.1! -5.6,.22", "-4,.25! -5,-.3 -6.2,-.6! -5.7,-.25 -6.2,.08! -5.2,.25")
        + `<g class="fu-schlauchboot-huepft">`
          + F("M-4.35 -1.9H-3.85L-3.95 -.6L-4 .5H-4.4L-4.35 -.6Z", "#3a3f46") + F("M-4.1 -1.75H-3.3V-1.4H-4.1Z", "#666c74")
          // fernes Wulst, Spiegel
          + G("-4.3,-1.2! -3.7,-1.7 -2,-1.78 .8,-1.82 2.4,-2 3.5,-2.42 4.25,-2.74 4.78,-2.74 5.02,-2.4 4.7,-2! 3,-1.2! -4,-.9!", s) + S("-3.6,-1.62,.1 -2,-1.7,.12 .8,-1.74,.12 2.4,-1.92,.12 3.5,-2.34,.1 4.3,-2.66,.06", g) + F("M-3.5 -1H-3.2V-2H-3.5Z", "#8a6a48")
          + kapitaen + L("M-3.75 -2.06L-3.05 -1.84", "#3a3f46", .18) + L("M-3.3 -1.92L-3 -1.82", "#2c2a2e", .26) + hand({ x: -3.08, y: -1.85, u: [-1, .4] })
          + G("-4.95,-2.1 -4.92,-2.62 -4.5,-2.86 -3.85,-2.78 -3.62,-2.45 -3.66,-2 -4.25,-1.84", st) + G("-4.92,-2.62 -4.5,-2.86 -3.85,-2.78 -3.7,-2.56 -4.3,-2.62", "#737a83") + F("M-4.94 -2.4L-3.63 -2.42V-2.26L-4.95 -2.22Z", "#c8102e")
          + hundchen
          // nahes Wulst: prall, mit Naht, Ventil und Leine
          + G("-4.8,-.8! -3.95,-1.24 -2.2,-1.32 .6,-1.34 2.2,-1.5 3.4,-1.94 4.3,-2.42 4.86,-2.5 5.02,-2.2 4.72,-1.6 3.9,-.85 2.7,-.3 1.2,-.06 -2,-.02 -3.95,-.18", g) + G("-3.9,-1.12 -2.2,-1.22 .6,-1.24 2.2,-1.4 3.4,-1.84 4.3,-2.32 4.78,-2.38 4.3,-2.08 3.3,-1.56 2.1,-1.18 .6,-1.02 -2.2,-1 -3.85,-.96", l)
          + G("-4.8,-.8! -3.9,-.58 -2,-.46 1.2,-.52 2.6,-.74 3.8,-1.3 4.95,-2.3 5.02,-2.2 4.72,-1.6 3.9,-.85 2.7,-.3 1.2,-.06 -2,-.02 -3.95,-.18", s) + G("-3.7,-.14! -2,-.2 1.2,-.24 2.6,-.46 3.8,-1! 2.7,-.3 1.2,-.06 -2,-.02", t)
          + L("M-2.55 -1.3Q-2.2 -.7 -2.5 -.06M1.5 -1.4Q1.95 -.8 1.6 -.14", s, .07) + L("M-3.5 -.92Q-2.75 -.3 -2 -.92Q-1.25 -.3 -.5 -.92Q.25 -.3 1 -.94Q1.8 -.44 2.4 -1.14Q3.2 -.9 3.6 -1.62", "#f7efdf", .1) + F([[-3.5, -.92], [-2, -.92], [-.5, -.92], [1, -.94], [2.4, -1.14], [3.6, -1.62]].map(p => kreis(...p, .15)).join(""), t)
        + `</g>` + G("-.6,.24! .7,-.24 1.7,-.82 3,-1.06! 2.5,-.66 3.4,-.36! 2.6,-.12 3.1,.24! 1.2,.36", "#fff", `opacity=".92"`) + tropfen(3, i => `--d:.8s;--v:${f(-i * .27)}s;--x:-1.9px;--h:${f(-1.1 - i * .3)}px;--o:.95`, 3.3, -.3, .17) + wasserlinie(-3.8, .8, .14), { von: 505, bis: 775, d: 22, y: 8.5 }),
      css: `.fu-schlauchboot-huepft{transform-box:view-box;transform-origin:-3.6px 0px;animation:fu-schlauchboot-huepft 1.5s ease-in-out infinite}@keyframes fu-schlauchboot-huepft{0%,100%{transform:translate(0,0) rotate(-5deg)}28%{transform:translate(0,-.16px) rotate(-8deg)}50%{transform:translate(0,.04px) rotate(-4deg)}74%{transform:translate(0,-.08px) rotate(-6.5deg)}}
.fu-schlauchboot-ohr{animation:fu-schlauchboot-ohr .2s ease-in-out infinite alternate}@keyframes fu-schlauchboot-ohr{from{transform:rotate(-9deg) scale(1,1)}to{transform:rotate(13deg) scale(.94,.84)}}
${GISCHT("schlauchboot")}` }; })(),
  // Angler im Kahn. Der Schwimmer zuckt, die Rute fährt hoch, ein Fischlein hängt dran und darf zurück. Hinter ihm reckt der Reiher jedes Mal umsonst den Hals.
  // Die Schnur hängt als eigene Gruppe an der Rutenspitze und dreht sich genau gegen Rute und Oberkörper: So bleibt sie in jeder Phase senkrecht an der Spitze.
  (() => { const H = [1.2, -2.85], R = [6.4, -4.7], g = "#9fadb9", s = "#7f8e9c", d = "#4d5865", hell = "#eef0ef", sw = "#33363f";
    const PH = [[0, 0, 0], [35, 0, 0], [37, 1.5, 3], [41, -5, -33], [45, -4, -29], [60, -4, -30], [73, 0, 0], [100, 0, 0]], kf = (n, w) => `@keyframes fu-ruderboot-${n}{${PH.map(([p, a, b]) => `${p}%{transform:rotate(${w(a, b)}deg)}`).join("")}}`;
    const angel = dreh("fu-ruderboot-rute", ...H, L(`M${f(H[0] - .9)} ${f(H[1] + .32)}L${R[0]} ${R[1]}`, "#6b4c30", .1) + L(`M${f(H[0] - .9)} ${f(H[1] + .32)}L${f(H[0] + .5)} ${f(H[1] - .18)}`, "#3b3430", .19) + F(kreis(H[0] + .36, H[1] + .1, .2), "#5a5f66")
      + dreh("fu-ruderboot-schnur", ...R, dreh("fu-ruderboot-pendelt", ...R, L(`M${R[0]} ${R[1]}V-.9`, "#f6f3ec", .05) + setz(R[0], -.08, -90, fisch({ farbe: "#7f9cae", takt: .16 }), .56) + `<g class="fu-ruderboot-zuckt">` + L(`M${R[0]} -2.1V-1.7`, "#c8102e", .09) + F(kreis(R[0], -1.5, .25), "#fdfcf9") + F(`M${f(R[0] - .25)} -1.5a.25 .25 0 0 1 .5 0Z`, "#c8102e") + `</g>`)));
    const mann = dreh("fu-ruderboot-lehnt", 0, -2, figur({ sitzen: true, beine: "", schatten: false, mantel: "#78845c", haar: "#b9b3a8", bart: "kurz", kopf: "hut", hut: "#8d8160", haut: HAUT[0], armV: H, armH: [.9, -2.72], vorn: G("-.66,-3.5 -.4,-3.86! -.1,-3.2 .1,-2.6 .08,-1.9! -.7,-1.96! -.6,-2.6", "#5f6a47") + F("M.18 -3.3H.56V-2.95H.18ZM.16 -2.62H.6V-2.2H.16Z", "#5f6a47") + angel }));
    const reiher = am(-4.45, -1.14, .95, L("M-.1 0V-1.2M-.3 0H.16", "#85744a", .11) + L("M.28 0V-1.2M.08 0H.56", "#a08c58", .12)
      + G("-1.55,-.75! -.95,-1.5 -.2,-2.1 .5,-2.38 .9,-2.1 .82,-1.5 .35,-1.08 -.4,-1", g) + G(".86,-1.8 .82,-1.5 .35,-1.08 -.4,-1 -.9,-.98 -.1,-1.3 .5,-1.6", hell)
      + dreh("fu-ruderboot-hals", .7, -2.05, S(".55,-1.95,.66 1.02,-2.35,.44 .96,-2.85,.32 .74,-3.3,.28 .88,-3.8,.32", hell) + L("M1.16 -2.55V-2.8M1.02 -3.06L.94 -3.26", sw, .1))
      + G(".6,-2.2 .1,-2.14 -.6,-1.66 -1.55,-.72! -.9,-.98! -.75,-.84! -.1,-1.16 .5,-1.6", s) + G("-.7,-1.5 -1.55,-.72! -.9,-.98! -.75,-.84! -.3,-1.05 -.45,-1.3", d)
      + `<g class="fu-ruderboot-kopf">` + F("M1.25 -4.04L2.72 -3.74L1.28 -3.66Z", "#dca546") + F("M1.25 -3.84L2.72 -3.74L1.28 -3.66Z", "#b47f30") + G(".62,-3.74 .7,-4.06 1.02,-4.2 1.34,-4.06 1.5,-3.84 1.28,-3.66 .9,-3.6", hell) + G("1.3,-4.04 1,-4.12 .62,-3.96 .1,-3.6! .4,-3.66 .16,-3.34! .6,-3.66 .95,-3.9", sw) + F(kreis(1.2, -3.9, .08), sw) + `</g>`);
    return { n: "ruderboot", ort: "wasser", platz: "wasser-*", wetter: "sbr",
      bild: aufWasser(treib(`<g transform="translate(-.4 0)">` + `<g transform="translate(-1.2 0)">` + spiegel(4.2, .9) + `</g>` + `<path class="fu-ruderboot-ring" fill="#fff" fill-rule="evenodd" d="${kreis(5.6, .1, 1.2, .32)}${kreis(5.6, .07, 1.05, .24)}"/>`
        + bisWasser("ruderboot", schaukel(am(-1.2, 0, 1, bootsrumpf({ laenge: 7.6, hoehe: 1.15, farbe: "#a26d3e", innen: am(.4, 1.5, 1, mann) })) + reiher + ruder({ x: -1, y: -.98, winkel: 161, lang: 4.1 }), 3.6, 0, .9, .12), .24) + wasserlinie(-4.6, 1.6, .12) + `</g>`, 3, 30), 9),
      css: `.fu-ruderboot-lehnt{animation:fu-ruderboot-lehnt 10s ease-in-out infinite}${kf("lehnt", a => a)}.fu-ruderboot-rute{animation:fu-ruderboot-rute 10s ease-in-out infinite}${kf("rute", (a, b) => b)}.fu-ruderboot-schnur{animation:fu-ruderboot-schnur 10s ease-in-out infinite}${kf("schnur", (a, b) => f(-a - b))}
.fu-ruderboot-pendelt{animation:fu-ruderboot-pendelt 10s ease-in-out infinite}@keyframes fu-ruderboot-pendelt{0%,37%,72%,100%{transform:rotate(0deg)}41%{transform:rotate(7deg)}46%{transform:rotate(-6deg)}51%{transform:rotate(4deg)}56%{transform:rotate(-3deg)}61%{transform:rotate(1deg)}}
.fu-ruderboot-zuckt{animation:fu-ruderboot-zuckt 10s ease-in-out infinite}@keyframes fu-ruderboot-zuckt{0%,22%,26%,31%,37%,100%{transform:translate(0,0)}24%{transform:translate(0,.22px)}28%{transform:translate(0,.34px)}33%{transform:translate(0,.42px)}}
.fu-ruderboot-ring{transform-box:fill-box;transform-origin:50% 50%;animation:fu-ruderboot-ring 10s ease-out infinite}@keyframes fu-ruderboot-ring{0%,23%{transform:scale(.25);opacity:0}24%{transform:scale(.25);opacity:.9}35%{transform:scale(1.1);opacity:0}37%{transform:scale(.3);opacity:0}38%{transform:scale(.3);opacity:1}54%,69%{transform:scale(1.35);opacity:0}70%{transform:scale(.3);opacity:0}71%{transform:scale(.3);opacity:.9}88%,100%{transform:scale(1.3);opacity:0}}
.fu-ruderboot-hals{animation:fu-ruderboot-hals 10s ease-in-out infinite}@keyframes fu-ruderboot-hals{0%,38%,84%,100%{transform:scale(1.25,.42)}43%,64%{transform:scale(1,1)}}
.fu-ruderboot-kopf{transform-box:view-box;transform-origin:.9px -3.8px;animation:fu-ruderboot-kopf 10s ease-in-out infinite}@keyframes fu-ruderboot-kopf{0%,20%,38%,84%,100%{transform:translate(.05px,1.01px) rotate(10deg)}28%{transform:translate(.05px,1.01px) rotate(2deg)}43%,56%{transform:translate(0,0) rotate(0deg)}64%{transform:translate(0,0) rotate(16deg)}}` }; })(),
  // Zu zweit im Wanderkajak, die Paddel im gleichen Takt. Am Heck schwimmt an der Schnur eine Flasche Rheinhessen hinterher: So bleibt sie kühl.
  (() => { const C = [1.45, -2.95], LANG = 2.75, D = 2.4, dunkel = "#3d4858", rot = "#d0664f", ort = t => { const w = (t * 2 + .555) * Math.PI; return [2.3 * Math.cos(w), 2.5 * Math.sin(w) - .5 * Math.cos(w)]; }, griff = k => t => ort(t).map((v, i) => C[i] + k * .24 * v), N = [.46, -3.67], W = [.24, -3.62];
    let vor = -1e9, pk = ""; for (let i = 0; i <= 12; i++) { const [x, y] = ort(i / 12); let a = Math.atan2(y, x) * 180 / Math.PI; while (a < vor) a += 360; vor = a; pk += `${f(i / .12)}%{transform:rotate(${f(a)}deg) scale(${f(Math.hypot(x, y) / LANG)},1)}`; }
    // Paddel in zwei Hälften: die ferne hinter Boot und Körper, die nahe davor. In der Seitenansicht kreisen die Blätter, verkürzt je nach Lage.
    const haelfte = (fern, farbe) => dreh("fu-kajak-paddel", ...C, `<use href="#fu-kajak-p" color="${farbe}" transform="translate(${C.join(" ")})${fern ? " rotate(180)" : ""}"/>`);
    const arm = (k, [x, y], lang, m, ms, haut, fern) => dreh(`fu-kajak-${k}-o`, x, y, dreh(`fu-kajak-${k}-u`, x, y + lang, hand({ x, y: y + 2 * lang, u: [0, 1], haut, fern }) + F(pfad("M-.21 0A.21 .21 0 0 1 .21 0L.17 .7H-.17Z", 1, x, y + lang), m) + (fern ? "" : F(pfad("M-.21 0A.21 .21 0 0 1 -.02 -.2L-.04 .7H-.17Z", 1, x, y + lang), ms))) + F(pfad(`M-.26 0A.26 .26 0 0 1 .26 0L.21 ${lang}A.21 .21 0 0 1 -.21 ${lang}Z`, 1, x, y), m) + (fern ? "" : F(pfad(`M-.26 0A.26 .26 0 0 1 -.02 -.25L-.03 ${f(lang + .2)}A.21 .21 0 0 1 -.21 ${lang}Z`, 1, x, y), ms)));
    const LEUTE = [[-2.5, "#4c8089", "#3b6770", HAUT[3], { kopf: "kappe", hut: "#f1eadc", haar: "#2f2926", bart: "kurz" }], [1.3, "#9c6f8b", "#7f5671", HAUT[0], { kopf: "zopf", haar: "#8a4b30", band: "#3d4858" }]];
    const sitzt = ([x, m, ms, haut, k]) => am(x, 1.28, .9, `<g transform="rotate(5 0 -1.9)">` + F(rumpfform(), m) + G(RUECKEN, ms) + F("M-.68 -3.5Q-.6 -3.76 -.42 -3.86L-.2 -3.3L.1 -3.3L.34 -3.88Q.6 -3.76 .67 -3.5L.63 -2.3H-.62Z", dunkel) + F("M.2 -3.44L.36 -3.84Q.6 -3.74 .66 -3.5L.63 -2.3H.2Z", "#56647a") + L("M-.64 -2.86Q0 -2.74 .64 -2.88", "#e9dfcc", .1) + kopfbild({ x: .08, y: -4.66, haut, hals: true, ...k }) + `</g>`);
    const decke = x => F(pfad(`M-.52 -1.28Q-.62 -.95 -1 -.84Q.05 -.5 1.1 -.86Q.76 -.96 .68 -1.32Q.05 -1.2 -.52 -1.28Z`, 1, x), "#2f3947") + F(pfad(`M.3 -1.25Q.4 -.9 .62 -.72Q.9 -.77 1.1 -.86Q.76 -.96 .68 -1.32Z`, 1, x), "#475468") + `<path fill="none" stroke="#93402f" stroke-width=".1" d="${pfad("M-1.02 -.85Q.05 -.48 1.12 -.87", 1, x)}"/>`;
    return { n: "kajak", ort: "wasser", platz: "wasser-weg", zeit: "fsh",
      bild: fahrt(`<defs><g id="fu-kajak-p">` + L("M0 0H1.8", "#4f4a46", .14) + F("M1.6 -.07C1.8 -.26 2 -.34 2.3 -.33C2.6 -.31 2.75 -.17 2.75 .03C2.75 .21 2.6 .3 2.34 .3C2 .3 1.8 .2 1.6 .07Z", "currentColor") + F("M1.6 .07L2.72 .12C2.66 .24 2.55 .3 2.34 .3C2 .3 1.8 .2 1.6 .07Z", "#3a2a20", `opacity=".2"`) + `</g></defs>` + spiegel(5.6, .8) + kiel(-5.2, 5, .2, 2)
        // Flasche im Schlepp
        + `<path fill="#1f4666" opacity=".14" d="${welle(-9.7, -6.9, .3, .34)}"/>` + `<g class="fu-wipp" style="--d:1.1s;--h:.1px">` + L("M-5.7 -.92Q-6.5 .3 -7.5 -.3", "#f3ead8", .07) + bisWasser("kajak", setz(-9.5, .2, 77, F("M-.07 -1.94H.07V-1.66H-.07Z", "#d2a877") + F("M-.24 0V-.8C-.24 -1.08 -.1 -1.2 -.09 -1.44V-1.72H.09V-1.44C.1 -1.2 .24 -1.08 .24 -.8V0Z", "#4f7d5c") + F("M-.24 0V-.8C-.24 -1.08 -.1 -1.2 -.09 -1.44V-1.72H-.02V-1.4C-.04 -1.1 -.13 -1 -.13 -.76V0Z", "#3b6248") + F("M-.24 -.74H.24V-.22H-.24Z", "#f6efdf") + F("M-.1 -.42A.13 .13 0 0 1 .16 -.42Z", "#c8102e"), 1.25), .2) + `</g>` + F(welle(-10, -7.2, .22, .2), "#fff", `opacity=".9"`)
        + schaukel(bisWasser("kajak3", LEUTE.map(([x, , ms, haut]) => am(x, 1.28, .9, haelfte(1, "#c08f3c") + arm("f", W, .9, ms, ms, haut, true))).join("")) + LEUTE.map(sitzt).join("")
          // schlanker Rumpf: farbiges Deck, heller Bauch, Luken, Gummileine
          + G("-5.8,-.98! -5,-.6 -3.2,-.4 0,-.33 3.2,-.42 5,-.7 5.95,-1.2! 5.4,-.45 4.7,-.02 3.9,.14! -4.1,.14! -4.9,-.06 -5.45,-.5", "#f6efe3") + G("-5.52,-.6 -3.2,-.12 0,-.05 3.2,-.12 5.5,-.62 4.7,-.02 3.9,.14! -4.1,.14! -4.9,-.06", "#d3ced0")
          + G("-5.8,-.98! -4.8,-.84 -3.4,-.8 -1.5,-.84 .5,-.84 2.6,-.9 4.4,-.96 5.95,-1.2! 5,-.7 3.2,-.42 0,-.33 -3.2,-.4 -5,-.6", rot) + G("-5.7,-.97! -4.8,-.84 -3.4,-.8 -1.5,-.84 .5,-.84 2.6,-.9 4.4,-.96 5.85,-1.19! 4.5,-.85 2.6,-.74 .5,-.67 -1.5,-.67 -3.4,-.64", "#e28e78") + L("M-5.7 -.95Q-3.4 -.34 0 -.33Q3.6 -.36 5.85 -1.16", "#93402f", .07)
          + E(-4.4, -.73, .46, .08, dunkel) + E(4.25, -.85, .46, .08, dunkel) + L("M2.85 -.86L3.4 -.62M3.4 -.88L2.85 -.6", "#f6efe3", .06) + LEUTE.map(([x]) => decke(x)).join("")
          + bisWasser("kajak2", LEUTE.map(([x, m, ms, haut]) => am(x, 1.28, .9, haelfte(0, "#f0bf5e") + arm("n", N, .88, m, ms, haut))).join(""), .42), 2.8, 0, .7, .1)
        + LEUTE.map(([x]) => `<path class="fu-kajak-ring" style="animation-delay:-.53s" fill="#fff" fill-rule="evenodd" d="${kreis(x + 1.6, .4, .95, .25)}${kreis(x + 1.6, .37, .82, .18)}"/>`).join("") + LEUTE.map(([x]) => F(kreis(x - .6, -.5, .08, .12) + kreis(x - .25, -.35, .06, .09), "#fff", `class="fu-kajak-tropf"`)).join("") + wasserlinie(-4, 3.8, .14), { von: 505, bis: 785, d: 36, y: 10 }),
      css: `.fu-kajak-paddel{animation:fu-kajak-paddel ${D}s linear infinite}@keyframes fu-kajak-paddel{${pk}}${glied("kajak-n", N, .88, griff(1), D)}${glied("kajak-f", W, .9, griff(-1), D)}
.fu-kajak-ring{transform-box:fill-box;transform-origin:50% 50%;animation:fu-kajak-ring ${D}s ease-out infinite}@keyframes fu-kajak-ring{0%,10%{transform:translate(.8px,0) scale(.3);opacity:0}16%{opacity:.9}60%,100%{transform:translate(-4.6px,0) scale(1.25);opacity:0}}
.fu-kajak-tropf{animation:fu-kajak-tropf ${D}s ease-in infinite}@keyframes fu-kajak-tropf{0%,16%{transform:translate(0,0);opacity:0}20%{transform:translate(0,0);opacity:1}34%{transform:translate(-.3px,.8px);opacity:1}35%,100%{transform:translate(-.3px,.8px);opacity:0}}` }; })(),
  // Der Weihnachtsmann hat Sommerurlaub: Hawaiihemd, Sonnenbrille, der Bart im Fahrtwind. Den Sack hat er trotzdem dabei, festgezurrt.
  (() => { const g = "#3f7683", l = "#6c9fa8", s = "#2d5a66", w = "#f7f3ea", ws = "#d3d5d9", sitz = "#413e45", hemd = "#e0ab4d", hemds = "#ba8635", haut = HAUT[4], hs = "#c29479", jute = "#b18b60", js = "#8c6945", jl = "#cba97d", rot = "#c8102e", rots = "#990f29", bart = "#fbf9f5", barts = "#d3d7df", stahl = "#39424b";
    const punkt = (x, y) => `M${f(x)} ${f(y)}h0`, bluete = (x, y) => punkt(x - .1, y) + punkt(x + .1, y) + punkt(x, y - .1) + punkt(x, y + .1), ORTE = [[.48, -3.38], [.08, -3], [.64, -2.72], [-.34, -2.55], [.2, -2.28], [-.42, -3.3]];
    const mann = am(-.72, 0, .95, `<g transform="rotate(12 0 -2)">`
      + figur({ sitzen: true, beine: "", schatten: false, mantel: hemd, kurzarm: true, haut, kopf: "glatze", armV: [1.32, -3.58], armH: [1.36, -3.46], vorn: G(".3,-3.6 .72,-3.3 .98,-2.7 .86,-2.1 .5,-1.88! -.1,-1.88! 0,-2.8", hemd) + G(".3,-1.9! .5,-1.88! .86,-2.1 .98,-2.6 .7,-2.25 .3,-2.05", hemds) + L(ORTE.map(p => bluete(...p)).join(""), "#fbf3e2", .19) + L(ORTE.map(p => punkt(...p)).join(""), "#c8603f", .12) })
      // Mütze und Bart wehen nach hinten, Sonnenbrille
      + setz(.08, -4.66, 0, dreh("fu-jetski-zipfel", -.4, -.8, G("-.3,-1.16 -1,-1.2 -1.75,-1.02 -2.3,-1.06! -2.28,-.76 -1.7,-.66 -1.1,-.62 -.5,-.5", rot) + G("-2.28,-.76 -1.7,-.66 -1.1,-.62 -.5,-.5 -.4,-.72 -1.1,-.8 -1.75,-.82 -2.3,-.92!", rots) + F(kreis(-2.42, -.9, .27), bart) + F("M-2.68 -.84A.27 .27 0 0 0 -2.16 -.84Q-2.4 -.72 -2.68 -.84Z", barts))
        + G("-.66,-.3 -.62,-.78 -.3,-1.16 .12,-1.16 .5,-.9 .62,-.5! 0,-.5", rot) + G("-.66,-.3 -.62,-.78 -.3,-1.16 -.2,-.8 -.3,-.5", rots) + S("-.68,-.14,.24 -.36,-.4,.3 .14,-.54,.3 .62,-.42,.24", bart) + G("-.62,-.1 -.66,.2 -.44,.44 -.2,.3 -.3,-.14", barts) + F(kreis(.72, .05, .12), "#dd9a80")
        + dreh("fu-jetski-bart", .35, .35, G("-.16,-.14! .06,.12 .36,.2 .68,.26! .74,.5 .52,.78 0,.9 -.55,.96 -1.2,1.22 -1.95,1.1! -1.5,.92 -1.82,.58! -1.1,.6 -.6,.46 -.32,.2", bart) + G(".72,.56 .52,.78 0,.9 -.55,.96 -1.2,1.22 -1.95,1.1! -1.2,1 -.5,.72 .1,.68", barts)) + G(".24,.24 .48,.1 .8,.24 .62,.38 .34,.38", bart)
        + F("M.18 -.18H.66Q.7 .14 .46 .16Q.22 .16 .18 -.18Z", "#2c2a2e") + L("M.2 -.14L-.12 -.1", "#2c2a2e", .06)) + `</g>`
      // kurze Hose, nacktes Bein, Badelatsche
      + S(".82,-1.92,.42 1,-1.62,.42 .84,-1.16,.36 .74,-.84,.26", haut) + S(".72,-1.72,.14 .84,-1.5,.14 .7,-1.12,.12 .66,-.9,.08", hs) + G(".56,-.94 .9,-.96 1.3,-.76 1.36,-.62 .58,-.62", haut) + F("M.5 -.66H1.42V-.55H.5Z", rot) + L("M.98 -.66L1.1 -.84", rot, .1) + S("-.1,-1.98,.68 .45,-2,.66 .9,-1.92,.56", "#5d7594") + S("-.1,-1.76,.2 .45,-1.76,.2 .86,-1.7,.14", "#465b77"));
    const paeckchen = (x, y, w, c, band) => setz(x, y, w, F("M-.38 -.44H.38V.5H-.38Z", c) + F("M-.07 -.44H.1V.5H-.07Z", band) + G("0,-.44 -.3,-.72 -.36,-.5|0,-.44 .3,-.72 .36,-.5", band));
    const sack = paeckchen(-2.78, -3.36, -12, "#f4ecdc", rot) + paeckchen(-2.02, -3.4, 11, "#7fa7a0", "#f4ecdc") + G("-3.2,-1.7! -3.4,-2.4 -3.24,-3 -3.06,-3.26! -2.4,-3.1 -1.7,-3.26! -1.5,-2.9 -1.4,-2.3 -1.54,-1.7!", jute) + G("-3.2,-1.7! -3.4,-2.4 -3.24,-3 -3.06,-3.26! -2.9,-2.9 -2.95,-2.2 -2.7,-1.7!", js) + S("-3.14,-3.22,.2 -2.75,-3.1,.26 -2.1,-3.1,.26 -1.64,-3.22,.2", jl) + F("M-2.3 -2.55L-1.85 -2.6L-1.8 -2.15L-2.26 -2.1Z", jl) + L("M-3.36 -2.1Q-2.4 -1.9 -1.42 -2.1M-2.62 -1.7Q-2.76 -2.5 -2.58 -3.2", stahl, .11);
    return { n: "jetski", ort: "wasser", platz: "wasser-weg", zeit: "s", stufe: 2, wetter: "sb",
      bild: fahrt(spiegel(3.6, .9) + kiel(-3.2, 9, .35)
        + gischt("jetski", -3.1, .2, "-3,.25! -4,-.9 -5.2,-1.9 -6.9,-2.4! -6.1,-1.8 -7.1,-1.4! -6,-1.1 -6.9,-.5! -5.5,-.35 -6,.1! -4.6,.28", "-3,.25! -4.1,-.5 -5.3,-1.1 -6.3,-1.2! -5.5,-.7 -6,-.3! -4.9,-.1 -5,.22!") + tropfen(3, i => `--d:.8s;--v:${f(-i * .27)}s;--x:-2.6px;--h:${f(-1.2 - i * .5)}px;--o:.95`, -4.6, -.9, .2)
        + `<g class="fu-jetski-huepft">`
          + G("-3.3,-.7! -3.38,-.25 -3.05,.18! .6,.2 1.9,-.1 3,-.75 3.9,-1.52! 2.7,-1.2 .8,-.86 -1.2,-.76", w) + G("-3.38,-.28 -3.05,.18! .6,.2 1.9,-.1 3,-.75 3.9,-1.52! 2.9,-.96 1.7,-.44 .5,-.22 -1.5,-.2", ws) + F("M-3.5 -.35H-3.2V.02H-3.5Z", sitz)
          + G("-3.3,-.74! -3.24,-1.1 -2.5,-1.24 -1.2,-1.2 -.2,-1.12 .35,-1.4 .7,-2 1,-2.5 1.4,-2.76 1.88,-2.62 2.4,-2.2 3.15,-1.82 3.9,-1.52! 2.7,-1.2 .8,-.88 -1.2,-.78", g) + G("1,-2.5 1.4,-2.76 1.88,-2.62 2.4,-2.2 3.15,-1.82 3.75,-1.56! 2.7,-1.72 1.9,-2.06 1.3,-2.3", l) + G("-2.9,-.92 -1.2,-1.04 -.1,-1 .4,-1.2 .7,-1.7 .9,-1.3 .7,-.96 -1.2,-.84 -2.8,-.82", s) + G("1.15,-1.34! 2.2,-1.5 3.3,-1.56! 2.4,-1.3 1.2,-1.1!", w) + L("M-3.3 -.74Q-1 -.82 .8 -.9Q2.6 -1.2 3.82 -1.52", stahl, .12)
          + G("-3.2,-1.15! -3.25,-1.55 -2.95,-1.76 -2,-1.76 -1.6,-1.64 -.6,-1.62 .2,-1.74 .72,-2! .45,-1.4 -.1,-1.14", sitz) + L("M-3 -1.64L-2 -1.66L-1.5 -1.55H-.6L.2 -1.66", "#625e68", .1)
          + sack + L("M1.2 -2.6L.86 -3.06", stahl, .2) + F(kreis(1.72, -2.94, .22, .15), stahl) + L("M1.5 -2.65L1.7 -2.9", stahl, .09) + mann + L("M.6 -3.1L1.1 -3.04", "#2c2a2e", .2)
        + `</g>` + G(".4,.28! 1.4,-.1 2.3,-.6 3.3,-.65! 2.9,-.35 3.5,-.05! 2.8,.05 3,.3! 1.6,.36", "#fff", `class="fu-jetski-platsch"`) + F(welle(-3.4, .4, .24, .42) + welle(-.4, 2.4, .3, .34), "#fff", `opacity=".92"`), { von: 495, bis: 785, d: 13, y: 12 }),
      css: `.fu-jetski-huepft{transform-box:view-box;transform-origin:-2.2px 0px;animation:fu-jetski-huepft 1.7s ease-in-out infinite}@keyframes fu-jetski-huepft{0%,100%{transform:translate(0,0) rotate(-3deg)}34%{transform:translate(0,-.62px) rotate(-10deg)}58%{transform:translate(0,-.35px) rotate(-3deg)}72%{transform:translate(0,.08px) rotate(1deg)}86%{transform:translate(0,-.06px) rotate(-5deg)}}
.fu-jetski-platsch{transform-box:view-box;transform-origin:1px .3px;animation:fu-jetski-platsch 1.7s ease-out infinite}@keyframes fu-jetski-platsch{0%{transform:scale(1,.9);opacity:.5}30%,64%{transform:scale(.5,.3);opacity:0}74%{transform:scale(1,1.2);opacity:1}100%{transform:scale(1.02,.9);opacity:.5}}
.fu-jetski-zipfel{animation:fu-jetski-zipfel .28s ease-in-out infinite alternate}@keyframes fu-jetski-zipfel{from{transform:rotate(-7deg)}to{transform:rotate(7deg) scale(.96,1)}}
.fu-jetski-bart{animation:fu-jetski-bart .34s ease-in-out infinite alternate}@keyframes fu-jetski-bart{from{transform:rotate(-3deg)}to{transform:rotate(5deg) scale(.97,1)}}
${GISCHT("jetski")}` }; })(),
  // Ein Wasserball treibt vorbei, obenauf ein Igel, der tapfer gegenläuft. Dem Pflaster nach ging das schon einmal schief.
  (() => { const R = 1.3, tau = .66, FARB = ["#d2574c", "#fbf6ea", "#4f8db4", "#fbf6ea", "#e8b84f", "#fbf6ea"];
    // Bahnen zwischen zwei Längenkreisen: p = Pol (schräg zum Betrachter), jeder Längenkreis ist ein Ellipsenbogen vom Pol zum Rand
    const p = [Math.sin(tau) * .5, -Math.sin(tau) * .866, Math.cos(tau)], u = [.866, .5, 0], v = [p[1] * u[2] - p[2] * u[1], p[2] * u[0] - p[0] * u[2], p[0] * u[1] - p[1] * u[0]];
    const kreisl = k => { const a = k * Math.PI / 3 + .3, w = u.map((x, i) => x * Math.cos(a) + v[i] * Math.sin(a)); let t = Math.atan2(-p[2], w[2]); if (t < 0) t += Math.PI; return { t, o: q => [0, 1].map(i => R * (p[i] * Math.cos(q) + w[i] * Math.sin(q))), ab: q => [0, 1].map(i => R * (-p[i] * Math.sin(q) + w[i] * Math.cos(q))) }; }, P = a => a.map(f).join(" ");
    const bogen = (m, von, bis) => { let d = ""; const n = 2, h = (bis - von) / n, k = 4 / 3 * Math.tan(h / 4); for (let i = 0; i < n; i++) { const a = von + i * h, b = a + h, A = m.o(a), B = m.o(b), da = m.ab(a), db = m.ab(b); d += `C${P(A.map((x, j) => x + k * da[j]))} ${P(B.map((x, j) => x - k * db[j]))} ${P(B)}`; } return d; };
    const bahnen = FARB.map((c, i) => { const a = kreisl(i), b = kreisl(i + 1); return [c, `M${P(a.o(0))}${bogen(a, 0, a.t)}A${R} ${R} 0 0 1 ${P(b.o(b.t))}${bogen(b, b.t, 0)}Z`]; });
    const kappe = setz(f(R * p[0]), f(R * p[1]), -60, E(0, 0, .2 * Math.cos(tau), .2, "#efe7d6") + E(0, 0, .1 * Math.cos(tau), .1, "#c9bfae"));
    const ball = F(kreis(0, 0, R), "#fbf6ea") + [0, 2, 4].map(i => F(pfad(bahnen[i][1]), bahnen[i][0])).join("") + kappe + setz(-.42, .5, 24, [-45, 45].map(w => `<g transform="rotate(${w})">` + F("M-.36 -.11H.36Q.44 -.11 .44 0Q.44 .11 .36 .11H-.36Q-.44 .11 -.44 0Q-.44 -.11 -.36 -.11Z", w < 0 ? "#cf9f78" : "#e2b891") + `</g>`).join(""));
    // Seine Beine trippeln, der Leib liegt höher als am Boden, damit man sie sieht
    const beine = [[-.4, "#7d6148", -.17], [.88, "#7d6148", 0], [-.84, "#a98763", 0], [.52, "#a98763", -.17]].map(([x, c, v]) => `<g class="fu-wasserball-bein" style="animation-delay:${v}s">` + L(`M${x} -.66L${f(x + .02)} -.1h.16`, c, .27) + `</g>`).join("");
    return { n: "wasserball", ort: "wasser", platz: "wasser-weg", zeit: "s",
      // klein und langsam: 14 weiter vorn gezeichnet, damit er auch am Handy gleich im Bild ist
      bild: fahrt(`<g transform="translate(14 0)">` + spiegel(1.7, .8) + ring(0, 2, "--d:3.2s") + bisWasser("wasserball", `<g class="fu-wipp" style="--d:1.7s;--h:.2px"><g transform="translate(0 -1.06)">`
          + dreh("fu-dreh", 0, 0, ball, "--d:12s;animation-direction:reverse") + F(`M-1.3 0A1.3 1.3 0 0 0 1.3 0Q1.28 .5 .6 .62Q-.5 .8 -1.3 0Z`, "#2b3f60", `opacity=".2"`) + F("M-.95 -.4Q-.7 -1.02 .1 -1.06Q-.35 -.8 -.5 -.3Q-.7 -.05 -.95 -.4Z", "#fff", `opacity=".34"`)
          + `<g class="fu-wasserball-wackelt"><g transform="translate(-.08 -1.24) rotate(-5) scale(.64)">` + beine + `<g transform="translate(0 -.36)">` + schwebt(igel({ gehen: false })) + `</g></g></g></g></g>`, .1)
        + wasserlinie(-1.35, 1.4, .1) + `</g>`, { von: 530, bis: 750, d: 80, y: 9.4 }),
      css: `.fu-wasserball-bein{transform-box:fill-box;transform-origin:40% 0;animation:fu-wasserball-bein .17s ease-in-out infinite alternate}@keyframes fu-wasserball-bein{from{transform:rotate(-15deg)}to{transform:rotate(17deg)}}
.fu-wasserball-wackelt{transform-box:view-box;transform-origin:0px 0px;animation:fu-wasserball-wackelt 4.4s ease-in-out infinite}@keyframes fu-wasserball-wackelt{0%,100%{transform:rotate(0deg)}18%{transform:rotate(-9deg)}34%{transform:rotate(-3deg)}52%{transform:rotate(12deg)}62%{transform:rotate(6deg)}76%{transform:rotate(-5deg)}}` }; })(),
  // Auf der Luftmatratze: Hut, Sonnenbrille, das Getränk steht auf dem Bauch und atmet mit. Dass auf dem Knie eine Ente gelandet ist, merkt er nicht.
  (() => { const haut = HAUT[1], hs = "#bd8b68", hf = "#c0926f", b = "#3f86a0", bl = "#6ba9bd", c = "#f6efe0", hose = "#c9584a", hoses = "#a3423a";
    const y = x => -.16 - .04 * (x + .1) ** 2, ROHR = Array.from({ length: 8 }, (_, i) => [-3.4 + i * .78, i % 2]), strich = (i, dx, dy) => ROHR.filter(r => r[1] === i).map(([x]) => `M${f(x + dx)} ${f(y(x) + dy)}l.28 -.62`).join("");
    const glas = setz(.5, -2.06, -6, F("M-.32 -.92H.32L.22 0H-.22Z", "#fdfcf9", `opacity=".62"`) + F("M-.285 -.66H.285L.22 0H-.22Z", "#e5984e") + F("M.06 -.66H.285L.22 0H.02Z", "#c9772f") + L("M.02 -.1L.3 -1.45", "#f7f1e4", .09) + F("M-.64 -1.02Q-.42 -1.52 .1 -1.32L-.16 -.98Z", "#e7c157") + F("M-.64 -1.02Q-.42 -1.52 .1 -1.32L-.3 -1.2Z", "#f3dc92") + L("M-.1 -.5L-.28 -1.24", "#a07a4a", .05));
    return { n: "luftmatratze", ort: "wasser", platz: "wasser-*", zeit: "s", wetter: "sb",
      bild: aufWasser(treib(spiegel(4, .9) + ring(1, 1, "--d:2.8s") + bisWasser("luftmatratze", schaukel(
          // Matratze: Wülste quer, in der Mitte eingesunken, das Kopfteil höher
          L("M3.5 -1.2l.3 -.66", b, 1.16) + L("M3.4 -1.36l.3 -.66", bl, .46) + L("M2.72 -.7l.3 -.66", c, 1.16) + L("M2.62 -.86l.3 -.66", "#fdfaf2", .46) + L(strich(0, 0, 0), b, .82) + L(strich(1, 0, 0), c, .82) + L(strich(0, -.1, -.1), bl, .3) + L(strich(1, -.1, -.1), "#fdfaf2", .3)
          + F(ROHR.map(([x]) => `M${f(x - .41)} ${f(y(x))}a.41 .41 0 0 0 .82 0q-.1 .2 -.41 .2q-.31 0 -.41 -.2Z`).join("") + "M2.14 -.7a.58 .58 0 0 0 1.16 0q-.14 .3 -.58 .3q-.44 0 -.58 -.3ZM2.92 -1.2a.58 .58 0 0 0 1.16 0q-.14 .3 -.58 .3q-.44 0 -.58 -.3Z", "#1d3c52", `opacity=".22"`)
          // fernes Bein ausgestreckt, Kopf auf dem Kopfteil
          + S("-.3,-1.2,.66 -1.6,-1.16,.48 -2.75,-1.26,.32", hf) + G("-2.65,-1.14 -2.98,-1.12 -3.22,-1.5 -3.28,-1.96 -3.1,-2.04 -2.9,-1.66 -2.62,-1.44", hf)
          + setz(2.62, -3.14, 46, kopfbild({ s: -1, haut, haar: "#5a4638", kopf: "hut", hut: "#ecdcb0", hals: true }) + F("M-.2 -.16H-.64Q-.68 .14 -.46 .16Q-.24 .16 -.2 -.16Z", "#2c2a2e") + L("M-.22 -.12L.1 -.1", "#2c2a2e", .05))
          + `<g class="fu-luftmatratze-bauch">` + G("-.45,-.92 -.5,-1.5 0,-1.96 .6,-2.14 1.2,-2.28 1.75,-2.54 2.28,-2.5 2.5,-2.06 2.2,-1.5 1.6,-1.08 .7,-.86", haut) + G("-.45,-.92 -.3,-1.2 .7,-1.24 1.6,-1.52 2.46,-2.1 2.2,-1.5 1.6,-1.08 .7,-.86", hs) + glas + `</g>`
          // nahes Bein aufgestellt, auf dem Knie die Ente
          + `<g class="fu-luftmatratze-bein">` + S("-1.28,-2.62,.46 -1.72,-1.9,.4 -2.02,-1.28,.27", haut) + S("-1.4,-2.5,.14 -1.84,-1.85,.14 -2.1,-1.32,.08", hs) + G("-1.88,-1.42 -1.9,-1.08 -2.28,-.98 -2.74,-.96 -2.8,-1.1 -2.46,-1.24 -2.14,-1.48", haut) + S("-.5,-1.7,.62 -.95,-2.2,.54 -1.3,-2.58,.46", haut)
            + `<g class="fu-luftmatratze-ente">` + am(-1.42, -2.78, .82, schwebt(ente({ farbe: "#a48c72", bauch: "#ded3c2", kopf: "#3f6b56", gehen: false }))) + `</g></g>`
          + G(".3,-.82! .38,-1.5 .04,-1.99 -.4,-2.12 -.84,-2.5! -1.24,-2.12! -.92,-1.68 -.76,-1.2 -.7,-.86!", hose) + G("-.7,-.86! -.76,-1.2 -.92,-1.68 -1.24,-2.12! -1.06,-2.28! -.6,-1.66 -.3,-1.28 .34,-1.22! .3,-.82!", hoses)
          // naher Arm spielt im Wasser
          + dreh("fu-luftmatratze-hand", 1.84, -2, S("1.9,-2.08,.56 1.52,-1.28,.44 1.14,-.52,.3", hs) + S("1.98,-2.06,.46 1.6,-1.26,.34 1.2,-.52,.22", haut) + hand({ x: 1.02, y: -.2, u: [-.3, 1], haut })), 3.6, 0, 1, .1), .16)
        + wasserlinie(-2.5, 2.7, .14), 4, 36), 9, 1.08),
      css: `.fu-luftmatratze-bauch{transform-box:view-box;transform-origin:1px -.9px;animation:fu-luftmatratze-bauch 3.8s ease-in-out infinite}@keyframes fu-luftmatratze-bauch{0%,8%,100%{transform:scale(1,1)}44%,54%{transform:scale(1,1.06)}}
.fu-luftmatratze-bein{transform-box:view-box;transform-origin:-2.2px -1px;animation:fu-luftmatratze-bein 2.9s ease-in-out infinite alternate}@keyframes fu-luftmatratze-bein{from{transform:rotate(-1.5deg)}to{transform:rotate(2deg)}}
.fu-luftmatratze-ente{transform-box:view-box;transform-origin:-1.3px -2.8px;animation:fu-luftmatratze-ente 2.9s ease-in-out infinite alternate}@keyframes fu-luftmatratze-ente{from{transform:rotate(4deg)}to{transform:rotate(-6deg)}}
.fu-luftmatratze-hand{animation:fu-luftmatratze-hand 2.8s ease-in-out infinite alternate}@keyframes fu-luftmatratze-hand{from{transform:rotate(-7deg)}to{transform:rotate(8deg)}}` }; })(),
].map(kurz);
