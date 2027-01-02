// Festmotive. Je Motiv: wo (himmel | vorn | stadt | ufer | wasser | buehne), teile (fertige Elemente mit class="f f-<name>"), css (eigene Regeln,
// Klassen beginnen mit f-<name>), kalender (o = Hintergrund im Fundstück-Kalender, m = Bild ohne die Hüllen f / f-h; k-ohne = zählt beim Einpassen nicht).
import { f, kreis, zufall, am, BUNT, FUSS, FUNKEL } from "./teile.mjs";

const lichterkette = (() => {
  // Die Lämpchen blinken in sechs Gruppen statt jedes für sich: 6 statt 115 laufende Animationen – sonst rechnete der Browser beim
  // Scrollen durchs Startbild bei jedem Bild über hundert Lämpchen neu (am Handy ruckelte das im Advent).
  let schnur = "", glimmen = ""; const gruppen = [[], [], [], [], [], []];
  const farben = ["#f6cf6a", "#f4a25a", "#fff1c2", "#f6cf6a"];
  for (let x = 14 + 27 * 12; x < 950; x += 27) {
    schnur += `M${x + .65} 54.200q13.500 3.600 27 0`;
    for (let i = 1; i <= 5; i++) { const t = i / 6, bx = x + .65 + 27 * t, by = 54.2 + 2 * t * (1 - t) * 3.6 + .5;
      glimmen += `<circle cx="${f(bx)}" cy="${f(by)}" r="1.500" fill="${farben[i % 4]}" opacity=".22"/>`;
      gruppen[(x + i * 7) % 6].push(`<circle cx="${f(bx)}" cy="${f(by)}" r=".8" fill="${farben[i % 4]}"/>`); }
  }
  return `<g class="f f-lichterkette"><path fill="none" stroke="#6b6156" stroke-width=".26" d="${schnur}"/>${glimmen}${gruppen.map((g, n) => `<g class="f-birne" style="animation-delay:${f(-n * .53)}s">${g.join("")}</g>`).join("")}</g>`;
})();
// Tannenbaum: vier Stufen mit geschwungenem Saum, Lichterschweif, Kugeln mit Glanz, Stern mit Schein, zwei Geschenke
const tannenbaum = (() => {
  const stufe = (oben, unten, w, farbe) => `<path fill="${farbe}" d="M0 ${oben}L${w} ${unten}${`q${f(-w / 4)} 1.300 ${f(-w / 2)} 0`.repeat(4)}Z"/>`;
  const kugeln = [[-1.2, -15.6, 0], [1.8, -12, 1], [-2.6, -10.4, 2], [3.4, -7.4, 3], [-.6, -7, 1], [-4.4, -5.6, 0], [5.2, -3.6, 2], [1.4, -3, 0], [-2.8, -2.4, 3], [-6.4, -2.6, 1]];
  const farben = ["#e9506b", "#f4c542", "#8ec5f0", "#fdfcf9"];
  return `<g class="f f-tannenbaum" transform="translate(556 ${FUSS}) scale(1.02)"><ellipse cx="0" cy="0" rx="9" ry=".7" fill="#000" opacity=".1"/><path fill="#7a5a3c" d="M-.9 -2.600h1.800V0H-.9Z"/>`
    + stufe(-13, -2.6, 9.6, "#356f49") + stufe(-16.6, -6.6, 7.8, "#3f7a52") + stufe(-19.6, -10.6, 6, "#47875c") + stufe(-22, -14.6, 4.2, "#52946a")
    + `<path fill="#000" opacity=".12" d="M0 -22L4.200 -14.600q-1.050 1.300 -2.100 0L7.800 -6.600q-1.950 1.300 -3.900 0L9.600 -2.600q-2.400 1.300 -4.800 0q-2.400 1.300 -4.800 0Z"/>`
    + `<path fill="none" stroke="#f6d77a" stroke-width=".3" stroke-linecap="round" d="M-2.600 -16.200Q.4 -14.400 3 -16.600M-4.600 -11Q.6 -8.200 5.400 -11.600M-6.400 -6.200Q.8 -3 7.400 -6.800"/>`
    + kugeln.map(([x, y, c], i) => `<circle class="f-birne" cx="${x}" cy="${y}" r=".62" fill="${farben[c]}" style="animation-delay:${-i * .37}s"/><circle cx="${f(x - .2)}" cy="${f(y - .2)}" r=".2" fill="#fff" opacity=".8"/>`).join("")
    + `<circle class="f-glimm" cx="0" cy="-23.200" r="3.200" fill="#f8e08e" opacity=".35"/><path class="f-blink" fill="#f4c542" d="M0 -26l.75 1.700 1.850 .2-1.400 1.250.4 1.850L0 -21.900l-1.600 .900.4-1.850-1.400-1.250 1.850-.2Z"/>`
    + `<path fill="#d6243a" d="M5.400 -2.200h3.200V0H5.400Z"/><path fill="#f4c542" d="M6.750 -2.200h.5V0h-.5ZM5.400 -1.350h3.200v.45H5.400Z"/><path fill="#4f8fd0" d="M-8.600 -1.700h2.600V0h-2.600Z"/><path fill="#fdfcf9" d="M-7.500 -1.700h.45V0h-.45Z"/></g>`;
})();
// Maibaum: Birkenstamm mit Krone, Kranz mit Blüten, bunte Bänder im Wind
const maibaum = `<g class="f f-maibaum" transform="translate(556 ${FUSS})"><ellipse cx="0" cy="0" rx="3" ry=".4" fill="#000" opacity=".1"/><path fill="#f1ede4" stroke="#b9b1a3" stroke-width=".12" d="M-.5 -27h1V0h-1Z"/><path fill="none" stroke="#6b6156" stroke-width=".22" stroke-linecap="round" d="M-.5 -4h.6M.5 -8h-.5M-.5 -12.500h.7M.5 -17h-.6M-.5 -20.500h.5"/><g class="f-krone"><path fill="#6fa55f" d="${kreis(0, -29.4, 2.2)}${kreis(-1.8, -27.6, 1.6)}${kreis(1.9, -27.8, 1.5)}"/><path fill="#93c57f" d="${kreis(-.6, -30.2, 1.1)}${kreis(1.6, -28.4, .7)}"/></g><ellipse cx="0" cy="-21.500" rx="4.600" ry="1.400" fill="none" stroke="#4f8f4c" stroke-width="1.100"/><path fill="#fdfcf9" d="${kreis(-4.4, -21.3, .45)}${kreis(4.4, -21.3, .45)}${kreis(0, -20.200, .45)}"/><path fill="#e9506b" d="${kreis(-2.4, -20.500, .45)}${kreis(2.4, -20.500, .45)}"/><g class="f-baender" fill="none" stroke-width=".65" stroke-linecap="round"><path stroke="#e9506b" d="M-4.200 -21q-1.800 4.600.200 8.600q1.200 2.600-.400 4.600"/><path stroke="#6fb0e6" d="M-2.200 -20.300q-1 4.400.400 8.200q.800 2.400-.200 4.400"/><path stroke="#f4c542" d="M2.200 -20.300q1 4.400-.400 8.200q-.800 2.400.200 4.400"/><path stroke="#fdfcf9" d="M4.200 -21q1.800 4.600-.200 8.600q-1.200 2.600.400 4.600"/><path stroke="#8ccf7e" d="M0 -20.100q.6 4.200-.300 8q-.5 2.200.3 4.200"/></g></g>`;
// Riesenrad mit Lichtern am Kranz und Kassenhäuschen
const riesenrad = (() => {
  const cx = 754, cy = 41.5, r = 13.5; let sp = "", go = "", li = "";
  for (let i = 0; i < 12; i++) {
    const w = i * Math.PI / 6, x = cx + Math.cos(w) * r, y = cy + Math.sin(w) * r, w2 = w + Math.PI / 12;
    sp += `M${cx} ${cy}L${f(x)} ${f(y)}`;
    go += `<circle cx="${f(x)}" cy="${f(y)}" r="1.450" fill="${["#e9506b", "#f4c542", "#6fb0e6", "#fdfcf9"][i % 4]}" stroke="#6b6156" stroke-width=".2"/><circle cx="${f(x - .4)}" cy="${f(y - .4)}" r=".4" fill="#fff" opacity=".6"/>`;
    li += `<circle class="f-birne" cx="${f(cx + Math.cos(w2) * r)}" cy="${f(cy + Math.sin(w2) * r)}" r=".42" fill="#f6cf6a" style="animation-delay:${f(-i * .14)}s"/>`;
  }
  return `<g class="f f-riesenrad"><path fill="none" stroke="#857d70" stroke-width=".8" stroke-linecap="round" d="M${cx} ${cy}L${cx - 6.5} ${FUSS}M${cx} ${cy}L${cx + 6.5} ${FUSS}M${cx - 8} ${FUSS}h16"/><g class="f-rad"><path fill="none" stroke="#8a8276" stroke-width=".4" d="${sp}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#6f675c" stroke-width=".8"/><circle cx="${cx}" cy="${cy}" r="${r - 2.3}" fill="none" stroke="#9c9488" stroke-width=".3"/>${li}${go}</g><circle cx="${cx}" cy="${cy}" r="1.500" fill="#c8102e"/><circle cx="${cx}" cy="${cy}" r=".55" fill="#f4c542"/><path fill="#fdfcf9" stroke="#857d70" stroke-width=".15" d="M${cx + 8.6} ${FUSS - 3.4}h4v3.400h-4Z"/><path fill="#d6243a" d="M${cx + 8.1} ${FUSS - 3.4}l2.500-1.700 2.500 1.700Z"/><path fill="#7f8f99" d="M${cx + 9.5} ${FUSS - 2.6}h2.200v1.200h-2.200Z"/></g>`;
})();
const fahne = `<g class="f f-fahne"><ellipse cx="556" cy="${FUSS}" rx="2" ry=".3" fill="#000" opacity=".1"/><path fill="#b9b1a3" d="M555.700 37h.6v21.400h-.6Z"/><circle cx="556" cy="36.800" r=".5" fill="#f4c542"/><g class="f-wehen"><path fill="#1c1b1a" d="M556.300 37.800q2.400-.9 4.800 0t4.800 0v1.900q-2.400.9-4.800 0t-4.800 0Z"/><path fill="#d6243a" d="M556.300 39.700q2.400-.9 4.800 0t4.800 0v1.900q-2.400.9-4.800 0t-4.800 0Z"/><path fill="#f4c542" d="M556.300 41.600q2.400-.9 4.800 0t4.800 0v1.900q-2.400.9-4.800 0t-4.800 0Z"/><path fill="#000" opacity=".12" d="M558.700 37.350q1.200 .3 2.400 .45v5.700q-1.200 -.15 -2.400 -.45ZM563.500 38.250q1.200 0 2.400 -.45v5.700q-1.200 .45 -2.400 .45Z"/></g></g>`;
const schultuete = (x, farbe, dunkel, kraus, neig) => `<g transform="translate(${x} ${FUSS}) scale(1.45) rotate(${neig})"><path fill="${farbe}" d="M0 0l-3.300-11.600h6.600Z"/><path fill="${dunkel}" d="M0 0l1.300-11.600h2Z"/><path fill="none" stroke="#fff" stroke-width=".35" opacity=".85" d="M-2.200 -8l1.100.800 1.100-.800 1.100.800 1.100-.800M-1.300 -4.600l.7.500.6-.5.7.5.6-.5"/><path fill="#fff" opacity=".9" d="${kreis(-1.6, -9.8, .35)}${kreis(.3, -6.200, .32)}${kreis(1.700, -10, .3)}${kreis(-.2, -2.600, .26)}"/><path fill="${kraus}" d="${kreis(-2.2, -12.3, 1.5)}${kreis(0, -13, 1.8)}${kreis(2.2, -12.3, 1.5)}${kreis(-1, -13.800, 1.1)}${kreis(1.2, -13.900, 1)}"/><path fill="#f4c542" d="M-3.400 -11.900h6.800v.800h-6.800ZM3 -11.500l1.900-1.100v2.200ZM3 -11.500l1.700 1.900-1.900-.600Z"/></g>`;

export default {
  lichterkette: { wo: "ufer", teile: [lichterkette] },
  tannenbaum: { wo: "ufer", teile: [tannenbaum] },
  maibaum: { wo: "ufer", teile: [maibaum] },
  riesenrad: { wo: "ufer", teile: [riesenrad] },
  fahne: { wo: "ufer", teile: [fahne] },
  schultuete: { wo: "ufer", teile: [`<g class="f f-schultuete">${schultuete(561, "#e9506b", "#c93a57", "#f8c7d2", 14)}${schultuete(706, "#4f8fd0", "#3a76b5", "#cfe4f6", -12)}</g>`] },
};
