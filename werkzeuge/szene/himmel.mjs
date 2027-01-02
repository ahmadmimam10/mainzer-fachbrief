// Was über der Stadt zieht: fünf Haufenwolken und eine Möwe.
//
// WOLKEN = [[Breite, Inneres], …] für <svg viewBox="0 0 Breite 25">: Umriss mit warmem Saum, davor eine schattige Masse, darin helle Köpfe.
// Alle hellen Flächen tragen den gemeinsamen Verlauf url(#i-wg) (oben --wo, unten --wos). Gezeichnet für Sonne RECHTS: rechts vom Dom
// waagerecht spiegeln.
// Farben: --wo Licht, --wos Schattenseite, --wow warmer Saum zur Sonne (bei bedecktem Himmel, Regen und Schnee auf --wo setzen).
//
// VOGEL = Inneres für <svg viewBox="0 0 32 13">: Möwe von vorn, Flügel in <g class="v-l"> und <g class="v-r">. Der Drehpunkt an der Schulter
// steht als transform-origin schon an der Gruppe (linker Flügel 14.9/6.5, rechter 17.1/6.5); auf heißt links rotate(+), rechts rotate(-).
import { spiegle } from "./pinsel.mjs";

const z1 = n => String(Math.round(n * 10) / 10).replace(/^(-?)0\./, "$1."), p = (...n) => n.map(z1).join(" ");

/** Obere Hüllkurve ungleich großer Kreise [x, y, r] über einer weichen, flachen Unterkante u; an beiden Enden läuft die Wolke aus */
const bauschig = (kreise, u, dx = 0, dy = 0) => {
  const k = kreise.map(([x, y, r]) => [x + dx, y + dy, r]), v = u + dy, L = Math.min(...k.map(([x, , r]) => x - r)), R = Math.max(...k.map(([x, , r]) => x + r)), hoch = ([x, y, r], a) => Math.abs(a - x) < r ? y - Math.sqrt(r * r - (a - x) ** 2) : 99;
  // Nachbarn müssen ineinandergreifen: der tiefere steigt so weit, dass die Flanke des höheren in ihm endet
  const greif = (tief, [x, y, r], seite) => { const t = hoch(tief, x + seite * r); if (t < 99 && t > y - .1) tief[1] -= t - y + .1; };
  const g = k.reduce((a, c, i) => c[1] < k[a][1] ? i : a, 0); for (let i = g + 1; i < k.length; i++) greif(k[i], k[i - 1], 1); for (let i = g - 1; i >= 0; i--) greif(k[i], k[i + 1], -1);
  let wer = null, d = ""; const ende = (x, c) => `A${p(c[2], c[2])} 0 0 1 ${p(x, Math.min(c[1], hoch(c, x)))}`;
  for (let x = L + .02; x < R; x += .05) { const neu = k.reduce((a, c) => hoch(c, x) < hoch(a, x) ? c : a); if (neu !== wer) { if (wer) d += ende(x, wer); else d = `M${p(L, neu[1])}`; wer = neu; } }
  const [xl, yl] = [L, k.find(([x, , r]) => x - r === L)[1]], rc = k.find(([x, , r]) => x + r === R), b = R - L;
  return d + `A${p(rc[2], rc[2])} 0 0 1 ${p(R, rc[1])}C${p(R + .2, v - .7, R - b * .05, v, R - b * .14, v - .1)}Q${p((L + R) / 2, v + .7, L + b * .16, v)}C${p(L + b * .05, v, xl - .3, v - .6, xl, yl)}Z`; };
/** Wolke: Umriss mit warmem Saum zur Sonne, schattige Masse davor, darin helle Köpfe, unten zwei dünne Schleier */
const wolke = (u, umriss, schatten, koepfe, schleier) => `<path style="fill:var(--wow,#ffe7cf)" d="${bauschig(umriss, u)}"/><path fill="url(#i-wg)" d="${bauschig(umriss, u, -.5, .22)}"/>`
  + `<path style="fill:var(--wos,#ece5e1)" fill-opacity=".62" d="${bauschig(schatten, u - .1)}"/>` + koepfe.map(k => `<path fill="url(#i-wg)" fill-opacity=".72" d="${bauschig(k, u - .2)}"/>`).join("")
  + `<path style="fill:var(--wos,#ece5e1)" fill-opacity=".8" d="${schleier.map(([a, e, y, h]) => `M${p(a, y)}Q${p((a + e) / 2, y - h, e, y)}Q${p((a + e) / 2 + 2, y + h, a, y)}Z`).join("")}"/>`;

export const WOLKEN = [
  // große Haufenwolke mit hohem Kopf
  [58, wolke(22, [[6.2, 19.2, 2.9], [10.8, 16.6, 3.9], [16.2, 13.4, 4.1], [21.6, 9.4, 5], [27.6, 7.6, 5.4], [33.4, 10.8, 4.6], [39.4, 13.2, 4.9], [45.4, 16.4, 4.2], [50.6, 19, 3]],
    [[9, 20, 2], [13.2, 18, 3.2], [18.6, 15.4, 3.9], [24.4, 14, 3.6], [29, 16.6, 3.1], [34.4, 17.4, 3.5], [40, 19.6, 2.3]], [[[9.6, 20.4, 1.7], [13, 19.2, 2.5], [16.8, 20, 2.2], [20.2, 20.9, 1.4]], [[27, 19.6, 2.4], [31.8, 17.8, 3.5], [37, 18.6, 3], [41.6, 19.8, 2.3], [45.2, 20.8, 1.5]]], [[3, 17, 22.9, .5], [36, 55, 22.6, .6]])],
  // lange flache Bank
  [60, wolke(21, [[6, 18.6, 2.5], [11, 16.4, 3.8], [17, 13.9, 4.2], [22.6, 14.2, 3.6], [28.4, 11.4, 4.7], [34.6, 9.6, 5], [40.4, 12.6, 4.1], [45.8, 15.4, 3.6], [50.6, 16.8, 3], [55, 18.8, 2.2]],
    [[11, 19.2, 2], [15.2, 17.6, 2.9], [20.4, 18, 2.4], [26.4, 15.8, 3.7], [32, 15, 3.4], [37, 17, 2.8], [42, 18.4, 2.2], [46, 19.6, 1.4]], [[[13.6, 19.6, 1.5], [17.4, 18.4, 2.5], [21.4, 19.2, 2.1], [24.6, 20, 1.3]], [[32.8, 18.6, 2.3], [37.6, 17.2, 3], [42.2, 18, 2.5], [46.4, 19.2, 1.8], [49.2, 20, 1.1]]], [[1.5, 20, 21.7, .5], [34, 58, 21.5, .5]])],
  // kleiner runder Bausch
  [36, wolke(21.5, [[5.4, 18.9, 2.5], [9.8, 16.2, 3.4], [14.6, 12.2, 4], [20.2, 10.6, 4.5], [25.2, 14, 3.9], [29, 17.2, 3.7]], [[8.8, 19.6, 1.8], [12.6, 17.6, 2.9], [17, 15.8, 3.1], [21.2, 18, 2.5], [24.6, 19.9, 1.5]], [[[14.4, 19.6, 1.9], [18.6, 18, 3], [23, 18.8, 2.4], [26.2, 20.2, 1.5]]], [[2, 13, 22.2, .4], [21, 34.5, 22, .5]])],
  // Turm und langer Ausläufer
  [52, wolke(22, [[5, 19.8, 2], [9.4, 18.2, 2.9], [14.4, 16.2, 3.5], [20, 14.6, 3.6], [25.4, 11, 4.4], [30.8, 7.4, 5], [36.4, 9.8, 4.3], [40.6, 14, 4], [44.6, 17.4, 3.9]], [[13, 20, 1.9], [17.4, 18.4, 2.8], [22.6, 17, 3.2], [27.8, 14, 3.7], [32.4, 15.4, 3.1], [36.2, 18.2, 2.7], [40, 20.2, 1.5]], [[[12, 20.8, 1.3], [15, 20, 1.9], [18.2, 20.9, 1.3]], [[26, 19.8, 2.2], [30.6, 17.8, 3.4], [35.6, 18.6, 2.9], [39.8, 20.2, 1.9]]], [[1.5, 15, 22.7, .4], [30, 50, 22.5, .5]])],
  // schmale Schönwetterwolke
  [44, wolke(20.5, [[5.6, 18, 2.2], [10.2, 16, 3.1], [15.6, 14.4, 3.5], [21.4, 11.6, 4.3], [27, 12.8, 3.8], [32.2, 15.4, 3.4], [37.4, 17.6, 2.5]], [[11, 18.8, 1.7], [15, 17.4, 2.6], [20, 16.2, 3], [24.8, 17.2, 2.5], [29, 18.8, 1.7]], [[[18.6, 18.6, 1.8], [22.6, 17.2, 2.8], [27, 17.8, 2.4], [31, 18.9, 1.7]]], [[2, 16, 21.2, .4], [24, 42, 21, .5]])],
];

const M = 16, beide = (farbe, d) => [d, spiegle(d, M).replace(/\d+\.\d{3,}/g, n => String(+(+n).toFixed(2)))].map(q => `<path fill="${farbe}" d="${q}"/>`);
const schicht = [
  beide("#8d909f", "M15.6 5.4C13.6 4.9 12 2.5 9.3 1.9C6.2 1.3 3 3 .7 6.2C3.1 4.7 5.9 4 8.3 4.3C10.7 4.7 12.4 7 15.6 8Z"),       // Flügel von unten
  beide("#c6c8d0", "M15.6 6.6C13.2 6 11.4 3.7 8.9 3.2C7.5 2.95 6.1 3.1 4.8 3.6L4.6 4.65C5.9 4.25 7.2 4.15 8.3 4.3C10.7 4.7 12.4 7 15.6 8Z"), // helle Armschwingen
  beide("#565560", "M4.9 2.95C3.3 3.6 1.9 4.6 .7 6.2C1.9 5.45 3.2 4.95 4.5 4.65Z"),                                                     // dunkle Spitzen
];
const koerper = `<path fill="#a6a8b3" d="M14.3 7.1C14.3 6.4 14.65 6 14.65 5.4C14.65 4.5 15.2 3.95 16 3.95C16.8 3.95 17.35 4.5 17.35 5.4C17.35 6 17.7 6.4 17.7 7.1C17.7 8.7 17 10 16 10C15 10 14.3 8.7 14.3 7.1Z"/><path fill="#efecea" d="M14.95 5.5C14.95 4.75 15.4 4.3 16 4.3C16.6 4.3 17.05 4.75 17.05 5.5C17.05 6 17.3 6.4 17.3 7C17.3 8.1 16.8 8.9 16 8.9C15.2 8.9 14.7 8.1 14.7 7C14.7 6.4 14.95 6 14.95 5.5Z"/><path fill="#565560" d="M15.36 5.15h.24v.3h-.24ZM16.4 5.15h.24v.3h-.24Z"/><path fill="#dca860" d="M15.74 5.55H16.26L16 6.45Z"/>`;
export const VOGEL = `<g class="v-l" style="transform-origin:14.9px 6.5px">${schicht.map(s => s[0]).join("")}</g><g class="v-r" style="transform-origin:17.1px 6.5px">${schicht.map(s => s[1]).join("")}</g>${koerper}`;
