// Gemeinsame Bausteine der Fundstücke, aufbauend auf hilfen.mjs: Gangarten, Tiere, Räder und Boote, Wasser- und Himmelsbewegungen.
// (Grundformen, Figur, Plätze und gemeinsames CSS stehen in hilfen.mjs.)
import { f, am, dreh, himmel, figur, vogel, rad, TINTE, HAUT, kreis, L, F, E, schatten } from "./hilfen.mjs";

// ---- Gangarten, Tiere, Räder ----
// geht: Schrittfolge richtet sich nach dem Tempo der Strecke (siehe hilfen.mjs); takt nur angeben, wenn sie fest sein soll
export const geht = (x, o = {}, g = 1.3, takt, mehr = "") => am(x, 0, g, figur({ ...o, gehen: true }), "fu-geht", `--fg:${g}` + (takt ? `;--takt:${takt}s` : "") + (mehr ? ";" + mehr : ""));
export const steht = (x, o = {}, g = 1.3, kl = "", stil = "") => am(x, 0, g, figur(o), kl, stil);
// Steht da und verlagert kaum merklich das Gewicht (damit Zuschauer nicht wie eingefroren wirken)
export const ruhig = (x, o = {}, g = 1.3, d = 3.1, v = 0) => am(x, 0, g, dreh("fu-pendel", 0, 0, figur(o), `--w:.9deg;--d:${d}s;--v:${v}s`));
export const pendel = (x, y, innen, w, d, v = 0, kl = "fu-pendel") => dreh(kl, x, y, innen, `--w:${w}deg;--d:${d}s;--v:${v}s`);
// ---- Tiere (Füße bei 0/0, Blick nach rechts) ----
export { hund, katze, fuchs, hase, igel, eichhoernchen, biber, ente, taube, moewe, kraehe, schwan, gans, kranich, storch, fisch } from "./tiere.mjs";
// ---- Räder, Fahrer, Wagen, Boote ----
export { fahrrad, fahrradhelm, radler, tretwerk, TRET, kurbelwerk, raedchen, standrad, kinderwagen, kleinwagen, lieferwagen, bootsrumpf, ruder, paddel, segel, rettungsring } from "./fahrzeuge.mjs";

// ---- Himmel und Wasser ----
export const wipp = (innen, d = 2, h = -.3, v = 0) => `<g class="fu-wipp" style="--d:${d}s;--h:${h}px;--v:${v}s">${innen}</g>`;
// Flügel, der um seine Unterkante schlägt (takt = Sekunden für einen halben Schlag)
export const fluegel = (d, farbe, takt = .3, v = 0, mehr = "") => `<g class="fu-schlag" style="--d:${takt}s;--v:${f(v)}s"><path fill="${farbe}" d="${d}"/>${mehr}</g>`;
export const propeller = (x, y, r = 1.6) => E(x, y, r * .2, r, "#8f9aa3", `opacity=".3"`)
  + `<path class="fu-flimmer" fill="${TINTE}" opacity=".75" d="M${f(x)} ${f(y - r)}Q${f(x + r * .2)} ${f(y - r * .6)} ${f(x + r * .05)} ${f(y)}Q${f(x + r * .1)} ${f(y + r * .7)} ${f(x)} ${f(y + r)}Q${f(x - r * .2)} ${f(y + r * .6)} ${f(x - r * .05)} ${f(y)}Q${f(x - r * .1)} ${f(y - r * .7)} ${f(x)} ${f(y - r)}Z"/>`;
// frei schwebend mit eigener Bewegung des ganzen Bildes (Klasse aus dem css-Feld; nie fu-<Name des Fundstücks> nehmen)
export const schweb = (l, t, g, vb, innen, kl, mehr = {}) => himmel(l, t, g, vb, innen, mehr).replace(/<svg /, `<div class="${kl} fu-weg"><svg `).replace(/<\/svg><\/div>$/, "</svg></div></div>");
// Flugbahn als Keyframes: p(a) liefert [x, y] für a = 0 … 2π, die Nase (zeigt nach rechts) folgt der Bahn
export const bahn = (name, p, n = 16) => { let k = "", w0 = null, w = 0;
  for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI, [x, y] = p(a), [x2, y2] = p(a + .02), r = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
    if (w0 === null) w = r; else { let d = r - w0; while (d > 180) d -= 360; while (d < -180) d += 360; w += d; } w0 = r;
    k += `${f(i / n * 100)}%{transform:translate(${f(x)}px,${f(y)}px) rotate(${Math.round(w)}deg)}`; }
  return `@keyframes ${name}{${k}}`; };
// Kleines Schleppflugzeug, ein Hochdecker leicht von unten gesehen (Nase rechts, das Seil hängt bei x = 76,9 … 78, y = 8,4); auch der Werbeflieger mit dem Tagesspruch nutzt es
export const FLUGZEUG = L("M76.9 8.4H78.2", "#5f564c", .2)
  // fernes Rad, Rumpf: weiß oben, rot unten, Schatten am Bauch
  + L("M90 9.8L89.7 11.6", "#857d76", .26) + F(kreis(89.6, 11.9, .74), "#6b655f")
  + F("M77.8 7.9L83.6 6.7Q85 5.1 86.4 5H90.1L92 6.8L94.4 7.1Q95.7 7.4 95.7 8.4Q95.6 9.6 94.3 9.9L90.4 10.4Q84 10.2 78 8.9Q77.4 8.4 77.8 7.9Z", "#fdfcf9")
  + F("M77.6 8.3Q86 8.2 91.2 7.6L94.4 7.1Q95.7 7.4 95.7 8.4Q95.6 9.6 94.3 9.9L90.4 10.4Q84 10.2 78 8.9Q77.6 8.6 77.6 8.3Z", "#d6243a")
  + F("M78 8.9Q85 9.5 90.6 9.5Q94 9.3 95.6 8.9Q95.3 9.7 94.3 9.9L90.4 10.4Q84 10.2 78 8.9Z", "#a81b30") + F("M77.8 7.95L83.6 6.75L84.1 7.1L77.7 8.3Z", "#dfe3e5")
  // Seitenleitwerk mit halber Sonne, Höhenleitwerk
  + F("M77.3 8.5C76.2 6.6 75.9 4.5 76.9 4C78.6 3.5 79.4 6 81.3 7.3L80.6 8.1Z", "#d6243a") + F("M77.3 8.5C76.2 6.6 75.9 4.5 76.9 4Q77.3 3.9 77.7 4.1C77.2 5.4 77.6 7 78.3 8.4Z", "#b01f33") + F("M77.9 6.9A.72 .72 0 0 1 79.3 6.9Z", "#fdfcf9")
  + F("M76.3 8.3Q76.3 7.8 77 7.7L81 7.9Q81.4 8.2 80.8 8.4L77 8.6Q76.4 8.6 76.3 8.3Z", "#e9ebec") + F("M76.3 8.3L81.1 8.2Q81.2 8.3 80.8 8.4L77 8.6Q76.4 8.6 76.3 8.3Z", "#b9c2c9")
  // Scheiben, Pilot mit Kopfhörer
  + F("M84.5 6.8Q85.5 5.6 86.5 5.5V7.1L84.6 7.2ZM86.9 5.5H89.3V7L86.9 7.1ZM89.7 5.5H90L91.4 6.8L89.7 6.95Z", "#8fb4c9") + F(kreis(88.3, 6.4, .5), HAUT[1]) + F("M87.5 7.07Q87.8 6.8 88.4 6.85L88.9 7.02Z", "#4b5261") + F("M87.8 6.5Q87.6 5.8 88.3 5.8Q88.8 5.8 88.8 6.1L88.2 6.2L88.1 6.6Z", "#4a3a2e") + F(kreis(88.2, 6.4, .17), "#f4c542")
  + F("M87.1 5.5H87.7L87 6.4ZM89.9 5.5L90.2 5.68L90 6.9H89.7V5.8Z", "#dcebf1")
  // Tragfläche von unten, Verstrebung
  + F("M86 5.1L83.9 1.9Q83.9 1.3 84.7 1.2L88.2 1Q88.9 1 89.2 1.5L91 5Q88.6 5.4 86 5.1Z", "#eceded") + F("M86 5.1L83.9 1.9Q83.9 1.3 84.7 1.2L85.4 1.16L87.6 5.2Z", "#cfd5d9") + F("M84.4 2.66L83.9 1.9Q83.9 1.3 84.7 1.2L88.2 1Q88.9 1 89.2 1.5L89.7 2.47Z", "#d6243a") + F("M88.6 1.02Q89 1.05 89.2 1.5L91 5L90.3 5.13Z", "#fdfcf9")
  + L("M88.2 9.5L86.3 3.5M88.5 9.5L88.9 3.3", "#7d8790", .2)
  // nahes Fahrwerk, Spornrad, Auspuff, Nase
  + F("M89.9 9.9L91.5 9.8L91.1 11.9H90.7Z", "#8b9299") + F(kreis(90.9, 12.1, .95), TINTE) + F(kreis(90.9, 12.1, .38), "#cfc8be") + F("M78.6 8.9H79.4L79.15 9.3H78.85Z", "#8b9299") + F(kreis(79, 9.45, .34), TINTE) + F("M92.6 8H93.6V8.24H92.6ZM92.6 8.5H93.6V8.74H92.6Z", "#8f1628")
  + F("M95.5 7.7Q96.7 7.9 96.8 8.3Q96.7 8.7 95.5 8.9Z", "#a81b30") + propeller(96.2, 8.3, 2.5);
// innen: Wasserlinie bei y = 0. tiefe = wie weit vom Ufer (größer = näher am Betrachter).
export const aufWasser = (innen, tiefe = 9, g = 1) => am(0, tiefe, g, innen);
// Spitz auslaufende Welle von x1 bis x2 um die Höhe y, h = größte Dicke (als Pfad, mehrere passen in ein d)
export const welle = (x1, x2, y, h = .34) => { const w = x2 - x1; return `M${f(x1)} ${f(y)}C${f(x1 + w * .3)} ${f(y - h)} ${f(x1 + w * .62)} ${f(y - h * .35)} ${f(x2)} ${f(y)}C${f(x1 + w * .7)} ${f(y + h * .75)} ${f(x1 + w * .34)} ${f(y + h * .45)} ${f(x1)} ${f(y)}Z`; };
// Was schwimmt, spiegelt sich dunkel mit unruhigem Rand; darunter helle Wellen, die leise atmen
export const spiegel = (b, y = .9) => `<path fill="#1f4666" opacity=".15" d="M${f(-b * .98)} -.04Q0 -.34 ${f(b * .98)} -.04C${f(b * .8)} .3 ${f(b * .5)} .22 ${f(b * .3)} .44C${f(b * .1)} .28 ${f(-b * .2)} .62 ${f(-b * .45)} .36C${f(-b * .65)} .46 ${f(-b * .85)} .2 ${f(-b * .98)} -.04Z${welle(-b * .62, b * .2, y + .42, .22)}${welle(b * .02, b * .5, y + 1.05, .16)}"/>`
  + `<path class="fu-glitz" fill="#fff" d="${welle(-b, b * .24, y, .36)}${welle(b * .34, b * .96, y - .1, .24)}"/>`
  + `<path class="fu-glitz" style="--v:-1.7s" fill="#fff" d="${welle(-b * .34, b * .56, y + .74, .3)}"/>`;
// Heller Saum, wo das Wasser vorn an den Rumpf schlägt (über den Rumpf zeichnen, damit er im Wasser liegt)
export const wasserlinie = (x1, x2, y = 0) => { const w = x2 - x1; return `<path fill="#fff" opacity=".85" d="${welle(x1, x1 + w * .58, y, .26)}${welle(x1 + w * .5, x2, y + .05, .22)}"/>`; };
// Schaukeln um die Wasserlinie (fester Drehpunkt, damit nichts zittert, wenn sich innen etwas bewegt)
export const schaukel = (innen, d = 3.2, v = 0, w = 1.6, h = .2) => `<g class="fu-wipp" style="--d:${f(d * .55)}s;--v:${v}s;--h:${h}px">` + dreh("fu-pendel", 0, 0, innen, `--w:${w}deg;--d:${d}s;--v:${v}s`) + `</g>`;
export const treib = (innen, weit = 5, d = 30) => `<g class="fu-treib" style="--x:${weit}px;--d:${d}s">${innen}</g>`;
// Nur der Teil über der Wasserlinie ist sichtbar (für alles, was auf- und abtaucht)
export const ueberWasser = (id, innen) => `<clipPath id="fu-cp-${id}"><rect x="-30" y="-40" width="60" height="40"/></clipPath><g clip-path="url(#fu-cp-${id})">${innen}</g>`;
export const ring = (x, rx = 1.6, stil = "", kl = "fu-ring") => `<path class="${kl}"${stil ? ` style="${stil}"` : ""} fill="#fff" fill-rule="evenodd" d="${kreis(x, 0, rx + .05, rx * .26 + .05)}${kreis(x, -.03, rx - .05, rx * .26 - .05)}"/>`;
// Kielwasser: spitze Wellen, die hinter dem Heck weglaufen
export const kiel = (x, lang = 5, y = .3, n = 3) => Array.from({ length: n }, (_, i) => { const w = 2 + i * .6, t = y + i * .36; return `<path class="fu-kiel" style="--v:${f(-i * 1.4 / n)}s;--x:${f(-lang)}px" fill="#fff" d="M${f(x)} ${f(t - .1)}Q${f(x - w * .4)} ${f(t - .22)} ${f(x - w)} ${f(t + .08)}Q${f(x - w * .35)} ${f(t + .18)} ${f(x)} ${f(t - .1)}Z"/>`; }).join("");
export const tropfen = (n, stil, cx, cy, r = .18) => Array.from({ length: n }, (_, i) => { const q = r * [1.1, .8, .95][i % 3]; return `<path class="fu-auf" style="${stil(i)}" fill="#fff" d="M${f(cx)} ${f(cy - q * 1.9)}Q${f(cx + q * .2)} ${f(cy - q * 1.1)} ${f(cx + q * .8)} ${f(cy - q * .3)}A${f(q)} ${f(q)} 0 1 1 ${f(cx - q * .8)} ${f(cy - q * .3)}Q${f(cx - q * .2)} ${f(cy - q * 1.1)} ${f(cx)} ${f(cy - q * 1.9)}Z"/>`; }).join("");
// Sprung im Bogen von x0 nach x1 (nach rechts): gleichmäßig voran, hinauf und hinunter wie geworfen; die Nase folgt der Bahn.
// hoch = Scheitel über dem Wasser, tief = Start und Ende unter der Wasserlinie, a…b = Anteil des Durchgangs in %, ruhe = Tiefe dazwischen.
export const bogen = (x0, x1, hoch, tief, a, b, ruhe = tief + 1.8) => { const w = x1 - x0, k4 = 4 * (hoch + tief), grad = (dy, dx) => f(Math.atan2(dy, dx) * 180 / Math.PI);
  let k = `0%,${a}%{transform:translate(${f(x0)}px,${f(ruhe)}px) rotate(${grad(-k4, w)}deg)}`;
  for (let i = 0; i <= 8; i++) { const u = i / 8; k += `${f(a + 1 + (b - a - 2) * u)}%{transform:translate(${f(x0 + w * u)}px,${f(tief - k4 * u * (1 - u))}px) rotate(${grad(-k4 * (1 - 2 * u), w)}deg)}`; }
  return k + `${b}%,100%{transform:translate(${f(x1)}px,${f(ruhe)}px) rotate(${grad(k4, w)}deg)}`; };
