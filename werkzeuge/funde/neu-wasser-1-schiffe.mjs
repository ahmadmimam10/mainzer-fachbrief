// Größere Schiffe, Taucher und Rheinschwimmerin (Teil von neu-wasser-1.mjs). Wasserlinie bei y = 0, um x = 0 gezeichnet.
import { f, am, fahrt, kopfbild, armbild, rumpfform, pfad, HAUT, kreis, L, F } from "./hilfen.mjs";
import { pendel, aufWasser, spiegel, schaukel, treib, ueberWasser, kiel, welle, wasserlinie, moewe, kleinwagen, lieferwagen } from "./teile.mjs";

// ---- Werkzeug ----
// K: weiche geschlossene Formen durch Punkte "x,y x,y …" (mehrere mit | getrennt); ein ! hinter dem Punkt macht eine Ecke
const punkte = t => t.trim().split(/\s+/).map(p => { const [x, y, w] = p.replace("!", "").split(",").map(Number); return { x, y, w, e: p.endsWith("!") }; });
const weich = P => { const n = P.length, q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e) return [0, 0];
    const d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`;
  for (let i = 0; i < n; i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36; d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }
  return pfad(d + "Z"); };
const K = t => t.split("|").map(x => weich(punkte(x))).join("");
const G = (t, farbe, mehr) => F(K(t), farbe, mehr);
// S: Schlauch entlang einer Mittellinie "x,y,breite …" (Arm, Bein, Halm); Breite 0 = Spitze
const schlauch = t => t.split("|").map(s => { const P = punkte(s), n = P.length, l = [], r = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / d * p.w / 2, ny = (b.x - a.x) / d * p.w / 2;
    if (!p.w) { l.push({ x: p.x, y: p.y, e: true }); return; } l.push({ x: p.x + nx, y: p.y + ny }); r.unshift({ x: p.x - nx, y: p.y - ny }); }); return weich([...l, ...r]); }).join("");
const S = (t, farbe, mehr) => F(schlauch(t), farbe, mehr);
// Linie mit geraden Enden (Reling, Fugen, Seile)
const Z = (d, farbe, w) => `<path fill="none" stroke="${farbe}" stroke-width="${w}" d="${d}"/>`;
const R = (x, y, b, h) => `M${f(x)} ${f(y)}h${f(b)}v${f(h)}h${f(-b)}Z`;
const reihe = (n, x, schritt, g) => Array.from({ length: n }, (_, i) => g(f(x + i * schritt), i)).join("");
// Keyframes aus [Prozent, Verwandlung, Tempo bis zum nächsten Punkt]
const ablauf = (name, d, P) => `.${name}{animation:${name} ${d}s linear infinite}@keyframes ${name}{${P.map(([p, t, e]) => `${f(p)}%{transform:${t}${e ? `;animation-timing-function:${e}` : ""}}`).join("")}}`;
// Wagen ohne Radmuttern, Reifenglanz und Bodenschatten (verkleinert sieht man davon nichts)
const schlicht = w => grob(w.replace(/<path fill="#7d786f"[^>]*>|<path[^>]*stroke="#5f5a54"[^>]*>|<ellipse[^>]*opacity="\.16"[^>]*>/g, ""));
// Pfade stark verkleinerter Bausteine auf eine Nachkommastelle kürzen; gerechnet wird mit dem wirklichen Ort, damit sich nichts verschiebt
const grob = svg => svg.replace(/ d="([^"]+)"/g, (_, d) => { let x = 0, y = 0, a = 0, b = 0, X = 0, Y = 0, aus = ""; const g = (n, v) => Math.round(n * 10 - Math.round(v * 10)) / 10, W = { m: 2, l: 2, h: 1, v: 1, q: 4, s: 4, c: 6, a: 7 };
  for (const [, B, z] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) { const k = B.toLowerCase(), rel = B === k, n = (z.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number); if (k === "z") { aus += "z"; x = a; y = b; X = Math.round(x * 10) / 10; Y = Math.round(y * 10) / 10; continue; }
    for (let i = 0; i < n.length; i += W[k]) { let w = n.slice(i, i + W[k]), o; if (k === "h") { x = w[0] + (rel ? x : 0); o = [g(x, X)]; } else if (k === "v") { y = w[0] + (rel ? y : 0); o = [g(y, Y)]; }
      else { const kopf = k === "a" ? w.slice(0, 5) : [], P = (k === "a" ? w.slice(5) : w).map((q, j) => q + (rel ? (j % 2 ? y : x) : 0)); o = [...kopf, ...P.map((q, j) => g(q, j % 2 ? Y : X))]; [x, y] = P.slice(-2); }
      X = Math.round(x * 10) / 10; Y = Math.round(y * 10) / 10; if (k === "m" && !i) { a = x; b = y; } aus += (k === "m" && i ? "l" : k) + o.map(q => String(q).replace("0.", ".")).join(" ").replace(/ -/g, "-"); } }
  return ` d="${aus}"`; });
const ROT = "#c8102e", CREME = "#f6f1e6", STAHL = "#8f9aa1", DUNKEL = "#45413d";
// Fahrrad in einfacher Form für kleine Maßstäbe: Räder bei ±1,45, Lenkergriff bei 1,5/-2,97, steht auf y = 0
const velo = (rahmen, reifen = "#4a4540") => L(kreis(-1.45, -1, .93) + kreis(1.45, -1, .93), reifen, .18) + L("M-2.3 -1.2L-.6 -.8M-1.7 -.2L-1.2 -1.8M.6 -1.2L2.3 -.8M1.2 -.2L1.7 -1.8", "#a9a398", .05)
  + L("M.05 -1.05L-1.45 -1L-.42 -2.3M.05 -1.05L-.46 -2.5M-.38 -2.22Q.4 -2.34 1.04 -2.42M.05 -1.05L1.12 -2.14M1.45 -1Q1.18 -1.6 .92 -2.84", rahmen, .2) + L("M-.88 -2.62H.02M.92 -2.84Q1.2 -2.92 1.56 -2.98", "#3d3934", .2);

export default [
  // Rheinfähre: Auto, Lieferwagen mit Brezel, eine Frau mit Rad. Ganz vorn an der Rampe wartet noch jemand aufs Aussteigen.
  (() => {
    const g = "#55806f", s = "#426858", l = "#749c8c", cs = "#d9d3c6", cd = "#a59e90", glas = "#7797a6", hell = "#bdd0d7";
    const rampe = L("M7 -1.3V-4", cd, .2) + Z("M7 -3.95L9.35 -2.32", "#8d867b", .06) + F(pfad("M7.2 -1.4L9.72 -2.5L9.86 -2.28L9.3 -1.8Q8.4 -1.12 7.4 -.8Z"), cd) + F(pfad("M7.2 -1.42L9.72 -2.52L9.86 -2.28L7.2 -1.12Z"), "#dcd6c8") + F(kreis(7.85, -1.16, .17, .15) + kreis(8.45, -1.5, .14, .12) + kreis(8.95, -1.8, .1, .09), "#7f796d");
    const ente = L("M-.05 -.05V.24H.16M.25 -.05V.24H.46", "#d2913c", .11) + G("-1.1,-.72! -.7,-.5 -.15,-.82 .3,-.9 .34,-1.3 .62,-1.52 .94,-1.34 .94,-1.02 .7,-.8 .72,-.34 .35,0 -.35,.02 -.85,-.24", "currentColor") + G("-.72,-.44 -.1,-.66 .3,-.46 0,-.2 -.45,-.2", "#3b2a20", `opacity=".28"`) + F("M.9 -1.34L1.34 -1.16L.92 -1.06Z", "#dda044") + F(kreis(.7, -1.26, .07), "#2c2a2e");
    // Der Erpel vornweg: grüner Kopf, weißer Halsring, braune Brust, graues Kleid. Hinter den beiden steht ihr Koffer.
    const erpel = `<use href="#fu-faehre-ente" color="#c3beb6"/>` + G("-1.1,-.72! -.7,-.5 -.52,-.6! -.58,-.1! -.85,-.24", "#4a4540") + G(".3,-.9 .76,-.9 .76,-.34 .42,-.04! .22,-.4", "#7c5545")
      + G(".33,-.98! .34,-1.3 .62,-1.52 .94,-1.34 .94,-1.02 .84,-.92! .58,-.88", "#3f6b56") + G(".33,-.98! .34,-1.3 .5,-1.48 .48,-1.1 .6,-.89!", "#2f5343") + L("M.35 -.95Q.56 -.84 .82 -.9", "#fdfcf9", .1) + F(kreis(.7, -1.26, .07), "#2c2a2e");
    const gepaeck = L("M-.17 -.75Q-.17 -.94 0 -.94T.17 -.75", "#5b4030", .09) + F("M-.56 -.76H.56V0H-.56Z", "#b0764a") + F("M-.56 -.76H-.4V-.2H.56V0H-.56Z", "#8c5a37") + F("M-.32 -.76H-.2V0H-.32ZM.2 -.76H.32V0H.2Z", "#6b4630") + F(kreis(0, -.44, .14), "#e9d9b4");
    const frau = F("M-.56 -2.1L-.44 0H.5L.6 -2.1Z", "#5b6a81") + F(rumpfform(), "#d9a24e") + G("-.25,-4.05! -.66,-3.7 -.66,-3 -.6,-2.5 -.7,-1.9! -.2,-1.88! -.14,-2.5 -.2,-3.1 -.34,-3.6", "#b98840")
      + kopfbild({ x: .08, y: -4.66, haar: "#7d452e", kopf: "zopf", band: "#5f8f8a", hals: true });
    return { n: "faehre", ort: "wasser", platz: "wasser-weg", stufe: 2,
      bild: fahrt(spiegel(7.8, .9) + kiel(-6.6, 6, .25, 2) + F(welle(5.4, 8.9, .1, .5), "#fff", `opacity=".9" class="fu-blink" style="--d:.9s"`)
        + schaukel(
          // ferne Bordwand, Stelzen des Steuerhauses
          F(R(-7.2, -2, 14.4, .9), "#cbc6ba") + Z("M-2.55 -1.2V-4.3M.3 -1.2V-4.3", "#cfc9bc", .28) + Z("M-2.46 -1.2V-4.3M.39 -1.2V-4.3M-2.55 -3.55L-3.3 -4.25M.3 -3.55L1.05 -4.25", cd, .11)
          + am(-4.95, -1.15, .42, schlicht(kleinwagen({ farbe: "#c06a5e" }))) + am(-1.55, -1.15, .42, frau + `<g transform="translate(.25 0)">${velo("#4f8a8b")}</g>` + armbild({ von: [.3, -3.7], bis: [1.62, -2.98], mantel: "#d9a24e" }))
          + am(3.45, -1.15, .42, schlicht(lieferwagen({ farbe: "#f4efe4", streif: "#d3a24a", aufschrift: L("M-3.7 -2.95C-5.3 -2.8 -5.6 -4.6 -4.4 -4.9C-3.5 -5 -3 -4 -2.3 -2.9M-4 -3C-2.4 -2.8 -1.9 -4.6 -3.1 -4.9C-4 -5 -4.5 -4 -5.2 -2.9", "#a8672f", .34) })))
          // Steuerhaus mit Nock, Fensterband, Fährmann
          + Z("M-3.7 -4.5V-5.15H-2.9M.7 -5.15H1.45V-4.5M-3.3 -4.5V-5.15M1.07 -4.5V-5.15", STAHL, .07) + F("M-2.82 -4.45L-3 -6.2H.76L.58 -4.45Z", CREME) + F("M-2.82 -4.45L-2.87 -4.95H.63L.58 -4.45Z", cs) + F("M-2.76 -5.95H-2L-1.98 -5.1H-2.68ZM-1.84 -5.95H-1.14V-5.1H-1.84ZM-1 -5.95H-.3V-5.1H-1ZM-.16 -5.95H.56L.48 -5.1H-.16Z", glas)
          + G("-.14,-5.1! -.06,-5.24 .3,-5.24 .42,-5.1!", "#3f5673") + F(kreis(.16, -5.45, .2), HAUT[1]) + F(kreis(.27, -5.43, .03), DUNKEL) + F("M-.07 -5.5Q.1 -5.82 .36 -5.56L.48 -5.47H-.07Z", "#fdfcf9") + F("M-2.76 -5.95H-2.3L-2.62 -5.1H-2.68ZM-1.84 -5.95H-1.5L-1.84 -5.3ZM-1 -5.95H-.66L-1 -5.3Z", hell)
          + F("M-3.85 -4.5H1.6V-4.22H-3.85Z", CREME) + F("M-3.85 -4.34H1.6V-4.2H-3.85Z", cd) + F("M-3.35 -6.15L-3.2 -6.38Q-1.1 -6.58 1 -6.38L1.12 -6.15Z", "#fffaf0") + F("M-3.35 -6.16H1.12L.95 -6.02H-3.15Z", cd)
          + L("M-.5 -6.4V-8M-.9 -7.3H-.1", STAHL, .13) + F("M-2.4 -6.7h.4v.24h-.4Z", cd) + `<g transform="translate(-2.2 -6.86)"><g class="fu-faehre-radar">` + F("M-1 -.1H1V.06H-1Z", "#fffdf8") + F("M-1 .02H1V.1H-1Z", cd) + `</g></g>` + `<g transform="translate(-.45 -8)"><g class="fu-faehre-flagge">` + F("M0 0Q.5 -.14 .95 .02T1.9 -.02V.44H0Z", ROT) + F("M0 .42H1.9V.86Q1.4 .98 .95 .86T0 .84Z", "#fdfcf9") + `</g></g>`
          // Rampen, nahe Bordwand mit Reling, Rumpf
          + `<g id="fu-faehre-rampe">${rampe}</g><use href="#fu-faehre-rampe" transform="scale(-1 1)"/>` + Z("M-7 -2.06H7" + reihe(9, -6.4, 1.6, x => `M${x} -1.5V-2.06`), STAHL, .07) + F(R(-7.3, -1.52, 14.6, .36), CREME) + F(R(-7.3, -1.32, 14.6, .16), cs)
          + F("M-7.78 -1.2H7.78Q7.72 -.86 7.4 -.62L6.5 .02L6.1 .16H-6.1L-6.5 .02L-7.4 -.62Q-7.72 -.86 -7.78 -1.2Z", g) + F("M-7.4 -.62Q0 -.48 7.4 -.62L6.5 .02L6.1 .16H-6.1L-6.5 .02Z", s) + L("M-7.72 -1.17H7.72", "#fffaf0", .16) + Z("M-7.6 -1H7.6", l, .1)
          // Fußgänger
          + am(6.78, -1.5, .74, gepaeck) + `<g transform="translate(7.82 -1.83) scale(.56)" color="#94765a"><g id="fu-faehre-ente">${ente}</g></g>` + am(9.06, -2.37, .58, erpel)
          + wasserlinie(-6.2, 6.3, .08), 5, 0, .5, .07), { von: 500, bis: 780, d: 70, v: -9, y: 6.5 }),
      css: `.fu-faehre-radar{animation:fu-faehre-radar 1.5s ease-in-out infinite alternate}@keyframes fu-faehre-radar{from{transform:scale(1,1)}to{transform:scale(-1,1)}}
.fu-faehre-flagge{animation:fu-faehre-flagge .9s ease-in-out infinite alternate}@keyframes fu-faehre-flagge{from{transform:skewY(-5deg)}to{transform:skewY(6deg) scale(.95,1)}}` };
  })(),
  // Hausboot: Auf dem Dach liest jemand das Boniblatt, in der Kombüse sitzt die Katze, und im Vorgarten, also am Bug, angelt ein Gartenzwerg
  (() => {
    const holz = "#cf9f68", hs = "#ab7d4c", hl = "#e0ba88", weiss = "#fdf9f0", glas = "#c7dade", gs = "#9db8c0", salbei = "#7f9c84", sd = "#64806b", braun = "#6e5240";
    const fenster = F("M-1.17 -3.84h.36v1.62h-.36ZM.81 -3.84h.36v1.62h-.36Z", salbei) + Z("M-1.1 -3.45h.22M-1.1 -3.05h.22M-1.1 -2.65h.22M.88 -3.45h.22M.88 -3.05h.22M.88 -2.65h.22", sd, .08) + F("M-.76 -3.84H.76V-2.22H-.76Z", weiss) + F("M-.62 -3.7H.62V-2.36H-.62Z", glas) + F("M-.62 -3.7H0L-.62 -2.8Z", "#e6f0f1") + Z("M0 -3.7V-2.36M-.62 -3.1H.62", weiss, .09)
      + F(kreis(-.58, -2.3, .2) + kreis(-.25, -2.42, .24) + kreis(.15, -2.36, .22) + kreis(.55, -2.3, .2), "#6f9461") + F(kreis(-.52, -2.44, .13) + kreis(-.14, -2.58, .13) + kreis(.3, -2.5, .13) + kreis(.62, -2.36, .12), "#c9505a") + F(kreis(-.34, -2.3, .11) + kreis(.08, -2.34, .11), "#f3d9d4") + F("M-.84 -2.22H.84L.74 -1.86H-.74Z", braun) + F("M-.84 -2.22H.84V-2.12H-.84Z", "#8d6c54");
    const leser = L("M-2.2 -2.95L1 0M1.35 -1.2L-1.15 0", "#a5764a", .2) + S("-2.1,-2.85,.24 -1.3,-1.75,.24 -.2,-1.05,.26 1.3,-1.2,.22", "#dfe6e2")
      + S(".05,-1.35,.66 .8,-1.62,.58 1.45,-1.72,.5 1.85,-1.1,.4 2.2,-.42,.32", "#5f6f86") + G("2.04,-.5 2.34,-.5 2.78,-.2 2.84,-.02! 2.08,-.02!", DUNKEL) + G("-1.78,-2.7 -1.36,-3.12 -.75,-2.95 .05,-2 .5,-1.5 .3,-1.02 -.35,-1.06 -1.15,-1.8", "#6c938c") + G("-1.78,-2.7 -1.5,-2.98 -.95,-2 -.2,-1.3 .3,-1.02 -.35,-1.06 -1.15,-1.8", "#557a74")
      + kopfbild({ x: -1.3, y: -3.72, haar: "#a9a196", kopf: "hut", hut: "#e3cd9a", bart: true, brille: true, hals: true }) + F("M.1 -3.95L1.9 -3.72V-1.66L.1 -1.9Z", "#fbf8f0") + F("M.34 -3.72L1.66 -3.55V-3.28L.34 -3.45Z", "#2f2c2e") + F("M.6 -2.62A.42 .44 7 0 1 1.44 -2.51Z", ROT) + Z("M.36 -2.34L1.64 -2.17M.36 -2.1L1.64 -1.93", "#b5aea4", .08)
      + armbild({ von: [-1.1, -2.72], bis: [.16, -2.66], mantel: "#6c938c" });
    const schirm = Z("M.35 -4.7V-9", "#a5764a", .14) + F(kreis(.35, -9.05, .1), "#a5764a") + [["M.35 -8.95Q-1.1 -8.55 -1.85 -7.75V-7.5Q-1.5 -7.3 -1.2 -7.52Z", "#a8343f"], ["M.35 -8.95Q-.6 -8.4 -1.2 -7.72V-7.52Q-.8 -7.28 -.4 -7.5Z", "#e6dfd6"], ["M.35 -8.95Q-.2 -8.3 -.4 -7.7V-7.5Q-.02 -7.26 .35 -7.5Q.72 -7.26 1.1 -7.5V-7.7Q.9 -8.3 .35 -8.95Z", "#cf4d52"], ["M.35 -8.95Q1.3 -8.4 1.9 -7.72V-7.52Q1.5 -7.28 1.1 -7.5Q.95 -8.2 .35 -8.95Z", "#fbf6ec"], ["M.35 -8.95Q1.8 -8.55 2.55 -7.75V-7.5Q2.2 -7.3 1.9 -7.52Q1.4 -8.3 .35 -8.95Z", "#dc6b6e"]].map(x => F(...x)).join("")
      + F("M-1.85 -7.75V-7.5Q-1.5 -7.3 -1.2 -7.52V-7.72ZM-.4 -7.7V-7.5Q-.02 -7.26 .35 -7.5Q.72 -7.26 1.1 -7.5V-7.7Z", "#3a2230", `opacity=".16"`);
    const zwerg = F("M-.42 0L-.3 -.72H.3L.42 0Z", "#5d7f9a") + F("M-.42 0L-.3 -.72H-.05L-.1 0Z", "#4a6880") + F(kreis(0, -.86, .24), HAUT[0]) + G("-.27,-.86! -.2,-.5 .05,-.3 .28,-.52 .3,-.84! .02,-.72", "#fbf8f1") + G("-.34,-.94! -.14,-1.5 .1,-1.86! .2,-1.4 .36,-.94! 0,-1.04", ROT) + F("M-.34 -.94Q-.14 -1.5 .1 -1.86Q-.1 -1.3 -.06 -1Z", "#9f1228") + F(kreis(.24, -.86, .07), "#dd9c80");
    return { n: "hausboot", ort: "wasser", platz: "wasser-*", zeit: "fsh", stufe: 2,
      bild: aufWasser(treib(spiegel(5.9) + schaukel(
        // Ofenrohr mit Rauch, Reling, Fahrrad, Schirm, Leser
        [0, 1, 2].map(i => `<g class="fu-auf" style="--d:4.8s;--v:${f(-i * 1.6)}s;--x:${f(1 + i * .25)}px;--h:-2.3px;--o:.85">` + (i ? `<use href="#fu-hausboot-rauch"/>` : F(K("3.1,-7.5 3.16,-7.82 3.42,-7.9 3.62,-8.1 3.92,-7.96 3.98,-7.72 4.1,-7.5 3.86,-7.32 3.5,-7.36 3.3,-7.34"), "#f6f3ee", `id="fu-hausboot-rauch"`)) + `</g>`).join("")
        + F(R(3.28, -7.05, .42, 2.5), "#6a6460") + F(R(3.28, -7.05, .15, 2.5), "#8d8781") + F("M2.98 -7.05L3.49 -7.45L4 -7.05Z", "#57524e") + F(R(3.16, -4.95, .66, .3), "#57524e")
        + Z("M-4.55 -4.6V-5.5H2.5V-4.6" + reihe(6, -3.37, 1.17, x => `M${x} -4.6V-5.5`) + "M-4.55 -5.05H2.5", braun, .08)
        + am(-3.25, -4.72, .46, velo("#4f8a8b")) + schirm + am(-.25, -4.7, .62, leser)
        // Haus: Bretterwand, Dachkante, Fenster, Tür
        + F(R(-4.35, -4.4, 8.1, 3.5), holz) + F(R(-4.35, -4.4, 8.1, .34), hs) + Z([-3.75, -3.3, -2.85, -2.4, -1.95, -1.5].map(y => `M-4.05 ${y}H3.45`).join(""), hs, .06) + F(R(-4.35, -4.4, .28, 3.5) + R(3.47, -4.4, .28, 3.5), hl)
        + F("M-4.85 -4.72H4.25V-4.4H-4.85Z", braun) + F("M-4.85 -4.78H4.25V-4.62H-4.85Z", "#d9b98f")
        + `<g transform="translate(-2.9 0)"><g id="fu-hausboot-fenster">${fenster}</g></g><use href="#fu-hausboot-fenster" x="-.5"/>`
        + F("M.84 -3.9H1.6V-.9H.84Z", "#4f6a5d") + F("M.92 -3.82H1.52V-.9H.92Z", sd) + F(kreis(1.22, -3.15, .21), "#f6e7ba") + F(kreis(1.42, -2.3, .06), "#e7c35f")
        // offenes Fenster mit Katze
        + F("M1.76 -3.84H3.28V-2.22H1.76Z", weiss) + F("M1.9 -3.7H3.14V-2.36H1.9Z", "#f4e6bf") + F("M1.9 -3.7H3.14V-3.55Q2.7 -3.4 2.6 -3.55Q2.3 -3.35 1.9 -3.5Z", "#c9505a") + F("M1.62 -2.36H3.42V-2.2H1.62Z", weiss) + F("M1.62 -2.2H3.42V-2.12H1.62Z", hs)
        + G("2.06,-2.34! 2.02,-2.66 2.12,-2.9 2.24,-3.04 2.18,-3.42! 2.34,-3.28 2.52,-3.28 2.7,-3.43! 2.7,-3.06 2.64,-2.9 2.8,-2.66 2.86,-2.34!", "#3f3a3a") + F(kreis(2.38, -3.08, .05) + kreis(2.56, -3.08, .05), "#f0c95a") + S("2.66,-2.44,.2 2.98,-2.32,.19 3.1,-1.95,.17 2.94,-1.6,.15 3.1,-1.4,.1", "#3f3a3a")
        // Rumpf mit Scheuerleiste und Fendern
        + G("-6.2,-1.5! -4.6,-1.22 -1,-1.06 2.4,-1.12 4.7,-1.42 6.4,-2.05! 6.5,-1.5 6.1,-.5 5.3,.14! -5,.14! -5.85,-.4 -6.2,-1.05", "#4f6876") + G("-6.12,-.7! -4,-.42 0,-.34 4,-.46 6.3,-.95! 5.9,-.26 5.3,.14! -5,.14! -5.75,-.26", "#3e5462") + L("M-6.15 -1.42Q-3 -.98 0 -.98T6.4 -1.95", "#e8dcc4", .2) + Z("M-6.1 -1.2Q-3 -.8 0 -.8T6.4 -1.72", "#7690a0", .07)
        + reihe(3, -3.9, 3.1, x => Z(`M${x} -1V-.7`, "#d8cdb8", .07) + F(`M${f(x - .2)} -.5a.2 .2 0 0 1 .4 0v.4a.2 .2 0 0 1 -.4 0Z`, "#e9e2d3") + F(`M${f(x - .2)} -.35h.4v.16h-.4Z`, "#5f87a5"))
        // Gartenzwerg
        + am(5.2, -1.58, 1, zwerg) + L("M5.42 -2.02L6.9 -3.3", "#8a6442", .1) + Z("M6.9 -3.3Q6.78 -1.5 6.9 -.1", "#f4f8f9", .05) + S("5.02,-2.1,.2 5.3,-1.95,.2 5.48,-2.08,.16", "#5d7f9a")
        + wasserlinie(-5.1, 5.3, .08), 4.4, 0, .8, .1) + `<g class="fu-wipp" style="--d:1.4s;--h:.12px">` + F(kreis(6.9, -.05, .15, .13), "#fdfcf9") + F("M6.75 -.06a.15 .13 0 0 1 .3 0Z", ROT) + `</g>`, 2.5, 40), 9) };
  })(),
  // Baggerschiff: Der Greifer taucht ein, hebt Kies, schwenkt zum Haufen und kippt ab. Mainzer Rhein: Im Kies ist jedes Mal auch ein Fahrrad.
  (() => {
    const AX = 1.4, A = [1.25, -2.15], L1 = 4.3, L2 = 3.1, X = 5.4, GRAD = 180 / Math.PI, r1 = x => Math.round(x * 10) / 10;
    const g = "#dfab45", s = "#b98733", l = "#f1cc7c", d = "#4d5358", dd = "#3a3f43", kies = "#b8a386", ks = "#94805f", kl = "#d2c1a5";
    // Stellung des Arms, wenn die Spitze des Stiels bei (X, y) steht: a = Ausleger, b = Stiel gegen den Ausleger
    const arm = y => { const dx = X - A[0], dy = y - A[1], w = Math.hypot(dx, dy), a = Math.atan2(dy, dx) - Math.acos((L1 * L1 + w * w - L2 * L2) / (2 * L1 * w)), bx = A[0] + L1 * Math.cos(a), by = A[1] + L1 * Math.sin(a); return { a, b: Math.atan2(y - by, X - bx) - a }; };
    const RUHE = -3.9, TIEF = -.3, HOCH = -5.75, N = arm(RUHE), stufen = (p, q, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [p + (q - p) * u, a + (b - a) * u * u * (3 - 2 * u)]; });
    const WEG = [[0, RUHE], ...stufen(5, 14, RUHE, TIEF, 5), ...stufen(20, 33, TIEF, HOCH, 6), ...stufen(80, 89, HOCH, RUHE, 3), [100, RUHE]];
    // Zylinder am Ausleger: P fest am Oberwagen, Q am Ausleger; beide Teile zeigen immer aufeinander
    const P = [2.05, -1.72], Q = [1.9, -.1], stelle = a => { const qx = A[0] + Q[0] * Math.cos(a) - Q[1] * Math.sin(a), qy = A[1] + Q[0] * Math.sin(a) + Q[1] * Math.cos(a); return { w: Math.atan2(qy - P[1], qx - P[0]), d: Math.hypot(qx - P[0], qy - P[1]) }; };
    const gr = (x) => f(x * GRAD), dw = (wert, null0) => WEG.map(([p, y]) => [p, `rotate(${r1((wert(arm(y)) - null0) * GRAD)}deg)`]), zyl = a => stelle(a.a).w, kol = a => stelle(a.a).w - a.a;
    const schwenk = (v, w) => [[0, v], [43, v, "ease-in-out"], [56, w], [66, w, "ease-in-out"], [79, v], [100, v]];
    const greif = WEG.filter(([p]) => p <= 33).map(([p, y]) => [p, `translate(0,${f(y - RUHE)}px)`]), hoch = f(HOCH - RUHE);
    const GREIF = [...greif, [43, `translate(0,${hoch}px)`, "ease-in-out"], [56, `translate(${f(-2 * X)}px,${hoch}px)`], [66, `translate(${f(-2 * X)}px,${hoch}px)`, "ease-in-out"], [79, `translate(0,${hoch}px)`], ...WEG.filter(([p]) => p >= 80).map(([p, y]) => [p, `translate(0,${f(y - RUHE)}px)`])];
    const ausleger = `<g transform="translate(${Q}) rotate(0)"><g class="fu-baggerschiff-kolben"><g transform="rotate(${gr(kol(N))})">` + L("M0 0H-1.5", "#c9ccce", .15) + `</g></g></g>`
      + `<g transform="translate(${L1} 0)"><g class="fu-baggerschiff-stiel"><g transform="rotate(${gr(N.b)})">` + F("M-.38 -.04Q-.36 -.38 0 -.38L3.05 -.17Q3.28 -.14 3.28 .03T3.05 .2L.5 .36L0 .34Q-.38 .3 -.38 -.04Z", g) + F("M-.38 0L3.28 .03Q3.28 .18 3.05 .2L.5 .36L0 .34Q-.36 .3 -.38 0Z", s) + F(kreis(3.1, .02, .12), dd) + `</g></g></g>`
      + F("M-.3 0Q-.3 -.28 -.06 -.34L1.5 -.98Q2.1 -1.12 2.7 -.94L4.34 -.28Q4.56 -.18 4.54 .02T4.3 .24L2.6 -.34Q2.1 -.46 1.6 -.3L.2 .3Q-.3 .34 -.3 0Z", g) + F("M-.24 .14Q0 .1 1.5 -.56Q2.1 -.76 2.7 -.58L4.54 .04Q4.5 .22 4.3 .24L2.6 -.34Q2.1 -.46 1.6 -.3L.2 .3Q-.12 .34 -.24 .14Z", s) + L("M0 -.3L1.52 -.9Q2.1 -1.03 2.68 -.86L4.3 -.22", l, .09) + F(kreis(L1, 0, .2) + kreis(Q[0], Q[1] - .22, .15), dd);
    const wagen = `<g class="fu-baggerschiff-seite"><g class="fu-baggerschiff-quer">` + G("-2.35,-1.85! -2.45,-2.4 -2.2,-3.02 -1.5,-3.1! -1.5,-1.75!", s) + F("M-1.6 -3.12H.3V-1.72H-1.7Z", g) + F("M-1.6 -3.12H.3V-2.95H-1.62Z", l) + L("M-1.3 -2.6H-.35M-1.3 -2.38H-.35M-1.3 -2.16H-.35", s, .09) + F(R(-1.45, -3.55, .22, .5), d)
      + F("M-.25 -1.72V-4.2Q-.25 -4.42 0 -4.42H1.05Q1.3 -4.42 1.38 -4.15L1.75 -2.7V-1.72Z", g) + F("M-.02 -2.55V-4.12H.98Q1.1 -4.12 1.16 -3.95L1.5 -2.55Z", "#b9d0d6") + F("M-.02 -4.12H.5L-.02 -3.1Z", "#dfeaec")
      + G("-.02,-2.55! .1,-2.95 .42,-3.08 .75,-2.9 .86,-2.55!", "#e2803c") + F(kreis(.46, -3.38, .3), HAUT[3]) + F(kreis(.63, -3.34, .04), dd) + F("M.12 -3.42Q.14 -3.8 .5 -3.8T.86 -3.5L.98 -3.42Z", "#fdfcf9") + L("M-.1 -4.38H1.1", l, .12) + F("M-.25 -2.3H1.66L1.75 -1.72H-.25Z", s) + F("M1.5 -2.08L2.2 -1.9Q2.34 -1.72 2.2 -1.55H1.5Z", d) + `<path class="fu-blink" style="--d:.7s" fill="#e58a3c" d="M.2 -4.44V-4.66Q.38 -4.8 .56 -4.66V-4.44Z"/></g></g>`;
    const mast = `<g class="fu-baggerschiff-seite"><g transform="translate(${A})"><g class="fu-baggerschiff-arm"><g transform="rotate(${gr(N.a)})">${ausleger}</g></g></g>` + F(kreis(A[0], A[1], .26), dd) + F(kreis(A[0], A[1], .1), "#9aa0a3") + `<g transform="translate(${P})"><g class="fu-baggerschiff-zylinder"><g transform="rotate(${gr(zyl(N))})">` + L("M0 0H.95", d, .3) + L("M.1 -.07H.85", "#7b8287", .07) + `</g></g></g></g>`;
    const backe = k => `<g transform="scale(${k} 1)"><g class="fu-baggerschiff-backe">` + F("M-.04 .1L.56 .06Q1 .3 .94 .76Q.8 1.14 .02 1.34L-.04 1.28Z", "#727b80") + F("M.3 .6Q.5 .3 .56 .06Q1 .3 .94 .76Q.8 1.14 .02 1.34Q.3 1.1 .3 .6Z", d) + F("M.94 .76Q.8 1.14 .02 1.34L0 1.24Q.7 1.06 .82 .72Z", "#a9b0b3") + F("M.02 1.3L.12 1.52L.24 1.26ZM.34 1.22L.46 1.4L.56 1.12Z", d) + F("M-.05 -.02L.12 -.1L.72 .2L.62 .36L.08 .12Z", g) + `</g></g>`;
    const rad = `<g transform="translate(.15 1.25) rotate(-28) scale(.56) translate(-.2 2.1)">` + velo("#5d8f8a", "#6a5f55") + L("M-1.9 -.2Q-1.7 .5 -2 .9M-1.3 -.12Q-1.2 .5 -1.4 1.2M.4 -2.3Q.3 -1.5 .5 -1", "#7f9a5c", .16) + `</g>`;
    const greifer = L("M0 0V.42", d, .22) + F(R(-.3, .34, .6, .24), g) + `<g transform="translate(0 .56)"><g class="fu-baggerschiff-last">` + rad + G("-.72,.16! -.4,-.16 .05,-.28 .45,-.14 .72,.16!", kies) + `</g>` + backe(-1) + backe(1) + F(kreis(0, 0, .15), dd) + `</g>`;
    return { n: "baggerschiff", ort: "wasser", platz: "wasser-*", stufe: 2, kalender: { zeit: 4.6 },
      bild: aufWasser(spiegel(6.6) + `<path class="fu-baggerschiff-ring" fill="#fff" fill-rule="evenodd" d="${kreis(AX + X, 0, 1.5, .42)}${kreis(AX + X, -.03, 1.34, .3)}"/>`
        + `<clipPath id="fu-baggerschiff-wasser"><path d="M-30 -40H30V0H5.4V.6H-7V0H-30Z"/></clipPath><g clip-path="url(#fu-baggerschiff-wasser)">`
        + schaukel(
          // Haufen hinten, Oberwagen in Seiten- und (beim Schwenken) Vorderansicht
          G("-6.3,-1.6! -5.7,-2.2 -4.8,-2.85 -4,-3.1 -3.2,-2.8 -2.3,-2.15 -1.7,-1.6!", ks) + L(kreis(-5.35, -2.35, .5), "#4a4540", .11) + L("M-5.7 -2.7L-5 -2M-5.35 -2.85V-2.1M-5.85 -2.35H-5", "#a9a398", .04)
          + F("M-.5 -1.05L-.1 -1.55H2.9L3.3 -1.05Z", dd) + F(R(.2, -1.78, 2.4, .26), d)
          + `<g transform="translate(${AX})"><g class="fu-baggerschiff-vorn">` + F(R(-1.1, -3.1, 2.2, 1.4), s) + F(R(-1.1, -3.1, 2.2, .16), l) + F("M-1.3 -4.2Q-1.3 -4.42 -1.1 -4.42H-.45Q-.25 -4.42 -.25 -4.2V-1.72H-1.3Z", g) + F(R(-1.15, -4.15, .78, 1.6), "#b9d0d6") + F("M-1.05 -2.55Q-1.03 -3.05 -.76 -3.08T-.47 -2.55Z", "#e2803c") + F(kreis(-.76, -3.38, .26), HAUT[3]) + F("M-1.05 -3.42Q-1.05 -3.78 -.76 -3.78T-.47 -3.42Z", "#fdfcf9") + `</g>` + wagen + mast
            + `<g class="fu-baggerschiff-mast">` + F("M-.28 -1.9L-.2 -6.6H.2L.28 -1.9Z", s) + F("M-.28 -1.9L-.2 -6.6H-.02L-.04 -1.9Z", g) + F(R(-.3, -6.5, .6, .3), dd) + `</g>`
          + `</g><g transform="translate(${f(AX + X)} ${RUHE})"><g class="fu-baggerschiff-greifer"><g class="fu-baggerschiff-pendelt">${greifer}</g></g></g>`
          // Haufen vorn, Laderaum, Ponton mit Reifen
          + G("-6.3,-1.6! -5.5,-2 -4.6,-2.4 -3.7,-2.5 -2.9,-2.2 -2.2,-1.85 -1.7,-1.6!", kies) + F([[-5.2, -1.85], [-4.3, -2.1], [-3.5, -2.25], [-2.8, -1.95], [-4, -1.8], [-4.8, -2.2]].map(([x, y]) => kreis(x, y, .13, .09)).join(""), kl) + F([[-4.55, -1.85], [-3.2, -1.8], [-3.75, -2.05], [-5.5, -1.75]].map(([x, y]) => kreis(x, y, .12, .08)).join(""), ks)
          + F(R(-6.5, -1.72, 5, .7), "#6d7b82") + F(R(-6.5, -1.72, 5, .14), "#93a0a6") + L(reihe(6, -5.8, .76, x => `M${x} -1.55V-1.05`), "#56636a", .1)
          + G("-7.3,-1.08! 5.6,-1.08! 5.5,-.4 5,.16! -6.7,.16! -7.2,-.4", "#5a6870") + G("-7.25,-.6! 5.55,-.6! 5.4,-.2 5,.16! -6.7,.16! -7.1,-.2", "#48555c") + F("M-7.3 -1.14H5.6V-.94H-7.3Z", "#a9b2b5") + F("M-7 -.1H5.25L5 .16H-6.7Z", "#99604d")
          + L("M3.9 -1.1V-2H5.4V-1.1M3.9 -1.55H5.4", "#dfab45", .09) + L([-5.4, -2.6, .2, 3.1].map(x => kreis(x, -.5, .29)).join(""), "#36383a", .19)
          , 5, 0, .45, .07) + `</g>` + wasserlinie(-6.6, 5, .08), 9.5),
      css: [ablauf("fu-baggerschiff-arm", 12, dw(a => a.a, N.a)), ablauf("fu-baggerschiff-stiel", 12, dw(a => a.b, N.b)), ablauf("fu-baggerschiff-zylinder", 12, dw(zyl, zyl(N))), ablauf("fu-baggerschiff-kolben", 12, dw(kol, kol(N))), ablauf("fu-baggerschiff-greifer", 12, GREIF),
        ablauf("fu-baggerschiff-seite", 12, schwenk("scale(1,1)", "scale(-1,1)")), ablauf("fu-baggerschiff-backe", 12, [[0, "rotate(-34deg)"], [14, "rotate(-34deg)"], [19, "rotate(0deg)"], [57, "rotate(0deg)"], [60, "rotate(-40deg)"], [100, "rotate(-34deg)"]]),
        ablauf("fu-baggerschiff-pendelt", 12, [[0, "rotate(0deg)", "ease-in-out"], [43, "rotate(0deg)", "ease-in-out"], [48, "rotate(-7deg)", "ease-in-out"], [54, "rotate(5deg)", "ease-in-out"], [58, "rotate(-1deg)", "ease-in-out"], [62, "rotate(0deg)", "ease-in-out"], [66, "rotate(0deg)", "ease-in-out"], [71, "rotate(6deg)", "ease-in-out"], [77, "rotate(-4deg)", "ease-in-out"], [82, "rotate(0deg)"], [100, "rotate(0deg)"]])].join("\n") + `
.fu-baggerschiff-last{animation:fu-baggerschiff-last 12s linear infinite}@keyframes fu-baggerschiff-last{0%,16.9%{transform:translate(0,0);opacity:0}17%{opacity:1}58%{transform:translate(0,0);animation-timing-function:ease-in}62%{transform:translate(0,2.9px);opacity:1}62.1%,100%{transform:translate(0,2.9px);opacity:0}}
.fu-baggerschiff-vorn{animation:fu-baggerschiff-vorn 12s steps(1,end) infinite}@keyframes fu-baggerschiff-vorn{0%,51.6%,74.6%,100%{opacity:0}47.4%,70.4%{opacity:1}}
.fu-baggerschiff-quer{animation:fu-baggerschiff-quer 12s steps(1,end) infinite}@keyframes fu-baggerschiff-quer{0%,51.6%,74.6%,100%{opacity:1}47.4%,70.4%{opacity:0}}
.fu-baggerschiff-mast{animation:fu-baggerschiff-mast 12s steps(1,end) infinite}@keyframes fu-baggerschiff-mast{0%,50.1%,73.1%,100%{opacity:0}48.9%,71.9%{opacity:1}}
.fu-baggerschiff-ring{transform-box:fill-box;transform-origin:50% 50%;animation:fu-baggerschiff-ring 12s ease-out infinite}@keyframes fu-baggerschiff-ring{0%,9%{transform:scale(.3);opacity:0}11%{transform:scale(.5);opacity:.9}20%{transform:scale(1.1);opacity:.5}24%{transform:scale(.6);opacity:.9}36%,100%{transform:scale(1.5);opacity:0}}` };
  })(),
  // Flusskreuzfahrtschiff unter Schweizer Flagge, wie die meisten auf dem Rhein. Alle schauen durchs Fernglas, einer schläft unterm Boniblatt.
  (() => {
    const w = "#faf8f2", ws = "#dfe2e6", wd = "#bcc4cb", navy = "#33476a", glas = "#6f8c9c", hell = "#c3d5db", O = -3.55;
    const gast = (x, s, jacke, hose, haar, o = "") => `<g transform="translate(${x} ${O}) scale(${f(s * .29)} .29)">` + F("M-.5 -2.1L-.42 0H.44L.5 -2.1Z", hose) + G("-.62,-1.9! -.68,-3.2 -.35,-4 .3,-4 .64,-3.3 .6,-1.9!", jacke) + F(kreis(.12, -4.72, .62), HAUT[0]) + G("-.56,-4.3 -.6,-5 -.1,-5.5 .5,-5.35 .66,-5! .1,-4.9 -.06,-4.5!", haar) + S("-.05,-3.55,.5 .6,-3.35,.44 1.02,-4.5,.34", jacke) + F("M.58 -5H1.5V-4.44H.58Z", "#3d3934") + o + `</g>`;
    const schirm = (x, c) => L(`M${x} ${O}V${f(O - 1.55)}`, "#9a938a", .07) + F(`M${f(x - .95)} ${f(O - 1.35)}Q${x} ${f(O - 2.05)} ${f(x + .95)} ${f(O - 1.35)}Q${x} ${f(O - 1.5)} ${f(x - .95)} ${f(O - 1.35)}Z`, c);
    return { n: "kreuzfahrtschiff", ort: "wasser", platz: "wasser-weg", zeit: "fsh", stufe: 2,
      bild: fahrt(spiegel(12.6, .9) + kiel(-12.2, 7, .3) + F(welle(10.6, 14.6, .1, .55), "#fff", `opacity=".9" class="fu-blink" style="--d:1s"`)
        + schaukel(
          // Sonnendeck
          L(`M-12.7 ${O}L-13.1 -5.2`, "#8d867b", .1) + `<g transform="translate(-13.08 -5.15)"><g class="fu-kreuzfahrtschiff-flagge">` + F("M0 0Q-.5 -.12 -.9 .02T-1.7 0V1.05Q-1.3 1.16 -.9 1.06T.24 1.04Z", ROT) + F("M-.96 .22H-.66V.42H-.44V.68H-.66V.88H-.96V.68H-1.18V.42H-.96Z", "#fdfcf9") + `</g></g>`
          + schirm(-11, "#c9656a") + schirm(-7, "#efe2c6") + schirm(3.4, "#efe2c6") + L(`M-5.2 ${O}V-5.1M-1.2 ${O}V-5.1`, "#9a938a", .07) + F("M-5.5 -5Q-3.2 -5.5 -.9 -5L-1 -4.82Q-3.2 -5.28 -5.4 -4.82Z", "#f3e7cf")
          // Liege mit Schläfer, das Boniblatt überm Gesicht
          + L("M-10.3 -3.93H-9L-8.1 -4.56M-10.1 -3.55V-3.93M-9.05 -3.55V-3.93", "#a5764a", .09) + F(kreis(-8.16, -4.86, .2), HAUT[1]) + S("-10.35,-4.1,.14 -9.9,-4.12,.19 -9.2,-4.13,.26", "#5f6f86") + S("-9.3,-4.13,.3 -8.9,-4.24,.36 -8.42,-4.62,.3", "#6c938c") + S("-8.62,-4.42,.17 -8.7,-4.06,.14 -8.66,-3.88,.11", "#557a74") + F(kreis(-8.65, -3.79, .07), HAUT[1])
          + `<g transform="translate(-8.2 -4.98) rotate(-33)">` + F("M-.36 -.3H.36V.34Q0 .27 -.36 .34Z", "#fdfaf2") + F("M-.28 -.22H.28V-.11H-.28Z", "#2f2c2e") + F("M-.17 .17a.17 .17 0 0 1 .34 0Z", ROT) + `</g>`
          + gast(.2, 1, "#7f9a86", "#4f5d72", "#b9b0a4") + gast(1.35, 1, "#d3a24a", "#5b5148", "#7d452e") + gast(4.55, 1, "#6a8fae", "#4b5261", "#3b2f2a") + gast(-2.6, -1, "#b76a78", "#e6ddcc", "#d9d3c8")
          // Steuerhaus mit Radar
          + F(`M6.1 ${O}L6.3 -4.62H8.1L8.6 ${O}Z`, w) + F("M6.42 -4.46H7.98L8.3 -3.96H6.34Z", glas) + F("M6.42 -4.46H7L6.7 -3.96H6.34Z", hell) + F("M6 -4.76H8.35V-4.6H6Z", wd) + L("M7 -4.76V-5.35", STAHL, .1) + `<g transform="translate(7 -5.4)"><path class="fu-kreuzfahrtschiff-radar" fill="#fffdf8" d="M-.7 -.1H.7V.1H-.7Z"/></g>`
          // zwei Decks
          + F(`M-12.3 -2.45V${O}H8.9L10 -2.45Z`, w) + F(`M-12.3 ${O}H8.9L9 ${f(O + .14)}H-12.3Z`, wd) + F("M-12.9 -1.3V-2.5H10.6L11.2 -1.3Z", w) + F("M-12.9 -2.5H10.6L10.66 -2.36H-12.9Z", wd)
          + F(reihe(17, -11.9, 1.04, x => R(x, -3.28, .9, .78)) + reihe(21, -12.4, 1.04, x => R(x, -2.22, .9, .82)) + "M6.1 -3.28H8.72L9.45 -2.5H6.1Z", glas) + F(reihe(17, -11.9, 1.04, (x, i) => i % 3 ? R(x, -3.28, .26, .78) : "") + reihe(21, -12.4, 1.04, (x, i) => i % 4 ? R(x + .64, -2.22, .26, .82) : ""), "#e5ebea") + F("M6.1 -3.28H7L6.5 -2.5H6.1ZM7.4 -3.28H7.9L7.6 -2.5H7.1Z", hell)
          + F(R(-11.9, -2.78, 17.54, .28) + R(-12.4, -1.7, 21.7, .3), "#fdfcf9", `opacity=".4"`) + L("M-12 -2.8H5.7M-12.5 -1.72H9.4", "#fdfcf9", .05) + L("M7.25 -3.28V-2.5M8.35 -3.28V-2.5", w, .1)
          // Reling
          + L(`M-12.3 ${f(O - .62)}H5.8` + reihe(17, -12.3, 1.13, x => `M${x} ${O}V${f(O - .62)}`), "#a9b4bb", .06)
          // Rumpf
          + F("M-13.1 -1.42H10.2Q12 -1.5 13.3 -2.02Q13.5 -2 13.42 -1.8Q13 -.6 12.2 .15H-12.2Q-13.3 -.1 -13.1 -1.42Z", w) + F("M-13.13 -.8H13.02Q12.7 -.3 12.2 .15H-12.2Q-13.1 -.06 -13.13 -.8Z", ws) + F("M-12.98 -.4H12.72Q12.5 -.12 12.2 .15H-12.2Q-12.76 .04 -12.98 -.4Z", navy) + F("M-13.1 -1.44H10.2Q12 -1.52 13.3 -2.04Q13.5 -2.02 13.44 -1.86Q12 -1.36 10.3 -1.28H-13.13Z", navy)
          + F(reihe(20, -11.7, 1.08, x => `M${x} -1.08h.7v.34h-.7Z`), "#5d7a8b") + F("M11.1 -.8a.34 .34 0 0 1 .68 0Z", ROT)
          + wasserlinie(-12.2, 12, .08), 6, 0, .22, .07), { von: 490, bis: 790, d: 74, v: -10, y: 5 }),
      css: `.fu-kreuzfahrtschiff-radar{animation:fu-kreuzfahrtschiff-radar 1.6s ease-in-out infinite alternate}@keyframes fu-kreuzfahrtschiff-radar{from{transform:scale(1,1)}to{transform:scale(-1,1)}}
.fu-kreuzfahrtschiff-flagge{animation:fu-kreuzfahrtschiff-flagge .9s ease-in-out infinite alternate}@keyframes fu-kreuzfahrtschiff-flagge{from{transform:skewY(5deg)}to{transform:skewY(-6deg) scale(.95,1)}}` };
  })(),
  // Taucher: Die Flossen strampeln über dem Wasser, sinken, Blasen steigen auf – und dann kommt er mit einer Gutenberg-Letter wieder hoch
  (() => {
    const neo = "#454d57", ns = "#333a43", gelb = "#e3b548", gs = "#bd8f31", gl = "#f2d685", rot = ROT;
    const flosse = F("M-.3 -.45Q-.42 -1.7 -.66 -2.8Q-.34 -3 0 -2.84Q.36 -3 .68 -2.84Q.44 -1.7 .32 -.45Z", gelb) + F("M-.3 -.45Q-.42 -1.7 -.66 -2.8Q-.34 -3 -.04 -2.86L-.02 -.45Z", gs) + F("M-.1 -.8L-.2 -2.7Q0 -2.78 .22 -2.7L.12 -.8Z", gl) + L("M.02 -.9V-2.62", gelb, .08) + L("M-.3 -.3Q-.4 -1.6 -.64 -2.72", "#8f6d27", .12) + L("M.32 -.3Q.44 -1.6 .66 -2.76", "#a9822f", .12)
      + F("M-.24 .24Q-.36 -.1 -.33 -.84Q0 -1 .35 -.84Q.38 -.1 .24 .24Z", "#3c4247") + F("M-.24 .24Q-.36 -.1 -.33 -.84Q-.2 -.92 -.08 -.93L-.06 .24Z", "#2c3135") + L("M-.3 -.2H.32", "#7d868c", .1);
    // kopfüber: a, b, c = Haltung von Hüfte, Knie, Knöchel; der Schlag läuft von der Hüfte zur Flosse durch
    const bein = (x, a, b, c, v) => `<g transform="translate(${x} 1.2) rotate(${a})">` + pendel(0, 0, `<g transform="translate(0 -2) rotate(${b})">` + pendel(0, 0, `<g transform="translate(0 -1.9) rotate(${c})">` + pendel(0, 0, flosse, 10, .55, v - .3) + `</g>`
        + G("-.29,.2 -.39,-.4 -.34,-1 -.2,-1.9! .2,-1.9! .29,-1 .37,-.4 .3,.2", neo) + G("-.29,.2 -.39,-.4 -.34,-1 -.2,-1.9! -.03,-1.9! -.08,-1 -.1,-.4 -.06,.2", ns) + L("M.24 .1Q.28 -.5 .14 -1.7", "#5f97a3", .1), 8, .55, v - .15) + `</g>`
        + G("-.44,.4! -.45,-.8 -.36,-1.5 -.29,-2.1 0,-2.24 .3,-2.1 .36,-1.4 .44,-.6 .44,.4!", neo) + G("-.44,.4! -.45,-.8 -.36,-1.5 -.29,-2.1 -.08,-2.2 -.1,-1.4 -.1,-.6 -.06,.4!", ns) + L("M.3 0Q.32 -1.2 .22 -2", "#5f97a3", .1), 6, .55, v) + `</g>`;
    const M = F("M-.42 .42V-.42H-.14L.02 -.02L.2 -.42H.46V.42H.24V-.1L.08 .26H-.06L-.2 -.1V.42Z", "#eef0ef");
    return { n: "taucher", ort: "wasser", platz: "wasser-*", zeit: "fs", stufe: 2, kalender: { zeit: 1.2 },
      bild: aufWasser(`<g class="fu-taucher-wirbel">` + [0, -1.1].map(v => `<path class="fu-ring" style="--d:2.2s;--v:${v}s" fill="#fff" fill-rule="evenodd" d="${kreis(-1.9, .05, 2.3, .6)}${kreis(-1.9, .02, 2.16, .47)}"/>`).join("") + `</g>`
        + ueberWasser("taucher", `<g class="fu-taucher-beine">` + bein(-2.35, -7, -6, -10, 0) + bein(-1.45, 9, 5, 9, -.55) + `</g>`
          + `<g class="fu-taucher-auf"><g transform="translate(.55 0)">` + G("-1.72,.3! -1.7,-.8 -1.5,-1.14 -1.18,-1.1 -1,-.75 -.98,.3!", "#b9c5c9") + G("-1.72,.3! -1.7,-.8 -1.5,-1.14 -1.42,-.7 -1.42,.3!", "#93a3a9") + F("M-1.46 -1.12H-1.18V-1.36H-1.46ZM-1.56 -1.46H-1.08V-1.34H-1.56Z", "#59636a") + G("-1.5,.5! -1.3,-.3 -.7,-.62 .1,-.62 .7,-.35 .95,.5!", neo) + G("-1.5,.5! -1.3,-.3 -.7,-.62 -.4,-.62 -.6,0 -.6,.5!", ns)
            + `<g class="fu-taucher-kopf">` + G("-.95,-1.4 -.85,-2.1 -.25,-2.5 .4,-2.35 .75,-1.85 .7,-1.1 .35,-.55 -.3,-.45 -.8,-.75", neo) + G("-.93,-1.4 -.82,-2.06 -.4,-2.4! -.54,-1.9 -.5,-1.1 -.32,-.5! -.76,-.78", ns) + G("-.12,-1.9 .3,-2 .72,-1.8 .78,-1.2 .55,-.78 .15,-.72 -.12,-1", HAUT[1]) + L("M.28 -1Q.45 -.88 .62 -1.02", "#8f5a45", .08)
              + G("-.2,-2.02 .35,-2.1 .98,-1.98 1.02,-1.5 .75,-1.28 .5,-1.42 .2,-1.24 -.18,-1.36", gelb) + G("-.06,-1.92 .36,-1.98 .88,-1.88 .9,-1.56 .72,-1.42 .5,-1.56 .2,-1.38 -.06,-1.48", "#8fb9c4") + F("M.05 -1.9L.36 -1.96L.12 -1.44L-.02 -1.5Z", "#dcebee") + L("M-.2 -1.68H-.88", "#3a3f43", .16) + S("-.72,-.9,.17 -.95,-1.6,.17 -.98,-2.6,.17 -.85,-3.1,.17", "#4f8a8b") + S("-.98,-2.62,.2 -.85,-3.12,.2", gelb) + `</g></g>`
            + S("2.15,.6,.56 2.2,-.5,.5 2.12,-1.35,.38", neo) + S("2,.6,.2 2.05,-.5,.18 2,-1.35,.13", ns) + `<g class="fu-taucher-letter"><g transform="translate(2.15 -2.3) rotate(9)">` + F("M-.6 -.72L-.42 -.9H.76L.62 -.72Z", "#c4cacd") + F("M.62 -.72L.76 -.9V.62L.62 .82Z", "#656d75") + F(R(-.6, -.72, 1.22, 1.54), "#8d959c") + F(R(-.6, .5, 1.22, .1), "#737b83") + `<g transform="translate(0 -.14)">${M}</g></g>` + G("1.86,-1.2 1.78,-1.5 1.9,-1.62 2.5,-1.56 2.56,-1.36 2.4,-1.12 2.05,-1.06", "#3a3f43") + `</g>`
          + `</g>`)
        + `<g class="fu-taucher-saum">` + F(welle(-1.4, 1.9, .06, .3) + welle(1.9, 3.5, .04, .24), "#fff", `opacity=".9"`) + `</g><g class="fu-taucher-blasen">` + [[-2, .2, 0], [-1.6, .14, .5], [-2.3, .12, .9], [-1.85, .17, 1.3]].map(([x, r, v], i) => `<path class="fu-auf" style="--d:1.7s;--v:${f(-v)}s;--x:${f(.1 - i * .07)}px;--h:-1px;--o:.95" fill="#fff" fill-rule="evenodd" d="${kreis(x, .1, r)}${kreis(x + .02, .1, r * .68)}"/>`).join("") + `</g>`
        + `<g class="fu-wipp" style="--d:1.5s;--h:.16px">` + pendel(4.9, 0, L("M4.9 -.5V-3.5", "#8d867b", .13) + `<g transform="translate(4.95 -3.5)"><g class="fu-taucher-flagge">` + F("M0 0Q.55 -.14 1.05 .03T2.1 0V1.42Q1.6 1.56 1.05 1.44T0 1.42Z", rot) + F("M0 0L.42 -.07L2.1 1.1V1.42L1.72 1.5L0 .32Z", "#fdfcf9") + `</g></g>` + F("M3.84 .08C3.8 -.5 4.2 -.86 4.9 -.86S6 -.5 5.96 .08Q4.9 .34 3.84 .08Z", "#e8985c") + F("M3.84 .08Q3.82 -.1 3.87 -.24Q4.9 .02 5.93 -.24Q5.98 -.1 5.96 .08Q4.9 .34 3.84 .08Z", "#c67a42") + F("M3.9 -.34Q4.9 -.06 5.9 -.34L5.78 -.56Q4.9 -.32 4.02 -.56Z", "#fdfcf9") + F("M4.3 -.66Q4.6 -.8 4.95 -.8L4.9 -.72Q4.6 -.7 4.3 -.66Z", "#f8cfa8"), 3, 1.1) + `</g>` + F(welle(3.5, 6.2, .14, .26) + welle(-3.1, -.6, .1, .2), "#fff", `opacity=".8"`), 9),
      css: [ablauf("fu-taucher-beine", 12, [[0, "translate(0,0)"], [35, "translate(0,0)", "ease-in"], [43, "translate(0,6.9px)"], [94, "translate(0,6.9px)", "ease-out"], [100, "translate(0,0)"]]), ablauf("fu-taucher-auf", 12, [[0, "translate(0,4.6px)"], [57, "translate(0,4.6px)", "ease-out"], [62, "translate(0,-.25px)", "ease-in-out"], [65, "translate(0,.1px)", "ease-in-out"], [74, "translate(0,-.06px)", "ease-in-out"], [84, "translate(0,.06px)", "ease-in"], [90, "translate(0,4.6px)"], [100, "translate(0,4.6px)"]]),
        ablauf("fu-taucher-kopf", 12, [[0, "rotate(0deg)"], [64, "rotate(0deg)", "ease-in-out"], [68, "rotate(-7deg)"], [76, "rotate(-7deg)", "ease-in-out"], [80, "rotate(2deg)"], [100, "rotate(0deg)"]])].join("\n") + `
.fu-taucher-kopf{transform-box:view-box;transform-origin:0px -.6px}.fu-taucher-letter{transform-box:view-box;transform-origin:2.15px -1.2px;animation:fu-taucher-letter 2.2s ease-in-out infinite alternate}@keyframes fu-taucher-letter{from{transform:rotate(-4deg)}to{transform:rotate(5deg)}}
.fu-taucher-flagge{animation:fu-taucher-flagge .8s ease-in-out infinite alternate}@keyframes fu-taucher-flagge{from{transform:skewY(-5deg)}to{transform:skewY(6deg) scale(.94,1)}}
.fu-taucher-wirbel{animation:fu-taucher-wirbel 12s linear infinite}@keyframes fu-taucher-wirbel{0%,42%{opacity:1}50%,93%{opacity:0}98%,100%{opacity:1}}
.fu-taucher-saum{animation:fu-taucher-saum 12s linear infinite}@keyframes fu-taucher-saum{0%,58%,91%,100%{opacity:0}61%,87%{opacity:1}}
.fu-taucher-blasen{animation:fu-taucher-blasen 12s linear infinite}@keyframes fu-taucher-blasen{0%,39%{opacity:0}43%,64%{opacity:1}71%,100%{opacity:0}}` };
  })(),
  // Rheinschwimmerin: krault gleichmäßig, zieht ihre Boje hinterher. Auf der Boje fährt eine Möwe mit.
  (() => {
    const haut = "#dfae86", hs = "#c08f6b", hf = "#b98a68", navy = "#3f5673", cap = "#ecc95f", cs = "#d3ae4b", T = 2.1;
    // Armzug: Stellungen von Ober- und Unterarm (0 = nach vorn, im Uhrzeigersinn): hinten heraus, Ellbogen hoch, vorn eintauchen, unter Wasser durchziehen
    const ZUG = [[0, 176, 170], [8, 208, 160], [15, 234, 150], [21, 254, 128], [26, 272, 82], [31, 290, 52], [38, 318, 33], [45, 344, 18], [52, 361, 9], [61, 380, 22], [72, 416, 84], [83, 462, 126], [92, 506, 156], [100, 536, 170]];
    const ober = ZUG.map(([p, a]) => [p, `rotate(${a}deg)`]), unter = ZUG.map(([p, a, b]) => [p, `rotate(${b - a}deg)`]);
    const armteil = (c, s) => `<g transform="translate(.96 0)"><g class="fu-rheinschwimmer-unterarm">` + G("-.17,-.14 .1,-.155 .5,-.13 .9,-.085 1.16,-.13 1.4,-.06 1.38,.05 1.12,.1 .9,.085 .46,.14 0,.165 -.17,.12", c) + G("-.1,.09 .46,.05 .9,.02 1.38,.01 1.38,.05 1.12,.1 .9,.085 .46,.14 0,.165", s) + `</g></g>` + G("-.22,-.15 .1,-.225 .6,-.175 1,-.145 1.11,0 1,.15 .55,.175 .05,.215 -.22,.13", c) + G("-.1,.1 .5,.06 1.08,.03 1,.15 .55,.175 .05,.215", s);
    const arm = (x, y, c, s, v) => `<g transform="translate(${x} ${y})" style="--v:${v}s"><g class="fu-rheinschwimmer-arm">${armteil(c, s)}</g></g>`;
    return { n: "rheinschwimmer", ort: "wasser", platz: "wasser-weg", zeit: "s", wetter: "sb",
      bild: fahrt(`<g transform="translate(2.4 0) scale(1.15)">` + kiel(-4, 4, .25, 2) + F("M-9 .02Q-7 -.14 -5.2 .02Q-7 .34 -9 .02ZM-2.4 .1Q.5 -.1 3.6 .1Q.6 .5 -2.4 .1Z", "#1f4666", `opacity=".15"`)
        + ueberWasser("rheinschwimmer", arm(1.5, -.34, hf, "#a2775a", f(-T / 2)) + `<g class="fu-wipp" style="--d:${f(T / 2)}s;--h:-.1px">`
          // Füße, Rücken, Badeanzug
          + [0, 1].map(i => `<g class="fu-rheinschwimmer-fuss" style="--v:${f(-i * .35)}s">` + G("-3.1,.3 -3.6,-.12 -4.1,-.3 -4.5,-.22 -4.4,0 -3.9,.3", i ? haut : hf) + `</g>`).join("")
          + G("1.9,.4! 1.95,-.45 1.3,-.68 .4,-.56 -.5,-.36 -1.2,-.48 -1.8,-.36 -2.4,-.06 -3,.14 -3,.4!", haut) + G("2.5,.4! 2.45,-.3 1.95,-.45 1.2,-.34 .5,-.2! .5,.4!", hs) + G("-1.3,.4! -1.36,-.02 -2,-.02 -2.9,.14 -3,.4!", hs) + G(".62,.4! .5,-.2 .26,-.54! -.5,-.36 -1.2,-.48 -1.6,-.42! -1.36,-.1 -1.3,.4!", navy) + G(".62,.4! .5,-.14 -.4,-.06 -1.34,-.04! -1.3,.4!", "#2f435c") + L("M.3 -.5Q.9 -.48 1.3 -.66", navy, .14)
          + `<g class="fu-rheinschwimmer-kopf"><g transform="translate(2.45 -.42) rotate(24)">` + kopfbild({ haut, kopf: "glatze", haar: "#7d452e" }) + G("-.7,.12 -.76,-.3 -.4,-.72 .1,-.76 .5,-.5 .6,-.2! .2,-.16 -.1,.1 -.36,.42", cap) + G("-.7,.12 -.76,-.3 -.4,-.72 -.3,-.3 -.24,.1 -.36,.42", cs) + L("M-.5 .02Q0 -.16 .3 -.1", "#33404f", .1) + G(".22,-.2 .62,-.24 .7,-.04 .56,.1 .28,.08", "#33404f") + F(kreis(.5, -.08, .1, .07), "#9fc3cf") + `</g></g></g>` + arm(1.3, -.36, haut, hs, 0))
        + L("M-1.6 -.06Q-3.9 .42 -5.9 -.2", "#8a5a3c", .07) + F(welle(-2.6, 3.4, .06, .22) + welle(1.9, 3.9, .02, .26), "#fff", `opacity=".85"`) + `<g class="fu-rheinschwimmer-gischt">` + G("-5,.14! -4.95,-.1 -4.68,-.34 -4.36,-.24 -4.12,-.56 -3.78,-.5 -3.56,-.22 -3.26,-.32 -2.98,-.1 -2.9,.14!", "#fff", `opacity=".92"`) + `</g>` + [[-4.5, -.5, 0], [-4, -.7, .2], [-3.5, -.5, .38]].map(([x, y, v], i) => `<path class="fu-auf" style="--d:.6s;--v:${f(-v)}s;--x:${f(-.25 - i * .12)}px;--h:-.55px;--o:1" fill="#fff" d="${kreis(x, y, .1, .12)}"/>`).join("")
        // Boje, darauf die Möwe
        + `<g class="fu-wipp" style="--d:1.3s;--h:.1px">` + am(-7.1, -.92, .86, moewe(1)) + G("-8.3,-.05 -8.3,-.55 -7.8,-.9 -7,-.96 -6.3,-.78 -5.85,-.3! -6.1,.1 -7,.2 -7.9,.18", "#e98b45") + G("-8.3,-.05 -7.4,-.18 -6.4,-.16 -5.85,-.3! -6.1,.1 -7,.2 -7.9,.18", "#c46d2f") + G("-7.9,-.66 -7.3,-.84 -6.7,-.78 -7.2,-.72", "#f7bd8d") + L("M-7.05 -.94Q-6.92 -.4 -7.05 .18", "#4a4540", .11) + `</g>` + F(welle(-8.8, -5.6, .12, .24), "#fff", `opacity=".85"`) + `</g>`,
        { von: 520, bis: 760, d: 60, v: -5, y: 11 }),
      css: ablauf("fu-rheinschwimmer-arm", T, ober).replace("linear infinite}", "linear var(--v,0s) infinite}") + "\n" + ablauf("fu-rheinschwimmer-unterarm", T, unter).replace("linear infinite}", "linear var(--v,0s) infinite}") + `
.fu-rheinschwimmer-fuss{animation:fu-rheinschwimmer-fuss .35s ease-in-out var(--v,0s) infinite alternate}@keyframes fu-rheinschwimmer-fuss{from{transform:translate(0,.5px) rotate(4deg)}to{transform:translate(0,-.1px) rotate(0deg)}}
.fu-rheinschwimmer-gischt{transform-box:fill-box;transform-origin:50% 100%;animation:fu-rheinschwimmer-gischt .35s ease-in-out infinite alternate}@keyframes fu-rheinschwimmer-gischt{from{transform:scale(.8,.55)}to{transform:scale(1.05,1.1)}}
.fu-rheinschwimmer-kopf{transform-box:view-box;transform-origin:2.2px -.3px;animation:fu-rheinschwimmer-kopf ${T}s ease-in-out infinite}@keyframes fu-rheinschwimmer-kopf{0%,55%,100%{transform:rotate(0deg)}12%,34%{transform:rotate(-20deg)}}` };
  })(),
];
