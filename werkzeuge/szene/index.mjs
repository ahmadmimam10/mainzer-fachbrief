// Die Lagen der Szene, von hinten nach vorn. Jede Funktion bekommt die Variante (fruehling | sommer | herbst | winter | schnee) und gibt
// das Innere eines <svg> zurück. Was wo steht: LAGEPLAN.md, wie gezeichnet wird: REGELN.md.
import { ferne, huegel } from "./huegel.mjs";
import fern from "./fern.mjs";
import { tuermeBild as tuerme } from "../intro-boni.mjs";
import rand from "./rand.mjs";
import links from "./links.mjs";
import peter from "./peter.mjs";
import schloss from "./schloss.mjs";
import christuskirche from "./christuskirche.mjs";
import haeuserLinks from "./haeuser-links.mjs";
import quintin from "./quintin.mjs";
import haeuserRechts from "./haeuser-rechts.mjs";
import holzturm from "./holzturm.mjs";
import altstadt, { hinten as stephan } from "./stephan.mjs";
import rechts from "./rechts.mjs";
import ufer from "./ufer.mjs";
import wasser from "./wasser.mjs";

// Die Stadt in der Reihenfolge, in der sie gemalt wird. MITTE (x 536…799) ist alles, was man am Handy sieht; RAND liegt dahinter und reicht links bis zum
// Schloss, rechts ab St. Stephan. Zwei Bilder, damit das Handy den Rand gar nicht erst lädt (rund 50 KB weniger).
const RAND = [stephan, rand, links, peter, schloss, altstadt, rechts], MITTE = [christuskirche, haeuserLinks, quintin, haeuserRechts, holzturm];
// Bodendunst: einmal über die ganze Breite, über allen Häusern, unter Ufer und Bäumen
export const dunst = v => { const c = v === "schnee" ? "#eef1f5" : "#fdf1e4"; return `<defs><linearGradient id="st-dunst" x1="0" y1="46" x2="0" y2="58" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}" stop-opacity=".34"/></linearGradient></defs><rect y="46" width="1280" height="14" fill="url(#st-dunst)"/>`; };
const malen = (teile, v) => teile.map(teil => teil(v)).join("");
const stadtrand = v => malen(RAND, v), stadt = v => malen(MITTE, v) + dunst(v);
export default { ferne, huegel, fern, tuerme, stadtrand, stadt, ufer, wasser };
