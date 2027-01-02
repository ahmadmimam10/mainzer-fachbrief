// Was vom Himmel fällt: Regen, Schnee, Herbstlaub, Kirschblüten. Kleine SVG-Kacheln, die als Hintergrund gekachelt und nur per transform
// verschoben werden (läuft auf der Grafikkarte). Die Bewegung ist genau ein Kachelschritt, deshalb läuft sie nahtlos.
const f = n => +n.toFixed(1);
const zufall = seed => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const kachel = (w, h, innen) => `url("data:image/svg+xml,${`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'>${innen}</svg>`.replace(/[%#<>]/g, c => "%" + c.charCodeAt(0).toString(16).toUpperCase())}")`;
// Regen: jeder Tropfen ist ein feiner Strich mit kräftigerem unteren Ende
const regen = (w, h, n, seed, lang, dicke) => {
  const r = zufall(seed); let t = "";
  for (let i = 0; i < n; i++) {
    const l = lang * (.55 + r() * .7), x = 8 + r() * (w - 12), y = 2 + r() * (h - lang * 1.3 - 4), dx = -l * w / h, o = .16 + r() * .22;
    t += `<path d='M${f(x)} ${f(y)}l${f(dx)} ${f(l)}' stroke='#6d8498' stroke-width='${dicke}' stroke-linecap='round' opacity='${o.toFixed(2)}'/>`
      + `<path d='M${f(x + dx * .55)} ${f(y + l * .55)}l${f(dx * .45)} ${f(l * .45)}' stroke='#5a7389' stroke-width='${f(dicke * 1.15)}' stroke-linecap='round' opacity='${(o + .14).toFixed(2)}'/>`;
  }
  return kachel(w, h, t);
};
// Damit sich auch auf breiten Bildschirmen nichts sichtbar wiederholt, ist eine Kachel aus Schnee, Laub oder Blüten vier Felder breit (4 × b): In jedem liegt dieselbe
// Zeichnung, aber gedreht oder gespiegelt und in der Höhe versetzt (was unten hinausragt, kommt oben wieder herein), und nie stehen sich zwei Felder wie im Spiegel
// gegenüber. [Spiegelung x, y, Lage x in b, y in h]
const FELDER = [[1, 1, 0, 0], [-1, -1, 2, 1.62], [-1, 1, 3, .35], [1, -1, 3, 1.17]];
const felder = (b, h, defs, feld) => kachel(4 * b, h, `<defs>${defs}<g id='feld'>${feld}</g></defs>`
  + FELDER.flatMap(([sx, sy, dx, dy]) => (dy ? [dy, dy - 1] : [0]).map(q => `<use href='#feld' transform='translate(${dx * b} ${Math.round(q * h)})scale(${sx} ${sy})'/>`)).join(""));
// Schnee: weiche Flocken mit hellem Kern und zartem bläulichem Saum – so sind sie vor dem Himmel hell und vor dem hellen Papier noch zu sehen, ohne Umriss
const schnee = (w, h, n, seed, gr) => {
  const r = zufall(seed), verlauf = "<radialGradient id='s'><stop offset='.3' stop-color='#fff'/><stop offset='.56' stop-color='#f3f7fb'/><stop offset='.72' stop-color='#c9d6e3' stop-opacity='.62'/><stop offset='1' stop-color='#bccbdb' stop-opacity='0'/></radialGradient>"; let t = "";
  for (let i = 0; i < n; i++) t += `<circle cx='${f(8 + r() * (w - 16))}' cy='${f(8 + r() * (h - 16))}' r='${f(gr * (.5 + r()) * 1.55)}' fill='url(#s)' opacity='${(.78 + r() * .22).toFixed(2)}'/>`;
  return felder(w, h, verlauf, t);
};
// Blätter: jede Art als rechte und linke Hälfte (eine im Licht, eine im Schatten), dazu Adern und Stiel. Stielansatz bei 0/0, Spitze oben.
const ARTEN = {
  platane: { halb: "M0 0L1.3-.5Q3.2 .9 4.9 .7Q3.9-.6 3.7-1.7Q5.9-2 7.5-3.5Q6.1-3.6 5.4-4.3Q5.9-5.2 5.8-6.3Q4-6 2.7-5.1Q3.1-6.5 2.7-7.8Q1.9-7.6 1.3-7.9Q.8-9.4 0-10.6", ader: "M0 3.6Q.3 1.6 0 0V-8.6M0-.6L4.9-3.4M0-.6L-4.9-3.4M0-.2L2.9 .2M0-.2L-2.9 .2" },
  linde: { halb: "M0 0C1.5 1.3 4.6 .8 5.2-2C5.8-5 2.9-7.3 0-10.4", ader: "M0 3.8Q-.4 1.8 0 0V-8.4M0-1.2L3.4-3.1M0-3.4L2.8-5.4M0-1.2L-3.4-3.1M0-3.4L-2.8-5.4" },
  kirsche: { halb: "M0 0C2.9-1.5 3.9-5.6 0-10.8", ader: "M0 2.8Q.3 1.3 0 0V-9M0-2L2-3.8M0-2L-2-3.8M0-4.6L1.6-6.2M0-4.6L-1.6-6.2" },
};
const spiegel = d => d.replace(/([MLQCHV])([^MLQCHV]*)/g, (_, b, z) => { let i = 0; return b + (z.match(/-?\d*\.?\d+/g) || []).map(n => (i++ % 2 === 0 ? f(-n * 1) : +n)).join(" "); });
const LAUB = [["#e0a04a", "#c9822f", "#f0c27a"], ["#cf7440", "#b45a2b", "#e39a68"], ["#e6bd5c", "#cf9f3c", "#f5da94"], ["#b9583a", "#9c4429", "#d47f5f"], ["#d68a3a", "#b96f28", "#eab06c"]];   // Licht, Schatten, Adern
// Kirschblüte: einzelnes Blütenblatt mit Kerbe, am Grund dunkler
const BLUETEN = [["#fbdbe4", "#f3b3c5"], ["#f8cbd8", "#ee9fb6"], ["#fdeaf0", "#f6c4d2"]];
// Jede Form steht einmal in der Kachel; die Farben kommen von außen: fill = Licht, color = Schatten, stroke = Adern
const FORMEN = { ...Object.fromEntries(Object.entries(ARTEN).map(([n, a]) => [n, `<path d='${spiegel(a.halb)}Z' stroke='none'/><path d='${a.halb}Z' fill='currentColor' stroke='none'/><path d='${a.ader}' fill='none' stroke-width='.45' stroke-linecap='round'/>`])),
  bluete: "<path d='M0 0C-3.3-1.4-4-5-1.7-6.6L0-5.7L1.7-6.6C4-5 3.3-1.4 0 0Z'/><path d='M0 0C-1.2-.5-1.6-1.8-1.1-2.9L-.3-1.9L0-3.4L.3-1.9L1.1-2.9C1.6-1.8 1.2-.5 0 0Z' fill='currentColor'/>" };
// Laub und Blüten: n Stücke je Feld, jedes anders gedreht, verschieden groß und beim Trudeln perspektivisch verkürzt (vor allem quer zum Stiel); neue Stücke suchen sich
// die größte Lücke, auch über die Feld- und Kachelgrenzen hinweg.
const streuen = (b, h, n, seed, mass, arten, farben) => {
  const r = zufall(seed), w = 4 * b, rand = 11 * mass, da = [], gruppen = farben.map(() => "");
  const bilder = (x, y) => FELDER.map(([sx, sy, dx, dy]) => [sx * x + dx * b, sy * y + dy * h]), um = (a, c, g) => { const d = Math.abs(a - c) % g; return Math.min(d, g - d); }, weit = (p, q) => Math.hypot(um(p[0], q[0], w), um(p[1], q[1], h));
  for (let i = 0; i < n; i++) { let best, wert = -1;
    for (let k = 0; k < 24; k++) { const o = bilder(rand + r() * (b - 2 * rand), rand + r() * (h - 2 * rand)), d = Math.min(...da.flatMap(q => o.map(p => weit(p, q))), ...o.slice(1).map(p => weit(o[0], p))); if (d > wert) { wert = d; best = o; } }
    da.push(...best); const g = mass * (.75 + r() * .6), [x, y] = best[0];
    gruppen[(i * 2 + 1) % farben.length] += `<use href='#${arten[i % arten.length][0]}' transform='translate(${Math.round(x)} ${Math.round(y)})rotate(${Math.round(r() * 360)})scale(${[.55 + r() * .45, .82 + r() * .18].map(q => +(g * q).toFixed(2)).join(" ")})'/>`; }
  return felder(b, h, arten.map(a => `<g id='${a[0]}'>${FORMEN[a]}</g>`).join(""), gruppen.map((t, i) => `<g fill='${farben[i][0]}' color='${farben[i][1]}'${farben[i][2] ? ` stroke='${farben[i][2]}'` : ""}>${t}</g>`).join(""));
};
export const KACHELN = {
  regen1: regen(170, 680, 9, 2, 22, 1), regen2: regen(130, 520, 8, 9, 15, .75), regen3: regen(100, 400, 8, 14, 10, .55),
  schnee1: schnee(240, 480, 12, 4, 2.7), schnee2: schnee(170, 340, 14, 6, 1.7), schnee3: schnee(120, 240, 22, 8, 1),
  // Maße (4 × b, h) stehen auch in den Regeln von intro-einbauen.mjs (--kx, --ky)
  laub1: streuen(480, 1040, 12, 12, 1.7, ["platane", "linde", "kirsche"], LAUB), laub2: streuen(460, 960, 9, 17, 1.25, ["linde", "platane", "kirsche"], LAUB),
  bluete: streuen(480, 1000, 28, 23, 1.6, ["bluete"], BLUETEN),
};
