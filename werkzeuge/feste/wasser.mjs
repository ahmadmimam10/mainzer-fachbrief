// Festmotive. Je Motiv: wo (himmel | vorn | stadt | ufer | wasser | buehne), teile (fertige Elemente mit class="f f-<name>"), css (eigene Regeln,
// Klassen beginnen mit f-<name>), kalender (o = Hintergrund im Fundstück-Kalender, m = Bild ohne die Hüllen f / f-h; k-ohne = zählt beim Einpassen nicht).
// Alle drei liegen links vom Dom, das Licht kommt von rechts. Wasser: y = 0 ist der Horizont.
import { f, kreis, am } from "./teile.mjs";
import { F, L, E, dreh, pfad, figur, TINTE } from "../funde/hilfen.mjs";
import { schwan, bootsrumpf, segel, kleinwagen, welle, wasserlinie } from "../funde/teile.mjs";
import { glas } from "../funde/dinge.mjs";

// Weiche geschlossene Formen durch Punkte "x,y x,y …" (mehrere mit | getrennt); ein ! hinter dem Punkt macht eine Ecke
const weich = t => { const P = t.trim().split(/\s+/).map(p => { const [x, y] = p.replace("!", "").split(",").map(Number); return { x, y, e: p.endsWith("!") }; }), n = P.length, q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e) return [0, 0];
    const d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`;
  for (let i = 0; i < n; i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36; d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }
  return pfad(d); };
const K = t => t.split("|").map(weich).join("");
// Dunkle Spiegelung mit unruhigem Rand und helle Wellen (wie spiegel() der Fundstücke, aber mit eigenen Klassen: Deren Regeln sind an Festtagen nicht geladen)
const spiegelung = (x1, x2, y = 0, h = 1) => { const w = x2 - x1, X = t => f(x1 + w * t), Y = t => f(y + t * h); return `<path fill="#1f4666" opacity=".15" d="M${X(0)} ${Y(-.04)}H${X(1)}C${X(.9)} ${Y(.34)} ${X(.76)} ${Y(.22)} ${X(.65)} ${Y(.5)}C${X(.55)} ${Y(.28)} ${X(.4)} ${Y(.7)} ${X(.28)} ${Y(.4)}C${X(.17)} ${Y(.5)} ${X(.07)} ${Y(.24)} ${X(0)} ${Y(-.04)}Z${welle(x1 + w * .2, x1 + w * .62, y + 1.36 * h, .22)}${welle(x1 + w * .5, x1 + w * .78, y + 2 * h, .17)}"/>`
    + `<path class="f-wasser-glanz" fill="#fff" opacity=".6" d="${welle(x1 + w * .02, x1 + w * .6, y + .92 * h, .34)}${welle(x1 + w * .66, x1 + w * .96, y + .8 * h, .24)}${welle(x1 + w * .34, x1 + w * .78, y + 1.7 * h, .26)}"/>`; };
const GLANZ = `.f-wasser-glanz{animation:f-wasser-glanz 3.6s ease-in-out infinite alternate}@keyframes f-wasser-glanz{from{transform:translate(-.25px,0);opacity:.42}to{transform:translate(.25px,0);opacity:.75}}`;

// ---- Segelboot ---- im Segel das Mainzer Rad; am Heck zieht eine Flasche zum Kühlen durchs Wasser
const RAD = (x, y, r) => kreis(x, y, r) + [0, 1, 2].map(i => { const w = i * Math.PI / 3 + .5, c = Math.cos(w) * r, s = Math.sin(w) * r; return `M${f(x - c)} ${f(y - s)}L${f(x + c)} ${f(y + s)}`; }).join("");
const BOOT = `<g class="f-segelboot-flasche">` + L("M-4.75 -1Q-5.4 -.95 -6.2 -.5", "#8d7b62", .07) + `<g transform="translate(-6.1 -.52) rotate(158)">` + F("M0 -.15H.75Q1.1 -.2 1.3 -.42H2.5V.42H1.3Q1.1 .2 .75 .15H0Z", "#6c9c78") + F("M0 0H.8Q1.2 -.02 1.4 -.18H2.5V-.42H1.3Q1.1 -.2 .75 -.15H0Z", "#4c7a5a") + F("M0 -.17H.42V.17H0Z", "#d8b45c") + F("M1.45 -.4H2.15V.4H1.45Z", "#f4eddc") + `</g>` + F(welle(-8.9, -6.1, .2, .3), "#fff", `opacity=".85"`) + `</g>`
  + dreh("f-segelboot-neigt", 0, 0, bootsrumpf({ laenge: 9.8, hoehe: 1.3, farbe: "#47748a", form: "motor", leiste: "#c99a63", streif: "#f6f0e2", schaum: false,
      innen: segel({ x: 1, y: -1.2, hoch: 10.8, breit: 4.9, vorn: 3.7, farbe: "#fbf7ee", wimpel: "" }) + `<g transform="translate(1 -12)"><path class="f-segelboot-wimpel" fill="#c8102e" d="M0 0Q-.6 .14 -1 0T-1.9 .22Q-1.4 .3 -.95 .42T0 .5Z"/></g>`
        + L(RAD(-.25, -6.55, .5) + RAD(-1.15, -5.05, .5) + "M-.5 -6.1L-.9 -5.5M-.93 -5.9L-.47 -5.7", "#c8102e", .15)
        + am(-3.1, .42, .74, figur({ sitzen: true, beine: "", schatten: false, mantel: "#5d80a0", hose: "#4b5261", haar: "#aaa196", bart: true, kopf: "kappe", hut: "#f4f0e6", armV: [-1, -2.7], armH: [1.1, -2.9] }))
        + L("M-4.5 -1.3L-3.7 -1.66", "#8a6a48", .15)
        + am(-.95, .42, .74, figur({ s: -1, sitzen: true, beine: "", schatten: false, mantel: "#d9a24e", hose: "#4b5261", haar: "#6b4a2e", kopf: "zopf", armV: [-1.25, -3.25], armH: [-.3, -2.5], inHand: am(-1.35, -3, .62, glas({ art: "wein", wein: "weiss" })) })) }))
  + wasserlinie(-4.6, 4, .06);
const segelboot = `<g class="f f-segelboot">${am(548.6, 5.6, 1.26, spiegelung(-4.8, 4.4) + BOOT)}</g>`;
const SEGEL_CSS = GLANZ + `
.f-segelboot-neigt{animation:f-segelboot-neigt 4.4s ease-in-out infinite alternate}@keyframes f-segelboot-neigt{from{transform:translate(0,.1px) rotate(-.6deg)}to{transform:translate(0,-.08px) rotate(2.4deg)}}
.f-segelboot-wimpel{animation:f-segelboot-wimpel .7s ease-in-out infinite alternate}@keyframes f-segelboot-wimpel{from{transform:skewY(-7deg)}to{transform:skewY(8deg) scale(.93,1)}}
.f-segelboot-flasche{animation:f-segelboot-flasche 2.3s ease-in-out infinite alternate}@keyframes f-segelboot-flasche{from{transform:translate(0,.1px)}to{transform:translate(.14px,-.1px)}}`;

// ---- Schwäne ---- ein Küken schwimmt voraus, das andere lässt sich zwischen den Flügeln tragen
const kueken = F(K("-1.05,-.5! -.7,-.56 -.1,-.72 .4,-.62 .68,-.3 .5,0! -.6,0! -.9,-.2"), "#b3a99f") + F(K("-.8,-.24 -.1,-.2 .62,-.2 .5,0! -.6,0!"), "#8f867f") + F(K(".1,-.5 .18,-1 .3,-1.34 .66,-1.46 .92,-1.26 .9,-1.02 .68,-.9 .66,-.5"), "#b3a99f") + F(K("-.85,-.42! -.1,-.56 .2,-.42 -.05,-.2 -.55,-.24"), "#9f958c") + F(K(".66,-.86 .86,-1 .9,-1.16 .62,-1.06 .4,-.6 .6,-.36"), "#cfc7bd") + F("M.88 -1.3L1.28 -1.12L.88 -1.02Z", "#57504d") + F(kreis(.7, -1.22, .07), TINTE);
const gross = (x, y, g, kl, mehr = "", d = 3.2) => am(x, y, g, spiegelung(-2.3, 1.8, 0, .7) + `<g class="f-schwaene-wiege" style="animation-duration:${d}s">${mehr}${schwan({ klHals: kl })}</g>` + F(welle(-1.9, .4, .03, .16) + welle(.2, 1.9, .05, .18), "#fff", `opacity=".8"`));
const schwaene = `<g class="f f-schwaene"><g class="f-schwaene-zug">${gross(559.2, 4.8, 1.36, "f-schwaene-a", "", 3.4)}${gross(569, 6.3, 1.16, "f-schwaene-b", `<g transform="translate(-.5 -1.5) scale(.82)"><g class="f-schwaene-guckt">${kueken}</g></g>`, 2.9)}`
  + am(576, 7, .95, spiegelung(-.9, .8, 0, .45) + `<g class="f-schwaene-voraus">${kueken}</g>`) + `</g></g>`;
const SCHWAN_CSS = `.f-schwaene-zug{animation:f-schwaene-zug 30s ease-in-out infinite alternate}@keyframes f-schwaene-zug{from{transform:translate(-5px,0)}to{transform:translate(5px,0)}}
.f-schwaene-wiege{animation:f-schwaene-wiege 3.2s ease-in-out infinite alternate}@keyframes f-schwaene-wiege{from{transform:translate(0,.07px)}to{transform:translate(0,-.07px)}}
.f-schwaene-a{animation:f-schwaene-a 9s ease-in-out infinite}@keyframes f-schwaene-a{0%,48%,100%{transform:rotate(0deg)}58%,76%{transform:rotate(-7deg)}86%{transform:rotate(3deg)}}
.f-schwaene-b{animation:f-schwaene-b 11s ease-in-out infinite}@keyframes f-schwaene-b{0%,18%,70%,100%{transform:rotate(0deg)}28%,34%{transform:rotate(17deg)}39%{transform:rotate(11deg)}45%,50%{transform:rotate(19deg)}}
.f-schwaene-guckt{animation:f-schwaene-guckt 8s ease-in-out infinite}@keyframes f-schwaene-guckt{0%,30%,78%,100%{transform:translate(0,0)}36%,70%{transform:translate(.05px,-.34px)}}
.f-schwaene-voraus{animation:f-schwaene-voraus 7s ease-in-out infinite}@keyframes f-schwaene-voraus{0%,100%{transform:translate(-.6px,0) rotate(-2deg)}40%{transform:translate(1px,0) rotate(3deg)}55%{transform:translate(1.1px,0) rotate(-3deg)}}`;

// ---- Frachtschiff ---- fährt nach links (Bug links), Containerhöhe .95; Wasserlinie y = 5.7
const FARBEN = ["#bd7a60", "#7092a8", "#cfae72", "#87a18a", "#dedad1", "#a9646a"];
const STAPEL = [[545, 4.2, 2.35, 0], [549.3, 4.2, 2.35, 1], [553.6, 2.05, 2.35, 4], [555.75, 2.05, 2.35, 2], [557.9, 4.2, 2.35, 3], [545, 4.2, 1.4, 2], [549.3, 2.05, 1.4, 3], [551.45, 2.05, 1.4, 5], [553.6, 4.2, 1.4, 1], [557.9, 4.2, 1.4, 4], [549.3, 4.2, .45, 4], [553.6, 2.05, .45, 0], [557.9, 4.2, .45, 1]];
const container = (() => { let d = "", h = "", s = "", r = ""; const farben = FARBEN.map((c, i) => F(STAPEL.filter(k => k[3] === i).map(([x, b, y]) => `M${x} ${y}h${b}v.95h${-b}Z`).join(""), c)).join("");
  for (const [x, b, y] of STAPEL) { h += `M${x} ${y}h${b}v.12h${-b}Z`; s += `M${x} ${f(y + .8)}h${b}v.15h${-b}Z`; r += `M${f(x + b - .09)} ${y}h.13v.95h-.13Z`; for (let q = .3; q < b - .2; q += .3) d += `M${f(x + q)} ${f(y + .16)}v.62`; }
  return farben + `<path fill="none" stroke="#3b3540" stroke-width=".09" opacity=".17" d="${d}"/>` + F(s + r, "#3b3540", `opacity=".24"`) + F(h, "#fff3e2", `opacity=".5"`); })();
const WAESCHE = L("M539.5 .5V3.1M539.5 .9Q542 1.35 544.9 1.15", "#8f99a1", .1) + `<g class="f-frachtschiff-waesche">` + F("M540.1 1.05L540.9 1.14L541.1 1.5L540.84 1.56L540.8 2.24L540.14 2.18L540.18 1.5L539.92 1.44Z", "#fdfcf9") + F("M541.5 1.18L542.3 1.24L542.4 2.5L542.08 2.48L541.94 1.66L541.72 2.44L541.4 2.4Z", "#5d7fa3") + F("M542.8 1.24L543.6 1.24L543.84 1.6L543.58 1.68L543.58 2.36L542.86 2.36L542.84 1.68L542.58 1.6Z", "#c8102e") + F("M542.85 1.85H543.58V2.05H542.85Z", "#fdfcf9") + `</g>`;
const frachtschiff = `<g class="f f-frachtschiff"><g class="f-frachtschiff-fahrt">` + spiegelung(538.8, 574, 5.7, .8) + `<g class="f-frachtschiff-hebt">`
  + WAESCHE + container
  // Achterschiff: Wohnung, Steuerhaus mit Radar, dahinter das Auto des Schiffers
  + F("M563.9 1.9H573.3V4H563.9Z", "#f5f2ea") + F("M563.9 3.1H573.3V4H563.9ZM563.9 1.9H564.5V3.6H563.9Z", "#d3d5d6") + F("M563.6 1.72H573.6V1.98H563.6Z", "#fffaf0") + F("M563.7 1.98H573.5V2.12H563.7Z", "#b4b9bd") + F([565, 566.5, 568, 570.6, 572].map(x => `M${x} 2.36h.95v.62h-.95Z`).join(""), "#7d9cad") + F([565, 566.5, 568, 570.6, 572].map(x => `M${f(x + .95)} 2.36v.62h-.4Z`).join(""), "#c9dbe2") + F("M569.35 2.3H570.15V3.62H569.35Z", "#a9787a")
  + F("M564.6 1.72L564.2 -.35H568.6V1.72Z", "#f5f2ea") + F("M564.45 1L564.6 1.72H568.6V1Z", "#d3d5d6") + F("M564.42 .75L564.24 -.2H565.5V.75ZM565.7 -.2H567V.75H565.7ZM567.2 -.2H568.35V.75H567.2Z", "#6f8d9f") + F("M565.5 -.2V.75H565ZM567 -.2V.75H566.4ZM568.35 -.2V.75H567.8Z", "#c9dbe2") + F("M563.8 -.62H569V-.34H563.8Z", "#fffaf0") + F("M563.9 -.36H568.9V-.24H563.9Z", "#a9b2b9")
  + L("M566 -.62V-1.75M567.6 -.62V-2.5M567.1 -2.1H568.1", "#8f99a1", .12) + `<g transform="translate(566 -1.8)"><path class="f-frachtschiff-radar" fill="#fdfcf9" d="M-.95 -.12H.95V.14H-.95Z"/></g>`
  + am(571.3, 1.74, .205, kleinwagen({ farbe: "#c65a5a", s: -1 }))
  // Rumpf mit Sprung, Scheuerleiste, Anker, Unterwasseranstrich
  + F("M537.5 2.75C539.5 3 541.5 3.15 544.4 3.15L544.7 3.3H563.6L563.9 3.55C567.5 3.6 571 3.5 574.5 3.1L574 5.85H540.1C538.8 5.2 538 4 537.5 2.75Z", "#6c8294") + F("M538.1 4.1C541 4.5 547 4.6 556 4.6S570 4.5 574.3 4.3L574 5.85H540.1C539.2 5.4 538.5 4.8 538.1 4.1Z", "#576c7e") + F("M539.2 5.2Q556 5.36 574.1 5.2L574 5.85H540.1Q539.5 5.55 539.2 5.2Z", "#ad6d5e")
  + F("M537.4 2.55C539.5 2.82 541.5 2.96 544.5 2.96L544.8 3.1H563.5L563.8 3.34C567.5 3.4 571 3.3 574.55 2.9L574.5 3.22C571 3.62 567.5 3.72 563.8 3.66L563.5 3.5H544.7L544.3 3.35C541.5 3.34 539.5 3.2 537.55 2.95Z", "#f1ede4") + F("M539.9 3.85H540.5V4.02H540.3V4.5Q540.6 4.45 540.66 4.24L540.9 4.5Q540.6 4.85 540.2 4.85T539.5 4.5L539.74 4.24Q539.8 4.45 540.1 4.5V4.02H539.9Z", "#dfe3e5")
  + L("M569 4.2V3.72H569.25L569.34 3.83L569.24 3.95H569M569.24 3.95L569.36 4.07L569.26 4.2H569M569.78 3.72H569.94L570.04 3.83V4.09L569.94 4.2H569.78L569.68 4.09V3.83ZM570.4 4.2V3.72L570.74 4.2V3.72M571.1 3.72V4.2", "#f1ede4", .1) + `</g>`
  + F(welle(540.4, 556, 5.72, .3) + welle(553, 573.6, 5.76, .26), "#fff", `opacity=".8"`) + F("M540.9 5.8C539.8 5.4 539.2 4.9 538.4 5.05C537.6 5.25 537.1 5.75 536 6C537.2 5.95 537.8 5.9 538.3 6.05Q539.6 6.2 540.9 5.8Z", "#fff", `opacity=".95"`) + `<path class="f-frachtschiff-schaum" fill="#fff" d="${welle(574, 580, 5.9, .34)}${welle(574.4, 578.6, 6.4, .26)}"/>`
  + dreh("f-frachtschiff-flagge", 574.2, 1.4, L("M574.2 3V1.1", "#8d867b", .12) + F("M574.25 1.15Q574.8 1.05 575.2 1.2T576.2 1.15V1.5H574.25Z", "#4a4540") + F("M574.25 1.45Q574.8 1.35 575.2 1.5T576.2 1.45V1.8H574.25Z", "#c8453f") + F("M574.25 1.75Q574.8 1.65 575.2 1.8T576.2 1.75V2.1Q575.6 2.2 575.2 2.1T574.25 2.1Z", "#e3b94e"))
  + `</g></g>`;
// Die Fahrt geht gemächlich nach links aus dem Bild; rechts kommt das Schiff wieder herein
const FRACHT_CSS = `.f-frachtschiff-fahrt{animation:f-frachtschiff-fahrt 760s linear infinite}@keyframes f-frachtschiff-fahrt{0%{transform:translate(4px,0)}42%{transform:translate(-315.2px,0)}42.01%{transform:translate(444.8px,0)}100%{transform:translate(4px,0)}}
.f-frachtschiff-hebt{animation:f-frachtschiff-hebt 4.6s ease-in-out infinite alternate}@keyframes f-frachtschiff-hebt{from{transform:translate(0,.05px)}to{transform:translate(0,-.05px)}}
.f-frachtschiff-waesche{transform-box:fill-box;transform-origin:50% 0;animation:f-frachtschiff-waesche 1.5s ease-in-out infinite alternate}@keyframes f-frachtschiff-waesche{from{transform:skewX(-3deg)}to{transform:skewX(-15deg)}}
.f-frachtschiff-radar{animation:f-frachtschiff-radar 1.7s ease-in-out infinite alternate}@keyframes f-frachtschiff-radar{from{transform:scale(1,1)}to{transform:scale(.16,1)}}
.f-frachtschiff-flagge{animation:f-frachtschiff-flagge .8s ease-in-out infinite alternate}@keyframes f-frachtschiff-flagge{from{transform:skewY(-4deg)}to{transform:skewY(6deg)}}
.f-frachtschiff-schaum{animation:f-frachtschiff-schaum 2.4s ease-out infinite}@keyframes f-frachtschiff-schaum{0%{transform:translate(-1px,0);opacity:0}20%{opacity:.8}100%{transform:translate(4px,0);opacity:0}}`;
const nurBild = m => ({ o: "wasser", m: m.replace('class="f f-', 'class="f-') });

export default {
  segelboot: { wo: "wasser", teile: [segelboot], css: SEGEL_CSS, kalender: nurBild(segelboot) },
  schwaene: { wo: "wasser", teile: [schwaene], css: SCHWAN_CSS, kalender: nurBild(schwaene) },
  frachtschiff: { wo: "wasser", teile: [frachtschiff], css: FRACHT_CSS, kalender: nurBild(frachtschiff) },
};
