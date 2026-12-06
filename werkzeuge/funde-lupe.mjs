#!/usr/bin/env node
// Lupe für die Fundstücke: zeigt jedes Stück so, wie es im echten Startbild steht – stark vergrößert und als Bildfolge
// (mehrere Zeitpunkte seiner Bewegung nebeneinander). Braucht Chrome; schreibt nur Bilder, ändert nichts an der Seite.
//   node werkzeuge/funde-lupe.mjs angler,kiosk            → Bildfolgen dieser Stücke
//   node werkzeuge/funde-lupe.mjs --modul=wasser          → alle Stücke eines Moduls
//   node werkzeuge/funde-lupe.mjs --alle                  → alle
// Schalter: --ziel=Ordner (Standard docs/_lupe) · --zeiten=0,.15,.4,1,2.5,6 (Sekunden nach dem Auftakt) · --je=5 (Stücke je Blatt)
//           --breite=1280 --hoehe=800 (Fenster) · --szene (zusätzlich das ganze Startbild klein dazu; --szenemass=.3 Maßstab, --szeneaus=x,y,b,h Ausschnitt) · --wetter=herbst-regen
// Vorher node werkzeuge/intro-funde.mjs ausführen – die Lupe zeigt, was in docs/intro-funde.js steht.
import { createServer } from "node:http";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { extname, join, resolve } from "node:path";
import { tmpdir } from "node:os";

const arg = (n, d) => { const a = process.argv.find(a => a.startsWith(`--${n}=`)); return a ? a.split("=").slice(1).join("=") : d; };
const hat = n => process.argv.includes(`--${n}`);
const DOCS = resolve("docs"), ZIEL = resolve(arg("ziel", "docs/_lupe"));
const ZEITEN = arg("zeiten", "0,.15,.4,1,2.5,6").split(",").map(Number), JE = +arg("je", 5), B = +arg("breite", 1280), H = +arg("hoehe", 800), START = +arg("start", 9);
const MODULE = ["himmel", "stadt", "tuerme", "ufer-leute", "ufer-szenen", "wasser", "blatt", "neu-ufer", "neu-wasser", "neu-himmel"];

// ---- Welche Stücke?
const alle = [];
for (const m of MODULE) for (const x of (await import(`./funde/${m}.mjs?${Date.now()}`)).default) alle.push({ ...x, modul: m });
const namen = process.argv.slice(2).filter(a => !a.startsWith("--")).join(",").split(",").filter(Boolean);
const wahl = hat("alle") ? alle : arg("modul") ? alle.filter(x => x.modul === arg("modul")) : namen.map(n => alle.find(x => x.n === n) || (console.warn("unbekannt:", n), null)).filter(Boolean);
if (!wahl.length) { console.log("Keine Stücke gewählt (Namen, --modul=… oder --alle)."); process.exit(1); }

// ---- Kleiner Dateiserver für docs/
const TYP = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".ico": "image/x-icon" };
const server = createServer(async (req, res) => {
  try { let p = decodeURIComponent(req.url.split("?")[0]); if (p.endsWith("/")) p += "index.html";
    const datei = join(DOCS, p); if (!datei.startsWith(DOCS)) throw 0;
    const inhalt = await readFile(datei);
    res.writeHead(200, { "content-type": TYP[extname(datei)] || "application/octet-stream", "cache-control": "no-store" }); res.end(inhalt);
  } catch { if (!res.headersSent) res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, "127.0.0.1", r));
const ORT = `http://127.0.0.1:${server.address().port}`;

// ---- Chrome fernsteuern
const CHROME = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/google-chrome", "/usr/bin/chromium"].find(p => p && existsSync(p));
if (!CHROME) { console.error("Kein Chrome gefunden (Umgebungsvariable CHROME setzen)."); process.exit(1); }
const profil = join(tmpdir(), "boni-lupe-" + process.pid);
const chrome = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profil}`, `--window-size=${B},${H}`, "--hide-scrollbars", "--no-first-run", "--disable-extensions", "--force-device-scale-factor=1", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const wsAdresse = await new Promise((ok, nein) => { let t = ""; chrome.stderr.on("data", d => { t += d; const m = t.match(/DevTools listening on (ws:\S+)/); if (m) ok(m[1]); }); setTimeout(() => nein(new Error("Chrome antwortet nicht")), 20000); });
const ws = new WebSocket(wsAdresse); await new Promise(r => ws.addEventListener("open", r));
let nr = 0; const offen = new Map(), lauscher = [];
ws.addEventListener("message", e => { const m = JSON.parse(e.data); if (m.id && offen.has(m.id)) { const [ok, nein] = offen.get(m.id); offen.delete(m.id); m.error ? nein(new Error(m.error.message)) : ok(m.result); } else lauscher.forEach(f => f(m)); });
const ruf = (method, params = {}, sessionId) => new Promise((ok, nein) => { const id = ++nr; offen.set(id, [ok, nein]); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const warteAuf = (name, sessionId, ms = 20000) => new Promise((ok, nein) => { const f = m => { if (m.method === name && m.sessionId === sessionId) { lauscher.splice(lauscher.indexOf(f), 1); ok(m.params); } }; lauscher.push(f); setTimeout(() => nein(new Error("Zeit abgelaufen: " + name)), ms); });
async function tab(b, h) { const { targetId } = await ruf("Target.createTarget", { url: "about:blank" }); const { sessionId } = await ruf("Target.attachToTarget", { targetId, flatten: true });
  await ruf("Page.enable", {}, sessionId); await ruf("Emulation.setDeviceMetricsOverride", { width: b, height: h, deviceScaleFactor: 1, mobile: false }, sessionId);
  return { id: targetId, s: sessionId, js: async (code) => { const r = await ruf("Runtime.evaluate", { expression: code, awaitPromise: true, returnByValue: true }, sessionId); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; },
    geh: async url => { const fertig = warteAuf("Page.loadEventFired", sessionId); await ruf("Page.navigate", { url }, sessionId); await fertig; },
    bild: async clip => (await ruf("Page.captureScreenshot", { format: "png", clip, captureBeyondViewport: false }, sessionId)).data,
    zu: () => ruf("Target.closeTarget", { targetId }) }; }

// ---- Im Startbild: wo ist das Stück gerade? (Rahmen um alles Gezeichnete)
const RAHMEN = `(sel => { let l = 1e9, t = 1e9, r = -1e9, b = -1e9, n = 0;
  for (const wurzel of document.querySelectorAll(sel)) for (const e of [wurzel, ...wurzel.querySelectorAll("*")]) {
    if (!(e instanceof SVGGeometryElement || e instanceof SVGTextElement || (e instanceof HTMLElement && !e.children.length && getComputedStyle(e).backgroundImage !== "none"))) continue;
    let sicht = true; for (let p = e; p && p !== document.body; p = p.parentElement) { const s = getComputedStyle(p); if (s.display === "none" || s.visibility === "hidden" || +s.opacity < .03) { sicht = false; break; } }
    if (!sicht) continue; const q = e.getBoundingClientRect(); if (!q.width && !q.height) continue; if (q.width > innerWidth * 1.6) continue;
    l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); n++; }
  return n ? [l, t, r, b] : null; })`;
const ZEIT = ms => `for (const a of document.getAnimations()) { try { a.pause(); a.currentTime = ${ms}; } catch (e) {} }`;
const JAHR = { f: "fruehling", s: "sommer", h: "herbst", w: "winter" }, WETTER = { s: "sonne", b: "bewoelkt", r: "regen", n: "schnee" };
const auswahl = x => x.ort === "fest" ? x.dazu.map(d => `.f-${d}`).join(",") : x.ort === "boni" ? x.dazu.map(d => `.bt-${d}, .b-${d}, [class*="${d}"]`).join(",") : `.fu-${x.n}`;

await mkdir(ZIEL, { recursive: true });
const seite = await tab(B, H), streifen = [];
for (const x of wahl) {
  const z = (x.zeit || "fshw"), w = (x.wetter || "sb"), lage = arg("wetter") || `${JAHR[z.includes("s") ? "s" : z[0]]}-${WETTER[w[0]]}`;
  await seite.geh(`${ORT}/index.html?intro&fest=aus&boni=kaffee&fund=${x.n}&wetter=${lage}&zeit=0`);
  await seite.js(`(document.fonts && document.fonts.ready || Promise.resolve()).then(() => new Promise(r => setTimeout(r, 250)))`);
  const sel = auswahl(x), bilder = [], rahmen = [];
  // Das Logo steht vor der Promenade – für die Bildfolge wird es ausgeblendet (mit --logo bleibt es), im Szenenbild ist es immer da
  await seite.js(`document.documentElement.insertAdjacentHTML("beforeend", "<style id=lupe-logo>.i-traeger{visibility:hidden!important}</style>")`);
  if (hat("logo")) await seite.js(`document.getElementById("lupe-logo").remove()`);
  for (const t of ZEITEN) { await seite.js(ZEIT((START + t) * 1000)); rahmen.push(await seite.js(`${RAHMEN}(${JSON.stringify(sel)})`)); }
  const gueltig = rahmen.filter(Boolean);
  if (!gueltig.length) { console.warn(`${x.n}: nichts zu sehen (${sel})`); streifen.push({ x, lage, bilder: [], hinweis: "nichts zu sehen" }); continue; }
  // gleicher Ausschnitt für alle Bilder, wenn das Stück am Ort bleibt; sonst fährt der Ausschnitt mit
  const bw = Math.max(...gueltig.map(q => q[2] - q[0])), bh = Math.max(...gueltig.map(q => q[3] - q[1]));
  const ges = [Math.min(...gueltig.map(q => q[0])), Math.min(...gueltig.map(q => q[1])), Math.max(...gueltig.map(q => q[2])), Math.max(...gueltig.map(q => q[3]))];
  const bleibt = ges[2] - ges[0] < bw * 1.9 + 12 && ges[3] - ges[1] < bh * 1.9 + 12;
  const rand = Math.max(5, Math.min(bw, bh) * .22), aw = (bleibt ? ges[2] - ges[0] : bw) + 2 * rand, ah = (bleibt ? ges[3] - ges[1] : bh) + 2 * rand;
  const mass = Math.max(Math.min(230 / aw, 200 / ah, 14), Math.min(2.6, 760 / aw, 420 / ah));
  for (let i = 0; i < ZEITEN.length; i++) { const q = rahmen[i]; if (!q) { bilder.push(null); continue; }
    const cx = bleibt ? (ges[0] + ges[2]) / 2 : (q[0] + q[2]) / 2, cy = bleibt ? (ges[1] + ges[3]) / 2 : (q[1] + q[3]) / 2;
    if (hat("nurmass") || cx < -aw / 2 || cx > B + aw / 2 || cy < -ah / 2 || cy > H + ah / 2) { bilder.push(null); continue; }
    await seite.js(ZEIT((START + ZEITEN[i]) * 1000));
    bilder.push({ png: await seite.bild({ x: cx - aw / 2, y: cy - ah / 2, width: aw, height: ah, scale: mass }), ort: `${Math.round(cx)}/${Math.round(cy)}` }); }
  let szene = null; if (hat("szene")) { await seite.js(`document.getElementById("lupe-logo")?.remove()`); await seite.js(ZEIT(START * 1000)); const [ax, ay, aw2, ah2] = arg("szeneaus", `0,0,${B},${H}`).split(",").map(Number); szene = await seite.bild({ x: ax, y: ay, width: aw2, height: ah2, scale: +arg("szenemass", .3) }); }
  // wie viel davon liegt im Fenster? (für den Blick aufs Handy: --breite=390 --hoehe=800)
  const im = gueltig.map(q => Math.max(0, Math.min(q[2], B) - Math.max(q[0], 0)) * Math.max(0, Math.min(q[3], H) - Math.max(q[1], 0)) / Math.max(1, (q[2] - q[0]) * (q[3] - q[1])));
  streifen.push({ x, lage, bilder, szene, gross: `${Math.round(bw)}×${Math.round(bh)} px`, mass, im: Math.max(...im), ges: ges.map(Math.round), bw: Math.round(bw), bh: Math.round(bh) });
  process.stdout.write(".");
}
await seite.zu();
await writeFile(join(ZIEL, "mass.json"), JSON.stringify(Object.fromEntries(streifen.map(s => [s.x.n, { modul: s.x.modul, ort: s.x.ort, platz: s.x.platz, b: s.bw, h: s.bh, rahmen: s.ges, imBild: s.im === undefined ? 0 : +s.im.toFixed(2) }])), null, 1));
if (hat("nurmass")) { console.log(join(ZIEL, "mass.json")); ws.close(); chrome.kill(); server.close(); setTimeout(() => rm(profil, { recursive: true, force: true }).catch(() => {}).finally(() => process.exit(0)), 400); await new Promise(() => {}); }

// ---- Blätter zusammensetzen
const blatt = await tab(1560, 900), dateien = [];
for (let i = 0; i < streifen.length; i += JE) {
  const teil = streifen.slice(i, i + JE);
  const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#22201e;font:13px/1.2 system-ui;color:#fff;width:1560px}
.z{display:flex;flex-wrap:wrap;gap:3px;align-items:flex-start;padding:3px 3px 0}.z b{flex:0 0 100%;display:none}.k{font-weight:600;padding:5px 6px 2px;color:#ffd9a0}.k i{font-style:normal;font-weight:400;color:#bdb6ad}
.b{position:relative;background:#444}.b img{display:block}.b span{position:absolute;left:0;bottom:0;background:rgba(0,0,0,.55);font-size:10px;padding:0 3px}.leer{width:120px;height:80px;display:grid;place-items:center;color:#999;background:#333}</style>`
    + teil.map(s => `<div class="k">${s.x.n} <i>· ${s.x.modul} · ${s.x.ort} · ${s.lage} · ${s.gross || ""}${s.mass ? " · ×" + s.mass.toFixed(1) : ""}${s.x.stufe > 1 ? " · " + "★".repeat(s.x.stufe - 1) : ""}${s.hinweis ? " · " + s.hinweis : ""}</i></div><div class="z">`
      + s.bilder.map((b, k) => b ? `<div class="b"><img src="data:image/png;base64,${b.png}"><span>+${ZEITEN[k]} s · ${b.ort}</span></div>` : `<div class="leer">+${ZEITEN[k]} s<br>nicht im Bild</div>`).join("")
      + (s.szene ? `<div class="b"><img src="data:image/png;base64,${s.szene}"></div>` : "") + `</div>`).join("") + `<div style="height:4px"></div>`;
  const name = teil.length === 1 ? teil[0].x.n : `${arg("modul") || (hat("alle") ? "alle" : "wahl")}-${String(i / JE + 1).padStart(2, "0")}`;
  await writeFile(join(ZIEL, "_blatt.html"), html);
  await ruf("Emulation.setDeviceMetricsOverride", { width: 1560, height: 200, deviceScaleFactor: 1, mobile: false }, blatt.s);
  await blatt.geh(`${ORT}/${ZIEL.slice(DOCS.length + 1).replace(/\\/g, "/")}/_blatt.html`).catch(async () => { await blatt.geh("data:text/html;base64," + Buffer.from(html).toString("base64")); });
  const hoehe = await blatt.js("document.documentElement.scrollHeight"), breite = await blatt.js(`Math.min(1560, Math.max(400, ...[...document.querySelectorAll(".z > *")].map(c => c.offsetLeft + c.offsetWidth + 3)))`);
  await ruf("Emulation.setDeviceMetricsOverride", { width: 1560, height: Math.max(200, hoehe), deviceScaleFactor: 1, mobile: false }, blatt.s);
  const png = await blatt.bild({ x: 0, y: 0, width: breite, height: hoehe, scale: 1 });
  await writeFile(join(ZIEL, name + ".png"), Buffer.from(png, "base64")); dateien.push(join(ZIEL, name + ".png"));
}
await rm(join(ZIEL, "_blatt.html"), { force: true });
console.log("\n" + dateien.join("\n"));
ws.close(); chrome.kill(); server.close(); setTimeout(() => rm(profil, { recursive: true, force: true }).catch(() => {}).finally(() => process.exit(0)), 400);
