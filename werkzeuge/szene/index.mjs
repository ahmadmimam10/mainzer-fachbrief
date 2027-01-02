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

// Die Stadt in der Reihenfolge, in der sie gemalt wird: St. Stephan steht hinter allen anderen
const STADT = [stephan, rand, links, peter, schloss, christuskirche, haeuserLinks, quintin, haeuserRechts, holzturm, altstadt, rechts];
// Bodendunst: einmal über die ganze Breite, über allen Häusern, unter Ufer und Bäumen
const dunst = v => { const c = v === "schnee" ? "#eef1f5" : "#fdf1e4"; return `<defs><linearGradient id="st-dunst" x1="0" y1="46" x2="0" y2="58" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset="1" stop-color="${c}" stop-opacity=".34"/></linearGradient></defs><rect y="46" width="1280" height="14" fill="url(#st-dunst)"/>`; };
const stadt = v => STADT.map(teil => teil(v)).join("") + dunst(v);
export default { ferne, huegel, fern, tuerme, stadt, ufer, wasser };
