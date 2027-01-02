// Die Lagen der Szene, von hinten nach vorn. Jede Funktion bekommt die Variante (fruehling | sommer | herbst | winter | schnee) und gibt
// das Innere eines <svg> zurück.
import { ferne, huegelLage, fern, stadtLage, uferLage } from "./alt.mjs";
import { tuermeBild } from "../intro-boni.mjs";
export default { ferne, huegel: huegelLage, fern, tuerme: tuermeBild, stadt: stadtLage, ufer: uferLage, wasser: () => "" };
