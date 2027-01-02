// Gemeinsame Bausteine für die Fundstücke des Intros (siehe LIES-MICH.md in diesem Ordner).
// Einheiten: wie in der Szene – 128 = Breite des Logos, Bandmitte x = 640, das Logo steht über x 576…704.
// Stadt-, Hügel- und Uferband: 1280 × 60, der Horizont liegt bei y = 60. Wasser: 1280 × 50, der Horizont bei y = 0.

export const f = n => +n.toFixed(2);
export const kreis = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)}a${f(rx)} ${f(ry)} 0 1 0 ${f(rx * 2)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-rx * 2)} 0Z`;
export const rechteck = (x, y, w, h) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
export const zufall = seed => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
export const FUSS = 58.4;                                   // Uferband: Oberkante der Kaimauer (hier stehen Leute und Dinge)
export const TINTE = "#3d3934";                             // dunkles Braungrau für Konturen, Schuhe, Tiere
export const BUNT = ["#e9506b", "#f4c542", "#6fb0e6", "#8ccf7e", "#f19a4a", "#b07cd8"];
export const HAUT = ["#e8c9a8", "#d9a982", "#f0d3b8", "#b9835c", "#e3b48f"];

// Hügelkanten (y im Band) – für alles, was auf einem Hügel steht
export const huegelFern = x => 60 - (15 + 6 * Math.sin(x / 120 + 1.4) + 4 * Math.sin(x / 53) + 2 * Math.sin(x / 23 + 2));
export const huegelNah = x => 60 - (9 + 6 * Math.sin(x / 95) + 4 * Math.sin(x / 41 + 1) + 3 * Math.sin(x / 170 + 2));

// Gruppe an einer Stelle, mit Maßstab; innen gelten eigene Einheiten (Ursprung = die Stelle)
export const am = (x, y, g, innen, kl = "", stil = "") => `<g transform="translate(${f(x)} ${f(y)}) scale(${g})">${kl ? `<g class="${kl}"${stil ? ` style="${stil}"` : ""}>${innen}</g>` : innen}</g>`;
// Gruppe, die sich um einen Punkt dreht (Punkt in den Einheiten, die an dieser Stelle gelten). Die Bewegung kommt aus der Klasse.
export const dreh = (kl, x, y, innen, stil = "") => `<g class="${kl}" style="transform-box:view-box;transform-origin:${zk(x)}px ${zk(y)}px${stil ? ";" + stil : ""}">${innen}</g>`;
// Fährt in d Sekunden von x = von bis x = bis durchs Bild und beginnt von vorn. innen wird bei x = 0 gezeichnet.
// Der Anfang liegt so, dass man das Stück beim Öffnen der Seite gleich sieht: Nach gut zwei Sekunden (Schnelle etwas später) ist es bei x = 562, von rechts
// kommend bei 718. Das ist am Handy der Bildrand (Ufer und Rhein erscheinen 1,3-fach um die Bildmitte vergrößert, am PC ist es dann schon länger zu sehen);
// bis zum Logo hat es noch 36 Einheiten freie Fahrt.
const ANFANG = 562, FREI = 36;
export const fahrt = (innen, { von, bis, d, y = 0 }) => { const tempo = Math.abs(bis - von) / d, x = bis > von ? ANFANG : 1280 - ANFANG, nach = Math.max(2.2, 5 - FREI / tempo / 2), v = nach - (x - von) / (bis - von) * d;
  return `<g transform="translate(0 ${f(y)})"><g class="fu-fahrt" style="--a:${f(von)}px;--b:${f(bis)}px;--d:${d}s;--v:${f(v)}s;--fv:${f(tempo)}">${innen}</g></g>`; };
// Geht zwischen von und bis hin und her und wendet an den Enden. innen wird bei x = 0 gezeichnet, Blick nach rechts.
// Liegt von am Handy noch außerhalb des Bilds (x < 537), ist das Stück schon ein Stück weit gegangen.
export const hinher = (innen, { von, bis, d, v = von > 200 && von < 537 ? 2.2 - (541 - von) / (bis - von) * d / 2 : 0, y = 0 }) => `<g transform="translate(0 ${f(y)})"><g class="fu-hinher" style="transform-box:view-box;transform-origin:0px 0px;--a:${f(von)}px;--b:${f(bis)}px;--d:${d}s;--v:${f(v)}s;--fv:${f(Math.abs(bis - von) / d * 2)}">${innen}</g></g>`;

// Frei schwebendes Element im Himmel (eigenes kleines Bild). l, t = Lage in % der Logofläche (0/0 = linke obere Ecke des
// Logos, negativ = links davon bzw. darüber), g = Breite als Anteil der Logobreite, fx = Weg zur Seite beim Scrollen.
// Auf breiten Bildschirmen rückt es automatisch seitlich neben den Dom (dort fehlt über dem Logo die Höhe).
export const himmel = (l, t, g, vb, innen, { fx, kl = "", stil = "", tb } = {}) =>
  `<div class="fu-h fu-hk${kl ? " " + kl : ""}" style="--l:${l}%;--t:${t}%;--lb:${l < 50 ? l - 58 : l + 58}%;--tb:${f(tb ?? t * .42)}%;--g:${g};--fx:${fx || (l < 50 ? "-30vw" : "30vw")};${stil}"><svg viewBox="${vb}">${innen}</svg></div>`;

// Zieht quer über den Himmel und beginnt von vorn. t = Höhe in % der Logofläche (negativ = über dem Logo), g = Breite,
// d = Sekunden für eine Überquerung, nachLinks = Flugrichtung (die Zeichnung muss dann nach links schauen).
export const zug = (t, g, vb, innen, { d = 40, v = 0, nachLinks = false } = {}) => { const a = -(54 + g * 56), b = 54;
  return `<div class="fu-h" style="--l:50%;--lb:50%;--t:${t}%;--tb:${f(t * .42)}%;--g:${g};--fx:0vw"><div class="fu-zieh fu-weg" style="--von:${nachLinks ? b : f(a)}vw;--bis:${nachLinks ? f(a) : b}vw;--d:${d}s;--v:${v}s"><svg viewBox="${vb}">${innen}</svg></div></div>`; };

// ---- Farbtöne ----
// Die Figuren kommen mit Flächen aus: Grundton, eine Schattenstufe, für den nahen Arm ein Hauch Licht. Alles wird aus der angegebenen
// Farbe gerechnet, nichts liegt halbdurchsichtig übereinander (weniger Text, keine dunklen Stellen an den Gelenken).
const rgb = c => { const m = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(c); return m && (m[1].length === 3 ? [...m[1]].map(x => x + x) : m[1].match(/../g)).map(x => parseInt(x, 16)); };
const farb = a => "#" + a.map(x => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("");
export const misch = (c, ton, o) => { const a = rgb(c), b = rgb(ton); return a && b ? farb(a.map((x, i) => x + (b[i] - x) * o)) : c; };
// Schatten: dieselbe Farbe, kühler und dunkler (o = Stärke) – satter, als Schwarz darüberzulegen
export const imSchatten = (c, o = .2) => { const a = rgb(c); return a ? farb(a.map((x, i) => x * (1 - o * [.9, 1.05, .8][i]))) : c; };
const hellig = c => { const a = rgb(c); return a ? (.3 * a[0] + .59 * a[1] + .11 * a[2]) / 255 : .5; };
// g = Grund, s = Schatten, l = Licht (naher Arm), f = fern (hinterer Arm, hinteres Bein). Sehr dunkler Stoff wird stufenweise aufgehellt statt
// weiter abgedunkelt, damit eine schwarze Figur nicht zum Klotz wird; sehr heller bekommt nur einen zarten Schatten.
const stoff = c => { const h = hellig(c), w = o => misch(c, "#efe3d8", o);
  return h < .24 ? { g: w(.08), s: w(.01), l: w(.16), f: c } : h > .84 ? { g: c, s: imSchatten(c, .11), l: misch(c, "#fff", .5), f: imSchatten(c, .17) } : { g: c, s: imSchatten(c, .17), l: misch(c, "#fff3e2", .07), f: imSchatten(c, .25) }; };
// Haut: s = Schatten (kühl, nicht rötlich), f = fern, z = Linien von Mund und Ohr
const hautton = c => { const a = rgb(c), t = (r, g, b) => a ? farb([a[0] * r, a[1] * g, a[2] * b]) : c; return { g: c, s: t(.88, .84, .84), f: t(.88, .85, .86), z: t(.68, .56, .54) }; };

// ---- Pfade ----
// Geschrieben werden sie für den Blick nach rechts mit großen Buchstaben (M L H V Q C A Z); pfad() spiegelt sie für s = -1, setzt sie an (ox, oy)
// und schreibt sie so kurz wie möglich: je Schritt absolut oder in Schritten vom letzten Punkt aus, glatte Übergänge als S.
const zk = n => String(Math.round(n * 100) / 100).replace(/^(-?)0\./, "$1.").replace(/^-0$/, "0");
const reihe = (b, n) => { let t = b, v = ""; for (const q of n) { const w = zk(q); t += (v && w[0] !== "-" && !(w[0] === "." && v.includes(".")) ? " " : "") + w; v = w; } return [t, v]; };
export const pfad = (d, s = 1, ox = 0, oy = 0) => { const r = n => Math.round(n * 100) / 100, W = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, A: 7 }; let x = 0, y = 0, sx = 0, sy = 0, aus = "", vor = "", letzte = "", cp = null;
  for (let [, b, z] of d.matchAll(/([MLHVQCAZ])([^MLHVQCAZ]*)/g)) { if (b === "Z") { aus += "Z"; x = sx; y = sy; vor = letzte = ""; cp = null; continue; }
    const n = (z.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number);
    for (let i = 0; i < n.length; i += W[b]) { let t = n.slice(i, i + W[b]), B = b;
      t = B === "H" ? [r(s * t[0] + ox)] : B === "V" ? [r(t[0] + oy)] : B === "A" ? [t[0], t[1], t[2], t[3], s < 0 ? 1 - t[4] : t[4], r(s * t[5] + ox), r(t[6] + oy)] : t.map((w, j) => r(j % 2 ? w + oy : s * w + ox));
      const nx = B === "V" ? x : B === "H" ? t[0] : t.at(-2), ny = B === "H" ? y : t.at(-1);
      if (B === "L" && ny === y) { B = "H"; t = [nx]; } else if (B === "L" && nx === x) { B = "V"; t = [ny]; }
      const ncp = B === "C" ? [t[2], t[3]] : null; if (B === "C" && cp && Math.abs(2 * x - cp[0] - t[0]) < .025 && Math.abs(2 * y - cp[1] - t[1]) < .025) { B = "S"; t = t.slice(2); }
      const rel = B === "H" ? [t[0] - x] : B === "V" ? [t[0] - y] : B === "A" ? [...t.slice(0, 5), t[5] - x, t[6] - y] : t.map((w, j) => w - (j % 2 ? y : x)), k = B.toLowerCase();
      const wie = (bu, zahlen) => { if (bu !== vor && !(bu === "L" && vor === "M") && !(bu === "l" && vor === "m")) return reihe(bu, zahlen); const [p, v] = reihe("", zahlen), e = p[0]; return [(e === "-" || e === "." && letzte.includes(".") ? "" : " ") + p, v]; };
      const A = wie(B, t), R = wie(k, rel), nimm = R[0].length < A[0].length && (B !== "M" || aus); [aus, letzte] = [aus + (nimm ? R : A)[0], (nimm ? R : A)[1]]; vor = nimm ? k : B; cp = ncp; x = nx; y = ny; if (B === "M") { sx = x; sy = y; } } }
  return aus; };
const flaeche = (d, s, x, y) => pfad(d.replace(/Z/g, ""), s, x, y);      // gefüllte Flächen schließen sich von selbst
const fl = (d, farbe, o) => `<path fill="${farbe}"${o ? ` opacity="${zk(o)}"` : ""} d="${d}"/>`;
const li = (d, farbe, w, o) => `<path fill="none" stroke="${farbe}" stroke-width="${zk(w)}"${o ? ` opacity="${zk(o)}"` : ""} d="${d}"/>`;
const ei = (x, y, rx, ry, farbe, o) => `<ellipse cx="${zk(x)}" cy="${zk(y)}" rx="${zk(rx)}" ry="${zk(ry)}" fill="${farbe}"${o ? ` opacity="${zk(o)}"` : ""}/>`;
const fs = s => s < 0 ? "--fs:-1" : "";                     // Schwungrichtung für die Gangart (Vorgabe ist 1)

// ---- Kopf ---- um die Mitte (0, 0) gezeichnet, Halbmesser rund .64
const GESICHT = "M-.55-.1C-.56-.45-.3-.66 .04-.66C.36-.66 .53-.48 .55-.22C.55-.08 .6 .02 .7 .11Q.78 .21 .63 .24Q.6 .27 .65 .31Q.67 .35 .62 .37Q.65 .41 .6 .47C.59 .6 .49 .65 .37 .63C.14 .6-.08 .48-.2 .3C-.42 .3-.54 .14-.55-.1Z";
const BRAUE = "M.24-.22Q.37-.35 .54-.23Q.38-.29 .24-.22Z";
// glatt zurückgenommenes Haar (Zopf, Dutt) und was unter einer Kopfbedeckung hervorschaut
const STREIF = BRAUE + "M.51-.34C.38-.44 .22-.38 .15-.2C.1-.08 .1 .02 .05 .13L-.02 .1Q-.04-.07-.12-.12C-.24-.15-.29-.02-.27 .1C-.3 .2-.38 .27-.48 .22C-.68 .04-.73-.34-.54-.62C-.28-.9 .24-.92 .48-.68C.6-.54 .6-.4 .51-.34Z";
const UNTER = "M.16-.34C.1-.16 .1 0 .04 .13L-.03 .1Q-.05-.07-.12-.12C-.24-.15-.28 0-.26 .1C-.26 .22-.3 .34-.36 .42C-.56 .3-.68 0-.64-.34Z";
// f = Form, k = Strähnen (Schatten), g = Licht auf dem Scheitel
const HAARE = {
  kurz: { f: BRAUE + "M.5-.34C.42-.43 .3-.42 .21-.3C.13-.2 .12-.05 .06 .13L-.02 .1Q-.04-.07-.12-.12C-.24-.15-.28 0-.26 .1C-.26 .24-.3 .34-.36 .42C-.58 .3-.7 .02-.67-.3C-.64-.66-.32-.86 .06-.83C.28-.91 .56-.78 .59-.56Q.6-.42 .5-.34Z",
    k: "M.5-.44Q.2-.66-.2-.5Q.2-.58 .5-.44ZM-.3-.3Q-.5-.1-.4 .2Q-.42-.04-.3-.3Z", g: "M-.5-.5C-.38-.72-.14-.8 .1-.77C.32-.82 .5-.72 .53-.6C.36-.72 .2-.7 .02-.7C-.2-.7-.36-.62-.5-.5Z" },
  lang: { f: BRAUE + "M.52-.33C.42-.44 .3-.42 .22-.28C.1-.04 .18 .18 .08 .42C-.04 .68 .02 .98-.16 1.28Q-.24 1.5-.4 1.6Q-.42 1.46-.5 1.42Q-.62 1.6-.86 1.5C-.96 1.06-.74 .66-.71 .2C-.8-.3-.62-.86-.02-.84C.32-.86 .56-.7 .6-.52Q.62-.4 .52-.33Z",
    k: "M.06-.4C-.16 0-.04 .3-.16 .62C-.24 .86-.22 1.04-.32 1.3C-.18 1-.16 .8-.1 .6C0 .3-.1 0 .06-.4ZM-.34-.36C-.5 .2-.4 .6-.56 1.34C-.36 .7-.4 .2-.34-.36Z", g: "M-.52-.46C-.4-.7-.18-.79 .08-.77C.3-.78 .48-.68 .52-.56C.36-.68 .2-.66 .02-.68C-.2-.68-.38-.6-.52-.46Z" },
  zopf: { f: STREIF + "M-.5-.14C-.84-.12-.84 .08-.8 .4C-.76 .8-.92 1.12-1.22 1.22C-1.06 .74-1.24 .42-1.24 .02C-1.24-.46-.9-.74-.46-.6Z",
    k: "M.44-.5Q0-.66-.56-.34Q0-.56 .44-.5ZM-.9-.42C-1.1-.1-1 .3-1.02 .9C-.92 .4-1-.02-.9-.42Z", g: "M-.38-.66C-.16-.84 .14-.82 .36-.66C.2-.7-.1-.74-.38-.66Z" },
  dutt: { f: STREIF + "M-.28-.56C-.56-.46-.8-.54-.88-.74C-.98-.96-.86-1.28-.54-1.26C-.22-1.2-.18-.84-.28-.56Z",
    k: "M.44-.5Q.04-.72-.46-.56Q.04-.62 .44-.5ZM-.1-.16Q-.34-.34-.5-.5Q-.4-.24-.1-.16ZM-.32-.8C-.38-1.04-.64-1.06-.72-.9C-.76-.78-.62-.72-.54-.8Q-.64-.8-.62-.9C-.56-1-.4-.96-.32-.8Z", g: "M-.3-.7C-.12-.84 .16-.82 .36-.66C.2-.7-.06-.74-.3-.7Z" },
};
// f = Form, s = Schattenseite und Falten, g = Licht, b = Band oder Rand in eigener Farbe
const DECKEL = {
  muetze: { f: "M-.69-.24C-.76-.68-.42-.9 .02-.9C.44-.9 .72-.68 .68-.3ZM-.76-.34Q-.04-.52 .7-.46Q.82-.34 .74-.2Q-.02-.3-.69-.06Q-.86-.18-.76-.34Z",
    s: "M-.74-.35C-.74-.7-.42-.9 .02-.9C-.28-.8-.4-.64-.4-.44ZM-.73-.4Q-.04-.57 .69-.5L.7-.45Q-.04-.51-.74-.34ZM-.56-.35L-.51-.13L-.47-.14L-.52-.36ZM-.28-.4L-.25-.2L-.21-.21L-.24-.41ZM0-.43V-.23H.04V-.43ZM.28-.44V-.23H.32V-.44ZM.54-.43L.53-.21L.57-.2L.58-.43Z" },
  kappe: { f: "M-.67-.18C-.76-.66-.4-.89 .04-.88C.46-.87 .68-.64 .67-.34C.9-.36 1.08-.28 1.18-.16Q1.16-.08 1.04-.12C.8-.2 .58-.2 .34-.2C0-.24-.36-.24-.67-.18Z",
    s: "M-.67-.18C-.76-.66-.4-.89 .04-.88C-.28-.76-.42-.52-.38-.22ZM.34-.2Q.42-.32 .67-.34Q.96-.3 1.18-.16Q1.16-.08 1.04-.12C.8-.2 .58-.2 .34-.2Z", g: "M.06-.88C.44-.86 .62-.66 .64-.42Q.5-.42 .42-.38C.4-.62 .28-.78 .06-.88Z" },
  hut: { f: "M-.55-.36C-.58-.7-.54-1-.42-1.06C-.24-1.14-.1-1 .06-1.02C.22-1.1 .42-1.1 .48-.95C.56-.76 .58-.56 .6-.38C.78-.36 .94-.37 1.1-.42C1.06-.22 .62-.18 .04-.2C-.5-.2-.92-.22-1.02-.46C-.86-.38-.7-.37-.55-.36Z",
    s: "M-.55-.36C-.58-.7-.54-1-.42-1.06Q-.28-1.1-.16-1.04C-.28-.86-.3-.6-.26-.36ZM-.9-.31C-.6-.28-.4-.28 .04-.28C.5-.28 .8-.27 1-.29C.8-.2 .5-.19 .04-.2C-.4-.2-.74-.2-.9-.31Z", b: "M-.57-.55Q0-.48 .58-.56L.6-.38Q0-.3-.55-.36Z" },
  helm: { f: "M-.69-.2C-.76-.68-.42-.97 .04-.97C.5-.97 .78-.68 .76-.3C.94-.28 1.06-.2 1.1-.1Q.98-.1 .84-.14Q.06-.26-.76-.06Q-.84-.16-.69-.2Z",
    s: "M-.7-.2C-.76-.68-.42-.97 .04-.97C-.28-.82-.42-.58-.4-.27Q.3-.34 .78-.2Q.96-.18 1.1-.1Q.98-.1 .84-.14Q.06-.26-.76-.06Q-.84-.16-.7-.2Z", g: "M.1-.97C.5-.95 .74-.68 .74-.34L.46-.36C.48-.62 .34-.84 .1-.97Z" },
  kapuze: { f: "M.46-.82C.12-1.06-.44-1.02-.74-.68C-1.02-.3-.94 .44-.54 .8Q0 1 .44 .74C.2 .62-.04 .4-.06 0C-.08-.34 .14-.58 .5-.58Q.58-.7 .46-.82Z",
    s: "M-.3-.97C-.48-.92-.62-.82-.74-.68C-1.02-.3-.94 .44-.54 .8Q-.3 .9-.08 .87C-.46 .6-.62 .2-.58-.2C-.56-.54-.46-.78-.3-.97ZM.5-.58C.04-.64-.24-.36-.2 .04C-.18 .4 .04 .68 .34 .79L.44 .74C.2 .62-.04 .4-.06 0C-.08-.34 .14-.58 .5-.58Z" },
};
const BART = { true: "M.06-.02C.1 .14 .16 .22 .28 .22Q.46 .2 .64 .27Q.6 .33 .46 .33Q.56 .4 .63 .38C.72 .62 .58 .84 .38 .84C.1 .82-.12 .6-.2 .28Q-.06 .26 .06-.02Z", kurz: "M.05 .04C.08 .2 .18 .28 .3 .26Q.48 .22 .64 .27Q.58 .32 .46 .33Q.56 .4 .63 .38C.64 .6 .52 .68 .38 .66C.14 .64-.08 .5-.2 .3Q-.06 .26 .05 .04Z" };

// Kopf im Profil als eigener Baustein. x, y = Mitte des Kopfs (Halbmesser .64), hals: true = mit Hals (reicht bis y + .8). Übrige Angaben wie bei figur().
export const kopfbild = ({ s = 1, x = 0, y = 0, haut = HAUT[0], haar = "#4a3a2e", kopf = "kurz", hut = "#d6243a", bart, brille, band = "#d6243a", hals } = {}) => {
  const K = d => flaeche(d, s, x, y), H = hautton(haut), R = stoff(haar), T = stoff(hut), ha = HAARE[kopf], de = DECKEL[kopf], kap = kopf === "kapuze", ohr = kopf !== "lang" && !kap, frau = ha && kopf !== "kurz";
  return (hals ? fl(K(HALS), H.s) : "") + fl(K(GESICHT), haut)
    // Schatten unter Kiefer und Krempe, Ohrmuschel
    + fl(K("M-.2 .3C-.08 .48 .14 .6 .37 .63Q.43 .64 .49 .62C.26 .55 .1 .4 0 .14Q-.08 .26-.2 .3Z" + (de && !kap ? "M.08-.28H.56L.57-.12Q.3-.2 .09-.12Z" : "")), H.s)
    + ei(x + s * .31, y + .2, .13, .09, "#e2452f", .14)
    + (bart ? fl(K(BART[bart] || BART.true), bart === "kurz" ? misch(haut, haar, .55) : haar) : "")
    + fl(K("M.64 .35Q.54 .41 .43 .34Q.53 .46 .63 .38Z" + (ohr ? "M0-.03C-.06-.18-.24-.16-.22 .03C-.21 .13-.17 .19-.11 .21C-.16 .14-.18 .08-.18 .02C-.19-.11-.08-.13 0-.03ZM-.03 .03Q-.15-.05-.12 .12Q-.11 .03-.03 .03Z" : "")), H.z)
    + fl(K("M.34-.03A.06 .09 0 1 0 .46-.03A.06 .09 0 1 0 .34-.03Z" + (frau ? "M.24-.06Q.33-.18 .48-.12Q.36-.12 .31-.07Z" : "")), TINTE)
    + (ha ? fl(K(ha.f), haar) + fl(K(ha.k), R.s) + fl(K(ha.g), misch(haar, "#fff3e2", .1)) + (kopf === "zopf" ? fl(K("M-.64-.6Q-.56-.58-.52-.52Q-.62-.38-.56-.2Q-.62-.17-.68-.18Q-.74-.4-.64-.6Z"), band) : "") : "")
    + (de ? fl(K(kap ? BRAUE + "M.5-.52C.42-.42 .3-.3 .24-.08Q.12 0-.1 .2V-.4L.3-.62Z" : UNTER), haar)
      + (kopf === "muetze" ? ei(x - s * .04, y - 1, .22, .21, misch(hut, "#fffdf8", .82)) : "") + fl(K(de.f), T.g) + fl(K(de.s), T.s) + (de.g ? fl(K(de.g), misch(hut, "#fffaf0", .17)) : "") + (de.b ? fl(K(de.b), hellig(hut) < .24 ? misch(hut, "#efe3d8", .3) : imSchatten(hut, .34)) : "")
      : ha ? "" : fl(K(BRAUE), misch(haut, TINTE, .6)) + fl(K("M-.42-.4C-.24-.6 .1-.62 .32-.48C.14-.66-.24-.7-.42-.4Z"), misch(haut, "#fff", .3)))
    + (brille ? li(pfad("M.27-.03A.14 .15 0 1 0 .55-.03A.14 .15 0 1 0 .27-.03ZM.27-.05L-.04-.09M.55-.05L.6-.02", s, x, y), TINTE, .04) : ""); };
const HALS = "M-.34 .05C-.3 .34-.32 .58-.38 .78Q-.08 1 .22 .8C.18 .68 .16 .5 .18 .3Z";

// ---- Arme und Hände ----
const richt = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || .01; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
const pkt = (a, u, t, n, q) => `${f(a[0] + u[0] * t + n[0] * q)} ${f(a[1] + u[1] * t + n[1] * q)} `;   // von a aus t weit längs u und q weit quer (n)
// Hand mit Mitte bei (x, y); u = Richtung des Unterarms als [dx, dy], der Daumen zeigt nach vorn oben. fern = liegt im Schatten.
export const hand = ({ x = 0, y = 0, u = [1, 0], s = 1, haut = HAUT[0], fern, kante } = {}) => { const l = Math.hypot(...u) || 1, a = [u[0] / l * 1.1, u[1] / l * 1.1], k = -a[1] * s - a[0] > 0 ? 1 : -1, n = [-a[1] * k, a[0] * k], H = hautton(haut);
  const h = d => flaeche(d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, p, q) => pkt([x, y], a, +p, n, +q)));
  // Haut auf Haut (Hand vor dem Gesicht): feine Kante, damit sie sich abhebt
  const form = fl(h("M-.3 .1L-.08 .12Q.02 .26 .12 .22Q.19 .18 .13 .08Q.3 .07 .31 -.04Q.28 -.17 .08 -.17L-.3 -.11Z"), fern ? H.f : haut);
  return (kante ? form.replace("<path ", `<path stroke="${H.s}" stroke-width=".05" `) : form) + (fern ? "" : fl(h("M.14 .08Q.04 .1 -.04 .03Q.04 .07 .14 .05ZM.15 -.04Q.24 -.02 .31 -.05Q.24 -.05 .15 -.07Z"), H.s)); };
// Arm von der Schulter (von) zur Hand (bis) mit Ellbogen: Ober- und Unterarm sind gleich lang; liegt die Hand näher an der Schulter, knickt er ein.
// Hand unter der Schulter: Ellbogen nach hinten unten. Hand auf Schulterhöhe oder darüber (vor dem Mund, an der Kamera, erhoben): Der Ellbogen hängt
// nach unten – sonst stünde er bei einer Hand vor dem Gesicht oben im Gesicht. lang = Länge von Ober- bzw. Unterarm,
// auge = [x, y] des Auges, das ein erhobener Arm frei lassen soll, fern = hinterer Arm (liegt im Schatten).
export const armbild = ({ s = 1, von, bis, mantel = "#6b7fa3", haut = HAUT[0], kurzarm, fern, lang = .84, auge } = {}) => {
  const dx = bis[0] - von[0], dy = bis[1] - von[1], d = Math.hypot(dx, dy) || .01, M = stoff(mantel), H = hautton(haut); let eb = [von[0] + dx / 2, von[1] + dy / 2];
  // fast gestreckte Arme beugen sich nur leicht (der Rest der Beugung zeigt zum Betrachter)
  if (d < lang * 2 - .03) { const h = Math.sqrt(lang * lang - d * d / 4) * (d > 1 ? Math.max(.3, 2 - d) : 1), [mx, my] = eb, nx = -dy / d * h, ny = dx / d * h, wert = p => -s * p[0] + p[1] * .7, a = [mx + nx, my + ny], b = [mx - nx, my - ny];
    eb = dy > 0 ? (wert(a) > wert(b) ? a : b) : a[1] > b[1] ? a : b; }
  // erhobener Arm: Der Ellbogen weicht nach vorn oder (Hände über dem Kopf) nach hinten aus, bis das Auge frei ist
  const weg = (a, b) => { const t = Math.max(0, Math.min(1, ((auge[0] - a[0]) * (b[0] - a[0]) + (auge[1] - a[1]) * (b[1] - a[1])) / ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 || 1))); return Math.hypot(a[0] + t * (b[0] - a[0]) - auge[0], a[1] + t * (b[1] - a[1]) - auge[1]); };
  if (auge && dy < -.5 && Math.hypot(bis[0] - auge[0], bis[1] - auge[1]) > .5) { const mitte = eb; for (let i = 0; i < 20; i++) { const j = i >> 1; eb = i % 2 ? [mitte[0] - s * j * .06, mitte[1]] : [mitte[0] + s * j * .06, mitte[1] + j * .03]; if (Math.min(weg(von, eb), weg(eb, bis)) > .48) break; } }
  const u = richt(von, eb), v = richt(eb, bis), kreuz = u[0] * v[1] - u[1] * v[0], knick = Math.abs(kreuz) > .1;
  // k = Außenseite der Beuge; beim gestreckten Arm die untere bzw. hintere Seite. Dort liegt der Schatten.
  const k = knick ? (kreuz > 0 ? 1 : -1) : s * u[1] * .6 + u[0] > 0 ? -1 : 1, n = [u[1] * k, -u[0] * k], m = [v[1] * k, -v[0] * k], cos = Math.sqrt(Math.max(.1, (1 + u[0] * v[0] + u[1] * v[1]) / 2)), w = richt([0, 0], [n[0] + m[0], n[1] + m[1]]);
  const P = (a, q, r, t = 0) => pkt(a, q === m ? v : u, t, q, r), I = (r, t) => pkt(eb, w, 0, w, -Math.min(r / cos, .46) + (t || 0)), Z = d => flaeche(d);
  const aussen = (r0, r1, r2, e) => `Q${pkt([(von[0] + eb[0]) / 2, (von[1] + eb[1]) / 2], u, 0, n, (r0 + r1) / 2 + .03)}${P(eb, n, r1, -.05)}Q${pkt(eb, w, 0, w, Math.min(r1 / cos, r1 * 1.5))}${P(eb, m, r1, .07)}Q${pkt([(bis[0] + eb[0]) / 2, (bis[1] + eb[1]) / 2], v, 0, m, (r1 + r2) / 2 + .025)}${P(bis, m, r2, -e)}`;
  const form = (r0, r1, r2, e) => `M${P(von, n, r0)}${aussen(r0, r1, r2, e)}L${P(bis, m, -r2, -e)}L${I(r1)}L${P(von, n, -r0)}A${r0} ${r0} 0 0 ${k > 0 ? 1 : 0} ${P(von, n, r0)}Z`;
  const halb = (r0, r1, r2, e) => `M${P(von, n, r0)}${aussen(r0, r1, r2, e)}L${P(bis, m, r2 * .3, -e)}Q${pkt(eb, w, 0, w, r1 * .3)}${P(von, n, r0)}Z`;
  // eine ruhige Falte in der Beuge
  const i1 = Math.min(.21 / cos, .46), e1 = [eb[0] - w[0] * i1, eb[1] - w[1] * i1], falte = knick && cos < .93 ? `M${pkt(e1, u, -.03, w, 0)}Q${pkt(eb, w, 0, w, -.1)}${pkt(eb, w, 0, w, .04)}Q${pkt(eb, w, 0, w, -.1)}${pkt(e1, v, .05, w, 0)}Z` : "";
  const hd = hand({ x: bis[0], y: bis[1], u: v, s, haut, fern, kante: auge && Math.hypot(bis[0] - auge[0] + s * .33, bis[1] - auge[1] - .07) < .78 });
  if (kurzarm) { const e = [von[0] + (eb[0] - von[0]) * .8, von[1] + (eb[1] - von[1]) * .8], aermel = `M${P(von, n, .25)}L${P(e, n, .25)}L${P(e, n, -.24)}L${P(von, n, -.25)}A.25 .25 0 0 ${k > 0 ? 1 : 0} ${P(von, n, .25)}Z`, arm = form(.18, .16, .11, .15);
    return fl(Z(arm), fern ? H.f : haut) + (fern ? "" : fl(Z(halb(.18, .16, .11, .15)), H.s)) + hd + fl(Z(aermel), fern ? M.f : M.l) + (fern ? "" : fl(Z(`M${P(von, n, .22, .02)}L${P(e, n, .25)}L${P(e, n, -.24)}L${P(e, n, -.235, -.06)}L${P(e, n, .1, -.07)}Q${P(e, n, .14, -.3)}${P(von, n, .22, .02)}Z`), M.s)); }
  return hd + fl(Z(form(.25, .21, .165, .17)), fern ? M.f : M.l) + (fern ? "" : fl(Z(halb(.25, .21, .165, .17) + falte), M.s)); };

// ---- Beine und Schuhe ----
const SCHUH = "M-.2-.36C-.24-.22-.27-.1-.25 0H.5C.62 0 .62-.11 .52-.15C.38-.21 .26-.2 .16-.38Z", BALLERINA = "M-.14-.32C-.2-.2-.2-.06-.17 0H.44C.54 0 .53-.12 .42-.15C.32-.17 .24-.08 .1-.1Q-.08-.14-.08-.3Z";
// Schuh: Knöchel über x, Sohle auf y; halb: true = ausgeschnittener Schuh zum Rock
export const schuhbild = ({ s = 1, x = 0, y = 0, schuh = TINTE, halb } = {}) => fl(flaeche(halb ? BALLERINA : SCHUH, s, x, y), schuh);
const STEH = ["M-.29-2.1H.28C.3-1.6 .25-1.3 .22-1.1C.2-.8 .19-.5 .2-.24Q0-.15-.22-.23C-.21-.6-.27-.8-.24-1.1C-.24-1.4-.3-1.7-.29-2.1Z", "M-.17-1.5H.17C.2-1.1 .1-.8 .09-.3Q.2-.16 .42-.1V-.03H-.14C-.12-.6-.26-.85-.19-1.1C-.15-1.25-.17-1.4-.17-1.5Z"];
const OBER = ["M-.29-2.1H.28C.3-1.7 .24-1.4 .23-1.1A.23 .23 0 0 1-.23-1.1C-.24-1.4-.3-1.7-.29-2.1Z", "M-.19-2.05H.2L.17-1.1A.17 .17 0 0 1-.17-1.1Z"];
const UNTEN = ["M-.23-1.1A.23 .23 0 0 1 .23-1.1C.22-.8 .19-.5 .2-.24Q0-.15-.22-.23C-.21-.6-.28-.8-.23-1.1Z", "M-.17-1.1A.17 .17 0 0 1 .17-1.1C.17-.8 .1-.7 .09-.3Q.2-.16 .42-.1V-.03H-.14C-.12-.6-.24-.8-.17-1.1Z"];
const SCHATTEN_BEIN = "M-.29-1.98H.28V-1.8Q0-1.72-.17-1.74C-.15-1.3-.1-1-.12-.2L-.22-.23C-.21-.6-.27-.8-.24-1.1C-.24-1.4-.3-1.7-.29-1.98Z", SCHATTEN_SITZ = "M-.3-1.84Q-.26-1.7-.14-1.7H.78Q.95-1.7 .96-1.54L.98-.23L1.1-.19L1.08-1.5Q1.08-1.84 .8-1.85Z";
const SITZ_NACKT = "M-.14-2.16L.98-2.12Q1.38-2.1 1.37-1.78C1.38-1.2 1.3-.8 1.29-.3Q1.4-.16 1.62-.1V-.03H1.06C1.08-.6 .94-.9 1.02-1.5Q1.02-1.72 .84-1.72H-.14Z";
const SITZ = "M-.14-2.24L.96-2.2Q1.43-2.18 1.44-1.78L1.4-.25Q1.2-.15 .98-.23L.96-1.54Q.95-1.7 .78-1.7H-.14Q-.34-1.72-.34-2Z";
// Ein Bein als eigener Baustein. teil: "ganz" = Standbein samt Schuh, Hüfte bei (x, y), Boden bei y + lang (2.05)
//   "ober" = Oberschenkel, Hüfte bei (x, y), Knie bei y + lang (.95) · "unter" = Unterschenkel samt Schuh, Knie bei (x, y), Sohle bei y + lang (1.1)
//   "sitz" = Bein einer sitzenden Figur: Hüfte bei (x, y), Oberschenkel waagerecht nach vorn, Sohle bei y + 2.05
// nackt: true = Bein in Hautfarbe mit halbem Schuh (hose = haut oder Strumpffarbe); fern = hinteres Bein; schuh: "" = ohne Schuh.
export const beinbild = ({ s = 1, x = 0, y = 0, teil = "ganz", lang, hose = "#4b5261", schuh = TINTE, nackt, fern } = {}) => {
  const i = nackt ? 1 : 0, B = nackt && hellig(hose) > .24 ? hautton(hose) : stoff(hose), oben = teil === "unter" ? -1.1 : -2.05, voll = { ganz: 2.05, ober: .95, unter: 1.1, sitz: 2.05 }[teil], g = (lang || voll) / voll;
  const setz = d => flaeche(d.replace(/([MLQCHVAZ])([^MLQCHVAZ]*)/g, (_, b, r) => b === "Z" ? "Z" : b + (r.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number).map((w, j) => b === "V" || (b === "A" ? j % 7 === 6 : b !== "H" && j % 2) ? f((w - oben) * g) : b === "A" && j % 7 === 1 ? f(w * g) : w).join(" ")), s, x, y);
  const form = { ganz: STEH, ober: OBER, unter: UNTEN, sitz: [SITZ, SITZ_NACKT] }[teil][i], sch = { ganz: [SCHATTEN_BEIN, "M-.17-1.5H.17V-1.1Q0-1.02-.19-1.1Z"], ober: ["M-.29-2.1H-.08C-.08-1.7-.1-1.4-.1-.89Q-.22-.95-.23-1.1C-.24-1.4-.3-1.7-.29-2.1Z", ""], unter: ["M-.23-1.1Q-.18-1.24-.1-1.2C-.11-.9-.1-.6-.12-.21L-.22-.23C-.21-.6-.28-.8-.23-1.1Z", ""], sitz: [SCHATTEN_SITZ, ""] }[teil][i];
  const fuss = schuh && teil !== "ober" ? schuhbild({ s, x: x + (teil === "sitz" ? s * 1.2 : 0), y: y + (lang || voll), schuh, halb: nackt }) : "", haut = fl(setz(form), fern ? B.f : B.g) + (fern || !sch ? "" : fl(setz(sch), B.s));
  return nackt ? haut + fuss : fuss + haut; };

// ---- Rumpf ---- runde Schultern, leichte Taille, gewölbter Saum; der Hals steckt im Ausschnitt
const KRAGEN = "M-.25-4.05Q0-3.76 .23-4";
const RUECKEN = "C-.5-3.98-.66-3.84-.69-3.5C-.71-3.2-.61-2.9-.61-2.62C-.61-2.36-.69-2.2-.7-1.96", BRUST = "C.7-2.25 .63-2.45 .63-2.72C.63-3 .71-3.2 .66-3.5C.61-3.82 .44-3.95 .23-4";
const RUMPF = `M-.25-4.05${RUECKEN}Q0-1.82 .7-1.97${BRUST}Q0-3.76-.25-4.05Z`;
const KLEID = "M-.25-4.05C-.48-3.98-.63-3.84-.65-3.5C-.67-3.2-.5-3-.5-2.78C-.56-2.3-.84-1.74-1.02-1.3Q-.84-1.16-.58-1.24Q-.3-1.1 0-1.2Q.3-1.08 .58-1.22Q.86-1.14 1.02-1.28C.86-1.76 .58-2.3 .52-2.78C.52-3 .7-3.2 .65-3.5C.6-3.82 .44-3.95 .23-4Q0-3.76-.25-4.05Z";
// Schatten auf dem Rücken; die Grenze läuft als ruhige Kurve vom Kragen zum Saum
const RUECKSEITE = `M-.25-4.05${RUECKEN}Q-.5-1.925-.26-1.9C-.3-2.3-.1-2.6-.18-3C-.25-3.35-.4-3.6-.25-4.05Z`, BUENDCHEN = "M-.25-4.05L-.33-4.02Q0-3.6 .31-3.97L.23-4Q0-3.76-.25-4.05Z";
const KLEIDSEITE = "M-.25-4.05C-.48-3.98-.63-3.84-.65-3.5C-.67-3.2-.5-3-.5-2.78C-.56-2.3-.84-1.74-1.02-1.3Q-.84-1.16-.58-1.24L-.5-1.2C-.44-1.8-.2-2.3-.2-2.78C-.14-3.2-.42-3.6-.25-4.05Z";
// Im Sitzen liegt der Rock über den Oberschenkeln
const KLEID_SITZT = "M-.25-4.05C-.48-3.98-.63-3.84-.65-3.5C-.67-3.2-.5-3-.5-2.78C-.58-2.5-.72-2.1-.66-1.72Q.2-1.6 1.2-1.66C1.36-1.9 1.3-2.28 1.1-2.34Q.66-2.4 .52-2.78C.52-3 .7-3.2 .65-3.5C.6-3.82 .44-3.95 .23-4Q0-3.76-.25-4.05Z";
const KLEIDSEITE_SITZT = "M-.25-4.05C-.48-3.98-.63-3.84-.65-3.5C-.67-3.2-.5-3-.5-2.78C-.58-2.5-.72-2.1-.66-1.72Q.2-1.6 1.2-1.66L1.27-1.84Q.5-1.8-.06-2.06C-.2-2.3-.2-2.5-.2-2.78C-.14-3.2-.42-3.6-.25-4.05Z";
// Breite des Rumpfs in der Höhe y (hinten, vorn) – danach richten sich Streifen, Gurte und Westen
const KANTE = [RUECKEN, BRUST].map((d, i) => { const n = d.match(/-?(?:\d+\.?\d*|\.\d+)/g).map(Number), p = []; let a = i ? [.7, -1.97] : [-.25, -4.05];
  for (let j = 0; j < n.length; j += 6) { const c = n.slice(j, j + 6); for (let t = 0; t <= 1; t += .05) { const u = 1 - t, w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t]; p.push([0, 1].map(e => w[0] * a[e] + w[1] * c[e] + w[2] * c[2 + e] + w[3] * c[4 + e])); } a = c.slice(4); } return p; });
const breite = y => KANTE.map(p => p.reduce((a, b) => Math.abs(b[1] - y) < Math.abs(a[1] - y) ? b : a)[0]);
// Streifen quer über den Rumpf von y1 bis y2 (oben, unten), der Körperform folgend – für Ringelpullis, Reflexstreifen, Gürtel, Schärpen
export const rumpfband = (y1, y2, s = 1) => { const [a, b] = breite(y1), [c, d] = breite(y2); return flaeche(`M${f(a)} ${y1}Q0 ${f(y1 + .1)} ${f(b)} ${y1}L${f(d)} ${y2}Q0 ${f(y2 + .1)} ${f(c)} ${y2}Z`, s); };
// Umriss des Rumpfs, etwa für Westen und Schürzen
export const rumpfform = (s = 1) => flaeche(RUMPF, s);
// Ältere Stücke zeichnen Westen und Streifen als gerade Kästen: Sie bekommen hier von selbst den Schnitt des Rumpfs.
const WESTE_ALT = "M-.72 -1.95L-.66 -3.5Q-.66 -3.98 -.2 -3.98H.2Q.66 -3.98 .66 -3.5L.72 -1.95Z", STREIF_ALT = /M-(\.[67]\d?) (-[123](?:\.\d+)?)h(1\.[2-4]\d?)v(\.\d+)h-\3Z/g;
const angepasst = (vorn, s) => vorn.replace(WESTE_ALT, rumpfform(s)).replace(STREIF_ALT, (_, x, y, w, h) => rumpfband(+y, f(+y + +h), s));

// Kleine Figur von der Seite: Füße bei (0, 0), etwa 5,4 Einheiten hoch (mit am(x, FUSS, 1.3, figur({...})) ≈ 7 hoch = Erwachsene).
// s = Blickrichtung (1 rechts, -1 links). kopf: kurz | lang | zopf | dutt | glatze | muetze | kappe | hut | helm | kapuze (hut = Farbe dafür).
// bart: true | "kurz", brille: true = ältere oder markantere Gesichter.
// schnitt: pulli (Vorgabe) | jacke (offen über ruhigem Pullover, nur auf Angabe) | anzug (von selbst, wenn mantel und hose gleich sehr dunkel sind
// und vorn leer ist) | shirt (von selbst bei kurzarm) | kleid (bei rock) | regen (von selbst bei kapuze).
// sitzen: Oberschenkel waagerecht nach vorn (Sitzfläche bei y = -1.75); beine = eigene Zeichnung statt der Beine.
// gehen: Beine und Arme schwingen (takt = Sekunden je Schritt). armV/armH = [x, y] der vorderen/hinteren Hand (sonst hängen die Arme).
// klV/klH = Klasse für den vorderen/hinteren Arm (dreht sich um die Schulter; was in der Hand liegt, dreht mit).
// vorn/hinten = eigene Zeichnung vor bzw. hinter der Figur (z. B. Tasche, Rucksack), inHand/inHandH = Zeichnung an der vorderen/hinteren Hand.
// rock: true = Rock oder Gewand (Beine in Hautfarbe, mit strumpf in dieser Farbe).
// Gehen: Takt und Schrittweite ergeben sich von selbst aus dem Tempo (fahrt/hinher geben es als --fv weiter) und der Größe
// der Figur (--fg an der Gruppe mit fu-geht) – so rutschen die Füße nicht über den Boden. --takt lässt sich fest vorgeben.
// Kopf, Hand, Arm, Bein und Schuh gibt es auch einzeln: kopfbild, hand, armbild, beinbild, schuhbild.
export function figur({ s = 1, mantel = "#6b7fa3", hose = "#4b5261", haut = HAUT[0], haar = "#4a3a2e", schuh = TINTE, kopf = "kurz", hut = "#d6243a", rock = false,
  gehen = false, takt = .5, armV, armH, vorn = "", hinten = "", inHand = "", schatten = true, sitzen = false, beine, klV = "", klH = "", schwung = false, kurzarm = false, inHandH = "", strumpf, schnitt, bart, brille } = {}) {
  const dunkel = hellig(mantel) < .24, M = stoff(mantel), H = hautton(haut), R = d => flaeche(d, s), HUEFTE = -2.05, KNIE = -1.1, bf = rock ? strumpf || haut : hose;
  schnitt = rock ? "kleid" : schnitt || (kopf === "kapuze" ? "regen" : kurzarm ? "shirt" : dunkel && mantel === hose && !vorn && !["helm", "muetze"].includes(kopf) ? "anzug" : "pulli");
  // Beine: im Stand in einem Stück; im Gehen Ober- und Unterschenkel mit Knie (das Knie beugt sich, wenn das Bein nach vorn schwingt)
  const teil = (x, teil, fern, mehr) => beinbild({ s, x, y: teil === "unter" ? KNIE : HUEFTE, teil, hose: bf, schuh, nackt: rock, fern, ...mehr });
  const geht = (x, nr) => dreh(`fu-o${nr}`, x, HUEFTE, dreh(`fu-u${nr}`, x, KNIE, teil(x, "unter", nr > 1), fs(s)) + teil(x, "ober", nr > 1), fs(s));
  const form = sitzen ? "sitz" : "ganz", vx = sitzen ? 1.2 : 0;
  const schuhe = [-1, 1].map(i => fl(flaeche(rock ? BALLERINA : SCHUH, s, s * (vx + i * .26)), i > 0 ? schuh : imSchatten(schuh, .25))).join(""), paar = teil(-s * .26, form, true, { schuh: "" }) + teil(s * .26, form, false, { schuh: "" });
  const unten = beine !== undefined ? beine : gehen && !sitzen ? geht(-s * .26, 2) + geht(s * .26, 1) : rock ? paar + schuhe : schuhe + paar;
  // Arme: hängen sie ohne Angabe herab, sind sie fast gestreckt
  const arm = (von, bis, kl, fern, lang, mit) => { const p = armbild({ s, von, bis, mantel, haut, kurzarm, fern, lang, auge: fern ? 0 : [s * .45, -4.69] }) + mit; return kl ? dreh(kl, von[0], von[1], p, fs(s)) : p; };
  // Rumpf; liegt vorn eine Weste oder ein Streifen darauf, kommt der Schatten durchscheinend darüber
  const vo = angepasst(vorn, s), belegt = vo !== vorn, inn = dunkel ? misch(mantel, "#e9dfd4", .62) : hellig(mantel) > .84 ? imSchatten(mantel, .12) : misch(mantel, "#ece4da", .6);
  const S = d => fl(R(d), M.s), Li = d => fl(R(d), M.l);
  const kleidung = belegt ? "" : {
    pulli: () => S(RUECKSEITE + BUENDCHEN), shirt: () => S(RUECKSEITE + BUENDCHEN),
    jacke: () => fl(R(KRAGEN + "L.34-3.3L.37-1.91Q.1-1.87-.1-1.88L-.01-3.2Z"), inn) + S(RUECKSEITE + "M-.25-4.05L-.36-3.84L-.1-3.36L-.14-1.9H-.04L.05-3.2L-.04-3.6ZM.23-4L.27-3.6L.33-3.2L.35-1.93H.4L.42-3.3L.4-3.9ZM-.25-4.05Q0-3.76 .23-4L.24-3.9Q0-3.62-.2-3.9Z") + Li("M-.25-4.05L-.4-3.86L-.12-3.44L-.01-3.7ZM.23-4L.4-3.92L.42-3.5L.22-3.74Z"),
    anzug: () => fl(R(KRAGEN + "L.26-3.66L.18-3L-.03-3.5Z"), "#efe9e1") + S(RUECKSEITE + "M.07-3.84L.1-3.36L.18-3.02L.22-3.4L.17-3.84Z") + Li("M-.25-4.05L-.42-3.82L-.32-3.56L.17-2.98L.03-3.5ZM.17-3L.2-1.91H.23Z"),
    kleid: () => sitzen ? S(KLEIDSEITE_SITZT + BUENDCHEN) : S(KLEIDSEITE + "M.02-2.74C.06-2.2-.06-1.7-.04-1.18Q.1-1.14 .2-1.15C.18-1.7 .16-2.2 .02-2.74ZM.3-2.74C.4-2.2 .46-1.7 .48-1.2L.66-1.2C.62-1.7 .46-2.2 .3-2.74Z" + BUENDCHEN + "M-.5-2.84V-2.76Q0-2.62 .52-2.76V-2.84Q0-2.7-.5-2.84Z"),
    regen: () => S(RUECKSEITE + "M.1-3.7L.14-1.89H.17L.13-3.7ZM.32-3.7L.38-1.92H.41L.35-3.7ZM-.34-2.66V-2.61L-.06-2.55V-2.6ZM.46-2.58V-2.53L.64-2.58V-2.63Z") + fl(R("M.13-3.7L.17-1.89L.38-1.92L.32-3.7Z"), M.l),
  }[schnitt]();
  return (schatten ? ei(s * (sitzen ? .6 : .08), 0, 1.2, .17, "#112", .14) : "") + hinten
    + arm([-s * .34, -3.7], armH || [-s * .46, -2.26], gehen && (!armH || schwung) ? "fu-a2" : klH, true, armH ? .84 : .745, inHandH)
    + unten + fl(flaeche(HALS, s, s * .08, -4.66), H.s) + (vo.includes(rumpfform(s)) ? "" : fl(R(rock ? sitzen ? KLEID_SITZT : KLEID : RUMPF), M.g)) + kleidung + vo + (belegt ? fl(R(RUECKSEITE), "#213", .15) : "")
    + kopfbild({ s, x: s * .08, y: -4.66, haut, haar, kopf, hut, bart, brille, band: mantel })
    + arm([s * .3, -3.7], armV || [s * .6, -2.22], gehen && (!armV || schwung) ? "fu-a1" : klV, false, armV ? .84 : .765, inHand);
}

// Kurzformen: Linie (ohne Füllung), Fläche, Ellipse
export const L = (d, farbe, w = .3, mehr = "") => `<path fill="none" stroke="${farbe}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"${mehr ? " " + mehr : ""}/>`;
export const F = (d, farbe, mehr = "") => `<path fill="${farbe}" d="${d}"${mehr ? " " + mehr : ""}/>`;
export const E = (cx, cy, rx, ry, farbe, mehr = "") => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${farbe}"${mehr ? " " + mehr : ""}/>`;
export const schatten = (rx, x = 0) => `<ellipse cx="${x}" cy="0" rx="${rx}" ry=".22" fill="#000" opacity=".12"/>`;
// Szene am Ufer: innen gilt y = 0 als Boden (Oberkante Kaimauer), x = 0 als Mitte des Platzes
export const amUfer = innen => `<g transform="translate(0 ${FUSS})">${innen}</g>`;

// Kleiner Vogel von der Seite (sitzt): Füße bei (0, 0), etwa 2 lang mit Schwanz und Schnabel. s = Blickrichtung. fluegel = eigene Flügelfarbe (Möwe).
export const vogel = ({ s = 1, farbe = "#8a7460", bauch = "#d8c8b2", schnabel = "#e8a23c", fluegel } = {}) => { const V = d => flaeche(d, s), dunkel = hellig(farbe) < .24, hell = hellig(farbe) > .84, fl2 = fluegel || (dunkel ? misch(farbe, "#efe3d8", .14) : imSchatten(farbe, hell ? .2 : .26));
  return li(pfad("M-.08-.26L-.04-.02M-.16 0L-.04-.02L.1 0M.16-.26L.2-.02M.08 0L.2-.02L.34 0", s), TINTE, .055)
    + fl(V("M.76-.96C.77-1.18 .62-1.29 .45-1.29C.25-1.29 .14-1.15 .03-1.04C-.22-.96-.5-.8-.68-.61L-1.14-.45L-1.08-.3L-.56-.35C-.36-.2-.12-.15 .1-.18C.46-.24 .68-.5 .7-.74Q.74-.84 .76-.96Z"), farbe)
    + fl(V("M.73-.86C.74-.5 .46-.22 .1-.18C-.12-.15-.36-.2-.52-.33C-.1-.3 .28-.5 .42-.86Q.6-.78 .73-.86Z"), bauch)
    // Flügel mit hellen Schwingenkanten
    + fl(V("M.2-.88C-.1-1-.5-.72-.96-.43C-.56-.34-.3-.34-.12-.38C.12-.44 .28-.64 .2-.88Z"), fl2)
    + fl(V("M-.72-.53C-.44-.64-.16-.66 .1-.62C-.16-.62-.42-.58-.72-.53ZM-.62-.42C-.36-.5-.14-.5 .02-.49C-.16-.46-.36-.44-.62-.42ZM-.9-.44L-1.1-.37L-.66-.47Z"), misch(farbe, "#fff6ea", dunkel ? .34 : .42))
    + fl(V("M.72-1.09Q.9-1.06 1.02-.95L.73-.97Z"), schnabel) + fl(V("M.73-.97L1.02-.95Q.86-.89 .73-.88Z"), imSchatten(schnabel, .22))
    + ei(s * .56, -1.05, .058, .058, dunkel ? "#141210" : TINTE) + ei(s * .58, -1.072, .02, .02, "#fff"); };

// Rad mit Reifen, heller Felge, Speichen und Nabe (dreht sich mit der Klasse fu-dreh; --d = Sekunden je Umdrehung).
// speichen 6 (Vorgabe) = Fahrrad mit dünnen, gekreuzten Speichen; jede andere Zahl = gerade Streben wie am Holz- oder Karrenrad.
export const rad = (x, y, r, { farbe = TINTE, d = 1.2, speichen = 6 } = {}) => { const fein = speichen === 6, kr = (q, w, c) => `<circle cx="${zk(x)}" cy="${zk(y)}" r="${zk(r * q)}" fill="none" stroke="${c}" stroke-width="${zk(r * w)}"/>`, p = (q, w) => `${f(x + Math.cos(w) * q * r)} ${f(y + Math.sin(w) * q * r)}`;
  return dreh("fu-dreh", x, y, li(pfad(Array.from({ length: fein ? 12 : speichen }, (_, i) => { const w = (i + .5) * 2 * Math.PI / (fein ? 12 : speichen), q = i % 2 ? 1 : -1; return fein ? `M${p(.13, w + q * 1.2)}L${p(.88, w - q * .12)}` : `M${p(.1, w)}L${p(.88, w)}`; }).join("")), fein ? misch(farbe, "#d8d2c8", .3) : farbe, r * (fein ? .04 : .085))
    + kr(fein ? 1.02 : 1, fein ? .15 : .2, farbe) + kr(fein ? .91 : .87, .06, fein ? "#c3bdb4" : misch(farbe, "#fff3e2", .25)) + ei(x, y, r * .15, r * .15, farbe) + ei(x, y, r * .06, r * .06, misch(farbe, "#fff3e2", .55)), `--d:${d}s`); };

// Plätze: Zwei Fundstücke mit demselben Platz erscheinen nie am selben Tag. Welche Plätze ein Festmotiv (data-fest)
// schon belegt, steht hier – an solchen Tagen bleibt der Platz dem Fest.
// Platz "ufer-*" bzw. "wasser-*": Das Stück wird um x = 0 gezeichnet und bekommt jeden Tag einen der freien Plätze
// (Ufer: Mitte bei x 537, 562, 717 oder 743, höchstens 16 breit; Wasser: 548 oder 736). spiegeln: true = an manchen
// Tagen an der Bildmitte gespiegelt (für alles, was auf einer Seite hin- und hergeht).
//   Ufer    ufer-l1 (x 528…546) · ufer-l2 (550…574) · ufer-r1 (707…726) · ufer-r2 (732…753) · ufer-weg (alles, was die Promenade entlangzieht)
//   Wasser  wasser-l (520…574) · wasser-r (706…760; das Ausflugsschiff fährt bei x 715…742, y 0…6) · wasser-weg (was über den Rhein zieht)
//   Dächer  dach-l1 (Flachdächer 530…541) · dach-kuppel (Christuskirche 541…559) · dach-l2 (559…573) · dach-l3 (Walmdach 573…584) · dach-t (Kirchturm 699…706)
//           dach-r1 (Giebel 706…721) · dach-r2 (721…740) · dach-r3 (740…758)
//   Türme   turm-a-dach · turm-b-dach · turm-a-fenster · turm-b-fenster · turm-a-wand · turm-b-wand
//   Himmel  himmel-l · himmel-r · himmel-m (über dem Dom) · himmel-zug (was quer über den Himmel zieht)
//   Hügel   huegel-l · huegel-r (ferner Hügel rechts vom Logo; auf dem Handy ist davon x 676…698 frei) · fern-l · fern-r
//   Blatt   titel · unter (Unterzeile) · rand-o, rand-ol, rand-or, rand-ul, rand-ur (Ränder und Ecken der Bühne) · logo-dom
export const BELEGT = {
  tannenbaum: ["ufer-l2", "dach-l3", "turm-b-fenster"], maibaum: ["ufer-l2", "dach-l3"], fahne: ["ufer-l2"], riesenrad: ["ufer-l1", "ufer-l2", "dach-l2", "dach-l3"], schneemann: ["ufer-r1"],
  schultuete: ["ufer-l2", "ufer-r1"], kuerbisse: ["ufer-l1", "ufer-l2", "ufer-r1"], laternen: ["ufer-l1", "ufer-l2", "ufer-r1", "ufer-r2", "ufer-weg"],
  ostern: ["ufer-l1", "ufer-l2", "ufer-r1", "ufer-r2", "ufer-weg"], nikolaus: ["dach-kuppel"],
  segelboot: ["wasser-l"], schwaene: ["wasser-l"], frachtschiff: ["wasser-l", "wasser-weg"],
  heissluftballon: ["himmel-r"], regenbogen: ["himmel-r", "huegel-r"], feuerwerk: ["himmel-l", "himmel-r", "himmel-m"], stern: ["himmel-r"],
  schlitten: ["himmel-zug", "himmel-m", "himmel-l"], drachen: ["himmel-l"], luftballons: ["himmel-r"], herzen: ["himmel-l", "himmel-r"],
  papierflieger: ["himmel-zug"], flugzeug: ["himmel-zug"], fledermaeuse: ["himmel-l", "himmel-r"], schmetterlinge: [],
  "wimpel-fastnacht": ["rand-o", "rand-ol", "rand-or"], "wimpel-bunt": ["rand-o", "rand-ol", "rand-or"], "wimpel-gelbweiss": ["rand-o", "rand-ol", "rand-or"], "wimpel-wein": ["rand-o", "rand-ol", "rand-or"],
};

// Fundstücke, die zu einem Festmotiv gehören: Sie erscheinen immer, wenn das Motiv zu sehen ist (Valentinstag: Herz im Turm).
export const MIT = { herzen: ["herzfenster"] };

// Gemeinsames CSS (wird immer mitgeladen). Eigene Bewegungen bringt jedes Fundstück in seinem css-Feld mit;
// @keyframes dort bitte fu-<name>-… nennen.
export const CSS_ALLE = `
.fu{animation:i-ein .9s ease 1.1s both}.fu-w{display:contents}
.fu-h{position:absolute;left:var(--l);top:max(var(--t),calc(8px - var(--lo,999px)));width:calc(var(--L) * var(--g) * 1.18);translate:calc(var(--ie,0) * var(--fx,0vw)) calc(var(--ie,0) * -10vh);opacity:calc(1 - var(--ip,0) * 1.8)}
.fu-hk{left:clamp(calc(50% - 50vw + 4px),var(--l),calc(50% + 50vw - var(--L) * var(--g) * 1.18 - 4px))}
@media (min-aspect-ratio:1/1){.fu-h{left:var(--lb,var(--l));top:max(var(--tb,var(--t)),calc(8px - var(--lo,999px)))}}
.fu-h>svg{display:block;width:100%;height:auto;overflow:visible;animation:i-ein 1.2s ease 1.2s both}
.fu-h svg{display:block;width:100%;height:auto;overflow:visible}
.fu-zieh{animation:fu-zieh var(--d,60s) linear var(--v,0s) infinite}.fu-zieh>svg,.fu-weg>svg{animation:i-ein 1.2s ease 1.2s both}
@keyframes fu-zieh{from{transform:translate(var(--von),0)}to{transform:translate(var(--bis),0)}}
.fu-wasser-r .i-schiff{display:none}
.fu-h.fu-spruch{--sp:clamp(2.1px,calc(var(--L) / 128),2.65px);width:calc(var(--n,120) * var(--sp))}
.fu-sp-flug{animation:fu-sp-flug 44s linear 1.6s infinite both}
@keyframes fu-sp-flug{0%{transform:translate(calc(-50vw - 100% - 16px),0)}74%,100%{transform:translate(calc(50vw + 16px),0)}}
.fu-sp-stoff{fill:#fdfcf9;stroke:#b9b1a3;stroke-width:.2}.fu-sp-seil{fill:none;stroke:#7a6a58;stroke-width:.15}
.fu-sp-tuch{transform-box:fill-box;transform-origin:100% 50%;animation:fu-sp-tuch 1.7s ease-in-out infinite alternate}
.fu-sp-tuch text{font:700 5px var(--sans,sans-serif);letter-spacing:.12px;fill:#181716}
@keyframes fu-sp-tuch{from{transform:skewY(-1.6deg)}to{transform:skewY(1.6deg)}}
.fu-b{position:absolute;z-index:2;pointer-events:none;opacity:calc(1 - var(--ip,0) * 3);animation:i-ein .8s ease 2.2s both}
.fu-b>svg{display:block;width:100%;height:auto;overflow:visible}
.i-titel{position:relative}
.fu-t{position:absolute;left:var(--tl,50%);top:var(--tt,0);width:0;height:0;pointer-events:none;font-size:1em;letter-spacing:0;animation:i-ein .5s ease 3s both}
.fu-t>svg{position:absolute;overflow:visible}
.fu-u{position:absolute;pointer-events:none;animation:i-ein .5s ease 3.2s both}.fu-u>svg{display:block;width:100%;height:auto;overflow:visible}
.fu-logo{opacity:calc(1 - var(--ip,0) * 5)}.fu-logo>svg{animation:i-ein .8s ease 2.6s both}
.fu-geht{--tn:clamp(.3,calc(1.2 * var(--fg,1.3) / var(--fv,2.6)),.64);--takt:calc(var(--tn) * 1s);--fw:clamp(.5,calc(var(--fv,2.6) * var(--tn) / (1.87 * var(--fg,1.3))),1.25);animation:fu-tritt calc(var(--takt,.5s) / 2) ease-in-out infinite alternate}
.fu-geht .fu-b1,.fu-geht .fu-b2{animation:fu-pfote calc(var(--takt,.5s) * 2) linear infinite}
.fu-geht .fu-b2{animation-delay:calc(var(--takt,.5s) * -1)}
@keyframes fu-pfote{0%,100%{transform:rotate(-24deg) scale(1,1)}50%{transform:rotate(23deg) scale(1,1);animation-timing-function:ease-in-out}76%{transform:rotate(-4deg) scale(1,.76)}}
@keyframes fu-tritt{from{transform:translate(0,0)}to{transform:translate(0,-.13px)}}
.fu-geht .fu-o1,.fu-geht .fu-o2{animation:fu-ober calc(var(--takt,.5s) * 2) linear infinite}
.fu-geht .fu-u1,.fu-geht .fu-u2{animation:fu-unter calc(var(--takt,.5s) * 2) linear infinite}
.fu-geht .fu-a1,.fu-geht .fu-a2{animation:fu-arm calc(var(--takt,.5s) * 2) ease-in-out infinite}.fu-geht .fu-a2{animation-name:fu-arm2}
.fu-geht .fu-o2,.fu-geht .fu-u2,.fu-geht .fu-a1{animation-delay:calc(var(--takt,.5s) * -1)}
@keyframes fu-ober{0%,100%{transform:rotate(calc(var(--fs,1) * var(--fw,1) * -25deg))}50%{transform:rotate(calc(var(--fs,1) * var(--fw,1) * 21deg));animation-timing-function:ease-in-out}}
@keyframes fu-unter{0%,100%{transform:rotate(calc(var(--fs,1) * 3deg))}25%{transform:rotate(calc(var(--fs,1) * 9deg))}50%{transform:rotate(calc(var(--fs,1) * var(--fk,1) * 18deg))}71%{transform:rotate(calc(var(--fs,1) * var(--fk,1) * var(--fw,1) * 58deg))}90%{transform:rotate(calc(var(--fs,1) * 12deg))}}
/* Der vordere Arm schwingt weiter nach hinten als nach vorn: Er hängt in Ruhe schon leicht vor dem Körper */
@keyframes fu-arm{0%,100%{transform:rotate(calc(var(--fs,1) * var(--fw,1) * -21deg))}50%{transform:rotate(calc(var(--fs,1) * var(--fw,1) * 36deg))}}
@keyframes fu-arm2{0%,100%{transform:rotate(calc(var(--fs,1) * var(--fw,1) * -26deg))}50%{transform:rotate(calc(var(--fs,1) * var(--fw,1) * 21deg))}}
.fu-fahrt{animation:fu-fahrt var(--d,40s) linear var(--v,0s) infinite,fu-blende var(--d,40s) linear var(--v,0s) infinite}
@keyframes fu-fahrt{from{transform:translate(var(--a),0)}to{transform:translate(var(--b),0)}}
@keyframes fu-blende{0%,100%{opacity:0}4%,96%{opacity:1}}
.fu-hinher{animation:fu-hinher var(--d,40s) linear var(--v,0s) infinite}
@keyframes fu-hinher{0%{transform:translate(var(--a),0) scale(1,1)}49.6%{transform:translate(var(--b),0) scale(1,1)}50%{transform:translate(var(--b),0) scale(-1,1)}99.6%{transform:translate(var(--a),0) scale(-1,1)}100%{transform:translate(var(--a),0) scale(1,1)}}
.fu-wipp{animation:fu-wipp var(--d,2s) ease-in-out var(--v,0s) infinite alternate}
@keyframes fu-wipp{from{transform:translate(0,0)}to{transform:translate(0,var(--h,-.3px))}}
.fu-pendel{animation:fu-pendel var(--d,3s) ease-in-out var(--v,0s) infinite alternate}
@keyframes fu-pendel{from{transform:rotate(calc(var(--w,6deg) * -1))}to{transform:rotate(var(--w,6deg))}}
.fu-dreh{animation:fu-dreh var(--d,6s) linear var(--v,0s) infinite}
@keyframes fu-dreh{to{transform:rotate(360deg)}}
.fu-blink{animation:fu-blink var(--d,1.6s) ease-in-out var(--v,0s) infinite alternate}
@keyframes fu-blink{from{opacity:.25}to{opacity:1}}
.fu-auf{animation:fu-auf var(--d,4s) ease-out var(--v,0s) infinite}
@keyframes fu-auf{0%{transform:translate(0,0);opacity:0}15%{opacity:var(--o,.9)}100%{transform:translate(var(--x,.6px),var(--h,-4px));opacity:0}}
.fu-flimmer,.fu-flimmer2{transform-box:fill-box;transform-origin:50% 50%;animation:fu-flimmer .11s linear infinite alternate}.fu-flimmer2{animation-name:fu-flimmer2}
@keyframes fu-flimmer{from{transform:scale(1,1)}to{transform:scale(1,.18)}}@keyframes fu-flimmer2{from{transform:scale(1,1)}to{transform:scale(.22,1)}}
.fu-schlag{transform-box:fill-box;transform-origin:50% 100%;animation:fu-schlag var(--d,.3s) ease-in-out var(--v,0s) infinite alternate}
@keyframes fu-schlag{from{transform:scale(1,1)}to{transform:scale(1,-.55)}}
.fu-pick{transform-box:fill-box;transform-origin:35% 100%;animation:fu-pick var(--d,3.4s) ease-in-out var(--v,0s) infinite}
@keyframes fu-pick{0%,58%,100%{transform:rotate(0deg)}66%{transform:rotate(var(--w,30deg))}74%{transform:rotate(4deg)}82%{transform:rotate(var(--w,30deg))}90%{transform:rotate(0deg)}}
.fu-huepf{animation:fu-huepf var(--d,3s) ease-out var(--v,0s) infinite}
@keyframes fu-huepf{0%,72%,100%{transform:translate(0,0)}81%{transform:translate(var(--x,0px),var(--h,-1px))}90%{transform:translate(0,0)}}
.fu-wasser{transform-box:fill-box;transform-origin:50% 100%;animation:fu-wasser var(--d,3.2s) ease-in-out var(--v,0s) infinite alternate}
@keyframes fu-wasser{from{transform:translate(0,-.12px) rotate(-1.6deg)}to{transform:translate(0,.12px) rotate(1.6deg)}}
.fu-treib{animation:fu-treib var(--d,30s) ease-in-out infinite alternate}
@keyframes fu-treib{from{transform:translate(calc(var(--x) * -1),0)}to{transform:translate(var(--x),0)}}
.fu-glitz{transform-box:fill-box;transform-origin:50% 50%;animation:fu-glitz var(--d,3.4s) ease-in-out var(--v,0s) infinite alternate}
@keyframes fu-glitz{from{transform:scale(.78,1);opacity:.45}to{transform:scale(1.05,1);opacity:.8}}
.fu-kiel{animation:fu-kiel var(--d,1.4s) linear var(--v,0s) infinite}
@keyframes fu-kiel{0%{transform:translate(0,0);opacity:0}12%{opacity:var(--o,.85)}100%{transform:translate(var(--x,-5px),0);opacity:0}}
.fu-ring{transform-box:fill-box;transform-origin:50% 50%;animation:fu-ring var(--d,2.6s) ease-out var(--v,0s) infinite}
@keyframes fu-ring{from{transform:scale(.3);opacity:.9}to{transform:scale(1.3);opacity:0}}
`;
