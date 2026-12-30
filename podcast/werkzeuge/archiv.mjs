#!/usr/bin/env node
// Podcast-Archiv und Aufräumen.
//
// 1. Archiv: Jede Folge (docs/podcast/*.mp3) wird nach Google Drive kopiert – alle Folgen, für immer. Was dort sicher angekommen
//    ist (Name und Größe stimmen), steht danach in daten/podcast-archiv.json.
// 2. Aufräumen: Belegt die veröffentlichte Seite (Ordner docs/) mehr als 80 % des Platzes (GitHub Pages: 1 GB), verschwinden die
//    ältesten Folgen von der Seite – eine nach der anderen, bis es wieder passt. Gelöscht wird nur, was im Archiv liegt; die
//    jüngsten BEHALTEN Folgen bleiben immer. Die Folge fällt dabei aus docs/daten/podcast.json, ihr MP3 und ihr Sprechtext aus docs/podcast/.
//
// Braucht für das Archiv das Programm rclone und das Secret GDRIVE_TOKEN (Einrichtung: podcast/LEITFADEN.md, Abschnitt 8);
// optional GDRIVE_ORDNER (Ordnername in Drive, Vorgabe „Boniblatt-Podcast“). Ohne Token wird nichts hochgeladen – und dann auch
// nichts gelöscht.
//
//   node podcast/werkzeuge/archiv.mjs            hochladen und aufräumen (läuft in der Action „Podcast produzieren“)
//   node podcast/werkzeuge/archiv.mjs --trocken  nur zeigen, was geschähe
// Zum Ausprobieren: PLATZ_MB=40 setzt die Größe, die als „voll“ gilt.
import { readFile, writeFile, readdir, stat, unlink } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DOCS = join(REPO, 'docs'), AUDIO = join(DOCS, 'podcast'), LISTE = join(REPO, 'daten', 'podcast-archiv.json'), FOLGEN = join(DOCS, 'daten', 'podcast.json');
const TROCKEN = process.argv.includes('--trocken');
const PLATZ = (Number(process.env.PLATZ_MB) || 1000) * 1e6, ANTEIL = 0.8, BEHALTEN = 4;
const ORDNER = (process.env.GDRIVE_ORDNER || 'Boniblatt-Podcast').replace(/[^\p{L}\p{N} ._/-]/gu, '').replace(/^\/+|\/+$/g, '') || 'Boniblatt-Podcast';
const mb = (n) => (n / 1e6).toFixed(1).replace('.', ',') + ' MB';
const json = async (p, leer) => { try { return JSON.parse(await readFile(p, 'utf8')); } catch { return leer; } };
async function groesse(ordner) { let s = 0; for (const e of await readdir(ordner, { withFileTypes: true })) { const p = join(ordner, e.name); s += e.isDirectory() ? await groesse(p) : (await stat(p)).size; } return s; }

const archiv = await json(LISTE, { info: '', folgen: {} });
archiv.info = 'Podcast-Folgen, die sicher im Archiv (Google Drive) liegen: Dateiname → Größe in Bytes und Zeitpunkt. Geschrieben von podcast/werkzeuge/archiv.mjs; nur was hier steht, darf von der Seite verschwinden.';
archiv.folgen ||= {};
const mp3 = (await readdir(AUDIO).catch(() => [])).filter((d) => d.endsWith('.mp3')).sort();

// ---------- 1. Archiv ----------
const TOKEN = (process.env.GDRIVE_TOKEN || '').trim();
let geaendert = false;
if (!TOKEN) console.log('Archiv: kein GDRIVE_TOKEN hinterlegt – nichts hochgeladen (Einrichtung: podcast/LEITFADEN.md, Abschnitt 8).');
else {
  try { JSON.parse(TOKEN); } catch { console.log('::warning::GDRIVE_TOKEN ist kein gültiges Token (erwartet wird die Ausgabe von „rclone authorize drive“).'); process.exitCode = 0; }
  const umgebung = { ...process.env, RCLONE_CONFIG_ARCHIV_TYPE: 'drive', RCLONE_CONFIG_ARCHIV_SCOPE: 'drive.file',   /* nur Dateien, die dieses Archiv selbst angelegt hat */ RCLONE_CONFIG_ARCHIV_TOKEN: TOKEN };
  const rclone = (args) => spawnSync('rclone', args, { env: umgebung, encoding: 'utf8', maxBuffer: 16e6 });
  const ziel = `archiv:${ORDNER}`;
  const offen = [];
  for (const d of mp3) { const g = (await stat(join(AUDIO, d))).size; if ((archiv.folgen[d] || {}).bytes !== g) offen.push(d); }
  if (!offen.length) console.log(`Archiv: alle ${mp3.length} Folgen liegen schon in Drive.`);
  else if (TROCKEN) console.log(`Archiv (trocken): würde hochladen – ${offen.join(', ')}`);
  else {
    const hoch = rclone(['copy', AUDIO, ziel, '--include', '*.mp3', '--retries', '5', '--retries-sleep', '30s', '--low-level-retries', '20', '--tpslimit', '2']); // geduldig: Google drosselt den gemeinsamen rclone-Zugang zeitweise (rateLimitExceeded)
    if (hoch.error || hoch.status !== 0) console.log(`::warning::Hochladen nach Google Drive gescheitert: ${String(hoch.error?.message || hoch.stderr || '').trim().slice(-300)}`);
    // Erst nachsehen, dann eintragen: Nur was Drive mit derselben Größe meldet, gilt als archiviert.
    const sicht = rclone(['lsjson', ziel]);
    let dort = []; try { dort = JSON.parse(sicht.stdout || '[]'); } catch { /* bleibt leer */ }
    for (const d of mp3) {
      const g = (await stat(join(AUDIO, d))).size, treffer = dort.find((x) => x.Name === d && Number(x.Size) === g);
      if (treffer && (archiv.folgen[d] || {}).bytes !== g) { archiv.folgen[d] = { bytes: g, am: new Date().toISOString() }; geaendert = true; console.log(`Archiv: ${d} liegt in Drive (${mb(g)}).`); }
      else if (!treffer && offen.includes(d)) console.log(`::warning::${d} ist in Drive nicht (vollständig) angekommen – bleibt auf der Seite.`);
    }
  }
}

// ---------- 2. Aufräumen ----------
const grenze = PLATZ * ANTEIL;
let belegt = await groesse(DOCS);
console.log(`Platz: ${mb(belegt)} von ${mb(PLATZ)} belegt (${Math.round((belegt / PLATZ) * 100)} %), aufgeräumt wird ab ${Math.round(ANTEIL * 100)} %.`);
if (belegt > grenze) {
  const bestand = await json(FOLGEN, { folgen: [] });
  const nachAlter = (bestand.folgen || []).slice().sort((a, b) => String(a.datum).localeCompare(String(b.datum)) || a.nummer - b.nummer);
  const kandidaten = nachAlter.slice(0, Math.max(0, nachAlter.length - BEHALTEN));
  const weg = [];
  for (const f of kandidaten) {
    if (belegt <= grenze) break;
    const pfad = join(AUDIO, f.datei), g = await stat(pfad).then((s) => s.size).catch(() => 0);
    if (!g) continue;
    if ((archiv.folgen[f.datei] || {}).bytes !== g) { console.log(`Bleibt: Folge ${f.nummer} (${f.datei}) liegt noch nicht im Archiv.`); continue; }
    weg.push(f); belegt -= g;
    console.log(`${TROCKEN ? 'Würde entfernen' : 'Entfernt'}: Folge ${f.nummer} „${f.titel}“ (${mb(g)}) – liegt im Archiv.`);
    if (!TROCKEN) { await unlink(pfad); await unlink(pfad.replace(/\.mp3$/, '.json')).catch(() => {}); }   // samt Sprechtext
  }
  if (weg.length && !TROCKEN) {
    const ids = new Set(weg.map((f) => f.id));
    bestand.folgen = bestand.folgen.filter((f) => !ids.has(f.id));
    await writeFile(FOLGEN, JSON.stringify(bestand));   // gleiche Form wie veroeffentlichen.mjs
    for (const f of weg) archiv.folgen[f.datei] = { ...archiv.folgen[f.datei], vonDerSeiteAm: new Date().toISOString(), nummer: f.nummer, titel: f.titel, datum: f.datum };
    geaendert = true;
  }
  if (belegt > grenze) console.log(`::warning::Die Seite belegt weiter mehr als ${Math.round(ANTEIL * 100)} % – ${TOKEN ? 'es gibt keine archivierte ältere Folge mehr zum Entfernen' : 'ohne Archiv (GDRIVE_TOKEN) wird nichts gelöscht'}.`);
}
if (geaendert && !TROCKEN) await writeFile(LISTE, JSON.stringify(archiv, null, 1) + '\n');
