#!/usr/bin/env node
// Vertont die Hörfassungen je Ressort der neuesten Ausgaben als MP3.
//   • Ab dem Stichtag (ELEVENLABS_AB, Vorgabe 2026-11-24): ElevenLabs Eleven v4, vier Stimmen im Wechsel
//     (Mira, Jonas, Anja und Jens – dieselben trockenen, studioklaren Stimmen wie im Podcast, siehe podcast/besetzung.json) –
//     je Werktag und Ressort reihum, nie zweimal dieselbe Stimme an einem Tag. Braucht das Secret ELEVENLABS_API_KEY.
//     Bis 27.11.2026 lasen für Anja und Jens zwei ältere Stimmen; eine davon klang hallig („nicht so klar und studiomäßig“).
//     Zu jeder Aufnahme liefert ElevenLabs die Zeit jedes Zeichens: Daraus entstehen die Satzzeiten („marken“ in audio.json),
//     damit der mitlaufende Text auf der Seite genau zum Ton passt (vorher geschätzt – mal eine Sekunde zu früh).
//   • Ältere Ausgaben und jeder Ausfall von ElevenLabs (kein Schlüssel, Kontingent leer, Fehler): Azure Speech
//     (Gratis-Tarif F0) wie bisher. Ohne beide Schlüssel liest die Seite mit der Browser-Stimme vor.
// Läuft beim Veröffentlichen der Seite (.github/workflows/seite.yml). Die MP3s kommen NICHT ins Repository:
//   .audio-cache/<hash>.mp3 (Azure) bzw. el-<hash>.mp3 (ElevenLabs) bleibt per actions/cache erhalten (keine doppelten Kosten)
//   docs/audio/<datum>-<ressort>-*.mp3  und  docs/daten/audio.json  nur im veröffentlichten Seitenpaket
//
//   node werkzeuge/vertonen.mjs                vertonen (braucht die beiden Umgebungsvariablen)
//   node werkzeuge/vertonen.mjs --trocken      nur anzeigen, was vertont würde (ohne Azure)
//   node werkzeuge/vertonen.mjs --stimmproben  kurze Hörprobe je deutscher Stimme nach stimmproben/ (Workflow „Stimmproben“)
//
// Einstellbar über Repository-Variablen (GitHub → Settings → Secrets and variables → Actions → Variables):
//   ELEVENLABS_AB       Stichtag JJJJ-MM-TT; ältere Ausgaben behalten ihre Azure-Fassung (Vorgabe 2026-11-24)
//   ELEVENLABS_STIMMEN  z. B. Mira:zKHQdbB8oaQ7roNTiDTK,Jonas:z1EhmmPwF0ENGYE8dBE6 (Reihenfolge = Wechsel)
//   ELEVENLABS_MAX      höchstens so viele Zeichen je Lauf an ElevenLabs (Vorgabe 15000, Rest über Azure)
//   ELEVENLABS_PODCAST_RESERVE  Credits, die je noch ausstehender Podcast-Folge bis zur Aufladung frei bleiben (Vorgabe 12000)
//   AZURE_SPEECH_STIMME  z. B. de-DE-KatjaNeural (mehrere mit Komma = Ersatzstimmen)
//   AZURE_SPEECH_STIL    z. B. cheerful (nur bei Stimmen, die diesen Sprechstil kennen)
//   AZURE_SPEECH_TEMPO   z. B. +6%     AZURE_SPEECH_HOEHE  z. B. +2%
//
// Das Skript bricht nie mit Fehler ab: Scheitert die Vertonung, wird die Seite trotzdem veröffentlicht.
import { createHash } from "node:crypto";
import { appendFileSync, existsSync } from "node:fs";
import { copyFile, mkdir, readdir, readFile, stat, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";

const TROCKEN = process.argv.includes("--trocken");
const PROBEN = process.argv.includes("--stimmproben");
const KEY = (process.env.AZURE_SPEECH_KEY || "").trim();
const REGION = (process.env.AZURE_SPEECH_REGION || "").trim().toLowerCase().replace(/\s+/g, "");
const sicher = (wert, muster, vorgabe) => (muster.test((wert || "").trim()) ? wert.trim() : vorgabe);
const STIMMEN = (process.env.AZURE_SPEECH_STIMME || "de-DE-SeraphinaMultilingualNeural,de-DE-KatjaNeural")
  .split(",").map(s => s.trim()).filter(s => /^[a-z]{2}-[A-Z]{2}-[A-Za-z]+Neural$/.test(s));
const STIL = sicher(process.env.AZURE_SPEECH_STIL, /^[a-z-]{3,30}$/, "");
const TEMPO = sicher(process.env.AZURE_SPEECH_TEMPO, /^[+-]\d{1,2}%$/, "+3%");
const HOEHE = sicher(process.env.AZURE_SPEECH_HOEHE, /^[+-]\d{1,2}%$/, "+0%");
const FORMAT = "audio-24khz-48kbitrate-mono-mp3";
const BYTES_PRO_SEKUNDE = 6000;            // 48 kbit/s (Azure)
const EL_KEY = (process.env.ELEVENLABS_API_KEY || "").trim();
const EL_AB = sicher(process.env.ELEVENLABS_AB, /^\d{4}-\d{2}-\d{2}$/, "2026-11-24");
const EL_MAX = Number(sicher(process.env.ELEVENLABS_MAX, /^\d{3,6}$/, "15000"));
const EL_MODELL = "eleven_v4";
const EL_FORMAT = "mp3_44100_96";
const EL_BYTES_PRO_SEKUNDE = 12000;        // 96 kbit/s
const EL_STIMMEN = (sicher(process.env.ELEVENLABS_STIMMEN, /^[A-Za-zÄÖÜäöüß]+:[A-Za-z0-9]{16,32}(,[A-Za-zÄÖÜäöüß]+:[A-Za-z0-9]{16,32})*$/,
  "Mira:zKHQdbB8oaQ7roNTiDTK,Jonas:z1EhmmPwF0ENGYE8dBE6,Anja:1iF3vHdwHKuVKSPDK23Z,Jens:K5ZVtkkBnuPY6YqXs70E"))
  .split(",").map(s => { const [name, id] = s.split(":"); return { name, id }; });
// Aussprache für ElevenLabs: Abkürzungen ausschreiben, die die Stimme sonst buchstabiert oder verschluckt.
const AUSSPRACHE = [
  [/Quartiersmanage/g, "Quartiermanage"], [/quartiersmanage/g, "quartiermanage"],     // es heißt Quartiermanagement, ohne s
  [/\bKJHSRG\b/g, "Kinder- und Jugendhilfestrukturreformgesetz"], [/\bKJSG\b/g, "Kinder- und Jugendstärkungsgesetz"],
  [/\bISM\b/g, "Institut für Sozialpädagogische Forschung Mainz"],
  [/\bSGB (VIII|XII|XI|IX|X|VII|VI|V|IV|III|II|I)\b/g, (_, r) => "Sozialgesetzbuch " + { I: "Eins", II: "Zwei", III: "Drei", IV: "Vier", V: "Fünf", VI: "Sechs", VII: "Sieben", VIII: "Acht", IX: "Neun", X: "Zehn", XI: "Elf", XII: "Zwölf" }[r]],
  [/§§\s*/g, "Paragrafen "], [/§\s*/g, "Paragraf "], [/\bz\.\s?B\./g, "zum Beispiel"], [/\bu\.\s?a\./g, "unter anderem"],
  [/\bd\.\s?h\./g, "das heißt"], [/\bbzw\./g, "beziehungsweise"], [/\bca\./g, "circa"], [/\bNr\./g, "Nummer"], [/\bAbs\./g, "Absatz"],
];
const aussprechen = text => AUSSPRACHE.reduce((t, [muster, ersatz]) => t.replace(muster, ersatz), text);
// Satzzeiten für den mitlaufenden Text: Die Seite (docs/blatt/bb.js) teilt die Hörfassung an Satzenden in Sätze – genau so wird hier
// geteilt. Zu jedem Satz Beginn und Ende in Sekunden, gelesen aus den Zeichenzeiten von ElevenLabs. Die Stimme spricht den Text nach
// „aussprechen“ (ausgeschriebene Abkürzungen): Die Stelle eines Satzanfangs im gesprochenen Text ist die Länge des ebenso umgeschriebenen
// Textes davor.
function satzZeiten(text, zeichen) {
  const start = zeichen?.character_start_times_seconds, ende = zeichen?.character_end_times_seconds;
  if (!Array.isArray(start) || !Array.isArray(ende) || !start.length) return null;
  const rund = x => Math.round(x * 100) / 100, marken = [], muster = /(?<=[.!?…])\s+/g;
  let von = 0, m;
  const satz = (a, b) => { if (!text.slice(a, b).trim()) return; const i = Math.min(start.length - 1, aussprechen(text.slice(0, a)).length), j = Math.min(ende.length - 1, Math.max(i, aussprechen(text.slice(0, b)).length - 1)); marken.push([rund(start[i]), rund(ende[j])]); };
  while ((m = muster.exec(text))) { satz(von, m.index); von = m.index + m[0].length; }
  satz(von, text.length);
  return marken.every((x, i) => Number.isFinite(x[0]) && Number.isFinite(x[1]) && x[1] >= x[0] && (!i || x[0] >= marken[i - 1][0])) ? marken : null;
}
const ANZAHL_AUSGABEN = 5;                 // so viele neueste Ausgaben bekommen Ton
const MIN_ZEICHEN = 200, MAX_ZEICHEN = 3200;
const CACHE = ".audio-cache";
const RESSORTS = ["jugendhilfeplanung", "fruehe-hilfen", "quartiersmanagement", "drogenhilfe"];
// Soll ein Bereich erst ab einem späteren Tag von ElevenLabs gesprochen werden, hier eintragen ({ id: "JJJJ-MM-TT" }); bis dahin liest Azure.
// Die Drogenhilfe stand bis 30.11.2026 hier (Azure bis 23.12.) – die Azure-Stimme klang neben den anderen Bereichen „komisch“.
const EL_AB_BEREICH = {};
const elAb = r => (EL_AB_BEREICH[r] && EL_AB_BEREICH[r] > EL_AB ? EL_AB_BEREICH[r] : EL_AB);

// Podcast-Reserve: Hörfassungen und Podcast teilen sich ein Monatskontingent. Vor dem Vertonen fragt das Skript den Stand ab und hält
// für jede Folge, die bis zur nächsten Aufladung noch erscheint (montags), Credits zurück. Reicht der Rest nicht, liest Azure die
// Hörfassung – der Podcast hat keinen Ersatz, die Hörfassung schon. Ist der Stand nicht abfragbar, gilt keine Reserve (wie früher).
const EL_PODCAST_RESERVE = Number(sicher(process.env.ELEVENLABS_PODCAST_RESERVE, /^\d{1,6}$/, "12000"));   // Credits je Folge (Sprache, Prüfung, ein neu aufgenommener Teil)
const EL_CREDITS_JE_ZEICHEN = 0.5;        // vorsichtig gerechnet; abgerechnet werden rund 0,44
const EL_FRISCH_TAGE = 3;                 // neu aufgenommen werden nur Ausgaben der letzten Tage (übers Wochenende); ältere behalten, was sie haben
async function elSpielraum() {
  try {
    const antwort = await fetch("https://api.elevenlabs.io/v1/user/subscription", { headers: { "xi-api-key": EL_KEY }, signal: AbortSignal.timeout(20000) });
    if (!antwort.ok) throw new Error(`HTTP ${antwort.status}`);
    const j = await antwort.json();
    const frei = Number(j.character_limit) - Number(j.character_count), neuAb = Number(j.next_character_count_reset_unix) * 1000;
    if (!Number.isFinite(frei) || !(neuAb > Date.now())) throw new Error("Antwort ohne Kontingent");
    const heute = new Date().toISOString().slice(0, 10), start = Date.parse(`${heute}T06:00:00Z`);
    const podcast = JSON.parse(await readFile("docs/daten/podcast.json", "utf8").catch(() => "{}"));
    const heuteSchon = (podcast.folgen || []).some(f => f.datum === heute);
    const montage = [];
    for (let t = start; t < neuAb; t += 864e5) if (new Date(t).getUTCDay() === 1 && !(t === start && heuteSchon)) montage.push(new Date(t).toISOString().slice(0, 10));
    // Plan aus der Verwaltung (podcast/werkzeuge/plan.mjs): Ein ausgesetzter Montag braucht keine Reserve, eine Wunschlänge ändert sie im
    // Verhältnis zur üblichen Länge. Ist der Plan nicht lesbar, gilt jeder Montag mit der üblichen Reserve (wie früher).
    let reserve = montage.length * EL_PODCAST_RESERVE, folgen = montage.length, aus = 0;
    try {
      const p = await import("../podcast/werkzeuge/plan.mjs");
      if (montage.length) {
        const zeilen = p.fahrplan(await p.planLesen(), montage[0], montage.length);
        reserve = 0; folgen = 0;
        for (const z of zeilen) {
          if (z.ausgesetzt) { aus++; continue; }
          const l = z.thema ? p.woerterFuer(z.thema.minuten) : null;
          reserve += l && l.minuten ? EL_PODCAST_RESERVE * l.bis / p.WOERTER_STANDARD[1] : EL_PODCAST_RESERVE;
          folgen++;
        }
      }
    } catch (fehler) { console.log(`Podcast-Plan nicht lesbar (${fehler.message}) – jeder Montag mit der üblichen Reserve.`); }
    const spielraum = Math.max(0, Math.floor(frei - reserve));
    console.log(`ElevenLabs: ${frei} Credits frei, Aufladung am ${new Date(neuAb).toISOString().slice(0, 10)}, bis dahin ${folgen} Podcast-Folge(n)`
      + `${aus ? ` (${aus} ausgesetzt)` : ""}, Reserve ${Math.round(reserve)} → ${spielraum} Credits für Hörfassungen.`);
    return spielraum;
  } catch (fehler) {
    console.log(`ElevenLabs: Kontingent nicht abfragbar (${fehler.message}) – ohne Podcast-Reserve weiter.`);
    return null;
  }
}
const PROBETEXT = "Guten Morgen und willkommen beim Mainzer Boniblatt! Heute ist Freitag, der 20. November. "
  + "Kaffee bereit? Dann legen wir los.\n\nWir starten mit einer großen Zahl: 31,7 Millionen Euro fließen aus dem "
  + "Startchancen-Programm an Mainzer Schulen.";

const melden = (name, wert) => { if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${name}=${wert}\n`); };
const warte = ms => new Promise(r => setTimeout(r, ms));
const xml = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

function ssml(text, stimme, { stil = STIL, tempo = TEMPO, hoehe = HOEHE } = {}) {
  const absaetze = text.replace(/\r\n?/g, "\n").split(/\n{2,}/).map(a => a.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);
  let inhalt = `<prosody rate="${tempo}" pitch="${hoehe}">${absaetze.map(xml).join('<break time="700ms"/>')}</prosody>`;
  if (stil) inhalt = `<mstts:express-as style="${stil}">${inhalt}</mstts:express-as>`;
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" `
    + `xml:lang="de-DE"><voice name="${stimme}">${inhalt}</voice></speak>`;
}

// Eine Anfrage an Azure; wirft bei Fehlern (mit .status), wiederholt bei Netz- und Lastfehlern.
async function anfrage(text, stimme, optionen) {
  let letzter = "", status = 0;
  for (let versuch = 1; versuch <= 3; versuch++) {
    let antwort;
    try {
      antwort = await fetch(`https://${REGION}.tts.speech.microsoft.com/cognitiveservices/v1`, {
        method: "POST",
        headers: { "Ocp-Apim-Subscription-Key": KEY, "Content-Type": "application/ssml+xml",
          "X-Microsoft-OutputFormat": FORMAT, "User-Agent": "MainzerBoniblatt" },
        body: ssml(text, stimme, optionen),
        signal: AbortSignal.timeout(90000),
      });
    } catch (fehler) { letzter = fehler.message; await warte(3000 * versuch); continue; }
    status = antwort.status;
    if (antwort.ok) {
      const daten = Buffer.from(await antwort.arrayBuffer());
      if (daten.length > 2000) return daten;
      letzter = "leere Antwort";
    } else letzter = `HTTP ${antwort.status}`;
    if ([400, 401, 403].includes(antwort.status)) break;
    await warte(antwort.status === 429 ? 20000 * versuch : 3000 * versuch);
  }
  const e = new Error(status === 401 || status === 403
    ? `Azure lehnt den Zugang ab (${letzter}) – Schlüssel, Region und Tarif prüfen.` : `Vertonung fehlgeschlagen (${letzter}).`);
  e.status = status; e.abbruch = status === 401 || status === 403;
  throw e;
}

// Stimmen im Wechsel, werktags reihum (Wunsch des Nutzers): Conrad (fröhlich), Seraphina, Florian.
// Ist AZURE_SPEECH_STIMME gesetzt, gilt stattdessen immer diese Stimme.
const WECHSEL = [
  { stimme: "de-DE-ConradNeural", stil: "cheerful", tempo: "+4%", hoehe: "+0%" },
  { stimme: "de-DE-SeraphinaMultilingualNeural", stil: "", tempo: "+3%", hoehe: "+0%" },
  { stimme: "de-DE-FlorianMultilingualNeural", stil: "", tempo: "+3%", hoehe: "+0%" },
];
function stimmeFuer(datum) {
  if ((process.env.AZURE_SPEECH_STIMME || "").trim() && STIMMEN.length) {
    return { stimme: STIMMEN[0], stil: STIL, tempo: TEMPO, hoehe: HOEHE, ersatz: STIMMEN.slice(1) };
  }
  const werktage = werktagNr(datum);                                                    // Werktage seit Mo, 5.1.2026
  return { ...WECHSEL[(((werktage + 2) % 3) + 3) % 3], ersatz: ["de-DE-KatjaNeural"] };
}

async function synthese(text, wahl) {
  const versuche = [wahl, ...wahl.ersatz.map(stimme => ({ stimme, stil: "", tempo: wahl.tempo, hoehe: wahl.hoehe }))];
  let letzter;
  for (const v of versuche) {
    try { return { daten: await anfrage(text, v.stimme, v), stimme: v.stimme }; }
    catch (fehler) { if (fehler.abbruch) throw fehler; letzter = fehler; }   // 400 = Stimme/Stil nicht verfügbar → Ersatzstimme
  }
  throw letzter || new Error("Keine Stimme konfiguriert.");
}

// ElevenLabs: eine Anfrage (Text to Speech, Eleven v4). Wirft bei Fehlern; .abbruch = Schlüssel ungültig oder Kontingent leer.
async function elAnfrage(text, stimmeId) {
  let letzter = "", status = 0;
  for (let versuch = 1; versuch <= 3; versuch++) {
    let antwort;
    try {
      antwort = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${stimmeId}/with-timestamps?output_format=${EL_FORMAT}`, {
        method: "POST",
        headers: { "xi-api-key": EL_KEY, "Content-Type": "application/json", "User-Agent": "MainzerBoniblatt" },
        body: JSON.stringify({ text, model_id: EL_MODELL, language_code: "de",
          voice_settings: { stability: 0.5, similarity_boost: 0.75 } }),
        signal: AbortSignal.timeout(180000),
      });
    } catch (fehler) { letzter = fehler.message; await warte(4000 * versuch); continue; }
    status = antwort.status;
    if (antwort.ok) {
      // Antwort mit Zeitmarken: { audio_base64, alignment: { characters, character_start_times_seconds, character_end_times_seconds } }
      const j = await antwort.json().catch(() => null), daten = Buffer.from((j && j.audio_base64) || "", "base64");
      if (daten.length > 4000) return { daten, zeichen: j.alignment || null, kosten: Number(antwort.headers.get("character-cost")) || 0 };
      letzter = "leere Antwort";
    } else {
      const inhalt = (await antwort.text().catch(() => "")).slice(0, 600);
      // Fehlertext von ElevenLabs mitschreiben (enthält nie den Schlüssel): {"detail":{"status":"…","message":"…"}} oder {"detail":"…"}
      let grund = ""; try { const d = JSON.parse(inhalt).detail; grund = typeof d === "string" ? d : [d?.status, d?.message].filter(Boolean).join(": ") || JSON.stringify(d); } catch { grund = inhalt; }
      grund = String(grund).replace(/\s+/g, " ").replace(/sk_[A-Za-z0-9]+/g, "sk_…").slice(0, 240);
      letzter = `HTTP ${antwort.status}${/quota|credits/i.test(inhalt) ? " (Kontingent aufgebraucht)" : ""}${grund ? ` – ${grund}` : ""}`;
      if ([401, 402, 403].includes(antwort.status) || /quota_exceeded/i.test(inhalt)) { status = 401; break; }
      if ([400, 404, 422].includes(antwort.status)) break;
    }
    await warte(antwort.status === 429 ? 15000 * versuch : 4000 * versuch);
  }
  const e = new Error(`ElevenLabs: ${letzter}`);
  e.status = status; e.abbruch = status === 401;
  throw e;
}

// Werktage seit Montag, 5.1.2026 – Grundlage für den Stimmenwechsel
function werktagNr(datum) {
  const tage = Math.round((Date.UTC(+datum.slice(0, 4), +datum.slice(5, 7) - 1, +datum.slice(8, 10)) - Date.UTC(2026, 0, 5)) / 86400000);
  return Math.floor(tage / 7) * 5 + Math.min(((tage % 7) + 7) % 7, 4);
}
// Je Werktag rückt der Wechsel eine Stimme weiter; die Ressorts eines Tages haben verschiedene Stimmen (solange es nicht mehr Ressorts als Stimmen gibt).
const elStimmeFuer = (datum, ressortNr) => EL_STIMMEN[((werktagNr(datum) + ressortNr) % EL_STIMMEN.length + EL_STIMMEN.length) % EL_STIMMEN.length];

async function stimmproben() {
  const antwort = await fetch(`https://${REGION}.tts.speech.microsoft.com/cognitiveservices/voices/list`,
    { headers: { "Ocp-Apim-Subscription-Key": KEY }, signal: AbortSignal.timeout(30000) });
  if (!antwort.ok) throw new Error(`Stimmenliste nicht abrufbar (HTTP ${antwort.status}).`);
  const stimmen = (await antwort.json()).filter(v => v.Locale === "de-DE" && !v.ShortName.includes(":"));
  await mkdir("stimmproben", { recursive: true });
  const zeilen = [];
  for (const v of stimmen) {
    const stile = v.StyleList || [];
    const froh = ["cheerful", "excited", "friendly"].filter(s => stile.includes(s));
    zeilen.push(`${v.ShortName} | ${v.Gender} | ${v.VoiceType || ""} | Stile: ${stile.join(", ") || "–"}`);
    for (const stil of ["", ...froh]) {
      const name = `${v.ShortName.replace(/^de-DE-|Neural$/g, "")}${stil ? "-" + stil : ""}.mp3`;
      try {
        await writeFile(join("stimmproben", name), await anfrage(PROBETEXT, v.ShortName, { stil, tempo: "+6%", hoehe: "+0%" }));
        console.log(`✓ ${name}`);
      } catch (fehler) {
        console.log(`✗ ${name}: ${fehler.message}`);
        if (fehler.abbruch) throw fehler;
      }
      await warte(3500);                                   // Gratis-Tarif: höchstens 20 Anfragen pro Minute
    }
  }
  await writeFile(join("stimmproben", "stimmen.txt"), zeilen.join("\n") + "\n");
  console.log(zeilen.join("\n"));
}

async function hauptteil() {
  let azure = Boolean(KEY && REGION);
  if (azure && !/^[a-z0-9]+$/.test(REGION)) { console.log("Azure aus: AZURE_SPEECH_REGION hat kein gültiges Format (z. B. westeurope)."); azure = false; }
  if (!TROCKEN && !azure && !EL_KEY) { console.log("Vertonung übersprungen: weder ELEVENLABS_API_KEY noch AZURE_SPEECH_KEY / AZURE_SPEECH_REGION gesetzt."); return 0; }
  if (PROBEN) { if (azure) await stimmproben(); else console.log("Stimmproben gibt es nur für Azure."); return 0; }

  const namen = (await readdir("daten/ausgaben")).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().reverse();
  const ausgaben = [];
  for (const name of namen) {
    const a = JSON.parse(await readFile(join("daten/ausgaben", name), "utf8"));
    const texte = RESSORTS.map(r => [r, (a.ressorts?.[r]?.hoerfassung || "").trim()])
      .filter(([, t]) => t.length >= MIN_ZEICHEN && t.length <= MAX_ZEICHEN && !/https?:\/\//i.test(t));
    if (texte.length) ausgaben.push({ datum: a.datum || name.slice(0, 10), texte });
    if (ausgaben.length >= ANZAHL_AUSGABEN) break;
  }
  if (TROCKEN) {
    for (const { datum, texte } of ausgaben) for (const [r, t] of texte) {
      const el = datum >= elAb(r) ? elStimmeFuer(datum, RESSORTS.indexOf(r)).name : null;
      console.log(`${datum} ${r}: ${t.length} Zeichen, ca. ${Math.round(t.length / 15)} s – ${el ? `ElevenLabs ${el}` : `Azure ${stimmeFuer(datum).stimme}`}`);
    }
    console.log(`${ausgaben.reduce((n, a) => n + a.texte.length, 0)} Hörfassungen gefunden; ElevenLabs ab ${EL_AB} (${EL_KEY ? "Schlüssel da" : "kein Schlüssel"}), sonst Azure.`);
    if (EL_KEY) await elSpielraum();
    return 0;
  }

  await mkdir(CACHE, { recursive: true });
  await mkdir("docs/audio", { recursive: true });
  const manifest = { stand: new Date().toISOString(), stimme: "wechselnd", ausgaben: {} };
  const behalten = new Set();
  let neu = 0, zeichen = 0, abbruch = !azure, elZeichen = 0, elKosten = 0, elAus = !EL_KEY, elGebucht = 0;
  const elFrei = EL_KEY ? await elSpielraum() : null;                 // null = Stand unbekannt, keine Reserve
  const frischAb = new Date(Date.now() - EL_FRISCH_TAGE * 864e5).toISOString().slice(0, 10);

  for (const { datum, texte } of ausgaben) {
    const wahl = stimmeFuer(datum);
    for (const [ressort, text] of texte) {
      // Zuerst ElevenLabs (ab dem Stichtag), bei jedem Problem weiter mit Azure
      if (datum >= elAb(ressort)) {
        const el = elStimmeFuer(datum, RESSORTS.indexOf(ressort));
        const gesprochen = aussprechen(text);
        const elHash = createHash("sha1").update(`elevenlabs|${el.id}|${EL_MODELL}|${EL_FORMAT}|0.5|${gesprochen}`).digest("hex").slice(0, 12);
        const elDatei = join(CACHE, `el-${elHash}.mp3`), zeitDatei = join(CACHE, `el-${elHash}.json`);
        let da = existsSync(elDatei);
        const bedarf = Math.ceil(gesprochen.length * EL_CREDITS_JE_ZEICHEN);
        const reicht = elFrei === null || elGebucht + bedarf <= elFrei, frisch = datum >= frischAb;
        if (!da && !elAus && (!reicht || !frisch)) {
          console.log(`• ${datum} ${ressort}: ${frisch ? "Credits für den Podcast zurückgehalten" : "ältere Ausgabe, keine neue ElevenLabs-Aufnahme"} – Azure`);
        } else if (!da && !elAus && elZeichen + gesprochen.length <= EL_MAX) {
          try {
            const { daten, zeichen, kosten } = await elAnfrage(gesprochen, el.id);
            elGebucht += kosten || bedarf;
            await writeFile(elDatei, daten);
            const marken = satzZeiten(text, zeichen);
            if (marken) await writeFile(zeitDatei, JSON.stringify({ marken })); else console.log(`  (ohne Satzzeiten: ${datum} ${ressort})`);
            neu++; elZeichen += gesprochen.length; elKosten += kosten; da = true;
            console.log(`✓ ${datum} ${ressort}: ca. ${Math.round(daten.length / EL_BYTES_PRO_SEKUNDE)} s, ${gesprochen.length} Zeichen (ElevenLabs ${el.name}${kosten ? `, ${kosten} Credits` : ""})`);
            await warte(800);
          } catch (fehler) {
            console.log(`✗ ${datum} ${ressort}: ${fehler.message} – weiter mit Azure`);
            if (fehler.abbruch) elAus = true;
          }
        } else if (!da && !elAus) console.log(`• ${datum} ${ressort}: Zeichenbremse ELEVENLABS_MAX (${EL_MAX}) erreicht – Azure`);
        if (da) {
          behalten.add(`el-${elHash}.mp3`); behalten.add(`el-${elHash}.json`);
          const datei = `audio/${datum}-${ressort}-${elHash.slice(0, 8)}.mp3`;
          await copyFile(elDatei, join("docs", datei));
          const { size } = await stat(elDatei);
          const marken = existsSync(zeitDatei) ? (JSON.parse(await readFile(zeitDatei, "utf8").catch(() => "{}")).marken || null) : null;
          (manifest.ausgaben[datum] ||= {})[ressort] = { datei, sekunden: Math.round(size / EL_BYTES_PRO_SEKUNDE), stimme: el.name, ...(marken ? { marken } : {}) };
          continue;
        }
      }
      if (!azure) continue;
      const hash = createHash("sha1").update(`${wahl.stimme}|${wahl.stil}|${wahl.tempo}|${wahl.hoehe}|${FORMAT}|${text}`).digest("hex").slice(0, 12);
      const cacheDatei = join(CACHE, `${hash}.mp3`);
      behalten.add(`${hash}.mp3`);
      if (!existsSync(cacheDatei)) {
        if (abbruch) continue;
        try {
          const { daten, stimme } = await synthese(text, wahl);
          await writeFile(cacheDatei, daten);
          neu++; zeichen += text.length;
          console.log(`✓ ${datum} ${ressort}: ca. ${Math.round(daten.length / BYTES_PRO_SEKUNDE)} s, ${text.length} Zeichen (${stimme})`);
          await warte(3500);                               // Gratis-Tarif: höchstens 20 Anfragen pro Minute
        } catch (fehler) {
          console.log(`✗ ${datum} ${ressort}: ${fehler.message}`);
          if (fehler.abbruch) abbruch = true;
          continue;
        }
      }
      const datei = `audio/${datum}-${ressort}-${hash.slice(0, 8)}.mp3`;
      await copyFile(cacheDatei, join("docs", datei));
      const { size } = await stat(cacheDatei);
      (manifest.ausgaben[datum] ||= {})[ressort] = { datei, sekunden: Math.round(size / BYTES_PRO_SEKUNDE),
        stimme: wahl.stimme.replace(/^de-DE-|MultilingualNeural$|Neural$/g, "") };
    }
  }

  for (const f of await readdir(CACHE)) if (!behalten.has(f)) await unlink(join(CACHE, f));   // Alte Vertonungen aufräumen
  const anzahl = Object.values(manifest.ausgaben).reduce((n, o) => n + Object.keys(o).length, 0);
  if (anzahl) await writeFile("docs/daten/audio.json", JSON.stringify(manifest));
  console.log(`Vertonung: ${neu} neu (${elZeichen} Zeichen an ElevenLabs${elKosten ? ` = ${elKosten} Credits` : ""}, ${zeichen} an Azure), ${anzahl} MP3 auf der Seite.`);
  return neu;
}

try {
  const neu = await hauptteil();
  melden("neu", neu ? "ja" : "nein");
} catch (fehler) {
  console.log(`Vertonung übersprungen: ${fehler.message}`);
  melden("neu", "nein");
}
