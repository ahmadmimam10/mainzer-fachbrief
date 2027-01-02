// Tagesansichten: Werktags zeigt das Startbild nicht die ganze Stadt, sondern wenige Wahrzeichen, dafür größer und mit Luft dazwischen. Jeden Tag
// stehen andere da; am Wochenende und an Feiertagen kommt die Gesamtansicht (index.mjs). Welche Ansicht wann dran ist, entscheidet intro-einbauen.mjs.
//
// Maße: Einheiten des Stadtbands ab der Bildmitte (0 = Mitte des Logos). [Stück, linke Kante, Maßstab, Höhe] – Fuß immer auf y 57,6.
//   p1–p5   PC (Querformat ab 1000 Bildpunkten Breite): links und rechts vom Logo je ein Wahrzeichen. Sichtbar sind rund ±140 (kleine Fenster) bis ±181 (Full-HD).
//   h1–h10  Handy und Hochformat: links ein Wahrzeichen, rechts die Bonifaziustürme. Sichtbar sind rund ±73, auf Tablets und schmalen Fenstern bis ±125.
//   hh      Handy, wenn das Fundstück auf einem der kleinen Häuser neben dem Logo sitzt: dann sind sie das Wahrzeichen.
//   hs      Handy ohne Wahrzeichen: für hohen Festschmuck am Ufer (Riesenrad, Maibaum …), den Baukran und – mit verschobenen Hügeln (hf) – alles auf dem Hügel.
// Fest bleiben die Bonifaziustürme mit den Häusern an ihrem Fuß und am PC die kleinen Häuser links vom Logo: Dort sitzen Fundstücke.
import { teile as L, spiegel as sL } from "./links.mjs";
import peter, { spiegel as sPeter } from "./peter.mjs";
import schloss, { spiegel as sSchloss } from "./schloss.mjs";
import christus, { spiegel as sChristus } from "./christuskirche.mjs";
import { teile as HL, spiegel as sHL } from "./haeuser-links.mjs";
import quintin, { spiegel as sQuintin } from "./quintin.mjs";
import { teile as HR, spiegel as sHR } from "./haeuser-rechts.mjs";
import { teile as HO, spiegel as sHO } from "./holzturm.mjs";
import { teile as ST, spiegel as sST } from "./stephan.mjs";
import { teile as RE, spiegel as sRE } from "./rechts.mjs";
import { zeile } from "./rand.mjs";
import uferBild from "./ufer.mjs";
import wasserBild from "./wasser.mjs";

const M = 640, FUSS = 57.6, r2 = n => Math.round(n * 100) / 100;
/** Stücke: Zeichnung, Lage im Band der Gesamtansicht (von–bis) und die Flächen fürs Spiegelbild */
const STUECK = {
  bruecke: [L.bruecke, 338, 424, sL], theater: [L.theater, 424, 450.5, sL], peter: [peter, 462, 484, sPeter], schloss: [schloss, 486, 530, sSchloss], christus: [christus, 536, 564, sChristus],
  giebelL: [HL.giebelhaus, 564, 573, sHL], walmL: [HL.walmhaus, 573, 584, sHL], zeileL: [HL.zeileLinks, 584, 604, sHL], zeileR: [HL.zeileRechts, 670, 690, sHL],
  quintin: [quintin, 690, 706, sQuintin], giebelR: [HR.giebelhaus, 706, 721, sHR], flachR: [HR.zwischenbau, 721, 728, sHR], walmR: [HR.walmhaus, 728, 740, sHR], fachwerk: [HR.fachwerkhaus, 740, 748, sHR],
  holzturm: [HO.holzturm, 760, 769.2, sHO], rathaus: [HO.rathaus, 771, 799, sHO.filter(([c]) => c !== "#f0d79b")], stephan: [ST.stephan, 785.7, 822.3, sST], altstadt: [ST.altstadt, 800, 836, sST], zitadelle: [ST.zitadelle, 838, 866, sST],
  eisenturm: [RE.eisenturm, 868, 880, sRE], suedbruecke: [RE.suedbruecke, 905, 990, sRE],
};
const TUERME = [["#b2bbcf", [[707, 8.6], [720.8, 8.6], [720.8, 57.6], [707, 57.6]]], ["#c0c7d7", [[724.2, 14.4], [736.7, 14.4], [736.7, 57.6], [724.2, 57.6]]]];
/** Gruppen, an denen Bewegtes und Fundstücke hängen: Name → Stück, dessen Versatz gilt (data-haus in leben.mjs, platz in den Fundstücken) */
const GRUPPEN = { christus: "christus", quintin: "quintin", peter: "peter", stephan: "stephan", rathaus: "rathaus", links: "walmL", rechts: "walmR" };

// ---------------------------------------------------------------------------------------------------------------------------------------------
// PC
// ---------------------------------------------------------------------------------------------------------------------------------------------
const P1 = "platane1", P2 = "platane2", P3 = "platane3", LI = "linde", KI = "kirsche", PA = "pappel";
/** neben dem Logo und am Fuß der Türme: Platz und Maßstab wie in der Gesamtansicht */
const PC_FEST = [["giebelL", -76], ["walmL", -67], ["zeileL", -56], ["zeileL", -36], ["zeileR", 10], ["zeileR", 30], ["zeileR", 45.8], ["giebelR", 66], ["flachR", 81], ["walmR", 88]];
const PC_UFER = { baeume: [[P3, -232], [LI, -212], [P1, -196], [KI, -184, .95], [P2, -147, .95], [LI, -139, .9], [LI, -79.6, .84], [P2, -59.8, .96], [P1, -50.6, .98], [P3, -42], [P3, 46, 1.02], [KI, 89.3, .86], [LI, 103.6, .84], [P3, 153.6, .95], [KI, 172, .95], [P1, 186], [LI, 200], [P2, 214], [P3, 236]],
  dinge: { laterne: [-206, -152, -113.4, -84, -46, 51.6, 107, 158, 192], bank: [-190, -131, -99, -55.2, 97, 131, 166, 179], busch: [-178, -158, -126, -104, -64.7, 54.4, 100.8, 121, 139, 162, 205], hecke: [-172, -120, -94, -82, 72, 78.6, 112, 126, 146], beet: [-137, -108, 91.5, 134], poller: [-160, -48, 59, 148] },
  ringe: [-140, -63, 50, 89, 138], treppen: [-166, 117], pegel: [-43.4], kilometer: [-144] };
const RAND_L = [["scheune", 0, "putz"], ["baum", -.6], ["giebel", -.4, "ocker"], ["giebel", .3, "taube", 1.04], ["baum", -.4, , 1.1], ["gruender", -.4, "rose"], ["winzer", .2, "putz"]], RAND_R = [["winzer", 0, "ocker"], ["baum", -.6], ["giebel", -.3, "salbei"], ["giebel", .3, "putz", 1.05], ["scheune", .4, "rose"], ["baum", -.6, , 1.1], ["gruender", -.4, "putz"]];
const pc = (...vorn) => ({ vorn: [...vorn, ...PC_FEST], ufer: PC_UFER, ruhe: [-50, 50], tuerme: 0 });
// ---------------------------------------------------------------------------------------------------------------------------------------------
// Handy: die Türme rücken näher ans Logo
// ---------------------------------------------------------------------------------------------------------------------------------------------
const H_DX = -27, H_FEST = [["zeileL", -38], ["zeileL", -20], ["zeileR", 2], ["zeileR", 20.6], ["giebelR", 66 + H_DX], ["flachR", 81 + H_DX], ["walmR", 88 + H_DX], ["fachwerk", 79], { zeile: RAND_R, x: 92, licht: "links" }];
const H_UFER = { baeume: [[P1, -116], [LI, -104, .9], [P3, -80], [KI, -29.6, .84], [P3, 24.4, .86], [KI, 62.4, .8], [LI, 76.6, .8], [P2, 104, .9], [P3, 116]],
  dinge: { laterne: [-77, -33.4, 27.6, 74], bank: [-92, -54, 34.6], busch: [-98, -71, -47, -36, 32, 41, 50, 70, 90], hecke: [-64, -42, 44, 54], beet: [-60, 66], poller: [-66, 37] }, ringe: [-58, 46], treppen: [], pegel: [], kilometer: [] };
const handy = (...vorn) => ({ vorn: [{ zeile: RAND_L, x: -138 }, ...vorn, ...H_FEST], ufer: H_UFER, ruhe: [-40, 40], tuerme: H_DX });

export const SICHTEN = {
  p1: pc({ zeile: [["scheune", 0, "putz"], ["baum", -.7], ["giebel", -.5, "ocker"], ["giebel", .3, "salbei", 1.05], ["baum", -.5, , 1.1], ["gruender", -.3, "rose"]], x: -176 }, ["christus", -121, 1.3], ["holzturm", 110, 1.35], ["rathaus", 128, 1.15], { zeile: RAND_R, x: 176, licht: "links" }),
  p2: pc({ zeile: [["gruender", 0, "putz"], ["baum", -.6], ["giebel", -.3, "rose"], ["giebel", .3, "ocker", 1.06], ["winzer", .5, "taube"]], x: -172 }, ["peter", -115, 1.35], ["stephan", 107, 1.15], { zeile: RAND_R, x: 163, licht: "links" }),
  p3: pc({ zeile: [["giebel", 0, "taube"], ["baum", -.5], ["winzer", -.4, "ocker"]], x: -169 }, ["schloss", -138.6, 1.25], ["eisenturm", 109, 1.35], ["altstadt", 131, 1.1], { zeile: RAND_R, x: 178, licht: "links" }),
  p4: pc({ zeile: [["kirche", 0, "putz"], ["baum", -.6, , 1.1], ["giebel", -.4, "rose"], ["gruender", .3, "ocker"]], x: -176 }, ["theater", -119.6, 1.38], ["zitadelle", 107, 1.35], { zeile: RAND_R, x: 160, licht: "links" }),
  p5: pc(["bruecke", -181, 1.12], ["quintin", 108, 1.35], ["suedbruecke", 139, 1]),
  h1: handy(["christus", -71.6, 1.42]), h2: handy(["peter", -69, 1.5]), h3: handy(["schloss", -73, 1.02]), h4: handy(["theater", -71.6, 1.45]), h5: handy(["bruecke", -118, 1.02]),
  h6: handy(["zeileL", -74], ["holzturm", -56, 1.5]), h7: handy(["stephan", -72.6, 1.1]), h8: handy(["zeileL", -75], ["eisenturm", -58, 1.55]), h9: handy(["zitadelle", -71, 1.38]), h10: handy(["zeileL", -78], ["quintin", -62, 1.5]),
  hh: handy(["giebelL", -69, 1.6], ["walmL", -54.6, 1.6]), hs: handy(["zeileL", -76], ["zeileL", -56]),
};
/** Ansichten, deren Bilder eine andere mitbenutzen: hf = hs mit verschobenen Hügeln */
export const WIE = { hf: "hs" };
export const HANDY_TUERME = H_DX;

// ---------------------------------------------------------------------------------------------------------------------------------------------
const lage = ([n, x, g = 1, hoch = 0]) => { const s = STUECK[n]; if (!s) throw new Error(`unbekanntes Stück „${n}“`); return { s, g, dx: r2(M + x - s[1] * g), dy: r2(FUSS + hoch - FUSS * g) }; };
/** dieselbe Zeichnung an mehreren Stellen: einmal ablegen, dann nur noch verweisen */
const male = (liste, v) => { const zahl = new Map(), defs = [], innen = [], nr = new Map(); for (const e of liste) if (!e.zeile) zahl.set(e[0], (zahl.get(e[0]) || 0) + 1); let z = 0;
  for (const e of liste) {
    if (e.zeile) { innen.push(zeile(v, e.zeile, M + e.x, e.licht, "rz" + ++z)); continue; }
    const { s, g, dx, dy } = lage(e), seite = e[1] < 0 ? "rechts" : "links", ort = dx || dy || g !== 1 ? ` transform="translate(${dx} ${dy})${g === 1 ? "" : ` scale(${g})`}"` : "";
    if (zahl.get(e[0]) > 1) { const id = `si-${e[0]}-${seite}`; if (!nr.has(id)) { nr.set(id, 1); defs.push(`<g id="${id}">${s[0](v, seite)}</g>`); } innen.push(`<use href="#${id}"${ort}/>`); }
    else innen.push(`<g${ort}>${s[0](v, seite)}</g>`); }
  return (defs.length ? `<defs>${defs.join("")}</defs>` : "") + innen.join(""); };
const flaechen = liste => liste.flatMap(e => { if (e.zeile) { const b = e.zeile.reduce((x, [n, l, , g = 1]) => x + l + ({ gruender: 11, giebel: 6.4, winzer: 13.4, scheune: 8, kirche: 15, baum: 3 })[n] * g, M + e.x); return [["#e9dccb", [[M + e.x, 50.6], [b, 50.6], [b, 57.6], [M + e.x, 57.6]]]]; }
  const { s, g, dx, dy } = lage(e); return s[3].filter(([, p]) => { const m = p.reduce((q, [x]) => q + x, 0) / p.length; return m >= s[1] - 1 && m <= s[2] + 1; }).map(([c, p]) => [c, p.map(([x, y]) => [x * g + dx, y * g + dy])]); });
const ab = l => (l || []).map(x => r2(x + M));
const pflanzung = u => ({ baeume: u.baeume.map(([a, x, g = 1]) => [a, r2(x + M), g]), dinge: Object.fromEntries(Object.entries(u.dinge).map(([k, l]) => [k, ab(l)])), ringe: ab(u.ringe), treppen: ab(u.treppen), pegel: ab(u.pegel), kilometer: ab(u.kilometer) });

/** die Häuser einer Ansicht (ohne den Bodendunst, den legt szene-bauen.mjs über beide Fassungen gleich) */
export const sichtStadt = (n, v) => male(SICHTEN[n].vorn, v);
/** Ufer: eines für alle Ansichten am PC, eines fürs Handy */
export const sichtUfer = (art, v) => uferBild(v, pflanzung(art === "p" ? PC_UFER : H_UFER));
/** grobe Umrisse einer Ansicht [Farbe, Eckpunkte], hinten zuerst: fürs Spiegelbild und um zu prüfen, was ein Himmelsstück verdeckt */
export const umrisse = n => { const S = SICHTEN[n]; return [...TUERME.map(([c, p]) => [c, p.map(([x, y]) => [x + S.tuerme, y])]), ...flaechen(S.vorn)]; };
export const sichtWasser = (n, v) => { const S = SICHTEN[n]; return wasserBild(v, { stadt: umrisse(n), baeume: pflanzung(S.ufer).baeume, ruhe: ab(S.ruhe) }); };
/** wohin die Gruppen wandern: { p1: { christus: [dx, dy, Maßstab], … }, … }; was in einer Ansicht fehlt, steht nicht darin */
export const ORTE = Object.fromEntries(Object.entries(SICHTEN).map(([n, S]) => [n, Object.fromEntries(Object.entries(GRUPPEN).flatMap(([gr, st]) => { const e = S.vorn.find(q => q[0] === st); if (!e) return []; const { g, dx, dy } = lage(e); return [[gr, [dx, dy, g]]]; }))]));
