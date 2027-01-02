// Fundstücke am Rheinufer, Teil 2: kleine Szenen an einem festen Platz (höchstens 16 breit, um x = 0 gezeichnet).
import { f, am, dreh, figur, vogel, beinbild, schuhbild, misch, imSchatten, pfad, TINTE, HAUT, zufall, L as strich, F as flaeche, E, schatten, amUfer } from "./hilfen.mjs";
import { pendel, hund, katze, storch, hase, ente } from "./teile.mjs";
import { flasche, glas, sonnenschirm, zeitung, hocker, becher } from "./dinge.mjs";

// Formen mit großen Buchstaben; kurz() schreibt sie so knapp wie möglich
const kreis = (x, y, a, b = a) => `M${f(x - a)} ${f(y)}A${f(a)} ${f(b)} 0 1 0 ${f(x + a)} ${f(y)}A${f(a)} ${f(b)} 0 1 0 ${f(x - a)} ${f(y)}Z`, rechteck = (x, y, w, h) => `M${f(x)} ${f(y)}H${f(x + w)}V${f(y + h)}H${f(x)}Z`;
const kurz = d => /[a-zST]/.test(d) ? d : pfad(d), F = (d, farbe, mehr) => flaeche(kurz(d), farbe, mehr), L = (d, farbe, w, mehr) => strich(kurz(d), farbe, w, mehr);
const reihe = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const neig = (w, x, y, innen) => `<g transform="rotate(${f(w)} ${f(x)} ${f(y)})">${innen}</g>`;
const links = (x, y, g, innen) => `<g transform="translate(${f(x)} ${f(y)}) scale(${-g} ${g})">${innen}</g>`;      // nach links gespiegelt
const HOLZ = { g: "#b07c4c", s: "#8f6239", d: "#6f4b2c", l: "#d0a473" }, PAPIER = "#fdfcf9", ROT = "#c8102e";
const BOGEN = Math.PI / 180;

// ---- Haltungen, die figur() nicht kennt ---- alles mit Blick nach rechts
// Bein mit Knie: Hüfte (x, y), o und u = Winkel von Ober- und Unterschenkel nach vorn (0 = senkrecht), fuss: Schuh steht flach auf y = fuss
const bein = (x, y, o, u, { lang = 1.1, fuss, schuh = TINTE, ...m } = {}) => { const kx = x + Math.sin(o * BOGEN) * .95, ky = y + Math.cos(o * BOGEN) * .95, flach = fuss !== undefined;
  return (flach ? schuhbild({ x: kx + Math.sin(u * BOGEN) * (lang - .2), y: fuss, schuh: m.fern ? imSchatten(schuh, .25) : schuh, halb: m.nackt }) : "")
    + neig(-u, kx, ky, beinbild({ teil: "unter", x: kx, y: ky, lang, schuh: flach ? "" : schuh, ...m })) + neig(-o, x, y, beinbild({ teil: "ober", x, y, ...m })); };
// Oberkörper, um w Grad vorgebeugt, Hüfte bei (x, y); hand() rechnet eine Stelle der Szene in seine Maße um
const rumpf = (x, y, w, o) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${w}) translate(0 2.05)">${figur({ ...o, beine: "", schatten: false })}</g>`;
const griff = (x, y, w, X, Y) => { const c = Math.cos(w * BOGEN), s = Math.sin(w * BOGEN), a = X - x, b = Y - y; return [f(a * c + b * s), f(b * c - a * s - 2.05)]; };

// Laubkrone aus ungleichen Ballen
const krone = (x, y, rx, ry, n, saat) => { const r = zufall(saat), z = q => +(+q).toFixed(1), p = Array.from({ length: n }, (_, i) => { const a = (i + (r() - .5) * .5) / n * 2 * Math.PI, q = .9 + r() * .14; return [x + Math.cos(a) * rx * q, y + Math.sin(a) * ry * q]; });
  return p.map(([a, b], i) => { const [c, e] = p[(i + 1) % n], l = f(Math.hypot(c - a, e - b) * (.54 + r() * .12)); return (i ? "" : `M${z(a)} ${z(b)}`) + `A${z(l)} ${z(l)} 0 0 1 ${z(c)} ${z(e)}`; }).join("") + "Z"; };
const blatt = (x, y, l, w, b = .3) => { const c = Math.cos(w), t = Math.sin(w), p = (u, v) => `${f(x + c * u * l - t * v * l)} ${f(y + t * u * l + c * v * l)}`; return `M${p(0, 0)}Q${p(.45, -b)} ${p(1, 0)}Q${p(.45, b)} ${p(0, 0)}Z`; };
const laub = (d, v, o) => `<path style="fill:var(--${v},transparent)"${o ? ` opacity="${o}"` : ""} d="${kurz(d)}"/>`;

// Meise: Vogel mit Kappe, heller Wange und Augenstreif; kohl = Kohlmeise (schwarzer Kopf, Strich auf dem Bauch)
const meise = ({ kohl } = {}) => vogel({ farbe: kohl ? "#8a9a66" : "#7f9fb8", bauch: "#ecd06a", schnabel: "#57534f", fluegel: kohl ? "#71889a" : "#5b84a8" })
  + F("M.24 -1.02Q.5 -1.2 .79 -.98Q.72 -.8 .48 -.79Q.3 -.84 .24 -1.02Z", PAPIER) + F("M.16 -1.14C.24 -1.28 .34 -1.32 .46 -1.32C.64 -1.32 .76 -1.2 .78 -1.03Q.5 -1.16 .16 -1.14Z", kohl ? "#33353a" : "#4f7fae")
  + F(kohl ? "M.16 -1.16L.78 -1.06V-.96Q.62 -1 .52 -.99Q.36 -1.06 .28 -1.02Q.28 -.84 .5 -.77Q.68 -.74 .78 -.96Q.82 -.7 .62 -.62Q.5 -.4 .36 -.3Q.36 -.5 .4 -.64Q.18 -.8 .16 -1.16Z" : "M.18 -1.06Q.5 -1.07 .8 -.99L.79 -.96Q.5 -1.01 .2 -1ZM.62 -.84Q.74 -.86 .78 -.94Q.78 -.78 .68 -.76Z", "#33353a") + F(kreis(.56, -1.03, .065), "#24262a") + F(kreis(.585, -1.055, .026), "#fff");

// Kugel mit Schattensichel: Grund, Schatten unten links, Licht oben rechts
const sichel = (x, y, r, q = .5) => `M${f(x - r * .8)} ${f(y - r * .6)}A${f(r)} ${f(r)} 0 1 0 ${f(x + r * .8)} ${f(y + r * .6)}A${f(r * 1.15)} ${f(r * 1.15)} 0 0 1 ${f(x - r * .8)} ${f(y - r * .6)}Z`;
const boulekugeln = (X, r) => F(X.map(x => kreis(x, -r, r)).join(""), "#a3adb5") + F(X.map(x => sichel(x, -r, r)).join(""), "#7b868f") + F(X.map(x => kreis(x + r * .28, -r * 1.42, r * .24, r * .2)).join(""), "#eef2f3") + L(X.map(x => `M${f(x - r * .62)} ${f(-r * 1.5)}Q${f(x)} ${f(-r * 1.05)} ${f(x + r * .9)} ${f(-r * 1.25)}M${f(x - r * .9)} ${f(-r * 1.02)}Q${f(x)} ${f(-r * .5)} ${f(x + r * .96)} ${f(-r * .8)}`).join(""), "#65707a", .05);

// Drachenkind: Neigung in der Böe (Zeitpunkt, Grad); die Leine folgt damit der Hand
const BOE = [["0%,100%", -7], ["30%", -3], ["50%", -9], ["62%", 7], ["74%", 10], ["86%", -5]];
// Schneeball mit weichem Übergang in den Schatten, Lichtfläche folgt der Rundung, am Fuß liegt loser Schnee
const schneeball = (x, y, r) => { const p = (w, q) => `${f(x + Math.cos(w * BOGEN) * r * q)} ${f(y + Math.sin(w * BOGEN) * r * q)}`, s = (a, b, k, c) => F(`M${p(a, 1)}A${r} ${r} 0 ${a - b > 180 ? 1 : 0} 0 ${p(b, 1)}A${f(r * k)} ${f(r * k)} 0 0 1 ${p(a, 1)}Z`, c);
  return F(kreis(x, y, r), "#eef2f5") + s(250, 22, 1.16, "#dfe7ee") + s(226, 48, 1.24, "#cbd6e1") + F(`M${p(-82, .84)}A${f(r * .84)} ${f(r * .84)} 0 0 1 ${p(-8, .84)}Q${p(-18, .5)} ${p(-45, .5)}Q${p(-74, .52)} ${p(-82, .84)}Z`, "#fbfcfb"); };

export default [
  // Winter: Meisen am Futterhaus. Am Giebel hängt ein Strauß – in Rheinhessen heißt das: Hier wird ausgeschenkt.
  { n: "vogelhaus", ort: "ufer", platz: "ufer-*", zeit: "w", wetter: "sbn",
    bild: amUfer(schatten(1.3) + F("M-.24 0L-.2 -4.4H.2L.24 0Z", HOLZ.g) + F("M-.24 0L-.2 -4.4H-.04L-.06 0Z", HOLZ.s) + F("M-.2 -3.3L-1.5 -4.4H-1.15L-.2 -3.66ZM.2 -3.3L1.5 -4.4H1.15L.2 -3.66Z", HOLZ.s)
      // hintere Pfosten, Boden, Körner
      + F(rechteck(-1.5, -6.6, .18, 2) + rechteck(1.32, -6.6, .18, 2), HOLZ.d) + F("M-2.05 -4.95H2.05L2.3 -4.6H-2.3Z", HOLZ.l) + F(reihe(11, i => kreis(-1.5 + i * .3, -4.82 + (i * 7 % 3) * .06, .1, .07)), "#e9d3a0") + F(reihe(7, i => kreis(-1.3 + i * .42, -4.86 + (i * 5 % 3) * .06, .08, .06)), "#7c6a54")
      + am(-.5, -4.72, 1.1, `<g class="fu-pick" style="--d:3.2s;--w:30deg">${meise()}</g>`)
      + F("M-2.3 -4.75H2.3V-4.3H-2.3Z", HOLZ.g) + F("M-2.3 -4.42H2.3V-4.3H-2.3ZM-2.3 -4.75H-1.7V-4.3H-2.3Z", HOLZ.s) + F(rechteck(-2.3, -4.75, 4.6, .07), HOLZ.l)
      + F(rechteck(-2.1, -6.7, .24, 2) + rechteck(1.86, -6.7, .24, 2), HOLZ.g) + F(rechteck(-2.1, -6.7, .1, 2) + rechteck(1.86, -6.7, .1, 2), HOLZ.s)
      // Giebel aus Brettern mit Herz, Dachbretter
      + F("M-2.5 -6.42L0 -7.95L2.5 -6.42Z", "#d9b485") + F("M-2.5 -6.42L0 -7.95L-.4 -6.42Z", "#c49c6b") + L("M-1.25 -6.44V-7.15M-.42 -6.44V-7.65M.42 -6.44V-7.65M1.25 -6.44V-7.15", "#b08653", .06) + F("M0 -6.75C-.3 -6.96 -.36 -7.1 -.3 -7.22C-.22 -7.34 -.06 -7.3 0 -7.16C.06 -7.3 .22 -7.34 .3 -7.22C.36 -7.1 .3 -6.96 0 -6.75Z", HOLZ.d)
      + F("M-3 -6.05L0 -7.85V-8.35L-3.2 -6.42Z", "#8d4a3c") + F("M3 -6.05L0 -7.85V-8.35L3.2 -6.42Z", "#b0604c") + F("M-3.2 -6.42L0 -8.35L.06 -8.22L-3.13 -6.3ZM0 -8.35L3.2 -6.42L3.13 -6.3L-.06 -8.22Z", "#cb8069")
      + F("M-3.32 -6.34Q-3.3 -6.66 -2.9 -6.8L-.3 -8.5Q0 -8.72 .3 -8.5L2.9 -6.8Q3.3 -6.66 3.32 -6.34Q3.05 -6.2 2.8 -6.44Q2.5 -6.42 2.3 -6.76Q1.9 -6.7 1.6 -7.14Q1.1 -7.3 .9 -7.66Q.4 -7.86 0 -8.1Q-.5 -7.7 -.9 -7.66Q-1.2 -7.24 -1.6 -7.2Q-1.9 -6.72 -2.3 -6.78Q-2.6 -6.4 -2.85 -6.46Q-3.1 -6.2 -3.32 -6.34Z", PAPIER, `class="fu-vh-schnee"`) + F("M-3.32 -6.34Q-3.3 -6.6 -2.95 -6.76L-.3 -8.44Q-1.4 -7.4 -2 -7.1Q-2.7 -6.6 -3.32 -6.34ZM-2.2 -4.75Q-2.1 -5 -1.8 -4.94T-1.2 -4.75Z", "#d5dee7", `class="fu-vh-schnee"`)
      // Strauß mit roter Schleife
      + pendel(2.72, -6.15, L("M2.72 -6.2V-5.7", "#8d7a62", .07) + F(reihe(7, i => blatt(2.72, -5.75, 1.15, .5 + i * .36, .13)), "#58785a") + F(reihe(6, i => blatt(2.72, -5.75, .95, .68 + i * .36, .1)), "#7d9a72") + F("M2.72 -5.6L2.34 -5.84V-5.4ZM2.72 -5.6L3.1 -5.84V-5.4ZM2.66 -5.6L2.52 -5.02L2.72 -5.12L2.78 -5.6ZM2.72 -5.6L2.98 -5.08L2.8 -5.1Z", ROT), 3, 2.3)
      // Meisenknödel, daran turnt eine Kohlmeise
      + pendel(-2.72, -6.15, L("M-2.72 -6.2V-5.2", "#8d7a62", .07) + F(kreis(-2.72, -4.78, .46), "#d8bd8c") + F(sichel(-2.72, -4.78, .46), "#b6976a") + L("M-3.06 -5.06L-2.5 -4.38M-3.16 -4.72L-2.8 -4.34M-2.72 -5.22L-2.28 -4.66M-2.38 -5.06L-2.94 -4.38M-2.28 -4.72L-2.64 -4.34M-2.72 -5.22L-3.16 -4.66", "#7f9a6b", .05) + `<g transform="translate(-3.1 -4.72) rotate(-74) scale(.98)">${meise({ kohl: 1 })}</g>`, 7, 1.5)
      // ein Gast geht, ein Gast wartet unten auf das, was herunterfällt
      + `<g class="fu-vh-flug">` + links(1.75, -4.75, 1.08, meise() + `<g class="fu-vh-fl"><g class="fu-schlag" style="--d:.13s">` + F("M.24 -.8C.3 -1.7 -.2 -2.5 -1.1 -2.9C-1.15 -2.1 -1 -1.3 -.56 -.66Q-.1 -.56 .24 -.8Z", "#5b84a8") + F("M.04 -.94C.06 -1.6 -.34 -2.2 -.94 -2.55C-.94 -1.9 -.7 -1.3 -.42 -.84Z", "#9dbacd") + `</g></g>`) + `</g>`
      + [0, 1].map(i => `<circle class="fu-auf" style="--d:3.2s;--v:${f(-.9 - i * .25)}s;--x:${i ? .7 : .4}px;--h:4.4px;--o:1" cx="${i ? .7 : .5}" cy="-4.5" r=".1" fill="#b9935e"/>`).join("")
      + am(2.1, 0, 1, `<g class="fu-pick" style="--d:4.1s;--w:-34deg;transform-origin:65% 100%">${vogel({ s: -1, farbe: "#94836c", bauch: "#e9dfd0", schnabel: "#57534f" })}${F("M-.77 -1C-.75 -1.18 -.66 -1.24 -.55 -1.2C-.42 -1.12 -.42 -.94 -.34 -.8C-.24 -.66 -.2 -.52 -.26 -.38Q-.44 -.36 -.58 -.5C-.7 -.62 -.75 -.82 -.77 -1Z", "#d9793f")}${F(kreis(-.56, -1.05, .06), TINTE)}</g>`)),
    css: `.fu-vh-schnee{display:none}.intro[data-wetter="schnee"] .fu-vh-schnee{display:inline}
.fu-vh-flug{animation:fu-vh 7s ease-in-out infinite}@keyframes fu-vh{0%,52%,100%{transform:translate(0,0)}60%{transform:translate(1.6px,-2.4px)}72%{transform:translate(4.4px,-2.9px)}84%{transform:translate(3px,-1.6px)}93%{transform:translate(.3px,-.5px)}}
.fu-vh-fl{animation:fu-vhf 7s linear infinite}@keyframes fu-vhf{0%,50%,97%,100%{opacity:0}52%,95%{opacity:1}}` },

  // Herbst: Drachen steigen lassen. Bei jeder Böe verliert das Kind kurz den Boden unter den Füßen.
  { n: "drachenkind", ort: "ufer", platz: "ufer-*", zeit: "h",
    bild: amUfer(schatten(1.3, -3) + `<g class="fu-dk-boe">` + am(-3, 0, 1.05, dreh("fu-dk-kind", 0, 0, figur({ schatten: false, mantel: "#7f93ad", schuh: "#a8674a",
        beine: [[-.26, 42, true], [.26, 24]].map(([x, w, fern]) => dreh("fu-dk-bein", x, -1.1, beinbild({ teil: "unter", x, y: -1.1, schuh: fern ? "#7e4d37" : "#a8674a", fern }), `--w:${w}deg`) + beinbild({ teil: "ober", x, y: -2.05, fern })).join(""), kopf: "muetze", hut: "#d9a441", haar: "#7a4a2e", armV: [1.35, -3.35], armH: [1.2, -3],
        vorn: F("M-.42 -4.12Q0 -3.66 .4 -4L.42 -3.72Q0 -3.4 -.46 -3.8Z", "#d9a441"),
        inHand: F("M1.1 -3.5L1.56 -3.62L1.7 -3.06L1.24 -2.92Z", "#b98a5a") + F("M1.1 -3.5L1.56 -3.62L1.6 -3.46L1.14 -3.34ZM1.2 -3.1L1.66 -3.22L1.7 -3.06L1.24 -2.92Z", "#8f6239") })))
      + `<g class="fu-dk-hand"><g class="fu-dk-drachen">` + L("M-1.46 -3.44Q2.2 -6.2 4.7 -10.6", "#857d70", .07, `class="k-ohne"`) + `<g transform="translate(4.9 -11.1) rotate(30)"><g class="fu-dk-tanz">`
      // Schwanz mit Schleifen, in zwei Gliedern
      + neig(-62, 0, 2.66, dreh("fu-pendel", 0, 2.7, L("M0 2.6Q-.5 3.4 0 4.2", "#857d70", .08) + dreh("fu-pendel", 0, 4.2, L("M0 4.2Q.5 5 0 5.9", "#857d70", .08) + F("M.26 4.95L.8 4.66V5.2ZM.26 4.95L-.28 4.7V5.24ZM0 5.9L.5 5.66V6.2ZM0 5.9L-.5 5.66V6.2Z", "#d9a441"), "--w:12deg;--d:.8s;--v:-.3s") + F("M-.24 3.3L.3 3.02V3.58ZM-.24 3.3L-.78 3.02V3.58ZM0 4.15L.52 3.9V4.42ZM0 4.15L-.52 3.9V4.42Z", "#d65a4e"), "--w:9deg;--d:1s"))
      + F("M0 -2L1.6 -.3L0 2.7L-1.6 -.3Z", "#d65a4e") + F("M0 -2L-1.6 -.3L0 2.7Z", "#b9463f") + F("M0 -2L1.6 -.3H0Z", "#e67f6c") + F("M-.92 .98Q0 1.3 .92 .98L.56 1.66Q0 1.86 -.56 1.66Z", "#f6ead2") + F("M-.92 .98Q-.4 1.14 0 1.14V1.76Q-.3 1.76 -.56 1.66Z", "#dfcfb6")
      + F(kreis(-.44, -.5, .23, .27) + kreis(.44, -.5, .23, .27), PAPIER) + F(kreis(-.38, -.44, .11, .14) + kreis(.5, -.44, .11, .14), TINTE) + F("M-.56 .14Q0 .44 .56 .14Q.4 .78 0 .8Q-.4 .78 -.56 .14Z", "#6e2a2a") + F("M-.44 .2Q0 .44 .44 .2L.38 .38Q0 .54 -.38 .38Z", PAPIER) + `</g></g></g></g></g>`
      + [0, 1, 2].map(i => F(blatt(-1 + i * 2, -.3, .6, .4 + i, .34), ["#c8773e", "#dca45c", "#b5533a"][i], `class="fu-auf" style="--d:${3.5 + i}s;--v:${-i * 1.4}s;--x:${5 - i}px;--h:${-1.6 - i * .7}px;--o:1"`)).join("")),
    css: `.fu-dk-boe{animation:fu-dkb 7s ease-in-out infinite}@keyframes fu-dkb{0%,52%,86%,100%{transform:translate(0,0)}62%{transform:translate(.3px,-1px)}68%{transform:translate(.45px,-.8px)}74%{transform:translate(.5px,-1.05px)}}
.fu-dk-kind{animation:fu-dk 7s ease-in-out infinite}@keyframes fu-dk{${BOE.map(([q, w]) => `${q}{transform:rotate(${w}deg)}`).join("")}}
.fu-dk-hand{animation:fu-dkh 7s ease-in-out infinite}@keyframes fu-dkh{${BOE.map(([q, w]) => { const c = Math.cos(w * BOGEN), s = Math.sin(w * BOGEN); return `${q}{transform:translate(${f(1.54 * c + 3.44 * s - 1.54)}px,${f(1.54 * s - 3.44 * c + 3.44)}px)}`; }).join("")}}
.fu-dk-bein{animation:fu-dkl 7s ease-in-out infinite}@keyframes fu-dkl{0%,50%,84%,100%{transform:rotate(0deg)}62%,74%{transform:rotate(var(--w))}}
.fu-dk-drachen{transform-box:view-box;transform-origin:-1.46px -3.44px;animation:fu-dkd 3.5s ease-in-out infinite alternate}@keyframes fu-dkd{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
.fu-dk-tanz{transform-box:view-box;transform-origin:0px 0px;animation:fu-dkt 1.7s ease-in-out infinite alternate}@keyframes fu-dkt{from{transform:rotate(-8deg)}to{transform:rotate(7deg)}}` },

  // Boule am Rheinufer: Die Kugeln liegen knapp, es wird gemessen. Nur das Schweinchen fehlt.
  { n: "boule", ort: "ufer", platz: "ufer-*", zeit: "fsh",
    bild: amUfer(E(0, .05, 7.9, .32, "#dccfb4") + F(kreis(-2.5, 0, 2.3, .2) + kreis(4.5, 0, 1.75, .2), "#112", `opacity=".14"`)
      + links(-5.9, 0, .74, hund({ farbe: "#a9714a", dunkel: "#7a4f33", gehen: false, maul: F(kreis(2.72, -1.95, .36), ROT) + F(sichel(2.72, -1.95, .36), "#9c1026") }))
      // der eine kniet mit dem Zollstock
      + am(-2.9, 0, 1.22, F("M-1.32 -.5L-.9 -.5Q-.66 -.3 -.62 0H-.92Q-1.02 -.22 -1.3 -.3Z", "#4a3a30") + bein(-.1, -1.18, -6, -88, { hose: "#6a6157", fern: true, schuh: "", lang: 1 }) + bein(.1, -1.2, 86, 0, { hose: "#6a6157", lang: 1.14, schuh: "#4a3a30" })
        + rumpf(0, -1.2, 40, { mantel: "#6f8f86", kopf: "hut", hut: "#e6d2a2", haar: "#b9b1a5", bart: "kurz", armV: griff(0, -1.2, 40, 2.3, -.95), armH: griff(0, -1.2, 40, 2.75, -1.05) }))
      + L("M-.3 -1.05L1.9 -.42", "#e8c766", .2) + L("M-.3 -1.05L.3 -1.5L-.1 -.9", "#d0a848", .18) + F(reihe(6, i => rechteck(.1 + i * .3, -.99 + i * .086, .05, .12)), "#8a6d2c")
      + boulekugeln([.1, 2.1, 3.2], .42)
      // der andere stützt die Hände auf die Knie
      + links(4.9, 0, 1.24, bein(-.3, -1.98, 16, -8, { hose: "#4b5261", fern: true, fuss: 0 }) + bein(.12, -1.98, 20, -10, { hose: "#4b5261", fuss: 0 })
        + dreh("fu-bo-schau", 0, -1.98, rumpf(0, -1.98, 42, { mantel: "#a5694c", kopf: "kappe", hut: "#5a6472", haar: "#9a9288", brille: true, armV: griff(0, -1.98, 42, .62, -1.35), armH: griff(0, -1.98, 42, .3, -1.3) })))),
    css: `.fu-bo-schau{animation:fu-bo-s 6s ease-in-out infinite}@keyframes fu-bo-s{0%,30%,70%,100%{transform:rotate(0deg)}38%,62%{transform:rotate(7deg)}}` },

  // Tai-Chi am Morgen: Der Hahn steht auf einem Bein. Der Storch macht es vor.
  { n: "taichi", ort: "ufer", platz: "ufer-*", zeit: "fs", stufe: 2,
    bild: amUfer(F([-6.2, -2.95, .3].map(x => kreis(x, 0, 1.3, .2)).join(""), "#112", `opacity=".14"`) + [[-6.3, { mantel: "#8fa98c", hose: "#5d6a5c", kopf: "glatze", bart: true, haar: "#b9b1a5", haut: HAUT[1] }], [-3.05, { mantel: "#b9808a", hose: "#6d5560", kopf: "dutt", haar: "#3b2a22", haut: HAUT[4] }], [.2, { mantel: "#7f9bb5", hose: "#4f5f73", kopf: "kurz", haar: "#8f7a5c" }]].map(([x, o], i) =>
      am(x, 0, 1.15, figur({ ...o, schatten: false, armV: [1.5, -4.2], armH: [-.75, -2.35], klV: "fu-tc-v", klH: "fu-tc-h",
        beine: beinbild({ x: -.12, y: -2.05, hose: o.hose, schuh: "#3f3b38", fern: true }) + `<g class="fu-tc-o"><g class="fu-tc-u">${beinbild({ teil: "unter", x: .16, y: -1.1, hose: o.hose, schuh: "#3f3b38" })}</g>${beinbild({ teil: "ober", x: .16, y: -2.05, hose: o.hose })}</g>` }), i > 1 ? "fu-tc-wackel" : "")).join("")
      + links(6.2, 0, 1.2, storch({ einbein: true, klHals: "fu-tc-storch" }))),
    css: `.fu-tc-v{animation:fu-tcv 8s ease-in-out infinite}@keyframes fu-tcv{0%,92%,100%{transform:rotate(66deg)}24%,72%{transform:rotate(0deg)}}
.fu-tc-h{animation:fu-tch 8s ease-in-out infinite}@keyframes fu-tch{0%,92%,100%{transform:rotate(-34deg)}24%,72%{transform:rotate(0deg)}}
.fu-tc-o,.fu-tc-u{transform-box:view-box;transform-origin:.16px -2.05px}.fu-tc-u{transform-origin:.16px -1.1px}
.fu-tc-o{animation:fu-tco 8s ease-in-out infinite}@keyframes fu-tco{0%,92%,100%{transform:rotate(-6deg)}24%,72%{transform:rotate(-82deg)}}
.fu-tc-u{animation:fu-tcu 8s ease-in-out infinite}@keyframes fu-tcu{0%,92%,100%{transform:rotate(6deg)}24%,72%{transform:rotate(88deg)}}
.fu-tc-wackel{transform-box:view-box;transform-origin:0px 0px;animation:fu-tcw 8s ease-in-out infinite}@keyframes fu-tcw{0%,26%,88%,100%{transform:rotate(0deg)}34%{transform:rotate(-4deg)}42%{transform:rotate(4deg)}49%{transform:rotate(-5deg)}57%{transform:rotate(4deg)}66%{transform:rotate(-3deg)}}
.fu-tc-storch{animation:fu-tcs 8s ease-in-out infinite}@keyframes fu-tcs{0%,44%,62%,100%{transform:rotate(0deg)}50%,56%{transform:rotate(7deg)}}` },

  // Liegestuhl: eingeschlafen unter dem Boniblatt. Im Schatten steht nur der Wein.
  { n: "liegestuhl", ort: "ufer", platz: "ufer-*", zeit: "s", wetter: "s",
    bild: amUfer(E(.4, .05, 7.6, .36, "#e9d9b4") + E(4.1, .05, 3.6, .24, "#5b4a5e", `opacity=".2"`)
      + am(-2.3, 0, 1.28, E(-.5, 0, 2.6, .16, "#112", `opacity=".12"`)
        // hintere Holme, Tuch mit Streifen, Mensch, vordere Holme
        + L("M-2.75 -3.5L1.25 -.25M1.3 -1.3L-1.95 -.25M-1.85 -2.75L-1.55 -.35", HOLZ.s, .16)
        + F("M-3.14 -3.2L-2.75 -3.56Q-1 -.95 .25 -.95Q.9 -1 1.34 -1.36L.95 -1Q.5 -.62 -.1 -.62Q-1.4 -.7 -3.14 -3.2Z", "#f4eddd") + F("M-3.14 -3.2L-3.01 -3.32Q-1.3 -.8 0 -.74Q.6 -.74 1.08 -1.12L.95 -1Q.5 -.62 -.1 -.62Q-1.4 -.7 -3.14 -3.2ZM-2.88 -3.44L-2.75 -3.56Q-1 -.95 .25 -.95Q.9 -1 1.34 -1.36L1.21 -1.24Q.7 -.84 .15 -.84Q-1.15 -.88 -2.88 -3.44Z", "#6f93b5")
        + bein(-.05, -1.16, 92, 22, { hose: "#d9907c", nackt: true, schuh: "", fern: true, lang: 1.1 }) + bein(.1, -1.12, 86, 12, { hose: "#e39a85", nackt: true, schuh: "" })
        + F("M-.3 -1.4L.78 -1.5Q.94 -1.2 .8 -.92L-.2 -.84Q-.5 -1.1 -.3 -1.4Z", "#4f7f78") + F("M-.42 -1.1L.84 -1.08Q.86 -1 .8 -.92L-.2 -.84Q-.4 -.96 -.42 -1.1Z", "#3d655f")
        + rumpf(0, -1.16, -54, { mantel: "#d9b45f", haut: "#e3a890", haar: "#6b4a2e", kurzarm: true, armV: [.42, -2.72] })
          + `<g transform="rotate(-54 0 -1.16)"><g class="fu-li-atem">${am(.5, -3.75, 1, neig(-82, 0, 0, `<g transform="scale(.7 .62)">${zeitung({ art: "offen" })}</g>`))}</g></g>`
        + L("M-3.14 -3.2L.9 0M.95 -1L-2.3 0M-2.24 -2.48L-1.94 -.12", HOLZ.g, .2) + L("M-3.14 -3.2L-2.75 -3.5M.9 0L1.25 -.25M.95 -1L1.3 -1.3M-2.3 0L-1.95 -.25", HOLZ.l, .18))
      + am(4, 0, 1.25, sonnenschirm({ farbe: "#cf5b52", breite: 6.2, hoehe: 7.4 }) + hocker({ x: 1.3, hoehe: 1.1, breite: 1.5 }) + glas({ x: 1.65, y: -1.1, art: "schoppen" }) + flasche({ x: .98, y: -1.1 }))),
    css: `.fu-li-atem{animation:fu-li-a 2.6s ease-in-out infinite alternate}@keyframes fu-li-a{from{transform:translate(0,0)}to{transform:translate(.1px,0)}}` },

  // Bücherschrank in einer alten Telefonzelle. Jemand ist beim Lesen hängen geblieben, auf dem Dach schläft die Katze.
  { n: "buecherschrank", ort: "ufer", platz: "ufer-*",
    bild: (() => { const G = { g: "#e6b94a", s: "#c99a38", d: "#a67c2c", l: "#f3d586" }, FA = ["#a8584f", "#5f7f93", "#7f9168", "#e9dcc0", "#8a6a7f", "#c68a52", "#4f5f63"], b = {}, r = zufall(11), setz = (c, d) => b[c] = (b[c] || "") + d; let schild = "";
      [-6.5, -5.05, -3.6, -2.15, -.7].forEach((y, n) => { let x = -5.52; const ende = n === 2 ? -4.05 : -2.5; for (let i = 0; x < ende - .26; i++) { const w = .2 + Math.floor(r() * 4) * .06, h = .78 + Math.floor(r() * 5) * .09, c = FA[Math.floor(r() * 7)]; if (x + w > ende) break; setz(c, rechteck(x, y - h, w - .03, h)); if (w > .28) schild += rechteck(x + .05, y - h + .16, w - .13, .1); x += w; } });
      const hell = "#efe2c4";
      return amUfer(schatten(2.5, -4) + F("M-6.15 0V-9Q-6.15 -9.5 -5.6 -9.5H-2.4Q-1.85 -9.5 -1.85 -9V0Z", G.g) + F("M-6.15 0V-9Q-6.15 -9.5 -5.6 -9.5H-5.4Q-5.7 -9.3 -5.7 -8.9V0Z", G.s) + F("M-2.1 -.3V-9.1Q-2.1 -9.4 -2.4 -9.5Q-1.85 -9.5 -1.85 -9V0H-2.1Z", G.l) + F("M-6.15 -.3H-1.85V0H-6.15Z", "#5f5a52")
        + F("M-5.66 -7.95H-2.34V-.6H-5.66Z", "#54504a") + F("M-5.54 -7.85H-2.46V-.68H-5.54Z", "#a8997f") + F("M-5.54 -7.85H-2.46V-7.5H-5.54Z", "#8d7f68")
        + Object.entries(b).map(([c, d]) => F(d, c)).join("") + F(schild, hell) + F([-6.5, -5.05, -3.6, -2.15].map(y => rechteck(-5.54, y, 3.08, .13)).join(""), "#e3d6bb") + F([-6.5, -5.05, -3.6, -2.15].map(y => rechteck(-5.54, y + .13, 3.08, .1)).join(""), "#7d7160")
        // der alte Apparat hängt noch an seinem Platz
        + F("M-3.9 -4.72H-2.62V-3.66H-3.9Z", "#4b5054") + F("M-3.5 -4.56H-2.76V-4.3H-3.5Z", "#a9b9b4") + F(reihe(9, i => rechteck(-3.46 + i % 3 * .24, -4.18 + Math.floor(i / 3) * .15, .16, .09)), "#c9cdca") + F("M-3.84 -4.66Q-3.6 -4.72 -3.62 -4.4L-3.7 -4.3V-4.02L-3.62 -3.92Q-3.6 -3.64 -3.84 -3.68Z", "#25282b") + L("M-3.76 -3.68Q-3.8 -3 -3.5 -2.9Q-3.16 -2.86 -3.3 -3.66", "#3a3e41", .07)
        // Scheibe, Griff, Hörerzeichen
        + F("M-5.54 -4.6L-3.2 -7.85H-2.3L-5.54 -3.3ZM-4.1 -.68L-2.46 -3V-1.9L-3.3 -.68Z", "#fff", `opacity=".16"`) + F(rechteck(-2.3, -4.9, .14, 1.4), "#5f5a52")
        + F("M-5.2 -9.05H-2.8V-8.3H-5.2Z", "#fbf3dd") + F("M-4.52 -8.78Q-4 -9.06 -3.48 -8.78L-3.44 -8.5L-3.74 -8.46L-3.8 -8.64Q-4 -8.72 -4.2 -8.64L-4.26 -8.46L-4.56 -8.5Z", TINTE)
        // schlafende Katze, der Schwanz hängt über die Kante
        + am(-4.1, -9.5, 1, pendel(-1.25, -.35, F("M-1.1 -.6C-1.7 -.6 -1.75 0 -1.65 .5C-1.6 .9 -1.8 1.1 -1.95 1.25Q-1.7 1.42 -1.5 1.15C-1.25 .8 -1.4 .3 -1.2 0Z", "#b5713a"), 7, 1.9) + F("M-1.5 0C-1.7 -.7 -1.1 -1.2 -.3 -1.2C.3 -1.25 .7 -.95 .9 -.7L1.6 0Z", "#d08a4c") + F("M-1.5 0C-1.6 -.4 -1.4 -.75 -1.1 -.95C-1.1 -.4 -.3 -.2 .6 -.16L1.5 0Z", "#b5713a") + F("M-.7 -1.14L-.5 -1.18L-.4 -.7ZM-.1 -1.2L.1 -1.2L.1 -.74ZM.45 -1.07L.6 -1L.5 -.66Z", "#a86230")
          + F("M.62 -.5C.6 -.8 .7 -1 .78 -1.28L1.06 -1.02H1.34L1.62 -1.24C1.72 -.9 1.78 -.7 1.72 -.46C1.62 -.16 1.4 -.06 1.16 -.06C.9 -.06 .64 -.18 .62 -.5Z", "#dd9c60") + L("M.84 -.56q.11 .1 .22 0M1.3 -.56q.11 .1 .22 0", TINTE, .06) + F("M1.1 -.44H1.24L1.17 -.36Z", "#a4565a"))
        // die Leserin auf ihrem Stapel, daneben das Gelesene
        + [["#8a6a7f", 0, 2], ["#e0cfa8", .1, 1.9], ["#5f7f93", -.06, 2.1], ["#a8584f", .06, 1.8], ["#7f9168", 0, 2]].map(([c, d, w], i) => F(rechteck(-.55 + d, -.46 * (i + 1), w, .44), c) + F(rechteck(-.4 + d + w - .3, -.46 * (i + 1) + .07, .2, .3), hell) + F(rechteck(-.55 + d, -.46 * (i + 1) + .32, w, .12), imSchatten(c, .2))).join("")
        + am(.35, 0, 1.3, figur({ sitzen: true, mantel: "#7d6d9a", hose: "#56606e", haut: HAUT[3], haar: "#33272a", kopf: "lang", brille: true, schuh: "#a8674a", armV: [1.32, -2.95], armH: [1.2, -3.15],
            inHandH: F("M1 -2.9L1.34 -3.98L2.06 -3.72L1.72 -2.66Z", hell) + F("M1.34 -3.98L2.06 -3.72L2 -3.56L1.3 -3.84Z", "#fdf7e8") + L("M1.4 -3.68L1.84 -3.52M1.34 -3.5L1.78 -3.34M1.28 -3.32L1.6 -3.2", "#b7a98c", .05) + dreh("fu-bs-blatt", 1, -2.9, F("M1 -2.9L1.1 -3.98L1.72 -3.96L1.66 -2.84Z", "#fdf7e8")) + F("M.98 -2.88L1.72 -2.62L2.1 -3.74L2.2 -3.7L1.8 -2.5L.96 -2.78Z", "#a8584f") }))
        + [["#c68a52", 0, 1.7], ["#4f5f63", .14, 1.5], ["#e0cfa8", -.05, 1.6]].map(([c, d, w], i) => F(rechteck(4.1 + d, -.36 * (i + 1), w, .34), c) + F(rechteck(4.1 + d, -.36 * (i + 1) + .24, w, .1), imSchatten(c, .2))).join("") + am(4.9, -1.08, 1.15, becher({ dampf: true }))); })(),
    css: `.fu-bs-blatt{animation:fu-bsb 6s ease-in-out infinite}@keyframes fu-bsb{0%,62%{transform:rotate(36deg);opacity:0}64%{opacity:1}74%{transform:rotate(-8deg);opacity:1}78%,100%{transform:rotate(-14deg);opacity:0}}` },

  // Die Feuerwehr holt eine Katze vom Baum. Die Katze sieht von unten zu.
  { n: "katzenrettung", ort: "ufer", platz: "ufer-*", zeit: "fsh", stufe: 2,
    bild: amUfer(schatten(3, 3.8) + (() => { const Q = [[1.3, -9.1, 1.8, 1.35], [6.7, -9, 1.75, 1.3], [4.1, -9.5, 2, 1.3], [2.5, -11.5, 1.9, 1.45], [5.6, -11.3, 2, 1.5], [4, -12.9, 1.7, 1.1]];
      return laub(Q.map(([x, y, a, c], i) => krone(x, y, a, c, 7, i + 4)).join(""), "bb") + L("M3.9 -4.4Q2.8 -6.6 1.3 -8.6M3.9 -4.6Q3.6 -8 2.7 -10.8M4.1 -4.6Q4.6 -8 5.5 -10.6M4.1 -4.4Q5.6 -6.6 6.6 -8.4M4 -5L4.1 -9", "#8d7560", .42)
        + F("M3.2 0Q3.55 -.7 3.5 -2.4L3.5 -5.2H4.5L4.5 -2.4Q4.5 -.7 5.1 0Z", "#9a8069") + F("M3.2 0Q3.55 -.7 3.5 -2.4L3.5 -5.2H3.85L3.9 -2.4Q3.95 -.7 3.9 0Z", "#7b6552")
        + laub(Q.map(([x, y, a, c], i) => krone(x + .14, y - .28, a * .84, c * .76, 6, i + 9)).join(""), "ba") + laub(Q.slice(2).map(([x, y, a, c], i) => krone(x + .4, y - .56, a * .56, c * .38, 6, i + 3)).join(""), "bh", .6); })()
      // Leiter
      + L("M-2.35 0L1.9 -9.4", "#8d989f", .2) + L(reihe(13, i => `M${f(-3.04 + i * .32)} ${f(-.6 - i * .7)}h1`), "#a9b3b9", .15) + L("M-3.4 0L.85 -9.4", "#b9c2c7", .22)
      + `<g class="fu-kr-mann">` + am(-1.55, -3.4, 1.16, bein(-.12, -2, 28, -34, { hose: "#3c4a63", fern: true, schuh: "#2f2e33" }) + bein(.2, -2, 62, -20, { hose: "#3c4a63", schuh: "#2f2e33" })
        + rumpf(.05, -2, 14, { mantel: "#3c4a63", hose: "#3c4a63", kopf: "helm", hut: "#cf3a3a", haar: "#5a3a28", schnitt: "pulli", armV: griff(.05, -2, 14, 1.9, -4.5), armH: griff(.05, -2, 14, 1.35, -2.9), klV: "fu-kr-such", vorn: F("M-.7 -2.62h1.4v.24h-1.4Z", "#e8d27a") + F("M-.7 -3.3h1.4v.2h-1.4Z", "#e2e6e4") })) + `</g>`
      + `<g class="fu-kr-laub">` + laub(krone(1.3, -8.9, 1.2, .95, 7, 3), "ba") + laub(krone(1.6, -9.3, .7, .45, 6, 2), "bh", .6) + laub(reihe(3, i => blatt(.7 + i * .4, -8.5 - i % 2 * .5, .55, i * 1.3, .32)), "bb") + `</g>`
      + [0, 1].map(i => `<path class="fu-auf" style="fill:var(--ba);--d:${4 + i}s;--v:${f(-i * 2.2 - .6)}s;--x:${i ? -1.6 : .9}px;--h:7px;--o:1" d="${blatt(1 + i * .6, -7.8, .55, .8 + i, .34)}"/>`).join("")
      + am(-6.3, 0, 1.15, figur({ mantel: "#c99a4b", rock: true, kopf: "dutt", haar: "#aaa297", schuh: "#6a4a3c", armV: [.72, -3.95] }))
      + links(1.35, 0, .95, katze({ sitzt: true }))),
    css: `.fu-kr-such{animation:fu-kr-s 4.6s ease-in-out infinite}@keyframes fu-kr-s{0%,40%,100%{transform:rotate(0deg)}48%{transform:rotate(9deg)}56%{transform:rotate(-5deg)}64%{transform:rotate(8deg)}74%{transform:rotate(-3deg)}}
.fu-kr-laub{transform-box:fill-box;transform-origin:70% 20%;animation:fu-kr-l 4.6s ease-in-out infinite}@keyframes fu-kr-l{0%,40%,80%,100%{transform:rotate(0deg)}49%{transform:rotate(5deg)}57%{transform:rotate(-4deg)}65%{transform:rotate(5deg)}74%{transform:rotate(-2deg)}}
.fu-kr-mann{transform-box:view-box;transform-origin:-1.5px -3.4px;animation:fu-kr-m 9.2s ease-in-out infinite}@keyframes fu-kr-m{0%,42%,100%{transform:rotate(0deg)}50%,84%{transform:rotate(2deg)}}` },

  // Winter: Die erste Kugel für den Schneemann. Um die Nase kümmert sich schon jemand.
  { n: "schneekugel", ort: "ufer", platz: "ufer-*", zeit: "w", wetter: "n",
    bild: amUfer(F("M-6.4 .05Q-4 -.16 1.6 -.12L1.6 .1H-6.4Z", "#dbe4ec", `class="fu-sk-spur"`) + `<g class="fu-sk">` + am(-3.1, 0, 1.08, neig(13, 0, 0, `<g class="fu-geht" style="--fg:1.08;--takt:.66s;--fw:.5">` + figur({ gehen: true, schatten: false, mantel: "#8c7aa6", hose: "#56606e", schuh: "#a8674a", kopf: "muetze", hut: "#d65a4e", haar: "#6b4a2e", armV: [1.5, -3.15], armH: [1.35, -2.75], haut: HAUT[2], vorn: F("M-.42 -4.12Q0 -3.66 .4 -4L.42 -3.72Q0 -3.4 -.46 -3.8ZM-.4 -3.95L-.1 -3.66L-.42 -2.5L-.72 -2.56Z", "#d65a4e") }) + `</g>`))
      + schatten(1.5, 0) + dreh("fu-sk-gross", 0, 0, schneeball(0, -1.72, 1.74)
        + dreh("fu-sk-roll", 0, -1.72, L("M-.9 -2.6Q-.4 -3 .2 -2.9M.3 -.5Q.9 -.6 1.2 -1.2M-1.2 -1.5Q-1.1 -1 -.7 -.7", "#bccada", .12) + L("M.6 -1.9L1.5 -2.5M1.05 -2.2L1.1 -2.6", "#8a6a4c", .12) + F(blatt(-.9, -2.1, .62, 2.4, .34), "#c8773e") + F(blatt(-.1, -.9, .55, .5, .34), "#b9935e") + neig(-24, 0, -2.3, F("M-.34 -2.2C-.4 -2.75 -.3 -3.05 0 -3.05C.28 -3.05 .34 -2.8 .33 -2.6Q.5 -2.86 .64 -2.72Q.72 -2.56 .32 -2.2Z", "#4f8a86") + F("M-.38 -2.24H.36V-1.96H-.38Z", "#e9dcc0")))) + `</g>`
      // die große Kugel mit Hut, rechts der Hase mit der Rübe
      + schatten(2, 4.3) + schneeball(4.3, -2.1, 2.14) + L("M3.3 -2.9Q3.1 -2.3 3.4 -1.8M4.3 -1.2Q4.9 -1.1 5.3 -1.5", "#c9d5e0", .12) + F("M2.5 .06Q2.7 -.4 3.3 -.28Q3.8 -.5 4.3 -.24Q4.9 -.4 5.2 -.2Q5.8 -.24 6 .06Z", "#f3f6f8")
      + neig(-8, 4.2, -4.2, F("M3.35 -5.9Q4.2 -6.1 5.05 -5.9L4.95 -4.3H3.45Z", "#4a474d") + F("M3.35 -5.9Q3.6 -5.97 3.85 -5.98L3.9 -4.3H3.45Z", "#38363b") + F("M3.42 -4.8H4.98L4.95 -4.35H3.45Z", ROT) + F(kreis(4.2, -4.25, 1.35, .2), "#4a474d") + F(kreis(4.2, -5.92, .84, .12), "#5c5960"))
      + links(7.1, 0, .86, hase({ farbe: "#a58a6c", klKopf: "fu-sk-knabber" }) + `<g class="fu-sk-knabber">` + F("M1.36 -1.58Q2.1 -1.66 2.6 -1.2Q1.9 -1.16 1.3 -1.34Z", "#e07f35") + F("M1.36 -1.58Q2.1 -1.66 2.6 -1.2Q2 -1.42 1.34 -1.46Z", "#f09a50") + `</g>`)),
    css: `.fu-sk{animation:fu-sk 9s linear infinite}@keyframes fu-sk{0%{transform:translate(-3px,0);opacity:0}6%,93%{opacity:1}100%{transform:translate(.4px,0);opacity:0}}
.fu-sk-roll{animation:fu-sk-r 9s linear infinite}@keyframes fu-sk-r{to{transform:rotate(128deg)}}.fu-sk-gross{animation:fu-sk-g 9s linear infinite}@keyframes fu-sk-g{from{transform:scale(.8)}to{transform:scale(1)}}
.fu-sk-spur{transform-box:fill-box;transform-origin:0 50%;animation:fu-sk-s 9s linear infinite}@keyframes fu-sk-s{0%{transform:scale(.3,1);opacity:0}6%,93%{opacity:1}100%{transform:scale(.8,1);opacity:0}}
.fu-sk-knabber{animation:fu-sk-k 3.4s linear infinite}@keyframes fu-sk-k{0%,40%,50%,60%,70%,100%{transform:translate(0,0)}45%,55%,65%{transform:translate(0,.07px)}}` },

  // Stadtgärtnerin gießt das Beet – und die Ente, die darin sitzt
  { n: "gaertnerin", ort: "ufer", platz: "ufer-*", zeit: "fs",
    bild: (() => { const B = [], tulpe = (x, h, c) => L(`M${x} -.9Q${f(x + .12)} ${f(-h * .6)} ${x} ${f(-h)}`, "#6f9455", .12) + F(blatt(x, -.9, h * .62, -2, .16) + blatt(x, -.9, h * .55, -1.1, .16), "#83a765") + F(`M${f(x - .34)} ${f(-h - .62)}Q${f(x - .16)} ${f(-h - .42)} ${x} ${f(-h - .74)}Q${f(x + .16)} ${f(-h - .42)} ${f(x + .34)} ${f(-h - .62)}Q${f(x + .5)} ${f(-h + .12)} ${x} ${f(-h + .14)}Q${f(x - .5)} ${f(-h + .12)} ${f(x - .34)} ${f(-h - .62)}Z`, c) + F(`M${f(x - .34)} ${f(-h - .62)}Q${f(x - .1)} ${f(-h - .2)} ${x} ${f(-h + .14)}Q${f(x - .5)} ${f(-h + .12)} ${f(x - .34)} ${f(-h - .62)}Z`, imSchatten(c, .18));
      const wiegt = (x, innen, i) => pendel(x, -.9, innen, 2.5, 1.9 + i * .27, -i * .5);
      return amUfer(am(-4.4, 0, 1.3, figur({ mantel: "#e3cfae", hose: "#5f7f6a", kopf: "hut", hut: "#e2cd9c", haar: "#8a4a2e", schuh: "#4f6b58", armV: [1.2, -2.9], klV: "fu-gg-arm", armH: [1, -2.75], vorn: F("M-.6 -2.9Q0 -2.8 .62 -2.9L.72 -1.9Q0 -1.8 -.72 -1.9ZM-.26 -3.5H.34V-2.8H-.26Z", "#6f9179") + L("M-.2 -3.5L-.36 -3.95M.28 -3.5L.3 -3.98", "#6f9179", .13) + F("M-.1 -3.3H.2V-3.02H-.1Z", "#5b7a66"),
          hinten: F("M-.36 -4.7C-.9 -4.5 -1.1 -4 -.94 -3.5Q-.84 -3.2 -1.06 -2.86Q-.62 -2.9 -.54 -3.4C-.5 -3.9 -.3 -4 -.1 -4.3Z", "#8a4a2e") + F("M-.94 -3.5Q-.84 -3.2 -1.06 -2.86Q-.8 -2.9 -.7 -3.16Q-.84 -3.4 -.78 -3.8Q-.96 -3.9 -.94 -3.5Z", "#6f3a24"),
          inHand: neig(24, 1.2, -2.9, am(1.2, -2.9, .74, F("M.7 1.6L2.5 -.3L2.66 -.14L.74 2.1Z", "#8fa3aa") + L("M.6 .74L1.94 .3", "#7d9097", .1) + F("M2.26 -.72L3 .12L2.78 .26L2.14 -.42Z", "#b7c5c9") + F("M-.7 .62H.68L.76 2.4H-.78Z", "#a6b7bd") + F("M-.7 .62H-.3L-.34 2.4H-.78Z", "#8499a1") + F("M-.73 1H.69V1.12H-.73ZM-.77 2.1H.75V2.22H-.77Z", "#7d9097") + F(kreis(0, .62, .7, .14), "#6d8087") + L("M-.64 .62Q-.5 -.02 .1 0Q.5 .02 .62 .62", "#7d9097", .16))) }) + F("M-.56 -.8H.02V-.2H-.5ZM-.02 -.8H.6L.52 -.2H.02Z", "#4f6b58"))
        // Beet: Rotsandstein, Erde
        + schatten(3.6, 4.2) + F("M1 -.95Q4.2 -1.3 7.4 -.95V-.6H1Z", "#7b6250")
        + wiegt(1.6, tulpe(1.6, 2.5, "#cf5b52"), 1) + wiegt(6.1, tulpe(6.1, 3, "#e0b64c"), 0) + wiegt(6.9, tulpe(6.9, 2.3, "#cf5b52"), 2) + L([5.1, 5.35, 5.6].map(x => `M${x} -.9Q${x} -2 ${f(x + (x - 5.35) * .9)} -2.6`).join(""), "#8aa583", .08) + F([5.1, 5.35, 5.6].map(x => reihe(4, i => kreis(x + (x - 5.35) * (.9 - i * .1), -2.75 + i * .24, .12, .16))).join(""), "#9d8fc4")
        + am(4.05, -1, 1.15, `<g class="fu-gg-ente">${ente({ schwimmt: true, s: -1, kopf: "#4a7a62", farbe: "#a39a92", bauch: "#e6ddd0" })}</g>`)
        + wiegt(2.1, tulpe(2.1, 1.5, "#d98a94"), 4) + F([1.4, 2.9, 4.5, 6.5].map(x => [-2.5, -1.9, -1.3, -.7].map(w => blatt(x, -.8, .66, w, .2)).join("")).join(""), "#7ba35c") + F([1.3, 2.75, 3.2, 4.3, 4.8, 6.3, 6.8].map((x, i) => kreis(x, -1.3 - i % 2 * .14, .17)).join(""), PAPIER) + F([1.3, 2.75, 3.2, 4.3, 4.8, 6.3, 6.8].map((x, i) => kreis(x, -1.3 - i % 2 * .14, .07)).join(""), "#e0b64c")
        + F("M.8 -.75H7.6V0H.8Z", "#c99382") + F("M.8 -.2H7.6V0H.8Z", "#a9776a") + F("M.8 -.75H7.6V-.62H.8Z", "#dfb3a2") + L("M2.4 -.6V-.05M4.1 -.6V-.05M5.8 -.6V-.05", "#a9776a", .07)
        // Wasser aus der Brause
        + L("M-.1 -3.3Q2 -4 3.9 -1.9M-.15 -3.1Q1.7 -3.6 3.2 -2.5M-.25 -2.9Q1.1 -3.1 2.3 -1.3M-.32 -2.7Q.8 -2.8 1.8 -1.2", "#9fc6da", .07) + [0, 1, 2, 3].map(i => `<circle class="fu-auf" style="--d:1.1s;--v:${f(-i * .27)}s;--x:${f(1.9 - i % 2 * .5)}px;--h:2px;--o:1" cx="${f(1.1 - i % 2 * .3)}" cy="${f(-3.4 + i % 3 * .14)}" r=".13" fill="#86b4cc"/>`).join("") + L("M2.8 -2.8L2.6 -3.1M3.2 -3V-3.35M3.6 -2.85L3.85 -3.1", "#9fc6da", .1, `class="fu-blink" style="--d:.5s"`)); })(),
    css: `.fu-gg-arm{animation:fu-gg 5s ease-in-out infinite}@keyframes fu-gg{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1.5deg)}}
.fu-gg-ente{transform-box:fill-box;transform-origin:50% 100%;animation:fu-gg-e 5s ease-in-out infinite}@keyframes fu-gg-e{0%,50%,80%,100%{transform:rotate(0deg)}54%,62%,70%{transform:rotate(-3deg)}58%,66%,74%{transform:rotate(3deg)}}` },

  // Litfaßsäule: Ein neues Plakat wird geklebt. Gesucht wird ein Wellensittich.
  { n: "litfass", ort: "ufer", platz: "ufer-*",
    bild: (() => { const R = 2.15, X = 3.1, zk = (w, y) => `${f(X + R * Math.sin(w * BOGEN))} ${f(y + (y + 5.6) * .07 * Math.cos(w * BOGEN))}`;
      // Plakat auf dem Zylinder: w1…w2 Grad, y1…y2; form() setzt Punkte 0…1 auf das gekrümmte Blatt
      const plakat = (w1, w2, y1, y2, c, malen = () => "") => { const p = (u, v) => zk(w1 + (w2 - w1) * u, y1 + (y2 - y1) * v), viel = q => "M" + q.map(([u, v]) => p(u, v)).join("L") + "Z", kante = (v, q) => [0, .25, .5, .75, 1].map(u => p(q ? 1 - u : u, v));
        const band = (v1, v2, u1 = 0, u2 = 1) => viel([0, .25, .5, .75, 1].map(u => [u1 + (u2 - u1) * u, v1]).concat([1, .75, .5, .25, 0].map(u => [u1 + (u2 - u1) * u, v2]))), rund = (u, v, a, b, t1 = 0, t2 = 360) => viel(Array.from({ length: 13 }, (_, i) => { const t = (t1 + (t2 - t1) * i / 12) * BOGEN; return [u + Math.cos(t) * a, v + Math.sin(t) * b]; }));
        return F(band(0, 1), c) + malen({ viel, band, rund }); };
      const rand = (y1, y2, w1, w2) => `M${zk(w1, y1)}Q${zk((w1 + w2) / 2, y1)} ${zk(w2, y1)}L${zk(w2, y2)}Q${zk((w1 + w2) / 2, y2)} ${zk(w1, y2)}Z`;
      const M = { g: "#8b9c90", s: "#6e7f75", d: "#56665d", l: "#adbab0" };
      return amUfer(schatten(2.9, X) + F(`M${X - 2.15} -9H${X + 2.15}V-.9Q${X} -.5 ${X - 2.15} -.9Z`, "#e9e1d3")
        // Fastnacht
        + plakat(8, 66, -8.5, -5, "#f4ecd9", ({ viel, rund }) => F(viel([[0, 0], [.5, 0], [0, .5]]), "#5f86ad") + F(viel([[1, 1], [.5, 1], [1, .5]]), "#dcb04a") + F(viel([[.2, .72], [.14, .36], [.38, .5], [.5, .2], [.62, .5], [.86, .36], [.8, .72]]), "#c94b4b") + F(viel([[.2, .72], [.14, .36], [.38, .5], [.4, .72]]), "#5f86ad") + F(viel([[.2, .72], [.8, .72], [.8, .82], [.2, .82]]), "#dcb04a") + F(rund(.14, .34, .06, .045) + rund(.5, .18, .06, .045) + rund(.86, .34, .06, .045), "#a8842f"))
        // Weinmarkt
        + plakat(-30, 28, -4.7, -1.3, "#7d5468", ({ viel, band, rund }) => F(band(.06, .16, .14, .86), "#f0dfc0") + F(rund(.5, .42, .24, .2, 0, 180) + viel([[.26, .42], [.3, .24], [.7, .24], [.74, .42]]) + viel([[.46, .6], [.54, .6], [.54, .84], [.7, .9], [.3, .9], [.46, .84]]), "#f0e6d4") + F(rund(.5, .42, .21, .17, 0, 180), "#dcb95c"))
        // Gesucht
        + plakat(36, 68, -4.5, -2.1, PAPIER, ({ viel, band, rund }) => F(band(.08, .18, .14, .86), TINTE) + F(rund(.5, .42, .2, .13) + viel([[.36, .46], [.16, .68], [.3, .66], [.5, .52]]), "#7fa04c") + F(rund(.62, .34, .12, .07), "#dcc24e") + L("M" + [.2, .4, .6, .8].map(u => viel([[u, .78], [u, 1]]).slice(1, -1)).join("M"), "#b9b1a5", .05))
        + plakat(-74, -36, -4.4, -1.6, "#a9c0b4", ({ viel, band }) => F(viel([[.1, .6], [.35, .3], [.5, .45], [.7, .2], [.95, .6]]), "#6f9182") + F(band(.7, .78, .14, .86) + band(.84, .89, .14, .6), "#4f6a5e"))
        // das frische Plakat: Boniblatt, eine Ecke steht noch ab
        + plakat(-66, 0, -8.5, -4.9, PAPIER, ({ viel, band, rund }) => F(band(.06, .17, .1, .9), "#26231f") + F(rund(.5, .56, .34, .27, 180, 360), ROT) + F(viel([[.26, .56], [.26, .44], [.33, .34], [.4, .44], [.4, .48], [.44, .48], [.44, .34], [.53, .22], [.62, .34], [.62, .48], [.78, .48], [.78, .56]]), "#26231f") + F(band(.64, .67, .1, .46) + band(.71, .74, .1, .46) + band(.78, .81, .1, .46) + band(.64, .67, .54, .9) + band(.71, .74, .54, .9), "#b5aea4"))
        + dreh("fu-lit-ecke", X - .05, -5.9, F("M3.05 -5.9Q2.9 -5.3 2.3 -4.86Q2.7 -5.5 3.05 -5.9Z", "#cfc8bd"))
        // Rundung: Schatten links, schmaler Rand rechts
        + F(rand(-9, -.9, -90, -46), "#4a4258", `opacity=".16"`) + F(rand(-9, -.9, -90, -66), "#4a4258", `opacity=".14"`) + F(rand(-9, -.9, 72, 90), "#4a4258", `opacity=".1"`)
        // Sockel, Gesims, Haube mit Knauf
        + F(`M${X - 2.4} -1Q${X} -.6 ${X + 2.4} -1V-.1Q${X} .2 ${X - 2.4} -.1Z`, M.g) + F(`M${X - 2.4} -1Q${X - 1.9} -.86 ${X - 1.2} -.8V.02Q${X - 2} 0 ${X - 2.4} -.1Z`, M.s) + F(`M${X - 2.4} -1Q${X} -.6 ${X + 2.4} -1V-.82Q${X} -.42 ${X - 2.4} -.82Z`, M.l)
        + F(`M${X - 2.2} -9.5C${X - 1.9} -10.4 ${X - .8} -10.9 ${X} -10.95C${X + .8} -10.9 ${X + 1.9} -10.4 ${X + 2.2} -9.5Z`, M.g) + F(`M${X - 2.2} -9.5C${X - 1.9} -10.4 ${X - .8} -10.9 ${X} -10.95C${X - .6} -10.7 ${X - 1} -10.2 ${X - 1.1} -9.5Z`, M.s) + F(`M${X + .5} -9.5C${X + .5} -10.1 ${X + .3} -10.7 ${X} -10.95C${X + .8} -10.9 ${X + 1.9} -10.4 ${X + 2.2} -9.5Z`, M.l)
        + F(`M${X - 2.55} -9.55Q${X} -9.85 ${X + 2.55} -9.55V-9.1Q${X} -9.4 ${X - 2.55} -9.1Z`, M.g) + F(`M${X - 2.55} -9.55Q${X - 2} -9.64 ${X - 1.3} -9.68V-9.22Q${X - 2} -9.18 ${X - 2.55} -9.1Z`, M.s) + F(`M${X - 2.35} -9.13Q${X} -9.4 ${X + 2.35} -9.13L${X + 2.15} -8.84Q${X} -9.1 ${X - 2.15} -8.84Z`, M.d) + F(kreis(X, -11.1, .24), M.s)
        + am(X + .02, -11.3, .95, `<g class="fu-lit-sittich">` + vogel({ s: -1, farbe: "#a9b85a", bauch: "#8fb257", schnabel: "#d8a24a", fluegel: "#7f9a4c" }) + F("M.66 -.6L1.9 .2L1.8 .36L.5 -.34Z", "#5f8f8a") + F("M-.2 -1.1Q-.34 -1.32 -.52 -1.29Q-.74 -1.24 -.77 -1Q-.7 -.84 -.56 -.84Q-.4 -.94 -.2 -1.1Z", "#e3cf62") + F(kreis(-.56, -1.06, .06), TINTE) + `</g>`)
        // Kleber mit Bürste, Eimer
        + am(-2.15, 0, 1.3, figur({ mantel: "#c9b79a", hose: "#5a6a7a", kopf: "kappe", hut: "#5f86ad", haar: "#8a8076", bart: true, schuh: "#4a3a30", armV: [1.5, -4.15], armH: [.9, -2.9], klV: "fu-lit-arm", vorn: F("M-.6 -2.9Q0 -2.8 .62 -2.9L.72 -1.9Q0 -1.8 -.72 -1.9ZM-.26 -3.5H.34V-2.8H-.26Z", "#6b7b8b") + L("M-.2 -3.5L-.36 -3.95M.28 -3.5L.3 -3.98", "#6b7b8b", .13),
            inHandH: neig(38, .95, -2.9, F("M.74 -3.55H1.14V-1.6H.74Z", PAPIER) + F("M.74 -3.55H.87V-1.6H.74Z", "#d8d2c8") + F(kreis(.94, -3.55, .2, .09), "#cfc8bd")),
            inHand: L("M1.3 -3.85L2.3 -4.95", "#a9784c", .14) + neig(42, 2.3, -4.95, F("M1.9 -5.15H2.72V-4.92H1.9Z", "#8a5f38") + F("M1.94 -5.62H2.68V-5.15H1.94Z", "#e6d8b8") + F("M1.94 -5.62H2.14V-5.15H1.94Z", "#c9b88f")) }))
        + am(.6, 0, 1, schatten(.9, -5.9) + L("M-6.6 -1.5Q-5.9 -2.7 -5.2 -1.5", "#6f7a82", .1) + F("M-6.7 -1.5H-5.1L-5.3 0H-6.5Z", "#a3afb5") + F("M-6.7 -1.5H-6.2L-6.2 0H-6.5Z", "#7f8c94") + F(kreis(-5.9, -1.5, .8, .17), "#6f7a82") + F(kreis(-5.9, -1.47, .66, .11), "#f1ebdc") + F("M-5.5 -1.48Q-5.3 -1.4 -5.34 -.9Q-5.44 -.7 -5.5 -.95Z", "#f1ebdc"))); })(),
    css: `.fu-lit-arm{animation:fu-lit 5s ease-in-out infinite}@keyframes fu-lit{0%,50%,100%{transform:rotate(0deg)}8%{transform:rotate(-7deg)}17%{transform:rotate(6deg)}26%{transform:rotate(-7deg)}35%{transform:rotate(6deg)}}
.fu-lit-ecke{animation:fu-lit-e 2.6s ease-in-out infinite alternate}@keyframes fu-lit-e{from{transform:rotate(0deg)}to{transform:rotate(-12deg)}}
.fu-lit-sittich{animation:fu-lit-s 5s linear infinite}@keyframes fu-lit-s{0%,62%,78%,100%{transform:translate(0,0)}66%,74%{transform:translate(0,-.35px)}70%{transform:translate(0,0)}}` },
];
