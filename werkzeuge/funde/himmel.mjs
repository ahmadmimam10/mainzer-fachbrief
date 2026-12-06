// Fundstücke am Himmel. Jedes ist ein kleines eigenes Bild (viewBox frei wählbar), das mit himmel() an eine Stelle
// gesetzt wird oder mit zug() quer über den Himmel zieht. Lage in % der Logofläche: t negativ = über dem Logo.
import { f, dreh, himmel, zug, zufall, TINTE, HAUT, kreis, L, F, E } from "./hilfen.mjs";

const FUNKEL = "M0 -1.6L.42 -.42L1.6 0L.42 .42L0 1.6L-.42 .42L-1.6 0L-.42 -.42Z";
export const pendel = (x, y, innen, w, d, v = 0) => dreh("fu-pendel", x, y, innen, `--w:${w}deg;--d:${d}s;--v:${v}s`);
export const wipp = (innen, d = 2, h = -.3, v = 0) => `<g class="fu-wipp" style="--d:${d}s;--h:${h}px;--v:${v}s">${innen}</g>`;
// Flügel, der um seine Unterkante schlägt (takt = Sekunden für einen halben Schlag)
export const fluegel = (d, farbe, takt = .3, v = 0, mehr = "") => `<g class="fu-schlag" style="--d:${takt}s;--v:${f(v)}s"><path fill="${farbe}" d="${d}"/>${mehr}</g>`;
export const propeller = (x, y, r = 1.6) => `<ellipse class="fu-flimmer" cx="${x}" cy="${y}" rx="${f(r * .2)}" ry="${r}" fill="${TINTE}" opacity=".8"/>`;
// frei schwebend mit eigener Bewegung des ganzen Bildes (Klasse aus dem css-Feld; nie fu-<Name des Fundstücks> nehmen)
export const schweb = (l, t, g, vb, innen, kl, mehr = {}) => himmel(l, t, g, vb, innen, mehr).replace(/<svg /, `<div class="${kl} fu-weg"><svg `).replace(/<\/svg><\/div>$/, "</svg></div></div>");
// Flugbahn als Keyframes: p(a) liefert [x, y] für a = 0 … 2π, die Nase (zeigt nach rechts) folgt der Bahn
export const bahn = (name, p, n = 16) => { let k = "", w0 = null, w = 0;
  for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI, [x, y] = p(a), [x2, y2] = p(a + .02), r = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
    if (w0 === null) w = r; else { let d = r - w0; while (d > 180) d -= 360; while (d < -180) d += 360; w += d; } w0 = r;
    k += `${f(i / n * 100)}%{translate:${f(x)}px ${f(y)}px;rotate:${Math.round(w)}deg}`; }
  return `@keyframes ${name}{${k}}`; };

// Kleines Schleppflugzeug (Nase rechts, Heck bei x = 76, Höhe wie das Banner); auch der Werbeflieger mit dem Tagesspruch nutzt es
export const FLUGZEUG = F("M78.2 8L76 3.8H78.8L81.2 7.2Z", "#d6243a") + F("M76.4 7.5H80.6V8.2H76.4Z", "#b01f33")
  + F("M78 8.2Q80 5.9 86 5.9H91.4Q95 6.5 95.3 8.2Q95 9.9 91.4 10.1H83Q79.4 9.9 78 8.2Z", "#fdfcf9", `stroke="#8f9aa3" stroke-width=".15"`) + L("M79.8 8.6H94.6", "#d6243a", .55)
  + F("M87.4 6.3H91.4L92.6 7.7H87.4Z", "#9fc3d8") + L("M89.5 6.3V7.7", "#fdfcf9", .18) + F("M82.6 4.5H93V5.6H82.6Z", "#d6243a") + F("M82.6 5.3H93V5.6H82.6Z", "#b01f33") + L("M86 5.6L87.2 6.5M91 5.6L90 6.5", "#5f564c", .2)
  + L("M86.6 10L85.8 11.7M88.2 10L86.2 11.9", "#5f564c", .22) + `<circle cx="85.6" cy="12.2" r=".85" fill="${TINTE}"/><circle cx="85.6" cy="12.2" r=".3" fill="#b9b1a3"/>` + F("M95.2 7.6Q96.3 8.2 95.2 8.8Z", "#d6243a") + propeller(95.9, 8.2, 2.2);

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

  // Blasser Mond am Taghimmel
  { n: "tagmond", ort: "himmel", platz: "himmel-l", wetter: "s",
    bild: himmel(-26, -64, .1, "0 0 20 20", `<defs><linearGradient id="fu-tm-g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".92"/><stop offset=".6" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient></defs>`
      + `<circle cx="10" cy="10" r="8.5" fill="#fff" opacity=".1"/>` + F("M12 1.6A8.5 8.5 0 1 0 12 18.4A6.2 8.5 0 0 1 12 1.6Z", "url(#fu-tm-g)") + F(kreis(4.5, 7.6, .9) + kreis(3.9, 12.2, 1.2) + kreis(6.3, 15.3, .6) + kreis(6.2, 4.6, .5), "#dfe7ee", `opacity=".75"`)) },

  // Eine Wolke, die aussieht wie ein Schaf – sie trabt gemächlich und zuckt mit dem Ohr
  { n: "schafwolke", ort: "himmel", platz: "himmel-r", wetter: "sb",
    bild: schweb(108, -50, .3, "0 0 52 36", [[17, 25, 6.4, 0], [22, 26, 6.4, -1.2], [31.6, 26, 6.4, -1.2], [36.6, 25, 6.4, 0]].map(([x, y, h, v]) => pendel(x, y, L(`M${x} ${y}V${y + h}`, "#5a5248", 1.3), 6, 2.4, v)).join("")
      + `<g style="fill:var(--wo,#fffdf9)">` + F(kreis(6.4, 18.4, 2.4) + kreis(9, 17, 3.2) + kreis(15, 16, 7) + kreis(23, 12, 8) + kreis(32, 13, 7.5) + kreis(38, 18.4, 6.4) + kreis(28, 20, 8) + kreis(19, 21, 7), "inherit").replace(`fill="inherit"`, "") + `</g>`
      + E(26.6, 24.6, 13, 2.6, "#000", `opacity=".06"`) + E(21, 9.6, 5, 2.4, "#fff", `opacity=".7"`) + E(31.6, 9.4, 3, 1.4, "#fff", `opacity=".5"`)
      + dreh("fu-sw-ohr", 41.6, 11.4, E(40.6, 12.8, 1.2, 2.5, "#5a5248", `transform="rotate(-38 40.6 12.8)"`)) + E(43.6, 16.6, 4.2, 5, "#5a5248", `transform="rotate(12 43.6 16.6)"`) + E(45.4, 19.4, 1.5, 1.1, "#6b6258", `transform="rotate(12 45.4 19.4)"`)
      + `<g class="fu-sw-auge"><circle cx="44.8" cy="15.6" r=".8" fill="#fff"/><circle cx="45" cy="15.7" r=".36" fill="${TINTE}"/></g>`, "fu-schafw"),
    css: `.fu-schafw{animation:fu-schafw 30s ease-in-out infinite alternate}@keyframes fu-schafw{from{translate:-9vw 0}to{translate:0 -1vh}}
.fu-sw-ohr{animation:fu-sw-ohr 6.5s ease-in-out infinite}@keyframes fu-sw-ohr{0%,78%,100%{rotate:0deg}83%{rotate:-24deg}88%{rotate:6deg}93%{rotate:-12deg}}
.fu-sw-auge{transform-box:fill-box;transform-origin:50% 50%;animation:fu-sw-a 5.2s linear infinite}@keyframes fu-sw-a{0%,91%,100%{scale:1 1}95%{scale:1 .1}}` },

  // Ein roter Luftballon ist jemandem davongeflogen
  { n: "roter-ballon", ort: "himmel", platz: "himmel-l", wetter: "sb",
    bild: schweb(-14, -8, .07, "0 0 12 34", pendel(6, 8, E(6, 7.5, 5, 6.4, "#d6243a") + F("M9.8 3.4Q12.6 9 7.8 13.6Q11.6 11.6 11 7.4Q10.7 5 9.8 3.4Z", "#b01f33", `opacity=".7"`) + F("M5.2 13.7h1.6l.5 1.3h-2.6Z", "#b01f33") + E(4.2, 5, 1.1, 1.8, "#fff", `opacity=".5" transform="rotate(-24 4.2 5)"`)
      + L("M6 15Q4.6 18 6 21", "#857d70", .25) + pendel(6, 21, L("M6 21Q7.6 24 6 27Q4.8 30 5.6 33", "#857d70", .25), 10, 1.4, -.5), 6, 2.3), "fu-rball"),
    css: `.fu-rball{animation:fu-rball 46s linear infinite}@keyframes fu-rball{0%{translate:0 8vh;opacity:0}4%{opacity:1}90%{opacity:1}100%{translate:9vw -64vh;opacity:0}}` },

  // Fallschirmspringer
  { n: "fallschirm", ort: "himmel", platz: "himmel-l", zeit: "fsh", stufe: 2,
    bild: schweb(-22, -70, .16, "0 0 28 36", pendel(14, 4, F("M1 12Q14 -8 27 12Q24.4 10.4 21.6 12Q19.2 10.4 16.6 12Q14 10.4 11.4 12Q8.8 10.4 6.4 12Q3.6 10.4 1 12Z", "#f19a4a", `stroke="#d9772e" stroke-width=".15" stroke-linejoin="round"`)
      + F("M11.4 12Q14 -6.4 16.6 12Q14 10.4 11.4 12ZM1 12Q3 4 7.6 .6Q5 6 6.4 12Q3.6 10.4 1 12ZM27 12Q25 4 20.4 .6Q23 6 21.6 12Q24.4 10.4 27 12Z", "#fdfcf9") + F("M1 12Q14 4 27 12Q24.4 10.4 21.6 12Q19.2 10.4 16.6 12Q14 10.4 11.4 12Q8.8 10.4 6.4 12Q3.6 10.4 1 12Z", "#000", `opacity=".08"`)
      + L("M1 12L13 26.4M6.4 12L13.2 26.4M11.4 12L13.5 26.4M16.6 12L14.5 26.4M21.6 12L14.8 26.4M27 12L15 26.4", "#7a6a58", .13)
      + pendel(14, 31.4, L("M13.5 31.4L12.9 34.6M14.5 31.4L15.3 34.4", TINTE, .9) + L("M12.9 34.7h-.5M15.3 34.5h.5", TINTE, .9), 5, 1.4) + L("M13 28.6L12.9 26.4M15 28.6L15.1 26.4", "#2c5aa8", .8) + L("M14 28.2V31.2", "#2c5aa8", 2.3)
      + L("M13.2 27.6V31.6M14.8 27.6V31.6M13.2 29.6H14.8", "#1f3f7a", .25) + `<circle cx="14" cy="26.5" r="1.3" fill="${HAUT[1]}"/>` + F("M12.7 26.3a1.3 1.3 0 0 1 2.6 0Z", "#d6243a") + L("M13.2 26.7H14.8", "#2f3542", .35), 6, 2.4), "fu-fschirm"),
    css: `.fu-fschirm{animation:fu-fschirm 34s linear infinite}@keyframes fu-fschirm{0%{translate:-4vw -34vh;opacity:0}5%{opacity:1}88%{opacity:1}100%{translate:5vw 38vh;opacity:0}}` },

  // Ein Superheld auf dem Weg zur Arbeit: wartet lange – und rauscht dann in drei Sekunden durchs Bild
  { n: "superheld", ort: "himmel", platz: "himmel-zug", stufe: 3,
    bild: zug(-54, .26, "-10 0 50 16", `<g transform="rotate(-5 14 8)">` + [[-2, 4.4, 0], [-5, 8.6, -.3], [-1, 12.2, -.6]].map(([x, y, v]) => `<path class="fu-kiel" style="--d:.9s;--v:${v}s;--x:-7px;--o:.8" fill="none" stroke="#fff" stroke-width=".4" stroke-linecap="round" d="M${x} ${y}h-5"/>`).join("")
      + pendel(20.2, 6.6, F("M20.4 5.6Q12 2.4 2.6 5.4Q6.4 6.6 4.2 9.8Q9.4 8.6 14.4 9.6L20 8.8Z", "#d6243a") + F("M2.6 5.4Q6.4 6.6 4.2 9.8Q8 8.6 11 8.8Q8 6.6 2.6 5.4Z", "#b01f33"), 5, .3)
      + L("M11 8.5L3.8 9.3", "#2c5aa8", 2) + L("M3.6 9.3L1.2 9.6", "#d6243a", 2.1) + L("M12.4 8.35L10.2 8.6", "#d6243a", 2.4) + L("M19.4 8.6L14.6 10", "#2c5aa8", 1.3) + `<circle cx="14.2" cy="10.1" r=".8" fill="${HAUT[0]}"/>`
      + L("M11.6 8.3L20 7.5", "#2c5aa8", 3.4) + L("M12.7 6.9L12.9 9.8", "#f4c542", .5) + F("M16.6 6.6L17.8 7.8L16.6 9L15.4 7.8Z", "#f4c542") + L("M20 7L28.2 6.1", "#2c5aa8", 1.5) + `<circle cx="28.9" cy="6" r=".95" fill="${HAUT[0]}"/>`
      + `<circle cx="22.4" cy="4.9" r="2" fill="${HAUT[0]}"/>` + F("M20.4 5.2a2 2 0 0 1 3.5 -1.7Q21.8 3.5 21.2 5.5Z", "#2a211c") + L("M22.2 4.9h2.1", "#2c5aa8", .7) + `<circle cx="23.5" cy="4.9" r=".18" fill="#fff"/>` + `</g>`, { d: 13, v: -4 }),
    css: `.fu-superheld .fu-zieh{animation:fu-held 13s linear -4s infinite}@keyframes fu-held{0%,55%{translate:var(--von) 3vh;animation-timing-function:cubic-bezier(.3,0,.6,1)}78%,100%{translate:var(--bis) -4vh}}` },

  // Walpurgisnacht und Halloween: die Hexe mit ihrer Katze
  { n: "hexe", ort: "himmel", platz: "himmel-zug", wetter: "sbr", am: ["04-30", "10-31"], stufe: 3,
    bild: zug(-60, .34, "0 -6 46 30", [[4, 8, .5], [-2, 13, .36], [7, 19, .3], [-6, 17, .28]].map(([x, y, g], i) => `<path class="fu-blink" style="--d:.6s;--v:${-i * .3}s" fill="#f4e38a" transform="translate(${x} ${y}) scale(${g})" d="${FUNKEL}"/>`).join("")
      + pendel(24, 14, wipp(F("M0 12.9L7.4 14.2V16.2L0 18.6Q1.6 15.6 0 12.9Z", "#d9a441") + L("M1 14.4L6.6 15M.8 17.2L6.6 15.6M.6 15.8H6.6", "#b9862f", .18) + L("M7.2 14.1V16.3", "#8a5f38", .7) + L("M7 15.2L43 12", "#8a5f38", .7)
        + pendel(10.2, 12.8, L("M10.2 12.8Q8 11.8 8.6 9", TINTE, .5), 12, .9) + E(12.2, 12.6, 2.3, 1.4, TINTE) + `<circle cx="14.6" cy="11" r="1.15" fill="${TINTE}"/>` + F("M13.7 10.5L13.9 9L14.8 10ZM14.9 10L15.8 9.1L15.7 10.6Z", TINTE) + F(kreis(14.4, 10.9, .17) + kreis(15.1, 10.9, .17), "#f4e38a")
        + pendel(20, 7, F("M20.4 6.4Q13.4 7.8 11.4 4.4Q15.6 5.4 19 3.2Z", "#6a3f8a"), 8, .45) + F("M17.4 14.2Q16.2 7.2 20.4 6L24.6 6.4Q27.6 9 27 13.6Z", "#4a2f6a")
        + L("M20 13.8L16.8 18.2", TINTE, 1) + L("M20 13.8L16.8 18.2", "#f1ede4", 1, `style="stroke-linecap:butt;stroke-dasharray:.7 .8"`) + L("M16.6 18.4L14.6 19Q14 18.6 14.2 18", TINTE, .9)
        + L("M22.4 8.6L28.2 12.4", "#4a2f6a", 1.1) + `<circle cx="28.6" cy="12.7" r=".6" fill="#c9d88a"/>` + pendel(22, 4, L("M22.4 3.8Q19 4.6 17.6 7.4M22.8 4.2Q20 6 19.6 8.6", "#d9772e", .55), 6, .5)
        + `<circle cx="23.6" cy="4.6" r="1.9" fill="#c9d88a"/>` + F("M25.2 4.1L27.4 5.3L25.2 5.7Z", "#c9d88a") + `<circle cx="26.2" cy="5" r=".2" fill="#8fa35a"/><circle cx="24.4" cy="4.2" r=".22" fill="${TINTE}"/>` + L("M24.3 5.9q.6 .3 1 -.1", "#6f7f4a", .18)
        + F("M19.6 3.9L23.6 -4.6Q25.6 -5.6 26.6 -3.6Q25 -4.1 24.7 -3L26.6 3.1Z", "#2f2b28") + L("M18.2 3.8L28.6 3", "#2f2b28", .9) + L("M20.3 2.9L26.3 2.4", "#8a5fb0", .5) + F("M22.7 2.1h1.1v1h-1.1Z", "#d9a441"), 1.3, -.5), 1.6, 2.6),
      { d: 20, v: -5 }) },

  // Ein Doppeldecker zieht vorbei und dreht mittendrin einen Looping
  { n: "doppeldecker", ort: "himmel", platz: "himmel-l", zeit: "fsh", wetter: "s", stufe: 2,
    bild: schweb(-20, -44, .15, "0 0 31 18", F("M3 10L1.2 5H4L6.8 8.8Z", "#d6243a") + F("M.8 9.2H5.2V10H.8Z", "#b01f33") + F("M3 10Q8 7.6 16 7.6H24Q27.4 8.4 27.4 10Q27.4 11.8 24 12.2H12Q6 12 3 10Z", "#d6243a") + F("M3.6 10.4Q8 12 12 12.2H24Q27 11.9 27.4 10.3Q20 11.6 3.6 10.4Z", "#b01f33")
      + L("M8 10H24", "#f6efe1", .5) + F(kreis(10.6, 10, 1.05), "#f6efe1") + F(kreis(10.6, 10, .5), "#2c5aa8") + L("M13 5.6V12.8M21 5.6V12.8M13 5.6L21 12.8M21 5.6L13 12.8", "#5f564c", .2)
      + F("M10.2 4.4H23.8Q24.4 5 23.8 5.7H10.2Q9.6 5 10.2 4.4Z", "#f6efe1", `stroke="#b9b1a3" stroke-width=".12"`) + F("M10.2 12.6H23.8Q24.4 13.2 23.8 13.9H10.2Q9.6 13.2 10.2 12.6Z", "#f6efe1", `stroke="#b9b1a3" stroke-width=".12"`)
      + pendel(16, 7.4, L("M16 7.4Q13.4 6.6 11.6 7.8", "#fdfcf9", .55), 14, .22) + `<circle cx="16.8" cy="6.9" r="1.2" fill="${HAUT[0]}"/>` + F("M15.6 6.8a1.2 1.2 0 0 1 2.4 0Z", "#8a5f38") + L("M17 6.9h1", "#2f3542", .4)
      + L("M15.2 13.9L14.6 15.3M16.4 13.9L15 15.4", "#5f564c", .28) + `<circle cx="14.8" cy="15.9" r="1.1" fill="${TINTE}"/><circle cx="14.8" cy="15.9" r=".4" fill="#b9b1a3"/>` + F("M27.3 9.3Q28.6 10 27.3 10.7Z", "#b9b1a3") + propeller(28.2, 10, 2.6), "fu-dd", { tb: -3 }),
    css: `.fu-dd{transform-origin:50% -70%;animation:fu-dd 15s linear infinite}@keyframes fu-dd{0%{translate:-520% 30%;rotate:0deg;opacity:0}5%{opacity:1}40%{translate:-20% 0;rotate:0deg;animation-timing-function:cubic-bezier(.4,0,.6,1)}62%{translate:30% 0;rotate:-360deg}95%{opacity:1}100%{translate:520% -40%;rotate:-360deg;opacity:0}}` },

  // Starenschwarm: eine Wolke aus Vögeln, die ständig ihre Form ändert
  { n: "stare", ort: "himmel", platz: "himmel-r", zeit: "hw", wetter: "sb",
    bild: himmel(104, -60, .42, "0 0 70 44", [0, 1, 2].map(k => { const r = zufall(31 + k * 7), n = [30, 28, 16][k]; let d = "";
      for (let i = 0; i < n; i++) { const w = r() * 6.283, a = Math.sqrt(r()), g = .55 + r() * .5, x = 35 + [-5, 5, 0][k] + Math.cos(w) * a * [20, 21, 12][k], y = 22 + [0, 1, -2][k] + Math.sin(w) * a * [10, 10, 6][k]; d += `M${f(x)} ${f(y)}l${f(.9 * g)} ${f(.5 * g)}l${f(.9 * g)} ${f(-.5 * g)}`; }
      return `<path class="fu-sta fu-sta${k}" fill="none" stroke="${TINTE}" stroke-width="${[.4, .36, .3][k]}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`; }).join("")),
    css: `.fu-sta{transform-box:fill-box;transform-origin:50% 50%;animation:fu-sta 7s ease-in-out infinite alternate}.fu-sta1{animation-duration:9s;animation-direction:alternate-reverse}.fu-sta2{animation-duration:5.6s;animation-delay:-2s}
@keyframes fu-sta{0%{transform:translate(-6px,2px) scale(1.25,.7) skewX(-20deg)}50%{transform:translate(3px,-3px) scale(.8,1.25) skewX(10deg)}100%{transform:translate(6px,3px) scale(1.25,.8) skewX(24deg)}}` },

  // Wetterballon mit Messkasten
  { n: "wetterballon", ort: "himmel", platz: "himmel-r", stufe: 2,
    bild: schweb(118, -30, .08, "0 0 16 44", pendel(8, 9, E(8, 9, 7, 8.4, "#fdfdfd", `stroke="#c9d3db" stroke-width=".25"`) + F("M12.4 3Q16.2 9 11.2 15.8Q15.8 12.6 14.7 7Q14 4.6 12.4 3Z", "#dfe6ec") + E(5.4, 6, 1.6, 2.6, "#fff", `opacity=".9" transform="rotate(-22 5.4 6)"`) + F("M7.2 17.2h1.6l.4 1.2H6.8Z", "#c9d3db")
      + L("M8 18.4V24.4", "#857d70", .2) + F("M5.2 25.4Q8 22 10.8 25.4Q9.4 24.8 8 25.4Q6.6 24.8 5.2 25.4Z", "#d6243a") + L("M5.3 25.3L8 28M10.7 25.3L8 28", "#857d70", .12)
      + pendel(8, 28, L("M8 28V36", "#857d70", .2) + F("M6.2 36H9.8V39.8H6.2Z", "#f19a4a") + F("M6.2 36H9.8V36.9H6.2Z", "#d9772e") + L("M9.8 37.4l1.8 -1.6M7 39.8V41.4", "#5f564c", .2) + F("M6.8 37.5h1.2v1h-1.2Z", "#fdfcf9") + `<circle class="fu-blink" style="--d:.9s" cx="9" cy="39" r=".3" fill="#e2332f"/>`, 5, 1.9, -.6), 3, 2.9), "fu-wballon"),
    css: `.fu-wballon{animation:fu-wballon 60s linear infinite}@keyframes fu-wballon{0%{translate:0 10vh;opacity:0}4%{opacity:1}92%{opacity:1}100%{translate:-8vw -62vh;opacity:0}}` },

  // Eine Taube trägt die Zeitung aus
  { n: "zeitungstaube", ort: "himmel", platz: "himmel-zug",
    bild: zug(-48, .2, "0 -3 30 22", wipp(`<g transform="translate(1 .3)">${fluegel("M9.6 9.6Q12 .4 19.4 -1Q16.6 5 16.4 9.6Z", "#8f98a3", .2, -.03)}</g>` + F("M7.8 9L2.4 7.2L2 9.2L2.8 10.9L7.4 11.4Z", "#7f8893") + F("M2.4 7.2L2 9.2L2.8 10.9L3.9 10.7L3.3 9.2L3.7 7.6Z", "#5f6873")
      + E(13, 10, 6, 2.9, "#9aa3ad") + E(13.6, 10.9, 4, 1.6, "#c3cad1") + `<circle cx="19.6" cy="8.2" r="1.7" fill="#8f98a3"/>` + F("M16.9 8.6Q18.2 10 19.8 10.2Q18.2 11.2 16.4 10.5Z", "#7fa39a") + F("M17.3 9.7Q18.4 10.4 19.4 10.4Q18.2 11 17 10.6Z", "#9a86b8")
      + F("M21.1 7.8L23 8.4L21.1 8.9Z", "#5f564c") + `<circle cx="21.2" cy="7.85" r=".3" fill="#f1ede4"/><circle cx="20.1" cy="7.8" r=".34" fill="#e8862c"/><circle cx="20.1" cy="7.8" r=".16" fill="${TINTE}"/>`
      + fluegel("M9.6 9.6Q12 .4 19.4 -1Q16.6 5 16.4 9.6Z", "#b9c0c8", .2, 0, L("M12.2 6.4Q14 3.4 17.2 1.6", "#6f7883", .45) + L("M13.8 7.6Q15.2 5.2 17 3.8", "#6f7883", .35))
      + L("M12.2 12.6L12.6 14M15 12.6L14.6 14", "#d98a8a", .3) + pendel(13.6, 14, F("M8.2 14H19V16.8H8.2Z", "#fdfcf9", `stroke="#8f9aa3" stroke-width=".2"`) + L("M9 14.9h3.4", "#181716", .45) + L("M9 15.9h3.4M15 14.9h3.2M15 15.9h3.2", "#8f9aa3", .22) + F("M12.9 13.9h1.4v3h-1.4Z", "#c8102e"), 3, .7), .2, -.3), { d: 24, v: -6 }) },

  // Schwalben jagen im Bogen: jede folgt ihrer eigenen Bahn, flattert kurz und gleitet
  { n: "schwalben", ort: "himmel", platz: "himmel-l", zeit: "fs", wetter: "sb",
    bild: himmel(-34, -52, .4, "0 0 70 44", [[5.2, 0, 0], [7.4, -2.1, -.5], [4.4, -1.3, -.9]].map(([d, v, vf], i) => `<g style="animation:fu-sb${i} ${d}s linear ${v}s infinite"><g class="fu-sb-w" style="animation-delay:${vf}s">${SCHWALBE}</g></g>`).join("")),
    css: bahn("fu-sb0", a => [22 + 16 * Math.cos(a), 18 + 8 * Math.sin(a)]) + bahn("fu-sb1", a => [44 + 20 * Math.sin(a), 22 + 9 * Math.sin(2 * a)]) + bahn("fu-sb2", a => [36 + 13 * Math.cos(-a), 31 + 6 * Math.sin(-a)])
      + `.fu-sb-w .fu-sb-fl{transform-box:fill-box;transform-origin:50% 50%;animation:fu-sb-fl 1.7s ease-in-out infinite;animation-delay:inherit}@keyframes fu-sb-fl{0%,42%,100%{scale:1 1}9%,27%{scale:1 .5}18%,36%{scale:1 1}}` },

  // Regen: Ein Schirm hat sich losgerissen und taumelt davon
  { n: "schirmflug", ort: "himmel", platz: "himmel-zug", wetter: "r",
    bild: zug(-42, .12, "0 0 22 22", dreh("fu-sf-taumel", 11, 11, F("M2 11Q11 -1 20 11Q17.6 9.6 15.4 11Q13.2 9.6 11 11Q8.8 9.6 6.6 11Q4.4 9.6 2 11Z", "#d6243a") + F("M11 5Q16 5.6 20 11Q17.6 9.6 15.4 11Q14.4 7 11 5Z", "#000", `opacity=".12"`)
      + L("M11 5Q8.2 7.4 6.6 11M11 5Q13.8 7.4 15.4 11", "#b01f33", .15) + L("M11 5V3.9", TINTE, .45) + L("M11 5V19.4q0 1.5 -1.5 1.5q-1.2 0 -1.2 -1.1", TINTE, .5)), { d: 15, v: -4, nachLinks: true }),
    css: `.fu-schirmflug .fu-zieh>svg{animation:i-ein 1.2s ease 1.2s both,fu-schirmflug 3s ease-in-out infinite alternate}@keyframes fu-schirmflug{from{translate:0 -3vh}to{translate:0 4vh}}
.fu-sf-taumel{animation:fu-sf-taumel 4.6s linear infinite}@keyframes fu-sf-taumel{0%{rotate:-30deg;animation-timing-function:ease-out}36%{rotate:150deg;animation-timing-function:ease-in-out}58%{rotate:118deg;animation-timing-function:ease-in}100%{rotate:330deg}}` },

  // Wetterleuchten hinter den Hügeln: ein Blitz mit Nachzucken, später ein fernes Flackern
  { n: "wetterleuchten", ort: "himmel", platz: "himmel-r", zeit: "fsh", wetter: "r", stufe: 2,
    bild: `<div class="fu-wl-himmel k-ohne"></div>` + himmel(116, -32, .14, "0 0 14 30", F("M8 0L2.4 13.6H6.6L4 30L12.6 11H8.2L11 0Z", "#fffbe0", `stroke="#f4e38a" stroke-width=".3" stroke-linejoin="round" class="fu-wl-blitz"`) + L("M5.6 20L1.6 25.4L2.8 25.6L.8 29", "#fffbe0", .4, `class="fu-wl-blitz"`)),
    css: `.fu-wl-himmel{--wx:calc(60vw + var(--L) * 1.2);position:absolute;left:-60vw;right:-60vw;top:-200vh;bottom:39.45%;background:radial-gradient(ellipse 70vw 60vh at var(--wx) 100%,#fffdf0 0,rgba(255,253,240,.55) 35%,rgba(255,253,240,.12) 100%);opacity:0;animation:fu-wl 11s linear infinite}
@media (min-aspect-ratio:1/1){.fu-wl-himmel{--wx:calc(60vw + var(--L) * 1.8)}}
.fu-wl-blitz{opacity:0;animation:fu-wl2 11s linear infinite}@keyframes fu-wl{0%,29%,37%,71%,78%,100%{opacity:0}30%{opacity:.62}31%{opacity:.14}32.5%{opacity:.5}72.5%{opacity:.2}74%{opacity:.05}75.5%{opacity:.26}}@keyframes fu-wl2{0%,29%,35%,100%{opacity:0}30%{opacity:1}31%{opacity:.2}32.5%{opacity:1}}`,
    kalender: { zeit: 3.3, css: `.t-bild:has(.fu-wetterleuchten),.g-bild:has(.fu-wetterleuchten){background:linear-gradient(#8494a5,#c6cfd6)}.t-bild .fu-wl-himmel{display:none}` } },

  // 1. April: Fische schwimmen durch den Himmel
  { n: "himmelsfische", ort: "himmel", platz: "himmel-zug", wetter: "sbr", am: "04-01", stufe: 3,
    bild: zug(-58, .5, "0 0 62 28", [[40, 7, 1.5, "#f19a4a", "#d9772e"], [22, 16, 1.15, "#6fb0e6", "#4f8fd0"], [8, 8, .9, "#e9506b", "#c93a57"]].map(([x, y, g, c, c2], i) => `<g transform="translate(${x} ${y}) scale(${g})">${fisch(c, c2, -i * .23)}</g>`
      + [0, 1].map(k => `<circle class="fu-auf" style="--d:2.6s;--v:${f(-i * .8 - k * 1.3)}s;--x:-2px;--h:-6px;--o:.9" cx="${x + 5.4 * g + k}" cy="${y - 1}" r="${k ? .45 : .7}" fill="none" stroke="#fff" stroke-width=".3"/>`).join("")).join(""), { d: 34, v: -9 }) },
];
