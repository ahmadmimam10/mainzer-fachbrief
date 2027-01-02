#!/usr/bin/env node
// einreichen.mjs – für die Wochenroutine (routinen/podcast.md): prüft eine neue Folge und lädt NUR ihren Ordner hoch.
// Danach baut die Action „Podcast produzieren“ (.github/workflows/podcast.yml) Ton, Prüfung, Abmischung und Seite.
//   node podcast/werkzeuge/einreichen.mjs podcast/folgen/02-thema            prüfen, dann Commit und Push
//   node podcast/werkzeuge/einreichen.mjs podcast/folgen/02-thema --probe    nur prüfen
// Exit 2 = Prüffehler (Dateien korrigieren und denselben Befehl wiederholen) · Exit 3 = Hochladen gescheitert
import { PAUSE_ERLAUBT, reinreden, zeileLesen } from './gespraech.mjs';
import { readFile, readdir, access } from 'node:fs/promises';
import { execFileSync, spawnSync } from 'node:child_process';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { planLesen, offeneThemen, woerterFuer } from './plan.mjs';

const WERKSTATT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = join(WERKSTATT, '..');
const args = process.argv.slice(2);
const FOLGE = resolve(args.find((a) => !a.startsWith('--')) || '.');
const NAME = basename(FOLGE);
const PFAD = relative(REPO, FOLGE).split('\\').join('/');
// Länge: ohne Wunsch 2.900–3.600 Wörter (≈ 20–25 Minuten; bis 29.11.2026: 2100–2900). Nennt das Thema in der Verwaltung eine Länge
// („minuten“), gilt die ungefähr – Bereich aus plan.mjs (woerterFuer). Wird unten nach dem Lesen der Themenliste festgelegt.
let WOERTER = [2900, 3600], LAENGE = 'wie üblich 20–25 Minuten';
const EIGEN = 'GAST';                  // Sprechername eines eigenen Gastes (Thema in der Verwaltung mit „eigenerGast“)
const regex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const QUELLEN_MIN = 12;
const KUERZEL_OK = new Set(['EU', 'UN', 'USA', 'OECD', 'ARD', 'ZDF', 'SWR', 'WDR', 'NDR', 'DIN', 'TV', 'OK', 'SPD', 'CDU', 'CSU', 'FDP', 'BSW']);   // Parteien werden ohnehin buchstabiert
const fehler = [], hinweise = [];
const gibt = (p) => access(p).then(() => true, () => false);

// ---------- Ordner und folge.json ----------
if (!/^[0-9]{2,3}-[a-z0-9]+(-[a-z0-9]+)*$/.test(NAME) || PFAD !== `podcast/folgen/${NAME}`) fehler.push(`Ordner muss podcast/folgen/<NN>-<thema> heißen (klein, ohne Umlaute), ist: ${PFAD}`);
let meta = {};
try { meta = JSON.parse(await readFile(join(FOLGE, 'folge.json'), 'utf8')); } catch (e) { fehler.push(`folge.json fehlt oder ist kein gültiges JSON (${e.message}).`); }
const nn = NAME.split('-')[0], slug = NAME.slice(nn.length + 1);
const bestand = await readFile(join(REPO, 'docs', 'daten', 'podcast.json'), 'utf8').then(JSON.parse, () => ({ folgen: [] }));
const vorhanden = (bestand.folgen || []).find((f) => f.id === meta.id);
const hoechste = Math.max(0, ...(bestand.folgen || []).map((f) => f.nummer || 0));
if (meta.id !== undefined) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(meta.datum)) || Number.isNaN(Date.parse(meta.datum))) fehler.push('folge.json: „datum“ muss JJJJ-MM-TT sein (Erscheinungstag, also der Montag).');
  else if (new Date(meta.datum + 'T12:00:00Z').getUTCDay() !== 1 && !args.includes('--kein-montag')) fehler.push(`folge.json: ${meta.datum} ist kein Montag. Die Folge wird am Sonntagabend geschrieben und erscheint am Montag danach – „datum“ (und damit „id“) auf diesen Montag setzen. Für eine Sonderfolge an einem anderen Tag: --kein-montag anhängen.`);
  if (meta.id !== `${meta.datum}-${slug}`) fehler.push(`folge.json: „id“ muss „${meta.datum}-${slug}“ sein.`);
  if (!Number.isInteger(meta.nummer) || meta.nummer < 1) fehler.push('folge.json: „nummer“ muss eine ganze Zahl sein.');
  else if (!vorhanden && meta.nummer !== hoechste + 1) fehler.push(`folge.json: „nummer“ muss ${hoechste + 1} sein (bisher höchste: ${hoechste}).`);
  if (Number(nn) !== meta.nummer) fehler.push(`Ordnername beginnt mit ${nn}, „nummer“ ist ${meta.nummer} – beides gleich halten (z. B. 02-…).`);
  if (meta.datei !== `folge-${nn}-${slug}.mp3`) fehler.push(`folge.json: „datei“ muss „folge-${nn}-${slug}.mp3“ sein.`);
  if (typeof meta.titel !== 'string' || meta.titel.length < 10 || meta.titel.length > 90) fehler.push('folge.json: „titel“ 10–90 Zeichen.');
  if (typeof meta.beschreibung !== 'string' || meta.beschreibung.length < 60 || meta.beschreibung.length > 320) fehler.push('folge.json: „beschreibung“ 60–320 Zeichen.');
  if (typeof meta.stand !== 'string' || !meta.stand.trim()) fehler.push('folge.json: „stand“ fehlt (Faktenstand, z. B. „30.11.2026“).');
  if (typeof meta.stimmen !== 'string' || !/KI/.test(meta.stimmen)) fehler.push('folge.json: „stimmen“ muss die KI-Kennzeichnung enthalten, z. B. „KI-generiert (ElevenLabs Eleven v4)“.');
}
// ---------- Themenliste aus der Verwaltung: Dran ist das oberste Thema, das noch keine Folge hat; ausgesetzte Montage bekommen keine ----------
const plan = await planLesen(REPO);
const themen = plan.themen;
const benutzt = new Set(plan.folgen.filter((f) => f.ordner !== NAME && f.themaId).map((f) => f.themaId));
const dran = offeneThemen(plan, NAME)[0];
const thema = meta.themaId ? themen.find((x) => x.id === meta.themaId) : null;
if (meta.datum && plan.aussetzen.includes(meta.datum) && !vorhanden) fehler.push(`Die Folge für ${meta.datum} ist in der Verwaltung ausgesetzt – an diesem Montag erscheint keine Folge. Nichts einreichen (node podcast/werkzeuge/plan.mjs zeigt den Plan).`);
if (thema) { const l = woerterFuer(thema.minuten); WOERTER = [l.von, l.bis]; LAENGE = l.text; }

// ---------- Besetzung: Jonas ist immer da, dazu genau eine zweite Stimme (folge.json → "gast") – Mitmoderation oder eigener Gast ----------
const besetzung = await readFile(join(WERKSTATT, 'besetzung.json'), 'utf8').then(JSON.parse, () => ({ gastgeber: 'JONAS', figuren: { JONAS: { tempo: 1 }, MIRA: { tempo: 1.02 } } }));
const FIGUREN = besetzung.figuren || {}, GASTGEBER = besetzung.gastgeber || 'JONAS', POOL = besetzung.gaststimmen || {};
const NAMEN = Object.values(FIGUREN).map((f) => f.name).filter(Boolean);
const eigen = thema && thema.eigenerGast ? thema : null, gf = (meta.gastFigur && typeof meta.gastFigur === 'object') ? meta.gastFigur : {};
if (meta.id !== undefined) {
  const WAEHLBAR = Object.keys(FIGUREN).filter((k) => k !== GASTGEBER && FIGUREN[k].stimme !== '');   // ohne Stimme noch nicht einsetzbar
  if (eigen) {
    // Eigener Gast: eine erfundene Figur nach der Beschreibung des Herausgebers, spricht als GAST statt der Mitmoderation
    if (meta.gast !== EIGEN) fehler.push(`Für dieses Thema hat der Herausgeber einen eigenen Gast beschrieben – folge.json: "gast": "${EIGEN}" (im Skript spricht er als ${EIGEN}) und "gastFigur" (LEITFADEN Abschnitt 2, „Eigener Gast“).`);
    const name = String(gf.name || '').trim(), vorname = name.split(/\s+/)[0] || '';
    if (!/^[\p{L}][\p{L} .'-]{1,39}$/u.test(name)) fehler.push('folge.json: „gastFigur.name“ fehlt – Name des Gastes, wie er sich vorstellt (2–40 Zeichen, eine erfundene Person).');
    else if (NAMEN.some((n) => n.toLowerCase() === vorname.toLowerCase())) fehler.push(`folge.json: „gastFigur.name“ – ${vorname} heißt schon eine Figur der Besetzung; dem Gast einen anderen Namen geben.`);
    if (typeof gf.rolle !== 'string' || gf.rolle.trim().length < 3 || gf.rolle.length > 80) fehler.push('folge.json: „gastFigur.rolle“ – was der Gast macht, 3–80 Zeichen (erscheint auf der Podcast-Seite).');
    if (!POOL[gf.stimme] || !POOL[gf.stimme].stimme) fehler.push(`folge.json: „gastFigur.stimme“ muss eine der Gaststimmen aus podcast/besetzung.json sein: ${Object.keys(POOL).join(', ') || '(keine angelegt)'}.`);
    else if (eigen.gastStimme && gf.stimme !== eigen.gastStimme) fehler.push(`In der Verwaltung ist für den Gast die Stimme „${eigen.gastStimme}“ festgelegt – folge.json: "gastFigur": { …, "stimme": "${eigen.gastStimme}" }.`);
    if (name) NAMEN.push(...new Set([name, vorname, name.split(/\s+/).pop()].filter((n) => n.length > 1)));   // auch den Gast nicht mit Namen anreden
  } else if (meta.gast === EIGEN) fehler.push(`Einen eigenen Gast (${EIGEN}) gibt es nur, wenn der Herausgeber ihn beim Thema in der Verwaltung beschrieben hat – sonst moderiert jemand aus der Besetzung mit: ${WAEHLBAR.join(', ')}.`);
  else if (!meta.gast || !WAEHLBAR.includes(meta.gast)) fehler.push(`folge.json: „gast“ muss eine Figur mit Stimme aus podcast/besetzung.json sein: ${WAEHLBAR.join(', ')}.`);
  // Figuren mit „nurAufWunsch“ wählt die Redaktion nie von sich aus
  if (FIGUREN[meta.gast]?.nurAufWunsch && (thema || {}).gast !== meta.gast) fehler.push(`${FIGUREN[meta.gast].name} moderiert nur mit, wenn der Herausgeber es beim Thema in der Verwaltung eingetragen hat – sonst jemand anderen wählen (LEITFADEN Abschnitt 2, „Redeprofile“).`);
  const tempoVon = (k) => k === EIGEN ? (POOL[gf.stimme] || {}).tempo || 1 : FIGUREN[k].tempo || 1;
  const soll = Object.fromEntries([GASTGEBER, meta.gast].filter((k) => FIGUREN[k] || (k === EIGEN && eigen)).map((k) => [k, tempoVon(k)]));
  const ok = meta.tempo && typeof meta.tempo === 'object' && Object.keys(soll).every((k) => meta.tempo[k] > 0.9 && meta.tempo[k] < 1.12);
  if (!ok) fehler.push(`folge.json: „tempo“ braucht Werte für Gastgeber und Gast, wie in podcast/besetzung.json: ${JSON.stringify(soll)}.`);
}

if (meta.themaId) {
  const t = themen.find((x) => x.id === meta.themaId);
  if (!t) fehler.push(`folge.json: „themaId“ ${meta.themaId} steht nicht in daten/podcast-themen.json.`);
  else if (benutzt.has(meta.themaId)) fehler.push(`folge.json: Zum Thema „${t.thema}“ gibt es schon eine Folge.`);
  else if (!vorhanden && dran && meta.themaId !== dran.id) fehler.push(`folge.json: Dran ist das oberste offene Thema „${dran.thema}“ – "themaId": "${dran.id}".`);
} else if (!vorhanden && dran) fehler.push(`In der Themenliste wartet „${dran.thema}“: folge.json braucht "themaId": "${dran.id}", und die Folge muss dieses Thema mit seinen Anweisungen behandeln.`);
if (meta.themaId) {
  const t = themen.find((x) => x.id === meta.themaId) || {};
  console.log(`Thema aus der Verwaltung: ${t.thema || meta.themaId}${t.gast ? ` · Gast laut Liste: ${t.gast}` : ''}${t.eigenerGast ? ` · eigener Gast: ${gf.name || '?'}${gf.rolle ? ` (${gf.rolle})` : ''}, Stimme ${gf.stimme || '?'}` : ''} · Länge: ${LAENGE}`);
  if (t.gast && FIGUREN[t.gast] && meta.gast !== t.gast) fehler.push(`Für dieses Thema ist in der Verwaltung ${(FIGUREN[t.gast] || {}).name || t.gast} als Gast eingetragen – folge.json: "gast": "${t.gast}".`);
}

// ---------- skript.txt ----------
let skript = '';
try { skript = await readFile(join(FOLGE, 'skript.txt'), 'utf8'); } catch { fehler.push('skript.txt fehlt.'); }
if (skript) {
  const zeilen = skript.split(/\r?\n/);
  const erstesKapitel = zeilen.findIndex((z) => z.startsWith('## '));
  if (!zeilen.slice(0, Math.max(0, erstesKapitel)).some((z) => /^#>\s*musik\s+thema\b/.test(z.trim()))) fehler.push('Die Titelmelodie fehlt: „#> musik thema“ gehört direkt vor das erste „## …“.');
  const letzte = zeilen.map((z) => z.trim()).filter(Boolean).pop() || '';
  if (!/^#>\s*musik\s+outro\b/.test(letzte)) fehler.push('Der Abspann fehlt: „#> musik outro“ muss die letzte Zeile sein.');
  if (zeilen.some((z) => /^#>\s*musik\s+(uebergang|intro)\b/.test(z.trim()))) fehler.push('Keine Übergangs- oder Intro-Musik (Wunsch des Nutzers): nur „thema“ am Anfang und „outro“ am Ende.');
  let quellen = 0, praxis = 0;
  const sprecher = new Set();
  const haupt = [];     // Beiträge ohne Einwürfe, für die Prüfung des Gesprächs
  let einwuerfe = 0;
  // Nichts Geseufztes, kaum Nachdenkliches (LEITFADEN Abschnitt 5, Rückmeldung vom 2.1.2027); Jonas kündigt einen Seitenwechsel nicht an (Redeprofil Abschnitt 2)
  const SEUFZER = /\[[^\]]*(sigh|exhal|inhal|breath|groan|gasp|whisper)[^\]]*\]/i, NACHDENKLICH = /\[[^\]]*(thoughtful|pensive|reflective|contemplat|ponder|hesita|concerned|softly|wistful|melanchol|weary|resigned)[^\]]*\]/i, NACHDENKLICH_MAX = 2;
  const SEITENWECHSEL = /\bGegenseite\b|\bGegenzahl\b|\bjetzt die Bremse\b|\b(nehme|vertrete|spiele|kommt)\b[^.!?]{0,25}\bandere Seite\b/i;
  const nachdenklich = [], hm = [], wechsel = [];
  zeilen.forEach((roh, i) => {
    const z = roh.trim(), wo = `skript.txt, Zeile ${i + 1}`;
    if (z.startsWith('#@')) {
      quellen++; if (haupt.length) haupt[haupt.length - 1].quelle = true;
      const teile = z.slice(2).split('|').map((s) => s.trim());
      if (/^Aus der Praxis:/i.test(teile[0] || '')) praxis++;
      if (teile.length < 3 || !teile[0] || !teile[1] || !/^https:\/\/\S+$/.test(teile[2])) fehler.push(`${wo}: Quelle braucht „#@ Aussage | Fundstelle | https://…“.`);
      return;
    }
    const b = z.startsWith('#') ? null : zeileLesen(z);
    if (!b) return;
    const m = [z, b.einwurf ? '+' : '', b.sprecher, [b.text, b.rest].filter(Boolean).join(' ')];
    if (![GASTGEBER, meta.gast].includes(m[2])) { fehler.push(`${wo}: „${m[2]}“ spricht hier nicht mit – in dieser Folge nur ${GASTGEBER} und der Gast ${meta.gast || '(folge.json → gast)'}.`); return; }
    if (!m[1]) { if (haupt.at(-1)?.rest && b.pause === null) b.pause = -0.05; sprecher.add(m[2]); haupt.push({ ...b, wo }); } else einwuerfe++;
    if (b.pause !== null && (b.pause < PAUSE_ERLAUBT[0] || b.pause > PAUSE_ERLAUBT[1])) fehler.push(`${wo}: Pause ${b.pause} – erlaubt sind ${PAUSE_ERLAUBT[0]} bis ${PAUSE_ERLAUBT[1]} Sekunden (LEITFADEN Abschnitt 4 „Gespräch“).`);
    if (b.einwurf && (b.pause !== null || b.rest)) fehler.push(`${wo}: Ein Einwurf („+NAME:“) bekommt keine Pause und kein „//“.`);
    if (FIGUREN[m[2]]?.tagsNurErlaubte && /\[[^\]]*(sigh|groan|exhale|inhale|breath|gasp|whisper|quiet|soft|hush|amaze|wistful|relie)[^\]]*\]/i.test(m[3])) fehler.push(`${wo}: bei ${FIGUREN[m[2]].name} nichts Geseufztes, Geflüstertes oder Gehauchtes – Regieanweisung entfernen (${FIGUREN[m[2]].redeprofil || 'Redeprofil'}).`);
    if (FIGUREN[m[2]]?.tagsNurErlaubte && /\[[^\]]*(nostalg|fond|proud|annoy|disappoint|serious|cheerful|happy|lively|upbeat|quickly|sarcas)[^\]]*\]/i.test(m[3])) fehler.push(`${wo}: Dieses Gefühl passt nicht zu ${FIGUREN[m[2]].name} – erlaubte Regieanweisungen stehen im Redeprofil, Abschnitt 7 (${FIGUREN[m[2]].redeprofil || 'Redeprofil'}).`);
    const gesprochen = m[3].replace(/\[[^\]]*\]/g, ' ');
    if (SEUFZER.test(m[3])) fehler.push(`${wo}: kein Seufzen, Ausatmen oder Flüstern – Regieanweisung entfernen (LEITFADEN Abschnitt 5).`);
    if (NACHDENKLICH.test(m[3])) nachdenklich.push(i + 1);
    if (!m[1] && /^\s*Hm\b/i.test(gesprochen)) hm.push(i + 1);
    if (m[2] === GASTGEBER && SEITENWECHSEL.test(gesprochen)) wechsel.push(i + 1);
    if (/[§%€]/.test(gesprochen)) fehler.push(`${wo}: Zeichen § % € ausschreiben („Paragraf“, „Prozent“, „Euro“).`);
    if (/\b(Abs|Nr|bzw|ca|ggf|usw|vgl|inkl|evtl)\.|\b[zZ]\.\s?[bB]\.|\bd\.\s?h\./.test(gesprochen)) fehler.push(`${wo}: Abkürzung ausschreiben (Absatz, Nummer, beziehungsweise, zum Beispiel …).`);
    for (const k of gesprochen.match(/\b[A-ZÄÖÜ]{2,}[a-zäöü]?\b/g) || []) if (!KUERZEL_OK.has(k)) fehler.push(`${wo}: Kürzel „${k}“ ausschreiben – ElevenLabs spricht es sonst falsch.`);
    // Keine Anrede mit Namen („Jonas, …“, „…, Mira?“): Namen fallen nur bei der Selbstvorstellung („Ich bin Jonas“).
    for (const n of NAMEN) {
      const r = regex(n), anrede = new RegExp(String.raw`(^|[.!?…:]\s+)${r}\s*[,.!?…]|,\s*${r}\s*[.!?…,]|\b(Hey|Ach|Also|Na|Komm|Moment|Stopp|Danke),?\s+${r}\b`);
      if (anrede.test(gesprochen.replace(/\s+/g, ' ').trim())) fehler.push(`${wo}: keine Anrede mit Namen („${n}, …“) – die Frage oder den Einwand ohne Namen formulieren (LEITFADEN Abschnitt 4).`);
    }
    if (/\[[^\]]*[äöüÄÖÜß][^\]]*\]/.test(m[3])) fehler.push(`${wo}: Regieanweisungen in [ ] auf Englisch schreiben (z. B. [calm], [warmly]).`);
  });
  if (nachdenklich.length > NACHDENKLICH_MAX) fehler.push(`skript.txt: ${nachdenklich.length}-mal ein nachdenklicher oder gehauchter Ton (Zeilen ${nachdenklich.join(', ')}) – höchstens ${NACHDENKLICH_MAX} je Folge, besser keiner: [calm] oder gar keine Regieanweisung (LEITFADEN Abschnitt 5).`);
  if (hm.length > 2) hinweise.push(`${hm.length} Beiträge fangen mit „Hm“ an (Zeilen ${hm.join(', ')}) – höchstens zwei je Folge.`);
  if (wechsel.length) hinweise.push(`Zeile ${wechsel.join(', ')}: Jonas kündigt an, dass er die Seite wechselt – einfach sagen, was dagegenspricht, und erst, wenn die Idee zu Ende gedacht ist (Redeprofil Abschnitt 2).`);
  // ---------- Gespräch: Pausen, Hineinreden, Rhythmus (LEITFADEN Abschnitt 4 „Gespräch“) ----------
  const worte = (t) => (t.replace(/\[[^\]]*\]/g, ' ').match(/[\p{L}\p{N}]+/gu) || []).length;
  haupt.forEach((b, i) => {
    const vor = haupt[i - 1], nach = haupt[i + 1];
    if (b.rest && (!nach || nach.sprecher === b.sprecher)) fehler.push(`${b.wo}: Nach „//“ muss die andere Person übernehmen.`);
    if (b.rest && worte(b.rest) < 3) fehler.push(`${b.wo}: Nach „//“ den Satz ganz zu Ende schreiben (mindestens drei Wörter) – der Anfang ist noch zu hören, während die andere Person schon anfängt.`);
    if (!reinreden(b)) return;
    if (!vor || vor.sprecher === b.sprecher) fehler.push(`${b.wo}: Hineinreden (Pause unter null) geht nur in den Satz der anderen Person.`);
    if (worte(b.text) > 14) fehler.push(`${b.wo}: Hineinreden kurz halten (höchstens 14 Wörter) – den Rest in eine eigene Zeile derselben Person schreiben.`);
    if (vor?.quelle) hinweise.push(`${b.wo}: Hier wird in eine Aussage mit Quelle hineingeredet – Fakten, Zahlen und Recht besser ausreden lassen.`);
  });
  if (haupt.length) {
    const w = haupt.map((b) => worte(b.text)), rein = haupt.filter(reinreden).length, heftig = haupt.filter((b) => b.heftig).length;
    hinweise.push(`Gespräch: ${w.filter((n) => n <= 6).length} sehr kurze Beiträge (bis 6 Wörter), ${w.filter((n) => n >= 60).length} lange (ab 60), ${rein}-mal Hineinreden${heftig ? ` (davon ${heftig} aufgebracht)` : ''}, ${haupt.filter((b) => b.pause !== null && b.pause >= 0.8).length} Denkpausen, ${einwuerfe} leise Reaktionen.`);
    const stellen = haupt.map((b, i) => (reinreden(b) ? i : -1)).filter((i) => i >= 0);
    for (const i of stellen) {
      const b = haupt[i], nie = /^gar nicht/.test(FIGUREN[b.sprecher]?.profil?.reinreden || '');
      hinweise.push(`${b.wo}: ${FIGUREN[b.sprecher]?.name || b.sprecher} redet hinein („${b.text.replace(/\[[^\]]*\]/g, ' ').trim().slice(0, 50)}“) – Widerspruch, Ergänzung oder eine Idee? Und fängt es mit einem Signal an („Warte kurz, …“, „Ja, und …“, eine Gegenfrage)? Sonst ausreden lassen.${nie ? ' Diese Figur redet normalerweise nie hinein.' : ''}`);
    }
    // Takt: Abstände in Wörtern fast gleich → klingt mechanisch
    const ab = stellen.slice(1).map((i, k) => w.slice(stellen[k], i).reduce((a, n) => a + n, 0)), mittel = ab.reduce((a, n) => a + n, 0) / (ab.length || 1);
    if (ab.length >= 3 && Math.sqrt(ab.reduce((a, n) => a + (n - mittel) ** 2, 0) / ab.length) < mittel * 0.35) hinweise.push('Das Hineinreden kommt in fast gleichen Abständen – das klingt mechanisch.');
    let gleich = 1, laengste = 1; for (let i = 1; i < w.length; i++) { gleich = w[i] > 6 && w[i - 1] > 6 && Math.abs(w[i] - w[i - 1]) <= Math.max(4, w[i - 1] * 0.25) ? gleich + 1 : 1; laengste = Math.max(laengste, gleich); }
    if (laengste >= 5) hinweise.push(`${laengste} Beiträge hintereinander sind fast gleich lang – das klingt nach Pingpong.`);
  }
  if (quellen < QUELLEN_MIN) fehler.push(`Nur ${quellen} Quellenangaben – jede Faktenaussage braucht eine „#@“-Zeile (mindestens ${QUELLEN_MIN}).`);
  // Kein Fehler, nur eine Erinnerung: Beispiele aus dem Arbeitsalltag sollen möglichst eine Fundstelle haben.
  hinweise.push(praxis
    ? `${praxis} Fundstelle${praxis === 1 ? '' : 'n'} zu Beispielen aus dem Arbeitsalltag („#@ Aus der Praxis: …“).`
    : 'Kein Beispiel aus dem Arbeitsalltag hat eine Fundstelle („#@ Aus der Praxis: … | … | https://…“) – möglichst nachtragen (LEITFADEN Abschnitt 6).');
  if (meta.gast && !(sprecher.has(GASTGEBER) && sprecher.has(meta.gast))) fehler.push(`Im Skript müssen ${GASTGEBER} und der Gast ${meta.gast} sprechen.`);

  const probe = spawnSync(process.execPath, [join(WERKSTATT, 'werkzeuge', 'erzeugen.mjs'), FOLGE, '--probe'], { encoding: 'utf8' });
  if (probe.status !== 0) fehler.push(`erzeugen.mjs --probe scheitert: ${(probe.stderr || probe.stdout).trim().slice(-400)}`);
  else {
    const w = Number((probe.stdout.match(/(\d+) gesprochene Wörter/) || [])[1]);
    const g = probe.stdout.match(/Größter Teil: (\d+) Zeichen \(Grenze (\d+)\)/);
    if (!w || w < WOERTER[0] || w > WOERTER[1]) fehler.push(`${w || '?'} gesprochene Wörter – gewünscht ${WOERTER[0]}–${WOERTER[1]} (${LAENGE}).`);
    if (g && Number(g[1]) > Number(g[2])) fehler.push(`Ein Teil hat ${g[1]} Zeichen (Grenze ${g[2]}) – Abschnitt teilen.`);
    console.log(probe.stdout.trim().split('\n').slice(0, 4).join('\n'));
  }
}

// ---------- Gedächtnis: Rückblick dieser Folge und Rückbezüge auf frühere (LEITFADEN Abschnitt 4 „Gedächtnis“ und Abschnitt 7) ----------
const rueckblick = await readFile(join(FOLGE, 'rueckblick.md'), 'utf8').catch(() => '');
if (!rueckblick.trim()) fehler.push('rueckblick.md fehlt: der kurze Rückblick auf diese Folge fürs Gedächtnis des Podcasts (LEITFADEN Abschnitt 7, Muster: podcast/folgen/01-strukturreform/rueckblick.md).');
else {
  if (rueckblick.length < 600 || rueckblick.length > 6000) fehler.push(`rueckblick.md hat ${rueckblick.length} Zeichen – gewünscht 600 bis 6.000 (Stichpunkte, nur was wirklich gesagt wurde).`);
  for (const t of ['## Worum es ging', '## Was wir festgestellt haben', '## Offen geblieben']) if (!rueckblick.includes(t)) fehler.push(`rueckblick.md: Abschnitt „${t.slice(3)}“ fehlt.`);
}
const frueher = new Map();
for (const name of await readdir(join(WERKSTATT, 'folgen')).catch(() => [])) {
  if (name === NAME) continue;
  try { const m = JSON.parse(await readFile(join(WERKSTATT, 'folgen', name, 'folge.json'), 'utf8')); if (m.id) frueher.set(m.id, m); } catch { /* kein Folgenordner */ }
}
const ausgeblendet = new Set((await readFile(join(REPO, 'daten', 'podcast-ausgeblendet.json'), 'utf8').then(JSON.parse, () => ({}))).versteckt || []);
let bezuege = 0;
skript.split(/\r?\n/).forEach((roh, i) => {
  const z = roh.trim(); if (!/^#@\s*Rückbezug:/i.test(z)) return;
  bezuege++;
  const id = (z.match(/[?&]folge=([a-z0-9-]+)/) || [])[1], wo = `skript.txt, Zeile ${i + 1}`;
  if (!id || !frueher.has(id)) fehler.push(`${wo}: Ein Rückbezug braucht den Link zur früheren Folge (https://boniblatt-mainz.de/podcast.html?folge=<id>). Bekannte Folgen: ${[...frueher.keys()].join(', ') || 'noch keine'}.`);
  else if (ausgeblendet.has(id)) fehler.push(`${wo}: Folge ${frueher.get(id).nummer} ist ausgeblendet – kein Rückbezug darauf.`);
});
if (bezuege > 3) fehler.push(`${bezuege} Rückbezüge auf frühere Folgen – höchstens drei, und nur, wo sie dem Inhalt dienen.`);
if (frueher.size) hinweise.push(bezuege ? `${bezuege} ${bezuege === 1 ? 'Rückbezug' : 'Rückbezüge'} auf frühere Folgen („#@ Rückbezug: …“).` : 'Kein Rückbezug auf frühere Folgen – in Ordnung, wenn nichts passte.');

hinweise.forEach((h) => console.log(`Hinweis: ${h}`));
if (fehler.length) {
  console.error(`\n${fehler.length} Prüffehler – bitte korrigieren und denselben Befehl wiederholen:\n- ${[...new Set(fehler)].slice(0, 40).join('\n- ')}`);
  process.exit(2);
}
console.log(`\nFolge ${meta.nummer} „${meta.titel}“ ist in Ordnung.`);
if (args.includes('--probe')) process.exit(0);

// ---------- Hochladen: nur dieser Ordner ----------
const git = (a, still = false) => execFileSync('git', a, { cwd: REPO, encoding: 'utf8', stdio: still ? ['ignore', 'pipe', 'pipe'] : ['ignore', 'inherit', 'inherit'] });
const versuch = (a) => { try { git(a); return true; } catch { return false; } };
const identitaet = (() => { try { return git(['config', 'user.email'], true).trim(); } catch { return ''; } })()
  ? [] : ['-c', 'user.name=Boniblatt-Podcast', '-c', 'user.email=41898282+github-actions[bot]@users.noreply.github.com'];
// Tokenverbrauch dieses Laufs festhalten (daten/verbrauch.json – Verwaltung und Tagesbericht rechnen daraus den Anteil am Kontingent); darf nie stören
const mit = [PFAD];
try {
  const { verbrauchErfassen } = await import('../../werkzeuge/verbrauch.mjs');
  const v = await verbrauchErfassen('podcast', meta.datum);
  if (v.fehlt) console.log(`Verbrauch nicht erfasst: ${v.fehlt}.`); else { mit.push('daten/verbrauch.json'); console.log(`Verbrauch erfasst: ${v.eingabe + v.cache_schreiben} Tokens neu gelesen, ${v.ausgabe} geschrieben.`); }
} catch (e) { console.log('Verbrauch nicht erfasst: ' + e.message); }
git(['add', '--', ...mit]);
const geaendert = (() => { try { git(['diff', '--cached', '--quiet', '--', PFAD], true); return false; } catch { return true; } })();
if (!geaendert) { console.log('Nichts Neues hochzuladen – der Ordner ist schon so im Repository.'); process.exit(0); }
git([...identitaet, 'commit', '-q', '-m', `Podcast: Skript Folge ${meta.nummer} – ${meta.titel}`, '--', ...mit]);
for (let n = 1; n <= 3; n++) {
  if (versuch(['push', '-q', 'origin', 'HEAD:main'])) {
    console.log(`Skript auf main. Die Action „Podcast produzieren“ nimmt jetzt auf und veröffentlicht die Folge (etwa 15 Minuten).`);
    process.exit(0);
  }
  console.log(`Push auf main abgelehnt (Versuch ${n}) – hole den neuen Stand und versuche es erneut.`);
  if (!versuch(['pull', '-q', '--rebase', 'origin', 'main'])) { versuch(['rebase', '--abort']); break; }
}
const zweig = `claude/podcast-${meta.datum}`;
if (versuch(['push', '-q', '-f', 'origin', `HEAD:${zweig}`])) {
  console.log(`Push auf main nicht möglich – das Skript liegt auf ${zweig}; „Ausgabe übernehmen“ führt es nach main und startet die Produktion.`);
  process.exit(0);
}
console.error('Hochladen fehlgeschlagen: weder main noch der Ausweich-Branch ließen sich pushen.');
process.exit(3);
