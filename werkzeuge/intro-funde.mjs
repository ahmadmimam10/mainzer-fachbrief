#!/usr/bin/env node
// Fundstücke des Tages: kleine Überraschungen im Intro (Leute am Ufer, Tiere, Boote, Dinge am Himmel, an den Türmen,
// auf dem Zeitungsblatt …). An jedem Werktag erscheint eines davon – für alle dasselbe, passend zu Jahreszeit,
// Wetter und Wochentag. Die Zeichnungen stehen in werkzeuge/funde/*.mjs (Regeln dort in LIES-MICH.md).
//   node werkzeuge/intro-funde.mjs               → schreibt docs/intro-funde.js (Auswahl, Plan und gemeinsame Regeln; wird vom Intro nachgeladen),
//                                                  docs/funde/<name>.js (je Stück seine Zeichnung – das Startbild lädt nur die des Tages) und
//                                                  docs/funde/monat-01.js … (dieselben Zeichnungen gebündelt für den Fundstück-Kalender)
//   node werkzeuge/intro-funde.mjs --nur=ufer    → schreibt docs/_funde-ufer.js (Entwurf, im Browser mit ?fq=ufer)
//   node werkzeuge/intro-funde.mjs --nur=ufer --blatt=1  → Prüfblatt docs/_blatt-ufer.html (alle Stücke des Moduls groß nebeneinander)
//   node werkzeuge/intro-funde.mjs --liste       → zeigt alle Fundstücke; --plan=2027-03 zeigt, was an welchem Tag erscheint
// Danach node werkzeuge/intro-einbauen.mjs (trägt die neue Fassung in die Seite ein).
// Im Browser: ?fund=name,name zeigt bestimmte, ?fund=aus keine, ?tag=2027-06-18 einen anderen Tag.
import { writeFileSync, renameSync, existsSync, readFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";
import { CSS_ALLE, BELEGT, MIT, zufall, f, huegelFern } from "./funde/hilfen.mjs";
import { FLUGZEUG } from "./funde/teile.mjs";
import { LAUBFARBEN } from "./funde/dinge.mjs";
import { MODULE } from "./funde/module.mjs";
import { FEST_BILDER, FEST_CSS } from "./intro-feste.mjs";
import { szeneFassung } from "./szene-bauen.mjs";
import { HAUS } from "./ansichten.mjs";
import { BONI_BILDER, TUERME_BILD, TUERME_BILD_B, TUERME_RAHMEN } from "./intro-boni.mjs";

const ORTE = ["himmel", "vorn", "ferne", "huegel", "fern", "stadt", "turm", "ufer", "wasser", "buehne", "titel", "unter", "logo", "fest", "boni"];
const arg = n => (process.argv.find(a => a.startsWith(`--${n}=`)) || "").split("=")[1];
const nur = arg("nur");

const funde = [];
for (const m of nur ? [nur] : MODULE) {
  if (!existsSync(new URL(`./funde/${m}.mjs`, import.meta.url))) { console.warn(`(noch kein Modul ${m})`); continue; }
  for (const x of (await import(`./funde/${m}.mjs`)).default) funde.push({ ...x, modul: m });
}
// Prüfen und in die kurze Form bringen
const daten = funde.map(x => {
  const fehler = t => { throw new Error(`Fundstück „${x.n}“ (${x.modul}): ${t}`); };
  if (!/^[a-z0-9-]+$/.test(x.n || "")) fehler("Name fehlt oder enthält andere Zeichen als a–z, 0–9, -");
  if (funde.filter(y => y.n === x.n).length > 1) fehler("Name doppelt");
  if (!ORTE.includes(x.ort)) fehler(`unbekannter Ort ${x.ort}`);
  if (!x.platz) fehler("Platz fehlt");
  if (!["fest", "boni"].includes(x.ort) && !x.bild) fehler("Zeichnung (bild) fehlt");
  if (String(x.platz).endsWith("-*") && !["ufer", "wasser"].includes(x.ort)) fehler("freie Plätze gibt es nur am Ufer und auf dem Wasser");
  // Das Stück selbst trägt im Startbild die Klasse fu-<name>. Trägt innen etwas dieselbe Klasse, gilt deren Bewegung auch fürs ganze Stück.
  if (new RegExp(`class="[^"]*\\bfu-${x.n}(?![-\\w])|\\.fu-${x.n}(?![-\\w])\\s*\\{`).test((x.bild || "") + " " + (x.css || ""))) console.warn(`Hinweis: „${x.n}“ (${x.modul}) benutzt innen die Klasse fu-${x.n} – die trägt schon das Stück selbst.`);
  if (x.kalender) { const k = x.kalender, falsch = Object.keys(k).filter(s => !["bild", "css", "ort", "zeit", "hinter"].includes(s));
    if (falsch.length) fehler(`kalender: unbekannt ${falsch.join(", ")} (erlaubt: bild, css, ort, zeit, hinter)`);
    if (k.hinter !== undefined && typeof k.hinter !== "string") fehler("kalender.hinter: SVG-Zeichnung als Text");
    if (k.zeit !== undefined && !(k.zeit >= 0 && k.zeit <= 60)) fehler("kalender.zeit: Sekunde zwischen 0 und 60");
    if (k.ort && !ORTE.includes(k.ort)) fehler(`kalender.ort: unbekannter Ort ${k.ort}`); }
  const boni = x.ort === "boni" ? BONI_BILDER[x.dazu[0]] : null; if (x.ort === "boni" && !boni) fehler(`keine Turm-Szene „${x.dazu[0]}“ in intro-boni.mjs`);
  if (boni) return { n: x.n, o: boni.o, p: [].concat(x.platz), z: x.zeit || "fshw", w: x.wetter || "sb", t: x.tage || "1234567", s: x.stufe || 1, a: 0, m: boni.m, c: boni.c, x: 0, sp: 0 };
  return { n: x.n, o: x.ort, p: [].concat(x.platz), z: x.zeit || "fshw", w: x.wetter || "sb", t: x.tage || "1234567", s: x.stufe || 1, a: x.am ? [].concat(x.am) : 0,
    m: x.bild || "", c: (x.css || "").trim(), x: x.dazu || 0, sp: x.spiegeln ? 1 : 0 };
});

// ---- Fundstück-Kalender (docs/kalender.html): was dort anders gezeigt wird als im Startbild → docs/kalender-bilder.js.
// Feste und Turm-Szenen haben im Startbild keine eigene Zeichnung (sie schalten Teile der Szene ein); im Kalender bekommen sie
// ihr Bild aus intro-feste.mjs bzw. intro-boni.mjs. Jedes Stück kann außerdem angeben: kalender: { bild, css, ort, zeit, hinter }
// (zeit = Sekunde, in der das Vorschaubild stehen bleibt und die Großansicht beginnt; sonst 5; hinter = was im Startbild schon
// dasteht und im Kalender als Hintergrund fehlt, etwa Dach und Schornstein – liegt hinter dem Stück und zählt beim Einpassen
// nicht mit). Beim Einpassen zählt auch nicht mit, was die Klasse k-ohne trägt (Leinen, Fäden, Kondensstreifen …).
const regelnVon = css => { const r = []; let tiefe = 0, start = 0;
  for (let i = 0; i < css.length; i++) { if (css[i] === "{") tiefe++; else if (css[i] === "}" && !--tiefe) { r.push(css.slice(start, i + 1).trim()); start = i + 1; } }
  return r.filter(Boolean); };
const FEST_REGELN = regelnVon(FEST_CSS.replace(/\/\*[\s\S]*?\*\//g, ""));
const festRegeln = m => {                                          // die Regeln aus FEST_CSS, die diese Zeichnung braucht, samt Keyframes
  const klassen = new Set([...m.matchAll(/class="([^"]+)"/g)].flatMap(t => t[1].split(/\s+/)));
  const passt = s => s.trim().split(/\s*[\s>]\s*/).every(teil => /^(\.[\w-]+)+$/.test(teil) && teil.slice(1).split(".").every(k => klassen.has(k)));
  const regeln = [];
  for (const r of FEST_REGELN) { if (r.startsWith("@")) continue; const i = r.indexOf("{"), sel = r.slice(0, i).split(",").filter(passt); if (sel.length) regeln.push(sel.join(",") + r.slice(i)); }
  const namen = new Set(regeln.flatMap(r => [...r.matchAll(/animation(?:-name)?:([^;}]+)/g)].flatMap(t => t[1].split(",").map(a => a.trim().split(/\s+/)[0]))));
  return regeln.concat(FEST_REGELN.filter(r => { const t = /^@keyframes ([\w-]+)/.exec(r); return t && namen.has(t[1]); })).join("\n");
};
const KALENDER = {};
for (const x of funde) {
  const szene = x.ort === "fest" ? FEST_BILDER[x.dazu[0]] : x.ort === "boni" ? BONI_BILDER[x.dazu[0]] : null;
  if (["fest", "boni"].includes(x.ort) && !szene && !(x.kalender || {}).bild) throw new Error(`Fundstück „${x.n}“: kein Bild für den Kalender (${x.dazu[0]} fehlt in ${x.ort === "fest" ? "FEST_BILDER" : "BONI_BILDER"})`);
  const k = { ...(szene ? { o: szene.o, m: szene.m, c: szene.c || festRegeln(szene.m), z: szene.z } : {}) }, e = x.kalender || {};
  if (e.ort) k.o = e.ort; if (e.bild) k.m = e.bild; if (e.css) k.c = ((k.c || "") + "\n" + e.css).trim(); if (e.zeit !== undefined) k.z = e.zeit; if (e.hinter) k.g = e.hinter;
  if ((x.css || "").includes(".bt-b .bt-licht{display:none}")) k.h = "b";   // schaltet im Startbild die übrigen Lichter in Turm B aus → im Kalender Turm B dunkel
  for (const s in k) if (k[s] === undefined || k[s] === "") delete k[s];
  if (Object.keys(k).length) KALENDER[x.n] = k;
}

// ---- Im Startbild gilt nur das CSS des einen Stücks des Tages, im Kalender das aller Stücke zugleich. Darum darf kein Stück
// @keyframes eines anderen (oder des gemeinsamen CSS) anders festlegen, und keine seiner Regeln darf – ungebunden, also nicht
// unter .fu-<name> – Teile eines anderen Stücks treffen: Dort liefe sonst die fremde Bewegung.
if (!nur) {
  const KF = /@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*[^{}]*)\}/g, eng = s => s.replace(/\s+/g, "");
  const alle = daten.map(x => { const k = KALENDER[x.n] || {}; return { n: x.n, css: [x.c, k.c].filter(Boolean).join("\n").replace(/\/\*[\s\S]*?\*\//g, ""), m: x.m + (k.m || "") + (k.g || "") }; });
  const kf = new Map();
  for (const s of [{ n: "gemeinsames CSS", css: CSS_ALLE }, ...alle]) for (const [, name, inhalt] of s.css.matchAll(KF)) {
    const da = kf.get(name);
    if (!da) kf.set(name, [s.n, eng(inhalt)]);
    else if (da[0] !== s.n && da[1] !== eng(inhalt)) throw new Error(`@keyframes ${name}: „${da[0]}“ und „${s.n}“ legen sie verschieden fest (im Kalender gelten beide zugleich) – bitte in einem Stück umbenennen`);
  }
  const regeln = css => regelnVon(css.replace(KF, "")).flatMap(r => r.startsWith("@media") ? regelnVon(r.slice(r.indexOf("{") + 1, -1)) : r.startsWith("@") ? [] : [r]);
  const elemente = new Map(alle.map(s => [s.n, [...s.m.matchAll(/class="([^"]*)"/g)].map(t => new Set(t[1].split(/\s+/).filter(Boolean)))]));
  const gleich = new Map(alle.map(s => [s.n, new Set(regeln(s.css).flatMap(r => { const i = r.indexOf("{"); return r.slice(0, i).split(/,(?![^(]*\))/).map(t => t.trim() + eng(r.slice(i))); }))]));
  const wer = new Map();                                                          // Klasse → Stücke, in deren Bild sie vorkommt
  for (const [n, el] of elemente) for (const e of el) for (const c of e) { if (!wer.has(c)) wer.set(c, new Set()); wer.get(c).add(n); }
  for (const s of alle) { const eigen = new RegExp(`\\.fu-${s.n}(?![\\w-])|"${s.n}"`);
    for (const r of regeln(s.css)) { const i = r.indexOf("{");
      for (const sel of r.slice(0, i).split(/,(?![^(]*\))/)) { const t = sel.trim(); if (!t || eigen.test(t)) continue;
        const teile = t.split(/\s*[\s>+~]\s*/).map(z => [...z.replace(/::?[\w-]+(\([^)]*\))?/g, "").matchAll(/\.(fu-[\w-]+)/g)].map(q => q[1])), subjekt = teile[teile.length - 1];
        if (!subjekt.length) continue;
        for (const q of wer.get(subjekt[0]) || []) { if (q === s.n || gleich.get(q).has(t + eng(r.slice(i)))) continue; const el = elemente.get(q);
          if (el.some(e => subjekt.every(c => e.has(c))) && teile.slice(0, -1).flat().every(c => el.some(e => e.has(c))))
            throw new Error(`Fundstück „${s.n}“: die Regel „${t}“ trifft auch Teile von „${q}“ (im Kalender gelten beide zugleich) – bitte unter .fu-${s.n} binden oder die Klasse umbenennen`); } } } }
}

// ---- Jahreskalender: An jedem Werktag (Mo–Fr) des Kalenderjahres erscheint genau ein Fundstück, jedes genau einmal.
// Feste Tage (am) bleiben fest, Jahreszeiten werden beachtet (das Wetter nicht mehr – der Kalender steht vorher fest);
// der Rest wird so verteilt, dass gleiche Bereiche und seltene Stücke möglichst weit auseinanderliegen. Seed = Jahr.
// Der einmal berechnete Plan liegt in werkzeuge/funde/jahresplan-<Jahr>.json und gilt: Was im Kalender schon klebt, bleibt an seinem Tag, auch
// wenn Stücke umgezeichnet oder anders beschrieben werden. Für ein neues Jahr fehlt die Datei – dann wird gerechnet und gespeichert.
const KALENDERJAHR = 2027;
function jahresplan(jahr, liste) {
  const ablage = new URL(`./funde/jahresplan-${jahr}.json`, import.meta.url), namen = new Set(liste.map(x => x.n));
  if (existsSync(ablage)) { const plan = JSON.parse(readFileSync(ablage, "utf8")), fremd = Object.entries(plan).filter(([, n]) => !namen.has(n));
    if (fremd.length) throw new Error(`jahresplan-${jahr}.json nennt Stücke, die es nicht gibt: ${fremd.map(x => x.join(" ")).join(", ")}`); return plan; }
  const plan = planRechnen(jahr, liste); writeFileSync(ablage, "{\n" + Object.keys(plan).sort().map(d => " " + JSON.stringify(d) + ": " + JSON.stringify(plan[d])).join(",\n") + "\n}\n"); return plan;
}
function planRechnen(jahr, liste) {
  const zwei = n => String(n).padStart(2, "0"), tage = [];
  for (let m = 0; m < 12; m++) for (let d = 1; d <= new Date(jahr, m + 1, 0).getDate(); d++) { const wt = new Date(jahr, m, d).getDay();
    if (wt >= 1 && wt <= 5) tage.push({ tag: `${jahr}-${zwei(m + 1)}-${zwei(d)}`, md: `${zwei(m + 1)}-${zwei(d)}`, z: m >= 2 && m <= 4 ? "f" : m >= 5 && m <= 7 ? "s" : m >= 8 && m <= 10 ? "h" : "w", wt, fr13: wt === 5 && d === 13, nr: tage.length }); }
  if (tage.length !== liste.length) console.warn(`Hinweis: ${jahr} hat ${tage.length} Werktage, es gibt ${liste.length} Fundstücke.`);
  const r = zufall(jahr), plan = new Array(tage.length).fill(null);
  const bereich = x => ({ turm: "stadt", boni: "stadt", ferne: "stadt", fern: "stadt", huegel: "stadt", vorn: "himmel", titel: "blatt", unter: "blatt", buehne: "blatt", logo: "blatt", fest: x.p[0].split("-")[0] })[x.o] || x.o;
  const darf = (x, t) => x.a ? x.a.includes(t.md) || (t.fr13 && x.a.includes("fr13")) : x.z.includes(t.z) && x.t.includes(t.wt);
  const abstand = (x, i, pruef) => { let n = 999; for (let k = 0; k < plan.length; k++) if (plan[k] && pruef(plan[k], x)) n = Math.min(n, Math.abs(k - i)); return n; };
  const offen = liste.map(x => ({ x, tage: tage.filter(t => darf(x, t)).length, w: r() })).sort((a, b) => (b.x.a ? 1 : 0) - (a.x.a ? 1 : 0) || a.tage - b.tage || a.w - b.w);
  for (const { x } of offen) {
    let kand = tage.filter(t => !plan[t.nr] && darf(x, t));
    if (!kand.length && x.a) { const erste = tage.find(t => t.md >= x.a.filter(a => a !== "fr13").sort()[0]) || tage[0]; kand = tage.filter(t => !plan[t.nr]).sort((a, b) => Math.abs(a.nr - erste.nr) - Math.abs(b.nr - erste.nr)).slice(0, 1); }
    if (!kand.length) kand = tage.filter(t => !plan[t.nr] && x.z.includes(t.z));
    if (!kand.length) kand = tage.filter(t => !plan[t.nr]);
    if (!kand.length) break;
    let best = null, wert = -1;
    for (const t of kand) { const w = Math.min(abstand(x, t.nr, (y, z) => bereich(y) === bereich(z)), 12) + Math.min(abstand(x, t.nr, (y, z) => y.s > 1 && z.s > 1), 9) * (x.s > 1 ? 1.5 : 0) + r() * 3; if (w > wert) { wert = w; best = t; } }
    plan[best.nr] = x;
  }
  return Object.fromEntries(tage.filter(t => plan[t.nr]).map(t => [t.tag, plan[t.nr].n]));
}

// ---- Läuft im Browser ----
// F: alle Stücke (nur Angaben zur Auswahl, im Entwurfsbau samt Zeichnung m und Regeln c). Die Zeichnung des Tages lädt das Skript nach: docs/funde/<name>.js
// ruft BONI_FUND(name, zeichnung, regeln). V ist die Fassung für die Adressen.
function fundeZeigen(F, CSS, BELEGT, MIT, FLUGZEUG, PLAN, V, HAUS) {
  window.BONI_FUNDSTUECKE = { F, CSS, PLAN, V };                         // für den Fundstück-Kalender (auch ohne Intro)
  let setzen = null, fehlen = 0;
  window.BONI_FUND = (n, m, c) => { const x = F.find(y => y.n === n); if (!x || x.m !== undefined) return; x.m = m; x.c = c; if (setzen && !--fehlen) setzen(); };
  const intro = document.getElementById("intro"); if (!intro || intro.dataset.funde !== undefined) return;
  const q = new URLSearchParams(location.search), D = intro.dataset;
  const tag = D.tag || new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());
  const p = tag.split("-"), dat = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])), t = Math.round(dat / 864e5), wt = dat.getUTCDay() || 7;   // wt: 1 = Montag … 7 = Sonntag
  const at = Math.floor((t + 3) / 7) * 5 + Math.min(wt, 5) - 1;          // Arbeitstag-Nummer: das Wochenende zählt wie der Freitag
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    h ^= h >>> 16; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16; return h >>> 0; };
  const Z = { fruehling: "f", sommer: "s", herbst: "h", winter: "w" }[D.zeit] || "f", W = { sonne: "s", bewoelkt: "b", regen: "r", schnee: "n" }[D.wetter] || "s";
  const md = tag.slice(5), fr13 = wt === 5 && +p[2] === 13;
  const festNamen = (D.fest || "").split(" ").filter(Boolean), belegt = new Set();
  festNamen.forEach(n => (BELEGT[n] || []).forEach(x => belegt.add(x)));
  // Werbeflieger: An manchen Tagen zieht ein kleines Flugzeug ein Banner mit dem Spruch des Tages über den Himmel. Den Spruch
  // schreibt die Redaktion (Feld „flieger“ der Ausgabe → daten/flieger.js); ?spruch=Text zeigt einen beliebigen.
  const spruch = (q.get("spruch") || (window.BONIBLATT_FLIEGER || {})[tag] || "").replace(/\s+/g, " ").trim().slice(0, 40);
  if (spruch) belegt.add("himmel-zug");
  // Jedes Fundstück hat in jedem Durchgang (30, 60 oder 120 Arbeitstage – gewöhnlich, besonders, selten) genau einen Tag,
  // an dem es dran ist; Stücke mit festem Datum (am) nur dann.
  const PERIODE = [0, 30, 60, 120];
  const passt = x => (!window.BONI_PLATZ || window.BONI_PLATZ(x.o, HAUS[x.p[0]])) && x.z.includes(Z) && x.w.includes(W) && x.t.includes(wt) && !x.p.some(pl => belegt.has(pl));
  const anDer = (x, a) => hash(x.n + ":" + Math.floor(a / PERIODE[x.s])) % PERIODE[x.s] === a % PERIODE[x.s];        // ist am Arbeitstag a an der Reihe
  const dran = x => x.a ? x.a.includes(md) || (fr13 && x.a.includes("fr13")) : anDer(x, at) && !anDer(x, at - 1);
  let wahl = [];
  // Freie Plätze: Stücke mit Platz "ufer-*" oder "wasser-*" bekommen heute einen der noch freien Plätze dieser Art
  const PLAETZE = { "ufer-": [["l1", 537], ["l2", 562], ["r1", 717], ["r2", 743]], "wasser-": [["l", 548], ["r", 736]] };
  const pl = x => x.q || x.p, besetzt = n => belegt.has(n) || wahl.some(y => pl(y).includes(n));
  const platzFuer = (x, wunsch) => {
    if (x.p[0].slice(-2) !== "-*") return wunsch || !x.p.some(besetzt);
    const art = x.p[0].slice(0, -1), frei = PLAETZE[art].filter(s => !besetzt(art + s[0]));
    const s = wunsch ? PLAETZE[art].find(s => art + s[0] === wunsch) || PLAETZE[art][0] : frei[hash(x.n + "@" + at) % frei.length];
    if (!s) return false; x.q = [art + s[0]].concat(x.p.slice(1)); x.dx = s[1]; return true;
  };
  // ?fund=angler,gassi zeigt bestimmte Stücke; angler@ufer-r2 = an diesem Platz, gassi@spiegel = gespiegelt
  if (q.has("fund")) q.get("fund").split(",").forEach(w => { const t = w.split("@"), x = F.find(y => y.n === t[0]); if (!x) return; platzFuer(x, t[1] === "spiegel" ? "" : t[1] || " "); x.gespiegelt = t[1] === "spiegel"; wahl.push(x); });
  else if (PLAN && PLAN[wt > 5 ? new Date(dat - (wt - 5) * 864e5).toISOString().slice(0, 10) : tag]) {
    // Jahreskalender: genau das Fundstück dieses Werktags (am Wochenende das vom Freitag)
    const x = F.find(y => y.n === PLAN[wt > 5 ? new Date(dat - (wt - 5) * 864e5).toISOString().slice(0, 10) : tag]);
    if (x) { if (x.p[0].slice(-2) === "-*" && !platzFuer(x)) platzFuer(x, " "); x.gespiegelt = x.sp && hash(x.n + "~" + at) % 2 === 1; wahl.push(x); }
  } else {
    // außerhalb des Kalenderjahres: ebenfalls nur eines am Tag, reihum
    const festtag = festNamen.some(n => n !== "schneemann"), max = 1, min = 1;
    const kann = F.filter(passt), rang = x => hash(x.n + "/" + at);
    // höchstens zwei Stücke aus demselben Bereich (Ufer, Wasser, Himmel, Stadt mit Türmen, Hügel, Blatt), damit es sich verteilt
    const bereich = x => ({ turm: "stadt", boni: "stadt", ferne: "huegel", fern: "huegel", titel: "blatt", unter: "blatt", buehne: "blatt", logo: "blatt", fest: x.p[0].split("-")[0] })[x.o] || x.o;
    const nimm = x => { if (wahl.length < max && !wahl.includes(x) && wahl.filter(y => bereich(y) === bereich(x)).length < 2 && platzFuer(x)) { x.gespiegelt = x.sp && hash(x.n + "~" + at) % 2 === 1; wahl.push(x); } };
    kann.filter(dran).sort((a, b) => (b.a ? 9 : b.s) - (a.a ? 9 : a.s) || rang(a) - rang(b)).forEach(nimm);
    kann.filter(x => !x.a && x.s === 1 && !wahl.includes(x) && !anDer(x, at - 1)).sort((a, b) => rang(a) - rang(b)).forEach(x => { if (wahl.length < min) nimm(x); });
  }
  D.funde = wahl.map(x => x.n).join(" ");
  if (wahl.some(x => pl(x).includes("wasser-r"))) { const s = intro.querySelector(".i-schiff"); if (s) s.remove(); }      // Platz für das Stück: Das Ausflugsschiff bleibt heute im Hafen
  window.BONI_FUNDE = { heute: wahl.map(x => x.n), alle: F.map(x => x.n) };
  if (!wahl.length && !spruch) return;
  setzen = () => {
  const stil = document.createElement("style"); stil.textContent = CSS + wahl.map(x => x.c || "").join("\n"); document.head.appendChild(stil);
  const NS = "http://www.w3.org/2000/svg", welt = intro.querySelector(".i-welt"), buehne = intro.querySelector(".intro-buehne"), titel = intro.querySelector(".i-titel");
  const LAGEN = ["stadt", "turm", "ufer", "wasser", "huegel", "ferne", "fern"];      // liegen als eigene Zeichnung über dem Bild der Lage (BONI_LEBEN im Intro)
  const amTitel = [], GROSS = { ufer: 1.3, wasser: 1.3 }, MITTE = { "ufer-l1": 537, "ufer-l2": 562, "ufer-r1": 717, "ufer-r2": 743, "wasser-l": 548, "wasser-r": 736 };
  // Ins Bild rücken: Auf schmalen Bildschirmen (Handy, Hochformat) liegt ein Teil der Plätze am Ufer und auf dem Wasser
  // außerhalb des Fensters. Was dort steht oder hin- und hergeht, rückt dann gerade so weit zur Mitte, dass es ganz zu
  // sehen ist – am Ufer höchstens bis an den Dom des Logos. Durchfahrende Stücke (fu-fahrt) brauchen das nicht.
  const ruecker = [];
  const ruecken = () => { const stil = getComputedStyle(intro), uf = parseFloat(stil.getPropertyValue("--uf")) || 1, nah = (parseFloat(stil.getPropertyValue("--nah")) || 1) * uf;      // --uf: Ufer-Stücke im Verhältnis zur Stadt
    ruecker.forEach(r => { const svg = r.g.ownerSVGElement, breite = parseFloat(getComputedStyle(svg).width) || 0; if (!breite) return;
      const k = breite / 1280 * (r.ufer ? uf : 1), halb = innerWidth / 2 / k, rand = r.ufer ? 4.5 : 5;
      let a = r.von, b = r.bis; if (a === undefined) { let q; try { q = r.innen.getBBox(); } catch (e) { return; } if (!q.width) return; a = r.cx + (q.x - r.cx) * r.k; b = r.cx + (q.x + q.width - r.cx) * r.k; }
      if (r.g.hasAttribute("transform")) { const t = a; a = 1280 - b; b = 1280 - t; }                 // gespiegelt
      const links = (a + b) / 2 < 640, frei = r.ufer ? (links ? [640 - halb + rand, 638 - 31 / nah] : [642 + 35 / nah, 640 + halb - rand]) : [640 - halb + rand, 640 + halb - rand];
      let d = 0; if (a < 640 - halb + rand || b > 640 + halb - rand) d = b - a > frei[1] - frei[0] ? (frei[0] + frei[1]) / 2 - (a + b) / 2 : a < frei[0] ? frei[0] - a : b > frei[1] ? frei[1] - b : 0;
      r.innen.setAttribute("transform", "translate(" + ((r.g.hasAttribute("transform") ? -d : d) / r.k).toFixed(2) + " 0)"); }); };
  wahl.forEach(x => {
    if (x.o === "fest") { D.fest = ((D.fest || "") + " " + x.x.join(" ")).trim(); if (window.BONI_FEST) window.BONI_FEST(); return; }
    if (LAGEN.includes(x.o)) { const g = document.createElementNS(NS, "g"); g.setAttribute("class", "fu fu-" + x.n); const innen = '<g class="fu-rueck">' + (x.dx ? '<g transform="translate(' + x.dx + ' 0)">' + x.m + "</g>" : x.m) + "</g>", k = GROSS[x.o];
      // Vordergrund größer: um den Standpunkt des Stücks (Platzmitte, Boden bzw. Wasserlinie), damit nichts verrutscht.
      // Was hin- und hergeht, wird um die Mitte seiner Strecke vergrößert (sonst wandert die Strecke nach außen).
      const hh = /fu-hinher"[^>]*--a:([-0-9.]+)px;--b:([-0-9.]+)px/.exec(x.m), strecke = hh && [+hh[1], +hh[2]].sort((a, b) => a - b);
      const cx = k ? x.dx || (strecke ? (strecke[0] + strecke[1]) / 2 : MITTE[pl(x)[0]] || 640) : 0;
      if (k) { const cy = x.o === "ufer" ? 58.4 : 0; g.innerHTML = '<g transform="translate(' + (cx * (1 - k)).toFixed(2) + " " + (cy * (1 - k)).toFixed(2) + ") scale(" + k + ')">' + innen + "</g>"; } else g.innerHTML = innen;
      if (x.gespiegelt) g.setAttribute("transform", "translate(1280 0) scale(-1 1)");
      // Auf einem Dach: hängt an seinem Gebäude und wandert in den Tagesansichten mit ihm mit (BONI_ORT im Intro)
      const haus = x.o === "stadt" && HAUS[pl(x)[0]], halter = haus ? document.createElementNS(NS, "g") : g; if (haus) { halter.setAttribute("data-haus", haus); halter.appendChild(g); }
      window.BONI_LEBEN(x.o).appendChild(halter); if (haus && window.BONI_ORT) window.BONI_ORT();
      if (k && !/fu-fahrt/.test(x.m)) { const r = { g, innen: g.querySelector(".fu-rueck"), ufer: x.o === "ufer", k, cx };
        if (strecke) { let q = { x: -8, width: 16 }; try { q = g.querySelector(".fu-hinher").getBBox(); } catch (e) { /* noch nicht gezeichnet */ } const w = Math.max(Math.abs(q.x), Math.abs(q.x + q.width)), ab = x.dx || 0;      // mit Platz (dx) zählt die Strecke ab dem Platz
          r.von = cx + (ab + strecke[0] - w - cx) * k; r.bis = cx + (ab + strecke[1] + w - cx) * k; }
        ruecker.push(r); }
      return; }
    const d = document.createElement(x.o === "titel" || x.o === "unter" ? "span" : "div"); d.setAttribute("aria-hidden", "true");
    if (x.o === "logo") {                                              // eigene Lage über dem Logo (wandert und schrumpft mit ihm)
      d.className = "i-l fu-logo fu-" + x.n; d.innerHTML = '<svg viewBox="0 0 128 128">' + x.m + "</svg>";
      const logo = intro.querySelector(".i-logo"); logo.insertBefore(d, logo.querySelector(".i-vogel")); return;
    }
    d.className = (x.o === "titel" ? "fu-t fu-" : "fu-w fu-") + x.n; d.innerHTML = x.m.replace("{{TAG}}", p[2] + "." + p[1] + "." + p[0]);
    if (x.o === "himmel") welt.insertBefore(d, welt.querySelector(".i-huegel"));
    else if (x.o === "vorn") welt.insertBefore(d, welt.querySelector(".i-boden"));
    else if (x.o === "buehne") buehne.insertBefore(d, buehne.querySelector(".i-nieder"));
    else if (x.o === "unter") intro.querySelector(".i-unter").appendChild(d);
    else if (x.o === "titel") { titel.appendChild(d); amTitel.push([d, x.x || 0]); }
  });
  if (ruecker.length) { ruecken(); addEventListener("resize", ruecken); addEventListener("load", ruecken); }
  if (spruch) {
    const d = document.createElement("div"); d.className = "fu-w fu-spruchflieger"; d.setAttribute("aria-hidden", "true");
    d.innerHTML = '<div class="fu-h fu-spruch" style="--l:50%;--lb:50%;--t:-58%;--tb:-26%;--fx:0vw"><div class="fu-sp-flug fu-weg"><svg viewBox="0 0 120 17"><g class="fu-sp-tuch"><path class="fu-sp-stoff"/><text x="7" y="10.2"></text></g><path class="fu-sp-seil"/><g class="fu-sp-fz">' + FLUGZEUG + "</g></svg></div></div>";
    const text = d.querySelector("text"); text.textContent = spruch;
    welt.insertBefore(d, welt.querySelector(".i-huegel"));
    // Das Banner wird so lang wie der Text (nachmessen, sobald die Schrift geladen ist)
    const messen = () => { let w = 0; try { w = text.getComputedTextLength(); } catch (e) { /* noch nicht sichtbar */ } if (!w) w = spruch.length * 3.1;
      const W = Math.ceil(w + 13);
      d.querySelector(".fu-sp-stoff").setAttribute("d", "M0 3.4Q" + W * .25 + " 2 " + W * .5 + " 3.4T" + W + " 3.4V13.2Q" + W * .75 + " 14.6 " + W * .5 + " 13.2T0 13.2L2.6 8.3Z");
      d.querySelector(".fu-sp-seil").setAttribute("d", "M" + W + " 8.3H" + (W + 3));
      d.querySelector(".fu-sp-fz").setAttribute("transform", "translate(" + (W - 74) + " 0)");
      d.querySelector("svg").setAttribute("viewBox", "0 0 " + (W + 25) + " 17"); d.firstChild.style.setProperty("--n", W + 25); };
    messen(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(messen);
    D.spruch = spruch;
  }
  // Am Titel: an einen Buchstaben heften (dazu = Nummer des Buchstabens, 0 = M … 15 = letztes t); Maße in em der Titelschrift
  const heften = () => { const fs = parseFloat(getComputedStyle(titel).fontSize), bs = titel.querySelectorAll("i");
    amTitel.forEach(([d, nr]) => { const b = bs[nr]; if (!b) return; d.style.setProperty("--tl", ((b.offsetLeft + b.offsetWidth / 2) / fs).toFixed(3) + "em"); d.style.setProperty("--tt", (b.offsetTop / fs).toFixed(3) + "em"); d.style.setProperty("--tb", (b.offsetWidth / fs).toFixed(3) + "em"); d.style.setProperty("--tw", (titel.offsetWidth / fs).toFixed(3) + "em"); }); };
  if (amTitel.length) { heften(); addEventListener("resize", heften); addEventListener("load", heften); if (document.fonts && document.fonts.ready) document.fonts.ready.then(heften); }
  };
  const ohne = wahl.filter(x => x.o !== "fest" && x.m === undefined); fehlen = ohne.length;
  if (!fehlen) setzen(); else ohne.forEach(x => window.BONI_NACHLADEN("funde/" + x.n + ".js?v=" + V));
}

// ---- Ausgabe ----
if (process.argv.includes("--liste")) {
  for (const m of MODULE) { const l = daten.filter((x, i) => funde[i].modul === m); if (l.length) console.log(`${m} (${l.length}): ` + l.map(x => x.n + (x.s > 1 ? "*".repeat(x.s - 1) : "")).join(", ")); }
  console.log(`${daten.length} Fundstücke (* besonders, ** selten)`);
} else if (arg("blatt")) {
  // Prüfblatt: alle Fundstücke eines Moduls groß nebeneinander (docs/_blatt-<modul>.html?t=5 – t = Sekunde, an der alle Bewegungen anhalten)
  const hinter = { ufer: `<rect x="-99" y="0" width="2999" height="58.4" fill="#c9c0b3"/><rect x="-99" y="57.95" width="2999" height=".5" fill="#8fc474"/><rect x="-99" y="58.4" width="2999" height="9" fill="#a8a092"/>`,
    wasser: `<rect x="-99" y="-99" width="2999" height="99" fill="#f3e2d8"/><rect x="-99" y="0" width="2999" height="99" fill="#c9dfee"/>`, huegel: `<rect x="-99" y="-99" width="2999" height="299" fill="#cfe3bf"/>` };
  const zellen = daten.filter(x => !["fest", "boni"].includes(x.o)).map(x => {
    const svg = ["ufer", "wasser", "stadt", "turm", "fern", "ferne", "huegel"].includes(x.o);
    return `<figure data-o="${x.o}"><figcaption>${x.n} · ${x.o} · ${x.z}/${x.w}${x.s > 1 ? " · " + "★".repeat(x.s - 1) : ""}</figcaption>` + (svg ? `<svg class="band">${hinter[x.o] || `<rect x="-99" y="-99" width="2999" height="299" fill="#f6e6dc"/>`}<g class="fu-${x.n}">${x.m}</g></svg>` : x.o === "logo" ? `<svg viewBox="0 0 128 128">${x.m}</svg>` : `<div class="frei fu-${x.n}">${x.m}</div>`) + `</figure>`;
  }).join("");
  const seite = `<!doctype html><meta charset="utf-8"><title>Fundstücke ${nur || ""}</title><style>
body{margin:0;background:#2b2b2b;display:grid;grid-template-columns:repeat(${arg("spalten") || 6},1fr);gap:3px;font:12px system-ui}
figure{margin:0;background:#f6e6dc;position:relative;aspect-ratio:3/2;overflow:hidden}figcaption{position:absolute;z-index:3;left:0;top:0;padding:1px 5px;background:rgba(0,0,0,.6);color:#fff}
svg.band{position:absolute;inset:0;width:100%;height:100%}.frei{position:absolute;inset:14% 6% 4%;--L:300px;--p:0;--e:0;font:760 60px/1 Georgia,serif}
.frei .fu-h{position:static;width:100%;translate:none}.frei .fu-b,.frei .fu-u{position:static;width:60%}.frei svg{max-height:100%}.frei>svg{position:static;width:60%;height:auto}
@keyframes i-ein{from{opacity:0}}@keyframes i-drehen{to{transform:rotate(360deg)}}
${CSS_ALLE}.fu-fahrt,.fu-hinher,.fu-weg{animation:none!important;translate:0 0!important;rotate:0deg!important;scale:1!important;opacity:1!important}.fu-hinher{translate:var(--a,0px) 0!important}
${daten.map(x => x.c).join("\n")}</style>${zellen}
<script>
for (const s of document.querySelectorAll("svg.band")) { const g = s.lastElementChild, b = g.getBBox(), r = 1.2; let w = Math.max(b.width + 2 * r, 9), h = Math.max(b.height + 2 * r, 6);
  if (w / h > 1.5) h = w / 1.5; else w = h * 1.5; s.setAttribute("viewBox", [b.x + b.width / 2 - w / 2, b.y + b.height / 2 - h / 2, w, h].join(" ")); }
const t = parseFloat(new URLSearchParams(location.search).get("t") || "5");
addEventListener("load", () => { for (const a of document.getAnimations()) { a.pause(); a.currentTime = t * 1000; } });
</script>`;
  writeFileSync(`docs/_blatt-${nur || "alle"}.html`, seite); console.log(`docs/_blatt-${nur || "alle"}.html: ${daten.length} Fundstücke`);
} else if (arg("plan")) {
  // Probelauf ohne Browser: was erscheint an den Tagen eines Monats (bei Sonne, ohne Festmotive)
  const [j, mo] = arg("plan").split("-").map(Number), wetter = arg("wetter") || "sonne";
  for (let d = 1; d <= new Date(j, mo, 0).getDate(); d++) {
    const tag = `${j}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`, ds = { tag, zeit: mo >= 3 && mo <= 5 ? "fruehling" : mo >= 6 && mo <= 8 ? "sommer" : mo >= 9 && mo <= 11 ? "herbst" : "winter", wetter, fest: "" };
    globalThis.window = {}; globalThis.location = { search: "" };
    globalThis.document = { getElementById: () => ({ dataset: ds, querySelector: () => null }), createElement: () => { throw 0; } };
    try { fundeZeigen(daten, "", BELEGT, MIT, "", nur ? null : jahresplan(KALENDERJAHR, daten), ""); } catch { /* ohne Browser endet der Lauf nach der Auswahl */ }
    console.log(tag, ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"][new Date(j, mo - 1, d).getDay()], ds.funde);
  }
} else {
  const schreibe = (datei, inhalt) => { if (existsSync(datei) && readFileSync(datei, "utf8") === inhalt) return; writeFileSync(datei + ".neu", inhalt); renameSync(datei + ".neu", datei); };
  const plan = nur ? null : jahresplan(KALENDERJAHR, daten), stueck = x => `BONI_FUND(${JSON.stringify(x.n)},${JSON.stringify(x.m)},${JSON.stringify(x.c)});\n`;
  const fassung = createHash("sha1").update(daten.map(stueck).join("")).digest("hex").slice(0, 8);
  // Entwurf (--nur=…): alles in einer Datei; sonst nur die Angaben zur Auswahl, die Zeichnungen stehen einzeln in docs/funde/
  const angaben = nur ? daten : daten.map(({ m, c, ...x }) => x);
  const js = `/* Mainzer Boniblatt – Fundstücke des Tages. Erzeugt von werkzeuge/intro-funde.mjs, nicht von Hand ändern. */\n(${fundeZeigen.toString()})(${JSON.stringify(angaben)},${JSON.stringify(CSS_ALLE.trim())},${JSON.stringify(BELEGT)},${JSON.stringify(MIT)},${JSON.stringify(FLUGZEUG)},${JSON.stringify(plan)},${JSON.stringify(fassung)},${JSON.stringify(HAUS)});\n`;
  schreibe(nur ? `docs/_funde-${nur}.js` : "docs/intro-funde.js", js);
  console.log(`${nur ? `docs/_funde-${nur}.js` : "docs/intro-funde.js"}: ${daten.length} Fundstücke, ${js.length} Zeichen`);
  if (!nur) {
    mkdirSync("docs/funde", { recursive: true });
    const dateien = new Map(daten.filter(x => x.o !== "fest").map(x => [x.n + ".js", stueck(x)]));
    for (let m = 1; m <= 12; m++) { const mm = String(m).padStart(2, "0"), namen = new Set(Object.entries(plan).filter(([t]) => t.slice(5, 7) === mm).map(([, n]) => n)); dateien.set(`monat-${mm}.js`, daten.filter(x => namen.has(x.n)).map(stueck).join("")); }
    for (const d of readdirSync("docs/funde")) if (!dateien.has(d)) rmSync("docs/funde/" + d);
    for (const [d, t] of dateien) schreibe("docs/funde/" + d, t);
    const gr = [...dateien].filter(([d]) => !d.startsWith("monat-")).map(([d, t]) => [d, t.length]).sort((a, b) => b[1] - a[1]);
    console.log(`docs/funde/: ${gr.length} Zeichnungen, im Mittel ${(gr.reduce((a, x) => a + x[1], 0) / gr.length / 1024).toFixed(1)} KB, größte ${gr.slice(0, 3).map(x => x[0] + " " + (x[1] / 1024).toFixed(1)).join(", ")}`);
  }
  if (!nur) {                                                      // nur zum vollständigen Bau: Bilder für den Fundstück-Kalender
    // H: der ferne Hügel (x 600…780) als Umriss – Hintergrund der Stücke dort (Schafe, Hirsch, Windräder …); S: Fassung der Szenenbilder (Kulisse der Großansicht)
    const H = "M600 61" + Array.from({ length: 91 }, (_, i) => `L${600 + i * 2} ${f(huegelFern(600 + i * 2))}`).join("") + "L780 61Z";
    const kal = `/* Mainzer Boniblatt – Bilder für den Fundstück-Kalender (docs/kalender.html). Erzeugt von werkzeuge/intro-funde.mjs, nicht von Hand ändern. */\nwindow.BONI_KALENDER = ${JSON.stringify({ B: KALENDER, T: TUERME_RAHMEN, H, F: LAUBFARBEN, S: szeneFassung() })};\n`;
    for (const [datei, inhalt] of [["docs/kalender-bilder.js", kal], ["docs/bilder/kalender-tuerme.svg", TUERME_BILD], ["docs/bilder/kalender-tuerme-b.svg", TUERME_BILD_B]]) { writeFileSync(datei + ".neu", inhalt); renameSync(datei + ".neu", datei); }
    console.log(`docs/kalender-bilder.js: ${Object.keys(KALENDER).length} Stücke mit eigenem Kalenderbild oder -zeitpunkt, ${kal.length} Zeichen`);
  }
}
