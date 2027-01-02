// Fundstücke auf dem Rhein, Teil 2 (für den Jahreskalender 2027): 25 weitere Boote, Schwimmer und Tiere.
// Bauweise wie in wasser.mjs: Wasserlinie bei y = 0, um x = 0 gezeichnet (Platz "wasser-*") oder quer über den Fluss ("wasser-weg").
import { f, am, dreh, fahrt, hinher, figur, TINTE, HAUT, kreis, rechteck, L, F, E } from "./hilfen.mjs";
import { steht, pendel, moewe, aufWasser, spiegel, schaukel, treib, ueberWasser, ring, kiel, bogen } from "./teile.mjs";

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
  // Einhorn-Schwimmring
  { n: "einhornring", ort: "wasser", platz: "wasser-*", zeit: "s", stufe: 2, wetter: "sb",
    bild: aufWasser(treib(spiegel(3) + schaukel(pendel(-2.5, -.7, L("M-2.5 -.7Q-3.4 -1.4 -3.1 -2.2", "#e9506b", .3) + L("M-2.5 -.6Q-3.7 -1.1 -3.6 -1.9", "#b07cd8", .22) + L("M-2.4 -.5Q-3.6 -.7 -3.9 -1.4", "#6fb0e6", .18), 5, 1.2)
        + E(0, -.5, 2.7, .95, "#fdfcf9", `stroke="#d5dfe8" stroke-width=".08"`) + E(0, -.72, 1.35, .42, "#c9dfee")
        + wipp(pendel(.3, -2, L("M.3 -2L1 -3", HAUT[0], .26), 16, .5) + sitzer(-.2, -.6, "#8ccf7e", HAUT[0], "#8a5a34"), 1.2, -.08)
        + F("M-1.35 -.72A1.35 .42 0 0 0 1.35 -.72V-.15H-1.35Z", "#fdfcf9") + L("M-2.2 -.2Q0 .3 2.2 -.2", "#e3eaf0", .1)
        + F("M1.7 -.8Q1.9 -2.9 2.9 -3.3Q3.9 -3.3 3.9 -2.3Q3.3 -2 3.05 -.8Z", "#fdfcf9", `stroke="#d5dfe8" stroke-width=".08"`) + F("M2.7 -3.25L2.62 -3.85L3.1 -3.38Z", "#fdfcf9", `stroke="#d5dfe8" stroke-width=".06"`)
        + F("M3.1 -3.3L3.62 -4.8L3.6 -3.2Z", "#f4c542") + L("M3.25 -3.75l.3 .12M3.38 -4.15l.22 .1", "#d9a82a", .07) + `<circle cx="3.35" cy="-2.7" r=".1" fill="${TINTE}"/>` + F(kreis(3.72, -2.38, .05), "#c9a9b5") + E(3.1, -2.3, .24, .16, "#f6b5c4", `opacity=".8"`)
        + pendel(2.4, -3.1, L("M2.4 -3.1Q1.6 -2.6 1.9 -1.6", "#e9506b", .3) + L("M2.25 -2.95Q1.45 -2.2 1.68 -1.3", "#b07cd8", .22) + L("M2.6 -3.25Q1.95 -3.1 1.8 -2.5", "#6fb0e6", .2), 3, 1.1), 3.4, 0, 1.4), 4, 34), 9) },
  // Aufblasbares Krokodil – irgendwer vermisst es
  { n: "krokodil", ort: "wasser", platz: "wasser-weg", zeit: "s", stufe: 2,
    bild: fahrt(spiegel(4.6, .7) + ring(0, 4, "--d:4s") + `<g class="fu-wipp" style="--d:1.8s;--h:.2px">` + dreh("fu-pendel", 0, 0,
        F("M-3 -.1Q-4.6 -.2 -5.6 -.9Q-4.4 -1 -3 -.95Z", "#5fae5a") + F("M-2.2 -.25Q-2.7 .32 -1.7 .3Q-1.5 0 -1.6 -.2ZM1.3 -.25Q.8 .32 1.8 .3Q2 0 1.9 -.2Z", "#4f9a4c")
        + F("M-3.4 -.5Q-3 -1.15 -.4 -1.05H2.4Q4.4 -1.1 5 -.62Q4.6 0 2.6 0H-3Q-3.4 -.1 -3.4 -.5Z", "#5fae5a") + F("M-3.35 -.3Q0 -.12 4.95 -.5Q4.5 0 2.6 0H-3Q-3.3 -.05 -3.35 -.3Z", "#8fd07f")
        + F("M-3 -1L-2.6 -1.5L-2.2 -1.02L-1.8 -1.52L-1.4 -1.04L-1 -1.54L-.6 -1.05L-.2 -1.55L.2 -1.05Z", "#3f8a44") + L("M-2.4 -.82Q0 -.92 1.8 -.88", "#8fd07f", .09)
        + F(kreis(2.5, -1.12, .44), "#5fae5a") + `<circle cx="2.56" cy="-1.16" r=".3" fill="#fdfcf9"/><circle cx="2.66" cy="-1.14" r=".12" fill="${TINTE}"/>` + F(kreis(4.6, -.82, .08), "#3f8a44")
        + L("M2.9 -.46H4.9", "#3f8a44", .08) + F("M3.1 -.46l.18 .28l.18 -.28ZM3.7 -.46l.18 .28l.18 -.28ZM4.3 -.46l.15 .24l.15 -.24Z", "#fdfcf9") + F(rechteck(-4.3, -1.12, .22, .2), "#fdfcf9"), "--w:1.8deg;--d:2.6s") + `</g>`,
      { von: 525, bis: 755, d: 90, v: -40, y: 10 }) },
  // Otter auf dem Rücken: klopft mit einem Stein auf die Muschel
  { n: "otter", ort: "wasser", platz: "wasser-*", stufe: 2,
    bild: aufWasser(treib(spiegel(3) + ring(-.2, 3.1, "--d:3.6s") + schaukel(pendel(-2.7, -.25, L("M-2.7 -.25Q-3.7 -.55 -4.3 .05", "#7a5a3a", .36), 6, 1.3)
        + F("M-2.8 -.2Q-1 -1.2 1.4 -.9Q2.2 -.8 2.2 -.3Q1 0 -2.6 0Z", "#7a5a3a") + F("M-1.6 -.6Q-.2 -1 1 -.8Q.2 -.4 -1.4 -.3Z", "#c9a67c") + F(kreis(-2.55, -.52, .2) + kreis(-2.15, -.7, .2), "#5f4630")
        + `<circle cx="2.1" cy="-.9" r=".66" fill="#7a5a3a"/>` + E(2.52, -.74, .34, .28, "#c9a67c") + F(kreis(1.7, -1.5, .16), "#7a5a3a") + `<circle cx="2.36" cy="-1.04" r=".07" fill="${TINTE}"/><circle cx="2.8" cy="-.82" r=".1" fill="${TINTE}"/>`
        + L("M2.7 -.66l.5 -.08M2.68 -.58l.5 .12", "#fdfcf9", .04) + E(0, -1.02, .34, .2, "#e6dccb") + L("M-.2 -1.02h.4", "#c9bfa8", .05)
        + `<g class="fu-ot-klopf">` + L("M-.45 -.85L0 -1.5M.45 -.85L0 -1.5", "#7a5a3a", .22) + F(kreis(0, -1.6, .26), "#b9b1a3") + `</g>`, 2.6, 0, 1.2), 4, 36), 9, 1.1),
    css: `.fu-ot-klopf{animation:fu-ot-klopf 3.2s ease-in infinite}@keyframes fu-ot-klopf{0%,16%,32%,48%,100%{translate:0 .3px}8%,24%,40%{translate:0 -.2px}70%{translate:0 0}}` },
  // Kormoran trocknet seine Flügel: steht still, schüttelt sie ab und zu aus und schaut sich um
  { n: "kormoran", ort: "wasser", platz: "wasser-*", wetter: "sbr",
    bild: aufWasser(ring(0, 1.3) + F(rechteck(-.3, -2.2, .6, 3), "#6b4a32") + F(rechteck(-.3, -2.2, .2, 3), "#7d5a3e") + E(0, -2.2, .3, .09, "#8a6a4a") + L("M-.5 .02Q0 .2 .5 .02", "#fff", .12, `opacity=".8"`)
      + L("M-.12 -2.22V-2.7M.16 -2.22V-2.7", TINTE, .09)
      + [-1, 1].map(s => pendel(s * .4, -3.95, `<g class="fu-ko-zitter" style="--w:${s * 7}deg;transform-box:view-box;transform-origin:${s * .4}px -3.95px">`
          + F(`M${s * .4} -3.95L${s * 2.5} -4.7Q${s * 2.7} -4.1 ${s * 2.3} -3.5L${s * 1.9} -3.75L${s * 1.7} -3.2L${s * 1.3} -3.45L${s * 1.1} -2.95L${s * .5} -3.2Z`, "#2a2a2c") + L(`M${s * .6} -3.8L${s * 2.2} -4.3`, "#3d3d40", .07) + `</g>`, 4, 1.7, s > 0 ? -.8 : 0)).join("")
      + F("M-.5 -2.7Q-.75 -3.6 -.3 -4.3Q0 -4.6 .3 -4.3Q.75 -3.6 .5 -2.7Q0 -2.45 -.5 -2.7Z", "#2a2a2c") + F("M-.3 -2.75L0 -2.15L.3 -2.75Z", "#2a2a2c") + E(0, -3.3, .26, .5, "#3d3d40")
      + `<g class="fu-ko-kopf">` + L("M0 -4.3Q.25 -4.9 .1 -5.4", "#2a2a2c", .32) + `<circle cx=".12" cy="-5.5" r=".34" fill="#2a2a2c"/>` + F("M.38 -5.6L1.05 -5.52Q1.2 -5.4 1.05 -5.3L.38 -5.38Z", "#8f8a7a") + F("M.3 -5.42q.2 .18 .42 .06l-.3 -.12Z", "#e8b23c") + `<circle cx=".24" cy="-5.56" r=".06" fill="#7fd0c0"/>` + `</g>`, 9, 1.1),
    css: `.fu-ko-zitter{animation:fu-ko-zitter 7s ease-in-out infinite}@keyframes fu-ko-zitter{0%,68%,88%,100%{rotate:0deg}72%,80%{rotate:var(--w)}76%,84%{rotate:calc(var(--w) * -.6)}}
.fu-ko-kopf{transform-box:view-box;transform-origin:.05px -5px;animation:fu-ko-kopf 9s ease-in-out infinite}@keyframes fu-ko-kopf{0%,38%,66%,100%{scale:1 1}43%,61%{scale:-1 1}}` },
  // Haubentaucher mit Küken auf dem Rücken
  { n: "haubentaucher", ort: "wasser", platz: "wasser-*", zeit: "fs",
    bild: aufWasser(treib(spiegel(2.4) + schaukel(F("M-1.7 -.7L-2.45 -1.05L-1.8 -.3Z", "#7a6654") + E(0, -.5, 1.9, .7, "#8a7460") + E(.2, -.28, 1.4, .36, "#e6dccb") + L("M-1.2 -.85Q-.2 -1.15 .9 -.95", "#7a6654", .08)
        + wipp(am(-1.2, -1, .44, E(0, 0, .8, .6, "#b9b1a3") + vogelkopf(.6, -.5, "#d9d3ca", "#e9a58c") + L("M.4 -.75l.4 .1", "#5f564c", .1)), 1.4, -.08)
        + wipp(am(-.4, -1.1, .5, E(0, 0, .8, .6, "#b9b1a3") + vogelkopf(.6, -.5, "#d9d3ca", "#e9a58c") + L("M.4 -.75l.4 .1", "#5f564c", .1)), 1.1, -.1, -.5)
        + dreh("fu-pendel", 1.4, -.8, L("M1.4 -.8Q1.8 -1.8 1.7 -2.4", "#e6dccb", .36) + F("M1.35 -2.45Q1.05 -2 1.5 -1.75Q1.95 -2 2 -2.4Z", "#b5651d") + F("M1.3 -2.7L1 -3.35L1.6 -3L1.72 -3.55L2 -2.9Z", "#3d3934")
          + `<circle cx="1.7" cy="-2.55" r=".36" fill="#e6dccb"/>` + F("M2 -2.63L2.85 -2.52L2 -2.42Z", "#e9a58c") + `<circle cx="1.84" cy="-2.6" r=".07" fill="#c8102e"/>` + L("M1.5 -2.72L2 -2.62", "#3d3934", .07), "--w:4deg;--d:2.6s"), 2.8, 0, 1.2), 4, 34), 9, 1.15) },
  // Ein Seehund hat sich verirrt: taucht auf, schaut nach links und rechts, blinzelt – und ist wieder weg
  { n: "seehund", ort: "wasser", platz: "wasser-*", stufe: 3,
    bild: aufWasser(ring(0, 2.2) + ueberWasser("seehund", `<g class="fu-sh">` + F("M-1.05 1.8Q-1.15 -1.6 0 -1.85Q1.15 -1.6 1.05 1.8Z", "#8f98a3") + F(kreis(-.6, -.3, .1) + kreis(.55, -.1, .08) + kreis(-.3, .3, .07), "#7d8792")
        + `<g class="fu-sh-blick">` + E(0, -.9, .62, .42, "#b9c0c8") + `<g class="fu-sh-auge">` + F(kreis(-.38, -1.32, .13) + kreis(.38, -1.32, .13), TINTE) + F(kreis(-.34, -1.36, .04) + kreis(.42, -1.36, .04), "#fff") + `</g>`
          + F("M-.14 -1.05Q0 -1.16 .14 -1.05Q0 -.88 -.14 -1.05Z", TINTE) + L("M0 -.92V-.78", TINTE, .05) + L("M-.22 -.9L-1.15 -1.02M-.22 -.8L-1.05 -.62M.22 -.9L1.15 -1.02M.22 -.8L1.05 -.62", "#fdfcf9", .04) + `</g></g>`), 9, 1.2),
    css: `.fu-sh{animation:fu-sh 9s ease-in-out infinite}@keyframes fu-sh{0%,22%,100%{translate:0 3.4px}32%,80%{translate:0 0}90%{translate:0 3.4px}}
.fu-sh-blick{animation:fu-sh-blick 9s ease-in-out infinite}@keyframes fu-sh-blick{0%,38%,58%,76%,100%{translate:0 0}44%,52%{translate:-.22px 0}64%,70%{translate:.22px 0}}
.fu-sh-auge{transform-box:fill-box;transform-origin:50% 50%;animation:fu-sh-auge 9s linear infinite}@keyframes fu-sh-auge{0%,47%,49%,66%,68%,100%{scale:1 1}48%,67%{scale:1 .1}}` },
  // Delfine springen (ganz selten): zwei kurz hintereinander, mit Platschen
  { n: "delfin", ort: "wasser", platz: "wasser-*", stufe: 3, zeit: "fs",
    bild: aufWasser([[-3.4, 0], [3.4, -4.2], [-5, -5.1], [1.4, -3.3]].map(([x, v]) => `<ellipse class="fu-df-r" style="animation-delay:${v}s" cx="${x}" cy="0" rx="1.7" ry=".42" fill="none" stroke="#fff" stroke-width=".14"/>`
        + [-1, 0, 1].map(i => `<circle class="fu-df-t" style="--x:${f((x < 0 ? .5 : -.3) + i * .6)}px;animation-delay:${v}s" cx="${x}" cy="-.1" r=".15" fill="#fff"/>`).join("")).join("")
      + ueberWasser("delfin", `<g class="fu-df">${DELFIN}</g><g class="fu-df fu-df2"><g transform="scale(.8)">${DELFIN}</g></g>`), 10),
    css: `.fu-df{animation:fu-df 6s linear infinite}@keyframes fu-df{${bogen(-3.4, 3.4, 3.4, 1.2, 50, 80, 5.4)}}.fu-df2{animation-name:fu-df2;animation-delay:-5.1s}@keyframes fu-df2{${bogen(-5, 1.4, 2.5, 1.2, 50, 80, 4.6)}}
.fu-df-r{transform-box:fill-box;transform-origin:50% 50%;animation:fu-df-r 6s ease-out infinite}@keyframes fu-df-r{0%,50%{scale:.2;opacity:0}53%{opacity:.9}72%,100%{scale:1.5;opacity:0}}
.fu-df-t{animation:fu-df-t 6s ease-out infinite}@keyframes fu-df-t{0%,50%{translate:0 0;opacity:0}51%{opacity:1}57%{translate:var(--x) -1.5px;opacity:1}64%,100%{translate:calc(var(--x) * 1.7) .1px;opacity:0}}`,
    kalender: { zeit: 4.3 } },                                                   // im Kalender: beide Delfine in der Luft
  // Eisscholle mit Möwe (im Winter)
  { n: "eisscholle", ort: "wasser", platz: "wasser-weg", zeit: "w", wetter: "nsb",
    bild: fahrt(spiegel(3.5, .7) + am(-5.4, .2, .45, `<g class="fu-wipp" style="--d:1.9s;--h:.3px">${EISSCHOLLE}</g>`)
      + `<g class="fu-wipp" style="--d:2.4s;--h:.15px">` + dreh("fu-pendel", 0, 0, EISSCHOLLE + L("M.9 -.8L1.3 -.3L1.1 .28", "#c5d3dd", .07) + `<g transform="translate(.2 -.85)"><g class="fu-pick" style="--d:5.5s;--w:26deg">` + moewe(1) + `</g></g>`, "--w:1.2deg;--d:3.4s") + `</g>`,
      { von: 520, bis: 760, d: 110, v: -50, y: 8 }) },
  // Schildkröte sonnt sich auf Treibholz: streckt langsam den Kopf heraus und zieht ihn wieder ein
  { n: "schildkroete", ort: "wasser", platz: "wasser-*", zeit: "s", stufe: 2, wetter: "sb",
    bild: aufWasser(treib(spiegel(3.5) + schaukel(F("M-3.6 -.5Q0 -1 3.6 -.4Q0 .3 -3.6 -.5Z", "#7a5a3a") + L("M-2.6 -.5Q0 -.8 2.6 -.45", "#8f6d4a", .08) + L("M2.4 -.6L3.4 -1.6M3 -1.2L3.6 -1.3", "#7a5a3a", .16)
        + pendel(3.4, -1.6, F("M3.4 -1.6q.5 -.6 1 -.2q-.4 .5 -1 .2Z", "#7fb65f"), 6, .9)
        + L("M-1.3 -.72L-1.8 -.5M.6 -.72L.95 -.5", "#8ab36a", .22) + L("M-1.4 -.82L-1.85 -.95", "#8ab36a", .12)
        + `<g class="fu-sk-kopf">` + L("M.8 -.85L1.7 -1.3", "#8ab36a", .3) + F(kreis(1.76, -1.34, .21), "#8ab36a") + `<circle cx="1.84" cy="-1.4" r=".06" fill="${TINTE}"/></g>`
        + F("M-1.4 -.7Q-.2 -2.2 1 -.7Z", "#5f8f4a") + L("M-1.4 -.7H1", "#3f6a34", .12) + L("M-.9 -.8Q-.2 -1.7 .5 -.8M-.2 -1.55V-.8M-.75 -1.25L-.2 -1.1L.35 -1.25", "#3f6a34", .08) + L("M-.9 -1.2Q-.6 -1.6 -.3 -1.75", "#8ab36a", .08), 4.2, 0, 1), 4, 38), 9, 1.15),
    css: `.fu-sk-kopf{animation:fu-sk-kopf 9s ease-in-out infinite}@keyframes fu-sk-kopf{0%,12%,88%,100%{translate:-.75px .38px}26%,74%{translate:0 0}50%{translate:.1px -.08px}}` },
  // Frosch auf dem Seerosenblatt: Eine Fliege kreist – bis die Zunge sie holt
  { n: "frosch", ort: "wasser", platz: "wasser-*", zeit: "fs",
    bild: aufWasser(ring(0, 2.6, "--d:4s") + F("M0 .1L2.15 -.01A2.2 .5 0 1 0 2.15 .21Z", "#5fae5a") + L("M0 .1L-1.8 -.1M0 .1L-1.2 .42M0 .1L.6 -.3", "#4f9a4c", .06)
      + E(-3.1, .5, 1.2, .3, "#5fae5a") + F("M-3.5 .25Q-3.3 -.3 -3.1 .2Q-2.9 -.3 -2.7 .25Q-3.1 .5 -3.5 .25Z", "#fdfcf9") + F("M-3.8 .3Q-3.5 0 -3.3 .3ZM-2.9 .3Q-2.7 0 -2.4 .3Z", "#f6c9d6") + F(kreis(-3.1, .22, .13), "#f4c542")
      + `<path class="fu-fr-zunge" fill="none" stroke="#e9506b" stroke-width=".13" stroke-linecap="round" d="M.55 -.62L1.9 -1.95"/>`
      + `<g class="fu-fr-hops">` + L("M-.9 -.15L-1.35 .02M.2 -.15L.75 .02", "#3f8a44", .22) + E(-.3, -.5, .85, .56, "#3f8a44") + E(-.1, -.36, .55, .36, "#8fd07f") + `<circle class="fu-fr-sack" cx=".3" cy="-.42" r=".3" fill="#cfe8a8"/>`
        + F(kreis(-.5, -1, .25) + kreis(.12, -1.02, .25), "#3f8a44") + F(kreis(-.46, -1.04, .13) + kreis(.18, -1.06, .13), "#fdfcf9") + F(kreis(-.42, -1.04, .07) + kreis(.22, -1.06, .07), TINTE) + L("M.1 -.6Q.4 -.5 .58 -.64", "#2f6a34", .06) + `</g>`
      + `<g class="fu-fr-fliege">` + E(-.08, -.1, .16, .08, "#fff", `opacity=".8" class="fu-flimmer"`) + F(kreis(0, 0, .1), TINTE) + `</g>`, 9, 1.15),
    css: `.fu-fr-fliege{animation:fu-fr-fliege 8s linear infinite}@keyframes fu-fr-fliege{${FLIEGE}}
.fu-fr-zunge{transform-box:view-box;transform-origin:.55px -.62px;animation:fu-fr-zunge 8s linear infinite}@keyframes fu-fr-zunge{0%,70.5%,75%,100%{scale:0}72%{scale:1}}
.fu-fr-hops{animation:fu-fr-hops 8s ease-out infinite}@keyframes fu-fr-hops{0%,76%,84%,100%{translate:0 0}80%{translate:0 -.45px}}
.fu-fr-sack{transform-box:fill-box;transform-origin:50% 60%;animation:fu-fr-sack 2.6s ease-in-out infinite}@keyframes fu-fr-sack{0%,55%,100%{scale:.2}68%,88%{scale:1}78%{scale:.5}}` },
  // Eine Gondel wie in Venedig (ganz selten): Der Gondoliere steht hinten und rudert
  { n: "gondel", ort: "wasser", platz: "wasser-weg", zeit: "fs", stufe: 3,
    bild: fahrt(spiegel(5.6, .8) + kiel(-5.8, 4, .2, 2)
      + schaukel(sitzer(-.4, -.7, "#e9506b", HAUT[0], "#8a5a34") + sitzer(.9, -.7, "#2f3542", HAUT[1], "#262321")
        + am(-3.3, -.8, 1.1, figur({ mantel: "#fdfcf9", hose: "#1f1c1a", kopf: "hut", hut: "#e6cf9a", armV: [1.02, -3], armH: [.72, -2.45], schatten: false, vorn: F("M-.66 -3.4h1.32v.2h-1.32ZM-.68 -2.9h1.36v.2h-1.36Z", "#c8102e") }))
        + F("M-6 -2.3Q-5.4 -.5 -3.6 -.2H3.4Q5.2 -.3 5.9 -2.2Q5 -.95 3.4 -.85H-3.6Q-5.2 -.9 -6 -2.3Z", "#1f1c1a") + L("M-3.4 -.55H3.2", "#4a4540", .08) + F("M-1.2 -.95H1.9v.2H-1.2Z", "#8e1a2a")
        + L("M5.9 -2.2L5.8 -3", "#b9b1a3", .16) + F("M5.75 -3.05H6.3V-2.78H5.85ZM5.9 -2.62h.32v.14h-.32ZM5.9 -2.36h.32v.14h-.32Z", "#b9b1a3")
        + dreh("fu-go-ruder", -2.3, -3.9, L("M-1.9 -4.6L-5 1", "#8a5f38", .13) + F("M-4.75 .45l-.5 .95l.34 .16l.46 -.9Z", "#8a5f38")), 3.4, 0, 1, .1), { von: 500, bis: 780, d: 64, v: -22, y: 9 }),
    css: `.fu-go-ruder{animation:fu-go-ruder 2.6s ease-in-out infinite}@keyframes fu-go-ruder{0%,100%{rotate:-6deg}50%{rotate:7deg}}` },
  // Wikingerschiff (ganz selten): gestreiftes Segel, Schilde an der Bordwand, die Riemen im Takt
  { n: "wikingerschiff", ort: "wasser", platz: "wasser-weg", stufe: 3,
    bild: fahrt(spiegel(5.8, .9) + kiel(-5.8, 6, .3) + bugwelle(5.6, .8)
      + L("M0 -1.2V-7.3", "#6b4a2e", .2) + L("M0 -7L-5 -1.5M0 -7L5 -1.6", "#6b4a2e", .04) + pendel(0, -7.2, F("M0 -7.3L-1.5 -7.05L0 -6.75Z", "#c8102e"), 7, .7)
      + `<g class="fu-wipp" style="--d:2s;--h:.15px">` + F("M-3.2 -6.6Q0 -6 3.2 -6.6Q2.6 -4.4 3.2 -2.4Q0 -3 -3.2 -2.4Q-2.6 -4.4 -3.2 -6.6Z", "#fdfcf9") + F("M-1.9 -6.4Q-1.5 -4.4 -1.9 -2.6L-.7 -2.8Q-.4 -4.5 -.7 -6.3ZM.7 -6.3Q1 -4.5 .7 -2.8L1.9 -2.6Q1.5 -4.4 1.9 -6.4Z", "#c8102e")
        + L("M-3.4 -6.62Q0 -6 3.4 -6.62", "#6b4a2e", .16) + `</g>`
      + F("M-5.4 -1.2Q-5 .3 -3.4 .3H3.4Q5 .3 5.6 -1.4Q6.4 -2.6 5.8 -3.4Q5.2 -2.4 4.6 -1.2Z", "#7a4a2a") + L("M-5 -.5Q0 0 5 -.6M-4.6 -.1Q0 .3 4.5 -.15", "#63391f", .07)
      + F("M5.5 -3.2Q5.6 -4.1 6.5 -4.1Q7.3 -4 7.4 -3.4L6.6 -3.3L7.2 -3Q6.6 -2.7 5.9 -2.9Z", "#7a4a2a") + F("M5.9 -3.95L5.6 -4.6L6.3 -4.1Z", "#7a4a2a") + `<circle cx="6.5" cy="-3.7" r=".12" fill="#f4c542"/>` + pendel(7, -3.2, L("M7 -3.2q.5 0 .8 .3", "#c8102e", .1), 10, .35)
      + L("M-5.4 -1.2Q-6.2 -2.2 -5.8 -2.9Q-5.3 -3.3 -5 -2.8", "#7a4a2a", .34)
      + [-3.6, -2.2, -.8, .6, 2, 3.4].map((x, i) => `<circle cx="${x}" cy="-.9" r=".6" fill="${["#c8102e", "#f4c542", "#2f5fb5"][i % 3]}"/><circle cx="${x}" cy="-.9" r=".16" fill="#b9b1a3"/>`).join("")
      + [-2.9, -1.5, -.1, 1.3, 2.7].map(x => dreh("fu-wk-ruder", x, -.3, L(`M${x} -.3L${f(x + .8)} 1.25`, "#9a6e44", .1) + F(`M${f(x + .68)} 1.05l.3 .55l.28 -.16l-.3 -.52Z`, "#9a6e44"))).join(""),
      { von: 495, bis: 785, d: 76, v: -28, y: 7 }),
    css: SCHLAG("fu-wk-ruder", 2.3) },
];
