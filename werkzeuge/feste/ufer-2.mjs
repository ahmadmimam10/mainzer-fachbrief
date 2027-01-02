// Festmotive. Je Motiv: wo (himmel | vorn | stadt | ufer | wasser | buehne), teile (fertige Elemente mit class="f f-<name>"), css (eigene Regeln,
// Klassen beginnen mit f-<name>), kalender (o = Hintergrund im Fundstück-Kalender, m = Bild ohne die Hüllen f / f-h; k-ohne = zählt beim Einpassen nicht).
import { f, kreis, zufall, am, BUNT, FUSS, FUNKEL } from "./teile.mjs";

// Kürbisse mit Rippen, Glanz, Stiel und Ranke; die großen als Laternen mit glimmendem Gesicht
const kuerbis = (x, g, gesicht) => am(x, FUSS, g, `<ellipse cx="0" cy="0" rx="2.200" ry=".3" fill="#000" opacity=".12"/><path fill="#d9741f" d="${kreis(-1, -1.25, 1.1, 1.25)}${kreis(1, -1.25, 1.1, 1.25)}"/><path fill="#e8862c" d="${kreis(0, -1.25, 1.25, 1.32)}"/><path fill="#f4a04a" opacity=".7" d="${kreis(-.35, -1.6, .35, .7)}"/><path fill="none" stroke="#c96a1e" stroke-width=".14" d="M-.75 -2.300q-.5 1.050 0 2.100M.75 -2.300q.5 1.050 0 2.100"/><path fill="#6f8f4e" d="M-.25 -2.500q.1 -.7 .7 -.9l.2 .4q-.4 .2 -.4 .6Z"/><path fill="none" stroke="#6f8f4e" stroke-width=".13" stroke-linecap="round" d="M.4 -3.200q.9 -.4 1.300 .2q.3 .5 -.2 .6"/>`
  + (gesicht ? `<path class="f-glimm" fill="#ffe27a" d="M-1 -1.500l.45-.65.45.65ZM.1 -1.500l.45-.65.45.65ZM-.95 -.95h1.900l-.35.6-.3-.3-.3.300-.3-.3-.3.300Z"/>` : ""));
// Laternenumzug: Kinder mit Mütze, Schal und Laterne am Stab; jedes wippt leicht im Gehen, die Laternen pendeln und glimmen
const laternen = (() => {
  const r = zufall(41), maentel = ["#6b7fa3", "#a35d5d", "#5f8a6e", "#8a6b4f", "#7a6a9a", "#c08a3e"], muetzen = ["#d6243a", "#f4c542", "#3f7a52", "#4f8fd0", "#e9506b"], lichter = ["#f6b44a", "#ee7b52", "#f3d36a", "#f29a8a"];
  const kind = (x, g, i) => {
    const s = r() < .5 ? -1 : 1, mantel = maentel[i % maentel.length], muetze = muetzen[(i * 2 + 1) % muetzen.length], licht = lichter[i % lichter.length], rund = r() < .55;
    const lat = rund
      ? `<path fill="${licht}" stroke="#a8693a" stroke-width=".08" d="${kreis(0, 1.8, 1.15, 1.3)}"/><path fill="none" stroke="#fff" stroke-width=".1" opacity=".5" d="M-.5 .6q-.5 1.200 0 2.400M.5 .6q.5 1.200 0 2.400"/><path fill="#6b4a2c" d="M-.5 .35h1v.3h-1ZM-.5 2.950h1v.3h-1Z"/>`
      : `<path fill="${licht}" stroke="#a8693a" stroke-width=".08" d="M-.95 .6h1.900l.3 1.200-.3 1.200h-1.900l-.3-1.200Z"/><path fill="none" stroke="#a8693a" stroke-width=".08" d="M-.3 .6v2.400M.3 .6v2.400"/><path fill="#6b4a2c" d="M-.95 .35h1.900v.3h-1.900ZM-.95 2.950h1.900v.3h-1.900Z"/>`;
    return `<g class="f-kind" style="animation-delay:${f(-r() * 1.2)}s">` + am(x, FUSS, g,
      `<ellipse cx="0" cy="0" rx="1.500" ry=".22" fill="#000" opacity=".14"/><path fill="#3d3934" d="${kreis(-.5, -.05, .5, .2)}${kreis(.55, -.05, .5, .2)}"/><path fill="${mantel}" d="M-1.150 -.1Q-1.250 -2.300 -.65 -3.100h1.300Q1.250 -2.300 1.150 -.1Z"/><path fill="#000" opacity=".12" d="M.2 -3.100h.45Q1.250 -2.300 1.150 -.1H.5Z"/><circle cx="0" cy="-3.850" r=".85" fill="#e8c9a8"/><path fill="${muetze}" d="M-.9 -4.050a.9 .9 0 0 1 1.800 0Z"/><circle cx="0" cy="-5" r=".3" fill="#fdfcf9"/><path fill="none" stroke="${muetze}" stroke-width=".34" stroke-linecap="round" d="M-.6 -3.050h1.200M${s * .5} -3.050l${s * .25} .9"/><path fill="none" stroke="${mantel}" stroke-width=".42" stroke-linecap="round" d="M${s * .5} -2.500L${s * 1.5} -3.500"/><path fill="none" stroke="#7a6a58" stroke-width=".14" stroke-linecap="round" d="M${s * 1.3} -3.200L${s * 2.7} -5.700"/><g transform="translate(${s * 2.7} -5.700)"><g class="f-pendel"><path stroke="#7a6a58" stroke-width=".1" d="M0 0v.4"/><circle class="f-glimm" cx="0" cy="1.800" r="2.700" fill="${licht}" opacity=".24"/>${lat}<ellipse cx="0" cy="1.900" rx=".42" ry=".7" fill="#fff6d0" opacity=".8"/></g></g>`) + `</g>`;
  };
  return `<g class="f f-laternen">${[528, 539, 550, 561, 572, 583, 694, 705, 716, 727, 738, 749].map((x, i) => kind(x + r() * 2, 1.2 + r() * .5, i)).join("")}</g>`;
})();
// Ostern: gemusterte Eier zwischen Grasbüscheln, ein sitzender Hase mit zuckenden Ohren
const ostern = (() => {
  const r = zufall(77), EI = "M0 -1.900C1.100 -1.900 1.500 -.6 1.500 .3C1.500 1.300 .8 1.900 0 1.900C-.8 1.900 -1.500 1.300 -1.500 .3C-1.500 -.6 -1.100 -1.900 0 -1.900Z";
  const muster = [`<path fill="none" stroke="#fff" stroke-width=".3" d="M-1.450 .1Q0 .9 1.450 .1"/><path fill="none" stroke="#fff" stroke-width=".22" opacity=".8" d="M-1.200 -.8l.6.5.6-.5.6.5.6-.5"/>`,
    `<path fill="#fff" opacity=".9" d="${kreis(-.6, -.6, .28)}${kreis(.6, -.3, .28)}${kreis(-.2, .7, .28)}${kreis(.7, 1, .22)}"/>`,
    `<path fill="none" stroke="#fff" stroke-width=".3" d="M-1.400 -.5h2.800M-1.500 .6h3"/><path fill="#fff" opacity=".85" d="${kreis(0, .05, .22)}"/>`];
  let eier = "", gras = "";
  for (const x of [528, 536, 544, 566, 574, 582, 590, 690, 698, 722, 730, 738, 747, 755]) {
    const ex = x + r() * 2, c = BUNT[Math.floor(r() * BUNT.length)];
    eier += `<g transform="translate(${f(ex)} ${f(FUSS - 1.5)}) rotate(${Math.round(r() * 30 - 15)}) scale(${f(.85 + r() * .3)})"><path fill="${c}" d="${EI}"/>${muster[Math.floor(r() * 3)]}<ellipse cx="-.55" cy="-.9" rx=".3" ry=".55" fill="#fff" opacity=".4" transform="rotate(-20 -.55 -.9)"/></g>`;
    gras += `M${f(ex - 1.8)} ${FUSS}q.2 -1.200 -.3 -1.900M${f(ex - 1.3)} ${FUSS}q.3 -1 .9 -1.500M${f(ex + 1.5)} ${FUSS}q-.1 -1.100 .5 -1.800`;
  }
  const hase = `<g class="f-hoppel"><ellipse cx="0" cy="0" rx="3.600" ry=".4" fill="#000" opacity=".12"/><circle cx="3.300" cy="-1.600" r=".8" fill="#fdfcf9"/><ellipse cx="1" cy="-1.900" rx="2.400" ry="1.900" fill="#c4a98a"/><ellipse cx="-.8" cy="-2.600" rx="1.600" ry="2.100" fill="#c4a98a" transform="rotate(-12 -.8 -2.600)"/><ellipse cx="-1.200" cy="-2" rx=".9" ry="1.300" fill="#dcc7ad"/><ellipse cx="1.600" cy="-.3" rx="1.500" ry=".42" fill="#b3977a"/><ellipse cx="-2" cy="-.35" rx=".9" ry=".4" fill="#b3977a"/><g class="f-ohren"><ellipse cx="-.9" cy="-7.300" rx=".42" ry="1.700" fill="#b3977a" transform="rotate(20 -.9 -7.300)"/><ellipse cx="-1.700" cy="-7.500" rx=".45" ry="1.750" fill="#c4a98a" transform="rotate(6 -1.700 -7.500)"/><ellipse cx="-1.700" cy="-7.400" rx=".2" ry="1.200" fill="#eab8bf" transform="rotate(6 -1.700 -7.400)"/></g><ellipse cx="-2" cy="-5.200" rx="1.350" ry="1.100" fill="#c4a98a"/><circle cx="-2.500" cy="-5.400" r=".22" fill="#3d3934"/><circle cx="-3.300" cy="-5" r=".18" fill="#d98a94"/><path fill="none" stroke="#8a7460" stroke-width=".08" d="M-3.200 -4.800l-.9 .1M-3.200 -4.700l-.8 .4"/></g>`;
  return `<g class="f f-ostern">${eier}<path fill="none" stroke="#6fa55f" stroke-width=".22" stroke-linecap="round" d="${gras}"/>${am(710, FUSS, 1.5, hase)}</g>`;
})();
const schneemann = `<g class="f f-schneemann" transform="translate(708 ${FUSS}) scale(1.55)"><ellipse cx="0" cy="0" rx="3" ry=".35" fill="#7f93a6" opacity=".25"/><g fill="#fdfdfd" stroke="#b3c0cc" stroke-width=".16"><circle cx="0" cy="-2.100" r="2.300"/><circle cx="0" cy="-5.400" r="1.700"/><circle cx="0" cy="-7.900" r="1.250"/></g><path fill="#c9d6e2" opacity=".55" d="M1.100 -4.100a2.300 2.300 0 0 1 0 4a3.200 2.300 0 0 0 0-4ZM.8 -6.900a1.700 1.700 0 0 1 0 3a2.400 1.700 0 0 0 0-3ZM.6 -9a1.250 1.250 0 0 1 0 2.200a1.800 1.250 0 0 0 0-2.200Z"/><path fill="#3d3934" d="M-1.500 -9h3v.45h-3ZM-1 -11.100h2v2.100h-2Z"/><path fill="#d6243a" d="M-1 -9.550h2v.5h-2Z"/><path fill="#e8862c" d="M0 -7.900l2.100.4-2.100.35Z"/><path fill="none" stroke="#d6243a" stroke-width=".55" stroke-linecap="round" d="M-1.150 -6.800Q0 -6.300 1.150 -6.800"/><path class="f-schal" fill="none" stroke="#d6243a" stroke-width=".5" stroke-linecap="round" d="M.9 -6.700l.6 1.700"/><path fill="none" stroke="#7a6a58" stroke-width=".22" stroke-linecap="round" d="M-1.600 -5.600l-2.300-1.300M-3.300 -6.550l-.2-.8M-3.300 -6.550l-.8.1M1.600 -5.600l2.300-1.400M3.300 -6.600l.2-.8M3.300 -6.600l.8.1"/><path fill="#3d3934" d="${kreis(-.45, -8.150, .16)}${kreis(.45, -8.150, .16)}${kreis(0, -5.900, .18)}${kreis(0, -4.900, .18)}${kreis(0, -2.900, .2)}${kreis(0, -1.600, .2)}"/><path fill="none" stroke="#3d3934" stroke-width=".12" stroke-linecap="round" d="M-.5 -7.350q.5 .35 1 0"/></g>`;

export default {
  kuerbisse: { wo: "ufer", teile: [`<g class="f f-kuerbisse">${kuerbis(545, 1.9, true)}${kuerbis(552.5, 1.25)}${kuerbis(568.5, 1.55, false)}${kuerbis(577, 2.1, true)}${kuerbis(697.5, 1.4)}${kuerbis(708, 2, true)}${kuerbis(716.5, 1.2)}</g>`] },
  laternen: { wo: "ufer", teile: [laternen] },
  ostern: { wo: "ufer", teile: [ostern] },
  schneemann: { wo: "ufer", teile: [schneemann] },
};
