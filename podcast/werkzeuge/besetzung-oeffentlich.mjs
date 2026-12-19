#!/usr/bin/env node
// Schreibt die öffentliche Fassung der Besetzung: podcast/besetzung.json → docs/daten/podcast-besetzung.json
// (ohne Stimmen-IDs und ohne internes Profil). Die Podcast-Seite stellt damit die Figuren vor („Wer hier spricht“),
// die Verwaltung bietet sie als Mitmoderation an. Avatare liegen unter docs/bilder/figuren/<schlüssel klein>.webp
// (oder .png/.jpg/.svg); fehlt das Bild, zeigt die Seite den Anfangsbuchstaben.
// Aufruf nach jeder Änderung an der Besetzung oder an den Bildern: node podcast/werkzeuge/besetzung-oeffentlich.mjs
// veroeffentlichen.mjs ruft dieselbe Funktion bei jeder neuen Folge auf.
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const WERKSTATT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = join(WERKSTATT, '..', 'docs');

export async function schreibeBesetzung() {
  const besetzung = await readFile(join(WERKSTATT, 'besetzung.json'), 'utf8').then(JSON.parse, () => null);
  if (!besetzung) return null;
  const figuren = {};
  for (const [k, f] of Object.entries(besetzung.figuren || {})) {
    let bild = '';
    for (const endung of ['webp', 'png', 'jpg', 'svg']) {
      const pfad = `bilder/figuren/${k.toLowerCase()}.${endung}`;
      const daten = await readFile(join(DOCS, pfad)).catch(() => null);
      if (daten) { bild = `${pfad}?v=${createHash('sha1').update(daten).digest('hex').slice(0, 8)}`; break; }
    }
    figuren[k] = { name: f.name, rolle: f.rolle, ort: f.ort, kurz: f.kurz, themen: f.themen || [],
      vorstellung: f.vorstellung || '', glaubenssaetze: f.glaubenssaetze || [], farbe: f.farbe || 0, ...(bild ? { bild } : {}), ...(f.stimme ? {} : { bereit: false }) };
  }
  // Stimmen für einen eigenen Gast: nur Name und Beschreibung (die Verwaltung bietet sie zur Wahl an), keine Stimmen-IDs
  const gaststimmen = Object.fromEntries(Object.entries(besetzung.gaststimmen || {}).filter(([, s]) => s && s.stimme).map(([k, s]) => [k, { name: s.name, beschreibung: s.beschreibung || '' }]));
  const oeffentlich = { gastgeber: besetzung.gastgeber, figuren, ...(Object.keys(gaststimmen).length ? { gaststimmen } : {}) };
  await writeFile(join(DOCS, 'daten', 'podcast-besetzung.json'), JSON.stringify(oeffentlich, null, 1));
  return oeffentlich;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const o = await schreibeBesetzung();
  console.log(o ? `Besetzung veröffentlicht: ${Object.values(o.figuren).map((f) => f.name + (f.bild ? ' (Bild)' : '')).join(', ')}` : 'podcast/besetzung.json fehlt.');
}
