// Fundstücke auf dem Rhein, Teil 2 (für den Jahreskalender 2027): weitere Boote, Schwimmer und Tiere.
// Bauweise wie in wasser-1.mjs: Wasserlinie bei y = 0, um x = 0 gezeichnet (Platz "wasser-*") oder quer über den Fluss ("wasser-weg").
import { f, am, dreh, fahrt, figur, kopfbild, armbild, hand, rumpfform, rumpfband, pfad, misch, HAUT, kreis, L, F, E } from "./hilfen.mjs";
import { pendel, moewe, ente, fisch, aufWasser, spiegel, schaukel, treib, ueberWasser, ring, kiel, bogen, welle, wasserlinie } from "./teile.mjs";

// ---- Werkzeug ----
// K: weiche geschlossene Formen durch Punkte "x,y x,y …" (mehrere mit | getrennt); ein ! hinter dem Punkt macht eine Ecke
const punkte = t => t.trim().split(/\s+/).map(p => { const [x, y, w] = p.replace("!", "").split(",").map(Number); return { x, y, w, e: p.endsWith("!") }; });
const weich = P => { const n = P.length, q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e) return [0, 0];
    const d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`;
  for (let i = 0; i < n; i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36; d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }
  return pfad(d + "Z"); };
const K = (t, s = 1) => t.split("|").map(x => weich(punkte(x).map(p => ({ ...p, x: p.x * s })))).join("");
const G = (t, farbe, mehr) => F(K(t), farbe, mehr);
// Schlauch entlang einer Mittellinie "x,y,breite …" (Hals, Arm, Schwanz); Breite 0 = Spitze
const schlauch = t => t.split("|").map(s => { const P = punkte(s), n = P.length, l = [], r = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / d * p.w / 2, ny = (b.x - a.x) / d * p.w / 2;
    if (!p.w) { l.push({ x: p.x, y: p.y, e: true }); return; } l.push({ x: p.x + nx, y: p.y + ny }); r.unshift({ x: p.x - nx, y: p.y - ny }); }); return weich([...l, ...r]); }).join("");
const S = (t, farbe, mehr) => F(schlauch(t), farbe, mehr);
const auge = (x, y, r = .09) => F(kreis(x, y, r), "#2c2a2e") + F(kreis(x + r * .3, y - r * .35, r * .36), "#fdfcf9");

export default [
  // Schwimmring als Einhorn. Darin jemand mit Hemd und Krawatte am Telefon, die Aktentasche fährt mit: „Bin in einer Besprechung.“
  (() => {
    const w = "#fbf9f4", s1 = "#dde2ea", s2 = "#bcc6d4", rosa = "#df8fa4", flieder = "#a993c9", blau = "#86afd3";
    const tasche = G("-2.95,-1.15! -3,-2.05! -1.6,-2.1! -1.52,-1.15!", "#9a6a45") + G("-3,-2.05! -1.6,-2.1! -1.58,-1.72 -2.3,-1.52 -2.98,-1.66", "#b5835a") + G("-2.95,-1.15! -2.97,-1.35! -1.54,-1.35! -1.52,-1.15!", "#7c5236") + L("M-2.62 -2.1Q-2.6 -2.42 -2.3 -2.42T-1.98 -2.12", "#7c5236", .13) + F("M-2.42 -1.68h.28v.26h-.28Z", "#e0c274");
    const hemd = "#fbf8f1", hs = "#d6d9e0", haut = HAUT[0];
    const mann = dreh("fu-einhornring-hand", -.34, -3.7, armbild({ von: [-.34, -3.7], bis: [1.34, -2.9], mantel: hemd, haut, fern: true }))
      + F(rumpfform(), hemd) + G("-.25,-4.05! -.66,-3.7 -.66,-3 -.6,-2.5 -.7,-1.9! -.2,-1.88! -.14,-2.5 -.2,-3.1 -.34,-3.6", hs)
      + F("M-.62 -2.2Q0 -2.06 .66 -2.22L.7 -1.9H-.7Z", "#4b4a55") + L("M.36 -3.7Q.46 -3 .4 -2.3", hs, .06)
      + kopfbild({ x: .08, y: -4.66, haut, haar: "#6a5748", brille: true, hals: true }) + F("M-.34 -4.06L-.1 -3.72L.2 -3.86L.44 -4.02L.5 -3.78L.38 -3.72L.3 -3.86L-.06 -3.52L-.4 -3.86Z", "#fffdf8")
      // Die Krawatte weht über die Schulter
      + G(".22,-3.86! .48,-3.92! .5,-3.66! .28,-3.62!", "#a30d26") + pendel(-.1, -3.85, G(".26,-3.84! -.3,-4.06 -.75,-3.98 -1.25,-4.2 -1.86,-4.3! -2.16,-3.98! -1.8,-3.76! -1.25,-3.78 -.75,-3.7 -.3,-3.82 .26,-3.66!", "#c8102e") + G("-.3,-3.92 -.75,-3.82 -1.25,-3.95 -2.1,-4.02! -1.8,-3.76! -1.25,-3.78 -.75,-3.7 -.3,-3.82", "#a30d26"), 6, .7)
      // Arm am Ohr
      + S(".1,-3.5,.56 .72,-2.86,.5 .3,-3.72,.4 .02,-4.08,.34", hemd) + G("-.14,-3.66 .2,-3.14 .6,-2.64 .92,-2.72 .96,-2.94 .7,-3 .34,-3.34", hs)
      + `<g transform="translate(-.14 -4.66) rotate(10)">` + F("M-.16 -.44Q-.16 -.52 -.08 -.52H.1Q.18 -.52 .18 -.44V.44H-.16Z", "#3b3a42") + `</g>` + hand({ x: -.06, y: -4.36, u: [-.2, -1], haut });
    return { n: "einhornring", ort: "wasser", platz: "wasser-*", zeit: "s", stufe: 2, wetter: "sb",
      bild: aufWasser(treib(spiegel(3) + schaukel(
        // Schweif
        pendel(-2.5, -.9, G("-2.3,-.7 -2.9,-1.1 -3.3,-1.8 -3.9,-2.15 -4.35,-1.9 -4.05,-1.6 -3.85,-1 -3.3,-.4 -2.5,-.35", blau) + G("-2.3,-.7 -2.85,-1.05 -3.2,-1.65 -3.75,-1.95 -4,-1.7 -3.6,-1.1 -2.9,-.5", flieder) + G("-2.3,-.75 -2.75,-1.2 -3.05,-1.8 -3.45,-2.2 -3.75,-1.95 -3.3,-1.35 -2.8,-.75", rosa), 3, 1.5)
        // hinterer Teil des Rings mit Loch
        + G("-2.9,-.55 -2.35,-1.2 -1,-1.5 .7,-1.5 2.2,-1.2 2.9,-.55 2.5,.1! -2.5,.1!", w) + G("-1.55,-.92 -.9,-1.22 0,-1.28 .9,-1.22 1.55,-.92 .9,-.6 -.9,-.6", s2) + G("-1.45,-.86 -.8,-1.06 .8,-1.06 1.45,-.86 .9,-.6 -.9,-.6", "#8fa6bd")
        + tasche + am(-.35, 1.15, 1, mann)
        // vordere Hälfte
        + G("-2.9,-.55! -2.2,-.72 -1.55,-.92 -.9,-.66 0,-.58 .9,-.66 1.55,-.92 2.2,-.72 2.9,-.55! 2.75,-.1 2.3,.16! -2.3,.16! -2.75,-.1", w) + G("-2.9,-.5! -2,-.26 0,-.12 2,-.26 2.9,-.5! 2.75,-.1 2.3,.16! -2.3,.16! -2.75,-.1", s1) + G("-2.7,-.05! -1.4,.05 1.4,.05 2.7,-.05! 2.3,.16! -2.3,.16!", s2)
        // Hals und Kopf
        + G("1.5,-.75 1.75,-1.9 1.9,-2.95 2.3,-3.75 2.9,-3.95 3.4,-3.65 3.95,-3.1 4.15,-2.65 3.9,-2.3 3.4,-2.35 3.02,-2.45 2.95,-1.8 3.1,-1 2.75,-.45 2,-.4", w)
        + G("3.02,-2.45 2.95,-1.8 3.1,-1 2.75,-.45 2,-.4 2.5,-1.1 2.55,-2 2.75,-2.7 3.1,-2.7 3.6,-2.55 4.1,-2.5 3.9,-2.3 3.4,-2.35", s1) + G("4.15,-2.65 3.9,-2.3 3.5,-2.34 3.62,-2.75 3.85,-3.05", "#efc3c8") + F(kreis(3.92, -2.7, .06), "#b98791")
        + G("2.72,-3.9! 3.5,-5.25! 3.2,-3.72!", "#e6bd58") + F("M2.9 -4.22L3.27 -4.05L3.24 -3.9L2.78 -4.01ZM3.13 -4.61L3.35 -4.47L3.31 -4.3L3.02 -4.42Z", "#bf9238")
        + L("M3.02 -3.1Q3.2 -2.93 3.42 -3.08M3.06 -3.04L2.94 -2.93M3.2 -2.99L3.17 -2.85M3.35 -3.03L3.4 -2.89", "#4a434b", .075)
        // Mähne
        + G("2.75,-4.1 2.3,-4 1.85,-3.45 1.7,-2.8 1.25,-2.3 1.35,-1.7 1.1,-1.2 1.6,-1.05 1.95,-1.6 2.05,-2.3 2.25,-3.1 2.6,-3.55", blau) + G("2.9,-4.05 2.45,-3.85 2.05,-3.3 1.9,-2.6 1.6,-2.15 1.65,-1.55 1.95,-1.6 2.15,-2.35 2.4,-3.05 2.75,-3.45", flieder) + G("3.05,-3.95 2.75,-3.95 2.35,-3.45 2.15,-2.8 1.95,-2.3 2.15,-2.1 2.4,-2.6 2.65,-3.1 3,-3.45", rosa) + G("2.42,-3.72! 2.3,-4.6! 2.86,-4!", w) + G("2.52,-3.86! 2.42,-4.36! 2.72,-4.02!", "#efc3c8")
        + wasserlinie(-2.6, 2.7, .08), 3.4, 0, 1.3), 3.5, 34), 9),
      css: `.fu-einhornring-hand{animation:fu-einhornring-hand 7s ease-in-out infinite}@keyframes fu-einhornring-hand{0%,22%,62%,100%{transform:rotate(0deg)}28%{transform:rotate(-38deg)}34%{transform:rotate(-14deg)}40%{transform:rotate(-42deg)}48%{transform:rotate(-20deg)}54%{transform:rotate(-34deg)}}` };
  })(),
  // Nur Rücken, Augen und Nase – und eine Ente samt Küken, die nichts ahnen. Erst aus der Nähe sieht man das Ventil: Irgendwer vermisst sein Luftkrokodil.
  (() => {
    const g = "#6c9f62", l = "#93bd7f", s = "#4f7f50", t = "#3b6343";
    const zacken = (a, h) => a.map(([x, y, b = 1]) => `M${f(x - .3 * b)} ${y}L${f(x - .12 * b)} ${f(y - h * b)}Q${f(x + .1 * b)} ${f(y - h * b * .8)} ${f(x + .34 * b)} ${y}Z`).join("");
    return { n: "krokodil", ort: "wasser", platz: "wasser-weg", zeit: "s", stufe: 2,
      bild: fahrt(spiegel(5.2, .7) + kiel(-5.2, 3, .15, 2) + `<g class="fu-wipp" style="--d:2.2s;--h:.14px">` + dreh("fu-pendel", 0, 0,
          // Schwanz, Rücken
          F(zacken([[-5.25, -.5, .6], [-4.8, -.5, .7], [-4.35, -.34, .7]], .5), t) + G("-5.75,-.5! -5.1,-.62 -4.4,-.42 -3.85,.08! -4.9,.08! -5.25,-.25", g) + G("-5.75,-.5! -5.25,-.25 -4.9,.08! -3.85,.08! -4.5,-.16", s)
          + F(zacken([[-2.9, -.62, .8], [-2.3, -.86], [1, -.9], [1.55, -.66, .8]], .5), t) + G("-3.6,.08! -3.2,-.45 -2.2,-.92 -.7,-1.12 .8,-1.02 1.7,-.62 2.05,.08!", g) + G("-3.2,-.45 -2.2,-.92 -.7,-1.12 .8,-1.02 1.35,-.78 .4,-.86 -.9,-.9 -2.1,-.7", l) + G("-3.6,.08! -3.45,-.15 -2,-.34 0,-.4 1.9,-.25 2.05,.08!", s)
          + L("M-1.75 -.62q.25 .2 .5 0M-.95 -.66q.25 .2 .5 0M-.15 -.66q.25 .2 .5 0M.65 -.6q.25 .2 .5 0M-2.2 -.4q.25 .2 .5 0", t, .08)
          // Ventil am Heck
          + `<g transform="translate(-2.68 -.72) rotate(-26)">` + E(0, 0, .36, .1, "#cfc8ba") + F("M-.2 0V-.34H.2V0Q0 .08 -.2 0Z", "#e6e0d4") + F("M.06 -.34H.2V0Q.14 .04 .06 .05Z", "#bdb6a9") + F("M-.28 -.36Q-.28 -.56 0 -.56T.28 -.36Q0 -.28 -.28 -.36Z", "#fbf9f4") + `</g>`
          + am(-.7, -1, .96, ente({ schwimmt: true, gehen: false, s: -1 }))
          // Kopf: Augenhöcker, lange Schnauze, Nasenhöcker
          + G("2.3,.08! 2.35,-.5 2.6,-1 3.05,-1.28 3.45,-1.05 3.7,-.68 4.4,-.52 5,-.55 5.3,-.84 5.7,-.8 5.92,-.45 5.9,.08!", g) + G("2.6,-1 3.05,-1.28 3.45,-1.05 3.7,-.68 4.4,-.52 5,-.55 5.3,-.84 5.7,-.8 5.5,-.62 5.15,-.38 4.3,-.36 3.55,-.46 3.1,-.6", l) + G("2.3,.08! 2.32,-.2 3.4,-.14 4.6,-.16 5.92,-.24 5.9,.08!", s)
          + F("M3.7 -.14l.16 .24l.16 -.24ZM4.3 -.15l.14 .22l.14 -.22ZM4.9 -.17l.16 .25l.16 -.25ZM5.4 -.19l.13 .2l.13 -.2Z", "#fbf9f4") + E(5.52, -.66, .13, .08, t)
          + F(kreis(3.08, -.9, .29), "#f2dc8c") + `<g class="fu-krokodil-blick">` + E(3.12, -.9, .085, .22, "#2c2a2e") + `</g>` + `<path class="fu-krokodil-lid" fill="${s}" d="M2.72 -.84Q2.74 -1.28 3.08 -1.28T3.44 -.84Q3.08 -.98 2.72 -.84Z"/>`
          + `<g class="fu-krokodil-kueken">` + am(4.5, -.46, .62, ente({ farbe: "#f0cf5e", schwimmt: true, gehen: false })) + `</g>`
          + wasserlinie(-3.5, 2, .06) + wasserlinie(2.3, 5.9, .06) + F(welle(-5, -3.8, .06, .2), "#fff", `opacity=".8"`), "--w:.9deg;--d:3.4s") + `</g>`,
        { von: 525, bis: 755, d: 90, v: -40, y: 10 }),
      css: `.fu-krokodil-blick{animation:fu-krokodil-blick 8s ease-in-out infinite}@keyframes fu-krokodil-blick{0%,20%,86%,100%{transform:translate(0,0)}26%,46%{transform:translate(.13px,.03px)}54%,78%{transform:translate(-.16px,-.06px)}}
.fu-krokodil-lid{animation:fu-krokodil-lid 8s ease-in-out infinite}@keyframes fu-krokodil-lid{0%,49%,53%,100%{transform:translate(0,0)}51%{transform:translate(0,.3px)}}
.fu-krokodil-kueken{animation:fu-krokodil-kueken 8s ease-out infinite}@keyframes fu-krokodil-kueken{0%,30%,37%,44%,100%{transform:translate(0,0)}33.5%,40.5%{transform:translate(0,-.28px)}}` };
  })(),
  // Otter auf dem Rücken: klopft mit einem Stein auf die Muschel. Der Riesling dazu steht schon auf dem Bauch und hüpft bei jedem Schlag.
  (() => {
    const g = "#7d5c43", s = "#614532", t = "#4a3427", l = "#9a7656", hell = "#dcc5a6";
    return { n: "otter", ort: "wasser", platz: "wasser-*", stufe: 2,
      bild: aufWasser(treib(spiegel(3.4) + ring(.1, 3.5, "--d:3.6s") + schaukel(
        pendel(-2.2, -.1, S("-2,-.12,.5 -2.8,-.16,.42 -3.6,-.3,.3 -4.3,-.62,.14", s), 5, 1.3)
        + G("-1.8,-.3 -2.15,-.75 -2.2,-1.25 -2.05,-1.5 -1.8,-1.42 -1.55,-1.5 -1.45,-1.2 -1.4,-.6", t) + G("-2.1,-.25 -2.6,-.6 -2.95,-1.1 -2.88,-1.38 -2.6,-1.36 -2.4,-1.5 -2.2,-1.3 -1.95,-.8 -1.6,-.35", s) + L("M-2.72 -1.18L-2.35 -.72M-2.42 -1.28L-2.18 -.78", t, .06)
        + G("-2.45,.1! -2.35,-.4 -1.6,-.86 -.4,-1.08 .8,-1.06 2,-.9 2.6,-.3 2.3,.1!", g) + G("-2.1,-.6 -1.5,-.9 -.4,-1.09 .8,-1.07 1.9,-.92 1.5,-.5 .2,-.32 -1.3,-.36", hell) + G("-2.1,-.6 -1.3,-.36 .2,-.32 1.5,-.5 1.9,-.92! 1.3,-.66 .2,-.52 -1.2,-.56", "#c4aa8a") + G("-2.45,.1! -2.35,-.12 -1,-.1 .6,-.12 2.5,-.16 2.3,.1!", s)
        // Glas
        + `<g class="fu-otter-glas">` + F("M-1.22 -.84h.66l-.2 -.14h-.06l-.02 -.42h-.1l-.02 .42h-.06Z", "#7fa37a") + F("M-1.24 -2.1H-.54Q-.46 -1.4 -.89 -1.36Q-1.32 -1.4 -1.24 -2.1Z", "#eef4f2", `opacity=".8"`) + F("M-1.27 -1.82H-.51Q-.52 -1.4 -.89 -1.36Q-1.26 -1.4 -1.27 -1.82Z", "#e6cf74") + L("M-1.1 -2V-1.66", "#fff", .07) + `</g>`
        // Kopf, schaut aus dem Bild
        + `<g transform="translate(.72 -.14)"><g class="fu-otter-kopf">` + G("1.05,-1.45 1,-1.72 1.22,-1.85 1.45,-1.68|2.6,-1.62 2.86,-1.78 3.02,-1.58 2.88,-1.35", s) + G("1.02,-.9 1.12,-1.45 1.55,-1.82 2.1,-1.88 2.6,-1.65 2.92,-1.15 2.85,-.6 2.5,-.22 1.9,-.1 1.35,-.3", g) + G("1.3,-1.62 1.55,-1.82 2.1,-1.88 2.6,-1.65 2.2,-1.72 1.7,-1.68", l)
          + G("1.02,-.9 1.3,-.72 1.55,-.95 1.95,-.98 2.35,-.95 2.62,-.75 2.9,-.88 2.85,-.6 2.5,-.22 1.9,-.1 1.35,-.3", hell) + G("1.68,-1.12 1.95,-1.18 2.24,-1.12 2.12,-.9 1.95,-.82 1.8,-.9", "#35292a") + L("M1.95 -.84V-.68M1.66 -.64Q1.82 -.54 1.95 -.68Q2.1 -.54 2.26 -.64", "#6b4c3c", .07)
          + `<g class="fu-otter-auge">` + auge(1.5, -1.22, .12) + auge(2.42, -1.2, .12) + `</g>` + L("M1.5 -.72L.82 -.82M1.5 -.6L.86 -.5M2.44 -.72L3.12 -.8M2.44 -.6L3.08 -.46", "#fbf4e8", .05) + `</g></g>`
        // Muschel, Pfoten mit Stein
        + G("-.3,-.98 -.1,-1.28 .3,-1.36 .68,-1.14 .78,-.94 .3,-.88", "#475064") + G("-.16,-1.12 .1,-1.28 .42,-1.3 .62,-1.14 .2,-1.16", "#7f8ba1")
        + `<g class="fu-otter-klopf">` + S("1.2,-.6,.5 1.02,-1.2,.36 .78,-1.72,.34", s) + G("-.1,-1.66 -.02,-2.04 .36,-2.2 .74,-2.02 .8,-1.68 .42,-1.52", "#8f8c8a") + G("-.02,-2.04 .36,-2.2 .74,-2.02 .5,-1.92 .2,-1.94", "#b9b5ae") + S(".55,-.5,.5 .05,-1,.38 -.08,-1.45,.34", g) + G("-.3,-1.5 -.22,-1.8 .04,-1.86 .2,-1.66 .06,-1.4 -.16,-1.34", t) + G(".66,-1.66 .7,-1.92 .94,-1.94 1.06,-1.7 .9,-1.5", t) + `</g>`
        + wasserlinie(-2.4, 3.1, .06), 2.8, 0, 1.2), 3.6, 36), 9, 1.1),
      css: `.fu-otter-klopf{transform-box:fill-box;transform-origin:100% 100%;animation:fu-otter-klopf 5s ease-in infinite}@keyframes fu-otter-klopf{0%,12%,24%,36%{transform:translate(0,.22px) rotate(-3deg)}6%,18%,30%{transform:translate(0,-.3px) rotate(5deg)}46%,94%{transform:translate(0,-.12px) rotate(3deg)}100%{transform:translate(0,.22px) rotate(-3deg)}}
.fu-otter-glas{animation:fu-otter-glas 5s ease-out infinite}@keyframes fu-otter-glas{0%,7%,12%,19%,24%,31%,36%,45%,100%{transform:translate(0,0)}3%,15%,27%,39%{transform:translate(0,-.16px)}}
.fu-otter-auge{transform-box:fill-box;transform-origin:50% 50%;animation:fu-otter-auge 5s linear infinite}@keyframes fu-otter-auge{0%,2%,60%,62%,64%,98%,100%{transform:scale(1,1)}1%,62.5%{transform:scale(1,.12)}}
.fu-otter-kopf{transform-box:fill-box;transform-origin:50% 100%;animation:fu-otter-kopf 5s ease-in-out infinite}@keyframes fu-otter-kopf{0%,40%,100%{transform:rotate(-5deg)}54%,84%{transform:rotate(4deg)}}` };
  })(),
  // Kormoran trocknet seine Flügel: steht still, schüttelt sie ab und zu aus und schaut sich um. Wo ohnehin gerade Wäsche hängt, hängt eine Socke mit.
  (() => {
    const g = "#3a383f", s = "#2c2a30", l = "#5c5862", b = "#7b7480";
    const fluegel = `.3,-4.55 .9,-4.8 1.55,-5.2 1.95,-5.1 2.3,-4.5 2.6,-3.6 2.62,-2.95! 2.34,-3.3! 2.2,-2.72! 1.94,-3.22! 1.76,-2.72! 1.5,-3.24! 1.3,-2.84! 1.08,-3.34! .84,-3.06! .4,-3.5`;
    const seite = (r, v) => pendel(r * .4, -4.4, `<g class="fu-kormoran-aus" style="--w:${r * 8}deg;transform-box:view-box;transform-origin:${r * .4}px -4.4px">` + F(K(fluegel, r), s) + F(K(".3,-4.55 .9,-4.8 1.55,-5.2 1.95,-5.1 2.2,-4.7 2.28,-4.3 1.9,-4 1.4,-3.9 .9,-3.75 .4,-3.7", r), g)
        + F(K(".35,-4.5 .9,-4.75 1.55,-5.14 1.88,-5.05 2.02,-4.72 1.6,-4.55 1.05,-4.35 .45,-4.1", r), l) + L(`M${f(r * 1.95)} -4.15L${f(r * 2.32)} -3.3M${f(r * 1.6)} -3.9L${f(r * 1.9)} -3.2M${f(r * 1.2)} -3.8L${f(r * 1.48)} -3.2M${f(r * .8)} -3.7L${f(r * 1.06)} -3.3`, l, .06)
        + (r < 0 ? pendel(-1.76, -2.8, G("-1.96,-2.7! -1.5,-2.7! -1.52,-1.95 -1.5,-1.72 -1.66,-1.6 -2.2,-1.58 -2.36,-1.72 -2.24,-1.88 -1.98,-2", "#f2ece0") + G("-1.96,-2.54! -1.51,-2.54! -1.51,-2.36! -1.96,-2.36!|-1.97,-2.16! -1.51,-2.16! -1.52,-1.98! -1.98,-1.98!|-2.06,-1.58 -2.36,-1.72 -2.24,-1.88 -2.04,-1.8", "#c8102e") + F("M-1.82 -2.9h.18v.36h-.18Z", "#c49a67"), 7, 1.1) : "") + `</g>`, 1.5, 2.3, v);
    return { n: "kormoran", ort: "wasser", platz: "wasser-*", wetter: "sbr",
      bild: aufWasser(F(`M-.5 .1Q0 .3 .5 .1L.42 .9Q.1 .7 -.1 1.1Q-.3 .7 -.42 .9Z`, "#1f4666", `opacity=".16"`) + ring(0, 1.4)
        // Dalben: Holz mit Eisenband, Algen, oben weiß gekleckert
        + F("M-.46 -2.34V.1Q0 .26 .46 .1V-2.34Z", "#8a6a4e") + F("M-.46 -2.34V.1Q-.3 .17 -.14 .18V-2.3Z", "#6d5140") + F("M.2 -2.3V.17L.28 .16V-2.3ZM-.3 -2V-.9h.05V-2Z", "#6d5140") + E(0, -2.34, .46, .15, "#a98a68") + F("M-.47 -1.5Q0 -1.34 .47 -1.5V-1.26Q0 -1.1 -.47 -1.26Z", "#6b6a70") + F("M-.46 -.55Q-.36 -.7 -.26 -.46Q-.14 -.2 -.02 -.36Q.1 -.56 .2 -.36Q.32 -.2 .46 -.42V.1Q0 .26 -.46 .1Z", "#6f8458")
        + F("M-.42 -2.4Q0 -2.56 .42 -2.38L.4 -2Q.34 -1.7 .28 -2.05Q.16 -2.2 .1 -1.95Q.04 -1.75 -.02 -2.12Q-.2 -2.2 -.3 -2.02Q-.4 -2.1 -.42 -2.4Z", "#f1ece2") + F(welle(-.75, .8, .14, .18), "#fff", `opacity=".85"`)
        + F("M-.42 -2.3Q-.3 -2.55 -.2 -2.62L-.14 -2.9H0L-.04 -2.3ZM.42 -2.3Q.3 -2.55 .2 -2.62L.14 -2.9H0L.04 -2.3Z", "#4a464a")
        + seite(-1, 0) + seite(1, -.7)
        + G("0,-4.95 -.42,-4.68 -.56,-4 -.5,-3.2 -.26,-2.68 0,-2.56 .26,-2.68 .5,-3.2 .56,-4 .42,-4.68", g) + G("-.42,-4.68 -.56,-4 -.5,-3.2 -.26,-2.68 0,-2.56 -.2,-3.2 -.2,-4.1", s) + G(".12,-4.6 .34,-4.3 .38,-3.6 .2,-3.2 .08,-3.8", l)
        + `<g class="fu-kormoran-kopf">` + S("0,-4.55,.62 .14,-5.15,.38 -.04,-5.6,.31 .06,-6,.34", g) + S("-.16,-4.6,.24 0,-5.15,.12 -.17,-5.6,.1", s) + G("-.14,-6 0,-6.34 .34,-6.4 .62,-6.22 .6,-5.98 .3,-5.8 0,-5.82", g)
          + G(".14,-6.02 .46,-6.12 .68,-6 .5,-5.82 .2,-5.78", "#f3eee2") + G(".4,-6.12 .68,-6.16 .84,-5.98 .56,-5.9", "#e2a63d") + G(".56,-6.24! 1.1,-6.15 1.52,-6.13 1.64,-5.98 1.58,-5.8! 1.46,-6 .6,-6.02!", "#b9b1a0") + G(".58,-6.06! 1.2,-6.06 1.48,-6.02 1.2,-5.96 .6,-5.9!", "#857d70") + F(kreis(.4, -6.2, .085), "#6fb3a4") + F(kreis(.41, -6.2, .045), "#1f1d20") + `</g>`, 9, 1.1),
      css: `.fu-kormoran-aus{animation:fu-kormoran-aus 7s ease-in-out infinite}@keyframes fu-kormoran-aus{0%,34%,58%,100%{transform:rotate(0deg)}38%,46%,54%{transform:rotate(var(--w))}42%,50%{transform:rotate(calc(var(--w) * -.5))}}
.fu-kormoran-kopf{transform-box:view-box;transform-origin:0px -5px;animation:fu-kormoran-kopf 9s ease-in-out infinite}@keyframes fu-kormoran-kopf{0%,38%,66%,100%{transform:scale(1,1)}41%,63%{transform:scale(-1,1)}}` };
  })(),
  // Haubentaucher mit Küken auf dem Rücken. Zum Fischen setzt er sie kurz ab, taucht weg, kommt dahinter wieder hoch und holt sie mit dem Fang ab.
  (() => {
    const r = "#6b584a", rd = "#54443a", fl = "#a67a57", w = "#f8f4ea", ws = "#d9d5cf", haube = "#35302f", krause = "#b5632f";
    const kueken = (x, v) => `<g transform="translate(${x} 0)"><g class="fu-haubentaucher-kueken" style="animation-delay:${f(v - 11)}s">` + G("-.3,.08 -.64,-.06 -.72,-.34 -.45,-.55 .05,-.58 .36,-.4 .4,-.1 .15,.08", "#8d8078") + G("-.3,.08 -.64,-.06 -.7,-.2 -.2,-.08 .4,-.14 .15,.08", "#776b64") + L("M-.55 -.3Q-.2 -.46 .2 -.36M-.5 -.14Q-.1 -.28 .3 -.2", "#d8cfc2", .07)
      + G("-.02,-.45 0,-.85 .22,-1.08 .52,-1 .6,-.78 .46,-.56 .3,-.4", "#efe8db") + L("M.06 -.86Q.24 -1.06 .5 -.92M.1 -.64Q.26 -.82 .44 -.74", "#54483f", .075) + G(".56,-.86! .9,-.76! .56,-.68!", "#e59b88") + F(kreis(.42, -.84, .05), "#2c2a2e") + `</g></g>`;
    const eltern = G("-2.35,-.5! -1.75,-.78 -.9,-1.06 .1,-1.08 1,-.9 1.6,-.5 1.75,.1! -1.95,.1!", r) + G("-1.6,-.72 -.9,-.98 .1,-1.02 .9,-.82 .3,-.72 -.7,-.72", misch(r, "#fff3e2", .2)) + G("-2.35,-.5! -1.6,-.42 -.4,-.5 .7,-.42 1.7,-.3 1.75,.1! -1.95,.1!", fl) + G("-2.1,-.14! -.5,-.18 .8,-.12 1.72,-.1 1.75,.1! -1.95,.1!", misch(fl, "#3a2f2c", .3)) + L("M-1.3 -.36l.34 .08M-.6 -.4l.34 .08M.1 -.36l.34 .08", "#d3ab84", .09)
      // Hals, Brust
      + G(".62,-.8 1,-1.45 1.02,-2.1 1.1,-2.7 1.5,-2.75 1.6,-2.3 1.55,-1.6 1.85,-.9 1.9,-.35 1.76,.1! 1,.1!", w) + G(".62,-.8 1,-1.45 1.02,-2.1 1.1,-2.7 1.24,-2.7 1.2,-2 1.2,-1.4 1,-.7", rd) + G(".9,-.35 1.3,-.5 1.88,-.5 1.76,.1! 1,.1!", ws)
      + `<g class="fu-haubentaucher-fisch"><g transform="translate(2.75 -3) rotate(82) scale(.5)">${fisch({ farbe: "#8fa9b8", schwimmt: false })}</g></g>`
      // Krause, Kopf, Haube, Schnabel
      + G("1.3,-3.45 .95,-3.3 .72,-2.9 .78,-2.5 1.1,-2.32 1.45,-2.35 1.72,-2.6 1.85,-2.95", krause) + G("1.1,-3.4 .84,-3.14 .68,-2.8 .76,-2.46 1,-2.3 1.2,-2.3 .98,-2.6 .96,-2.95", haube) + G("1.2,-3.35 1.55,-3.58 1.9,-3.5 2.12,-3.2 2,-2.95 1.7,-2.78 1.42,-2.86 1.22,-3.05", w)
      + G("2.08,-3.28 1.9,-3.6 1.6,-3.78 1.62,-4.25! 1.28,-3.85 1.02,-4.2! .9,-3.9 1,-3.5 1.2,-3.22 1.55,-3.36", haube) + G("1.96,-3.36! 3.15,-3.02! 1.98,-3!", "#df9282") + G("1.98,-3.14! 3.15,-3.02! 1.98,-3!", "#b96c61") + L("M1.78 -3.2L2.02 -3.18", haube, .07) + F(kreis(1.7, -3.2, .12), "#c8102e") + F(kreis(1.72, -3.2, .055), "#2c2a2e");
    return { n: "haubentaucher", ort: "wasser", platz: "wasser-*", zeit: "fs",
      bild: aufWasser(treib(spiegel(2.2) + ring(1.9, 1.9, "", "fu-haubentaucher-ring") + ring(-3.1, 2.2, "animation-delay:-7.5s", "fu-haubentaucher-ring")
        + ueberWasser("haubentaucher", `<g class="fu-haubentaucher-weg"><g class="fu-haubentaucher-tauch">${eltern}</g></g>`) + `<g class="fu-haubentaucher-weg">` + `<g class="fu-haubentaucher-saum">` + wasserlinie(-2, 1.9, .06) + `</g></g>`
        + kueken(-.95, 0) + kueken(-.05, .2) + F(welle(-1.85, .55, .04, .3), "#fff", `class="fu-haubentaucher-platz"`), 3, 34), 9, 1.15),
      css: `.fu-haubentaucher-weg{animation:fu-haubentaucher-weg 15s ease-in-out -11s infinite}@keyframes fu-haubentaucher-weg{0%,13%{transform:translate(0,0)}17%{transform:translate(1px,0)}18%{transform:translate(1px,0)}32%,42%{transform:translate(-4.2px,0)}60%,100%{transform:translate(0,0)}}
.fu-haubentaucher-tauch{transform-box:view-box;transform-origin:0px 0px;animation:fu-haubentaucher-tauch 15s ease-in-out -11s infinite}@keyframes fu-haubentaucher-tauch{0%,11%{transform:translate(0,0) rotate(0deg)}13%{transform:translate(0,-.35px) rotate(8deg);animation-timing-function:ease-in}18%{transform:translate(0,4.4px) rotate(80deg)}22%,32.5%{transform:translate(0,5.4px) rotate(-14deg);animation-timing-function:ease-out}36%{transform:translate(0,-.15px) rotate(-3deg)}38%,100%{transform:translate(0,0) rotate(0deg)}}
.fu-haubentaucher-saum{animation:fu-haubentaucher-saum 15s linear -11s infinite}@keyframes fu-haubentaucher-saum{0%,15%{opacity:1}17%,34%{opacity:0}37%,100%{opacity:1}}
.fu-haubentaucher-platz{animation:fu-haubentaucher-platz 15s linear -11s infinite}@keyframes fu-haubentaucher-platz{0%,14%{opacity:0}16%,55%{opacity:.9}57%,100%{opacity:0}}
.fu-haubentaucher-fisch{animation:fu-haubentaucher-fisch 15s linear -11s infinite}@keyframes fu-haubentaucher-fisch{0%,24%{opacity:0}25%,55%{opacity:1}56%,100%{opacity:0}}
.fu-haubentaucher-kueken{animation:fu-haubentaucher-kueken 15s ease-in-out -11s infinite}@keyframes fu-haubentaucher-kueken{0%,11%{transform:translate(0,-.84px)}15%{transform:translate(0,.04px)}20%,28%,36%,44%{transform:translate(0,-.06px)}24%,32%,40%,55%{transform:translate(0,.04px)}58%{transform:translate(0,-1.35px)}61%,100%{transform:translate(0,-.84px)}}
.fu-haubentaucher-ring{transform-box:fill-box;transform-origin:50% 50%;animation:fu-haubentaucher-ring 15s ease-out -11s infinite}@keyframes fu-haubentaucher-ring{0%,15%{transform:scale(.2);opacity:0}16%{opacity:.95}28%,100%{transform:scale(1.5);opacity:0}}` };
  })(),
  // Ein Seehund hat sich verirrt: taucht mit dem Stadtplan auf, schaut nach links, nach rechts, in den Plan – und ist wieder weg
  (() => {
    const g = "#949da5", s = "#747d88", l = "#b6bdc1", h = "#dcdcd6", d = "#2c2a2e";
    const plan = `<g transform="translate(2.75 -1.35) rotate(8)">` + F("M-1.15 -.8L-.4 -.62V.72L-1.15 .52ZM.35 -.82L1.1 -.6V.74L.35 .5Z", "#f8f4ea") + F("M-.4 -.62L.35 -.82V.5L-.4 .72Z", "#dfd9cc") + F("M-1.15 .1L-.4 .02L.35 -.34L1.1 -.3V-.02L.35 -.04L-.4 .32L-1.15 .36Z", "#8db6d3") + L("M-1 -.5L-.55 -.1M-.2 -.45L.15 -.2M.5 .2L.95 .4M-.9 .1V-.35M.6 -.35L.9 -.45", "#c3b79f", .07) + F("M.72 .2Q.44 -.1 .44 -.28A.28 .28 0 0 1 1 -.28Q1 -.1 .72 .2Z", "#c8102e") + F(kreis(.72, -.28, .1), "#f8f4ea") + `</g>`;
    return { n: "seehund", ort: "wasser", platz: "wasser-*", stufe: 3,
      bild: aufWasser(ring(0, 2.5) + `<g class="fu-seehund-saum">` + F(welle(-2.2, 2.3, .3, .3) + welle(-1.1, 1.2, .75, .2), "#1f4666", `opacity=".16"`) + `</g>`
        + ueberWasser("seehund", `<g class="fu-seehund-auf">`
          + G("-1.9,3.6! -1.75,.1 -1.4,-.85 -1.28,-1.55 -.95,-2.1 -.45,-2.38 0,-2.44 .45,-2.38 .95,-2.1 1.28,-1.55 1.4,-.85 1.75,.1 1.9,3.6!", g) + G("-1.28,-1.55 -.95,-2.1 -.45,-2.38 0,-2.44 .45,-2.38 .9,-2.12 .2,-2.14 -.6,-1.95", l)
          + G("-1.9,3.6! -1.75,.1 -1.42,-.8 -1,-.55 0,-.3 1,-.55 1.42,-.8 1.75,.1 1.9,3.6!", s) + G("-1.1,3.6! -1.05,.2 -.6,-.3 0,-.38 .6,-.3 1.05,.2 1.1,3.6!", h)
          + F([[-1.42, -.2, .13, .09], [1.36, -.24, .12, .08], [-1.02, -1.5, .1, .07], [1, -1.62, .11, .08], [-.3, -2.18, .12, .07], [.28, -2.24, .09, .05], [.66, -1.98, .08, .06], [-.72, -1.96, .09, .07], [-.5, .0, .09, .06], [.42, -.06, .1, .06]].map(a => kreis(...a)).join(""), "#65707b")
          + `<g class="fu-seehund-blick">` + G("-.72,-.98 -.6,-1.28 -.2,-1.42 0,-1.36 .2,-1.42 .6,-1.28 .72,-.98 .5,-.68 .15,-.64 0,-.7 -.15,-.64 -.5,-.68", h) + G("-.16,-.64 0,-.7 .16,-.64 .12,-.52 0,-.46 -.12,-.52", "#b4b0ab") + `<g class="fu-seehund-auge">` + F(kreis(-.66, -1.58, .25, .27) + kreis(.66, -1.58, .25, .27), d) + F(kreis(-.58, -1.68, .08) + kreis(.74, -1.68, .08), "#fdfcf9") + `</g>`
            + G("-.24,-1.36 0,-1.42 .24,-1.36 .12,-1.16 0,-1.1 -.12,-1.16", d) + L("M0 -1.12V-.9M-.3 -.78Q-.08 -.74 0 -.9Q.08 -.74 .3 -.78", "#5b5553", .07) + F([-.5, -.38, -.28, .5, .38, .28].map((x, i) => kreis(x, -1.02 + i % 3 % 2 * .14, .035)).join(""), "#8c867f")
            + L("M-.5 -1.04Q-1 -1.16 -1.5 -1.06M-.44 -.92Q-1 -.92 -1.4 -.7M.5 -1.04Q1 -1.16 1.5 -1.06M.44 -.92Q1 -.92 1.4 -.7", "#fbf9f4", .05) + `</g>`
          // Flosse mit dem Stadtplan
          + `<g class="fu-seehund-plan">${plan}` + G("1.2,.9 1.4,.1 1.7,-.45 2.1,-.95 2.42,-1.1 2.5,-.82 2.72,-.9 2.74,-.62 2.9,-.5 2.66,-.1 2.2,.5 1.9,1.2", s) + G("1.7,-.45 2.1,-.95 2.42,-1.1 2.5,-.82 2.2,-.5 1.8,.1", g) + `</g></g>`) + `<g class="fu-seehund-saum">` + wasserlinie(-2, 2.5, .06) + `</g>`, 9, 1.2),
      css: `.fu-seehund-auf{animation:fu-seehund-auf 11s ease-in-out infinite}@keyframes fu-seehund-auf{0%,8%{transform:translate(0,3.6px)}15%{transform:translate(0,-.2px)}18%,42%,66%{transform:translate(0,0)}30%,54%,78%{transform:translate(0,.12px)}86%,100%{transform:translate(0,3.6px)}}
.fu-seehund-saum{animation:fu-seehund-saum 11s linear infinite}@keyframes fu-seehund-saum{0%,9%,84%,100%{opacity:0}13%,79%{opacity:1}}
.fu-seehund-blick{animation:fu-seehund-blick 11s ease-in-out infinite}@keyframes fu-seehund-blick{0%,19%,76%,100%{transform:translate(0,0)}23%,30%{transform:translate(-.3px,.02px)}35%,41%{transform:translate(.28px,.02px)}46%,68%{transform:translate(.3px,.2px)}}
.fu-seehund-auge{transform-box:fill-box;transform-origin:50% 50%;animation:fu-seehund-auge 11s linear infinite}@keyframes fu-seehund-auge{0%,31.5%,33.5%,42.5%,44.5%,69%,71%,100%{transform:scale(1,1)}32.5%,43.5%,70%{transform:scale(1,.1)}}
.fu-seehund-plan{transform-box:view-box;transform-origin:1.5px 0px;animation:fu-seehund-plan 11s ease-in-out infinite}@keyframes fu-seehund-plan{0%,42%,72%,100%{transform:rotate(4deg)}47%,66%{transform:rotate(-7deg)}}` };
  })(),
  // Delfine (ganz selten): Der große bringt die Zeitung, der kleine will auch
  (() => {
    const DELFIN = dreh("fu-delfin-fluke", -2.75, .6, G("-2.6,.4 -3.3,.48 -4.05,.2! -3.8,.85 -3.35,1.05 -3.45,1.72! -2.95,1.3 -2.5,.8", "#55697c")) + G(".65,-.85! .2,-1.45 -.5,-1.85! -.4,-1.3 -.5,-.85!", "#55697c")
      + G("3.6,.58 2.95,.22 2.72,-.3 2,-.78 .5,-1.1 -1,-.94 -2.2,-.32 -3.05,.5! -2.8,.85! -2,.46 -1,.5 .2,.86 1.4,.98 2.4,.88 3,.82 3.56,.78", "#9fb0bd") + G("3.55,.56 2.95,.22 2.72,-.3 2,-.78 .5,-1.1 -1,-.94 -2.2,-.32 -3.05,.5! -2.1,-.06 -1,-.42 .3,-.42 1.5,-.18 2.3,.02", "#647a8e") + G("-1.6,-.62 -.9,-.86 .5,-1.02 1.95,-.7 1,-.74 0,-.78 -.9,-.68", "#8296a8")
      + G("3.56,.78 3,.82 2.4,.88 1.4,.98 .2,.86 -1,.5 -1.8,.44 -.6,.3 .6,.46 1.8,.58 2.7,.52", "#eceff0") + G("1.5,.42! 1.15,1.05 .55,1.55! .6,1 .85,.42!", "#55697c") + L("M3.45 .68Q2.85 .68 2.4 .42", "#4b5c6c", .07) + auge(2.14, .1, .1);
    const ZEITUNG = `<g transform="translate(3.35 .7) rotate(-62)">` + F("M-1.05 -.27H.95Q1.1 0 .95 .27H-1.05Z", "#f8f4ea") + F("M-1.05 .06H1.02Q1.02 .2 .95 .27H-1.05Z", "#d5cfc3") + E(-1.05, 0, .11, .27, "#c3bcb0") + L("M-.75 -.12H-.3M.42 -.12H.8M-.75 .03H-.35", "#9a958d", .06) + F("M-.16 -.28H.22V.28H-.16Z", "#c8102e") + `</g>` + G("3.6,.58 3.3,.36 2.95,.24 2.9,.5 3.3,.66 3.56,.7", "#647a8e");
    const KRONE = F("M-1.15 .08Q-1.35 -.5 -1.75 -.72Q-1.15 -.66 -.78 -.3Q-.72 -.95 -1 -1.5Q-.42 -1 -.3 -.38Q-.12 -1.1 .08 -2Q.28 -1.1 .34 -.38Q.55 -.95 1.05 -1.35Q.82 -.8 .8 -.28Q1.2 -.6 1.7 -.62Q1.3 -.4 1.15 .08Q0 .3 -1.15 .08Z" + kreis(-1.5, -1.5, .13) + kreis(-.45, -1.9, .1) + kreis(.62, -2.1, .14) + kreis(1.55, -1.15, .11), "#fff", `opacity=".92"`);
    const D = 7.5, PLATSCH = [[-3.3, -6.9, 1.15], [3.3, -5.3, 1.15], [-5.3, -5.8, .8], [.7, -4.3, .8]];
    return { n: "delfin", ort: "wasser", platz: "wasser-*", stufe: 3, zeit: "fs",
      bild: aufWasser(PLATSCH.map(([x, v, g]) => ring(x, 1.9 * g, `animation-delay:${v}s`, "fu-delfin-ring")).join("") + F(welle(-2.8, 2.9, .5, .62) + welle(-1.5, 2.2, 1.15, .36), "#1f4666", `class="fu-delfin-schatten"`)
        + ueberWasser("delfin", `<g class="fu-delfin-klein" style="--v:1.05s"><g transform="scale(.66)">${DELFIN}</g></g><g class="fu-delfin-gross">${DELFIN}${ZEITUNG}</g>` + PLATSCH.map(([x, v, g]) => `<g transform="translate(${x} 0) scale(${g})"><g class="fu-delfin-platsch" style="animation-delay:${v}s">${KRONE}</g></g>`).join("")), 10),
      css: `.fu-delfin-gross{animation:fu-delfin-gross ${D}s linear infinite}@keyframes fu-delfin-gross{${bogen(-3.3, 3.5, 3.6, 1.2, 28, 58, 5.4)}}.fu-delfin-klein{animation:fu-delfin-klein ${D}s linear infinite}@keyframes fu-delfin-klein{${bogen(-5.3, .9, 2.4, 1, 42, 69, 4.6)}}
.fu-delfin-fluke{animation:fu-delfin-fluke ${D}s ease-in-out var(--v,0s) infinite}@keyframes fu-delfin-fluke{0%,27%{transform:rotate(-20deg)}34%{transform:rotate(16deg)}42%{transform:rotate(-8deg)}50%{transform:rotate(10deg)}58%,100%{transform:rotate(-20deg)}}
.fu-delfin-schatten{animation:fu-delfin-schatten ${D}s linear infinite}@keyframes fu-delfin-schatten{0%,28%{transform:translate(-2.6px,0) scale(.5,1);opacity:0}35%{opacity:.15}55%{opacity:.15}62%,100%{transform:translate(1.6px,0) scale(.9,1);opacity:0}}
.fu-delfin-ring{transform-box:fill-box;transform-origin:50% 50%;animation:fu-delfin-ring ${D}s ease-out infinite}@keyframes fu-delfin-ring{0%,21%{transform:scale(.2);opacity:0}23%{opacity:.95}42%,100%{transform:scale(1.5);opacity:0}}
.fu-delfin-platsch{animation:fu-delfin-platsch ${D}s ease-out infinite}@keyframes fu-delfin-platsch{0%,20%{transform:scale(.5,.1);opacity:0}21%{opacity:1}25%{transform:scale(1,1);opacity:1;animation-timing-function:ease-in}31%,100%{transform:scale(1.25,.15);opacity:0}}`,
      kalender: { zeit: 3.45 } };                                                   // im Kalender: beide in der Luft
  })(),
  // Möwe auf der Eisscholle (im Winter): Sie starrt ins Loch. Der Fisch schaut derweil aus dem anderen.
  (() => {
    const oben = "#fdfcf9", kante = "#b5cede", tief = "#8db0c6", dunkel = "#5d88a3";
    const loch = (x, y, r) => E(x, y, r, r * .3, "#a9c5d6") + E(x, y + .05, r * .86, r * .22, dunkel);
    const FISCH = G("-.44,.1! -.98,-.1 -.86,-.34! -1,-.56! -.74,-.68! -.76,-.92! -.38,-.86!", "#56758a") + G("-.46,1! -.54,-.1 -.44,-.74 -.1,-1.18 .3,-1.38 .86,-1.4! .7,-1.2! .84,-1.02! .58,-.68 .5,-.2 .48,1!", "#7b9bae") + G(".48,1! .5,-.2 .58,-.68 .84,-1.02! .5,-.94 .24,-.6 .14,-.1 .14,1!", "#f1efe8")
      + G("-.3,1! -.34,-.1 -.26,-.6 -.1,-.5 -.1,-.1 -.04,1!", "#d8a79c") + G("-.02,-.98 .12,-.62 .02,-.24 .14,-.24 .28,-.6 .14,-.98", "#56758a") + L("M.72 -1.2Q.6 -1.16 .5 -1.2", "#56758a", .06) + E(.24, -1.1, .17, .18, "#fdf6dc") + F(kreis(.29, -1.09, .1), "#2c2a2e") + F(kreis(-.3, -.74, .05) + kreis(-.14, -1, .045) + kreis(-.38, -.4, .045), "#56758a");
    const tier = `<use href="#fu-eisscholle-tier"/>`;
    return { n: "eisscholle", ort: "wasser", platz: "wasser-weg", zeit: "w", wetter: "nsb",
      bild: fahrt(`<defs><g id="fu-eisscholle-tier"><g transform="scale(1.25)">${moewe(1)}</g></g><clipPath id="fu-eisscholle-fuss"><path d="M-.3 -.5H.8V.4H-.3Z"/></clipPath><clipPath id="fu-eisscholle-leib"><path d="M-3 -4H3V-.43H-3Z"/></clipPath></defs>` + spiegel(4.1, .8) + `<g transform="translate(-5.9 .35)"><g class="fu-wipp" style="--d:1.9s;--h:.22px">` + F("M-1.35 -.2L-.95 .24H.9L1.35 -.14L.6 -.02L-.5 .02Z", tief) + F("M-.5 .02L-.5 .24H.9L1.35 -.14L.6 -.02Z", kante) + F("M-1.35 -.2L-.7 -.5L.5 -.54L1.35 -.14L.6 -.02L-.5 .02Z", oben) + `</g></g>`
        + `<g class="fu-wipp" style="--d:2.6s;--h:.14px">` + dreh("fu-pendel", 0, 0,
          // was unter Wasser liegt, schimmert durch
          F("M-3.5 .2L-2.6 .8L-.6 1.12L1.8 1L3.1 .6L3.7 .1Z", "#eaf6fa", `opacity=".5"`)
          + F("M-3.85 -.62L-3.5 .1L-2.7 .24L-.9 .34L1 .32L2.8 .2L3.55 0L3.85 -.55L2.7 -.18L.9 .0L-1.1 -.04L-2.9 -.2Z", kante) + F("M-3.85 -.62L-3.5 .1L-2.7 .24L-2.9 -.2ZM-1.1 -.04L-.9 .34L1 .32L.9 0ZM2.7 -.18L2.8 .2L3.55 0L3.85 -.55Z", tief) + F("M-2.9 -.2L-1.1 -.04L-1.06 .06L-2.86 -.1ZM.9 0L2.7 -.18L2.72 -.08L.92 .1Z", "#dcebf3")
          + F("M-3.85 -.62L-2.9 -1.02L-1.5 -1.12L-.2 -1.3L1.5 -1.16L2.9 -1.06L3.85 -.55L2.7 -.18L.9 0L-1.1 -.04L-2.9 -.2Z", oben) + F("M-3.85 -.62L-2.9 -1.02L-1.5 -1.12L-1.9 -.96L-2.8 -.86L-3.2 -.62ZM1.1 -.2L2.5 -.34L3.3 -.64L3.85 -.55L2.7 -.18L.9 0Z", "#dfe8ef") + L("M-.5 -.05L-.35 -.3L-.62 -.5M1.9 -1.1L2.1 -.95L1.95 -.84", "#bccfdb", .07)
          // verwehter Schnee am Rand
          + G("1.9,-1.02! 2.3,-1.26 2.75,-1.3 3.15,-1.1 3.55,-.72 2.9,-.82", "#fdfcf9") + G("1.9,-1.02! 2.4,-1.06 2.9,-1.02 3.55,-.72 2.9,-.82", "#cfdbe5")
          + loch(-2.35, -.6, .6) + loch(2.08, -.52, .66)
          + `<clipPath id="fu-eisscholle-loch"><path d="M-4 -6H-.5V-.58H-1.83A.52 .12 0 0 1 -2.87 -.58H-4Z"/></clipPath><g clip-path="url(#fu-eisscholle-loch)"><g class="fu-eisscholle-fisch"><g transform="translate(-2.36 -.5) scale(.9)">${FISCH}</g></g></g>` + `<g class="fu-eisscholle-flosse">` + G("-1.98,-.74 -1.7,-.84 -1.44,-.68 -1.5,-.46 -1.8,-.52", "#56758a") + L("M-1.86 -.68L-1.58 -.6", "#8fabbb", .05) + `</g>`
          + `<g transform="translate(.66 -.5)">` + E(.05, 0, 1, .12, "#8fa9bb", `opacity=".5"`) + `<g clip-path="url(#fu-eisscholle-fuss)">${tier}</g><g class="fu-eisscholle-moewe"><g clip-path="url(#fu-eisscholle-leib)">${tier}</g></g></g>` + wasserlinie(-3.6, 3.6, .24), "--w:1deg;--d:3.8s") + `</g>`,
        { von: 520, bis: 760, d: 110, v: -50, y: 8 }),
      css: `.fu-eisscholle-moewe{transform-box:view-box;transform-origin:.05px -.5px;animation:fu-eisscholle-moewe 8s ease-in-out infinite}@keyframes fu-eisscholle-moewe{0%,6%{transform:rotate(0deg)}13%,34%{transform:rotate(20deg)}38%{transform:rotate(27deg)}42%,58%{transform:rotate(20deg)}66%,100%{transform:rotate(0deg)}}
.fu-eisscholle-fisch{animation:fu-eisscholle-fisch 8s ease-in-out infinite}@keyframes fu-eisscholle-fisch{0%,16%,62%,100%{transform:translate(0,1.5px)}22%,40%{transform:translate(0,-.16px)}26%,36%,46%,52%{transform:translate(0,0)}}
.fu-eisscholle-flosse{animation:fu-eisscholle-flosse 8s linear infinite}@keyframes fu-eisscholle-flosse{0%,22%,55%,100%{opacity:0}24%,54%{opacity:1}}`,
      kalender: { zeit: 3.3 } };                                                    // im Kalender: Möwe und Fisch zugleich
  })(),
  // Schildkröte sonnt sich auf Treibholz, die Hinterbeine weit ausgestreckt: schiebt langsam den Kopf heraus und zieht ihn wieder ein. Oben wohnt noch jemand.
  (() => {
    const h = "#8d6d50", hl = "#ab8d6b", hs = "#6c5340", p = "#4d5c43", feld = "#6f8258", feldl = "#8fa070", rand = "#a9a865", haut = "#77895a", hauts = "#5b6b47", gelb = "#d9c877";
    const schnecke = `<g class="fu-schildkroete-schnecke"><g transform="translate(-.55 -2.2) rotate(-6)">` + G("-.72,.06! -.4,-.14 .1,-.16 .42,-.3 .5,-.58 .72,-.62 .8,-.42 .68,-.1 .4,.07!", "#d8c3a2") + L("M.58 -.58L.52 -.9M.7 -.58L.84 -.86", "#c2aa86", .055) + F(kreis(-.12, -.42, .44, .42), "#b9774a") + F(kreis(-.06, -.4, .31, .29), "#d69a66") + F(kreis(-.06, -.37, .19, .18), "#b9774a") + F(kreis(-.04, -.37, .09), "#d69a66") + `</g></g>`;
    return { n: "schildkroete", ort: "wasser", platz: "wasser-*", zeit: "s", stufe: 2, wetter: "sb",
      bild: aufWasser(treib(spiegel(3.7) + schaukel(
        // Ast mit Blättern
        S("2.1,-.5,.34 2.75,-1.15,.26 3.35,-1.75,.16", hs) + S("2.85,-1.2,.16 3.3,-1.2,.12 3.6,-1.34,.07", hs) + pendel(3.35, -1.75, G("3.34,-1.74! 3.5,-2.25 4,-2.5 4.4,-2.42! 4.15,-1.98 3.75,-1.74", "#86a863") + G("3.34,-1.74! 4,-2.08 4.4,-2.42! 4.15,-1.98 3.75,-1.74", "#6c8d50"), 6, .9) + pendel(3.3, -1.8, G("3.3,-1.78! 2.9,-2 2.72,-2.42! 3.14,-2.34 3.38,-2.06", "#9cb978"), 7, 1.3)
        // Stamm
        + G("-4.1,-.3! -3.8,-.62! -3.5,-.56! -3.3,-.78 -2,-.84 0,-.76 2,-.8 3.3,-.7 3.55,-.35 3.4,.12! -3.6,.12! -3.9,-.06!", h) + G("-3.3,-.78 -2,-.84 0,-.76 2,-.8 3.2,-.72 2,-.64 0,-.58 -2,-.66 -3.4,-.6", hl) + G("-3.95,-.02! -3,-.2 -1,-.14 1,-.22 3.42,-.14 3.4,.12! -3.6,.12!", hs) + L("M-3.2 -.42Q-2.4 -.5 -1.6 -.42M-.9 -.34Q.2 -.42 1 -.34M1.4 -.5Q2 -.54 2.6 -.46", hs, .07)
        + E(3.34, -.34, .26, .42, "#d3b48c") + E(3.36, -.33, .15, .26, "#bb976d") + E(3.37, -.32, .06, .1, "#d3b48c") + G("-3.1,-.8 -2.7,-.94 -2.2,-.84 -1.9,-.72 -2.1,-.5 -2.5,-.62 -2.8,-.46", "#8ba063")
        // Hinterbein nach hinten gestreckt, Schwanz
        + S("-1.1,-1,.5 -1.75,-1.06,.4 -2.15,-1.2,.26", hauts) + G("-2.05,-1.3 -2.5,-1.56! -2.52,-1.34 -2.72,-1.24! -2.52,-1.14 -2.58,-.94! -2.1,-1.04", hauts) + G("-1.5,-.95! -2.1,-.84! -1.5,-.76!", hauts)
        // Hals und Kopf
        + `<g class="fu-schildkroete-kopf">` + S(".7,-1.1,.56 1.4,-1.4,.5 1.9,-1.85,.44", haut) + S(".9,-.98,.2 1.5,-1.24,.18 2.05,-1.72,.14", hauts) + G("1.66,-2.02 1.95,-2.3 2.35,-2.34 2.7,-2.16 2.84,-1.98 2.7,-1.8 2.2,-1.7 1.8,-1.76", haut) + G("2.84,-1.96 2.7,-1.8 2.2,-1.7 1.8,-1.76 2.1,-1.86 2.5,-1.94", "#cfc98f")
          + L("M1.1 -1.3Q1.6 -1.56 1.92 -2M1.3 -1.16Q1.8 -1.44 2.06 -1.84", gelb, .07) + L("M2.82 -1.97Q2.56 -1.86 2.34 -1.92", hauts, .05) + auge(2.36, -2.1, .095) + `</g>`
        // Panzer: Platten auf dunklem Grund, heller Rand
        + G("-1.9,-.86! -1.72,-1.25 -1.15,-1.95 -.25,-2.24 .65,-2.05 1.2,-1.5 1.5,-.92! .8,-.72 -1.2,-.7", p)
        + G("-1.5,-1.22! -1.16,-1.74 -.92,-1.88! -.78,-1.2!|-.78,-1.95! -.25,-2.12 .18,-2.06! .1,-1.18! -.64,-1.18!|.3,-2.02! .72,-1.86 1.08,-1.4! 1.16,-1.2! .24,-1.2!", feld) + G("-1.28,-1.42 -1.1,-1.68 -.98,-1.72 -.94,-1.36|-.6,-1.84 -.25,-1.98 .04,-1.9 -.02,-1.42 -.52,-1.42|.42,-1.84 .7,-1.72 .92,-1.42 .38,-1.42", feldl)
        + G("-1.98,-.84! -1.66,-1.12! 1.34,-1.12! 1.62,-.88! .9,-.68 -1.2,-.66", rand) + L("M-1.3 -1.1L-1.38 -.74M-.78 -1.1L-.82 -.7M-.24 -1.1V-.7M.32 -1.1L.36 -.7M.86 -1.1L.94 -.74", p, .07) + G("-1.3,-.7! .95,-.7! .7,-.56 -1,-.56", gelb)
        // Vorderbein
        + S(".95,-.95,.44 1.3,-.7,.36 1.42,-.5,.3", haut) + L("M1.34 -.46l.1 .1M1.48 -.5l.16 .08M1.54 -.58l.18 .02", "#e9e2c4", .07) + L("M1 -.92L1.3 -.66", gelb, .06) + S("-.85,-.8,.36 -1.1,-.6,.28", haut)
        + schnecke + wasserlinie(-3.7, 3.4, .1), 4.2, 0, 1), 3.6, 38), 9, 1.12),
      css: `.fu-schildkroete-kopf{transform-box:view-box;transform-origin:.7px -1.1px;animation:fu-schildkroete-kopf 10s ease-in-out infinite}@keyframes fu-schildkroete-kopf{0%,8%,92%,100%{transform:translate(-.95px,.1px) rotate(26deg)}22%,46%{transform:translate(0,0) rotate(0deg)}54%,74%{transform:translate(.06px,-.02px) rotate(-5deg)}}
.fu-schildkroete-schnecke{transform-box:view-box;transform-origin:-.2px -.7px;animation:fu-schildkroete-schnecke 40s linear infinite}@keyframes fu-schildkroete-schnecke{0%{transform:rotate(-14deg);opacity:0}2%{opacity:1}97%{opacity:1}100%{transform:rotate(30deg);opacity:0}}` };
  })(),
  // Frosch auf dem Seerosenblatt: Eine Fliege kreist – bis die Zunge sie holt. Die Krone hat er zum Essen abgelegt.
  (() => {
    const g = "#74a155", l = "#9dc179", s = "#55803f", t = "#3f6334", hell = "#ece5c6", blatt = "#8fb186", bl = "#aecba2", bs = "#64886a";
    // Flugbahn der Fliege (8 s): kreist, schwebt kurz im falschen Moment an der falschen Stelle, wird geholt; später kommt die nächste
    const M = [1.75, -1.78], C = [3, -3.2], ort = i => { const w = i / 14 * 4 * Math.PI; return [3.1 + .85 * Math.sin(w), -3.5 + .5 * Math.sin(2 * w + .6)]; }, tr = (x, y, o) => `{transform:translate(${f(x)}px,${f(y)}px);opacity:${o}}`;
    const flug = Array.from({ length: 15 }, (_, i) => `${f(i * 3.2)}%${tr(...ort(i), 1)}`).join("") + `47.5%,50%${tr(...C, 1)}53%${tr(...M, 1)}53.5%,80%${tr(4.6, -4.8, 0)}86%${tr(4.4, -4.5, 1)}100%${tr(...ort(0), 1)}`;
    const blume = `<g transform="translate(-3.95 .02)">` + G("-.1,.1! -.75,-.05 -1.15,-.4! -.6,-.42 -.15,-.2|.1,.1! .75,-.05 1.15,-.4! .6,-.42 .15,-.2", "#e6b9c2") + G("-.2,.08! -.75,-.35 -.85,-.85! -.35,-.6 0,-.1|.2,.08! .75,-.35 .85,-.85! .35,-.6 0,-.1", "#f3dadd") + G("0,.1! -.42,-.4 -.36,-.92! 0,-.62 .36,-.92! .42,-.4", "#fdfaf5") + G("0,.1! -.24,-.45 0,-1.06! .24,-.45", "#f6e9e6") + E(0, -.12, .26, .13, "#e3b84e") + `</g>`;
    const krone = S("-2.35,.1,.13 -2.3,-.5,.13 -2.38,-.9,.13", s) + G("-2.38,-.72 -2.66,-1.05 -2.6,-1.5 -2.38,-1.82! -2.14,-1.5 -2.1,-1.05", "#e9c3ca") + G("-2.38,-.72 -2.66,-1.05 -2.58,-1.3 -2.4,-1|-2.38,-.72 -2.1,-1.05 -2.18,-1.3", "#8fae72")
      + `<g transform="translate(-2.36 -1.12) rotate(-13)">` + F("M-.5 .2L-.58 -.44L-.3 -.14L0 -.6L.3 -.14L.58 -.44L.5 .2Q0 .34 -.5 .2Z", "#e2b64c") + F("M0 -.6L.3 -.14L.58 -.44L.5 .2Q.3 .26 .1 .28Z", "#c9973a") + F("M-.5 .04Q0 .18 .5 .04L.5 .2Q0 .34 -.5 .2Z", "#f0cf78") + F(kreis(-.58, -.48, .08) + kreis(0, -.65, .09) + kreis(.58, -.48, .08), "#f0cf78") + F(kreis(0, .18, .07), "#c8102e") + `</g>`;
    return { n: "frosch", ort: "wasser", platz: "wasser-*", zeit: "fs",
      bild: aufWasser(E(-.1, .34, 2.9, .5, "#1f4666", `opacity=".16"`) + E(-3.5, .44, 1.45, .32, "#1f4666", `opacity=".16"`) + ring(0, 3, "--d:5s")
        + E(-3.5, .24, 1.5, .36, bs) + E(-3.5, .18, 1.5, .34, blatt) + L("M-3.4 .2L-4.7 .1M-3.4 .2L-2.3 .06M-3.4 .2L-2.6 .42M-3.4 .2L-4.2 .44", bl, .07) + blume + krone
        // großes Blatt mit Kerbe und hochgebogenem Rand
        + F("M.3 .2L2.95 .04C2.8 -.5 1.2 -.62 -.1 -.62C-1.8 -.62 -3.1 -.3 -3.05 .12C-3 .6 -1.6 .86 -.1 .86C1.4 .86 2.7 .66 2.9 .34Z", bs) + F("M.3 .12L2.95 -.02C2.8 -.52 1.2 -.64 -.1 -.64C-1.8 -.64 -3.1 -.34 -3.05 .06C-3 .5 -1.6 .74 -.1 .74C1.4 .74 2.7 .56 2.9 .26Z", blatt) + L("M.2 .1L-2.6 -.06M.2 .1L-2 .42M.2 .1L-.6 .64M.2 .1L1.2 .56M.2 .1L-1.4 -.44M.2 .1L.4 -.52M.2 .1L1.7 -.34", bl, .07) + E(-.2, .04, 1.9, .24, s, `opacity=".45"`)
        + F("M1.66 -1.86L2.94 -3.24A.13 .13 0 1 1 3.1 -3.08L1.84 -1.7Z", "#d9788a", `class="fu-frosch-zunge"`)
        + `<g class="fu-frosch-leib">`
          // fernes Vorderbein, Leib, Bauch
          + S(".9,-1.1,.4 1.4,-.6,.28 1.5,-.16,.2", s) + G("1.4,-.24 1.95,-.14! 1.7,-.08 1.85,.04! 1.4,0", s)
          + G("-1.85,-.3 -1.75,-.9 -1.15,-1.55 -.3,-2.1 .35,-2.45 1,-2.5 1.6,-2.2 1.98,-1.86 1.85,-1.55 1.3,-1.25 1.05,-.75 .7,-.22 -.5,-.08", g) + G("-1.75,-.9 -1.15,-1.55 -.3,-2.1 .3,-2.4 .1,-2 -.6,-1.55 -1.25,-1.05", l)
          + `<g class="fu-frosch-kehle">` + G("1.9,-1.62 1.86,-1.28 1.5,-1.02 1.05,-1.05 .85,-1.4 1.3,-1.6", "#f4efd8") + `</g>` + G("1.94,-1.74 1.85,-1.5 1.35,-1.2 1.1,-.75 .78,-.24 .1,-.22 .35,-.85 .75,-1.35 1.2,-1.58", hell)
          + L("M1.96 -1.8Q1.4 -1.5 .82 -1.68", t, .08) + F(kreis(1.72, -2.03, .045), t) + F(kreis(-.9, -1.1, .13, .1) + kreis(-.35, -1.6, .15, .11) + kreis(.05, -1.25, .12, .09) + kreis(-1.3, -.85, .1, .08), s)
          // Auge
          + G(".5,-2.3 .58,-2.72 .92,-2.9 1.26,-2.74 1.34,-2.36 .95,-2.14", g) + G(".58,-2.72 .92,-2.9 1.26,-2.74 .92,-2.72", l) + `<g class="fu-frosch-auge">` + F(kreis(.95, -2.5, .25), "#ebc963") + E(.99, -2.5, .17, .1, "#2c2a2e") + F(kreis(1.05, -2.56, .045), "#fdfcf9") + `</g>`
          // Hinterbein, nahes Vorderbein
          + G("-1.9,-.35 -1.72,-1 -1.15,-1.36 -.45,-1.18 -.05,-.72 -.2,-.34 -.9,-.16 -1.6,-.12", s) + G("-1.72,-.95 -1.15,-1.3 -.5,-1.14 -.14,-.72 -.5,-.84 -1.1,-.96", g) + G("-1.75,-.14 -1.2,-.34 -.2,-.34 .35,-.22 .8,-.3! .62,-.12 .98,-.02! .58,.04 .6,.16! .2,.04 -.8,.04 -1.5,.06", g)
          + S(".72,-1.15,.5 1.02,-.66,.32 .92,-.18,.22", g) + G(".8,-.24 1.1,-.26 1.55,-.14! 1.2,-.08 1.42,.08! 1.02,.02 .88,.14! .74,0", g) + S(".66,-.95,.14 .88,-.62,.12 .82,-.24,.1", l) + `</g>`
        + `<g class="fu-frosch-fliege">` + F(kreis(-.16, -.16, .2, .1) + kreis(.1, -.2, .18, .1), "#fff", `opacity=".85" class="fu-flimmer"`) + E(0, 0, .17, .13, "#45424c") + F(kreis(.15, -.02, .07), "#a5473f") + `</g>`, 9, 1.12),
      css: `.fu-frosch-fliege{animation:fu-frosch-fliege 8s linear infinite}@keyframes fu-frosch-fliege{${flug}}
.fu-frosch-zunge{transform-box:view-box;transform-origin:1.75px -1.78px;animation:fu-frosch-zunge 8s linear infinite}@keyframes fu-frosch-zunge{0%,48.5%,53%,100%{transform:scale(0,0)}50%{transform:scale(1,1)}}
.fu-frosch-leib{transform-box:view-box;transform-origin:-.5px 0px;animation:fu-frosch-leib 8s ease-out infinite}@keyframes fu-frosch-leib{0%,48%,62%,100%{transform:rotate(0deg) scale(1,1)}50%{transform:rotate(-4deg) scale(1,1.02)}56%{transform:rotate(1deg) scale(1.02,.95)}}
.fu-frosch-auge{transform-box:fill-box;transform-origin:50% 70%;animation:fu-frosch-auge 8s linear infinite}@keyframes fu-frosch-auge{0%,19%,21%,54%,61%,100%{transform:scale(1,1)}20%,56%,58%{transform:scale(1,.1)}}
.fu-frosch-kehle{transform-box:view-box;transform-origin:1.2px -1.4px;animation:fu-frosch-kehle 1.6s ease-in-out infinite alternate}@keyframes fu-frosch-kehle{0%,30%{transform:scale(.72,.72)}100%{transform:scale(1.14,1.14)}}`,
      kalender: { zeit: 4 } };                                                   // im Kalender: Zunge und Fliege
  })(),
  // Eine Gondel wie in Venedig (ganz selten): Der Gondoliere im Ringelhemd rudert, der eine Gast genießt den Blick, die andere filmt lieber ihn
  (() => {
    const g = "#34323a", l = "#514e59", t = "#25232a", gold = "#cda654", eisen = "#a3a5ab", eisens = "#777981", rot = "#b02a3a";
    const RUECKEN = "-.25,-4.05! -.66,-3.7 -.66,-3 -.6,-2.5 -.7,-1.9! -.2,-1.88! -.14,-2.5 -.2,-3.1 -.34,-3.6";
    const gondoliere = figur({ mantel: "#fbf8f1", hose: "#34323a", kopf: "hut", hut: "#e3cd9a", haar: "#3b2f2a", armV: [1.16, -3.62], armH: [.86, -2.7], schatten: false,
      inHand: L("M.24 -3.34L.66 -3.56M.46 -2.98L.88 -3.2M.72 -3.3L1.06 -3.08", "#3f5d80", .17), vorn: F([-3.56, -3.16, -2.76, -2.36].map(y => rumpfband(y, y + .2)).join(""), "#3f5d80") + F(rumpfband(-2.14, -1.95), rot) });
    const sie = F(rumpfform(-1), "#d9a65a") + F(K(RUECKEN, -1), "#b88a48") + kopfbild({ s: -1, x: -.08, y: -4.66, haar: "#8a4f33", kopf: "lang", hals: true }) + armbild({ s: -1, von: [-.3, -3.7], bis: [-1.06, -4.1], mantel: "#d9a65a", auge: [-.45, -4.69] }) + `<g transform="translate(-1.16 -4.42) rotate(-6)">` + F("M-.14 -.34H.1Q.16 -.34 .16 -.28V.28Q.16 .34 .1 .34H-.14Z", "#35343b") + F(kreis(-.12, -.2, .06), "#8ea3b5") + `</g>`;
    const er = F(rumpfform(), "#6f8f86") + F(K(RUECKEN), "#5c7871") + kopfbild({ x: .08, y: -4.66, haar: "#4a3a2e", haut: HAUT[1], brille: true, bart: true, hals: true }) + armbild({ von: [.3, -3.7], bis: [.72, -2.3], mantel: "#6f8f86", haut: HAUT[1] });
    return { n: "gondel", ort: "wasser", platz: "wasser-weg", zeit: "fs", stufe: 3,
      bild: fahrt(spiegel(5.8, .8) + kiel(-5, 4, .2, 2)
        + schaukel(
          // Heck mit Gondoliere, Sitzbank, Gäste
          `<g class="fu-gondel-rudert">` + am(-4, -1.02, .98, gondoliere) + `</g>`
          + G(".55,-.6! .5,-1.9 .66,-2.5 1.05,-2.66 1.4,-2.5 1.55,-1.9 1.5,-.6!", rot) + G("1.05,-2.66 1.4,-2.5 1.55,-1.9 1.5,-.6! 1.1,-.6!", "#8d2030") + am(-.05, .82, .96, sie) + am(2.1, .82, .96, er)
          // Rumpf: schwarz, vorn und achtern hoch, mit Messingleiste
          + G("-6.6,-2.55! -5.9,-1.85 -4.6,-1.2 -2.6,-.86 0,-.74 2.4,-.84 4.2,-1.25 5.5,-2.05 6.2,-3.05! 6.45,-2.7! 6.05,-1.5 5,-.5 3.4,.12! -3.2,.12! -4.9,-.35 -6,-1.3", g) + G("-5.9,-1.25 -4.6,-.72 -2.6,-.42 0,-.34 2.6,-.42 4.6,-.85 5.9,-1.9 6.05,-1.5 5,-.5 3.4,.12! -3.2,.12! -4.9,-.35", t)
          + G("-6.6,-2.55! -5.9,-1.85 -4.6,-1.2 -2.6,-.86 0,-.74 2.4,-.84 4.2,-1.25 5.5,-2.05 6.2,-3.05! 5.6,-1.85 4.3,-1.06 2.4,-.66 0,-.56 -2.6,-.68 -4.7,-1.02 -5.95,-1.66", l) + L("M-5.6 -1.34Q-3 -.5 0 -.44Q3.4 -.5 5.5 -1.62", gold, .08)
          + G("-4.72,-.9! -4.84,-1.5 -4.62,-1.78! -4.5,-1.5 -4.3,-1.74! -4.24,-1.4 -4.4,-.9!", "#6e4c30")
          // Heckbeschlag und Ferro: sechs Zacken für die sechs Viertel, oben die Dogenmütze
          + S("-6.5,-2.35,.14 -6.78,-2.8,.16 -6.7,-3.15,.12", eisens)
          + G("5.7,-1.3 6.1,-2.05 6.22,-2.8 6.12,-3.4 6.2,-3.95 6.6,-4.28 7.08,-4.2 7.16,-3.86 6.86,-3.6 6.52,-3.45 6.56,-2.6 6.4,-1.8 6,-1.1", eisen) + F([-3.3, -3.02, -2.74, -2.46, -2.18, -1.9].map((y, i) => `M${f(6.48 - i * .02)} ${y}H${f(7.06 - i * .03)}V${f(y + .17)}H${f(6.46 - i * .02)}Z`).join("") + "M6.2 -2.62H5.86V-2.45H6.18Z", eisen) + G("6.12,-3.4 6.2,-3.95 6.34,-4.1 6.34,-3.4 6.38,-2.6 6.2,-1.8 5.8,-1.2 5.7,-1.3 6.1,-2.05 6.22,-2.8", eisens)
          + `<g class="fu-gondel-rudert">` + L("M-2.5 -5.35L-5.35 .1", "#a87b4c", .15) + F("M-5.15 -.5L-5.42 -.64Q-5.95 .15 -6.1 1.05L-5.72 1.2Q-5.25 .5 -5.15 -.5Z", "#a87b4c") + F("M-5.15 -.5L-5.28 -.57Q-5.6 .3 -5.9 1.13L-5.72 1.2Q-5.25 .5 -5.15 -.5Z", "#85603a") + hand({ x: -2.86, y: -4.57, u: [1, -.3] }) + `</g>`
          + wasserlinie(-3.9, 4, .08), 3.4, 0, .9, .1), { von: 500, bis: 780, d: 64, v: -22, y: 9 }),
      css: `.fu-gondel-rudert{transform-box:view-box;transform-origin:-4px -1px;animation:fu-gondel-rudert 3.2s ease-in-out infinite}@keyframes fu-gondel-rudert{0%,100%{transform:rotate(-2.5deg)}42%,50%{transform:rotate(6deg)}}` };
  })(),
  // Wikingerschiff (ganz selten): Schilde an der Bordwand, die Riemen im Takt. Einer rudert nicht, der liest Zeitung. Und der Drache hat eine Brezel.
  (() => {
    const h = "#8f6746", l = "#b0865d", s = "#6f4d35", t = "#553a2a", rot = "#b93a44", creme = "#f6efe0", ocker = "#d6a850", blau = "#5b7f9f", stahl = "#a9aeb3", gold = "#d9b45c";
    // Segel: Bahnen zwischen zwei gewölbten Seiten
    const seite = (u, v) => { const x = -3.15 + 6.3 * u, b = (u - .5) * 2, w = .42 * (1 - (2 * v - 1) ** 2); return [x + w * (.55 + .5 * b), -6.95 + v * 4.15 + .28 * (1 - b * b) * (v ? -v * 1.2 : 1)]; };
    const bahn = (a, b, o = 0) => { const k = u => { const [p, q, r] = [0, .5, 1].map(v => seite(u, v)); return [p, q.map((w, i) => 2 * w - (p[i] + r[i]) / 2), r]; }, l = k(a - o), m = k(b + o), P = p => p.map(f).join(" "); return `M${P(l[0])}Q${P(l[1])} ${P(l[2])}L${P(m[2])}Q${P(m[1])} ${P(m[0])}Z`; }, bahnen = (i, o) => Array.from({ length: 4 - i }, (_, j) => bahn((2 * j + i) / 7, (2 * j + i + 1) / 7, o)).join("");
    // Schilde: Grund, Muster (geviert, halbiert, gerandet), Schatten und Buckel jeweils gesammelt
    const ORTE = [-3.7, -2.4, -1.1, .2, 1.5, 2.8, 4.1].map((x, i) => [x, -1.02 - .035 * (x - .2) ** 2, i]), FARBEN = [[rot, creme], [blau, ocker], [creme, rot], [ocker, blau], [rot, creme], [blau, creme], [ocker, rot]];
    const muster = (x, y, i) => [`M${f(x)} ${f(y)}v-.58a.58 .58 0 0 1 .58 .58ZM${f(x)} ${f(y)}v.58a.58 .58 0 0 1 -.58 -.58Z`, `M${f(x)} ${f(y - .58)}a.58 .58 0 0 1 0 1.16Z`, kreis(x, y, .36)][i % 3];
    const SCHILD = F("M-.6 0a.6 .6 0 0 0 1.2 0q-.6 .5 -1.2 0Z", "#3a2f38", `opacity=".18"`) + `<circle r=".62" fill="none" stroke="${t}" stroke-width=".13"/>` + F(kreis(0, 0, .18), "#7c8087") + F(kreis(-.03, -.04, .1), "#d3d6d8");
    const schilde = [rot, blau, creme, ocker].map(c => F(ORTE.map(([x, y, i]) => FARBEN[i][0] === c ? kreis(x, y, .6) : "").join(""), c)).join("") + [creme, ocker, rot, blau].map(c => F(ORTE.map(([x, y, i]) => FARBEN[i][1] === c ? muster(x, y, i) : "").join(""), c)).join("") + ORTE.map(([x, y]) => `<use href="#fu-wikingerschiff-schild" x="${x}" y="${f(y)}"/>`).join("");
    // Ruderer sitzen mit dem Rücken zur Fahrtrichtung, schauen also nach achtern. Bartfarbe = color
    const MANN = G("-.6,1.1! -.58,.3 -.2,.02 .3,.04 .62,.35 .66,1.1!", "#77805f") + G("-.46,-.74 -.44,-.5! -.6,-.34 -.42,-.24! -.3,0 .2,0 .44,-.3 .42,-.8", HAUT[0]) + G("-.44,-.2! -.56,-.12 -.5,.16 -.28,.56! -.02,.5 .3,.2 .5,-.2 .46,-.66! .26,-.6 .16,-.3 -.12,-.3", "currentColor") + L("M-.4 -.1Q-.24 -.16 -.14 -.08", "#5a3a2c", .05)
      + G("-.52,-.62! -.46,-1 -.06,-1.36! .38,-1.02 .5,-.6! 0,-.7", stahl) + G("-.06,-1.36! .38,-1.02 .5,-.6! .14,-.68 .16,-1.02", "#84898f") + F("M-.56 -.72Q0 -.84 .54 -.68V-.55Q0 -.7 -.56 -.58ZM-.56 -.6h.13l.02 .26h-.1Z", "#6d7279") + F(kreis(-.27, -.47, .065), "#2c2a2e");
    const mann = (x, y, bart, kl = "zieht") => `<g class="fu-wikingerschiff-${kl}"><use href="#fu-wikingerschiff-mann" x="${x}" y="${y}" color="${bart}"/></g>`;
    const RIEMEN = L("M0 0L.78 1.52", "#b68c5c", .13) + F("M.6 1.28L.96 2.14L1.26 1.98L.78 1.2Z", "#b68c5c"), ruder = x => `<g transform="translate(${x} -.42)"><use href="#fu-wikingerschiff-riemen" class="fu-wikingerschiff-ruder"/></g>`;
    // Der Steuermann steht achtern, im Umhang, die Hand an der Pinne
    const steuer = G("-5.55,-1.3! -5.75,-2.4 -5.35,-3.35 -4.95,-3.62 -4.5,-3.5 -4.85,-3 -4.95,-2.2 -4.85,-1.2!", rot) + G("-5.55,-1.3! -5.75,-2.4 -5.35,-3.35 -5.3,-2.4 -5.25,-1.2!", "#96303a") + S("-4.6,-3.15,.42 -4.25,-2.7,.36 -3.95,-2.45,.28", "#8b946f") + hand({ x: -3.86, y: -2.38, u: [1, .6] }) + `<use href="#fu-wikingerschiff-mann" transform="translate(-4.8 -3.55) scale(-1 1)" color="#b5733c"/>`;
    return { n: "wikingerschiff", ort: "wasser", platz: "wasser-weg", stufe: 3,
      bild: fahrt(`<defs><g id="fu-wikingerschiff-mann">${MANN}</g><g id="fu-wikingerschiff-schild">${SCHILD}</g><g id="fu-wikingerschiff-riemen">${RIEMEN}</g></defs>` + spiegel(5.8, .9) + kiel(-5.2, 6, .3) + F(welle(4.4, 7.2, .12, .5), "#fff", `opacity=".85" class="fu-blink" style="--d:.9s"`)
        // Mast, Taue, Wimpel
        + L("M0 -7.2L-5.3 -2.2M0 -7.2L5.3 -2.4M-3.15 -6.95L0 -7.5L3.15 -6.95", "#8a7355", .06) + L("M0 -1V-7.7", "#8a6442", .24) + pendel(0, -7.7, G("0,-7.85! -.6,-7.95 -1.2,-7.7 -1.9,-7.72! -1.3,-7.42 -.7,-7.5 0,-7.3!", rot), 6, .7)
        + `<g class="fu-wikingerschiff-segel">` + F(bahnen(0, .01), creme) + F(bahnen(1, 0), rot) + F(bahn(0, .2), "#4a3a4a", `opacity=".14"`) + F(bahn(.2, .34), "#4a3a4a", `opacity=".07"`) + `</g>` + L("M-3.5 -6.98Q0 -6.66 3.5 -6.98", "#7a573a", .22) + L("M-2.95 -2.8L-4.6 -1.6M3.5 -2.85L4.5 -1.8", "#8a7355", .05)
        // Mannschaft
        + steuer + mann(-3.05, -2.05, "#a8633a") + mann(-1.7, -1.95, "#6b4a35") + mann(.75, -1.92, "#d3a75e") + mann(1.85, -1.94, "#8a8178")
        // … und der Leser
        + mann(3.95, -2.16, "#b5733c", "liest") + `<g transform="translate(3.02 -2.42) rotate(-6)">` + F("M-.52 -.5L0 -.38V.52L-.52 .4Z", "#e2ddd1") + F("M0 -.38L.5 -.54V.36L0 .52Z", "#f8f4ea") + F("M.08 -.3L.44 -.42V-.28L.08 -.16Z", "#c8102e") + L("M.1 -.02L.42 -.13M.1 .14L.42 .03M.1 .3L.42 .19M-.44 -.2L-.1 -.12M-.44 0L-.1 .08M-.44 .2L-.1 .28", "#a7a198", .06) + `</g>`
        // Steven achtern, eingerollt; Rumpf in Klinkerbauweise
        + S("-4.7,-1.3,.9 -5.7,-2.3,.62 -6.05,-3.3,.46 -5.8,-4.05,.4 -5.2,-4.2,.34 -4.95,-3.8,.28 -5.25,-3.55,.2", h) + S("-5,-1.2,.3 -5.95,-2.3,.2 -6.25,-3.3,.14", s)
        + G("4.95,-1.5 5.55,-2.4 5.6,-3.3 5.5,-4 5.7,-4.6 6.2,-4.95 6.8,-4.95 7.4,-4.72 7.95,-4.62 8,-4.34 7.5,-4.16! 6.9,-4.1 6.7,-3.92! 7.1,-3.8 7.55,-3.84 7.5,-3.58 6.9,-3.38 6.45,-3.45 6.35,-2.9 6.3,-2 5.9,-1", h) + G("5.55,-2.4 5.6,-3.3 5.5,-4 5.62,-4.4 5.9,-3.9 5.95,-3 5.85,-2.1 5.5,-1.2 4.95,-1.5", s) + G("5.9,-4.72 6.2,-4.95 6.8,-4.95 7.4,-4.72 7.9,-4.6 7.2,-4.5 6.6,-4.66", l)
        + G("-5.9,-2.4! -4.6,-1.72 -2.4,-1.26 .2,-1.14 2.8,-1.28 4.8,-1.82 5.9,-2.6! 6.05,-1.6 5.1,-.3 4,.14! -3.8,.14! -4.9,-.2 -5.7,-1.3", h) + G("-5.5,-.95 -4.3,-.5 -2,-.26 .2,-.22 2.4,-.28 4.4,-.56 5.7,-1.1 5.1,-.3 4,.14! -3.8,.14! -4.9,-.2", s)
        + L("M-5.75 -1.5Q-3 -.66 .2 -.62Q3.4 -.68 5.9 -1.7M-5.5 -.95Q-2.8 -.26 .2 -.22Q3.2 -.28 5.7 -1.1M-4.9 -.3Q-2 -.02 .2 0Q2.6 -.02 5 -.3", t, .07) + S("6.08,-2.7,.34 6.08,-1.7,.28 5.66,-.9,.24 5.08,-.28,.2 4.3,.1,.1", l) + L("M-5.9 -2.38Q-3.2 -1.18 .2 -1.12Q3.6 -1.18 5.8 -2.5", l, .16)
        // Drachenkopf
        + G("5.6,-4.35! 5.2,-4.9 5.25,-5.4! 5.65,-5.05 6.05,-4.9!|5.52,-3.85! 5,-4.05 4.8,-4.45! 5.3,-4.4 5.62,-4.3!|5.6,-3.25! 5.1,-3.4 4.9,-3.75! 5.35,-3.75 5.55,-3.7!", gold) + F("M7.1 -4.14l.1 .2l.12 -.2ZM7.42 -4.16l.1 .2l.12 -.22ZM6.95 -3.84l.1 -.18l.1 .2Z", creme) + F(kreis(6.5, -4.5, .17), gold) + F(kreis(6.54, -4.5, .08), "#2c2a2e") + F(kreis(7.72, -4.5, .06), t) + L("M5.9 -2.7Q6.1 -2.6 6.3 -2.7M5.95 -2.2Q6.1 -2.1 6.28 -2.2M6 -3.15Q6.15 -3.05 6.35 -3.15", gold, .08)
        + L("M7.15 -3.05C6.6 -2.9 6.5 -3.5 6.9 -3.66C7.2 -3.76 7.42 -3.4 7.72 -2.92M7.28 -2.92C7.9 -2.84 8.02 -3.44 7.6 -3.62C7.3 -3.72 7.1 -3.4 6.84 -2.88", "#a8672f", .17) + L("M6.72 -3.3Q6.72 -3.54 6.96 -3.6M7.5 -3.6Q7.76 -3.56 7.8 -3.3", "#cf9455", .07)
        + schilde + [-3.05, -1.75, .85, 2.15].map(ruder).join("")
        // Steuerruder
        + L("M-4.72 -2.1L-3.75 -2.34", "#7a573a", .13) + G("-4.86,-2.3! -4.58,-2.3! -4.72,-.4! -4.6,.4 -4.9,1.35! -5.45,1.2! -5.3,.3 -5,-.5!", "#b68c5c") + G("-4.72,-.4! -4.6,.4 -4.9,1.35! -5.16,1.28! -4.92,.3", "#94693f") + wasserlinie(-4, 4.4, .1),
        { von: 495, bis: 785, d: 76, v: -28, y: 7 }),
      css: `.fu-wikingerschiff-ruder{transform-box:view-box;transform-origin:0px 0px;animation:fu-wikingerschiff-ruder 2.6s linear infinite}@keyframes fu-wikingerschiff-ruder{0%,100%{transform:rotate(-10deg) scale(1,1);animation-timing-function:ease-in-out}40%{transform:rotate(36deg) scale(1,1)}48%{transform:rotate(38deg) scale(1,.55);animation-timing-function:ease-in-out}93%{transform:rotate(-12deg) scale(1,.55)}}
.fu-wikingerschiff-zieht{animation:fu-wikingerschiff-zieht 2.6s ease-in-out infinite}@keyframes fu-wikingerschiff-zieht{0%,100%{transform:translate(-.14px,.03px)}44%{transform:translate(.2px,-.04px)}}
.fu-wikingerschiff-segel{transform-box:view-box;transform-origin:0px -7px;animation:fu-wikingerschiff-segel 3.4s ease-in-out infinite alternate}@keyframes fu-wikingerschiff-segel{from{transform:scale(1,1)}to{transform:scale(1.02,.975)}}` };
  })(),
];
