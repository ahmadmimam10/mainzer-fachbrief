// Fundstücke auf den Dächern der Stadt, in der fernen Stadt und auf den Hügeln. Koordinaten wie im Stadtband
// (1280 × 60, Horizont y = 60). Auf dem Handy ist nur x 535…745 im Bild – alles hier steht so, dass es auch dort zu sehen ist:
//   links   Flachdach 536…541 (y 48) · Kuppel der Christuskirche 541…559 (Laterne bis y 27,5, Mitte x 550)
//           Flachdach 559…564 (y 48) · Giebel 564…573 (Spitze 568,5 / 49)
//           Walmdach 573…584 (oben flach 575…581,5 bei y 47, Schornstein 579,25…580,15 bis y 45,6) – dahinter freier Himmel
//   rechts  Kirchturm 699…706 (Spitze 702,5 / 27, Schallfenster bei y 41,5) · Giebel 706…721 (Spitze 713,5 / 42)
//           Flachdach 721…728 (y 52) · Walmdach 728…740 (oben flach 730,6…737,4 bei y 47)
// Ferner Hügel: Zwischen Logo und Kirchturm (x 676…698) liegt sein Hang frei – Kamm bei y ≈ 39…36,5, sichtbar bis y ≈ 49.
// Ferne Stadt: Der Kran steht bei x 586 hinter den Häusern (links vom Logo, auf dem Handy wie am großen Bildschirm frei).
import { f, am, dreh, hinher, figur, vogel, huegelFern, TINTE, HAUT, kreis, rechteck, L, F, E } from "./hilfen.mjs";
import { geht, steht, pendel, wipp } from "./teile.mjs";

const kraehe = s => vogel({ s, farbe: "#2f2b28", bauch: "#45403b", schnabel: "#6b6156" });

const schornstein = (x, y, h = 2.2) => F(rechteck(x, y - h, 1.2, h), "#a8705a") + F(rechteck(x + .8, y - h, .4, h), "#000", `opacity=".1"`) + F(rechteck(x - .15, y - h - .3, 1.5, .34), "#8a5a48");

// Steigung des fernen Hügels zwischen zwei Stellen (für alles, was den Hang entlanggeht oder -fährt)
const hang = (y, x1, x2, innen) => `<g transform="translate(${x1} ${f(y(x1))}) rotate(${f(Math.atan2(y(x2) - y(x1), x2 - x1) * 180 / Math.PI)})">${innen}</g>`;

const DUNST = "#7d8a78";                                                         // Farbe von allem, was weit weg auf dem Hügel steht

const DACH = 47, KAMIN = [579.7, 45.6];                                           // das Walmdach 573…584 und sein Schornstein

// Schornsteinrauch: Schnee auf dem Schornstein, darüber Wölkchen, die größer werden und mit dem Wind davontreiben
const RAUCH = F(rechteck(KAMIN[0] - .52, KAMIN[1] - .16, 1.04, .2), "#fdfcf9")
  + [0, 1, 2, 3, 4].map(i => `<circle class="fu-sr" style="--v:${f(-i * 1.2)}s;--x:${f(2.6 + (i % 2) * 1.3)}px" cx="${KAMIN[0]}" cy="${f(KAMIN[1] - .5)}" r="${f(.5 + (i % 3) * .12)}" fill="#fff"/>`).join("");

// Windrad auf dem Kamm: Mast und Flügel laufen spitz zu
const windrad = (x, h, r, d, v) => { const y0 = huegelFern(x) + .3, y = y0 - h;
  return F(`M${f(x - .2)} ${f(y0)}L${f(x - .08)} ${f(y)}h.16L${f(x + .2)} ${f(y0)}Z`, "#b1b6b0")
    + dreh("fu-dreh", x, y, [0, 120, 240].map(w => `<path transform="rotate(${w} ${x} ${f(y)})" fill="#b9beb8" d="M${f(x - .12)} ${f(y)}L${f(x - .04)} ${f(y - r)}h.08L${f(x + .17)} ${f(y - r * .2)}L${f(x + .12)} ${f(y)}Z"/>`).join(""), `--d:${d}s;--v:${v}s`)
    + `<circle cx="${x}" cy="${f(y)}" r=".23" fill="#9aa09a"/>`; };

// Schaf am Hang: kopf = grast (der Kopf senkt sich), huepf = springt (Lamm)
const schaf = ([x, dy, s, art, v, klein]) => { const g = (.46 + dy * .03) * (klein ? .62 : 1);
  return am(x, huegelFern(x) + dy, g, (art === "huepf" ? `<g class="fu-huepf" style="--d:3.4s;--v:${v}s;--h:-1px;--x:${f(s * .5)}px">` : "<g>")
    + L("M-.64 -.55V0M-.34 -.55V0M.36 -.55V0M.66 -.55V0", "#5a5248", .17) + F(kreis(-.56, -.95, .56) + kreis(.04, -1.1, .62) + kreis(.6, -.95, .54) + kreis(0, -.72, .6), "#f6f3ea")
    + F(`M-.9 -.5Q0 -.1 .9 -.5Q0 -.34 -.9 -.5Z`, "#000", `opacity=".1"`)
    + `<g${art === "kopf" ? ` class="fu-sch-kopf" style="transform-box:view-box;transform-origin:${f(s * .5)}px -1.1px;--w:${60 * s}deg;--v:${v}s"` : ""}>`
    + E(s * 1.12, -1.2, .4, .48, "#5a5248", `transform="rotate(${-18 * s} ${f(s * 1.12)} -1.2)"`) + F(`M${f(s * .86)} -1.52l${f(-s * .32)} -.1l${f(s * .1)} .28Z`, "#5a5248") + `</g></g>`); };

export default [
  // Winter: Der Schornstein raucht – die Wölkchen werden größer und treiben mit dem Wind davon
  { n: "schornsteinrauch", ort: "stadt", platz: "dach-l3", zeit: "w", wetter: "sbn",
    bild: RAUCH,
    css: `.fu-sr{transform-box:fill-box;transform-origin:50% 50%;animation:fu-sr 6s ease-out var(--v,0s) infinite}@keyframes fu-sr{0%{translate:0 0;scale:.45;opacity:0}10%{opacity:.8}100%{translate:var(--x,3px) -9px;scale:1.9;opacity:0}}`,
    // im Kalender: das Walmdach mit seinem Schornstein (wie im Stadtband, mit eingepasst) vor einem kühlen Winterhimmel, damit der Rauch zu sehen ist;
    // Wände und Nachbardächer als Hintergrund
    kalender: { bild: F("M573 50L575.42 47H581.58L584 50ZM579.25 47.3V45.6h.9v1.7Z", "#a89d90") + F("M579.82 47H581.58L584 50H579.82Z", "#3d3428", `opacity=".075"`) + RAUCH,
      hinter: F("M564 60V52H573V50H584V54H598V60Z", "#bcb3a6") + F("M564 52L568.5 49L573 52Z", "#a89d90") + L("M563.8 52H573.2M572.8 50H584.2M583.8 54H598", "#9e9386", .12),
      css: `svg.k-band:has(.fu-schornsteinrauch)>rect{fill:#c8d1d9}` } },
  // Die Stadtfahne weht auf der Kuppel: Die Welle läuft vom Mast nach außen
  { n: "kuppelfahne", ort: "stadt", platz: "dach-kuppel", wetter: "sbr",
    bild: L("M550 27.5V22.6", "#8a8276", .12) + `<circle cx="550" cy="22.5" r=".17" fill="#e3b23c"/>`
      + Array.from({ length: 12 }, (_, i) => { const x = 550.06 + i * .4; return `<g class="fu-wipp" style="--d:.7s;--v:${f(i * .08 - 1.4)}s;--h:${f(.06 + i * .026)}px">` + F(rechteck(x, 22.9, .43, 1.05), "#d6243a") + F(rechteck(x, 23.95, .43, 1.05), "#fdfcf9")
        + (i % 6 > 2 ? F(rechteck(x, 22.9, .43, 2.1), "#000", `opacity=".045"`) : "") + `</g>`; }).join("")
      + `<g class="fu-wipp" style="--d:.7s;--v:${f(6 * .08 - 1.4)}s;--h:${f(.06 + 6 * .026)}px">` + L("M552.1 23.44h.8", "#fdfcf9", .08) + F(kreis(552.1, 23.44, .21) + kreis(552.9, 23.44, .21), "#fdfcf9") + F(kreis(552.1, 23.44, .09) + kreis(552.9, 23.44, .09), "#d6243a") + `</g>` },
  // Stadtimker auf dem Dach: Die Bienen schwirren um die Kästen
  { n: "stadtimker", ort: "stadt", platz: "dach-l3", zeit: "fs", stufe: 2,
    bild: [[575.2, "#f4c542"], [576.7, "#6fb0e6"], [578.2, "#fdfcf9"]].map(([x, c]) => F(rechteck(x, DACH - 1.5, 1.3, 1.5), c, `stroke="#000" stroke-opacity=".15" stroke-width=".06"`) + L(`M${x} ${DACH - .78}h1.3`, "#000", .05, `opacity=".22"`)
        + F(rechteck(x - .1, DACH - 1.7, 1.5, .26), "#8a5f38") + F(rechteck(x + .4, DACH - .36, .5, .13), TINTE)).join("")
      + am(580.9, DACH, .6, figur({ s: -1, mantel: "#fdfcf9", hose: "#f1ede4", kopf: "hut", hut: "#f1ede4", haar: "#f1ede4", armV: [-1.3, -3], klV: "fu-pendel", schatten: false, inHand: F("M-1.9 -3.3h.7v.8h-.7Z", "#8f9aa3") + L("M-1.9 -3.1l-.4 -.3", "#8f9aa3", .16) })
        + `<ellipse cx="-.1" cy="-4.5" rx=".8" ry=".74" fill="#fff" opacity=".4"/>`)
      + [0, 1].map(i => `<circle class="fu-auf" style="--d:2.4s;--v:${-i * 1.2}s;--x:-1.2px;--h:-1.6px;--o:.6" cx="579.5" cy="${DACH - 2}" r=".3" fill="#fff"/>`).join("")
      + [[575.8, 45, .8, .5, 1.1, 1.7, 0], [577.3, 44.5, 1.1, .6, 1.5, 1.1, -.4], [578.8, 44.8, .7, .5, .9, 1.4, -.8], [576.6, 44.1, 1.3, .4, 1.9, 1.3, -.2], [578, 43.9, .9, .6, 1.3, 2.1, -1]]
        .map(([x, y, a, b, d1, d2, v]) => `<g class="fu-bi-x" style="--a2:${a}px;--d:${d1}s;--v:${v}s"><g class="fu-bi-y" style="--b2:${b}px;--d:${d2}s;--v:${v}s"><circle cx="${x}" cy="${y}" r=".13" fill="#3d3934"/><circle cx="${x}" cy="${y}" r=".07" fill="#f4c542"/></g></g>`).join(""),
    css: `.fu-bi-x{animation:fu-bi-x var(--d) ease-in-out var(--v) infinite alternate}@keyframes fu-bi-x{from{translate:calc(var(--a2) * -1) 0}to{translate:var(--a2) 0}}
.fu-bi-y{animation:fu-bi-y var(--d) ease-in-out var(--v) infinite alternate}@keyframes fu-bi-y{from{translate:0 calc(var(--b2) * -1)}to{translate:0 var(--b2)}}` },
  // ---- Hügel und ferne Stadt ----
  // Windräder auf dem fernen Hügel (drei links der Türme – die sieht man auch auf dem Handy –, drei rechts davon)
  { n: "windraeder", ort: "ferne", platz: "huegel-r", wetter: "sbrn",
    bild: [[679.2, 8, 2.8, 5.6, -.8], [686.2, 10.6, 3.3, 6.6, -1.4], [693.4, 7.4, 2.6, 4.8, -3], [741.6, 8.6, 3, 5.2, 0], [748.4, 10.4, 3.3, 6.4, -2.2], [754.6, 7.8, 2.7, 4.6, -3.4]].map((w, i) => (i === 3 ? `<g class="k-ohne">` : "") + windrad(...w) + (i === 5 ? "</g>" : "")).join("") },
  // Sendemast mit Warnlicht
  { n: "sendemast", ort: "ferne", platz: "huegel-r", wetter: "sbrn",
    bild: (() => { const x = 688, y0 = huegelFern(x) + .3; let d = ""; for (let i = 0; i < 6; i++) d += `M${f(x - .5 + i * .07)} ${f(y0 - i * 1.9)}L${f(x + .5 - (i + 1) * .07)} ${f(y0 - (i + 1) * 1.9)}M${f(x + .5 - i * .07)} ${f(y0 - i * 1.9)}L${f(x - .5 + (i + 1) * .07)} ${f(y0 - (i + 1) * 1.9)}`;
      return L(`M${x - .5} ${f(y0)}L${x - .08} ${f(y0 - 11.4)}M${x + .5} ${f(y0)}L${x + .08} ${f(y0 - 11.4)}`, "#b5aaa0", .14) + L(d, "#b5aaa0", .08) + L(`M${x - .6} ${f(y0 - 7.6)}h1.2M${x - .5} ${f(y0 - 9.5)}h1`, "#a89a90", .12)
        + F(kreis(x - .62, y0 - 8.1, .36), "#cfc6bc") + F(kreis(x + .56, y0 - 9.9, .28), "#cfc6bc") + L(`M${x} ${f(y0 - 11.4)}V${f(y0 - 13.6)}`, "#d98a8a", .14)
        + `<circle class="fu-blink" style="--d:1.1s;--v:-.5s" cx="${x}" cy="${f(y0 - 7.6)}" r=".16" fill="#e8463c"/>`
        + `<circle class="fu-sm-hof" cx="${x}" cy="${f(y0 - 13.8)}" r=".7" fill="#e8463c"/><circle class="fu-blink" style="--d:1.1s" cx="${x}" cy="${f(y0 - 13.8)}" r=".26" fill="#e8463c"/>`; })(),
    css: `.fu-sm-hof{transform-box:fill-box;transform-origin:50% 50%;animation:fu-sm-hof 2.2s ease-out infinite}@keyframes fu-sm-hof{0%{scale:.4;opacity:.5}100%{scale:1.7;opacity:0}}` },
  // Ein Hirsch auf der Hügelkuppe: Er äst, hebt den Kopf und lauscht
  { n: "hirsch", ort: "ferne", platz: "huegel-r", zeit: "hw", wetter: "sbn", stufe: 2,
    bild: am(690.5, huegelFern(690.5) + .2, 1, L("M-1 -1.4L-1.1 0M-.68 -1.4L-.6 0M.72 -1.4L.68 0M1 -1.4L1.12 0", DUNST, .17)
      + F("M-1.3 -1.75Q-1.2 -2.2 -.4 -2.15Q.6 -2.2 1.1 -2.05Q1.4 -1.7 1.15 -1.3Q.3 -1 -.9 -1.2Q-1.4 -1.3 -1.3 -1.75Z", DUNST) + pendel(-1.28, -1.9, F("M-1.28 -1.95l-.3 .34l.34 .04Z", DUNST), 16, .7)
      + dreh("fu-hirsch-kopf", .95, -1.85, L("M.95 -1.8L1.5 -2.95", DUNST, .38) + E(1.78, -3.1, .44, .25, DUNST, `transform="rotate(14 1.78 -3.1)"`) + F("M1.42 -3.2l-.34 -.3l.44 .06Z", DUNST)
        + L("M1.5 -3.25L1.2 -4.25M1.3 -3.85L.88 -3.95M1.25 -4.05L1.5 -4.5M1.7 -3.3L1.92 -4.25M1.86 -3.85L2.28 -4M1.92 -4.15L1.72 -4.56", DUNST, .1))),
    css: `.fu-hirsch-kopf{animation:fu-hirsch-kopf 11s ease-in-out infinite}@keyframes fu-hirsch-kopf{0%,28%{rotate:0deg}38%,50%{rotate:104deg}53%{rotate:94deg}56%,70%{rotate:104deg}79%{rotate:-6deg}83%,100%{rotate:0deg}}` },
  // Zwei Wanderer auf dem Kamm
  { n: "wanderer", ort: "ferne", platz: "huegel-r", zeit: "fsh",
    bild: hang(huegelFern, 680, 698, hinher(am(0, 0, .4, figur({ gehen: true, mantel: "#d6243a", hose: "#5a5248", kopf: "hut", hut: "#8a8a5a", schatten: false,
          hinten: F("M-1.25 -3.7Q-1.25 -3.95 -1 -3.95H-.5V-2.3H-1Q-1.25 -2.3 -1.25 -2.55Z", "#4f8fd0") + F("M-1.25 -2.85h.75v.55h-.5Q-1.25 -2.3 -1.25 -2.55Z", "#000", `opacity=".16"`), armV: [1.05, -2.9], inHand: L("M1.05 -3.4L1.4 -.05", "#8a6a48", .13) }), "fu-geht", "--fg:.4")
        + am(-2.3, 0, .37, figur({ gehen: true, mantel: "#f4c542", hose: "#4b5261", kopf: "zopf", haar: "#6b4a2e", schatten: false, hinten: F("M-1.25 -3.7Q-1.25 -3.95 -1 -3.95H-.5V-2.3H-1Q-1.25 -2.3 -1.25 -2.55Z", "#3f7a52") + F("M-1.2 -4.2h.6v.3h-.6Z", "#e9506b") }), "fu-geht", "--fg:.37"),
        { von: 1.4, bis: 17, d: 64, y: .15 })) },
  // Schafe am Hang: Sie grasen, das Lamm springt
  { n: "schafe", ort: "ferne", platz: "huegel-r", zeit: "fs",
    bild: [[685.3, 1.8, 1, "", 0], [679, 2.4, 1, "kopf", 0], [692.4, 2.6, -1, "", 0], [689.4, 2.4, 1, "huepf", -1, true], [687.6, 4.2, 1, "kopf", -4.4], [682.4, 4.6, -1, "kopf", -2.6], [695.6, 4.6, 1, "kopf", -5.5], [690.8, 6.6, -1, "kopf", -1.2]].map(schaf).join(""),
    css: `.fu-sch-kopf{animation:fu-schaf 7s ease-in-out var(--v,0s) infinite}@keyframes fu-schaf{0%,12%{rotate:0deg}22%,50%{rotate:var(--w)}54%{rotate:calc(var(--w) * .8)}58%,80%{rotate:var(--w)}90%,100%{rotate:0deg}}` },
  // Weinlese: Der Traktor tuckert durch die Reben, zwei Leute schneiden Trauben
  { n: "weinlese", ort: "ferne", platz: "huegel-r", zeit: "h",
    bild: [0, 1, 2, 3].map(r => { let d = ""; for (let x = 677.4 + r * .35; x <= 697.2; x += 1.1) d += `M${f(x)} ${f(huegelFern(x) + 2.2 + r * 1.9)}v-.85`; return L(d, r % 2 ? "#b98a3e" : "#8f9a4e", .36); }).join("")
      + [[684.6, 4.1, "#4a7399", 1, 0], [692.2, 6, "#b0483c", -1, -.5]].map(([x, dy, farbe, s, v]) => am(x, huegelFern(x) + dy, .3, figur({ s, mantel: farbe, hose: "#5a5248", kopf: "hut", hut: "#e6cf9a", schatten: false, armV: [s * 1.05, -2.5], klV: "fu-wl-arm",
          hinten: F(`M${f(-s * 1.3)} -3.9h${f(s * .8)}l${f(-s * .15)} 1.6h${f(-s * .5)}Z`, "#b98a5a") + F(kreis(-s * .9, -3.95, .22) + kreis(-s * 1.15, -3.9, .2), "#7a4a8a") }), "", ``).replace(`fu-wl-arm"`, `fu-wl-arm" data-v="${v}"`)).join("")
      + hang(x => huegelFern(x) + 3.2, 679, 696, hinher(`<g class="fu-wipp" style="--d:.18s;--h:-.05px">` + L("M-.25 -.45H.05", "#5f564c", .12) + F("M-1.6 -.9H-.2V-.3H-1.6Z", "#8a5f38") + F(kreis(-1.25, -1, .2) + kreis(-.85, -1.06, .2) + kreis(-.48, -1, .2), "#7a4a8a")
        + F(kreis(.47, -1.5, .17), HAUT[0]) + F("M.24 -1.58h.5v-.1h-.5Z", "#e6cf9a") + F("M0 -1.2H.9V-.7H1.5V-.3H0Z", "#d6243a") + F("M.15 -1.75H.8V-1.2H.15Z", "#fdfcf9", `opacity=".5"`) + L("M1.3 -.7V-1.3", "#5f564c", .1)
        + F(kreis(-.9, -.22, .24) + kreis(.35, -.3, .32) + kreis(1.25, -.22, .22), TINTE) + F(kreis(-.9, -.22, .09) + kreis(.35, -.3, .13) + kreis(1.25, -.22, .08), "#b9b1a3") + `</g>`
        + `<circle class="fu-auf" style="--d:1.4s;--x:-.8px;--h:-1.2px;--o:.6" cx="1.3" cy="-1.4" r=".2" fill="#fff"/>`, { von: 1.5, bis: 15.5, d: 40, y: 0 })),
    css: `.fu-wl-arm{animation:fu-wl-arm 1.1s ease-in-out infinite alternate}.fu-wl-arm[data-v="-0.5"]{animation-delay:-.5s}@keyframes fu-wl-arm{from{rotate:-12deg}to{rotate:22deg}}` },
  // Über der fernen Stadt dreht sich ein Baukran und zieht seine Last hoch
  { n: "baukran", ort: "fern", platz: "fern-l", wetter: "sbrn",
    bild: `<g transform="translate(53 0)">` + L("M532.7 57V34.6M533.3 57V34.6", "#c9b06a", .14) + L(Array.from({ length: 11 }, (_, i) => `M532.7 ${57 - i * 2}L533.3 ${55 - i * 2}`).join(""), "#c9b06a", .08) + F(rechteck(532.4, 35.2, 1.2, 1), "#d9c98a") + F(rechteck(532.9, 35.4, .5, .44), "#f4ecd0")
      + dreh("fu-kran", 533, 34.6, L("M528.6 34.4H545M533 32.4L528.6 34.4M533 32.4L545 34.4M533 34.4V32.4", "#c9b06a", .16) + L("M535 34.4L535 32.75M537.4 34.4V33.15M539.8 34.4V33.55M542.2 34.4V33.95", "#c9b06a", .07) + F(rechteck(528.4, 34.4, 1.6, .9), "#a89a80")
        + dreh("fu-pendel", 541.5, 34.4, dreh("fu-kran-seil", 541.5, 34.4, L("M541.5 34.4V41.6", "#a89a80", .07)) + `<g class="fu-kran-last">` + L("M541.5 41.5l-.5 .4M541.5 41.5l.5 .4", "#a89a80", .06) + F(rechteck(540.8, 41.85, 1.4, .8), "#c9a67c") + F(rechteck(541.7, 41.85, .5, .8), "#000", `opacity=".1"`) + `</g>`, "--w:3deg;--d:2.6s"))
      + `<circle class="fu-blink" style="--d:1.2s" cx="533" cy="32.2" r=".2" fill="#e8463c"/></g>`,
    css: `.fu-kran{animation:fu-kran 26s ease-in-out infinite alternate}@keyframes fu-kran{from{scale:1 1}to{scale:-.75 1}}
.fu-kran-seil{animation:fu-kran-seil 11s ease-in-out infinite alternate}@keyframes fu-kran-seil{from{scale:1 1}to{scale:1 .5}}
.fu-kran-last{animation:fu-kran-last 11s ease-in-out infinite alternate}@keyframes fu-kran-last{from{translate:0 0}to{translate:0 -3.6px}}` },
];
