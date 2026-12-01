#!/usr/bin/env node
/**
 * Mainzer Boniblatt – Netzprüfung
 *
 * Prüft, ob jede aktive Quelle aus quellen.json von dem Rechner aus erreichbar ist, auf dem das Skript läuft.
 * Gedacht für die Cloud-Umgebung der Routinen: Dort sind nur die Domains aus daten/netzfreigabe.txt freigegeben;
 * fehlt eine, scheitert der Abruf dort, obwohl er bei GitHub funktioniert. Das Skript ändert nichts und speichert nichts.
 *
 *   node werkzeuge/netz-pruefen.mjs            alle aktiven Quellen, je Adresse ein Abruf
 *   node werkzeuge/netz-pruefen.mjs --nur=az   nur bestimmte Quellen
 *
 * Dazu prüft es die Fundstellen für „Was geht?“: jede Domain aus daten/netzfreigabe.txt, die keine Quelle ist, mit einem Abruf
 * ihrer Startseite. So zeigt sich, ob eine dort eingetragene Domain in der Umgebung auch wirklich freigegeben ist.
 *
 * Abgerufen wird mit curl (beachtet die Proxy-Einstellungen der Umgebung). Ergebnis je Adresse:
 *   ok        Antwort mit HTTP 200–399
 *   sperre    die Umgebung hat die Domain nicht freigegeben (Meldung des Proxys oder Name nicht auflösbar)
 *   http      die Gegenseite antwortet mit einem Fehler (403/404/5xx) – liegt an der Quelle, nicht an der Freigabe
 *   netz      Zeitüberschreitung oder Verbindungsfehler
 */
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ROOT, UA } from "./lib.mjs";

const NUR = (process.argv.find(a => a.startsWith("--nur=")) || "").slice(6).split(",").filter(Boolean);
const quellen = JSON.parse(await readFile(path.join(ROOT, "quellen.json"), "utf8")).filter(q => q.aktiv !== false && (!NUR.length || NUR.includes(q.id)));
const frei = (await readFile(path.join(ROOT, "daten/netzfreigabe.txt"), "utf8").catch(() => "")).split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith("#") && !s.startsWith("*."));
const inListe = host => { const t = host.split("."); for (let i = 0; i < t.length - 1; i++) if (frei.includes(t.slice(i).join("."))) return true; return false; };

const jetzt = new Date(), monat = new Date(jetzt.getFullYear(), jetzt.getMonth() + 1, 1);
const fuellen = u => u.replace("{JAHR_NAECHSTER}", monat.getFullYear()).replace("{MONAT_NAECHSTER}", monat.getMonth() + 1).replace("{JAHR}", jetzt.getFullYear()).replace("{MONAT}", jetzt.getMonth() + 1);
const aufgaben = quellen.flatMap(q => (q.urls || []).map(u => ({ id: q.id, url: fuellen(u) }))).filter(a => !a.url.includes("{"));

const SPERRE = /not in allowlist|not allowed|blocked by|egress|host_not_allowed|domain is not|Could not resolve host|Tunnel connection failed|CONNECT tunnel failed|proxy/i;
const abruf = ({ id, url }) => new Promise(fertig => {
  execFile("curl", ["-sS", "-L", "--max-time", "25", "--max-filesize", "3000000", "-A", UA, "-H", "Accept: text/html,application/xhtml+xml,application/xml,application/rss+xml,application/json;q=0.9,*/*;q=0.8",
    "-o", "-", "-w", "\n##%{http_code}##", url], { maxBuffer: 8 << 20, encoding: "utf8" }, (fehler, aus = "", err = "") => {
    const code = +((aus.match(/##(\d{3})##\s*$/) || [])[1] || 0), kopf = aus.slice(0, 300).replace(/\s+/g, " ");
    const host = new URL(url).hostname;
    let art, hinweis = "";
    if (code >= 200 && code < 400) art = "ok";
    else if (SPERRE.test(err) || (code === 403 && SPERRE.test(kopf)) || (code === 0 && /resolve|tunnel|proxy/i.test(err))) { art = "sperre"; hinweis = (err || kopf).trim().slice(0, 140); }
    else if (code) { art = "http"; hinweis = `HTTP ${code} ${kopf.slice(0, 90)}`; }
    else { art = "netz"; hinweis = (err || String(fehler && fehler.message || "")).trim().slice(0, 140); }
    fertig({ id, url, host, art, code, hinweis, liste: inListe(host) });
  });
});

const ergebnis = []; let i = 0;
await Promise.all(Array.from({ length: 6 }, async () => { while (i < aufgaben.length) ergebnis.push(await abruf(aufgaben[i++])); }));
// Fundstellen für „Was geht?“: Domains der Netzfreigabe, zu denen keine Quelle gehört – je ein Abruf der Startseite
const quellHosts = aufgaben.map(a => new URL(a.url).hostname), fundDomains = NUR.length ? [] : frei.filter(d => !quellHosts.some(h => h === d || h.endsWith("." + d)));
const fund = []; let j = 0;
await Promise.all(Array.from({ length: 6 }, async () => { while (j < fundDomains.length) { const d = fundDomains[j++]; fund.push(await abruf({ id: "fundstelle", url: "https://" + d + "/" })); } }));
fund.sort((a, b) => a.host.localeCompare(b.host));
ergebnis.sort((a, b) => a.id.localeCompare(b.id) || a.url.localeCompare(b.url));

const jeQuelle = new Map();
for (const e of ergebnis) (jeQuelle.get(e.id) || jeQuelle.set(e.id, []).get(e.id)).push(e);
const zahl = art => ergebnis.filter(e => e.art === art).length;
console.log(`Netzprüfung: ${quellen.length} Quellen, ${ergebnis.length} Adressen – ok ${zahl("ok")}, sperre ${zahl("sperre")}, http ${zahl("http")}, netz ${zahl("netz")}`);
if (fund.length) { const f = art => fund.filter(e => e.art === art);
  console.log(`Fundstellen für „Was geht?“: ${fund.length} Domains – erreichbar ${f("ok").length + f("http").length} (davon ${f("http").length} mit Fehlerantwort der Gegenseite), sperre ${f("sperre").length}, netz ${f("netz").length}`);
  console.log(`Gesperrte Fundstellen (in der Umgebung nachtragen): ${f("sperre").map(e => e.host).join(", ") || "keine"}`);
  if (f("netz").length) console.log(`Fundstellen ohne Antwort (Zeitüberschreitung): ${f("netz").map(e => e.host).join(", ")}`); }
// Zusammenfassung zuerst, damit sie auch in gekürzten Protokollen sichtbar bleibt; die lange Liste der Sperren zuletzt
const ganzZu = [...jeQuelle].filter(([, l]) => l.every(e => e.art !== "ok")).map(([id]) => id);
const nichtInListe = [...new Set(ergebnis.filter(e => !e.liste).map(e => e.host))];
console.log(`\nQuellen ohne eine einzige erreichbare Adresse: ${ganzZu.length ? ganzZu.join(", ") : "keine"}`);
console.log(`Hosts, die nicht in daten/netzfreigabe.txt stehen: ${nichtInListe.length ? nichtInListe.join(", ") : "keine"}`);
console.log(`Gesperrte Domains (in der Umgebung nachtragen): ${[...new Set(ergebnis.filter(e => e.art === "sperre").map(e => e.host))].join(", ") || "keine"}`);
for (const art of ["netz", "http", "sperre"]) {
  const l = ergebnis.filter(e => e.art === art); if (!l.length) continue;
  // je Host eine Zeile, damit die Ausgabe auch bei vielen Adressen kurz bleibt
  const jeHost = new Map(); for (const e of l) (jeHost.get(e.host) || jeHost.set(e.host, []).get(e.host)).push(e);
  console.log(`\n${art.toUpperCase()} (${l.length} Adressen, ${jeHost.size} Hosts)`);
  for (const [host, es] of jeHost) console.log(`- ${host} | ${[...new Set(es.map(e => e.id))].join(",")} | ${es.length} Adr. | Liste: ${es[0].liste ? "ja" : "NEIN"} | ${es[0].hinweis.slice(0, 70)}`);
}
