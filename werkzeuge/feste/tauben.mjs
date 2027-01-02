// Festmotiv Pfingsten: weiße Tauben statt der Möwen, die vorderste trägt einen Ölzweig. Sie fliegen dieselben Bahnen wie die Möwen der Seite
// (Klasse i-vogel, Regeln in intro-einbauen.mjs): ein paar Flügelschläge, dann gleiten, auf die Sonne zu.
const LICHT = "#fffdf8", GRUND = "#eceaee", SCHATTEN = "#cfced9", TIEF = "#b3b2c2";
// linker Flügel mit gerundeten Schwungfedern; der rechte ist sein Spiegelbild
const FLUEGEL = ["M15 6.2C12.9 3.4 9.7 1.9 6.3 2.3C4.2 2.6 2.2 3.8.9 5.7Q2.3 5.2 3.1 5.9Q4.5 5.5 5.2 6.5Q6.8 6.2 7.5 7.3Q9.2 7.1 9.9 8.2Q12.3 8 15 9.5Z", "M15 7.5C12.6 5.5 9.6 4.5 6.4 4.5C4.2 4.5 2.4 4.9.9 5.7Q2.3 5.2 3.1 5.9Q4.5 5.5 5.2 6.5Q6.8 6.2 7.5 7.3Q9.2 7.1 9.9 8.2Q12.3 8 15 9.5Z", "M3.1 5.9Q4.5 5.5 5.2 6.5Q5.6 5.6 6.6 5Q4.6 5.1 3.1 5.9ZM5.2 6.5Q6.8 6.2 7.5 7.3Q8 6.3 9.2 5.7Q6.9 5.6 5.2 6.5ZM7.5 7.3Q9.2 7.1 9.9 8.2Q10.5 7.2 12 6.7Q9.5 6.3 7.5 7.3Z"];
const spiegel = d => d.replace(/([MLQCZ])([^MLQCZ]*)/g, (_, b, z) => { let i = 0; return b + (z.match(/-?\d*\.?\d+/g) || []).map(n => (i++ % 2 ? +n : +(32 - n).toFixed(2))).join(" "); });
const fluegel = s => FLUEGEL.map((d, i) => `<path fill="${[LICHT, GRUND, SCHATTEN][i]}" d="${s > 0 ? d : spiegel(d)}"/>`).join("");
const zweig = `<path fill="none" stroke="#7d8f5c" stroke-width=".22" stroke-linecap="round" d="M14.4 6.1Q16.2 6.9 18.6 5.9"/><path fill="#8fa66a" d="M18.6 5.9q.9-.9 1.7-.5q-.4 .9-1.7 .5ZM17.6 6.3q.5 1 1.5 .9q-.2-.9-1.5-.9ZM17 6.4q.3-1.1 1.3-1.2q0 .9-1.3 1.2ZM14.6 6.2q-1.1 .5-1.7-.1q.8-.6 1.7 .1ZM15 6.3q-.4 1-1.4 .9q.3-.9 1.4-.9Z"/>`;
const TAUBE = mitZweig => `<path fill="${SCHATTEN}" d="M16 9.5L12.9 13.9Q14.3 15 16 15Q17.700 15 19.100 13.900Z"/><path fill="${LICHT}" d="M16 9.500L13.700 13.600Q14.800 14.300 16 14.300Q17.200 14.300 18.300 13.600Z"/><path fill="${TIEF}" d="M15.100 11L14.700 14.100L15 14.200L15.500 11.200ZM16.900 11L17.300 14.100L17 14.200L16.500 11.200Z"/>`
  + `<g class="v-l" style="transform-origin:14.9px 7.4px">${fluegel(1)}</g><g class="v-r" style="transform-origin:17.1px 7.4px">${fluegel(-1)}</g>`
  + `<path fill="${GRUND}" d="M16 5.200C17.900 5.200 18.700 7 18.400 9C18.100 11 17.100 12.300 16 12.300S13.900 11 13.600 9C13.300 7 14.100 5.200 16 5.200Z"/><path fill="${LICHT}" d="M16 5.200C17.500 5.200 18 6.800 17.700 8.600C17.400 10.200 16.800 11 16 11S14.600 10.200 14.300 8.600C14 6.800 14.500 5.200 16 5.200Z"/><circle cx="16" cy="4.700" r="1.550" fill="${LICHT}"/><path fill="#3d3a42" d="M15.100 4.500a.2 .2 0 1 0 .4 0a.2 .2 0 1 0-.4 0ZM16.500 4.500a.2 .2 0 1 0 .4 0a.2 .2 0 1 0-.4 0Z"/><path fill="#d9a07a" d="M15.700 5.100H16.300L16 6Z"/>${mitZweig ? zweig : ""}`;
// Bahnen wie die Möwen: Ziel (l, t in % der Logofläche), Größe, Startversatz in Logobreiten, Flugdauer, Vorlauf, Weg beim Scrollen
const BAHNEN = [
  { l: 12, t: 38, g: .15, x0: -1.25, y0: -.42, d: 15, v: -2, fx: "-40vw", fy: "-24vh" }, { l: 84, t: 36, g: .125, x0: 1.2, y0: -.5, d: 17, v: -8, fx: "42vw", fy: "-30vh" },
  { l: 20, t: 30, g: .11, x0: -.7, y0: -.78, d: 14, v: -5.5, fx: "-26vw", fy: "-44vh" }, { l: 78, t: 32, g: .135, x0: 1.45, y0: -.2, d: 18, v: -12.5, fx: "50vw", fy: "-18vh" },
];
export default {
  tauben: { wo: "vorn", teile: BAHNEN.map((b, i) => `<div class="f f-tauben i-vogel" style="left:${b.l}%;top:${b.t}%;--g:${b.g};--x0:${b.x0};--y0:${b.y0};--d:${b.d}s;--v:${b.v}s;--fx:${b.fx};--fy:${b.fy}"><svg viewBox="0 0 32 16">${TAUBE(!i)}</svg></div>`),
    css: `.intro[data-fest~="tauben"] .i-vogel:not(.f-tauben){display:none}` },
};
export const PROBE = TAUBE(true);
