// Räder, Fahrer, Wagen und Boote der Fundstücke (Grundformen und Figur: hilfen.mjs). teile.mjs reicht alles weiter.
// Blick und Fahrt nach rechts. Räder und Wagen stehen auf y = 0, bei Booten ist y = 0 die Wasserlinie. Maße wie figur(): ein Mensch ist 5,4 hoch.
import { f, am, dreh, rad, TINTE, HAUT, L, F, E, kreis, pfad, misch, imSchatten, kopfbild, armbild, beinbild, schuhbild } from "./hilfen.mjs";

const P = (d, farbe, s = 1) => `<path fill="${farbe}" d="${pfad(d, s)}"/>`;
const Z = (d, farbe, w, mehr = "") => `<path fill="none" stroke="${farbe}" stroke-width="${f(w)}"${mehr ? " " + mehr : ""} d="${pfad(d)}"/>`;
const R = (x, y, r, farbe) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${farbe}"/>`;
const hellig = c => { const a = (c.length < 5 ? [...c.slice(1)].map(x => x + x) : c.slice(1).match(/../g)).map(x => parseInt(x, 16)); return (.3 * a[0] + .59 * a[1] + .11 * a[2]) / 255; };
// Stoff und Lack in drei Stufen: g = Grund, s = Schatten, l = Licht (Stoff wie bei figur(): sehr Dunkles wird aufgehellt)
const stoff = c => hellig(c) < .24 ? { g: misch(c, "#efe3d8", .08), s: misch(c, "#efe3d8", .01), l: misch(c, "#efe3d8", .2) } : { g: c, s: imSchatten(c, hellig(c) > .84 ? .11 : .17), l: misch(c, "#fffaf0", .22) };
// Fugen, Türen, Innenseiten: dunkler; sehr helle Farben werden dabei warm grau statt violett
const tief = (c, o) => hellig(c) > .8 ? misch(c, "#857b6f", o * 1.5) : imSchatten(c, o);
const STAHL = "#a9a59d", STAHL_S = "#7d786f", GUMMI = "#4a4540";

// ---- Tretwerk ----
// Die Füße laufen auf den Pedalen im Kreis, Ober- und Unterschenkel folgen der Kurbel, der Fuß hebt hinten die Ferse (Winkel vorab berechnet).
// --tp = Sekunden je Kurbelumdrehung. kz = Kennzeichen für die Klassennamen, lager = Tretlager, sitz = Hüfte, kurbel = Kurbellänge,
// bein = Länge des Oberschenkels (der Unterschenkel samt Schuh ist .12 länger). Liefert das CSS und bein(hose, hinten, { schuh, nackt }).
const FERSE = .28, BALLEN = .27;                            // Knöchel über der Sohle, Ballen vor dem Knöchel
export const tretwerk = (kz, lager, sitz, kurbel = .36, bein = .98) => { const N = 12, wade = bein - .16, g = x => Math.round(x * 10) / 10 + "", o = [], u = [], s = [];
  const neigung = (dx, dy) => Math.atan2(-dx, dy) * 180 / Math.PI;
  for (let i = 0; i <= N; i++) { const w = i / N * 2 * Math.PI, fuss = 11 - 11 * Math.cos(w - .5), q = fuss * Math.PI / 180, c = Math.cos(q), t = Math.sin(q);
    // Knöchel = Pedal minus (Ballen, Sohle), mit dem Fuß gekippt
    const px = lager[0] + kurbel * Math.cos(w) - (BALLEN * c + FERSE * t), py = lager[1] + kurbel * Math.sin(w) - .05 - (BALLEN * t + FERSE * c);
    const dx = px - sitz[0], dy = py - sitz[1], d = Math.min(Math.hypot(dx, dy), bein + wade - .005), l = (bein * bein - wade * wade + d * d) / (2 * d), h = Math.sqrt(Math.max(0, bein * bein - l * l)), ex = dx / Math.hypot(dx, dy), ey = dy / Math.hypot(dx, dy);
    const kx = sitz[0] + ex * l + ey * h, ky = sitz[1] + ey * l - ex * h, a = neigung(kx - sitz[0], ky - sitz[1]), b = neigung(px - kx, py - ky);
    const p = f(i / N * 100) + "%{transform:rotate("; o.push(p + g(a) + "deg)}"); u.push(p + g(b - a) + "deg)}"); s.push(p + g(fuss - b) + "deg)}"); }
  const k = `.fu-${kz}-`, an = n => `${k}${n}{animation:fu-${kz}-${n} var(--tp,1.1s) linear infinite}`;
  const css = an("o") + an("u") + an("s") + `${k}2,${k}2 g{animation-delay:calc(var(--tp,1.1s) / -2)}
.fu-kurbel{animation:fu-dreh var(--tp,1.1s) linear infinite}.fu-kurbel .fu-kurbel{animation-direction:reverse}@keyframes fu-${kz}-o{${o.join("")}}@keyframes fu-${kz}-u{${u.join("")}}@keyframes fu-${kz}-s{${s.join("")}}`;
  const zeichne = (hose, hinten, { schuh = TINTE, nackt } = {}) => { const [x, y] = sitz, knie = y + bein, k = knie + wade;
    return dreh(`fu-${kz}-o` + (hinten ? ` fu-${kz}-2` : ""), x, y, dreh(`fu-${kz}-u`, x, knie, dreh(`fu-${kz}-s`, x, k, schuhbild({ x, y: k + FERSE, schuh: hinten ? imSchatten(schuh, .25) : schuh }))
      + beinbild({ teil: "unter", x, y: knie, lang: wade + FERSE, hose, schuh: "", fern: hinten, nackt })) + beinbild({ teil: "ober", x, y, lang: bein, hose, fern: hinten, nackt })); };
  return { css, bein: zeichne }; };

// ---- Fahrrad ----
const LAGER = [.05, -1.05], KURBEL = .36, HUEFTE = [-.4, -2.74];
const RADWERK = tretwerk("tr", LAGER, HUEFTE, KURBEL, .98);
export const TRET = RADWERK.css;
// Kettenblatt und Kurbel (dreht sich im Takt der Beine, die Pedale bleiben waagerecht)
export const kurbelwerk = Z(`M-.17-1.05A.22 .22 0 1 0 .27-1.05A.22 .22 0 1 0 -.17-1.05Z`, "#5f574d", .09) + dreh("fu-kurbel", ...LAGER, L("M-.31 -1.05H.41", "#5f574d", .11)
  + [-1, 1].map(s => dreh("fu-kurbel", f(LAGER[0] + s * KURBEL), LAGER[1], L(`M${f(LAGER[0] + s * KURBEL - .15)} -1.05h.3`, TINTE, .13))).join(""));
// Stadtrad: Schutzbleche, Gepäckträger, Licht. d = Sekunden je Radumdrehung (0 = steht), gepaeck = Zeichnung auf dem Träger (liegt bei y = -2.28, x -2…-.7)
export const fahrrad = (rahmen = "#c8102e", { d = .8, gepaeck = "" } = {}) => { const A = stoff(rahmen), r = x => d ? rad(x, -1, .95, { d, farbe: GUMMI }) : standrad(x, -1, .95, { farbe: GUMMI });
  return r(-1.45) + r(1.45)
    // Gepäckträger und Streben der Schutzbleche
    + Z("M-2.12-2.25H-.5M-1.95-2.25L-1.45-1L-1.2-2.25M1.45-1L2.2-1.75", STAHL_S, .07) + gepaeck
    + Z("M-2.58-.92C-2.58-1.64-2.07-2.13-1.45-2.13C-1.1-2.13-.77-1.98-.55-1.68M.85-1.95C1.25-2.2 1.78-2.18 2.16-1.87Q2.34-1.72 2.45-1.5", A.s, .13)
    + P("M-2.66-1.5L-2.5-1.58L-2.44-1.3L-2.62-1.24Z", "#d6243a")
    // Kette, Rahmen, Gabel
    + Z("M-1.45-1.1L.05-1.27M-1.45-.9L.05-.83", "#6b645a", .05)
    + Z("M.05-1.05L-1.45-1L-.42-2.3", A.s, .1) + Z("M1.13-2.06C1.22-1.7 1.28-1.36 1.45-1", A.g, .13)
    + Z("M.05-1.05L-.44-2.42M-.37-2.2C.1-2.26 .5-2.3 1.02-2.4M.05-1.05C.4-1.5 .8-1.9 1.1-2.12M1.14-2.03L.98-2.56", A.g, .17) + Z("M-.32-2.26C.14-2.32 .54-2.36 .98-2.45", A.l, .05)
    + Z("M-.44-2.4L-.47-2.56M.98-2.55L.9-2.86C1.1-2.92 1.35-2.86 1.6-2.96", STAHL, .1)
    + P("M-.92-2.66C-.8-2.72-.6-2.66-.36-2.68C-.2-2.69-.06-2.68 .02-2.62C-.1-2.55-.3-2.54-.5-2.48C-.7-2.42-.94-2.48-.92-2.66Z", TINTE) + L("M1.14 -2.99L1.56 -2.98", TINTE, .15)
    // Scheinwerfer, Naben
    + P("M1.14-2.5L1.4-2.56Q1.5-2.42 1.4-2.27L1.16-2.33Z", STAHL_S) + P("M1.4-2.56Q1.5-2.42 1.4-2.27Q1.34-2.42 1.4-2.56Z", "#fff0b8")
    + kurbelwerk; };
// Zusammengerollte Zeitung für den Gepäckträger
const ZEITUNG = P("M-1.9-2.55L-.84-2.6Q-.74-2.44-.84-2.28L-1.9-2.28Q-2-2.42-1.9-2.55Z", "#f6f2ea") + P("M-1.9-2.36L-.8-2.38L-.84-2.28L-1.9-2.28Z", "#d8d2c6") + Z("M-1.4-2.6V-2.26", "#c8102e", .08) + Z("M-1.9-2.53A.06 .11 0 1 0 -1.88-2.31", "#a8a195", .04);

// Fahrradhelm zum kopfbild an derselben Stelle (x, y = Kopfmitte)
export const fahrradhelm = ({ x = 0, y = 0, s = 1, farbe = "#f4c542" } = {}) => { const A = stoff(farbe), K = (d, c) => `<path fill="${c}" d="${pfad(d, s, x, y + .05)}"/>`;
  return `<path fill="none" stroke="#4a4540" stroke-width=".05" d="${pfad("M.2-.36L.02 .3L.3 .62M-.4-.3L.02 .3", s, x, y)}"/>`
    + K("M-.8-.2C-.9-.7-.5-1.06 .02-1.06C.48-1.06 .78-.78 .8-.36Q.5-.42 .2-.38C-.1-.34-.3-.2-.5-.1Q-.72-.04-.8-.2Z", A.g) + K("M-.8-.2C-.9-.7-.5-1.06 .02-1.06C-.4-.9-.6-.6-.42-.14L-.5-.1Q-.72-.04-.8-.2ZM-.42-.14C-.24-.3 0-.44 .78-.5L.8-.36Q.5-.42 .2-.38C-.1-.34-.3-.2-.5-.1Z", A.s)
    + K("M-.34-.44C-.34-.66-.18-.84 .04-.92C-.06-.76-.12-.64-.12-.52ZM.06-.56C.08-.72 .18-.84 .32-.88C.34-.76 .36-.66 .34-.58ZM.48-.6C.5-.7 .5-.76 .48-.82C.6-.74 .66-.66 .68-.58Z", imSchatten(farbe, .42)) + K("M.1-1.02C.4-1 .6-.86 .7-.64C.56-.8 .36-.92 .1-1.02Z", A.l); };

// Wer fährt: hinteres Bein und hinterer Arm → (Rad) → vorderes Bein, Rumpf, Kopf mit Helm, vorderer Arm.
// fahrzeug = eigene Zeichnung statt des Fahrrads (Sattel bei -.45/-2.6, Lenkergriff bei 1.36/-2.99, Tretlager .05/-1.05); dazu = Tasche usw. vor dem Rumpf;
// helm "" = ohne Helm. kopf, bart, brille, schuh, kurzarm wie bei figur().
const LEHNE = 21, NACKEN = -1.97;
export const radler = ({ rahmen = "#c8102e", mantel = "#3f7a52", hose = "#4b5261", haut = HAUT[0], haar = "#4a3a2e", helm = "#f4c542", dazu = "", d, fahrzeug, kopf = "kurz", bart, brille, schuh, kurzarm } = {}) => {
  const M = stoff(mantel), q = LEHNE * Math.PI / 180, ort = (x, y) => [f(HUEFTE[0] + x * Math.cos(q) - y * Math.sin(q)), f(HUEFTE[1] + x * Math.sin(q) + y * Math.cos(q))];
  const arm = (x, fern) => armbild({ von: ort(x, -1.62), bis: [fern ? 1.42 : 1.34, fern ? -3.02 : -3], mantel, haut, kurzarm, fern, lang: .78 }), kx = .56, ky = -5.14;
  return RADWERK.bein(hose, true, { schuh }) + arm(.1, true) + (fahrzeug || fahrrad(rahmen, { d, gepaeck: dazu ? "" : ZEITUNG })) + RADWERK.bein(hose, false, { schuh })
    + P(`M${kx - .3} ${ky + .1}L${kx - .44} ${ky + .78}L${kx + .1} ${ky + 1}L${kx + .2} ${ky + .3}Z`, imSchatten(haut, .15))
    + `<g transform="translate(${HUEFTE[0]} ${HUEFTE[1]}) rotate(${LEHNE})">`
    + P("M-.25-1.97C-.5-1.9-.7-1.74-.73-1.4C-.76-1.05-.66-.75-.62-.45C-.58-.2-.62 .02-.62 .2Q-.1 .22 .36-.1C.52-.4 .62-.72 .64-1.05Q.66-1.3 .63-1.5C.58-1.78 .42-1.88 .23-1.92Q0-1.68-.25-1.97Z", M.g)
    + P("M-.25-1.97C-.5-1.9-.7-1.74-.73-1.4C-.76-1.05-.66-.75-.62-.45C-.58-.2-.62 .02-.62 .2Q-.3 .2-.02 .1C-.24-.2-.2-.5-.28-.85C-.36-1.25-.5-1.5-.25-1.97ZM.36-.1C.2-.3 0-.36-.16-.38C.08-.42 .3-.44 .48-.36ZM-.25-1.97L-.33-1.94Q0-1.52 .31-1.89L.23-1.92Q0-1.68-.25-1.97Z", M.s) + `</g>`
    + dazu + kopfbild({ x: kx, y: ky, haut, haar, kopf, bart, brille, band: mantel }) + (helm ? fahrradhelm({ x: kx, y: ky, farbe: helm }) : "") + arm(.28, false); };

// ---- Kleine Räder ---- Karren, Kinderwagen, Roller: heller Radkörper mit fünf Speichen in dickem Gummireifen
export const standrad = (x, y, r, o) => rad(x, y, r, o).replace(/ class="fu-dreh"/, "");
const rolle = (x, y, r, d) => { const s = Array.from({ length: 5 }, (_, i) => { const w = i * 2 * Math.PI / 5; return `M${f(x)} ${f(y)}L${f(x + Math.sin(w) * r * .7)} ${f(y - Math.cos(w) * r * .7)}`; }).join("");
  const innen = `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .84)}" fill="#cfc9be" stroke="${GUMMI}" stroke-width="${f(r * .32)}"/>` + Z(s, "#8d867b", r * .17) + R(x, y, r * .22, "#6b645a"); return d ? dreh("fu-dreh", x, y, innen, `--d:${d}s`) : innen; };
export const raedchen = (x, r = .5, d = .7) => rolle(x, -r, r, d);

// ---- Kinderwagen ---- Griff bei (-1.75, -3.05): Wer schiebt, steht bei x = -2.5 und fasst mit armV: [.75, -3] hin. d = Sekunden je Radumdrehung (0 = steht)
export const kinderwagen = ({ farbe = "#4f6f8f", decke = "#efd08a", d = .9 } = {}) => { const A = stoff(farbe);
  return Z("M-.95-.45L.75-1.5M1-.45L-.8-1.55", STAHL_S, .1) + Z("M-.8-1.55L-1.5-2.9Q-1.58-3.05-1.74-3.06", STAHL, .11) + L("M-1.5 -3.06H-1.86", TINTE, .17)
    // Korb unter der Wanne
    + P("M-.72-1.02H.84L.7-.6Q0-.52-.56-.6Z", "#8a8378") + Z("M-.72-1.02H.84", "#6b645a", .07)
    // Decke, Kissen, Verdeck, Wanne
    + P("M-1.2-2.18C-1.05-2.5-.6-2.56-.3-2.42C0-2.52 .3-2.4 .42-2.1L-1.1-2.02Z", decke) + P("M-.3-2.42C0-2.52 .3-2.4 .42-2.1L-.34-2.06Q-.16-2.26-.3-2.42Z", imSchatten(decke, .14))
    + P("M.18-2.1C.02-2.6 .1-3 .3-3.3C.95-3.42 1.55-2.9 1.6-2.1Z", A.g) + P("M.18-2.1C.02-2.6 .1-3 .3-3.3C.26-2.9 .4-2.5 .66-2.1ZM1.02-2.1C1-2.5 .8-2.95 .52-3.3L.62-3.3C.96-3 1.14-2.5 1.16-2.1ZM1.36-2.1C1.36-2.5 1.22-2.84 .92-3.18L1.06-3.1C1.4-2.8 1.5-2.5 1.52-2.1Z", A.s) + Z("M.3-3.3C.95-3.42 1.5-2.96 1.58-2.3", A.l, .06)
    + P("M-1.35-2.18C-1.34-1.72-.95-1.38-.4-1.36H.7C1.24-1.38 1.6-1.7 1.62-2.18Z", A.g) + P("M-1.26-1.84C-1.1-1.54-.8-1.37-.4-1.36H.7C1.16-1.38 1.44-1.58 1.56-1.88C1.2-1.62 .8-1.58 .3-1.58C-.4-1.56-.9-1.6-1.26-1.84Z", A.s) + Z("M-1.37-2.16H1.64", A.l, .11)
    + rolle(-.98, -.45, .45, d) + rolle(1.02, -.45, .45, d); };

// ---- Autos ----
const AUTORAD = (x, r, d) => { const y = -r, s = Array.from({ length: 5 }, (_, i) => { const w = i * 2 * Math.PI / 5; return kreis(x + Math.sin(w) * r * .4, y - Math.cos(w) * r * .4, r * .1); }).join(""), i = R(x, y, r * .62, "#d9d5cd") + F(s, "#7d786f") + R(x, y, r * .16, "#a39d93");
  return R(x, y, r, "#45413d") + Z(`M${f(x - r * .8)} ${f(y)}A${f(r * .8)} ${f(r * .8)} 0 0 1 ${f(x + r * .8)} ${f(y)}`, "#5f5a54", .07) + (d ? dreh("fu-dreh", x, y, i, `--d:${d}s`) : i); };
// Wer am Steuer sitzt: Kopf und Schultern bis zur Fensterkante (unten = Abstand der Kante von der Kopfmitte)
const lenker = (o, x, y, g, unten) => o ? `<g transform="translate(${x} ${y}) scale(${g})">${kopfbild({ hals: unten > 1, ...(o === true ? {} : o) })}${P(`M-.9 ${unten}C-.84 ${f(unten - .24)}-.6 ${f(unten - .42)}-.36 ${f(unten - .46)}Q-.06 ${f(unten - .16)} .2 ${f(unten - .4)}C.44 ${f(unten - .34)} .56 ${f(unten - .2)} .6 ${unten}Z`, stoff(o.mantel || "#6b7fa3").g)}</g>` : "";
const GLAS = "#a9c0cb", GLAS_L = "#d3e1e6", GLAS_S = "#8ba5b2";
// Kleinwagen: x -5,2 … 5,2, 4,6 hoch. d = Sekunden je Radumdrehung (0 = parkt), fahrer = Angaben für kopfbild oder true, dach = Zeichnung auf dem Dach (y = -4.62)
export const kleinwagen = ({ farbe = "#8fb0ab", d = 0, fahrer, dach = "", s = 1 } = {}) => { const A = stoff(farbe), kopf = lenker(fahrer, .3, -3.56, .8, .78);
  const bild = E(0, 0, 5.3, .26, "#112", `opacity=".16"`) + dach
    + P("M-5.02-.72C-5.24-1.3-5.24-2.1-5-2.6C-4.66-3.4-4.2-4.1-3.5-4.4C-2.5-4.72-.7-4.72 .3-4.5C1.1-4.3 1.9-3.5 2.5-2.92C3.4-2.86 4.3-2.66 4.84-2.2C5.16-1.8 5.22-1.2 5.06-.72Z", A.g)
    // Fenster
    + P("M-4.24-3C-4-3.56-3.66-4-3.2-4.14C-2.6-4.3-2-4.34-1.5-4.34V-2.92Q-2.9-2.92-4.24-3ZM-1.2-4.34C-.6-4.34-.1-4.3 .2-4.2C.8-3.96 1.4-3.4 1.86-2.94Q.4-2.9-1.2-2.92Z", kopf ? GLAS_L : GLAS) + kopf + (kopf ? "" : P("M-4.24-3L-4.1-3.3Q-2.8-3.18-1.5-3.2V-2.92Q-2.9-2.92-4.24-3ZM-1.2-3.2L1.58-3.22L1.86-2.94Q.4-2.9-1.2-2.92Z", GLAS_S))
    + `<g opacity=".7">` + P("M-3.1-4.16L-2.4-4.3L-3.1-2.95L-3.9-2.98ZM-.2-4.3L.14-4.22L-.64-2.92H-1Z", kopf ? "#f2f6f6" : GLAS_L) + `</g>`
    // Licht auf der Schulter, Schatten unten, Schweller
    + P("M-5.06-2.44C-3-2.66 1-2.72 4.5-2.44Q4.74-2.3 4.88-2.14C2-2.5-2-2.46-5.14-2.16Z", A.l) + P("M-5.18-1.72C-2-1.56 2-1.56 5.14-1.74C5.2-1.4 5.16-1 5.06-.72H-5.02Q-5.16-1.2-5.18-1.72Z", A.s)
    + Z("M-1.36-4.4C-1.4-3.6-1.4-2-1.3-.9M1.98-2.9C2.2-2.2 2.04-1.5 1.5-.9", tief(A.s, .16), .06) + Z("M-1.02-2.14H-.5", tief(A.s, .3), .11)
    + P("M-5.24-1.06H-3.9V-.62H-4.9Q-5.24-.66-5.24-1.06ZM3.9-1.06H5.24Q5.24-.66 4.9-.62H3.9ZM-2.2-.84H2.2V-.62H-2.2Z", "#6b665f")
    // Leuchten, Spiegel, Radkästen
    + P("M-5.1-2.2Q-4.72-2.24-4.66-1.94Q-4.7-1.6-5.16-1.56Z", "#c8453f") + P("M4.82-2.22C4.44-2.3 4.2-2.1 4.24-1.82C4.3-1.52 4.7-1.44 5.08-1.54Q5.1-1.92 4.82-2.22Z", "#fff6dc") + P("M4.82-2.22C4.44-2.3 4.2-2.1 4.24-1.82Q4.34-1.5 4.66-1.46C4.44-1.7 4.44-2 4.82-2.22Z", "#cfc8ba")
    + P("M1.5-3.1C1.5-3.36 1.72-3.42 1.9-3.34Q2.04-3.1 1.94-2.94L1.56-2.92Z", A.s)
    + F("M-4.32 -.66A1.12 1.12 0 1 1 -2.08 -.66ZM2.08 -.66A1.12 1.12 0 1 1 4.32 -.66Z", "#3b3733") + AUTORAD(-3.2, .93, d) + AUTORAD(3.2, .93, d);
  return s < 0 ? `<g transform="scale(-1 1)">${bild}</g>` : bild; };
// Lieferwagen: x -7 … 6,9, 6,6 hoch. aufschrift = Zeichnung auf der Seitenwand (Fläche x -6.3…1.4, y -5.7…-2.7), sonst wie kleinwagen()
export const lieferwagen = ({ farbe = "#f3efe7", streif = "#c9a25a", d = 0, fahrer, aufschrift = "", dach = "", s = 1 } = {}) => { const A = stoff(farbe), linie = tief(farbe, .24), kopf = lenker(fahrer, 2.96, -4.64, 1, 1.14);
  const bild = E(0, 0, 7.1, .28, "#112", `opacity=".16"`) + dach
    + P("M-6.9-.75C-7.06-2.6-7.04-4.6-6.8-6Q-6.7-6.5-6.1-6.56C-3.6-6.66 0-6.66 2.4-6.54C3.3-6.46 3.8-6.1 4.3-5.3L5.3-3.5C6.1-3.34 6.6-3.06 6.78-2.5C6.94-1.9 6.94-1.2 6.84-.75Z", A.g)
    + P("M-6.98-1.9C-3-1.76 3-1.76 6.9-1.98C6.94-1.5 6.9-1.1 6.84-.75H-6.9Q-6.96-1.3-6.98-1.9ZM-6.9-5.3C-6.86-5.9-6.8-6.5-6.1-6.56L-5.7-6.57Q-6.4-6.3-6.4-5.3L-6.5-1.88L-6.98-1.9C-7-3.2-6.98-4.4-6.9-5.3Z", A.s) + P("M-6.1-6.56C-3.6-6.66 0-6.66 2.4-6.54Q2.9-6.5 3.24-6.3C0-6.44-3.4-6.42-6.5-6.34Q-6.34-6.54-6.1-6.56Z", A.l)
    + P("M-7-2.6C-3-2.46 2-2.46 6.72-2.64L6.86-2.24C2-2.1-3-2.1-7-2.24Z", streif)
    // Türfenster und Frontscheibe
    + P("M1.9-5.9C2.6-5.9 3.1-5.8 3.46-5.3C3.84-4.76 4.2-4.1 4.5-3.5Q3.2-3.42 1.9-3.46Z", kopf ? GLAS_L : GLAS) + kopf + (kopf ? "" : P("M1.9-3.84L4.32-3.86L4.5-3.5Q3.2-3.42 1.9-3.46Z", GLAS_S)) + `<g opacity=".7">` + P("M2.6-5.88L3.06-5.72L2.3-3.46H1.9V-3.8Z", kopf ? "#f2f6f6" : GLAS_L) + `</g>` + P("M3.94-5.72Q4.16-5.5 4.3-5.3L5.3-3.5L4.94-3.54C4.6-4.3 4.3-5 3.94-5.72Z", GLAS_S)
    // Türen, Griffe, Lüftung
    + Z("M1.6-6.1V-.95M1.6-6.1H2.5C3.2-6.08 3.5-5.8 3.9-5.1L4.86-3.3C4.9-2.4 4.7-1.6 4-.95M-2.3-6.2V-.95M-2.3-6.2H1.2V-.95M-6.3-4H-2.3M-2.3-4H1.2", linie, .06) + Z("M1.9-2.94H2.46M.5-2.94H1", imSchatten(linie, .3), .12)
    + aufschrift + P("M4.3-4.2C4.3-4.6 4.6-4.66 4.84-4.56V-3.4L4.4-3.44Z", "#57524c")
    + P("M-7.1-1.14H-5.6V-.62H-6.7Q-7.1-.66-7.1-1.14ZM5.5-1.14H7Q7-.66 6.6-.62H5.5ZM-2.9-.88H2.7V-.62H-2.9Z", "#6b665f")
    + P("M-6.98-3.5H-6.72V-2.7H-7Z", "#c8453f") + P("M6.5-2.9C6-3 5.7-2.8 5.66-2.5C5.7-2.24 6.2-2.16 6.84-2.2Q6.76-2.64 6.5-2.9Z", "#fff6dc") + P("M6.5-2.9C6-3 5.7-2.8 5.66-2.5Q5.7-2.3 5.94-2.24C5.86-2.6 6.06-2.84 6.5-2.9Z", "#cfc8ba")
    + F("M-5.5 -.66A1.26 1.26 0 1 1 -2.98 -.66ZM2.86 -.66A1.26 1.26 0 1 1 5.38 -.66Z", "#3b3733") + AUTORAD(-4.24, 1.06, d) + AUTORAD(4.12, 1.06, d);
  return s < 0 ? `<g transform="scale(-1 1)">${bild}</g>` : bild; };

// ---- Boote ---- Wasserlinie y = 0, Bug rechts, Mitte x = 0
// Höhe der Bordkante hinten, Mitte, vorn (mal hoehe) und die Kanten von Heck und Bug: zwei Punkte [Einzug (mal hoehe), Anteil der Höhe] vom Bord zum Wasser
const FORMEN = {
  kahn: { h: [1.02, .8, 1.4], heck: [[.12, .5], [.34, 0]], bug: [[.3, .2], [1.5, 0]] },
  kanu: { h: [1.5, .78, 1.5], heck: [[-.25, .35], [1.1, 0]], bug: [[-.25, .35], [1.1, 0]] },
  kajak: { h: [.95, .8, 1.15], heck: [[.5, .4], [2, 0]], bug: [[.6, .4], [2.6, 0]], deck: true },
  motor: { h: [.95, .96, 1.2], heck: [[-.06, .5], [.1, 0]], bug: [[.5, .5], [1.9, 0]] },
};
const quad = (a, c, b, t) => [0, 1].map(i => (1 - t) * (1 - t) * a[i] + 2 * t * (1 - t) * c[i] + t * t * b[i]);
// bootsrumpf: form kahn (Ruderboot mit Spiegelheck) | kanu (beide Enden hoch) | kajak (flach, geschlossenes Deck) | motor (glatter, hoher Bug).
// innen = Zeichnung zwischen hinterer und vorderer Bordwand (Leute, Bänke, Gepäck). Verdeckt ist darin alles von der Bordkante bis zum Wasser; wer sitzt,
// bekommt beine: "" – am(x, 1.5, 1, figur({ sitzen: true, beine: "", schatten: false, … })). luken = [x, …] Sitzluken im Deck des Kajaks (dort hinein wird gesessen).
// planken = Zahl der Plankengänge (Vorgabe: Holzboote 4, sonst 0), leiste = Farbe der Scheuerleiste, boden = Farbe des Unterwasseranstrichs am
// Wasser, streif = farbiger Streifen unter der Leiste. schaum: false = ohne helle Linie am Wasser.
export const bootsrumpf = ({ laenge = 7.4, hoehe = 1.1, farbe = "#a5713f", form = "kahn", planken, leiste, boden, streif, innen = "", luken = [], schaum = true, s = 1 } = {}) => {
  const A = stoff(farbe), V = FORMEN[form], b = laenge / 2, [hh, hm, hv] = V.h.map(x => -x * hoehe), T = .13, n = planken ?? (form === "kahn" || form === "kanu" ? 4 : 0), leist = leiste || misch(farbe, "#fff3e0", .42);
  const kante = (x, h, [p, q], r) => [[x, h], [x - r * p[0] * hoehe, h * p[1]], [x - r * q[0] * hoehe, T]], H = kante(-b, hh, V.heck, -1), B = kante(b, hv, V.bug, 1);
  // Linie längs des Rumpfs: u = 0 Bordkante … 1 Wasser; der Bauch hängt in der Mitte durch
  const lage = u => { const p = quad(...H, u), q = quad(...B, u), m = hm + (T + .04 - hm) * u; return [p, [(p[0] + q[0]) / 2, 2 * m - (p[1] + q[1]) / 2], q]; };
  const pt = a => a.map(f).join(" "), linie = u => { const [p, c, q] = lage(u); return `M${pt(p)}Q${pt(c)} ${pt(q)}`; };
  // Streifen zwischen zwei Längslinien
  const band = (u, v) => { const o = lage(u), w = lage(v), seg = (K, a, z) => { const m = quad(...K, (a + z) / 2), p = quad(...K, a), q = quad(...K, z); return `Q${pt([2 * m[0] - (p[0] + q[0]) / 2, 2 * m[1] - (p[1] + q[1]) / 2])} ${pt(q)}`; }; return `M${pt(o[0])}Q${pt(o[1])} ${pt(o[2])}${seg(B, u, v)}Q${pt(w[1])} ${pt(w[0])}${seg(H, v, u)}Z`; };
  const [p0, c0, q0] = lage(0), W = (d, c) => F(pfad(d, s), c), S = (d, c, w, m) => `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${m ? " " + m : ""} d="${pfad(d, s)}"/>`, weit = V.deck ? 0 : hoehe * .3;
  // hintere Bordwand mit Spanten, bei geschlossenen Booten das gewölbte Deck
  const luke = (x, v) => { const y = quad(p0, [c0[0], c0[1] - hoehe * .95], q0, (x + b) / laenge)[1]; return v ? S(`M${f(x - .84)} ${f(y)}A.84 .2 0 0 0 ${f(x + .84)} ${f(y)}`, imSchatten(farbe, .5), .1) : W(`M${f(x - .88)} ${f(y)}A.88 .24 0 1 0 ${f(x + .88)} ${f(y)}A.88 .24 0 1 0 ${f(x - .88)} ${f(y)}Z`, imSchatten(farbe, .55)); };
  const drin = V.deck ? W(`M${pt(p0)}Q${pt([c0[0], c0[1] - hoehe * 1.4])} ${pt(q0)}Q${pt(c0)} ${pt(p0)}Z`, A.l) + luken.map(x => luke(x)).join("")
    : W(`M${pt(p0)}Q${pt([c0[0], c0[1] - weit * 2])} ${pt(q0)}Q${pt([c0[0], c0[1] + .1])} ${pt(p0)}Z`, tief(farbe, .42)) + (n ? S(Array.from({ length: Math.round(laenge / 1.1) }, (_, i, a) => { const t = (i + 1.5) / (Math.round(laenge / 1.1) + 2), o = quad(p0, [c0[0], c0[1] - weit * 2], q0, t), w = quad(p0, c0, q0, t); return `M${pt(o)}L${pt(w)}`; }).join(""), tief(farbe, .28), .09) : "") + S(`M${pt(p0)}Q${pt([c0[0], c0[1] - weit * 2])} ${pt(q0)}`, tief(leist, .16), .1);
  return drin + innen + (V.deck && luken.length ? W(luken.map(x => { const t = a => (a + b) / laenge, c = [c0[0], c0[1] - hoehe * .95], l = quad(p0, c, q0, t(x - .84)), r = quad(p0, c, q0, t(x + .84)), g = [.84, -.84].map(z => quad(p0, c0, q0, t(x + z))); return `M${pt(l)}A.84 .2 0 0 0 ${pt(r)}L${pt(g[0])}L${pt(g[1])}Z`; }).join(""), A.l) + luken.map(x => luke(x, 1)).join("") : "") + W(band(0, 1), A.g) + W(band(n ? .5 : .55, 1), A.s)
    + (streif ? W(band(.13, .32), streif) : "") + (n ? S(Array.from({ length: n - 1 }, (_, i) => linie((i + 1) / n)).join(""), imSchatten(farbe, .34), .06) + S(Array.from({ length: n - 1 }, (_, i) => linie((i + 1) / n + .045)).join(""), A.l, .04, `opacity=".55"`) : "")
    + (boden ? W(band(.8, 1), boden) : "") + S(linie(.06), tief(farbe, .36), .07) + S(linie(0), leist, V.deck ? .09 : .15)
    + (schaum ? S((([p, , q]) => `M${f(p[0] - .2)} .14Q${f(p[0] + laenge * .16)} .24 ${f(p[0] + laenge * .3)} .17M${f(p[0] + laenge * .42)} .2H${f(p[0] + laenge * .5)}M${f(q[0] - laenge * .16)} .17Q${f(q[0] - .2)} .2 ${f(q[0] + .3)} .08`)(lage(1)), "#fff", .09, `opacity=".8"`) : ""); };

// Riemen zum Rudern: (x, y) = Dolle, winkel = Neigung des Blatts nach unten (0 = waagerecht nach rechts, 90 = senkrecht), lang = ganze Länge (ein Viertel liegt innen)
const gedreht = (x, y, w, innen) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(w)})">${innen}</g>`;
export const ruder = ({ x = 0, y = 0, winkel = 60, lang = 4.4, farbe = "#b98a55", blatt } = {}) => { const i = -lang * .25, a = lang * .75, c = blatt || farbe;
  return gedreht(x, y, winkel, L(`M${f(i)} 0H${f(a - .7)}`, farbe, .13) + L(`M${f(i)} 0h.34`, imSchatten(farbe, .45), .16) + L("M-.16 0h.32", "#5a4636", .19)
    + P(`M${f(a - 1.05)}-.06C${f(a - .8)}-.14 ${f(a - .7)}-.22 ${f(a - .5)}-.22L${f(a)}-.19V.19L${f(a - .5)} .22C${f(a - .7)} .22 ${f(a - .8)} .14 ${f(a - 1.05)} .06Z`, c) + P(`M${f(a - 1.05)} .06L${f(a)} .01V.19L${f(a - .5)} .22C${f(a - .7)} .22 ${f(a - .8)} .14 ${f(a - 1.05)} .06Z`, imSchatten(c, .2))); };
// Paddel: (x, y) = Mitte des Schafts, winkel wie bei ruder(). Stechpaddel mit Knauf oder doppel: true (Kajak, zwei Blätter)
export const paddel = ({ x = 0, y = 0, winkel = 60, lang = 3.2, farbe = "#b98a55", blatt, doppel } = {}) => { const h = lang / 2, c = blatt || (doppel ? "#f0ece3" : farbe), schaft = doppel ? "#57524c" : farbe;
  const bl = s => { const X = q => f(s * (h - q)); return P(`M${X(.95)}-.05C${X(.75)}-.2 ${X(.5)}-.24 ${X(.25)}-.22C${X(0)}-.18 ${X(0)} .18 ${X(.25)} .22C${X(.5)} .24 ${X(.75)} .2 ${X(.95)} .05Z`, c) + P(`M${X(.95)} .05L${X(.02)} .01C${X(.02)} .16 ${X(.1)} .2 ${X(.25)} .22C${X(.5)} .24 ${X(.75)} .2 ${X(.95)} .05Z`, imSchatten(c, .2)); };
  return gedreht(x, y, winkel, L(`M${f(-h + (doppel ? .7 : 0))} 0H${f(h - .6)}`, schaft, .11) + bl(1) + (doppel ? bl(-1) : L(`M${f(-h)} -.15V.15`, imSchatten(farbe, .35), .15))); };

// Segel: Mastfuß bei (x, y), Großsegel nach hinten am Baum, Vorsegel (fock) nach vorn. vorn = Abstand des Bugs vom Mast. streif = Farbe einer Bahn
export const segel = ({ x = 0, y = 0, hoch = 8.5, breit = 3.6, vorn = 2.7, farbe = "#faf6ee", streif, fock = true, wimpel = "#c8102e", s = 1 } = {}) => { const S = imSchatten(farbe, .11), naht = imSchatten(farbe, .2), K = d => pfad(d, s, x, y), g = n => f(n), u = -.95, o = -hoch + .35;
  const achter = t => quad([-breit, u - .12], [-breit * 1.02, o * .6], [-.1, o], t), q = (t, r = 1) => { const p = achter(t); return `${g(-.1 + (p[0] + .1) * r)} ${g(p[1])}`; };
  const W = (d, c, m = "") => F(K(d), c, m), Lx = (d, c, w) => `<path fill="none" stroke="${c}" stroke-width="${w}" d="${K(d)}"/>`, haupt = `M-.1 ${g(u)}L-.1 ${g(o)}Q${g(-breit * 1.02)} ${g(o * .6)} ${g(-breit)} ${g(u - .12)}Q${g(-breit * .5)} ${g(u + .12)}-.1 ${g(u)}Z`;
  return Lx(`M${g(vorn)}-.1L0 ${g(-hoch + .1)}L${g(-breit - .3)}-.1`, "#8d867b", .04)
    + (fock ? W(`M${g(vorn - .1)}-.45L.1 ${g(-hoch * .84)}C.5 ${g(-hoch * .5)} .3-1.8 .16-1Q${g(vorn * .5)}-.5 ${g(vorn - .1)}-.45Z`, S) + W(`M${g(vorn - .1)}-.45L.1 ${g(-hoch * .84)}C${g(vorn * .5)} ${g(-hoch * .46)} ${g(vorn * .5)}-1.6 ${g(vorn * .46)}-.58Q${g(vorn * .7)}-.46 ${g(vorn - .1)}-.45Z`, farbe) : "")
    + W(haupt, farbe) + W(`M-.1 ${g(u)}L-.1 ${g(o)}C${g(-breit * .36)} ${g(o * .6)} ${g(-breit * .34)} ${g(o * .3)} ${g(-breit * .3)} ${g(u - .0)}Q${g(-breit * .15)} ${g(u + .03)}-.1 ${g(u)}Z`, S)
    + (streif ? W(`M-.1 ${g(achter(.5)[1] - .1)}L${q(.5)}L${q(.36)}L-.1 ${g(achter(.36)[1] - .1)}Z`, streif) : "") + Lx([.18, .36, .5, .68].map(t => `M${q(t)}L-.1 ${g(achter(t)[1] - .1)}`).join(""), naht, .05)
    + Lx(`M0 0V${g(-hoch)}`, "#8a6a48", .17) + Lx(`M0 ${g(u + .06)}L${g(-breit - .1)} ${g(u)}`, "#8a6a48", .15) + (wimpel ? W(`M0 ${g(-hoch)}L-1.05 ${g(-hoch + .2)}L0 ${g(-hoch + .42)}Z`, wimpel) : ""); };

// Rettungsring um (x, y), r = äußerer Halbmesser
export const rettungsring = ({ x = 0, y = 0, r = .8, farbe = "#d9503f" } = {}) => { const m = r * .72, w = r * .5, p = (a, q = m) => `${f(x + Math.cos(a) * q)} ${f(y + Math.sin(a) * q)}`, bg = (a, c, q = m) => `M${p(a, q)}A${f(q)} ${f(q)} 0 0 1 ${p(c, q)}`, v = Math.PI / 2, S = (d, c, b) => `<path fill="none" stroke="${c}" stroke-width="${f(b)}" d="${d}"/>`, vier = (a, c, q) => [0, 1, 2, 3].map(i => bg(i * v + a, i * v + c, q)).join("");
  return S(vier(.3, v - .3, r * 1.04), "#a8a195", r * .06) + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(m)}" fill="none" stroke="#faf6ee" stroke-width="${f(w)}"/>` + S(vier(v / 2 - .42, v / 2 + .42), farbe, w)
    + S(bg(.15, Math.PI - .15, m + w * .33), "#8a5a4a", w * .34).replace("<path ", `<path opacity=".26" `) + S(bg(Math.PI + .4, 2 * Math.PI - .4, m + w * .18), "#fff", w * .14).replace("<path ", `<path opacity=".6" `) + S(vier(-.07, .07), "#c9c2b5", w * 1.06); };
