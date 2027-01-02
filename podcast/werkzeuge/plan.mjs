#!/usr/bin/env node
// plan.mjs – Was ist für den nächsten Montag geplant? Liest die Themenliste aus der Verwaltung (daten/podcast-themen.json:
// Themen in Reihenfolge, dazu „aussetzen“ = Montage ohne Folge) und die eingereichten Folgen (podcast/folgen/*/folge.json).
//   node podcast/werkzeuge/plan.mjs                       Plan für den Erscheinungstag (der Montag nach diesem Lauf; an einem Montag: dieser)
//   node podcast/werkzeuge/plan.mjs --montag 2027-01-04   Plan für einen bestimmten Montag
//   node podcast/werkzeuge/plan.mjs --wochen 6            dazu der Fahrplan der nächsten Wochen
//   node podcast/werkzeuge/plan.mjs --json                maschinenlesbar
// Die letzte Zeile lautet immer „ERGEBNIS: folge“ (eine Folge schreiben), „ERGEBNIS: ausgesetzt“ (an diesem Montag erscheint auf Wunsch
// des Herausgebers keine Folge – nichts schreiben, nichts einreichen) oder „ERGEBNIS: erschienen“ (für diesen Montag gibt es schon eine).
// Die Wochenroutine (routinen/podcast.md) ruft das als Erstes auf; einreichen.mjs und werkzeuge/vertonen.mjs nutzen die Funktionen.
// Ausgesetzte Montage verschieben nichts in der Liste: Dran ist immer das oberste offene Thema – es kommt eben eine Woche später.
import { readFile, readdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const WERKSTATT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const REPO = join(WERKSTATT, '..');

// Länge: ohne Angabe wie seit 30.11.2026 üblich 20–25 Minuten. Mit Wunschlänge (Verwaltung, „minuten“) gilt sie ungefähr:
// ± 15 Prozent, mindestens ± 2 Minuten. 145 Wörter je Minute Folgenlänge (gemessen mit Musik und Pausen, Folgen 1–4: 144–147).
export const WOERTER_STANDARD = [2900, 3600];
export const WOERTER_JE_MINUTE = 145;
const runde = (x) => Math.round(x / 10) * 10;
const zahl = (x) => String(Math.round(x * 10) / 10).replace('.', ',');
export function woerterFuer(minuten) {
  const m = Number(minuten);
  if (!(m > 0)) return { von: WOERTER_STANDARD[0], bis: WOERTER_STANDARD[1], minuten: null, text: 'wie üblich 20–25 Minuten' };
  const spiel = Math.max(2, m * 0.15);
  return { von: runde((m - spiel) * WOERTER_JE_MINUTE), bis: runde((m + spiel) * WOERTER_JE_MINUTE), minuten: m, text: `etwa ${m} Minuten (± ${zahl(spiel)})` };
}

const TAG = /^\d{4}-\d{2}-\d{2}$/;
export const istMontag = (t) => TAG.test(String(t)) && new Date(t + 'T12:00:00Z').getUTCDay() === 1;
export const plusTage = (t, n) => new Date(Date.parse(t + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
export const tagBerlin = (d = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(d);
// Erscheinungstag: der Montag nach dem Lauf (die Routine läuft sonntagabends), an einem Montag dieser selbst
export function erscheinungstag(jetzt = new Date()) {
  const heute = tagBerlin(jetzt), wt = new Date(heute + 'T12:00:00Z').getUTCDay();
  return plusTage(heute, wt === 1 ? 0 : (8 - wt) % 7);
}

export async function planLesen(repo = REPO, { themenDatei } = {}) {
  const liste = await readFile(themenDatei || join(repo, 'daten', 'podcast-themen.json'), 'utf8').then(JSON.parse, () => ({}));
  const themen = (Array.isArray(liste.themen) ? liste.themen : []).filter((t) => t && t.id && t.thema);
  const aussetzen = [...new Set((Array.isArray(liste.aussetzen) ? liste.aussetzen : []).map(String).filter(istMontag))].sort();
  const folgen = [];
  for (const ordner of await readdir(join(repo, 'podcast', 'folgen')).catch(() => [])) {
    try { folgen.push({ ordner, ...JSON.parse(await readFile(join(repo, 'podcast', 'folgen', ordner, 'folge.json'), 'utf8')) }); } catch { /* kein Folgenordner */ }
  }
  return { themen, aussetzen, folgen };
}
// Offene Themen in Reihenfolge: noch keine Folge trägt ihre id als themaId (ohneOrdner: diese Folge nicht mitzählen – für einreichen.mjs)
export function offeneThemen(plan, ohneOrdner = '') {
  const benutzt = new Set(plan.folgen.filter((f) => f.ordner !== ohneOrdner && f.themaId).map((f) => f.themaId));
  return plan.themen.filter((t) => !benutzt.has(t.id));
}
// Fahrplan ab einem Montag: je Woche erschienen (es gibt schon eine Folge mit diesem Datum), ausgesetzt oder das nächste offene Thema
// (null = die Redaktion wählt selbst)
export function fahrplan(plan, ab, wochen = 6) {
  const offen = offeneThemen(plan), aus = new Set(plan.aussetzen), zeilen = [];
  for (let i = 0, montag = ab; i < wochen; i++, montag = plusTage(montag, 7)) {
    const da = plan.folgen.find((f) => f.datum === montag);
    if (da) zeilen.push({ montag, erschienen: { nummer: da.nummer, titel: da.titel, ordner: da.ordner } });
    else if (aus.has(montag)) zeilen.push({ montag, ausgesetzt: true });
    else zeilen.push({ montag, thema: offen.shift() || null });
  }
  return zeilen;
}

// Für die Routine: Was ist am Erscheinungstag zu tun?
export async function planFuer(montag, opt = {}) {
  const plan = await planLesen(opt.repo, opt);
  const besetzung = await readFile(join(opt.repo || REPO, 'podcast', 'besetzung.json'), 'utf8').then(JSON.parse, () => ({}));
  const [jetzt] = fahrplan(plan, montag, 1), nachher = plan.aussetzen.filter((t) => t > montag);
  if (jetzt.erschienen) return { montag, ergebnis: 'erschienen', erschienen: jetzt.erschienen, nachher };
  if (jetzt.ausgesetzt) return { montag, ergebnis: 'ausgesetzt', nachher };
  const t = jetzt.thema, laenge = woerterFuer(t && t.minuten), pool = besetzung.gaststimmen || {};
  // Die Folge danach: der nächste Montag, der nicht ausgesetzt ist – für den Abschied („nächsten Montag“ stimmt dann nicht immer)
  let danach = plusTage(montag, 7);
  for (let i = 0; i < 60 && plan.aussetzen.includes(danach); i++) danach = plusTage(danach, 7);
  return {
    montag, ergebnis: 'folge', nachher, laenge, danach,
    thema: t ? { id: t.id, thema: t.thema, anweisungen: t.anweisungen || '' } : null,
    moderation: !t ? { art: 'waehlen' }
      : t.eigenerGast ? { art: 'eigener-gast', beschreibung: t.eigenerGast, stimme: t.gastStimme && pool[t.gastStimme] ? t.gastStimme : '' }
      : t.gast && besetzung.figuren?.[t.gast] ? { art: 'fest', gast: t.gast, name: besetzung.figuren[t.gast].name || t.gast } : { art: 'waehlen', ...(t.gast ? { fehlt: t.gast } : {}) },
    gaststimmen: Object.fromEntries(Object.entries(pool).map(([k, s]) => [k, `${s.name} – ${s.beschreibung}`])),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2), wert = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
  const montag = wert('--montag') || erscheinungstag();
  if (!istMontag(montag)) { console.error(`${montag} ist kein Montag.`); process.exit(1); }
  const opt = { themenDatei: wert('--themen') }, p = await planFuer(montag, opt);
  const langTag = (t) => new Date(t + 'T12:00:00Z').toLocaleDateString('de-DE', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }), lang = langTag(montag);
  if (args.includes('--json')) { console.log(JSON.stringify(p, null, 1)); console.log(`ERGEBNIS: ${p.ergebnis}`); process.exit(0); }
  console.log(`Erscheinungstag: ${lang} (${montag})`);
  if (p.ergebnis === 'erschienen') console.log(`Für diesen Montag gibt es schon Folge ${p.erschienen.nummer} („${p.erschienen.titel}“, podcast/folgen/${p.erschienen.ordner}) – nichts Neues schreiben.`);
  else if (p.ergebnis === 'ausgesetzt') console.log('Ausgesetzt: An diesem Montag erscheint auf Wunsch des Herausgebers keine Folge. Nichts schreiben, nichts einreichen. Die Themen der Liste kommen eine Woche später dran.');
  else {
    if (p.thema) {
      console.log(`Thema (oberstes offenes der Themenliste): „${p.thema.thema}“ – "themaId": "${p.thema.id}"`);
      console.log(p.thema.anweisungen ? `Anweisungen des Herausgebers:\n  ${p.thema.anweisungen.replace(/\n/g, '\n  ')}` : 'Anweisungen: keine – der Leitfaden gilt.');
    } else console.log('Thema: In der Themenliste ist keins offen – selbst wählen (Auftrag, Schritt 2 b), ohne „themaId“.');
    const m = p.moderation;
    if (m.art === 'fest') console.log(`Zweite Stimme: ${m.name} (${m.gast}) – so in der Verwaltung festgelegt; folge.json → "gast": "${m.gast}".`);
    else if (m.art === 'waehlen') console.log(`Zweite Stimme: Mitmoderation passend zum Thema selbst wählen (Auftrag, Schritt 2 c).${m.fehlt ? ` In der Liste steht „${m.fehlt}“ – diese Figur gibt es nicht mehr, sie kommt auch im Gespräch nicht vor.` : ''}`);
    else {
      console.log('Zweite Stimme: EIGENER GAST statt der Mitmoderation (Auftrag, Schritt 2 c, und LEITFADEN Abschnitt 2, „Eigener Gast“). Beschreibung des Herausgebers:');
      console.log(`  ${m.beschreibung.replace(/\n/g, '\n  ')}`);
      console.log(m.stimme ? `Stimme: "${m.stimme}" (${p.gaststimmen[m.stimme]}) – so festgelegt.` : `Stimme: passend zur Beschreibung wählen aus ${Object.entries(p.gaststimmen).map(([k, s]) => `"${k}" (${s})`).join(', ')}.`);
      console.log('Im Skript spricht der Gast als GAST; folge.json → "gast": "GAST", "gastFigur": { "name", "rolle", "stimme" }, "tempo": { "JONAS": 1, "GAST": 1 }.');
    }
    console.log(`Länge: ${p.laenge.text} → ${p.laenge.von.toLocaleString('de-DE')}–${p.laenge.bis.toLocaleString('de-DE')} gesprochene Wörter (prüft einreichen.mjs).`);
    if (p.danach !== plusTage(montag, 7)) console.log(`Abschied: Die Folge danach erscheint erst am ${langTag(p.danach)} – die Montage dazwischen sind ausgesetzt. Nicht „nächsten Montag“ ankündigen, sondern diesen Tag (oder gar keinen).`);
  }
  if (p.nachher.length) console.log(`Außerdem ausgesetzt: ${p.nachher.join(', ')}`);
  const wochen = Number(wert('--wochen'));
  if (wochen > 0) {
    const plan = await planLesen(undefined, opt);
    console.log('\nFahrplan:');
    for (const z of fahrplan(plan, montag, wochen)) console.log(`  ${z.montag}  ${z.erschienen ? `Folge ${z.erschienen.nummer} (schon da)` : z.ausgesetzt ? 'ausgesetzt' : z.thema ? z.thema.thema : 'Thema wählt die Redaktion'}`);
  }
  console.log(`ERGEBNIS: ${p.ergebnis}`);
}
