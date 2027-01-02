// Fundstücke am Rheinufer, Teil 3 (für den Jahreskalender 2027): Leute mit Beruf, Rad oder Instrument und zwei Mainzer Herzensangelegenheiten.
// Alle Szenen stehen in szene() oder am(0, 0, 1.3, …): Darin gelten die Maße der Figur (Erwachsene 5,4 hoch, Boden y = 0), Platz ist von x = -6 bis 6.
import { f, am, dreh, fahrt, hinher, figur, vogel, rad, kopfbild, armbild, beinbild, schuhbild, misch, imSchatten, TINTE, HAUT, kreis, L, F, E, schatten, amUfer, FUSS } from "./hilfen.mjs";
import { geht, pendel, tretwerk, fahrradhelm, raedchen, standrad, hund } from "./teile.mjs";
import { hocker, becher, glas, note, herz, warnweste, sonnenschirm } from "./dinge.mjs";

const szene = innen => amUfer(am(0, 0, 1.3, innen));
// Geht in einer Gruppe, die schon 1,3-fach gezeigt wird
const schreitet = (x, o) => geht(x, o, 1, undefined, "--fg:1.3");
const auf = (innen, { d = 4, v = 0, x = .6, h = -4, o = .9 } = {}) => `<g class="fu-auf" style="--d:${d}s;--v:${v}s;--x:${x}px;--h:${h}px;--o:${o}">${innen}</g>`;
const klang = (x, y, v, art = "achtel", dx = .8) => auf(note({ x, y, art, g: .62 }), { d: 4.2, v, x: dx, h: -2.2 });
const spatz = (x, y, g, s = 1) => am(x, y, g, vogel({ s, farbe: "#8a6a4c", bauch: "#dccdb6", schnabel: "#6b5a48" }));
// Geschlossenes Lid über dem Auge eines kopfbild(); x, y = Kopfmitte, g = Maßstab
const lid = (x, y, haut, g = 1) => E(x + .4 * g, y - .03 * g, .11 * g, .13 * g, haut) + L(`M${f(x + .3 * g)} ${f(y - .01 * g)}Q${f(x + .4 * g)} ${f(y + .07 * g)} ${f(x + .51 * g)} ${f(y - .01 * g)}`, "#5a4438", f(.055 * g));

// Rohr oder Seil entlang von Punkten [x, y, halbe Dicke]: glatte Mittellinie, sauberer Rand
const rohr = (p, n = 3) => { const q = [], g = i => p[Math.max(0, Math.min(p.length - 1, i))];
  for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; q.push([0, 1, 2].map(j => j === 2 ? b[2] + (c[2] - b[2]) * t : .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); }
  q.push(p.at(-1)); const r = (s, o = 1) => q.map((w, i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [f(w[0] - s * (b[1] - a[1]) / l * w[2] * o), f(w[1] + s * (b[0] - a[0]) / l * w[2] * o)].join(" "); });
  return { ganz: `M${r(1).join("L")}L${r(-1).reverse().join("L")}Z`, rechts: `M${r(1).join("L")}L${r(1, .35).reverse().join("L")}Z`, links: `M${r(-1).join("L")}L${r(-1, .3).reverse().join("L")}Z` }; };

// Zwei Glieder (Bein oder Arm), deren Ende einer Bahn folgt: weg(t) = [x, y, Kippung des Fußes] für t = 0…1. Gelenk bei (x, y), a und b = Längen,
// k = 1: Das Knie zeigt nach rechts (beim Arm -1). Liefert Regeln und das fertige Glied aus drei Zeichnungen, jede hängt gerade nach unten.
const gelenk = (kz, x, y, a, b, weg, d, k = 1, N = 12) => { const o = [], u = [], s = [], g = n => Math.round(n * 10) / 10, grad = (p, q) => Math.atan2(-p, q) * 180 / Math.PI;
  for (let i = 0; i <= N; i++) { const [ex, ey, kipp = 0] = weg(i / N % 1), dx = ex - x, dy = ey - y, l = Math.hypot(dx, dy), e = Math.min(l, a + b - .01), p = (a * a - b * b + e * e) / (2 * e), h = k * Math.sqrt(Math.max(0, a * a - p * p)), ux = dx / l, uy = dy / l;
    const gx = ux * p + uy * h, gy = uy * p - ux * h, w1 = grad(gx, gy), w2 = grad(ux * e - gx, uy * e - gy), z = f(i / N * 100) + "%{transform:rotate("; o.push(z + g(w1) + "deg)}"); u.push(z + g(w2 - w1) + "deg)}"); s.push(z + g(kipp - w2) + "deg)}"); }
  return { css: [["o", o], ["u", u], ["s", s]].map(([n, v]) => `.fu-${kz}-${n}{animation:fu-${kz}-${n} ${d}s linear var(--v,0s) infinite}@keyframes fu-${kz}-${n}{${v.join("")}}`).join(""),
    bild: (oben, unten, ende = "", v = 0, obenauf = true) => { const t = dreh(`fu-${kz}-u`, x, y + a, (ende ? dreh(`fu-${kz}-s`, x, y + a + b, ende) : "") + unten); return `<g style="--v:${v}s">` + dreh(`fu-${kz}-o`, x, y, obenauf ? t + oben : oben + t) + `</g>`; } }; };
// Ruhendes Bein mit gebeugtem Knie: Hüfte (x, y), Sohle bei (fx, fy)
const standbein = (x, y, fx, fy, { hose, schuh = TINTE, fern } = {}) => { const a = .95, b = .82, dx = fx - x, dy = fy - .28 - y, e = Math.min(Math.hypot(dx, dy), a + b - .01), p = (a * a - b * b + e * e) / (2 * e), h = Math.sqrt(a * a - p * p), ux = dx / e, uy = dy / e, kx = x + ux * p + uy * h, ky = y + uy * p - ux * h, w = (p, q) => f(Math.atan2(-p, q) * 180 / Math.PI);
  return schuhbild({ x: fx, y: fy, schuh: fern ? imSchatten(schuh, .25) : schuh }) + `<g transform="rotate(${w(fx - kx, fy - .28 - ky)} ${f(kx)} ${f(ky)})">${beinbild({ teil: "unter", x: f(kx), y: f(ky), lang: 1.1, hose, schuh: "", fern })}</g><g transform="rotate(${w(kx - x, ky - y)} ${f(x)} ${f(y)})">${beinbild({ teil: "ober", x, y, lang: a, hose, fern })}</g>`; };

// Laugenbrezel um (0, 0), halbe Breite 1: dicker Bauch mit hellem Ausbund, dünne Ärmchen, Salz
const BREZEL = L("M-.53 .58C-.3 .3 .03 .12 .18-.22C.31-.56 .47-.78 .72-.75C1.12-.69 1.12 .03 .84 .44C.62 .75 .3 .84 0 .84C-.3 .84-.62 .75-.84 .44C-1.12 .03-1.12-.69-.72-.75C-.47-.78-.31-.56-.18-.22C-.03 .12 .3 .3 .53 .58", "#8f4f26", .34) + L("M.34-.6C.5-.84 .84-.84 .95-.5M-.96-.03C-1.02-.52-.84-.84-.56-.78M-.12-.15C.03 .12 .28 .28 .44 .46M.06-.03L-.28 .28", "#bd763d", .15)
  + F("M-.86 .38Q0 .8 .86 .38Q.76 1.14 0 1.17Q-.76 1.14-.86 .38Z", "#8f4f26") + F("M-.6 .7Q0 .92 .6 .7Q.4 1.02 0 1.02Q-.4 1.02-.6 .7Z", "#f0d3a0") + F([[-.9, -.44], [-.82, .1], [.9, -.28], [.78, .25], [.6, -.72], [.03, .1], [-.6, -.7], [-.38, .42], [.4, .42]].map(([x, y]) => kreis(x, y, .06)).join(""), "#fdf8ee");
const brezel = (x, y, r, w = 0) => `<use href="#fu-bz-q" transform="translate(${x} ${y})${w ? ` rotate(${w})` : ""} scale(${r})"/>`;

// Spitz zulaufendes Blatt ab (x, y), Länge l, Richtung w in Grad; haufen = viele davon in wenigen Farben, hinten zuerst
const blatt = (x, y, l, w) => { const c = Math.cos(w * Math.PI / 180) * l, t = Math.sin(w * Math.PI / 180) * l; return `M${f(x)} ${f(y)}q${f(c * .4 - t * .36)} ${f(t * .4 + c * .36)} ${f(c)} ${f(t)}q${f(-c * .6 + t * .36)} ${f(-t * .6 - c * .36)} ${f(-c)} ${f(-t)}`; };
const LAUB = ["#a9662c", "#c98a3f", "#e0aa4c", "#93a362"];
const haufen = (x, y, b, h, n = 26) => F(`M${f(x - b)} ${y}C${f(x - b * .6)} ${f(y - h * .7)} ${f(x - b * .4)} ${f(y - h)} ${x} ${f(y - h)}C${f(x + b * .4)} ${f(y - h)} ${f(x + b * .7)} ${f(y - h * .6)} ${f(x + b)} ${y}Z`, "#8f5425") + [0, 1, 2, 3].map(k => F(Array.from({ length: n }, (_, i) => i).filter(i => (i * 7 + (i >> 2)) % 9 < 3 * k + (k < 3 ? 3 : 0) && (i * 7 + (i >> 2)) % 9 >= 3 * k || k === 3 && i % 11 === 5).map(i => { const u = i / (n - 1) * 2 - 1, r = (i * .618) % 1, oben = h * (1 - u * u) * (.3 + .72 * r); return blatt(x + u * b * .9, y - oben + .02, .42 + .16 * r, -90 + u * 75 + (i * 47 % 90) - 45); }).join(""), LAUB[k])).join("");

// Rollerkind: Der Fuß setzt vorn auf, drückt sich nach hinten ab und schwingt vor
const ROLLER = gelenk("rol", .2, -2.05, .95, .82, t => t < .45 ? [.55 - 1.5 * t / .45, t < .3 ? -.3 : -.3 - (t - .3) * 1.2, t < .3 ? 0 : (t - .3) * 200] : ((u = (t - .45) / .55) => [-.95 + 1.5 * (1 - Math.cos(u * Math.PI)) / 2, -.48 - .3 * Math.sin(u * Math.PI) + .18 * u, 30 * (1 - u) - 10 * Math.sin(u * Math.PI)])(), 1.1);
const EINRAD = tretwerk("ein", [0, -.8], [0, -2.7], .3, 1);
// Stelzen: Knie in Höhe der Frau, darunter die lange gestreifte Hose
const STELZE = gelenk("stz", 0, -4.5, 1.05, 3.5, t => t < .5 ? [.7 - 2.8 * t, 0, 0] : ((u = (t - .5) * 2) => [-.7 + 1.4 * (1 - Math.cos(u * Math.PI)) / 2, -.42 * Math.sin(u * Math.PI), 6 * Math.sin(u * 2 * Math.PI)])(), 2);
const STELZE_O = ["M-.36-4.7H.36L.34-3.45A.34 .34 0 0 1-.34-3.45Z", "M-.36-4.7H-.14L-.14-3.2Q-.34-3.3-.34-3.45Z", "M-.2-4.7H-.04L-.04-3.12L-.18-3.16ZM.12-4.7H.28L.26-3.24L.12-3.14Z"];
const STELZE_U = ["M-.34-3.45A.34 .34 0 0 1 .34-3.45L.46-.28Q0-.16-.46-.28Z", "M-.34-3.45Q-.3-3.66-.16-3.74L-.2-.22Q-.36-.24-.46-.28Z", "M-.18-3.74L-.04-3.79L-.06-.21L-.26-.24ZM.12-3.76Q.24-3.7 .26-3.66L.36-.25L.14-.21Z"];

// Akkordeon von vorn: Jede Balgfalte hängt an der vorigen, so öffnet sich der Balg oben weiter als unten – wie in echt. Die linke Hand folgt dem Bassteil.
const AKK = (() => { const n = 8, x0 = -.62, w = .1, dx = .11, dw = 1.9, y = -1.98, D = 4.2, p = t => (1 - Math.cos(2 * Math.PI * t)) / 2;
  const ort = (q, hx, hy) => { let [x, z] = [hx, hy]; for (let i = n; i >= 0; i--) { const a = q * dw * Math.PI / 180, ox = x0 + i * w, u = x - ox, v = z - y; [x, z] = [ox + u * Math.cos(a) - v * Math.sin(a) + q * dx, y + u * Math.sin(a) + v * Math.cos(a)]; } return [x, z]; };
  const arm = gelenk("akk", .78, -3.56, .96, .92, t => ort(p(t), .98, -2.78), D, -1);
  let innen = F("M.18-3.8Q.18-3.94 .32-3.94H.74Q.96-3.94 .96-3.72V-2.06Q.96-1.84 .74-1.84H.32Q.18-1.84 .18-1.98Z", "#c8102e") + F("M.18-3.8Q.18-3.94 .32-3.94H.38V-1.84H.32Q.18-1.84 .18-1.98Z", "#9c1427") + F([0, 1, 2].map(i => [0, 1, 2, 3, 4, 5].map(j => kreis(.5 + i * .14, -3.66 + j * .15 + i * .05, .045)).join("")).join(""), "#fbf3e6") + L("M.5-2.5H.84M.5-2.34H.84M.5-2.18H.84", "#f0cf7e", .05);
  for (let i = n - 1; i >= 0; i--) { const a = x0 + i * w; innen = dreh("fu-akk-falte", f(a + (i < n - 1 ? w : w)), y, innen); innen = F(`M${f(a - .02)}-3.8L${f(a + .12)}-3.88L${f(a + .26)}-3.8V-2L${f(a + .12)}-1.92L${f(a - .02)}-2Z`, "#cfc3b4") + F(`M${f(a - .02)}-3.8L${f(a + .12)}-3.88V-1.92L${f(a - .02)}-2Z`, "#f4ebdb") + F(`M${f(a - .03)}-3.82L${f(a + .12)}-3.9L${f(a + .14)}-3.72L${f(a - .03)}-3.66ZM${f(a - .03)}-1.98L${f(a + .12)}-1.9L${f(a + .14)}-2.06L${f(a - .03)}-2.14Z`, "#c9a75c") + innen; }
  let k = ""; for (let i = 0; i <= 12; i++) { const q = p(i / 12); k += `${f(i / 12 * 100)}%{transform:translate(${f(dx * q)}px,0) rotate(${f(dw * q)}deg)}`; }
  return { balg: innen, arm, css: arm.css + `.fu-akk-falte{animation:fu-akk-f ${D}s linear infinite}@keyframes fu-akk-f{${k}}` }; })();

// Pfad aus großen Buchstaben (M L H V Q C; Kreise mit a) verschieben
const versetzt = (d, x, y) => d.replace(/([MLHVQC])([^MLHVQCZa]*)/g, (_, b, r) => { let i = 0; return b + r.replace(/-?(?:\d+\.?\d*|\.\d+)/g, n => { const w = f(+n + (b === "H" ? x : b === "V" ? y : i++ % 2 ? y : x)); return " " + w; }); });
// Altsaxophon: Korpus, Bogen und Becher als ein Rohr, das immer weiter wird
const SAX = rohr([[1.56, -4, .1], [1.49, -3.4, .14], [1.42, -2.8, .18], [1.38, -2.2, .22], [1.5, -1.78, .25], [1.8, -1.66, .27], [2.06, -1.9, .28], [2.16, -2.3, .31], [2.3, -2.76, .4], [2.52, -3.24, .66]]);

// Schachfiguren, um (0, 0) stehend, .5 bis .85 hoch
const SCHACH = { bauer: "M-.16 0V-.07L-.09-.14Q-.04-.24-.05-.32H.05Q.04-.24 .09-.14L.16-.07V0Z" + kreis(0, -.4, .1), turm: "M-.18 0V-.08L-.11-.16V-.4L-.16-.44V-.62H-.08V-.54H-.04V-.62H.04V-.54H.08V-.62H.16V-.44L.11-.4V-.16L.18-.08V0Z", laeufer: "M-.17 0V-.08L-.09-.16L-.05-.46L-.11-.54Q-.1-.68 0-.78Q.1-.68 .11-.54L.05-.46L.09-.16L.17-.08V0Z", springer: "M-.18 0V-.08L-.1-.16C-.14-.34-.02-.4 .02-.46L-.14-.4L-.2-.5L-.02-.66L.02-.76L.08-.68C.22-.56 .2-.34 .1-.16L.18-.08V0Z",
  dame: "M-.19 0V-.08L-.1-.16L-.06-.5L-.16-.76L-.06-.66L0-.8L.06-.66L.16-.76L.06-.5L.1-.16L.19-.08V0Z", koenig: "M-.19 0V-.08L-.1-.16L-.06-.5L-.13-.7H-.03V-.78H-.09V-.84H-.03V-.92H.03V-.84H.09V-.78H.03V-.7H.13L.06-.5L.1-.16L.19-.08V0Z" };
const steine = (liste, farbe) => F(liste.map(([x, y, art]) => versetzt(SCHACH[art], x, y)).join(""), farbe);

// Mainzer Fastnachtsfarben: Rot, Weiß, Blau, Gelb
const NARREN = ["#c8102e", "#fdfaf5", "#3f6fb0", "#edc04c"];
// Fahnentuch aus Bahnen, jede hängt an der vorigen und schwingt etwas später – so läuft die Welle durch
const FAHNE = (() => { let innen = ""; const n = 6, w = .56, x0 = 1.56; for (let i = n - 1; i >= 0; i--) { const x = f(x0 + i * w); innen = `<g class="fu-fas-bahn" style="transform-box:view-box;transform-origin:${x}px -6.7px;--v:${f(-i * .25)}s;animation-delay:var(--v)">` + NARREN.map((c, j) => F(`M${x} ${f(-7.9 + j * .62)}h${w + .02}v.63h${-w - .02}Z`, c)).join("") + (i % 2 ? F(`M${x}-7.9h${w + .02}v2.49h${-w - .02}Z`, "#3a2c50", `opacity=".1"`) : "") + innen + `</g>`; } return innen; })();
// Narrenkappe (Mainzer Schiffchenform): hoher, nach vorn geschwungener Kamm, vier Farben, Goldborte, Schellen
const KAPPE = F("M-.66-5.06C-1.02-5.7-1.02-6.3-.86-6.76C-.5-6.3-.1-6.4 .2-6.7C.56-7.06 1.06-7.1 1.3-6.72C.96-6.7 .86-6.4 .82-6C.8-5.6 .78-5.3 .74-5.06Q0-4.86-.66-5.06Z", NARREN[2]) + F("M-.3-5V-6.42C-.1-6.46 .06-6.56 .2-6.7L.24-4.95Z", NARREN[0]) + F("M.24-4.95L.2-6.7C.3-6.8 .44-6.9 .56-6.94L.5-4.98Z", NARREN[1]) + F("M.5-4.98L.56-6.94C.84-7.06 1.14-6.98 1.3-6.72C.96-6.7 .86-6.4 .82-6C.8-5.6 .78-5.3 .74-5.06Z", NARREN[3])
  + F("M-.66-5.06C-1.02-5.7-1.02-6.3-.86-6.76Q-.76-6.62-.62-6.52C-.72-6-.66-5.5-.44-5Z", "#2f558b") + F("M-.72-5.3Q0-5.06 .8-5.28L.76-4.96Q0-4.76-.66-4.98Z", "#e0b23c") + F("M-.72-5.3Q0-5.06 .8-5.28V-5.2Q0-4.98-.71-5.22Z", "#f6dc94") + F(kreis(-.86, -6.84, .15) + kreis(1.34, -6.66, .17), "#e0b23c") + F(kreis(1.3, -6.7, .06) + kreis(-.9, -6.88, .05), "#f9e8b8");

// Pumps von der Seite, an der Fersenkappe (0, 0) gehalten: das „etwas Blaue“ der Braut. c = Leder, t = Absatz und Sohle, i = innen
const pumps = (x, w, c, t, i) => `<g transform="translate(${x} -2.5) rotate(${w}) scale(1.02) translate(-.03 1.02)">` + F("M.03-1.02C.2-1 .38-.84 .52-.68C.64-.55 .76-.46 .9-.4L.6-.3L.1-.8Z", i) + F("M.15-.6C.3-.56 .42-.44 .52-.28C.62-.12 .74 0 .94 0H1.42C1.5 0 1.52-.08 1.42-.14L.8-.16L.1-.7L-.06-.64C-.03-.45 0-.25 0 0H.1C.11-.2 .13-.4 .15-.6Z", t)
  + F("M-.06-.64C-.08-.8-.06-.94 .03-1.02C.1-.97 .2-.84 .34-.68C.48-.52 .66-.4 .88-.44C1.06-.4 1.28-.26 1.43-.14Q1.48-.1 1.48-.05L.98-.07C.8-.08 .7-.2 .58-.38C.48-.54 .32-.66 .14-.66Z", c) + F("M.88-.44C1.06-.4 1.28-.26 1.43-.14L1.1-.2C.98-.24 .8-.34 .72-.43Z", misch(c, "#fff8ee", .35)) + `</g>`;

export default [
  // Postbotin am gelben Kasten; oben auf dem Deckel ist die Schneckenpost unterwegs
  { n: "postbotin", ort: "ufer", platz: "ufer-*",
    bild: szene(E(3.7, 0, 1.25, .17, "#112", `opacity=".14"`)
      + am(-.6, 0, 1, figur({ mantel: "#e9b93a", hose: "#465372", kopf: "kappe", hut: "#3f4d70", haar: "#9a5a35", armV: [1.5, -3.5], klV: "fu-post-arm", inHand: `<g class="fu-post-brief">` + F("M1.5-3.72L2.5-3.86L2.56-3.4L1.56-3.26Z", "#fdfcf9") + F("M1.5-3.72L2.08-3.5L2.5-3.86L2.56-3.4L1.56-3.26Z", "#e6e0da") + F("M1.56-3.66L2.06-3.56L2.45-3.8L2.08-3.66Z", "#fdfcf9") + `</g>` + F("M1.44-3.62Q1.66-3.66 1.7-3.54L1.46-3.46Z", HAUT[0]),
        hinten: F("M-.3-4.9C-.72-5.05-1.06-4.72-1.02-4.2C-1-3.8-1.24-3.5-1.5-3.4C-1.02-3.24-.6-3.6-.56-4.06C-.54-4.3-.5-4.5-.34-4.56Z", "#9a5a35") + F("M-1.02-4.2C-1-3.8-1.24-3.5-1.5-3.4C-1.02-3.24-.6-3.6-.56-4.06C-.7-3.8-.9-3.7-1.02-4.2Z", "#7e4729"),
        // Riemen quer über den Rücken, Tasche an der Hüfte
        vorn: F("M.16-3.96L.36-3.9L-.44-2.5L-.64-2.62Z", "#57607c") }))
      // Posttasche voller Briefe
      + F("M-2.2-2.98L-2.06-3.56L-1.62-3.46L-1.7-2.98ZM-1.66-2.98L-1.58-3.36L-1.16-3.3L-1.2-2.96Z", "#fdfcf9") + F("M-2.06-3.56L-1.62-3.46L-1.72-3.3L-2.1-3.4ZM-1.2-3.12L-1.02-3.1L-1.04-2.9H-1.3Z", "#d9d6da")
      + F("M-2.46-3.02H-.96Q-.84-2.3-.94-1.72Q-1.7-1.6-2.4-1.74Q-2.56-2.4-2.46-3.02Z", "#4f5b7c") + F("M-2.46-3.02H-2.16Q-2.24-2.3-2.1-1.69Q-2.26-1.7-2.4-1.74Q-2.56-2.4-2.46-3.02Z", "#3e4967") + F("M-2.5-3.06H-.94Q-.88-2.66-.92-2.42Q-1.7-2.24-2.5-2.44Q-2.54-2.76-2.5-3.06Z", "#5f6c90") + F("M-2.52-2.66Q-1.7-2.48-.9-2.64V-2.42Q-1.7-2.24-2.5-2.44Z", "#edc04c")
      // Kasten: Ständer, Seite mit Klappe, Front mit Posthorn und rotem Punkt (Sonntagsleerung)
      + F("M3.5-1.8H4.14V-.14H3.5Z", "#8d8f94") + F("M3.5-1.8H3.7V-.14H3.5Z", "#73757c") + F("M3.14-.2H4.5L4.6 0H3.04Z", "#7d7f85")
      + F("M2.36-4.3L2.9-4.42V-1.62L2.36-1.78Z", "#c9952c") + F("M2.9-4.42H4.94V-1.72Q4.94-1.62 4.84-1.62H2.9Z", "#efbf3f") + F("M2.9-2.02Q4-1.86 4.94-2.02V-1.72Q4.94-1.62 4.84-1.62H2.9ZM2.9-4.3Q4-4.02 4.94-4.22V-4.06Q4-3.88 2.9-4.1Z", "#d9a430")
      + F("M2.24-4.18C2.26-4.74 2.8-5.02 3.7-5.04C4.6-5.04 5.06-4.7 5.06-4.22Q3.9-4.06 2.9-4.24Z", "#f4cd5c") + F("M2.24-4.18C2.26-4.6 2.56-4.84 3.06-4.96C2.86-4.76 2.84-4.5 2.9-4.24Z", "#e0ad38") + F("M2.9-4.24Q3.9-4.06 5.06-4.22V-4.12Q3.9-3.96 2.9-4.14L2.24-4.08V-4.18Z", "#c9952c")
      + F("M2.16-3.86L2.72-3.98V-3.5L2.16-3.4Z", "#4a4540") + F("M2.06-3.94L2.76-4.1V-3.86L2.06-3.7Z", "#e0ad38")
      + L("M3.24-3.06H3.84A.3 .3 0 1 0 3.54-3.36A.3 .3 0 0 0 3.84-3.06H4.1", "#4a4036", .1) + F("M4.04-3.12Q4.4-3.14 4.6-3.36V-2.78Q4.4-3 4.04-3.01Z", "#4a4036") + F("M3.18-2.72H4.3V-2.24H3.18Z", "#fdfcf9") + L("M3.3-2.58H3.9M3.3-2.42H3.7", "#a9a39a", .06) + F(kreis(4.58, -2.48, .15), "#c8102e")
      // Schnecke mit einem Brief auf dem Haus
      + `<g class="fu-post-sn">` + am(3.86, -5.02, 1, F("M-.72 .04C-.5-.02-.3-.14 0-.14C.24-.14 .34-.2 .4-.44C.44-.62 .68-.62 .7-.42C.72-.2 .6 .04 .36 .04Z", "#b99a78") + L("M.48-.52L.42-.8M.62-.52L.72-.78", "#b99a78", .05) + F(kreis(-.06, -.36, .33), "#a8673f") + L("M-.3-.24C-.12-.1 .16-.24 .12-.42C.08-.6-.18-.58-.2-.42C-.2-.32-.08-.28-.04-.36", "#7d4628", .07)
        + F("M-.34-.98L.16-1.02L.2-.68L-.3-.64Z", "#fdfcf9") + F("M-.34-.98L-.05-.8L.16-1.02L.2-.68L-.3-.64Z", "#e6e0da") + F(kreis(-.05, -.79, .05), "#c8102e")) + `</g>`),
    css: `.fu-post-arm{animation:fu-post-a 6s ease-in-out infinite}@keyframes fu-post-a{0%,28%,62%,100%{transform:rotate(0deg)}39%,46%{transform:rotate(62deg)}}
.fu-post-brief{animation:fu-post-b 6s linear infinite}@keyframes fu-post-b{0%,14%,44%,100%{transform:translate(0,0);opacity:1}24%{transform:translate(.9px,-.02px);opacity:1}25%{transform:translate(.9px,-.02px);opacity:0}42%{transform:translate(0,0);opacity:0}}
.fu-post-sn{transform-box:fill-box;transform-origin:100% 100%;animation:fu-post-s 3.4s ease-in-out infinite alternate}@keyframes fu-post-s{0%,20%{transform:translate(-.1px,0) scale(1,1)}100%{transform:translate(.16px,0) scale(1.14,.97)}}` },
  // Straßenkehrer mit Karre und Fund-Teddy. Der Haufen wäre fertig – nur ein Blatt nimmt jedes Mal den Weg nach hinten
  { n: "strassenkehrer", ort: "ufer", platz: "ufer-*",
    bild: szene(E(-4, 0, 1.9, .2, "#112", `opacity=".14"`)
      // Karre: Rohrrahmen, zwei Tonnen, Schaufel, Teddy
      + L("M-5.6-.5H-2.5Q-2.2-.5-2.1-.9L-1.76-2.86Q-1.72-3.1-1.44-3.1", "#8b9297", .14) + L("M-1.6-3.1H-1.26", TINTE, .2) + L("M-2.5-.5L-2.3-.04", "#6b7176", .13)
      + L("M-3.1-2.6L-2.66-5", "#a9784c", .12) + F("M-2.96-5.02Q-2.94-5.86-2.5-6.1Q-2.18-5.7-2.3-4.9Z", "#8b9297") + F("M-2.96-5.02Q-2.94-5.86-2.5-6.1Q-2.72-5.6-2.66-4.96Z", "#737a80")
      + haufen(-3.04, -3.1, .8, .62, 12)
      + F("M-5.66-3.1H-4.02L-4.16-.62H-5.5Z", "#7c9a82") + F("M-5.66-3.1H-5.22L-5.1-.62H-5.5Z", "#617e69") + F("M-3.86-3.1H-2.22L-2.36-.62H-3.7Z", "#7c9a82") + F("M-3.86-3.1H-3.42L-3.3-.62H-3.7Z", "#617e69") + F("M-5.76-3.24H-3.98V-2.98H-5.76ZM-3.9-3.24H-2.12V-2.98H-3.9ZM-5.58-2.1H-4.08L-4.1-1.9H-5.57ZM-3.78-2.1H-2.28L-2.3-1.9H-3.77Z", "#93ae98")
      + am(-4.9, -3.16, 1, F(kreis(-.3, -1.16, .15) + kreis(.3, -1.16, .15) + kreis(0, -.86, .42, .38) + kreis(0, -.3, .36, .36), "#b98656") + F(kreis(-.34, -.36, .15, .2) + kreis(.34, -.36, .15, .2) + kreis(-.28, -.04, .2, .16) + kreis(.28, -.04, .2, .16), "#a3713f") + F(kreis(0, -.74, .19, .15) + kreis(0, -.24, .2, .2), "#e3c39a") + F(kreis(-.16, -.92, .05) + kreis(.16, -.92, .05) + kreis(0, -.8, .07, .05), TINTE) + F("M-.02-.5L-.24-.6V-.38ZM.02-.5L.24-.6V-.38Z", "#c8102e"))
      + standrad(-4, -.68, .68, { speichen: 8, farbe: "#4a4540" })
      // Kehrer: Der Besen dreht sich um die obere Hand
      + dreh("fu-pendel", .2, 0, am(.1, 0, 1, figur({ mantel: "#56708a", hose: "#565d6b", kopf: "kappe", hut: "#e8883c", haar: "#8f8880", bart: "kurz", haut: HAUT[4], armH: [1.02, -3.42], armV: [1.3, -2.62],
          vorn: warnweste() + dreh("fu-keh-besen", 1.02, -3.42, L("M.74-4.04L2.3-.52", "#b98a5a", .15) + L("M.72-4.02L2.26-.56", "#94693f", .05) + F("M1.72-.38L2.92-.72L3.02-.4L1.82-.06Z", "#9a6e44") + F("M1.82-.06L3.02-.4L3.3-.04Q3.24 .08 3 .02Q2.4 .14 1.9 .08Z", "#c9a05e") + L("M2.04-.1L2.1 .06M2.34-.18L2.44 .06M2.64-.26L2.8 .04", "#9f7a40", .06)),
          inHand: F("M1.2-2.78q.2-.1 .3 .04l-.24 .22Z", HAUT[4]) })), "--w:1.6deg;--d:1.05s;--v:-.5s")
      // Laubhaufen
      + haufen(4.7, .04, 1.25, 1.1)
      + `<g class="fu-keh-blatt">` + F("M-.34 .1Q-.2-.3 .36-.2Q.2 .24-.34 .1Z", "#d98f3c") + L("M-.46 .16L.2-.12", "#9f6228", .05) + `</g>`),
    css: `.fu-keh-besen{animation:fu-keh-b 1.05s ease-in-out infinite alternate}@keyframes fu-keh-b{from{transform:rotate(1deg)}to{transform:rotate(-9deg)}}
.fu-keh-blatt{animation:fu-keh-l 9s linear infinite}@keyframes fu-keh-l{0%,12%{transform:translate(4.7px,-1px) rotate(0deg);opacity:1}20%{transform:translate(4.3px,-3.4px) rotate(-70deg)}30%{transform:translate(2.6px,-6px) rotate(-150deg)}40%{transform:translate(.6px,-6.9px) rotate(-130deg)}50%{transform:translate(-1.1px,-6.3px) rotate(-210deg)}58%{transform:translate(-1.5px,-4.6px) rotate(-250deg)}66%{transform:translate(-.9px,-2.3px) rotate(-320deg)}74%,95%{transform:translate(-1.1px,-.1px) rotate(-360deg);opacity:1}99%,100%{transform:translate(-1.1px,-.1px) rotate(-360deg);opacity:0}}` },
  // Brautpaar: Sie geht in roten Turnschuhen, er trägt ihr die Pumps hinterher
  { n: "hochzeitspaar", ort: "ufer", platz: "ufer-weg", zeit: "fsh", stufe: 2, spiegeln: true,
    bild: hinher(am(0, 0, 1.3, E(-2.2, 0, 1.5, .15, "#112", `opacity=".12"`)
      + schreitet(1.02, { mantel: "#39435c", hose: "#39435c", schnitt: "anzug", haar: "#2f2826", haut: HAUT[1], bart: "kurz", armH: [-1.22, -2.66], armV: [1, -2.6],
          vorn: F(kreis(.4, -3.3, .13), "#d8596a") + F("M.4-3.2L.3-2.98L.5-3.06Z", "#6f9a52"),
          inHand: dreh("fu-pendel", 1.02, -2.5, pumps(1.16, 6, "#5f7f9f", "#46617d", "#c3cdd6") + pumps(1, 22, "#7b9dbe", "#4f6f90", "#dfe6ec") + F("M.84-2.66Q1-2.8 1.2-2.66Q1.3-2.52 1.2-2.42Q1-2.36 .9-2.46Z", HAUT[1]) + L("M1.02-2.5Q1.12-2.52 1.22-2.62", imSchatten(HAUT[1], .2), .04), "--w:6deg;--d:.8s") })
      + schreitet(-1.4, { mantel: "#fbf9f8", hose: "#efecf1", kopf: "dutt", haar: "#a3673e", haut: HAUT[2], schuh: "#c8102e", kurzarm: true, armH: [1.16, -2.66], armV: [.66, -3], klH: "",
          hinten: `<g class="fu-hzp-schleier">` + F("M-.3-5.44C-1.1-5.3-1.5-4.4-1.9-3.3C-2.2-2.4-2.7-1.5-3.2-1Q-2.2-1.2-1.5-1.1Q-.8-2-.4-3.6Z", "#fff", `opacity=".62"`) + F("M-.34-5.3C-1.1-4.6-1.3-3.6-1.7-2.7C-2-2-2.2-1.5-2.5-1.14Q-2-1.2-1.5-1.1Q-.8-2-.4-3.6Z", "#e9e2ec", `opacity=".6"`) + `</g>`,
          // Kleid mit kleiner Schleppe; der Schatten folgt den Falten
          vorn: F("M-.52-2.84Q0-2.66 .54-2.8C.66-2.1 .92-1.2 1.22-.34Q.7-.16 .2-.24Q-.4-.1-1-.16Q-1.8 0-2.7-.02C-1.8-.6-.98-1.6-.52-2.84Z", "#fdfbfa") + F("M-.52-2.84L-.2-2.76C-.3-1.9-.8-.9-1.5-.1Q-2.1 0-2.7-.02C-1.8-.6-.98-1.6-.52-2.84ZM-.04-2.6C0-1.8-.16-1-.44-.17L-.16-.2C0-1 .08-1.8-.04-2.6ZM.3-2.5C.4-1.8 .5-1 .56-.2L.8-.2C.72-1 .52-1.8 .3-2.5Z", "#dfdae2") + F("M-.54-2.92Q0-2.74 .56-2.88L.55-2.68Q0-2.54-.52-2.72Z", "#d9909a"),
          // Strauß
          inHand: F("M.5-2.9L.62-2.36L.8-2.38L.84-2.9Z", "#6f9a52") + F(blatt(.5, -3, .62, 200) + blatt(.9, -3, .62, -14) + blatt(.5, -3.3, .6, 236) + blatt(.9, -3.3, .6, -54), "#86a962")
            + [[.34, -3.24, .24, "#f3c4bd"], [1, -3.2, .24, "#f3c4bd"], [.68, -3.48, .26, "#d8596a"], [.66, -3.06, .26, "#d8596a"]].map(([x, y, r, c]) => F(kreis(x, y, r), c) + L(`M${f(x - r * .5)} ${f(y - r * .1)}A${f(r * .5)} ${f(r * .5)} 0 1 1 ${f(x + r * .1)} ${f(y + r * .5)}`, imSchatten(c, .2), .06)).join("") })
      // zwei Herzen steigen auf
      + auf(herz({ x: -.2, y: -6.2, r: .34, farbe: "#d8596a" }), { d: 5, v: -.4, h: -2, x: .5 }) + auf(herz({ x: .2, y: -6, r: .24, farbe: "#e59a9a" }), { d: 5, v: -2.9, h: -2.2, x: -.5 })), { von: 520, bis: 572, d: 46, y: FUSS }),
    css: `.fu-hzp-schleier{transform-box:fill-box;transform-origin:90% 0;animation:fu-hzp-s 2.3s ease-in-out infinite alternate}@keyframes fu-hzp-s{from{transform:rotate(-2deg) skewY(-2deg)}to{transform:rotate(5deg) skewY(3deg)}}` },
  // Zwillingswagen: Ein Kind schläft, der Vater im Grunde auch. Das andere ist hellwach und rasselt
  { n: "zwillingswagen", ort: "ufer", platz: "ufer-weg", spiegeln: true,
    bild: hinher(am(0, 0, 1.3, schreitet(-3.75, { mantel: "#5d8a6c", hose: "#5b5f70", haar: "#6b4a34", haut: HAUT[4], bart: true, armV: [1, -3.06], armH: [1.16, -3.14], inHand: lid(.08, -4.66, HAUT[4]) })
      + E(.9, 0, 3.3, .18, "#112", `opacity=".14"`)
      // Gestell
      + L("M-2.9-3.16Q-2.3-3.1-2.02-2.6L-1.02-.96M-1.5-2.1L3.1-.86M-1.02-1H3.2M1-1.1L2.2-1.9", "#8f958f", .13) + L("M-3-3.18H-2.62", TINTE, .19)
      + F("M-.9-1.16H3.1L2.98-.64Q1-.5-.8-.64Z", "#7b766e") + F("M-.9-1.16H3.1L3.08-1.04H-.87Z", "#96918a") + L("M-1.02-.52H3.2", "#5f5b56", .1)
      // Kaffee im Halter am Griff
      + becher({ x: -1.98, y: -3.02, dampf: true }) + L("M-2.24-3.24H-1.74", "#6b6f6c", .1)
      + [[-.4, "#587fa3", "#efd08a", HAUT[2], true], [2.1, "#587fa3", "#e9b9a8", HAUT[3], false]].map(([x, c, decke, haut, schlaf]) => am(x, 0, 1,
          F("M-1.16-2.3C-1.3-3.5-.5-4.2 .5-4L.1-2.9L.1-2Z", imSchatten(c, .36))
          + (schlaf ? "" : dreh("fu-zwi-arm", .1, -2.3, L("M.1-2.3Q.5-2.5 .78-2.94", "#e59a86", .24) + F(kreis(.82, -3.02, .13), haut) + L("M.82-3L1.02-3.46", "#f4efe6", .08) + F(kreis(1.08, -3.66, .22), "#e9b93a") + F(kreis(1.14, -3.72, .09), "#f8e0a0")))
          + (schlaf ? `<g transform="rotate(-16 0 -2.8)">` : "") + am(.2, -2.84, .68, kopfbild({ haut, kopf: schlaf ? "muetze" : "glatze", hut: "#e9e2d2", haar: haut }) + (schlaf ? lid(0, 0, haut) : F("M-.1-.62Q-.04-.96 .2-.9Q.06-.82 .14-.6Z", "#3d2c24"))) + (schlaf ? `</g>` : "")
          // Decke, Schale, Verdeck
          + F("M-.5-2.2C-.2-2.5 .3-2.42 .7-2.2C1.1-2 1.4-1.9 1.5-1.5L-.4-1.4Z", decke) + F("M-.5-2.2C-.2-2.5 0-2.4 .1-2.3C.3-2 .7-1.7 1.5-1.5L-.4-1.4Z", imSchatten(decke, .13))
          + F("M-1.2-2.5C-1.1-1.6-.7-1.06 0-1.04H1Q1.56-1.1 1.6-1.72Q1-1.56 .5-1.66C-.2-1.8-.7-2.1-.9-2.56Z", c) + F("M-1.1-2.06C-.9-1.4-.6-1.06 0-1.04H1Q1.4-1.06 1.54-1.4Q.8-1.2 .2-1.3C-.4-1.4-.8-1.6-1.1-2.06Z", imSchatten(c, .18))
          + F("M-1.22-2.4C-1.5-3.6-.8-4.44 .2-4.36C-.3-3.9-.5-3.1-.42-2.3Z", c) + F("M-1.22-2.4C-1.5-3.6-.8-4.44 .2-4.36C-.6-4.06-.92-3.3-.9-2.34Z", imSchatten(c, .18)) + F("M.2-4.36C.5-4.34 .7-4.2 .82-4.02C.3-3.8 0-3.1-.02-2.28L-.42-2.3C-.5-3.1-.3-3.9 .2-4.36Z", misch(c, "#fff3e2", .25)))).join("")
      + raedchen(-1.02, .52, 1.3) + raedchen(1, .52, 1.3) + raedchen(3.2, .52, 1.3)), { von: 712, bis: 752, d: 44, y: FUSS }),
    css: `.fu-zwi-arm{animation:fu-zwi-a 3.6s ease-in-out infinite}@keyframes fu-zwi-a{0%,50%,100%{transform:rotate(6deg)}57%{transform:rotate(-24deg)}64%{transform:rotate(10deg)}71%{transform:rotate(-24deg)}78%{transform:rotate(10deg)}85%{transform:rotate(-16deg)}}` },
  // Kind auf dem Roller: ein Bein stößt an. Der Teddy im Rucksack trägt auch Helm
  { n: "rollerkind", ort: "ufer", platz: "ufer-weg",
    bild: fahrt(am(0, 0, 1.06, schatten(2)
      // Roller
      + raedchen(-1.5, .44, .5) + F("M-2.06-.66Q-1.9-1.06-1.46-1.04Q-1.2-1.02-1-.7L-1.1-.64Q-1.3-.9-1.5-.9Q-1.8-.9-1.94-.6Z", "#4f8f96")
      + dreh("fu-wipp", 0, 0, am(-.3, .04, 1,
          // Rucksack mit Teddy, hinteres Standbein, Kind
          F("M-.5-3.9C-1.1-4-1.5-3.7-1.52-3.1C-1.54-2.6-1.5-2.2-1.34-2.06Q-.9-1.96-.5-2.1Z", "#d98a4a") + F("M-1.5-2.8Q-1.1-2.66-.6-2.8V-2.1Q-.9-1.96-1.34-2.06Q-1.5-2.2-1.5-2.8Z", "#bd7038")
          + F(kreis(-.86, -4.16, .36, .34) + kreis(-1.1, -4.42, .12), "#b98656") + F(kreis(-.7, -4.06, .17, .13), "#e3c39a") + F(kreis(-.62, -4.13, .05) + kreis(-.84, -4.24, .045), TINTE) + am(-.9, -4.16, .58, fahrradhelm({ farbe: "#c8102e" }))
          + standbein(-.2, -2.05, .2, -.53, { hose: "#4f5a78", schuh: "#f0ece4", fern: true })
          + figur({ mantel: "#edc04c", haar: "#8a5a34", armV: [1.28, -3.04], armH: [1.42, -3.1], beine: "", schatten: false, vorn: F("M-.34-4L-.14-4.02C.2-3.5 .12-2.9-.14-2.5L-.34-2.56C-.1-3-.06-3.5-.34-4Z", "#bd7038") })
          + fahrradhelm({ x: .08, y: -4.66, farbe: "#6ba3b0" })
          + ROLLER.bild(beinbild({ teil: "ober", x: .2, y: -2.05, lang: .95, hose: "#4f5a78" }), beinbild({ teil: "unter", x: .2, y: -1.1, lang: 1.1, hose: "#4f5a78", schuh: "" }), schuhbild({ x: .2, y: 0, schuh: "#f0ece4" }))),
        "--d:.6s;--h:-.06px")
      // Deck, Lenkstange, Vorderrad – davor, damit der Griff in der Hand liegt
      + F("M-1.5-.56H.66C.94-.58 1.04-.78 1.1-1.06L1.3-1.02C1.24-.66 1-.38 .7-.38H-1.5Z", "#4f8f96") + F("M-1-.56H.66L.7-.48H-1Z", "#7fb6ba")
      + L("M1.5-.44L.98-2.9", "#9aa3a8", .15) + L("M1.24-1.68L1.12-2.2", "#4f8f96", .22) + raedchen(1.5, .44, .5) + F("M1-.86Q1.3-1.1 1.66-1Q1.96-.9 2.02-.56L1.9-.52Q1.8-.8 1.56-.86Q1.3-.9 1.1-.74Z", "#4f8f96")
      + L("M.78-2.98H1.24", TINTE, .2)),
      { von: 500, bis: 780, d: 24, v: -6, y: FUSS }),
    css: ROLLER.css },
  // Kellner auf dem Einrad. Er schwankt, die Schoppen nicht
  { n: "einrad", ort: "ufer", platz: "ufer-weg", stufe: 2, spiegeln: true,
    bild: hinher(am(0, 0, 1.17, `<g style="--tp:1.9s">` + schatten(1.1) + rad(0, -.8, .8, { d: 1.9, farbe: "#4a4540" })
      + pendel(0, -.8, EINRAD.bein("#474c5c", true)
        + L("M0-.8L-.02-2.7", "#9aa3a8", .15) + L("M-.17-.84Q-.2-1.7 0-1.8Q.2-1.7 .17-.84", "#7d868b", .11) + F("M-.66-2.92Q-.4-2.84 0-2.66Q.4-2.76 .7-3Q.72-2.76 .4-2.56Q0-2.44-.42-2.56Q-.72-2.7-.66-2.92Z", TINTE) + dreh("fu-kurbel", 0, -.8, L("M-.3-.8h.6", "#6b645a", .12) + L("M-.42-.8h.24M.18-.8h.24", TINTE, .13))
        + EINRAD.bein("#474c5c", false)
        + am(0, -.68, 1, figur({ mantel: "#a9c3cf", hose: "#474c5c", kopf: "kurz", haar: "#3d2c24", bart: "kurz", haut: HAUT[4], armV: [1.66, -3.78], armH: [-1.72, -3.3], klH: "fu-ein-arm", beine: "", schatten: false,
            vorn: F("M-.72-1.95L-.66-3.5Q-.66-3.98-.2-3.98H.2Q.66-3.98 .66-3.5L.72-1.95Z", "#8c3346") + F("M0-3.96L.34-3.96L.3-3.1L.14-3.3Z", "#eef1f0") + F("M.18-3.86L.44-3.98V-3.66L.18-3.74L-.02-3.62V-3.94Z", TINTE),
            inHandH: F("M-1.6-3.34L-2.16-3.2L-2.24-2.4L-1.98-2.46L-1.86-2.28L-1.68-2.36Z", "#fdfcf9") + F("M-1.86-3.28L-2.16-3.2L-2.24-2.4L-1.98-2.46Z", "#dcd8dc"),
            // Das Tablett pendelt gegen und bleibt waagerecht
            inHand: dreh("fu-ein-gegen", 1.66, -3.9, [[1.16, "weiss"], [1.72, "rot"], [2.26, "weiss"]].map(([x, wein]) => glas({ x, y: -4.02, art: "schoppen", wein })).join("") + F(kreis(1.7, -3.98, 1, .13), "#8f989d") + F(kreis(1.7, -4.02, 1, .13), "#c6cdd0") + F("M.9-4.02Q1.7-4.18 2.5-4.02Q1.7-4.08 .9-4.02Z", "#e9eded")
              + [[1.16, "#eed77e"], [1.72, "#8e2f4a"], [2.26, "#eed77e"]].map(([x, c]) => F(`M${f(x - .22)}-4.1H${f(x + .22)}L${f(x + .21)}-3.98H${f(x - .21)}Z`, "#b9ccd3")).join("")) })), 4, 1.9) + `</g>`), { von: 710, bis: 750, d: 30, y: FUSS }),
    css: EINRAD.css + `.fu-ein-arm{animation:fu-ein-a 1.9s ease-in-out infinite alternate}@keyframes fu-ein-a{from{transform:rotate(-16deg)}to{transform:rotate(14deg)}}.fu-ein-gegen{animation:fu-ein-g 1.9s ease-in-out infinite alternate}@keyframes fu-ein-g{from{transform:rotate(4deg)}to{transform:rotate(-4deg)}}` },
  // Stelzenläuferin führt den Hund aus – die Leine ist entsprechend lang
  { n: "stelzenlaeufer", ort: "ufer", platz: "ufer-weg", zeit: "fsh", stufe: 2, spiegeln: true,
    bild: hinher(am(-2.6, 0, 1.3, schatten(1.5)
      + [-1, 0].map(v => STELZE.bild(...[STELZE_O, STELZE_U].map(([d, falte, streif]) => F(d, v ? "#dcd6da" : "#fbf6ee") + F(streif, v ? "#45698c" : "#5b86ad") + F(falte, "#2f3a58", `opacity=".13"`)), F("M-.2-.3H.2L.24-.12H-.24Z", "#8a5f38") + F("M-.28-.14H.42Q.5-.04 .42 0H-.28Z", TINTE), v)).join("")
      + dreh("fu-wipp", 0, 0, am(0, -2.68, .92,
          // Frackschöße
          dreh("fu-pendel", -.3, -2.4, F("M-.7-2.5L.1-2.4C0-1.7-.5-1-1.1-.5C-1.16-1.2-.9-1.8-.7-2.5Z", "#b87f2a") + F("M-.7-2.5L-.3-2.4C-.4-1.7-.7-1.1-1.1-.5C-1.16-1.2-.9-1.8-.7-2.5Z", "#9f6b20"), "--w:5deg;--d:1s")
          + figur({ mantel: "#dba13f", haar: "#b5502f", kopf: "lang", haut: HAUT[2], armV: [1.36, -2.84], armH: [-1.62, -3.6], klH: "fu-stz-arm", beine: "", schatten: false, vorn: F("M.1-3.9L.34-3.9L.38-2.1L.2-2.1Z", "#fbf6ee") + F(kreis(.29, -3.3, .06) + kreis(.3, -2.9, .06) + kreis(.3, -2.5, .06), "#9f6b20"), inHandH: F(kreis(-1.72, -3.72, .02), "#fff") })
          // Zylinder mit rotem Band
          + F("M-.42-5.24C-.4-5.9-.5-6.3-.56-6.76Q0-6.94 .66-6.72C.6-6.3 .58-5.9 .6-5.18Z", "#4b4a5c") + F("M-.42-5.24C-.4-5.9-.5-6.3-.56-6.76Q-.4-6.82-.2-6.84C-.16-6.3-.12-5.9-.12-5.22Z", "#3a394a") + F("M-.42-5.52Q.1-5.36 .6-5.48V-5.14Q.1-5.04-.42-5.18Z", "#c8102e") + F("M-.98-5.3Q-.84-5.06 .1-5.08Q.94-5.08 1.14-5.32Q1.16-5-.0-4.9Q-1-4.94-.98-5.3Z", "#4b4a5c") + F(kreis(.05, -6.78, .6, .09), "#5f5e72")), "--d:1s;--h:-.1px")
      // Leine und Dackel
      + L("M1.25-5.28Q2-2.6 4.02-1.62", "#c8102e", .07)
      + am(3.1, 0, .72, `<g transform="scale(1.1 .78)">` + hund({ farbe: "#a5683c", dunkel: "#6b4128", gehen: true, takt: .2, halsband: "#c8102e" }) + `</g>`, "fu-geht", "--fg:.7;--fv:1.4")), { von: 524, bis: 570, d: 50, y: FUSS }),
    css: STELZE.css + `.fu-stz-arm{animation:fu-stz-a 2s ease-in-out infinite alternate}@keyframes fu-stz-a{from{transform:rotate(-8deg)}to{transform:rotate(12deg)}}` },
  // Saxophonist; auf dem Rand des Schallbechers sitzt ein Spatz und hebt bei jedem tiefen Ton ab
  { n: "saxophonist", ort: "ufer", platz: "ufer-*", wetter: "sb",
    bild: szene(am(-1, 0, 1, schatten(1.2) + dreh("fu-sax-wiegt", 0, 0, figur({ mantel: "#4d5f7d", hose: "#5b5560", kopf: "hut", hut: "#6a5a4c", haut: HAUT[3], haar: "#2f2826", bart: "kurz", armH: [1.5, -3.36], armV: [1.42, -2.56], schatten: false,
        vorn: L("M-.22-3.95Q.5-3.4 1.4-3.2", "#4a4036", .08)
          + F(SAX.ganz, "#d3a040") + F(SAX.rechts, "#a97a2c") + F(SAX.links, "#efcd7c")
          // S-Bogen mit Mundstück
          + F(rohr([[.98, -4.28, .06], [1.26, -4.4, .07], [1.48, -4.3, .08], [1.56, -4.02, .09]]).ganz, "#d3a040") + F("M1.42-4.06L1.7-4.04L1.69-3.9L1.41-3.92Z", "#a97a2c") + F("M.66-4.3Q.84-4.4 1.08-4.4L1.1-4.2Q.86-4.18 .68-4.24Z", "#37322f") + L("M.96-4.42V-4.18", "#c9c2b4", .06)
          // Klappen, Gestänge, Becher
          + L("M1.64-3.8L1.56-2.1M1.9-2.05L2.2-2.9", "#a97a2c", .05) + F(kreis(1.62, -3.66, .08) + kreis(1.34, -3.1, .08) + kreis(1.62, -3.3, .09) + kreis(1.6, -2.96, .1) + kreis(1.56, -2.36, .12) + kreis(1.5, -2.02, .13), "#f4dd9e") + F(kreis(1.56, -2.36, .06) + kreis(1.5, -2.02, .065) + kreis(1.6, -2.96, .05) + kreis(1.62, -3.3, .045), "#a97a2c") + F(kreis(2.16, -2.34, .15) + kreis(2.28, -2.72, .15), "#f4dd9e") + F(kreis(2.16, -2.34, .08) + kreis(2.28, -2.72, .08), "#c18f34")
          + `<g transform="rotate(20 2.52 -3.24)">` + F(kreis(2.52, -3.24, .68, .2), "#efcd7c") + F(kreis(2.52, -3.24, .56, .14), "#7d5620") + F("M1.98-3.27A.56 .14 0 0 1 3.04-3.27Q2.5-3.2 1.98-3.27Z", "#5d3f18") + `</g>`,
        inHand: F("M1.36-2.74Q1.62-2.78 1.66-2.66L1.42-2.58ZM1.38-2.6Q1.62-2.62 1.64-2.5L1.4-2.44Z", HAUT[3]) })
        + `<g class="fu-sax-spatz">` + spatz(3.02, -3.06, .62, -1) + `</g>`))
      // Koffer mit Samt, Münzen und einer Brezel
      + E(-4.1, 0, 1.5, .18, "#112", `opacity=".14"`) + F("M-5.5-.5L-5.3-1.86Q-5.26-2-5.1-2H-3.3Q-3.1-2-3.04-1.86L-2.74-.5Z", "#5a4a42") + F("M-5.3-.5L-5.12-1.74Q-5.1-1.84-5-1.84H-3.36Q-3.22-1.84-3.2-1.74L-2.96-.5Z", "#8f4257") + F("M-5.3-.5L-5.2-1.2Q-4.2-1-3.06-1.06L-2.96-.5Z", "#743247")
      + `<defs><g id="fu-bz-q">${BREZEL}</g></defs>` + brezel(-4.6, -.72, .42, -12) + F(kreis(-3.9, -.58, .15, .1) + kreis(-3.6, -.66, .15, .1) + kreis(-3.3, -.56, .15, .1) + kreis(-3.7, -.52, .15, .1), "#e0b548") + F(kreis(-3.9, -.6, .09, .05) + kreis(-3.6, -.68, .09, .05) + kreis(-3.3, -.58, .09, .05), "#f6e0a0")
      + F("M-5.56-.52H-2.68L-2.78 0H-5.46Z", "#5a4a42") + F("M-5.56-.52H-5L-4.94 0H-5.46ZM-5.48-.12H-2.76L-2.78 0H-5.46Z", "#463a34") + F("M-5.58-.58H-2.66V-.46H-5.58Z", "#7a685c") + F("M-4.9-.44h.26v.24h-.26ZM-3.6-.44h.26v.24h-.26Z", "#d3b46a")
      + klang(2.1, -4.3, 0, "achtel", 1) + klang(2.7, -4.6, -1.4, "paar", .9) + klang(2.4, -4.2, -2.8, "viertel", 1.4)),
    css: `.fu-sax-wiegt{animation:fu-sax-w 2.8s ease-in-out infinite alternate}@keyframes fu-sax-w{from{transform:rotate(1.4deg)}to{transform:rotate(-4.5deg)}}
.fu-sax-spatz{animation:fu-sax-s 2.8s ease-in-out infinite}@keyframes fu-sax-s{0%,62%,100%{transform:translate(0,0)}70%{transform:translate(.05px,-.34px)}78%{transform:translate(0,0)}84%{transform:translate(.02px,-.2px)}90%{transform:translate(0,0)}}` },
  // Akkordeonspielerin, von vorn; der Hund singt mit
  { n: "akkordeon", ort: "ufer", platz: "ufer-*", zeit: "fsh", kalender: { zeit: 2 },
    bild: szene(am(.9, 0, 1, schatten(1.7) + hocker({ breite: 1.9, hoehe: 1.85 })
      // Beine, Schuhe (einer klopft den Takt), Rock
      + F("M-.66-.8H-.3L-.34-.2H-.62ZM.3-.8H.66L.62-.2H.34Z", "#cfa98e") + F("M.2 0C.14-.24 .28-.44 .48-.44C.68-.44 .82-.24 .76 0Z", "#5a4038") + dreh("fu-akk-fuss", -.48, 0, F("M-.76 0C-.82-.24-.68-.44-.48-.44C-.28-.44-.14-.24-.2 0Z", "#6b4c42"))
      + F("M-.86-2.3C-1.2-2-1.3-1.6-1.24-1.3L-1.06-.56Q-.5-.38 0-.5Q.5-.38 1.06-.56L1.24-1.3C1.3-1.6 1.2-2 .86-2.3Z", "#5d6f8e") + F("M-.86-2.3C-1.2-2-1.3-1.6-1.24-1.3L-1.06-.56Q-.84-.48-.7-.46L-.78-1.5Q-.7-1.9-.5-2.2ZM-.14-1.7L-.2-.48L0-.5L.2-.48L.14-1.7ZM.8-1.4L.78-.46Q.9-.5 1.06-.56L1.24-1.3Z", "#4b5b77")
      + pendel(0, -1.9, F("M-.34-4.04C-.74-3.94-.98-3.76-1-3.4L-.84-1.9H.84L1-3.4C.98-3.76 .74-3.94 .34-4.04Q0-3.78-.34-4.04Z", "#8d6a92") + F("M-1-3.4L-.84-1.9H-.5L-.56-3.3ZM1-3.4L.84-1.9H.6L.66-3.3Z", "#745678")
        // Kopf von vorn: Dutt, Brille, zufrieden geschlossene Augen
        + pendel(0, -4, F("M-.2-4.3H.2V-3.96Q0-3.7-.2-3.96Z", "#d3b298") + F(kreis(.02, -5.66, .36, .33), "#bdb5ab") + L("M-.16-5.6A.2 .18 0 1 1 .14-5.5", "#9d958c", .06) + F("M-.68-4.7C-.74-5.3-.4-5.5 0-5.5C.4-5.5 .74-5.3 .68-4.7Q.66-4.4 .56-4.3H-.56Q-.66-4.4-.68-4.7Z", "#aaa298")
          + F("M-.56-4.8C-.56-5.2-.3-5.3 0-5.3C.3-5.3 .56-5.2 .56-4.8C.56-4.3 .32-4.02 0-4.02C-.32-4.02-.56-4.3-.56-4.8Z", HAUT[2]) + F("M-.6-4.74C-.6-5-.2-5.02 .1-5.3C.4-5.1 .58-5 .6-4.74C.72-5.2 .44-5.48 0-5.48C-.44-5.48-.72-5.2-.6-4.74Z", "#c9c2b8") + F(kreis(-.32, -4.48, .12, .09) + kreis(.32, -4.48, .12, .09), "#e9a892", `opacity=".55"`)
          + L("M-.34-4.7Q-.22-4.82-.1-4.7M.1-4.7Q.22-4.82 .34-4.7", "#5a4438", .06) + F("M-.05-4.66Q-.1-4.46 0-4.45Q.1-4.46 .05-4.66Z", "#dfb79b") + F("M-.2-4.34Q0-4.28 .2-4.34Q.12-4.16 0-4.16Q-.12-4.16-.2-4.34Z", "#a8504c") + L("M-.42-4.7A.19 .18 0 1 0 -.04-4.7A.19 .18 0 1 0 -.42-4.7M.04-4.7A.19 .18 0 1 0 .42-4.7A.19 .18 0 1 0 .04-4.7", "#6b5a50", .045), 4, 2.1)
        // Riemen, Tastenseite mit Gitter, Balg, Bassseite
        + F("M-.74-3.9L-.5-3.98L-.6-3.5H-.8ZM.5-3.98L.74-3.9L.8-3.5H.6Z", "#4a4036")
        + AKK.balg
        + F("M-1.5-3.84Q-1.5-3.98-1.36-3.98H-.72Q-.6-3.98-.6-3.84V-1.96Q-.6-1.82-.72-1.82H-1.36Q-1.5-1.82-1.5-1.96Z", "#c8102e") + F("M-.72-3.98Q-.6-3.98-.6-3.84V-1.96Q-.6-1.82-.72-1.82H-.8V-3.98Z", "#9c1427") + F("M-1.18-3.8H-.92Q-.84-3.8-.84-3.7V-2.14Q-.84-2.02-.92-2.02H-1.18Z", "#f0cf7e") + L("M-1.1-3.56H-.92M-1.1-3.32H-.92M-1.1-3.08H-.92M-1.1-2.84H-.92M-1.1-2.6H-.92M-1.1-2.36H-.92", "#9c1427", .08)
        + F("M-1.84-3.9H-1.3V-1.94H-1.84Z", "#fbf6ee") + L("M-1.84-3.68H-1.3M-1.84-3.46H-1.3M-1.84-3.24H-1.3M-1.84-3.02H-1.3M-1.84-2.8H-1.3M-1.84-2.58H-1.3M-1.84-2.36H-1.3M-1.84-2.14H-1.3", "#b9b1a8", .035) + F([-3.68, -3.46, -3.02, -2.8, -2.58, -2.14].map(y => `M-1.62 ${f(y - .055)}H-1.3V${f(y + .055)}H-1.62Z`).join(""), "#37322f")
        + dreh("fu-akk-greift", -.8, -3.6, armbild({ s: -1, von: [-.82, -3.56], bis: [-1.66, -2.72], mantel: "#9a759f", haut: HAUT[2] }))
        + AKK.arm.bild(F("M.54-3.56A.25 .25 0 0 1 1.03-3.56L1-2.6A.21 .21 0 0 1 .58-2.6Z", "#9a759f") + F("M.54-3.56A.25 .25 0 0 1 .68-3.78L.72-2.4Q.6-2.46 .58-2.6Z", "#745678"), F("M.57-2.6A.21 .21 0 0 1 .99-2.6L.94-1.86H.62Z", "#9a759f") + F("M.57-2.6Q.58-2.72 .68-2.78L.74-1.86H.62Z", "#745678") + F("M.64-1.9H.92L.96-1.6Q.8-1.44 .62-1.58Z", HAUT[2])), 1.5, 2.1))
      // Hund mit erhobener Schnauze
      + am(-3.9, 0, 1.15, schatten(1.2) + pendel(-.7, -.15, F("M-.7-.3Q-1.3-.24-1.62-.6Q-1.3-.06-.66-.04Z", "#8a5230"), 10, .5) + F("M-.86-.1C-.96-.7-.5-1-.2-1.5C-.04-1.8 .1-2 .5-2L.94-1.6C.86-1.2 .8-.8 .74-.4L.72-.14L1-.1V0H-.7Q-.84 0-.86-.1Z", "#a5683c") + F("M-.86-.1C-.94-.58-.64-.88-.38-1.2C-.5-.8-.1-.7 0-.36Q.06-.12-.1 0H-.7Q-.84 0-.86-.1Z", "#8a5230") + F("M.9-1.5C.84-1.1 .8-.8 .74-.4L.72-.14L1-.1V0H.5L.46-.5Q.56-1.1 .9-1.5Z", "#c98f5e")
        + dreh("fu-akk-heult", .4, -1.8, F("M.2-1.9C0-2.3 .1-2.7 .5-2.76C.74-2.8 .9-2.9 1.06-3.14L1.4-3.5Q1.58-3.52 1.54-3.34L1.24-2.86C1.2-2.4 1.14-2 .9-1.64Z", "#a5683c") + dreh("fu-akk-maul", 1.06, -2.3, F("M1.06-2.56L1.72-2.96Q1.86-2.94 1.78-2.8L1.3-2.16L1-2Z", "#c98f5e") + F("M1.1-2.56L1.6-2.84L1.24-2.3Z", "#9c4a48")) + F(kreis(1.47, -3.47, .1), TINTE) + L("M.78-2.66Q.88-2.58 .98-2.7", "#4a2f20", .06) + F("M.34-2.6C0-2.6-.3-2.3-.34-1.84C-.3-1.6 .06-1.62 .2-1.86C.3-2.06 .5-2.3 .34-2.6Z", "#6b4128")) + F("M.02-1.86L.18-2.06Q.5-1.56 1-1.5L.94-1.26Q.36-1.36 .02-1.86Z", "#c8102e"))
      + klang(3, -4.6, 0, "achtel") + klang(2.6, -5, -2, "paar") + klang(-2.6, -4.4, -1.1, "viertel", -.6)),
    css: AKK.css + `.fu-akk-greift{animation:fu-akk-g 2.1s ease-in-out infinite}@keyframes fu-akk-g{0%,100%{transform:rotate(4deg)}20%{transform:rotate(-3deg)}35%{transform:rotate(1deg)}55%{transform:rotate(-6deg)}75%{transform:rotate(-1deg)}}
.fu-akk-fuss{animation:fu-akk-t .7s ease-in-out infinite}@keyframes fu-akk-t{0%,40%,100%{transform:scale(1,1)}70%{transform:scale(.97,1.28)}}
.fu-akk-heult{animation:fu-akk-h 4.2s ease-in-out infinite}@keyframes fu-akk-h{0%,18%,100%{transform:rotate(26deg)}34%,82%{transform:rotate(0deg)}}
.fu-akk-maul{animation:fu-akk-m 4.2s ease-in-out infinite}@keyframes fu-akk-m{0%,22%,92%,100%{transform:rotate(-20deg)}36%,80%{transform:rotate(4deg)}}` },
  // Schach am Ufer: Links wird der Springer gehoben und wieder zurückgestellt, rechts wird gedacht – so lange schon, dass auf der Mütze ein Nest entstanden ist
  { n: "schachspieler", ort: "ufer", platz: "ufer-*", zeit: "fsh", wetter: "sb",
    bild: szene(hocker({ x: -2.62, s: -1 }) + hocker({ x: 2.62 }) + schatten(3.6)
      // Steintisch, Brett leicht von oben
      + F("M-.42-2.3H.42L.34-.3H-.34Z", "#b3aba0") + F("M-.42-2.3H-.1L-.08-.3H-.34Z", "#968e85") + F("M-.74-.3H.74L.84 0H-.84Z", "#a39b91") + F("M-1.1-2.74H1.1L1.32-2.36H-1.32Z", "#d5cec3") + F("M-1.32-2.36H1.32V-2.14H-1.32Z", "#a39b91")
      + F("M-.84-2.72H.84L1-2.42H-1Z", "#f2e6cf") + F([0, 1, 2, 3].map(r => [0, 1, 2, 3].map(i => { const q = j => [.84 + j * .04, -2.72 + j * .075], u = (i * 2 + r % 2) / 4 - 1, v = u + .25, [[a, b], [c, d]] = [q(r), q(r + 1)]; return `M${f(u * a)} ${f(b)}H${f(v * a)}L${f(v * c)} ${f(d)}H${f(u * c)}Z`; }).join("")).join(""), "#9a6a45") + F("M-1-2.42H1V-2.33H-1Z", "#7d5233")
      + steine([[.3, -2.62, "koenig"], [.58, -2.62, "turm"], [.04, -2.62, "bauer"]], "#6b564c") + steine([[-.28, -2.62, "dame"]], "#e0d1b2") + steine([[.8, -2.47, "bauer"], [.44, -2.47, "laeufer"]], "#4b3b35") + steine([[-.14, -2.47, "bauer"], [-.84, -2.47, "turm"]], "#f8efdc")
      + am(-2.62, 0, 1, figur({ sitzen: true, mantel: "#6f8a6a", hose: "#5a5f6c", haar: "#bdb5aa", bart: "kurz", brille: true, haut: HAUT[2], armH: [1.16, -2.5], schatten: false, armV: [1.9, -3.34], klV: "fu-schach-zug", inHand: F(versetzt(SCHACH.springer, 2.14, -2.84), "#f8efdc") + F("M1.96-3.44Q2.2-3.46 2.24-3.32L2.04-3.24Z", HAUT[2]) }))
      + am(2.62, 0, 1, pendel(0, -1.75, figur({ s: -1, sitzen: true, mantel: "#b0683f", hose: "#5b5360", kopf: "kappe", hut: "#7d8796", haar: "#8f857b", bart: true, haut: HAUT[4], armH: [-1.3, -2.56], schatten: false, armV: [-.76, -3.96] })
        // Nest mit Spatz
        + `<g class="fu-schach-spatz">` + spatz(-.02, -5.58, .78, -1) + `</g>` + F("M-.72-5.86Q-.02-5.6 .66-5.86Q.62-5.4 .34-5.34H-.42Q-.68-5.42-.72-5.86Z", "#9a7448") + L("M-.84-5.78Q-.2-5.5 .5-5.72M-.6-5.52Q0-5.38 .8-5.72M-.5-5.42L.3-5.62M-.3-5.6L.56-5.46", "#c9a368", .06) + L("M-.7-5.62L-.1-5.42M.1-5.38L.7-5.58", "#6f5030", .06), .7, 4))),
    css: `.fu-schach-zug{animation:fu-schach-z 8s ease-in-out infinite}@keyframes fu-schach-z{0%,8%,92%,100%{transform:rotate(12deg)}20%{transform:rotate(-6deg)}34%{transform:rotate(-1deg)}46%{transform:rotate(-7deg)}62%{transform:rotate(-3deg)}76%{transform:rotate(-6deg)}}
.fu-schach-spatz{transform-box:fill-box;transform-origin:50% 100%;animation:fu-schach-s 5s linear infinite}@keyframes fu-schach-s{0%,40%{transform:translate(0,0) scale(1,1)}41%,70%{transform:translate(0,0) scale(-1,1)}71%,86%{transform:translate(0,0) scale(1,1)}90%{transform:translate(0,-.22px) scale(1,1)}94%,100%{transform:translate(0,0) scale(1,1)}}` },
  // Kaffeerad mit kupferner Espressomaschine (obendrauf der Domsgickel). Der Stammkunde ist beim siebten Becher und zittert schon leicht
  { n: "kaffeerad", ort: "ufer", platz: "ufer-*", wetter: "sb",
    bild: szene(E(-1.5, 0, 3.9, .2, "#112", `opacity=".14"`)
      + sonnenschirm({ x: -1.5, y: -.9, breite: 6.4, hoehe: 7.5, fuss: false, farbe: "#c98a4a", farbe2: "#f8f0e0" })
      // Rad: Hinterrad, Rahmen, Sattel, Lenkerstange am Kasten
      + standrad(-4.6, -.95, .92, { farbe: "#4a4540" }) + L("M-4.6-.95L-3.9-2.3M-4.6-.95H-3.3M-3.3-.95L-3.94-2.6M-3.8-2.2L-2.9-1.9", "#4f7f78", .16) + L("M-3.52-.95A.22 .22 0 1 0 -3.08-.95A.22 .22 0 1 0 -3.52-.95M-4.6-1.05L-3.3-1.17M-4.6-.85L-3.3-.73", "#6b645a", .06) + F("M-4.5-2.82C-4.3-2.9-4-2.8-3.5-2.72C-3.44-2.62-3.8-2.56-4-2.5C-4.3-2.46-4.56-2.6-4.5-2.82Z", TINTE)
      + pendel(-.6, 0, am(-.6, 0, 1, figur({ mantel: "#f1ece4", hose: "#4b5261", kopf: "dutt", haar: "#7a4a30", haut: HAUT[2], armV: [1.3, -3.16], armH: [1.42, -3.4], beine: "", schatten: false, vorn: F("M-.5-3.2Q0-3.06 .5-3.2L.62-1.95H-.66Z", "#4f7f78") + F("M-.34-3.98L-.18-4.02L-.32-3.14L-.5-3.2ZM.22-3.98L.4-3.9L.5-3.18L.34-3.14Z", "#4f7f78") }) + becher({ x: 1.34, y: -3.04, farbe: "#c98a4a" })), .9, 3)
      // Kasten mit gewölbter Front, Bohne, Vorderräder
      + F("M-3.1-2.9H1.5L1.3-.9Q1.28-.72 1.1-.72H-2.7Q-2.88-.72-2.9-.9Z", "#8a5d43") + F("M-3.1-2.9H-2.5L-2.36-.72H-2.7Q-2.88-.72-2.9-.9ZM-2.93-1.16H1.33L1.3-.9Q1.28-.72 1.1-.72H-2.7Q-2.88-.72-2.9-.9Z", "#6e4733") + F("M-2.1-2.6H1.1L1-1.3H-2Z", "#9c6e50") + F("M-3.3-3.08H1.7V-2.82H-3.3Z", "#c39a6b") + F("M-3.3-2.9H1.7V-2.82H-3.3Z", "#94693f")
      + `<g transform="rotate(24 -.5 -1.96)">` + F(kreis(-.5, -1.96, .4, .54), "#f4e6cc") + L("M-.46-2.5C-.72-2.2-.26-1.8-.52-1.42", "#8a5d43", .1) + `</g>`
      + standrad(.3, -.72, .7, { farbe: "#4a4540" })
      // Maschine: Kessel, Kuppel, Gickel, Hebel, Brühgruppe
      + F("M-3-3.08V-3.28H-1.5V-3.08Z", "#6b655f") + F("M-2.82-3.28V-4.72H-1.68V-3.28Z", "#c17a4f") + F("M-2.82-3.28V-4.72H-2.5V-3.28Z", "#99583a") + F("M-2-4.66H-1.84V-3.34H-2Z", "#e6b48c") + F("M-2.9-4.72C-2.84-5.24-2.6-5.44-2.25-5.44C-1.9-5.44-1.66-5.24-1.6-4.72Z", "#cf8a5c") + F("M-2.9-4.72C-2.84-5.24-2.6-5.44-2.25-5.44C-2.5-5.3-2.56-5.04-2.56-4.72Z", "#a5623f") + F("M-2.94-4.8H-1.56V-4.62H-2.94ZM-2.88-3.42H-1.62V-3.28H-2.88Z", "#e0c07a") + F(kreis(-2.24, -4.1, .24), "#f6f0e4") + L("M-2.24-4.1L-2.12-4.24", "#c8102e", .06)
      + F("M-2.29-5.4H-2.21V-5.62H-2.29ZM-2.5-5.9C-2.62-5.84-2.72-5.94-2.7-6.1Q-2.56-5.98-2.44-5.98C-2.3-5.96-2.2-6-2.14-6.14L-2.16-6.24L-2.06-6.22L-1.94-6.14L-2.02-6.08C-2-5.8-2.14-5.6-2.3-5.6C-2.42-5.6-2.5-5.7-2.5-5.9Z", "#d9a83e")
      + F("M-1.72-4.3H-1.36V-3.98H-1.72ZM-1.62-3.98H-1.38V-3.84H-1.62Z", "#8d8a86") + L("M-1.5-4.3L-1.3-4.98", "#8d8a86", .09) + L("M-1.3-4.98L-1.24-5.18", TINTE, .15) + F("M-1.66-3.5H-1.34L-1.38-3.12H-1.62Z", "#fdfcf9") + L("M-1.5-3.84V-3.5", "#5a3a26", .05)
      // Becherturm auf der Theke
      + F([0, 1, 2].map(i => `M.94 ${f(-3.08 - i * .13)}L.9 ${f(-3.5 - i * .13)}H1.34L1.3 ${f(-3.08 - i * .13)}Z`).join(""), "#fdfcf9") + F([0, 1, 2].map(i => `M.88 ${f(-3.5 - i * .13)}H1.36V${f(-3.44 - i * .13)}H.88Z`).join(""), "#d2c9bd")
      // Stammkunde mit Turm aus leeren Bechern
      + am(3.7, 0, 1, schatten(1.2) + `<g class="fu-kaf-zittert">` + figur({ s: -1, mantel: "#5f83a6", hose: "#4f5462", haar: "#4a3529", haut: HAUT[1], armV: [-.98, -3.86], klV: "fu-kaf-arm", armH: [-1.44, -2.62], schatten: false,
          inHandH: `<g transform="translate(-.14 .14)">` + F([0, 1, 2, 3, 4, 5].map(i => `M${f(-1.56 - i * .015)} ${f(-2.9 - i * .2)}L${f(-1.62 - i * .015)} ${f(-3.48 - i * .2)}H${f(-1.06 - i * .015)}L${f(-1.12 - i * .015)} ${f(-2.9 - i * .2)}Z`).join(""), "#fdfcf9") + F([0, 1, 2, 3, 4, 5].map(i => `M${f(-1.64 - i * .015)} ${f(-3.5 - i * .2)}H${f(-1.04 - i * .015)}V${f(-3.42 - i * .2)}H${f(-1.64 - i * .015)}Z`).join("") + "M-1.56-2.9L-1.58-3.1H-1.1L-1.12-2.9Z", "#cdbfb0") + `</g>`,
          inHand: dreh("", -1, -3.86, becher({ x: -1.1, y: -3.5, farbe: "#c98a4a" })) })
        + `</g>`)),
    css: `.fu-kaf-zittert{animation:fu-kaf-z 4s linear infinite}@keyframes fu-kaf-z{0%,40%,58%,86%,100%{transform:translate(0,0)}42%,46%,50%,54%{transform:translate(-.05px,0)}44%,48%,52%,56%{transform:translate(.05px,-.03px)}}
.fu-kaf-arm{animation:fu-kaf-a 8s ease-in-out infinite}@keyframes fu-kaf-a{0%,30%,70%,100%{transform:rotate(-34deg)}44%,58%{transform:rotate(0deg)}}` },
  // Brezelstand: Brezeln an der Stange, frisch aus dem Ofen – und in der letzten schaukelt ein Spatz
  { n: "brezelstand", ort: "ufer", platz: "ufer-*",
    bild: szene(`<defs><g id="fu-bz-q">${BREZEL}</g></defs>` + E(-1.3, 0, 3.9, .2, "#112", `opacity=".14"`)
      // Rückwand, warmer Ofen
      + F("M-4.7-6.4H2.1V-2.3H-4.7Z", "#f2dfbf") + F("M-4.7-6.4H2.1V-5.3H-4.7ZM-4.7-6.4H-4.1V-2.3H-4.7Z", "#dcc39c")
      + F("M-4-4.1H-2.1V-2.3H-4Z", "#7d7a7c") + F("M-3.9-4H-2.2V-2.6H-3.9Z", "#4a3a34") + F("M-3.8-3.9H-2.3V-2.7H-3.8Z", "#e0934a") + F("M-3.7-3.8H-2.4V-2.8H-3.7Z", "#ffd07a", `class="fu-blink" style="--d:2.2s"`) + F("M-3.8-3.36H-2.3V-3.28H-3.8Z", "#4a3a34") + brezel(-3.4, -3.56, .2) + brezel(-2.74, -3.56, .2) + brezel(-3.4, -3.04, .2) + brezel(-2.74, -3.04, .2)
      + F("M-4.86-6.3H-4.64V-2.3H-4.86ZM2-6.3H2.22V-2.3H2Z", "#a8743f")
      // Bäcker reicht eine Brezel über die Theke
      + am(-.25, .3, 1, figur({ mantel: "#fbf9f6", hose: "#5b6070", haar: "#8a5a34", bart: true, haut: HAUT[4], armV: [1.9, -3.2], klV: "fu-bst-arm", armH: [1.1, -2.72], beine: "", schatten: false, vorn: F("M-.14-4L.36-3.96L.2-3.6Q.06-3.5-.1-3.66Z", "#c8102e"), inHand: dreh("fu-bst-hand", 1.94, -3.24, brezel(2.4, -3.36, .56, 14)) })
        + F("M-.6-5.02C-.94-5.2-.94-5.72-.5-5.78C-.4-6.1 .1-6.16 .3-5.92C.66-6 .92-5.6 .66-5.3L.62-4.98Q0-4.82-.6-5.02Z", "#fdfcf9") + F("M-.6-5.02C-.94-5.2-.94-5.72-.5-5.78C-.7-5.5-.5-5.34-.3-5.3L-.26-4.94Q-.44-4.96-.6-5.02ZM-.6-5.16Q0-4.98 .64-5.12L.62-4.98Q0-4.82-.6-5.02Z", "#dcd8dc"))
      // Theke: Holz mit Brezelschild, Körbe, Ständer mit aufgesteckten Brezeln
      + F("M-4.8-2.24H2.2V0H-4.8Z", "#c48f57") + F("M-4.8-2.24H-4.1V0H-4.8ZM-4.8-.34H2.2V0H-4.8Z", "#a8743f") + L("M-3.5-2V-.36M-2.4-2V-.36M-.2-2V-.36M.9-2V-.36", "#a8743f", .06) + F("M-5-2.44H2.4V-2.14H-5Z", "#dcb07a") + F("M-5-2.24H2.4V-2.14H-5Z", "#9a6a3a")
      + F(kreis(-1.3, -1.2, .92, .84), "#8f4f26") + F(kreis(-1.3, -1.2, .82, .74), "#fbf3e2") + brezel(-1.3, -1.22, .52)
      + F("M-1.9-2.44H-1.3V-2.56H-1.9ZM-1.63-2.5H-1.57V-4.3H-1.63Z", "#8a5f38") + [0, 1, 2].map(i => brezel(-1.6, f(-2.96 - i * .44), .42, i % 2 ? 6 : -5)).join("")
      // Stange mit Brezeln
      + F("M-4.66-5.24H2.06V-5.1H-4.66Z", "#8a5f38") + [[-3.9, 0], [-2.66, -.9]].map(([x, v]) => pendel(x, -5.2, L(`M${x}-5.2V-4.84`, "#8d847a", .05) + brezel(x, -4.5, .5), 2, 2.4, v)).join("")
      + dreh("fu-bst-schaukel", 1.3, -5.2, L("M1.3-5.2V-4.9", "#8d847a", .05) + brezel(1.3, -4.44, .62) + spatz(1.34, -4.34, .42, 1))
      + auf(F("M-3-4.2Q-3.3-4.5-3-4.8Q-2.8-5.1-3-5.4Q-2.6-5.1-2.8-4.8Q-3-4.5-3-4.2Z", "#fff"), { d: 3, h: -.9, x: .2, o: .8 })
      // Markise, Brezel auf dem Dach
      + F("M-4.5-7.2H1.9L2.7-6H-5.3Z", "#fbf6ec") + F([0, 2, 4, 6, 8].map(i => `M${f(-4.5 + i * 6.4 / 9)}-7.2h${f(6.4 / 9)}L${f(-5.3 + (i + 1) * 8 / 9)}-6h${f(-8 / 9)}Z`).join(""), "#c8434a") + F([1, 3, 5, 7].map(i => `M${f(-5.3 + i * 8 / 9)}-6h${f(8 / 9)}v.3q${f(-4 / 9)} .4 ${f(-8 / 9)} 0Z`).join(""), "#dcd5cf") + F([0, 2, 4, 6, 8].map(i => `M${f(-5.3 + i * 8 / 9)}-6h${f(8 / 9)}v.3q${f(-4 / 9)} .4 ${f(-8 / 9)} 0Z`).join(""), "#a5353c") + F("M-4.5-7.3H1.9V-7.16H-4.5Z", "#a8743f")
      + F("M-1.4-7.3H-1.2V-7.6H-1.4Z", "#8a5f38") + brezel(-1.3, -8.3, .92)
      // Kundin, schon beim Zugreifen
      + am(4.5, 0, .8, figur({ s: -1, mantel: "#7fa8a0", hose: "#5a6078", kopf: "zopf", haar: "#b0693a", haut: HAUT[2], schuh: "#c8434a", armV: [-1.36, -3.66], armH: [-1.3, -3.9] }), "fu-huepf", "--d:2.4s;--h:-.34px")),
    css: `.fu-bst-arm{animation:fu-bst-a 6s ease-in-out infinite}@keyframes fu-bst-a{0%,18%,100%{transform:rotate(26deg)}34%,88%{transform:rotate(0deg)}}.fu-bst-hand{animation:fu-bst-h 6s ease-in-out infinite}@keyframes fu-bst-h{0%,18%,100%{transform:rotate(-26deg)}34%,88%{transform:rotate(0deg)}}
.fu-bst-schaukel{animation:fu-bst-s 1.5s ease-in-out infinite alternate}@keyframes fu-bst-s{from{transform:rotate(-13deg)}to{transform:rotate(13deg)}}` },
  // Fastnachter mit Narrenkappe, Fahne in Rot-Weiß-Blau-Gelb und allem, was man braucht: Weck, Worscht un Woi
  { n: "fastnachter", ort: "ufer", platz: "ufer-*", zeit: "w",
    bild: szene([[-5, 0, 1], [-2.5, 1, 1.8], [2.6, 2, 1.2], [4.9, 3, .9], [3.9, 0, 1.6], [-3.4, 3, 1.3], [1.6, 1, 1], [5.4, 2, 1.5], [-1.9, 0, 2.2], [3.2, 1, 2.4]].map(([x, c, q], i) => `<g transform="translate(${x} ${f(-7.5 + q * .35)}) rotate(${i * 37 % 60 - 30})"><g class="fu-fas-konf" style="--d:${f(4 + i % 3 * .7)}s;--v:${f(-i * .83)}s"><path fill="${NARREN[c]}" d="M-.18-.13H.18V.13H-.18Z"/></g></g>`).join("")
      + am(-.9, 0, 1, schatten(1.2) + dreh("fu-pendel", 0, 0, figur({ mantel: "#3f5f96", hose: "#f1ece4", haar: "#7a5a40", bart: "kurz", haut: HAUT[0], armV: [1.45, -3.1], armH: [-1.3, -4.5], klH: "fu-fas-helau", schatten: false,
          // Frack mit Orden, Kragen, Luftschlange
          hinten: F("M-.66-2.6L-.2-2.1L-.5-.9Q-.9-1-1.16-1.3Z", "#345080"),
          vorn: F("M-.2-3.98H.24L.16-3.3Z", "#fdfcf9") + F("M-.25-4.05Q0-3.72 .23-4L.34-3.88Q.06-3.5-.36-3.9Z", "#edc04c") + L("M-.18-3.9Q0-3 .26-2.86Q.44-3.1 .42-3.8", "#edc04c", .09) + F(kreis(.26, -2.66, .24), "#e0b23c") + F(kreis(.26, -2.66, .14), "#c8102e") + F(kreis(-.14, -2.36, .17), "#d9dde0") + F(kreis(-.14, -2.36, .09), "#3f5f96") + F("M-.2-2.72H-.08V-2.5H-.2Z", "#fdfcf9"),
          inHandH: glas({ x: -1.36, y: -4.24, art: "schoppen", voll: .7 }) + F("M-1.52-4.6Q-1.26-4.68-1.16-4.56L-1.22-4.46ZM-1.52-4.42Q-1.26-4.48-1.16-4.38L-1.22-4.28Z", imSchatten(HAUT[0], .12)),
          inHand: dreh("fu-pendel", 1.5, -3.1, L("M1.5-1.5V-8.1", "#a9784c", .14) + L("M1.54-1.5V-8", "#8a5f38", .05) + F(kreis(1.5, -8.18, .15), "#e0b23c") + FAHNE, "--w:2.6deg;--d:1.7s") + F("M1.38-3.25Q1.64-3.31 1.68-3.15L1.42-3.07ZM1.4-3.07Q1.64-3.11 1.66-2.97L1.42-2.89Z", HAUT[0]) })
        + KAPPE, "--w:2.4deg;--d:1.15s"))
      // Brett mit Weck und Worscht auf dem Fass
      + am(-4, 0, 1, schatten(1.1) + F("M-.84-2.2Q-1.16-1.1-.84 0H.84Q1.16-1.1 .84-2.2Z", "#b98655") + F("M-.84-2.2Q-1.16-1.1-.84 0H-.34Q-.56-1.1-.34-2.2Z", "#94643a") + L("M.1-2.2V0M.5-2.2Q.6-1.1 .5 0", "#94643a", .05) + F("M-.95-1.8H.95L1-1.5H-1ZM-1-.7H1L.95-.4H-.95Z", "#77797f") + F(kreis(0, -2.2, .84, .17), "#d3a673") + F("M-1-2.36H1V-2.22H-1Z", "#8a5f38")
        + F("M-.86-2.36C-.9-2.8-.6-2.94-.36-2.9C-.1-2.94 .1-2.76 .04-2.36Z", "#d19a55") + F("M-.86-2.36C-.9-2.8-.6-2.94-.36-2.9C-.6-2.8-.66-2.6-.6-2.36Z", "#a8713a") + F("M-.5-2.84Q-.3-2.7-.16-2.86Q-.3-2.8-.5-2.84Z", "#f3dfb4")
        + L("M.16-2.56Q.56-2.4 .92-2.7", "#b5524a", .32) + L("M.2-2.62Q.56-2.48 .86-2.72", "#d98076", .08) + L("M.98-2.82L1.06-2.94", "#8a5a40", .06))
      + NARREN.map((c, i) => F([0, 1].map(j => `M${[-5.3, -2.6, 2.3, 4.6, 1.3, 3.2, -1.9, 5.3][i + j * 4]}-.06l.2-.05l.06 .13l-.2 .04Z`).join(""), c)).join("")),
    css: `.fu-fas-bahn{animation:fu-fas-b 1.5s ease-in-out infinite alternate}@keyframes fu-fas-b{from{transform:skewY(-7deg)}to{transform:skewY(8deg)}}
.fu-fas-helau{animation:fu-fas-h 3.6s ease-in-out infinite}@keyframes fu-fas-h{0%,40%,100%{transform:rotate(-16deg)}52%,60%{transform:rotate(10deg)}68%{transform:rotate(-2deg)}76%,86%{transform:rotate(10deg)}}
.fu-fas-konf{animation:fu-fas-k var(--d) linear var(--v) infinite}@keyframes fu-fas-k{0%{transform:translate(0,-1px) rotate(0deg) scale(1,1);opacity:0}8%{opacity:1}25%{transform:translate(.4px,1.2px) rotate(70deg) scale(1,.3)}50%{transform:translate(-.3px,3.2px) rotate(150deg) scale(1,1)}75%{transform:translate(.4px,5px) rotate(230deg) scale(1,.3)}92%{opacity:1}100%{transform:translate(0,6.6px) rotate(300deg) scale(1,1);opacity:0}}` },
];
