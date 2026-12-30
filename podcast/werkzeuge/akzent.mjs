// Akzent einer Figur, erst beim Sprechen: Das Skript bleibt normal geschrieben, an die Stimme geht die Schreibweise, die so klingt, wie die Person redet.
// besetzung.json → „akzent“: "sch" (Ahmed): jedes weiche ch und jedes -ig am Wortende klingt wie sch („ich“ → „isch“, „nicht“ → „nisht“, „fertig“ → „fertisch“).
// Unverändert bleiben hartes ch (auch, noch, Buch), chs wie in sechs, chst wie in nächste, -eig (zeigt), Fremdwörter wie Chat, Tech, Archiv.
// Aufruf zum Probieren: node podcast/werkzeuge/akzent.mjs "Das ist wichtig, ich weiß nicht."
import { pathToFileURL } from 'node:url';

const FEST = /sechs|wechs|wächs|büchs|füchs|deichs|archi|archä|orches|brunch|launch|lunch|ranch|punch|branch|bench|search|^tech$/i;
const WEICH = /(?<=[ieäöüy])ch(?!st)|(?<=eu)ch|(?<=äu)ch|(?<=[lnr])ch|(?<=d)chen$|(?<=[äöü]t)chen$/gi;
const IG = /(?<=[a-zäöüß]{2})(?<!e)ig(?=$|t$|st$|ste[nrsm]?$|keit)/gi;
const wort = (w) => {
  if (FEST.test(w)) return w;
  const neu = w.replace(WEICH, (k) => 's' + k.toLowerCase()).replace(IG, 'isch').replace(/^(n)ischt(s?)$/i, '$1isht$2');     // „nischt“ ist Berlinerisch, damit sagte die Stimme auch „wat“ und „dat“; „nisht“ klingt genauso, nur ohne das
  return w.length > 1 && w === w.toUpperCase() ? neu.toUpperCase() : neu;
};
export const sch = (text) => text.split(/(\[[^\]]*\])/).map((t) => (t.startsWith('[') ? t : t.replace(/\p{L}+/gu, wort))).join('');
export const sprechtext = (text, figur) => (figur?.akzent === 'sch' ? sch(text) : text);
// Zum Vergleichen mit der Spracherkennung: „nisht“ und „nicht“, „fertisch“ und „fertig“ zählen als dasselbe Wort
export const gleich = (w) => w.toLowerCase().replaceAll('sch', 'ch').replaceAll('nisht', 'nicht').replace(/ig(?=$|t$|st$|ste[nrsm]?$|keit)/, 'ich');

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log(sch(process.argv.slice(2).join(' ')));
