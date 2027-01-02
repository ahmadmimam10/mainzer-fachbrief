// Fundstücke auf dem Rhein, Teil 2: Boote, Schiffe, Badende. Die Reihenfolge bleibt, wie sie ist (der Jahresplan hängt daran).
import boote from "./neu-wasser-1-boote.mjs";
import schiffe from "./neu-wasser-1-schiffe.mjs";
const alle = new Map([...boote, ...schiffe].map(x => [x.n, x]));
export default "tretboot schlauchboot ruderboot faehre kajak jetski hausboot baggerschiff kreuzfahrtschiff taucher rheinschwimmer wasserball luftmatratze".split(" ").map(n => alle.get(n));
