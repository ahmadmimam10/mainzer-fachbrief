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
// Schnee: weiche Flocken mit hellem Kern und zartem bläulichem Saum – so sind sie vor dem Himmel hell und vor dem hellen Papier noch zu sehen, ohne Umriss
const schnee = (w, h, n, seed, gr) => {
  const r = zufall(seed); let t = "<defs><radialGradient id='s'><stop offset='.3' stop-color='#fff'/><stop offset='.56' stop-color='#f3f7fb'/><stop offset='.72' stop-color='#c9d6e3' stop-opacity='.62'/><stop offset='1' stop-color='#bccbdb' stop-opacity='0'/></radialGradient></defs>";
  for (let i = 0; i < n; i++) t += `<circle cx='${f(8 + r() * (w - 16))}' cy='${f(8 + r() * (h - 16))}' r='${f(gr * (.5 + r()) * 1.55)}' fill='url(#s)' opacity='${(.78 + r() * .22).toFixed(2)}'/>`;
  return kachel(w, h, t);
};
// Blätter: jede Art als rechte und linke Hälfte (eine im Licht, eine im Schatten), dazu Adern und Stiel. Stielansatz bei 0/0, Spitze oben.
const ARTEN = {
  platane: { halb: "M0 0L1.3-.5Q3.2 .9 4.9 .7Q3.9-.6 3.7-1.7Q5.9-2 7.5-3.5Q6.1-3.6 5.4-4.3Q5.9-5.2 5.8-6.3Q4-6 2.7-5.1Q3.1-6.5 2.7-7.8Q1.9-7.6 1.3-7.9Q.8-9.4 0-10.6", ader: "M0 3.6Q.3 1.6 0 0V-8.6M0-.6L4.9-3.4M0-.6L-4.9-3.4M0-.2L2.9 .2M0-.2L-2.9 .2" },
  linde: { halb: "M0 0C1.5 1.3 4.6 .8 5.2-2C5.8-5 2.9-7.3 0-10.4", ader: "M0 3.8Q-.4 1.8 0 0V-8.4M0-1.2L3.4-3.1M0-3.4L2.8-5.4M0-1.2L-3.4-3.1M0-3.4L-2.8-5.4" },
  kirsche: { halb: "M0 0C2.9-1.5 3.9-5.6 0-10.8", ader: "M0 2.8Q.3 1.3 0 0V-9M0-2L2-3.8M0-2L-2-3.8M0-4.6L1.6-6.2M0-4.6L-1.6-6.2" },
};
const spiegel = d => d.replace(/([MLQCHV])([^MLQCHV]*)/g, (_, b, z) => { let i = 0; return b + (z.match(/-?\d*\.?\d+/g) || []).map(n => (i++ % 2 === 0 ? f(-n * 1) : +n)).join(" "); });
const LAUB = [["#e0a04a", "#c9822f", "#f0c27a"], ["#cf7440", "#b45a2b", "#e39a68"], ["#e6bd5c", "#cf9f3c", "#f5da94"], ["#b9583a", "#9c4429", "#d47f5f"], ["#d68a3a", "#b96f28", "#eab06c"]];   // Licht, Schatten, Adern
const blatt = (art, [hell, dunkel, ader]) => { const a = ARTEN[art]; return `<path d='${spiegel(a.halb)}Z' fill='${hell}'/><path d='${a.halb}Z' fill='${dunkel}'/><path d='${a.ader}' fill='none' stroke='${ader}' stroke-width='.45' stroke-linecap='round'/>`; };
// Kirschblüte: einzelnes Blütenblatt mit Kerbe, am Grund dunkler
const BLUETEN = [["#fbdbe4", "#f3b3c5"], ["#f8cbd8", "#ee9fb6"], ["#fdeaf0", "#f6c4d2"]];
const bluetenblatt = ([hell, dunkel]) => `<path d='M0 0C-3.3-1.4-4-5-1.7-6.6L0-5.7L1.7-6.6C4-5 3.3-1.4 0 0Z' fill='${hell}'/><path d='M0 0C-1.2-.5-1.6-1.8-1.1-2.9L-.3-1.9L0-3.4L.3-1.9L1.1-2.9C1.6-1.8 1.2-.5 0 0Z' fill='${dunkel}'/>`;
// n Stück locker verteilt: jedes anders gedreht, verschieden groß und beim Trudeln perspektivisch verkürzt
const streuen = (w, h, n, seed, mass, zeichne) => {
  const r = zufall(seed); let t = "";
  for (let i = 0; i < n; i++) { const g = mass * (.75 + r() * .6), y = 18 + (i + r() * .8) / n * (h - 36); t += `<g transform='translate(${f(16 + r() * (w - 32))} ${f(y)}) rotate(${Math.round(r() * 360)}) scale(${g.toFixed(2)} ${(g * (.5 + r() * .5)).toFixed(2)})'>${zeichne(r, i)}</g>`; }
  return kachel(w, h, t);
};
const aus = (r, l) => l[Math.floor(r() * l.length)];
export const KACHELN = {
  regen1: regen(170, 680, 9, 2, 22, 1), regen2: regen(130, 520, 8, 9, 15, .75), regen3: regen(100, 400, 8, 14, 10, .55),
  schnee1: schnee(240, 480, 12, 4, 2.7), schnee2: schnee(170, 340, 14, 6, 1.7), schnee3: schnee(120, 240, 22, 8, 1),
  // große Kacheln, damit sich das Muster nicht sichtbar wiederholt; die Maße stehen auch in den Regeln von intro-einbauen.mjs (--kx, --ky)
  laub1: streuen(420, 840, 9, 12, 1.7, (r, i) => blatt(["platane", "linde", "kirsche"][i % 3], LAUB[(i * 2 + 1) % 5])), laub2: streuen(350, 700, 5, 17, 1.25, (r, i) => blatt(["linde", "platane", "kirsche"][i % 3], LAUB[i * 3 % 5])),
  bluete: streuen(380, 760, 17, 23, 1.6, r => bluetenblatt(aus(r, BLUETEN))),
};
