// Fundstücke am Himmel, Teil 2 (für den Jahreskalender 2027): Vögel, Insekten, Samen, Federn und was sonst noch fliegt.
// Bauweise wie in himmel-1.mjs: jedes ist ein kleines eigenes Bild; himmel() setzt es an eine Stelle, zug() lässt es quer ziehen.
import { f, himmel, zug, pfad, TINTE, HAUT, kreis, L, F, E } from "./hilfen.mjs";
import { pendel, wipp, schweb, bahn } from "./teile.mjs";

const ROT = "#c8102e", WEISS = "#fdfcf9";

// ---- Werkzeug ----
// K: weiche geschlossene Form durch Punkte "x,y x,y …"; ein ! hinter dem Punkt macht eine Ecke, | trennt mehrere Formen derselben Farbe.
// schlauch: Form entlang einer Mittellinie "x,y,breite …" (Breite 0 = spitz)
const punkte = t => t.trim().split(/\s+/).map(p => { const [x, y, w] = p.replace("!", "").split(",").map(Number); return { x, y, w, e: p.endsWith("!") }; });
const zugform = P => { const n = P.length, q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e) return [0, 0];
    const d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`; for (let i = 0; i < n; i++) { const a = P[i], j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36;
    d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; } return pfad(d + "Z"); };
export const K = t => t.split("|").map(x => zugform(punkte(x))).join("");
export const schlauch = t => t.split("|").map(u => { const P = punkte(u), n = P.length, l = [], r = []; P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / d * p.w / 2, ny = (b.x - a.x) / d * p.w / 2;
    if (!p.w) { l.push({ x: p.x, y: p.y, e: true }); return; } l.push({ x: p.x + nx, y: p.y + ny }); r.unshift({ x: p.x - nx, y: p.y - ny }); }); return zugform([...l, ...r]); }).join("");
const auge = (x, y, r, farbe = "#2c2a2e") => F(kreis(x, y, r), farbe) + F(kreis(x + r * .3, y - r * .35, r * .36), WEISS);

// Flügel mit zwei Gelenken, wie in der Natur: Der Arm schlägt um die Schulter, die Hand um das Handgelenk und hinkt dem Arm nach. Beim Abschlag biegen
// sich die Spitzen hoch, beim Aufschlag hängen sie nach. Der Arm ist von (0, 0) nach oben bis y = -h gezeichnet, die Hand vom Handgelenk (0, 0) aus.
// arm = [[%, Höhe]], hand = [[%, Höhe, Neigung nach hinten in Grad]] – mit zwei Einträgen läuft der Schlag einfach hin und her.
const schwung = (n, h, d, arm, hand, nach = .16) => { const hin = arm.length === 2 && arm[1][0] === 100, k = (l, w) => l.map(x => `${x[0]}%{transform:${w(x)}}`).join(""), a = `${d}s ease-in-out var(--v,0s) infinite${hin ? " alternate" : ""}`;
  return `.fu-${n}-arm{animation:fu-${n}-arm ${a}}.fu-${n}-halt{animation:fu-${n}-halt ${a}}.fu-${n}-hand{animation:fu-${n}-hand ${a};animation-delay:calc(var(--v,0s) + ${f(nach * (hin ? d : 1))}s)}`
    + `@keyframes fu-${n}-arm{${k(arm, x => `scale(1,${x[1]})`)}}@keyframes fu-${n}-halt{${k(arm, x => `translate(0,${f(-h * x[1])}px)`)}}@keyframes fu-${n}-hand{${k(hand, x => `skewX(${x[2]}deg) scale(1,${x[1]})`)}}`; };
const schwinge = (n, x, y, arm, hand, v = 0, g = 1, neigt = 0) => `<g transform="translate(${x} ${y})${neigt ? ` rotate(${neigt})` : ""}${g === 1 ? "" : ` scale(${g})`}"${v ? ` style="--v:${v}s"` : ""}><g class="fu-${n}-halt"><g class="fu-${n}-hand">${hand}</g></g><g class="fu-${n}-arm">${arm}</g></g>`;

// Flügelschlag, räumlich gerechnet: Der Flügel schwingt um die Längsachse des Vogels (oben/unten = Grad über und unter der Waagerechten), gesehen ein wenig
// von oben (blick). Die Hand hinkt dem Arm nach und holt weiter aus; abwärts geht es ruhiger als aufwärts. Auf der Kante stünde der Flügel als dünner Strich
// da: Er bleibt darum mindestens knapp hoch und klappt im Durchgang um, Arm und Hand zugleich. Ist „flach“ unter den Teilen, schwenkt im Durchgang eine eigene
// schmale Zeichnung des Flügels über hinten von oben nach unten, und der ferne Flügel taucht hinter dem Rumpf ab; sonst bleibt er über dem Rücken stehen.
// h = Länge des Arms; Klassen: -arm und -hand (nah), -farm und -fhand (fern); -fern = ferner Flügel aus einem Stück, -flach = naher Flügel im Durchgang.
export const schlag = (n, { h, d, oben, unten, blick = 18, hinkt = .08, weit = 1.2, hinten = [4, 12], lehnt = 7, knapp = .36, teile = ["arm", "hand", "fern"] }) => {
  const G = Math.PI / 180, m = (oben + unten) / 2, a = (oben - unten) / 2, flach = teile.includes("flach"), Q = flach ? .2 : 0, w = (u, k) => { u -= Math.floor(u); u = u < .56 ? u / 1.12 : .5 + (u - .56) / .88; return m + a * k * Math.cos(2 * Math.PI * u); };
  // ab1 … ab2 und auf1 … auf2: So lange steht der nahe Flügel waagerecht
  const c = q => Math.acos((blick + Math.asin(q) / G - m) / a) / 2 / Math.PI, [ab1, ab2, auf1, auf2] = [c(Q) * 1.12, c(-Q) * 1.12, .56 + (.5 - c(-Q)) * .88, .56 + (.5 - c(Q)) * .88], TIEF = .12, weg = Math.acos((Math.asin(TIEF) / G - blick - m) / a) / 2 / Math.PI, unter = u => u > (ab1 + ab2) / 2 && u < (auf1 + auf2) / 2, eben = u => flach && (u > ab1 && u < ab2 || u > auf1 && u < auf2);
  const s = (u, b, k, o) => o * (knapp + (1 - knapp) * Math.max(0, (Math.sin((w(u, k) + b) * G) * o - Q) / (1 - Q)));
  const bild = (u, kl) => { const fern = kl[0] === "f" && kl !== "flach", b = fern ? blick : -blick, o = !fern && unter(u) ? -1 : 1, arm = s(u, b, 1, o), hand = s(u - hinkt, b, weit, o), v = (1 - Math.cos(2 * Math.PI * (u - hinkt))) / 2, tief = Math.sin((w(u, 1) + blick) * G);
    if (kl === "flach") return `transform:rotate(${u < (ab1 + ab2) / 2 || u > (auf1 + auf2) / 2 ? 46 : -46}deg);opacity:${eben(u) ? 1 : 0}`;
    const sinkt = flach && fern ? `translate(0,${f(3.2 * Math.max(0, Math.min(1, 1 - tief / .35)))}px) ` : "", t = /arm$/.test(kl) ? `skewX(${lehnt}deg) scale(1,${f(arm)})` : kl === "fern" ? `skewX(${lehnt}deg) scale(1,${f((arm + hand) / 2)})` : `translate(${f(-h * arm * Math.tan(lehnt * G))}px,${f(-h * arm)}px) skewX(${f(hinten[0] + (hinten[1] - hinten[0]) * v)}deg) scale(1,${f(hand)})`;
    return `transform:${sinkt}${t}` + (flach ? `;opacity:${(fern ? tief < TIEF : eben(u)) ? 0 : 1}` : ""); };
  const E = .0001, rand = flach ? [ab1, ab2, auf1, auf2] : [ab1, auf1], zeit = kl => [...(kl === "flach" ? [0, 1] : Array.from({ length: 13 }, (_, i) => i / 12)), ...(kl[0] !== "f" || kl === "flach" ? rand : flach ? [weg * 1.12, .56 + (.5 - weg) * .88] : []).flatMap(u => [u - E, u + E])].sort((x, y) => x - y);
  return teile.map(kl => `.fu-${n}-${kl}{animation:fu-${n}-${kl} ${d}s linear var(--v,0s) infinite}@keyframes fu-${n}-${kl}{${zeit(kl).map(u => `${f(u * 100)}%{${bild(u, kl)}}`).join("")}}`).join(""); };

// ---- Segelflugzeug ---- räumlich gerechnet (Meter), damit Streckung und Schräglage stimmen: x nach vorn, y zum Betrachter, z nach oben
const SEGELFLIEGER = (() => {
  const gier = .72, quer = .3, blick = -.06, M = 4.1, ox = 22.4, oy = 10.2;
  const P = (x, y, z) => { const y1 = y * Math.cos(quer) + z * Math.sin(quer), z1 = z * Math.cos(quer) - y * Math.sin(quer), sx = x * Math.cos(gier) - y1 * Math.sin(gier), t = x * Math.sin(gier) + y1 * Math.cos(gier); return [ox + sx * M, oy - (z1 * Math.cos(blick) - t * Math.sin(blick)) * M]; };
  const q = p => p.map(f).join(" "), form = l => "M" + l.map(p => q(P(...p))).join("L") + "Z";
  // Tragfläche: schlank, zur Spitze hin nach oben gebogen; a…b = Anteil der Tiefe
  const zf = y => .18 + .0105 * y * y, tiefe = y => 1.2 - .05 * y - .0068 * y * y, nase = y => .62 - .006 * y * y;
  const fl = (s, a, b, von, bis) => { const r = []; for (let y = von; y <= bis + .01; y += (bis - von) / 6) r.push([nase(y) - tiefe(y) * a, s * y, zf(y)]); for (let y = bis; y >= von - .01; y -= (bis - von) / 6) r.push([nase(y) - tiefe(y) * b, s * y, zf(y)]); return form(r); };
  // Rumpf: Radien entlang der Achse; a…b = Anteil der Höhe (-1 oben, 1 unten)
  const R = [[2.95, .02], [2.8, .2], [2.4, .4], [1.7, .52], [.9, .53], [.1, .43], [-.8, .27], [-2, .2], [-3.78, .16]], mz = x => -.1 + (x < 0 ? -.05 * x : 0) - (x > 1.8 ? (x - 1.8) * .12 : 0);
  const rumpf = (a, b, von = 0, bis = R.length - 1) => { const l = R.slice(von, bis + 1); return K([...l.map(([x, r]) => P(x, 0, mz(x) - a * r)), ...l.reverse().map(([x, r]) => P(x, 0, mz(x) - b * r))].map((p, i, g) => p.map(f).join(",") + (i === l.length - 1 || i === l.length ? "!" : "")).join(" ")); };
  const ruder = (a, b) => { const k = [[-3.75, .05], [-4.1, 1.32]], v = [[-2.95, .02], [-3.55, 1.34]], m = (l, r, t) => [l[0] + (r[0] - l[0]) * t, 0, l[1] + (r[1] - l[1]) * t]; return form([m(v[0], k[0], a), m(v[1], k[1], a), m(v[1], k[1], b), m(v[0], k[0], b)]); };
  const hl = (s, a, b) => form([[-3.5 - .55 * a, 0, 1.36], [-3.66 - .36 * a, s * 1.45, 1.4], [-3.66 - .36 * b, s * 1.45, 1.4], [-3.5 - .55 * b, 0, 1.36]]);
  const spitze = s => fl(s, 0, 1, 6.3, 7.4), kopf = P(1.55, 0, .3), winglet = s => form([[.12, s * 7.4, zf(7.4)], [-.2, s * 7.4, zf(7.4)], [-.34, s * 7.75, zf(7.4) + .6], [-.2, s * 7.75, zf(7.4) + .6]]);
  const reg = (() => { const a = P(-1.5, .18, .02), b = P(-3.1, .12, .1), w = [(a[0] - b[0]) / 7.2, (a[1] - b[1]) / 7.2], Z = { D: "M0 0V-1H.3Q.7 -.9 .7 -.5Q.7 -.1 .3 0Z", "-": "M.1 -.5H.5", 1: "M.1 -.75L.4 -1V0", 4: "M.55 0V-1L0 -.3H.75", 5: "M.65 -1H.12L.06 -.56Q.7 -.72 .68 -.3Q.6 .06 .03 -.06", 0: "M.35 -1Q.7 -1 .7 -.5Q.7 0 .35 0Q0 0 0 -.5Q0 -1 .35 -1Z" };
    return `<g transform="matrix(${f(w[0])} ${f(w[1])} ${f(w[1] * .2)} ${f(.6)} ${f(b[0])} ${f(b[1] + .36)})">` + L([..."D-1450"].map((c, i) => Z[c].replace(/([MLHVQ])([^MLHVQZ]*)/g, (_, k, r) => k + r.trim().split(/\s+/).map(Number).map((n, j) => k === "V" || (k !== "H" && j % 2) ? n : f(n + i * 1.15)).join(" "))).join(""), "#5b6272", .2) + `</g>`; })();
  return F(fl(-1, 0, 1, .2, 7.4), "#f4f2ee") + F(fl(-1, .5, 1, .2, 7.4), "#bcc3cf") + F(spitze(-1) + winglet(-1), ROT)
    + F(hl(-1, 0, 1), "#dfe2e6") + F(ruder(0, 1), WEISS) + F(ruder(.55, 1), ROT) + F(hl(1, 0, 1), WEISS) + F(hl(1, .6, 1), "#c3c9d3")
    + F(rumpf(-1, 1), WEISS) + F(rumpf(.1, 1), "#dcdfe5") + F(rumpf(.55, 1), "#b9bfca") + reg
    // Haube, Pilot mit weißem Fischerhut – ohne den steigt beim Segelflug keiner ein
    + F(rumpf(-1.42, -.28, 1, 4), "#8fb0c4") + F(rumpf(-1.42, -.9, 1, 4), "#c9dde6")
    + F(`M${f(kopf[0] - 1)} ${f(kopf[1] + 1.25)}Q${f(kopf[0] - .9)} ${f(kopf[1] + .5)} ${f(kopf[0] - .1)} ${f(kopf[1] + .5)}Q${f(kopf[0] + .8)} ${f(kopf[1] + .6)} ${f(kopf[0] + .95)} ${f(kopf[1] + 1.25)}Z`, "#4d6f93") + F(kreis(kopf[0], kopf[1] + .12, .52, .56), HAUT[0]) + F(`M${f(kopf[0] - .1)} ${f(kopf[1] + .02)}H${f(kopf[0] + .53)}V${f(kopf[1] + .22)}H${f(kopf[0] + .3)}L${f(kopf[0] + .2)} ${f(kopf[1] + .1)}H${f(kopf[0] - .1)}Z`, "#2f2c31")
    + F(`M${f(kopf[0] - .82)} ${f(kopf[1] + .04)}Q${f(kopf[0] - .5)} ${f(kopf[1] - .1)} ${f(kopf[0] - .44)} ${f(kopf[1] - .5)}Q${f(kopf[0])} ${f(kopf[1] - .76)} ${f(kopf[0] + .44)} ${f(kopf[1] - .46)}Q${f(kopf[0] + .5)} ${f(kopf[1] - .06)} ${f(kopf[0] + .86)} ${f(kopf[1] + .12)}Q${f(kopf[0])} ${f(kopf[1] - .18)} ${f(kopf[0] - .82)} ${f(kopf[1] + .04)}Z`, WEISS)
    + F(fl(1, 0, 1, .2, 7.4), WEISS) + F(fl(1, .55, 1, .2, 7.4), "#c2c9d5") + F(spitze(1) + winglet(1), ROT) + F(fl(1, .6, 1, 6.3, 7.4), "#9c1630");
})();

// ---- Paketdrohne ---- schräg von vorn, fliegt nach links
const DROHNE = (() => {
  const rotor = (x, y, rx, v) => E(x, y, rx, rx * .21, "#6d7480", `opacity=".22"`) + `<path class="fu-flimmer2" style="animation-delay:${v}s" fill="#4b5059" opacity=".7" d="M${f(x - rx)} ${y}Q${f(x - rx * .4)} ${f(y - .34)} ${x} ${y}Q${f(x + rx * .4)} ${f(y + .34)} ${f(x + rx)} ${y}Q${f(x + rx * .4)} ${f(y - .1)} ${x} ${f(y - .12)}Q${f(x - rx * .4)} ${f(y + .2)} ${f(x - rx)} ${y}Z"/>`;
  const motor = (x, y, g = 1) => F(`M${f(x - .62 * g)} ${f(y + .35 * g)}H${f(x + .62 * g)}V${f(y + 1.7 * g)}Q${x} ${f(y + 2 * g)} ${f(x - .62 * g)} ${f(y + 1.7 * g)}Z`, "#565b66") + F(`M${f(x - .62 * g)} ${f(y + .35 * g)}H${f(x - .15 * g)}V${f(y + 1.86 * g)}L${f(x - .62 * g)} ${f(y + 1.7 * g)}Z`, "#7c828d") + F(kreis(x, y + .3 * g, .62 * g, .2 * g), "#8c929c");
  const paket = F("M7.6 11.4L10 10.5H17L14.9 11.4Z", "#dfb37c") + F("M7.6 11.4H14.9V17.3H7.6Z", "#cf9a5f") + F("M14.9 11.4L17 10.5V16.1L14.9 17.3Z", "#a8753f") + F("M7.6 16.5H14.9V17.3H7.6Z", "#bd874e")
    + F("M10.5 11.4L12.7 10.5H13.9L11.9 11.4V13.1L11.55 12.85L11.2 13.1L10.85 12.85L10.5 13.1Z", "#f0deb9") + F("M10.5 11.4H11.9V13.1L11.55 12.85L11.2 13.1L10.85 12.85L10.5 13.1Z", "#e2caa0")
    // „Hier oben“ zeigt nach unten
    + F("M12.5 13.7H12.9V15.2H13.25L12.7 15.9L12.15 15.2H12.5ZM13.7 13.7H14.1V15.2H14.45L13.9 15.9L13.35 15.2H13.7Z", "#7a4f28") + F("M12.15 13.25H14.45V13.45H12.15Z", "#7a4f28")
    + F("M8.1 13.6H11V15.9H8.1Z", WEISS) + F("M8.4 14V14.9H8.52V14ZM8.64 14V14.9H8.84V14ZM8.96 14V14.9H9.04V14ZM9.16 14V14.9H9.34V14ZM9.6 14.1H10.7V14.28H9.6ZM9.6 14.55H10.5V14.73H9.6ZM8.4 15.2H10.7V15.5H8.4Z", "#8b8680");
  return rotor(7.6, 2.3, 3, 0) + motor(7.6, 2.3, .8) + rotor(17.2, 2.1, 3, -.05) + motor(17.2, 2.1, .8) + F("M7.2 3.6L8 3.4L11 5.2L10.4 6.2ZM17.6 3.4L16.8 3.2L14 5L14.6 6Z", "#6f7580")
    + pendel(12.3, 8, L("M10 7.9L9.3 11M14.6 7.9L15.6 10.9M10.4 7.9L11.4 10.6", "#5a5f69", .2) + paket, 3.4, 1.5)
    + L("M9.2 7.4L7.6 9.7M15.3 7.4L17 9.6", "#565b66", .42) + L("M6.2 9.9H9.2M15.6 9.8H18.6", "#565b66", .5)
    + F(K("7.4,6.4 8.2,5 10.4,4.3 13.8,4.2 16.3,4.8 17.2,6.2 16.4,7.6 13.8,8.3 10.4,8.3 8.2,7.7"), "#eceae6") + F(K("7.4,6.4 9.5,6.9 13,7 17.2,6.2 16.4,7.6 13.8,8.3 10.4,8.3 8.2,7.7"), "#b9bdc6") + F(K("8.4,5.5 10.4,4.7 13.6,4.6 15.4,5 13,5.3 10.2,5.4"), WEISS) + F("M10.9 5.85a1.1 1.1 0 0 1 2.2 0Z", ROT)
    + F("M8.9 5.9L4 5.7L3.9 6.5L8.8 7.3ZM16 5.8L20.9 5.4L21 6.2L16 7.2Z", "#7c828d") + F("M8.85 6.7L3.95 6.15L3.9 6.5L8.8 7.3ZM16 6.6L20.95 5.85L21 6.2L16 7.2Z", "#565b66") + motor(3.9, 4.4) + motor(20.9, 4.1) + rotor(3.9, 4.4, 3.9, -.03) + rotor(20.9, 4.1, 3.9, -.08)
    + F("M8.1 7.5H9.9V8.4H8.1Z", "#565b66") + F(kreis(8.8, 8.9, 1), "#3f434c") + F(kreis(8.45, 8.95, .62), "#22252c") + F(kreis(8.35, 8.9, .36), "#5f8fb0") + F(kreis(8.25, 8.75, .13), WEISS)
    + `<circle class="fu-blink" cx="4" cy="6.6" r=".36" fill="#5fa86b" style="--d:.6s"/><circle class="fu-blink" cx="20.9" cy="6.3" r=".36" fill="#d8485a" style="--d:.6s;--v:-.6s"/>`;
})();

// ---- Kranich ---- für den Keil: jedes Teil einmal gezeichnet, die übrigen Vögel verweisen darauf
const KRANICHE = (() => {
  const g = "#a3aab3", gs = "#858c97", gl = "#bcc2c9", d = "#45464e";
  const leib = L("M-3 .35L-8.4 .5M-3 .6L-8 .95", "#56504f", .26) + F(K("-2.4,-.6 -3.8,-.5 -4.9,.3! -3.6,.7 -2.2,.8"), d) + F(schlauch("1.2,-.15,1.5 2.8,-.35,.8 4.6,-.45,.56 6.4,-.55,.5"), d) + F(schlauch("1.6,-.62,.5 3.2,-.72,.3 5,-.72,.22 6.5,-.85,.16"), "#e6e4e2")
    + F(K("-3.4,.1 -2.2,-.8 -.4,-1.1 1.4,-.9 2.5,-.5 2.5,.15 1.1,.95 -.9,1.1 -2.6,.75"), g) + F(K("2.5,.1 1.1,.95 -.9,1.1 -2.6,.75 -3.3,.2 -1,.45 1,.25"), gs);
  // Schwinge so lang wie der Vogel von der Brust bis zu den Zehen: graue Decken, schwarze Schwungfedern an Hinterkante und Spitze, fünf gespreizte Finger
  const arm = F(K("1,.6! -1.6,.6 -2.8,-.2 -2.7,-1.6 -2.2,-3.6 -2.1,-5.6 -1.2,-6.5 1,-6.7 1,-3!"), d) + F(K("2,.35! 2.7,-2.4 2.65,-5.4 1.9,-6.4 .5,-6.7 -.4,-6! -.5,-3.4 -1.1,-1 -.7,.7!"), g) + F(K("2,.35! 2.7,-2.4 2.65,-5.4 2.1,-6.3 1.5,-6.5! 1.6,-2.8 .8,.6!"), gl);
  const hand = F(schlauch("1.9,.4,1.5 1.9,-3,1 .9,-5.8,.72 -.3,-7.9,.34|1.1,.4,1.5 .8,-3.3,1 -.5,-5.9,.72 -1.9,-7.7,.34|.3,.4,1.5 -.3,-3.1,1 -1.8,-5.3,.72 -3.3,-6.7,.34|-.5,.4,1.5 -1.2,-2.6,.95 -2.8,-4.3,.7 -4.2,-5.3,.34|-1.2,.4,1.5 -2,-1.7,.9 -3.3,-2.9,.66 -4.4,-3.5,.34"), d) + F(K("2.6,.1! 2.7,-1.5 2.1,-3.6 1.2,-2.9 .2,-1.6 -.3,.1!"), g) + F(K("2.6,.1! 2.7,-1.5 2.1,-3.6 1.6,-2 1.5,.1!"), gl);
  // der nahe Flügel im Durchgang: schmal, weil er auf uns zeigt, die Finger nach hinten; er schwenkt von schräg oben nach schräg unten
  const flach = F(schlauch("-1.2,-.75,1 -3.8,-1.2,.7 -6.2,-1.95,.34|-1.3,-.35,1 -4.1,-.55,.7 -6.9,-1,.34|-1.3,.05,1 -4.1,.12,.7 -6.9,0,.34|-1.2,.45,1 -3.9,.76,.68 -6.4,.95,.34|-1,.8,.9 -3.3,1.3,.62 -5.3,1.7,.32"), d) + F(K("1.2,.9! -.6,1.25 -2.6,1.1 -3.2,.3 -2.8,-.75 -1,-1.05!"), d)
    + F(K("2.1,-.1! 1.6,-.95 .2,-1.25 -1.8,-1.05 -3,-.5 -1.6,.2 .2,.6 1.7,.55!"), g) + F(K("2.1,-.1! 1.6,-.95 .2,-1.25 -1.8,-1.05 -3,-.5 -1.7,-.6 -.1,-.65 1.2,-.3!"), gl);
  const kopf = F(K("6.1,-.95 6.7,-1.15 7.25,-.95 7.35,-.6 6.9,-.35 6.2,-.35"), d) + F(K("6.4,-1.02 6.75,-1.17 7.15,-1 6.8,-.85"), "#c8353c"), auge2 = F(kreis(6.95, -.72, .1), "#f1d9b0");
  const jung = F(K("5.6,-.9 6.6,-1.15 7.25,-.95 7.35,-.6 6.9,-.35 5.8,-.3"), "#9a7558"), oben = F("M7.1 -.95L9 -.52L7.2 -.6Z", "#a99a78"), unten = F("M7.1 -.62L8.9 -.48L7.1 -.42Z", "#8b7d60");
  const teil = { l: leib, a: arm, h: hand, w: flach, k: kopf + auge2 + unten + oben, j: jung + auge2 + unten + oben }, u = k => `<use href="#fu-kranichteil-${k}"/>`;
  const flug = (x, y, m, v, k) => `<g transform="translate(${x} ${y}) scale(${m})" style="--v:${f(v)}s"><g class="fu-wipp" style="--d:.65s;--h:-.5px"><g transform="translate(.8 -.5)" opacity=".72"><g class="fu-kraniche-fern"><g transform="translate(0 -5.8)">${u("h")}</g>${u("a")}</g></g>${u("l")}${k}<g transform="translate(0 -.2)"><g class="fu-kraniche-hand">${u("h")}</g><g class="fu-kraniche-arm">${u("a")}</g><g class="fu-kraniche-flach">${u("w")}</g></g></g></g>`;
  return `<defs>${Object.entries(teil).map(([k, w]) => `<g id="fu-kranichteil-${k}">${w}</g>`).join("")}</defs>`
    + flug(25, -.6, .74, -1.5, u("k")) + flug(36, 3, .7, -.62, u("j")) + flug(47, 6.6, .76, -.95, u("k"))
    + flug(13, 29, .74, -.35, u("k")) + flug(24, 26.4, .7, -.8, u("j")) + flug(35.5, 23.4, .76, -1.3, `<g class="fu-kraniche-ruf" style="animation-delay:-5.6s">${kopf + auge2 + oben}</g><g class="fu-kraniche-schnabel" style="animation-delay:-5.6s">${unten}</g>`) + flug(47, 20, .75, -.83, u("k"))
    + flug(59, 13.2, .82, 0, `<g class="fu-kraniche-ruf">${kopf + auge2 + oben}</g><g class="fu-kraniche-schnabel">${unten}</g>`);
})();

// ---- Bussard ---- von unten, Nase nach rechts: helle Schwungfedern mit dunklem Saum, dunkle Fingerspitzen und Bugflecken, helles Brustband, gebänderter Fächer
const BUSSARD = (() => {
  const halb = s => { const S = t => K(t.replace(/,(-?[\d.]+)/g, (_, y) => "," + f(s * y)));
    return F([[1.4, 1.75, -6.4, 1.95, -7.9], [.9, .95, -6.8, .95, -8.6], [.3, .1, -6.7, -.15, -8.5], [-.25, -.65, -6.2, -1.2, -7.8], [-.7, -1.25, -5.4, -2, -6.7]].map(([x, u, v, p, q]) => schlauch([[x, -4.6, 1.1], [u, v, .74], [p, q, .34]].map(([m, n, w]) => `${m},${f(s * n)},${w}`).join(" "))).join(""), "#4f3b2e") + F(S("1.9,-.4 2.3,-1.6 2.5,-3.2 2.05,-4.9 1.5,-6.1 .6,-6.5 -.5,-6 -1.2,-5.3 -1.7,-4.3 -1.9,-2.8 -1.7,-1.2 -1.1,-.3"), "#5d4636")
      + F(S("1.2,-.6 1.1,-2.6 .9,-4.4 .5,-5.8 .1,-6 -.4,-5.9 -.8,-5.3 -1.3,-4.2 -1.45,-2.8 -1.25,-1.2"), "#d9c3a2") + F(S("2,-.5 2.25,-1.8 2.3,-3.1 1.7,-4.6 1,-4.5 .7,-3.2 .6,-1.8 .8,-.6"), "#8d6a4c") + F(S("1.9,-3.5 1.5,-4.9 .7,-5.1 .9,-4.1"), "#4a382d")
      + L([1.6, 2.4, 3.2, 4, 4.8].map(y => `M.5 ${f(s * -y)}L-1.35 ${f(s * -(y + .25))}`).join(""), "#a98a67", .14); };
  return pendel(-1.4, 0, F(K("-1.2,-.7! -3.6,-1.9 -4.4,-1.7! -4.7,-.9 -4.8,0 -4.7,.9 -4.4,1.7! -3.6,1.9 -1.2,.7!"), "#d3bb99") + L("M-4.3 -1.6Q-4.7 0 -4.3 1.6", "#5d4636", .4) + L("M-3.6 -1.5Q-3.9 0 -3.6 1.5M-3 -1.2Q-3.2 0 -3 1.2M-2.4 -.9Q-2.6 0 -2.4 .9", "#a58662", .16), 7, 2.6)
    + halb(1) + halb(-1) + F(K("3,0 2.6,-.62 1.5,-.95 -.2,-.85 -1.9,-.4 -2.2,0 -1.9,.4 -.2,.85 1.5,.95 2.6,.62"), "#6d5240") + F(K("1.3,-.9 .6,-.92 .3,0 .6,.92 1.3,.9 1,0"), "#cdb18c")
    // Fänge am Unterschwanz, Kopf mit gelber Wachshaut und Hakenschnabel
    + L("M-1.3 -.3L-2.3 -.34M-1.3 .3L-2.3 .34", "#dfae49", .26) + F(K("3.55,0 3.3,-.5 2.6,-.62 2.1,-.4 2.1,.4 2.6,.62 3.3,.5"), "#5d4636") + F(K("3.3,-.1 3,-.36 2.5,-.4 2.6,-.06"), "#7d6049") + F("M3.3 -.3Q3.7 -.28 3.75 0Q3.7 .28 3.3 .3Q3.5 0 3.3 -.3Z", "#e0b04e") + F("M3.62 -.2Q4.1 -.14 4.16 .1Q3.9 .1 3.62 .2Z", "#33302f");
})();

// Krähe von unten, Nase nach rechts: Kopf mit offenem Schnabel, sechs Finger an der Schwinge, Schwanz in der Mitte am längsten; schlägt rasch
const KRAEHE = (() => { const a = "#3b3943", b = "#575562", c = "#26242b", y = (t, s) => t.replace(/,(-?[\d.]+)(?=[,\s|!]|$)/g, (_, v, i, g) => "," + f(s * v));
  const finger = [[1.1, 1.85, -5.5, 2.25, -7.2], [.65, 1.15, -6, 1.3, -8.1], [.15, .3, -6.1, .2, -8.3], [-.35, -.6, -5.7, -1, -7.8], [-.85, -1.35, -5, -2, -6.8], [-1.2, -1.75, -4.2, -2.6, -5.5]];
  const fl = s => finger.map(([x, u, v, p, q]) => F(schlauch([[x, -3, 1.1], [u, v, .78], [p, q, .32]].map(([m, n, w]) => `${m},${f(s * n)},${w}`).join(" ")), c)).join("") + F(K(y("1.3,-.2! 1.9,-1.5 1.95,-3.1 1.7,-4.5 .9,-5.3 -.4,-5 -1.4,-4.2 -1.95,-2.9 -1.9,-1.3 -1.3,-.2!", s)), a) + F(K(y("1.2,-.3! 1.7,-1.6 1.75,-3.1 1.45,-4.4 .8,-4.5 .5,-3 .35,-1.5 .5,-.3!", s)), b) + L([1.5, 2.4, 3.3].map(t => `M.1 ${f(-s * t)}L-1.75 ${f(-s * (t + .2))}`).join(""), c, .16);
  return [-2, 2, -1.25, 1.25, -.5, .5, 0].map(i => F(schlauch(`-1,${f(i * .18)},.6 -2.7,${f(i * .42)},.8 ${f(-4.45 + Math.abs(i) * .36)},${f(i * .62)},.42`), i % 1 ? c : a)).join("") + `<g class="fu-bussard-hass">` + fl(1) + fl(-1) + `</g>`
    + F(K("3,0 2.4,-.72 1,-.95 -.8,-.72 -1.7,-.4 -1.7,.4 -.8,.72 1,.95 2.4,.72"), a) + F(K("2.2,-.5 1,-.72 -.6,-.5 .4,-.2 1.8,-.16"), b) + F("M3.6 -.46Q4.5 -.44 4.95 -.16Q4.4 .02 3.7 .05Z", c) + F("M3.7 .05Q4.3 .2 4.62 .42Q4.1 .52 3.6 .44Z", c) + F(K("4.05,0 3.8,-.56 3.1,-.76 2.3,-.6 2.1,0 2.3,.6 3.1,.76 3.8,.56"), a) + F(K("3.7,-.3 3.1,-.56 2.5,-.44 2.9,-.12"), b); })();
const KREIST = (() => { const R = 12.6, Q = 11, B = a => [R * Math.cos(a), Q * Math.sin(a)], J = a => { const b = a - 1.1 + .15 * Math.sin(3 * a), k = 1.1 - .1 * Math.cos(3 * a + .6); return [R * k * Math.cos(b), Q * k * Math.sin(b)]; };
  // die Krähe fliegt ihre eigene Bahn, hat den Bussard aber immer im Blick
  let k = "", w0 = null, w = 0; for (let i = 0; i <= 24; i++) { const a = i / 24 * 2 * Math.PI, [x, y] = J(a), [u, v] = B(a + .1); let r = Math.atan2(v - y, u - x) * 180 / Math.PI; if (w0 === null) w = r; else { let d = r - w0; while (d > 180) d -= 360; while (d < -180) d += 360; w += d; } w0 = r; k += `${f(i / 24 * 100)}%{transform:translate(${f(x)}px,${f(y)}px) rotate(${Math.round(w)}deg)}`; }
  return bahn("fu-bussard-kreis", B, 20) + `@keyframes fu-bussard-kraehe{${k}}`; })();

// ---- Pelikan ---- Rosapelikan, Blick nach rechts
const PELIKAN = (() => {
  const sw = "#3a3740", sf = "#57535c", arm = (w, g, s) => F(K("-2.4,.9! -3,-2.6 -2.2,-7.6! -4.8,-7.5! -5.5,-5.9! -5.1,-5.5 -5.8,-4.4! -5.3,-4 -6,-2.9! -5.4,-2.4 -6,-1.4! -5.3,-.9 -5.6,0!"), s) + F(K("4.6,.6! 5.1,-1.6 4.9,-4.4 4.2,-7.2! 3.6,-7.7 -1.8,-7.7 -2.4,-7.2! -2.9,-4 -3.4,0! 0,1.3"), g) + F(K("4.6,.6! 5.1,-1.6 4.9,-4.4 4.2,-7.2! 3.6,-7.7 1.3,-7.7! 1.6,-4 1.2,.9!"), w),
    hand = (w, g, s) => F(schlauch("-3.4,.5,2.4 -4.4,-2.6,1.3 -5.3,-4.6,0|-2.6,.5,2.4 -3.9,-3.9,1.4 -5,-6.3,0|-1.6,.5,2.4 -3,-5,1.5 -4.3,-7.8,0|-.6,.4,2.4 -1.7,-5.8,1.5 -3,-9,0|.6,.4,2.4 -.3,-6.3,1.5 -1.3,-9.7,0|1.8,.3,2.4 1.2,-6,1.5 .5,-9.6,0"), s) + F(K("4,.1! 3.7,-2.4 2.4,-5.6 1.2,-6.4 .2,-3.6 -1.2,-1.8 -2.4,.1!"), g) + F(K("4,.1! 3.7,-2.4 2.4,-5.6 1.5,-6.3 1.6,-3 1.2,.1!"), w);
  return L("M9.4 12.8L3.9 13.8M9.8 13.4L4.6 14.9", "#dd8f5a", .6) + F("M4.8 13.4L1.9 13.2L2.6 14.6L4.4 14.4ZM5.2 14.5L2.6 15.2L3.7 16L5.2 15.3Z", "#c97a48") + F(K("10.6,9.6 7,10 4.2,10.9! 4.8,11.7! 4.4,12.4! 7.4,13.1 10.6,13.2"), "#dfe0e3")
    + schwinge("pelikan-fern", 20.4, 8.6, arm("#d6d9df", "#c6cad2", sf), hand("#d6d9df", "#c6cad2", sf), 0, ".92 1.4", 10)
    + F(K("7.4,11.6 10,9.5 14,8.2 19,7.9 23.4,8.8 25.8,10.6 25.6,12.6 22.6,14.2 17,14.8 11.4,14"), WEISS) + F(K("7.4,11.8 11,12.6 17,13 22,12.3 25.7,11 25.6,12.6 22.6,14.2 17,14.8 11.4,14"), "#d3d6de")
    // Hals zum S gelegt, der Kopf ruht auf den Schultern
    + F(schlauch("22.6,11,5.4 25.6,11.5,4.3 27.9,10.3,3 28,8.2,2.4 27.6,6.6,2.3 28.8,5.2,2.4"), WEISS) + F(K("24.4,13.6 27.4,12.6 29.3,10.7 29.3,9 28.7,10.3 27,11.7 24.2,12.3"), "#d3d6de") + F(K("26.5,6.6 25.3,6.1! 26.6,5.6 25.6,4.6! 27.2,4.5 28.8,3.9 30.4,4.3 31,5.4 30.4,6.8 28.9,7.3"), WEISS)
    // Schnabel, Kehlsack; aus dem Sack schaut noch die Schwanzflosse
    + F(K("29.9,6.4! 32.2,6.9 35.5,7.7 39,8.7! 37,10.6 33.8,11.7 31,10.8 29.5,8.6"), "#eebb62") + F(K("29.7,8.8 31.8,9.9 34.6,10 38.2,9.3! 37,10.6 33.8,11.7 31,10.8"), "#d69a45")
    + `<g class="fu-pelikan-fisch">` + F(K("33.6,7.4! 34,5.9 33.2,4.5! 34.5,4.9 35.9,4.3! 35.5,5.8 35.5,7.9!"), "#7d95a8") + F(K("34.6,7.6! 34.9,5.9 35.9,4.3! 35.5,5.8 35.5,7.9!"), "#5f7a8f") + `</g>`
    + F(K("29.9,5! 33,5.9 36.5,7 39.6,8.2 39.8,9.2! 38.8,8.9 35,8 29.9,6.9!"), "#f3d48a") + F(K("29.9,6.2! 33.4,6.9 39,8.4! 38.8,8.9! 35,8 29.9,6.9!"), "#a7b0bd") + F("M39.1 8L39.7 8.3L39.8 9.2L39 8.9Z", ROT) + F(K("29.1,4.8 30.3,4.9 31,5.8 30.2,6.5 29.3,6.1"), "#f0c3a0") + auge(29.9, 5.5, .3)
    + schwinge("pelikan", 18.4, 9.6, arm(WEISS, "#e6e8ec", sw), hand(WEISS, "#e6e8ec", sw), 0, ".98 1.5");   // gestreckt: Pelikanflügel sind fast so lang wie der Vogel
})();

// ---- Halsbandsittich ---- lebt wirklich wild am Rhein; der hier war im Weinberg
const SITTICH = (() => {
  const g = "#6fae4e", h = "#93c56c", s = "#4d8a46", d = "#35695a", arm = (a, b, c) => F(K("-2.1,.5! -2.5,-1.8 -2,-3.8! -3.4,-3.8! -3.7,-2.6! -3.4,-2.4 -3.8,-1.3! -3.4,-1.1 -3.5,.2!"), c) + F(K("2.5,.3! 2.9,-1.4 2.6,-3.8! 2.2,-4.1 -1.8,-4.1 -2.2,-3.8! -2.5,-1.6 -2.3,.5! 0,.9"), b) + F(K("2.5,.3! 2.9,-1.4 2.6,-3.8! 2.2,-4.1 .35,-4.1! .8,-1.8 .5,.7!"), a),
    hand = (a, b, c) => F(schlauch("-2.3,.3,1.5 -3.4,-1.9,.9 -4.5,-3.5,0|-1.5,.3,1.6 -3.2,-3,1 -4.8,-5.2,0|-.6,.3,1.6 -2.4,-4,1 -4.3,-6.8,0|.4,.2,1.6 -1.1,-4.6,1 -3.1,-8,0|1.5,.1,1.6 .4,-4.2,1.1 -1.5,-8.4,0"), c) + F(K("2.5,0! 2.1,-1.9 .7,-4 -.2,-4.2 -.7,-2.2 -2.2,0!"), b) + F(K("2.5,0! 2.1,-1.9 .7,-4 .4,-1.9 .3,0!"), a);
  const beere = (x, y) => F(kreis(x, y, .74), "#7d3f6a") + F(kreis(x - .2, y - .24, .3), "#a7709a");
  return F(schlauch("13.6,9.6,1.5 8.4,11,1 3.4,12.8,.5 .6,13.9,0"), "#4f86a0") + F(schlauch("13.4,9.9,1.5 8.8,11.9,.8 5,13.9,0"), s) + F(schlauch("13.4,9.2,1.4 9,10.2,.8 5,11.5,0"), g)
    + schwinge("papagei", 18.6, 7.6, arm("#5f9a4d", s, d), hand("#5f9a4d", s, d), -.03)
    + F(K("12,9.6 14.4,7.7 18,6.7 21.4,6.3 23,5.2 25,4.8 26.7,5.9 26.9,7.7 25.8,9.2 23.4,10.6 19.6,11.8 15.4,11.6"), g) + F(K("15,10.6 17,10.6 20.4,10.1 23.6,9 25.6,8.6 25.6,9.3 23.4,10.6 19.6,11.8 15.6,11.6"), h) + F(K("12,9.8 13.6,10.6 17,11 20.6,10.6 23.6,10.4 19.6,11.8 15.4,11.6"), s)
    + L("M15.6 11.3L14.3 12M16.6 11.5L15.4 12.3", "#b98a86", .4)
    // das Halsband
    + F(K("25.9,9 24.6,9.3 23.2,8.7 22.6,7.4 22.9,6.2 23.3,7.3 24,8.2 25.5,8.3"), "#2f2c33") + F(K("22.6,7.4 22.3,6.3 22.9,5.3 23.3,6.1 23,6.9"), "#d98a9c")
    + F(K("25.9,8.1! 26.2,9 26.9,9.1! 27.2,8.2!"), "#8c2f2a") + F(K("26.2,5.9! 27.6,5.9 28.4,7 28.1,8.9! 27.4,8.1 26.2,8.2!"), "#cf4438") + F(K("27.1,5.9 27.9,6.3 28.4,7 28.1,8.9! 27.9,7.3"), "#a83029") + F(kreis(25.5, 6.9, .52), "#f2d9a0") + auge(25.5, 6.9, .32)
    + `<g class="fu-papagei-beere">${beere(25.6, 13.4)}</g>` + pendel(27, 8.8, L("M27.2 8.6Q26.8 9.6 26.4 10.4", "#8a7a45", .3) + F(K("27,9.3 28,9 28.8,9.6! 28.3,10.1! 28.3,10.7! 27.4,10.3"), "#8fae5a") + beere(25.6, 11) + beere(27, 10.9) + beere(25, 12.1) + beere(26.4, 12) + beere(25.6, 13.2), 7, .7)
    + schwinge("papagei", 17.4, 8.2, arm(h, g, d), hand(h, g, d));
})();

// ---- Honigbiene ---- mit vollen Pollenhöschen, Blick nach rechts
const BIENE = (() => {
  const br = "#4a382f", go = "#e3a53c", gl = "#f0c673", gs = "#b97f2b", bein = "#4a382f";
  return L("M8.6 8L7.7 9.4L7.9 10.6M10.1 8.1L10.1 9.6L10.8 10.6M11 7.7L11.9 8.9L12.9 9.3", "#2f2a2a", .28)
    + F(K("8.4,5.2 6.4,4.7 3.6,5.3 1.5,7.1 .8,9! 3.2,9.5 6,8.8 8.2,7.6"), go) + F(K(".8,9! 3.2,9.5 6,8.8 8.2,7.6 8.3,6.8 5.8,7.8 3,8.5"), gs) + F(K("7.9,5.1 6.4,4.8 4.4,5.1 5.2,5.7 7.8,5.9"), gl)
    + F(K("6.9,4.75 6.2,4.72 6.4,6.4 7,8.4 7.5,8.05 7,6.4|5.1,4.9 4.3,5.1 4.5,6.8 5.1,9.1 5.7,8.95 5.1,7|3.3,5.5 2.6,6 2.7,7.6 3.2,9.5 3.7,9.45 3.3,7.6|1.5,7.1 1.1,7.9 .8,9! 1.7,9.3 1.7,8.2"), br)
    + F(K("7.9,6.4 8,5 8.6,4.5! 8.8,4.1 9.4,4.1! 9.7,3.6 10.3,3.8! 10.8,3.6 11.2,4.1! 11.8,4.2 11.9,4.8! 12.4,5.4 12.1,6.1! 12.2,6.8 11.6,7.2! 11.2,7.9 10.5,7.7! 9.9,8.2 9.3,7.8! 8.6,7.9 8.5,7.3! 7.9,7"), "#a8753a") + F(K("8.6,4.9 9.6,4.2 11,4.3 11.8,5.1 10.6,5 9.4,5.3"), "#d3a25a") + F(K("8.2,6.9 9.6,7.1 11.2,6.8 12.1,6 12,6.9 11.4,7.5 9.9,7.9 8.6,7.7"), "#7d5429")
    + F(K("11.9,5.3 12.9,4.7 14,5 14.4,6.1 14.2,7.3 13.3,7.9 12.3,7.4 11.8,6.4"), br) + F(K("12.6,5 13.4,4.8 13.9,5.1 13.2,5.5"), "#7d5429") + F(kreis(13.35, 6.1, .62, .9), "#2a2528") + F(kreis(13.6, 5.7, .2, .32), "#9a8f92") + L("M13.9 5.1L14.6 4L15.6 4.3M13.6 4.9L13.9 3.6L14.8 3.2", "#2f2a2a", .22) + L("M13.6 7.8L13.7 8.6", "#2f2a2a", .24)
    // Hinterbein mit Pollen
    + L("M9.3 7.8L8.2 8.9L7.1 9.7L6.5 10.9", bein, .36) + F(K("8.5,8.5 7.5,8.7 6.6,9.5 6.6,10.4 7.5,10.5 8.4,9.8"), "#f0a92e") + F(K("6.6,10 7.6,9.9 8.5,9 8.4,9.8 7.5,10.5 6.6,10.4"), "#cb8120")
    + `<g class="fu-biene-fluegel" style="animation-delay:-.05s">` + F(K("9.2,4.5! 7,3.4 4.4,2.9 2.6,3.5 3.2,4.5 6,5"), "#dbe7ec", `opacity=".8"`) + `</g><g class="fu-biene-fluegel">` + F(K("9.9,4.4! 8.6,1.9 6.2,-.1 3.9,-.6 3.2,.3 4.4,2 7,3.8"), "#e4eef2", `opacity=".85"`) + L("M9.7 4.2Q7.8 1.6 4 -.5M8.9 3.5Q7 2.6 3.9 1.2M7.4 1.6L6.4 2.3M5.6 .5L5 1.7", "#a3aeb4", .14) + `</g>`;
})();

// ---- Libelle ---- Blaugrüne Mosaikjungfer von oben, Kopf nach rechts. Vorder- und Hinterflügel schlagen gegeneinander, wie bei der echten
const LIBELLE = (() => {
  // Flügel: u vom Ansatz zur Spitze, v zum Hinterrand; vorn und hinten = Ränder. Längsadern laufen mit dem Umriss, dazwischen versetzte Queradern wie Mauerwerk
  const fluegel = (id, vorn, hinten) => { const l = vorn[vorn.length - 1][0], an = (R, u) => { const q = R.findIndex(p => p[0] >= u), k = q < 0 ? R.length - 1 : Math.max(1, q), [a, b] = [R[k - 1], R[k]]; return a[1] + (b[1] - a[1]) * (u - a[0]) / (b[0] - a[0]); }, v = (u, t) => an(vorn, u) + t * (an(hinten, u) - an(vorn, u)), T = [.13, .32, .55, .78], bis = [.95, .93, .88, .78], N = [13, 9, 8, 7, 6];
    const lang = T.map((t, i) => "M" + Array.from({ length: 7 }, (_, k) => { const u = l * (.02 + .045 * i + (bis[i] - .02 - .045 * i) * k / 6); return `${f(u)} ${f(v(u, t))}`; }).join("L")).join(""), quer = [0, ...T].map((t, i) => Array.from({ length: N[i] }, (_, k) => { const u = l * (.1 + .05 * i + (.8 - .07 * i) * (k + (i % 2 ? .5 : .1)) / N[i]), b = [...T, .97][i]; return `M${f(u)} ${f(v(u, t))}L${f(u + .1)} ${f(v(u + .1, b))}`; }).join("")).join("");
    const p = [.28, .52, .74, .9].map(a => [l * a, an(vorn, l * a)]), mal = a => [l * a, an(vorn, l * a)], [m, n] = [mal(.8), mal(.9)], rand = [...vorn.map((q, i) => [q[0], q[1], i ? "" : "!"]), ...hinten.slice(0, -1).reverse().map((q, i, g) => [q[0], q[1], i === g.length - 1 ? "!" : ""])].map(q => `${f(q[0])},${f(q[1])}${q[2]}`).join(" ");
    return `<g id="${id}">` + F(K(rand), "url(#fu-libelle-g)") + L(lang, "#6b8393", .1) + L(quer, "#7b92a0", .06) + F(K(`0,-.26! ${p.map(([a, b]) => `${f(a)},${f(b - .07)}`).join(" ")}! ${p.slice().reverse().map(([a, b]) => `${f(a)},${f(b + .12)}`).join(" ")} 0,.08!`), "#4a4540") + F(`M${f(m[0])} ${f(m[1] - .04)}L${f(n[0])} ${f(n[1] - .04)}L${f(n[0] - .12)} ${f(n[1] + .36)}L${f(m[0] - .05)} ${f(m[1] + .38)}Z`, "#3d2f27") + `</g>`; };
  const v = fluegel("fu-libelle-fv", [[0, -.18], [3, -.44], [5.9, -.52], [8.9, -.34], [10.6, .15], [11.5, 1]], [[.2, .4], [2.2, 1.15], [4.6, 1.95], [7, 2.4], [9.4, 2.35], [10.9, 1.9], [11.5, 1]]), h = fluegel("fu-libelle-fh", [[0, -.18], [3, -.42], [5.6, -.5], [8.4, -.3], [10, .2], [10.9, 1.1]], [[.1, .5], [.6, 1.8], [1.7, 3], [3.8, 3.4], [6.4, 3.1], [8.8, 2.7], [10.3, 2], [10.9, 1.1]]);
  const paar = (id, form, x, w) => `<g transform="translate(${x} -.5) rotate(${-w}) scale(1 -1)">${form}</g><g transform="translate(${x} .5) rotate(${w})"><use href="#${id}"/></g>`;
  const fleck = (x, w) => K([1, -1].map(s => `${f(x)},${f(s * .12)} ${f(x + .5)},${f(s * (w - .12))} ${f(x + 1)},${f(s * (w - .1))} ${f(x + 1)},${f(s * .14)}`).join("|"));
  return `<defs><linearGradient id="fu-libelle-g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="11.4" y2="0"><stop offset="0" stop-color="#d79f4a" stop-opacity=".88"/><stop offset=".26" stop-color="#d2b98a" stop-opacity=".72"/><stop offset=".6" stop-color="#a3bccb" stop-opacity=".74"/><stop offset="1" stop-color="#86a2b6" stop-opacity=".8"/></linearGradient></defs><g class="fu-libelle-hinten">${paar("fu-libelle-fh", h, 13.7, 107)}</g><g class="fu-libelle-vorn">${paar("fu-libelle-fv", v, 15.3, 91)}</g>`
    + F(K("13,0 12.4,-.66 11.2,-.44 9,-.5 5,-.48 1.9,-.52 1.3,-.34 1.3,.34 1.9,.52 5,.48 9,.5 11.2,.44 12.4,.66"), "#3b3f35") + F([11.3, 9.7, 8.1, 6.5].map(x => fleck(x, .5)).join(""), "#8fb85c") + F([4.9, 3.3, 1.8].map(x => fleck(x, .5)).join(""), "#5f9fc4") + L("M11.1 -.3V.3M9.5 -.36V.36M7.9 -.36V.36M6.3 -.36V.36M4.7 -.36V.36M3.1 -.36V.36", "#23261f", .12) + L("M1.4 -.2Q.8 -.5 .2 -.4M1.4 .2Q.8 .5 .2 .4", "#3b3f35", .24)
    + F(K("16.9,0 16.4,-1 14.9,-1.3 13.3,-.95 12.7,0 13.3,.95 14.9,1.3 16.4,1"), "#4a4636") + F(K("16.5,-.25 16.1,-.76 14.6,-.96 13.4,-.6 14.6,-.35|16.5,.25 16.1,.76 14.6,.96 13.4,.6 14.6,.35"), "#8fb85c") + F(K("16.3,-.34 15.8,-.64 14.8,-.78 15.4,-.44"), "#bddb92")
    // zwei große Augen, die sich in der Mitte berühren
    + F(K("18.1,-.62 18.75,-.36 18.9,0 18.75,.36 18.1,.62"), "#d3dc8e") + F("M18.5 -.14H18.9V.14H18.5Z", "#3b3f35") + F(kreis(17.45, -.64, .95, .82) + kreis(17.45, .64, .95, .82), "#3f7f80") + F(kreis(17.5, -.74, .66, .54), "#6fb0a8") + F(kreis(17.64, -.9, .28, .2), "#c6e6dd") + F(kreis(17.5, .74, .6, .46), "#54978f") + L("M16.6 0H18.3", "#2b5557", .1);
})();

// ---- Pusteblume ---- Schirmchen: weite Haarkrone auf langem Stiel, unten die Frucht. Einmal gezeichnet, die übrigen verweisen darauf
const SCHIRMCHEN = (() => { const n = 13, st = Array.from({ length: n }, (_, i) => { const a = (i / (n - 1) * 2 - 1) * 1.42, r = 3.3 + (i % 2 ? .2 : -.1); return [Math.sin(a) * r, -Math.cos(a) * r * .62 - .25]; });
  return F(K(`0,.1! ${st.map(p => p.map(f).join(",")).join(" ")}`), "#fffefb", `opacity=".7"`) + L(st.map(p => `M0 0L${p.map(f).join(" ")}`).join(""), "#aaa39f", .14) + F(st.map(([a, b]) => kreis(a, b, .24)).join(""), WEISS) + E(0, 0, .36, .22, "#a89a88")
    + L("M0 0Q.14 2.6 0 5", "#b3a48b", .2) + F(K("0,4.8! .4,5.5 .32,6.5 0,7.2! -.32,6.5 -.4,5.5"), "#8d6f4e") + F(K("0,4.8! -.4,5.5 -.32,6.5 0,7.2! -.06,6"), "#b08d66"); })();
// Der blinde Passagier: hält sich mit den Vorderbeinen an der Frucht fest
const KAEFER = `<g transform="translate(0 7.4)">` + L("M-.55 1L-.2 -.9M.55 1L.2 -.9M-.9 1.5L-1.6 2.1M.9 1.5L1.6 2M-.6 2.3L-1 3.1M.6 2.3L1.1 3", "#2f2c31", .2) + F(kreis(0, .5, .74, .52), "#2f2c31") + F(kreis(-.34, .42, .15) + kreis(.34, .42, .15), WEISS) + F(kreis(0, 1.75, 1.2, 1.35), "#cf3b3a") + F("M.3 .46C1 .7 1.25 1.3 1.2 1.85C1.1 2.6 .6 3.1 0 3.1C.6 2.3 .7 1.2 .3 .46Z", "#a52a30") + L("M0 .7V3", "#2f2c31", .13) + F(kreis(-.55, 1.5, .27) + kreis(.55, 1.5, .27) + kreis(-.42, 2.4, .23) + kreis(.42, 2.4, .23), "#2f2c31") + `</g>`;
const schirmchen = (x, y, g, v, gast) => `<g transform="translate(${x} ${y}) scale(${g})"><g class="fu-pusteblume-flug" style="--v:${v}s">` + pendel(0, 0, gast ? `<g id="fu-pusteblume-eins">${SCHIRMCHEN}</g>${KAEFER}` : `<use href="#fu-pusteblume-eins"/>`, gast ? 5 : 11, gast ? 2.3 : f(1.5 + g), v) + `</g></g>`;

// ---- Ahornsamen ---- Nüsschen bei (0, 0), der Flügel ragt nach rechts: vorn die dicke Rippe, von ihr laufen feine Adern im Bogen zum papierdünnen Hinterrand
const SAME = (() => { const adern = Array.from({ length: 12 }, (_, i) => { const s = .9 + i * .62, e = Math.min(10, 2 + i * .74), R = [[.6, .8], [2.4, .98], [4.2, 1.66], [6.2, 2.34], [8.3, 2.2], [9.7, 1.15], [10.1, 0]], k = R.findIndex(p => p[0] > e), [a, b] = [R[k - 1], R[k]], u = a[1] + (b[1] - a[1]) * (e - a[0]) / (b[0] - a[0]) - .06; return `M${f(s)} ${f(-.55 - .09 * Math.min(i, 7))}Q${f(s + (e - s) * .75)} ${f(-.5 - .05 * i)} ${f(e)} ${f(u)}`; }).join("");
  return F(K("-.2,-.9! 1.7,-1.35 4.4,-1.72 7.2,-1.82 9.2,-1.25 10.1,-.1 9.7,1.25 8.3,2.3 6.2,2.45 4.2,1.75 2.4,1.05 .6,.9!"), "#dfb279") + F(K("2,-.6! 4.6,-.6 7.4,-.6 9.9,.2 9.6,1.3 8.3,2.3 6.2,2.45 4.2,1.75 2.6,1!"), "#ecc994") + F(K("4.4,.7 6.6,.6 8.9,.9 9.3,1.5 8.2,2.24 6.2,2.38 4.5,1.75"), "#f4dfb9")
    + L(adern, "#b9824a", .1) + L("M3.4 .35L4.2 1.1M5.1 .2L5.9 1.2M6.7 .1L7.5 1.2M8 .1L8.7 1", "#c99a62", .08)
    + F(K("-.2,-.9! 1.7,-1.35 4.4,-1.72 7.2,-1.82 9.2,-1.25 9.9,-.5! 8.8,-.98 6.9,-1.34 4.4,-1.18 2,-.66 .4,-.1!"), "#a66d38") + F(K("1.6,-1.2! 4.4,-1.62 7,-1.72 8.8,-1.25! 7,-1.5 4.4,-1.42!"), "#c98f55")
    + F(K("-1.75,.1 -1.15,-1 .2,-1.25 1.4,-.65 1.5,.45 .5,1.15 -.9,1.1"), "#8b5c31") + F(K("-1.4,-.1 -.95,-.85 .2,-1.02 1,-.6 .2,-.42 -.7,-.2"), "#b98450") + F(K("-1.5,.5 -.4,.75 1.35,.45 .5,1.1 -.85,1.04"), "#6f4725") + L("M-1.2 .25Q.1 -.1 1.3 .1", "#6f4725", .1); })();
// Der Flügel läuft mit der Rippe voran; hinter ihm verweht die Bewegung in drei Sicheln, die spitz auslaufen
const SICHELN = [[9.3, 1.45, 1.5, .26], [7.2, 1.05, 1.15, .2], [5.1, .72, .85, .15]].map(([r, w, d, o]) => { const p = (q, t) => `${f(q * Math.cos(.16 + w * t))},${f(q * Math.sin(.16 + w * t))}`; return F(K(`${p(r - d * .35, 0)}! ${p(r, .2)} ${p(r, .6)} ${p(r - .05, 1)}! ${p(r - d * .42, .6)} ${p(r - d, .2)}`), "#c08a4c", `opacity="${o}"`); }).join("");
const kreisel = (x, y, g, v, w, neig, innen) => `<g transform="translate(${x} ${y}) scale(${g})"><g class="fu-ahornsamen-fall" style="--v:${v}s"><g transform="rotate(${neig}) scale(1 .64)"><g class="fu-dreh" style="--d:${w}s;animation-direction:reverse">${innen}</g></g></g></g>`;

// ---- Feder ---- vom Eichelhäher: eine Fahne schwarz, die andere blau gebändert. Entlang des Kiels gerechnet
const FEDER = (() => {
  const A = [1, 10.6], B = [8, 11.6], C = [19, 2.6], p = t => [0, 1].map(i => (1 - t) ** 2 * A[i] + 2 * t * (1 - t) * B[i] + t * t * C[i]), n = t => { const d = [0, 1].map(i => 2 * (1 - t) * (B[i] - A[i]) + 2 * t * (C[i] - B[i])), l = Math.hypot(...d); return [d[1] / l, -d[0] / l]; };
  const o = t => 2.05 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow((t - .2) / .8, .8))), .55), u = t => 1.45 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow((t - .2) / .8, .75))), .55);
  const pt = (t, w, s = 0) => { const q = p(Math.min(1, t + s)), m = n(t); return [q[0] + m[0] * w, q[1] + m[1] * w]; }, q = a => a.map(f).join(",");
  const band = (a, b, w, k = 1) => { const r = []; for (let i = 0; i <= 3; i++) r.push(q(pt(a + (b - a) * 0 + i / 3 * .075, w(a + .02) * i / 3 * k))); for (let i = 3; i >= 0; i--) r.push(q(pt(b + i / 3 * .075, w(b + .02) * i / 3 * k))); return r.map((x, i) => x + (i % 4 === 0 || i % 4 === 3 ? "!" : "")).join(" "); };
  const fahne = (w, s, von = .22) => { const r = []; for (let t = von; t <= 1.001; t += .078) r.push(q(pt(t, s * w(t), .03 * (1 - t)))); return `${q(p(.2))}! ` + r.join(" ") + ` ${q(p(1))}! ${[.84, .68, .52, .36].map(t => q(p(t))).join(" ")}`; };
  const T = []; for (let t = .26; t < .8; t += .062) T.push(t); const ow = t => o(t);
  // Flaum am Kiel: weiche Büschel, aufgefächert und an den Spitzen eingerollt
  const flocke = (n, k, g, b) => F(schlauch(Array.from({ length: n }, (_, i) => { const t = i / (n - 1), x = 3.1 + 3.2 * t, w = -.75 + 1.25 * t + .1 * Math.sin(i * 2.6), l = g * (1.5 + .9 * Math.sin(Math.PI * (.25 + .5 * t)) + .25 * Math.sin(i * 2.1)), p = (r, d) => `${f(x + Math.sin(w + d) * r)},${f(11.05 - k * Math.cos(w + d) * r)}`; return `${p(0, 0)},${b} ${p(l * .6, .1)},${b} ${p(l, -.22)},0`; }).join("|")), g > .9 ? "#cbc6ca" : "#e9e6e6");
  const flaum = flocke(8, 1, 1, .46) + flocke(8, -1, .95, .46) + flocke(7, 1, .72, .5) + flocke(7, -1, .68, .5);
  return flaum + F(K(fahne(u, -1)), "#4a4c57") + F(K(fahne(t => u(t) * .5, -1)), "#62656f") + F(K(fahne(o, 1)), "#6ea3c8") + F(T.map(t => K(band(t, t + .026, ow, .96))).join(""), "#2f4a68") + F(T.map(t => K(band(t + .03, t + .046, ow, .95))).join(""), "#c9dfea") + F(K(`${q(p(.84))}! ${q(pt(.84, o(.84), .03))} ${q(pt(.93, o(.93)))} ${q(p(1))}!`), "#4a4c57")
    + L(`M${A.join(" ")}Q${B.join(" ")} ${C.join(" ")}`, "#efe9df", .34) + L(`M${A.join(" ")}Q3.2 11 5.2 10.9`, "#d6cbbb", .5) ;
})();

// ---- Luftpost ---- Umschlag mit rot-blauem Rand, von vorn: An der Oberkante sitzen links und rechts zwei Schwingen; auf der Briefmarke kriecht eine Schnecke
const LUFTPOST = (() => {
  const schraeg = (y, h, von, bis, k) => { let d = ""; for (let x = von; x < bis - .5; x += 3) { const a = x + k; if (a + 1.1 < bis + .3) d += `M${f(a)} ${f(y + h)}L${f(a + .4)} ${f(y)}H${f(a + 1.4)}L${f(a + 1)} ${f(y + h)}Z`; } return d; }, hoch = (x, b, k) => { let d = ""; for (let y = 7.2; y < 15.4; y += 2.9) { const a = y + k; if (a + 1 < 16) d += `M${x} ${f(a + .35)}L${f(x + b)} ${f(a)}V${f(a + 1)}L${x} ${f(a + 1.35)}Z`; } return d; };
  const rand = k => schraeg(6, .75, 5.3, 21.2, k) + schraeg(15.55, .75, 5.3, 21.2, k) + hoch(4.5, .75, k * .97) + hoch(21.25, .75, k * .97);
  // Feder von (x, y) aus: l lang, b breit, w = Richtung (0 = nach außen, 90 = nach unten), biegt sich nach unten; erst die Fläche, dann die Schattenkante
  const feder = ([x, y, l, b, w], c, s) => { const a = w * Math.PI / 180, u = Math.cos(a), v = Math.sin(a), p = (t, q) => `${f(x + u * t * l - v * (q * b + .07 * l * t * t))} ${f(y + v * t * l + u * (q * b + .07 * l * t * t))}`;
    return F(pfad(`M${p(0, -.34)}C${p(.4, -.52)} ${p(.84, -.56)} ${p(.97, -.22)}Q${p(1.02, .05)} ${p(.95, .26)}C${p(.82, .55)} ${p(.4, .54)} ${p(0, .34)}Z`), c) + F(pfad(`M${p(0, .12)}C${p(.4, .26)} ${p(.8, .22)} ${p(1, 0)}Q${p(1, .16)} ${p(.95, .26)}C${p(.82, .55)} ${p(.4, .54)} ${p(0, .34)}Z`), s); };
  // rechte Schwinge, Schulter bei (0, 0), Handgelenk bei (3.3, -4.3): Hand- und Armschwingen, zwei Lagen Decken, weißer Flügelbug
  const H = [[2.5, -1, 7.7, 1.5, -26], [2.1, -.85, 7.9, 1.6, -12], [1.6, -.65, 7.5, 1.7, 3], [1.1, -.4, 6.9, 1.75, 18], [.6, -.15, 6.2, 1.8, 33], [.1, .1, 5.5, 1.8, 47], [-.3, .4, 4.9, 1.8, 60]], A = [0, .2, .4, .6, .8].map((t, i) => [3 - 3 * t, -3.9 + 3.9 * t, 4.9 - .24 * i, 1.9, 68 + 5 * i]);
  const hand = H.slice().reverse().map(q => feder(q, "#cdd6e1", "#a3b1c3")).join("") + H.slice().reverse().map(([x, y, l, b, w]) => feder([x, y, l * .46, b * .94, w + 2], "#e6ebf1", "#c3cdda")).join("") + F(K("-.9,.9 -1,-.3 .3,-1.3 2,-1.75 3.6,-1.95 4.4,-1.6! 3.3,-.9 2.4,-.2 1.4,0 1.1,.7 .2,.7 -.1,1.3"), WEISS);
  const arm = A.slice().reverse().map(q => feder(q, "#d5dde6", "#adbaca")).join("") + A.slice().reverse().map(([x, y, l, b, w]) => feder([x, y, l * .52, b * .9, w], "#e9edf3", "#c6d0dc")).join("") + F(K("-.9,.6! .2,-1.9 1.9,-4.1 3.3,-5.3 4.2,-4.6 3.9,-3.3 3.1,-3 2.9,-2.1 2,-1.8 1.8,-.8 .9,-.4 .7,.8!"), WEISS);
  const fl = (x, s) => `<g transform="translate(${x} 7) scale(${s} 1)"><g class="fu-luftpost-arm"><g transform="translate(3.3 -4.3)"><g class="fu-luftpost-hand">${s > 0 ? `<g id="fu-luftpost-h">${hand}</g>` : `<use href="#fu-luftpost-h"/>`}</g></g>${s > 0 ? `<g id="fu-luftpost-a">${arm}</g>` : `<use href="#fu-luftpost-a"/>`}</g></g>`;
  return `<g transform="rotate(-7 13 11)">` + fl(18.9, 1) + fl(7.6, -1) + F("M4.9 6H21.6Q22 6 22 6.4V15.9Q22 16.3 21.6 16.3H4.9Q4.5 16.3 4.5 15.9V6.4Q4.5 6 4.9 6Z", "#faf6ee") + F("M4.5 14.6Q13 15.6 22 13.4V15.9Q22 16.3 21.6 16.3H4.9Q4.5 16.3 4.5 15.9Z", "#e6e0d8")
    + F(rand(0), "#cf3b45") + F(rand(1.5), "#4a76a8")
    // Absender, Anschrift, Aufkleber
    + L("M6.1 7.9H9.2M6.1 8.7H8.4", "#a7adba", .18) + L("M10.9 11.7Q11.3 11 11.7 11.7T12.6 11.6T13.6 11.7T14.9 11.6M10.9 12.9Q11.5 12.3 12 12.9T13.2 12.9T14.6 12.8T16.2 12.9M10.9 14.1Q11.4 13.6 11.9 14.1T13.4 14.1", "#5d6a86", .2) + F("M6.1 12.6H10V14.3H6.1Z", "#4a76a8") + F("M6.45 13.05H8.4V13.3H6.45ZM6.45 13.6H7.8V13.85H6.45Z", WEISS) + F("M8.6 13.7L9.7 13L9.3 14L9 13.7Z", WEISS)
    // Marke mit Zähnung, Stempel
    + F("M17 7.4" + "q.18 .16 .36 0".repeat(10) + "q-.16 .18 0 .36".repeat(11) + "q-.18 -.16 -.36 0".repeat(10) + "q.16 -.18 0 -.36".repeat(11) + "Z", WEISS) + F("M17.3 7.7H20.3V11.1H17.3Z", "#9dbf9a") + F("M17.3 10.2Q18.8 9.9 20.3 10.2V11.1H17.3Z", "#6f9a72") + F(K("17.7,10.4 18.6,10 19.5,9.9 19.8,9.2 20,9.3 20,9.9 19.7,10.4!"), "#efd9ae") + L("M19.85 9.3L19.75 8.8M20 9.35L20.1 8.9", "#efd9ae", .1) + F(kreis(18.6, 9.5, .78), "#b0703f") + L("M18.6 9.5Q18.8 9.3 18.9 9.6Q18.8 10 18.4 9.9Q18 9.6 18.3 9.1Q18.8 8.8 19.1 9.3", "#7d4a28", .14)
    + L("M12.6 8.2Q13.3 7.7 14 8.2T15.4 8.2T16.8 8.2T18 8.1M12.6 9Q13.3 8.5 14 9T15.4 9T16.8 9T18 8.9M12.6 9.8Q13.3 9.3 14 9.8T15.4 9.8T16.8 9.8T17.7 9.7", "#55505a", .16, `opacity=".6"`) + `</g>`;
})();

// ---- Zeitungsblatt ---- gewölbter Bogen: u längs, v quer; die Zeilen laufen mit der Wölbung. Jemand hat schon etwas ausgeschnitten
const BLATT = (() => {
  const W = u => -2.1 * Math.sin(u * 5.2 - .5) * (.55 + u * .6), X = u => 1 + 18 * u - .55 * Math.sin(u * 10.4), P = (u, v) => [X(u) + (v - .5) * (.9 - 1.6 * u), 8.6 + W(u) + (v - .5) * (10.4 - .9 * Math.sin(u * 5.2))], q = p => p.map(f).join(" ");
  const kante = (v, a, b, n = 6) => Array.from({ length: n + 1 }, (_, i) => q(P(a + (b - a) * i / n, v))), feld = (a, b, c, d, n = 3) => `M${kante(c, a, b, n).join("L")}L${kante(d, b, a, n).join("L")}Z`;
  const zeilen = (a, b, c, d, n) => Array.from({ length: n }, (_, i) => feld(a, i === n - 1 ? a + (b - a) * .6 : b, c + (d - c) * i / n, c + (d - c) * (i + .42) / n, 2)).join("");
  const loch = feld(.72, .87, .6, .84, 2), bogen = feld(0, 1, 0, 1, 16), grund = `<path fill="${WEISS}" fill-rule="evenodd" d="${bogen}${loch}"/>`, schatt = (a, b, c, o) => F(feld(a, b, 0, 1, 4), c, `opacity="${o}"`);
  const wolk = schatt(.0, .09, "#8a8796", .16) + schatt(.24, .5, "#8a8796", .13) + schatt(.34, .5, "#8a8796", .15) + schatt(.478, .5, "#6f6a78", .25) + schatt(.9, 1, "#8a8796", .2);
  const schnitt = L(feld(.708, .882, .58, .86, 2), "#8b857c", .11, `stroke-dasharray=".5 .32"`) + L(`M${kante(.84, .72, .72, 1).join("L")}L${kante(.6, .72, .87, 2).join("L")}`, "#b5aea4", .14); const sa = P(.665, .4), sb = P(.825, .4), vorn = F(feld(.55, .95, .07, .15, 8), "#26231f") + F(feld(.55, .95, .195, .21, 7), "#8b857c") + F(`M${q(sa)}A1.55 1.5 0 0 1 ${q(sb)}Z`, ROT) + F(feld(.55, .95, .45, .48, 7) + feld(.55, .8, .51, .54, 5), "#55504a")
    + F(zeilen(.55, .69, .6, .92, 6) + zeilen(.9, .95, .6, .92, 6) + zeilen(.05, .22, .56, .93, 7) + zeilen(.27, .44, .1, .5, 8), "#b5aea4") + F(feld(.05, .22, .1, .44, 3), "#a9c0c6") + F(feld(.05, .22, .32, .44, 3), "#8aa58c") + F(feld(.27, .44, .58, .9, 3), "#e6c27a") + F(feld(.05, .22, .47, .505, 3), "#55504a");
  // Rückseite: Kreuzworträtsel, das erste Wort steht schon da (MEENZ), und ein Kaffeerand
  const gitter = (a, b, c, d, n, m, w) => Array.from({ length: n * m }, (_, i) => w(i % n, Math.floor(i / n)) ? feld(a + (b - a) * (i % n + .08) / n, a + (b - a) * (i % n + .92) / n, c + (d - c) * (Math.floor(i / n) + .08) / m, c + (d - c) * (Math.floor(i / n) + .92) / m, 1) : "").join(""), kr = P(.2, .68);
  const wort = [[[.15, .85], [.2, .15], [.5, .6], [.8, .15], [.85, .85]], [[.8, .15], [.2, .15], [.2, .5], [.7, .5], [.2, .5], [.2, .85], [.8, .85]], [[.8, .15], [.2, .15], [.2, .5], [.7, .5], [.2, .5], [.2, .85], [.8, .85]], [[.2, .85], [.2, .15], [.8, .85], [.8, .15]], [[.2, .15], [.8, .15], [.2, .85], [.8, .85]]].map((b, i) => "M" + b.map(([x, y]) => q(P(.555 + .04875 * (i + .1 + x * .8), .09 + .088 * (.1 + y * .8)))).join("L")).join("");
  const hinten = F(feld(.55, .95, .08, .54, 5), "#55504a") + F(gitter(.555, .945, .09, .53, 8, 5, (x, y) => (x * 3 + y * 5) % 7 !== 1), WEISS) + L(wort, "#3f6ea6", .12) + F(zeilen(.55, .69, .62, .92, 5) + zeilen(.05, .22, .1, .5, 8) + zeilen(.27, .44, .1, .5, 8) + zeilen(.27, .44, .58, .92, 7), "#b5aea4") + F(feld(.05, .22, .58, .9, 3), "#d9c9cf") + `<path fill="#a9744a" opacity=".4" fill-rule="evenodd" d="${kreis(kr[0], kr[1], 2, 1.8)}${kreis(kr[0] + .05, kr[1] + .05, 1.72, 1.52)}"/>`;
  return `<g class="fu-zeitungsblatt-auf"><g class="fu-zeitungsblatt-wende"><g class="fu-zeitungsblatt-flatter"><g class="fu-zeitungsblatt-vorn">${grund + vorn + schnitt + wolk}</g><g class="fu-zeitungsblatt-hinten"><g transform="translate(0 17.2) scale(1 -1)">${grund.replace(WEISS, "#f3f0ea") + hinten + wolk}</g></g></g></g></g>`;
})();

export default [
  // Segelflugzeug gleitet lautlos vorbei, leicht in der Kurve
  { n: "segelflieger", ort: "himmel", platz: "himmel-zug", zeit: "fsh", wetter: "sb",
    bild: zug(-62, .32, "0 0 44 16", pendel(25, 9, wipp(SEGELFLIEGER, 5, -.6), 2, 6.5), { d: 46, v: -10 }) },
  // Paketdrohne: schwebt leicht vornübergeneigt, das Paket pendelt – und hängt falsch herum
  { n: "paketdrohne", ort: "himmel", platz: "himmel-zug", stufe: 2, wetter: "sb",
    bild: zug(-40, .18, "0 0 24.8 18", wipp(`<g transform="rotate(-5 12 6)">${DROHNE}</g>`, 1.8, -.5), { d: 34, v: -6, nachLinks: true }) },
  // Kraniche ziehen im Keil; der vorderste trompetet, hinten antwortet einer
  { n: "kraniche", ort: "himmel", platz: "himmel-zug", zeit: "fh",
    bild: zug(-64, .5, "0 0 70 26", KRANICHE, { d: 52, v: -12 }),
    css: schlag("kraniche", { h: 5.8, d: 1.3, oben: 62, unten: -26, blick: 14, knapp: .42, teile: ["arm", "hand", "fern", "flach"] })
      + `.fu-kraniche-flach{transform-origin:1px 0px}.fu-kraniche-ruf,.fu-kraniche-schnabel{transform-origin:7.1px -.6px;animation:fu-kraniche-ruf 7s ease-in-out infinite}.fu-kraniche-schnabel{animation-name:fu-kraniche-schnabel}@keyframes fu-kraniche-ruf{0%,20%,42%,100%{transform:rotate(0deg)}23%,28%,33%,38%{transform:rotate(-9deg)}26%,35%{transform:rotate(-4deg)}}@keyframes fu-kraniche-schnabel{0%,20%,42%,100%{transform:rotate(0deg)}23%,28%,33%,38%{transform:rotate(16deg)}26%,35%{transform:rotate(3deg)}}` },
  // Ein Bussard kreist ruhig, ohne Flügelschlag. Der Krähe passt das gar nicht
  { n: "bussard", ort: "himmel", platz: "himmel-r", wetter: "sb",
    bild: himmel(107, -60, .32, "0 0 48 30", `<g transform="translate(24 15) scale(1 .66)"><g class="fu-bussard-b"><g transform="scale(1.38)">${BUSSARD}</g></g><g class="fu-bussard-k">${KRAEHE}</g></g>`),
    css: KREIST + `.fu-bussard-b{animation:fu-bussard-kreis 18s linear infinite}.fu-bussard-k{animation:fu-bussard-kraehe 18s linear infinite}.fu-bussard-hass{animation:fu-bussard-hass .26s ease-in-out infinite alternate}@keyframes fu-bussard-hass{from{transform:scale(1,1)}to{transform:scale(1,.6)}}`,
    kalender: { zeit: 9.4, css: `.fu-bussard :is(.fu-bussard-b,.fu-bussard-k){animation-duration:34s}` } },
  // Ein Pelikan (ganz selten): Kopf zurückgelegt, ein paar schwere Schläge, dann gleitet er
  { n: "pelikan", ort: "himmel", platz: "himmel-zug", stufe: 3, zeit: "fs",
    bild: zug(-50, .28, "0 -3 40 23", wipp(PELIKAN, 1.3, -.6), { d: 40, v: -8 }),
    css: [["pelikan", v => v], ["pelikan-fern", v => f(Math.sin(Math.asin(v) + .42))]].map(([n, hoch]) => schwung(n, 7.2, 8, [[0, .5], [6, .95], [13, -.58], [20, .95], [27, -.58], [34, .95], [41, -.58], [49, .9], [58, .5], [80, .42], [100, .5]].map(([p, v]) => [p, hoch(v)]),
        [[0, .45, 12], [6, .85, 4], [13, -.72, 10], [20, .95, 4], [27, -.72, 10], [34, .95, 4], [41, -.72, 10], [49, .9, 4], [58, .5, 12], [80, .4, 14], [100, .45, 12]].map(([p, v, n]) => [p, hoch(v), n]), .1)).join("")     // leicht von oben gesehen steht der ferne Flügel immer etwas höher
      + `.fu-pelikan-fisch{transform-box:fill-box;transform-origin:50% 100%;animation:fu-pelikan-fisch 5s ease-in-out infinite}@keyframes fu-pelikan-fisch{0%,60%,76%,100%{transform:rotate(0deg)}64%,70%{transform:rotate(-16deg)}67%,73%{transform:rotate(14deg)}}`, kalender: { zeit: 2.75 } },
  // Ein Halsbandsittich mit Beute aus dem Weinberg
  { n: "papagei", ort: "himmel", platz: "himmel-zug", stufe: 2, zeit: "fs", wetter: "sb",
    bild: zug(-36, .17, "0 -1 30 17", wipp(SITTICH, .22, -.35), { d: 26, v: -5 }),
    css: schwung("papagei", 3.8, .2, [[0, .95], [100, -.68]], [[0, .9, 2], [100, -.8, 10]], .2) + `.fu-papagei-beere{animation:fu-papagei-beere 6s ease-in infinite}@keyframes fu-papagei-beere{0%,40%{transform:translate(0,0);opacity:0}41%{transform:translate(0,0);opacity:1}54%{opacity:1}60%,100%{transform:translate(-9px,26px);opacity:0}}`, kalender: { zeit: 4.84 } },
  // Eine Biene ganz nah tanzt den Schwänzeltanz: wackelnd geradeaus, im Bogen zurück, einmal oben, einmal unten herum
  { n: "biene", ort: "himmel", platz: "himmel-l", zeit: "fs", wetter: "sb",
    bild: schweb(-22, -30, .09, "0 0 16 12", `<g class="fu-biene-wackel">${BIENE}</g>`, "fu-biene-tanz"),
    css: `.fu-biene-fluegel{transform-origin:9.6px 4.4px;animation:fu-biene-fluegel .07s linear infinite alternate}@keyframes fu-biene-fluegel{from{transform:rotate(-13deg)}to{transform:rotate(15deg)}}
.fu-biene-tanz{animation:fu-biene-tanz 11s ease-in-out infinite}@keyframes fu-biene-tanz{0%{transform:translate(-2vw,0) scale(1,1);animation-timing-function:linear}20%{transform:translate(3vw,0) scale(1,1)}26%{transform:translate(4vw,-1.5vh) scale(1,1)}28%{transform:translate(3.6vw,-2.2vh) scale(-1,1)}42%{transform:translate(-2.6vw,-2.4vh) scale(-1,1)}44%{transform:translate(-3vw,-1.6vh) scale(1,1)}50%{transform:translate(-2vw,0) scale(1,1);animation-timing-function:linear}70%{transform:translate(3vw,0) scale(1,1)}76%{transform:translate(4vw,1.5vh) scale(1,1)}78%{transform:translate(3.6vw,2.2vh) scale(-1,1)}92%{transform:translate(-2.6vw,2.4vh) scale(-1,1)}94%{transform:translate(-3vw,1.6vh) scale(1,1)}100%{transform:translate(-2vw,0) scale(1,1)}}
.fu-biene-wackel{transform-origin:8px 7px;animation:fu-biene-wackel 5.5s linear infinite}@keyframes fu-biene-wackel{0%,40%,100%{transform:rotate(0deg)}${Array.from({ length: 15 }, (_, i) => `${f(2.5 + i * 2.5)}%{transform:rotate(${i % 2 ? 9 : -9}deg)}`).join("")}70%{transform:rotate(-4deg)}}` },
  // Libelle: steht in der Luft und schießt dann ein Stück weiter
  { n: "libelle", ort: "himmel", platz: "himmel-r", zeit: "s", wetter: "sb",
    bild: schweb(108, -46, .105, "0 -4 22 20", `<g transform="translate(11 6) rotate(-14) scale(.9) translate(-11 0)">${LIBELLE}</g>`, "fu-libelle-weg", { tb: -30 }),
    css: `.fu-libelle-weg{animation:fu-libelle-weg 10s cubic-bezier(.3,0,.2,1) infinite}@keyframes fu-libelle-weg{0%,15%{transform:translate(-8vw,0) scale(1,1)}19%,34%{transform:translate(-3.5vw,-3vh) scale(1,1)}38%,50%{transform:translate(0,1vh) scale(1,1)}52%{transform:translate(0,1vh) scale(-1,1)}57%,72%{transform:translate(-5vw,2.5vh) scale(-1,1)}76%,88%{transform:translate(-10vw,1vh) scale(-1,1)}90%{transform:translate(-10vw,1vh) scale(1,1)}94%,100%{transform:translate(-8vw,0) scale(1,1)}}
.fu-libelle-vorn,.fu-libelle-hinten{animation:fu-libelle-schlag .06s linear infinite alternate}.fu-libelle-hinten{animation-delay:-.06s}@keyframes fu-libelle-schlag{from{transform:scale(1,1)}to{transform:scale(1,.84)}}` },
  // Pusteblumen-Schirmchen treiben vorbei
  { n: "pusteblume", ort: "himmel", platz: "himmel-l", zeit: "fs", wetter: "sb",
    bild: schweb(-30, -40, .28, "0 0 40 30", schirmchen(23, 9, 1.35, -3, true) + schirmchen(6, 18, 1, 0) + schirmchen(13.5, 4, .8, -5.5) + schirmchen(35, 3, .85, -1.5) + schirmchen(35.5, 18, 1.05, -7), "fu-pusteblume-wind"),
    css: `.fu-pusteblume-flug{animation:fu-pusteblume-flug 16s linear var(--v) infinite}@keyframes fu-pusteblume-flug{0%{transform:translate(-9px,6px);opacity:0}8%{opacity:1}30%{transform:translate(-3px,-1px)}50%{transform:translate(0,1px)}75%{transform:translate(6px,-3px)}92%{opacity:1}100%{transform:translate(12px,-7px);opacity:0}}` },
  // Ahornsamen trudeln herab (im Herbst)
  { n: "ahornsamen", ort: "himmel", platz: "himmel-r", zeit: "h",
    bild: schweb(108, -70, .26, "0 0 36 40", kreisel(5.5, 8.5, 1.15, 0, 1.1, -14, SICHELN + `<g id="fu-ahornsamen-eins">${SAME}</g>`) + kreisel(29, 9.5, 1, .3, .95, 12, SICHELN + `<use href="#fu-ahornsamen-eins"/>`)
      + kreisel(18.5, 1.5, 1.05, -.4, 2.3, -6, `<g transform="rotate(24)"><use href="#fu-ahornsamen-eins"/></g><g transform="rotate(-24) scale(-1 1)"><use href="#fu-ahornsamen-eins"/></g>`), "fu-ahornsamen-wind"),
    css: `.fu-ahornsamen-fall{animation:fu-ahornsamen-fall 11s linear var(--v) infinite}@keyframes fu-ahornsamen-fall{0%{transform:translate(0,-6px);opacity:0}8%{opacity:1}25%{transform:translate(-2.5px,5px)}50%{transform:translate(1.5px,17px)}75%{transform:translate(-2px,28px)}92%{opacity:1}100%{transform:translate(1px,38px);opacity:0}}`,
    kalender: { css: `.fu-ahornsamen .fu-ahornsamen-fall{animation-name:fu-ahornsamen-kal}@keyframes fu-ahornsamen-kal{0%{transform:translate(0,-3px);opacity:0}6%{opacity:1}25%{transform:translate(-1.5px,0)}50%{transform:translate(1px,3px)}75%{transform:translate(-1.2px,6px)}94%{opacity:1}100%{transform:translate(.5px,9px);opacity:0}}` } },
  // Eine Feder schaukelt herab
  { n: "feder", ort: "himmel", platz: "himmel-m", wetter: "sb",
    bild: schweb(40, -64, .1, "0 0 20 15", FEDER, "fu-feder-fall"),
    css: `.fu-feder-fall{animation:fu-feder-fall 18s ease-in-out infinite}@keyframes fu-feder-fall{0%{transform:translate(0,-8vh) rotate(12deg);opacity:0}8%{opacity:1}14%{transform:translate(4vw,-5vh) rotate(-22deg)}28%{transform:translate(-4vw,-1vh) rotate(28deg)}42%{transform:translate(4vw,3vh) rotate(-20deg)}56%{transform:translate(-4vw,7vh) rotate(26deg)}70%{transform:translate(3vw,11vh) rotate(-18deg)}84%{transform:translate(-2vw,15vh) rotate(20deg);opacity:1}100%{transform:translate(1vw,19vh) rotate(4deg);opacity:0}}` },
  // Luftpost: ein Brief mit Flügeln
  { n: "luftpost", ort: "himmel", platz: "himmel-zug", stufe: 2,
    bild: zug(-49, .27, "-8 -6 42 24", wipp(LUFTPOST, .38, -.7), { d: 30, v: -9 }),
    css: `.fu-luftpost-arm,.fu-luftpost-hand{animation:fu-luftpost-arm .38s ease-in-out infinite alternate}.fu-luftpost-hand{animation-name:fu-luftpost-hand;animation-delay:-.19s}@keyframes fu-luftpost-arm{from{transform:rotate(-20deg)}to{transform:rotate(27deg)}}@keyframes fu-luftpost-hand{from{transform:rotate(15deg)}to{transform:rotate(-15deg)}}`, kalender: { zeit: 5.4 } },
  // Ein Zeitungsblatt flattert davon
  { n: "zeitungsblatt", ort: "himmel", platz: "himmel-zug", wetter: "br",
    bild: zug(-30, .14, "0 0 20 17", BLATT, { d: 22, v: -4 }),
    css: `.fu-zeitungsblatt-auf{animation:fu-zeitungsblatt-auf 2.9s ease-in-out infinite alternate}@keyframes fu-zeitungsblatt-auf{from{transform:translate(0,-3px)}to{transform:translate(0,4px)}}
.fu-zeitungsblatt-wende,.fu-zeitungsblatt-flatter{transform-origin:10px 8.6px}.fu-zeitungsblatt-wende{animation:fu-zeitungsblatt-wende 9s ease-in-out infinite}@keyframes fu-zeitungsblatt-wende{0%,100%{transform:rotate(-16deg) scale(1,1)}20%{transform:rotate(7deg) scale(1,.74)}38%{transform:rotate(-9deg) scale(1,.96);animation-timing-function:ease-in}48%{transform:rotate(6deg) scale(1,0);animation-timing-function:ease-out}58%{transform:rotate(20deg) scale(1,-.92)}74%{transform:rotate(4deg) scale(1,-.78);animation-timing-function:ease-in}84%{transform:rotate(-14deg) scale(1,0);animation-timing-function:ease-out}}
.fu-zeitungsblatt-flatter{animation:fu-zeitungsblatt-flatter .9s ease-in-out infinite alternate}@keyframes fu-zeitungsblatt-flatter{from{transform:skewX(-5deg)}to{transform:skewX(6deg) scale(.97,1)}}
.fu-zeitungsblatt-vorn{animation:fu-zeitungsblatt-vorn 9s linear infinite}.fu-zeitungsblatt-hinten{animation:fu-zeitungsblatt-hinten 9s linear infinite}@keyframes fu-zeitungsblatt-vorn{0%,47.9%,84.1%,100%{opacity:1}48.1%,83.9%{opacity:0}}@keyframes fu-zeitungsblatt-hinten{0%,47.9%,84.1%,100%{opacity:0}48.1%,83.9%{opacity:1}}` },
];
