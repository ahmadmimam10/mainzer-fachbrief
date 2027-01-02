// Festmotive am Ufer, große Schaustücke. Je Motiv: wo (himmel | vorn | stadt | ufer | wasser | buehne), teile (fertige Elemente mit class="f f-<name>"),
// css (eigene Regeln, Klassen und Keyframes beginnen mit f-<name>).
// Links vom Dom (x < 640) kommt das Licht von rechts, rechts davon von links. Die Figuren kommen aus funde/hilfen.mjs; deren Bewegungsklassen (fu-…) gibt es
// bei den Festmotiven nicht, bewegt wird mit eigenen.
import { f, kreis, zufall, FUSS } from "./teile.mjs";
import { am, figur, kopfbild, hand, vogel, dreh, misch, imSchatten, TINTE } from "../funde/hilfen.mjs";
import { hocker } from "../funde/dinge.mjs";

const P = (d, farbe, o) => `<path fill="${farbe}"${o ? ` opacity="${o}"` : ""} d="${d}"/>`;
const S = (d, farbe, w, o) => `<path fill="none" stroke="${farbe}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o ? ` opacity="${o}"` : ""} d="${d}"/>`;
const re = (x, y, w, h) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
const poly = (...p) => "M" + p.map(q => `${f(q[0])} ${f(q[1])}`).join("L") + "Z";
const reihe = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const boden = (rx, x = 0) => `<ellipse cx="${x}" cy="0" rx="${rx}" ry="${f(Math.min(.5, .14 + rx * .035))}" fill="#112" opacity=".13"/>`;
// Zweig mit gesägtem Nadelrand: von (x, y) in Richtung w (Grad, 0 = nach unten, + = nach rechts), Länge l, halbe Breite b, n Zacken je Seite
const zweig = (x, y, w, l, b, n = 3) => { const a = w * Math.PI / 180, ux = Math.sin(a), uy = Math.cos(a), p = (t, q) => [x + ux * t * l + uy * q * b, y + uy * t * l - ux * q * b], seite = s => Array.from({ length: n }, (_, i) => { const t = (i + 1) / (n + .6), br = Math.sin(Math.PI * Math.min(1, .28 + t * .62)); return [p(t + .1, s * br), p(t - .02 + .07, s * br * .58)]; }).flat();
  let vx = 0, vy = 0; return [[x, y], ...seite(1), p(1, 0), ...seite(-1).reverse()].map(([a, b], i) => { const nx = Math.round(a * 20) / 20, ny = Math.round(b * 20) / 20, t = i ? `${i > 1 ? (nx - vx < 0 ? "" : " ") : "l"}${kurz(nx - vx)}${ny - vy < 0 ? "" : " "}${kurz(ny - vy)}` : `M${f(nx)} ${f(ny)}`; vx = nx; vy = ny; return t; }).join("") + "Z"; };
const kurz = n => String(f(n)).replace(/^(-?)0\./, "$1.");

// ---- Lichterkette ---- hängt über den Köpfen an Holzmasten, die in halben Weinfässern stehen. Ein Feld wird einmal gezeichnet und wiederholt; alle Lampen
// glimmen in vier Gruppen (4 statt 140 laufende Bewegungen). Zwei Spatzen wärmen sich links an einer Birne.
const lichterkette = (() => {
  const HOCH = 10.2, HANG = 2.1, LANG = [29.5, 24.5], id = "f-lichterkette-", N = w => w > 27 ? 8 : 7, punkt = (w, i) => { const t = (i + .5) / N(w); return [w * t, -HOCH + 4 * t * (1 - t) * HANG]; };
  const warm = ["#ffe9b0", "#fbd27c", "#fff3d2", "#f7bd6c"], birne = (x, y) => `M${f(x - .24)} ${f(y + .46)}C${f(x - .74)} ${f(y + .92)} ${f(x - .5)} ${f(y + 1.56)} ${f(x)} ${f(y + 1.56)}S${f(x + .74)} ${f(y + .92)} ${f(x + .24)} ${f(y + .46)}Z`;
  const feld = (w, n) => { const p = Array.from({ length: N(w) }, (_, i) => punkt(w, i));
    return `<g id="${id}${n}">${S(`M0 ${-HOCH}Q${w / 2} ${f(-HOCH + 2 * HANG)} ${w} ${-HOCH}`, "#5f5a56", .16)}${P(p.map(([x, y]) => birne(x, y)).join(""), "#eec983")}${P(p.map(([x, y]) => re(x - .23, y - .04, .46, .56)).join(""), "#5b6660")}</g>`
      + [0, 1, 2, 3].map(g => `<g id="${id}${n}${g}">${p.map(([x, y], i) => i % 4 === g ? `<circle cx="${f(x)}" cy="${f(y + 1.05)}" r="2.5" fill="url(#${id}s)"/>${P(birne(x, y), warm[(i * 3 + g) % 4])}<circle cx="${f(x)}" cy="${f(y + 1.1)}" r=".25" fill="#fffdf4"/>` : "").join("")}</g>`).join(""); };
  const mast = `<g id="${id}m">${boden(1.5)}${P("M-.2-.8L-.14-10.7H.14L.2-.8Z", "#c29a6c")}${P("M-.2-.8L-.14-10.7H-.02V-.8Z", "#94714c")}${P(kreis(0, -10.85, .24), "#d8b255")}${P(re(-.2, -10.32, .4, .2), "#5b6660")}<g transform="scale(1.22)">`
    // Fass: Dauben, zwei Reifen, oben Grün
    + P("M-.95-1.6Q-.8-2.1-.4-1.95Q-.1-2.35 .25-1.98Q.7-2.15 .95-1.6Z", "#7f9d6a") + P("M-.1-1.6Q.3-2.2 .55-1.9Q.9-1.95 .95-1.6Z", "#a5bd86") + P("M-1-1.62H1Q1.22-.8 .92 0H-.92Q-1.22-.8-1-1.62Z", "#b88655") + P("M-1-1.62H-.45Q-.58-.8-.4 0H-.92Q-1.22-.8-1-1.62Z", "#8f653e") + P("M.5-1.62H1Q1.22-.8 .92 0H.5Q.66-.8 .5-1.62Z", "#cfa06c") + P("M-1.05-1.38H1.05L1.08-1.16H-1.08ZM-1.06-.46H1.06L1.02-.24H-1.02Z", "#6d6f70") + "</g></g>";
  // Sechs Gruppen, damit die Kette Platz machen kann (Regeln bei den Motiven): l = links, rad = die Lücke vor dem Logo (Tannenbaum, Riesenrad), dom = der Mast rechts am
  // Logo, nah = die Felder daneben, mann = das Feld des Schneemanns, r = rechts. Zum Logo hin laufen die Felder dahinter weiter. Steht der Schneemann da, rückt „nah“ zum
  // Logo und hängt dort an der Spitze des kleinen Domturms. Kein Mast steht in einem festen Uferplatz der Fundstücke (Mitte 537, 562, 717, 743; nur neben dem Riesenrad).
  const masten = [...[339.5, 369, 398.5, 428, 457.5, 487, 516.5, 546, 575.5].map(x => ["l", x]), ["rad", 605], ["dom", 675], ["nah", 704.5], ...[729, 753.5, 778, 807.5, 837, 866.5, 896, 925.5, 955].map(x => ["r", x])];
  const felder = [...[339.5, 369, 398.5, 428, 457.5, 487, 516.5, 546].map(x => ["l", x, 0]), ["rad", 575.5, 0], ["rad", 605, 0], ["nah", 645.5, 0], ["nah", 675, 0], ["mann", 704.5, 1], ["r", 729, 1], ["r", 753.5, 1], ...[778, 807.5, 837, 866.5, 896, 925.5].map(x => ["r", x, 0])];
  const use = (n, x, s) => `<use href="#${id}${n}" transform="translate(${x})${s ? " scale(-1 1)" : ""}"/>`, gruppe = (kl, t) => `<g class="${id}${kl}">${t}</g>`, gruppen = inhalt => ["l", "rad", "dom", "nah", "mann", "r"].map(kl => { const t = inhalt(kl); return t && gruppe(kl, t); }).join("");
  const [bx, by] = punkt(29.5, 3), spatz = (dx, s) => { const t = (bx + dx) / 29.5; return am(516.5 + bx + dx, -HOCH + 4 * t * (1 - t) * HANG - .04, .82, vogel({ s, farbe: "#8d6f55", bauch: "#dccfbd", schnabel: "#6a5f58" })); };
  return `<g class="f f-lichterkette"><defs><radialGradient id="${id}s"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset=".4" stop-color="#ffdb95" stop-opacity=".28"/><stop offset="1" stop-color="#ffe3ad" stop-opacity="0"/></radialGradient>${feld(LANG[0], "a")}${feld(LANG[1], "b")}${mast}</defs><g transform="translate(0 ${FUSS})">`
    + gruppen(kl => masten.map(([g, x]) => g === kl ? use("m", x, x > 640) : "").join("") + felder.map(([g, x, k]) => g === kl ? use("ab"[k], x) : "").join(""))
    + [0, 1, 2, 3].map(n => `<g class="f-lichterkette-licht" style="animation-delay:${-n * 1.7}s">${gruppen(kl => felder.map(([g, x, k], i) => g === kl ? use("ab"[k] + (n + i) % 4, x) : "").join(""))}</g>`).join("")
    + gruppe("l", spatz(-1.15, 1) + `<g class="f-lichterkette-spatz">${spatz(1.5, -1)}</g>`) + "</g></g>";
})();

// ---- Tannenbaum ---- Nordmanntanne aus Zweigreihen, von unten nach oben gelegt; Licht von rechts. Steht zwischen Christuskirche und Logo, damit die Kirche mit der
// Nikolausmütze frei bleibt.
const GRUEN = ["#2f5a48", "#3d6f56", "#4f8463", "#6b9c76"];
const tanne = (reihen, { z = zufall(7), schnee = true } = {}) => reihen.map(([y, w, l, n, auf = 62]) => { const t = [[], [], [], []], sch = [];
  for (let i = 0; i < n; i++) { const q = i % 2 ? 1 - (i >> 1) * 2 / (n - 1) : -1 + (i >> 1) * 2 / (n - 1);   // von außen nach innen
    const x = q * w * .56 + (z() - .5) * .3, yy = y - (1 - q * q) * .1 * l + Math.abs(q) * l * .1, win = q * auf + (z() - .5) * 12, lg = l * (.88 + z() * .3) * (1 + Math.abs(q) * .28), b = l * .31, hell = q + (z() - .5) * .5, ton = hell > .5 ? 3 : hell > -.3 ? 2 : 1;
    t[0].push(zweig(x - .25, yy + .35, win - 5, lg * 1.02, b * 1.1, 1)); t[ton].push(zweig(x, yy, win, lg, b));
    // Schnee liegt als Streifen auf der Oberseite des Zweigs, nicht auf jedem
    if (schnee && z() > .3 && Math.abs(win) > 26) { const a = win * Math.PI / 180, s = win < 0 ? -1 : 1, u = (t, k) => `${f(x + Math.sin(a) * t * lg + Math.cos(a) * k * s * b)} ${f(yy + Math.cos(a) * t * lg - Math.sin(a) * k * s * b)}`; sch.push(`M${u(.2, .3)}Q${u(.5, 1.25)} ${u(.93, .42)}Q${u(.78, .55)} ${u(.72, .2)}Q${u(.6, .6)} ${u(.48, .12)}Q${u(.38, .5)} ${u(.2, .3)}Z`); } }
  return t.map((d, i) => d.length ? P(d.join(""), GRUEN[i]) : "").join("") + (sch.length ? P(sch.join(""), "#eef2f3") : ""); }).join("");
const kugel = (x, y, r, c) => P(kreis(x, y, r), c) + P(`M${f(x - r * .5)} ${f(y - r * .86)}A${r} ${r} 0 1 0 ${f(x + r * .8)} ${f(y + r * .6)}Q${f(x - r * .5)} ${f(y + r * .5)} ${f(x - r * .5)} ${f(y - r * .86)}Z`, imSchatten(c, .24)) + P(kreis(x + r * .32, y - r * .36, r * .2), misch(c, "#fff8ea", .7)) + P(re(x - .1, y - r - .16, .2, .2), "#b99a52");
const brezel = (x, y, g, w) => `<g transform="translate(${x} ${y}) rotate(${w}) scale(${g})">${S("M0-1.15L-.3-.62M0-1.15L.3-.62", "#c5404a", .1)}${S("M-.46.46L.07-.08C.16-.78.98-.8.92-.12.86.48.42.76 0 .76S-.86.48-.92-.12C-.98-.8-.16-.78-.07-.08L.46.46", "#8f5527", .3)}${S("M-.46.46L.07-.08C.16-.78.98-.8.92-.12.86.48.42.76 0 .76S-.86.48-.92-.12C-.98-.8-.16-.78-.07-.08L.46.46", "#d09350", .17)}</g>`;
const tannenbaum = (() => {
  const reihen = []; for (let i = 0; i < 9; i++) { const t = i / 8; reihen.push([-4.5 - t * 15.3, 8.8 - t * 8, 3.5 - t * 1.4 - (i ? 0 : .5), Math.round(9 - t * 6) | 1, 64 - t * 26]); }
  const gr = [[], [], [], []]; let k = 0;
  for (const [y, w, n] of [[-4.2, 7.3, 8], [-7.6, 6, 7], [-11, 4.7, 5], [-14.2, 3.4, 4], [-17.2, 2.2, 3]]) for (let i = 0; i < n; i++) { const q = -1 + (i + .5) * 2 / n; gr[k++ % 4].push([q * w, y + (1 - q * q) * 1.25]); }
  const licht = gr.map((g, i) => `<g class="f-tannenbaum-licht" style="animation-delay:${-i * 1.3}s">${g.map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="1.05" fill="url(#f-tannenbaum-s)"/>`).join("")}</g>`).join("") + P(gr.flat().map(([x, y]) => kreis(x, y, .27)).join(""), "#fff1c9");
  const stern = (r, r2) => "M" + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r2 : r; return `${f(Math.cos(a) * q)} ${f(Math.sin(a) * q)}`; }).join("L") + "Z";
  const halb = [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5, b = a - Math.PI / 5; return `M0 0L${f(Math.cos(a) * 1.9)} ${f(Math.sin(a) * 1.9)}L${f(Math.cos(b) * .82)} ${f(Math.sin(b) * .82)}Z`; }).join("");
  return `<g class="f f-tannenbaum" transform="translate(587 ${FUSS})"><defs><radialGradient id="f-tannenbaum-s"><stop offset="0" stop-color="#ffe09a" stop-opacity=".9"/><stop offset="1" stop-color="#ffdf9c" stop-opacity="0"/></radialGradient></defs>${boden(8.6)}`
    + P("M-.75-3.4H.75L.95 0H-.95Z", "#7b5b43") + P("M-.75-3.4H-.1L-.15 0H-.95Z", "#5d4433")
    + P("M0-20.6L-1.2-17.5L-3.4-11.5L-6.4-2.9Q0-1.6 6.4-2.9L3.4-11.5L1.3-17.5Z", "#2c5343") + P(zweig(0, -19.4, 180, 2.7, .55) + zweig(0, -21.3, 0, 2.2, .62), GRUEN[2]) + tanne(reihen) + licht
    + [[-4.9, -4.1, .56, "#b93a42"], [2.5, -4.9, .58, "#d9b257"], [6, -3.9, .54, "#b93a42"], [3.9, -8.4, .5, "#b93a42"], [-3.4, -11, .48, "#d9b257"], [.6, -11.3, .5, "#b93a42"], [-1.3, -14.6, .42, "#b93a42"]].map(a => kugel(...a)).join("") + [[-2.2, -7.7, 1, -10], [1.6, -15.6, .82, 12]].map(b => brezel(...b)).join("")
    + `<g transform="translate(0 -22.9)"><circle class="f-tannenbaum-licht" r="3.6" fill="url(#f-tannenbaum-s)"/>${P(stern(1.9, .82), "#f0c95f")}${P(halb, "#cf9f3d")}</g>`
    // Geschenke: ein Päckchen, ein Paket und eines, dem man ansieht, was drin ist
    + P("M-7.9-2H-5.1V0H-7.9Z", "#86a8ba") + P("M-7.9-2H-7V0H-7.9ZM-7.9-2H-5.1V-1.75H-7.9Z", "#68899c") + P("M-6.55-2H-6.1V0H-6.55ZM-6.4-2.05Q-7.4-2.9-7.3-2.2Q-7.1-1.9-6.35-1.95Q-5.3-1.8-5.2-2.25Q-5.4-2.9-6.4-2.05Z", "#f6f0e4")
    + P("M4.3-2.7H7.3V0H4.3Z", "#b93a42") + P("M4.3-2.7H5.1V0H4.3ZM4.3-2.7H7.3V-2.42H4.3Z", "#952c36") + P("M5.65-2.7H6.1V0H5.65ZM4.3-1.5H7.3V-1.1H4.3ZM5.85-2.75Q4.6-3.8 4.75-2.95Q5-2.55 5.85-2.65Q7-2.5 7.1-2.95Q7.1-3.75 5.85-2.75Z", "#ecd08a")
    + `<g transform="translate(8.5 0) rotate(6)">${P("M-.52 0V-1.9Q-.5-2.4-.2-2.75L-.24-3.5L-.5-4.1L0-3.9L.5-4.15L.24-3.5L.2-2.75Q.5-2.4 .52-1.9V0Z", "#e9ddc6")}${P("M-.52 0V-1.9Q-.5-2.4-.2-2.75L-.24-3.5L-.5-4.1L-.1-3.94L-.06-2.7Q-.22-2.2-.18-1.6V0Z", "#c4b296")}${P("M-.3-3.3H.3V-3H-.3ZM.05-3.2L.75-2.5L.55-2.35L.35-2.5L.3-2.25Z", "#b93a42")}</g></g>`;
})();

// ---- Maibaum ---- geschälter Stamm mit rotem Band, Kranz an Seilen, sechs Zunftschilder. Die Wache ist eingenickt, im Stamm steckt schon eine Säge.
const maibaum = (() => {
  const HOLZ = "#efe2cb", bx = y => .5 + y * .008, band = reihe(9, i => { const y = -1.9 - i * 2.75, a = bx(y), b = bx(y - 1.5); return poly([-a, y], [-a, y - .62], [b, y - 1.75], [b, y - 1.13]); });
  const kranz = (von, bis, n, c, z = zufall(3)) => { const d = ["", ""]; for (let i = 0; i < n; i++) { const a = (von + (bis - von) * (i + .5) / n) * Math.PI / 180, x = Math.cos(a) * 4.3, y = Math.sin(a) * 1.15; d[i % 2] += zweig(x - .3, y - .5, 30 + z() * 40, 1.35, .42, 2) + zweig(x + .3, y - .45, -30 - z() * 40, 1.3, .4, 2); } return P(d[0], c[0]) + P(d[1], c[1]); };
  const flatter = (x, y, l, c, i, g = 1) => `<g class="f-maibaum-band" style="transform-origin:${x}px ${y}px;animation-delay:${f(-i * .7)}s">${P(`M${x - .32 * g} ${y}C${f(x - 1)} ${f(y + l * .3)} ${f(x + .5)} ${f(y + l * .55)} ${f(x - .35)} ${f(y + l)}L${f(x + .02)} ${f(y + l - .3)}L${f(x + .42)} ${f(y + l + .08)}C${f(x + 1.05)} ${f(y + l * .6)} ${f(x - .35)} ${f(y + l * .3)} ${f(x + .32 * g)} ${y}Z`, c)}${P(`M${f(x - .14)} ${f(y + l * .34)}Q${f(x + .2)} ${f(y + l * .55)} ${f(x - .1)} ${f(y + l * .8)}Q${f(x + .55)} ${f(y + l * .56)} ${f(x + .02)} ${f(y + l * .3)}Z`, imSchatten(c, .2))}</g>`;
  // Schild 2,7 × 3: cremefarben mit Rand, Bild darauf
  const schild = (s, y, bild, grund = "#fbf5e9") => { const x = s * 2.15, F = "M-1.3-1.45H1.3V.3C1.3 1.1 .7 1.45 0 1.75C-.7 1.45-1.3 1.1-1.3 .3Z"; return `<g transform="translate(${x} ${y})">${P(F, "#8a5f3a")}<g transform="scale(.86)">${P(F, grund)}${P("M-1.3-1.45H-.95V.3C-.9 1-.4 1.3 0 1.75C-.7 1.45-1.3 1.1-1.3 .3Z", "#7a6a78", ".16")}${bild}</g></g>`; };
  const rund = (x, y) => S(kreis(x, y, .52), "#fbf5e9", .2) + S([0, 60, 120].map(g => { const a = g * Math.PI / 180, c = Math.cos(a) * .5, t = Math.sin(a) * .5; return `M${f(x - c)} ${f(y - t)}L${f(x + c)} ${f(y + t)}`; }).join(""), "#fbf5e9", .12);
  const bilder = {
    weck: P("M-1-.05C-1.05-.65-.4-.85 0-.45C.4-.85 1.05-.65 1-.05C.95 .6 .35 .7 0 .4C-.35 .7-.95 .6-1-.05Z", "#d19a55") + P("M-1-.05C-1 .6-.35 .7 0 .4C.35 .7 .95 .6 1-.05C.8 .35 .3 .4 0 .12C-.3 .4-.8 .35-1-.05Z", "#a8713a") + P("M-.72-.4Q-.45-.5-.3-.1Q-.55-.18-.72-.4ZM.72-.4Q.45-.5 .3-.1Q.55-.18 .72-.4Z", "#f3dcae"),
    worscht: S("M-.35-.75C-1.25-.35-1 .75 0 .75S1.25-.35 .35-.75", "#b9544c", .5) + S("M-.5-.55C-1.05-.15-.75 .6 0 .62", "#d98377", .13) + S("M-.35-.8L0-1.08L.35-.8M0-1.05V-1.3", "#8a5f3a", .11),
    woi: P("M-.62-1H.62L.5 1H-.5Z", "#cfdee2") + P("M-.56-.5H.56L.47 .84H-.47Z", "#e3bf55") + P("M-.56-.5H-.2L-.16 .84H-.47Z", "#c39b3a") + P("M.26-.9H.42L.36 .7H.24Z", "#fffdf6", ".8"),
    buch: P("M0-.55Q-.5-.95-1.1-.7V.65Q-.5 .45 0 .85Q.5 .45 1.1 .65V-.7Q.5-.95 0-.55Z", "#4f5f78") + P("M0-.5Q-.45-.8-.95-.62V.46Q-.45 .32 0 .66Q.45 .32 .95 .46V-.62Q.45-.8 0-.5Z", "#fffdf6") + S("M-.75-.34Q-.45-.42-.2-.24M-.75-.04Q-.45-.12-.2 .06M-.75 .24Q-.45 .16-.2 .34M.45-.06Q.6-.1 .78-.04M.3 .28Q.5 .18 .78 .24M0-.5V.66", "#8b8790", .09) + P("M.28-.42H.62V-.1H.28Z", "#c8102e"),
    fisch: P("M-1.05 .05Q-.5-.6 .1-.5Q.5-.45 .68-.05L1.15-.5Q1.02 .05 1.15 .55L.68 .15Q.4 .55 0 .55Q-.6 .55-1.05 .05Z", "#7f9db0") + P("M-1.05 .05Q-.2 .3 .68 .08L1.15 .55L.68 .15Q.4 .55 0 .55Q-.6 .55-1.05 .05Z", "#5d7b90") + P(kreis(-.66, -.08, .1), TINTE),
    rad: `<g transform="rotate(-38)">${S("M-.5 0H.5", "#fbf5e9", .18)}${rund(-.78, 0)}${rund(.78, 0)}</g>`,
  };
  const reihen = [[-14.9, "weck", "worscht"], [-11.2, "woi", "buch"], [-7.5, "fisch", "rad"]];
  const H = { s: -1, haut: "#e3b48f", haar: "#8d8781", kopf: "hut", hut: "#6f7f5f", bart: "kurz" }, KOPF = kopfbild({ ...H, x: -.08, y: -4.66, band: "#7d6a58" }), zu = KOPF.replace(/<path fill="#3d3934" d="[^"]*"\/>/, S("M-.56-4.62Q-.44-4.54-.33-4.62", TINTE, .07));
  const wache = figur({ ...H, mantel: "#7d6a58", hose: "#4f5664", sitzen: true, schatten: false, armV: [-.95, -2.5], armH: [-1.1, -2.42] }), nickt = wache.replace(KOPF, dreh("f-maibaum-nickt", 0, -4.05, zu));
  return `<g class="f f-maibaum" transform="translate(578 ${FUSS})">${boden(2.4)}`
    + `<g class="f-maibaum-kranz">${[[-3.1, 4.6, "#d9b257"], [0, 5, "#f4ece0"], [3.1, 4.5, "#f4ece0"]].map(([x, l, c], i) => flatter(x, -21.6, l, imSchatten(c, .1), i + 3)).join("")}<g transform="translate(0 -21)">${kranz(180, 360, 13, ["#48745a", "#54825f"])}</g></g>`
    + P(poly([-.5, 0], [-.28, -26.5], [.28, -26.5], [.5, 0]), HOLZ) + P(band, "#c5404a") + P(poly([-.5, 0], [-.28, -26.5], [-.1, -26.5], [-.16, 0]), "#5a4650", ".24")
    + `<g transform="translate(0 -25.4)">${P("M0-5.4L-.9-2.4L-1.5-.3H1.5L.9-2.4Z", "#2c5343")}${P(zweig(0, -4, 180, 2, .36) + zweig(0, -5, 0, 1.5, .4, 2), GRUEN[2])}${tanne([[-.9, 1.9, 2.1, 5], [-2.2, 1.5, 1.8, 5], [-3.4, .95, 1.5, 5, 50], [-4.5, .4, 1.2, 3, 42]], { schnee: false })}</g>`
    + S("M-.2-25.2L-4.2-21.2M.2-25.2L4.2-21.2M-.1-25.2L-1.9-20.2M.1-25.2L1.9-20.2", "#9a7c55", .12)
    + `<g class="f-maibaum-kranz"><g transform="translate(0 -21)">${kranz(0, 180, 13, ["#639467", "#7fae76"])}</g>${[[-4.2, -20.6, 5.4, "#c5404a"], [-1.7, -19.7, 5, "#7f9fb5"], [1.7, -19.7, 4.9, "#d9b257"], [4.2, -20.6, 5.6, "#c5404a"]].map(([x, y, l, c], i) => flatter(x, y, l * .82, c, i)).join("")}</g>`
    + reihen.map(([y, l, r]) => P(re(-3.3, y - 1.62, 6.6, .26), "#a67c50") + P(re(-3.3, y - 1.44, 6.6, .08), "#77563a") + schild(-1, y, bilder[l]) + schild(1, y, bilder[r], r === "rad" ? "#c5404a" : undefined)).join("")
    // Keile am Fuß und die Bügelsäge im Stamm
    + P("M-.5 0L-1.15 0L-.5-.9ZM.5 0L1.2 0L.5-1Z", "#a67c50") + P("M-.5-2.52H-.1V-2.28H-.5Z", "#5a4038") + S("M-3.1-2.4H-.48M.48-2.4H1.5", "#a9b3b8", .15) + P(reihe(8, i => `M${f(-3 + i * .31)}-2.34h.24l-.12.16Z`) + "M.6-2.34h.24l-.12.16ZM.95-2.34h.24l-.12.16Z", "#a9b3b8") + S("M-3.1-2.5V-3.6Q-3.1-4.1-2.6-4.1H1Q1.5-4.1 1.5-3.6V-2.4", "#c8783c", .24) + P("M-3.34-3.05H-2.94V-2H-3.34Z", "#6e4a2e")
    + P("M-1.9 0Q-1.5-.5-.95-.42Q-.7-.6-.55 0ZM-2.6 0Q-2.4-.16-2.1 0Z", "#e3c692")
    + am(6.2, 0, 1.3, boden(1.6) + hocker({ s: 1, x: 0, hoehe: 1.72 }) + nickt + P("M1.35 0V-1.05Q1.35-1.2 1.5-1.2H1.95Q2.1-1.2 2.1-1.05V0Z", "#5f8290") + P("M1.35 0V-1.05Q1.35-1.2 1.5-1.2H1.58V0Z", "#47656f") + P("M1.45-1.5H2V-1.2H1.45Z", "#d9d3c8")) + "</g>";
})();

// ---- Riesenrad ---- acht Gondeln mit Fahrgästen in richtiger Größe. Das Rad dreht, hält zum Einsteigen und dreht weiter; die Gondeln drehen gegen und pendeln
// beim Anhalten kurz nach. Gezeichnet mit Licht von links und gespiegelt zwischen Christuskirche und Logo gestellt (am Handy bleibt rechts und links ein Spalt).
const riesenrad = (() => {
  const cx = 578, mass = .96, cy = 40.1, r = 12.3, g = "f-riesenrad-", STAHL = ["#71818f", "#93a3ae", "#bcc8ce"], pt = (w, q) => [f(Math.cos(w) * q), f(Math.sin(w) * q)];
  // kleine Fahrgäste: Kopf im Profil, Schultern. s = Blickrichtung
  const HAAR = { kurz: "M-.5.12C-.72-.55-.3-.78.1-.74.46-.74.56-.5.5-.3.2-.42.06-.26.02.02L-.18.06Z", lang: "M-.42.95C-.8.5-.74-.74.06-.76.5-.76.58-.48.5-.3.2-.42.08-.2.06.1Q.06.6-.02.95Z", hut: "M-.84-.3Q-.5-.34-.48-.5-.48-1 .04-1T.56-.5Q.6-.36.92-.34.7-.14.04-.2-.6-.14-.84-.3Z", muetze: "M-.58-.16C-.64-.66-.34-.86.04-.86S.64-.6.56-.22Q0-.36-.58-.16ZM-.14-.9a.18.18 0 1 0 .36 0 .18.18 0 1 0-.36 0Z", dutt: "M-.5.12C-.72-.55-.3-.78.1-.74.46-.74.56-.5.5-.3.2-.42.06-.26.02.02L-.18.06ZM-.8-.62a.3.3 0 1 0 .6 0 .3.3 0 1 0-.6 0Z" };
  const gast = (x, s, pulli, haar, art, { haut = "#e8c9a8", k = 1, mehr = "" } = {}) => `<g transform="translate(${x} ${f(2.42 + (1 - k) * 1.1)}) scale(${f(s * .92 * k)} ${f(.92 * k)})">${P("M-.78 1.4Q-.8.66-.2.56H.22Q.76.66.78 1.4Z", pulli)}${P(`M${s > 0 ? "" : "-"}.2.56Q${s > 0 ? "" : "-"}.76.66 ${s > 0 ? "" : "-"}.78 1.4H${s > 0 ? "" : "-"}.34Q${s > 0 ? "" : "-"}.5.8 ${s > 0 ? "" : "-"}.2.56Z`, imSchatten(pulli, .2))}${P("M-.52-.1C-.5-.7.48-.72.5-.16L.68.1.54.18Q.56.56.26.58L.2.78H-.22L-.2.42Q-.5.3-.52-.1Z", haut)}${P(HAAR[art], haar)}${P(kreis(.32, -.02, .075, .1), TINTE)}${mehr}</g>`;
  const arm = (d, c, hx, hy, haut = "#e8c9a8") => S(d, c, .34) + P(kreis(hx, hy, .17), haut);
  const moewe = `<g transform="translate(-.1 3.06) scale(1.12)">${vogel({ s: -1, farbe: "#f4f1ea", bauch: "#fdfcf9", schnabel: "#dca03c", fluegel: "#a3aeb7" })}</g>`;
  const gaeste = [
    gast(-.72, 1, "#c98a4b", "#4a3a2e", "kurz") + gast(.74, -1, "#7f9db5", "#7a4a30", "lang"),
    gast(.1, -1, "#8f7ba3", "#b9b2aa", "dutt", { mehr: P("M.5-.16H1.15V.34H.5Z", "#4b4a50") + P(kreis(1.17, .09, .14), "#8ea3ad") + arm("M.3 1.1L.86.6", "#a290b4", .8, .44) }),
    gast(-.78, 1, "#6f9a84", "#3a2f2a", "kurz", { haut: "#b9835c" }) + gast(.62, 1, "#d9b257", "#c5404a", "muetze", { k: .8, mehr: arm("M.3.95L1.2.5", "#e3c373", 1.34, .42, "#b9835c") }),
    moewe,
    gast(-.72, -1, "#5f7f9a", "#6f6a66", "hut", { mehr: arm("M.3 1L.95.2", "#7c99b1", .78, -.18) }) + gast(.72, -1, "#c98189", "#a9a29b", "dutt"),
    gast(-.8, 1, "#b9a06a", "#a5683a", "lang", { k: .86 }) + gast(.72, -1, "#6b8f98", "#3a2f2a", "kurz", { k: .9, haut: "#d9a982" }),
    gast(0, 1, "#9c6f62", "#4a3a2e", "kurz", { haut: "#dfe0b6", mehr: arm("M.1 1.1L1 .5", "#b0857a", 1.06, .36, "#dfe0b6") + arm("M-.5 1.1L-.7.9", "#9c6f62", -1.5, .44, "#dfe0b6") }),
    gast(-.74, 1, "#a5b58c", "#d9b07a", "lang") + gast(.76, -1, "#56657e", "#56657e", "muetze"),
  ];
  const farben = ["#c5404a", "#7f9fb5", "#d9b257", "#7f9f86"], lappen = (c, teil) => reihe(5, i => { if (i % 2 !== teil) return ""; const a = -2.35 + i * .94, e = a + .94; return `M${f(a * .18)} .4L${f(e * .18)} .4L${f(e)} 1.35Q${f((a + e) / 2)} 1.95 ${f(a)} 1.35Z`; });
  const gondel = i => { const c = farben[i % 4], a = i * Math.PI / 4 - Math.PI / 2, [x, y] = pt(a, r);
    return `<g transform="translate(${x} ${y})"><g class="${g}gondel"><use href="#${g}h"/>${gaeste[i]}<use href="#${g}w" fill="${c}"/>${P(lappen(c, 0), c)}${P(lappen(c, 1), "#fbf5e9")}<use href="#${g}d"/></g></g>`; };
  const bogen = Array.from({ length: 16 }, (_, i) => i * Math.PI / 8), zick = "M" + Array.from({ length: 33 }, (_, i) => pt(i * Math.PI / 16, i % 2 ? r - 1.55 : r).join(" ")).join("L");
  const speichen = reihe(8, i => { const a = i * Math.PI / 4; return `M${pt(a - .6, .9).join(" ")}L${pt(a, r).join(" ")}L${pt(a + .6, .9).join(" ")}`; });
  const lampen = n => bogen.flatMap((a, i) => [[a + .1, r], [a + .29, r]].filter((_, j) => (i + j) % 2 === n)).map(([a, q]) => pt(a, q)), zwei = [0, 1].map(n => `<g class="${g}licht" style="animation-delay:${-n * 1.9}s">${P(lampen(n).map(p => kreis(...p, .58)).join(""), "#ffe3a1", ".4")}${P(lampen(n).map(p => kreis(...p, .27)).join(""), "#fff0c4")}</g>`).join("");
  const bock = (x, hell, dunkel, w) => S(`M0 0L${-x} 17.5M0 0L${x} 17.5`, dunkel, w) + S(`M${-.14} 0L${-x - .14} 17.5M${-.14} 0L${x - .14} 17.5`, hell, f(w * .42));
  const junge = am(-8.6, 18.3, .86, `<g class="${g}reckt">${figur({ s: 1, mantel: "#d9a24f", hose: "#56657e", haar: "#8a5a34", schuh: "#a8464a", schatten: false, armV: [.52, -2.3] })}</g>`);
  return `<g class="f f-riesenrad"><defs><g id="${g}h">${P("M-1.95 1.4H1.95V3.3H-1.95Z", "#6b6672", ".13")}${S("M0-.1V.5M-1.75 1.4V3.3M1.75 1.4V3.3", STAHL[0], .2)}</g><g id="${g}w"><path d="M-2.15 3.1H2.15Q2.1 4.75 1.1 4.75H-1.1Q-2.1 4.75-2.15 3.1Z"/>${P("M2.15 3.1Q2.1 4.75 1.1 4.75H-1.1Q-1.7 4.75-1.95 4.2Q1.2 4.5 1.3 3.1Z", "#2b2340", ".2")}${P("M-2.32 2.95H2.32V3.3H-2.32Z", "#fbf5e9")}${P("M1.2 2.95H2.32V3.3H1.2ZM-2.32 3.2H2.32V3.3H-2.32Z", "#2b2340", ".17")}${S("M-1.5 3.75Q0 4.3 1.5 3.75", "#fbf5e9", .16, ".75")}</g><g id="${g}d">${P("M.15.4L.42.4L2.35 1.35Q1.9 1.95 1.4 1.35Z", "#2b2340", ".17")}${P(kreis(0, .28, .32), "#d9b257")}</g></defs>`
    + `<g transform="translate(${cx} ${f(FUSS - (FUSS - cy) * mass)}) scale(${-mass} ${mass})">${boden(9).replace("cy=\"0\"", `cy="${f(FUSS - cy)}"`)}`
    + bock(5.4, STAHL[1], STAHL[0], .5) + S("M-3.4 11H3.4M-4.6 15H4.6", STAHL[0], .2)
    + `<g class="${g}rad">${S(speichen, STAHL[1], .17)}${S(zick, STAHL[1], .15)}${S(kreis(0, 0, r), STAHL[0], .5)}${S(kreis(0, 0, r), STAHL[2], .17)}${S(kreis(0, 0, r - 1.55), STAHL[0], .28)}${S(kreis(0, 0, 4.6), STAHL[1], .2)}${zwei}${reihe(8, gondel)}</g>`
    // vorderer Bock, Nabe mit der halben Sonne, Podest
    + bock(7, STAHL[2], STAHL[0], .72) + P(kreis(0, 0, 1.75), STAHL[0]) + P(kreis(0, 0, 1.45), "#fbf5e9") + P("M-1.1.35A1.1 1.1 0 0 1 1.1.35Z", "#c8102e") + S("M-.85.68H.85", "#c8102e", .16)
    + P("M-8.3 17.35H8.3V17.75H-8.3Z", "#d3b286") + P("M-8.3 17.72H8.3V18.3H-8.3Z", "#9a7650") + P(reihe(8, i => re(-7.6 + i * 2.1, 17.72, .14, .58)), "#7a5b3c")
    // Messlatte: „Mitfahren ab hier“ – es fehlt ein Fingerbreit
    + P("M-7.35 12.3H-6.75V18.3H-7.35Z", "#fbf5e9") + P("M-6.95 12.3H-6.75V18.3H-6.95Z", "#c9c0b8") + P(reihe(5, i => re(-7.35, 13.3 + i, .32, .18)), "#8b8790") + P("M-9.2 12.95H-6.75V13.25H-9.2Z", "#c8102e") + junge + kasse(11.2) + "</g></g>";
  function kasse(x) { return `<g transform="translate(${x} 18.3)">${boden(3)}${P("M-2.5-5.2H2.5V0H-2.5Z", "#fbf5e9")}${P("M1.1-5.2H2.5V0H1.1Z", "#d8cfc8")}${P("M-1.7-4.7H1.2V-2.4H-1.7Z", "#5f6a75")}`
    + `<g transform="translate(-.2 -5.55) scale(.98)">${gast(0, -1, "#6f8fa5", "#8d8781", "kurz", { mehr: P("M-.2.3Q.3.16.6.3.5.5.24.46 0 .52-.2.3Z", "#8d8781") })}</g>` + P("M-2.5-2.4H2.5V0H-2.5Z", "#fbf5e9") + P(reihe(3, i => re(-2.1 + i * 1.7, -2.4, .85, 2.4)), "#c5404a") + P("M1.1-2.4H2.5V0H1.1Z", "#2b2340", ".16") + P("M-2-2.55H1.5V-2.2H-2Z", "#b98a5a") + P("M-2-2.32H1.5V-2.2H-2Z", "#8a6542")
    + P("M-3.1-5.2L-1.9-7H1.9L3.1-5.2Z", "#c5404a") + P("M.9-5.2L.6-7H1.9L3.1-5.2Z", "#9c2f3b") + P("M-1.7-5.2L-1.1-7H-.35L-.55-5.2ZM.4-5.2L.3-7H.6L.9-5.2Z", "#fbf5e9") + P("M-3.1-5.2H3.1V-4.9" + reihe(6, () => "q-.52.5-1.033 0") + "Z", "#e9dfd3")
    + P("M-1-8.1H1V-7H-1Z", "#f0d48c") + P("M-1-8.1H1V-7.95H-1Z", "#c79f4c") + S("M-.6-7.7H.6M-.6-7.38H.25", "#8a6542", .14) + "</g>"; }
})();

// ---- Fahne ---- Das Tuch besteht aus Streifen, die ineinanderhängen: Jeder neigt sich ein wenig später als sein Nachbar, so läuft die Welle durch.
const fahne = (() => {
  const n = 10, b = 10.4 / n, h = 1.95, oben = -21.2, farben = ["#37353c", "#c93a42", "#e6bb4c"];
  const streif = i => i === n ? "" : `<g class="f-fahne-welle" style="transform-origin:${f(.5 + i * b)}px ${oben}px;animation-delay:${f(-3.2 + i * .28)}s;--w:${i ? f(4.4 + i * .5) : 5}deg">${farben.map((c, j) => P(re(.5 + i * b, oben + j * h, b + (i < n - 1 ? .06 : 0), h + (j < 2 ? .04 : 0)), c)).join("")}<g class="f-fahne-falte" style="animation-delay:${f(-2.45 + i * .28)}s">${P(re(.5 + i * b, oben, b + .03, 3 * h), "#241c38", ".24")}</g>${streif(i + 1)}</g>`;
  const H = { s: 1, haut: "#e8c9a8", haar: "#9a938c", kopf: "kappe", hut: "#56657e", bart: true };
  return `<g class="f f-fahne" transform="translate(556 ${FUSS})">${boden(2)}`
    + P("M-.34 0L-.2-22H.2L.34 0Z", "#d5d2cd") + P("M-.34 0L-.2-22H-.04L-.08 0Z", "#98979c") + P("M.14 0L.1-22H.2L.34 0Z", "#f6f3ec") + P("M-.75 0L-.6-.55H.6L.75 0Z", "#8b8a8e") + P(kreis(0, -22.35, .46), "#dcb04c") + P("M-.3-22.7A.46.46 0 0 0 .3-22Q-.2-22-.3-22.7Z", "#b38834")
    + S("M-.42-21.6V-3.9M.42-21.6Q.55-12 .36-3.9", "#8d8276", .1) + P("M-.5-4.3H.5V-4.1H-.5Z", "#6d6c72")
    + streif(0) + S(`M.5 ${oben + .15}H.15M.5 ${oben + 3 * h - .15}H.15`, "#6d6c72", .16)
    // der Hausmeister hat sie eben gehisst; die Europafahne wartet im Korb
    + am(-3.2, 0, 1.3, figur({ ...H, mantel: "#6f8577", hose: "#4f5664", klV: "f-fahne-zug", armV: [2.12, -4.05], armH: [1.9, -3.1] }))
    + `<g transform="translate(-7.4 0)">${boden(1.9)}${P("M-1.3-1.5Q-1.1-2.7-.3-2.4Q.3-2.9.8-2.2Q1.5-2.1 1.3-1.4L1.7-.7L.6-1.2Z", "#3f5f93")}${P("M-1.3-1.5Q-1.1-2.7-.3-2.4Q-.7-2-.6-1.4Z", "#2f4a78")}${P([[-.1, -2.05], [.55, -1.95], [.95, -1.65], [1.25, -1.15]].map(([x, y]) => `M${x} ${f(y - .24)}l.07.17h.18l-.14.12.05.18-.16-.1-.16.1.05-.18-.14-.12h.18Z`).join(""), "#ecc760")}${P("M-1.6-1.45H1.5L1.25 0H-1.35Z", "#c39a63")}${P("M-1.6-1.45H-.9L-.75 0H-1.35Z", "#9c7646")}${P("M-1.55-1.1H1.44L1.4-.9H-1.52ZM-1.47-.62H1.36L1.32-.42H-1.43Z", "#dcb982")}</g></g>`;
})();

// ---- Schultüten ---- sechseckige Tüte mit Krepphaube und Schleife: Spitze bei (0, 0), lang = Länge des Kegels, b = halbe Breite oben
const tuete = ({ lang = 5.4, b = 1.55, farbe, krepp, band, bild = "", s = 1 }) => { const y = -lang, D = imSchatten(farbe, .3), sh = imSchatten(farbe, .14), L = misch(farbe, "#fff3e2", .22), K = imSchatten(krepp, .16), x = q => f(s * q);
  return P(`M0 0L${x(-b)} ${y}H${x(b)}Z`, farbe) + P(`M0 0L${x(-b)} ${y}H${x(-b * .48)}Z`, D) + P(`M0 0L${x(-b * .48)} ${y}H${x(-b * .05)}Z`, sh) + P(`M0 0L${x(b * .58)} ${y}H${x(b)}Z`, L) + bild
    + P(`M${x(-b)} ${y}C${x(-b * 1.1)} ${f(y - .6)} ${x(-.5)} ${f(y - .9)} ${x(-.34)} ${f(y - 1.25)}Q${x(-1.3)} ${f(y - 1.9)} ${x(-1.25)} ${f(y - 2.5)}L${x(-.75)} ${f(y - 2.25)}L${x(-.45)} ${f(y - 2.8)}L${x(0)} ${f(y - 2.35)}L${x(.5)} ${f(y - 2.85)}L${x(.75)} ${f(y - 2.25)}L${x(1.28)} ${f(y - 2.45)}Q${x(1.3)} ${f(y - 1.9)} ${x(.34)} ${f(y - 1.25)}C${x(.5)} ${f(y - .9)} ${x(b * 1.1)} ${f(y - .6)} ${x(b)} ${y}Z`, krepp)
    + P(`M${x(-b)} ${y}C${x(-b * 1.1)} ${f(y - .6)} ${x(-.5)} ${f(y - .9)} ${x(-.34)} ${f(y - 1.25)}Q${x(-1.3)} ${f(y - 1.9)} ${x(-1.25)} ${f(y - 2.5)}L${x(-.75)} ${f(y - 2.25)}Q${x(-.7)} ${f(y - 1.7)} ${x(-.16)} ${f(y - 1.25)}C${x(-.3)} ${f(y - .8)} ${x(-b * .7)} ${f(y - .6)} ${x(-b * .55)} ${y}ZM${x(0)} ${f(y - 1.25)}L${x(-.08)} ${f(y - 2.3)}L${x(.18)} ${f(y - 2.52)}ZM${x(0)} ${f(y - 1.1)}Q${x(.3)} ${f(y - .6)} ${x(b * .3)} ${y}H${x(b * .05)}ZM${x(.24)} ${f(y - 1.25)}L${x(.66)} ${f(y - 2.5)}L${x(.8)} ${f(y - 2.3)}Z`, K)
    + P(`M${x(-.42)} ${f(y - 1.42)}H${x(.42)}V${f(y - 1.1)}H${x(-.42)}ZM${x(.1)} ${f(y - 1.25)}Q${x(1.2)} ${f(y - 2)} ${x(1.35)} ${f(y - 1.35)}Q${x(1.2)} ${f(y - .85)} ${x(.1)} ${f(y - 1.25)}ZM${x(-.1)} ${f(y - 1.25)}Q${x(-1.2)} ${f(y - 2)} ${x(-1.35)} ${f(y - 1.35)}Q${x(-1.2)} ${f(y - .85)} ${x(-.1)} ${f(y - 1.25)}ZM${x(.05)} ${f(y - 1.2)}L${x(.95)} ${f(y - .1)}L${x(.55)} ${f(y - .05)}L${x(-.1)} ${f(y - 1.1)}Z`, band); };
const schultuete = (() => {
  const stern = (x, y, r) => "M" + Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return `${f(x + Math.cos(a) * q)} ${f(y + Math.sin(a) * q)}`; }).join("L") + "Z";
  const rot = tuete({ farbe: "#c9434f", krepp: "#f3cdc9", band: "#e6bb4c", bild: P("M-.05-4.7L.5-5.05H.72V-3.35H.3V-4.5L-.05-4.3Z", "#fdf3df") + P(stern(-.62, -4.55, .3) + stern(.05, -2.55, .28) + stern(-.2, -1.6, .17), "#f0cf7c") });
  const blau = tuete({ s: -1, lang: 6, b: 1.85, farbe: "#5d8fb8", krepp: "#dbe8ef", band: "#e6bb4c", bild: `<g transform="translate(-.15 -4.35) rotate(18)">${P("M0-1.1Q.48-.5.42.35H-.42Q-.48-.5 0-1.1Z", "#fdfcf9")}${P("M-.42-.05L-.8.6L-.4.4ZM.42-.05L.8.6L.4.4ZM0-1.1Q.26-.8.34-.5H-.34Q-.26-.8 0-1.1Z", "#c9434f")}${P(kreis(0, -.15, .17), "#6f9fc0")}${P("M-.22.42H.22L0 1.05Z", "#f0bd55")}</g>` + P(stern(.75, -5.3, .24) + stern(.1, -2.3, .2), "#f0cf7c") });
  const papier = tuete({ s: -1, lang: 2.5, b: .8, farbe: "#f3efe6", krepp: "#f6f1e6", band: "#b98a5a", bild: P("M-.6-2.2H.5V-1.98H-.55Z", "#45413f") + P("M-.3-1.2A.3.3 0 0 1 .3-1.2Z", "#c8102e") + S("M-.5-1.8H-.1M-.48-1.6H-.14M.1-1.8H.4M-.2-.9H.15M-.12-.65H.08", "#a39c94", .08) });
  const ranzen = (c, s) => P(`M${-s * .5}-3.95H${-s * 1.35}Q${-s * 1.75}-3.95 ${-s * 1.75}-3.5V-2.3Q${-s * 1.75}-2 ${-s * 1.4}-2H${-s * .5}Z`, c) + P(`M${-s * 1.35}-3.95Q${-s * 1.75}-3.95 ${-s * 1.75}-3.5V-2.3Q${-s * 1.75}-2 ${-s * 1.4}-2V-2.7Z`, imSchatten(c, .25)) + P(re(s > 0 ? -1.72 : .7, -2.95, 1.02, .2), "#f2e3b0");
  // links: die Schwester mit Ranzen und großer Tüte; der kleine Bruder hat sich aus der Zeitung selbst eine gedreht
  const maedchen = am(556.6, 0, 1.36, figur({ s: 1, rock: true, mantel: "#5f8f93", haar: "#8a4f2e", kopf: "zopf", strumpf: "#f0e7da", schuh: "#a8464a", hinten: ranzen("#d9a24f", 1), armH: [1.5, -2.5], armV: [1.72, -3.2], vorn: `<g transform="translate(.95 -1.05) rotate(15) scale(1.06)">${rot}</g>` }));
  const bruder = am(567.2, 0, .98, figur({ s: -1, mantel: "#b9a5c4", hose: "#56657e", haar: "#a5683a", schuh: "#5f8f93", armH: [-1.05, -2.5], armV: [-1.1, -2.9], vorn: `<g transform="translate(-.95 -1.75) rotate(-8)">${papier}</g>` }));
  // rechts: Von ihm sieht man vor lauter Tüte nur Beine, Hände und Schopf; ab und zu schaut er daran vorbei
  const B = { s: -1, haut: "#d9a982", haar: "#3f322b" }, KOPF = kopfbild({ ...B, x: -.08, y: -4.66, band: "#d98f4e", kopf: "kurz", hut: "#d6243a" }), HALS = kopfbild({ ...B, x: -.08, y: -4.66, band: "#d98f4e", hals: true }), leib = figur({ ...B, mantel: "#d98f4e", hose: "#4f5664", schuh: "#c9434f", hinten: ranzen("#7f9f6e", -1), armV: [-.6, -2.75], armH: [-1.3, -3.5] });
  const junge = am(710.2, 0, 1.36, leib.replace(KOPF, `<g class="f-schultuete-guckt">${HALS}</g>`) + `<g transform="translate(-.58 -.62) rotate(-4) scale(.98)">${blau}</g>` + hand({ x: -.05, y: -2.75, u: [-1, .1], s: -1, haut: B.haut }) + hand({ x: -1.5, y: -3.5, u: [1, .1], s: 1, haut: B.haut }));
  return `<g class="f f-schultuete"><g transform="translate(0 ${FUSS})">${maedchen}${bruder}${junge}</g></g>`;
})();

export default {
  lichterkette: { wo: "ufer", teile: [lichterkette], css: `.f-lichterkette-licht{animation:f-lichterkette-licht 3.4s ease-in-out infinite alternate}
.f-lichterkette-spatz{animation:f-lichterkette-spatz 9s ease-in-out infinite}
.intro[data-fest~="schneemann"] .f-lichterkette-mann,.intro[data-fest~="schneemann"] .f-lichterkette-dom{display:none}.intro[data-fest~="schneemann"] .f-lichterkette-nah{transform:translateX(-10px)}
@keyframes f-lichterkette-licht{0%,20%{opacity:.5}80%,100%{opacity:1}}
@keyframes f-lichterkette-spatz{0%,30%{transform:translate(.9px,-.08px)}33%{transform:translate(.45px,-.5px)}36%,86%{transform:translate(0,0)}89%{transform:translate(.45px,-.5px)}92%,100%{transform:translate(.9px,-.08px)}}` },
  tannenbaum: { wo: "ufer", teile: [tannenbaum], css: `.intro[data-fest~="tannenbaum"] .f-lichterkette-rad{display:none}
.f-tannenbaum-licht{animation:f-tannenbaum-licht 2.8s ease-in-out infinite alternate}
@keyframes f-tannenbaum-licht{0%,15%{opacity:.4}85%,100%{opacity:1}}` },
  maibaum: { wo: "ufer", teile: [maibaum], css: `.f-maibaum-band{transform-box:view-box;animation:f-maibaum-band 2.9s ease-in-out infinite alternate}
.f-maibaum-nickt{animation:f-maibaum-nickt 7s ease-in-out infinite}
@keyframes f-maibaum-band{from{transform:rotate(-3deg) skewX(-3deg)}to{transform:rotate(8deg) skewX(5deg)}}
@keyframes f-maibaum-nickt{0%,100%{transform:rotate(-8deg)}58%{transform:rotate(-22deg)}72%{transform:rotate(-24deg)}77%{transform:rotate(-2deg)}86%{transform:rotate(-4deg)}}` },
  riesenrad: { wo: "ufer", teile: [riesenrad], css: `.intro[data-fest~="riesenrad"] .f-lichterkette-rad{display:none}.intro[data-fest~="riesenrad"] .f-lichterkette-l{transform:translateX(-13.5px)}
.f-riesenrad-rad,.f-riesenrad-gondel{transform-box:view-box;transform-origin:0 0;animation:f-riesenrad-rad 60s ease-in-out infinite}
.f-riesenrad-gondel{animation-name:f-riesenrad-gondel}
.f-riesenrad-licht{animation:f-riesenrad-licht 1.9s ease-in-out infinite alternate}
.f-riesenrad-reckt{animation:f-riesenrad-reckt 6s ease-in-out infinite}
@keyframes f-riesenrad-rad{0%{transform:rotate(0deg)}23%,29%{transform:rotate(90deg)}60%,66%{transform:rotate(225deg)}95%,100%{transform:rotate(360deg)}}
@keyframes f-riesenrad-gondel{0%{transform:rotate(0deg)}23%{transform:rotate(-90deg)}24.5%{transform:rotate(-92.5deg)}26.5%{transform:rotate(-88.8deg)}29%{transform:rotate(-90deg)}60%{transform:rotate(-225deg)}61.5%{transform:rotate(-227.5deg)}63.5%{transform:rotate(-223.8deg)}66%{transform:rotate(-225deg)}95%{transform:rotate(-360deg)}96.5%{transform:rotate(-362.5deg)}98.5%{transform:rotate(-358.8deg)}100%{transform:rotate(-360deg)}}
@keyframes f-riesenrad-licht{from{opacity:.35}to{opacity:1}}
@keyframes f-riesenrad-reckt{0%,40%,78%,100%{transform:scale(1,1)}50%,70%{transform:scale(.98,1.05)}}` },
  fahne: { wo: "ufer", teile: [fahne], css: `.f-fahne-welle{transform-box:view-box;animation:f-fahne-welle 1.5s ease-in-out infinite alternate}
.f-fahne-falte{animation:f-fahne-falte 1.5s ease-in-out infinite alternate}
.f-fahne-zug{animation:f-fahne-zug 8s ease-in-out infinite}
@keyframes f-fahne-welle{from{transform:skewY(calc(var(--w) * -1))}to{transform:skewY(var(--w))}}
@keyframes f-fahne-falte{from{opacity:0}to{opacity:1}}
@keyframes f-fahne-zug{0%,55%,100%{transform:rotate(0deg)}62%{transform:rotate(5deg)}68%{transform:rotate(0deg)}75%{transform:rotate(6deg)}84%{transform:rotate(0deg)}}` },
  schultuete: { wo: "ufer", teile: [schultuete], css: `.f-schultuete-guckt{transform-box:view-box;transform-origin:-.1px -3.9px;animation:f-schultuete-guckt 7s ease-in-out infinite}
@keyframes f-schultuete-guckt{0%,18%,82%,100%{transform:translate(.1px,0) rotate(0deg)}30%,70%{transform:translate(-1.72px,-.1px) rotate(-24deg)}}` },
};
