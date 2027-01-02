// Welche Tagesansicht (szene/sichten.mjs) an welchem Tag? ansichtWaehlen() läuft im Browser (wird als Text in die Seite geschrieben), ansichtenTabelle() liefert ihr die Ausnahmen:
// Fundstücke, die ein bestimmtes Gebäude oder freien Platz brauchen, samt den Tagen, an denen sie laut Jahresplan dran sind.
//   node werkzeuge/ansichten.mjs 2027-03   → zeigt, was in diesem Monat zu sehen ist
import { readdirSync, readFileSync } from "node:fs";
import { MODULE } from "./funde/module.mjs";

/** Gruppe → [Ansicht am PC, Ansicht am Handy]; "" = die ohnehin dran ist */
const WUNSCH = { christus: ["p1", "h1"], quintin: ["p5", "h10"], links: ["", "hh"], huegel: ["", "hf"], frei: ["", "hs"] };
/** Platz eines Fundstücks auf einem Dach → Gebäudegruppe, an der es hängt (data-haus, ORTE in szene/sichten.mjs) */
export const HAUS = { "dach-kuppel": "christus", "dach-t": "quintin", "dach-l2": "links", "dach-l3": "links", "dach-r2": "rechts" };
/** Die Nikolausmütze sitzt auf der Kuppel der Christuskirche; Riesenrad, Fahne und Maibaum brauchen am Handy den Platz des Wahrzeichens */
const FEST = { nikolaus: "christus", riesenrad: "frei", fahne: "frei", maibaum: "frei" };

const stuecke = []; for (const m of MODULE) stuecke.push(...(await import(`./funde/${m}.mjs`)).default);
const gruppe = x => x.ort === "stadt" ? HAUS[[].concat(x.platz)[0]] : x.ort === "ferne" || x.ort === "huegel" ? "huegel" : x.ort === "fern" ? "frei" : "";
export function ansichtenTabelle() {
  const fund = {}; for (const x of stuecke) { const g = gruppe(x); if (x.ort === "stadt" && !g) throw new Error(`Fundstück „${x.n}“: kein Gebäude für den Platz ${x.platz} (HAUS in ansichten.mjs)`); if (WUNSCH[g]) fund[x.n] = g; }
  const tage = {}; for (const d of readdirSync(new URL("./funde/", import.meta.url)).filter(n => /^jahresplan-\d+\.json$/.test(n))) for (const [tag, n] of Object.entries(JSON.parse(readFileSync(new URL("./funde/" + d, import.meta.url), "utf8")))) if (fund[n]) tage[tag] = fund[n];
  return { wunsch: WUNSCH, fund, tage, fest: FEST };
}

// ---- Läuft im Browser ----
/** heute = "2027-03-08", fest = Festmotive des Tages, breit = PC, wahl = ?sicht=…, fund = ?fund=…, frei = heute ist Wochenende oder Feiertag
    → "p1" … "p5", "h1" … "h10", "hh", "hs", "hf" oder "" (Gesamtansicht) */
export function ansichtWaehlen(heute, fest, breit, wahl, fund, A, frei) {
  if (wahl !== null) return /^[0-9]+$/.test(wahl) ? (+wahl ? (breit ? "p" + ((wahl - 1) % 5 + 1) : "h" + ((wahl - 1) % 10 + 1)) : "") : /^(p[1-5]|h([1-9]|10|[hsf]))$/.test(wahl) ? wahl : "";
  const p = heute.split("-"), t = Math.round(Date.UTC(+p[0], p[1] - 1, +p[2]) / 864e5) + 3, wt = t % 7, woche = Math.floor(t / 7);      // wt: 0 = Montag … 6 = Sonntag
  if (frei || wt > 4) return "";
  const aus = (tafel, n) => Object.prototype.hasOwnProperty.call(tafel, n) ? tafel[n] : "";
  const w = (fund ? fund.split(/[,@]/).map(n => aus(A.fund, n)).find(Boolean) : aus(A.tage, heute)) || fest.map(n => aus(A.fest, n)).filter(Boolean).sort()[0], eigene = w && A.wunsch[w][breit ? 0 : 1];
  const nr = (wt + woche) % 5 + 1; return eigene || (breit ? "p" + nr : "h" + (nr + woche % 2 * 5));
}

if (/ansichten\.mjs$/i.test(process.argv[1] || "")) {
  await import("../docs/blatt/feiertage.js"); const frei = tag => !globalThis.BONIBLATT_TAGE.erscheint(tag), { festeFuer, FERIEN, TERMINE } = await import("./intro-feste.mjs");
  const ZEIT = ["winter", "winter", "fruehling", "fruehling", "fruehling", "sommer", "sommer", "sommer", "herbst", "herbst", "herbst", "winter"];
  const monat = process.argv[2] || "2027-01", A = ansichtenTabelle(), [j, m] = monat.split("-").map(Number);
  for (let d = 1; d <= new Date(j, m, 0).getDate(); d++) { const tag = `${monat}-${String(d).padStart(2, "0")}`, fest = festeFuer(new Date(j, m - 1, d), ZEIT[m - 1], "sonne", 0, FERIEN, TERMINE).elemente; console.log(tag, ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"][new Date(j, m - 1, d).getDay()], "PC", ansichtWaehlen(tag, fest, true, null, null, A, frei(tag)) || "alles", "· Handy", ansichtWaehlen(tag, fest, false, null, null, A, frei(tag)) || "alles", A.tage[tag] ? `(${A.tage[tag]})` : ""); }
}
