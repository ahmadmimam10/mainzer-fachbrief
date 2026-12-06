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
import { katze, pendel } from "./ufer-leute.mjs";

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
  // Eine Katze streift übers Dach – der Spatz am Rand bringt sich rechtzeitig in Sicherheit
  { n: "dachkatze", ort: "stadt", platz: "dach-r2", wetter: "sbn",
    bild: am(737.2, 47, .7, `<g class="fu-dk-spatz">${vogel({ s: -1 })}</g>`) + hinher(am(0, 0, .62, katze({ farbe: "#d98a3d", auge: "#3d3934" })), { von: 731.9, bis: 735.4, d: 20, y: 47 }),
    css: `.fu-dk-spatz{animation:fu-dk-spatz 20s ease-in-out infinite}@keyframes fu-dk-spatz{0%,34%{translate:0 0;opacity:1}37%{translate:0 -.5px;opacity:1}39%{translate:0 0;opacity:1}42%{translate:.5px -.7px;opacity:1}49%{translate:3px -3.6px;opacity:0}80%{translate:3px -3.6px;opacity:0}88%{translate:.3px -.7px;opacity:1}92%,100%{translate:0 0;opacity:1}}` },

  // Der Schornsteinfeger bringt Glück: Die Kugel mit dem Besen fährt in den Schornstein und wieder heraus
  { n: "schornsteinfeger", ort: "stadt", platz: "dach-l2", wetter: "sbn",
    bild: am(561.5, 48, .6, figur({ mantel: "#2f2b28", hose: "#2f2b28", kopf: "hut", hut: "#2f2b28", haar: "#2f2b28", armV: [1.3, -5], schatten: false,
        vorn: L(kreis(-.2, -3.2, .44), "#8a7d6e", .13),
        inHand: dreh("fu-sf-seil", 1.3, -5, L("M1.3 -5V-4.75", "#6b6156", .1)) + `<g class="fu-sf-besen">` + L("M.8 -4.72H1.8", "#2f2b28", .22) + L("M.86 -4.86v.28M1.08 -4.86v.28M1.3 -4.86v.28M1.52 -4.86v.28M1.74 -4.86v.28", "#2f2b28", .06) + F(kreis(1.3, -4.42, .26), "#3d3934") + `</g>`,
        hinten: L("M-1 -4.6L.1 -.2M-.3 -4.9L.8 -.5M-.84 -3.8l.7 -.3M-.6 -2.8l.7 -.3M-.35 -1.8l.7 -.3M-.1 -.9l.7 -.3", "#b98a5a", .14) }))
      + schornstein(562.1, 48, 2.2) + [0, 1, 2].map(i => `<circle class="fu-auf" style="--d:3.6s;--v:${f(-i * 1.2)}s;--x:1.6px;--h:-3.4px;--o:.5" cx="562.9" cy="45.2" r="${f(.3 + i * .13)}" fill="#3d3934"/>`).join(""),
    css: `.fu-sf-seil{animation:fu-sf-seil 3.6s ease-in-out infinite}@keyframes fu-sf-seil{0%,12%,100%{scale:1 1}50%,62%{scale:1 10.6}}
.fu-sf-besen{animation:fu-sf-besen 3.6s ease-in-out infinite}@keyframes fu-sf-besen{0%,12%,100%{translate:0 0}50%,62%{translate:0 2.4px}}` },

  // Storchennest auf dem Schornstein: Der Storch wirft den Kopf zurück und klappert
  { n: "storchennest", ort: "stadt", platz: "dach-l3", zeit: "fs",
    bild: am(KAMIN[0], KAMIN[1] + .05, 1, E(0, -.28, 1.9, .56, "#8a6a48") + L("M-1.7 -.42l.9 .4M-.5 -.02l1.1 -.5M.9 -.02l.8 -.5M-1.3 -.64h2.6M-1.9 -.5l-.42 -.3M1.9 -.46l.45 -.26", "#6b4a2c", .11)
      + `<g class="fu-wipp" style="--d:.8s;--h:-.18px">` + F(kreis(1.05, -.86, .3), "#d9d4cc") + F("M1.3 -.94l.42 .09l-.42 .1Z", "#5f564c") + `<circle cx="1.14" cy="-.92" r=".05" fill="${TINTE}"/></g>`
      + L("M-.42 -.6V-2.5", "#d6243a", .1) + L("M-.02 -2.55L.32 -1.8L-.04 -1.25", "#d6243a", .1, `stroke-linejoin="round"`)
      + E(-.2, -3.05, 1.3, .7, "#fdfdfd", `transform="rotate(-14 -.2 -3.05)"`) + F("M-1.5 -3.15Q-1.1 -2.2 .2 -2.5Q-.7 -3.4 -1.5 -3.15Z", "#2f2b28") + F("M-1.45 -3.1l-.56 .52l.74 -.1Z", "#2f2b28")
      + dreh("fu-sn-hals", .75, -3.35, L("M.75 -3.35Q1.5 -4.1 1.2 -5.1", "#fdfdfd", .36) + F(kreis(1.25, -5.3, .36), "#fdfdfd") + `<circle cx="1.36" cy="-5.36" r=".06" fill="${TINTE}"/>`
        + F("M1.55 -5.42L3.4 -5.14L1.55 -5.2Z", "#d6243a") + dreh("fu-sn-schnabel", 1.55, -5.24, F("M1.55 -5.3L3.4 -5.1L1.55 -5.08Z", "#c21f33")))),
    css: `.fu-sn-hals{animation:fu-sn-hals 7s ease-in-out infinite}@keyframes fu-sn-hals{0%,44%,90%,100%{rotate:0deg}52%,82%{rotate:-52deg}}
.fu-sn-schnabel{animation:fu-sn 7s linear infinite}@keyframes fu-sn{0%,52%,82%,100%{rotate:0deg}55%,61%,67%,73%,79%{rotate:13deg}58%,64%,70%,76%{rotate:1deg}}` },

  // Wäsche trocknet auf dem Dach
  { n: "waescheleine", ort: "stadt", platz: "dach-l3", zeit: "fs", wetter: "s",
    bild: L(`M575.5 ${DACH}V43.9M581.2 ${DACH}V43.9M575.2 44.05h.6M580.9 44.05h.6`, "#857d70", .16) + L("M575.5 44.2Q578.35 45.6 581.2 44.2", "#6b6156", .07)
      + F(`M577.25 ${DACH - .55}h1.3l-.16 .55h-.98Z`, "#b98a5a") + E(577.9, DACH - .58, .5, .2, "#fdfcf9")
      + [[576.4, "#fdfcf9", "M-.6 0H.6L1 .5L.7 .8L.55 .6V1.7H-.55V.6L-.7 .8L-1 .5Z"], [577.55, "#d6243a", "M-.2 0H.2V.9L.5 1.1V1.3H-.2Z"], [578.08, "#d6243a", "M-.2 0H.2V.9L.5 1.1V1.3H-.2Z"], [579.05, "#6fb0e6", "M-.8 0H.8V1.6H-.8Z"], [580.3, "#f4c542", "M-.6 0H.6L1 .5L.7 .8L.55 .6V1.7H-.55V.6L-.7 .8L-1 .5Z"]]
        .map(([x, c, d], i) => { const t = (x - 575.5) / 5.7; return `<g transform="translate(${x} ${f(44.2 + 2 * t * (1 - t) * 1.4)}) scale(.7)">` + pendel(0, 0, F(d, c, `stroke="#000" stroke-opacity=".14" stroke-width=".06"`), 9, 1.3 + i * .17, -i * .4) + `</g>`; }).join("") },

  // Krähen auf dem Flachdach: eine pickt, eine ruft, eine hüpft
  { n: "kraehen", ort: "stadt", platz: "dach-r2", zeit: "hw", wetter: "sbrn",
    bild: am(731.6, 47, 1.05, `<g class="fu-pick" style="--d:3.8s">${kraehe(1)}</g>`)
      + am(734.2, 47, 1.15, `<g class="fu-kr-ruf">${kraehe(-1)}</g><g class="fu-kr-laut">` + L("M-1.5 -1.5l-.5 -.3M-1.62 -1.1h-.6M-1.5 -.7l-.5 .25", "#5f564c", .09) + `</g>`)
      + am(736.6, 47, 1, kraehe(-1), "fu-huepf", "--d:3.2s;--h:-.6px;--x:-.4px"),
    css: `.fu-kr-ruf{transform-box:fill-box;transform-origin:60% 100%;animation:fu-kr-ruf 5.6s ease-in-out infinite}@keyframes fu-kr-ruf{0%,58%,84%,100%{rotate:0deg}63%,68%,73%,78%{rotate:-13deg}65.5%,70.5%,75.5%{rotate:-6deg}}
.fu-kr-laut{animation:fu-kr-laut 5.6s linear infinite}@keyframes fu-kr-laut{0%,60%,82%,100%{opacity:0}63%,68%,73%,78%{opacity:.9}65.5%,70.5%,75.5%{opacity:.15}}` },

  // Dachterrasse mit Sonnenschirm: ab und zu ein Schluck, der Fuß wippt
  { n: "dachterrasse", ort: "stadt", platz: "dach-r2", zeit: "s", wetter: "s",
    bild: am(720.9, 52, 1, F(rechteck(4.5, -.2, .8, .2), "#5f564c")
      + pendel(4.9, 0, L("M4.9 0V-5", "#857d70", .12) + F("M2.3 -4.4Q4.9 -7.1 7.5 -4.4Z", "#f4c542") + F("M4.1 -4.4Q4.9 -7.1 5.7 -4.4Z", "#fdfcf9") + F("M2.3 -4.4Q3.1 -6 4.9 -5.75Q3.7 -5.5 3.3 -4.4Z", "#000", `opacity=".08"`) + F(kreis(4.9, -5.82, .13), "#857d70"), 1.2, 3.4)
      + L("M.3 -1.75L1.9 -.7H3.5", "#8a5f38", .16, `stroke-linejoin="round"`) + L("M.8 -1.4L.5 0M2 -.7L1.8 0M3.3 -.7L3.5 0", "#8a5f38", .12)
      + L("M2 -.98L2.85 -1.5L3.45 -.95", "#4a7399", .34, `stroke-linejoin="round"`) + dreh("fu-pendel", 3.45, -.95, L("M3.45 -.95l.32 -.42", HAUT[0], .2), "--w:14deg;--d:.6s")
      + L("M.85 -1.72L2 -.98", "#e9506b", .5) + F(kreis(.5, -2.1, .42), HAUT[0]) + F("M.086 -2.173A.42 .42 0 0 1 .844 -2.341Z", "#6b4a2e") + L("M.6 -2.1h.34", TINTE, .11)
      + dreh("fu-dt-arm", .95, -1.55, L("M.95 -1.55L1.75 -1.35", "#e9506b", .22) + F(kreis(1.8, -1.35, .13), HAUT[0]) + F("M1.68 -1.86h.3l-.05 .46h-.2Z", "#f19a4a"))
      + F("M6.1 -.8h.9l-.15 .8h-.6Z", "#b0483c") + F(kreis(6.55, -1.3, .5) + kreis(6.15, -1.05, .36) + kreis(7, -1.1, .36), "#6fa55f") + F(kreis(6.4, -1.42, .2), "#8fc27e")),
    css: `.fu-dt-arm{animation:fu-dt-arm 7s ease-in-out infinite}@keyframes fu-dt-arm{0%,38%,62%,100%{rotate:0deg}45%,55%{rotate:-58deg}}` },

  // Die Glocken läuten: Glocke und Klöppel schwingen, der Klang breitet sich aus
  { n: "glocken", ort: "stadt", platz: "dach-t", wetter: "sbrn",
    bild: dreh("fu-pendel", 702.5, 40.7, F("M702.22 40.75Q702.2 41.8 701.9 42.15H703.1Q702.8 41.8 702.78 40.75Q702.5 40.55 702.22 40.75Z", "#e3b23c") + F("M702.5 40.62Q702.7 40.66 702.78 40.75Q702.8 41.8 703.1 42.15H702.62Z", "#000", `opacity=".13"`)
        + dreh("fu-gl-kl", 702.5, 41.2, L("M702.5 41.2V42.3", "#8a6a2a", .09) + `<circle cx="702.5" cy="42.36" r=".13" fill="#8a6a2a"/>`), "--w:22deg;--d:.5s")
      + [2, 3.2, 4.4].map((r, i) => `<path class="fu-gl" style="animation-delay:${-i * .5}s" fill="none" stroke="#fff" stroke-width=".16" stroke-linecap="round" d="M${f(702.5 - r)} ${f(41.5 - r * .5)}A${r} ${r} 0 0 0 ${f(702.5 - r)} ${f(41.5 + r * .5)}M${f(702.5 + r)} ${f(41.5 - r * .5)}A${r} ${r} 0 0 1 ${f(702.5 + r)} ${f(41.5 + r * .5)}"/>`).join(""),
    css: `.fu-gl{transform-box:view-box;transform-origin:702.5px 41.5px;animation:fu-gl 1.5s ease-out infinite}@keyframes fu-gl{0%{opacity:0;scale:.9}30%{opacity:.9}100%{opacity:0;scale:1.12}}
.fu-gl-kl{animation:fu-gl-kl .5s ease-in-out -.14s infinite alternate}@keyframes fu-gl-kl{from{rotate:15deg}to{rotate:-15deg}}` },

  // Der goldene Wetterhahn dreht sich im Wind und pendelt sich ein
  { n: "wetterhahn", ort: "stadt", platz: "dach-t", wetter: "sbrn",
    bild: L("M702.5 27V23.9", "#8a6a2a", .12) + `<circle cx="702.5" cy="26.2" r=".22" fill="#e3b23c"/>` + L("M701.3 25.5H703.7", "#8a6a2a", .09) + F(kreis(701.3, 25.5, .1) + kreis(703.7, 25.5, .1), "#e3b23c")
      + dreh("fu-wh", 702.5, 24, L("M701.2 24.45H703.9", "#8a6a2a", .09) + F("M703.9 24.2l.5 .25l-.5 .25Z", "#e3b23c") + F("M701.2 24.2l-.36 .25l.36 .25Z", "#e3b23c")
        + F("M701.3 23.9Q701 23 701.7 22.3Q701.5 23.1 702.2 23.2Q702.6 22.3 703.3 22.3L703.2 21.9L703.6 22.2L703.7 21.8L703.95 22.3Q704.3 22.5 704.3 22.9L703.8 22.9Q703.9 23.9 702.9 23.95Z", "#e3b23c")
        + F("M701.3 23.9Q701 23 701.7 22.3Q701.45 23 701.75 23.55Q701.5 23.7 701.3 23.9Z", "#000", `opacity=".14"`) + F("M703.9 22.9l.5 .12l-.5 .14Z", "#d6243a") + F("M703.86 23.02q.1 .34 -.14 .4q-.1 -.2 .14 -.4Z", "#d6243a") + `<circle cx="703.72" cy="22.6" r=".06" fill="#8a6a2a"/>`),
    css: `.fu-wh{animation:fu-wh 9s ease-in-out infinite}@keyframes fu-wh{0%,18%{scale:1 1}27%{scale:-1 1}30%{scale:-.8 1}33%,56%{scale:-1 1}65%{scale:1 1}68%{scale:.82 1}71%,100%{scale:1 1}}` },

  // An der Kuppel wird gebaut: oben wird gehämmert, unten ein Brett getragen, der Eimer fährt am Seil
  { n: "geruest", ort: "stadt", platz: "dach-kuppel",
    bild: F(rechteck(541.8, 35.4, 6.4, 9.6), "#7fb08a", `opacity=".22"`) + L("M541.8 45V35.4M543.9 45V35.4M546.1 45V35.4M548.2 45V35.4M541.8 37.6H548.2M541.8 40H548.2M541.8 42.4H548.2M541.8 42.4L543.9 40L546.1 42.4L548.2 40M541.8 37.6L543.9 35.4", "#8f9aa3", .13)
      + F(rechteck(541.6, 37.5, 6.8, .22) + rechteck(541.6, 39.9, 6.8, .22) + rechteck(541.6, 42.3, 6.8, .22), "#b98a5a")
      + L("M546.75 42.3V39.9M547.25 42.3V39.9M546.75 41.7h.5M546.75 41.1h.5M546.75 40.5h.5", "#c9a67c", .08)
      + L("M548.2 35.6H549.2", "#8f9aa3", .13) + `<circle cx="549" cy="35.78" r=".17" fill="#6b6156"/>` + dreh("fu-ger-seil", 549, 35.9, L("M549 35.9V37.1", "#6b6156", .07))
      + `<g class="fu-ger-eimer">` + L("M548.7 37.32Q549 36.9 549.3 37.32", "#6b6156", .06) + F("M548.64 37.3h.72l-.1 .72h-.52Z", "#8f9aa3") + F("M549.1 37.3h.26l-.1 .72h-.16Z", "#000", `opacity=".14"`) + `</g>`
      + am(545, 37.5, .42, figur({ mantel: "#5a6a7a", kopf: "helm", hut: "#f4c542", armV: [1.4, -3.9], klV: "fu-ger-arm", inHand: L("M1.4 -3.9L1.9 -4.9", "#6b4a2c", .22) + F("M1.5 -5.3h.9v.5h-.9Z", "#5f564c"), schatten: false }))
      + hinher(am(0, 0, .42, figur({ gehen: true, mantel: "#f19a4a", kopf: "helm", hut: "#fdfcf9", haut: HAUT[1], schatten: false, armV: [.75, -4.2], inHand: L("M-1.9 -4.36H2.5", "#c9a67c", .26) }), "fu-geht", "--fg:.42"), { von: 542.9, bis: 545.7, d: 12, y: 42.3 }),
    css: `.fu-ger-arm{animation:fu-ger .45s ease-in infinite alternate}@keyframes fu-ger{from{rotate:-24deg}to{rotate:12deg}}
.fu-ger-seil{animation:fu-ger-seil 9s ease-in-out infinite}@keyframes fu-ger-seil{0%,10%,90%,100%{scale:1 1}45%,55%{scale:1 6.33}}
.fu-ger-eimer{animation:fu-ger-eimer 9s ease-in-out infinite}@keyframes fu-ger-eimer{0%,10%,90%,100%{translate:0 0}45%,55%{translate:0 6.4px}}` },

  // Eine Eule sitzt auf dem Giebel, dreht den Kopf und blinzelt
  { n: "eule", ort: "stadt", platz: "dach-l2", zeit: "hw", wetter: "sbrn", stufe: 2,
    bild: L("M568.25 48.95V49.25M568.75 48.95V49.25", "#e8a23c", .1) + E(568.5, 48.15, .8, .98, "#8a6a48") + E(568.5, 48.42, .46, .62, "#c9a67c")
      + F("M567.72 48Q567.56 48.7 567.96 49.02Q567.8 48.5 567.72 48ZM569.28 48Q569.44 48.7 569.04 49.02Q569.2 48.5 569.28 48Z", "#6b4a32")
      + dreh("fu-eule-kopf", 568.5, 47.9, F(kreis(568.5, 47.35, .74), "#8a6a48") + F("M567.8 47L567.76 46.22L568.24 46.76ZM569.2 47L569.24 46.22L568.76 46.76Z", "#6b4a32")
        + `<g class="fu-eule-blick"><g class="fu-eule-auge">` + F(kreis(568.16, 47.38, .3) + kreis(568.84, 47.38, .3), "#fdf6d8") + F(kreis(568.17, 47.4, .14) + kreis(568.85, 47.4, .14), TINTE) + `</g>` + F("M568.5 47.56l-.12 .3h.24Z", "#e8a23c") + `</g>`),
    css: `.fu-eule-kopf{animation:fu-eule-k 8s ease-in-out infinite}@keyframes fu-eule-k{0%,38%,100%{rotate:0deg}46%,60%{rotate:-9deg}70%,86%{rotate:9deg}}
.fu-eule-blick{animation:fu-eule 8s ease-in-out infinite}@keyframes fu-eule{0%,38%,100%{translate:0 0}46%,60%{translate:-.16px 0}70%,86%{translate:.16px 0}}
.fu-eule-auge{transform-box:fill-box;transform-origin:50% 50%;animation:fu-eule-a 4.2s linear infinite}@keyframes fu-eule-a{0%,90%,100%{scale:1 1}94%{scale:1 .08}}` },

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
