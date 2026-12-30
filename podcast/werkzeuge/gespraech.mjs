// gespraech.mjs – macht aus einzeln aufgenommenen Stimmen ein Gespräch (seit 30.12.2026, Regeln: LEITFADEN Abschnitt 4 „Gespräch“).
// Jede Person wird für sich aufgenommen und danach Beitrag für Beitrag auf eine Zeitleiste gesetzt. Nur so lassen sich die Pausen zwischen den beiden
// und das Hineinreden genau bestimmen, und niemand klingt aufgeregter, als er ist.
//
// Skriptzeile:  NAME: Text              Pause davor von selbst (nach einer Frage länger, nie ganz gleich)
//               NAME 0.8: Text          Pause davor in Sekunden, etwa vor einer Antwort, über die man nachdenken muss
//               NAME -0.1: Ja, aber …   ruhig hineinreden: überlappt mit dem Satzende davor; wird mehrfach aufgenommen, gewählt wird ein leicht höherer Einstieg
//               NAME -0.3!: Moment!     aufgebracht hineinreden, nur wenn jemand persönlich betroffen ist
//               NAME: … dann sind die Plätze ja // auch wirklich vorhanden.     bei // fängt die andere Person an. Wer unterbrochen wird, redet noch
//                         etwa eine halbe Sekunde weiter („auch …“), merkt es, wird leiser und lässt den Satz stehen. Ein eigenes „…“ im Rest legt fest, bis wohin.
//               Unterbrechung:  -0.1: Nee, warte kurz. Die sind … – erst ein Signal, währenddessen klingt der andere aus, dann der eigentliche Satz
//               +NAME: Mhm.             leise unter dem Beitrag davor (setzt abmischen.mjs)
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { sprechtext } from './akzent.mjs';
import { KLANG_VERZUG, klangKette } from './klang.mjs';

export const FS = 44100;
const SPRACHE = -17;              // Lautheit je Stimme in LUFS, damit beide gleich laut sind
const PAUSE = [-0.6, 2];          // erlaubte Angaben in Sekunden
const VOR = 0.06, NACH = 0.2;     // Luft um einen Beitrag, soweit der Nachbar es zulässt

// ---------- Skriptzeile lesen (auch für einreichen.mjs und redeweise.mjs) ----------
export function zeileLesen(z) {
  const m = z.match(/^(\+)?([A-Za-zÄÖÜäöüß]+)(?:[ \t]+([+-]?\d+(?:[.,]\d+)?)(!)?)?:\s*(.*)$/);
  if (!m) return null;
  const [text, ...rest] = m[5].split('//');
  // Rest nach „//“: nachlauf = was noch zu hören ist, während die andere Person schon redet; danach kommt eine Sprechpause, der Schluss wird weggelassen
  const w = rest.join(' ').trim().split(/\s+/).filter(Boolean), eigen = w.findIndex((x) => x.includes('…'));
  let n = Math.min(1, w.length); while (n < w.length && w.slice(0, n + 1).join('').length <= 8) n++;     // etwa eine halbe Sekunde: ein Wort oder ein paar ganz kurze
  if (eigen >= 0) n = eigen + (w[eigen] === '…' ? 0 : 1);
  const nachlauf = w.slice(0, n).join(' ').replace(/[….,]+$/, ''), schluss = w.slice(n).join(' ').replace(/^…\s*/, '');
  return { einwurf: !!m[1], sprecher: m[2], pause: m[3] === undefined ? null : Number(m[3].replace(',', '.')), heftig: !!m[4], text: text.trim(), rest: rest.join(' ').trim(), nachlauf, schluss };
}
export const zuHoeren = (z) => (z.nachlauf ? `${z.text} ${z.nachlauf} …` : z.text);                              // was in der Folge zu hören ist
export const zuSprechen = (z) => [zuHoeren(z), z.nachlauf ? z.schluss : ''].filter(Boolean).join(' ');             // was die Stimme aufnimmt
export const PAUSE_ERLAUBT = PAUSE;
const ohneTags = (t) => t.replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();
export const reinreden = (z) => z.pause !== null && z.pause !== undefined && z.pause < 0;

// Pause vor jedem Beitrag: Wer antwortet, hat erst zugehört. Kleine feste Unterschiede je Text, damit es nie gleichmäßig klingt.
export function pausen(zeilen, neueAbschnitte = new Set(), vorige = null) {     // vorige: letzter Beitrag des Teils davor
  return zeilen.map((z, i) => {
    if (!i && !vorige) return 0;
    if (z.pause !== null && z.pause !== undefined) return Math.min(PAUSE[1], Math.max(PAUSE[0], z.pause));
    if (neueAbschnitte.has(i)) return 1;
    const v = zeilen[i - 1] || vorige, ende = ohneTags(v.text), anfang = ohneTags(z.text);
    if (v.rest || /[—–-]$/.test(ende)) return -0.05;
    const streuung = parseInt(createHash('sha1').update(anfang).digest('hex').slice(0, 4), 16) / 65535 * 0.2 - 0.1;
    let p = v.sprecher === z.sprecher ? 0.55 : /\?["“”]?$/.test(ende) ? 0.5 : 0.36;
    if (/^\s*\[(thoughtful|pause)/.test(z.text) || /^(Hm|Tja|Puh)\b/i.test(anfang)) p += 0.25;
    return +Math.max(0.26, p + streuung).toFixed(2);
  });
}

// ---------- Ton ----------
const ff = (args, ein) => {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-y', ...args], { input: ein, maxBuffer: 1 << 29 });
  if (r.status !== 0) throw new Error(`ffmpeg: ${String(r.stderr || r.error?.message || '').slice(-800)}`);
  return r;
};
const alsZahlen = (b) => new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length - (b.length % 4)));
const alsPuffer = (x) => Buffer.from(x.buffer, x.byteOffset, x.byteLength);
const dekodiere = (mp3, filter, rate = FS) => alsZahlen(ff(['-v', 'error', '-i', 'pipe:0', ...(filter ? ['-af', filter] : []), '-ac', '1', '-ar', String(rate), '-f', 'f32le', 'pipe:1'], mp3).stdout);
const ROH = ['-f', 'f32le', '-ar', String(FS), '-ac', '1', '-i', 'pipe:0'];
function lautheit(x) {
  const t = String(ff([...ROH, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], alsPuffer(x)).stderr);
  const l = Number(([...t.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop() || [])[1]);
  if (l > -50) return l;
  let s = 0, n = 0; for (const v of x) if (Math.abs(v) > 0.01) { s += v * v; n++; }     // sehr kurz: Pegel der Sprache statt Lautheit
  return n ? 10 * Math.log10(s / n) - 1 : SPRACHE;
}
// Pegel in dB je 10 ms
function pegel(x) {
  const H = FS / 100, n = Math.floor(x.length / H), o = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let k = i * H; k < (i + 1) * H; k++) s += x[k] * x[k]; o[i] = 10 * Math.log10(s / H + 1e-12); }
  return o;
}
const quantil = (a, q) => { const b = Float32Array.from(a).sort(); return b[Math.min(b.length - 1, Math.floor(b.length * q))]; };
const median = (a) => quantil(a, 0.5);

// Grundton je 10 ms (16 kHz), nur stimmhafte Stellen: [{ t, f }]
function grundton(x) {
  const SR = 16000, W = 800, H = 160, von = Math.floor(SR / 330), bis = Math.floor(SR / 65), werte = [], energie = [];
  for (let i = 0; i + W + bis < x.length; i += H) { let e = 0; for (let k = 0; k < W; k++) e += x[i + k] ** 2; energie.push(e); }
  const grenze = quantil(energie, 0.95) * 10 ** -3;
  energie.forEach((e, j) => {
    if (e < grenze) return;
    const i = j * H; let best = 0, L = 0;
    for (let l = von; l <= bis; l++) {
      let c = 0, e1 = 0; for (let k = 0; k < W; k += 2) { c += x[i + k] * x[i + k + l]; e1 += x[i + k + l] ** 2; }
      const v = 2 * c / Math.sqrt(e * 2 * e1 + 1e-12) * (1 - 0.00035 * (l - von)); if (v > best) { best = v; L = l; }
    }
    if (best > 0.55) werte.push({ t: j / 100, f: SR / L });
  });
  if (!werte.length) return werte;
  const m = median(werte.map((w) => w.f)); return werte.filter((w) => w.f < m * 2.1 && w.f > m * 0.52);
}

// ---------- Aufnahme einer Person in Beiträge zerlegen ----------
// info: Antwort der Dialog-Schnittstelle (segmente, alignment); je Eingabe Anfang und Ende der Stimme, am Pegel nachgemessen
function beitraege(x, info, tempo) {
  const L = pegel(x), leise = quantil(L, 0.95) - 28, C = info.alignment?.characters || [], S = info.alignment?.character_start_times_seconds || [], E = info.alignment?.character_end_times_seconds || [];
  const stuecke = new Map();
  for (const g of info.segmente || []) {
    const b = stuecke.get(g.dialogue_input_index) || { a: Infinity, e: -Infinity, cs: Infinity, ce: -Infinity };
    b.a = Math.min(b.a, g.start_time_seconds); b.e = Math.max(b.e, g.end_time_seconds); b.cs = Math.min(b.cs, g.character_start_index); b.ce = Math.max(b.ce, g.character_end_index);
    stuecke.set(g.dialogue_input_index, b);
  }
  const alle = [...stuecke.entries()].sort((p, q) => p[0] - q[0]).map(([i, b]) => {
    let tief = 0, erstes = null, letztes = null, tag = '', lachtVorn = false, lachtHinten = false; const zeichen = [];
    for (let c = b.cs; c < Math.min(b.ce, C.length); c++) {
      if (C[c] === '[') { tief++; tag = ''; }
      if (tief) tag += C[c];
      if (C[c] === ']' && /chuckl|laugh|giggl/i.test(tag)) { if (erstes === null) lachtVorn = true; else lachtHinten = true; }
      if (!tief && /[\p{L}\p{N}]/u.test(C[c])) { if (erstes === null) erstes = S[c]; letztes = E[c]; lachtHinten = false; }
      zeichen.push({ c: C[c], a: S[c] / tempo, e: E[c] / tempo }); if (C[c] === ']') tief = Math.max(0, tief - 1);
    }
    return { i, a: b.a / tempo, e: b.e / tempo, erstes: (erstes ?? b.a) / tempo, letztes: (letztes ?? b.e) / tempo, lachtVorn, lachtHinten, zeichen };
  });
  alle.forEach((b, k) => {
    const davor = k ? alle[k - 1].letztes + 0.03 : 0, danach = k + 1 < alle.length ? alle[k + 1].a : x.length / FS;
    // Die Zeitmarken stimmen auf etwa eine Zehntelsekunde. Von dort aus nur so weit, wie noch Stimme zu hören ist; ein Lacher davor oder danach bleibt dran.
    let p = Math.round(b.erstes * 100), q = Math.min(L.length - 1, Math.round(b.letztes * 100));
    if (b.lachtVorn) { p = Math.max(0, Math.floor(Math.max(davor, b.a) * 100)); while (p < b.erstes * 100 && L[p] < leise) p++; }
    else { while (p < (b.erstes + 0.2) * 100 && L[p] < leise) p++; for (const s0 = Math.max(davor, b.erstes - 0.1) * 100; p > s0 && L[p - 1] >= leise;) p--; }
    if (b.lachtHinten) { q = Math.min(L.length - 1, Math.ceil(Math.min(danach, b.e) * 100)); while (q > b.letztes * 100 && L[q] < leise) q--; }
    else { for (const s1 = Math.min(danach, b.letztes + 0.12) * 100; q < s1 && L[q + 1] >= leise;) q++; while (q > (b.letztes - 0.3) * 100 && L[q] < leise) q--; }
    b.von = p / 100; b.bis = Math.max(b.von + 0.05, (q + 1) / 100);
  });
  return alle;
}
function schneide(x, von, bis, vor, nach, blende) {
  const a = Math.max(0, Math.round((von - vor) * FS)), b = Math.min(x.length, Math.round((bis + nach) * FS)), y = x.slice(a, b), n = Math.min(y.length >> 1, Math.round(0.015 * FS)), m = Math.min(y.length >> 1, Math.round(blende * FS));
  for (let k = 0; k < n; k++) y[k] *= k / n;
  for (let k = 0; k < m; k++) y[y.length - 1 - k] *= k / m;
  return { y, vor: von - a / FS };
}

// ---------- Mischen ----------
// zeilen: Beiträge eines Teils · stimmen: { NAME: { mp3, info, eingaben: [Zeilennummer je Eingabe] } } · extra: Map Zeilennummer → [{ mp3, info }] (Hineinreden, mehrere Fassungen)
export function mische({ zeilen, stimmen, extra, figuren, tempo, neueAbschnitte, vorige }) {
  const P = pausen(zeilen, neueAbschnitte, vorige), teile = new Array(zeilen.length), meldungen = [], lautstaerke = {}, grund = {}, pegelVon = {};
  const laden = (mp3, name) => {
    const t = tempo(name), k = figuren[name]?.klang?.kurve;
    return dekodiere(mp3, ['aresample=44100', 'aformat=sample_fmts=fltp:channel_layouts=mono', ...(k ? ['apad=pad_dur=0.1', klangKette(k), `atrim=start=${KLANG_VERZUG}`, 'asetpts=PTS-STARTPTS'] : []), ...(t !== 1 ? [`atempo=${t}`] : [])].join(','));
  };
  const raum = [];
  for (const [name, s] of Object.entries(stimmen)) {
    const x = laden(s.mp3, name), t = tempo(name), db = SPRACHE - lautheit(x), g = 10 ** (db / 20); lautstaerke[name] = +db.toFixed(2);
    for (let k = 0; k < x.length; k++) x[k] *= g;
    const B = beitraege(x, s.info, t);
    B.forEach((b, k) => {
      const i = s.eingaben[b.i], z = zeilen[i]; if (i === undefined) return;
      const links = k ? (b.von - B[k - 1].bis) / 2 : VOR, rechts = k + 1 < B.length ? (B[k + 1].von - b.bis) / 2 : 1;
      let bis = b.bis, nach = Math.max(0.01, Math.min(Math.max(NACH, b.letztes + 0.1 - b.bis), rechts)), blende = 0.08, zeichen = b.zeichen;
      let marke = null;
      if (z.nachlauf) {     // unterbrochen: marke = hier fängt die andere Person an; bis = Ende des Nachlaufs, danach folgt in der Aufnahme eine Sprechpause
        const stelle = (t2) => { const n = sprechtext(t2, figuren[name]).replace(/\s/g, '').length; let c = 0, k2 = 0; while (k2 < zeichen.length && c < n) { if (/\S/.test(zeichen[k2].c)) c++; k2++; } return k2; };
        const k1 = stelle(z.text), k2 = stelle(`${z.text} ${z.nachlauf}`);
        if (k1 && k2 > k1) {
          // Das Ende eines Worts vor einer Sprechpause ist in den Zeitmarken ungenau, der Anfang des nächsten stimmt. Aufgehört wird an der leisesten Stelle dazwischen.
          let w0 = k2 - 1; while (w0 > k1 && /\S/.test(zeichen[w0 - 1].c)) w0--;
          const danach = zeichen.slice(k2).find((q) => /[\p{L}\p{N}]/u.test(q.c)), D = (pegelVon[name] ||= pegel(x)), glatt = (q) => (D[q - 2] + D[q - 1] + D[q] + D[q + 1] + D[q + 2]) / 5;
          const p0 = Math.round((zeichen[w0].a + 0.08) * 100), p1 = Math.min(D.length - 3, Math.round(((danach?.a ?? zeichen[k2 - 1].e + 0.3) - 0.02) * 100));
          let tal = p0; for (let q = p0; q <= p1; q++) if (glatt(q) < glatt(tal)) tal = q;
          let e = tal, f = tal; while (e > p0 && D[e - 1] < glatt(tal) + 8) e--; while (f < p1 && D[f + 1] < glatt(tal) + 8) f++;
          marke = zeichen[k1 - 1].e; bis = Math.max(marke + 0.05, e / 100 + 0.02); zeichen = zeichen.slice(0, k2); nach = Math.min(0.12, Math.max(0.01, f / 100 - bis)); blende = Math.min(0.14, nach + 0.06);
        }
      }
      teile[i] = { ...schneide(x, b.von, bis, Math.max(0.01, Math.min(VOR, links)), nach, blende), dauer: (marke ?? bis) - b.von, ganz: bis - b.von, zeichen: zeichen.map((q) => ({ c: q.c, a: Math.min(q.a, bis) - b.von, e: Math.min(q.e, bis) - b.von })) };
    });
    const n = Math.round(0.35 * FS); let best = null;     // leiseste Stelle als Raumton
    for (let q = 0; q + n < x.length; q += Math.round(0.05 * FS)) { let e = 0; for (let k = q; k < q + n; k += 4) e += x[k] * x[k]; e = Math.sqrt(e / (n / 4)); if (e > 1e-5 && (!best || e < best.e)) best = { e, y: x.slice(q, q + n) }; }
    if (best && 20 * Math.log10(best.e) < -50) raum.push(best);
    if ([...extra.keys()].some((i) => zeilen[i].sprecher === name)) grund[name] = median(grundton(dekodiere(s.mp3, null, 16000)).map((w) => w.f));
  }
  // Hineinreden: aus mehreren Fassungen die mit dem passenden Einstieg – ruhig etwa 1,5 Halbtöne über der normalen Stimme, aufgebracht etwa 5
  for (const [i, liste] of extra) {
    const z = zeilen[i], name = z.sprecher, t = tempo(name), soll = z.heftig ? 5 : 1.5, oben = z.heftig ? 2 : 0.5;
    let best = null;
    for (const s of liste) {
      const x = laden(s.mp3, name), roh = dekodiere(s.mp3, null, 16000);
      for (const b of beitraege(x, s.info, t)) {
        const f = grundton(roh.slice(Math.round(b.von * t * 16000), Math.round(b.bis * t * 16000))); if (f.length < 15) continue;
        const basis = grund[name] || median(f.map((w) => w.f)), h = f.map((w) => 12 * Math.log2(w.f / basis)), grenze = f[0].t + Math.min(0.45, (f[f.length - 1].t - f[0].t) / 2);
        const ein = median(h.filter((_, k) => f[k].t < grenze)), nachher = h.filter((_, k) => f[k].t >= grenze), rest = nachher.length ? median(nachher) : ein;
        const um = quantil(h, 0.95) - quantil(h, 0.05), kurz = b.bis - b.von < 2 ? 2 : 0;
        const fehler = Math.abs(ein - soll) + Math.max(0, Math.abs(rest) - oben - kurz) + (z.heftig ? 0 : Math.max(0, um - 9) / 3);
        if (!best || fehler < best.fehler) best = { fehler, ein, b, x };
      }
    }
    if (!best) throw new Error(`Hineinreden ohne brauchbare Fassung: „${ohneTags(z.text).slice(0, 40)}“`);
    const { b } = best, y = schneide(best.x, b.von, b.bis, 0.03, 0.1, 0.08); let e = 0; for (const v of y.y) e += v * v;
    const g = 10 ** ((SPRACHE - 0.5 + (z.heftig ? 1.5 : 0) - 10 * Math.log10(e / y.y.length + 1e-12)) / 20); for (let k = 0; k < y.y.length; k++) y.y[k] *= g;
    teile[i] = { ...y, dauer: b.bis - b.von, zeichen: b.zeichen.map((q) => ({ c: q.c, a: q.a - b.von, e: q.e - b.von })) };
    meldungen.push(`Hineinreden „${ohneTags(z.text).slice(0, 34)}“: Einstieg ${best.ein >= 0 ? '+' : ''}${best.ein.toFixed(1)} Halbtöne`);
  }
  const fehlt = teile.findIndex((t, i) => !t && zeilen[i]); if (fehlt >= 0 || teile.length !== zeilen.length) throw new Error(`Beitrag ${fehlt + 1} ohne Ton.`);
  // Zeitleiste
  let t = 0.1; const beginn = [];
  teile.forEach((b, i) => {
    const v = teile[i - 1], s = Math.max(b.vor, t + (i ? P[i] : 0)); beginn.push(s); t = s + b.dauer;
    if (!v?.ganz || v.ganz <= v.dauer + 0.02) return;
    // Wer unterbrochen wird, merkt es nach 0,1 bis 0,2 Sekunden und wird bis zum letzten Wort gleichmäßig leiser
    const ende = v.ganz, da = s - beginn[i - 1], ab = da + Math.min(0.2, (ende - da) * 0.4); t = Math.max(t, beginn[i - 1] + ende);
    for (let k = Math.max(0, Math.round((ab + v.vor) * FS)); k < v.y.length; k++) v.y[k] *= 10 ** (-9 * Math.min(1, (k / FS - v.vor - ab) / Math.max(0.1, ende - ab)) / 20);
    meldungen.push(`Unterbrochen: „… ${zeilen[i - 1].nachlauf} …“ klingt noch ${(beginn[i - 1] + ende - s).toFixed(2)} s aus`);
  });
  const ende = Math.max(...teile.map((b, i) => beginn[i] + Math.max(b.dauer, b.ganz || 0))), aus = new Float32Array(Math.round((ende + 0.4) * FS));
  teile.forEach((b, i) => { const k0 = Math.round((beginn[i] - b.vor) * FS); for (let k = 0; k < b.y.length && k0 + k < aus.length; k++) if (k0 + k >= 0) aus[k0 + k] += b.y[k]; });
  if (raum.length) {     // leiser Raumton, damit die Pausen nicht tot sind
    const y = raum.sort((p, q) => q.e - p.e)[0].y, n = y.length, f = Math.round(0.1 * FS);
    for (let q = 0; q < aus.length; q += n - f) for (let k = 0; k < n && q + k < aus.length; k++) aus[q + k] += y[k] * (k < f ? Math.sqrt(k / f) : k >= n - f ? Math.sqrt((n - k) / f) : 1);
  }
  const mp3 = ff(['-v', 'error', ...ROH, '-af', 'alimiter=limit=0.93:level=false', '-c:a', 'libmp3lame', '-b:a', '192k', '-f', 'mp3', 'pipe:1'], alsPuffer(aus)).stdout;
  // Zeitmarken im gleichen Format wie bei ElevenLabs
  const al = { characters: [], character_start_times_seconds: [], character_end_times_seconds: [] }, segmente = [];
  teile.forEach((b, i) => {
    const cs = al.characters.length;
    for (const q of b.zeichen) { al.characters.push(q.c); al.character_start_times_seconds.push(+(beginn[i] + q.a).toFixed(3)); al.character_end_times_seconds.push(+(beginn[i] + q.e).toFixed(3)); }
    segmente.push({ dialogue_input_index: i, start_time_seconds: +beginn[i].toFixed(3), end_time_seconds: +(beginn[i] + Math.max(b.dauer, b.ganz || 0)).toFixed(3), character_start_index: cs, character_end_index: al.characters.length });
  });
  return { mp3, segmente, alignment: al, lautstaerke, pausen: P, meldungen };
}
