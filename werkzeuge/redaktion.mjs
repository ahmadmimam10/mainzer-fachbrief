#!/usr/bin/env node
/**
 * Mainzer Boniblatt – Redaktionswerkzeug
 *
 *   node werkzeuge/redaktion.mjs vorbereiten   offene Kandidaten aus dem Pool in arbeit/kandidaten.md schreiben
 *   node werkzeuge/redaktion.mjs abschliessen  daten/ausgaben/<heute>.json und daten/gremien-notizen.json prüfen, anreichern
 *                                              und die Webseiten-Daten bauen
 *   node werkzeuge/redaktion.mjs veroeffentlichen  wie abschliessen, danach Commit und Push – nur wenn die Prüfung bestanden ist
 *   node werkzeuge/redaktion.mjs bauen         nur die Webseiten-Daten aus allen Ausgaben neu bauen
 *
 * Optional: --datum=YYYY-MM-DD (Standard: heutiges Datum in Europe/Berlin)
 *
 * Als Modul (seit 3.12.2026): werkzeuge/schatten.mjs nimmt von hier dieselbe Kandidatenliste, dieselben Lage-Angaben
 * („Was geht?“, Hintergrund) und dieselbe Prüfung – DeepSeek wird an genau den Regeln gemessen wie Claude.
 * Beim Import passiert nichts; die Befehle laufen nur, wenn diese Datei selbst aufgerufen wird.
 */
import { readdir } from "node:fs/promises";
import path from "node:path";
import { writeFile, mkdir, readFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { ROOT, berlinDay, dayOffset, readJson, writeJson, cut, artikelNummer } from "./lib.mjs";
import { FERIEN, TERMINE, festeFuer } from "./intro-feste.mjs";

const [befehl = "", ...rest] = process.argv.slice(2);
const DATUM = (rest.find(a => a.startsWith("--datum=")) || "").slice(8) || berlinDay();
const RESSORTS = {
  "jugendhilfeplanung": { name: "Jugendhilfeplanung", max: 12 },
  "fruehe-hilfen": { name: "Frühe Hilfen, Kinderschutz und Familienbildung", max: 12 },
  "quartiersmanagement": { name: "Quartiersmanagement", max: 12 },
  // Vierter Fachbereich seit der Ausgabe vom 30.11.2026: ältere Ausgaben haben ihn nicht ("ab"). Aufmacher und wichtige Meldungen
  // tragen hier zusätzlich das Feld „bedeutung“ – die Einschätzung, was die Nachricht für die kommunale Drogenhilfe heißt.
  "drogenhilfe": { name: "Drogenhilfe", max: 12, ab: "2026-11-30", bedeutung: true },
};
const BEDEUTUNG_MIN = 40, BEDEUTUNG_MAX = 280;   // Zeichen des Felds „bedeutung“
const STUFEN = ["aufmacher", "wichtig", "kurz"];
// Hintergrund: Hat ein Ressort weniger als MIN_BEITRAEGE Meldungen aus den Kandidaten, füllt die Redaktion mit selbst recherchierten
// Hintergrundstücken auf (aktuelles Thema, Studie, Methode – Regeln in REDAKTION.md, Abschnitt „Hintergrund“). Sie tragen keine
// Kandidaten-id, sondern "hintergrund": true mit eigener Quelle, Adresse und Datum. Gilt ab der Ausgabe vom 1.12.2026.
const MIN_BEITRAEGE = 3, MIN_AB = "2026-12-01", HINTERGRUND_WOCHEN = 12;
const istHg = m => m?.hintergrund === true;
const hgId = url => "h" + createHash("sha1").update(String(url).trim()).digest("hex").slice(0, 9);
// Dopplungsschutz: Dachzeile ohne Groß-/Kleinschreibung und Satzzeichen; Überschriften gelten als „nah“, wenn die kürzere mindestens die
// Hälfte ihrer tragenden Wörter (ab fünf Buchstaben, ohne Allerweltswörter) mit der anderen teilt – mindestens zwei.
const themaKern = t => String(t || "").toLowerCase().replace(/[^a-z0-9äöüß]+/g, "");
const FUELLWOERTER = new Set(["studie", "studien", "bericht", "berichte", "zeigt", "zeigen", "neue", "neuer", "neues", "neuen", "erste", "ersten", "zweite", "zweiten", "deutlich", "weniger", "immer", "einer", "eines", "einem", "seine", "ihrer", "ihren", "unter", "gegen", "zwischen", "sowie", "werden", "wurde", "wurden", "haben", "nicht", "durch", "jahre", "jahren", "prozent", "deutschland", "bundesweit", "hilfen", "hilfe", "kommunen", "kommunale", "kommunalen", "praxis", "projekt", "ansatz", "methode", "thema", "hintergrund", "evaluation", "ergebnisse", "daten", "zahlen"]);
const titelWoerter = t => new Set(String(t || "").toLowerCase().split(/[^a-z0-9äöüß]+/).filter(w => w.length >= 5 && !FUELLWOERTER.has(w)));
const titelNah = (a, b) => { const x = titelWoerter(a), y = titelWoerter(b), gemeinsam = [...x].filter(w => y.has(w)).length, kurz = Math.min(x.size, y.size); return gemeinsam >= 2 && gemeinsam >= kurz / 2; };
const urlKern = u =>String(u || "").trim().toLowerCase().replace(/^https?:[/][/](www[.])?/, "").replace(/[#?].*$/, "").replace(/[/]+$/, "");
const RUBRIKEN = ["mainz", "land", "bund", "fach"];
// Themen-Icons je Meldung (Feld „icon“) – Dateien unter docs/bilder/icons/hell|dunkel/<id>.svg, Bedeutung in REDAKTION.md
const ICONS = ["jugendhilfeplanung", "fruehe-hilfen", "kinderschutz", "familie", "kita", "schule", "quartier", "drogenhilfe",
  "sozialraum", "gremien", "haushalt", "zahl-des-tages", "quellen", "termine"];
const OFFEN_TAGE = 4;          // Kandidaten bleiben so viele Tage „offen“
const SEITE_TAGE = 14;         // so viele Ausgaben lädt die Startseite
const ARCHIV_TAGE = 400;       // so weit reicht die Archivsuche
const NOTIZ_TAGE = 21;         // Gremien-Notizen vergangener Sitzungen so lange auf der Seite
const NOTIZ_MAX = 160;         // Zeichen je Ressort-Notiz
const HOER_MIN = 900;          // Hörfassung je Ressort (ressorts.<id>.hoerfassung): höchstens 3 Minuten, etwa 250–400 Wörter
const HOER_MAX = 2800;
const HOER_ALT_MIN = 1500;     // früheres Feld „hoerfassung“ oben (ein Text für alle Ressorts) – nur noch für alte Ausgaben
const HOER_ALT_MAX = 6000;
const LINK = /https?:\/\/|www\./i;
// Werbeflieger im Intro: Spruch des Tages (Feld „flieger“ der Ausgabe, Regeln in REDAKTION.md)
const FLIEGER_MIN = 4, FLIEGER_MAX = 34;   // Zeichen – das Banner muss auch auf dem Handy lesbar bleiben
const FLIEGER_TAGE = 30;                   // so viele Tage stehen die Sprüche in docs/daten/flieger.js
// „Was geht?“: Termine der nächsten 7 Tage (Feld „termine“ der Ausgabe, Regeln in REDAKTION.md)
// Die Auswahl folgt dem Geschmack des Herausgebers (REDAKTION.md): keine Bühne, keine Konzerte, nichts für Kinder, kein anderer Sport.
const HEUTE_ARTEN = ["fussball", "kino", "serie", "spiel", "technik", "neu", "essen", "markt", "fest", "fastnacht", "wein", "restaurant", "cafe", "entdecken", "spieltipp", "filmtipp", "techtipp"];
// Empfehlungen: montags, mittwochs und freitags ein Tipp, reihum aus diesen Bereichen; keiner doppelt innerhalb von acht Wochen
const TIPP_ARTEN = ["restaurant", "cafe", "entdecken", "spieltipp", "filmtipp", "techtipp"], TIPP_TAGE = [1, 3, 5], TIPP_WOCHEN = 8;
const TIPP_NAMEN = { restaurant: "Restaurant, das sich lohnt", cafe: "Café, Frühstück oder Süßes", entdecken: "besonderer Ort für zwei", spieltipp: "Videospiel für PC, Xbox oder Switch", filmtipp: "Film, Serie oder Doku zum Streamen", techtipp: "KI-Werkzeug, Programm oder Gerät" };
const ERGEBNISSE = ["beschlossen", "einstimmig", "mehrheitlich", "abgelehnt", "vertagt", "zurückgestellt", "zur Kenntnis"];
const HEUTE_MAX = 8, HEUTE_TAGE = 7;   // Vorgabe des Herausgebers vom 1.12.2026: mindestens 2, höchstens 8 Einträge
const HEUTE_MIN = 2, HEUTE_PFLICHT_AB = "2026-12-02";   // „Was geht?“ ist Pflicht: mindestens zwei Einträge, notfalls Tipps
const ART_MAX = 2, ART_ENGER = { wein: 1 };   // „Was geht?“: jede Art (außer Fußball) höchstens 2, Wein 1 – so bleibt die Liste gemischt
// Mischung nach Bereichen (Vorgabe des Herausgebers vom 8.12.2026: „aktuell fast nur Fußball und Netflix – ich will etwas Mischung“; Fußball
// bleibt immer dabei, wenn die Mannschaften spielen). Außer Fußball: mindestens 3 verschiedene Bereiche, jeder Bereich höchstens 2 Einträge –
// Kino, Streaming und Filmtipp zählen zusammen. Fehlt ein Bereich, füllt ein Tipp ihn auf (an jedem Tag erlaubt).
const LOS_BEREICHE = { film: ["kino", "serie", "filmtipp"], spiele: ["spiel", "spieltipp"], technik: ["technik", "techtipp"], essen: ["neu", "essen", "restaurant", "cafe"], ausgehen: ["markt", "fest", "fastnacht", "wein", "entdecken"] };
const LOS_BEREICH_NAMEN = { film: "Film & Serie", spiele: "Spiele", technik: "Technik & KI", essen: "Essen & Café", ausgehen: "Märkte, Feste & Ausflüge" };
const BEREICH_MAX = 2, BEREICHE_MIN = 3, MISCHUNG_AB = "2026-12-09";
const losBereich = art => Object.keys(LOS_BEREICHE).find(b => LOS_BEREICHE[b].includes(art)) || "";
const BEREICHE_TEXT = Object.entries(LOS_BEREICHE).map(([b, arten]) => `${LOS_BEREICH_NAMEN[b]} (${arten.join(", ")})`).join(" · ");
const heuteListe = a => Array.isArray(a?.termine) ? a.termine.filter(x => x && typeof x === "object").map(x => Object.fromEntries(["art", "tag", "wann", "titel", "ort", "url"].map(f => [f, String(x[f] ?? "").replace(/\s+/g, " ").trim()]))) : [];
/** Stunden, die Berlin an diesem Tag vor UTC liegt (1 im Winter, 2 im Sommer) */
const berlinVersatz = tag => Number(new Date(tag + "T12:00:00Z").toLocaleString("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", hour12: false })) - 12;
const fliegerText = a => typeof a?.flieger === "string" ? a.flieger.replace(/\s+/g, " ").trim() : "";

/** Lage für den Werbeflieger: Wetter, besondere Tage, letzte Flüge und ob er heute dran ist. */
async function fliegerLage(ausgaben) {
  const [j, m, d] = DATUM.split("-").map(Number), tag = new Date(j, m - 1, d);
  const zeit = m >= 3 && m <= 5 ? "fruehling" : m >= 6 && m <= 8 ? "sommer" : m >= 9 && m <= 11 ? "herbst" : "winter";
  let wetter = "";
  try { wetter = JSON.parse((await readFile(path.join(ROOT, "docs/daten/wetter.js"), "utf8")).match(/=(\{.*\});/)[1])[DATUM] || ""; } catch { /* ohne Wetterdatei */ }
  const anlaesse = festeFuer(tag, zeit, wetter || "sonne", 1, FERIEN, TERMINE).anlaesse;
  const frueher = ausgaben.filter(a => a.datum < DATUM && !a.nachtraeglich).sort((a, b) => b.datum.localeCompare(a.datum));
  const fluege = frueher.filter(a => fliegerText(a)).map(a => ({ datum: a.datum, spruch: fliegerText(a) }));
  const seit = frueher.findIndex(a => fliegerText(a));          // Ausgaben seit dem letzten Flug (0 = flog in der letzten Ausgabe, -1 = noch nie)
  const rat = seit === 0 ? "heute NICHT fliegen – er flog in der letzten Ausgabe (die Prüfung lehnt einen Spruch ab)"
    : seit === 1 ? "eher pausieren – nur fliegen, wenn es heute einen wirklich guten Anlass gibt"
    : seit === 2 || seit === 3 ? "heute dran (etwa jede dritte Ausgabe)" : "überfällig – heute fliegen";
  return { wochentag: tag.toLocaleDateString("de-DE", { weekday: "long" }), zeit, wetter, anlaesse, fluege, seit, rat };
}

async function poolLesen() {
  const dir = path.join(ROOT, "daten/pool");
  const dateien = (await readdir(dir).catch(() => [])).filter(d => /^\d{8}-\d{4}\.json$/.test(d)).sort();
  const alle = new Map();
  for (const d of dateien) {
    const p = await readJson("daten/pool/" + d);
    const tag = `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}`;
    for (const k of p.kandidaten || []) if (!alle.has(k.id)) alle.set(k.id, { ...k, gefunden: tag });
  }
  return alle;
}

async function ausgabenLesen() {
  const dir = path.join(ROOT, "daten/ausgaben");
  const dateien = (await readdir(dir).catch(() => [])).filter(d => /^\d{4}-\d{2}-\d{2}\.json$/.test(d)).sort();
  const out = [];
  for (const d of dateien) out.push(await readJson("daten/ausgaben/" + d));
  return out;
}

// gruppiert nach Ebene und Quelle, damit sich die Liste gut lesen lässt
const EBENEN = ["mainz", "land", "bund", "fach"];
const EBENEN_TITEL = { mainz: "Mainz", land: "Rheinland-Pfalz", bund: "Bund und überregionale Medien", fach: "Fachwelt (Portale, Institute, Verbände)" };
const kandidatenSortieren = (liste, quellen) => liste.sort((a, b) => EBENEN.indexOf(quellen[a.quelle]?.ebene) - EBENEN.indexOf(quellen[b.quelle]?.ebene)
  || (quellen[a.quelle]?.kurz || "").localeCompare(quellen[b.quelle]?.kurz || "", "de") || (b.datum || "").localeCompare(a.datum || ""));

/** Die Kandidaten als Liste wie in arbeit/kandidaten.md – nach Ebene und Quelle gruppiert, je Zeile „- [id] Titel (Datum) — Anriss“. */
export function kandidatenListe(kandidaten, quellen) {
  let md = "", ebene = "", quelle = "";
  for (const k of kandidatenSortieren(kandidaten.slice(), quellen)) {
    const q = quellen[k.quelle] || { kurz: k.quelle, ebene: "fach" };
    if (q.ebene !== ebene) { ebene = q.ebene; md += `\n## ${EBENEN_TITEL[ebene] || ebene}\n`; quelle = ""; }
    if (k.quelle !== quelle) { quelle = k.quelle; md += `\n### ${q.name} (Quelle: ${k.quelle})\n`; }
    const datum = k.termin ? `Termin ${k.termin}` : (k.datum || "ohne Datum");
    md += `- [${k.id}] ${k.titel} (${datum})${k.teaser ? " — " + cut(k.teaser, 260) : ""}\n`;
  }
  return md;
}

/** Abschnitt „Was geht?“ von arbeit/kandidaten.md: Zeitraum, Pflichtzahl, Abrufadressen, Fußball, Geschmack und Tipps. */
export function wasGehtLage(ausgaben, DATUM) {
  let md = `\n## Was geht? – Termine vom ${DATUM} bis ${dayOffset(DATUM, HEUTE_TAGE)} (Regeln: REDAKTION.md, Abschnitt „Was geht?“)\n`
    + `- PFLICHT: Feld „termine“ der Ausgabe mit ${HEUTE_MIN} bis ${HEUTE_MAX} belegten Einträgen der nächsten ${HEUTE_TAGE} Tage, jeder mit „tag“ (JJJJ-MM-TT) – die Prüfung lehnt weniger als ${HEUTE_MIN} und mehr als ${HEUTE_MAX} ab. Aus allem Belegten die ${HEUTE_MAX} besten auswählen, möglichst gemischt (Fußball der vier Mannschaften zuerst). Nicht nach wenigen Suchen aufgeben: je Bereich mindestens eine Suche (Fußball, Kino, Streaming, Spiele, Technik, Essen und Neueröffnungen). Reichen die belegten Termine nicht, mit Tipps auffüllen.\n`
    + `- Direkt abrufbar: Kinostarts ${Array.from({ length: HEUTE_TAGE + 1 }, (_, i) => dayOffset(DATUM, i)).filter(d => new Date(d + "T12:00:00Z").getUTCDay() === 4).map(d => `https://www.filmstarts.de/filme-vorschau/de/week-${d}/`).join(" und ")} · Spiele von Real Madrid: Suche nach der Spielseite auf realmadrid.com (dort steht der Anstoß in deutscher Zeit) · Streaming: Suche „Neu auf Netflix ${new Date(DATUM + "T12:00:00Z").toLocaleDateString("de-DE", { month: "long", year: "numeric", timeZone: "UTC" })} kino.de“ · Spiele: Suche „Spiele-Releases ${new Date(DATUM + "T12:00:00Z").toLocaleDateString("de-DE", { month: "long", year: "numeric", timeZone: "UTC" })}“ · Tipps belegen: Seite im Steam-Shop (store.steampowered.com) bzw. bei justwatch.com. Lässt sich eine Seite nicht öffnen, NICHT abbrechen: Dann genügt der Suchtreffer, und die anderen Bereiche trotzdem abarbeiten.\n`
    + `- ZUERST Fußball, für jede der vier Mannschaften einzeln nachsehen: FC Barcelona, Real Madrid, Spanien und Ägypten (Nationalmannschaften). Von jeder Mannschaft mindestens das NÄCHSTE Spiel im Zeitraum eintragen – auch Spiele unter der Woche (Nachholspiele, Pokal, Champions League der beiden Vereine). Keine anderen Vereine. Spielpläne: https://www.laliga.com/en-GB/clubs/fc-barcelona/next-matches und https://www.laliga.com/en-GB/clubs/real-madrid/next-matches – die Uhrzeiten dort sind UTC, für die deutsche Zeit heute ${berlinVersatz(DATUM)} Stunde(n) dazuzählen; die Spielseiten auf fcbarcelona.com und realmadrid.com nennen den Anstoß schon in deutscher Zeit (CET/CEST). Fehlt eine Mannschaft in der Liste, im Bericht sagen, warum (kein Spiel im Zeitraum).\n`
    + `- Dazu nach dem Geschmack des Herausgebers: Kinostarts und Streaming-Starts (Action, Thriller, Krimi, Dokus), Spiele-Neuheiten für PC, Xbox, Switch (auch Indie), Technik (KI, Software, Geräte), Neueröffnungen und Essens-Ereignisse, dazu nur große Märkte und Feste. NICHT: Theater, Kabarett, Comedy, Konzerte, Kinder- und Familienprogramm, anderer Sport, Ausstellungen, Vereine, kleine Märkte (die Prüfung lehnt diese Arten ab). Je Art höchstens ${ART_MAX}, Wein 1. Nur mit Quelle – ein unbelegter Eintrag bleibt weg, das Feld selbst nie.\n`
    + `- PFLICHT MISCHUNG (Herausgeber am 8.12.2026: „fast nur Fußball und Netflix – ich will etwas Mischung“): Fußball bleibt immer dabei, wenn die Mannschaften spielen. Außer Fußball mindestens ${BEREICHE_MIN} verschiedene Bereiche, jeder höchstens ${BEREICH_MAX} Einträge: ${BEREICHE_TEXT}. Film und Serie also zusammen höchstens ${BEREICH_MAX} (Kino, Streaming und Filmtipp zählen gemeinsam). Fehlt ein Bereich, ihn mit einem Tipp füllen – Tipps sind dafür an jedem Tag erlaubt (nicht aus den letzten acht Wochen, Liste unten). Die Prüfung lehnt eine Liste ohne diese Mischung ab.\n`;
  { // Empfehlungen: Tipp-Tag? Welcher Bereich ist dran? Was kam in den letzten acht Wochen schon?
    const frueher = ausgaben.filter(a => a.datum < DATUM && a.datum >= dayOffset(DATUM, -7 * TIPP_WOCHEN)).sort((a, b) => b.datum.localeCompare(a.datum))
      .flatMap(a => (Array.isArray(a.termine) ? a.termine : []).filter(x => TIPP_ARTEN.includes(x.art)).map(x => ({ ...x, am: a.datum })));
    const dran = TIPP_ARTEN[(TIPP_ARTEN.indexOf(frueher[0]?.art) + 1) % TIPP_ARTEN.length], tippTag = TIPP_TAGE.includes(new Date(DATUM + "T12:00:00Z").getUTCDay());
    // Neustart: Gab es in den letzten acht Wochen noch keinen Tipp aus den heutigen Bereichen, beginnt die Reihe gleich heute – mit drei Tipps, egal welcher Wochentag ist
    const start = !frueher.length;   // noch kein Tipp in den letzten acht Wochen: die Reihe beginnt heute, egal welcher Wochentag ist
    md += `- Tipp heute: ${start || tippTag ? `ein Tipp aus dem Bereich „${TIPP_NAMEN[start ? "restaurant" : dran]}“ (art „${start ? "restaurant" : dran}“)` : "heute kein fester Tipp"}; dazu weitere Tipps, wo der Mischung ein Bereich fehlt (siehe PFLICHT MISCHUNG) – und immer mindestens ${HEUTE_MIN} Einträge.\n`
      + `- Tipps der letzten ${TIPP_WOCHEN} Wochen (nicht wiederholen): ${frueher.length ? frueher.map(x => `${x.am} ${x.art}: ${x.titel} (${x.ort})`).join(" · ") : "noch keine"}\n`;
  }
  return md;
}

/** Abschnitt „Hintergrund“ von arbeit/kandidaten.md: Regel in Kurzform und was in den letzten Wochen schon kam (nicht wiederholen). */
export function hintergrundLage(ausgaben, DATUM) {
  let md = "";
  {
    const ab = dayOffset(DATUM, -7 * HINTERGRUND_WOCHEN);
    md += `\n## Hintergrund – jedes Ressort hat mindestens ${MIN_BEITRAEGE} Beiträge (Regeln: REDAKTION.md, Abschnitt „Hintergrund“)\n`
      + `- Erst die Meldungen aus den Kandidaten auswählen. Hat ein Ressort danach weniger als ${MIN_BEITRAEGE}, mit Hintergrundstücken auffüllen, bis es genau ${MIN_BEITRAEGE} sind: ein wichtiges aktuelles Thema, eine Studie oder ein Bericht, eine Methode oder ein Praxisansatz – möglichst gemischt.\n`
      + `- Mit WebSearch suchen, die Seite mit WebFetch öffnen und nur schreiben, was dort steht. Eintrag ohne „id“: "hintergrund": true, "stufe", "thema", "icon", "titel", "kurz", "url", "quelle" (Name des Herausgebers), "datum" (Erscheinungsdatum der Seite); in der Drogenhilfe zusätzlich "bedeutung".\n`
      + `- Schon gebracht (letzte ${HINTERGRUND_WOCHEN} Wochen). Keine Dopplungen: Die Prüfung lehnt jede Seite ab, die schon einmal in einer Ausgabe stand, außerdem dieselbe Dachzeile im selben Ressort und sehr ähnliche Überschriften aus dieser Zeit – dann ein anderes Thema suchen:\n`;
    for (const [id, def] of Object.entries(RESSORTS)) {
      const alt = ausgaben.filter(a => a.datum < DATUM && a.datum >= ab).sort((a, b) => b.datum.localeCompare(a.datum))
        .flatMap(a => (a.ressorts?.[id]?.meldungen || []).filter(istHg).map(m => `${a.datum} „${m.titel}“ (${m.quelle})`));
      md += `  - ${def.name}: ${alt.length ? alt.join(" · ") : "noch nichts"}\n`;
    }
  }
  return md;
}

async function vorbereiten() {
  const quellen = Object.fromEntries((await readJson("quellen.json")).map(q => [q.id, q]));
  const pool = await poolLesen();
  const ausgaben = await ausgabenLesen();
  const gesichtet = new Set(ausgaben.flatMap(a => a.gesichtet || []));
  // Was schon in einer früheren Ausgabe stand, ist nie wieder neu – auch nicht unter neuer Adresse oder mit neuem Datum der Quelle
  // (am 8.12.2026 kam ein AZ-Artikel vom 17.11. erneut, weil die AZ ihn neu datiert hatte und die Rückblick-Ausgaben keine Gesichtet-Liste haben)
  const erschienen = new Set(ausgaben.filter(a => a.datum < DATUM).flatMap(a => Object.values(a.ressorts || {}).flatMap(r => (r.meldungen || [])
    .flatMap(m => [m.id, artikelNummer(quellen[m.quelle], m.url)]))).filter(Boolean));
  const schonErschienen = k => erschienen.has(k.id) || erschienen.has(artikelNummer(quellen[k.quelle], k.url) || "-");
  const bestehend = ausgaben.find(a => a.datum === DATUM);
  const grenze = dayOffset(DATUM, -OFFEN_TAGE);
  const offen = kandidatenSortieren([...pool.values()].filter(k => !gesichtet.has(k.id) && !schonErschienen(k) && k.gefunden >= grenze && k.gefunden <= DATUM && (!k.datum || k.datum >= grenze)), quellen);
  await writeJson("arbeit/kandidaten.json", { datum: DATUM, kandidaten: offen });

  let md = `# Kandidaten für die Ausgabe vom ${DATUM}\n\n${offen.length} noch nicht gesichtete Meldungen. Format: [id] Titel (Datum) — Kurzbeschreibung der Quelle\n`
    + `\nDrogenhilfe: die ganze Liste auch mit ihrem Blick lesen – alle Quellen zählen, nicht nur die Suchtfachquellen. Dazu gehören ausdrücklich Sucht bei Kindern und Jugendlichen und Suchtberatung, in Maßen auch, was indirekt passt: Drogenkriminalität, Glücksspiel, Wohnungslosigkeit, Kommunalfinanzen (REDAKTION.md, Ressort Drogenhilfe).\n`;
  const fl = await fliegerLage(ausgaben), namen = { sonne: "sonnig", bewoelkt: "bewölkt", regen: "Regen", schnee: "Schnee", fruehling: "Frühling", sommer: "Sommer", herbst: "Herbst", winter: "Winter" };
  md += wasGehtLage(ausgaben, DATUM);
  md += `\n## Werbeflieger – Lage für heute (Regeln: REDAKTION.md, Abschnitt „Werbeflieger“)\n`
    + `- Heute: ${fl.wochentag}, ${namen[fl.zeit]}, Wetter in Mainz: ${namen[fl.wetter] || "unbekannt"}\n`
    + `- Besondere Tage im Intro heute: ${fl.anlaesse.length ? fl.anlaesse.join(", ") : "keine"}\n`
    + `- Letzte Flüge: ${fl.fluege.length ? fl.fluege.slice(0, 8).map(f => `${f.datum} „${f.spruch}“`).join(" · ") : "noch keiner"}\n`
    + `- Empfehlung: ${fl.rat}\n`;
  md += hintergrundLage(ausgaben, DATUM);
  md += kandidatenListe(offen, quellen);
  await mkdir(path.join(ROOT, "arbeit"), { recursive: true });
  await writeFile(path.join(ROOT, "arbeit/kandidaten.md"), md, "utf8");
  console.log(`${offen.length} offene Kandidaten in arbeit/kandidaten.md (Ausgabe ${DATUM}).`);
  console.log(`Werbeflieger: ${fl.rat}.`);
  if (bestehend) console.log(`Hinweis: Die Ausgabe ${DATUM} existiert bereits (daten/ausgaben/${DATUM}.json). Neue Kandidaten dort einarbeiten, bestehende Meldungen behalten.`);
  if (!offen.length) console.log("Hinweis: Keine offenen Kandidaten – keine neue Ausgabe anlegen.");
}

/** Prüft eine Ausgabe (Format, Grenzen, „Was geht?“, Hintergrund, Hörfassungen). tag: Datum der Ausgabe – Standard: --datum bzw. heute. */
export function pruefen(ausgabe, bekannte, ausgaben = [], tag = DATUM) {
  const DATUM = tag;
  const fehler = [];
  if (ausgabe.datum !== DATUM) fehler.push(`„datum“ muss ${DATUM} sein.`);
  // „Was geht?“: 2 bis 8 Einträge der nächsten 7 Tage, jeder mit Art, Tag, Titel, Ort und Quelle
  // Pflicht seit dem 2.12.2026: Am 1.12. fehlte die Kachel, weil der Lauf nach vier Suchen aufgab und das Feld wegließ.
  if (String(ausgabe.datum) >= HEUTE_PFLICHT_AB && heuteListe(ausgabe).length < HEUTE_MIN && !(typeof ausgabe.luecke === "string" && ausgabe.luecke.trim().length >= 8))
    fehler.push(`„termine“: nur ${heuteListe(ausgabe).length} Einträge – „Was geht?“ braucht mindestens ${HEUTE_MIN}. Je Bereich mindestens einmal suchen (Fußball, Kino, Streaming, Spiele, Technik, Essen); reichen die belegten Termine nicht, mit Tipps auffüllen (art ${TIPP_ARTEN.join(", ")} – sie brauchen kein Datum, nur eine Seite, die sie belegt). Nur wenn die Websuche gar nicht bereitsteht: oben in der Ausgabe "luecke": "<Grund>" eintragen.`);
  if (ausgabe.termine !== undefined && ausgabe.termine !== null) {
    if (!Array.isArray(ausgabe.termine)) fehler.push("„termine“ muss eine Liste sein (oder fehlen).");
    else {
      const termine = heuteListe(ausgabe), bis = dayOffset(DATUM, HEUTE_TAGE);
      const tippsFrueher = ausgaben.filter(a => a.datum < DATUM && a.datum >= dayOffset(DATUM, -7 * TIPP_WOCHEN)).flatMap(a => heuteListe(a).filter(y => TIPP_ARTEN.includes(y.art)).map(y => ({ ...y, am: a.datum })));
      if (termine.length > HEUTE_MAX && String(ausgabe.datum) >= "2026-12-01") fehler.push(`„termine“: höchstens ${HEUTE_MAX} Einträge (sind ${termine.length}) – die besten auswählen, möglichst gemischt.`);
      // Mischung: jede Art höchstens zweimal (Fußball ausgenommen), Wein einmal – siehe REDAKTION.md, „Was geht?“
      const jeArt = termine.reduce((z, x) => (z[x.art] = (z[x.art] || 0) + 1, z), {});
      for (const [art, n] of Object.entries(jeArt)) { const max = ART_ENGER[art] || ART_MAX; if (n > max && art !== "fussball") fehler.push(`„termine“: ${n}-mal „${art}“ – höchstens ${max}.`); }
      // Mischung nach Bereichen (seit 9.12.2026): außer Fußball mindestens drei Bereiche, jeder höchstens zwei Einträge
      if (String(ausgabe.datum) >= MISCHUNG_AB && termine.length) {
        const jeBereich = {};
        for (const x of termine) { const b = losBereich(x.art); if (b) jeBereich[b] = (jeBereich[b] || 0) + 1; }
        for (const [b, n] of Object.entries(jeBereich)) if (n > BEREICH_MAX) fehler.push(`„termine“: ${n} Einträge aus „${LOS_BEREICH_NAMEN[b]}“ (${LOS_BEREICHE[b].join(", ")} zählen zusammen) – höchstens ${BEREICH_MAX}, damit die Liste gemischt bleibt.`);
        const da = Object.keys(jeBereich);
        if (da.length < BEREICHE_MIN) fehler.push(`„termine“: außer Fußball ${da.length ? `nur ${da.length} Bereich${da.length > 1 ? "e" : ""} (${da.map(b => LOS_BEREICH_NAMEN[b]).join(", ")})` : "kein weiterer Bereich"} – nötig sind mindestens ${BEREICHE_MIN} verschiedene: ${BEREICHE_TEXT}. Fehlende Bereiche mit einem Tipp auffüllen (${TIPP_ARTEN.join(", ")} – an jedem Tag erlaubt, nicht aus den letzten acht Wochen).`);
      }
      termine.forEach((x, i) => {
        const wo = `„termine“ Nr. ${i + 1}`;
        if (!HEUTE_ARTEN.includes(x.art)) fehler.push(`${wo}: „art“ muss eines von ${HEUTE_ARTEN.join(", ")} sein – Theater, Konzerte, Familienprogramm, anderer Sport, Ausstellungen und Vereine gehören nicht mehr in „Was geht?“ (streichen, nicht umbenennen).`);
        if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(x.tag) || x.tag < DATUM || x.tag > bis) fehler.push(`${wo}: „tag“ muss ein Datum von ${DATUM} bis ${bis} sein (JJJJ-MM-TT).`);
        if (x.wann.length > 16) fehler.push(`${wo}: „wann“ kurz halten (höchstens 16 Zeichen, z. B. „21 Uhr“; ganztägig: leer).`);
        if (x.titel.length < 4 || x.titel.length > 52) fehler.push(`${wo}: „titel“ muss 4–52 Zeichen lang sein (sind ${x.titel.length}).`);
        if (x.ort.length < 2 || x.ort.length > 34) fehler.push(`${wo}: „ort“ muss 2–34 Zeichen lang sein (sind ${x.ort.length}).`);
        if (!/^https:\/\/[^\s<>"]+$/.test(x.url)) fehler.push(`${wo}: „url“ muss die Quelle sein (https://…).`);
        if (/[<>{}]/.test(x.wann + x.titel + x.ort)) fehler.push(`${wo}: keine Zeichen wie < > { }.`);
        // Keine Dopplungen: Ein Tipp, der in den letzten acht Wochen schon kam, kommt nicht noch einmal
        if (TIPP_ARTEN.includes(x.art)) {
          const schon = tippsFrueher.find(y => themaKern(y.titel) === themaKern(x.titel));
          if (schon) fehler.push(`${wo}: Den Tipp „${x.titel}“ gab es schon am ${schon.am} – einen anderen wählen.`);
          if (termine.findIndex(y => TIPP_ARTEN.includes(y.art) && themaKern(y.titel) === themaKern(x.titel)) !== i) fehler.push(`${wo}: Der Tipp „${x.titel}“ steht doppelt in der Liste.`);
        }
      });
    }
  }
  // Werbeflieger (optional): eine kurze Zeile; nicht in zwei Ausgaben hintereinander, kein Spruch doppelt
  if (ausgabe.flieger !== undefined && ausgabe.flieger !== null && ausgabe.flieger !== "") {
    const spruch = fliegerText(ausgabe);
    if (typeof ausgabe.flieger !== "string") fehler.push("„flieger“ muss ein Text sein (oder fehlen).");
    else {
      if (spruch.length < FLIEGER_MIN || spruch.length > FLIEGER_MAX) fehler.push(`„flieger“ muss ${FLIEGER_MIN}–${FLIEGER_MAX} Zeichen lang sein (sind ${spruch.length}).`);
      if (/[<>{}\\\n\r]/.test(ausgabe.flieger) || LINK.test(spruch)) fehler.push("„flieger“: nur eine Zeile, keine Links, keine Zeichen wie < > { }.");
      const frueher = ausgaben.filter(a => a.datum < DATUM && !a.nachtraeglich).sort((a, b) => b.datum.localeCompare(a.datum));
      if (frueher[0] && fliegerText(frueher[0])) fehler.push(`„flieger“: Der Werbeflieger flog schon in der letzten Ausgabe (${frueher[0].datum}) – heute weglassen.`);
      const gleich = frueher.find(a => fliegerText(a).toLowerCase() === spruch.toLowerCase());
      if (gleich) fehler.push(`„flieger“: Diesen Spruch gab es schon am ${gleich.datum}.`);
    }
  }
  // Bericht der Redaktion an den Herausgeber (optional): zwei bis vier Sätze für den Tagesbericht in der Verwaltung
  if (ausgabe.bericht !== undefined && ausgabe.bericht !== null && (typeof ausgabe.bericht !== "string" || ausgabe.bericht.trim().length > 700 || LINK.test(ausgabe.bericht)))
    fehler.push("„bericht“ muss ein Text mit höchstens 700 Zeichen ohne Links sein (oder fehlen).");
  // Hörfassung (optional): reiner Sprechtext ohne Links. Neu je Ressort (ressorts.<id>.hoerfassung, siehe unten);
  // das frühere Feld oben (ein Text für alle Ressorts) bleibt für alte Ausgaben erlaubt.
  const hoerPruefen = (text, wo, min, max) => {
    if (text === undefined || text === null) return;
    if (typeof text !== "string") { fehler.push(`„${wo}“ muss ein Text sein.`); return; }
    const laenge = text.trim().length;
    if (laenge < min || laenge > max) fehler.push(`„${wo}“ muss ${min}–${max} Zeichen lang sein (sind ${laenge}).`);
    if (LINK.test(text)) fehler.push(`„${wo}“ darf keine Links enthalten.`);
  };
  hoerPruefen(ausgabe.hoerfassung, "hoerfassung", HOER_ALT_MIN, HOER_ALT_MAX);
  const r = ausgabe.ressorts || {};
  // Hintergrundstücke der letzten Wochen (alle Ressorts) – Grundlage für den Schutz vor Dopplungen
  const hgAb = dayOffset(DATUM, -7 * HINTERGRUND_WOCHEN);
  const hgFrueher = ausgaben.filter(a => a.datum < DATUM && a.datum >= hgAb).sort((a, b) => b.datum.localeCompare(a.datum))
    .flatMap(a => Object.entries(a.ressorts || {}).flatMap(([ressort, x]) => (x.meldungen || []).filter(istHg).map(m => ({ ressort, am: a.datum, thema: m.thema, titel: m.titel }))));
  for (const id of Object.keys(r)) if (!RESSORTS[id]) fehler.push(`Unbekanntes Ressort „${id}“.`);
  for (const [id, def] of Object.entries(RESSORTS)) {
    const liste = r[id]?.meldungen;
    if (!Array.isArray(liste) && def.ab && String(ausgabe.datum) < def.ab) continue;   // Bereich gab es an diesem Tag noch nicht
    if (!Array.isArray(liste)) { fehler.push(`ressorts.${id}.meldungen fehlt (leere Liste ist erlaubt).`); continue; }
    // „Wusstest du schon?“ gibt es seit dem 20.11.2026 nicht mehr: die Felder „wusstest“/„zahl“ werden nicht geprüft
    // und beim Abschließen entfernt.
    hoerPruefen(r[id].hoerfassung, `${id}.hoerfassung`, HOER_MIN, HOER_MAX);
    if (liste.length > def.max) fehler.push(`${id}: höchstens ${def.max} Meldungen (sind ${liste.length}).`);
    const aufmacher = liste.filter(m => m.stufe === "aufmacher").length;
    if (liste.length && aufmacher !== 1) fehler.push(`${id}: genau ein Aufmacher nötig (sind ${aufmacher}).`);
    if (liste.length && liste[0].stufe !== "aufmacher") fehler.push(`${id}: der Aufmacher muss an erster Stelle stehen.`);
    if (liste.filter(m => m.stufe === "wichtig").length > 3) fehler.push(`${id}: höchstens 3 Meldungen mit Stufe „wichtig“.`);
    // Mindestens drei Beiträge je Ressort: Fehlen Meldungen, füllen Hintergrundstücke auf – nie mehr als nötig
    const hg = liste.filter(istHg).length, echte = liste.length - hg;
    if (String(ausgabe.datum) >= MIN_AB) {
      const luecke = typeof ausgabe.luecke === "string" && ausgabe.luecke.trim().length >= 8;
      if (liste.length < MIN_BEITRAEGE && !luecke) fehler.push(`${id}: nur ${liste.length} Beiträge – jedes Ressort braucht mindestens ${MIN_BEITRAEGE}. Mit Hintergrundstücken auffüllen (REDAKTION.md, Abschnitt „Hintergrund“). Nur wenn die Websuche nicht bereitsteht: oben in der Ausgabe "luecke": "<Grund>" eintragen.`);
      if (hg && liste.length > MIN_BEITRAEGE) fehler.push(`${id}: ${hg} Hintergrundstücke bei ${echte} Meldungen – Hintergrund füllt nur auf ${MIN_BEITRAEGE} Beiträge auf (höchstens ${Math.max(0, MIN_BEITRAEGE - echte)}).`);
    } else if (hg) fehler.push(`${id}: Hintergrundstücke gibt es erst ab der Ausgabe vom ${MIN_AB}.`);
    const doppelt = new Set();
    liste.forEach((m, i) => {
      const wo = `${id}[${i}]`;
      if (istHg(m)) {
        const url = String(m.url || "").trim(), qn = String(m.quelle || "").trim(), dat = String(m.datum || "").trim();
        if (!/^https:[/][/][^\s<>"]+$/.test(url)) fehler.push(`${wo}: Hintergrund braucht „url“ (https://…) – die Seite, aus der der Beitrag stammt.`);
        if (qn.length < 3 || qn.length > 60 || LINK.test(qn)) fehler.push(`${wo}: Hintergrund braucht „quelle“ – den Namen des Herausgebers (3–60 Zeichen, kein Link).`);
        if (!/^[0-9]{4}(-[0-9]{2}(-[0-9]{2})?)?$/.test(dat) || dat > DATUM) fehler.push(`${wo}: Hintergrund braucht „datum“ – das Erscheinungsdatum der Seite (JJJJ-MM-TT, notfalls JJJJ-MM oder JJJJ), nicht in der Zukunft.`);
        if (m.stufe === "kurz") fehler.push(`${wo}: Hintergrundstücke sind „aufmacher“ (nur wenn das Ressort keine Meldung hat) oder „wichtig“ – mit „kurz“-Satz.`);
        if (m.stufe === "aufmacher" && echte) fehler.push(`${wo}: Gibt es eine Meldung aus den Kandidaten, ist sie der Aufmacher – nicht das Hintergrundstück.`);
        if (bekannte.has(m.id) && !String(m.id).startsWith("h")) fehler.push(`${wo}: entweder Kandidat (mit „id“) oder Hintergrund ("hintergrund": true) – nicht beides.`);
        const kern = urlKern(url);
        const schon = ausgaben.filter(a => a.datum < DATUM).find(a => Object.values(a.ressorts || {}).some(x => (x.meldungen || []).some(y => urlKern(y.url) === kern)));
        if (kern && schon) fehler.push(`${wo}: Diese Seite stand schon in der Ausgabe vom ${schon.datum} – ein anderes Hintergrundstück wählen.`);
        // Keine Dopplungen: dieselbe Dachzeile oder eine sehr ähnliche Überschrift darf in den letzten Wochen nicht schon Hintergrund gewesen sein
        const gleichesThema = hgFrueher.find(x => x.ressort === id && themaKern(x.thema) === themaKern(m.thema));
        if (gleichesThema) fehler.push(`${wo}: Das Thema „${m.thema}“ war am ${gleichesThema.am} schon Hintergrund („${gleichesThema.titel}“) – ein anderes Thema wählen, nicht nur die Dachzeile ändern.`);
        const aehnlich = !gleichesThema && hgFrueher.find(x => titelNah(x.titel, m.titel));
        if (aehnlich) fehler.push(`${wo}: Sehr ähnlich zum Hintergrundstück vom ${aehnlich.am} („${aehnlich.titel}“) – ein anderes Thema wählen.`);
        const heuteDoppelt = liste.slice(0, i).find(x => istHg(x) && (themaKern(x.thema) === themaKern(m.thema) || titelNah(x.titel, m.titel)));
        if (heuteDoppelt) fehler.push(`${wo}: Zwei Hintergrundstücke zum selben Thema in einer Ausgabe („${heuteDoppelt.titel}“) – eines ersetzen.`);
        m = { ...m, id: hgId(url) };
      } else if (!bekannte.has(m.id)) fehler.push(`${wo}: id „${m.id}“ ist kein Kandidat.`);
      if (doppelt.has(m.id)) fehler.push(`${wo}: ${istHg(m) ? "dieselbe Seite" : `id „${m.id}“`} doppelt im Ressort.`);
      doppelt.add(m.id);
      if (!STUFEN.includes(m.stufe)) fehler.push(`${wo}: stufe muss aufmacher, wichtig oder kurz sein.`);
      if (!m.thema || m.thema.length > 32) fehler.push(`${wo}: „thema“ fehlt oder ist länger als 32 Zeichen.`);
      if (!m.titel || m.titel.length > 150) fehler.push(`${wo}: „titel“ fehlt oder ist länger als 150 Zeichen.`);
      if (m.titel && m.titel === m.titel.toUpperCase() && /[A-ZÄÖÜ]{6}/.test(m.titel)) fehler.push(`${wo}: Titel steht in Großbuchstaben.`);
      if (m.rubrik && !RUBRIKEN.includes(m.rubrik)) fehler.push(`${wo}: rubrik muss mainz, land, bund oder fach sein.`);
      if (m.icon !== undefined && !ICONS.includes(m.icon)) fehler.push(`${wo}: icon „${m.icon}“ ist nicht erlaubt (erlaubt: ${ICONS.join(", ")}).`);
      if (m.stufe !== "kurz" && (!m.kurz || m.kurz.length < 30)) fehler.push(`${wo}: Aufmacher und wichtige Meldungen brauchen „kurz“ (ein Satz).`);
      if (m.kurz && m.kurz.length > 240) fehler.push(`${wo}: „kurz“ ist länger als 240 Zeichen.`);
      // „bedeutung“: nur in Bereichen, die es vorsehen, dort Pflicht bei Aufmacher und wichtigen Meldungen
      if (m.bedeutung !== undefined && !def.bedeutung) fehler.push(`${wo}: „bedeutung“ gibt es nur im Ressort Drogenhilfe.`);
      if (def.bedeutung && m.stufe !== "kurz") {
        const b = typeof m.bedeutung === "string" ? m.bedeutung.trim() : "";
        if (b.length < BEDEUTUNG_MIN) fehler.push(`${wo}: Aufmacher und wichtige Meldungen brauchen hier „bedeutung“ (ein bis zwei Sätze: Was heißt das für die kommunale Drogenhilfe?).`);
        if (b.length > BEDEUTUNG_MAX) fehler.push(`${wo}: „bedeutung“ ist länger als ${BEDEUTUNG_MAX} Zeichen.`);
        if (/https?:[/][/]|www[.]/i.test(b)) fehler.push(`${wo}: „bedeutung“ darf keinen Link enthalten.`);
      }
    });
  }
  return fehler;
}

/** Gremien-Notizen (daten/gremien-notizen.json) prüfen: { notizen: { <Sitzungs-id>: { gremium, datum, url, vorschau?, ressorts } } } */
export function notizenPruefen(datei) {
  const fehler = [];
  if (!datei || typeof datei.notizen !== "object" || Array.isArray(datei.notizen)) return ["daten/gremien-notizen.json: Objekt „notizen“ fehlt."];
  for (const [id, n] of Object.entries(datei.notizen)) {
    const wo = `gremien-notizen ${id}`;
    if (!/^\d+$/.test(id)) fehler.push(`${wo}: Schlüssel muss die Sitzungs-id aus gremien.json sein.`);
    if (!n || typeof n !== "object") { fehler.push(`${wo}: Eintrag fehlt.`); continue; }
    if (!n.gremium) fehler.push(`${wo}: „gremium“ fehlt.`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(n.datum || "")) fehler.push(`${wo}: „datum“ muss JJJJ-MM-TT sein.`);
    if (!/^https?:\/\//.test(n.url || "")) fehler.push(`${wo}: „url“ fehlt.`);
    if (n.vorschau !== undefined && typeof n.vorschau !== "boolean") fehler.push(`${wo}: „vorschau“ muss true sein oder fehlen.`);
    if (!n.ressorts || typeof n.ressorts !== "object" || Array.isArray(n.ressorts)) {
      fehler.push(`${wo}: „ressorts“ fehlt (altes Format mit „text“? Leeres Objekt, wenn nichts relevant ist).`);
      continue;
    }
    for (const [r, t] of Object.entries(n.ressorts)) {
      if (!RESSORTS[r]) fehler.push(`${wo}: unbekanntes Ressort „${r}“.`);
      if (typeof t !== "string" || !t.trim() || t.length > NOTIZ_MAX) fehler.push(`${wo}.${r}: Text fehlt oder ist länger als ${NOTIZ_MAX} Zeichen.`);
    }
    // „ergebnis“ (optional): je Ressort eine Liste aus den festen Wörtern – nur bei vergangenen Sitzungen mit veröffentlichtem Ergebnis
    if (n.ergebnis !== undefined) {
      if (!n.ergebnis || typeof n.ergebnis !== "object" || Array.isArray(n.ergebnis)) fehler.push(`${wo}: „ergebnis“ muss ein Objekt je Ressort sein (oder fehlen).`);
      else for (const [r, l] of Object.entries(n.ergebnis)) {
        if (!n.ressorts[r]) fehler.push(`${wo}: „ergebnis“ für „${r}“, aber keine Notiz für dieses Ressort.`);
        if (!Array.isArray(l) || !l.length || l.length > 2 || l.some(x => !ERGEBNISSE.includes(x))) fehler.push(`${wo}.${r}: „ergebnis“ ist eine Liste mit ein bis zwei Wörtern aus: ${ERGEBNISSE.join(", ")}.`);
      }
      if (n.vorschau) fehler.push(`${wo}: Eine Vorschau hat noch kein „ergebnis“.`);
    }
  }
  return fehler;
}

async function abschliessen() {
  const datei = `daten/ausgaben/${DATUM}.json`;
  const ausgabe = await readJson(datei);
  const vorbereitet = await readJson("arbeit/kandidaten.json", { kandidaten: [] });
  const pool = await poolLesen();
  const fehler = [...pruefen(ausgabe, new Set(pool.keys()), await ausgabenLesen()), ...notizenPruefen(await readJson("daten/gremien-notizen.json", { notizen: {} }))];
  if (fehler.length) {
    console.error(`Prüfung nicht bestanden – ${fehler.length} Fehler in ${datei} bzw. daten/gremien-notizen.json:\n- ` + fehler.join("\n- "));
    process.exit(2);
  }
  const quellen = Object.fromEntries((await readJson("quellen.json")).map(q => [q.id, q]));
  for (const def of Object.values(ausgabe.ressorts)) {
    def.meldungen = def.meldungen.map(m => {
      if (istHg(m)) return {      // selbst recherchiertes Hintergrundstück: Quelle, Adresse und Datum stehen im Eintrag
        id: hgId(m.url), hintergrund: true, stufe: m.stufe, thema: m.thema.trim(), titel: m.titel.trim(), kurz: m.kurz.trim(),
        ...(typeof m.bedeutung === "string" && m.bedeutung.trim() ? { bedeutung: m.bedeutung.trim() } : {}),
        ...(m.icon ? { icon: m.icon } : {}),
        rubrik: m.rubrik || "fach", quelle: String(m.quelle).trim(), url: String(m.url).trim(), datum: String(m.datum).trim(), originaltitel: m.titel.trim(),
      };
      const k = pool.get(m.id);
      return {
        id: m.id, stufe: m.stufe, thema: m.thema.trim(), titel: m.titel.trim(),
        ...(m.kurz && m.stufe !== "kurz" ? { kurz: m.kurz.trim() } : {}),
        ...(typeof m.bedeutung === "string" && m.bedeutung.trim() && m.stufe !== "kurz" ? { bedeutung: m.bedeutung.trim() } : {}),
        ...(m.icon ? { icon: m.icon } : {}),
        rubrik: m.rubrik || quellen[k.quelle]?.ebene || "fach",
        quelle: k.quelle, url: k.url, datum: k.datum || k.termin || k.gefunden, originaltitel: k.titel,
      };
    });
    delete def.zahl; delete def.wusstest;         // „Wusstest du schon?“ ist abgeschafft
    if (typeof def.hoerfassung === "string" && def.hoerfassung.trim()) def.hoerfassung = def.hoerfassung.replace(/\r\n?/g, "\n").trim();
    else delete def.hoerfassung;
  }
  if (typeof ausgabe.hoerfassung === "string" && ausgabe.hoerfassung.trim()) ausgabe.hoerfassung = ausgabe.hoerfassung.replace(/\r\n?/g, "\n").trim();
  else delete ausgabe.hoerfassung;
  if (fliegerText(ausgabe)) ausgabe.flieger = fliegerText(ausgabe); else delete ausgabe.flieger;
  if (typeof ausgabe.luecke === "string" && ausgabe.luecke.trim()) ausgabe.luecke = ausgabe.luecke.replace(/\s+/g, " ").trim(); else delete ausgabe.luecke;
  if (heuteListe(ausgabe).length) ausgabe.termine = heuteListe(ausgabe); else delete ausgabe.termine;
  ausgabe.gesichtet = [...new Set([...(ausgabe.gesichtet || []), ...vorbereitet.kandidaten.map(k => k.id)])];
  ausgabe.erstellt = ausgabe.erstellt || new Date().toISOString();
  ausgabe.aktualisiert = new Date().toISOString();
  await writeJson(datei, ausgabe);
  await bauen();
  const zahlen = Object.entries(ausgabe.ressorts).map(([id, r]) => `${id}: ${r.meldungen.length}`).join(", ");
  console.log(`Ausgabe ${DATUM} geprüft und gespeichert (${zahlen}). ${ausgabe.gesichtet.length} Kandidaten als gesichtet markiert.`);
}

function git(args, still = false) {
  return execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: still ? ["ignore", "pipe", "pipe"] : ["ignore", "inherit", "inherit"] });
}

function gitVersuch(args) {
  try { git(args); return true; } catch { return false; }
}

async function veroeffentlichen() {
  await abschliessen();                       // bricht bei Prüffehlern mit Exit-Code 2 ab – dann wird nichts hochgeladen
  const identitaet = (() => { try { return git(["config", "user.email"], true).trim(); } catch { return ""; } })()
    ? [] : ["-c", "user.name=Boniblatt-Redaktion", "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com"];
  // Tokenverbrauch dieses Laufs festhalten (daten/verbrauch.json, Anzeige in docs/verwaltung.html) – darf nie stören
  try { const { verbrauchErfassen } = await import("./verbrauch.mjs"); const v = await verbrauchErfassen("ausgabe", DATUM); console.log(v.fehlt ? `Verbrauch nicht erfasst: ${v.fehlt}.` : `Verbrauch erfasst: ${v.eingabe + v.cache_schreiben} Tokens neu gelesen, ${v.ausgabe} geschrieben.`); } catch (e) { console.log("Verbrauch nicht erfasst: " + e.message); }
  // Tagesbericht für die Verwaltung: wie Abruf und Ausgabe gelaufen sind (daten/tagesbericht.json) – darf nie stören
  try { const { tagesberichtSchreiben } = await import("./tagesbericht.mjs"); const b = await tagesberichtSchreiben(DATUM, rest.includes("--nachlauf") ? "nachlauf" : "morgenlauf"); if (b) console.log(`Tagesbericht: ${b.ampel} – ${b.kurz}`); } catch (e) { console.log("Tagesbericht nicht geschrieben: " + e.message); }
  git(["add", "daten", "docs/daten", "quellen.json"]);
  const geaendert = (() => { try { git(["diff", "--cached", "--quiet"], true); return false; } catch { return true; } })();
  if (!geaendert) { console.log("Nichts Neues zu veröffentlichen."); return; }
  git([...identitaet, "commit", "-q", "-m", `Ausgabe ${DATUM}`]);
  for (let versuch = 1; versuch <= 3; versuch++) {
    if (gitVersuch(["push", "-q", "origin", "HEAD:main"])) { console.log(`Ausgabe ${DATUM} auf main veröffentlicht.`); return; }
    console.log(`Push auf main abgelehnt (Versuch ${versuch}) – hole den neuen Stand und versuche es erneut.`);
    if (!gitVersuch(["pull", "-q", "--rebase", "origin", "main"])) { gitVersuch(["rebase", "--abort"]); break; }
  }
  const zweig = `claude/ausgabe-${DATUM}`;
  if (gitVersuch(["push", "-q", "-f", "origin", `HEAD:${zweig}`])) {
    console.log(`Push auf main nicht möglich – Ausgabe liegt auf dem Branch ${zweig}; die Action „Ausgabe übernehmen“ führt ihn nach main.`);
    return;
  }
  console.error("Veröffentlichen fehlgeschlagen: weder main noch der Ausweich-Branch ließen sich pushen.");
  process.exit(3);
}

async function bauen() {
  const quellen = await readJson("quellen.json");
  const ausgaben = (await ausgabenLesen()).sort((a, b) => b.datum.localeCompare(a.datum));
  // Hörfassungen je Ressort stehen auf der Seite in einem eigenen Objekt neben den Meldungslisten,
  // weil ressorts.<id> dort die Liste der Meldungen ist: hoerfassungen.<id> = ressorts.<id>.hoerfassung der Ausgabe.
  const text = t => typeof t === "string" && t.trim() ? t.trim() : "";
  const schlank = a => {
    const hoerfassungen = Object.fromEntries(Object.entries(a.ressorts).map(([id, r]) => [id, text(r.hoerfassung)]).filter(([, t]) => t));
    return {
      datum: a.datum, erstellt: a.aktualisiert || a.erstellt, ...(a.nachtraeglich ? { nachtraeglich: true } : {}),
      ...(text(a.hoerfassung) ? { hoerfassung: text(a.hoerfassung) } : {}),   // früheres Feld (alte Ausgaben)
      ressorts: Object.fromEntries(Object.entries(a.ressorts).map(([id, r]) => [id, r.meldungen.map(({ originaltitel, ...m }) => m)])),
      ...(Object.keys(hoerfassungen).length ? { hoerfassungen } : {}),
      ...(heuteListe(a).length ? { termine: heuteListe(a) } : {}),   // „Was geht?“
    };
  };
  // Gremien-Notizen (von der Redaktion geschrieben) für die Webseite: vergangene Sitzungen der letzten 21 Tage mit
  // mindestens einem Ressort-Bezug, dazu alle kommenden Sitzungen (Vorschau, auch ohne Bezug).
  const notizen = await readJson("daten/gremien-notizen.json", { notizen: {} });
  const heute = berlinDay(), notizGrenze = dayOffset(heute, -NOTIZ_TAGE);
  const seitenNotizen = {};
  for (const [id, n] of Object.entries(notizen.notizen || {})) {
    if (!n || typeof n.ressorts !== "object" || !n.ressorts || !/^\d{4}-\d{2}-\d{2}$/.test(n.datum || "") || n.datum < notizGrenze) continue;
    const ressorts = Object.fromEntries(Object.entries(n.ressorts).filter(([r, t]) => RESSORTS[r] && typeof t === "string" && t.trim()));
    if (n.datum < heute && !Object.keys(ressorts).length) continue;
    const ergebnis = n.ergebnis && typeof n.ergebnis === "object" ? Object.fromEntries(Object.entries(n.ergebnis).filter(([r, l]) => ressorts[r] && Array.isArray(l))) : {};
    seitenNotizen[id] = { gremium: n.gremium, datum: n.datum, url: n.url, ...(n.vorschau ? { vorschau: true } : {}), ressorts, ...(Object.keys(ergebnis).length ? { ergebnis } : {}) };
  }
  await writeJson("docs/daten/gremien-notizen.json", { notizen: seitenNotizen }, false);
  await writeJson("docs/daten/ausgaben.json", {
    stand: new Date().toISOString(),
    erste: (ausgaben.filter(a => !a.nachtraeglich).pop() || ausgaben[ausgaben.length - 1] || { datum: DATUM }).datum,
    ressorts: Object.fromEntries(Object.entries(RESSORTS).map(([id, r]) => [id, r.name])),
    quellen: Object.fromEntries(quellen.map(q => [q.id, { name: q.name, kurz: q.kurz, ebene: q.ebene, aktiv: q.aktiv !== false }])),
    ausgaben: ausgaben.slice(0, SEITE_TAGE).map(schlank),
  }, false);
  // Datum der jüngsten Ausgabe für alle Seiten: Bleibt sie drei Werktage aus, pausiert die Seite von selbst (docs/blatt/lage.js)
  if (ausgaben[0]) await writeJson("docs/daten/letzte.json", { ausgabe: ausgaben[0].datum }, false);
  // Sprüche des Werbefliegers je Tag – das Intro lädt die Datei wie die Wetterlage
  const fliegerAb = dayOffset(berlinDay(), -FLIEGER_TAGE);
  const sprueche = Object.fromEntries(ausgaben.filter(a => a.datum >= fliegerAb && fliegerText(a)).map(a => [a.datum, fliegerText(a)]).reverse());
  await writeFile(path.join(ROOT, "docs/daten/flieger.js"), `/* Werbeflieger im Intro: Spruch je Tag – erzeugt von werkzeuge/redaktion.mjs */\nwindow.BONIBLATT_FLIEGER=${JSON.stringify(sprueche)};\n`, "utf8");
  const grenze = dayOffset(berlinDay(), -ARCHIV_TAGE);
  const archiv = [];
  for (const a of ausgaben.filter(x => x.datum >= grenze)) {
    for (const [ressort, r] of Object.entries(a.ressorts)) {
      for (const m of r.meldungen) archiv.push([a.datum, ressort, m.stufe[0], m.thema, m.titel, m.kurz || "", m.quelle, m.url, m.rubrik || "", m.datum || "", m.icon || ""]);
    }
  }
  await writeJson("docs/daten/archiv.json", {
    felder: ["ausgabe", "ressort", "stufe", "thema", "titel", "kurz", "quelle", "url", "rubrik", "datum", "icon"],
    ausgaben: ausgaben.filter(x => x.datum >= grenze).map(a => ({ datum: a.datum, erstellt: a.aktualisiert || a.erstellt, ...(a.nachtraeglich ? { nachtraeglich: true } : {}) })),
    eintraege: archiv,
  }, false);
}

export { RESSORTS, ICONS, STUFEN, HEUTE_ARTEN, TIPP_ARTEN, ERGEBNISSE, MIN_BEITRAEGE, HOER_MIN, HOER_MAX, NOTIZ_MAX, ausgabenLesen, poolLesen, istHg, hgId };

// Befehle nur, wenn diese Datei selbst aufgerufen wird – nicht beim Import (werkzeuge/schatten.mjs)
if (/redaktion\.mjs$/i.test(process.argv[1] || "")) {
  const befehle = { vorbereiten, abschliessen, veroeffentlichen, bauen };
  if (!befehle[befehl]) {
    console.error("Aufruf: node werkzeuge/redaktion.mjs vorbereiten|abschliessen|veroeffentlichen|bauen [--datum=YYYY-MM-DD]");
    process.exit(1);
  }
  befehle[befehl]().catch(error => { console.error(error); process.exit(1); });
}
