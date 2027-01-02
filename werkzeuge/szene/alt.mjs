// Übergangsfassung: alte Zeichnung als ruhendes Bild. Wird durch die neuen Zeichnungen ersetzt.
// Farben je Variante (bisher CSS-Variablen in intro-einbauen.mjs)
export const F = {
  fruehling: { ba: "#9bc48a", bb: "#86b77b", bc: "#f0aec2", bh: "#b8d8a8", bch: "#fbd7e1", bu: "#8fbd80", buh: "#b4d6a3", wi: "#a6cc92", hu1: "#dfeadb", hu2: "#cfe3bf", tu1: "#f3c3cf", tu2: "#b6d4a3", d1: "#c7bfb4", d2: "#a89d90", ka: "#bcb4a7" },
  sommer: { ba: "#6fae5a", bb: "#5a9c52", bc: "#66a655", bh: "#97c97f", bch: "#97c97f", bu: "#64a258", buh: "#97c97f", wi: "#8fc474", hu1: "#d5e6cf", hu2: "#bcdba6", tu1: "#a1c98b", tu2: "#aed39a", d1: "#c7bfb4", d2: "#b08f7c", ka: "#bcb4a7" },
  herbst: { ba: "#dca45c", bb: "#c8773e", bc: "#b5533a", bh: "#efc986", bch: "#d88f6c", bu: "#b98a4e", buh: "#d6ad6c", wi: "#c6b98c", hu1: "#e6e3d6", hu2: "#dcd5b5", tu1: "#d2a55f", tu2: "#c58a55", d1: "#c7bfb4", d2: "#a89d90", ka: "#bcb4a7" },
  winter: { bu: "#a59a8e", buh: "#b9afa3", wi: "#d0cfc6", hu1: "#e6e8e6", hu2: "#dadcd5", tu1: "#cbcec6", tu2: "#cfd2ca", d1: "#c7bfb4", d2: "#a89d90", ka: "#bcb4a7" },
  schnee: { bu: "#eceef0", buh: "#fafbfb", wi: "#f6f7f8", hu1: "#f1f3f4", hu2: "#eaedef", tu1: "#dfe3e4", tu2: "#e3e6e7", d1: "#f1f3f4", d2: "#fbfbfb", ka: "#fdfdfd" },
};
const B = 1280, H = 60;
const f = n => +n.toFixed(1);
const zufall = seed => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const kreis = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)}a${f(rx)} ${f(ry)} 0 1 0 ${f(rx * 2)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-rx * 2)} 0Z`;

// Gebäude: Umriss, dazu Dächer (etwas dunkler), Kuppeln (Patina), Fenster (heller) und einzelne erleuchtete Fenster.
// Feinheiten obendrauf: Schattenseite (rechts), Traufen und Gesimse als feine Linien, Schornsteine, Türen, Uhren und Kreuze
// an den Kirchtürmen, an den Kuppeln Rippen, Glanz, eine richtige Laterne mit Haube und Kreuz und Ecktürmchen.
function bauten(teile, r) {
  const r2 = zufall(4711);                 // eigene Zufallsfolge für die Feinheiten – die Fenster bleiben, wo sie waren
  let x = 0, umriss = `M0 ${H}`, dach = "", patina = "", fenster = "", licht = "", schatten = "", linie = "", rippe = "", glanz = "", tuer = "", wand = "";
  for (const [typ, w, h = 0, e = 0] of teile) {
    const y = H - h, x2 = x + w, xm = x + w / 2, haus = "hgs".includes(typ) && w >= 6 && w < 40 && h >= 6;
    umriss += `V${f(y)}`;
    if (typ === "g") {                                                   // Giebel / Turmspitze
      const p = `L${f(xm)} ${f(y - e)}L${f(x2)} ${f(y)}`; umriss += p; if (w > 3) dach += `M${f(x)} ${f(y)}${p}Z`;
      if (w > 3) { schatten += `M${f(xm)} ${f(y - e)}L${f(x2)} ${f(y)}H${f(xm)}Z`; linie += `M${f(x - .2)} ${f(y)}H${f(x2 + .2)}`; }
      else linie += `M${f(xm)} ${f(y - e)}v-1.3M${f(xm - .4)} ${f(y - e - .85)}h.8`;                       // schlanke Spitze: Kreuz
      if (haus && w >= 8 && r2() < .6) { const cx = x + w * (.66 + r2() * .1), cy = y - e * (1 - Math.abs((cx - x) / w - .5) * 2); dach += `M${f(cx - .45)} ${f(cy + .5)}v-1.9h.9v1.9Z`; }
    } else if (typ === "s") {                                            // Walmdach
      const p = `L${f(x + w * .22)} ${f(y - e)}H${f(x + w * .78)}L${f(x2)} ${f(y)}`; umriss += p; dach += `M${f(x)} ${f(y)}${p}Z`;
      schatten += `M${f(x + w * .62)} ${f(y - e)}H${f(x + w * .78)}L${f(x2)} ${f(y)}H${f(x + w * .62)}Z`; linie += `M${f(x - .2)} ${f(y)}H${f(x2 + .2)}`;
      if (haus && r2() < .7) { const cx = x + w * (.3 + r2() * .4); dach += `M${f(cx - .45)} ${f(y - e + .3)}v-1.7h.9v1.7Z`; }
      if (haus && w >= 10) { const gx = x + w * .5; fenster += `M${f(gx - .5)} ${f(y - e * .28)}h1v${f(e * .22)}h-1Z`; linie += `M${f(gx - .8)} ${f(y - e * .3)}L${f(gx)} ${f(y - e * .62)}L${f(gx + .8)} ${f(y - e * .3)}`; }
    } else if (typ === "T") {                                            // Turm mit Helm, Uhr, Schallfenster und Kreuz
      umriss += `H${f(x + w * .2)}V${f(y - e * .28)}L${f(xm)} ${f(y - e)}L${f(x2 - w * .2)} ${f(y - e * .28)}V${f(y)}H${f(x2)}`;
      dach += `M${f(x + w * .2)} ${f(y - e * .28)}L${f(xm)} ${f(y - e)}L${f(x2 - w * .2)} ${f(y - e * .28)}Z`;
      schatten += `M${f(xm)} ${f(y - e)}L${f(x2 - w * .2)} ${f(y - e * .28)}H${f(xm)}Z` + `M${f(xm + w * .12)} ${f(y)}H${f(x2)}V${H}H${f(xm + w * .12)}Z`;
      fenster += `M${f(xm - .55)} ${f(y + 5)}v-1.6a.55 .55 0 0 1 1.1 0v1.6Z` + kreis(xm, y + 1.5, .78);
      linie += `M${f(xm)} ${f(y + 1.5)}v-.5M${f(xm)} ${f(y + 1.5)}h.36` + `M${f(xm)} ${f(y - e)}v-1.5M${f(xm - .45)} ${f(y - e - 1)}h.9` + `M${f(x - .15)} ${f(y)}H${f(x2 + .15)}`;
      if (h > 14) fenster += `M${f(xm - .45)} ${f(y + 8.6)}v-1.3a.45 .45 0 0 1 .9 0v1.3Z`;
    } else if (typ === "k") {                                            // Kuppel auf einem Tambour, mit Laterne, Haube und Kreuz
      const lb = w * .065, lu = y - e, lo = y - e * 1.22;                // Laterne: halbe Breite, Unterkante, Oberkante des Schafts
      const p = `C${f(x)} ${f(y - e * .9)} ${f(xm - w * .14)} ${f(lu)} ${f(xm - lb)} ${f(lu)}V${f(lo)}Q${f(xm)} ${f(y - e * 1.48)} ${f(xm + lb)} ${f(lo)}V${f(lu)}C${f(xm + w * .14)} ${f(lu)} ${f(x2)} ${f(y - e * .9)} ${f(x2)} ${f(y)}`;
      umriss += p; patina += `M${f(x)} ${f(y)}${p}Z`;
      for (let i = 0; i < 3; i++) fenster += `M${f(x + w * (.22 + i * .28) - .5)} ${f(y + 3.6)}v-1.7a.5 .5 0 0 1 1 0v1.7Z`;
      for (const k of [-.36, -.19, 0, .19, .36]) rippe += `M${f(xm + k * w)} ${f(y - (k ? .1 : 0))}Q${f(xm + k * w * 1.04)} ${f(y - e * (1 - Math.abs(k) * .62))} ${f(xm + k * w * .16)} ${f(lu + .15)}`;
      glanz += `M${f(x + w * .09)} ${f(y - e * .3)}C${f(x + w * .1)} ${f(y - e * .78)} ${f(xm - w * .2)} ${f(y - e * .95)} ${f(xm - w * .13)} ${f(y - e * .97)}C${f(xm - w * .24)} ${f(y - e * .8)} ${f(x + w * .17)} ${f(y - e * .62)} ${f(x + w * .16)} ${f(y - e * .3)}Z`;
      schatten += `M${f(xm + w * .2)} ${f(y)}H${f(x2)}V${H}H${f(xm + w * .2)}Z`;
      linie += `M${f(x - .35)} ${f(y)}H${f(x2 + .35)}M${f(x - .15)} ${f(y + 1)}H${f(x2 + .15)}` + `M${f(xm - lb - .25)} ${f(lu)}h${f(lb * 2 + .5)}` + `M${f(xm)} ${f(y - e * 1.35)}v-1.6M${f(xm - .5)} ${f(y - e * 1.35 - 1.05)}h1`;
      fenster += `M${f(xm - lb * .62)} ${f(lu - .45)}v${f(-(lu - lo) * .5)}a${f(lb * .23)} ${f(lb * .23)} 0 0 1 ${f(lb * .46)} 0v${f((lu - lo) * .5)}Z` + `M${f(xm + lb * .16)} ${f(lu - .45)}v${f(-(lu - lo) * .5)}a${f(lb * .23)} ${f(lb * .23)} 0 0 1 ${f(lb * .46)} 0v${f((lu - lo) * .5)}Z`;
      if (w >= 16) for (const tx of [x - 2.3, x2 + .1]) {                 // Ecktürmchen neben der großen Kuppel
        wand += `M${f(tx)} ${f(y + 3.2)}V${f(y - e * .3)}h2.2V${f(y + 3.2)}Z`; patina += `M${f(tx - .25)} ${f(y - e * .3)}Q${f(tx + 1.1)} ${f(y - e * .56)} ${f(tx + 2.45)} ${f(y - e * .3)}Z`;
        fenster += `M${f(tx + .75)} ${f(y - e * .06)}v-1.2a.35 .35 0 0 1 .7 0v1.2Z`; linie += `M${f(tx + 1.1)} ${f(y - e * .43)}v-1`;
      }
    } else umriss += `H${f(x2)}`;
    if (haus) {                                                          // Fensterreihen, Schattenseite, Tür
      const sp = Math.max(1, Math.floor((w - 1.6) / 2.3)), ze = Math.max(1, Math.floor((h - 2.2) / 2.7)), ab = (w - sp * .9) / (sp + 1);
      for (let i = 0; i < sp; i++) for (let j = 0; j < ze; j++) {
        const z = r(); if (z < .2) continue;
        const d = `M${f(x + ab + i * (.9 + ab))} ${f(y + 1.5 + j * 2.7)}h.9v1.3h-.9Z`;
        if (z > .93) licht += d; else fenster += d;
      }
      schatten += `M${f(x + w * .7)} ${f(y)}H${f(x2)}V${H}H${f(x + w * .7)}Z`;
      if (typ === "h") linie += `M${f(x - .15)} ${f(y)}H${f(x2 + .15)}`;                                   // Flachdach: Attika
      if (w >= 7 && r2() < .7) { const tx = x + ab + Math.floor(r2() * sp) * (.9 + ab) + .45; tuer += `M${f(tx - .55)} ${H}v-1.7a.55 .55 0 0 1 1.1 0v1.7Z`; }
    }
    x = x2;
  }
  return { umriss: umriss + `V${H}Z` + wand, dach, patina, fenster, licht, schatten, linie, rippe, glanz, tuer };
}

function stadt({ seed, hMin, hMax, wMin, wMax, marken }) {
  const r = zufall(seed), teile = [], m = [...marken].sort((a, b) => a.x - b.x);
  let x = 0;
  while (x < B) {
    if (m.length && x >= m[0].x) { for (const t of m.shift().teile) { teile.push(t); x += t[1]; } continue; }
    let w = wMin + r() * (wMax - wMin); const h = hMin + r() * (hMax - hMin), z = r();
    if (m.length && x + w > m[0].x) w = Math.max(1, m[0].x - x);
    teile.push(z < .34 ? ["h", w, h] : z < .74 ? ["g", w, h, w * (.26 + r() * .2)] : z < .92 ? ["s", w, h, w * .22] : ["h", w * .6, hMin * .6]);
    x += teile.at(-1)[1];
  }
  return bauten(teile, r);
}

// Hügel in zwei Lagen; auf der vorderen Kuppe ein paar Baumtupfen
const huegel = (y, tupfen) => {
  let d = `M0 ${H}V${f(y(0))}`;
  for (let x = 20; x <= B; x += 20) d += `Q${x - 10} ${f(y(x - 10) - .6)} ${x} ${f(y(x))}`;
  const t = ["", ""];
  if (tupfen) { const r = zufall(3); let i = 0; for (let x = 8; x < B; x += 5 + r() * 16) { const g = .7 + r() * .9; t[i++ % 2] += kreis(x, y(x) - g * .3, g, g * .8); } }
  return { d: d + `V${H}Z`, t };
};
const HUEGEL_FERN = huegel(x => H - (15 + 6 * Math.sin(x / 120 + 1.4) + 4 * Math.sin(x / 53) + 2 * Math.sin(x / 23 + 2)));
const HUEGEL_NAH = huegel(x => H - (9 + 6 * Math.sin(x / 95) + 4 * Math.sin(x / 41 + 1) + 3 * Math.sin(x / 170 + 2)), true);

const FERN = stadt({ seed: 7, hMin: 3, hMax: 8, wMin: 6, wMax: 13, marken: [
  { x: 150, teile: [["h", 7, 18]] }, { x: 300, teile: [["g", 1.8, 26, 8]] },
  { x: 498, teile: [["h", 7, 19], ["h", 3, 6], ["h", 6, 23]] },
  { x: 716, teile: [["h", 2, 27], ["h", 4, 5], ["h", 2.4, 23]] },
  { x: 770, teile: [["h", 8, 17]] }, { x: 960, teile: [["h", 6, 21], ["h", 3, 5], ["h", 7, 16]] }, { x: 1120, teile: [["g", 1.8, 24, 8]] },
] });

const STADT = stadt({ seed: 21, hMin: 6, hMax: 12, wMin: 7, wMax: 14, marken: [
  { x: 120, teile: [["g", 5, 16, 12]] }, { x: 290, teile: [["T", 6, 15, 10], ["g", 13, 10, 4]] },
  { x: 440, teile: [["T", 6, 16, 9], ["g", 12, 11, 4], ["T", 6, 16, 9]] },
  { x: 500, teile: [["g", 10, 9, 3], ["h", 8, 12], ["s", 12, 8, 3], ["h", 6, 10], ["h", 5, 12], ["k", 18, 15, 13], ["h", 5, 12], ["g", 9, 8, 3], ["s", 11, 10, 3], ["h", 8, 7],
    ["h", 98, 6], ["g", 9, 9, 3], ["T", 7, 21, 12], ["g", 15, 13, 5], ["h", 7, 8], ["s", 12, 10, 3], ["g", 8, 12, 4], ["h", 10, 7], ["T", 5, 15, 9], ["g", 11, 9, 4]] },
  { x: 880, teile: [["k", 14, 10, 9]] }, { x: 1010, teile: [["g", 5, 17, 13]] }, { x: 1150, teile: [["T", 6, 14, 9]] },
] });

// Uferpromenade: Laubbäume (Krone aus drei Kugeln mit hellem Fleck), Pappeln, Büsche, Laternen, Wiese und Kaimauer.
// Für die Jahreszeiten liegen die Kronen in drei Farbgruppen (a, b, c – c blüht im Frühling als Kirschbaum), dazu
// kahle Äste für den Winter und Blumen für den Frühling. Die Zufallsfolge bleibt wie bisher, damit die Bäume stehen bleiben.
const UFER = (() => {
  const r = zufall(5), rb = zufall(8), fuss = H - 1.6;
  const k = { a: "", b: "", c: "", hell: "", chell: "", busch: "", buschhell: "", stamm: "", kahl: "", lampe: "", blume1: "", blume2: "" };
  const ast = (x, y, dx, dy) => `M${f(x)} ${f(y)}l${f(dx)} ${f(dy)}`;
  for (let x = 5; x < B; x += 6.5 + r() * 8.5) {
    const art = r(), g = 2.1 + r() * 1.7, z = r(), ton = z < .42 ? "b" : z > .76 ? "c" : "a";
    if (art < .17) {                                                     // Pappel
      const ry = g * 1.95, cy = fuss - 1 - ry, t2 = ton === "c" ? "a" : ton;
      k.stamm += `M${f(x - .3)} ${fuss}V${f(cy)}h.6V${fuss}Z`; k[t2] += kreis(x, cy, g * .6, ry); k.hell += kreis(x - g * .16, cy - ry * .18, g * .28, ry * .62);
      k.kahl += `M${f(x)} ${f(cy)}V${f(cy - ry * .82)}`;
      for (let i = 1; i <= 5; i++) k.kahl += ast(x, fuss - 1 - i * ry * .33, (i % 2 ? -1 : 1) * g * .34, -ry * .3);
    } else if (art < .3) {                                               // Busch
      k.busch += kreis(x, fuss - g * .5, g * .95, g * .62) + kreis(x + g * .85, fuss - g * .36, g * .62, g * .45); k.buschhell += kreis(x - g * .25, fuss - g * .72, g * .4, g * .26);
    } else {                                                             // Laubbaum
      const cy = fuss - 2.3 - g;
      k.stamm += `M${f(x - .34)} ${fuss}V${f(cy)}h.68V${fuss}ZM${f(x)} ${f(cy + g + 1.1)}l${f(g * .5)} ${f(-g * .5)}`;
      k[ton] += kreis(x, cy, g) + kreis(x - g * .64, cy + g * .34, g * .62) + kreis(x + g * .68, cy + g * .3, g * .58);
      k[ton === "c" ? "chell" : "hell"] += kreis(x - g * .3, cy - g * .32, g * .46);
      k.kahl += ast(x, cy + g * .95, -g * .8, -g * .95) + ast(x, cy + g * .95, g * .85, -g * .9) + ast(x, cy + g * .35, -g * .52, -g * .85) + ast(x, cy + g * .35, g * .48, -g * .95)
        + ast(x, cy, 0, -g * .9) + ast(x - g * .44, cy + g * .47, -g * .38, -g * .1) + ast(x + g * .46, cy + g * .42, g * .36, -g * .2);
    }
    for (let i = 0; i < 3; i++) if (rb() < .55) k[rb() < .5 ? "blume1" : "blume2"] += kreis(x - 3 + rb() * 6, fuss - .75, .46);
  }
  for (let x = 14; x < B; x += 27) k.lampe += `M${x} ${fuss}v-4.4h1.3v.5h-.8V${fuss}Z`;
  return k;
})();

// Schneebank auf der Kaimauer (nur bei Schnee)
const SCHNEEBANK = (() => { const r = zufall(27); let d = `M0 ${H - 1.5}`; for (let x = 0; x < B; ) { const b = 4 + r() * 7; d += `q${f(b / 2)} ${f(-.5 - r() * .9)} ${f(b)} 0`; x += b; } return d + `V${H - 1.35}H0Z`; })();

const stadtBand = (b, id, oben, unten, grundton, dach, blass) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="${oben}"/><stop offset="1" stop-color="${unten}"/></linearGradient></defs>`
  + `<path fill="url(#${id})" d="${b.umriss}"/><path fill="#3d3428" opacity="${blass ? .05 : .075}" d="${b.schatten}"/><path fill="${dach}" d="${b.dach}"/>${b.patina ? `<path fill="#9fb5a7" d="${b.patina}"/><path fill="#fff" opacity=".2" d="${b.glanz}"/><path fill="none" stroke="#6f8c7e" stroke-width=".16" stroke-linecap="round" opacity=".7" d="${b.rippe}"/>` : ""}<path fill="#8f8475"${blass ? ' opacity=".3"' : ""} d="${b.tuer}"/><path fill="${blass ? "#e1dcd4" : "#d6cfc4"}" d="${b.fenster}"/><path fill="${blass ? "#f3e3bd" : "#f8dfa2"}" d="${b.licht}"/><path fill="none" stroke="#7d7265" stroke-width=".2" stroke-linecap="round" opacity="${blass ? .3 : .6}" d="${b.linie}"/>`;
export const ferne = v => `<path fill="${F[v].hu1}" d="${HUEGEL_FERN.d}"/>`;
export const huegelLage = v => `<path fill="${F[v].hu2}" d="${HUEGEL_NAH.d}"/><path fill="${F[v].tu1}" d="${HUEGEL_NAH.t[0]}"/><path fill="${F[v].tu2}" d="${HUEGEL_NAH.t[1]}"/>`;
export const fern = v => stadtBand(FERN, "a", "#cdc6bb", "#ddd7ce", "#d3ccc1", F[v].d1, true);
export const stadtLage = v => stadtBand(STADT, "b", "#b4ab9e", "#c8c0b5", "#bcb3a6", F[v].d2, false);
export const uferLage = v => { const c = F[v], kahl = v === "winter" || v === "schnee", p = (farbe, d) => d ? `<path fill="${farbe}" d="${d}"/>` : "";
  return p("#857d70", UFER.lampe) + `<path fill="#8a7d6e" stroke="#8a7d6e" stroke-width=".3" d="${UFER.stamm}"/>`
    + (kahl ? `<path fill="none" stroke="#7b6f63" stroke-width=".3" stroke-linecap="round" d="${UFER.kahl}"/>` + (v === "schnee" ? `<path fill="none" stroke="#fff" stroke-width=".26" stroke-linecap="round" transform="translate(-.1 -.24)" d="${UFER.kahl}"/>` : "") : p(c.ba, UFER.a) + p(c.bb, UFER.b) + p(c.bc, UFER.c) + p(c.bh, UFER.hell) + p(c.bch, UFER.chell))
    + p(c.bu, UFER.busch) + p(c.buh, UFER.buschhell) + p(c.wi, `M0 ${H - 2.05}H${B}v.5H0Z`) + (v === "fruehling" ? p("#fff4c2", UFER.blume1) + p("#f3a3ba", UFER.blume2) : v === "herbst" ? p("#d98a3d", UFER.blume1) + p("#b5532e", UFER.blume2) : "")
    + p("#a8a092", `M0 ${H}V${H - 1.6}H${B}V${H}Z`) + p(c.ka, `M0 ${H - 1.6}H${B}v.45H0Z`) + (v === "schnee" ? p("#fdfdfd", SCHNEEBANK) : ""); };
