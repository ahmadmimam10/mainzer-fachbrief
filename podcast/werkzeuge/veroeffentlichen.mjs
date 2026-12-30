#!/usr/bin/env node
// veroeffentlichen.mjs – bringt eine fertig abgemischte Folge auf die Boniblatt-Seite:
//  • MP3 nach docs/podcast/ im Repository, daneben der Sprechtext zum Mitlesen (gleicher Name, .json – aus audio/text.json von abmischen.mjs)
//  • Folge in docs/daten/podcast.json eintragen (gleiche id wird ersetzt)
//  • docs/daten/podcast.js neu schreiben: neueste Folge → am Erscheinungstag Werbeflieger „Neue Podcast-Folge ist raus!“,
//    an diesem und am nächsten Tag glänzender Podcast-Knopf mit „Neu“ auf der Startseite (ohne „KI“ – der Hinweis steht auf der Podcast-Seite)
// Aufruf: node werkzeuge/veroeffentlichen.mjs folgen/01-strukturreform [--repo ..]   (Vorgabe: das Repository um podcast/)
// Wöchentlich erledigt das die Action „Podcast produzieren“ (produzieren.mjs) samt Commit und Seitenveröffentlichung.
// Von Hand danach im Repository: git add docs/podcast docs/daten/podcast.* && git commit && git push
import { readFile, writeFile, copyFile, mkdir, access, rm } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { schreibeBesetzung } from './besetzung-oeffentlich.mjs';

const WERKSTATT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const FOLGE = resolve(args.find((a) => !a.startsWith('--')) || '.');
const REPO = resolve(args.includes('--repo') ? args[args.indexOf('--repo') + 1] : join(WERKSTATT, '..'));
const DOCS = join(REPO, 'docs');
const TAGE_NEU = 1;       // „Neu“ am Podcast-Knopf: am Tag des Erscheinens und am Tag danach (Montag und Dienstag)
const TAGE_FLIEGER = 0;   // Werbeflieger im Startbild: nur am Tag des Erscheinens (Montag)

const web = JSON.parse(await readFile(join(FOLGE, 'audio', 'web.json'), 'utf8'));
await mkdir(join(DOCS, 'podcast'), { recursive: true });
await copyFile(join(FOLGE, 'audio', web.datei), join(DOCS, 'podcast', web.datei));
// Sprechtext: gehört genau zu dieser Aufnahme. Fehlt er, verschwindet auch ein älterer – sonst liefe ein falscher Text mit.
const textZiel = join(DOCS, 'podcast', web.datei.replace(/\.mp3$/, '.json'));
await copyFile(join(FOLGE, 'audio', 'text.json'), textZiel).catch(() => rm(textZiel, { force: true }));

const jsonPfad = join(DOCS, 'daten', 'podcast.json');
const bestand = await access(jsonPfad).then(() => readFile(jsonPfad, 'utf8').then(JSON.parse), () => ({ folgen: [] }));
// Fingerabdruck des Skripts: daran erkennt die Action „Podcast produzieren“ (offen.mjs), ob eine Folge schon fertig ist.
// Wird eine schon veröffentlichte Folge neu produziert, zählt die Fassung hoch – das ändert die Audio-Adresse (?v=…).
web.skriptHash = createHash('sha1').update(await readFile(join(FOLGE, 'skript.txt'))).digest('hex').slice(0, 12);
const alt = bestand.folgen.find((f) => f.id === web.id);
// Jede neue Veröffentlichung einer schon erschienenen Folge bekommt eine höhere Fassung – auch wenn nur neu abgemischt wurde (andere Musik) und
// das Skript gleich blieb. Die Fassung hängt als ?v=… an der Audio-Adresse; ginge sie zurück, spielten Browser eine alte Datei aus dem Zwischenspeicher.
if (alt) web.fassung = Math.max(web.fassung || 1, (alt.fassung || 1) + 1);
bestand.folgen = [web, ...bestand.folgen.filter((f) => f.id !== web.id)].sort((a, b) => b.datum.localeCompare(a.datum) || b.nummer - a.nummer);
await writeFile(jsonPfad, JSON.stringify(bestand));

const n = bestand.folgen[0];
const js = `/* Boniblatt-Podcast: neueste Folge – erzeugt von Podcast/werkzeuge/veroeffentlichen.mjs.
   Am Tag des Erscheinens fliegt der Werbeflieger mit „Neue Podcast-Folge ist raus!“; der Podcast-Knopf glänzt an diesem und am nächsten Tag.
   Vorschau: ?podcast=neu */
window.BONIBLATT_PODCAST = ${JSON.stringify({ neueste: { id: n.id, nummer: n.nummer, titel: n.titel, datum: n.datum }, tageNeu: TAGE_NEU, tageFlieger: TAGE_FLIEGER })};
(function () {
  var p = window.BONIBLATT_PODCAST, n = p && p.neueste;
  if (!n) return;
  var q = new URLSearchParams(location.search);
  var heute = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(q.get("tag") || "") ? q.get("tag") : new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());
  var tage = (Date.parse(heute) - Date.parse(n.datum)) / 864e5;
  var probe = q.get("podcast") === "neu";
  p.istNeu = probe || (tage >= 0 && tage <= (p.tageNeu == null ? 1 : p.tageNeu));          // Knopf glänzt mit „Neu“: Tag des Erscheinens und der Tag danach
  p.fliegt = probe || (tage >= 0 && tage <= (p.tageFlieger || 0));                       // Werbeflieger: nur am Tag des Erscheinens
  if (p.fliegt && !q.has("spruch")) (window.BONIBLATT_FLIEGER = window.BONIBLATT_FLIEGER || {})[heute] = "Neue Podcast-Folge ist raus!";
})();
`;
await writeFile(join(DOCS, 'daten', 'podcast.js'), js);

// Öffentliche Besetzung (ohne Stimmen-IDs) für podcast.html und die Verwaltung (Mitmoderation je Thema)
await schreibeBesetzung();
console.log(`Veröffentlicht: Folge ${web.nummer} „${web.titel}“ → docs/podcast/${web.datei}`);
console.log(`podcast.json: ${bestand.folgen.length} Folge(n) · „Neu“ bis ${new Date(Date.parse(n.datum) + TAGE_NEU * 864e5).toISOString().slice(0, 10)}`);
