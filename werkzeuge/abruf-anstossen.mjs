#!/usr/bin/env node
/**
 * Mainzer Boniblatt – frischen Abruf bei GitHub anstoßen und abwarten
 *
 *   node werkzeuge/abruf-anstossen.mjs            vor der Morgenausgabe (Schritt c der Routine)
 *   node werkzeuge/abruf-anstossen.mjs --alter=0  auch dann anstoßen, wenn der letzte Abruf noch frisch ist (zum Prüfen)
 *   node werkzeuge/abruf-anstossen.mjs --stimmen  dasselbe für „Stimmen holen“ (stimmen.yml): Themenliste des Podcasts und Leserstimmen
 *                                                 aus der Verwaltung ins Repository – vor der Podcast-Routine am Sonntagabend
 *
 * Warum: Der Zeitplan von GitHub ist unzuverlässig – am 1.12.2026 lief zwischen 16:24 Uhr und 6:10 Uhr kein einziger
 * geplanter Abruf, die Morgenausgabe um 5 Uhr musste sich mit einem unvollständigen Notabruf aus der Cloud behelfen.
 * Ein Push dagegen startet einen Workflow sofort. Dieses Werkzeug schreibt deshalb daten/anstoss.txt und lädt die Datei
 * hoch; sammeln.yml reagiert darauf mit einem vollen Abruf (alle Quellen, von GitHub aus – dort sind auch die Seiten
 * erreichbar, die Zugriffe aus der Cloud abweisen). Danach wartet es, bis der neue Stand auf main liegt, und holt ihn.
 *
 * Ein Aufruf wartet höchstens 100 Sekunden (die Routine bricht längere Befehle ab) und endet immer mit einer Zeile
 * „ERGEBNIS: …“:
 *   frisch       letzter Abruf ist jünger als --alter Stunden (Standard 3) – nichts zu tun
 *   fertig       der angestoßene Abruf liegt vor und ist geholt
 *   laeuft       der Abruf läuft noch – denselben Befehl noch einmal ausführen
 *   ausgeblieben nach 10 Minuten kein neuer Stand, oder das Hochladen ging nicht – Notabruf mit `node werkzeuge/sammeln.mjs`
 */
import { execFileSync } from "node:child_process";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { ROOT, berlinDay } from "./lib.mjs";

const zahl = (name, standard) => { const a = process.argv.find(x => x.startsWith(`--${name}=`)); return a ? Number(a.split("=")[1]) : standard; };
const STIMMEN = process.argv.includes("--stimmen");
const ALTER_H = zahl("alter", STIMMEN ? 1 : 3);   // so alt darf der letzte Stand sein, ohne dass angestoßen wird
const WARTEN_S = zahl("warten", 100);      // so lange wartet ein Aufruf
const GEDULD_MIN = 10;                     // so lange hat GitHub nach dem Anstoß Zeit
const DATEI = STIMMEN ? "daten/anstoss-stimmen.txt" : "daten/anstoss.txt";
const WAS = STIMMEN ? "Themenliste" : "Abruf";

const git = (args, still = true) => execFileSync("git", args, { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", still ? "pipe" : "inherit"] });
const versuch = args => { try { git(args); return true; } catch { return false; } };
// Das Ergebnis merkt sich arbeit/abruf.json – der Tagesbericht (werkzeuge/tagesbericht.mjs) nennt daraus, auf welchem Weg der Abruf kam
const ende = async (ergebnis, text) => {
  console.log(text); console.log(`ERGEBNIS: ${ergebnis}`);
  if (ergebnis !== "laeuft" && !STIMMEN) try { await mkdir(path.join(ROOT, "arbeit"), { recursive: true }); await writeFile(path.join(ROOT, "arbeit/abruf.json"), JSON.stringify({ datum: berlinDay(), ergebnis, zeit: new Date().toISOString() }), "utf8"); } catch { /* nur ein Merkzettel */ }
  process.exit(0);
};
const zeit = ms => new Date(ms).toLocaleTimeString("de-DE", { timeZone: "Europe/Berlin", hour: "2-digit", minute: "2-digit" });
/** Stand des letzten vollen Abrufs, wie er gerade auf origin/main liegt */
const standAufMain = () => { try { return STIMMEN ? Date.parse(git(["show", "origin/main:daten/stimmen-stand.txt"]).trim()) || 0 : Date.parse(JSON.parse(git(["show", "origin/main:docs/daten/status.json"])).stand) || 0; } catch { return 0; } };
const anstossLesen = async () => Date.parse((await readFile(path.join(ROOT, DATEI), "utf8").catch(() => "")).trim()) || 0;

versuch(["fetch", "-q", "origin", "main"]);
versuch(["pull", "-q", "--rebase", "--autostash", "origin", "main"]);
let stand = standAufMain(), anstoss = await anstossLesen();
const jetzt = Date.now();

const unterwegs = anstoss > stand && jetzt - anstoss < GEDULD_MIN * 60e3;   // ein Anstoß läuft schon: weiter darauf warten
if (!unterwegs && stand && jetzt - stand < ALTER_H * 3600e3) await ende("frisch", `${WAS}: Stand von ${zeit(stand)} Uhr – frisch genug, kein Anstoß nötig.`);

if (!unterwegs) {
  // noch kein laufender Anstoß: Datei schreiben und hochladen – der Push startet den Abruf bei GitHub
  anstoss = Date.now();
  await writeFile(path.join(ROOT, DATEI), new Date(anstoss).toISOString() + "\n", "utf8");
  const identitaet = (() => { try { return git(["config", "user.email"]).trim(); } catch { return ""; } })()
    ? [] : ["-c", "user.name=Boniblatt-Redaktion", "-c", "user.email=41898282+github-actions[bot]@users.noreply.github.com"];
  git(["add", DATEI]);
  if (!versuch([...identitaet, "commit", "-q", "-m", `${WAS} angestoßen ${new Date(anstoss).toISOString().slice(0, 16).replace("T", " ")} UTC`]))
    await ende("ausgeblieben", "Der Anstoß ließ sich nicht festschreiben.");
  let oben = false;
  for (let i = 0; i < 3 && !oben; i++) oben = versuch(["push", "-q", "origin", "HEAD:main"]) || (versuch([...identitaet, "pull", "-q", "--rebase", "--autostash", "origin", "main"]), false);
  if (!oben) { versuch(["rebase", "--abort"]); versuch(["reset", "-q", "--hard", "origin/main"]); await ende("ausgeblieben", "Der Anstoß ließ sich nicht hochladen (main nicht beschreibbar)."); }
  console.log(`${WAS} bei GitHub angestoßen um ${zeit(anstoss)} Uhr (letzter Stand: ${stand ? zeit(stand) + " Uhr" : "unbekannt"}).`);
} else console.log(`Der Anstoß von ${zeit(anstoss)} Uhr läuft noch – warte weiter.`);

const bis = Date.now() + WARTEN_S * 1000;
while (Date.now() < bis) {
  await new Promise(r => setTimeout(r, 10_000));
  versuch(["fetch", "-q", "origin", "main"]);
  stand = standAufMain();
  if (stand > anstoss) {
    versuch(["pull", "-q", "--rebase", "--autostash", "origin", "main"]);
    await ende("fertig", `${WAS}: Der frische Stand von ${zeit(stand)} Uhr liegt vor und ist geholt.`);
  }
  if (Date.now() - anstoss > GEDULD_MIN * 60e3) break;
}
if (Date.now() - anstoss > GEDULD_MIN * 60e3) await ende("ausgeblieben", `Seit ${GEDULD_MIN} Minuten kein neuer Stand von GitHub.`);
await ende("laeuft", `${WAS}: Der Lauf bei GitHub läuft noch.`);
