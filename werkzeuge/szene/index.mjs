// Die Lagen der Szene, von hinten nach vorn. Jede Funktion bekommt die Variante (fruehling | sommer | herbst | winter | schnee) und gibt
// das Innere eines <svg> zurück. Was wo steht: LAGEPLAN.md, wie gezeichnet wird: REGELN.md.
import { ferne as altFerne, huegelLage as altHuegel, fern as altFern, stadtLage as altStadt, uferLage as altUfer } from "./alt.mjs";
import { tuermeBild } from "../intro-boni.mjs";
// Während des Umbaus: Was es schon neu gibt, wird genommen, sonst die alte Zeichnung
const lade = async n => { try { return await import(`./${n}.mjs`); } catch (e) { if (e.code === "ERR_MODULE_NOT_FOUND" && String(e.message).includes(`${n}.mjs`)) return null; console.error(`${n}.mjs: ${e.message}`); return null; } };
const REIHE = ["rand", "links", "peter", "schloss", "christuskirche", "haeuser-links", "quintin", "haeuser-rechts", "holzturm", "stephan", "rechts"];
export const TEILE = (await Promise.all(REIHE.map(async n => [n, await lade(n)]))).filter(([, m]) => m);
const [huegel, fern, ufer, wasser] = await Promise.all(["huegel", "fern", "ufer", "wasser"].map(lade));
// Bodendunst: einmal über die ganze Breite, über allen Häusern, unter Ufer und Bäumen
const dunst = v => `<defs><linearGradient id="st-dunst" x1="0" y1="46" x2="0" y2="58" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${v === "schnee" ? "#eef1f5" : "#fdf1e4"}" stop-opacity="0"/><stop offset="1" stop-color="${v === "schnee" ? "#eef1f5" : "#fdf1e4"}" stop-opacity=".34"/></linearGradient></defs><rect y="46" width="1280" height="14" fill="url(#st-dunst)"/>`;
const stadt = v => TEILE.length ? TEILE.map(([, m]) => m.hinten ? m.hinten(v) : "").join("") + TEILE.map(([, m]) => m.default(v)).join("") + dunst(v) : altStadt(v);
export default { ferne: huegel ? huegel.ferne : altFerne, huegel: huegel ? huegel.huegel : altHuegel, fern: fern ? fern.default : altFern, tuerme: tuermeBild, stadt, ufer: ufer ? ufer.default : altUfer, wasser: wasser ? wasser.default : () => "" };
