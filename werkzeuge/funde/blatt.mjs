// Fundstücke auf dem Zeitungsblatt selbst: am Titel, an der Unterzeile, an den Rändern der Bühne und am Logo.
//   titel  – hängt an einem Buchstaben des Titels (dazu = Nummer: 0 M, 1 a, 2 i, 3 n, 4 z, 5 e, 6 r, 7 B, 8 o, 9 n, 10 i,
//            11 b, 12 l, 13 a, 14 t, 15 t). Der Ursprung liegt oben in der Mitte des Buchstabenfelds; Maße in em der
//            Titelschrift (Oberkante von l, b, t ≈ 0.21em; Grundlinie ≈ 0.86em – nachgemessen). --tw = Breite des ganzen Titels.
//   unter  – liegt in der Unterzeile (Klasse fu-u: absolut in der Zeile).
//   buehne – liegt auf der ganzen Bühne (Klasse fu-b: absolut, Maße in px oder %).
//   logo   – liegt hinter dem Logo (viewBox 0 0 128 128). Nachgemessen: Domkreuz oben 64,6 / 9,2 (Querbalken 61,2–68,1 auf
//            Höhe 11,4), Kreuz des linken Turms oben 39,2 / 33,7, Dach des Hochhauses 80–97 auf Höhe 1,6, kleine Dächer
//            links 29,2 / 54,9 und rechts 101,9 / 61. Was auf einer Spitze sitzt, steht mit den Füßen genau dort.
// Achtung: Kein inneres Element darf genau die Klasse fu-<name des Stücks> tragen – so heißt schon die Hülle des Stücks.
import { f, dreh, vogel, TINTE, kreis, L, F, E } from "./hilfen.mjs";
import { wipp } from "./teile.mjs";

const pendel = (x, y, innen, w, d, v = 0) => dreh("fu-pendel", x, y, innen, `--w:${w}deg;--d:${d}s;--v:${v}s`);

const taube = (s, grau) => vogel(grau ? { s, farbe: "#8f9ba8", bauch: "#bcc6cf", schnabel: "#d98f3c" } : { s, farbe: "#fdfdfd", bauch: "#fff", schnabel: "#e8a23c" });

const RAND = `stroke="#8f9aa3" stroke-width=".1" stroke-linejoin="round"`;

// Haussperling von der Seite: Füße bei (0, 0), schaut nach rechts
const SPATZ = L("M-.1 0v-.32M.16 0v-.32", TINTE, .07)
  + dreh("fu-spz-s", -.5, -.5, F("M-.42 -.68L-1.22 -.52L-1.16 -.36L-.42 -.4Z", "#6b5744"))
  + E(0, -.62, .62, .42, "#9a7f63", `transform="rotate(-14 0 -.62)"`) + E(.12, -.48, .38, .26, "#e6dac6")
  + F("M.28 -.9Q-.2 -1.04 -.8 -.52Q-.2 -.4 .26 -.62Z", "#6b523c") + L("M-.42 -.6L.06 -.74", "#efe6d6", .05)
  + dreh("fu-spz-k", .3, -.8, `<circle cx=".46" cy="-.98" r=".3" fill="#9a7f63"/>` + F("M.17 -1.03A.3 .3 0 0 1 .75 -1.03Q.46 -1.13 .17 -1.03Z", "#7a4f36") + `<circle cx=".5" cy="-.9" r=".12" fill="#e6dac6"/>`
    + F("M.6 -.8Q.76 -.76 .7 -.6Q.54 -.66 .6 -.8Z", "#3d3934") + F("M.72 -1.04L1.03 -.95L.72 -.87Z", "#c98a34") + `<circle cx=".57" cy="-1.02" r=".05" fill="${TINTE}"/>`);

// Katzenpfote (Ballen und vier Zehen), Mitte bei (0, 0)
const PFOTE = F("M0 1.5Q-1.9 1.5 -1.6 .1Q-1.2 -1 0 -.9Q1.2 -1 1.6 .1Q1.9 1.5 0 1.5Z", "#6b5a50")
  + [[-1.9, -1.5, -24], [-.7, -2.5, -8], [.7, -2.5, 8], [1.9, -1.5, 24]].map(([x, y, w]) => E(x, y, .58, .78, "#6b5a50", `transform="rotate(${w} ${x} ${y})"`)).join("");

// Spinnenbeine: vier je Seite, mit Knie; a = welche Beine (zwei Gruppen bewegen sich gegenläufig)
const BEINE = ["M4.2 7.9L2.9 9.2L2.6 10.6", "M4 7.5L2.1 8.2L1 9.6", "M4 7L1.9 6.6L.6 7.5", "M4.2 6.6L2.6 5.3L1.7 3.8"];

const rechts = d => d.replace(/([ML])([\d.]+)/g, (_, b, x) => b + f(10 - x));

const beine = a => L(BEINE.map((d, i) => (i % 2 === a ? d : rechts(d))).join(""), TINTE, .3);

export default [
  // Ein Spatz sitzt auf dem l, pickt, schaut auf und zuckt mit dem Schwanz
  { n: "spatz", ort: "titel", platz: "titel", dazu: 12,
    bild: `<svg viewBox="-2 -2.2 4 2.2" style="left:-.2em;top:-.01em;width:.4em"><g class="fu-huepf" style="--d:5.2s;--h:-.4px"><g class="fu-pick" style="--d:2.6s;--w:28deg">${SPATZ}</g></g></svg>`,
    css: `.fu-spz-s{animation:fu-spz-s 3.4s ease-in-out infinite}@keyframes fu-spz-s{0%,70%,100%{rotate:0deg}76%{rotate:-14deg}82%{rotate:4deg}88%{rotate:-10deg}94%{rotate:0deg}}
.fu-spz-k{animation:fu-spz-k 5.2s ease-in-out infinite}@keyframes fu-spz-k{0%,8%,30%,100%{rotate:0deg}13%,25%{rotate:-22deg}}` },
  // Die Zeitungsente watschelt auf der Grundlinie durch den Titel (weiß vor den schwarzen Buchstaben – dort ist sie am besten zu sehen)
  { n: "zeitungsente", ort: "titel", platz: "titel", dazu: 0, stufe: 2,
    bild: `<span class="fu-ze"><svg viewBox="-3.2 -4.4 7 4.6" style="left:0;top:.66em;width:.33em"><g class="fu-pendel" style="transform-box:fill-box;transform-origin:50% 100%;--w:5deg;--d:.26s">`
      + dreh("fu-pendel", -.3, -.8, L("M-.3 -.8V-.1h.5", "#e8862c", .2), "--w:20deg;--d:.26s") + dreh("fu-pendel", .5, -.8, L("M.5 -.8V-.1h.5", "#e8862c", .2), "--w:20deg;--d:.26s;--v:-.26s")
      + F("M-2 -1.5L-3 -2.8L-1.5 -2.35Q0 -2.65 1.2 -2.3L1.9 -1.4Q1.3 -.6 0 -.6Q-1.5 -.6 -2 -1.5Z", "#fbfaf6", RAND) + F("M-1.5 -2.35L-3 -2.8L-2 -1.5Z", "#e2dfd6", RAND)
      + F("M-1.3 -1.98L.95 -2.02L.3 -1L-1 -1.1Z", "#eceae3") + L("M-1.05 -1.76h1.5", "#57524d", .15) + L("M-1 -1.5h1.15M-.9 -1.27h.85", "#8f9aa3", .08)
      + `<g class="fu-ze-k">` + F("M.95 -2.25L1.25 -3.1L2.1 -2.9L1.85 -1.5Z", "#fbfaf6", RAND) + `<circle cx="1.7" cy="-3.3" r=".78" fill="#fbfaf6" ${RAND}/>` + L("M1.2 -3.55h.5M1.15 -3.3h.4", "#8f9aa3", .07)
      + F("M2.4 -3.5L3.6 -3.15L2.4 -2.85Z", "#e8862c") + L("M2.45 -3.17H3.3", "#b9651c", .07) + `<circle cx="1.98" cy="-3.47" r=".12" fill="${TINTE}"/></g></g></svg></span>`,
    css: `.fu-ze{position:absolute;left:0;top:0;animation:fu-ze 36s linear 3s infinite}.fu-ze>svg{position:absolute;overflow:visible}@keyframes fu-ze{0%{translate:-.4em 0;scale:1 1}49.5%{translate:calc(var(--tw) - 1em) 0;scale:1 1}50%{translate:calc(var(--tw) - 1em) 0;scale:-1 1}99.5%{translate:-.4em 0;scale:-1 1}100%{translate:-.4em 0;scale:1 1}}
.fu-ze-k{animation:fu-ze-k .52s ease-in-out infinite}@keyframes fu-ze-k{0%,100%{translate:-.06px 0}50%{translate:.2px .06px}}` },
  // Der rote Punkt hüpft: holt Schwung, springt, landet weich und federt nach
  { n: "huepfpunkt", ort: "titel", platz: "titel", dazu: 15,
    bild: `<svg viewBox="0 0 1 1" style="width:0"></svg>`,
    css: `.intro .i-titel b{animation:i-punkt .55s cubic-bezier(.3,1.7,.5,1) 2.5s both,fu-punkt 6s linear 4.5s infinite}
@keyframes fu-punkt{0%,62%{translate:0 0;scale:1 1;animation-timing-function:ease-in-out}66.5%{translate:0 0;scale:1.14 .82;animation-timing-function:cubic-bezier(.2,.7,.4,1)}70%{translate:0 -.3em;scale:.9 1.14;animation-timing-function:cubic-bezier(.2,.5,.5,1)}75%{translate:0 -.5em;scale:1 1;animation-timing-function:cubic-bezier(.5,0,.8,.5)}80.5%{translate:0 0;scale:.94 1.1;animation-timing-function:ease-out}82.5%{translate:0 0;scale:1.16 .8;animation-timing-function:cubic-bezier(.2,.7,.4,1)}87%{translate:0 -.15em;scale:.97 1.04;animation-timing-function:cubic-bezier(.5,0,.8,.5)}91%{translate:0 0;scale:1.07 .92;animation-timing-function:ease-out}95%,100%{translate:0 0;scale:1 1}}`,
    kalender: { zeit: 9 } },
  // Ein Marienkäfer krabbelt über die Unterzeile
  { n: "marienkaefer", ort: "unter", platz: "unter", zeit: "fs",
    bild: `<span class="fu-u" style="left:10%;right:10%;bottom:74%;height:0"><span class="fu-mk"><svg viewBox="-3 -3.4 7.2 3.6" style="width:1.05em">`
      + pendel(0, -4, L("M-1.4 -.6L-2 0M1.3 -.6L1.9 0", TINTE, .22), 5, .16) + pendel(0, -4, L("M-.1 -.5V0", TINTE, .22), 5, .16, -.16)
      + `<g class="fu-wipp" style="--d:.16s;--h:-.07px">` + F("M2 -.6Q2 -1.95 2.75 -1.75Q3.45 -1.45 3.4 -.6Z", TINTE) + `<circle cx="2.78" cy="-1.28" r=".2" fill="#fff" opacity=".9"/>`
      + pendel(3.1, -1.3, L("M3.1 -1.5L3.6 -2.15M3.3 -1.15L3.95 -1.5", TINTE, .1), 9, .5)
      + F("M-2.4 -.6a2.4 2.4 0 0 1 4.8 0Z", "#d6243a") + F("M-2.4 -.6a2.4 2.4 0 0 1 .5 -1.45Q-1.3 -.9 2.4 -.6Z", "#b81c30", `opacity=".55"`) + F(kreis(-1.2, -1.3, .42) + kreis(.2, -2.2, .4) + kreis(1, -1.2, .4) + kreis(-.2, -.98, .3), TINTE) + L("M0 -3V-.6", TINTE, .1)
      + E(-.9, -2.2, .5, .24, "#fff", `opacity=".55" transform="rotate(-30 -.9 -2.2)"`) + `</g></svg></span></span>`,
    css: `.fu-mk{position:absolute;bottom:0;left:0;animation:fu-mk 44s linear 3.4s infinite}.fu-mk>svg{display:block;height:auto;overflow:visible}
@keyframes fu-mk{0%{left:0;scale:1 1}49.5%{left:calc(100% - 1.05em);scale:1 1}50%{left:calc(100% - 1.05em);scale:-1 1}99.5%{left:0;scale:-1 1}100%{left:0;scale:1 1}}` },
  // Regen: Eine Schnecke kriecht über die Unterzeile – sie streckt sich und zieht das Haus nach
  { n: "schnecke", ort: "unter", platz: "unter", wetter: "r",
    bild: `<span class="fu-u" style="left:4%;right:4%;bottom:74%;height:0"><span class="fu-sch"><svg viewBox="-3.6 -4.4 7.8 4.6" style="width:1.2em"><g class="fu-sch-k">`
      + F("M-3.2 -.1Q-3.3 -.75 -2 -.75H1.2Q2 -.75 2.5 -1.9Q2.7 -2.4 3.2 -2.2Q3.7 -1.9 3.4 -.9Q3.1 0 2.2 0H-2.8Q-3.2 0 -3.2 -.1Z", "#dcc48e") + L("M-2.6 -.14H2.2", "#c4a970", .14) + L("M3.45 -1.25L3.95 -1.05", "#dcc48e", .14)
      + pendel(2.9, -2, L("M2.85 -2.1L2.5 -3.3", "#dcc48e", .17) + F(kreis(2.48, -3.42, .17), TINTE), 7, 1.5) + pendel(3.15, -2, L("M3.2 -2.05L3.62 -3.1", "#dcc48e", .17) + F(kreis(3.65, -3.22, .17), TINTE), 7, 1.9, -.6) + `</g>`
      + `<g class="fu-sch-h"><circle cx="-.5" cy="-2" r="1.55" fill="#b98a5a"/>` + F("M-2.05 -2a1.55 1.55 0 0 0 3.1 0a1.9 1.9 0 0 1 -3.1 0Z", "#9c7147", `opacity=".5"`) + L("M-.5 -2a.85 .85 0 1 0 .85 .85M-.5 -2a.42 .42 0 1 1 -.42 .42", "#8a5f38", .2) + L("M-1.65 -2.5A1.25 1.25 0 0 1 -.5 -3.3", "#dcb98c", .16) + `</g></svg></span></span>`,
    css: `.fu-sch{position:absolute;bottom:0;left:0;animation:fu-sch 300s linear 3.4s infinite}.fu-sch>svg{display:block;height:auto;overflow:visible}
@keyframes fu-sch{0%{left:0;scale:1 1}49.8%{left:calc(100% - 1.2em);scale:1 1}50%{left:calc(100% - 1.2em);scale:-1 1}99.8%{left:0;scale:-1 1}100%{left:0;scale:1 1}}
.fu-sch-k{transform-box:fill-box;transform-origin:0% 100%;animation:fu-sch-k 3.2s ease-in-out infinite}@keyframes fu-sch-k{0%,100%{scale:1 1}50%{scale:1.07 .97}}
.fu-sch-h{animation:fu-sch-h 3.2s ease-in-out -.5s infinite}@keyframes fu-sch-h{0%,100%{translate:0 0}50%{translate:.22px -.05px}}` },
  // Herbst: Eine Spinne seilt sich vom oberen Rand ab, hält inne und klettert wieder hinauf
  { n: "spinne", ort: "buehne", platz: "rand-o", zeit: "h", stufe: 2,
    bild: `<div class="fu-b" style="top:0;left:78%;width:24px"><svg viewBox="0 0 10 11"><g class="fu-spi"><g class="k-ohne">` + L("M5 -200V2.6", "#8f9aa3", .14) + `</g><g class="fu-pendel" style="transform-box:view-box;transform-origin:5px 2.6px;--w:5deg;--d:1.1s">`
      + pendel(5, 7.2, beine(0), 5, .32) + pendel(5, 7.2, beine(1), 5, .32, -.32)
      + E(5, 4.7, 1.9, 2.2, "#2f2b28") + F(kreis(5, 3.9, .24) + kreis(5, 4.8, .28) + kreis(4.25, 4.5, .19) + kreis(5.75, 4.5, .19) + kreis(5, 5.6, .2), "#bfa98b", `opacity=".8"`) + E(4.3, 3.9, .45, .8, "#fff", `opacity=".1"`)
      + `<circle cx="5" cy="7.3" r="1.12" fill="${TINTE}"/></g></g></svg></div>`,
    css: `.fu-spi{animation:fu-spi 15s ease-in-out 3s infinite both}@keyframes fu-spi{0%,5%{translate:0 -16px}28%{translate:0 26px}33%{translate:0 23px}52%{translate:0 43px}55%,70%{translate:0 42px}73%{translate:0 44px}95%,100%{translate:0 -16px}}` },
  // Montag: Jemand hat die Kaffeetasse auf der Zeitung abgestellt (einmal verrutscht)
  { n: "kaffeering", ort: "buehne", platz: "rand-ul", tage: "1", stufe: 2,
    bild: `<div class="fu-b" style="left:max(12px,6%);bottom:14%;width:clamp(62px,9vw,96px);opacity:calc(.9 - var(--ip,0) * 3)"><svg viewBox="0 0 40 40"><path fill="none" stroke="#9a6a3a" stroke-width="1.4" stroke-linecap="round" opacity=".1" d="M10.5 30.5A15 15 0 0 1 9 15"/><circle cx="20" cy="20" r="15" fill="none" stroke="#9a6a3a" stroke-width="2.6" opacity=".2"/><path fill="none" stroke="#8a5a2c" stroke-width=".8" stroke-linecap="round" opacity=".34" d="M8.6 9.6A15.6 15.6 0 0 1 33.6 12M35.4 22A15.6 15.6 0 0 1 12 33.6"/>`
      + `<path fill="none" stroke="#8a5a2c" stroke-width=".5" stroke-linecap="round" opacity=".22" d="M9.4 26.6A12.6 12.6 0 0 1 12 10.4"/><circle cx="20" cy="20" r="13.2" fill="#9a6a3a" opacity=".05"/><circle cx="36" cy="33" r="1.5" fill="#9a6a3a" opacity=".22"/><circle cx="33" cy="37" r=".8" fill="#9a6a3a" opacity=".2"/><circle cx="37.6" cy="29.4" r=".5" fill="#9a6a3a" opacity=".16"/></svg></div>` },
  // Eselsohr oben rechts – die Ecke hebt sich ab und zu ein wenig
  { n: "eselsohr", ort: "buehne", platz: "rand-or",
    bild: `<div class="fu-b" style="top:0;right:0;width:clamp(34px,5vw,54px)"><svg viewBox="0 0 20 22"><defs><linearGradient id="fu-eo-g" x1=".75" y1=".25" x2=".1" y2=".9"><stop offset="0" stop-color="#f4f1ea"/><stop offset=".55" stop-color="#e9e5dc"/><stop offset="1" stop-color="#dcd7cc"/></linearGradient></defs>`
      + `<path fill="#f6f4ef" d="M0 0H20V20Z"/><path class="fu-ohr-s" fill="#000" opacity=".1" d="M0 0L20 20L1 21.6Z"/><g class="fu-ohr"><path fill="url(#fu-eo-g)" stroke="#cfc9bd" stroke-width=".3" stroke-linejoin="round" d="M0 0L20 20L.6 19.4Z"/><path fill="none" stroke="#fff" stroke-width=".35" opacity=".7" d="M.5 .9L19.3 19.7"/></g></svg></div>`,
    css: `.fu-ohr{transform-box:fill-box;transform-origin:50% 50%;animation:fu-ohr 8s ease-in-out infinite}@keyframes fu-ohr{0%,72%,100%{scale:1}80%{scale:.9}86%{scale:.97}91%{scale:.93}}
.fu-ohr-s{transform-box:fill-box;transform-origin:50% 50%;animation:fu-ohr-s 8s ease-in-out infinite}@keyframes fu-ohr-s{0%,72%,100%{opacity:.1;scale:1}80%{opacity:.16;scale:.96}86%{opacity:.11;scale:.99}91%{opacity:.14;scale:.97}}` },
  // Sommer: Eine Fliege landet auf der Zeitung, putzt sich, läuft ein Stück und fliegt weiter
  { n: "fliege", ort: "buehne", platz: "rand-ur", zeit: "s", stufe: 2,
    bild: `<div class="fu-b" style="right:16%;bottom:24%;width:16px"><div class="fu-flg"><svg viewBox="-5 -5 10 10">`
      + `<g class="fu-fl-flug"><g class="fu-flimmer2">` + E(-2.9, -.7, 3, 1.5, "#dfe8ee", `opacity=".5" transform="rotate(14 -2.9 -.7)"`) + E(2.9, -.7, 3, 1.5, "#dfe8ee", `opacity=".5" transform="rotate(-14 2.9 -.7)"`) + `</g></g>`
      + L("M-1.1 -.9L-2.6 -2L-3.3 -1.6M-1.3 .2L-3 .2L-3.7 1M-1.1 1.2L-2.4 2.6L-2.6 3.6M1.1 -.9L2.6 -2L3.3 -1.6M1.3 .2L3 .2L3.7 1M1.1 1.2L2.4 2.6L2.6 3.6", TINTE, .28)
      + E(0, 1.3, 1.5, 2.1, "#35312d") + L("M-1.25 .9h2.5M-1.1 1.9h2.2", "#57524d", .2) + E(0, -.9, 1.35, 1.2, "#2a2623") + E(-.4, -1.2, .4, .3, "#fff", `opacity=".14"`)
      + `<g class="fu-fl-ruhe">` + E(-1.45, 1.3, 1.25, 2.7, "#dfe8ee", `opacity=".72" stroke="#9fb0bb" stroke-width=".1" transform="rotate(18 -1.45 1.3)"`) + E(1.45, 1.3, 1.25, 2.7, "#dfe8ee", `opacity=".72" stroke="#9fb0bb" stroke-width=".1" transform="rotate(-18 1.45 1.3)"`) + L("M-.9 -.2L-1.9 3M.9 -.2L1.9 3", "#9fb0bb", .08) + `</g>`
      + `<circle cx="0" cy="-2.4" r="1.05" fill="#35312d"/>` + E(-.68, -2.6, .5, .62, "#8a2f2a") + E(.68, -2.6, .5, .62, "#8a2f2a") + `<g class="fu-fl-putz">` + L("M-.5 -3.3L-.2 -4.4M.5 -3.3L.2 -4.4", TINTE, .28) + `</g></svg></div></div>`,
    css: `.fu-flg{animation:fu-flg 19s linear 3s infinite both}@keyframes fu-flg{0%{translate:40vw -50vh;rotate:200deg;opacity:0}3%{opacity:1}7%{translate:18vw -22vh;rotate:240deg}11%{translate:6vw -30vh;rotate:150deg}15%{translate:3vw -6vh;rotate:200deg}19%,40%{translate:0 0;rotate:25deg}41%{translate:0 0;rotate:70deg}44%,60%{translate:26px 14px;rotate:70deg}61%{translate:26px 14px;rotate:-40deg}64%,80%{translate:8px 30px;rotate:-40deg}86%{translate:-10vw -16vh;rotate:-30deg}93%{translate:-34vw -8vh;rotate:-80deg;opacity:1}97%,100%{translate:-70vw -40vh;rotate:-60deg;opacity:0}}
.fu-fl-putz{transform-box:fill-box;transform-origin:50% 100%;animation:fu-fl-p .3s ease-in-out infinite alternate}@keyframes fu-fl-p{from{scale:1 1}to{scale:.3 1}}
.fu-fl-flug{animation:fu-fl-f 19s steps(1,end) 3s infinite both}@keyframes fu-fl-f{0%,81%{opacity:1}19%{opacity:0}}
.fu-fl-ruhe{animation:fu-fl-r 19s steps(1,end) 3s infinite both}@keyframes fu-fl-r{0%,81%{opacity:0}19%{opacity:1}}`,
    kalender: { zeit: 9 } },
  // Eingangsstempel mit dem Datum von heute – wird aufgedrückt
  { n: "eingangsstempel", ort: "buehne", platz: "rand-ur", stufe: 2,
    bild: `<div class="fu-b fu-stempel" style="right:max(14px,7%);bottom:16%;opacity:calc(.58 - var(--ip,0) * 3)"><b>Eingegangen</b><i>{{TAG}}</i><u>Mainz · Poststelle</u></div>`,
    css: `.fu-stempel{rotate:-9deg;padding:5px 9px 4px;border:2px solid #2c5aa8;border-radius:4px;outline:1px solid #2c5aa8;outline-offset:2px;color:#2c5aa8;font:700 11px/1.25 var(--sans);letter-spacing:.09em;text-transform:uppercase;text-align:center;mix-blend-mode:multiply;
-webkit-mask-image:radial-gradient(ellipse 70% 90% at 28% 36%,#000 30%,rgba(0,0,0,.66) 78%,rgba(0,0,0,.9) 100%);mask-image:radial-gradient(ellipse 70% 90% at 28% 36%,#000 30%,rgba(0,0,0,.66) 78%,rgba(0,0,0,.9) 100%);animation:fu-stempel .42s cubic-bezier(.3,1.5,.5,1) 3.3s both}
@keyframes fu-stempel{from{opacity:0;scale:1.7}}
.fu-stempel b,.fu-stempel i,.fu-stempel u{display:block;font-style:normal;text-decoration:none}.fu-stempel i{font:700 15px/1.2 var(--serif);letter-spacing:.04em}.fu-stempel u{font-weight:600;font-size:8.5px}` },
  // Eine Katze ist über die Zeitung gelaufen
  { n: "pfoten", ort: "buehne", platz: "rand-ul", stufe: 2,
    bild: `<div class="fu-b" style="left:max(8px,5%);bottom:9%;width:clamp(130px,22vw,220px);opacity:calc(.5 - var(--ip,0) * 3)"><svg viewBox="0 0 80 40">` + [[6, 32, 0], [15, 24, 1], [25, 27, 0], [34, 18, 1], [44, 21, 0], [53, 12, 1], [63, 15, 0], [72, 6, 1]].map(([x, y, s], i) =>
      `<g class="fu-pfote" style="animation-delay:${f(i * .45 - 9)}s" transform="translate(${x} ${y}) rotate(${52 + (s ? 9 : -9)}) scale(.82)">${PFOTE}</g>`).join("") + `</svg></div>`,
    css: `.fu-pfote{opacity:0;animation:fu-pfotenspur 9s linear infinite}@keyframes fu-pfotenspur{0%{opacity:0}1.5%{opacity:1}55%{opacity:1}75%,100%{opacity:0}}` },
  // Büroklammer am oberen Rand
  { n: "bueroklammer", ort: "buehne", platz: "rand-ol",
    bild: `<div class="fu-b" style="top:-9px;left:max(18px,9%);width:17px;rotate:7deg"><svg viewBox="0 0 10 26"><defs><linearGradient id="fu-bk-g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d8993"/><stop offset=".45" stop-color="#c5ced5"/><stop offset="1" stop-color="#84909a"/></linearGradient></defs>`
      + `<path fill="none" stroke="#000" stroke-width="1.1" stroke-linecap="round" opacity=".1" transform="translate(.7 .8)" d="M7.4 9V20.4a2.8 2.8 0 0 1 -5.6 0V5.6a2.1 2.1 0 0 1 4.2 0V18a.9 .9 0 0 1 -1.8 0V8.4"/><path fill="none" stroke="url(#fu-bk-g)" stroke-width="1.1" stroke-linecap="round" d="M7.4 9V20.4a2.8 2.8 0 0 1 -5.6 0V5.6a2.1 2.1 0 0 1 4.2 0V18a.9 .9 0 0 1 -1.8 0V8.4"/>`
      + `<g opacity=".8"><path class="fu-blink" style="--d:3.6s" fill="none" stroke="#fff" stroke-width=".3" stroke-linecap="round" d="M7.15 10.5V19.5M1.55 6.5V18.5"/></g></svg></div>` },
  // Ein rotes Lesebändchen hängt vom oberen Rand und schwingt weich nach
  { n: "lesezeichen", ort: "buehne", platz: "rand-o",
    bild: `<div class="fu-b" style="top:0;right:max(40px,13%);width:13px"><svg viewBox="0 0 8 44"><g class="fu-pendel" style="transform-box:view-box;transform-origin:4px 0px;--w:1.6deg;--d:2.7s"><path fill="#000" opacity=".1" d="M1.8 0H7.8V40.6L4.8 37.2L1.8 40.6Z"/>`
      + `<path fill="#c8102e" d="M1 0H7V23H1Z"/><path fill="#000" opacity=".13" d="M5.2 0H7V23H5.2Z"/><path fill="#fff" opacity=".16" d="M1.7 0H2.6V23H1.7Z"/>`
      + `<g class="fu-pendel" style="transform-box:view-box;transform-origin:4px 21px;--w:1.5deg;--d:2.7s;--v:-.7s"><path fill="#c8102e" d="M1 21.6H7V40L4 36.6L1 40Z"/><path fill="#000" opacity=".13" d="M5.2 21.6H7V40L5.2 37.9Z"/><path fill="#fff" opacity=".16" d="M1.7 21.6H2.6V38.2L1.7 39.2Z"/></g></g></svg></div>` },
  // Haftnotiz: Jemand kritzelt ein Gesicht darauf, es zwinkert
  { n: "haftnotiz", ort: "buehne", platz: "rand-ur",
    bild: `<div class="fu-b" style="right:max(10px,5%);bottom:11%;width:clamp(44px,6vw,62px);rotate:5deg"><svg viewBox="0 0 30 31"><defs><linearGradient id="fu-hn-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe57a"/><stop offset="1" stop-color="#f7dc62"/></linearGradient></defs>`
      + `<path fill="#000" opacity=".1" d="M2 4H30V27L25 31.4H2Z"/><path fill="url(#fu-hn-g)" d="M0 0H28V23L23 28H0Z"/><path fill="#e2c84e" d="M28 23Q25 23.4 23.6 24.4Q23.4 26 23 28Z"/><path fill="#efd65c" d="M0 0H28V4.2H0Z"/>`
      + `<g class="fu-nz" fill="none" stroke="#3d5a9a" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path class="fu-nz1" pathLength="100" d="M15.4 8.4Q8 7 7.2 14.8Q7 22.2 14.4 22.4Q21.4 21.8 21 14.6Q20.4 8.2 13.4 8.7"/><path class="fu-nz2" pathLength="100" d="M11.3 12.8v1.7"/><g class="fu-nz-z"><path class="fu-nz3" pathLength="100" d="M16.9 12.8v1.7"/></g><path class="fu-nz4" pathLength="100" d="M10.4 17.3q3.6 3.4 7.2 0"/></g></svg></div>`,
    css: `.fu-nz path{stroke-dasharray:100 120;stroke-dashoffset:106;animation:fu-nz1 12s ease-in-out 3.2s infinite both}.fu-nz .fu-nz2{animation-name:fu-nz2}.fu-nz .fu-nz3{animation-name:fu-nz3}.fu-nz .fu-nz4{animation-name:fu-nz4}
@keyframes fu-nz1{0%{stroke-dashoffset:106}7%,100%{stroke-dashoffset:0}}@keyframes fu-nz2{0%,8%{stroke-dashoffset:106}9.2%,100%{stroke-dashoffset:0}}@keyframes fu-nz3{0%,10%{stroke-dashoffset:106}11.2%,100%{stroke-dashoffset:0}}@keyframes fu-nz4{0%,12%{stroke-dashoffset:106}14.2%,100%{stroke-dashoffset:0}}
.fu-nz{animation:fu-nz 12s linear 3.2s infinite both}@keyframes fu-nz{0%,94%{opacity:1}99%,100%{opacity:0}}
.fu-nz-z{transform-box:fill-box;transform-origin:50% 50%;animation:fu-nz-z 12s ease-in-out 3.2s infinite both}@keyframes fu-nz-z{0%,48%,56%,100%{scale:1 1}51%,53%{scale:1 .12}}` },
  // Der Domsgickel dreht sich auf dem Domkreuz im Wind – mit Schwung und kleinem Nachpendeln
  { n: "domsgickel", ort: "logo", platz: "logo-dom", wetter: "sbrn",
    bild: L("M64.6 9.4V5.3", "#b88a1e", .5) + `<circle cx="64.6" cy="7.7" r=".8" fill="#e3b23c"/><circle cx="64.35" cy="7.45" r=".28" fill="#f6dc8a"/>`
      + dreh("fu-gi", 64.6, 5.3, L("M60.4 5.3H68.4", "#b88a1e", .42) + F("M68.2 4.5L69.9 5.3L68.2 6.1Z", "#e3b23c") + F("M60.6 5.3L59.4 4.3H60.6L61.4 5.3L60.6 6.3H59.4Z", "#e3b23c")
        + `<g transform="translate(0 .5)">` + L("M64.2 3.4V4.7M65.2 3.3V4.7", "#b88a1e", .3)
        + F("M62.4 3Q59.2 2.8 59 -.6Q59.2 -2.8 61.3 -3.4Q60.1 -1.7 60.9 .1Q61.6 1.3 63 1.6Z", "#c99a2a") + F("M62.6 2.6Q60.2 1.6 60.6 -1.2Q60.9 -2.4 62 -2.8Q61.4 -1.2 62.2 .2Q62.8 1 63.6 1.2Z", "#e3b23c")
        + F("M62 2.7Q62.2 .6 63.8 .5Q64.8 .5 65.5 -.5Q65.9 -1.9 67 -2.2Q68.2 -2.1 68.3 -.9L68.2 0Q68.3 2.3 66.6 3.4Q64.4 4.3 62.8 3.6Q62 3.3 62 2.7Z", "#e3b23c")
        + F("M63.1 1.5Q64.6 .9 66 1.6Q65.2 3 63.6 2.8Q62.9 2.4 63.1 1.5Z", "#c99a2a") + F("M68.2 -1L69.6 -.5L68.2 -.05Z", "#b88a1e")
        + F("M66.1 -1.9Q66.1 -3.2 66.8 -2.5Q67.1 -3.5 67.6 -2.5Q68.2 -3 68.1 -1.8Q67 -2.4 66.1 -1.9Z", "#d6243a") + F("M68 -.1Q68.5 .9 67.7 1Q67.3 .4 67.6 -.15Z", "#d6243a")
        + `<circle cx="67.3" cy="-1.25" r=".22" fill="${TINTE}"/>` + L("M65.7 -.4Q66 -1.7 67 -2", "#f6dc8a", .16) + `</g>`),
    css: `.fu-gi{animation:fu-gi 13s ease-in-out infinite}@keyframes fu-gi{0%,18%{scale:1 1}26%{scale:-1 1}29%{scale:-.8 1}32%,52%{scale:-1 1}56%{scale:-.55 1}59%{scale:-.9 1}63%{scale:-.7 1}71%{scale:1 1}74%{scale:.82 1}77%,100%{scale:1 1}}` },
  // Tauben am Dom: eine sitzt auf dem Kreuz des linken Turms, eine fliegt vom Domkreuz zum Hochhaus und zurück, eine dritte läuft dort über das Dach
  { n: "domtauben", ort: "logo", platz: "logo-dom", wetter: "sbr",
    bild: dreh("fu-dt-a", 39.2, 33.7, `<g transform="translate(39.2 33.7) scale(2.6)"><g class="fu-pick" style="--d:5.6s;--w:20deg">${taube(1)}</g></g>`)
      + dreh("fu-dt-b", 64.6, 9.2, `<g transform="translate(64.6 9.2) scale(2.6)"><g class="fu-dt-w"><g class="fu-schlag" style="--d:.13s"><path fill="#fff" stroke="#c9d0d6" stroke-width=".04" d="M-.4 -.78Q-.5 -1.7 .15 -2.1Q.5 -1.5 .34 -.78Z"/></g></g>${taube(1)}</g>`)
      + dreh("fu-dt-c", 89, 1.6, `<g transform="translate(89 1.6) scale(2.3)"><g class="fu-dt-p">${taube(1, true)}</g></g>`),
    css: `.fu-dt-a{animation:fu-dt-a 17s steps(1,end) infinite}@keyframes fu-dt-a{0%{scale:1 1}44%{scale:-1 1}82%{scale:1 1}}
.fu-dt-b{animation:fu-dt-b 26s linear infinite}@keyframes fu-dt-b{0%,30%{translate:0 0;scale:1 1;animation-timing-function:cubic-bezier(.3,0,.6,.6)}33.4%{translate:8.5px -9.4px;scale:1 1;animation-timing-function:cubic-bezier(.3,.4,.5,1)}37%,49.9%{translate:17.6px -7.6px;scale:1 1}50%,62%{translate:17.6px -7.6px;scale:-1 1;animation-timing-function:cubic-bezier(.3,0,.6,.6)}65.4%{translate:9.5px -10.6px;scale:-1 1;animation-timing-function:cubic-bezier(.3,.4,.5,1)}69%,89.9%{translate:0 0;scale:-1 1}90%,100%{translate:0 0;scale:1 1}}
.fu-dt-w{animation:fu-dt-w 26s steps(1,end) infinite}@keyframes fu-dt-w{0%,37.3%,69.3%{opacity:0}29.8%,61.8%{opacity:1}}
.fu-dt-c{animation:fu-dt-c 24s linear infinite}@keyframes fu-dt-c{0%{translate:0 0;scale:1 1}18%,32%{translate:5px 0;scale:1 1}39%,45.9%{translate:6.6px 0;scale:1 1}46%{translate:6.6px 0;scale:-1 1}60%,74%{translate:1.5px 0;scale:-1 1}90%,95.9%{translate:-1.6px 0;scale:-1 1}96%{translate:-1.6px 0;scale:1 1}100%{translate:0 0;scale:1 1}}
.fu-dt-p{transform-box:fill-box;transform-origin:35% 100%;animation:fu-dt-p 24s ease-in-out infinite}@keyframes fu-dt-p{0%,19%,31%,61%,73%,100%{rotate:0deg}21%,25%,29%,63%,67%,71%{rotate:26deg}23%,27%,65%,69%{rotate:5deg}}` },
];
