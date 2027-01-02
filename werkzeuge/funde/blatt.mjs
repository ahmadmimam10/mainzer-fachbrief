// Fundstücke auf dem Zeitungsblatt selbst: am Titel, an der Unterzeile, an den Rändern der Bühne und am Logo.
//   titel  – hängt an einem Buchstaben des Titels (dazu = Nummer: 0 M, 1 a, 2 i, 3 n, 4 z, 5 e, 6 r, 7 B, 8 o, 9 n, 10 i,
//            11 b, 12 l, 13 a, 14 t, 15 t). Der Ursprung liegt oben in der Mitte des Buchstabenfelds; Maße in em der
//            Titelschrift (Oberkante von l, b, t ≈ 0.12em; Grundlinie ≈ 0.86em – nachgemessen). --tw = Breite des ganzen Titels, --tb = Breite des
//            Buchstabens. Keine <i> verwenden: Danach werden die Buchstaben gezählt.
//   unter  – liegt in der Unterzeile (Klasse fu-u: absolut in der Zeile). Keine <span> verwenden: Die Startseite bewegt jedes span der Unterzeile,
//            deshalb stellt auch jedes Stück die eigene Hülle still (.i-unter .fu-<name>).
//   buehne – liegt auf der ganzen Bühne (Klasse fu-b: absolut, Maße in px oder %).
//   logo   – liegt hinter dem Logo (viewBox 0 0 128 128). Nachgemessen: Domkreuz oben 64,6 / 9,2 (Querbalken 61,2–68,1 auf
//            Höhe 11,4), Kreuz des linken Turms oben 39,2 / 33,7, Dach des Hochhauses 80–97 auf Höhe 1,6, kleine Dächer
//            links 29,2 / 54,9 und rechts 101,9 / 61. Was auf einer Spitze sitzt, steht mit den Füßen genau dort.
// Achtung: Kein inneres Element darf genau die Klasse fu-<name des Stücks> tragen – so heißt schon die Hülle des Stücks.
import { f, dreh, pfad, zufall, TINTE, kreis, L, F, E } from "./hilfen.mjs";
import { taube } from "./teile.mjs";

// ---- Werkzeug ----
// K: weiche geschlossene Form durch Punkte "x,y x,y …"; ein ! hinter dem Punkt macht eine Ecke; mehrere Formen mit | trennen. offen = Linie statt Fläche.
const K = (t, offen) => t.split("|").map(form => { const P = form.trim().split(/\s+/).map(p => { const [x, y] = p.replace("!", "").split(",").map(Number); return { x, y, e: p.endsWith("!") }; }), n = P.length;
  const q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e || offen && (!i || i === n - 1)) return [0, 0];
    const d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, v = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...v) || 1; return [v[0] / l, v[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`; for (let i = 0; i < (offen ? n - 1 : n); i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36;
    d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }
  return pfad(d); }).join("");
const P = (t, farbe, mehr) => F(K(t), farbe, mehr), S = (t, farbe, w, mehr) => L(K(t, true), farbe, w, mehr);
const auge = (x, y, r, farbe = "#2c2a2e") => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${farbe}"/><circle cx="${f(x + r * .3)}" cy="${f(y - r * .35)}" r="${f(r * .36)}" fill="#fdfcf9"/>`;
const pendel = (x, y, innen, w, d, v = 0) => dreh("fu-pendel", x, y, innen, `--w:${w}deg;--d:${d}s;--v:${v}s`);
const T = (x, y, r = 0, s) => `transform:translate(${x},${y})` + (r ? ` rotate(${r}deg)` : "") + (s !== undefined ? ` scale(${s})` : "");

// ---- Haussperling ---- (Männchen: grauer Scheitel, kastanienbraune Schläfen, schwarzer Latz; Füße bei 0/0, Blick nach rechts)
const SPATZ = L("M-.02 -.4L-.06 -.04M.28 -.42L.3 -.04M-.3 .02L-.06 -.04L.2 0M-.06 -.04L.12 .07M.06 .02L.3 -.04L.56 0M.3 -.04L.48 .07", "#a8745c", .085)
  + dreh("fu-spz-l", .1, -.42,
    dreh("fu-spz-s", -.8, -.72, P("-.6,-.92! -1.25,-.74 -1.86,-.5! -1.9,-.38! -1.78,-.33! -1.2,-.44 -.55,-.52!", "#5b4638") + P("-.6,-.6 -1.2,-.5 -1.8,-.38! -1.78,-.33! -1.2,-.44 -.55,-.52!", "#8d7059"))
    + P("-.92,-.72 -.5,-1.1 .1,-1.36 .55,-1.4 .8,-1.06 .74,-.68 .4,-.38 -.05,-.28 -.52,-.38 -.84,-.55", "#ded5c8") + P("-.9,-.68 -.45,-.56 .05,-.5 .5,-.6 .79,-.92 .74,-.68 .4,-.38 -.05,-.28 -.52,-.38 -.84,-.55", "#bdb0a2")
    + P("-.95,-.72 -.5,-1.12 0,-1.4 .36,-1.46 .34,-1.1 -.1,-.84 -.6,-.68", "#a5734c") + P("-.4,-1.18! -.1,-1.33 -.24,-1.1!|-.06,-1.34! .2,-1.42 .06,-1.18!|-.68,-.95! -.44,-1.13 -.52,-.92!", "#4f3b2f")
    + P(".36,-1.12 .1,-1.24 -.4,-1.06 -.9,-.76 -1.42,-.5! -.85,-.5 -.3,-.56 .14,-.7 .36,-.9", "#7c573e") + P(".3,-.8 -.1,-.74 -.7,-.64 -1.42,-.5! -.85,-.5 -.3,-.56 .14,-.7", "#54402f") + P(".3,-1.06 .04,-1.1 -.2,-.98! .02,-1 .28,-.94!", "#f4ede1") + S("-.1,-.9 -.5,-.78 -.95,-.62|.08,-.8 -.4,-.68 -.8,-.58", "#b98b62", .05)
    + dreh("fu-spz-k", .42, -1.3, P(".16,-1.36 .24,-1.82 .58,-2 .92,-1.84 1,-1.58 .9,-1.3 .6,-1.14 .3,-1.16", "#d3ccc2") + P(".14,-1.3 .18,-1.72 .42,-1.94 .8,-1.78! .62,-1.66 .52,-1.5 .46,-1.3 .3,-1.14", "#8f4f33")
      + P(".3,-1.86 .58,-2.01 .86,-1.9 .99,-1.68! .78,-1.77 .5,-1.78", "#97938f") + P("1,-1.62! .88,-1.5 .74,-1.42 .66,-1.22 .76,-1.02 .96,-1.14 1,-1.4", "#332e2f") + P("1,-1.68! .84,-1.7 .7,-1.66 .84,-1.6!", "#332e2f")
      + P(".97,-1.74! 1.16,-1.66 1.33,-1.5! .97,-1.55!", "#6a6163") + P("1.33,-1.5! .97,-1.57! .98,-1.42!", "#453e40") + auge(.76, -1.66, .065)));
// Winzige Brezel, mit Salz (Mitte 0/0, 1 breit)
const BREZEL = L("M-.1 .3C-.5 .1 -.62 -.32 -.3 -.34C-.06 -.35 .04 -.1 .2 .26M.1 .3C.5 .1 .62 -.32 .3 -.34C.06 -.35 -.04 -.1 -.2 .26", "#9a5a2c", .17) + L("M-.47 -.14C-.45 -.26 -.38 -.32 -.3 -.33M.47 -.14C.45 -.26 .38 -.32 .3 -.33", "#cf9152", .08) + F(kreis(-.36, .1, .035) + kreis(.38, .06, .035) + kreis(.02, .1, .035), "#fdfcf9");

// ---- Katzenpfote ---- (Ballen mit drei Wölbungen, vier Zehen, ein Zeh weiter vorn; Laufrichtung nach oben, Mitte 0/0)
const PFOTE = F(K("0,-.45 .95,-.2 1.5,.65 1.4,1.42 .72,1.4 0,1.18 -.72,1.4 -1.4,1.42 -1.5,.65 -.95,-.2") + [[-1.8, -.72, .5, .78, -26], [-.78, -1.8, .54, .86, -8], [.56, -1.9, .54, .86, 7], [1.72, -.92, .5, .78, 25]].map(([x, y, a, b, w]) => { const c = Math.cos(w * Math.PI / 180) * b, s = Math.sin(w * Math.PI / 180) * b; return pfad(`M${f(x + s)} ${f(y - c)}A${a} ${b} ${w} 1 1 ${f(x - s)} ${f(y + c)}A${a} ${b} ${w} 1 1 ${f(x + s)} ${f(y - c)}Z`); }).join(""), "#5f5451")
  + F(K("-.7,.35 -.1,.1 .2,.5 -.35,.85") + kreis(-.72, -1.95, .2, .3) + kreis(1.66, -1.05, .17, .26), "#8d827e");

// ---- Kaffeerand ---- Ring mit unruhigem Rand: r(w) = Mitte, b(w) = halbe Breite; von…bis in Grad, läuft an den Enden spitz aus
const fleck = (cx, cy, r, b, von, bis, n, keim) => { const z = zufall(keim), a = [], i2 = [], ganz = bis - von >= 360; let h = .5;
  for (let i = 0; i < (ganz ? n : n + 1); i++) { const w = (von + (bis - von) * i / n) * Math.PI / 180, ende = ganz ? 1 : Math.max(0, Math.sin(Math.PI * i / n)) ** .5; h = h * .5 + z() * .5; const q = r + (z() - .5) * .35, d = b * (.35 + 1.1 * h) * ende;
    a.push(`${f(cx + Math.cos(w) * (q + d))},${f(cy + Math.sin(w) * (q + d))}`); i2.unshift(`${f(cx + Math.cos(w) * (q - d))},${f(cy + Math.sin(w) * (q - d))}`); }
  return ganz ? K(a.join(" ") + "|" + i2.join(" ")) : K([...a, ...i2].join(" ")); };

// ---- Stempelschrift ---- Großbuchstaben aus Strichen, 7 hoch (Breite, Pfad)
const ABC = { E: [4.2, "M4.2 0H.5V7H4.2M.5 3.4H3.7"], I: [1, "M.5 0V7"], N: [4.9, "M.5 7V0L4.4 7V0"], G: [5, "M4.6 1.4Q3.9 0 2.6 0Q.5 0 .5 3.5Q.5 7 2.7 7Q4.5 7 4.5 5V3.8H2.8"], A: [5, "M.2 7L2.5 0L4.8 7M1 4.8H4"], M: [5.8, "M.5 7V0L2.9 4.6L5.3 0V7"], Z: [4.4, "M.4 0H4.1L.3 7H4.2"], P: [4.4, "M.5 7V0H2.4Q4.2 0 4.2 2Q4.2 4 2.4 4H.5"], O: [5.2, "M2.6 0Q.5 0 .5 3.5Q.5 7 2.6 7Q4.7 7 4.7 3.5Q4.7 0 2.6 0Z"], S: [4.4, "M4 1.3Q3.5 0 2.2 0Q.6 0 .6 1.7Q.6 3 2.3 3.4Q4 3.8 4 5.3Q4 7 2.2 7Q.7 7 .3 5.6"], T: [4.4, "M0 0H4.4M2.2 0V7"], L: [3.9, "M.5 0V7H3.9"], "·": [1.6, "M.1 3.5H1.5"], " ": [1.6, ""] };
const wort = (t, x, y, g, sperr) => { let p = 0; const d = [...t].map(c => { const [b, q] = ABC[c], o = p; p += b + sperr; return q.replace(/([MLQ])([^MLQHVZ]+)|H([\d.]+)|V([\d.]+)/g, (_, k, z, h, v) => h !== undefined ? `H${f(x + (o + +h) * g)}` : v !== undefined ? `V${f(y + v * g)}` : k + z.trim().split(/\s+/).map((n, i) => f(i % 2 ? y + n * g : x + (o + +n) * g)).join(" ")); }).join(""); return [d, (p - sperr) * g]; };
const mittig = (t, mx, y, g, sperr) => wort(t, mx - wort(t, 0, 0, g, sperr)[1] / 2, y, g, sperr)[0];

// ---- Haftnotiz ---- Gesicht aus kurzen Strichen, die nacheinander erscheinen; der Kugelschreiber folgt genau diesen Punkten. Zeit in Prozent des Durchgangs.
const HN_D = 16, HN_V = 2.6, HN = (() => { const st = [], weg = [[0, 24, 3, 0], [3, 17, 6.4, 0]], n = 9, pt = i => { const w = -1.35 - i / n * 6.55, r = 7.3 + .35 * Math.sin(i * 1.7) - (i > 8 ? .5 : 0); return [14.2 + Math.cos(w) * r * .97, 16.4 + Math.sin(w) * r]; };
  for (let i = 0; i < n; i++) { const a = pt(i), m = pt(i + .5), b = pt(i + 1), c = [2 * m[0] - (a[0] + b[0]) / 2, 2 * m[1] - (a[1] + b[1]) / 2]; if (!i) weg.push([4, ...a, 1]); st.push([4 + i, `M${f(a[0])} ${f(a[1])}Q${f(c[0])} ${f(c[1])} ${f(b[0])} ${f(b[1])}`]); weg.push([4 + i + .5, ...m, 1], [5 + i, ...b, 1]); }
  weg.push([14.6, 11.4, 13.4, 1], [15.3, 11.3, 15.2, 1], [16.6, 17, 13.2, 1], [17.3, 17, 15, 1], [19, 10.1, 18.2, 1], [20.2, 12, 20, 1], [21.4, 14.4, 20.5, 1], [22.6, 16.6, 19.9, 1], [23.8, 18.2, 17.9, 1], [25.4, 12.9, 8.9, 1], [26, 11.6, 6.9, 1], [26.6, 14.3, 8.6, 1], [27.2, 14.2, 6.1, 1], [27.8, 15.7, 8.9, 1], [28.4, 16.8, 6.9, 1], [32, 25, 1, 0]);
  st.push([14.8, "M11.4 13.4L11.3 15.2"], [16.8, "M17 13.2V15", "fu-hn-z"], [19.1, "M10.1 18.2Q10.9 19.4 12 20"], [20.3, "M12 20Q13.1 20.6 14.4 20.5"], [21.5, "M14.4 20.5Q15.6 20.5 16.6 19.9"], [22.7, "M16.6 19.9Q17.7 19.2 18.2 17.9"], [25.5, "M12.9 8.9Q12.6 7.5 11.6 6.9"], [26.7, "M14.3 8.6Q14.6 7.2 14.2 6.1"], [27.9, "M15.7 8.9Q16 7.6 16.8 6.9"]);
  return { m: st.map(([t, d, kl]) => { const q = `<path class="fu-hn-s" style="animation-delay:${f(HN_V + t / 100 * HN_D)}s" d="${d}"/>`; return kl ? dreh(kl, 17, 14.1, q) : q; }).join(""),
    weg: "@keyframes fu-hn-w{" + weg.map(([t, x, y, o], i) => `${i ? "" : "0%,"}${f(t || .5)}%${i === weg.length - 1 ? ",100%" : ""}{transform:translate(${f(x)}px,${f(y)}px);opacity:${o}}`).join("") + "}" }; })();

// ---- Unterzeile ---- Laufstrecke: auf den Großbuchstaben, zwischen den beiden Zierstrichen (deren Breite steht so auf der Startseite)
const ZEILE = "left:calc(clamp(0px,calc((100vw - 380px) * .3),34px) + 10px);right:calc(clamp(0px,calc((100vw - 380px) * .3),34px) + 10px);bottom:74%;height:0";

// ---- Papier der Zeitungsente ---- hell, Grund, Schatten, tief
const ZP = ["#fdfbf5", "#ebe5d9", "#cfc6b6", "#a39a8c"];

// ---- Taube im Flug ---- (um den Standpunkt 0/0 gezeichnet, Blick nach rechts)
const ROT = { "#98a1ac": "#b58a72", "#5d6570": "#7c5646", "#b6bdc6": "#dcc3b2", "#c0c7cf": "#ead9cb", "#555c67": "#8b6251", "#6c9484": "#a98a6a", "#90799b": "#a5746c" };
const rotbraun = t => t.replace(/#[\da-f]{6}/g, c => ROT[c] || c);
const FLUGTAUBE = (() => { const schwinge = (a, b, c) => P("-.55,-.7! -1.15,-1.5 -1.35,-2.5 -.85,-3.05! -.55,-2.5! -.3,-2.75! -.05,-2.1! .15,-2.2! .5,-1.5 .55,-.85!", a) + P("-.35,-.75! -.6,-1.4 -.2,-1.95 .3,-1.6 .5,-.85!", b) + P("-.9,-1.9! -.45,-1.72 .1,-1.75! -.4,-1.5 -.82,-1.55!", c);
  return `<g transform="translate(.15 .05)"><g class="fu-schlag" style="--d:.11s;--v:-.03s">${schwinge("#8f6653", "#a67b66", "#7c5646")}</g></g>` + P("-1.3,-.72! -.7,-.95 0,-1.05 .5,-1.12 .8,-1.3 1.1,-1.28 1.24,-1.08 1.1,-.88 .7,-.6 .1,-.42 -.6,-.5", "#b58a72") + P("1.1,-.88 .7,-.6 .1,-.42 -.6,-.5 -1,-.66 -.2,-.66 .5,-.74", "#dcc3b2")
    + P("-1,-.85! -2,-1.02! -2.1,-.72! -1.95,-.45! -.9,-.52!", "#8b6251") + P("-1.72,-.97! -2,-1.02! -2.1,-.72! -1.95,-.45! -1.68,-.48!", "#7c5646") + P(".58,-1.14 .86,-.82 .68,-.62 .36,-.78", "#a5746c") + P("1.22,-1.14! 1.5,-1! 1.2,-.96!", "#5a5350") + `<circle cx="1.03" cy="-1.12" r=".075" fill="#2c2a2e"/>` + `<g class="fu-schlag" style="--d:.11s">${schwinge("#b58a72", "#ead9cb", "#8b6251")}</g>`; })();

export default [
  // Ein Spatz sitzt auf dem l und macht sich über eine winzige Brezel her: pickt, legt den Kopf schief, pickt noch einmal – weg ist sie
  { n: "spatz", ort: "titel", platz: "titel", dazu: 12,
    bild: `<svg viewBox="-2 -2.2 4 2.2" style="left:-.136em;top:-.077em;width:.36em"><g class="fu-spz-b"><g transform="translate(-.78 .1) scale(.62)">${BREZEL}</g></g><g class="fu-spz-h"><g transform="translate(.5 0) scale(-1 1)">${SPATZ}</g></g></svg>`,
    css: `.fu-spz-l{animation:fu-spz-l 12s ease-in-out infinite}@keyframes fu-spz-l{0%,31%,40%,54%,63%,100%{transform:rotate(0deg)}33%,37%,56%,60%{transform:rotate(44deg)}35%,58%{transform:rotate(31deg)}}
.fu-spz-k{animation:fu-spz-k 12s ease-in-out infinite}@keyframes fu-spz-k{0%,6%,24%,31%,48%,54%,63%,67%,86%,100%{transform:rotate(0deg)}9%,21%{transform:rotate(-17deg)}33%,37%,56%,60%{transform:rotate(30deg)}35%,58%{transform:rotate(10deg)}41%,46%{transform:rotate(-15deg)}69%,83%{transform:rotate(-20deg)}}
.fu-spz-s{animation:fu-spz-s 6s ease-in-out infinite}@keyframes fu-spz-s{0%,64%,86%,100%{transform:rotate(0deg)}68%{transform:rotate(16deg)}73%{transform:rotate(-5deg)}78%{transform:rotate(12deg)}}
.fu-spz-h{animation:fu-spz-h 12s linear infinite}@keyframes fu-spz-h{0%,71%,77%,79%,85%,100%{transform:translate(0,0)}72.4%,75.6%{transform:translate(-.03px,-.24px)}74%{transform:translate(-.05px,-.34px)}80.4%,83.6%{transform:translate(0,-.17px)}82%{transform:translate(0,-.25px)}}
.fu-spz-b{animation:fu-spz-b 12s linear infinite}@keyframes fu-spz-b{0%,33%{transform:translate(0,0);opacity:1}35%,57%{transform:translate(-.07px,.02px);opacity:1}60%,94%{transform:translate(0,0);opacity:0}100%{transform:translate(0,0);opacity:1}}` },
  // Die Zeitungsente, aus einer Seite des Boniblatts gefaltet, watschelt auf der Grundlinie durch den Titel und bleibt zwischendurch stehen
  { n: "zeitungsente", ort: "titel", platz: "titel", dazu: 0, stufe: 2,
    bild: `<span class="fu-ze"><span class="fu-ze-w"><svg viewBox="-3.4 -4.7 7.6 4.8" style="left:0;top:.625em;width:.38em">`
      + [["fu-ze-g", 1], ["fu-ze-r", 0]].map(([kl, geht]) => { const fuss = (x, c, v) => { const q = L(`M${x} -.9L${x - .05} -.18`, c, .17) + F(`M${x - .2} -.24L${x + .5} -.02L${x - .25} 0Z`, c); return geht ? dreh("fu-pendel", x, -1, q, `--w:22deg;--d:.27s;--v:${v}s`) : q; };
        return `<g class="${kl}">${fuss(-.35, "#b9692a", 0)}${fuss(.45, "#dd8a3c", -.27)}</g>`; }).join("")
      + dreh("fu-ze-l", 0, -.2, F("M-3.2 -3.25L-1.5 -2.5L-2.05 -1.55Z", ZP[2]) + F("M-3.2 -3.25L-2.05 -1.55L-2.5 -1.75Z", ZP[3]) + F("M-1.5 -2.5L1 -2.45L2.05 -1.55L1.25 -.72L-.95 -.66L-2.05 -1.55Z", ZP[1]) + F("M-2.05 -1.55L2.05 -1.55L1.25 -.72L-.95 -.66Z", ZP[2]) + F("M2.05 -1.55L1.25 -.72L.7 -1.55Z", ZP[3])
        // Hals und Kopf
        + dreh("fu-ze-k", 1.1, -2.2, F("M.72 -2.45L1.15 -3.55L2.12 -3.35L2.05 -1.55Z", ZP[1]) + F("M1.45 -3.5L2.12 -3.35L2.05 -1.55L1.5 -2.1Z", ZP[2]) + F("M2.6 -4.02L3.95 -3.5L2.55 -3.42Z", "#e8974a") + F("M2.55 -3.42L3.95 -3.5L2.5 -3.1Z", "#b9692a")
          + F("M1.02 -3.9L1.55 -4.55L2.35 -4.5L2.8 -3.85L2.3 -3.15L1.15 -3.3Z", ZP[0]) + F("M1.02 -3.9L1.62 -3.75L2.3 -3.15L1.15 -3.3Z", ZP[2]) + F("M1.62 -3.75L2.8 -3.85L2.3 -3.15Z", ZP[1]) + L("M1.3 -4.05L1.95 -4.2M1.55 -4.32L1.98 -4.38", "#8b847b", .07) + auge(2.2, -4, .13))
        // Flügel: die Titelseite, mit Balken, halber Sonne und Spalten
        + F("M1.05 -2.25L-.35 -.95L-1.25 -1.12L-2.75 -2.05L-1.3 -2.5Z", ZP[3], `opacity=".55"`) + F("M1.1 -2.4L-.3 -1.08L-2.85 -2.2L-1.3 -2.62Z", ZP[0]) + F("M-.3 -1.08L-2.85 -2.2L-1.9 -2.18L-.2 -1.42Z", ZP[2])
        + F("M-1.2 -2.47L.62 -2.3L.38 -2.08L-1.62 -2.28Z", "#3d3a38") + F("M-.95 -2.1A.42 .3 8 0 1 -.1 -2.02Z", "#c8102e") + L("M.1 -1.97L.3 -1.95M-.02 -1.83L.17 -1.81M-1 -1.96L-.14 -1.88M-.72 -1.8L-.2 -1.75M-.4 -1.63L.02 -1.6", "#8b847b", .07))
      + `</svg></span></span>`,
    css: `.fu-ze{position:absolute;left:0;top:0;animation:fu-ze 40s linear 3s infinite}.fu-ze-w{position:absolute;left:0;top:0;width:.38em;transform-origin:50% 0;animation:fu-ze-w 40s steps(1,end) 3s infinite}.fu-ze-w>svg{position:absolute;overflow:visible}
@keyframes fu-ze{0%{transform:translate(-.42em,0)}4%,9%{transform:translate(calc(var(--tw) * .08 - .42em),0)}27%,31%{transform:translate(calc(var(--tw) * .5 - .7em),0)}50%{transform:translate(calc(var(--tw) - 1.05em),0)}72%,77%{transform:translate(calc(var(--tw) * .5 - .8em),0)}100%{transform:translate(-.42em,0)}}
@keyframes fu-ze-w{0%{transform:scale(1,1)}50%,100%{transform:scale(-1,1)}}
.fu-ze-g{animation:fu-ze-g 40s steps(1,end) 3s infinite}@keyframes fu-ze-g{0%,9%,31%,77%{opacity:1}4%,27%,72%{opacity:0}}
.fu-ze-r{animation:fu-ze-r 40s steps(1,end) 3s infinite}@keyframes fu-ze-r{0%,9%,31%,77%{opacity:0}4%,27%,72%{opacity:1}}
.fu-ze-l{animation:fu-ze-l .54s ease-in-out infinite alternate}@keyframes fu-ze-l{from{transform:rotate(-2.5deg)}to{transform:rotate(3deg)}}
.fu-ze-k{animation:fu-ze-k 40s ease-in-out 3s infinite}@keyframes fu-ze-k{0%,4%,9%,27%,31%,72%,77%,100%{transform:rotate(0deg)}5%,6%{transform:rotate(-16deg)}7%,8%{transform:rotate(18deg)}28%,30%{transform:rotate(-20deg)}73%,76%{transform:rotate(24deg)}}` },
  // Der rote Punkt hüpft wie ein Ball: holt Schwung, springt, federt zweimal nach – beim harten Aufprall spritzt ein wenig Druckfarbe
  { n: "huepfpunkt", ort: "titel", platz: "titel", dazu: 15,
    bild: `<svg viewBox="-1 -1 2 1.2" style="left:calc(var(--tb) / 2 + .043em);top:.76em;width:.2em"><g class="fu-hp-s">${E(0, .06, .95, .11, "#6f6a78")}</g>`
      + [[-.7, -1.3, -1.1, .17], [-.35, -2, -.6, .12], [.5, -1.8, .75, .15], [.8, -1.1, 1.3, .12]].map(([x, h, z, r], i) => `<g class="fu-hp-x" style="--x:${z}px"><g class="fu-hp-y" style="--h:${h}px"><circle cx="${f(x * .9)}" cy="-.05" r="${r}" fill="#c8102e"/></g></g>`).join("") + `</svg>`,
    css: `.intro .i-titel b{animation:i-punkt .7s cubic-bezier(.22,.61,.36,1) 2.35s both,fu-punkt 7s linear 3.3s infinite}
@keyframes fu-punkt{0%,9%,69%,100%{transform:translate(0,0) scale(1,1);animation-timing-function:ease-in-out}15%{transform:translate(0,0) scale(1.13,.82);animation-timing-function:ease-in}17.5%{transform:translate(0,-.04em) scale(.9,1.14);animation-timing-function:cubic-bezier(.2,.6,.45,1)}25%{transform:translate(0,-.66em) scale(1,1);animation-timing-function:cubic-bezier(.55,0,.8,.4)}32.5%{transform:translate(0,0) scale(.93,1.1);animation-timing-function:ease-out}34%{transform:translate(0,0) scale(1.18,.78);animation-timing-function:ease-in}36%{transform:translate(0,-.03em) scale(.95,1.06);animation-timing-function:cubic-bezier(.2,.6,.45,1)}41%{transform:translate(0,-.27em) scale(1,1);animation-timing-function:cubic-bezier(.55,0,.8,.4)}46%{transform:translate(0,0) scale(.97,1.04);animation-timing-function:ease-out}47.4%{transform:translate(0,0) scale(1.12,.86);animation-timing-function:ease-in}49%{transform:translate(0,0) scale(1,1);animation-timing-function:cubic-bezier(.2,.6,.45,1)}52%{transform:translate(0,-.08em) scale(1,1);animation-timing-function:cubic-bezier(.55,0,.8,.4)}55%{transform:translate(0,0) scale(1,1);animation-timing-function:ease-out}56.5%{transform:translate(0,0) scale(1.05,.94);animation-timing-function:ease-in-out}}
.fu-hp-s{animation:fu-hp-s 7s linear 3.3s infinite both}@keyframes fu-hp-s{0%,15%,34%,47%,56%,100%{transform:scale(1,1);opacity:.3}25%{transform:scale(.55,1);opacity:.1}41%{transform:scale(.72,1);opacity:.18}52%{transform:scale(.9,1);opacity:.25}}
.fu-hp-x{animation:fu-hp-x 7s linear 3.3s infinite both}@keyframes fu-hp-x{0%,33%{transform:translate(0,0);opacity:0}33.4%{opacity:1}41%{opacity:1}43%,100%{transform:translate(var(--x),0);opacity:0}}
.fu-hp-y{animation:fu-hp-y 7s linear 3.3s infinite both}@keyframes fu-hp-y{0%,33%{transform:translate(0,0);animation-timing-function:cubic-bezier(.2,.6,.45,1)}37%{transform:translate(0,var(--h));animation-timing-function:cubic-bezier(.55,0,.8,.4)}42%,100%{transform:translate(0,.05px)}}`,
    kalender: { zeit: 5 } },
  // Ein Marienkäfer läuft über die Unterzeile, hält an, hebt die Flügeldecken, überlegt es sich anders und geht zu Fuß weiter
  { n: "marienkaefer", ort: "unter", platz: "unter", zeit: "fs",
    bild: `<b class="fu-u" style="${ZEILE}"><b class="fu-mk"><b class="fu-mk-w"><svg viewBox="-3.1 -3.4 7.2 3.6" style="width:1.12em">`
      + [["fu-mk-g", 1], ["fu-mk-r", 0]].map(([kl, geht]) => { const b = (d, c, v) => { const q = L(d, c, .25); return geht ? pendel(0, -5, q, 4, .14, v) : q; }; return `<g class="${kl}">${b("M-1.2 -.8L-1.55 -.45L-1.35 0M1.55 -.8L1.5 -.4L1.8 0", "#5b5352", -.14)}${b("M.1 -.8L-.05 -.4L.2 0", "#5b5352", 0)}${b("M-1.5 -.8L-2.15 -.5L-2.3 0M1.9 -.8L2.4 -.5L2.45 0", "#2c2a2e", 0)}${b("M.5 -.8L.75 -.42L.6 0", "#2c2a2e", -.14)}</g>`; }).join("")
      // Hinterleib, Hautflügel, hintere Decke
      + P("-2.2,-.7! -2.05,-1.5 -1.2,-2.15 .2,-2.35 1.6,-1.9 2.1,-.7!", "#4a3836") + P("-2.25,-.75! -1.2,-.62 1.2,-.6 2.1,-.75! 1.4,-.42 -1.5,-.44", "#2c2a2e")
      + dreh("fu-mk-h", 1.5, -1.95, P("1.6,-2! .2,-2.95 -1.9,-3.45 -3.3,-2.9 -2.9,-2.1 -.9,-1.55", "#e3d3bd", `opacity=".85"`) + S("1.5,-2 -.3,-2.6 -2.3,-2.95|1.4,-1.9 -.6,-2.1 -2.5,-2.3", "#a98e72", .1)) + dreh("fu-mk-f", 1.6, -2, P("-2.35,-.8! -2.2,-1.75 -1.35,-2.75 -.1,-3.05 1.05,-2.65 1.85,-1.75! .2,-1.2", "#97232b"))
      // vordere Decke mit Punkten
      + dreh("fu-mk-d", 1.6, -2, P("-2.5,-.7! -2.35,-1.7 -1.45,-2.72 -.15,-3.04 1.05,-2.68 1.85,-1.8 2.05,-.72! 0,-.6", "#cf3a35") + P("-2.5,-.7! -2.45,-1.25 -1.9,-1.05 .2,-.95 2.02,-1.1! 2.05,-.72! 0,-.6", "#a5262e") + P("-1.5,-2.5 -.15,-2.86 1,-2.52 1.45,-2.08 .3,-2.5 -.8,-2.45", "#e4705a")
        + F(kreis(-.35, -2.02, .46, .43) + kreis(-1.58, -1.5, .35, .42) + kreis(1, -1.52, .38, .42) + K("1.05,-2.66! 1.5,-2.24! 1.15,-2.1 .8,-2.3|-.5,-1! -.1,-1.1 .25,-.98! .1,-.72 -.35,-.72"), "#2c2a2e"))
      // Halsschild mit weißem Fleck, Kopf, Fühler
      + P("1.55,-2.1! 2.2,-2.02 2.75,-1.5 2.82,-.85! 2.3,-.62 1.95,-.7!", "#2c2a2e") + P("2.3,-1.82! 2.7,-1.45 2.78,-1.02! 2.5,-1.1 2.3,-1.4", "#f4ede1") + P("2.7,-1.4! 3.05,-1.32 3.28,-1 3.18,-.72 2.78,-.68!", "#3d3839") + `<circle cx="2.98" cy="-1.06" r=".12" fill="#f4ede1"/>` + pendel(3.1, -1.2, L("M3.08 -1.2L3.5 -1.62", "#2c2a2e", .11) + F(kreis(3.56, -1.68, .12), "#2c2a2e"), 10, .6)
      + `</svg></b></b></b>`,
    css: `.i-unter .fu-marienkaefer:is(span){display:contents;animation:none}.fu-mk{position:absolute;bottom:0;left:0;width:calc(100% - 1.12em);height:0;animation:fu-mk 46s linear 3.2s infinite}.fu-mk-w{position:absolute;left:0;bottom:0;animation:fu-mk-w 46s steps(1,end) 3.2s infinite}.fu-mk-w>svg{display:block;height:auto;overflow:visible}
@keyframes fu-mk{0%{transform:translate(0,0)}2.5%,9%{transform:translate(4%,0)}49.9%{transform:translate(100%,0)}50%{transform:translate(100%,0)}72%,78%{transform:translate(50%,0)}100%{transform:translate(0,0)}}@keyframes fu-mk-w{0%{transform:scale(1,1)}50%,100%{transform:scale(-1,1)}}
.fu-mk-g{animation:fu-mk-g 46s steps(1,end) 3.2s infinite}@keyframes fu-mk-g{0%,9%,78%{opacity:1}2.5%,72%{opacity:0}}.fu-mk-r{animation:fu-mk-r 46s steps(1,end) 3.2s infinite}@keyframes fu-mk-r{0%,9%,78%{opacity:0}2.5%,72%{opacity:1}}
.fu-mk-d{animation:fu-mk-d 46s ease-in-out 3.2s infinite}@keyframes fu-mk-d{0%,3%,7.6%,73%,76.5%,100%{transform:rotate(0deg)}4.2%,6%{transform:rotate(38deg)}74%,75.5%{transform:rotate(16deg)}}
.fu-mk-f{animation:fu-mk-f 46s ease-in-out 3.2s infinite}@keyframes fu-mk-f{0%,3%,7.8%,73%,76.5%,100%{transform:rotate(0deg)}4.1%,6%{transform:rotate(56deg)}74%,75.5%{transform:rotate(24deg)}}
.fu-mk-h{animation:fu-mk-h 46s ease-in-out 3.2s infinite}@keyframes fu-mk-h{0%,3.3%,7%,100%{transform:rotate(-8deg) scale(.15);opacity:0}3.6%{opacity:1}4.5%{transform:rotate(14deg) scale(1)}4.9%{transform:rotate(7deg) scale(1)}5.3%{transform:rotate(15deg) scale(1)}6%{transform:rotate(8deg) scale(1);opacity:1}6.8%{opacity:1}}`,
    kalender: { zeit: 5.6 } },
  // Regen: Eine Weinbergschnecke kriecht über die Unterzeile. Ein Tropfen trifft sie am Auge, sie zieht den Fühler ein und wartet kurz
  { n: "schnecke", ort: "unter", platz: "unter", wetter: "r",
    bild: `<b class="fu-u" style="${ZEILE}"><b class="fu-sch"><b class="fu-sch-w"><svg viewBox="-3.8 -4.5 8 4.6" style="width:1.34em"><defs><linearGradient id="fu-sch-s"><stop offset="0" stop-color="#a9bcc6" stop-opacity="0"/><stop offset="1" stop-color="#a9bcc6"/></linearGradient></defs><path class="k-ohne" fill="url(#fu-sch-s)" opacity=".55" d="M-12 -.02L-3 -.14V.1L-12 .05Z"/>`
      + dreh("fu-sch-k", -3.4, 0, P("-3.7,0! -2.9,-.5 -1.9,-.95 .6,-1.05 1.5,-1.35 1.95,-2.1 2.5,-2.7 3.15,-2.72 3.55,-2.25 3.5,-1.6 3,-.95 2.75,-.35 2.9,0!", "#cbb593") + P("-3.7,0! -2.9,-.3 -.5,-.34 1.6,-.5 2.6,-1.15 3.45,-1.75 3,-.95 2.75,-.35 2.9,0!", "#a58c6c") + P("2.05,-2.15 2.5,-2.62 3.1,-2.64 3.4,-2.3 2.8,-2.3 2.3,-1.85", "#e3d2b4")
        + F("M1.3 -.95h.3v.16h-.3ZM1.75 -1.25h.28v.16h-.28ZM2.2 -1.55h.28v.16h-.28ZM1.95 -.85h.28v.16h-.28ZM2.4 -1.1h.26v.16h-.26ZM-2.6 -.5h.3v.14h-.3ZM-1.9 -.62h.3v.14h-.3ZM2.1 -1.95h.24v.15h-.24Z", "#8f7758") + L("M3.45 -1.6L3.85 -1.38M3.2 -1.45L3.5 -1.12", "#b79f7d", .17)
        + pendel(2.6, -2.5, L("M2.62 -2.5L2.3 -3.75", "#a58c6c", .19) + F(kreis(2.28, -3.85, .18), "#3d3434"), 6, 1.9, -.6) + pendel(3.05, -2.5, dreh("fu-sch-f", 3.05, -2.5, L("M3.05 -2.5L3.5 -3.85", "#cbb593", .21) + F(kreis(3.53, -3.95, .2), "#3d3434")), 6, 1.5))
      // Haus: fünf Umgänge, dunkle Bänder, Mündung am Hals
      + `<g class="fu-sch-h">` + P("1.5,-1.05 1.35,-2.3 .7,-3.5 -.5,-4.1 -1.75,-3.75 -2.45,-2.75 -2.3,-1.6 -1.5,-.85 -.2,-.72", "#b88858") + P("1.5,-1.05 1.3,-1.6 .2,-1.15 -1.2,-1.35 -2.38,-2.2 -2.3,-1.6 -1.5,-.85 -.2,-.72", "#8a6040") + P("-.5,-3.95 .55,-3.42 1.1,-2.5 .4,-3.05 -.6,-3.3 -1.55,-3.1 -1.5,-3.6", "#dcb98a")
        + S("1.25,-1.5 .2,-.98 -1.1,-1.15 -2,-2 -1.95,-3 -1.15,-3.6 -.15,-3.4 .45,-2.6 .2,-1.85 -.5,-1.55 -1.2,-1.85 -1.35,-2.5 -.85,-2.95 -.3,-2.7 -.25,-2.25 -.65,-2.15", "#6f4a30", .17) + S("-1.72,-2.3 -1.62,-2.95 -1.05,-3.35 -.3,-3.2 .15,-2.6 0,-2.05", "#8f6541", .12) + P("1.5,-1.05 1.35,-2.3 1.02,-1.7 .95,-1", "#ecd9bb")
        + F("M-1.5 -3.52q.2 -.3 .38 0q.05 .3 -.19 .32q-.25 -.02 -.19 -.32ZM.55 -2.9q.16 -.24 .3 0q.04 .24 -.15 .26q-.2 -.02 -.15 -.26Z", "#e9f1f4") + `</g>`
      + `<g class="fu-sch-t"><path fill="#8fb0c2" d="M3.5 -4.75Q3.7 -4.35 3.7 -4.2A.2 .2 0 1 1 3.3 -4.2Q3.3 -4.35 3.5 -4.75Z"/></g></svg></b></b></b>`,
    css: `.i-unter .fu-schnecke:is(span){display:contents;animation:none}.fu-sch{position:absolute;bottom:0;left:0;width:calc(100% - 1.34em);height:0;animation:fu-sch 300s linear 3.2s infinite}.fu-sch-w{position:absolute;left:0;bottom:0;animation:fu-sch-w 300s steps(1,end) 3.2s infinite}.fu-sch-w>svg{display:block;height:auto;overflow:visible}
@keyframes fu-sch{0%,100%{transform:translate(0,0)}50%{transform:translate(100%,0)}}@keyframes fu-sch-w{0%{transform:scale(1,1)}50%,100%{transform:scale(-1,1)}}
.fu-sch-k{animation:fu-sch-k 3s ease-in-out infinite}@keyframes fu-sch-k{0%,100%{transform:scale(1,1)}50%{transform:scale(1.045,.97)}}
.fu-sch-h{animation:fu-sch-h 3s ease-in-out -.5s infinite}@keyframes fu-sch-h{0%,100%{transform:translate(0,0)}50%{transform:translate(.16px,-.04px)}}
.fu-sch-t{animation:fu-sch-t 11s linear 2.8s infinite both}@keyframes fu-sch-t{0%,8%{transform:translate(0,-16px);opacity:0;animation-timing-function:cubic-bezier(.5,0,.9,.5)}9%{opacity:1}13%{transform:translate(0,.3px);opacity:1}13.5%,100%{transform:translate(0,.3px);opacity:0}}
.fu-sch-f{animation:fu-sch-f 11s ease-in-out 2.8s infinite both}@keyframes fu-sch-f{0%,13%{transform:rotate(0deg) scale(1)}15%,32%{transform:rotate(14deg) scale(.34)}46%{transform:rotate(4deg) scale(.7)}60%,100%{transform:rotate(0deg) scale(1)}}` },
  // Herbst: Eine Kreuzspinne seilt sich vom oberen Rand ab, tastet mit den Vorderbeinen ins Leere und klettert wieder hinauf
  { n: "spinne", ort: "buehne", platz: "rand-o", zeit: "h", stufe: 2,
    bild: `<div class="fu-b" style="top:0;left:78%;width:27px"><svg viewBox="0 0 10 12.5"><g class="fu-spi"><g class="k-ohne">${L("M5 -200V2", "#9aa4ac", .13)}${F(kreis(5, -5.5, .2) + kreis(5, -11, .15) + kreis(5, -19, .22) + kreis(5, -31, .17), "#c3d2da")}</g><g class="fu-pendel" style="transform-box:view-box;transform-origin:5px -14px;--w:2.2deg;--d:1.5s">`
      + [[1, "#94704f", "#4f382b"], [-1, "#7d5c42", "#45312a"]].map(([s, c, d], k) => { const X = t => t.replace(/([ML ])(-?[\d.]+) (-?[\d.]+)/g, (_, b, x, y) => `${b}${f(5 + s * x)} ${y}`), bein = (t, ringe) => L(X(t), c, .34) + L(X(ringe), d, .36);
        return pendel(5, 7.3, bein(s > 0 ? "M.5 6.9L2.1 5.2L1.9 2.6L.1 .3" : "M.5 6.9L2.5 5.3L3.1 3L2.6 1.4", s > 0 ? "M1.95 5.4L2.1 5.2L2.08 4.9M1.92 3L1.9 2.6L1.7 2.35" : "M2.3 5.45L2.5 5.3L2.6 5M3 3.3L3.1 3L3 2.7"), 2, 1.1, k * -.5)
          + pendel(5, 7.4, bein("M.6 7.4L2.3 6.9L3.1 8.2", "M2.05 7L2.3 6.9L2.45 7.15"), 3, .9, k * -.4) + dreh("fu-spi-v" + (k ? "" : "2"), 5, 7.8, bein("M.6 7.9L2.9 7.6L4.1 9.3L4 10.9", "M2.6 7.65L2.9 7.6L3.1 7.85M3.9 9L4.1 9.3L4.09 9.7") + bein("M.45 8.3L1.9 9.2L2.2 11L1.5 12.3", "M1.65 9.05L1.9 9.2L1.95 9.5M2.15 10.7L2.2 11L2 11.35")); }).join("")
      + P("5,6.3 5.85,6.8 6.1,7.7 5.6,8.55 5,8.8 4.4,8.55 3.9,7.7 4.15,6.8", "#6b4c38") + P("5,6.9 5.3,7.5 5.2,8.4 5,8.55 4.8,8.4 4.7,7.5", "#b08a62")
      + P("5,1.9 5.9,2.35 6.85,3.6 7,4.9 6.2,6.3 5,6.75 3.8,6.3 3,4.9 3.15,3.6 4.1,2.35", "#9c7551") + P("5,2.1 5.6,2.6 5.75,3.2 6.2,3.9 6.1,4.9 5.5,6 5,6.3 4.5,6 3.9,4.9 3.8,3.9 4.25,3.2 4.4,2.6", "#5f4230") + P("3.2,3.6 3.9,2.6 3.7,3.5 3.5,4.5 3.9,5.9 3.1,5", "#c29b71")
      + F(kreis(5, 2.95, .17, .24) + kreis(5, 3.75, .2, .32) + kreis(5, 4.6, .27, .34) + kreis(5, 5.45, .17, .3) + kreis(4.3, 4.62, .28, .18) + kreis(5.7, 4.62, .28, .18), "#f6eedd") + `</g></g></svg></div>`,
    css: `.fu-spi{animation:fu-spi 17s ease-in-out 2.4s infinite both}@keyframes fu-spi{0%,2%{transform:translate(0,-16px)}14%{transform:translate(0,24px)}18%{transform:translate(0,21.5px)}32%{transform:translate(0,41px)}35%,58%{transform:translate(0,40px)}66%{transform:translate(0,28px)}69%{transform:translate(0,28px)}77%{transform:translate(0,13px)}80%{transform:translate(0,13px)}92%,100%{transform:translate(0,-16px)}}
.fu-spi-v,.fu-spi-v2{animation:fu-spi-v 2.1s ease-in-out infinite alternate}.fu-spi-v2{animation:fu-spi-v2 1.7s ease-in-out infinite alternate}@keyframes fu-spi-v{0%,30%{transform:rotate(-3deg)}70%,100%{transform:rotate(7deg)}}@keyframes fu-spi-v2{0%,40%{transform:rotate(4deg)}80%,100%{transform:rotate(-8deg)}}` },
  // Montag: Jemand hat die Kaffeetasse auf der Zeitung abgestellt, zweimal – der Abdruck ist ungleich dick, ein Tropfen ist noch losgelaufen
  { n: "kaffeering", ort: "buehne", platz: "rand-ul", tage: "1", stufe: 2,
    bild: `<div class="fu-b" style="left:max(12px,6%);bottom:14%;width:clamp(64px,9.4vw,100px);opacity:calc(.92 - var(--ip,0) * 3)"><svg viewBox="0 0 42 43">`
      + F(fleck(23.6, 16.6, 14.6, .8, -175, 62, 26, 41), "#a9794a", `opacity=".2"`) + F(fleck(23.6, 16.6, 15.3, .13, -150, -18, 14, 9), "#8a5a30", `opacity=".3"`)
      + F(kreis(19, 21.4, 13.4, 13.3), "#c98f50", `opacity=".06"`) + F(fleck(19, 21.4, 14.6, 1.25, 0, 360, 34, 7), "#a06c3c", `opacity=".34" fill-rule="evenodd"`)
      + F(fleck(19, 21.4, 14.7, 1.15, 62, 205, 20, 23), "#95602f", `opacity=".26"`) + F(fleck(19, 21.4, 15.75, .24, 28, 214, 26, 5) + fleck(19, 21.4, 15.7, .17, 232, 318, 12, 15) + fleck(19, 21.4, 15.6, .14, 334, 372, 8, 31), "#6f4320", `opacity=".5"`) + F(fleck(19, 21.4, 13.35, .15, 74, 176, 16, 3) + fleck(19, 21.4, 13.45, .1, 196, 262, 10, 12), "#7d4f26", `opacity=".38"`)
      + P("27.2,34.6! 28.6,33.6! 29.7,35.9 30.2,38.2 31.5,40 30.6,41.9 28.6,41.7 28,39.8 28.5,37.6", "#a06c3c", `opacity=".34"`) + P("28.2,40.2 28.7,41.6 30.5,41.9 31.5,40.3 31.1,39.2! 31.1,40.7 29.9,41.5 28.8,41.1", "#6f4320", `opacity=".5"`)
      + F(kreis(37, 33.4, 1.15, 1.05) + kreis(39.1, 30.1, .42) + kreis(35.4, 37.6, .6, .55) + kreis(3.3, 37.4, .5, .55), "#a06c3c", `opacity=".3"`) + F(kreis(37, 33.4, 1.2, 1.1) + kreis(37, 33.3, .98, .88) + kreis(35.4, 37.6, .64, .59) + kreis(35.4, 37.55, .46, .41), "#6f4320", `opacity=".45" fill-rule="evenodd"`) + `</svg></div>` },
  // Eselsohr oben rechts: Hebt sich die Ecke, schaut für einen Moment ein echtes darunter hervor
  { n: "eselsohr", ort: "buehne", platz: "rand-or",
    bild: `<div class="fu-b" style="top:0;right:0;width:clamp(36px,5.2vw,58px)"><svg viewBox="0 0 20 22"><defs><linearGradient id="fu-eo-g" gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="1.5" y2="18.5"><stop offset="0" stop-color="#fdfcf9"/><stop offset=".16" stop-color="#efebe2"/><stop offset=".55" stop-color="#e3ddd1"/><stop offset="1" stop-color="#eeeae1"/></linearGradient><linearGradient id="fu-eo-s" gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="14.5" y2="5.5"><stop offset="0" stop-color="#6f6a78" stop-opacity=".2"/><stop offset="1" stop-color="#6f6a78" stop-opacity="0"/></linearGradient><clipPath id="fu-eo-k"><path d="M0 0H20V20Z"/></clipPath><clipPath id="fu-eo-f"><path d="M0 0L20 20Q10 19.5 .8 19.2Q.1 10 0 0Z"/></clipPath></defs>`
      + `<path fill="#fbf9f4" d="M0 0H20V20Z"/><g clip-path="url(#fu-eo-k)">${F("M6 2.3H17.6V3.6H6Z", "#8f8981")}${L("M5 5.4H17.6M7 6.8H17.6M8 8.2H16M10 11H17.6M11 12.4H17.6M12 13.8H15.4", "#cbc5ba", .42)}</g>`
      + (() => { const ohr = P("-1.1,1! -1.75,-2 -1.95,-4.6 -1.2,-7.4 .15,-9.6! 1.35,-7.2 1.85,-4.4 1.6,-1.8 1.1,1!", "#9d9797") + P("-1.1,1! -1.75,-2 -1.95,-4.6 -1.2,-7.4 .15,-9.6! -.7,-6.6 -1,-3.6 -.75,1!", "#7b7577") + P("-.7,1! -1.1,-2.2 -1.15,-4.6 -.6,-6.7 .15,-8.2! .85,-6.5 1.15,-4.4 .95,-2 .6,1!", "#d8bdb0") + P("-.7,1! -1.1,-2.2 -1.15,-4.6 -.6,-6.7 .15,-8.2! -.2,-5.4 -.15,-2.4 0,1!", "#b99c92")
        + P("-1.02,-7.85! -.6,-8.6 .15,-9.6! .8,-8.5 1.15,-7.7! .6,-7.95 .15,-8.35! -.4,-8.05", "#625c5e") + F("M-.9 .6L-.7 -2.4L-.3 -.4L.1 -2.8L.35 -.4L.8 -2L.75 .6Z", "#efe6da"), teil = (x, w, kl) => `<g transform="translate(${x} 10.9) rotate(${w})">${kl ? dreh(kl, 0, 0, ohr) : ohr}</g>`;
        return `<g clip-path="url(#fu-eo-k)"><g transform="rotate(45 10 10)"><g class="fu-eo-r">${teil(7.5, -13)}${teil(12.6, 12, "fu-eo-z")}${P("8.5,11.4! 8.5,9.6 8.9,8.3! 9.1,9.1! 9.5,7.8 10.2,6.9! 10.1,8.4! 10.6,7.8 11.2,7.6! 11,8.9! 11.6,10 11.6,11.4!", "#7a6f70") + S("9.4,10.4 9.5,9.4 9.9,8.2|10.5,10.4 10.5,9.3 10.9,8.3", "#5f5658", .2)}</g></g></g>`; })()
      + `<path fill="url(#fu-eo-s)" d="M0 0L20 20V10L10 0Z"/><path class="fu-ohr-s" fill="#6f6a78" opacity=".2" d="M0 0L20 20Q11 21.2 2 21Q.5 10 0 0Z"/>`
      + `<g class="fu-ohr"><path fill="url(#fu-eo-g)" d="M0 0L20 20Q10 19.5 .8 19.2Q.1 10 0 0Z"/><g clip-path="url(#fu-eo-f)">${F("M2 9H3.4V17.6H2ZM10.6 13.6H13V17.6H10.6Z", "#aaa398")}${L("M4.8 7.4V17.6M6.2 8.8V17.6M7.6 10.2V15M9 11.6V17.6M14.5 16.2V17.6M16 17.6V18", "#c4bdb1", .42)}</g>${F("M20 20Q10 19.5 .8 19.2L.9 18.7Q10 19.1 19.4 19.5Z", "#c6bfb2")}</g></svg></div>`,
    css: `.fu-ohr{transform-box:view-box;transform-origin:10px 10px;animation:fu-ohr 13s ease-in-out infinite}@keyframes fu-ohr{0%,24%,66%,100%{transform:rotate(-45deg) scale(1,1) rotate(45deg)}33%,56%{transform:rotate(-45deg) scale(1,.88) rotate(45deg)}44%{transform:rotate(-45deg) scale(1,.91) rotate(45deg)}}
.fu-ohr-s{transform-box:view-box;transform-origin:10px 10px;animation:fu-ohr-s 13s ease-in-out infinite}@keyframes fu-ohr-s{0%,24%,66%,100%{transform:scale(1);opacity:.2}33%,56%{transform:scale(1.03);opacity:.13}}
.fu-eo-r{animation:fu-eo-r 13s ease-in-out infinite}@keyframes fu-eo-r{0%,26%,65%,100%{transform:translate(0,12px)}32%{transform:translate(0,-.5px)}35%,56%{transform:translate(0,0)}}
.fu-eo-z{animation:fu-eo-z 13s ease-in-out infinite}@keyframes fu-eo-z{0%,39%,42%,47%,50%,100%{transform:rotate(0deg)}40%{transform:rotate(15deg)}41%{transform:rotate(-4deg)}48%{transform:rotate(17deg)}49%{transform:rotate(-3deg)}}` },
  // Sommer: Eine Stubenfliege landet auf der Zeitung, putzt sich die Vorderbeine, läuft ein Stück und fliegt weiter; der Schatten verrät, wie hoch sie ist
  { n: "fliege", ort: "buehne", platz: "rand-ur", zeit: "s", stufe: 2,
    bild: `<div class="fu-b" style="right:16%;bottom:20%;width:18px"><div class="fu-flg"><div class="fu-fl-s"><svg viewBox="-5 -5 10 10">${P("0,-3 1.1,-2.4 1.5,-.5 3.5,2.2 3.4,4 1.5,3.4 0,4 -1.5,3.4 -3.4,4 -3.5,2.2 -1.5,-.5 -1.1,-2.4", "#6f6a78", `opacity=".3"`)}</svg></div><div class="fu-fl-d"><svg viewBox="-5 -5 10 10">`
      + S("-.9,-1.2 -2.2,-2! -2.7,-3.1! -3.3,-3.4|-1.1,-.3 -2.9,-.5! -4,.6! -4.6,.7|-.9,.5 -2.5,1.7! -3.3,3.8! -3.8,4.5|.9,-1.2 2.2,-2! 2.7,-3.1! 3.3,-3.4|1.1,-.3 2.9,-.5! 4,.6! 4.6,.7|.9,.5 2.5,1.7! 3.3,3.8! 3.8,4.5", "#3a3432", .27)
      + P("0,.3 1.2,.8 1.5,2.1 .9,3.5 0,4 -.9,3.5 -1.5,2.1 -1.2,.8", "#6d645c") + F("M-.2 1H.2V3.7H-.2ZM-1.3 1.5L-.5 1.7V2L-1.4 1.9ZM1.3 1.5L.5 1.7V2L1.4 1.9ZM-1.3 2.5L-.5 2.6V2.9L-1.2 2.9ZM1.3 2.5L.5 2.6V2.9L1.2 2.9Z", "#3a3432")
      + P("0,-1.9 1.05,-1.6 1.4,-.5 1.05,.5 0,.8 -1.05,.5 -1.4,-.5 -1.05,-1.6", "#857c74") + F("M-.85 -1.45L-.6 -1.55L-.55 .35L-.8 .3ZM-.3 -1.65H-.08V.45H-.3ZM.08 -1.65H.3V.45H.08ZM.6 -1.55L.85 -1.45L.8 .3L.55 .35Z", "#3a3432")
      + P("0,-3.05 .7,-2.95 .9,-2.3 .5,-1.8 -.5,-1.8 -.9,-2.3 -.7,-2.95", "#4a4340") + P(".28,-2.95 .8,-3.05 1.25,-2.6 1.1,-2.05 .6,-2 .35,-2.4|-.28,-2.95 -.8,-3.05 -1.25,-2.6 -1.1,-2.05 -.6,-2 -.35,-2.4", "#96423a") + F(kreis(.72, -2.72, .2, .15) + kreis(-.9, -2.72, .2, .15), "#c98577")
      + `<g class="fu-fl-flug"><g class="fu-flimmer">${E(-2.7, -.3, 2.6, 1.9, "#c9d6de", `opacity=".5"`)}${E(2.7, -.3, 2.6, 1.9, "#c9d6de", `opacity=".5"`)}</g></g>`
      + `<g class="fu-fl-ruhe">${P(".5,-.9! 1.7,-.5 3.1,1.4 3.6,3.5 2.9,4.3 1.8,3.5 .8,1.5|-.5,-.9! -1.7,-.5 -3.1,1.4 -3.6,3.5 -2.9,4.3 -1.8,3.5 -.8,1.5", "#d5dfe5", `opacity=".72"`)}${S(".5,-.9 1.7,-.5 3.1,1.4 3.55,3.3|.7,-.5 1.7,1.2 2.8,3.9|.9,.3 1.3,1.5 2.1,3.2|-.5,-.9 -1.7,-.5 -3.1,1.4 -3.55,3.3|-.7,-.5 -1.7,1.2 -2.8,3.9|-.9,.3 -1.3,1.5 -2.1,3.2", "#8795a0", .13)}</g>`
      + `<g class="fu-fl-p1">${L("M-.45 -2.9L-.55 -3.7L.1 -4.5", "#3a3432", .26)}</g><g class="fu-fl-p2">${L("M.45 -2.9L.55 -3.7L-.1 -4.5", "#3a3432", .26)}</g></svg></div></div></div>`,
    css: `.fu-flg,.fu-fl-s,.fu-fl-d{position:relative}.fu-fl-s{position:absolute;inset:0}.fu-flg svg{display:block;width:100%;height:auto;overflow:visible}
.fu-flg{animation:fu-flg 20s linear 2.6s infinite both}@keyframes fu-flg{0%{transform:translate(-44vw,-46vh);opacity:0}1.5%{opacity:1}4%{transform:translate(-20vw,-20vh)}6.5%{transform:translate(-9vw,-27vh)}8.6%{transform:translate(4vw,-15vh)}10%{transform:translate(3vw,-5vh)}11%,36%{transform:translate(0,0)}40%,58%{transform:translate(23px,13px)}61%,80%{transform:translate(9px,31px)}84%{transform:translate(-8vw,-14vh)}90%{transform:translate(-32vw,-7vh);opacity:1}94%,100%{transform:translate(-66vw,-36vh);opacity:0}}
.fu-fl-d{animation:fu-fl-d 20s ease-in-out 2.6s infinite both}@keyframes fu-fl-d{0%{transform:rotate(135deg)}4%{transform:rotate(95deg)}6.5%{transform:rotate(60deg)}8.6%{transform:rotate(150deg)}10%{transform:rotate(215deg)}11%,34%{transform:rotate(200deg)}36%,56%{transform:rotate(120deg)}58%,78%{transform:rotate(218deg)}80%{transform:rotate(300deg)}84%,100%{transform:rotate(285deg)}}
.fu-fl-s{animation:fu-fl-s 20s linear 2.6s infinite both}@keyframes fu-fl-s{0%,8.6%{transform:translate(10px,40px) rotate(150deg) scale(.7);opacity:.35}10%{transform:translate(5px,18px) rotate(215deg) scale(.85);opacity:.6}11%,34%{transform:translate(1px,2px) rotate(200deg);opacity:1}36%,56%{transform:translate(1px,2px) rotate(120deg);opacity:1}58%,78%{transform:translate(1px,2px) rotate(218deg);opacity:1}80%{transform:translate(1px,2px) rotate(300deg);opacity:1}84%,100%{transform:translate(10px,40px) rotate(285deg) scale(.7);opacity:.35}}
.fu-fl-p1{animation:fu-fl-p .26s ease-in-out infinite alternate}.fu-fl-p2{animation:fu-fl-p .26s ease-in-out -.26s infinite alternate}@keyframes fu-fl-p{from{transform:translate(0,.28px)}to{transform:translate(0,-.28px)}}
.fu-fl-flug{animation:fu-fl-f 20s steps(1,end) 2.6s infinite both}@keyframes fu-fl-f{0%,80%{opacity:1}11%{opacity:0}}
.fu-fl-ruhe{animation:fu-fl-r 20s steps(1,end) 2.6s infinite both}@keyframes fu-fl-r{0%,80%{opacity:0}11%{opacity:1}}`,
    kalender: { zeit: 6 } },
  // Eingangsstempel mit dem Datum von heute, schief und ungleichmäßig aufgedrückt; danach hakt ihn jemand mit dem Grünstift ab
  { n: "eingangsstempel", ort: "buehne", platz: "rand-ur", stufe: 2,
    bild: `<div class="fu-b" style="right:max(18px,7%);bottom:15.5%;width:138px;opacity:calc(.9 - var(--ip,0) * 3)"><div class="fu-stp"><div class="fu-stp-a"><svg viewBox="0 0 138 68">`
      + L("M5.5 2.2Q40 1.6 70 2.1T132.6 2Q136 2 135.9 5.4Q136.3 34 135.8 62.4Q135.9 66 132.4 65.9Q68 66.4 5.4 65.8Q2 65.9 2.1 62.3Q1.7 34 2.2 5.6Q2.2 2.3 5.5 2.2Z", "#3f64a3", 2.3) + L("M7.2 5.6H130.8Q132.5 5.6 132.5 7.3V60.6Q132.5 62.3 130.8 62.3H7.2Q5.5 62.3 5.5 60.6V7.3Q5.5 5.6 7.2 5.6ZM12 24.4H126M12 46.4H126", "#3f64a3", .75)
      + `<path fill="none" stroke-linejoin="round" stroke="#3f64a3" stroke-width="1.75" d="${mittig("EINGEGANGEN", 69, 11, 1.3, 1.5)}"/><path fill="none" stroke-linejoin="round" stroke="#3f64a3" stroke-width=".95" d="${mittig("MAINZ · POSTSTELLE", 69, 51.2, .86, 1.7)}"/></svg><em class="fu-stp-d">{{TAG}}</em><svg class="fu-stp-o" viewBox="0 0 138 68">`
      + (() => { const z = zufall(77); let d = ""; for (let i = 0; i < 74; i++) { const x = 3 + 132 * z() ** .7, y = 2 + 63 * z(), r = .25 + .75 * z() ** 3; d += K(`${f(x - r)},${f(y)} ${f(x)},${f(y - r * .7)} ${f(x + r * 1.3)},${f(y + r * .2)} ${f(x + r * .1)},${f(y + r * .8)}`); } return F(d, "#f5f3ee", `opacity=".9"`); })()
      + P("84,68 92,44 112,34 138,28! 138,68!", "#f5f3ee", `opacity=".3"`) + P("108,68 114,52 126,46 138,43! 138,68!", "#f5f3ee", `opacity=".28"`) + P("0,0! 26,0! 18,7 6,12 0,20!", "#f5f3ee", `opacity=".34"`) + `</svg></div>`
      + `<svg class="fu-stp-h" viewBox="0 0 138 68">${P("114.6,52.4! 115.9,51.3 117,51.9 120.2,58.4 127,46.2 138.5,34! 130,46.4 121.6,62.3! 119.6,62.6", "#4f8a62")}${S("128,62 130.6,56.4 131.4,61.4 134.4,56.8 134.8,61 139.5,58.6 149,56", "#4f8a62", 1.05)}</svg></div></div>`,
    css: `.fu-stp{position:relative;transform:rotate(-7deg)}.fu-stp svg{display:block;width:100%;height:auto;overflow:visible}.fu-stp .fu-stp-o,.fu-stp .fu-stp-h{position:absolute;left:0;top:0}
.fu-stp-d{position:absolute;left:0;right:0;top:25.5px;font:700 17px/20px var(--serif,Georgia,serif);letter-spacing:.07em;text-align:center;color:#3f64a3;transform:rotate(.7deg)}
.fu-stp-a{animation:fu-stp-a .5s cubic-bezier(.5,0,.3,1) 3.1s both}@keyframes fu-stp-a{0%{transform:scale(1.9);opacity:0}55%{transform:scale(.97);opacity:1}100%{transform:scale(1);opacity:1}}
.fu-stp-h{transform-origin:78% 88%;animation:fu-stp-h .35s ease-out 4.4s both}@keyframes fu-stp-h{from{transform:scale(.6,.75);opacity:0}to{transform:scale(1);opacity:1}}` },
  // Eine Katze ist mit Tinte an den Pfoten über die Zeitung gelaufen: Die Abdrücke werden blasser, am Ende hat sie sich geduckt und ist abgesprungen
  { n: "pfoten", ort: "buehne", platz: "rand-ul", stufe: 2,
    bild: `<div class="fu-b" style="left:max(8px,5%);bottom:9%;width:clamp(130px,22vw,220px);opacity:calc(.62 - var(--ip,0) * 3)"><svg viewBox="0 0 80 40"><defs><g id="fu-pf-t">${PFOTE}</g></defs>`
      + [[4, 35, 54, 1, 1], [10.6, 29.6, 58, -1, .97], [18.4, 31, 66, 1, .9], [25.4, 25.4, 64, -1, .84], [33.4, 26.4, 68, 1, .78], [40.2, 20.6, 62, -1, .72], [47.8, 21.4, 60, 1, .66], [54, 14.8, 56, -1, .6], [66, 15.2, 52, 1, .66], [62.4, 10.7, 50, -1, .66], [73.9, 8.5, 46, 1, .8], [70.2, 4.6, 44, -1, .8]].map(([x, y, w, s, o], i) =>
        `<g class="fu-pfote" style="animation-delay:${f(2.4 + (i < 8 ? i * .3 : 2.5 + (i - 8 >> 1) * .35))}s"><use href="#fu-pf-t" opacity="${o}" transform="translate(${x} ${y}) rotate(${w}) scale(${f(s * .82)} ${i === 8 || i === 9 ? .98 : .82})"/></g>`).join("")
      + `<g class="fu-pfote" style="animation-delay:5.1s">${P("65.2,14.5! 63,16.1 61.7,17.6! 63.8,17.3 66.2,16.1!|61.6,10! 59.4,11.6 58.1,13.1! 60.2,12.8 62.6,11.6!", "#8d827e", `opacity=".4"`)}</g></svg></div>`,
    css: `.fu-pfote{opacity:0;animation:fu-pfotenspur 28s linear infinite}@keyframes fu-pfotenspur{0%{opacity:0}.7%,78%{opacity:1}88%,100%{opacity:0}}`, kalender: { zeit: 8 } },
  // Büroklammer am oberen Rand, darunter ein gepresstes Weinblatt
  { n: "bueroklammer", ort: "buehne", platz: "rand-ol",
    bild: `<div class="fu-b" style="top:-9px;left:max(20px,9%);width:18.5px"><svg viewBox="0 0 10 26"><g transform="rotate(7 5 0)">`
      + dreh("fu-bk-w", 4.5, 9, `<g transform="translate(4.6 19.4) rotate(-9) scale(1.06)">${P(".3,-2.3! 1.5,-4.2! 3.2,-4.5! 4.6,-3! 5.8,-2.7! 5.8,-1.1! 6.8,.3! 5.4,1! 4.5,1.2! 5.3,2.9! 4.5,4.4! 3.1,4.2! 2.2,3.6! 1.8,5.5! .2,7.4! -1.5,5.7! -2,3.8! -3,4.6! -4.4,4.5! -5.1,3! -4.4,1.4! -5.6,1.1! -6.7,.1! -5.8,-1.2! -5.7,-2.8! -4.4,-3! -3.2,-4.4! -1.4,-4.2!", "#6f6a78", `opacity=".16" transform="translate(.45 .6)"`)}`
        + L("M0 -2.2Q.1 -6 -.7 -9.4", "#a8735a", .42) + P(".1,-2.5! .9,-4.3 2.2,-4.8! 3,-4.1! 4.3,-3.6! 4.4,-2.7! 5.7,-2.5! 5.5,-1.2! 6.6,.1! 5.2,.5! 4.2,1! 5,2! 4.9,3.1! 4.1,4.3! 3,3.8! 2,3.3! 1.9,4.6! 1,5.6! .1,7.2! -.9,5.6! -1.8,4.7! -1.9,3.3! -2.9,3.9! -4.1,4.2! -4.8,3! -5,2! -4.1,1! -5.2,.6! -6.5,0! -5.4,-1.2! -5.6,-2.5! -4.3,-2.7! -4.2,-3.7! -2.9,-4.1! -2.1,-4.7! -.8,-4.2", "#a9ab68")
        + P(".1,-2.5! -.8,-4.2 -2.1,-4.7! -2.9,-4.1! -4.2,-3.7! -4.3,-2.7! -5.6,-2.5! -5.4,-1.2! -6.5,0! -5.2,.6! -4.1,1! -5,2! -4.8,3! -4.1,4.2! -2.9,3.9! -1.9,3.3! -1.8,4.7! -.9,5.6! .1,7.2!", "#96985a") + P("5.7,-2.5! 5.5,-1.2! 6.6,.1! 5.2,.5! 4.9,-.8|.1,7.2! 1,5.6! 1.9,4.6! .9,4.4 -.1,5.2|-4.1,4.2! -4.8,3! -5,2! -3.9,2.8", "#bf9458")
        + S(".05,-2.4 .1,2 .1,6.2|.05,-2.3 2.2,-1.6 5.4,-.4|.05,-2.3 -2.2,-1.6 -5.3,-.4|.05,-2.3 1.9,.2 4,3.3|.05,-2.3 -1.9,.2 -3.9,3.2|.05,-2.3 1.2,-3.4 2.1,-4|.05,-2.3 -1.1,-3.4 -2,-4", "#d9d6a2", .22) + `</g>`)
      + (() => { const d = "M7.6 8.6V20.2A2.95 2.95 0 0 1 1.7 20.2V5.2A2.2 2.2 0 0 1 6.1 5.2V17.6A1.25 1.25 0 0 1 3.6 17.6V8"; return L(d, "#6f6a78", 1.05, `opacity=".22" transform="translate(.5 .6)"`) + L(d, "#616e7a", 1.16) + L(d, "#a3b0ba", .72, `transform="translate(-.1 -.06)"`) + L(d, "#e8eef1", .24, `transform="translate(-.2 -.14)"`); })()
      + `<g class="fu-bk-l">${L("M1.5 7.5V11", "#fdfcf9", .42)}</g></g></svg></div>`,
    css: `.fu-bk-w{animation:fu-bk-w 7s ease-in-out infinite}@keyframes fu-bk-w{0%,45%,100%{transform:rotate(0deg)}56%{transform:rotate(3.2deg)}66%{transform:rotate(-1.6deg)}76%{transform:rotate(1.6deg)}86%{transform:rotate(-.4deg)}}
.fu-bk-l{animation:fu-bk-l 7s ease-in-out infinite}@keyframes fu-bk-l{0%,58%{transform:translate(0,-3px);opacity:0}64%{opacity:1}74%{opacity:1}80%,100%{transform:translate(0,9px);opacity:0}}` },
  // Ein rotes Lesebändchen hängt vom oberen Rand und schwingt weich nach; unten ist das Mainzer Doppelrad eingewebt
  { n: "lesezeichen", ort: "buehne", platz: "rand-o",
    bild: (() => { const band = (y, h) => F(`M1 ${y}H7V${y + h}H1Z`, "url(#fu-lz-g)") + F(`M1 ${y}H1.5V${y + h}H1ZM6.5 ${y}H7V${y + h}H6.5Z`, "#8f1727", `opacity=".55"`);
      return `<div class="fu-b" style="top:0;right:max(40px,13%);width:14px"><svg viewBox="0 0 8 46"><defs><linearGradient id="fu-lz-g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1.6" y2="43">${[["#861524", 0], ["#b31c2c", .07], ["#cb3a42", .2], ["#b81e2d", .33], ["#98192a", .43], ["#c02433", .54], ["#cf434a", .63], ["#b81e2d", .76], ["#a81a2a", 1]].map(([c, o]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs><g class="fu-lz-1">${F("M2 0H8L8.3 42.6L5.3 39.4L2.2 42.8Z", "#6f6a78", `opacity=".16"`)}`
      + band(-1, 15.1) + dreh("fu-lz-2", 4, 14, band(13.5, 14.7) + dreh("fu-lz-3", 4, 28, F("M1 27.4H7V42.3L4 39L1 42.3Z", "url(#fu-lz-g)") + F("M1 27.4H1.5V41.7L1 42.3ZM6.5 27.4H7V42.3L6.5 41.7Z", "#8f1727", `opacity=".55"`)
          // Mainzer Doppelrad: zwei Räder, durch ein Kreuz verbunden
          + [30.9, 35.6].map(y => L(kreis(4, y, 1.35) + [0, 60, 120].map(w => { const c = Math.cos((w + 30) * Math.PI / 180) * 1.3, s = Math.sin((w + 30) * Math.PI / 180) * 1.3; return `M${f(4 - c)} ${f(y - s)}L${f(4 + c)} ${f(y + s)}`; }).join(""), "#f6ecdf", .32)).join("") + L("M4 32.3V34.2M3.2 33.25H4.8", "#f6ecdf", .36)
          + dreh("fu-lz-f", 1.2, 42, L("M1.15 42Q.9 43 1.35 43.7T1.1 45.3", "#b81e2d", .2)) + L("M1.9 41.3Q2.1 41.9 1.9 42.5M6.7 42Q6.6 42.7 6.9 43.2", "#98192a", .16))) + `</g></svg></div>`; })(),
    css: `.fu-lz-1{transform-box:view-box;transform-origin:4px 0;animation:fu-lz-1 9s ease-in-out infinite}@keyframes fu-lz-1{0%,30%,100%{transform:rotate(0deg)}38%{transform:rotate(3.4deg)}50%{transform:rotate(-2.4deg)}62%{transform:rotate(1.5deg)}74%{transform:rotate(-.8deg)}86%{transform:rotate(.3deg)}}
.fu-lz-2{animation:fu-lz-2 9s ease-in-out infinite}@keyframes fu-lz-2{0%,32%,100%{transform:rotate(0deg)}41%{transform:rotate(2.6deg)}53%{transform:rotate(-2.1deg)}65%{transform:rotate(1.4deg)}77%{transform:rotate(-.8deg)}89%{transform:rotate(.3deg)}}
.fu-lz-3{animation:fu-lz-3 9s ease-in-out infinite}@keyframes fu-lz-3{0%,34%,100%{transform:rotate(0deg)}44%{transform:rotate(3.4deg)}56%{transform:rotate(-2.8deg)}68%{transform:rotate(1.8deg)}80%{transform:rotate(-1deg)}92%{transform:rotate(.4deg)}}
.fu-lz-f{animation:fu-lz-f 9s ease-in-out infinite}@keyframes fu-lz-f{0%,36%,100%{transform:rotate(0deg)}47%{transform:rotate(26deg)}59%{transform:rotate(-22deg)}72%{transform:rotate(12deg)}84%{transform:rotate(-6deg)}}` },
  // Haftnotiz: Ein Kugelschreiber kritzelt ein Gesicht darauf – kaum ist er weg, zwinkert es
  { n: "haftnotiz", ort: "buehne", platz: "rand-ur",
    bild: `<div class="fu-b" style="right:max(12px,5.4%);bottom:11%;width:clamp(46px,6.2vw,66px)"><svg viewBox="0 0 30 31"><defs><linearGradient id="fu-hn-g" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="#f3dc86"/><stop offset=".3" stop-color="#f8e699"/><stop offset=".8" stop-color="#f6e08a"/><stop offset="1" stop-color="#fbedb0"/></linearGradient></defs><g transform="rotate(5 15 15)">`
      + F("M1.6 3L28.4 3Q28.9 16 30.4 27.6Q24 28.2 20.6 29.6Q10 29 1 29.6Z", "#6f6a78", `opacity=".2"`) + F("M.6 .5L28.2 .2Q28 14 29.6 25.4Q25 25.7 22.4 28.2Q11 27.5 .2 28.3Q.9 14 .6 .5Z", "url(#fu-hn-g)") + F("M.6 .5L28.2 .2V3.9Q14 4.7 .65 4.2Z", "#e9cf72") + F("M29.6 25.4Q25 25.7 22.4 28.2Q23.6 26 23.3 23.6Q26.4 25.2 29.6 25.4Z", "#dcc05f") + F("M29.6 25.4Q26.4 25.2 23.3 23.6Q23.4 24.4 23.3 25Q26 25.9 29.6 25.4Z", "#fdf4c9")
      + `<g fill="none" stroke="#3b5794" stroke-width=".95" stroke-linecap="round">${HN.m}</g>`
      + `<g class="fu-hn-k"><g transform="rotate(38)">${F("M0 0L.3 -.5L.8 -2.6H-.8L-.3 -.5Z", "#aeb6bb")}${F("M0 0L-.3 -.5L-.8 -2.6H-.2Z", "#7f898f")}${F("M-.8 -2.6H.8L1.25 -5V-17.4Q1.2 -18 .7 -18H-.7Q-1.2 -18 -1.25 -17.4V-5Z", "#3b5794")}${F("M-.8 -2.6H-.3L-.45 -5V-18H-.7Q-1.2 -18 -1.25 -17.4V-5Z", "#2b4174")}${F("M.45 -4.6H.8V-16.8H.45Z", "#7f97c8")}${F("M-1.25 -11.4H1.25V-12.2H-1.25Z", "#d3d9dc")}${F("M-.5 -18H.5V-19.6Q.5 -20 0 -20Q-.5 -20 -.5 -19.6ZM1.1 -17.2H1.75V-12.6Q1.45 -12.1 1.1 -12.6Z", "#aeb6bb")}</g></g></g></svg></div>`,
    css: `.fu-hn-s{opacity:0;animation:fu-hn-s ${HN_D}s steps(1,end) infinite}@keyframes fu-hn-s{0%{opacity:1}68%,100%{opacity:0}}
.fu-hn-k{opacity:0;animation:fu-hn-w ${HN_D}s linear ${HN_V}s infinite both}${HN.weg}
.fu-hn-z{animation:fu-hn-z ${HN_D}s ease-in-out ${HN_V}s infinite both}@keyframes fu-hn-z{0%,37%,43%,58%,62%,100%{transform:scale(1,1)}38.5%,41.5%,60%{transform:scale(1.25,.14)}}`,
    kalender: { zeit: 6 } },
  // Der Domsgickel, ganz vergoldet, dreht sich auf dem Domkreuz in den Wind und pendelt nach. Kräht er, schaut meistens keiner hin
  { n: "domsgickel", ort: "logo", platz: "logo-dom", wetter: "sbrn",
    bild: F("M64.15 9.5L64.35 4.5H64.85L65.05 9.5Z", "#9a6d22") + F(kreis(64.6, 7.5, 1.12), "#d9ab43") + P("63.55,7.9 64.6,8.05 65.7,7.5 65.5,8.2 64.7,8.62 63.9,8.35", "#9a6d22") + P("63.75,7.3 64,6.75 64.6,6.55 64.5,6.95 64.1,7.3", "#fbeebd") + F("M63.9 6.2H65.3V6.55H63.9ZM63.8 8.55H65.4V8.9H63.8Z", "#b98730")
      + dreh("fu-gi", 64.6, 5.3,
        // Sichelfedern
        P("62.9,1.4! 62.4,-1.2 61.2,-3.5 59.2,-4.3 57.3,-3! 59,-3.2 60.2,-2.2 60.9,-.2 61.3,1.8!", "#c08f35") + P("62.6,1.6! 61.6,-.9 60.1,-2.4 58.4,-2.5 56.9,-1! 58.5,-1.5 59.8,-.8 60.7,.6 61.3,2.2!", "#e6bd55") + P("62.3,1.9! 61.1,.1 59.7,-.7 58.2,-.4 57.2,1! 58.6,.4 59.8,.7 60.7,1.6 61.4,2.7!", "#b98730") + P("62.2,2.2! 60.9,1.3 59.5,1.3 58.4,2.4! 59.7,2.1 60.8,2.5 61.9,3.1!", "#dcae47")
        + S("62,-.6 61,-2.6 59.3,-3.6 58,-3.3|61.9,.8 60.6,-1 59.2,-1.8 57.9,-1.5|61.5,1.5 60,.2 58.6,.1", "#f8e6ae", .16)
        // Leib mit Hals, Schenkel bis zur Stange
        + P("62.9,3.1! 63.9,4.3 64.1,5.5! 65.1,5.5! 65.4,4.3 66.5,3!", "#9a6d22") + P("61.6,2 62.3,.9 63.7,.6 65,.5 65.9,-.4 66.3,-1.9 67,-3 68,-3.3 68.8,-2.7 68.9,-1.9 68.6,-1 68.9,.3 68.5,2 67.3,3.3 65.4,4 63.3,3.7 62.1,3", "#e2b74d")
        + P("61.6,2 62.8,2.5 64.9,2.9 67,2.2 68.8,.4 68.5,2 67.3,3.3 65.4,4 63.3,3.7 62.1,3", "#b98730") + P("66.35,-1.9 67,-2.95 68,-3.25 67.4,-2.2 67.1,-.9 66.1,.5 64.9,.95 65.9,-.4", "#f8e6ae")
        + F("M66.6 -1L67.2 .5L66.3 .3L66.5 1.2L65.5 .8L65 1.3L65.2 .6ZM67.4 -1.2L68.3 .1L67.7 .2L67.9 1.1L67.1 .7Z", "#c89839")
        // Flügel in drei Lagen
        + P("66.2,1.1 65,.9 63.4,1.1 61.3,2.3! 62.4,2.5! 62.2,3! 63.5,2.9! 63.6,3.3! 65.2,2.9 66.2,2.1", "#9a6d22") + P("66.2,1.1 65,.9 63.4,1 61.9,1.9! 63,2.1! 63.1,2.5! 64.9,2.3 66,1.8", "#dcae47") + S("65.9,1.2 64.8,1.15 63.5,1.4|65.8,1.6 64.8,1.65 63.8,1.9", "#f8e6ae", .17)
        // Kamm, Kehllappen, Schnabel, Auge
        + P("66.9,-2.7 66.5,-3.7! 67.15,-3.45! 67.2,-4.6! 67.9,-3.75! 68.3,-4.7! 68.6,-3.6! 69.3,-4! 69.1,-2.9! 68,-3", "#c89839") + dreh("fu-gi-s", 68.7, -2.1, P("68.55,-2.3! 69.95,-1.85! 68.6,-1.7!", "#8a5f1d")) + P("68.6,-2.95! 69.5,-2.75 70.4,-2! 69.4,-2.1 68.6,-2.1!", "#c08f35") + P("68.45,-1.75 68.95,-1.45 69,-.7 68.5,-.35 68.2,-.9", "#b98730") + F(kreis(68.15, -2.35, .22), "#5c4118")
        + `<g class="fu-gi-l">${P("61,-3.3 59.4,-4.05 58.1,-3.5 59.3,-3.5 60.3,-2.8|66.9,-2.7 67.5,-3.1 67.2,-2.2 66.8,-1.2 66.5,-1.4", "#fffaf0")}</g>`),
    css: `.fu-gi{animation:fu-gi 15s ease-in-out infinite}@keyframes fu-gi{0%,36%{transform:scale(1,1)}41%{transform:scale(.72,1)}44%{transform:scale(1,1)}52%{transform:scale(-1,1)}55%{transform:scale(-.7,1)}58%,74%{transform:scale(-1,1)}77%{transform:scale(-.62,1)}80%{transform:scale(-.94,1)}88%{transform:scale(1,1)}91%{transform:scale(.8,1)}94%,100%{transform:scale(1,1)}}
.fu-gi-s{animation:fu-gi-s 15s ease-in-out infinite}@keyframes fu-gi-s{0%,27.5%,30%,31.5%,35.5%,100%{transform:rotate(0deg)}28.3%,29.4%{transform:rotate(17deg)}32.3%,34.6%{transform:rotate(26deg)}}
.fu-gi-l{animation:fu-gi-l 15s ease-in-out infinite}@keyframes fu-gi-l{0%,20%,30%,49%,58%,85%,93%,100%{opacity:0}25%,53%,89%{opacity:.9}}` },
  // Tauben am Dom: Auf dem Hochhaus wartet ein Tauber. Kaum landet sie vom Domkreuz her neben ihm, verbeugt er sich – sie fliegt wieder heim, er schaut ihr nach.
  // Die dritte sitzt auf dem linken Turm und hält sich heraus.
  { n: "domtauben", ort: "logo", platz: "logo-dom", wetter: "sbr",
    bild: dreh("fu-dt-a", 39.2, 33.7, `<g transform="translate(39.05 33.7) scale(2.6)">${taube(1, -1.6, 20)}</g>`)
      + dreh("fu-dt-b", 64.6, 9.2, `<g transform="translate(64.4 9.2) scale(2.6)"><g class="fu-dt-s">${rotbraun(taube(1, -2.5, 12))}</g><g class="fu-dt-w">${FLUGTAUBE}</g></g>`)
      + dreh("fu-dt-c", 92, 1.6, `<g transform="translate(92 1.6) scale(2.75)">${dreh("fu-dt-p", .1, -.25, taube(1, 0, 0))}</g>`),
    css: `.fu-dt-a{animation:fu-dt-a 21s steps(1,end) infinite}@keyframes fu-dt-a{0%,71%{transform:scale(1,1)}34%{transform:scale(-1,1)}}
.fu-dt-b{animation:fu-dt-b 26s linear infinite}@keyframes fu-dt-b{0%,13.4%{transform:translate(0,0) scale(1,1);animation-timing-function:cubic-bezier(.35,0,.6,.7)}16%{transform:translate(8px,-9.8px) scale(1,1);animation-timing-function:cubic-bezier(.4,.3,.5,1)}18.6%,24%{transform:translate(18.6px,-7.6px) scale(1,1)}24.01%,45%{transform:translate(18.6px,-7.6px) scale(-1,1);animation-timing-function:cubic-bezier(.35,0,.6,.7)}47.6%{transform:translate(10px,-10.8px) scale(-1,1);animation-timing-function:cubic-bezier(.4,.3,.5,1)}50.4%,79.9%{transform:translate(0,0) scale(-1,1)}80%,100%{transform:translate(0,0) scale(1,1)}}
.fu-dt-w{animation:fu-dt-w 26s steps(1,end) infinite}@keyframes fu-dt-w{0%,18.7%,50.5%{opacity:0}13.3%,44.9%{opacity:1}}
.fu-dt-s{animation:fu-dt-s 26s steps(1,end) infinite}@keyframes fu-dt-s{0%,18.7%,50.5%{opacity:1}13.3%,44.9%{opacity:0}}
.fu-dt-c{animation:fu-dt-c 26s linear infinite}@keyframes fu-dt-c{0%,10%{transform:translate(1px,0) scale(1,1)}10.01%,26%{transform:translate(1px,0) scale(-1,1)}30%,46%{transform:translate(-1.4px,0) scale(-1,1)}50%,72%{transform:translate(-6.5px,0) scale(-1,1)}72.01%{transform:translate(-6.5px,0) scale(1,1)}86%,100%{transform:translate(1px,0) scale(1,1)}}
.fu-dt-p{animation:fu-dt-p 26s ease-in-out infinite}@keyframes fu-dt-p{0%,19%,23%,31%,35.4%,39.8%,100%{transform:rotate(0deg)}21%,33.2%,37.6%{transform:rotate(27deg)}32%,36.5%{transform:rotate(-7deg)}54%,68%{transform:rotate(-9deg)}72%{transform:rotate(0deg)}}` },
];
