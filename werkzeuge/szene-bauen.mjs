#!/usr/bin/env node
// Baut die ruhenden Lagen des Startbilds als fertige Bilder: docs/bilder/szene/<lage>-<variante>.svg
//   node werkzeuge/szene-bauen.mjs            → alle Lagen in allen fünf Varianten
//   node werkzeuge/szene-bauen.mjs stadt ufer → nur diese Lagen
//   node werkzeuge/szene-bauen.mjs tage       → nur die Tagesansichten: stadt-<ansicht>-<variante>, wasser-<ansicht>-<variante>, ufer-p/ufer-h-<variante>
// Die Zeichnungen stehen in werkzeuge/szene/*.mjs. Jede Lage ist ein Band von 1280 Einheiten Breite (128 = Breite des Logos, Bildmitte
// x = 640); der Horizont liegt bei y = 60, im Wasser bei y = 0. Das Startbild lädt je Besuch nur die Variante des Tages
// (Jahreszeit, bei Schneewetter „schnee“). Was sich bewegt, liegt nicht hier, sondern als kleine Zeichnung darüber (intro-einbauen.mjs,
// intro-boni.mjs, Fundstücke) – so muss der Browser die Stadt nur ein einziges Mal malen.
// Danach node werkzeuge/intro-einbauen.mjs (trägt die neue Fassung in die Seite ein).
import { mkdirSync, writeFileSync, readdirSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";

export const VARIANTEN = ["fruehling", "sommer", "herbst", "winter", "schnee"];
export const ORDNER = "docs/bilder/szene";
const LAGEN = { ferne: 60, huegel: 60, fern: 60, tuerme: 60, stadtrand: 60, stadt: 60, ufer: 60, wasser: 50 };
/** Prüfsumme über alle Bilder: hängt als ?v=… an den Adressen, damit nach einer Änderung niemand ein altes Bild aus dem Zwischenspeicher bekommt */
export const szeneFassung = () => { const h = createHash("sha1"); for (const d of readdirSync(ORDNER).sort()) h.update(d).update(readFileSync(`${ORDNER}/${d}`)); return h.digest("hex").slice(0, 8); };

// Für Bilder gelten strengere Regeln als für die Seite: kein Skript, keine Schrift, nichts Teures
const VERBOTEN = /<(script|style|text|image|foreignObject|filter|mask|pattern)\b|\b(filter|mask)=|url\((?!#)/;
const knapp = s => s.replace(/<!--[\s\S]*?-->/g, "").replace(/>\s+</g, "><").replace(/\s{2,}/g, " ").replace(/(\d\.\d{2})\d+/g, "$1").trim();

if (/szene-bauen\.mjs$/i.test(process.argv[1] || "")) {
  const wahl = process.argv.slice(2).filter(a => !a.startsWith("--")), { default: zeichnungen, dunst } = await import("./szene/index.mjs"), { SICHTEN, sichtStadt, sichtUfer, sichtWasser } = await import("./szene/sichten.mjs");
  mkdirSync(ORDNER, { recursive: true });
  const baue = (lage, hoehe, zeichne) => { const groessen = [];
    for (const v of VARIANTEN) {
      const innen = knapp(zeichne(v)), m = innen.match(VERBOTEN); if (m) throw new Error(`${lage}-${v}: „${m[0]}“ ist in den Szenenbildern nicht erlaubt`);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="${hoehe}" viewBox="0 0 1280 ${hoehe}">${innen}</svg>`;
      writeFileSync(`${ORDNER}/${lage}-${v}.svg`, svg); groessen.push(`${v} ${(svg.length / 1024).toFixed(0)}/${(gzipSync(svg).length / 1024).toFixed(1)}`);
    }
    console.log(`${lage.padEnd(9)} KB roh/gepackt: ${groessen.join(" · ")}`); };
  for (const [lage, hoehe] of Object.entries(LAGEN)) if (!wahl.length || wahl.includes(lage)) baue(lage, hoehe, zeichnungen[lage]);
  if (!wahl.length || wahl.includes("tage")) { baue("ufer-p", 60, v => sichtUfer("p", v)); baue("ufer-h", 60, v => sichtUfer("h", v));
    for (const n of Object.keys(SICHTEN)) { baue("stadt-" + n, 60, v => sichtStadt(n, v) + dunst(v)); baue("wasser-" + n, 50, v => sichtWasser(n, v)); } }
}
