// Festmotive. Je Motiv: wo (himmel | vorn | stadt | ufer | wasser | buehne), teile (fertige Elemente mit class="f f-<name>"), css (eigene Regeln,
// Klassen beginnen mit f-<name>), kalender (o = Hintergrund im Fundstück-Kalender, m = Bild ohne die Hüllen f / f-h; k-ohne = zählt beim Einpassen nicht).
import { f, kreis, zufall, himmel, am, packe, BUNT, FUNKEL } from "./teile.mjs";

// Feuerwerk: aufsteigende Rakete, dann gebogene Leuchtspuren, die leicht absinken, mit Funkelsternen an den Enden
const feuerwerk = (farbe, hell, zweit) => {
  let spur = "", sterne = "", innen = "";
  for (let i = 0; i < 14; i++) {
    const w = i * 2 * Math.PI / 14 - Math.PI / 2, r1 = i % 2 ? 15.5 : 19, c = Math.cos(w), s = Math.sin(w);
    const ex = c * r1, ey = s * r1 + 2.6 + (s > 0 ? 1.4 : 0);
    spur += `<path d="M${f(c * 4)} ${f(s * 4)}Q${f(c * 12)} ${f(s * 12 + .4)} ${f(ex)} ${f(ey)}" stroke="${farbe}" stroke-width=".55" opacity=".55"/><path d="M${f(c * 10.500)} ${f(s * 10.500 + .5)}Q${f(c * 13.500)} ${f(s * 13.500 + .900)} ${f(ex)} ${f(ey)}" stroke="${i % 2 ? hell : farbe}" stroke-width=".95"/>`;
    sterne += `<path class="f-glitzer" style="animation-delay:${f(-i * .13)}s" fill="${i % 3 ? hell : "#fff"}" transform="translate(${f(ex)} ${f(ey)}) scale(${i % 2 ? .7 : 1})" d="${FUNKEL}"/>`;
  }
  for (let i = 0; i < 9; i++) { const w = i * 2 * Math.PI / 9, c = Math.cos(w), s = Math.sin(w); innen += `M${f(c * 5)} ${f(s * 5)}L${f(c * 8.200)} ${f(s * 8.200 + .5)}`; }
  return `<path class="f-rakete" d="M0 30V20" stroke="${hell}" stroke-width=".7" stroke-linecap="round"/><g class="f-funke" fill="none" stroke-linecap="round">${spur}<path d="${innen}" stroke="${zweit}" stroke-width=".7"/>${sterne}<circle r="1.300" fill="#fff"/></g>`;
};
// Stern mit Schweif (Dreikönig, Weihnachten)
const STERN = `<defs><linearGradient id="f-schweif" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#f6d77a" stop-opacity=".8"/><stop offset="1" stop-color="#f6d77a" stop-opacity="0"/></linearGradient></defs><path fill="url(#f-schweif)" d="M13 10.500C26 12 38 15.500 50 21C37.500 18.800 25.500 16.800 13 14.800Z"/>${[[24, 12.300, .55], [33, 15.600, .7], [42, 18.200, .45]].map(([x, y, g], i) => `<path class="f-glitzer" style="animation-delay:${-i * .5}s" fill="#fff3c4" transform="translate(${x} ${y}) scale(${g})" d="${FUNKEL}"/>`).join("")}<g class="f-blink"><circle cx="12" cy="12.600" r="6.500" fill="#f8e08e" opacity=".3"/><path fill="#f4c542" d="M12 1.200l1.700 6.900 5.300-3.300-3.300 5.300 6.900 1.700-6.900 1.700 3.300 5.300-5.300-3.300L12 23.800l-1.700-6.300-5.300 3.300 3.300-5.300-6.900-1.700 6.900-1.700-3.300-5.300 5.300 3.300Z"/><path fill="#fff6d0" d="M12 7.600l1.300 3.700 3.700 1.300-3.700 1.300-1.300 3.700-1.300-3.700-3.700-1.300 3.700-1.300Z"/></g>`;
// Schlitten mit zwei Rentieren (Blick nach links, in Flugrichtung); das vordere hat eine rote Nase
const rentier = rot => `<g class="f-galopp"><ellipse rx="5" ry="2.250" transform="rotate(-6)"/><path d="M-3.200 -1.900L-6.300 -5.700L-4.500 -6.500L-1.500 -1.100ZM-3.600 1L-7.800 4.300L-7.200 5L-2.200 2.200ZM-2.400 1.600L-5.400 5.900L-4.600 6.300L-1 2.200ZM3.400 1L8 4.100L7.400 4.900L2.200 2.200ZM4.200 .200L9.600 2.100L9.400 3L3.600 1.600ZM4.700 -1.300l1.900 -1.100l-.6 1.900ZM-5.500 -7.200l1.700 -1.300l-.2 1.700Z"/><ellipse cx="-6.700" cy="-6.300" rx="2" ry="1.250" transform="rotate(20 -6.700 -6.300)"/><path fill="none" stroke-width=".5" stroke-linecap="round" d="M-5.900 -7.300q-.6 -2.400 .8 -4.200M-5.600 -9.400l-1.600 -1M-5.400 -10.400l1.400 -1.200M-5 -7.400q.9 -2 2.600 -2.800M-3.600 -9.500l.2 -1.600M-4.300 -9l1.500 .3"/>${rot ? `<circle cx="-8.600" cy="-5.700" r=".65" fill="#e2332f" stroke="none"/>` : ""}</g>`;
const SCHLITTEN = `<g class="f-huepf"><g fill="#3d3934" stroke="#3d3934" stroke-width=".25" stroke-linejoin="round">${am(12, 14, 1, rentier(true))}${am(32, 13, 1, rentier(false))}</g><path fill="none" stroke="#7a6a58" stroke-width=".3" d="M50.500 13.500Q43 11 36 12.500M32.500 12Q24 10.500 16 13"/>`
  + `<g transform="translate(50 11)"><path fill="#9a744c" d="M11.400 4Q10.800 -2.200 13.800 -2.400Q16.600 -2.200 15.400 4Z"/><path fill="#d6243a" d="M5.800 4L6.800 -1.400H11L12 4Z"/><path fill="#fff" d="M8.500 -1.400h.9V4h-.9ZM5.900 3.200h6v.8h-6Z"/><circle cx="8.700" cy="-3" r="1.500" fill="#e8c9a8"/><path fill="#fff" d="M7.300 -2.700q1.400 2.200 2.900 0q-.3 2.100 -1.450 2.100T7.300 -2.700Z"/><path fill="#d6243a" d="M7.200 -3.600Q7.600 -6.200 10.600 -6.600Q9.800 -5.200 10.300 -3.600Z"/><path fill="#fff" d="M7 -3.900h3.500v.75H7Z"/><circle cx="10.800" cy="-6.700" r=".6" fill="#fff"/>`
  + `<path fill="#8e2f2a" d="M2 6Q-1.500 6 -1.500 2.500Q-1.500 -.5 1.500 -1.500L2.200 0Q.6 .6 .6 2.500Q.6 4 2 4H12V-1Q14 -1.600 15 -3.400L16.500 -2.600Q15.800 1 15.400 6Z"/><path fill="none" stroke="#f4c542" stroke-width=".35" d="M1.200 5H15.300"/><path fill="none" stroke="#3d3934" stroke-width=".7" stroke-linecap="round" d="M-2 9Q-4.600 9 -4.600 6.600M-2 9H16Q17.800 9 18.200 7.400M3 6v3M13 6v3"/></g></g>`;
const FLEDER = `<path fill="#3d3934" d="M16 5.200l1-2 .800 1.600c2.600-1.600 6.200-2 9.800-.600 1.800.700 3.200 1.800 4.400 3.200-1.600-.600-3-.500-4 .500-1.200-1-2.600-1-3.600.200-1-1.100-2.400-1.200-3.400-.100-.900 1-1.600 2.300-2 3.800l-1 1.400-1-1.400c-.400-1.500-1.100-2.800-2-3.800-1-1.100-2.400-1-3.400.100-1-1.200-2.400-1.200-3.600-.200-1-1-2.400-1.100-4-.500 1.200-1.400 2.600-2.500 4.400-3.200 3.600-1.400 7.200-1 9.800.600l.800-1.600Z"/><path fill="#f4c542" d="${kreis(15.3, 5.9, .32)}${kreis(16.7, 5.9, .32)}"/>`;
// Wimpelkette am oberen Bildrand (gekachelter Hintergrund) und Konfetti als Niederschlag
const wimpel = farben => {
  let t = `<path d='M0 3Q60 13 120 3Q180 13 240 3' fill='none' stroke='#6b6156' stroke-width='.8'/>`;
  for (let i = 0; i < 10; i++) { const u = (i + .5) / 5 % 1, x = (i + .5) * 24, y = 3 + 2 * u * (1 - u) * 10; t += `<path d='M${f(x - 6.5)} ${f(y - .3)}h13l-6.500 14Z' fill='${farben[i % farben.length]}'/><path d='M${f(x)} ${f(y - .3)}h6.500l-6.500 14Z' fill='#000' opacity='.1'/>`; }
  return `url("data:image/svg+xml,${packe(`<svg xmlns='http://www.w3.org/2000/svg' width='240' height='26' viewBox='0 0 240 26'>${t}</svg>`)}")`;
};
const konfetti = (w, h, n, seed) => {
  const r = zufall(seed), farben = ["#d6243a", "#2c5aa8", "#f4c542", "#fdfcf9", "#3c9a5f"]; let t = "";
  for (let i = 0; i < n; i++) {
    const x = f(10 + r() * (w - 20)), y = f(10 + r() * (h - 20)), c = farben[Math.floor(r() * farben.length)], w0 = Math.round(r() * 180), art = r();
    t += art < .4 ? `<rect x='${x}' y='${y}' width='5' height='2.600' fill='${c}' stroke='#000' stroke-opacity='.08' stroke-width='.3' transform='rotate(${w0} ${x} ${y})'/>`
      : art < .75 ? `<circle cx='${x}' cy='${y}' r='2' fill='${c}' stroke='#000' stroke-opacity='.08' stroke-width='.3'/>`
      : `<path d='M0 0q2 -3 4 0t4 0t4 0' fill='none' stroke='${c}' stroke-width='1.200' stroke-linecap='round' transform='translate(${x} ${y}) rotate(${w0})'/>`;
  }
  return `url("data:image/svg+xml,${packe(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${t}</svg>`)}")`;
};
const KETTE = `<div class="f f-wimpel" aria-hidden="true"></div>`;
const kette = (name, farben) => ({ wo: "buehne", teile: [KETTE], css: `.intro[data-fest~="${name}"] .f-wimpel{display:block;background-image:${wimpel(farben)}}` });

export default {
  feuerwerk: { wo: "himmel", teile: [
    himmel("feuerwerk", -36, -42, .5, "-30vw", feuerwerk("#f4c542", "#fff3c4", "#f19a4a"), "-24 -24 48 56"),
    himmel("feuerwerk f2", 88, -64, .46, "30vw", feuerwerk("#e9506b", "#ffd0d6", "#f4c542"), "-24 -24 48 56"),
    himmel("feuerwerk f3", 27, -72, .34, "0vw", feuerwerk("#6fb0e6", "#e1f0fb", "#b07cd8"), "-24 -24 48 56")] },
  stern: { wo: "himmel", teile: [himmel("stern", 84, -60, .36, "26vw", STERN, "0 0 52 26")] },
  schlitten: { wo: "himmel", teile: [`<div class="f f-h f-schlitten" style="--t:-58%;--tb:-25%;--g:.62;--fx:0vw"><svg viewBox="0 0 70 24">${SCHLITTEN}</svg></div>`] },
  fledermaeuse: { wo: "himmel", teile: [[-26, -6, .2], [98, -22, .17], [118, 8, .13], [8, -42, .12]].map(([l, t, g], i) => himmel("fledermaeuse", l, t, g, (l < 50 ? "-" : "") + "40vw", `<g class="f-flatter2" style="animation-delay:${-i * .09}s">${FLEDER}</g>`, "0 0 32 14")) },
  // Nikolausmütze auf der Kuppel der Christuskirche (Kuppelmitte x = 550, Laterne bis y ≈ 27.5)
  nikolaus: { wo: "stadt", teile: [`<g class="f f-nikolaus"><path fill="#d6243a" d="M547.700 27.900Q548.800 22.300 552.900 21.900Q551.500 24.300 552.300 27.900Z"/><path fill="#b91d31" d="M550.600 23Q551.400 25 551.200 27.900h1.100Q551.500 24.300 552.900 21.900Q551.600 22.100 550.600 23Z"/><path fill="#fff" d="M547.200 27.500h5.600a.650 .650 0 0 1 0 1.300h-5.600a.650 .650 0 0 1 0-1.300Z"/><circle class="f-bommel" cx="553.100" cy="21.800" r=".900" fill="#fff"/></g>`] },
  "wimpel-fastnacht": kette("wimpel-fastnacht", ["#d6243a", "#fdfcf9", "#2c5aa8", "#f4c542"]),
  "wimpel-bunt": kette("wimpel-bunt", BUNT),
  "wimpel-gelbweiss": kette("wimpel-gelbweiss", ["#f4c542", "#fdfcf9"]),
  "wimpel-wein": kette("wimpel-wein", ["#8e2f4a", "#f3ead2", "#7f9a52"]),
  // Konfetti fällt über die Niederschlagslagen .n3/.n4 der Seite
  konfetti: { wo: "buehne", teile: [], css: `.intro.intro[data-fest~="konfetti"] .n3{display:block;background-image:${konfetti(260, 520, 15, 31)};--kx:260px;--ky:520px;--kr:0;--kd:7s;opacity:1}
.intro.intro[data-fest~="konfetti"] .n4{display:block;background-image:${konfetti(200, 400, 11, 37)};--kx:200px;--ky:400px;--kr:0;--kd:10s;opacity:.9}` },
};
