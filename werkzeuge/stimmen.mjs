#!/usr/bin/env node
/**
 * Stimmen des Boniblatts – holen und auswerten.
 *
 * Zwei Arten von Stimmen liegen beim Dienst (cloudflare/bestenliste/worker.js):
 *   - die Häkchen aus dem Vergleich Claude ↔ DeepSeek (Verwaltung, „Was gehört in die Zeitung?“) – je Ausgabe,
 *   - die Leserstimmen „relevant ja/nein“ von der Startseite – je Monat, Meldung und Fachbereich zwei Zahlen.
 *
 *   node werkzeuge/stimmen.mjs holen                 holt beides ins Repository: daten/abgleich-stimmen.json, daten/leser-daumen.json,
 *                                                    dazu deine Antworten auf Vorschläge des Qualitätsmanagers: daten/qm-antworten.json
 *   node werkzeuge/stimmen.mjs abgleich [--runde=N]  wertet den Abgleich aus (je Runde, siehe ABGLEICH.md); mit --json maschinenlesbar
 *   node werkzeuge/stimmen.mjs leser [--monat=JJJJ-MM]  Leserstimmen eines Monats mit Titeln, jeder Fachbereich für sich (für die Monatsauswertung, QUALITAET.md)
 *
 * Scheitert nie (Exit 0): Ist der Dienst nicht erreichbar, bleibt der letzte Stand liegen.
 */
import { readdir } from "node:fs/promises";
import path from "node:path";
import { ROOT, readJson, writeJson } from "./lib.mjs";

const DIENST = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(process.env.BONIBLATT_DIENST || "") ? process.env.BONIBLATT_DIENST : "https://boniblatt-bestenliste.ahmadmimam10.workers.dev";   // Umleitung nur für lokale Tests
const argv = process.argv.slice(2), befehl = argv.find(a => !a.startsWith("--")) || "abgleich";
const wert = n => (argv.find(a => a.startsWith(`--${n}=`)) || "").split("=")[1] || "";
const ALS_JSON = argv.includes("--json");
const RESSORT = { jugendhilfeplanung: "Jugendhilfeplanung", "fruehe-hilfen": "Frühe Hilfen", quartiersmanagement: "Quartiermanagement", drogenhilfe: "Drogenhilfe" };
const prozent = (a, b) => b ? Math.round(a / b * 100) + " %" : "–";
const istHg = x => !!x && (x.hintergrund === true || /^h[0-9a-f]{9}$/.test(String(x.id)));

// Alle Meldungen der Ausgaben (für Titel zu Kennungen)
async function meldungen() {
  const dir = path.join(ROOT, "daten/ausgaben"), map = new Map();
  for (const d of (await readdir(dir).catch(() => [])).filter(d => /^\d{4}-\d{2}-\d{2}\.json$/.test(d)).sort()) {
    const a = await readJson("daten/ausgaben/" + d, {});
    for (const [r, v] of Object.entries(a.ressorts || {})) for (const m of (Array.isArray(v) ? v : v && v.meldungen) || []) if (m && m.id) map.set(m.id, { titel: m.titel, ressort: r, ausgabe: a.datum, stufe: m.stufe, quelle: m.quelle, fach: { ...(map.get(m.id) || {}).fach, [r]: m.stufe } });
  }
  return map;
}

// Eine Leserstimme zählt nur für den Fachbereich, in dem sie abgegeben wurde. Ältere Stimmen (bis Anfang Januar 2027) nennen ihn nicht: Stand
// die Meldung nur in einem Fachbereich, ist er klar; stand sie in mehreren, bleibt die Stimme ohne Fachbereich und zählt für keinen.
export const MIN_STIMMEN = 15;            // darunter wird für einen Fachbereich nichts vorgeschlagen (werkzeuge/qm-notiz.mjs prüft das mit)
function zuordnen(z, m) {
  const fach = (m && m.fach) || {}, alle = Object.keys(fach), ressort = z.ressort ? (fach[z.ressort] ? z.ressort : "") : alle.length === 1 ? alle[0] : "";
  return { id: z.id, hoch: z.hoch, runter: z.runter, ...(m ? { titel: m.titel, ...(ressort ? { ressort } : { ressorts: alle }), ausgabe: m.ausgabe, ...(ressort ? { stufe: fach[ressort] } : {}), quelle: m.quelle } : {}) };
}

/* ---------- holen ---------- */
async function holen() {
  let d;
  try {
    const r = await fetch(`${DIENST}/ausfuhr`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error("HTTP " + r.status);
    d = await r.json();
  } catch (e) { console.log(`Dienst nicht erreichbar (${e.message}) – der letzte Stand bleibt.`); return; }
  const tage = Object.fromEntries(Object.entries(d.wahl || {}).sort(([a], [b]) => a.localeCompare(b)));
  const alt1 = await readJson("daten/abgleich-stimmen.json", {});
  if (JSON.stringify(alt1.tage || {}) !== JSON.stringify(tage)) {
    await writeJson("daten/abgleich-stimmen.json", { info: "Häkchen aus der Verwaltung (Vergleich Claude ↔ DeepSeek): je Ausgabe die Meldungen und Gremien-Notizen, die nur eine Seite hatte, und ob sie in die Zeitung gehören (rein). Geholt von werkzeuge/stimmen.mjs; Auswertung: node werkzeuge/stimmen.mjs abgleich", stand: d.stand, tage });
    console.log(`daten/abgleich-stimmen.json: ${Object.keys(tage).length} Ausgaben mit Häkchen.`);
  } else console.log("Häkchen unverändert.");
  const titel = await meldungen(), monate = {};
  for (const z of d.daumen || []) (monate[z.monat] ||= []).push(zuordnen(z, titel.get(z.id)));
  const alt2 = await readJson("daten/leser-daumen.json", {});
  if (JSON.stringify(alt2.monate || {}) !== JSON.stringify(monate)) {
    await writeJson("daten/leser-daumen.json", { info: "Leserstimmen „relevant ja/nein“ von der Startseite: je Monat, Meldung und Fachbereich die Zahl der Daumen hoch und runter (anonym). ressort = der Fachbereich, für den die Stimmen zählen; ressorts = ältere Stimmen zu einer Meldung, die in mehreren stand – sie zählen für keinen. Geholt von werkzeuge/stimmen.mjs; Auswertung: node werkzeuge/stimmen.mjs leser", stand: d.stand, monate });
    console.log(`daten/leser-daumen.json: ${Object.values(monate).reduce((n, l) => n + l.length, 0)} Meldungen mit Stimmen.`);
  } else console.log("Leserstimmen unverändert.");
  const antworten = Object.fromEntries(Object.entries(d.antworten || {}).sort(([a], [b]) => a.localeCompare(b)));
  const alt3 = await readJson("daten/qm-antworten.json", {});
  if (JSON.stringify(alt3.antworten || {}) !== JSON.stringify(antworten)) {
    await writeJson("daten/qm-antworten.json", { info: "Antworten aus der Verwaltung auf die Vorschläge des Qualitätsmanagers (daten/leser-vorschlag.json): je Vorschlag ja / nein / hinweis und ein freier Kommentar. Der Qualitätsmanager liest sie im nächsten Monatslauf (QUALITAET.md, Schritt 10a). Geholt von werkzeuge/stimmen.mjs.", stand: d.stand, antworten });
    console.log(`daten/qm-antworten.json: ${Object.keys(antworten).length} Antworten.`);
  } else console.log("Antworten unverändert.");
  // Podcast-Themenliste aus der Verwaltung, in Reihenfolge (nur, wenn der Dienst sie kennt – ältere Fassungen liefern kein Feld „podcast“)
  if (d.podcast && typeof d.podcast === "object") {
    const roh = Array.isArray(d.podcast) ? d.podcast   // ab 24.11.2026 abends: Liste; davor ein Thema je Montag
      : Object.entries(d.podcast).sort(([a], [b]) => a.localeCompare(b)).map(([m, e]) => ({ id: "t" + m.replace(/-/g, ""), thema: e && e.thema, anweisungen: e && e.hinweise, erstellt: e && e.eingereicht, geaendert: e && e.geaendert }));
    // Seit 19.12.2026 je Thema auch: eigenerGast (Beschreibung einer selbst erdachten Figur statt der Mitmoderation), gastStimme, minuten (Wunschlänge)
    const themen = roh.filter(t => t && /^t[a-z0-9]{6,24}$/.test(String(t.id)) && t.thema)
      .map(t => {
        const eigen = String(t.eigenerGast || "").trim().slice(0, 1500), minuten = Math.round(Number(t.minuten));
        return { id: String(t.id), thema: String(t.thema), anweisungen: String(t.anweisungen || ""),
          ...(!eigen && /^[A-Z]{2,12}$/.test(String(t.gast || "")) ? { gast: String(t.gast) } : {}),
          ...(eigen ? { eigenerGast: eigen } : {}), ...(eigen && /^[a-z][a-z-]{2,24}$/.test(String(t.gastStimme || "")) ? { gastStimme: String(t.gastStimme) } : {}),
          ...(minuten >= 8 && minuten <= 45 ? { minuten } : {}), erstellt: t.erstellt || "", geaendert: t.geaendert || "" };
      });
    // Ausgesetzte Folgen: Montage ohne Folge (nur, wenn der Dienst sie kennt – sonst bleibt der letzte Stand)
    const alt4 = await readJson("daten/podcast-themen.json", {});
    const aussetzen = Array.isArray(d.podcastAussetzen)
      ? [...new Set(d.podcastAussetzen.map(String).filter(t => /^\d{4}-\d{2}-\d{2}$/.test(t) && new Date(t + "T12:00:00Z").getUTCDay() === 1))].sort()
      : (Array.isArray(alt4.aussetzen) ? alt4.aussetzen : []);
    if (JSON.stringify(alt4.themen || []) !== JSON.stringify(themen) || JSON.stringify(alt4.aussetzen || []) !== JSON.stringify(aussetzen)) {
      await writeJson("daten/podcast-themen.json", { info: "Themenliste für den Podcast „Zwischen den Zeilen“ aus der Verwaltung, in Reihenfolge. Die Wochenroutine (routinen/podcast.md) nimmt jeden Montag das oberste Thema, das noch keine Folge hat (folge.json → themaId); die Anweisungen sind redaktionelle Vorgaben des Herausgebers. Ist kein Thema offen, wählt sie selbst. Je Thema außerdem möglich: gast (Mitmoderation aus podcast/besetzung.json), eigenerGast (Beschreibung einer selbst erdachten Figur, die statt der Mitmoderation spricht) mit gastStimme, minuten (gewünschte Länge, ungefähr). „aussetzen“: Montage, an denen keine Folge erscheint – die Themen rücken eine Woche nach hinten. Übersicht für einen Montag: node podcast/werkzeuge/plan.mjs. Geholt von werkzeuge/stimmen.mjs.", stand: d.stand || new Date().toISOString(), themen, aussetzen });
      console.log(`daten/podcast-themen.json: ${themen.length} Themen, ${aussetzen.length} ausgesetzte Montage.`);
    } else console.log("Podcast-Themen unverändert.");
  }
  // Ausgeblendete Podcast-Folgen (Verwaltung → Steuerung): Die Wochenroutine bezieht sich nicht auf sie (podcast/LEITFADEN.md, „Gedächtnis“).
  try {
    const r = await fetch(`${DIENST}/lage`, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const l = await r.json(), versteckt = (Array.isArray(l.versteckt) ? l.versteckt : []).map(String).filter(x => /^[a-z0-9][a-z0-9-]{3,60}$/.test(x)).sort();
    const alt5 = await readJson("daten/podcast-ausgeblendet.json", {});
    if (!alt5.info || JSON.stringify(alt5.versteckt || []) !== JSON.stringify(versteckt)) {
      await writeJson("daten/podcast-ausgeblendet.json", { info: "Podcast-Folgen, die in der Verwaltung ausgeblendet sind (Kennung = id der Folge). Die Wochenroutine bezieht sich nicht auf sie. Geholt von werkzeuge/stimmen.mjs.", stand: new Date().toISOString(), versteckt });
      console.log(`daten/podcast-ausgeblendet.json: ${versteckt.length} ausgeblendet.`);
    } else console.log("Ausgeblendete Folgen unverändert.");
  } catch (e) { console.log(`Lage der Seite nicht abrufbar (${e.message}) – der letzte Stand bleibt.`); }
}

/* ---------- abgleich ---------- */
async function abgleich() {
  const runden = (await readJson("daten/abgleich-runden.json", {})).runden || [];
  const schatten = (await readJson("daten/schatten.json", {})).laeufe || [];
  const tage = (await readJson("daten/abgleich-stimmen.json", {})).tage || {};
  const nurRunde = Number(wert("runde")) || 0, ergebnis = [];
  for (const rd of runden) {
    if (nurRunde && rd.nr !== nurRunde) continue;
    const z = { nr: rd.nr, ausgaben: [], gewaehlt: 0, gemeinsam: 0, claude: 0, deepseek: 0, nurClaude: { rein: [], raus: [], offen: [] }, nurDeepseek: { rein: [], raus: [], offen: [] },
      gremien: { claude: { rein: 0, raus: 0 }, deepseek: { rein: 0, raus: 0 }, beispiele: [] } };
    for (const datum of rd.ausgaben) {
      const lauf = schatten.find(l => l.datum === datum), m = lauf && Object.values(lauf.modelle || {})[0];
      if (!lauf || !m || m.fehler) { z.ausgaben.push({ datum, fehlt: true }); continue; }
      const w = tage[datum], rein = new Map((w ? w.stimmen : []).filter(s => s.art === "artikel").map(s => [`${s.ressort}|${s.id}`, s.rein]));
      if (w) z.gewaehlt++;
      let gem = 0, c = 0, d = 0;
      for (const [r, alle] of Object.entries(lauf.claude || {})) {
        // Hintergrundstücke (selbst recherchiert, seit 1.12.2026) stammen nicht aus den Kandidaten – verglichen wird nur die Auswahl
        const cl = alle.filter(x => !istHg(x)), ds = ((m.ressorts || {})[r] || []).filter(x => !istHg(x)), cId = new Set(cl.map(x => x.id)), dId = new Set(ds.map(x => x.id));
        gem += cl.filter(x => dId.has(x.id)).length; c += cl.length; d += ds.length;
        for (const [liste, von] of [[cl.filter(x => !dId.has(x.id)), z.nurClaude], [ds.filter(x => !cId.has(x.id)), z.nurDeepseek]])
          for (const x of liste) { const e = { datum, ressort: r, id: x.id, titel: x.titel, stufe: x.stufe }, k = rein.get(`${r}|${x.id}`); (!w ? von.offen : k ? von.rein : von.raus).push(e); }
      }
      for (const s of (w ? w.stimmen : []).filter(s => s.art === "gremien")) {
        z.gremien[s.von][s.rein ? "rein" : "raus"]++;
        if (z.gremien.beispiele.length < 12) z.gremien.beispiele.push({ datum, gremium: s.gremium, ressort: s.ressort, von: s.von, rein: s.rein, text: s.text });
      }
      z.gemeinsam += gem; z.claude += c; z.deepseek += d; z.ausgaben.push({ datum, gewaehlt: Boolean(w), gemeinsam: gem, claude: c, deepseek: d });
    }
    // Wunschliste = gemeinsame Meldungen + angekreuzte Einzelgänger (nur Ausgaben mit Häkchen)
    const gw = z.ausgaben.filter(a => a.gewaehlt), gemW = gw.reduce((n, a) => n + a.gemeinsam, 0), cW = gw.reduce((n, a) => n + a.claude, 0), dW = gw.reduce((n, a) => n + a.deepseek, 0);
    const wunsch = gemW + z.nurClaude.rein.length + z.nurDeepseek.rein.length;
    z.kennzahlen = {
      uebereinstimmung: prozent(z.gemeinsam, z.claude),
      claudeTreffer: prozent(gemW + z.nurClaude.rein.length, cW), deepseekTreffer: prozent(gemW + z.nurDeepseek.rein.length, dW),
      claudeVollstaendig: prozent(gemW + z.nurClaude.rein.length, wunsch), deepseekVollstaendig: prozent(gemW + z.nurDeepseek.rein.length, wunsch),
      einzelgaengerClaudeGewollt: prozent(z.nurClaude.rein.length, z.nurClaude.rein.length + z.nurClaude.raus.length),
      einzelgaengerDeepseekGewollt: prozent(z.nurDeepseek.rein.length, z.nurDeepseek.rein.length + z.nurDeepseek.raus.length),
    };
    ergebnis.push(z);
  }
  if (ALS_JSON) return console.log(JSON.stringify(ergebnis, null, 1));
  if (!ergebnis.length) return console.log("Keine Runden in daten/abgleich-runden.json.");
  for (const z of ergebnis) {
    const k = z.kennzahlen, zeile = (e) => `      ${e.datum} · ${RESSORT[e.ressort] || e.ressort}${e.stufe ? " · " + e.stufe : ""}: ${e.titel}`;
    console.log(`\nRunde ${z.nr}: ${z.ausgaben.filter(a => !a.fehlt).length} Ausgaben verglichen, ${z.gewaehlt} davon mit Häkchen.`);
    console.log(`  Übereinstimmung (DeepSeek wählt, was Claude wählt): ${k.uebereinstimmung}`);
    console.log(`  Treffer (gewählte Meldungen, die du willst):  Claude ${k.claudeTreffer} · DeepSeek ${k.deepseekTreffer}`);
    console.log(`  Vollständigkeit (von allem, was du willst):   Claude ${k.claudeVollstaendig} · DeepSeek ${k.deepseekVollstaendig}`);
    console.log(`  Einzelgänger, die rein sollen: nur Claude ${k.einzelgaengerClaudeGewollt} · nur DeepSeek ${k.einzelgaengerDeepseekGewollt}`);
    console.log(`  Gremien-Notizen angekreuzt: Claude ${z.gremien.claude.rein} von ${z.gremien.claude.rein + z.gremien.claude.raus} · DeepSeek ${z.gremien.deepseek.rein} von ${z.gremien.deepseek.rein + z.gremien.deepseek.raus}`);
    for (const [name, l] of [["Nur Claude – soll rein (Claude lag richtig, DeepSeek hat es verpasst)", z.nurClaude.rein], ["Nur Claude – soll nicht rein", z.nurClaude.raus],
      ["Nur DeepSeek – soll rein (DeepSeek lag richtig, Claude hat es verpasst)", z.nurDeepseek.rein], ["Nur DeepSeek – soll nicht rein", z.nurDeepseek.raus]])
      if (l.length) console.log(`    ${name}: ${l.length}\n${l.map(zeile).join("\n")}`);
    const offen = z.nurClaude.offen.length + z.nurDeepseek.offen.length; if (offen) console.log(`    Ohne Häkchen (Ausgabe nicht angekreuzt): ${offen} Meldungen`);
    if (z.gremien.beispiele.length) console.log(`    Gremien (Auswahl):\n${z.gremien.beispiele.map(b => `      ${b.datum} · ${b.gremium} · ${RESSORT[b.ressort] || b.ressort} · ${b.von === "claude" ? "Claude" : "DeepSeek"} ${b.rein ? "✓" : "✗"}: ${b.text}`).join("\n")}`);
  }
}

/* ---------- leser ---------- */
async function leser() {
  const d = await readJson("daten/leser-daumen.json", {}), monate = d.monate || {};
  const monat = wert("monat") || Object.keys(monate).sort().pop();
  const l = (monate[monat] || []).filter(x => x.hoch || x.runter), summe = (m, k) => m.reduce((n, x) => n + x[k], 0);
  const fach = Object.fromEntries(Object.keys(RESSORT).map(r => { const m = l.filter(x => x.ressort === r), hoch = summe(m, "hoch"), runter = summe(m, "runter");
    return [r, { stimmen: { hoch, runter, meldungen: m.length }, reicht: hoch + runter >= MIN_STIMMEN, meldungen: m }]; }));
  const ohne = l.filter(x => !RESSORT[x.ressort]);
  if (ALS_JSON) return console.log(JSON.stringify({ monat, mindestens: MIN_STIMMEN, fachbereiche: fach, ohneFachbereich: ohne }, null, 1));
  if (!l.length) return console.log(`Keine Leserstimmen für ${monat || "diesen Monat"}.`);
  console.log(`Leserstimmen ${monat} – jeder Fachbereich für sich. Nie zusammenzählen: Was hier unter einem Fachbereich steht, gilt nur für ihn.`);
  const zeile = x => `  ${String(x.hoch).padStart(3)}↑ ${String(x.runter).padStart(3)}↓  ${x.ausgabe || "?"} · ${x.stufe || "?"} · ${x.quelle || "?"}: ${x.titel || x.id}`;
  for (const [r, f] of Object.entries(fach)) {
    const { hoch, runter, meldungen: n } = f.stimmen;
    console.log(`\n## ${RESSORT[r]} (${r}): ${hoch + runter} Stimmen zu ${n} Meldungen, ${hoch}× relevant, ${runter}× nicht relevant${f.reicht ? "" : ` – zu wenige (mindestens ${MIN_STIMMEN}), keine Änderung vorschlagen`}`);
    if (!n) continue;
    console.log("Eher nicht relevant (mehr runter als hoch):\n" + (f.meldungen.filter(x => x.runter > x.hoch).sort((a, b) => (b.runter - b.hoch) - (a.runter - a.hoch)).slice(0, 25).map(zeile).join("\n") || "  –"));
    console.log("Besonders relevant:\n" + (f.meldungen.filter(x => x.hoch > x.runter).sort((a, b) => (b.hoch - b.runter) - (a.hoch - a.runter)).slice(0, 15).map(zeile).join("\n") || "  –"));
  }
  if (ohne.length) console.log(`\nOhne Fachbereich: ${summe(ohne, "hoch") + summe(ohne, "runter")} Stimmen zu ${ohne.length} Meldungen, die in mehreren Fachbereichen standen. Nicht auswerten – es ist nicht bekannt, wo abgestimmt wurde.`);
}

if (/stimmen\.mjs$/i.test(process.argv[1] || "")) try {
  if (befehl === "holen") await holen();
  else if (befehl === "leser") await leser();
  else await abgleich();
} catch (e) { console.log("Fehler: " + e.message); }
