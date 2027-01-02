// Fundstücke auf dem Rhein, Teil 2 (für den Jahreskalender 2027): 25 weitere Boote, Schwimmer und Tiere.
// Bauweise wie in wasser.mjs: Wasserlinie bei y = 0, um x = 0 gezeichnet (Platz "wasser-*") oder quer über den Fluss ("wasser-weg").
import { f, am, dreh, fahrt, hinher, figur, TINTE, HAUT, kreis, rechteck, L, F, E } from "./hilfen.mjs";
import { pendel, aufWasser, spiegel, schaukel, treib, ueberWasser, ring, kiel, tropfen } from "./teile.mjs";

const wipp = (innen, d = 1.2, h = -.3, v = 0) => `<g class="fu-wipp" style="--d:${d}s;--h:${h}px;--v:${v}s">${innen}</g>`;

const kopf = (x, y, haut = HAUT[0], haar = "#6b4a2e", r = .6) => `<circle cx="${f(x - .08)}" cy="${f(y - .1)}" r="${f(r * 1.08)}" fill="${haar}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${haut}"/><circle cx="${f(x + r * .5)}" cy="${f(y - .04)}" r=".08" fill="${TINTE}"/>`;

const sitzer = (x, y, farbe, haut, haar) => F(`M${f(x - .6)} ${y}V${f(y - 1.5)}Q${f(x - .6)} ${f(y - 2)} ${f(x - .1)} ${f(y - 2)}H${f(x + .2)}Q${f(x + .6)} ${f(y - 2)} ${f(x + .6)} ${f(y - 1.5)}V${y}Z`, farbe) + kopf(x + .08, y - 2.6, haut, haar);

const vogelkopf = (x, y, farbe, schnabel = "#e8a23c", s = 1) => `<circle cx="${x}" cy="${y}" r=".36" fill="${farbe}"/><circle cx="${f(x + s * .12)}" cy="${f(y - .06)}" r=".05" fill="#fdfcf9"/>` + F(`M${f(x + s * .3)} ${f(y - .08)}L${f(x + s * .95)} ${y}L${f(x + s * .3)} ${f(y + .1)}Z`, schnabel);

const bugwelle = (x, d = .5) => `<path class="fu-blink" style="--d:${d}s" fill="none" stroke="#fff" stroke-width=".24" stroke-linecap="round" d="M${x} .15q.95 -.22 1.6 .5"/>`;

const GISCHT = `.fu-gischt{transform-box:fill-box;transform-origin:100% 100%;animation:fu-gischt .22s ease-in-out infinite alternate}@keyframes fu-gischt{from{scale:.86 .8}to{scale:1.08 1.1}}`;

// Ruderschlag wie beim Achter: durchziehen (Blatt im Wasser), ausheben, vorholen
const SCHLAG = (kl, d) => `.${kl}{animation:${kl} ${d}s linear infinite}@keyframes ${kl}{0%,100%{rotate:-10deg;scale:1 1;animation-timing-function:ease-in-out}40%{rotate:38deg;scale:1 1}48%{rotate:40deg;scale:1 .55;animation-timing-function:ease-in-out}93%{rotate:-12deg;scale:1 .55}}`;

// Angler im Ruderboot: Die Schnur mit dem Schwimmer hängt an der Rutenspitze. Dreht sich die Rute (um die Hand bei -.3/-2.4),
// wandert die Spitze – die Schnur bekommt dieselbe Verschiebung zu denselben Zeitpunkten.
const RUTE = (() => { const weg = w => { const s = Math.sin(w * Math.PI / 180), c = Math.cos(w * Math.PI / 180); return `${f(3.9 * (c - 1) + 2.4 * s)}px ${f(3.9 * s - 2.4 * (c - 1))}px`; };
  const SCHRITTE = [[0, 0], [58, 0], [61, 3], [63, 3], [66, -24], [75, -22], [83, 0], [100, 0]];
  return [SCHRITTE.map(([p, w]) => `${p}%{rotate:${w}deg}`).join(""), SCHRITTE.map(([p, w]) => `${p}%{translate:${weg(w)}}`).join("")]; })();

// Die Fliege überm Seerosenblatt: zieht ihre Schleifen, landet im falschen Moment an der falschen Stelle (71 %) – die Zunge holt sie
const FLIEGE = (() => { const M = [.55, -.62], C = [1.9, -1.95]; let k = "";
  const ort = i => { const w = i / 22 * 6 * Math.PI; return [2.3 + .9 * Math.sin(w), -2.5 + .5 * Math.sin(2 * w + .6)]; };
  for (let i = 0; i <= 22; i++) { const [x, y] = ort(i); k += `${f(i * 3)}%{translate:${f(x)}px ${f(y)}px;opacity:1}`; }
  return k + `70%,72%{translate:${C[0]}px ${C[1]}px;opacity:1}75%{translate:${M[0]}px ${M[1]}px;opacity:1}75.5%,84%{translate:3.8px -3.6px;opacity:0}89%{opacity:1}100%{translate:${f(ort(0)[0])}px ${f(ort(0)[1])}px;opacity:1}`; })();

const auto = (x, c) => F(`M${x} -1.2V-1.8Q${x} -2.4 ${f(x + .8)} -2.4H${f(x + 1.8)}Q${f(x + 2.6)} -2.4 ${f(x + 2.6)} -1.8V-1.2Z`, c) + F(rechteck(x + .4, -2.15, 1.8, .5), "#bfe0ee") + L(`M${f(x + 1.3)} -2.15v.5`, c, .1) + F(kreis(x + .6, -1.25, .26) + kreis(x + 2, -1.25, .26), "#3d3934");

// Delfin, schaut nach rechts, Mitte bei 0/0
const DELFIN = F("M-2.2 .1L-3.3 -.6L-2.95 .1L-3.3 .75Z", "#6a7f94") + F("M-2.3 .1Q-1.2 -1.25 .9 -1Q2 -.85 2.7 -.25L3.4 -.2L2.75 .12Q1.4 .7 -.4 .5Q-1.6 .4 -2.3 .1Z", "#7f93a8")
  + F("M-1.8 .2Q.4 .1 2.7 0Q1.4 .7 -.4 .5Q-1.2 .44 -1.8 .2Z", "#c3cfda") + F("M-.3 -1.05Q.1 -2 .9 -1.9Q.55 -1.4 .7 -1Z", "#6a7f94") + F("M.6 .2L.2 .95L1.1 .42Z", "#6a7f94") + `<circle cx="2.1" cy="-.4" r=".1" fill="${TINTE}"/>`;

const EISSCHOLLE = F("M-3.4 -.3L-2.4 -.85H2.2L3.4 -.4L2.6 .3H-2.6Z", "#f4f8fb", `stroke="#b9c7d2" stroke-width=".08" stroke-linejoin="round"`) + F("M-3.4 -.3L-2.6 .3H2.6L3.4 -.4L2.4 0H-2.4Z", "#c9dce8");

export default [
  // Tretboot mit zwei Leuten: hinten dreht sich das Schaufelrad
  { n: "tretboot", ort: "wasser", platz: "wasser-*", zeit: "fs", wetter: "sb",
    bild: hinher(spiegel(3.4) + tropfen(3, i => `--d:1.1s;--v:${f(-i * .37)}s;--x:-1.2px;--h:-.9px;--o:.9`, -3.9, -.1, .18) + L("M-4.1 .25h-1.5M-4.3 .7h-2.1", "#fff", .2, `opacity=".7"`)
      + schaukel(F(rechteck(-2.7, -1.9, 4.4, 1), "#fdfcf9") + L("M-2.7 -1.9h4.4", "#d9d3ca", .1)
        + wipp(sitzer(-1.3, -1.2, "#e9506b", HAUT[0], "#8a5a34"), .55, -.07) + wipp(sitzer(.3, -1.2, "#6fb0e6", HAUT[3], "#262321"), .55, -.07, -.55)
        + F("M-3.5 -.95H3.3Q3.9 -.95 4 -.6L3 .2H-2.9Z", "#f4c542") + F("M-3.45 -.95H3.3Q3.9 -.95 4 -.6H-3.3Z", "#e0b032") + L("M2 -1V-1.5H3.2V-1", "#b9b1a3", .1)
        + F("M-3.95 -.1V-.6Q-3.95 -1.25 -3.3 -1.25Q-2.65 -1.25 -2.65 -.6V-.1Z", "#e0b032") + dreh("fu-dreh", -3.3, -.55, L("M-3.3 -1V-.1M-3.75 -.55h.9", "#fdfcf9", .12), "--d:1.1s"), 3.2), { von: -5, bis: 5, d: 64, y: 9 }) },
  // Schlauchboot mit Außenborder: Bug hoch, hinten spritzt es
  { n: "schlauchboot", ort: "wasser", platz: "wasser-weg",
    bild: fahrt(spiegel(4, .8) + kiel(-4.2, 7, .25) + tropfen(3, i => `--d:.7s;--v:${f(-i * .23)}s;--x:-1.8px;--h:-1px;--o:.9`, -4.2, -.05, .18) + bugwelle(3.9, .45)
      + `<g class="fu-wipp" style="--d:.34s;--h:-.1px"><g transform="rotate(-4)">` + F(rechteck(-4.15, -1.5, .55, 1.4), "#3d3934") + F(rechteck(-4.2, -1.75, .7, .32), "#5f564c") + L("M-3.6 -1.4L-2.6 -1.75", "#3d3934", .14)
        + sitzer(-1.9, -.8, "#3f7a52", HAUT[1], "#262321") + sitzer(.5, -.8, "#f4c542", HAUT[0], "#c98a3a")
        + F("M-3 -.95Q-3.6 -.95 -3.6 -.35Q-3.6 .2 -3 .2H2.4Q3.8 .2 4.1 -.7Q3.2 -.95 2.4 -.95Z", "#f19a4a") + F("M-3 -.95H2.4Q3.2 -.95 4.1 -.7Q3 -.52 2.4 -.52H-3Q-3.4 -.52 -3.6 -.35Q-3.6 -.95 -3 -.95Z", "#d9802e")
        + L("M-2.6 -.74H2.4", "#f7b877", .08) + F(kreis(-2.4, -.25, .1) + kreis(-.8, -.25, .1) + kreis(.8, -.25, .1) + kreis(2.4, -.25, .1), "#fdfcf9") + `</g></g>`, { von: 510, bis: 770, d: 22, v: -5, y: 8 }) },
  // Ruderboot mit Angler: Der Schwimmer zuckt, die Rute fährt hoch – ein kleiner Fisch hängt dran
  { n: "ruderboot", ort: "wasser", platz: "wasser-*", wetter: "sbr",
    bild: aufWasser(treib(spiegel(3.6) + `<ellipse class="fu-rb-ring" cx="3.6" cy=".1" rx=".9" ry=".24" fill="none" stroke="#fff" stroke-width=".13"/>`
      + schaukel(sitzer(-.8, -.9, "#5f7a5a", HAUT[0], "#c9c2b8") + F("M-1.55 -3.62H.2L0 -3.3H-1.35Z", "#8a7d6e") + F("M-1.2 -3.6V-3.95Q-.7 -4.3 -.2 -3.95V-3.6Z", "#8a7d6e") + L("M-.6 -2.25L-.25 -2.42", HAUT[0], .28)
        + F("M-3.7 -1.05H3.7Q3.3 .2 2.2 .2H-2.2Q-3.3 .2 -3.7 -1.05Z", "#8a5f38") + F("M-3.7 -1.05H3.7L3.58 -.72H-3.58Z", "#6b4a2e") + L("M-3 -.3H3", "#7a5230", .08)
        + L("M1.4 -.95L2.6 .8", "#9a6e44", .16) + F("M2.42 .52l.4 .7l.32 -.18l-.4 -.66Z", "#9a6e44"), 3.6, 0, 1.2)
      + dreh("fu-rb-rute", -.3, -2.4, L("M-.3 -2.4L3.6 -4.8", "#6b4a2e", .12))
      + `<g class="fu-rb-schnur">` + L("M3.6 -4.8V-.1", "#eef3f5", .05) + `<g class="fu-rb-fisch">` + F("M3.6 .3Q3.92 .75 3.6 1.2Q3.28 .75 3.6 .3ZM3.6 1.15l-.26 .36h.52Z", "#9fb6c6") + `</g>`
        + `<g class="fu-wipp" style="--d:1.1s;--h:.14px">` + F(kreis(3.6, .02, .2), "#d6243a") + F("M3.4 .02a.2 .2 0 0 1 .4 0Z", "#fdfcf9") + `</g></g>`, 3, 30), 9),
    css: `.fu-rb-rute{animation:fu-rb-rute 9s ease-in-out infinite}@keyframes fu-rb-rute{${RUTE[0]}}
.fu-rb-schnur{animation:fu-rb-schnur 9s ease-in-out infinite}@keyframes fu-rb-schnur{${RUTE[1]}}
.fu-rb-fisch{animation:fu-rb-fisch 9s steps(1,end) infinite}@keyframes fu-rb-fisch{0%,80%{opacity:0}64%{opacity:1}}
.fu-rb-ring{transform-box:fill-box;transform-origin:50% 50%;animation:fu-rb-ring 9s ease-out infinite}@keyframes fu-rb-ring{0%,60%{scale:.3;opacity:0}61%{scale:.3;opacity:.9}72%{scale:1.2;opacity:0}82%{scale:.3;opacity:0}83%{scale:.3;opacity:.9}95%,100%{scale:1.3;opacity:0}}` },
  // Rheinfähre mit Autos
  { n: "faehre", ort: "wasser", platz: "wasser-weg", stufe: 2,
    bild: fahrt(spiegel(7.4, .9) + kiel(-7.4, 6, .3) + bugwelle(7, .7)
      + schaukel(F("M-7 -1.2L-8.1 -2L-7.9 -2.2L-6.6 -1.4ZM7 -1.2L8.1 -2L7.9 -2.2L6.6 -1.4Z", "#b9b1a3")
        + L("M-6.4 -1.2V-1.95H-1.6M1.6 -1.95H6.4V-1.2M-5.6 -1.95V-1.2M5.6 -1.95V-1.2", "#8f9aa1", .07)
        + auto(-5.1, "#d6243a") + auto(2.5, "#f4c542")
        + F("M-7 -1.2H7L6.2 .3H-6.2Z", "#fdfcf9") + F("M-7 -1.2H7L6.8 -.8H-6.8Z", "#2f5fb5") + L("M-6.3 -.25H6.3", "#d9d3ca", .08)
        + F(rechteck(-1.2, -3.6, 2.4, 2.4), "#e9e4da") + F(rechteck(-.95, -3.3, 1.9, .7), "#6f93b0") + L("M0 -3.3v.7", "#e9e4da", .1) + F(rechteck(-1.5, -3.9, 3, .3), "#2f5fb5") + F(rechteck(-.4, -2.2, .7, 1), "#c9c2b8")
        + L("M.6 -3.9V-5", "#857d70", .1) + pendel(.6, -4.7, F("M.6 -5H1.7L1.4 -4.7L1.7 -4.4H.6Z", "#c8102e"), 6, .6)
        + L("M-.7 -3.9v-.3", "#857d70", .09) + `<path class="fu-fa-radar" fill="none" stroke="#857d70" stroke-width=".14" stroke-linecap="round" d="M-1.25 -4.25h1.1"/>`, 5, 0, .8, .1), { von: 500, bis: 780, d: 54, v: -14, y: 6 }),
    css: `.fu-fa-radar{transform-box:fill-box;transform-origin:50% 50%;animation:fu-fa-radar 1.3s ease-in-out infinite alternate}@keyframes fu-fa-radar{from{scale:1 1}to{scale:-1 1}}` },
  // Zwei im Kajak: Die Doppelpaddel tauchen im gleichen Takt ein
  { n: "kajak", ort: "wasser", platz: "wasser-weg", zeit: "fsh",
    bild: fahrt(spiegel(4.8, .8) + kiel(-4.7, 5, .2, 2)
      + schaukel([-1.2, 1].map((x, i) => wipp(sitzer(x, -.5, i ? "#6fb0e6" : "#f4c542", HAUT[i * 2], i ? "#262321" : "#8a5a34"), .7, -.06)).join("")
        + F("M-4.7 -.45Q0 -1.15 4.7 -.45Q0 .5 -4.7 -.45Z", "#e9506b") + L("M-4.2 -.5Q0 -1 4.2 -.5", "#f48aa0", .08) + E(-1.2, -.74, .78, .16, "#c43a56") + E(1, -.74, .78, .16, "#c43a56")
        + [-1.2, 1].map(x => `<g class="fu-pendel" style="transform-box:view-box;transform-origin:${f(x + .2)}px -1.7px;--w:26deg;--d:.75s">` + L(`M${f(x - 1.5)} -.4L${f(x + 1.9)} -3`, "#3d3934", .1)
          + E(x - 1.62, -.3, .42, .2, "#fdfcf9", `transform="rotate(-37 ${f(x - 1.62)} -.3)"`) + E(x + 2.02, -3.1, .42, .2, "#fdfcf9", `transform="rotate(-37 ${f(x + 2.02)} -3.1)"`) + `</g>`).join(""), 2.2, 0, 1, .1),
      { von: 510, bis: 770, d: 34, v: -8, y: 10 }) },
  // Jetski mit Gischt
  { n: "jetski", ort: "wasser", platz: "wasser-weg", zeit: "s", stufe: 2, wetter: "sb",
    bild: fahrt(kiel(-2.8, 8, .3) + F("M-2.3 .15Q-4.4 -2.1 -6.6 -.6Q-4.8 -.5 -3.3 .45Z", "#fff", `class="fu-gischt" opacity=".85"`) + tropfen(4, i => `--d:.7s;--v:${f(-i * .18)}s;--x:-2.4px;--h:${f(-1.3 - i * .3)}px;--o:.9`, -3.2, -.3, .2)
      + `<g class="fu-js-huepf">` + am(-.6, .6, 1, figur({ sitzen: true, mantel: "#f19a4a", hose: "#2f3542", kopf: "helm", hut: "#fdfcf9", armV: [1.6, -2.75], armH: [1.5, -2.65], schatten: false }))
        + F("M-2.5 -.95H.5Q1.6 -.95 3 -.25Q2.3 .3 1.4 .3H-2Q-2.7 .3 -2.5 -.95Z", "#fdfcf9", `stroke="#8f9aa1" stroke-width=".08" stroke-linejoin="round"`) + F("M-2.5 -.95H.5Q1.2 -.95 1.9 -.6H-2.56Z", "#2f8f7a")
        + F("M-2.3 -1.2H-.3Q0 -1.2 .1 -.95H-2.4Z", "#3d3934") + L("M.5 -.95L1 -2.1", "#3d3934", .16) + L("M.75 -2.12h.5", "#3d3934", .16) + L("M-1.9 -.15H1.9", "#2f8f7a", .1) + `</g>`,
      { von: 500, bis: 780, d: 12, v: -3, y: 12 }),
    css: `.fu-js-huepf{transform-box:view-box;transform-origin:-2px 0px;animation:fu-js-huepf .5s ease-in-out infinite alternate}@keyframes fu-js-huepf{from{rotate:-2deg;translate:0 0}to{rotate:-8deg;translate:0 -.25px}}${GISCHT}` },
  // Hausboot mit Dachterrasse
  { n: "hausboot", ort: "wasser", platz: "wasser-*", stufe: 2,
    bild: aufWasser(treib(spiegel(4.8) + schaukel(F("M-5 -.9H5L4.4 .3H-4.4Z", "#5f564c") + L("M-4.7 -.42H4.7", "#7a7066", .08)
        + F(rechteck(-4, -3.8, 7.4, 2.9), "#e9d9b8") + L("M-4 -2.85h7.4M-4 -1.85h7.4", "#dccaa4", .06) + F("M-4.4 -4.2H3.8V-3.8H-4.4Z", "#8a5f38")
        + F("M-3.2 -3.2h1.3v1.2h-1.3ZM-1.2 -3.2H.1v1.2h-1.3Z", "#bfe0ee") + L("M-2.55 -3.2v1.2M-.55 -3.2v1.2", "#fdfcf9", .08) + F("M-3.3 -2h1.5v.16h-1.5ZM-1.3 -2H.2v.16h-1.5Z", "#fdfcf9")
        + F("M-3.2 -3.2h.42v.85q-.32 -.1 -.42 -.5ZM-1.2 -3.2h.42v.85q-.32 -.1 -.42 -.5Z", "#e9506b") + F("M1.2 -3.3h1.3v2.4H1.2Z", "#3f7a52") + F(kreis(2.3, -2.1, .09), "#f4c542")
        + F(kreis(.6, -2.5, .36), "#f19a4a") + F(kreis(.6, -2.5, .17), "#e9d9b8")
        + L("M-4.2 -4.2V-5H3.6V-4.2M-1.9 -5v.8M1.9 -5v.8", "#857d70", .08)
        + F("M-3.6 -4.2h1.2l-.2 -.7h-.8Z", "#a8672a") + pendel(-3, -4.9, F(kreis(-3, -5.4, .55), "#5f8f4a") + F(kreis(-3.3, -5.6, .14) + kreis(-2.7, -5.3, .14), "#e9506b"), 3, 2)
        + L("M-1.5 -4.2V-5.55H-.2M-.3 -5.55V-4.2", "#8a5f38", .12) + am(-1, -4.2, .8, figur({ sitzen: true, mantel: "#e9506b", hose: "#4b5261", kopf: "hut", hut: "#f4c542", schatten: false }))
        + L("M.7 -4.2V-7.6", "#857d70", .08) + pendel(.7, -7.5, F("M-1.3 -7.4Q.7 -8.8 2.7 -7.4Z", "#f6efe1") + F("M-.3 -7.4Q.2 -8.4 .7 -8.5Q1.2 -8.4 1.7 -7.4Z", "#e9506b"), 1.5, 2.6)
        + F(rechteck(2.75, -6.2, .5, 2), "#857d70") + F(rechteck(2.65, -6.4, .7, .22), "#5f564c")
        + [0, 1, 2].map(i => `<circle class="fu-auf" style="--d:3.6s;--v:${f(-i * 1.2)}s;--x:${f(.8 + i * .3)}px;--h:-2.4px;--o:.6" cx="3" cy="-6.7" r="${f(.28 + i * .08)}" fill="#d9d3ca"/>`).join(""), 4.4, 0, 1, .12), 3, 40), 9) },
  // Baggerschiff: Der Greifer taucht ein, hebt Kies, schwenkt zum Haufen und kippt ab
  { n: "baggerschiff", ort: "wasser", platz: "wasser-*", stufe: 2,
    bild: aufWasser(spiegel(5.6) + `<ellipse class="fu-bg-ring" cx="6.7" cy="0" rx="1.3" ry=".32" fill="none" stroke="#fff" stroke-width=".14"/>`
      + `<g class="fu-bg-tropf">` + [6.3, 6.7, 7.1].map((x, i) => `<circle class="fu-auf" style="--d:.7s;--v:${f(-i * .23)}s;--x:0px;--h:1.4px;--o:.9" cx="${x}" cy="-1.6" r=".13" fill="#fff"/>`).join("") + `</g>`
      + `<clipPath id="fu-cp-bagger"><path d="M-30 -40H30V0H5.8V.6H-5.8V0H-30Z"/></clipPath><g clip-path="url(#fu-cp-bagger)">`
      + schaukel(F("M-5.6 -1H5.6L5.1 .3H-5.1Z", "#3d3934") + F("M-5.6 -1H5.6L5.5 -.7H-5.5Z", "#f4c542") + F("M-4.4 -1Q-2.5 -2.7 -.7 -1Z", "#a8926a") + L("M-3.4 -1.5q.5 -.5 1 -.1M-2.3 -1.3q.4 -.3 .8 0", "#8f7a55", .08)
        + `<g class="fu-bg-kipp">` + [-2.7, -2.4, -2.1].map((x, i) => `<circle class="fu-auf" style="--d:.5s;--v:${f(-i * .16)}s;--x:0px;--h:.7px;--o:1" cx="${x}" cy="-2.3" r=".14" fill="#a8926a"/>`).join("") + `</g>`
        + F(rechteck(-.5, -1.5, 2.3, .5), "#5f564c") + F(rechteck(-.3, -3.1, 2, 1.6), "#f19a4a") + F(rechteck(.6, -2.85, .9, .8), "#bfe0ee") + F(rechteck(-.5, -3.3, 2.4, .22), "#d9802e")
        + dreh("fu-bg-schwenk", 1.2, 0, dreh("fu-bg-arm", 1.2, -2.5, L("M1.2 -2.5L3.8 -5.7", "#f19a4a", .36) + L("M1.9 -2.6L2.9 -4.5", "#857d70", .14)
          + dreh("fu-bg-stiel", 3.8, -5.7, L("M3.8 -5.7L5.7 -3.1", "#f19a4a", .28) + `<g class="fu-bg-last">` + F("M5.3 -3.2Q5.8 -3.8 6.35 -3.35Z", "#a8926a") + `</g>` + F("M5.2 -3.15L6.4 -3.35L6.25 -2.1L5.4 -2.2Z", "#5f564c"))
          + F(kreis(3.8, -5.7, .2), "#5f564c")) + F(kreis(1.2, -2.5, .26), "#5f564c")), 5, 0, .7, .08) + `</g>`, 9.5),
    css: `.fu-bg-arm{animation:fu-bg-arm 12s ease-in-out infinite}@keyframes fu-bg-arm{0%,6%,31%,100%{rotate:0deg}16%,21%{rotate:57deg}}
.fu-bg-stiel{animation:fu-bg-stiel 12s ease-in-out infinite}@keyframes fu-bg-stiel{0%,6%,31%,48%,60%,100%{rotate:0deg}16%,21%{rotate:-45deg}52%,56%{rotate:16deg}}
.fu-bg-schwenk{animation:fu-bg-schwenk 12s ease-in-out infinite}@keyframes fu-bg-schwenk{0%,34%,72%,100%{scale:1 1}46%,60%{scale:-.8 1}}
.fu-bg-last{animation:fu-bg-last 12s steps(1,end) infinite}@keyframes fu-bg-last{0%,52%{opacity:0}20%{opacity:1}}
.fu-bg-tropf{animation:fu-bg-tropf 12s steps(1,end) infinite}@keyframes fu-bg-tropf{0%,32%{opacity:0}22%{opacity:1}}
.fu-bg-kipp{animation:fu-bg-kipp 12s steps(1,end) infinite}@keyframes fu-bg-kipp{0%,58%{opacity:0}51%{opacity:1}}
.fu-bg-ring{transform-box:fill-box;transform-origin:50% 50%;animation:fu-bg-ring 12s ease-out infinite}@keyframes fu-bg-ring{0%,13%{scale:.3;opacity:0}15%{scale:.4;opacity:.9}26%{scale:1.1;opacity:.5}34%,100%{scale:1.4;opacity:0}}` },
  // Flusskreuzfahrtschiff mit Sonnendeck
  { n: "kreuzfahrtschiff", ort: "wasser", platz: "wasser-weg", zeit: "fsh", stufe: 2,
    bild: fahrt(spiegel(9.4, .9) + kiel(-9.3, 7, .3) + bugwelle(9.2, .8)
      + schaukel(F("M-9 -1H9.2L8 .3H-8.4Z", "#fdfcf9") + F("M-9 -1H9.2L8.95 -.7H-8.9Z", "#2f3f6b") + L("M-8.3 -.15H8.1", "#c8102e", .08)
        + F(rechteck(-7.6, -2.3, 14.6, 1.3), "#fdfcf9") + F(Array.from({ length: 11 }, (_, i) => rechteck(-7.2 + i * 1.3, -2.1, .9, .7)).join(""), "#7fa3bf") + L("M-7.6 -1.2H7", "#e3ded4", .06)
        + F(rechteck(-6, -3.2, 10, .9), "#e9e4da") + F(Array.from({ length: 7 }, (_, i) => rechteck(-5.6 + i * 1.35, -3, .9, .5)).join(""), "#7fa3bf") + F("M4.6 -3.2H6.6L7 -2.3H4.6Z", "#bfe0ee")
        + L("M-6 -3.2V-3.62H1.4M-4 -3.62v.42M-2 -3.62v.42M0 -3.62v.42", "#8f9aa1", .06)
        + [[-5, "#e9506b"], [-3, "#f4c542"], [-1, "#6fb0e6"]].map(([x, c]) => L(`M${x} -3.2V-4.05`, "#857d70", .07) + F(`M${f(x - .62)} -4Q${x} -4.55 ${f(x + .62)} -4Z`, c)).join("")
        + F("M2 -3.2L2.2 -4.4H3.1L3.3 -3.2Z", "#2f3f6b") + F("M2.13 -4H3.17L3.2 -3.8H2.1Z", "#c8102e")
        + L("M-7.3 -2.3V-3.7", "#857d70", .1) + pendel(-7.3, -3.5, F("M-7.3 -3.7H-8.5L-8.2 -3.4L-8.5 -3.1H-7.3Z", "#c8102e"), 6, .7), 6, 0, .5, .08), { von: 490, bis: 790, d: 70, v: -20, y: 5 }) },
  // Taucher: Die Flossen strampeln kurz über dem Wasser, dann steigen nur noch Luftblasen auf
  { n: "taucher", ort: "wasser", platz: "wasser-*", zeit: "fs", stufe: 2,
    bild: aufWasser(ring(0, 2.4) + ueberWasser("taucher", `<g class="fu-tau">` + pendel(-.55, 0, L("M-.55 1.4V-1", "#3d3934", .5) + F("M-.95 -.8L-1.5 -3Q-1 -3.5 -.35 -3.3L-.2 -.8Z", "#f4c542") + L("M-1.1 -2.4L-.5 -2.2M-1.2 -2.9L-.5 -2.7", "#d9a82a", .08), 9, .45)
          + pendel(.55, 0, L("M.55 1.4V-1", "#3d3934", .5) + F("M.2 -.8L.35 -3.3Q1 -3.5 1.5 -3L.95 -.8Z", "#f4c542") + L("M.5 -2.2L1.1 -2.4M.5 -2.7L1.2 -2.9", "#d9a82a", .08), 9, .45, -.45) + `</g>`)
      + [0, 1, 2, 3].map(i => `<circle class="fu-auf" style="--d:2.4s;--v:${f(-i * .6)}s;--x:${f(.3 - i * .15)}px;--h:-1.5px;--o:.9" cx="${f(2.6 + i * .35)}" cy=".3" r="${f(.14 + i * .05)}" fill="none" stroke="#fff" stroke-width=".08"/>`).join("")
      + `<g class="fu-wipp" style="--d:1.3s;--h:.14px">` + E(5.2, -.05, .5, .2, "#f19a4a") + F(rechteck(5.14, -1.6, .12, 1.5), "#857d70") + pendel(5.2, -1.6, F("M5.26 -1.6H6.4V-.9H5.26Z", "#d6243a") + L("M5.3 -1.56L6.36 -.94", "#fdfcf9", .16), 4, .8) + `</g>`, 9),
    css: `.fu-tau{animation:fu-tau 8s ease-in-out infinite}@keyframes fu-tau{0%,18%,100%{translate:0 4.4px}30%,66%{translate:0 0}82%{translate:0 4.4px}}` },
  // Rheinschwimmerin mit Boje: krault gleichmäßig, die Füße schlagen
  { n: "rheinschwimmer", ort: "wasser", platz: "wasser-weg", zeit: "s", wetter: "sb",
    bild: fahrt(L("M1.7 .3h1.3M-4.6 .45h-1.2", "#fff", .16, `opacity=".8"`) + `<g class="fu-wipp" style="--d:1.4s;--h:.1px">` + E(-3.8, -.12, .72, .46, "#f19a4a") + L("M-4.2 -.32Q-3.8 -.5 -3.4 -.32", "#f7b877", .1) + `</g>` + L("M-.9 .05L-3.1 .05", "#f19a4a", .06)
      + tropfen(3, i => `--d:.6s;--v:${f(-i * .2)}s;--x:${f(-.5 - i * .3)}px;--h:-.8px;--o:.9`, -2, -.05, .14)
      + E(-.75, .02, .95, .22, "#2f5fb5") + `<g class="fu-kraul">` + L("M-.4 0Q.4 -1.6 1.4 -.1", HAUT[0], .3) + `</g><g class="fu-kraul" style="animation-delay:-.7s">` + L("M-.4 0Q.4 -1.6 1.4 -.1", HAUT[0], .3) + `</g>`
      + `<g class="fu-wipp" style="--d:.7s;--h:.08px">` + kopf(0, -.4, HAUT[0], "#f4c542", .6) + F("M-.66 -.5a.66 .7 0 0 1 1.3 0Z", "#f4c542") + L("M.1 -.42h.5", "#2f5fb5", .16) + `</g>` + L("M-.5 .12h1.4", "#fff", .16, `opacity=".8"`),
      { von: 520, bis: 760, d: 60, v: -15, y: 11 }),
    css: `.fu-kraul{transform-box:view-box;transform-origin:-.4px 0;animation:fu-kraul 1.4s linear infinite}@keyframes fu-kraul{0%{rotate:-150deg;opacity:1}46%{rotate:0deg;opacity:1}50%,96%{rotate:0deg;opacity:0}100%{rotate:-150deg;opacity:1}}` },
  // Wasserball treibt vorbei
  { n: "wasserball", ort: "wasser", platz: "wasser-weg", zeit: "s",
    bild: fahrt(spiegel(1.3, .75) + ring(0, 1.7, "--d:3s") + `<g class="fu-wipp" style="--d:1.6s;--h:.22px">` + dreh("fu-dreh", 0, -.8, F(kreis(0, -.8, 1.1), "#fdfcf9") + F("M0 -.8L0 -1.9A1.1 1.1 0 0 1 .95 -1.35Z", "#e9506b") + F("M0 -.8L.95 -.25A1.1 1.1 0 0 1 0 .3Z", "#f4c542") + F("M0 -.8L-.95 -.25A1.1 1.1 0 0 1 -.95 -1.35Z", "#6fb0e6") + F(kreis(0, -.8, .16), "#fdfcf9"), "--d:9s")
      + E(-.38, -1.32, .32, .18, "#fff", `opacity=".55" transform="rotate(-32 -.38 -1.32)"`) + `</g>` + L("M-.85 .14h1.7", "#fff", .2, `opacity=".8"`), { von: 530, bis: 750, d: 80, v: -30, y: 9 }) },
  // Auf der Luftmatratze: ein Knie hoch, eine Hand spielt im Wasser
  { n: "luftmatratze", ort: "wasser", platz: "wasser-*", zeit: "s", wetter: "sb",
    bild: aufWasser(treib(spiegel(3.7) + ring(1, .8, "--d:2.8s") + schaukel(
        F("M-3.7 -.45Q-3.7 -.9 -3.1 -.9H2Q2.4 -1.25 3 -1.25Q3.7 -1.2 3.7 -.6V0H-3.7Z", "#6fb0e6") + L("M-2.5 -.9V0M-1.3 -.9V0M-.1 -.9V0M1.1 -.9V0M2.2 -1V0", "#4a8fc9", .08) + L("M-3.4 -.64H1.9", "#9ccaf0", .08)
        + L("M-.8 -1.2H-3.1", HAUT[1], .34) + L("M-.8 -1.25L-1.85 -2.05L-2.6 -1.22", HAUT[1], .34) + L("M-.75 -1.25H1.3", "#e9506b", .64) + L("M-.75 -1.25h.45", "#c43a56", .64)
        + `<circle cx="2.35" cy="-1.78" r=".56" fill="${HAUT[1]}"/>` + F("M2.35 -2.34a.56 .56 0 0 1 0 1.12q.34 -.56 0 -1.12Z", "#262321") + F(kreis(2.18, -2.36, .1), HAUT[1]) + L("M1.96 -2.1L2.46 -2.26", TINTE, .17)
        + F("M.1 -1.58h.5l-.08 -.52h-.34Z", "#f4c542") + L("M.42 -2.1L.62 -2.6", "#e9506b", .07)
        + pendel(1.15, -1.2, L("M1.15 -1.2L1 -.02", HAUT[1], .28), 9, 1.4), 3.6, 0, 1.4), 4, 36), 9) },
];
