// Fundstücke am Himmel. Jedes ist ein kleines eigenes Bild (viewBox frei wählbar), das mit himmel() an eine Stelle
// gesetzt wird oder mit zug() quer über den Himmel zieht. Lage in % der Logofläche: t negativ = über dem Logo.
import { f, dreh, himmel, zug, zufall, TINTE, HAUT, kreis, L, F, E } from "./hilfen.mjs";
import { pendel, wipp, fluegel, propeller, schweb, FLUGZEUG } from "./teile.mjs";

const FUNKEL = "M0 -1.6L.42 -.42L1.6 0L.42 .42L0 1.6L-.42 .42L-1.6 0L-.42 -.42Z";

// eine Gans von der Seite, Flug nach links
const gans = v => wipp(`<g transform="translate(.5 .1)">${fluegel("M1.4 -.2Q2.4 -4.2 5.2 -4.8Q4.6 -1.8 4.2 -.2Z", "#5a5248", .34, v - .05)}</g>` + F("M5.6 -.4L7.7 -.7L7.5 .3L5.8 .5Z", "#4a433b") + F("M-.4 -.55Q3 -1.5 6.2 -.2Q3 1.3 -.4 .55Z", "#857b6c")
  + F("M.4 .55Q3 1.3 5.6 .45Q3 .75 .4 .55Z", "#a59b8a") + L("M5.55 -.25L5.8 .4", "#f1ede4", .4) + L("M0 0L-3.6 -.25", "#5a5248", .6) + `<circle cx="-3.85" cy="-.3" r=".48" fill="#4a433b"/>` + F("M-4.1 -.68L-5.3 -.22L-4.1 .05Z", "#e8862c")
  + fluegel("M1.2 -.2Q2.2 -4.6 5.6 -5.2Q4.8 -2 4.4 -.2Z", "#7d7466", .34, v, F("M5.6 -5.2Q4.8 -2 4.4 -.2L3.5 -.2Q4.4 -2.6 4.1 -4.5Z", "#4a433b")), .34, -.3, v);

// Schwalbe von oben, Nase nach rechts; die Flügel flattern kurz und gleiten dann
const SCHWALBE = `<g class="fu-sb-fl">` + F("M1 .3Q1 2.6 -1.3 4.6Q-.1 2.4 0 .4Z", "#333a48") + F("M1 -.3Q1 -2.6 -1.3 -4.6Q-.1 -2.4 0 -.4Z", "#333a48") + `</g>` + F("M-.9 0L-3.6 1L-2 .16L-2.3 0L-2 -.16L-3.6 -1Z", "#333a48") + F("M2.3 0Q1 .6 -.6 .42L-1.4 0L-.6 -.42Q1 -.6 2.3 0Z", "#2b3140") + `<circle cx="1.5" cy="0" r=".3" fill="#a6513f"/>`;

// ein Fisch für den Aprilscherz (Nase rechts)
const fisch = (c, c2, v) => wipp(pendel(0, 0, pendel(-3.4, 0, F("M-3.2 0L-6.2 -2.4Q-5.2 0 -6.2 2.4Z", c2), 16, .32, v) + F("M-.8 -1.9Q.6 -3.6 1.8 -1.7Z", c2) + F("M-4 0Q0 -3.4 4 0Q0 3.4 -4 0Z", c) + F("M-3.2 .5Q0 3 3.6 .4Q0 1.9 -3.2 .5Z", c2, `opacity=".45"`)
  + L("M1 -1.5Q1.8 0 1 1.5", c2, .3) + pendel(.2, .5, F("M.2 .5Q-1.2 .8 -1.6 2Q-.2 1.8 .5 1Z", c2), 14, .5, v) + `<circle cx="2.4" cy="-.5" r=".55" fill="#fff"/><circle cx="2.55" cy="-.5" r=".26" fill="${TINTE}"/>` + L("M3.5 .5l.4 -.1", c2, .2), 4, .64, v), 1.9, -.5, v);

export default [
  // Diese Zeichnungen gibt es schon (intro-feste.mjs)
  { n: "heissluftballon", ort: "fest", platz: "himmel-r", zeit: "fsh", wetter: "s", dazu: ["heissluftballon"] },
  { n: "regenbogen", ort: "fest", platz: ["himmel-r", "huegel-r"], zeit: "fsh", wetter: "s", stufe: 2, dazu: ["regenbogen"] },
  { n: "flugzeug", ort: "fest", platz: "himmel-zug", wetter: "s", dazu: ["flugzeug"] },
  { n: "papierflieger", ort: "fest", platz: "himmel-zug", dazu: ["papierflieger"] },
  { n: "ballontraube", ort: "fest", platz: "himmel-r", dazu: ["luftballons"] },
  { n: "drachen", ort: "fest", platz: "himmel-l", zeit: "h", dazu: ["drachen"] },
  { n: "schmetterlinge", ort: "fest", platz: "vorn", zeit: "fs", dazu: ["schmetterlinge"] },
  // Zeppelin: zieht ganz gemächlich vorbei und wiegt sich dabei kaum merklich
  { n: "zeppelin", ort: "himmel", platz: "himmel-zug", stufe: 2,
    bild: zug(-64, .56, "0 0 64 25", pendel(33, 12, wipp(F("M9 10.4L2.2 4.4H6.8L13 8.6Z", "#aab3bb") + F("M9 13.6L2.2 19.6H6.8L13 15.4Z", "#98a2ab") + F("M1.4 11.3H10.4v1.4H1.4Z", "#c8102e")
      + E(33, 12, 29, 8, "#e3e7ea") + F("M4.2 13.2Q33 27 61.8 13.2Q33 21.4 4.2 13.2Z", "#c5cbd0") + F("M57 7.6Q62 9.6 62 12T57 16.4Q59 12 57 7.6Z", "#cfd5da")
      + L("M4.5 10.2Q33 3 61.5 10.4M4.4 13.9Q33 20.4 61.6 13.7", "#bcc3c9", .15) + L("M18 4.7Q16.2 12 18 19.3M33 4Q31.6 12 33 20M48 4.9Q47.2 12 48 19.1", "#bcc3c9", .18)
      + L("M4.6 12.2Q33 14.8 61.4 12.2", "#c8102e", .9) + E(30, 7.2, 17, 1.5, "#fff", `opacity=".6"`)
      + L("M29.4 19.6V20.4M37.4 19.4V20.4", "#5f6a72", .3) + F("M26.6 20.2H40.2L38.6 23.2H28.4Z", "#5f6a72") + F("M28.6 20.8H30.4V22H28.6ZM31.2 20.8H33V22H31.2ZM33.8 20.8H35.6V22H33.8ZM36.4 20.8H38.2V22H36.4Z", "#cfe3ee")
      + L("M20.4 18.9V20", "#5f6a72", .3) + E(20.6, 20.6, 1.9, .8, "#7b868e") + propeller(18.5, 20.6, 1.5) + propeller(26.2, 21.7, 1.3)
      + `<circle class="fu-blink" style="--d:1.1s" cx="1.6" cy="12" r=".45" fill="#e2332f"/>`, 4.4, -.5), .9, 7), { d: 95, v: -30 }) },
  // Ufo: saust heran, schwebt, leuchtet mit seinem Strahl – und ist plötzlich wieder weg
  { n: "ufo", ort: "himmel", platz: "himmel-l", wetter: "sb", stufe: 3,
    bild: schweb(-30, -58, .26, "0 0 40 36", `<defs><linearGradient id="fu-uf-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8" stop-opacity=".8"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></linearGradient></defs>`
      + `<g class="fu-uf-strahl"><path fill="url(#fu-uf-g)" d="M14.5 16L6 36H34L25.5 16Z"/>` + [[15.6, 0], [23, -1.1], [19.4, -2.2]].map(([x, v]) => `<circle class="fu-auf" style="--d:3.3s;--v:${v}s;--x:0px;--h:-12px;--o:.9" cx="${x}" cy="31" r=".4" fill="#fff"/>`).join("") + `</g>`
      + L("M19 7.6L18.2 5.8M21 7.6L21.8 5.8", "#8ccf7e", .28) + F(kreis(18.1, 5.6, .42) + kreis(21.9, 5.6, .42), "#8ccf7e") + E(20, 9.6, 2.5, 2.2, "#8ccf7e") + `<g class="fu-uf-auge">` + E(19, 9.3, .62, .8, TINTE, `transform="rotate(14 19 9.3)"`) + E(21, 9.3, .62, .8, TINTE, `transform="rotate(-14 21 9.3)"`) + `</g>` + L("M19.5 10.9q.5 .3 1 0", "#5d9a52", .18)
      + F("M12.6 12.4a7.4 7.4 0 0 1 14.8 0Z", "#cfeaf4", `opacity=".55"`) + L("M14.5 9.8Q15.4 6.8 18.2 5.9", "#fff", .4, `opacity=".85"`)
      + E(20, 13.9, 15.4, 3.9, "#7f8a93") + E(20, 13, 15.4, 3.3, "#c9d2d8") + E(20, 12.3, 9.4, 1.5, "#e6ebee") + L("M6.4 12Q20 9.6 33.6 12", "#fff", .22, `opacity=".7"`) + E(20, 16.4, 6.2, 1.2, "#5f6a72") + E(20, 16.6, 3.8, .6, "#f4e38a", `opacity=".7"`)
      + [7.5, 13.5, 20, 26.5, 32.5].map((x, i) => `<circle class="fu-blink" style="--d:.5s;--v:${-i * .2}s" cx="${x}" cy="${f(14.3 + (i === 2 ? .9 : i % 4 ? .5 : -.1))}" r=".8" fill="${i % 2 ? "#f4c542" : "#e9506b"}"/>`).join(""), "fu-uf"),
    css: `.fu-uf{animation:fu-uf 18s ease-in-out infinite}
@keyframes fu-uf{0%,5%{translate:-46vw -18vh;scale:.15;rotate:14deg;opacity:0}6%{opacity:1;animation-timing-function:cubic-bezier(.2,.7,.2,1)}15%{translate:0 0;scale:1;rotate:-5deg;opacity:1}18%{rotate:2deg}21%{translate:0 0;rotate:0deg}33%{translate:1.6vw -.8vh;rotate:1.5deg}45%{translate:-1.2vw .5vh;rotate:-1.5deg}57%{translate:.4vw -.3vh;rotate:0deg}62%{translate:0 0;scale:1;rotate:-8deg;opacity:1;animation-timing-function:cubic-bezier(.6,0,.9,.4)}69%{translate:46vw -24vh;scale:.12;rotate:-16deg;opacity:1}70%,100%{translate:46vw -24vh;scale:.12;rotate:-16deg;opacity:0}}
.fu-uf-strahl{animation:fu-uf-s 18s linear infinite}@keyframes fu-uf-s{0%,23%,57%,100%{opacity:0}27%,53%{opacity:1}40%{opacity:.65}}
.fu-uf-auge{transform-box:fill-box;transform-origin:50% 50%;animation:fu-uf-a 4.2s linear infinite}@keyframes fu-uf-a{0%,91%,100%{scale:1 1}95%{scale:1 .1}}` },
  // Gleitschirm: pendelt sacht unter dem Schirm, die Beine baumeln
  { n: "gleitschirm", ort: "himmel", platz: "himmel-r", zeit: "fsh",
    bild: schweb(108, -62, .2, "0 0 34 36", pendel(17, 5, F("M2 11Q17 3.4 32 11Q17 5.6 2 11Z", "#b8304b") + F("M2 11Q17 -5 32 11Q17 3.4 2 11Z", "#e9506b")
      + F("M8.6 6Q11.4 2.6 14.6 1.6Q12.4 4 11.4 5ZM25.4 6Q22.6 2.6 19.4 1.6Q21.6 4 22.6 5Z", "#f4c542") + F("M14.6 1.6Q17 1 19.4 1.6Q17 3.2 14.6 1.6Z", "#fdfcf9")
      + L("M5.6 7.4L6.4 9.2M10.9 4.5L11.4 6.9M17 3.2V5.6M23.1 4.5L22.6 6.9M28.4 7.4L27.6 9.2", "#b8304b", .13)
      + L("M3 10.8L15.9 26.6M9.4 7.2L16 26.6M14.2 6L16.1 26.6M19.8 6L17.9 26.6M24.6 7.2L18 26.6M31 10.8L18.1 26.6", "#7a6a58", .12)
      + pendel(17, 31, L("M16.5 31.2L16.1 33.9M17.5 31.2L17.9 33.9", TINTE, .75), 6, 1.3) + L("M16.2 28.6L15.9 26.6M17.8 28.6L18.1 26.6", "#3f6fb0", .6) + F(kreis(15.9, 26.5, .32) + kreis(18.1, 26.5, .32), HAUT[0])
      + L("M17 28.3V30.3", "#3f6fb0", 2.2) + F("M15.6 30h2.8v1.3q-1.4 .8 -2.8 0Z", "#2f3542") + L("M16.2 28.2L17.6 30.4M17.8 28.2L16.4 30.4", "#2f3542", .22)
      + `<circle cx="17" cy="26.4" r="1.2" fill="${HAUT[0]}"/>` + F("M15.75 26.3a1.25 1.25 0 0 1 2.5 0Z", "#f4c542"), 6, 2.6), "fu-gleit"),
    css: `.fu-gleit{animation:fu-gleit 22s ease-in-out infinite alternate}@keyframes fu-gleit{0%{translate:-9vw -4vh}50%{translate:-1vw 1vh}100%{translate:-6vw 5vh}}` },
  // Rettungshubschrauber
  { n: "hubschrauber", ort: "himmel", platz: "himmel-zug", wetter: "sbr",
    bild: zug(-58, .34, "0 0 48 22", wipp(`<g transform="rotate(-3 24 11)">` + F("M42 10.2L45.4 4.6H47.4L45.8 11.9Z", "#f4c542") + F("M45.4 4.6H47.4L47 6.2H44.4Z", "#d6243a") + `<circle cx="46.6" cy="7.8" r="2.7" fill="${TINTE}" opacity=".1"/><ellipse class="fu-flimmer" cx="46.6" cy="7.8" rx=".4" ry="2.7" fill="${TINTE}" opacity=".7"/>`
      + F("M16 5.2Q17 3.7 20 3.6H24Q26.4 3.8 27.2 5.2Z", "#dba92f") + F("M7.6 11.4Q7.4 5.4 14.4 5H24.6Q29.6 5.2 31.6 9L44 10.2V11.8L31.4 13.2Q29.4 16.8 24 16.8H13.4Q8 16.6 7.6 11.4Z", "#f4c542")
      + F("M7.9 13.1Q9.4 16.6 13.4 16.8H24Q29.4 16.8 31.4 13.2Q20 15 7.9 13.1Z", "#dba92f") + F("M7.65 11.6H31.9L31.2 13.1Q20 13.7 7.9 13Z", "#d6243a")
      + F("M8.8 10.4Q9 6.4 14 6.2H17V10.6H8.8Z", "#bfe0ee") + F("M18.2 6.2H22.8V10.6H18.2Z", "#bfe0ee") + L("M10.2 9.4Q10.6 7.4 13 7.1", "#fff", .3, `opacity=".8"`) + L("M17.6 6.2V10.6M23.4 6V16.6", "#dba92f", .2)
      + F("M26 6.8h1v1.4h1.4v1h-1.4v1.4h-1V9.2h-1.4v-1h1.4Z", "#fdfcf9") + L("M20.4 3.6V2.3", "#5f564c", .5) + `<ellipse class="fu-flimmer2" cx="20.4" cy="2.1" rx="18" ry=".42" fill="${TINTE}" opacity=".7"/>` + F(kreis(20.4, 2.1, .6), "#5f564c")
      + L("M9.2 19.8Q8 19.8 7.4 18.8M9.2 19.8H28.6M13.6 16.8L12.8 19.8M23.6 16.8L24.4 19.8", "#5f564c", .5) + `<circle class="fu-blink" style="--d:.5s" cx="18.6" cy="17" r=".55" fill="#e2332f"/>` + `</g>`, 1.7, -.45), { d: 26, v: -8, nachLinks: true }) },
  // Der Storch bringt ein Bündel
  { n: "storch", ort: "himmel", platz: "himmel-zug", zeit: "fs", stufe: 2,
    bild: zug(-66, .33, "0 -6 54 32", wipp(L("M15 12.6L3 14.6L1.6 14.3M15 13.4L3.6 16L2.2 16.2", "#d6243a", .45)
      + `<g transform="translate(1.6 .2)">${fluegel("M17 11.4Q19.6 0 29.6 -4.4Q28.6 4 27.4 11.4Z", "#dfe3e6", .5, -.07, F("M17 11.4Q19.6 0 29.6 -4.4Q29.2 -2.2 28.7 -.4Q22 1.6 19.2 11.4Z", "#4a4540"))}</g>`
      + F("M14.4 10.4L8 9L9.4 11.6L13.4 13.4Z", "#2f2b28") + E(22, 12, 9, 3.5, "#fdfdfd") + F("M13.6 13.2Q22 17 30.6 12.6Q22 15.4 13.6 13.2Z", "#e3e7ea")
      + L("M29.6 11.2Q35 9.6 40 8.2", "#fdfdfd", 2.1) + `<circle cx="40.8" cy="7.9" r="1.5" fill="#fdfdfd"/>` + F("M42 7.1L49.6 8.3L42 8.9Z", "#d6243a") + `<circle cx="41.2" cy="7.6" r=".22" fill="${TINTE}"/>`
      + fluegel("M16.6 11.6Q19 -1 30.6 -5Q29.6 4 27.4 11.6Z", "#fdfdfd", .5, 0, F("M16.6 11.6Q19 -1 30.6 -5Q30.2 -2.6 29.7 -.6Q22.4 1.4 19 11.6Z", "#2f2b28"))
      + pendel(49.2, 8.4, L("M49.2 8.4V12", "#8f9aa3", .2) + F("M45 13Q49.2 10.8 53.4 13Q53.6 19.4 49.2 20.6Q44.8 19.4 45 13Z", "#fdfcf9", `stroke="#b9c2c9" stroke-width=".2"`) + F("M48.4 12.5l.8 -1.1l.8 1.1Z", "#fdfcf9", `stroke="#b9c2c9" stroke-width=".2"`)
        + `<circle cx="49.2" cy="14.7" r="1.5" fill="${HAUT[0]}"/>` + L("M48.7 13.4q.5 -.5 1 0", "#8a5a3c", .22) + L("M48.4 14.8q.3 .3 .6 0M49.4 14.8q.3 .3 .6 0", "#8a5a3c", .15) + L("M45.6 16.2Q49.2 18 52.8 16.2", "#b9c2c9", .2), 7, 1.2), .5, -.4), { d: 42, v: -12 }) },
  // Gänse ziehen im Keil
  { n: "gaense", ort: "himmel", platz: "himmel-zug", zeit: "fh",
    bild: zug(-70, .5, "0 0 72 34", [[6, 17], [15, 13], [15, 21], [24, 9], [24, 25], [33, 5], [33, 29]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${gans(-i * .09)}</g>`).join(""), { d: 36, v: -10, nachLinks: true }) },
  // Ein kleines Flugzeug schleppt das Banner mit dem Zeitungskopf
  { n: "bannerflieger", ort: "himmel", platz: "himmel-zug", zeit: "fs", wetter: "s", stufe: 2,
    bild: zug(-60, .8, "0 0 98 17", wipp(L("M78 8.4H62.6M62.6 8.4L60 5M62.6 8.4L60 12", "#7a6a58", .15) + `<g class="fu-bf-banner">` + F("M8 4.6Q21 3 34 4.6T60 4.6V12.4Q47 14 34 12.4T8 12.4L10.4 8.5Z", "#fdfcf9", `stroke="#b9b1a3" stroke-width=".18"`)
      + L("M60 4.3V12.7", "#7a6a58", .35)
      + F("M13.4 10.6a4 4 0 0 1 8 0Z", "#c8102e") + L("M26 7.2H52M26 9.8H45", "#181716", 1.2) + `<circle cx="54.6" cy="10" r=".85" fill="#c8102e"/></g>` + FLUGZEUG, 2.8, -.5), { d: 48, v: -14 }),
    css: `.fu-bf-banner{transform-box:fill-box;transform-origin:100% 50%;animation:fu-bf 1.6s ease-in-out infinite alternate}@keyframes fu-bf{from{transform:skewY(-2.5deg)}to{transform:skewY(2.5deg) scaleX(.97)}}` },
];
