// Gemeinsame Bausteine der Fundstücke, aufbauend auf hilfen.mjs: Gangarten, Tiere, Räder und Boote, Wasser- und Himmelsbewegungen.
// (Grundformen, Figur, Plätze und gemeinsames CSS stehen in hilfen.mjs.)
import { f, am, dreh, himmel, figur, vogel, rad, TINTE, HAUT, kreis, L, F, E, schatten } from "./hilfen.mjs";

// ---- Gangarten, Tiere, Räder ----
// geht: Schrittfolge richtet sich nach dem Tempo der Strecke (siehe hilfen.mjs); takt nur angeben, wenn sie fest sein soll
export const geht = (x, o = {}, g = 1.3, takt, mehr = "") => am(x, 0, g, figur({ ...o, gehen: true }), "fu-geht", `--fg:${g}` + (takt ? `;--takt:${takt}s` : "") + (mehr ? ";" + mehr : ""));
export const steht = (x, o = {}, g = 1.3, kl = "", stil = "") => am(x, 0, g, figur(o), kl, stil);
// Steht da und verlagert kaum merklich das Gewicht (damit Zuschauer nicht wie eingefroren wirken)
export const ruhig = (x, o = {}, g = 1.3, d = 3.1, v = 0) => am(x, 0, g, dreh("fu-pendel", 0, 0, figur(o), `--w:.9deg;--d:${d}s;--v:${v}s`));
// Rad eines Wagens, der steht
export const standrad = (x, y, r, o) => rad(x, y, r, o).replace(/ class="fu-dreh"/, "");
export const pendel = (x, y, innen, w, d, v = 0, kl = "fu-pendel") => dreh(kl, x, y, innen, `--w:${w}deg;--d:${d}s;--v:${v}s`);
// ---- Tiere (Füße bei 0/0, Blick nach rechts) ----
export const hund = ({ farbe = "#b98a5a", dunkel = "#8a6238", gehen = true, takt = .26, halsband = "", maul = "" } = {}) => {
  const bein = (x, kl) => dreh(kl, x, -1.15, L(`M${x} -1.15V-.08`, farbe, .34));
  return `<g class="${gehen ? "fu-geht" : ""}" style="--takt:${takt}s">` + schatten(1.9) + pendel(-1.45, -1.75, L("M-1.45 -1.75Q-2.25 -2.2 -2.05 -3.05", farbe, .32), 16, .2)
    + bein(-1.05, "fu-b2") + bein(.95, "fu-b1") + `<path fill="#000" opacity=".14" d="M-1.25 -1.1h.4v.9h-.4ZM.75 -1.1h.4v.9h-.4Z"/>` + E(0, -1.55, 1.6, .68, farbe) + E(.1, -1.22, 1.1, .3, "#fff", `opacity=".16"`) + bein(-.7, "fu-b1") + bein(1.25, "fu-b2")
    + F("M1.05 -1.7Q1.3 -2.2 1.5 -2.4L2 -1.9Q1.7 -1.3 1.3 -1.2Z", farbe) + (halsband ? L("M1.2 -2.02L1.72 -1.52", halsband, .2) : "")
    + `<circle cx="1.75" cy="-2.2" r=".62" fill="${farbe}"/>` + E(2.3, -2.02, .46, .3, farbe) + `<circle cx="2.7" cy="-2.1" r=".13" fill="${TINTE}"/><circle cx="1.95" cy="-2.36" r=".08" fill="${TINTE}"/>` + maul
    + F("M1.35 -2.72Q1.08 -2.2 1.3 -1.7Q1.78 -2 1.82 -2.72Z", dunkel) + `</g>`;
};
export const ente = ({ farbe = "#8a6a48", bauch = "#c9b08a", kopf = farbe, v = 0 } = {}) => `<g class="fu-pendel" style="transform-box:fill-box;transform-origin:50% 100%;--w:7deg;--d:.26s;--v:${v}s">`
  + L("M-.15 0v-.36M.25 0v-.36", "#e8862c", .14) + E(0, -.76, .95, .55, farbe) + F("M-.8 -.95L-1.5 -1.25L-.85 -.45Z", farbe) + E(-.05, -.7, .56, .3, bauch) + F("M.42 -1.02Q-.2 -1.16 -.78 -.78Q-.2 -.6 .4 -.78Z", "#000", `opacity=".14"`)
  + `<circle cx=".8" cy="-1.32" r=".4" fill="${kopf}"/>` + F("M1.12 -1.4L1.66 -1.26L1.12 -1.14Z", "#e8a23c") + `<circle cx=".92" cy="-1.38" r=".06" fill="${TINTE}"/></g>`;
export const katze = ({ farbe = "#262321", auge = "#f4c542" } = {}) => {
  const bein = (x, kl) => dreh(kl, x, -1, L(`M${x} -1V-.06`, farbe, .26));
  return `<g class="fu-geht" style="--takt:.3s">` + schatten(1.5) + pendel(-1.3, -1.35, L("M-1.3 -1.35Q-2.1 -1.6 -1.9 -2.9Q-1.8 -3.3 -1.5 -3.2", farbe, .26), 8, 1.1)
    + bein(-.95, "fu-b2") + bein(.75, "fu-b1") + E(0, -1.3, 1.4, .52, farbe) + F("M.9 -1.5Q1.2 -1.9 1.4 -2L1.9 -1.6Q1.5 -1 1.1 -.95Z", farbe) + bein(-.65, "fu-b1") + bein(1.05, "fu-b2")
    + `<circle cx="1.5" cy="-1.85" r=".52" fill="${farbe}"/>` + E(1.92, -1.7, .2, .14, farbe) + F("M1.08 -2.2L1.2 -2.75L1.5 -2.3ZM1.55 -2.3L1.85 -2.75L1.95 -2.15Z", farbe) + `<circle cx="1.7" cy="-1.9" r=".09" fill="${auge}"/></g>`;
};
export const taube = (s, v, w = 28) => `<g class="fu-pick" style="--v:${v}s;--w:${w * s}deg;transform-origin:${s > 0 ? 35 : 65}% 100%">${vogel({ s, farbe: "#8f98a3", bauch: "#b9c0c8", schnabel: "#d9a23c" })}<path fill="#6f8f8a" opacity=".8" d="M${f(s * .3)} -.78a.3 .2 0 0 0 ${f(s * .34)} 0Z"/></g>`;
export const moewe = s => vogel({ s, farbe: "#f6f6f4", bauch: "#fff", schnabel: "#f0b83a" }) + F(`M${f(-s * .5)} -.86Q${f(-s * .1)} -1.02 ${f(s * .22)} -.6Q${f(-s * .3)} -.42 ${f(-s * 1.1)} -.42Z`, "#a9b3bc");
// ---- Fahrzeuge ----
// Fahrrad mit Tretwerk: Die Füße laufen auf den Pedalen im Kreis, Ober- und Unterschenkel folgen der Kurbel
// (Winkel vorab berechnet). --tp = Sekunden je Kurbelumdrehung.
const LAGER = [.05, -1.05], KURBEL = .36, SITZ = [-.42, -2.5], BEIN = .98;
const neigung = (dx, dy) => Math.atan2(-dx, dy) * 180 / Math.PI;
// Tretwerk für beliebige Maße: kz = Kennzeichen für die Klassennamen, lager = Tretlager, sitz = Hüfte, kurbel = Kurbellänge,
// bein = Länge von Ober- bzw. Unterschenkel. Liefert das CSS und eine Funktion, die ein Bein zeichnet.
export const tretwerk = (kz, lager, sitz, kurbel = .36, bein = .98) => { let o = "", u = ""; const N = 16;
  for (let i = 0; i <= N; i++) { const w = i / N * 2 * Math.PI, px = lager[0] + kurbel * Math.cos(w), py = lager[1] + kurbel * Math.sin(w) - .12;
    const dx = px - sitz[0], dy = py - sitz[1], d = Math.hypot(dx, dy), h = Math.sqrt(Math.max(0, bein * bein - d * d / 4)), kx = sitz[0] + dx / 2 + dy / d * h, ky = sitz[1] + dy / 2 - dx / d * h;
    const a = neigung(kx - sitz[0], ky - sitz[1]), b = neigung(px - kx, py - ky) - a; o += `${f(i / N * 100)}%{rotate:${f(a)}deg}`; u += `${f(i / N * 100)}%{rotate:${f(b)}deg}`; }
  const css = `.fu-${kz}-o{animation:fu-${kz}-o var(--tp,1.1s) linear infinite}.fu-${kz}-u{animation:fu-${kz}-u var(--tp,1.1s) linear infinite}.fu-${kz}-2,.fu-${kz}-2 .fu-${kz}-u{animation-delay:calc(var(--tp,1.1s) / -2)}
.fu-kurbel{animation:fu-dreh var(--tp,1.1s) linear infinite}@keyframes fu-${kz}-o{${o}}@keyframes fu-${kz}-u{${u}}`;
  const zeichne = (hose, hinten) => { const dunkel = d => hinten ? L(d, "#000", .48, `opacity=".18"`) : "", ob = `M${sitz[0]} ${sitz[1]}v${bein}`, un = `M${sitz[0]} ${f(sitz[1] + bein)}v${f(bein - .1)}`;
    return dreh(`fu-${kz}-o` + (hinten ? ` fu-${kz}-2` : ""), sitz[0], sitz[1], L(ob, hose, .48) + dunkel(ob)
      + dreh(`fu-${kz}-u`, sitz[0], sitz[1] + bein, L(un, hose, .42) + dunkel(un) + E(sitz[0] + .14, sitz[1] + 2 * bein - .06, .36, .15, TINTE))); };
  return { css, bein: zeichne }; };
const RADWERK = tretwerk("tr", LAGER, SITZ, KURBEL, BEIN);
export const TRET = RADWERK.css;
const tretbein = RADWERK.bein;
// Kettenblatt und Kurbel mit Pedalen (dreht sich im Takt der Beine)
export const kurbelwerk = `<circle cx="${LAGER[0]}" cy="${LAGER[1]}" r=".22" fill="none" stroke="#5f564c" stroke-width=".1"/>`
  + dreh("fu-kurbel", LAGER[0], LAGER[1], L(`M${f(LAGER[0] - KURBEL)} ${LAGER[1]}h${KURBEL * 2}`, "#5f564c", .12) + L(`M${f(LAGER[0] - KURBEL - .16)} ${LAGER[1]}h.32M${f(LAGER[0] + KURBEL - .16)} ${LAGER[1]}h.32`, TINTE, .16));
export const fahrrad = (rahmen = "#c8102e", { d = .8 } = {}) => rad(-1.45, -1, .95, { d }) + rad(1.45, -1, .95, { d }) + `<circle cx="-1.45" cy="-1" r=".13" fill="${TINTE}"/><circle cx="1.45" cy="-1" r=".13" fill="${TINTE}"/>`
  + L("M.05 -1.05L-1.45 -1", "#5f564c", .09) + L("M-1.45 -1L-.45 -2.25H.9L1.45 -1M-.45 -2.25L.05 -1.05L.9 -2.25M.9 -2.25L1.12 -2.95", rahmen, .2)
  + L("M-.52 -2.25L-.4 -2.47", "#5f564c", .12) + L("M-.78 -2.5h.7", TINTE, .26) + L("M.86 -2.99h.62", TINTE, .22) + F(kreis(1.56, -2.72, .11), "#f4c542") + F(kreis(-.98, -2.2, .1), "#d6243a")
  + kurbelwerk;
// Wer fährt: hinteres Bein → (Rad) → Rumpf, vorderes Bein, Arme, Kopf mit Helm
export const radler = ({ rahmen = "#c8102e", mantel = "#3f7a52", hose = "#4b5261", haut = HAUT[0], haar = "#4a3a2e", helm = "#f4c542", dazu = "", d, fahrzeug } = {}) =>
  tretbein(hose, true) + L("M.4 -3.74L.66 -3.14L1.24 -2.98", mantel, .42) + L("M.4 -3.74L.66 -3.14L1.24 -2.98", "#000", .42, `opacity=".16"`) + (fahrzeug || fahrrad(rahmen, { d }))
  + L("M-.4 -2.62L.52 -3.9", mantel, 1.02) + L("M-.72 -2.84L.2 -4.1", "#000", .3, `opacity=".1"`) + dazu + tretbein(hose, false)
  + L("M.52 -3.8L.82 -3.2L1.34 -2.99", mantel, .42) + `<circle cx="1.36" cy="-2.99" r=".2" fill="${haut}"/>`
  + `<circle cx=".68" cy="-4.56" r=".66" fill="${haar}"/><circle cx=".82" cy="-4.5" r=".62" fill="${haut}"/><circle cx="1.38" cy="-4.36" r=".12" fill="${haut}"/><circle cx="1.14" cy="-4.5" r=".08" fill="${TINTE}"/>`
  + F("M.14 -4.58a.68 .74 0 0 1 1.36 0Z", helm) + L("M.44 -5.02Q.82 -5.24 1.2 -5.02", "#fff", .1, `opacity=".5"`) + L("M.14 -4.58h1.46", helm, .14);
export const raedchen = (x, r = .5, d = .7) => rad(x, -r, r, { d, speichen: 4 });

// ---- Himmel und Wasser ----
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
// innen: Wasserlinie bei y = 0. tiefe = wie weit vom Ufer (größer = näher am Betrachter).
export const aufWasser = (innen, tiefe = 9, g = 1) => am(0, tiefe, g, innen);
// Was schwimmt, liegt auf einem weichen Schatten; darunter zwei helle Streifen, die leise atmen
export const spiegel = (b, y = .9) => `<ellipse cx="0" cy=".1" rx="${f(b * .94)}" ry=".36" fill="#1f4666" opacity=".14"/>`
  + `<path class="fu-glitz" fill="none" stroke="#fff" stroke-width=".4" stroke-linecap="round" d="M${-b} ${y}h${2 * b}"/>`
  + `<path class="fu-glitz" style="--v:-1.7s" fill="none" stroke="#fff" stroke-width=".4" stroke-linecap="round" d="M${f(-b * .55)} ${f(y + .8)}h${f(b * 1.1)}"/>`;
// Schaukeln um die Wasserlinie (fester Drehpunkt, damit nichts zittert, wenn sich innen etwas bewegt)
export const schaukel = (innen, d = 3.2, v = 0, w = 1.6, h = .2) => `<g class="fu-wipp" style="--d:${f(d * .55)}s;--v:${v}s;--h:${h}px">` + dreh("fu-pendel", 0, 0, innen, `--w:${w}deg;--d:${d}s;--v:${v}s`) + `</g>`;
export const treib = (innen, weit = 5, d = 30) => `<g class="fu-treib" style="--x:${weit}px;--d:${d}s">${innen}</g>`;
// Nur der Teil über der Wasserlinie ist sichtbar (für alles, was auf- und abtaucht)
export const ueberWasser = (id, innen) => `<clipPath id="fu-cp-${id}"><rect x="-30" y="-40" width="60" height="40"/></clipPath><g clip-path="url(#fu-cp-${id})">${innen}</g>`;
export const ring = (x, rx = 1.6, stil = "", kl = "fu-ring") => `<ellipse class="${kl}"${stil ? ` style="${stil}"` : ""} cx="${x}" cy="0" rx="${rx}" ry="${f(rx * .26)}" fill="none" stroke="#fff" stroke-width=".14"/>`;
// Kielwasser: helle Streifen, die hinter dem Heck weglaufen
export const kiel = (x, lang = 5, y = .3, n = 3) => Array.from({ length: n }, (_, i) => `<path class="fu-kiel" style="--v:${f(-i * 1.4 / n)}s;--x:${f(-lang)}px" fill="none" stroke="#fff" stroke-width=".24" stroke-linecap="round" d="M${f(x)} ${f(y + i * .32)}h${f(-1.5 - i * .5)}"/>`).join("");
export const tropfen = (n, stil, cx, cy, r = .18) => Array.from({ length: n }, (_, i) => `<circle class="fu-auf" style="${stil(i)}" cx="${cx}" cy="${cy}" r="${r}" fill="#fff"/>`).join("");
// Sprung im Bogen von x0 nach x1 (nach rechts): gleichmäßig voran, hinauf und hinunter wie geworfen; die Nase folgt der Bahn.
// hoch = Scheitel über dem Wasser, tief = Start und Ende unter der Wasserlinie, a…b = Anteil des Durchgangs in %, ruhe = Tiefe dazwischen.
export const bogen = (x0, x1, hoch, tief, a, b, ruhe = tief + 1.8) => { const w = x1 - x0, k4 = 4 * (hoch + tief), grad = (dy, dx) => f(Math.atan2(dy, dx) * 180 / Math.PI);
  let k = `0%,${a}%{translate:${f(x0)}px ${f(ruhe)}px;rotate:${grad(-k4, w)}deg}`;
  for (let i = 0; i <= 8; i++) { const u = i / 8; k += `${f(a + 1 + (b - a - 2) * u)}%{translate:${f(x0 + w * u)}px ${f(tief - k4 * u * (1 - u))}px;rotate:${grad(-k4 * (1 - 2 * u), w)}deg}`; }
  return k + `${b}%,100%{translate:${f(x1)}px ${f(ruhe)}px;rotate:${grad(k4, w)}deg}`; };
