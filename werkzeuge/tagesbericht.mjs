#!/usr/bin/env node
/**
 * Mainzer Boniblatt – Tagesbericht
 *
 * Nach jeder Ausgabe hält dieses Werkzeug fest, wie Abruf und Ausgabe gelaufen sind – aus Tatsachen im Repository, nicht aus
 * dem Bericht der Redaktion: Wie frisch war der Abruf, und auf welchem Weg kam er? Wie viele Quellen liefen? Hat jedes Ressort
 * seine Beiträge und seine Hörfassung? Steht „Was geht?“? Was hat der Lauf gekostet? Montags: Ist die Podcast-Folge da?
 * Das Ergebnis steht in daten/tagesbericht.json; die Verwaltung zeigt den heutigen Bericht und die zehn davor.
 *
 *   node werkzeuge/tagesbericht.mjs [--datum=JJJJ-MM-TT] [--nachlauf] [--hand]   Bericht für die Ausgabe schreiben
 *                                    (ruft werkzeuge/redaktion.mjs beim Veröffentlichen selbst auf)
 *   node werkzeuge/tagesbericht.mjs --woche    Übersicht der letzten sieben Tage für den Qualitätsmanager, schreibt nichts
 *
 * Ampel je Punkt und gesamt: gut · achtung (lief, aber über einen Umweg oder mit Lücke) · stoerung (etwas fehlt).
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT, berlinDay, dayOffset, readJson, writeJson } from "./lib.mjs";
import { rechenwert, anteil, BUDGET_ANTEIL } from "./verbrauch.mjs";
import "../docs/blatt/feiertage.js";

const BEHALTEN = 40;                       // so viele Berichte bleiben in der Datei
const RESSORTS = { jugendhilfeplanung: "Jugendhilfeplanung", "fruehe-hilfen": "Frühe Hilfen", quartiersmanagement: "Quartiermanagement", drogenhilfe: "Drogenhilfe" };
const MANNSCHAFTEN = ["FC Barcelona", "Real Madrid", "Spanien", "Ägypten"];
const TIPP = ["restaurant", "cafe", "entdecken", "spieltipp", "filmtipp", "techtipp"];
const SPAET = "05:50";                     // erscheint die Ausgabe später (Ortszeit), ist das einen Hinweis wert
const uhr = z => new Date(z).toLocaleTimeString("de-DE", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" });
const prozent = a => a < 0.01 ? "unter 1 %" : `etwa ${Math.round(a * 100)} %`;
const tsd = n => Math.round(n / 1000).toLocaleString("de-DE") + " Tsd.";
const schlimmer = (a, b) => ["gut", "achtung", "stoerung"].indexOf(a) >= ["gut", "achtung", "stoerung"].indexOf(b) ? a : b;

/** Bericht für eine Ausgabe zusammenstellen. weg: "morgenlauf" | "nachlauf" | "hand" */
export async function tagesbericht(datum = berlinDay(), weg = "morgenlauf") {
  const ausgabe = await readJson(`daten/ausgaben/${datum}.json`, null);
  if (!ausgabe) return null;
  const punkte = [], punkt = (t, a, x) => punkte.push({ t, a, x });
  const erstellt = ausgabe.erstellt || new Date().toISOString();

  // ---- Abruf: Wie frisch, auf welchem Weg, wie viele Quellen? ----
  {
    const stand = Date.parse((await readJson("docs/daten/status.json", {})).stand || "") || 0;
    const alterH = stand ? (Date.parse(erstellt) - stand) / 36e5 : null;
    const anstoss = await readJson("arbeit/abruf.json", null);                 // schreibt werkzeuge/abruf-anstossen.mjs
    const zustand = Object.entries((await readJson("daten/quellen-zustand.json", { quellen: {} })).quellen || {});
    const gestoert = zustand.filter(([, e]) => e.zustand === "gestoert").map(([id]) => id), auffaellig = zustand.filter(([, e]) => e.zustand === "auffaellig").length;
    const protokoll = await readJson("daten/laufprotokoll.json", []);
    const in24 = (Array.isArray(protokoll) ? protokoll : []).filter(l => { const t = Date.parse(l.zeit); return t > Date.parse(erstellt) - 864e5 && t <= Date.parse(erstellt) + 6e5; }).length;
    let a = "gut", s = [];
    const wie = anstoss && anstoss.datum === datum ? anstoss.ergebnis : "";
    if (alterH == null) { a = "stoerung"; s.push("Der Stand des Abrufs ließ sich nicht lesen."); }
    else if (alterH < -0.2) s.push(`Stand von ${uhr(stand)} Uhr (nach der Ausgabe aktualisiert).`);
    else {
      s.push(`Stand von ${uhr(stand)} Uhr${alterH >= 1.5 ? ` (${alterH.toLocaleString("de-DE", { maximumFractionDigits: 1 })} Stunden vor der Ausgabe)` : ""}`
        + (wie === "fertig" ? ", von der Redaktion bei GitHub angestoßen." : wie === "frisch" ? ", kam über GitHubs Zeitplan." : wie === "ausgeblieben" ? " – der Anstoß bei GitHub blieb ohne Ergebnis, die Redaktion hat selbst abgerufen (Notlösung, nicht alle Quellen erreichbar)." : "."));
      if (wie === "ausgeblieben") a = "achtung";
      if (alterH > 12) { a = "stoerung"; s.push("Das ist zu alt: Der Ausgabe fehlen wahrscheinlich Meldungen."); }
      else if (alterH > 4) a = schlimmer(a, "achtung");
    }
    s.push(`${zustand.length - gestoert.length - auffaellig} von ${zustand.length} Quellen in Ordnung${gestoert.length ? `, gestört: ${gestoert.slice(0, 4).join(", ")}${gestoert.length > 4 ? " und weitere" : ""}` : ""}${auffaellig ? `, ${auffaellig} auffällig` : ""}.`);
    if (gestoert.length) a = schlimmer(a, "achtung");
    const gesichtet = (ausgabe.gesichtet || []).length;
    s.push(`${gesichtet} Kandidaten gesichtet.`);
    if (gesichtet < 10) { a = schlimmer(a, "achtung"); s.push("Das sind auffällig wenige."); }
    s.push(`Volle Abrufe in den 24 Stunden davor: ${in24}${in24 < 3 ? " – GitHubs Zeitplan lief kaum" : ""}.`);
    punkt("Abruf", a, s.join(" "));
  }

  // ---- Ausgabe: jedes Ressort mit Beiträgen und Hörfassung? ----
  {
    let a = "gut"; const s = [], je = [];
    for (const [id, name] of Object.entries(RESSORTS)) {
      const r = ausgabe.ressorts?.[id]; if (!r) continue;
      const l = r.meldungen || [], hg = l.filter(m => m.hintergrund).length;
      je.push(`${name} ${l.length}${hg ? ` (davon ${hg} Hintergrund)` : ""}`);
      if (l.length < 3) { a = "stoerung"; s.push(`${name} hat nur ${l.length} ${l.length === 1 ? "Beitrag" : "Beiträge"}.`); }
      if (l.length && !(typeof r.hoerfassung === "string" && r.hoerfassung.trim())) { a = schlimmer(a, "achtung"); s.push(`${name} hat keine Hörfassung.`); }
    }
    const spaet = weg !== "hand" && uhr(erstellt) > SPAET;
    if (spaet) a = schlimmer(a, "achtung");
    if (ausgabe.luecke) { a = schlimmer(a, "achtung"); s.push(`Die Redaktion meldet eine Lücke: ${ausgabe.luecke}`); }
    punkt("Ausgabe", a, `Erschienen um ${uhr(erstellt)} Uhr${spaet ? " – später als üblich" : ""}${weg === "nachlauf" ? ", erst im Nachlauf: Der Morgenlauf hatte keine Ausgabe gebracht" : ""}. ${je.join(" · ")}.${s.length ? " " + s.join(" ") : ""}`);
    if (weg === "nachlauf") punkte[punkte.length - 1].a = schlimmer(a, "achtung");
  }

  // ---- „Was geht?“ ----
  {
    const t = Array.isArray(ausgabe.termine) ? ausgabe.termine : [], tipps = t.filter(x => TIPP.includes(x.art)).length;
    const da = MANNSCHAFTEN.filter(m => t.some(x => x.art === "fussball" && String(x.titel).includes(m)));
    punkt("Was geht?", t.length >= 2 ? "gut" : "stoerung", t.length ? `${t.length} Einträge${tipps ? `, davon ${tipps} ${tipps === 1 ? "Tipp" : "Tipps"}` : ""}. Fußball: ${da.length ? da.join(", ") : "kein Spiel der vier Mannschaften eingetragen"}.` : "Fehlt in dieser Ausgabe.");
  }

  // ---- Podcast (montags erscheint eine Folge) ----
  if (new Date(datum + "T12:00:00Z").getUTCDay() === 1) {
    const js = await readFile(path.join(ROOT, "docs/daten/podcast.js"), "utf8").catch(() => "");
    const n = (() => { try { return JSON.parse(js.match(/BONIBLATT_PODCAST\s*=\s*(\{.*?\});/)[1]).neueste; } catch { return null; } })();
    // In der Verwaltung ausgesetzt (daten/podcast-themen.json → „aussetzen“): Dann fehlt nichts.
    const aus = await readFile(path.join(ROOT, "daten/podcast-themen.json"), "utf8").then(j => (JSON.parse(j).aussetzen || []).includes(datum), () => false);
    if (aus && !(n && n.datum === datum)) punkt("Podcast", "gut", "Ausgesetzt: An diesem Montag erscheint auf Wunsch des Herausgebers keine Folge (Verwaltung, Podcast-Themen).");
    else punkt("Podcast", n && n.datum === datum ? "gut" : "achtung", n && n.datum === datum ? `Folge ${n.nummer} „${n.titel}“ ist erschienen.` : `Montag, aber noch keine neue Folge auf der Seite${n ? ` (letzte: Folge ${n.nummer} vom ${n.datum.slice(8)}.${n.datum.slice(5, 7)}.)` : ""}. Die Produktion läuft nach der Redaktion noch etwa 15 Minuten – steht die Folge mittags nicht da, ist etwas schiefgegangen.`);
  }

  // ---- Verbrauch: Anteil am 5-Stunden-Kontingent (Schätzung) ----
  {
    const laeufe = ((await readJson("daten/verbrauch.json", { laeufe: [] })).laeufe || []).filter(l => l.datum === datum && !l.fehlt);
    const lauf = laeufe.find(l => l.art === "ausgabe"), podcast = laeufe.find(l => l.art === "podcast");
    if (!lauf) punkt("Verbrauch", weg === "hand" ? "gut" : "achtung", weg === "hand" ? "Von Hand nachgetragen – kein Lauf der Routine, der zu messen wäre." : "Der Verbrauch dieses Laufs ließ sich nicht erfassen.");
    else {
      // Der Podcast läuft seit Dezember 2026 am Sonntagabend – in einem eigenen 5-Stunden-Fenster. Jedes Fenster wird für sich an der Grenze gemessen.
      const a1 = anteil(lauf), a2 = podcast ? anteil(podcast) : 0, hoechster = Math.max(a1, a2);
      const a = hoechster > BUDGET_ANTEIL ? "stoerung" : hoechster > BUDGET_ANTEIL / 2 ? "achtung" : "gut";
      punkt("Verbrauch", a, `Morgenausgabe: ${prozent(a1)} des 5-Stunden-Kontingents im 20-€-Tarif (Schätzung; ${tsd(lauf.eingabe + lauf.cache_schreiben)} Tokens neu gelesen, ${tsd(lauf.ausgabe)} geschrieben, ${String(lauf.minuten ?? "?").replace(".", ",")} Minuten).`
        + (podcast ? ` Podcast am Sonntagabend, in einem eigenen Fenster: ${prozent(a2)}. ${hoechster > BUDGET_ANTEIL ? `Das liegt über der Grenze von ${Math.round(BUDGET_ANTEIL * 100)} % je Fenster` : `Beide liegen unter der Grenze von ${Math.round(BUDGET_ANTEIL * 100)} % je Fenster`}.` : a1 > BUDGET_ANTEIL / 2 ? " Das ist viel für einen einzelnen Lauf." : ""));
    }
  }

  const ampel = punkte.reduce((a, p) => schlimmer(a, p.a), "gut"), hinweise = punkte.filter(p => p.a !== "gut");
  const kurz = ampel === "gut" ? "Alles lief wie geplant." : `${ampel === "stoerung" ? "Störung" : "Lief, mit " + (hinweise.length === 1 ? "einem Hinweis" : hinweise.length + " Hinweisen")}: ${hinweise.map(p => p.t).join(", ").replace(/[?!.]$/, "")}.`;
  const redaktion = typeof ausgabe.bericht === "string" ? ausgabe.bericht.replace(/\s+/g, " ").trim().slice(0, 700) : "";
  return { datum, erstellt, weg, ampel, kurz, punkte, ...(redaktion ? { redaktion } : {}) };
}

export async function tagesberichtSchreiben(datum = berlinDay(), weg = "morgenlauf") {
  const b = await tagesbericht(datum, weg);
  if (!b) return null;
  const daten = await readJson("daten/tagesbericht.json", { berichte: [] });
  const alt = (daten.berichte || []).find(x => x.datum === datum);
  if (alt && weg === "hand" && alt.weg !== "hand") b.weg = alt.weg;       // ein Nachtrag von Hand überschreibt nicht, wie die Ausgabe ursprünglich entstand
  daten.info = "Tagesberichte, geschrieben von werkzeuge/tagesbericht.mjs beim Veröffentlichen jeder Ausgabe. ampel: gut, achtung (lief über einen Umweg oder mit Lücke), stoerung (etwas fehlt). Anzeige in docs/verwaltung.html.";
  daten.berichte = [b, ...(daten.berichte || []).filter(x => x.datum !== datum)].sort((x, y) => y.datum.localeCompare(x.datum)).slice(0, BEHALTEN);
  await writeJson("daten/tagesbericht.json", daten);
  return b;
}

/** Wochenübersicht für den Qualitätsmanager: fehlende Ausgaben, Umwege, Verbrauch, GitHubs Zeitplan */
async function woche() {
  const heute = berlinDay(), berichte = (await readJson("daten/tagesbericht.json", { berichte: [] })).berichte || [];
  const verbrauch = (await readJson("daten/verbrauch.json", { laeufe: [] })).laeufe || [], protokoll = await readJson("daten/laufprotokoll.json", []);
  console.log(`Betrieb der letzten sieben Tage (Stand ${heute}):\n`);
  let fehlend = 0, umwege = 0, stoerungen = 0, ersatz = 0, geplant = 0;
  for (let i = 6; i >= 0; i--) {
    const tag = dayOffset(heute, -i), wt = new Date(tag + "T12:00:00Z").getUTCDay(), { erscheint, feiertag } = globalThis.BONIBLATT_TAGE;
    const amTag = (Array.isArray(protokoll) ? protokoll : []).filter(l => String(l.zeit).slice(0, 10) === tag), b = berichte.find(x => x.datum === tag);
    // Wer hat die Abrufe gestartet? (Feld „anlass“ im Laufprotokoll, seit dem 1.12.2026) – daran zeigt sich, ob GitHubs Zeitplan trägt
    const wer = [["zeitplan", "Zeitplan"], ["zeitgeber", "Ersatz-Zeitgeber"], ["anstoss", "Morgenroutine"], ["hand", "von Hand"]].map(([k, n]) => [n, amTag.filter(l => l.anlass === k).length]).filter(([, n]) => n);
    const abrufe = amTag.length + (wer.length ? ` (${wer.map(([n, z]) => `${n} ${z}`).join(", ")})` : "");
    ersatz += amTag.filter(l => l.anlass === "zeitgeber").length; geplant += amTag.filter(l => l.anlass === "zeitplan").length;
    // Podcast (Sonntagabend) und die Läufe des Morgens liegen in verschiedenen 5-Stunden-Fenstern: das vollere zählt
    const v = verbrauch.filter(l => l.datum === tag && !l.fehlt), morgens = v.filter(l => l.art !== "podcast").reduce((n, l) => n + anteil(l), 0), abends = v.filter(l => l.art === "podcast").reduce((n, l) => n + anteil(l), 0), summe = Math.max(morgens, abends);
    const ausgabe = await readJson(`daten/ausgaben/${tag}.json`, null);
    let zeile = `${tag} ${["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"][wt]}  `;
    if (!erscheint(tag) && !ausgabe) zeile += `kein Erscheinungstag${feiertag(tag) ? ` (${feiertag(tag)})` : ""}`;
    else if (!ausgabe) { zeile += "✗ KEINE AUSGABE"; if (tag < heute || new Date().getUTCHours() >= 6) fehlend++; }
    else if (!b) zeile += "Ausgabe da, aber kein Tagesbericht (vor Einführung oder von Hand)";
    else { zeile += `${b.ampel === "gut" ? "✓" : b.ampel === "achtung" ? "!" : "✗"} ${b.ampel}${b.weg !== "morgenlauf" ? ` (${b.weg})` : ""} – ${b.kurz}`; if (b.ampel === "stoerung") stoerungen++; if (b.weg === "nachlauf" || b.punkte.some(p => p.t === "Abruf" && /Notlösung/.test(p.x))) umwege++; }
    zeile += `  ·  volle Abrufe: ${abrufe}  ·  Verbrauch: ${v.length ? (abends ? `Podcast ${prozent(abends)}, morgens ${prozent(morgens)}` : prozent(morgens)) + " (" + v.map(l => l.art).join(" + ") + ")" : "nicht erfasst"}${summe > BUDGET_ANTEIL ? " – ÜBER DER GRENZE" : ""}`;
    console.log(zeile);
    for (const p of (b?.punkte || []).filter(p => p.a !== "gut")) console.log(`      ${p.a === "stoerung" ? "✗" : "!"} ${p.t}: ${p.x}`);
  }
  console.log(`\nZusammen: ${fehlend} fehlende Ausgaben, ${stoerungen} Tage mit Störung, ${umwege} Tage mit Umweg (Notabruf oder Nachlauf).`);
  // Größte Lücke zwischen zwei vollen Abrufen (bis jetzt): Trägt der Ersatz-Zeitgeber, bleibt sie unter etwa 4,5 Stunden
  {
    const ab = Date.parse(dayOffset(heute, -6) + "T00:00:00Z"), zeiten = (Array.isArray(protokoll) ? protokoll : []).map(l => Date.parse(l.zeit)).filter(t => t >= ab).sort((a, b) => a - b);
    let luecke = 0, wann = 0;
    [...zeiten, Date.now()].forEach((t, i, alle) => { if (i && t - alle[i - 1] > luecke) { luecke = t - alle[i - 1]; wann = alle[i - 1]; } });
    const std = luecke / 36e5;
    console.log(`Volle Abrufe: ${geplant} über GitHubs Zeitplan, ${ersatz} über den Ersatz-Zeitgeber. Größte Lücke: ${zeiten.length ? `${std.toLocaleString("de-DE", { maximumFractionDigits: 1 })} Stunden (ab ${new Date(wann).toLocaleString("de-DE", { timeZone: "Europe/Berlin", weekday: "short", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" })} Uhr)${std > 4.5 ? " – ZU LANG: weder Zeitplan noch Ersatz-Zeitgeber haben den Abruf gestartet" : ""}` : "kein Abruf im Protokoll"}.`);
  }
  console.log("Was daraus folgt, steht in QUALITAET.md (Schritt „Ausgaben“, Absatz „Betrieb“).");
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = n => (process.argv.find(a => a.startsWith(`--${n}=`)) || "").split("=")[1];
  if (process.argv.includes("--woche")) await woche();
  else {
    const b = await tagesberichtSchreiben(arg("datum") || berlinDay(), process.argv.includes("--nachlauf") ? "nachlauf" : process.argv.includes("--hand") ? "hand" : "morgenlauf");
    console.log(b ? `Tagesbericht ${b.datum}: ${b.ampel} – ${b.kurz}` : "Für diesen Tag gibt es keine Ausgabe – kein Tagesbericht.");
  }
}
