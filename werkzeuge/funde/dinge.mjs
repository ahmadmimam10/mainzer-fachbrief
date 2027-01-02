// Requisiten der Fundstücke: Möbel, Gefäße, Schirme, Marktstand, Pflanzen, Zeichen.
// Maße wie bei figur(): Erwachsene sind 5,4 hoch, die Sitzfläche liegt bei y = -1.75, der Boden bei y = 0. Neben Figuren also im selben am(x, 0, 1.3, …).
// Alle Bausteine nehmen { s, x, y, … }: x, y = Standpunkt unten in der Mitte (Ausnahmen stehen dabei), s = Lichtseite (1 = Licht von rechts, Schatten
// links – wie bei einer Figur, die nach rechts schaut; -1 = gespiegelt). Farben sind Grundtöne, Schatten und Licht rechnet der Baustein selbst.
import { f, am, dreh, pfad, misch, imSchatten, zufall, TINTE, BUNT } from "./hilfen.mjs";

// ---- Werkzeug ---- Pfade mit großen Buchstaben (M L H V Q C A Z), Blick und Licht nach rechts
const K = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`;
const R = (x, y, w, h) => `M${f(x)} ${f(y)}H${f(x + w)}V${f(y + h)}H${f(x)}Z`;
// Rechteck mit runden Ecken
const RR = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}Q${f(x + w)} ${f(y)} ${f(x + w)} ${f(y + r)}V${f(y + h - r)}Q${f(x + w)} ${f(y + h)} ${f(x + w - r)} ${f(y + h)}H${f(x + r)}Q${f(x)} ${f(y + h)} ${f(x)} ${f(y + h - r)}V${f(y + r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Z`;
const reihe = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
// Stift an einer Stelle: F Fläche, L Linie (w = Stärke), B Laub in einer Jahreszeitfarbe (im Winter unsichtbar), boden = Schatten am Boden
const stift = (s = 1, x = 0, y = 0) => { const o = q => q ? ` opacity="${q}"` : "", p = d => pfad(d, s, x, y); return {
  F: (d, farbe, q) => `<path fill="${farbe}"${o(q)} d="${p(d)}"/>`,
  L: (d, farbe, w = .1, q) => `<path fill="none" stroke="${farbe}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o(q)} d="${p(d)}"/>`,
  B: (d, v, q) => `<path style="fill:var(--${v},transparent)"${o(q)} d="${p(d)}"/>`,
  boden: (rx, mx = 0) => `<ellipse cx="${f(x + s * mx)}" cy="${f(y)}" rx="${f(rx)}" ry=".17" fill="#112" opacity=".14"/>` }; };
// Ton: g Grund, s Schatten, d tiefer Schatten, l Licht
const hell = c => /^#[ef].[ef].[d-f]/i.test(c);                // Weiß und Creme bekommen nur einen zarten, warmgrauen Schatten
const dunkler = (c, o) => hell(c) ? misch(c, "#8b8a92", o * 1.1) : imSchatten(c, o);
const ton = c => ({ g: c, s: dunkler(c, .17), d: dunkler(c, .32), l: misch(c, "#fff3e2", .28) });
const PAPIER = "#fdfcf9", ROT = "#c8102e", GLAS = "#e4eef1";
// Halbe Sonne mit den Domtürmen, das Zeichen des Boniblatts; r = Halbmesser, (x, y) = Mitte der Grundlinie
const SONNE = (x, y, r) => `M${f(x - r)} ${f(y)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z`;
const DOM = (x, y, r) => `M${f(x - r * .62)} ${f(y)}V${f(y - r * .42)}L${f(x - r * .46)} ${f(y - r * .74)}L${f(x - r * .3)} ${f(y - r * .42)}V${f(y - r * .3)}H${f(x - r * .14)}V${f(y - r * .66)}L${f(x + r * .06)} ${f(y - r * 1.06)}L${f(x + r * .26)} ${f(y - r * .66)}V${f(y - r * .3)}H${f(x + r * .6)}V${f(y)}Z`;

// ---- Sitzen und Essen ----
// Parkbank. ansicht: "vorn" (Länge = breite, davor oder darauf sitzen mehrere) | "seite" (Profil für eine Person, die nach s schaut; Lehne hinten).
// Erst die Bank, dann die sitzende Figur zeichnen.
export const bank = ({ s = 1, x = 0, y = 0, breite = 6, farbe = "#b07c4c", eisen = "#565b58", ansicht = "vorn", lehne = true } = {}) => { const { F, L, boden } = stift(s, x, y), H = ton(farbe), E = ton(eisen), b = breite / 2;
  if (ansicht === "seite") return boden(1.6)
    + L("M-.62-1.6C-.5-1-.9-.7-1.08-.06M.78-1.6C.66-1 .86-.6 1.06-.06", eisen, .2) + L("M-1.3-.05H-.9M.9-.05H1.28", E.s, .16) + L("M-.72-.86Q.1-1.3 .78-.9", E.s, .11)
    + (lehne ? L("M-.66-1.62L-1.16-3.56", eisen, .17) + F(reihe(3, i => { const q = -2.24 - i * .5, k = -.84 - i * .13; return `M${f(k + .06)} ${q}L${f(k + .22)} ${f(q - .04)}L${f(k + .13)} ${f(q - .4)}L${f(k - .03)} ${f(q - .36)}Z`; }), H.g) + F(reihe(3, i => { const q = -2.24 - i * .5, k = -.84 - i * .13; return `M${f(k + .06)} ${q}L${f(k + .11)} ${f(q - .01)}L${f(k + .02)} ${f(q - .37)}L${f(k - .03)} ${f(q - .36)}Z`; }), H.s) : "")
    + (lehne ? L("M-.9-2.6C-.2-2.72 .5-2.72 .86-2.58C1.08-2.46 .98-2.24 .86-2.3M.84-2.56C.98-2.2 .78-1.9 .76-1.62", eisen, .14) : "")
    + F(reihe(4, i => R(-.74 + i * .45, -1.76, .39, .2)), H.g) + F(reihe(4, i => R(-.74 + i * .45, -1.62, .39, .07)), H.d);
  const fuss = [-1, 1].map(i => i * (b - .5)), latten = [-3.56, -3.08, -2.6];
  return boden(b + .2)
    + (lehne ? F(fuss.map(q => RR(q - .1, -3.68, .2, 2.1, .09)).join(""), eisen) + F(latten.map(q => RR(-b, q, breite, .36, .07)).join(""), H.g) + F(latten.map(q => R(-b + .04, q + .28, breite - .08, .08)).join("") + latten.map(q => R(-b, q + .05, .3, .28)).join(""), H.s)
      + F(latten.map(q => R(-b + .5, q + .04, breite - .54, .05)).join(""), H.l) + F(fuss.map(q => K(q, -3.38, .04) + K(q, -2.9, .04) + K(q, -2.42, .04)).join(""), E.d) : "")
    // Füße mit geschwungener Strebe
    + L(fuss.map(q => `M${f(q)}-1.5V-.1M${f(q - .26)}-.05H${f(q + .26)}`).join(""), eisen, .2) + L(fuss.map((q, i) => `M${f(q)}-.5Q${f(q + (i ? -.1 : .1))}-1.2 ${f(q + (i ? -.75 : .75))}-1.46`).join(""), E.s, .1)
    // Sitzlatten, leicht von oben gesehen
    + F(`M${f(-b + .1)}-2H${f(b - .1)}L${f(b + .08)}-1.6H${f(-b - .08)}Z`, H.g) + F(`M${f(-b + .03)}-1.87H${f(b - .03)}V-1.83H${f(-b + .01)}ZM${f(-b - .02)}-1.74H${f(b + .02)}V-1.7H${f(-b - .04)}Z`, H.d) + F(`M${f(-b + .1)}-2H${f(b - .1)}L${f(b - .08)}-1.96H${f(-b + .08)}Z`, H.l)
    + F(R(-b - .08, -1.6, breite + .16, .17), H.s) + F(R(-b - .08, -1.46, breite + .16, .05), H.d)
    + (lehne ? L(fuss.map((q, i) => `M${f(q)}-2.66Q${f(q + (i ? .16 : -.16))}-2.72 ${f(q + (i ? .2 : -.2))}-2.5V-1.66`).join(""), eisen, .16) : ""); };

// Tisch, Platte bei y = -hoehe (dort stehen Gläser und Teller). art: "holz" (vier Beine) | "bistro" (ein Fuß) | "garnitur" (Bierzelttisch mit Klappbeinen).
// decke: Farbe = Tischtuch, karo: true = gewürfelt
export const tisch = ({ s = 1, x = 0, y = 0, breite = 4, hoehe = 2.4, art = "holz", farbe = art === "garnitur" ? "#d9a45a" : "#a9784c", eisen = "#565b58", decke, karo } = {}) => { const { F, L, boden } = stift(s, x, y), H = ton(farbe), b = breite / 2, h = -hoehe;
  const beine = { holz: () => F(`M${f(-b + .5)} ${f(h + .2)}H${f(-b + .74)}L${f(-b + .66)}-.3H${f(-b + .5)}ZM${f(b - .5)} ${f(h + .2)}H${f(b - .74)}L${f(b - .66)}-.3H${f(b - .5)}Z`, H.d) + F(`M${f(-b + .16)} ${f(h + .2)}H${f(-b + .46)}L${f(-b + .36)} 0H${f(-b + .16)}ZM${f(b - .46)} ${f(h + .2)}H${f(b - .16)}V0H${f(b - .36)}Z`, H.g) + F(R(-b + .16, h + .14, breite - .32, .34), H.s),
    bistro: () => L(`M0 ${f(h + .1)}V-.3`, eisen, .18) + L("M0-.5Q-.2-.14-.8-.07M0-.5Q.2-.14 .8-.07M0-.5Q.02-.2 .1-.02", eisen, .15) + F(K(0, h * .55, .15, .1), eisen),
    garnitur: () => L(`M${f(-b + .5)} ${f(h + .2)}L${f(-b + .75)}-.08H${f(-b + .35)}M${f(b - .5)} ${f(h + .2)}L${f(b - .75)}-.08H${f(b - .35)}M${f(-b + 1.5)} ${f(h + .2)}L${f(-b + .66)}-1.1M${f(b - 1.5)} ${f(h + .2)}L${f(b - .66)}-1.1`, "#5d7a66", .12) }[art]();
  const rund = art === "bistro", platte = rund ? F(K(0, h + .06, b, .2), H.s) + F(K(0, h, b, .2), H.g) + F(`M${f(-b * .2)} ${f(h - .13)}Q${f(b * .6)} ${f(h - .16)} ${f(b * .84)} ${f(h)}Q${f(b * .4)} ${f(h - .06)} ${f(-b * .2)} ${f(h - .13)}Z`, H.l)
    : F(`M${f(-b + .2)} ${f(h - .14)}H${f(b - .2)}L${f(b)} ${f(h + .1)}H${f(-b)}Z`, H.g) + F(`M${f(-b + .2)} ${f(h - .14)}H${f(b - .2)}L${f(b - .16)} ${f(h - .09)}H${f(-b + .16)}Z`, H.l) + F(R(-b, h + .1, breite, .13), H.s);
  if (!decke) return boden(b * .95) + beine + platte;
  // Tischtuch: fällt in Falten, der Saum schwingt
  const D = ton(decke), n = Math.max(3, Math.round(breite / 1.1)), w = (breite + .12) / n, tief = h + 1.15, saum = reihe(n, i => { const q = b + .06 - i * w; return `Q${f(q - w * .25)} ${f(tief + .16)} ${f(q - w * .5)} ${f(tief)}Q${f(q - w * .75)} ${f(tief - .14)} ${f(q - w)} ${f(tief)}`; });
  return boden(b * .95) + beine + F(`M${f(-b + .2)} ${f(h - .15)}H${f(b - .2)}L${f(b + .04)} ${f(h + .1)}L${f(b + .06)} ${f(tief)}${saum}L${f(-b - .04)} ${f(h + .1)}Z`, D.g)
    + (karo ? F(reihe(Math.round(breite / .5), i => R(-b + .1 + i * .5, h + .1, .25, 1.02)), karo === true ? "#d8485a" : karo, .5) + F(R(-b, h + .22, breite, .22) + R(-b - .02, h + .66, breite + .04, .22) + `M${f(-b + .1)} ${f(h - .02)}H${f(b - .1)}L${f(b)} ${f(h + .08)}H${f(-b)}Z`, karo === true ? "#d8485a" : karo, .5) : "")
    + F(reihe(n, i => { const q = -b - .04 + i * w; return `M${f(q)} ${f(h + .1)}H${f(q + w * .2)}L${f(q + w * .5)} ${f(tief)}Q${f(q + w * .3)} ${f(tief + .04)} ${f(q)} ${f(tief)}Z`; }), D.s, karo ? .45 : .8) + F(R(-b - .03, h + .09, breite + .06, .05), D.s); };

// Hocker mit runder Sitzfläche (Oberkante bei y = -hoehe)
export const hocker = ({ s = 1, x = 0, y = 0, breite = 1.4, hoehe = 1.75, farbe = "#a9784c", sitz = farbe } = {}) => { const { F, L, boden } = stift(s, x, y), H = ton(farbe), S = ton(sitz), b = breite / 2, h = -hoehe;
  return boden(b + .25) + F(`M-.08 ${f(h + .2)}H.1L.13-.12H-.02Z`, H.d) + L(`M${f(-b * .8)} ${f(h * .4)}H${f(b * .8)}`, H.s, .1)
    + F(`M${f(-b * .78)} ${f(h + .2)}H${f(-b * .5)}L${f(-b * .84)} 0H${f(-b * 1.04)}Z`, H.s) + F(`M${f(b * .5)} ${f(h + .2)}H${f(b * .78)}L${f(b * 1.04)} 0H${f(b * .84)}Z`, H.g)
    + F(`M${f(-b)} ${f(h + .12)}V${f(h + .24)}A${f(b)} .17 0 0 0 ${f(b)} ${f(h + .24)}V${f(h + .12)}Z`, S.s) + F(K(0, h + .12, b, .17), S.g) + F(`M${f(-b * .1)} ${f(h + .01)}Q${f(b * .7)} ${f(h)} ${f(b * .8)} ${f(h + .12)}Q${f(b * .4)} ${f(h + .05)} ${f(-b * .1)} ${f(h + .01)}Z`, S.l); };

// Kaffee zum Mitnehmen, .75 hoch. In der Hand: y = Hand + .3. farbe = Banderole, dampf: true = steigt auf
export const becher = ({ s = 1, x = 0, y = 0, farbe = ROT, deckel = "#4a4540", dampf } = {}) => { const { F } = stift(s, x, y);
  return (dampf ? [-.07, .09].map((q, i) => `<path class="fu-auf" style="--d:2.6s;--v:${-i * 1.3}s;--x:${i ? -.14 : .16}px;--h:-1px;--o:.75" fill="#fff" d="${pfad(`M${q}-.84Q${f(q - .16)}-1.02 ${q}-1.16Q${f(q + .12)}-1.3 ${f(q + .03)}-1.46Q${f(q + .24)}-1.28 ${f(q + .1)}-1.12Q${f(q - .03)}-1 ${q}-.84Z`, s, x, y)}"/>`).join("") : "")
    + F("M-.24-.64H.24L.17 0H-.17Z", PAPIER) + F("M-.22-.48H.22L.19-.16H-.19Z", farbe) + F("M-.24-.64H-.08L-.06 0H-.17Z", "#9a8f94", .32) + F("M-.27-.7H.27V-.62H-.27ZM-.21-.79H.2L.23-.7H-.23Z", deckel) + F("M.04-.77H.18L.2-.72H.05Z", misch(deckel, "#fff", .3)); };

// Gefülltes Glas, 1,05 bis 1,2 hoch (etwas größer als in Wirklichkeit, damit es erkennbar bleibt). Zum Anstoßen: am Stiel bei y = Hand + .35.
// art: "wein" (Stielglas) | "schoppen" (das gerade Mainzer Schoppenglas) | "sekt". wein: "weiss" | "rot" | "rose" oder eine Farbe, voll = 0…1
export const glas = ({ s = 1, x = 0, y = 0, art = "wein", wein = "weiss", voll = .55 } = {}) => { const { F } = stift(s, x, y), w = { weiss: "#eed77e", rot: "#8e2f4a", rose: "#eda695" }[wein] || wein, W = ton(w);
  if (art === "schoppen") { const o = f(-.06 - .84 * voll); return F("M-.25-1H.25L.22 0H-.22Z", GLAS, .8) + F(`M-.24 ${o}H.24L.21-.06H-.21Z`, w) + F(`M-.24 ${o}H-.1L-.09-.06H-.21Z`, W.s) + F(`M-.24 ${o}H.24V${f(o + .05)}H-.24Z`, W.l) + F("M.11-.94H.17L.14-.12H.1Z", "#fff", .8) + F("M-.22-.06H.22V0H-.22Z", "#b9ccd3"); }
  const sekt = art === "sekt", b = sekt ? .15 : .29, o = sekt ? -1.24 : -1.16, u = sekt ? -.5 : -.48, h = f(u + (o - u) * voll);
  const kelch = sekt ? `M-.13 ${o}C-.17-.9-.15-.6 0-.5C.15-.6 .17-.9 .13 ${o}Z` : `M-.21 ${o}C-.33-.84-.27-.52 0-.48C.27-.52 .33-.84 .21 ${o}Z`, inhalt = sekt ? `M-.15 ${h}C-.16-.72-.12-.58 0-.53C.12-.58 .16-.72 .15 ${h}Z` : `M-.27 ${h}C-.27-.64-.18-.52 0-.51C.18-.52 .27-.64 .27 ${h}Z`;
  return F("M-.022-.52H.022L.03-.06Q.2-.05 .22 0H-.22Q-.2-.05-.03-.06Z", "#a9bfc8") + F(kelch, GLAS, .85) + F(inhalt, w) + F(`M${-b + .02} ${h}H${f(-b * .35)}Q${f(-b * .3)} ${f(h + .2)} 0 ${sekt ? -.53 : -.51}C${f(-b * .6)}-.54 ${f(-b * .9)}-.66 ${-b + .02} ${h}Z`, W.s)
    + F(K(0, h, sekt ? .145 : .265, .035), W.l) + F(`M${f(b * .5)} ${f(o + .06)}Q${f(b * .95)} ${f((o + u) / 2)} ${f(b * .5)} ${f(u - .1)}Q${f(b * .68)} ${f((o + u) / 2)} ${f(b * .5)} ${f(o + .06)}Z`, "#fff", .85); };

// Schlanke Rheinweinflasche, 1,75 hoch. etikett = Farbe des Papiers, kapsel = Hals, korken: true = geöffnet, Korken steckt lose
export const flasche = ({ s = 1, x = 0, y = 0, farbe = "#4f7d5c", etikett = "#f6efdf", kapsel = "#b8994f", korken } = {}) => { const { F } = stift(s, x, y), G = ton(farbe);
  const form = "M-.23-.05V-.78C-.23-1.06-.1-1.18-.085-1.42V-1.68H.085V-1.42C.1-1.18 .23-1.06 .23-.78V-.05Q.23 0 .18 0H-.18Q-.23 0-.23-.05Z";
  return (korken ? F("M-.06-1.84H.06V-1.66H-.06Z", "#c99f6c") : "") + F(form, G.g) + F("M-.23-.05V-.78C-.23-1.06-.1-1.18-.085-1.42V-1.68H-.03V-1.4C-.04-1.1-.13-1-.13-.74V0H-.18Q-.23 0-.23-.05Z", G.s) + F("M.11-.98C.16-.9 .17-.84 .17-.76V-.72H.13V-.78Q.13-.9 .07-1.06Z", "#fff", .5)
    + (korken ? "" : F("M-.095-1.72H.095V-1.34H-.09Z", kapsel) + F("M-.095-1.72H-.02V-1.34H-.09Z", imSchatten(kapsel, .2)))
    + F("M-.23-.68H.23V-.2H-.23Z", etikett) + F("M-.23-.68H-.13V-.2H-.23Z", imSchatten(etikett, .14)) + F(SONNE(.03, -.44, .11), ROT) + F("M-.1-.38H.16V-.35H-.1ZM-.06-.3H.12V-.275H-.06Z", "#6b635a"); };

// ---- Tragen ----
const APFEL = (x, y, r, c) => [[K(x, y, r), c], [`M${f(x - r)} ${f(y)}A${f(r)} ${f(r)} 0 0 0 ${f(x + r * .5)} ${f(y + r * .86)}Q${f(x - r * .5)} ${f(y + r * .6)} ${f(x - r * .55)} ${f(y - r * .82)}Q${f(x - r)} ${f(y - r * .5)} ${f(x - r)} ${f(y)}Z`, imSchatten(c, .17)]];
// Früchte gleicher Farbe kommen in einen Pfad: erst die hinteren, dann die vorderen
const haufen = (F, liste) => { const aus = new Map(); for (const [x, y, r, c] of liste) for (const [d, q] of APFEL(x, y, r, c)) aus.set(q, (aus.get(q) || "") + d); return [...aus].map(([c, d]) => F(d, c)).join(""); };
// Weidenkorb mit Henkel, 2 breit. inhalt: "obst" | "trauben" | "brot" | "picknick" | "blumen" | "" (leer). Trageschlaufe oben bei y = -2.1.
export const korb = ({ s = 1, x = 0, y = 0, inhalt = "obst", farbe = "#c39a63", henkel = true } = {}) => { const { F, L, boden } = stift(s, x, y), H = ton(farbe);
  const drin = { "": () => F("M-.92-1Q0-.74 .92-1Q0-1.24-.92-1Z", H.d),
    obst: () => haufen(F, [[-.3, -1.24, .27, "#dba13f"], [.3, -1.22, .28, "#9dbb5c"], [-.62, -1.04, .27, "#cf4a45"], [.66, -1.03, .26, "#cf4a45"], [.02, -1.02, .29, "#d9603f"]]) + L("M.3-1.48Q.32-1.6 .4-1.64M.02-1.28Q0-1.38-.06-1.42", "#6b4f36", .05) + F("M.36-1.58Q.5-1.76 .7-1.66Q.56-1.52 .36-1.58Z", "#6f9a52"),
    trauben: () => F("M-.9-1Q-.7-1.5-.1-1.4Q.5-1.62 .92-1Z", "#7d9a52") + F([[-.5, -1.2], [-.24, -1.28], [.06, -1.26], [.34, -1.3], [.6, -1.18]].map(p => K(...p, .16)).join("") + [[-.66, -1.02], [-.38, -1.04], [-.1, -1.06], [.2, -1.06], [.48, -1.05], [.72, -1]].map(p => K(...p, .17)).join(""), "#84648f") + F([[-.5, -1.2], [.06, -1.26], [.6, -1.18], [-.38, -1.04], [.2, -1.06], [.72, -1]].map(p => K(...p, .15)).join(""), "#6c4d79") + F([[-.44, -1.26], [-.18, -1.34], [.12, -1.32], [.4, -1.36], [-.32, -1.1], [-.04, -1.12], [.26, -1.12], [.54, -1.11]].map(p => K(...p, .045)).join(""), "#c9b4d0"),
    brot: () => F("M-.5-.9L-.86-1.9Q-.8-2.08-.62-2L-.16-.9ZM.1-.9L.2-2.06Q.34-2.22 .48-2.06L.46-.9Z", "#d6a059") + F("M-.5-.9L-.86-1.9Q-.84-1.98-.78-2L-.36-.9ZM.1-.9L.2-2.06Q.23-2.1 .28-2.13L.24-.9Z", "#b57f3f") + F("M-.74-1.74L-.5-1.8L-.52-1.72ZM-.6-1.4L-.36-1.48L-.38-1.4ZM.24-1.84L.46-1.9L.45-1.82ZM.23-1.46L.46-1.54L.45-1.46Z", "#f0d9a8") + F("M.34-.9Q.4-1.5 .76-1.44Q1-1.36 .92-.9Z", "#b97d42"),
    picknick: () => flasche({ s, x: x + s * .36, y: y - .6 }) + F("M-.34-.9L-.6-1.8Q-.5-2-.32-1.9L0-.9Z", "#d6a059") + F("M-.34-.9L-.6-1.8Q-.58-1.9-.52-1.92L-.2-.9Z", "#b57f3f"),
    blumen: () => L("M-.5-1.15Q-.7-1.4-.66-1.7M0-1.15Q0-1.6-.1-2M.44-1.15Q.6-1.4 .6-1.74", "#6f9a52", .07) + F("M-.9-1Q-.86-1.5-.5-1.3Q-.3-1.7 0-1.34Q.4-1.7 .56-1.26Q.9-1.4 .9-1Z", "#86a962") + [[-.66, -1.72, "#d8485a"], [-.1, -2.02, "#edc04c"], [.6, -1.76, "#b795c9"], [-.34, -1.44, "#f3e9dc"], [.3, -1.42, "#d8485a"]].map(([a, b, c]) => F(bluete(a, b, .24), c) + F(K(a, b, .08), c === "#edc04c" ? "#a8692f" : "#f2cf6a")).join("") }[inhalt]();
  const flechten = [0, 1, 2].map(i => { const q = -.8 + i * .26, w = .9 - i * .06, v = []; for (let j = 0, n = 6; j < n; j++) { const a = -w + j * 2 * w / n + (i % 2 ? w / n : 0), b = Math.min(w, a + 2 * w / n); v.push(`M${f(a)} ${f(q + .03)}Q${f((a + b) / 2)} ${f(q - .07)} ${f(b)} ${f(q + .03)}V${f(q + .13)}Q${f((a + b) / 2)} ${f(q + .04)} ${f(a)} ${f(q + .13)}Z`); } return v.join(""); }).join("");
  return boden(1.05) + (henkel ? L("M-.9-1C-.8-2.5 .8-2.5 .9-1", H.s, .15) : "") + drin
    + F("M-.96-1Q0-.76 .96-1L.76-.08Q0 .08-.76-.08Z", H.g) + F(flechten, H.l) + F("M-.96-1Q-.7-.9-.5-.88Q-.56-.4-.3 .02Q-.6 0-.76-.08Z", H.d, .42) + F("M-.78-.14Q0 .02 .78-.14L.76-.08Q0 .08-.76-.08Z", H.d)
    + (F("M-1.02-1.07Q0-.82 1.02-1.07L1-.93Q0-.68-1-.93Z", H.g) + F("M-1.02-1.07Q0-.82 1.02-1.07L1.01-1.02Q0-.77-1.01-1.02Z", H.l))
    // was über den Rand hängt
    + (inhalt === "trauben" ? F([[.36, -.92], [.62, -.96], [.46, -.7], [.7, -.72], [.58, -.48]].map(p => K(...p, .15)).join(""), "#84648f") + F([[.36, -.92], [.7, -.72], [.58, -.48]].map(p => K(...p, .14)).join(""), "#6c4d79") + F([[.41, -.97], [.67, -1.01], [.51, -.75], [.75, -.77], [.63, -.53]].map(p => K(...p, .045)).join(""), "#c9b4d0") + F(blatt(.46, -1.04, .62, -.25, .42), "#7d9a52") : "")
    + (inhalt === "picknick" ? F("M-.3-1Q.3-1.2 1-1.1Q1.08-.9 .98-.62Q.9-.4 .8-.46Q.66-.56 .56-.36Q.44-.2 .3-.34Q.18-.48 .02-.42Q-.16-.38-.22-.6Q-.28-.8-.3-1Z", PAPIER) + F("M-.12-1.05L.06-1.09Q.04-.7 .1-.42L-.06-.41Q-.14-.7-.12-1.05ZM.26-1.12L.44-1.13Q.44-.7 .5-.25L.34-.3Q.24-.7 .26-1.12ZM.64-1.13L.82-1.12Q.86-.8 .84-.47L.68-.5Q.66-.8 .64-1.13Z", "#d8485a", .6) + F("M-.28-.9Q.4-1.04 1.03-.94L1.03-.8Q.4-.9-.26-.75ZM-.22-.6Q.4-.72 .97-.6L.9-.45Q.4-.58-.12-.43Z", "#d8485a", .5) : ""); };

// Koffer. art: "rolle" (Hartschale mit ausgezogenem Griff bis y = -3.3) | "alt" (Lederkoffer mit Riemen und Aufklebern, Griff bei y = -1.75)
export const koffer = ({ s = 1, x = 0, y = 0, art = "rolle", farbe = art === "alt" ? "#a06a3e" : "#4d8f95" } = {}) => { const { F, L, boden } = stift(s, x, y), C = ton(farbe);
  if (art === "alt") return boden(1.3) + L("M-.3-1.52Q-.28-1.76 0-1.76Q.28-1.76 .3-1.52", C.d, .12) + F(RR(-1.15, -1.5, 2.3, 1.48, .13), C.g) + F("M-1.15-1.37Q-1.15-1.5-1.02-1.5H-.8V-.02H-1.02Q-1.15-.02-1.15-.15Z" + R(-1.15, -.96, 2.3, .06), C.s) + F("M-1.02-1.5H1.02Q1.1-1.5 1.13-1.42H-1.13Q-1.1-1.5-1.02-1.5Z", C.l)
    + F(R(-.66, -1.5, .17, 1.48) + R(.49, -1.5, .17, 1.48), imSchatten(farbe, .42)) + F(R(-.69, -1, .23, .16) + R(.46, -1, .23, .16), "#d9bd7a") + F(K(-.02, -.5, .25), PAPIER) + F(SONNE(-.02, -.44, .17), ROT) + F("M.76-.5L1.04-.58L1.08-.3L.8-.22Z", "#e5c35c") + F("M-1.08-1.34H-.76V-1.1H-1.08Z", "#7fb0c4") + F("M-1.08-1.26H-.76V-1.18H-1.08Z", PAPIER);
  return boden(.85) + L("M-.3-1.9V-3.2H.3V-1.9", "#9aa3a8", .08) + L("M-.3-3.24H.3", "#4a4540", .15) + F(K(-.52, -.12, .12) + K(.52, -.12, .12), TINTE) + F(RR(-.72, -2.05, 1.44, 1.9, .2), C.g) + F("M-.72-1.85Q-.72-2.05-.52-2.05H-.4V-.15H-.52Q-.72-.15-.72-.35Z" + R(-.16, -1.95, .06, 1.7) + R(.14, -1.95, .06, 1.7) + R(.44, -1.95, .06, 1.7), C.s) + F(R(-.1, -1.95, .05, 1.7) + R(.2, -1.95, .05, 1.7) + R(.5, -1.95, .05, 1.7), C.l)
    + F(RR(-.18, -2.14, .36, .1, .04), "#4a4540") + F("M.44-1.9L.62-1.98L.72-1.72L.54-1.64Z", "#edc04c"); };

// ---- Schirme ----
// Regenschirm in der Hand: x, y = Hand, Griff darunter, das Dach beginnt 2,5 darüber (bei aufrechter Haltung über dem Kopf).
// offen: false = zusammengerollt, Spitze unten (1,6 unter der Hand). neig = Neigung in Grad nach s. farbe2 = Farbe jeder zweiten Bahn.
export const regenschirm = ({ s = 1, x = 0, y = 0, farbe = ROT, farbe2, offen = true, neig = 0, breite = 5.4 } = {}) => { const { F, L } = stift(s), C = ton(farbe), D = farbe2 ? ton(farbe2) : C, b = breite / 2;
  if (!offen) return am(x, y, 1, F("M-.1-.02Q-.26 .5-.04 1.44H.04Q.26 .5 .1-.02Z", C.g) + F("M-.1-.02Q-.26 .5-.04 1.44H0Q-.1 .6 0-.02Z", C.s) + L("M0 1.4V1.62", TINTE, .06) + L("M0 0V-.5Q0-.74 .16-.74Q.32-.74 .32-.56", "#8a5f38", .12) + F(R(-.2, .5, .4, .1), C.d));
  // Rippen laufen vom First zum Rand; die Bahnen wölben sich, der Rand schwingt dazwischen nach oben
  const r = [-1, -.62, 0, .62, 1].map(q => q * b), rand = -2.5, first = -4.2, w = [[-b * .98, -3.5], [-b * .56, -3.95], [0, -3.8], [b * .56, -3.95], [b * .98, -3.5]];
  const bahn = i => `M0 ${first}Q${f(w[i][0])} ${w[i][1]} ${f(r[i])} ${rand}Q${f((r[i] + r[i + 1]) / 2)} ${f(rand - .42)} ${f(r[i + 1])} ${rand}Q${f(w[i + 1][0])} ${w[i + 1][1]} 0 ${first}Z`;
  const inneres = F(`M${f(-b)} ${rand}Q0 ${f(rand - 2.2)} ${f(b)} ${rand}Q0 ${f(rand + .36)} ${f(-b)} ${rand}Z`, imSchatten(farbe, .42)) + L(`M0 .3V${f(first - .2)}`, "#6b635a", .09) + L("M0 .1V.44Q0 .7-.17 .7Q-.34 .7-.34 .5", "#8a5f38", .15)
    + F(bahn(0), D.d) + F(bahn(1), C.s) + F(bahn(2), D.g) + F(bahn(3), farbe2 ? C.g : C.l) + F(`M0 ${first}Q${f(w[2][0])} ${w[2][1]} 0 ${rand}L.05 ${rand}Q.08 ${w[2][1]} 0 ${first}Z`, C.s, .6)
    + F(r.map(q => K(q, rand + .03, .06)).join(""), "#6b635a");
  return am(x, y, 1, neig ? `<g transform="rotate(${f(s * neig)})">${inneres}</g>` : inneres); };

// Sonnenschirm mit Volant, steht auf dem Boden; farbe und farbe2 wechseln von Bahn zu Bahn, der Rand liegt bei y = -(hoehe - 1.7)
export const sonnenschirm = ({ s = 1, x = 0, y = 0, farbe = "#d8485a", farbe2 = "#fbf6ec", breite = 7, hoehe = 7.6, fuss = true } = {}) => { const { F, L, boden } = stift(s, x, y), b = breite / 2, h = -hoehe, u = h + 1.7, kanten = [-1, -.78, -.3, .3, .78, 1].map(q => f(q * b)), tief = [0, .1, .16, .16, .1, 0];
  const C = ton(farbe), D = ton(farbe2), farben = [C.d, D.s, C.g, D.g, C.l], volant = [C.d, D.s, C.s, D.s, C.g];
  return (fuss ? boden(1) + F("M-.75-.2Q0-.36 .75-.2L.82 0H-.82Z", "#b3aba0") + F("M-.75-.2Q-.5-.26-.2-.27L-.24 0H-.82Z", "#958d84") : "") + F(R(-.09, u + .1, .18, -u - .3), "#b98a5a") + F(R(-.09, u + .1, .07, -u - .3), "#94693f")
    + F(`M${f(-b)} ${u}Q0 ${f(u - .5)} ${f(b)} ${u}L${f(b * .9)} ${f(u + .3)}H${f(-b * .9)}Z`, imSchatten(farbe, .4))
    + farben.map((c, i) => F(`M0 ${h}Q${f(kanten[i] * .55)} ${f(h + .62)} ${kanten[i]} ${f(u + tief[i])}L${kanten[i + 1]} ${f(u + tief[i + 1])}Q${f(kanten[i + 1] * .55)} ${f(h + .62)} 0 ${h}Z`, c)).join("")
    + volant.map((c, i) => { const a = kanten[i], e = kanten[i + 1], ya = u + tief[i], ye = u + tief[i + 1], n = i === 0 || i === 4 ? 1 : i === 2 ? 3 : 2, t = j => [a + (e - a) * j / n, ya + (ye - ya) * j / n]; let d = `M${a} ${f(ya)}L${e} ${f(ye)}V${f(ye + .32)}`; for (let j = n; j > 0; j--) { const [p, q] = t(j), [m, o] = t(j - 1); d += `Q${f((p + m) / 2)} ${f((q + o) / 2 + .6)} ${f(m)} ${f(o + .32)}`; } return F(d + "Z", c); }).join("")
    + F(K(0, h - .08, .13), "#b98a5a"); };

// ---- Markt ----
// Marktstand mit gestreifter Markise: Theke bei y = -2.35, Dach von -7.3 bis -5.6. Wer verkauft, kommt in dahinter (Zeichnung zwischen Rückwand und Theke,
// Maße wie überall: am Boden bei y = 0). waren: "obst" | "brot" | "blumen" | "kaese" | "wein" | "" (leer, die Auslage selbst zeichnen), tafel: true = Kreidetafel am Pfosten
export const marktstand = ({ s = 1, x = 0, y = 0, breite = 8, farbe = "#c9473f", farbe2 = "#fbf6ec", holz = "#b98a5a", waren = "obst", dahinter = "", tafel = true } = {}) => { const { F, L, boden } = stift(s, x, y), C = ton(farbe), D = ton(farbe2), H = ton(holz), b = breite / 2;
  const n = Math.round(breite / .9) | 1, o = (2 * b - .9) / n, u = (2 * b + .7) / n, X = i => f(-b + .45 + i * o), U = i => f(-b - .35 + i * u), teil = (i0, fn) => { let d = ""; for (let i = i0; i < n; i += 2) d += fn(i); return d; };
  const dach = i => `M${X(i)}-7.3H${X(i + 1)}L${U(i + 1)}-6H${U(i)}Z`, lappen = i => `M${U(i)}-6H${U(i + 1)}V-5.72Q${f((+U(i) + +U(i + 1)) / 2)}-5.34 ${U(i)}-5.72Z`;
  const kiste = (q, w) => F(`M${f(q + .06)}-2.95H${f(q + w - .06)}L${f(q + w)}-2.35H${f(q)}Z`, H.g) + F(`M${f(q + .03)}-2.68H${f(q + w - .03)}V-2.62H${f(q + .02)}ZM${f(q + .06)}-2.95H${f(q + .2)}L${f(q + .16)}-2.35H${f(q)}Z`, H.s), m = Math.max(2, Math.floor((breite - .6) / 1.8)), w = (breite - .6) / m, Q = i => -b + .3 + i * w;
  const auslage = { "": () => "",
    obst: () => reihe(m, i => { const c = ["#cf4a45", "#e0953c", "#8fb257", "#dcb748"][i % 4], q = Q(i) + .08, k = (w - .16) / 5; return haufen(F, [...[1, 2, 3].map(j => [q + k * (j + .5), -3.34, .21, c]), ...[0, 1, 2, 3, 4].map(j => [q + k * (j + .5), -3.06, .2, c])]) + kiste(Q(i) + .04, w - .08); }),
    brot: () => reihe(m, i => (i % 2 ? F([0, 1, 2].map(j => `M${f(Q(i) + .2 + j * .42)}-2.6L${f(Q(i) + .34 + j * .42)}-3.8Q${f(Q(i) + .48 + j * .42)}-3.96 ${f(Q(i) + .58 + j * .42)}-3.8L${f(Q(i) + .5 + j * .42)}-2.6Z`).join(""), "#d6a059") + F([0, 1, 2].map(j => `M${f(Q(i) + .2 + j * .42)}-2.6L${f(Q(i) + .34 + j * .42)}-3.8L${f(Q(i) + .42 + j * .42)}-3.88L${f(Q(i) + .32 + j * .42)}-2.6Z`).join(""), "#b57f3f")
      : F(`M${f(Q(i) + .12)}-2.8Q${f(Q(i) + .2)}-3.5 ${f(Q(i) + w * .5)}-3.5Q${f(Q(i) + w - .2)}-3.5 ${f(Q(i) + w - .12)}-2.8Z`, "#bd8446") + F(`M${f(Q(i) + .12)}-2.8Q${f(Q(i) + .2)}-3.5 ${f(Q(i) + w * .5)}-3.5Q${f(Q(i) + .5)}-3.3 ${f(Q(i) + .5)}-2.8Z`, "#9c6a34") + F([0, 1, 2].map(j => `M${f(Q(i) + .5 + j * .32)}-3.34L${f(Q(i) + .66 + j * .32)}-3.02L${f(Q(i) + .58 + j * .32)}-3Z`).join(""), "#efd9ae")) + kiste(Q(i) + .04, w - .08)),
    blumen: () => reihe(m * 2, i => { const q = -b + .3 + (i + .5) * w / 2, c = ["#d8485a", "#edc04c", "#b795c9", "#f3b0a5", "#f6efe4"][i % 5]; return F(`M${f(q - .4)}-3Q${f(q - .5)}-3.5 ${f(q)}-3.6Q${f(q + .5)}-3.5 ${f(q + .4)}-3Z`, "#7d9f5c") + F([[-.3, -3.5], [.02, -3.8], [.32, -3.52], [-.12, -3.36], [.16, -3.3]].map(([a, e]) => bluete(q + a, e, .2)).join(""), c) + F([[-.3, -3.5], [.02, -3.8], [.32, -3.52], [-.12, -3.36], [.16, -3.3]].map(([a, e]) => K(q + a, e, .06)).join(""), c === "#edc04c" ? "#a8692f" : "#f2cf6a") + F(`M${f(q - .32)}-3.1H${f(q + .32)}L${f(q + .24)}-2.35H${f(q - .24)}Z`, "#9fb0b6") + F(`M${f(q - .32)}-3.1H${f(q - .1)}L${f(q - .08)}-2.35H${f(q - .24)}Z`, "#7f9299"); }),
    kaese: () => reihe(m, i => { const q = Q(i) + w / 2, k = i % 2; return k ? F(`M${f(q - .7)}-2.35V-2.85L${f(q + .7)}-3.1V-2.35Z`, "#eccb6b") + F(`M${f(q - .7)}-2.85L${f(q + .7)}-3.1L${f(q + .1)}-3.2Z`, "#f5e0a0") + F(K(q - .3, -2.6, .09) + K(q + .1, -2.72, .07) + K(q + .36, -2.52, .11), "#c99f3f") : F(`M${f(q - .7)}-2.85V-2.5A.7 .17 0 0 0 ${f(q + .7)}-2.5V-2.85Z`, "#c9743f") + F(K(q, -2.85, .7, .17), "#eccb6b") + F(`M${f(q - .6)}-3.14V-2.9A.6 .14 0 0 0 ${f(q + .6)}-2.9V-3.14Z`, "#e0b650") + F(K(q, -3.14, .6, .14), "#f5e0a0"); }),
    wein: () => reihe(m * 2, i => i % 4 === 3 ? glas({ s, x: x + s * (-b + .3 + (i + .5) * w / 2), y: y - 2.38 }) : flasche({ s, x: x + s * (-b + .3 + (i + .5) * w / 2), y: y - 2.38, farbe: i % 3 === 1 ? "#8a5a3c" : "#4f7d5c" })) }[waren]();
  return boden(b + .3) + F(R(-b + .5, -6.2, .14, 6.2) + R(b - .64, -6.2, .14, 6.2), H.d) + F(R(-b + .55, -6.2, breite - 1.1, .12), H.d) + dahinter
    // Theke mit Tuch
    + auslage + F(R(-b - .05, -2.38, breite + .1, .2), H.g) + F(R(-b - .05, -2.24, breite + .1, .07), H.d) + F(`M${f(-b + .1)}-2.18H${f(b - .1)}V0H${f(-b + .1)}Z`, D.g) + F(teil(0, i => { const a = -b + .1 + i * (breite - .2) / n, e = a + (breite - .2) / n; return `M${f(a)}-2.18H${f(e)}V0H${f(a)}Z`; }), C.g) + F(R(-b + .1, -2.18, breite - .2, .22), "#5a3c4a", .18) + F(R(-b + .1, -2.18, .8, 2.13) + R(-b + .1, -.3, breite - .2, .3), "#5a3c4a", .1)
    // Pfosten, Markise mit Volant
    + F(R(-b - .06, -6, .17, 6) + R(b - .11, -6, .17, 6), H.g) + F(R(-b - .06, -6, .07, 6) + R(b - .11, -6, .07, 6), H.s)
    + F(teil(1, dach), D.g) + F(teil(0, dach), C.g) + F(`M${X(0)}-7.3H${f(+X(0) + .9)}L${f(+U(0) + .9)}-6H${U(0)}Z`, "#5a3c4a", .1) + F(R(+X(0), -7.34, +X(n) - +X(0), .1), H.g) + F(teil(1, lappen), D.s) + F(teil(0, lappen), C.s)
    + (tafel ? F(R(b + .02, -3.9, .95, 1.25), H.d) + F(R(b + .1, -3.82, .79, 1.09), "#4b5551") + L(`M${f(b + .22)}-3.6H${f(b + .76)}M${f(b + .22)}-3.36H${f(b + .6)}M${f(b + .22)}-3.12H${f(b + .68)}`, "#e9ece6", .06) + F(K(b + .7, -2.9, .07), "#edc04c") : ""); };

// ---- Blumen und Bäume ----
const bluete = (x, y, r) => reihe(5, i => { const a = i * 1.2566 - 1.57; return K(x + Math.cos(a) * r * .56, y + Math.sin(a) * r * .56, r * .46); });
const blatt = (x, y, l, w, b = .3) => { const c = Math.cos(w), t = Math.sin(w), p = (u, v) => `${f(x + c * u * l - t * v * l)} ${f(y + t * u * l + c * v * l)}`; return `M${p(0, 0)}Q${p(.45, -b)} ${p(1, 0)}Q${p(.45, b)} ${p(0, 0)}Z`; };
// Blumentopf aus Ton, .95 hoch. pflanze: "geranie" | "tulpen" | "lavendel" | "kraeuter" | "sonnenblume" | "lorbeer" (Kugelbäumchen, 4,4 hoch) | "". farbe = Blüten
export const blumentopf = ({ s = 1, x = 0, y = 0, pflanze = "geranie", farbe, topf = "#c67c55" } = {}) => { const { F, L, boden } = stift(s, x, y), T = ton(topf), G = ["#5f8a4c", "#7ba35c", "#9fbf78"];
  const gruen = { "": () => "",
    geranie: () => { const c = farbe || "#d8404f", bl = [[-.5, -1.72], [.06, -2.02], [.56, -1.68]]; return L("M-.3-1Q-.46-1.4-.5-1.7M0-1V-2M.3-1Q.5-1.3 .56-1.7", G[0], .07) + F(K(-.56, -1.16, .3, .25) + K(.1, -1.3, .36, .3) + K(.6, -1.14, .28, .24) + K(-.2, -1.06, .3, .22), G[0]) + F(K(-.42, -1.3, .25, .2) + K(.34, -1.16, .28, .22) + K(.02, -1.02, .26, .18), G[1]) + F(K(.4, -1.24, .14, .09) + K(-.36, -1.36, .12, .08), G[2]) + F(bl.map(([a, b]) => K(a - .03, b + .05, .37, .3)).join(""), imSchatten(c, .2)) + F(bl.map(([a, b]) => [[-.2, .02], [-.08, -.17], [.14, -.18], [.26, 0], [.04, .02], [.14, .16], [-.1, .17]].map(([u, v]) => K(a + u, b + v, .125)).join("")).join(""), c) + F(bl.map(([a, b]) => K(a + .15, b - .2, .05) + K(a + .05, b, .05) + K(a + .27, b - .02, .045) + K(a - .08, b - .19, .04)).join(""), misch(c, "#fff3e2", .45)); },
    tulpen: () => { const c = farbe || "#e0564f", p = [[-.5, -1.95], [0, -2.3], [.5, -2]]; return L("M-.14-.9Q-.44-1.4-.5-1.9M0-.9V-2.2M.14-.9Q.46-1.4 .5-1.9", G[0], .08) + F(blatt(-.1, -.9, 1.05, -2.1, .16) + blatt(.1, -.9, 1.15, -1.1, .15), G[1]) + F(blatt(-.02, -.9, .95, -1.75, .14), G[0]) + F(p.map(([a, b]) => `M${f(a - .2)} ${f(b - .3)}Q${f(a - .1)} ${f(b - .2)} ${f(a)} ${f(b - .36)}Q${f(a + .1)} ${f(b - .2)} ${f(a + .2)} ${f(b - .3)}Q${f(a + .3)} ${f(b + .1)} ${f(a)} ${f(b + .12)}Q${f(a - .3)} ${f(b + .1)} ${f(a - .2)} ${f(b - .3)}Z`).join(""), c) + F(p.map(([a, b]) => `M${f(a - .2)} ${f(b - .3)}Q${f(a - .05)} ${f(b - .1)} ${f(a)} ${f(b + .12)}Q${f(a - .3)} ${f(b + .1)} ${f(a - .2)} ${f(b - .3)}Z`).join(""), imSchatten(c, .18)); },
    lavendel: () => { const c = farbe || "#8f7fc0", p = [[-.66, -1.75], [-.42, -2.05], [-.14, -2.2], [.14, -2.22], [.42, -2.02], [.68, -1.72]]; return L(p.map(([a, b]) => `M${f(a * .3)}-.9Q${f(a * .6)}-1.4 ${a} ${b}`).join(""), "#7d9a78", .05) + F(p.map(([a, b]) => blatt(a * .3, -.9, .7, Math.atan2(b + .9, a) + .12, .08)).join(""), "#8fac86") + F(p.map(([a, b]) => K(a, b, .08, .13) + K(a * .95, b + .17, .09, .11) + K(a * .88, b + .34, .08, .1)).join(""), c) + F(p.map(([a, b]) => K(a + .02, b - .04, .035, .06) + K(a * .95 + .03, b + .14, .035, .05)).join(""), misch(c, "#fff", .45)); },
    kraeuter: () => F([-2.7, -2.3, -1.9, -1.57, -1.2, -.85, -.45].map((a, i) => blatt(0, -.9, .8 + (i % 3) * .16, a, .2)).join(""), G[0]) + F([-2.5, -2.05, -1.7, -1.35, -1, -.6].map((a, i) => blatt(0, -.88, .7 + (i % 2) * .2, a, .18)).join(""), G[1]) + F([-2.2, -1.5, -.9].map(a => blatt(.06, -.95, .5, a, .16)).join(""), G[2]),
    sonnenblume: () => L("M0-.9Q.12-2 .02-3", G[0], .11) + F(blatt(.06, -1.7, .75, -.5, .34) + blatt(.06, -1.35, .7, -2.7, .34), G[1]) + F(blatt(.06, -1.35, .7, -2.7, .12), G[0]) + F(reihe(13, i => blatt(.02, -3.1, .72, i * .4833, .17)), farbe || "#eab93f") + F(reihe(13, i => blatt(.02, -3.1, .62, i * .4833 + .24, .12)), imSchatten(farbe || "#eab93f", .13)) + F(K(.02, -3.1, .3), "#6b4a30") + F(K(.07, -3.15, .17), "#8a6242"),
    lorbeer: () => F("M-.07-.9L-.05-2.6H.06L.08-.9Z", "#8a6a4c") + F(krone(0, -3.35, 1.02, 1, 11, 5), G[0]) + F(krone(.12, -3.48, .84, .78, 10, 9), G[1]) + F([[.3, -3.9], [.62, -3.5], [.08, -3.5], [.36, -3.16], [-.24, -3.86]].map(([a, b]) => blatt(a, b, .28, -.5, .3) + blatt(a, b, .24, -2.3, .3)).join(""), G[2]) }[pflanze]();
  return boden(.62) + gruen + F("M-.44-.72H.44L.32 0H-.32Z", T.g) + F("M-.44-.72H-.16L-.12 0H-.32Z", T.s) + F("M-.44-.72H.44L.43-.62H-.43Z", T.d) + F(R(-.52, -.95, 1.04, .25), T.g) + F(R(-.52, -.95, .32, .25), T.s) + F(R(-.1, -.93, .58, .05), T.l); };
// Umriss aus ungleichen Laubballen um (x, y)
function krone(x, y, rx, ry, n, saat = 3, flach = 0) { const r = zufall(saat), p = reihe2(n, i => { const a = (i + (r() - .5) * .5) / n * 2 * Math.PI, q = .9 + r() * .14, t = Math.sin(a); return [x + Math.cos(a) * rx * q * (flach ? Math.min(1.12, 1 + flach * Math.abs(t) * .5) : 1), y + t * ry * q]; });
  return p.reduce((d, [a, b], i) => { const [c, e] = p[(i + 1) % n], l = Math.hypot(c - a, e - b) * (.54 + r() * .12); return d + (i ? "" : `M${f(a)} ${f(b)}`) + `A${f(l)} ${f(l)} 0 0 1 ${f(c)} ${f(e)}`; }, "") + "Z"; }
function reihe2(n, fn) { return Array.from({ length: n }, (_, i) => fn(i)); }

// Laubfarben je Jahreszeit, dieselben Töne wie die Bäume der Stadt (szene/pinsel.mjs). Startbild und Kalender setzen sie als Variablen; im Winter fehlen sie, dann ist der Baum kahl
export const LAUBFARBEN = { fruehling: "--ba:#b3cf94;--bb:#98b988;--bh:#cfe0a6", sommer: "--ba:#98ba8b;--bb:#80a580;--bh:#b6cf99", herbst: "--ba:#dbb17a;--bb:#c0946a;--bh:#edcd92" };
// Baum in den Farben der Jahreszeit (--bb Schatten, --ba Laub, --bh Licht; im Winter bleiben Stamm und Äste). art: "rund" | "platane" (geschnitten wie am Rhein,
// breite flache Krone, gefleckter Stamm). saat = andere Zahl, andere Krone. laub = Anzahl Blätter, die herabsegeln
export const baum = ({ s = 1, x = 0, y = 0, hoehe = 13, breite, art = "rund", saat = 7, laub = 0 } = {}) => { const { F, L, B, boden } = stift(s, x, y), pl = art === "platane", b = (breite || hoehe * (pl ? .8 : .66)) / 2, h = -hoehe, ast = h * (pl ? .44 : .38), my = pl ? h * .74 : h * .66, ry = -h - -my, holz = pl ? "#b5a68f" : "#8d7560", H = ton(holz), t = hoehe * .032, g = hoehe / 13;
  const aeste = [[-.72, .1, .5], [-.36, -.55, .62], [.06, -.8, .7], [.42, -.5, .62], [.74, .04, .5]], ende = ([a, c]) => [a * b * .88, my + c * ry * (pl ? .88 : .82)];
  const dick = aeste.map(q => { const [a, e] = ende(q); return `M${f(a * .1)} ${f(ast + .5 * g)}Q${f(a * .34)} ${f((ast + e) / 2 + .6 * g)} ${f(a)} ${f(e)}`; }).join("");
  // Zweige: an jedem Ast wechselseitig, zur Spitze hin kürzer
  const fein = aeste.map(([p, c], j) => { const [u, e] = ende([p, c]), k0 = ast + .5 * g, w = Math.atan2(e - k0, u), l = Math.hypot(u, e - k0); return [.5, .66, .82, 1].map((q, i) => { const mx = u * q * (.55 + .45 * q), yy = k0 + (e - k0) * q, v = w + ((i + j) % 2 ? .62 : -.62), z = l * (.34 - q * .16), t = i === 3 ? .5 : 1, ex = mx + Math.cos(w + (v - w) * t) * z, ey = yy + Math.sin(w + (v - w) * t) * z; return `M${f(mx)} ${f(yy)}Q${f(mx + Math.cos(v) * z * .5)} ${f(yy + Math.sin(v) * z * .5)} ${f(ex)} ${f(ey)}` + (i === 3 ? `M${f(mx)} ${f(yy)}L${f(mx + Math.cos(w - (v - w) * .6) * z)} ${f(yy + Math.sin(w - (v - w) * .6) * z)}` : `M${f((mx + ex) / 2)} ${f((yy + ey) / 2)}L${f((mx + ex) / 2 + Math.cos(w) * z * .45)} ${f((yy + ey) / 2 + Math.sin(w) * z * .45)}`); }).join(""); }).join("");
  const ballen = (liste, n) => liste.map(([a, c, q, w], i) => krone(a * b, my + c * ry, q * b, w * ry, n, saat + i * 3)).join("");
  const stamm = `M${f(-t * 1.5)} 0Q${f(-t * .8)} ${f(-.7 * g)} ${f(-t * .75)} ${f(ast + .3 * g)}L${f(t * .75)} ${f(ast + .3 * g)}Q${f(t * .8)} ${f(-.7 * g)} ${f(t * 1.5)} 0Z`;
  // Blätter verstreut um die Mitte (cx, cy) in Anteilen der Krone, wie = Ausdehnung
  const streu = (n, cx, cy, wx, wy) => reihe(n, i => { const a = i * 2.4 + saat + n, q = Math.sqrt((i + .5) / n); return blatt((cx + Math.cos(a) * q * wx) * b, my + (cy + Math.sin(a) * q * wy) * ry, (.5 + i % 4 * .07) * g, i * 1.9 + saat, .32); });
  const kurz = aeste.map(q => { const [a, e] = ende(q); return `M${f(a * .1)} ${f(ast + .5 * g)}Q${f(a * .3)} ${f((ast + e) / 2 + .75 * g)} ${f(a * .6)} ${f(ast + (e - ast) * .56)}`; }).join("");
  return boden(b * .62) + L(dick, H.g, f(.3 * g)) + L(fein, H.s, f(.12 * g)) + B(krone(0, my, b, ry, pl ? 15 : 13, saat, pl ? .3 : 0), "bb") + L(kurz, H.g, f(.3 * g)) + F(stamm, H.g) + F(`M${f(-t * 1.5)} 0Q${f(-t * .8)} ${f(-.7 * g)} ${f(-t * .75)} ${f(ast + .3 * g)}H${f(-t * .15)}Q${f(-t * .1)} ${f(-.8 * g)} ${f(-t * .4)} 0Z`, H.s)
    + (pl ? F([.16, .3, .46, .6, .76].map((q, i) => K((i % 2 ? .3 : -.2) * t, ast * q, t * .28, t * (.5 + i % 3 * .14))).join(""), "#c9bea9") : "")
    // Laub: Schatten hinten und unten, darüber die Ballen, auf der Sonnenseite helle Kuppen; verstreute Blätter machen die Ränder weich
    + B(pl ? ballen([[-.46, -.16, .42, .52], [.1, -.4, .5, .52], [.58, -.14, .42, .6], [.12, .2, .46, .36]], 9) : ballen([[-.38, -.14, .46, .44], [.14, -.46, .52, .48], [.5, -.02, .46, .52], [.14, .28, .42, .34], [-.4, .2, .3, .3]], 10), "ba")
    + B(pl ? streu(14, -.1, .42, .8, .24) + streu(7, -.8, .1, .16, .4) : streu(14, -.1, .55, .62, .26) + streu(8, -.72, .05, .18, .4), "ba") + B(pl ? streu(16, -.1, .1, .7, .3) : streu(16, -.1, .14, .6, .32), "bb")
    + B(pl ? ballen([[.16, -.62, .34, .22], [.64, -.4, .26, .24], [-.42, -.46, .2, .16]], 8) : ballen([[.28, -.7, .3, .18], [.62, -.26, .22, .26], [-.28, -.4, .18, .13]], 8), "bh", .6)
    + B(pl ? streu(20, .3, -.45, .62, .36) + streu(8, .6, .04, .3, .22) + streu(5, -.5, -.3, .22, .2) : streu(20, .36, -.45, .5, .36) + streu(8, .5, .16, .3, .24) + streu(5, -.34, -.22, .22, .2), "bh")
    + (laub ? reihe(laub, i => `<path class="fu-auf" style="fill:var(--${i % 2 ? "ba" : "bb"},transparent);--d:${f(5 + i % 3 * 1.3)}s;--v:${f(-i * 1.7)}s;--x:${f(s * (-1.6 + i % 3))}px;--h:${f(-my * .8)}px;--o:1" d="${pfad(blatt((i * .37 % 1 - .5) * b * 1.5, my + ry * .5, .5 * g, .6 + i, .34), s, x, y)}"/>`) : ""); };

// ---- Laterne ----
// Alte Gaslaterne mit gusseisernem Mast. an: true = leuchtet (abends, im Winter). Glas in der Mitte bei y = -(hoehe - 1.3)
export const laterne = ({ s = 1, x = 0, y = 0, hoehe = 11, farbe = "#4c5753", an = false } = {}) => { const { F, L, boden } = stift(s, x, y), E = ton(farbe), h = -hoehe, u = h + 2.1, o = h + .75;
  return (an ? [3, 2.5, 2, 1.5, 1.1].map(r => F(K(0, h + 1.35, r), "#ffdf8e", .08)).join("") : "") + boden(.75)
    + F("M-.5 0V-.22H-.38V-1.05L-.24-1.35H.24L.38-1.05V-.22H.5V0Z", E.g) + F("M-.5 0V-.22H-.38V-1.05L-.24-1.35H-.08V0Z", E.s) + F("M.14-1.02H.26V-.3H.14Z", E.l)
    + F(`M-.15-1.35L-.09 ${f(u)}H.09L.15-1.35Z`, E.g) + F(`M-.15-1.35L-.09 ${f(u)}H-.02L-.04-1.35Z`, E.s) + F(R(-.21, -1.62, .42, .12) + R(-.18, -2.5, .36, .12) + R(-.17, h * .55, .34, .14), E.g)
    // Leiterstange, Kelch, Lampe
    + L(`M-.62 ${f(u + .55)}H.62`, farbe, .1) + F(K(-.64, u + .55, .09) + K(.64, u + .55, .09), farbe) + F(`M-.1 ${f(u + .4)}Q-.12 ${f(u + .1)}-.34 ${f(u)}H.34Q.12 ${f(u + .1)} .1 ${f(u + .4)}Z`, E.g)
    + F(`M-.34 ${f(u)}L-.58 ${f(o)}H.58L.34 ${f(u)}Z`, an ? "#ffe9a8" : "#dfe8ea") + F(`M-.34 ${f(u)}L-.58 ${f(o)}H-.2L-.12 ${f(u)}Z`, an ? "#f6cf78" : "#bccbd0") + (an ? F(`M0 ${f(u - .22)}Q-.2 ${f(u - .5)} 0 ${f(u - .88)}Q.2 ${f(u - .5)} 0 ${f(u - .22)}Z`, "#fffdf2") : L(`M0 ${f(u - .05)}V${f(u - .5)}`, E.l, .07) + F(`M.3 ${f(o + .1)}H.46L.28 ${f(u - .14)}H.2Z`, "#fff", .7))
    + L(`M-.34 ${f(u)}L-.58 ${f(o)}M.34 ${f(u)}L.58 ${f(o)}M-.12 ${f(u)}L-.2 ${f(o)}M.12 ${f(u)}L.2 ${f(o)}`, farbe, .06)
    + F(`M-.7 ${f(o)}L-.34 ${f(h + .36)}H.34L.7 ${f(o)}Z`, E.g) + F(`M-.7 ${f(o)}L-.34 ${f(h + .36)}H-.1L-.2 ${f(o)}Z`, E.s) + F(R(-.17, h + .16, .34, .2) + `M-.24 ${f(h + .18)}Q0 ${f(h - .1)} .24 ${f(h + .18)}Z`, E.g) + F(K(0, h, .08), E.g) + F(R(-.7, o - .04, 1.4, .08), E.d); };

// ---- Ballon, Weste, Zeichen ----
const HERZ = "M0 .92C-.34 .6-1 .18-1-.34C-1-.72-.74-.92-.5-.92C-.24-.92-.06-.76 0-.56C.06-.76 .24-.92 .5-.92C.74-.92 1-.72 1-.34C1 .18 .34 .6 0 .92Z";
// Herz um (x, y), r = halbe Breite
export const herz = ({ s = 1, x = 0, y = 0, r = 1, farbe = "#d8485a" } = {}) => am(x, y, r, (({ F }) => F(HERZ, farbe) + F("M0 .92C-.34 .6-1 .18-1-.34C-1-.6-.88-.77-.72-.86C-.84-.3-.4 .3 .2 .74Q.08 .84 0 .92Z", imSchatten(farbe, .16)) + F("M.4-.74Q.78-.76 .8-.34Q.7-.56 .4-.74Z", misch(farbe, "#fff", .5)))(stift(s)));

// Luftballon: x, y = Hand oder Knoten unten, schnur = Länge. form: "rund" | "herz". dx = wie weit er zur Seite steht, wiegt: false = hängt still, v = Versatz in Sekunden
export const luftballon = ({ s = 1, x = 0, y = 0, farbe = BUNT[0], form = "rund", schnur = 3, dx = .3, wiegt = true, v = 0, r = .95 } = {}) => { const { F, L } = stift(1), q = stift(s), oben = -schnur, h = form === "herz" ? .92 * r : 1.18 * r;
  const ballon = form === "herz" ? herz({ s, x: 0, y: 0, r, farbe }) : q.F(pfadmal("M0 1.18C-.5 .92-1 .42-1-.16C-1-.76-.56-1.16 0-1.16C.56-1.16 1-.76 1-.16C1 .42 .5 .92 0 1.18Z", r), farbe) + q.F(pfadmal("M0 1.18C-.5 .92-1 .42-1-.16C-1-.6-.76-.94-.42-1.08C-.86-.4-.5 .5 .22 1.04Z", r), imSchatten(farbe, .16)) + q.F(pfadmal("M.3-.86Q.78-.66 .74-.08Q.58-.54 .3-.86Z", r), misch(farbe, "#fff", .55));
  const ganz = L(`M0 0C${f(dx * .1 - .12)} ${f(oben * .4)} ${f(dx * 1.12 + .1)} ${f(oben * .5)} ${f(dx)} ${f(oben)}`, "#8d847a", .05) + am(dx, oben - h - .08, 1, F(`M0 ${f(h - .04)}L-.13 ${f(h + .14)}H.13Z`, imSchatten(farbe, .24)) + ballon);
  return am(x, y, 1, wiegt ? dreh("fu-pendel", 0, 0, ganz, `--w:3.5deg;--d:2.8s;--v:${v}s`) : ganz); };
function pfadmal(d, g) { return d.replace(/-?(?:\d+\.?\d*|\.\d+)/g, n => { const w = f(n * g); return (n[0] === "-" ? "" : " ") + w; }); }

// Warnweste mit Reflexstreifen: in figur() als vorn einsetzen, mit demselben s. Den Schnitt und den Schatten gibt ihr die Figur.
export const warnweste = ({ s = 1, farbe = "#f08a3a", streifen = "#eef0e6" } = {}) => { const { F } = stift(s);
  return `<path fill="${farbe}" d="M-.72 -1.95L-.66 -3.5Q-.66 -3.98 -.2 -3.98H.2Q.66 -3.98 .66 -3.5L.72 -1.95Z"/><path fill="${streifen}" d="M-.7 -2.92h1.4v.24h-1.4ZM-.7 -2.44h1.4v.24h-1.4Z"/>`
    + F("M-.42-3.96L-.24-4.04L-.2-2.92H-.38ZM.36-3.94L.5-3.86L.5-2.92H.34Z", streifen) + F("M-.25-4.05Q0-3.76 .23-4L.16-3.44Z", "#4b5261") + F("M.14-3.5H.18L.21-1.9H.17Z", imSchatten(farbe, .3)); };

// Notenzeichen: x, y = Notenkopf. art: "viertel" | "achtel" | "paar" (zwei Achtel mit Balken) | "schluessel" (Mitte)
export const note = ({ s = 1, x = 0, y = 0, art = "achtel", farbe = TINTE, g = 1 } = {}) => { const { F, L } = stift(1), kopf = (a, b = 0) => `M${f(a - .3)} ${f(b + .1)}C${f(a - .32)} ${f(b - .12)} ${f(a)} ${f(b - .3)} ${f(a + .2)} ${f(b - .2)}C${f(a + .4)} ${f(b - .1)} ${f(a + .22)} ${f(b + .16)} ${f(a)} ${f(b + .22)}C${f(a - .14)} ${f(b + .26)} ${f(a - .29)} ${f(b + .22)} ${f(a - .3)} ${f(b + .1)}Z`;
  return am(x, y, g, { viertel: () => F(kopf(0) + "M.2-.12V-1.6H.28V-.06Z", farbe), achtel: () => F(kopf(0) + "M.2-.12V-1.7H.28C.32-1.34 .78-1.2 .62-.66C.62-1 .44-1.08 .28-1.1V-.06Z", farbe),
    paar: () => F(kopf(0) + kopf(1.1, -.14) + "M.2-.12V-1.56L1.38-1.76V-.2H1.3V-1.34L.28-1.16V-.06Z", farbe), schluessel: () => L("M-.06 1.02C-.3 1.14-.42 .84-.2 .78M-.06 1.02C.2 .96 .12 .6 .06 .2L-.12-.92C-.16-1.3 .02-1.5 .12-1.42C.26-1.3 .18-.94-.04-.7C-.36-.38-.5-.2-.46 .14C-.4 .52 .1 .6 .34 .36C.56 .1 .3-.24 .02-.18C-.22-.1-.2 .2-.02 .28", farbe, .12) + F(K(-.19, .87, .11), farbe) }[art]()); };

// Funkelstern um (x, y): vier lange, vier kurze Spitzen. blinkt: true = geht auf und ab, v = Versatz in Sekunden
export const funkelstern = ({ x = 0, y = 0, r = 1, farbe = "#fff6d6", blinkt = false, v = 0 } = {}) => { const p = (i, a, b) => [[a, b], [-b, a], [-a, -b], [b, -a]][i % 4].map(n => f(n * r)).join(" ");
  const d = "M" + p(0, 0, -1) + reihe(4, i => `Q${p(i, .04, -.35)} ${p(i, .1, -.23)}L${p(i, .32, -.32)}L${p(i, .23, -.1)}Q${p(i, .35, -.04)} ${p(i + 1, 0, -1)}`) + "Z";
  return `<path${blinkt ? ` class="fu-blink" style="--v:${v}s"` : ""} fill="${farbe}" d="${pfad(d, 1, x, y)}"/>`; };

// Boniblatt mit roter Sonne; x, y = Mitte des Blatts. art: "blatt" (Titelseite, 1,3 × 1,7) | "offen" (jemand liest, man sieht Titel- und Rückseite; 2,7 breit, Hände an
// (±1.2, .2)) | "gefaltet" (1,3 × .9, unterm Arm oder in der Hand) | "rolle" (zum Werfen) | "stapel" (verschnürt, steht auf y)
export const zeitung = ({ s = 1, x = 0, y = 0, art = "blatt", g = 1 } = {}) => { const { F, L, boden } = stift(s), P = ton(PAPIER), D = stift(1), zeilen = (a, b, w, n, d = .13) => reihe(n, i => R(a, b + i * d, i === n - 1 ? w * .6 : w, .05));
  // Schrift und Sonne stehen auch im Gegenlicht seitenrichtig
  const titel = (a, b, w) => D.F(R(a - w * .44, b, w * .88, w * .13), "#26231f") + D.F(SONNE(a, b + w * .58, w * .27), ROT) + D.F(DOM(a, b + w * .58, w * .27), "#26231f");
  const bild = { blatt: () => F(R(-.65, -.85, 1.3, 1.7), P.g) + F("M-.65-.85H-.53V.85H-.65Z", P.s) + titel(0, -.74, 1.3) + D.F(zeilen(-.52, .18, .46, 4) + zeilen(.06, .18, .46, 4), "#b5aea4"),
    offen: () => F("M-1.35-.78L0-.66L1.35-.78V.84L0 .96L-1.35 .84Z", P.g) + F("M-1.35-.78L0-.66V.96L-1.35 .84Z", imSchatten(PAPIER, .1)) + F("M-.06-.67L0-.66L.06-.67V.95L0 .96L-.06 .95Z", imSchatten(PAPIER, .28)) + titel(.68, -.58, 1.15) + D.F(zeilen(.18, .3, .44, 4) + zeilen(.74, .3, .44, 4) + zeilen(-1.18, -.5, .46, 5) + zeilen(-.62, .32, .46, 4), "#b5aea4") + D.F(R(-.62, -.5, .46, .62), "#a9c0c6") + D.F("M-.62 .12V-.06L-.44-.24L-.32-.1L-.24-.18L-.16-.08V.12Z", "#8aa58c") + D.F(R(-1.18, .32, .46, .44), "#e6c27a"),
    gefaltet: () => F("M-.63-.38L.67-.42V.46L-.61 .5Z", P.d) + F("M-.65-.45L.65-.45V.4L-.65 .44Z", P.g) + F("M-.65 .34L.65 .3V.4L-.65 .44Z", P.s) + F("M-.65-.45H-.55V.43L-.65 .44Z", P.s) + titel(0, -.36, 1.05) + D.F(R(-.5, .18, .2, .05) + R(.3, .18, .2, .05) + R(-.5, .06, .16, .05) + R(.34, .06, .16, .05), "#b5aea4"),
    rolle: () => F("M-.8-.2H.74V.2H-.8Z", P.g) + F("M-.8 .06H.74V.2H-.8Z", P.s) + F(K(.74, 0, .09, .2), P.d) + F(K(.75, 0, .045, .11), P.g) + F(R(-.24, -.21, .14, .42), ROT) + D.F(R(.14, -.1, .4, .05) + R(-.66, -.1, .3, .05) + R(.14, 0, .3, .05), "#b5aea4"),
    stapel: () => boden(.95) + F(reihe(5, i => R(-.8 + (i % 2) * .05, -.2 - i * .2, 1.6, .18)), P.s) + F(reihe(5, i => R(-.3 + (i % 2) * .05, -.2 - i * .2, 1.1, .12)), P.g) + F("M-.78-1L-.56-1.24H.64L.82-1Z", P.g) + D.F("M-.3-1.05A.3 .13 0 0 1 .3-1.05Z", ROT) + L("M0 0V-1L.05-1.24M-.66-1.12H.74", "#a8845a", .05) + L("M.04-1.18Q-.2-1.4-.1-1.2M.06-1.18Q.3-1.42 .2-1.2", "#a8845a", .045) }[art]();
  return am(x, y, g, bild); };
