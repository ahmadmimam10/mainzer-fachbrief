#!/usr/bin/env node
// Holt die Wettervorhersage für Mainz (Open-Meteo, ohne Konto und ohne Schlüssel) und schreibt je Tag eine Wetterlage
// nach docs/daten/wetter.js. Das Intro der Seite wählt danach seine Variante (Jahreszeit kommt aus dem Datum).
// Schlägt nie fehl: Ohne Antwort bleibt die vorhandene Datei stehen, das Intro zeigt dann „sonne“.
//   node werkzeuge/wetter.mjs
import { readFileSync, writeFileSync } from "node:fs";

const ZIEL = "docs/daten/wetter.js";
const URL_ = "https://api.open-meteo.com/v1/forecast?latitude=50.0&longitude=8.27&daily=weather_code,snowfall_sum,rain_sum,showers_sum,precipitation_sum,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FBerlin&forecast_days=7";

// Regen zeigt die Seite erst ab dieser Menge am Tag (Liter je Quadratmeter = mm). Der Wettercode eines Tages ist der „schlimmste“
// seiner Stunden – bis 19.12.2026 machte schon eine Stunde Nieselregen den ganzen Tag zum Regentag, im Herbst fast jeden Tag.
// Mit 8 mm wären es vom 14.11. bis 19.12.2026 drei Tage gewesen (18, 17 und 9 mm) statt 19.
const REGEN_MM = 8;

// WMO-Wettercodes und Mengen → vier Lagen. Schnee schon bei ganz wenig: Er ist in Mainz selten und ein Höhepunkt (im Intro gibt
// es ihn nur im Winter). Regen nur bei viel Regen; ein Tag mit etwas Niesel, einem Schauer oder Gewitter ohne viel Regen ist bewölkt.
function lage(code, schnee, regenMm) {
  if ([71, 73, 75, 77, 85, 86].includes(code) || schnee > 0) return "schnee";
  if (regenMm >= REGEN_MM) return "regen";
  if (code === 3 || code === 45 || code === 48 || code >= 51) return "bewoelkt";
  return "sonne";                                  // 0 klar, 1 überwiegend klar, 2 teils bewölkt
}
// Flüssiger Niederschlag des Tages: Regen und Schauer (ohne Schnee); fehlen beide, die ganze Niederschlagsmenge
const regenMenge = (d, i) => { const r = d.rain_sum?.[i], s = d.showers_sum?.[i]; return r == null && s == null ? Number(d.precipitation_sum?.[i]) || 0 : (Number(r) || 0) + (Number(s) || 0); };

try {
  const res = await fetch(URL_, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const d = (await res.json()).daily;
  if (!Array.isArray(d?.time) || !d.time.length) throw new Error("keine Tageswerte");
  const tage = {};
  d.time.forEach((tag, i) => { if (/^\d{4}-\d{2}-\d{2}$/.test(tag)) tage[tag] = lage(Number(d.weather_code[i]), Number(d.snowfall_sum?.[i]) || 0, regenMenge(d, i)); });
  const neu = `/* Wetterlage je Tag in Mainz (Quelle: Open-Meteo, CC BY 4.0) – erzeugt von werkzeuge/wetter.mjs */\nwindow.FACHBRIEF_WETTER=${JSON.stringify(tage)};\n`;
  // Für die Wetter-Kachel: je Tag auch Höchst- und Tiefstwert und Regenwahrscheinlichkeit (docs/daten/wetter7.js)
  const woche = d.time.map((tag, i) => ({ tag, lage: tage[tag], max: Math.round(d.temperature_2m_max?.[i]), min: Math.round(d.temperature_2m_min?.[i]), regen: Math.round(d.precipitation_probability_max?.[i] ?? 0) }));
  writeFileSync("docs/daten/wetter7.js", `/* Wetter der nächsten sieben Tage in Mainz (Quelle: Open-Meteo, CC BY 4.0) – erzeugt von werkzeuge/wetter.mjs */
window.BONIBLATT_WETTER7=${JSON.stringify(woche)};
`);
  let alt = ""; try { alt = readFileSync(ZIEL, "utf8"); } catch {}
  if (neu !== alt) writeFileSync(ZIEL, neu);
  console.log("Wetter Mainz:", d.time.map((t, i) => `${t.slice(5)} ${tage[t]} (${Math.round(regenMenge(d, i) * 10) / 10} mm)`).join(", "));
} catch (e) {
  console.log("Wetter nicht abrufbar (" + e.message + ") – vorhandene Datei bleibt.");
}
