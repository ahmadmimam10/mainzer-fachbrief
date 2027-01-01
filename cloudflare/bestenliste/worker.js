// Kleiner Dienst des Boniblatts – ein Cloudflare Worker mit einem KV-Speicher (Bindung LISTE) und einer D1-Datenbank (Bindung DB).
//
// Bestenliste für den Altpapier-Wurf (docs/blatt/spiel.js)
//   GET  /  → { liste: [{ n: Name, p: Punkte }, …] }   die besten 20
//   POST /  → { name, punkte, dauer }                  trägt ein (je Name zählt der beste Wert)
//   Gespeichert werden nur Name, Punktzahl und Tag des Eintrags. Für die Bremse gegen Dauerfeuer liegt ein
//   gekürzter Fingerabdruck der Adresse für 60 Sekunden im Speicher – sonst nichts.
//
// Anonyme Zählung (docs/blatt/zaehlung.js)
//   POST /z → { a: "aufruf" | "klick" | "aktion", z: Ziel, t: Titel, g: "handy" | "pc" }
//   Es wird nur hochgezählt: Tag, Art, Ziel, Anzahl – seit Dezember 2026 zusätzlich je Stunde. Keine Adresse, keine Kennung, kein Cookie –
//   aus den Zahlen lässt sich kein einzelner Besuch und keine Person ablesen.
//
// Lage der Seite und Rückmeldungen (docs/blatt/lage.js, docs/blatt/bb.js)
//   GET  /lage → { pause, text, versteckt: [Folgen-Kennungen], rueck: true, podcastPause: [ausgesetzte Montage ab heute] }   fragt jede Seite beim Laden ab
//   POST /r    → { text, seite }   Rückmeldung an die Redaktion; gespeichert werden nur Text, Seite und Zeitpunkt (höchstens 200)
//
// Verwaltung (docs/verwaltung.html) – nur mit dem Passwort aus dem Secret ADMIN_PASSWORT (Kopfzeile „Authorization: Bearer …“)
//   GET /admin/lage → { lage: { pause, text, versteckt: [Folgen-Kennungen] }, liste: [ganze Bestenliste], rueck: [Rückmeldungen] }
//     POST /admin/lage { pause?, text?, versteckt? } – Seite pausieren, Hinweistext, Podcast-Folgen ausblenden
//     POST /admin/liste { name } – einen Eintrag aus der Bestenliste löschen · POST /admin/rueck { id } oder { alle: true } – Rückmeldungen löschen
//   GET /admin/statistik?von=JJJJ-MM-TT&bis=JJJJ-MM-TT[&ab=1…23] → (ab: erster Tag erst ab dieser Stunde) Aufrufe und Klicks je Tag, Seiten, Geräte, Aktionen, meistgeklickte Links;
//     bei einem einzelnen Tag (von = bis) dazu „stunden“: Aufrufe und Klicks je Stunde, sofern es für den Tag schon Stundenzähler gibt
//   GET /admin/merk → { aus: [Kennungen] } · POST /admin/merk { id, aus: true|false } – welche Notizen des Qualitätsmanagers ausgeblendet sind
//   GET /admin/wahl → { tage: { JJJJ-MM-TT: {…} } } · POST /admin/wahl { tag, stimmen: [...] } – Häkchen im Vergleich Claude ↔ DeepSeek
//   GET /admin/daumen → { monate: { JJJJ-MM: [{ id, ressort, hoch, runter }] } } – Leserstimmen „relevant ja/nein“
//   GET /admin/antwort → { antworten: { id: {…} } } · POST /admin/antwort { id, entscheidung: "ja" | "nein" | "hinweis", kommentar }
//     – deine Antwort auf einen Vorschlag des Qualitätsmanagers (daten/leser-vorschlag.json); er liest sie im nächsten Monatslauf
//   GET /admin/podcast → { themen: [{ id, thema, anweisungen, gast?, eigenerGast?, gastStimme?, minuten?, erstellt, geaendert }], aussetzen: [Montage], grenzen: { thema, anweisungen, eigenerGast }, dienst: 3 }
//     POST /admin/podcast { themen: [{ id?, thema, anweisungen, gast?, eigenerGast?, gastStimme?, minuten? }], aussetzen?: [Montage] }
//     – die ganze Themenliste für den Podcast speichern (Reihenfolge = Warteschlange; neue Themen ohne id;
//     gast = Schlüssel aus podcast/besetzung.json, leer = passend zum Thema; eigenerGast = Beschreibung einer selbst erdachten Figur, die
//     in dieser Folge statt der Mitmoderation spricht, gastStimme = Schlüssel aus „gaststimmen“ in podcast/besetzung.json, leer = passend;
//     minuten = gewünschte Länge, ungefähr, 8–45, leer = wie immer 20–25). aussetzen = Montage ohne Folge (fehlt das Feld, bleibt die Liste).
//     Die Wochenroutine nimmt das oberste Thema ohne Folge (folge.json → themaId) und liest es aus dem Repository; an einem ausgesetzten
//     Montag schreibt sie nichts, die Themen rücken eine Woche nach hinten.
//     (Die erste Fassung vom 24.11.2026 kannte ein Thema je Montag, „podcast:JJJJ-MM-TT“ – wird beim Lesen übernommen.)
//   Nach acht falschen Versuchen ist die Anmeldung für 15 Minuten gesperrt.
//
// Umweg für den Quellenabruf: GET /hol?u=<Adresse einer Quelle> – siehe UMWEG weiter unten.
// Ersatz-Zeitgeber für den Quellenabruf: läuft alle 30 Minuten von selbst, GET /zeitgeber zeigt seinen letzten Blick – siehe weiter unten.
//
// Leserstimmen (docs/blatt/daumen.js): POST /d → { id: Meldung, r: Fachbereich, w: 1 | -1 | 0, alt: 1 | -1 | 0 } – zählt je Monat, Meldung und
//   Fachbereich hoch bzw. um (alt → w). Gespeichert werden nur Monat, Meldung, Fachbereich und die beiden Zahlen – keine Adresse, keine Kennung.
//   In der Tabelle steht beides in der Spalte id („Meldung@Fachbereich“); Stimmen bis Anfang Januar 2027 haben nur die Meldung.
//
// Ausfuhr für GitHub (.github/workflows/stimmen.yml): GET /ausfuhr → { stand, wahl, daumen, antworten, podcast, podcastAussetzen } – nur lesen. Bewusst ohne
//   Schlüssel: Dieselben Daten liegen danach ohnehin im öffentlichen Repository (daten/abgleich-stimmen.json, daten/leser-daumen.json,
//   daten/qm-antworten.json, daten/podcast-themen.json); keine Adressen. Die Verwaltung sagt beim Kommentarfeld, dass Kommentare dort öffentlich lesbar sind.
// Umweg für den Quellenabruf (werkzeuge/sammeln.mjs): Manche Server – Bundesrat, Bildungsserver, Paritätischer – nehmen von den
// Rechnern, auf denen GitHub den Abruf startet, oft keine Verbindung an (Zeitüberschreitung beim Verbindungsaufbau). Dann holt der
// Abruf die Seite über diesen Dienst:  GET /hol?u=<Adresse>  → Inhalt, Status und Inhaltstyp der Seite, unverändert.
// Nur lesend, nur für die Server der Quellen aus quellen.json (Liste unten; neue Quelle → hier nachtragen und „npx wrangler deploy“),
// höchstens 8 MB, mit Bremse je Absender. Nichts wird gespeichert.
const UMWEG = ["aerztezeitung.de","afet-ev.de","agj.de","aidshilfe.de","akjstat.tu-dortmund.de","allgemeine-zeitung.de","api.landtag-rlp.de","bag-jugendschutz.de","bag-landesjugendaemter.de","bagsozialestadtentwicklung.de","bagw.de","beauftragte-missbrauch.de","bertelsmann-stiftung.de","bi.mainz.de","bildungsserver.de","bm.rlp.de","bmbfsfj.bund.de","bmwsb.bund.de","bundesdrogenbeauftragter.de","bundesgesundheitsministerium.de","bundesrat.de","bundestag.de","caritas.de","dbdd.de","dbjr.de","der-paritaetische.de","destatis.de","deutscher-verein.de","deutschlandfunk.de","dg-sas.de","dgsuchtmedizin.de","dhs.de","diakonie.de","difu.de","digitalejugendhilfe.de","dijuf.de","dji.de","dkhw.de","dstgb.de","fdr-online.info","fruehehilfen.de","gstbrp.de","ift.de","igfh.de","ikj-online.de","internet.mainz.de","isa-muenster.de","ism-mz.de","jugendgerecht.de","jugendhilfeportal.de","kinderschutz-zentren.org","kinderschutzbund.de","kita.rlp.de","kommunales-bildungsmonitoring.de","kommune360.de","konturen.de","landkreistag.rlp.de","liga-kind.de","liga-rlp.de","lsjv.rlp.de","mainz.de","masffj.rlp.de","mastodon.social","merkurist.de","mjv.rlp.de","mkbwk.rlp.de","mwwg.rlp.de","presseportal.de","rechnungshof.rlp.de","recht.bund.de","sensor-magazin.de","servicestelle-netzwerk-familie.de","sozial.de","spiegel.de","staedtebaufoerderung.info","staedtetag-rlp.de","staedtetag.de","startchancen-programm.com","statistik.rlp.de","swr.de","tagesschau.de","volksfreund.de","wochenblatt-reporter.de","wohnbau-mainz.de"];
const umwegErlaubt = host => { const h = host.toLowerCase().replace(/^www\./, ""); return UMWEG.some(x => h === x || h.endsWith("." + x)); };
const umwegZahl = new Map();
async function umweg(anfrage, url) {
  const klar = (text, status) => new Response(text, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Umweg": "abgelehnt" } });
  if (anfrage.method !== "GET") return klar("Nur GET.", 405);
  let ziel; try { ziel = new URL(url.searchParams.get("u") || ""); } catch { return klar("Adresse fehlt.", 400); }
  if (ziel.protocol !== "https:" || ziel.username || ziel.port || !umwegErlaubt(ziel.hostname)) return klar("Diese Adresse gehört nicht zu den Quellen.", 403);
  // Bremse: höchstens 240 Abrufe je Absender in 10 Minuten (ein voller Abruf braucht den Umweg nur für eine Handvoll Adressen)
  const ip = anfrage.headers.get("CF-Connecting-IP") || "?", jetzt = Date.now(), e = umwegZahl.get(ip);
  if (!e || jetzt - e.seit > 600_000) umwegZahl.set(ip, { seit: jetzt, n: 1 }); else if (++e.n > 240) return klar("Zu viele Abrufe.", 429);
  if (umwegZahl.size > 2000) umwegZahl.clear();
  try {
    const r = await fetch(ziel.href, { redirect: "follow", signal: AbortSignal.timeout(25_000),
      headers: { "User-Agent": anfrage.headers.get("X-Umweg-UA") || "Mozilla/5.0 (compatible; MainzerBoniblatt/1.0; +https://github.com/ahmadmimam10/mainzer-fachbrief)", Accept: anfrage.headers.get("Accept") || "*/*", "Accept-Language": "de-DE,de;q=0.9,en;q=0.4" } });
    let ende; try { ende = new URL(r.url || ziel.href); } catch { ende = ziel; }
    if (!umwegErlaubt(ende.hostname)) return klar("Weiterleitung auf eine fremde Adresse.", 502);
    const inhalt = await r.arrayBuffer();
    if (inhalt.byteLength > 8_000_000) return klar("Seite zu groß.", 502);
    return new Response(inhalt, { status: r.status, headers: { "Content-Type": r.headers.get("Content-Type") || "application/octet-stream", "Cache-Control": "no-store", "X-Umweg": "ja", "X-Umweg-Url": ende.href, "X-Robots-Tag": "noindex" } });
  } catch (f) { return klar("Abruf gescheitert: " + String((f && f.name) || f).slice(0, 80), 504); }
}

// Ersatz-Zeitgeber für den Quellenabruf (.github/workflows/sammeln.yml): GitHub startet geplante Läufe oft Stunden zu spät oder gar
// nicht. Dieser Dienst schaut deshalb alle 30 Minuten nach (Cron Trigger in wrangler.toml) und startet den Ablauf selbst, sobald er
// überfällig ist:
//   voller Abruf   – der letzte wurde vor mehr als 3,5 Stunden gestartet (GitHubs Plan: alle 3 Stunden, rund um die Uhr)
//   Zwischenabruf  – zwischen 5 und 23 Uhr (UTC, wie GitHubs Plan) seit 90 Minuten gar kein Abruf; abschaltbar: ZWISCHENABRUF = "aus"
// Kommt GitHubs eigener Zeitplan, bleibt der Zeitgeber still – es läuft nichts doppelt. Gestartet wird über die GitHub-Schnittstelle
// („workflow_dispatch“ mit lauf = voll | zwischen, von = zeitgeber). Dafür braucht der Dienst das Secret GITHUB_ANSTOSS_TOKEN: ein fein
// eingeschränktes Token nur für dieses Repository, nur mit „Actions: Lesen und Schreiben“. Fehlt es, tut der Zeitgeber nichts.
//   GET /zeitgeber → { eingerichtet, zwischen, geprueft, ergebnis: "ruhig" | "angestossen" | "fehler", lauf, text, letzterVoll, letzterAbruf,
//                      anstoesse: [{ zeit, lauf }] }   – der letzte Blick des Zeitgebers, für „Lebenszeichen“ in der Verwaltung; ohne Geheimnisse
const GH_ABLAUF = "https://api.github.com/repos/ahmadmimam10/mainzer-fachbrief/actions/workflows/sammeln.yml";
const VOLL_NACH_MIN = 210, ZWISCHEN_NACH_MIN = 90, ZWISCHEN_STUNDEN = [5, 22];   // Stunden in UTC, beide eingeschlossen
const SPERRE_MIN = { voll: 120, zwischen: 50 };   // so lange nach einem eigenen Anstoß nicht noch einmal – auch wenn GitHubs Liste hinterherhinkt
const zeitgeberLesen = async env => { try { const z = JSON.parse((await env.LISTE.get("zeitgeber")) || "null"); if (z && typeof z === "object") return z; } catch { /* leer */ } return {}; };
async function zeitgeber(env, jetzt = Date.now()) {
  const token = env.GITHUB_ANSTOSS_TOKEN;
  if (!token) return { ergebnis: "kein-schluessel" };
  const kopf = { Authorization: "Bearer " + token, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "boniblatt-zeitgeber", "Content-Type": "application/json" };
  const alt = await zeitgeberLesen(env), min = ms => (jetzt - ms) / 60000, iso = ms => ms ? new Date(ms).toISOString() : "";
  const stand = { geprueft: iso(jetzt), ergebnis: "ruhig", lauf: "", text: "", letzterVoll: alt.letzterVoll || "", letzterAbruf: alt.letzterAbruf || "", anstoesse: Array.isArray(alt.anstoesse) ? alt.anstoesse : [] };
  const fertig = async (ergebnis, text, lauf = "") => { Object.assign(stand, { ergebnis, text, lauf }); try { await env.LISTE.put("zeitgeber", JSON.stringify(stand)); } catch { /* nur ein Merkzettel */ } return stand; };
  try {
    const r = await fetch(GH_ABLAUF + "/runs?per_page=12", { headers: kopf, signal: AbortSignal.timeout(15_000) });
    if (!r.ok) return fertig("fehler", r.status === 401 ? "GitHub lehnt den Schlüssel ab – abgelaufen oder widerrufen." : r.status === 403 || r.status === 404 ? `Der Schlüssel darf die Abläufe nicht lesen (Antwort ${r.status}).` : `GitHub antwortet mit ${r.status}.`);
    // Jeder Lauf zählt, auch ein gescheiterter – sonst würde der Zeitgeber einen kaputten Ablauf alle 30 Minuten neu starten.
    const laeufe = ((await r.json()).workflow_runs || []).map(l => ({ zeit: Date.parse(l.created_at) || 0, zwischen: /^Zwischenabruf/.test(l.display_title || "") })).filter(l => l.zeit);
    const voll = Math.max(0, ...laeufe.filter(l => !l.zwischen).map(l => l.zeit)), irgendeiner = Math.max(0, ...laeufe.map(l => l.zeit));
    stand.letzterVoll = iso(voll); stand.letzterAbruf = iso(irgendeiner);
    const eigener = art => Math.max(0, ...stand.anstoesse.filter(a => a.lauf === art).map(a => Date.parse(a.zeit) || 0));
    const stunde = new Date(jetzt).getUTCHours();
    const lauf = min(voll) > VOLL_NACH_MIN && min(eigener("voll")) > SPERRE_MIN.voll ? "voll"
      : env.ZWISCHENABRUF !== "aus" && stunde >= ZWISCHEN_STUNDEN[0] && stunde <= ZWISCHEN_STUNDEN[1] && min(irgendeiner) > ZWISCHEN_NACH_MIN && min(Math.max(eigener("voll"), eigener("zwischen"))) > SPERRE_MIN.zwischen ? "zwischen" : "";
    if (!lauf) return fertig("ruhig", "Kein Anstoß nötig.");
    const starten = eingaben => fetch(GH_ABLAUF + "/dispatches", { method: "POST", headers: kopf, body: JSON.stringify({ ref: "main", ...(eingaben ? { inputs: eingaben } : {}) }), signal: AbortSignal.timeout(15_000) });
    let s = await starten({ lauf, von: "zeitgeber" });
    // 422 = der Ablauf auf main kennt die Eingaben noch nicht (alter Stand): Den vollen Abruf gibt es auch ohne sie.
    if (s.status === 422 && lauf === "voll") s = await starten(null);
    if (!s.ok) return fertig("fehler", s.status === 403 || s.status === 404 ? `Der Schlüssel darf den Abruf nicht starten (Antwort ${s.status}) – ihm fehlt „Actions: Lesen und Schreiben“.` : `GitHub hat den Start abgelehnt (Antwort ${s.status}).`, lauf);
    stand.anstoesse = [{ zeit: iso(jetzt), lauf }, ...stand.anstoesse].slice(0, 30);
    return fertig("angestossen", lauf === "voll" ? "Voller Abruf gestartet – GitHubs Zeitplan war überfällig." : "Zwischenabruf gestartet – GitHubs Zeitplan war überfällig.", lauf);
  } catch (f) { return fertig("fehler", "GitHub war nicht erreichbar (" + String((f && f.name) || f).slice(0, 60) + ")."); }
}

const ERLAUBT = ["https://boniblatt-mainz.de", "https://www.boniblatt-mainz.de", "http://localhost:8766", "http://127.0.0.1:8766", "http://localhost:8765"];
const SCHLUESSEL = "bestenliste", BEHALTEN = 50, ZEIGEN = 20, MAX_PUNKTE = 400;
const NAME = /^[\p{L}\p{N}][\p{L}\p{N} ._-]{1,11}$/u;
// Teilwort-Sperre nur für Eindeutiges (sonst träfe es Namen wie „Nazim“ oder „Lars Ch.“); der Rest nur als ganzer Name.
const SPERRE = /(hitler|siegheil|fick|fotze|hure|nutte|wichs|schlampe|penis|porn|nigg|kanak|schwuchtel|spast|missgeburt|fuck|bitch|cunt)|^(nazis?|arsch|sex|heil)$/i;
const SEITEN = ["start", "werkstatt", "kalender", "podcast"], AKTION = /^[a-z][a-z0-9:-]{1,39}$/, TAG = /^\d{4}-\d{2}-\d{2}$/;
const FEHL_MAX = 8, FEHL_GESAMT = 200, FEHL_SPERRE = 900;
// Lage der Seite (KV „lage“): Pause-Schalter mit Text und die ausgeblendeten Podcast-Folgen – die Seiten fragen das bei jedem Aufruf ab.
// Rückmeldungen der Leserinnen und Leser (KV „rueck“): nur Text, Seite und Zeitpunkt, höchstens RUECK_MAX, zu sehen nur in der Verwaltung.
const FOLGE_ID = /^[a-z0-9][a-z0-9-]{3,60}$/, RUECK_MAX = 200, RUECK_SEITEN = ["start", "werkstatt", "kalender", "podcast"];
const LAGE_LEER = { pause: false, text: "", versteckt: [], geaendert: "" };
const RESSORTS = ["jugendhilfeplanung", "fruehe-hilfen", "quartiersmanagement", "drogenhilfe"], KENNUNG = /^[A-Za-z0-9_-]{1,40}$/, MELDUNG = /^[0-9a-f]{10}$/;

const antwort = (daten, status, kopf) => new Response(JSON.stringify(daten), { status, headers: kopf });
const lesen = async env => { try { const l = JSON.parse((await env.LISTE.get(SCHLUESSEL)) || "[]"); return Array.isArray(l) ? l : []; } catch { return []; } };
const oeffentlich = l => l.slice(0, ZEIGEN).map(e => ({ n: e.n, p: e.p }));
const lageLesen = async env => { try { const l = JSON.parse((await env.LISTE.get("lage")) || "null"); if (l && typeof l === "object") return { ...LAGE_LEER, ...l, versteckt: Array.isArray(l.versteckt) ? l.versteckt : [] }; } catch { /* leer */ } return { ...LAGE_LEER }; };
const rueckLesen = async env => { try { const l = JSON.parse((await env.LISTE.get("rueck")) || "[]"); return Array.isArray(l) ? l : []; } catch { return []; } };
const hex = async (s, n) => [...(await hash(s))].slice(0, n).map(b => b.toString(16).padStart(2, "0")).join("");
const heute = () => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());
const hash = async s => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
const gleich = async (a, b) => { const x = await hash(a), y = await hash(b); let d = 0; for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i]; return d === 0; };

// Bremse der Zählung: nur im Arbeitsspeicher dieser Instanz, wird nie gespeichert
const takt = new Map();
function zuViel(ip) {
  const jetzt = Date.now(), e = takt.get(ip);
  if (takt.size > 5000) takt.clear();
  if (!e || jetzt - e.t > 60000) { takt.set(ip, { t: jetzt, n: 1 }); return false; }
  return ++e.n > 40;
}

// Stundengenaue Zählung (seit Dezember 2026): dieselben Zähler noch einmal je Stunde, damit sich in der Verwaltung „ab einer Uhrzeit“
// auswählen lässt. Weiterhin nur Tag, Stunde, Art, Ziel, Anzahl – keine Adresse, keine Kennung. Die Tabelle legt der Dienst selbst an.
const stunde = () => Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Berlin", hour: "2-digit", hourCycle: "h23" }).format(new Date())) % 24;
let stdBereit = false;
async function stdTabelle(env) {
  if (stdBereit) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS zaehlung_std (tag TEXT NOT NULL, std INTEGER NOT NULL, art TEXT NOT NULL, ziel TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (tag, std, art, ziel))").run();
  stdBereit = true;
}

async function zaehlen(anfrage, env, herkunft, text) {
  let d; try { d = JSON.parse(text); } catch { return; }
  if (!d || typeof d !== "object" || zuViel(anfrage.headers.get("CF-Connecting-IP") || "?")) return;
  // Aufrufe von der lokalen Vorschau landen unter dem Tag „test“ und tauchen in keiner Auswertung auf
  const tag = herkunft.startsWith("http://") ? "test" : heute();
  const plus = (art, ziel) => env.DB.prepare("INSERT INTO zaehlung (tag, art, ziel, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT(tag, art, ziel) DO UPDATE SET n = n + 1").bind(tag, art, ziel);
  const sql = [], std = [], h = stunde();
  const plusStd = (art, ziel) => std.push(env.DB.prepare("INSERT INTO zaehlung_std (tag, std, art, ziel, n) VALUES (?1, ?2, ?3, ?4, 1) ON CONFLICT(tag, std, art, ziel) DO UPDATE SET n = n + 1").bind(tag, h, art, ziel));
  if (d.a === "aufruf" && SEITEN.includes(d.z)) {
    sql.push(plus("aufruf", d.z)); plusStd("aufruf", d.z);
    if (d.g === "handy" || d.g === "pc") { sql.push(plus("geraet", d.g)); plusStd("geraet", d.g); }
  } else if (d.a === "klick" && typeof d.z === "string") {
    let u; try { u = new URL(d.z); } catch { return; }
    if (!/^https?:$/.test(u.protocol) || d.z.length > 400) return;
    u.hash = "";
    const ziel = u.href, titel = String(d.t ?? "").replace(/\s+/g, " ").trim().slice(0, 160);
    sql.push(plus("klick", ziel)); plusStd("klick", ziel);
    if (titel) sql.push(env.DB.prepare("INSERT OR IGNORE INTO titel (ziel, titel) VALUES (?1, ?2)").bind(ziel, titel));
  } else if (d.a === "aktion" && typeof d.z === "string" && AKTION.test(d.z)) {
    sql.push(plus("aktion", d.z)); plusStd("aktion", d.z);
  }
  if (sql.length) await env.DB.batch(sql);
  // Die Stundenzähler dürfen die Tageszählung nie gefährden: eigener Schritt, Fehler bleiben folgenlos
  if (std.length && tag !== "test") try { await stdTabelle(env); await env.DB.batch(std); } catch { /* beim nächsten Aufruf wieder */ }
}

async function daumen(anfrage, env, herkunft, text) {
  let d; try { d = JSON.parse(text); } catch { return; }
  if (!d || typeof d !== "object" || !MELDUNG.test(String(d.id)) || zuViel(anfrage.headers.get("CF-Connecting-IP") || "?")) return;
  const w = Number(d.w), alt = Number(d.alt);
  if (![1, -1, 0].includes(w) || ![1, -1, 0].includes(alt) || w === alt) return;
  const id = RESSORTS.includes(d.r) ? `${d.id}@${d.r}` : d.id;
  const monat = herkunft.startsWith("http://") ? "test" : heute().slice(0, 7), sql = [];
  if (alt) sql.push(env.DB.prepare(`UPDATE daumen SET ${alt > 0 ? "hoch = MAX(0, hoch - 1)" : "runter = MAX(0, runter - 1)"} WHERE monat = ?1 AND id = ?2`).bind(monat, id));
  if (w) sql.push(env.DB.prepare(`INSERT INTO daumen (monat, id, hoch, runter) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(monat, id) DO UPDATE SET ${w > 0 ? "hoch = hoch + 1" : "runter = runter + 1"}`).bind(monat, id, w > 0 ? 1 : 0, w < 0 ? 1 : 0));
  if (sql.length) await env.DB.batch(sql);
}

// Häkchen aus dem Vergleich (KV „wahl:JJJJ-MM-TT“) und Leserstimmen (D1) lesen
async function wahlLesen(env) {
  const tage = {}; let cursor;
  do { const l = await env.LISTE.list({ prefix: "wahl:", cursor }); cursor = l.list_complete ? null : l.cursor;
    for (const k of l.keys) { try { tage[k.name.slice(5)] = JSON.parse(await env.LISTE.get(k.name)); } catch { /* übergehen */ } } } while (cursor);
  return tage;
}
async function antwortenLesen(env) {
  const aus = {}; let cursor;
  do { const l = await env.LISTE.list({ prefix: "antwort:", cursor }); cursor = l.list_complete ? null : l.cursor;
    for (const k of l.keys) { try { aus[k.name.slice(8)] = JSON.parse(await env.LISTE.get(k.name)); } catch { /* übergehen */ } } } while (cursor);
  return aus;
}
// Podcast-Themenliste (KV „podcast:liste“): Reihenfolge = Warteschlange, das oberste Thema ohne Folge ist als Nächstes dran.
// Ausgesetzte Folgen (KV „podcast:aussetzen“): Montage, an denen keine Folge erscheint – die Themen rücken dann eine Woche nach hinten.
const THEMEN_MAX = 40, THEMA_ID = /^t[a-z0-9]{6,24}$/, GAST_STIMME = /^[a-z][a-z-]{2,24}$/, MINUTEN = [8, 45], AUSSETZEN_MAX = 26;
// Höchstlängen je Thema in Zeichen – die Verwaltung liest sie aus jeder Antwort („grenzen“) und begrenzt ihre Felder genauso (Anweisungen bis 19.12.2026: 3.000)
const GRENZEN = { thema: 300, anweisungen: 6000, eigenerGast: 1500 };
const istMontag = t => TAG.test(t) && new Date(t + "T12:00:00Z").getUTCDay() === 1;
async function aussetzenLesen(env) {
  try { const l = JSON.parse((await env.LISTE.get("podcast:aussetzen")) || "[]"); if (Array.isArray(l)) return l.map(String).filter(istMontag).sort(); } catch { /* leer */ }
  return [];
}
async function podcastLesen(env) {
  try { const l = JSON.parse((await env.LISTE.get("podcast:liste")) || "null"); if (Array.isArray(l)) return l; } catch { /* neu aufbauen */ }
  // Übergang: Themen aus der ersten Fassung (ein Thema je Montag, Schlüssel „podcast:JJJJ-MM-TT“) einmalig übernehmen
  const alt = []; let cursor;
  do { const l = await env.LISTE.list({ prefix: "podcast:", cursor }); cursor = l.list_complete ? null : l.cursor;
    for (const k of l.keys) {
      const tag = k.name.slice(8); if (!TAG.test(tag)) continue;
      try { const e = JSON.parse(await env.LISTE.get(k.name)); if (e && e.thema) alt.push({ id: "t" + tag.replace(/-/g, ""), thema: String(e.thema), anweisungen: String(e.hinweise || ""), erstellt: e.eingereicht || "", geaendert: e.geaendert || "" }); } catch { /* übergehen */ }
    } } while (cursor);
  return alt.sort((a, b) => a.id.localeCompare(b.id));
}
async function daumenLesen(env, ab) {
  const r = await env.DB.prepare("SELECT monat, id, hoch, runter FROM daumen WHERE monat != 'test' AND monat >= ?1 ORDER BY monat, id").bind(ab).all();
  return (r.results || []).map(z => { const [id, ressort] = String(z.id).split("@"); return { monat: z.monat, id, ...(ressort ? { ressort } : {}), hoch: z.hoch, runter: z.runter }; });
}
function wahlPruefen(d) {
  if (!d || typeof d !== "object" || !TAG.test(String(d.tag)) || !Array.isArray(d.stimmen) || d.stimmen.length > 300) return null;
  const text = (x, n) => String(x ?? "").replace(/\s+/g, " ").trim().slice(0, n), stimmen = [];
  for (const s of d.stimmen) {
    if (!s || !["artikel", "gremien"].includes(s.art) || !["claude", "deepseek"].includes(s.von) || !RESSORTS.includes(s.ressort)) return null;
    const e = { art: s.art, ressort: s.ressort, von: s.von, rein: s.rein === true };
    if (s.art === "artikel") { if (!MELDUNG.test(String(s.id))) return null; Object.assign(e, { id: s.id, titel: text(s.titel, 300) }); }
    else { if (!KENNUNG.test(String(s.sitzung))) return null; Object.assign(e, { sitzung: String(s.sitzung), gremium: text(s.gremium, 120), text: text(s.text, 600) }); }
    stimmen.push(e);
  }
  return { tag: d.tag, gesendet: new Date().toISOString(), stimmen };
}

async function verwaltung(anfrage, env, url, kopf) {
  if (anfrage.method !== "GET" && !(anfrage.method === "POST" && ["/admin/merk", "/admin/wahl", "/admin/antwort", "/admin/podcast", "/admin/lage", "/admin/liste", "/admin/rueck"].includes(url.pathname))) return antwort({ fehler: "Nicht erlaubt." }, 405, kopf);
  if (!env.ADMIN_PASSWORT) return antwort({ fehler: "Es ist noch kein Passwort hinterlegt (Secret ADMIN_PASSWORT)." }, 503, kopf);
  // Bremse gegen Durchprobieren: je Adresse FEHL_MAX Versuche in 15 Minuten, dazu eine hohe Gesamtgrenze. So kann niemand mit ein
  // paar falschen Eingaben die Verwaltung für alle sperren. Lässt sich der Zähler nicht speichern, gilt der Versuch als gesperrt.
  const fehlSpur = "adminfehl:" + await hex((anfrage.headers.get("CF-Connecting-IP") || "?") + "|boniblatt", 8);
  const fehl = Number(await env.LISTE.get(fehlSpur)) || 0, gesamt = Number(await env.LISTE.get("adminfehl")) || 0;
  if (fehl >= FEHL_MAX || gesamt >= FEHL_GESAMT) return antwort({ fehler: "Zu viele falsche Versuche. In 15 Minuten geht es wieder." }, 429, kopf);
  let angabe = (anfrage.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
  try { angabe = decodeURIComponent(angabe); } catch { angabe = ""; }   // die Seite schickt es URL-kodiert, weil Kopfzeilen keine Umlaute vertragen
  if (!angabe || !(await gleich(angabe, env.ADMIN_PASSWORT))) {
    try { await env.LISTE.put(fehlSpur, String(fehl + 1), { expirationTtl: FEHL_SPERRE }); await env.LISTE.put("adminfehl", String(gesamt + 1), { expirationTtl: FEHL_SPERRE }); }
    catch { return antwort({ fehler: "Die Anmeldung ist gerade nicht möglich. Bitte später noch einmal." }, 429, kopf); }
    return antwort({ fehler: "Das Passwort stimmt nicht." }, 401, kopf);
  }
  if (url.pathname === "/admin/merk") {
    let aus = []; try { const l = JSON.parse((await env.LISTE.get("merk")) || "[]"); if (Array.isArray(l)) aus = l; } catch { /* leer */ }
    if (anfrage.method === "POST") {
      let d; try { d = await anfrage.json(); } catch { d = null; }
      if (!d || typeof d !== "object") return antwort({ fehler: "Die Angaben waren nicht lesbar." }, 400, kopf);
      const id = String(d.id ?? "");
      if (!/^[a-z0-9][a-z0-9-]{3,59}$/.test(id)) return antwort({ fehler: "Unbekannte Notiz." }, 400, kopf);
      aus = aus.filter(x => x !== id); if (d.aus) aus.push(id);
      aus = aus.slice(-200); await env.LISTE.put("merk", JSON.stringify(aus));
    }
    return antwort({ aus }, 200, kopf);
  }
  if (url.pathname === "/admin/wahl") {
    if (anfrage.method === "POST") {
      let d; try { d = await anfrage.json(); } catch { return antwort({ fehler: "Die Angaben waren nicht lesbar." }, 400, kopf); }
      const w = wahlPruefen(d); if (!w) return antwort({ fehler: "Die Auswahl war unvollständig oder ungültig." }, 400, kopf);
      await env.LISTE.put("wahl:" + w.tag, JSON.stringify(w));
      return antwort({ gespeichert: w.gesendet, tag: w.tag, anzahl: w.stimmen.length }, 200, kopf);
    }
    return antwort({ tage: await wahlLesen(env) }, 200, kopf);
  }
  if (url.pathname === "/admin/antwort") {
    if (anfrage.method === "POST") {
      let d; try { d = await anfrage.json(); } catch { return antwort({ fehler: "Die Angaben waren nicht lesbar." }, 400, kopf); }
      const id = String(d.id ?? ""), entscheidung = String(d.entscheidung ?? ""), kommentar = String(d.kommentar ?? "").replace(/\r/g, "").trim().slice(0, 3000);
      if (!/^[a-z0-9][a-z0-9-]{3,59}$/.test(id) || !["ja", "nein", "hinweis"].includes(entscheidung)) return antwort({ fehler: "Unbekannter Vorschlag oder ungültige Antwort." }, 400, kopf);
      if (entscheidung === "hinweis" && !kommentar) return antwort({ fehler: "Ein Hinweis braucht einen Text." }, 400, kopf);
      const a = { id, entscheidung, kommentar, am: new Date().toISOString() };
      await env.LISTE.put("antwort:" + id, JSON.stringify(a));
      return antwort({ gespeichert: a.am, antwort: a }, 200, kopf);
    }
    return antwort({ antworten: await antwortenLesen(env) }, 200, kopf);
  }
  if (url.pathname === "/admin/podcast") {
    if (anfrage.method === "POST") {
      let d; try { d = await anfrage.json(); } catch { return antwort({ fehler: "Die Angaben waren nicht lesbar." }, 400, kopf); }
      if (!d || !Array.isArray(d.themen) || d.themen.length > THEMEN_MAX) return antwort({ fehler: `Die Liste ist ungültig (höchstens ${THEMEN_MAX} Themen).` }, 400, kopf);
      // Ausgesetzte Folgen: nur Montage; was länger als drei Wochen zurückliegt, fällt heraus. Fehlt das Feld, bleibt die Liste, wie sie ist.
      let aussetzen = null;
      if ("aussetzen" in d) {
        if (!Array.isArray(d.aussetzen) || d.aussetzen.length > AUSSETZEN_MAX) return antwort({ fehler: "Die ausgesetzten Folgen sind ungültig." }, 400, kopf);
        const grenze = new Date(Date.now() - 21 * 864e5).toISOString().slice(0, 10);
        aussetzen = [...new Set(d.aussetzen.map(String))].sort();
        if (aussetzen.some(t => !istMontag(t))) return antwort({ fehler: "Aussetzen lässt sich nur eine Folge an einem Montag." }, 400, kopf);
        aussetzen = aussetzen.filter(t => t >= grenze);
      }
      const alt = new Map((await podcastLesen(env)).map(t => [t.id, t])), jetzt = new Date().toISOString(), neu = [], gesehen = new Set();
      for (const x of d.themen) {
        const thema = String((x && x.thema) ?? "").replace(/\s+/g, " ").trim().slice(0, GRENZEN.thema);
        const anweisungen = String((x && x.anweisungen) ?? "").replace(/\r/g, "").trim().slice(0, GRENZEN.anweisungen);
        const gast = String((x && x.gast) ?? "").trim().toUpperCase();
        const eigenerGast = String((x && x.eigenerGast) ?? "").replace(/\r/g, "").replace(/[ \t]+/g, " ").trim().slice(0, GRENZEN.eigenerGast);
        const gastStimme = eigenerGast ? String((x && x.gastStimme) ?? "").trim() : "";
        const roh = x && x.minuten != null && x.minuten !== "" ? Number(x.minuten) : 0, minuten = Math.round(roh);
        if (!thema) return antwort({ fehler: "Jedes Thema braucht einen Titel." }, 400, kopf);
        if (gast && !/^[A-Z]{2,12}$/.test(gast)) return antwort({ fehler: "Unbekannter Gast." }, 400, kopf);
        if (gast && eigenerGast) return antwort({ fehler: "Entweder jemand aus der Besetzung oder ein eigener Gast – nicht beides." }, 400, kopf);
        if (eigenerGast && eigenerGast.length < 10) return antwort({ fehler: "Beschreibe den eigenen Gast in ein, zwei Sätzen: wer er ist und wie er drauf ist." }, 400, kopf);
        if (gastStimme && !GAST_STIMME.test(gastStimme)) return antwort({ fehler: "Unbekannte Stimme für den Gast." }, 400, kopf);
        if (roh !== 0 && !(minuten >= MINUTEN[0] && minuten <= MINUTEN[1])) return antwort({ fehler: `Die Länge geht von ${MINUTEN[0]} bis ${MINUTEN[1]} Minuten (leer = wie immer 20–25).` }, 400, kopf);
        let id = String((x && x.id) ?? "");
        if (!THEMA_ID.test(id) || gesehen.has(id)) id = "t" + crypto.randomUUID().replace(/-/g, "").slice(0, 12);
        gesehen.add(id);
        const vorher = alt.get(id), geaendert = !vorher || vorher.thema !== thema || vorher.anweisungen !== anweisungen || (vorher.gast || "") !== gast
          || (vorher.eigenerGast || "") !== eigenerGast || (vorher.gastStimme || "") !== gastStimme || (vorher.minuten || 0) !== minuten;
        neu.push({ id, thema, anweisungen, ...(gast ? { gast } : {}), ...(eigenerGast ? { eigenerGast } : {}), ...(gastStimme ? { gastStimme } : {}), ...(minuten ? { minuten } : {}),
          erstellt: (vorher && vorher.erstellt) || jetzt, geaendert: geaendert ? jetzt : (vorher.geaendert || vorher.erstellt || jetzt) });
      }
      await env.LISTE.put("podcast:liste", JSON.stringify(neu));
      if (aussetzen) await env.LISTE.put("podcast:aussetzen", JSON.stringify(aussetzen));
      return antwort({ gespeichert: jetzt, themen: neu, aussetzen: aussetzen || await aussetzenLesen(env), grenzen: GRENZEN, dienst: 3 }, 200, kopf);
    }
    return antwort({ themen: await podcastLesen(env), aussetzen: await aussetzenLesen(env), grenzen: GRENZEN, dienst: 3 }, 200, kopf);
  }
  // Lage der Seite, Bestenliste und Rückmeldungen: ein Abruf für die Verwaltung; je ein Weg zum Ändern.
  if (url.pathname === "/admin/lage" || url.pathname === "/admin/liste" || url.pathname === "/admin/rueck") {
    let lage = await lageLesen(env), liste = await lesen(env), rueck = await rueckLesen(env);
    if (anfrage.method === "POST") {
      let d; try { d = await anfrage.json(); } catch { d = null; }
      if (!d || typeof d !== "object") return antwort({ fehler: "Die Angaben waren nicht lesbar." }, 400, kopf);
      if (url.pathname === "/admin/lage") {
        const versteckt = Array.isArray(d.versteckt) ? [...new Set(d.versteckt.map(String))] : lage.versteckt;
        if (versteckt.length > 300 || versteckt.some(x => !FOLGE_ID.test(x))) return antwort({ fehler: "Unbekannte Folge." }, 400, kopf);
        lage = { pause: "pause" in d ? d.pause === true : lage.pause, text: "text" in d ? String(d.text ?? "").replace(/\s+/g, " ").trim().slice(0, 240) : lage.text, versteckt, geaendert: new Date().toISOString() };
        await env.LISTE.put("lage", JSON.stringify(lage));
      } else if (url.pathname === "/admin/liste") {
        const klein = String(d.name ?? "").normalize("NFC").trim().toLowerCase();
        if (!klein || !liste.some(e => e.n.toLowerCase() === klein)) return antwort({ fehler: "Diesen Eintrag gibt es nicht." }, 404, kopf);
        liste = liste.filter(e => e.n.toLowerCase() !== klein); await env.LISTE.put(SCHLUESSEL, JSON.stringify(liste));
      } else {
        const id = String(d.id ?? "");
        if (d.alle === true) rueck = []; else if (rueck.some(r => r.id === id)) rueck = rueck.filter(r => r.id !== id); else return antwort({ fehler: "Diese Rückmeldung gibt es nicht." }, 404, kopf);
        await env.LISTE.put("rueck", JSON.stringify(rueck));
      }
    }
    return antwort({ lage, liste: liste.map(e => ({ n: e.n, p: e.p, z: e.z || "" })), rueck }, 200, kopf);
  }
  if (url.pathname === "/admin/daumen") {
    const ab = new Date(Date.now() - 62 * 864e5).toISOString().slice(0, 7), monate = {};
    for (const z of await daumenLesen(env, ab)) (monate[z.monat] ||= []).push({ id: z.id, ...(z.ressort ? { ressort: z.ressort } : {}), hoch: z.hoch, runter: z.runter });
    return antwort({ monate }, 200, kopf);
  }
  if (url.pathname !== "/admin/statistik") return antwort({ fehler: "Unbekannt." }, 404, kopf);

  const bis = TAG.test(url.searchParams.get("bis") || "") ? url.searchParams.get("bis") : heute();
  const von = TAG.test(url.searchParams.get("von") || "") ? url.searchParams.get("von") : new Date(Date.parse(bis) - 29 * 864e5).toISOString().slice(0, 10);
  // „ab“ (1–23): Der erste Tag zählt erst ab dieser Stunde – aus den Stundenzählern; alle späteren Tage ganz, aus den Tageszählern.
  // Gibt es für den ersten Tag noch keine Stundenzähler (vor ihrer Einführung), bleibt es beim ganzen Tag und „abOhne“ sagt das.
  let ab = Math.trunc(Number(url.searchParams.get("ab"))); if (!(ab >= 1 && ab <= 23)) ab = 0;
  let stundenSeit = null, abOhne = false;
  try { await stdTabelle(env); stundenSeit = (await env.DB.prepare("SELECT MIN(tag) AS tag FROM zaehlung_std").first())?.tag || null; } catch { /* Tabelle noch nicht da */ }
  if (ab && !(stundenSeit && von >= stundenSeit)) { abOhne = true; ab = 0; }
  const quelle = ab ? "(SELECT tag, art, ziel, n FROM zaehlung WHERE tag > ?1 AND tag <= ?2 UNION ALL SELECT tag, art, ziel, n FROM zaehlung_std WHERE tag = ?1 AND std >= ?3)" : "(SELECT tag, art, ziel, n FROM zaehlung WHERE tag BETWEEN ?1 AND ?2)";
  const mit = q => ab ? q.bind(von, bis, ab) : q.bind(von, bis);
  // Ein einzelner Tag (von = bis): dazu der Verlauf je Stunde – nur, wenn es für den Tag schon Stundenzähler gibt
  const einTag = von === bis && !!stundenSeit && von >= stundenSeit;
  const [tage, summen, top, erste, std] = await env.DB.batch([
    mit(env.DB.prepare(`SELECT tag, art, SUM(n) AS n FROM ${quelle} WHERE art IN ('aufruf', 'klick') GROUP BY tag, art ORDER BY tag`)),
    mit(env.DB.prepare(`SELECT art, ziel, SUM(n) AS n FROM ${quelle} WHERE art IN ('aufruf', 'geraet', 'aktion') GROUP BY art, ziel ORDER BY n DESC`)),
    mit(env.DB.prepare(`SELECT z.ziel, t.titel, SUM(z.n) AS n FROM ${quelle} z LEFT JOIN titel t ON t.ziel = z.ziel WHERE z.art = 'klick' GROUP BY z.ziel ORDER BY n DESC LIMIT 30`)),
    env.DB.prepare("SELECT MIN(tag) AS tag FROM zaehlung WHERE tag != 'test'"),
    ...(einTag ? [env.DB.prepare("SELECT std, art, SUM(n) AS n FROM zaehlung_std WHERE tag = ?1 AND std >= ?2 AND art IN ('aufruf', 'klick') GROUP BY std, art ORDER BY std").bind(von, ab)] : []),
  ]);
  const jeTag = {};
  for (const z of tage.results) (jeTag[z.tag] ||= { tag: z.tag, aufrufe: 0, klicks: 0 })[z.art === "aufruf" ? "aufrufe" : "klicks"] = z.n;
  const jeStd = {};
  if (std) for (const z of std.results) (jeStd[z.std] ||= { std: z.std, aufrufe: 0, klicks: 0 })[z.art === "aufruf" ? "aufrufe" : "klicks"] = z.n;
  const gruppe = art => Object.fromEntries(summen.results.filter(z => z.art === art).map(z => [z.ziel, z.n]));
  return antwort({ von, bis, ab, abOhne, stundenSeit, seit: erste.results[0]?.tag || null, tage: Object.values(jeTag), seiten: gruppe("aufruf"), geraete: gruppe("geraet"), aktionen: gruppe("aktion"),
    top: top.results.map(z => ({ ziel: z.ziel, titel: z.titel || "", n: z.n })), ...(einTag ? { stunden: Object.values(jeStd) } : {}) }, 200, kopf);
}

export default {
  async fetch(anfrage, env, ctx) {
    const herkunft = anfrage.headers.get("Origin") || "", url = new URL(anfrage.url);
    const kopf = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Vary": "Origin",
      "Access-Control-Allow-Origin": ERLAUBT.includes(herkunft) ? herkunft : ERLAUBT[0], "Access-Control-Allow-Methods": "GET, POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization", "Access-Control-Max-Age": "86400" };
    if (anfrage.method === "OPTIONS") return new Response(null, { status: 204, headers: kopf });

    if (url.pathname === "/hol") return umweg(anfrage, url);
    if (url.pathname === "/zeitgeber") {
      if (anfrage.method !== "GET") return antwort({ fehler: "Nicht erlaubt." }, 405, kopf);
      if (zuViel(anfrage.headers.get("CF-Connecting-IP") || "?")) return antwort({ fehler: "Zu viele Abrufe." }, 429, kopf);
      return antwort({ eingerichtet: !!env.GITHUB_ANSTOSS_TOKEN, zwischen: env.ZWISCHENABRUF !== "aus", ...(await zeitgeberLesen(env)) }, 200, kopf);
    }
    if (url.pathname === "/z") {
      if (anfrage.method === "POST" && ERLAUBT.includes(herkunft)) {
        const text = (await anfrage.text()).slice(0, 2000);   // erst lesen, dann antworten – gezählt wird danach im Hintergrund
        ctx.waitUntil(zaehlen(anfrage, env, herkunft, text).catch(() => {}));
      }
      return new Response(null, { status: 204, headers: kopf });
    }
    if (url.pathname === "/d") {
      if (anfrage.method === "POST" && ERLAUBT.includes(herkunft)) {
        const text = (await anfrage.text()).slice(0, 300);
        ctx.waitUntil(daumen(anfrage, env, herkunft, text).catch(() => {}));
      }
      return new Response(null, { status: 204, headers: kopf });
    }
    if (url.pathname === "/ausfuhr") {
      if (anfrage.method !== "GET") return antwort({ fehler: "Nicht erlaubt." }, 405, kopf);
      if (zuViel(anfrage.headers.get("CF-Connecting-IP") || "?")) return antwort({ fehler: "Zu viele Abrufe." }, 429, kopf);
      return antwort({ stand: new Date().toISOString(), wahl: await wahlLesen(env), daumen: await daumenLesen(env, "2026-01"), antworten: await antwortenLesen(env), podcast: await podcastLesen(env), podcastAussetzen: await aussetzenLesen(env) }, 200, kopf);
    }
    // Lage der Seite: Pause und ausgeblendete Folgen – jede Seite fragt das beim Laden ab („rueck“ sagt ihr, dass Rückmeldungen ankommen).
    // podcastPause: ausgesetzte Montage ab heute – die Podcast-Seite nennt damit den richtigen Tag der nächsten Folge.
    if (url.pathname === "/lage") {
      if (anfrage.method !== "GET") return antwort({ fehler: "Nicht erlaubt." }, 405, kopf);
      const [l, aus] = await Promise.all([lageLesen(env), aussetzenLesen(env)]), ab = heute();
      return antwort({ pause: l.pause === true, text: l.text || "", versteckt: l.versteckt, rueck: true, podcastPause: aus.filter(t => t >= ab) }, 200, kopf);
    }
    // Rückmeldung an die Redaktion: nur von der Seite selbst, kurzer Text, je Adresse eine pro Minute; gespeichert wird keine Adresse.
    if (url.pathname === "/r") {
      if (anfrage.method !== "POST") return antwort({ fehler: "Nicht erlaubt." }, 405, kopf);
      if (!ERLAUBT.includes(herkunft)) return antwort({ fehler: "Rückmeldungen gehen nur von der Seite des Boniblatts aus." }, 403, kopf);
      let d; try { d = JSON.parse((await anfrage.text()).slice(0, 4000)); } catch { d = null; }
      const text = String((d && d.text) ?? "").replace(/\r/g, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim().slice(0, 1200);
      if (!d || typeof d !== "object" || text.length < 5) return antwort({ fehler: "Bitte ein paar Worte schreiben." }, 400, kopf);
      const ip = anfrage.headers.get("CF-Connecting-IP") || "?", spur = "rr:" + await hex(ip + "|boniblatt", 8);
      if (zuViel(ip) || await env.LISTE.get(spur)) return antwort({ fehler: "Kurz durchatmen – in einer Minute geht die nächste Rückmeldung." }, 429, kopf);
      await env.LISTE.put(spur, "1", { expirationTtl: 60 });
      const rueck = await rueckLesen(env);
      rueck.push({ id: crypto.randomUUID().replace(/-/g, "").slice(0, 12), text, seite: RUECK_SEITEN.includes(d.seite) ? d.seite : "", am: new Date().toISOString(), ...(herkunft.startsWith("http://") ? { test: true } : {}) });
      await env.LISTE.put("rueck", JSON.stringify(rueck.slice(-RUECK_MAX)));
      return antwort({ ok: true }, 200, kopf);
    }
    if (url.pathname.startsWith("/admin/")) return verwaltung(anfrage, env, url, kopf);
    if (url.pathname !== "/") return antwort({ fehler: "Unbekannt." }, 404, kopf);

    if (anfrage.method === "GET") return antwort({ liste: oeffentlich(await lesen(env)) }, 200, kopf);
    if (anfrage.method !== "POST") return antwort({ fehler: "Nicht erlaubt." }, 405, kopf);
    if (!ERLAUBT.includes(herkunft)) return antwort({ fehler: "Einträge gehen nur von der Seite des Boniblatts aus." }, 403, kopf);

    let d; try { d = await anfrage.json(); } catch { d = null; }
    if (!d || typeof d !== "object") return antwort({ fehler: "Die Angaben waren nicht lesbar." }, 400, kopf);
    const name = String(d.name ?? "").normalize("NFC").replace(/\s+/g, " ").trim(), punkte = Number(d.punkte), dauer = Number(d.dauer);
    if (!NAME.test(name)) return antwort({ fehler: "Bitte 2 bis 12 Zeichen: Buchstaben, Ziffern, Leerzeichen, Punkt oder Strich." }, 400, kopf);
    if (SPERRE.test(name.replace(/[ ._-]/g, ""))) return antwort({ fehler: "Diesen Namen nehmen wir nicht auf." }, 400, kopf);
    // Plausibel? Ganze Zahl im Rahmen, und jeder Treffer braucht mindestens anderthalb Sekunden.
    if (!Number.isInteger(punkte) || punkte < 1 || punkte > MAX_PUNKTE || !(dauer >= punkte * 1.5) || dauer > 7200) return antwort({ fehler: "Dieses Ergebnis kann nicht stimmen." }, 400, kopf);

    // Bremse: je Adresse ein Eintrag pro Minute
    const spur = "r:" + [...(await hash((anfrage.headers.get("CF-Connecting-IP") || "?") + "|boniblatt"))].slice(0, 8).map(b => b.toString(16).padStart(2, "0")).join("");
    if (await env.LISTE.get(spur)) return antwort({ fehler: "Kurz durchatmen – in einer Minute geht der nächste Eintrag." }, 429, kopf);
    await env.LISTE.put(spur, "1", { expirationTtl: 60 });

    const liste = await lesen(env), klein = name.toLowerCase(), alt = liste.find(e => e.n.toLowerCase() === klein);
    if (alt) { if (punkte > alt.p) { alt.p = punkte; alt.z = new Date().toISOString().slice(0, 10); } }
    else liste.push({ n: name, p: punkte, z: new Date().toISOString().slice(0, 10) });
    liste.sort((a, b) => b.p - a.p || (a.z < b.z ? -1 : a.z > b.z ? 1 : 0));
    const neu = liste.slice(0, BEHALTEN);
    await env.LISTE.put(SCHLUESSEL, JSON.stringify(neu));
    const stelle = neu.findIndex(e => e.n.toLowerCase() === klein);
    return antwort({ liste: oeffentlich(neu), name: stelle >= 0 ? neu[stelle].n : name, platz: stelle >= 0 ? stelle + 1 : 0 }, 200, kopf);
  },
  // Cron Trigger (wrangler.toml): der Ersatz-Zeitgeber für den Quellenabruf – siehe oben. Scheitert nie laut.
  async scheduled(ereignis, env, ctx) {
    try { await zeitgeber(env, ereignis && ereignis.scheduledTime ? ereignis.scheduledTime : Date.now()); } catch { /* beim nächsten Blick wieder */ }
  },
};
