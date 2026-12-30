#!/usr/bin/env node
// Misst, wie die Figuren einer Folge reden: mittlere Satzlänge, Anteil kurzer (bis 6 Wörter) und langer Sätze (ab 25 Wörter), Bindewörter, lange Beiträge.
// Hat eine Figur in podcast/besetzung.json einen „rhythmus“ (gemessen für ihr Redeprofil, podcast/figuren/<name>.md), steht dabei, ob sie im Rahmen liegt.
// Aufruf: node podcast/werkzeuge/redeweise.mjs podcast/folgen/<ordner>   (oder direkt eine skript.txt). Bricht nie ab, ist eine Hilfe beim Schreiben.
import { readFile, stat } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { zeileLesen } from './gespraech.mjs';

const WERKSTATT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ziel = process.argv[2];
if (!ziel) { console.error('Aufruf: node podcast/werkzeuge/redeweise.mjs podcast/folgen/<ordner>'); process.exit(1); }
const datei = (await stat(ziel)).isDirectory() ? join(ziel, 'skript.txt') : ziel;
const figuren = JSON.parse(await readFile(join(WERKSTATT, 'besetzung.json'), 'utf8')).figuren || {};
const woerter = (s) => (s.match(/[\p{L}\p{N}]+(['’-][\p{L}\p{N}]+)*/gu) || []).length;
const beitraege = {};
for (const z of (await readFile(datei, 'utf8')).split(/\r?\n/)) {
  const m = z.startsWith('#') ? null : zeileLesen(z);
  if (m && /^[A-ZÄÖÜ]+$/.test(m.sprecher)) (beitraege[m.sprecher] ||= []).push(m.text.replace(/\[[^\]]*\]/g, ' ').trim());
}
const prozent = (x) => `${Math.round(x * 100)} %`;
for (const [k, texte] of Object.entries(beitraege)) {
  const saetze = texte.flatMap((t) => t.split(/(?<=[.!?…])["“”]?\s+/)).map(woerter).filter(Boolean).sort((a, b) => a - b);
  if (!saetze.length) continue;
  const wert = { satzMitte: saetze[Math.floor(saetze.length / 2)], kurz: saetze.filter((n) => n <= 6).length / saetze.length, lang: saetze.filter((n) => n >= 25).length / saetze.length };
  const summe = saetze.reduce((a, b) => a + b, 0);
  // Bindewörter je 100 Wörter: unauffällig, machen aber den Redefluss aus
  wert.bindung = Math.round((texte.join(' ').match(/(?<!\p{L})(weil|also|und dann|einfach|deswegen)(?!\p{L})/giu) || []).length / summe * 1000) / 10;
  const lange = texte.filter((t) => woerter(t) >= 70).length;
  console.log(`${k}: ${summe} Wörter in ${texte.length} Beiträgen, davon ${lange} lange (ab 70 Wörtern) · mittlerer Satz ${wert.satzMitte} Wörter · kurze Sätze ${prozent(wert.kurz)} · lange Sätze ${prozent(wert.lang)} · Bindewörter ${wert.bindung} je 100`);
  // Slang nur nachzählen (besetzung.json → „slang“): Es gibt eine Obergrenze, aber nie ein Zuwenig
  const slang = (figuren[k] || {}).slang;
  if (slang) {
    const finde = (muster) => texte.flatMap((t) => t.match(new RegExp(`(?<!\\p{L})(?:${muster})(?!\\p{L})`, 'giu')) || []).map((x) => x.toLowerCase());
    const arabisch = finde(slang.arabisch), alle = [...finde(slang.woerter), ...arabisch], nie = finde(slang.nie), grenze = Math.max(1, Math.round(summe / slang.woerterJeSlang));
    const doppelt = [...new Set(alle)].filter((x) => alle.filter((y) => y === x).length > (x === 'keine ahnung' ? 2 : 1));
    const zuViel = [alle.length > grenze && `mehr als ${grenze}, das Unnötigste streichen`, arabisch.length > 2 && 'mehr als zwei arabische Wörter', doppelt.length && `mehrfach: ${doppelt.join(', ')}`, nie.length && `nicht seine Wörter: ${nie.join(', ')}`].filter(Boolean);
    console.log(`  Slang: ${alle.length ? alle.join(', ') : 'keiner, das ist in Ordnung'}${zuViel.length ? ` · ${zuViel.join('; ')}` : ''}`);
  }
  const soll = (figuren[k] || {}).rhythmus;
  if (!soll) continue;
  const namen = { satzMitte: 'mittlerer Satz', kurz: 'kurze Sätze', lang: 'lange Sätze', bindung: 'Bindewörter' }, zeig = (n, x) => n === 'satzMitte' ? `${x} Wörter` : n === 'bindung' ? `${x} je 100` : prozent(x);
  const daneben = Object.entries(soll).filter(([n, [von, bis]]) => wert[n] < von || wert[n] > bis).map(([n, [von, bis]]) => `${namen[n]} ${zeig(n, wert[n])}, Rahmen ${zeig(n, von)} bis ${zeig(n, bis)}`);
  console.log(daneben.length ? `  Nicht im Rahmen des Redeprofils: ${daneben.join('; ')}` : '  Im Rahmen des Redeprofils.');
}
