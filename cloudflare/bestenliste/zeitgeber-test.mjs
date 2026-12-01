#!/usr/bin/env node
// Prüft den Ersatz-Zeitgeber aus worker.js ohne Netz: GitHub und der KV-Speicher werden nachgebaut.
//   node --test cloudflare/bestenliste/zeitgeber-test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.js";

const JETZT = Date.parse("2026-12-01T12:37:00Z"), MIN = 60_000, TOKEN = "nur-ein-testwert";
const lauf = (vorMin, titel = "Quellen abrufen", ereignis = "schedule") => ({ created_at: new Date(JETZT - vorMin * MIN).toISOString(), display_title: titel, event: ereignis, status: "completed", conclusion: "success" });

/** Nachgebaute Umgebung: KV im Speicher, fetch zeichnet auf und antwortet wie GitHub */
function aufbau({ laeufe = [], env = {}, listeStatus = 200, startStatus = [204], kv = {}, netzfehler = false } = {}) {
  const speicher = new Map(Object.entries(kv)), anfragen = [], schreiben = [];
  const LISTE = { get: async k => speicher.get(k) ?? null, put: async (k, v) => { speicher.set(k, v); schreiben.push(k); } };
  const starts = [...startStatus];
  globalThis.fetch = async (adresse, opt = {}) => {
    anfragen.push({ adresse: String(adresse), methode: opt.method || "GET", kopf: opt.headers || {}, inhalt: opt.body ? JSON.parse(opt.body) : null });
    if (netzfehler) throw new TypeError("fetch failed");
    if (String(adresse).includes("/runs")) return new Response(JSON.stringify({ workflow_runs: laeufe }), { status: listeStatus });
    if (String(adresse).endsWith("/dispatches")) return new Response(null, { status: starts.length > 1 ? starts.shift() : starts[0] });
    throw new Error("unerwartete Adresse " + adresse);
  };
  const umgebung = { LISTE, GITHUB_ANSTOSS_TOKEN: TOKEN, ...env };
  return { umgebung, anfragen, schreiben, stand: () => JSON.parse(speicher.get("zeitgeber") || "null"), starts: () => anfragen.filter(a => a.methode === "POST"),
    blick: (zeit = JETZT) => worker.scheduled({ scheduledTime: zeit, cron: "7,37 * * * *" }, umgebung, { waitUntil() {} }) };
}

test("ohne Schlüssel: völlig still – keine Anfrage, nichts gespeichert", async () => {
  const a = aufbau({ laeufe: [lauf(600)], env: { GITHUB_ANSTOSS_TOKEN: undefined } });
  await a.blick();
  assert.equal(a.anfragen.length, 0); assert.equal(a.schreiben.length, 0);
});

test("letzter voller Abruf ist alt: voller Abruf wird gestartet", async () => {
  const a = aufbau({ laeufe: [lauf(346)] });   // wie am 1.12.: letzter Lauf 06:51 UTC
  await a.blick();
  const [s] = a.starts();
  assert.equal(a.starts().length, 1);
  assert.match(s.adresse, /repos\/ahmadmimam10\/mainzer-fachbrief\/actions\/workflows\/sammeln\.yml\/dispatches$/);
  assert.deepEqual(s.inhalt, { ref: "main", inputs: { lauf: "voll", von: "zeitgeber" } });
  assert.equal(s.kopf.Authorization, "Bearer " + TOKEN); assert.ok(s.kopf["User-Agent"]);
  assert.equal(a.stand().ergebnis, "angestossen"); assert.equal(a.stand().lauf, "voll"); assert.equal(a.stand().anstoesse.length, 1);
});

test("letzter voller Abruf ist frisch: nichts wird gestartet", async () => {
  const a = aufbau({ laeufe: [lauf(40), lauf(220)] });
  await a.blick();
  assert.equal(a.starts().length, 0); assert.equal(a.stand().ergebnis, "ruhig");
  assert.equal(a.stand().letzterVoll, new Date(JETZT - 40 * MIN).toISOString());
});

test("Grenze: 3 Stunden 20 Minuten alt genügt noch nicht, 3 Stunden 40 schon", async () => {
  const a = aufbau({ laeufe: [lauf(200), lauf(60, "Zwischenabruf")] }); await a.blick(); assert.equal(a.starts().length, 0);
  const b = aufbau({ laeufe: [lauf(220), lauf(60, "Zwischenabruf")] }); await b.blick(); assert.equal(b.starts()[0].inhalt.inputs.lauf, "voll");
});

test("Zwischenabrufe zählen nicht als voller Abruf", async () => {
  const a = aufbau({ laeufe: [lauf(20, "Zwischenabruf"), lauf(80, "Zwischenabruf"), lauf(300)] });
  await a.blick();
  assert.equal(a.starts()[0].inhalt.inputs.lauf, "voll");
});

test("voller Abruf frisch, aber seit 100 Minuten gar kein Lauf: Zwischenabruf", async () => {
  const a = aufbau({ laeufe: [lauf(100)] });
  await a.blick();
  assert.deepEqual(a.starts().map(s => s.inhalt.inputs), [{ lauf: "zwischen", von: "zeitgeber" }]);
  assert.equal(a.stand().lauf, "zwischen");
});

test("Zwischenabruf: nachts nicht, und nicht, wenn er abgeschaltet ist", async () => {
  const nachts = aufbau({ laeufe: [{ ...lauf(0), created_at: "2026-12-01T00:50:00Z" }] }); await nachts.blick(Date.parse("2026-12-01T02:37:00Z"));
  assert.equal(nachts.starts().length, 0, "02:37 UTC liegt außerhalb der Zwischenabruf-Zeit");
  const aus = aufbau({ laeufe: [lauf(100)], env: { ZWISCHENABRUF: "aus" } }); await aus.blick();
  assert.equal(aus.starts().length, 0); assert.equal(aus.stand().ergebnis, "ruhig");
});

test("Schlüssel abgelehnt: kein Start, Fehler steht im Stand", async () => {
  const a = aufbau({ laeufe: [], listeStatus: 401 });
  await a.blick();
  assert.equal(a.starts().length, 0); assert.equal(a.stand().ergebnis, "fehler"); assert.match(a.stand().text, /Schlüssel/);
});

test("Start abgelehnt (403): Fehler steht im Stand, kein Eintrag bei den Anstößen", async () => {
  const a = aufbau({ laeufe: [lauf(400)], startStatus: [403] });
  await a.blick();
  assert.equal(a.stand().ergebnis, "fehler"); assert.equal(a.stand().anstoesse.length, 0);
});

test("alter Ablauf ohne Eingaben (422): voller Abruf wird ohne Eingaben gestartet", async () => {
  const a = aufbau({ laeufe: [lauf(400)], startStatus: [422, 204] });
  await a.blick();
  assert.deepEqual(a.starts().map(s => s.inhalt), [{ ref: "main", inputs: { lauf: "voll", von: "zeitgeber" } }, { ref: "main" }]);
  assert.equal(a.stand().ergebnis, "angestossen");
});

test("Bremse: nach eigenem Anstoß kein zweiter, auch wenn GitHubs Liste ihn noch nicht zeigt", async () => {
  const a = aufbau({ laeufe: [lauf(400)] });
  const voll = () => a.starts().filter(s => s.inhalt.inputs.lauf === "voll").length;
  await a.blick(); await a.blick(JETZT + 30 * MIN);
  assert.equal(a.starts().length, 1);
  await a.blick(JETZT + 60 * MIN); await a.blick(JETZT + 90 * MIN);   // nach einer Stunde höchstens ein Zwischenabruf, kein zweiter voller
  assert.equal(voll(), 1); assert.equal(a.starts().length, 2);
  await a.blick(JETZT + 150 * MIN);   // nach zwei Stunden ohne jeden Lauf darf der volle Abruf wieder
  assert.equal(voll(), 2);
});

test("GitHub nicht erreichbar: kein Absturz, Fehler steht im Stand", async () => {
  const a = aufbau({ netzfehler: true });
  await assert.doesNotReject(a.blick());
  assert.equal(a.stand().ergebnis, "fehler");
});

test("GET /zeitgeber zeigt den letzten Blick – ohne den Schlüssel", async () => {
  const a = aufbau({ laeufe: [lauf(346)] });
  await a.blick();
  const r = await worker.fetch(new Request("https://dienst.test/zeitgeber"), a.umgebung, { waitUntil() {} }), text = await r.text(), d = JSON.parse(text);
  assert.equal(r.status, 200); assert.equal(d.eingerichtet, true); assert.equal(d.zwischen, true); assert.equal(d.ergebnis, "angestossen");
  assert.ok(!text.includes(TOKEN));
  const leer = await worker.fetch(new Request("https://dienst.test/zeitgeber"), { LISTE: a.umgebung.LISTE, GITHUB_ANSTOSS_TOKEN: "" }, { waitUntil() {} });
  assert.equal((await leer.json()).eingerichtet, false);
});
