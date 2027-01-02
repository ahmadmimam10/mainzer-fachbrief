// Fundstücke auf den Dächern der Stadt, in der fernen Stadt und auf den Hügeln. Koordinaten wie im Stadtband
// (1280 × 60, Horizont y = 60). Auf dem Handy ist in der Gesamtansicht nur x 535…745 im Bild; an Werktagen rückt dort der Hügel für diese Stücke nach links (Ansicht hf in ../ansichten.mjs) – alles hier steht so, dass es auch dort zu sehen ist:
//   links   Kuppel der Christuskirche (Mitte x 550, Laterne .95 breit bis y 28,7, Kreuz y 24,5…27,5)
//           Walmdach 573…584 (oben flach 575…581,5 bei y 47, Schornstein 579,25…580,15 bis y 45,6) – dahinter freier Himmel
//   Ferner Hügel: Zwischen Logo und Turm von St. Quintin (x 676…698) liegt sein Hang frei – Kamm bei y ≈ 40…36, sichtbar bis etwa
//           7 Einheiten unter dem Kamm (dort beginnt der Waldsaum).
//   Ferne Stadt: Der Kran steht bei x 586 hinter den Häusern (First y 52), der Rohbau rechts daneben.
// Licht: links vom Dom von rechts, rechts vom Dom von links.
import { f, am, dreh, figur, huegelFern, misch, imSchatten, beinbild, pfad, TINTE, kreis, rechteck, L, F, E } from "./hilfen.mjs";
import { pendel, kraehe } from "./teile.mjs";

// Weiche geschlossene Form durch Punkte "x,y x,y …"; ein ! hinter dem Punkt macht eine Ecke; mehrere Formen mit | trennen
const K = t => t.split("|").map(u => { const P = u.trim().split(/\s+/).map(p => { const [x, y] = p.replace("!", "").split(",").map(Number); return { x, y, e: p.endsWith("!") }; }), n = P.length;
  const q = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n]; if (p.e) return [0, 0]; const d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  return pfad(`M${f(P[0].x)} ${f(P[0].y)}` + P.map((a, i) => { const j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36; return a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; }).join("") + "Z"); }).join("");
const vieleck = (...p) => "M" + p.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "Z";
const wuerfel = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

// Der Hang: eine Gruppe, deren x-Achse zwischen zwei Stellen dem Kamm folgt (für Räder und Füße, die auf dem Boden bleiben sollen)
const hang = (x1, x2, dy, innen) => { const a = huegelFern(x1) + dy, b = huegelFern(x2) + dy; return `<g transform="translate(${f(x1)} ${f(a)}) rotate(${f(Math.atan2(b - a, x2 - x1) * 180 / Math.PI)})">${innen}</g>`; };
// Geht den Kamm hinauf und wieder zurück und bleibt dabei aufrecht (Keyframes zu einer Klasse)
const weg = (name, x1, x2, dy = 0, n = 4) => { const p = Array.from({ length: n + 1 }, (_, i) => x1 + (x2 - x1) * i / n), z = (x, s) => `{transform:translate(${f(x)}px,${f(huegelFern(x) + dy)}px) scale(${s},1)}`;
  return `@keyframes ${name}{` + p.map((x, i) => `${f(i / n * 49.7)}%` + z(x, 1)).join("") + p.slice().reverse().map((x, i) => `${f(50 + i / n * 49.7)}%` + z(x, -1)).join("") + `100%${z(x1, 1)}}`; };

// ---------------------------------------------------------------- Dächer
// Walmdach mit Schornstein als Hintergrund im Kalender (wie in szene/haeuser-links.mjs, vereinfacht)
const WALM = (schnee) => { const [d, s, k, t] = schnee ? ["#e2e8f0", "#f6f8fb", "#cdd6e2", "#fdfdfd"] : ["#a9abb8", "#c8c8d1", "#989aaa", "#d9d8de"];
  return F("M573 50H584V60H573Z", "#f0e5da") + F("M581.9 50H584V60H581.9Z", "#fbf1e4") + F("M572.85 50L575 47H581.5L581.9 50Z", d) + F("M581.5 47L581.9 50H584.15Z", s)
    + L("M574.6 48.1h1.1M576.9 47.7h1.3M578.4 48.6h1.2M575.6 48.9h.9M579.9 48.2h1M580.2 49.2h1.1", k, .1) + L("M575 47.02H581.5", t, .16)
    + F("M572.8 49.95H584.2V50.3H572.8Z", "#dca492") + F("M574.45 51.3h1.3v1.5h-1.3ZM576.8 51.3h1.3v1.5h-1.3ZM579.15 51.3h1.3v1.5h-1.3Z", "#a7adbb"); };
const KAMIN = F("M579.25 47.2V45.6h.9v1.6Z", "#dd9f8b") + F("M579.25 47.2V45.6h.3v1.6Z", "#c38573") + F("M579.15 45.35h1.1v.3h-1.1Z", "#e9b9a6") + F("M579.35 45.3h.7v.1h-.7Z", "#6f5f66");

// Rauchballen: bauschige Wolkenform um (0, 0). Er dehnt sich beim Steigen, dreht sich aber nicht: Die Sonnenseite bleibt rechts oben.
const BALLEN = ["M-.98.22C-1.2-.14-.92-.56-.56-.5C-.5-.92.1-1.06.34-.72C.74-.86 1.1-.5.94-.14C1.2.16.96.62.58.56C.4.9-.08.94-.3.66C-.6.8-.96.58-.98.22Z", "M-1.04.1C-1.12-.26-.72-.46-.46-.3C-.3-.68.16-.72.32-.44C.58-.6 1-.44.94-.12C1.18.04 1.04.4.72.36C.5.62.04.6-.1.42C-.42.64-1 .5-1.04.1Z", "M-.74.5C-1.1.3-1-.18-.66-.24C-.84-.66-.34-1.02-.02-.8C.24-1.1.78-.9.72-.5C1.06-.34 1 .14.68.2C.72.6.3.84.02.64C-.2.9-.66.84-.74.5Z"];
const LICHT = ["M.94-.14C1.2.16.96.62.58.56C.2.6-.1.3-.36.24C-.8.2-.86-.3-.56-.5C-.5-.92.1-1.06.34-.72C.74-.86 1.1-.5.94-.14Z", "M.94-.12C1.18.04 1.04.4.72.36C.34.38.2.12-.1.2C-.5.26-.66-.06-.46-.3C-.3-.68.16-.72.32-.44C.58-.6 1-.44.94-.12Z", "M.72-.5C1.06-.34 1 .14.68.2C.44.4.3.1.02.16C-.34.24-.74.04-.66-.24C-.84-.66-.34-1.02-.02-.8C.24-1.1.78-.9.72-.5Z"];
// Form, Zeit (s), Größe, Abdrift, Schattenton – von Hand ungleich gesetzt, sonst sieht die Säule gestapelt aus
const ballen = ([i, v, g, b, sch]) => `<g class="fu-sr-zug" style="--v:${f(-v)}s;--g:${g};--b:${b}px">` + F(BALLEN[i], sch ? "#c0bacb" : "#d6d1db") + F(LICHT[i], sch ? "#ebe7ea" : "#f6f2f0") + (i ? "" : F("M.34-.72C.74-.86 1.1-.5.94-.14C1.08.04 1.04.26.9.42C.84.1.66-.02.5-.06C.56-.36.4-.56.1-.6Q.24-.62.34-.72Z", "#fffdf8")) + "</g>";
const RAUCH = [[1, 0, .8, .6, 0], [0, .9, 1.1, -.5, 1], [2, 2.5, .78, .9, 0], [1, 3.1, 1.2, -.2, 1], [0, 4.7, .86, .7, 0], [2, 5.4, 1.15, -.7, 1], [1, 7, .9, .3, 0], [0, 7.7, 1.2, .9, 0], [2, 9.1, .8, -.4, 1]];
// Spatz, aufgeplustert gegen die Kälte: Kugel mit eingezogenem Kopf, Blick nach rechts
const spatz = (x, y, g, s = 1) => `<g transform="translate(${x} ${y}) scale(${f(s * g)} ${g})">` + L("M-.1-.1V0M.14-.1V0", "#7a5f50", .09) + F("M-.5-.42L-1.05-.2L-.96-.06L-.34-.16Z", "#7d6252")
  + F(K("-.62,-.5 -.5,-.95 -.2,-1.2 .2,-1.24 .5,-1.02 .6,-.62 .44,-.2 .05,-.08 -.4,-.18"), "#d9c8b6") + F(K("-.62,-.5 -.5,-.95 -.22,-1.14 -.02,-.86 .02,-.5 -.2,-.24 -.44,-.2"), "#a17f68") + F(K("-.56,-.46 -.3,-.72 -.06,-.5 -.3,-.28"), "#876856")
  + F(K("-.3,-1.16 -.05,-1.36 .3,-1.3 .5,-1.06 .3,-.98 -.02,-1.02"), "#8f6450") + F("M.5-1.06L.78-.94L.5-.86Z", "#5b4d48") + F(K(".2,-.86 .48,-.9 .46,-.7 .26,-.68"), "#5b4d48") + `<g class="fu-sr-lid">${E(.34, -1.02, .055, .065, "#2c2a2e")}</g></g>`;

// ---------------------------------------------------------------- Fahne
// Das Tuch hängt als Kette am Mast: Jeder Streifen sitzt am Ende des vorigen und neigt sich ein wenig später – so läuft eine Welle nach außen. Der Schatten
// geht von Streifen zu Streifen weich über: links im Takt des eigenen, rechts schon im Takt des nächsten Streifens.
const FAHNE = (() => { const x0 = .07, b = .58, n = 9, T = 1.7, welle = 5.6, S = .3, k = 2 * Math.PI / welle, grad = r => f(Math.atan(r) * 180 / Math.PI);
  const rot = "#c9303f", weiss = "#fcf8f2", speichen = (x, y, r) => Array.from({ length: 3 }, (_, i) => { const w = i * Math.PI / 3 + .3, c = Math.cos(w) * r, s = Math.sin(w) * r; return `M${f(x - c)} ${f(y - s)}L${f(x + c)} ${f(y + s)}`; }).join(""), ring = (x, y, r) => kreis(x, y, r);
  const wappen = `<g transform="translate(.33 .05) scale(.82)">` + F("M1.86.5H3.46V1.72Q3.42 2.52 2.66 2.92Q1.9 2.52 1.86 1.72Z", weiss) + F("M1.98.62H3.34V1.7Q3.3 2.4 2.66 2.76Q2.02 2.4 1.98 1.7Z", "#b8202f")
    + L(ring(2.35, 1.08, .27) + ring(2.96, 1.95, .27), weiss, .11) + L(speichen(2.35, 1.08, .25) + speichen(2.96, 1.95, .25), weiss, .06) + L("M2.5 1.3L2.81 1.74M2.55 1.62L2.77 1.42", weiss, .1) + "</g>";
  const teil = i => { const x = x0 + i * b, v = i * b / welle, z = i === n - 1, r = x + b + (z ? 0 : .05), t = z ? `C${f(r + .06)} .9 ${f(r - .06)} 1.8 ${f(r)} 2.7` : `V2.7`;
    return dreh("fu-kf-w", x, 1.35, F(`M${f(x)} 0H${f(r)}${z ? `C${f(r + .03)} .5 ${f(r + .02)} .9 ${f(r)} 1.37` : "V1.37"}H${f(x)}Z`, rot) + F(`M${f(x)} 1.35H${f(r)}${z ? `C${f(r - .03)} 1.8 ${f(r - .02)} 2.3 ${f(r)} 2.7` : "V2.7"}H${f(x)}Z`, weiss)
      + [0, 1].map(j => `<rect class="fu-kf-s" style="--v:${f((v + j * b / welle - .75) * T)}s" x="${f(x)}" y="0" width="${b}" height="2.7" fill="url(#fu-kf-${j ? "r" : "l"})" opacity="0"/>`).join("") + (z ? "" : teil(i + 1)) + (i === 3 ? wappen : ""),
      i ? `--a:${grad(S * k * b)}deg;--v:${f((v - .5) * T)}s` : `--a:${grad(S * .6)}deg;--v:${f(-.75 * T)}s`); };
  return `<defs>${["l", "r"].map((k, j) => `<linearGradient id="fu-kf-${k}"><stop offset="0" stop-color="#5d4560" stop-opacity="${1 - j}"/><stop offset="1" stop-color="#5d4560" stop-opacity="${j}"/></linearGradient>`).join("")}</defs><g transform="translate(551.2 21.5)"><g class="fu-kf-boe">${teil(0)}</g></g>`; })();
const DOHLE = (x, y, g) => am(x, y, g, dreh("fu-kf-duck", 0, 0, kraehe({ farbe: "#4a4a55" })));

// ---------------------------------------------------------------- Imkerei
// Magazinbeute: zwei Zargen mit Griffmulde, Flugloch mit Anflugbrett, Blechdeckel. Sonne von rechts. offen = ohne Deckel, Waben von oben zu sehen
const beute = (x, farbe, offen) => { const s = misch(farbe, "#6f6070", .28), l = misch(farbe, "#fffaf0", .55), B = 1.26, o = 46.84;
  return F(rechteck(x + .1, o - .16, .2, .18) + rechteck(x + B - .3, o - .16, .2, .18), "#8b7565") + F(rechteck(x, o - 1.42, B, 1.28), farbe) + F(rechteck(x, o - 1.42, .3, 1.28) + rechteck(x + .3, o - .8, B - .3, .07) + rechteck(x + .44, o - 1.2, .42, .12) + rechteck(x + .44, o - .58, .42, .12), s) + F(rechteck(x + B - .16, o - 1.42, .16, 1.28) + rechteck(x + .3, o - .73, B - .3, .05), l)
    + F(rechteck(x + .28, o - .26, .74, .12), "#4f4540") + F(vieleck([x + .2, o - .14], [x + 1.1, o - .14], [x + 1.18, o - .02], [x + .1, o - .02]), "#c9a982")
    + (offen ? F(rechteck(x + .06, o - 1.47, B - .12, .09), "#8a6a48") + F(Array.from({ length: 5 }, (_, i) => rechteck(x + .14 + i * .22, o - 1.54, .1, .12)).join(""), "#d8b98c")
      : F(rechteck(x - .07, o - 1.64, B + .14, .24), "#c4c3c6") + F(rechteck(x - .07, o - 1.64, B + .14, .07), "#eceaea") + F(rechteck(x - .07, o - 1.46, B + .14, .06) + rechteck(x - .07, o - 1.57, .28, .17), "#a3a0a8")); };
// Biene: gestreifter Leib, zwei helle Flügel; g = Größe
const biene = (x, y, g, kl, stil) => `<g transform="translate(${x} ${y}) scale(${g})"><g class="${kl}" style="${stil}">` + F("M-.06-.06Q-.2-.3-.06-.32Q.06-.26.02-.06ZM.02-.06Q.06-.3.2-.26Q.24-.16.08-.05Z", "#fffdf8", `opacity=".85"`) + E(0, 0, .2, .12, "#d99a2b") + F("M-.11-.1h.07v.2h-.07ZM.02-.12h.07v.24h-.07ZM.14-.08Q.24 0 .14.08Z", "#3f3530") + `</g></g>`;
const IMKER = (() => { const punkte = (y, x1, x2) => `M${x1} ${y}H${x2}`;
  // Holzrähmchen mit Ohren: oben verdeckelter Honig, darunter offene Zellen, darauf vier Bienen
  const zellen = (ys, c, w) => `<g stroke-dasharray="0 .2">` + L(ys.map((y, i) => `M${i % 2 ? 1.84 : 1.74} ${y}H3.2`).join(""), c, w) + "</g>", wabe = F("M1.48-5.52H3.42V-3.86H1.48Z", "#a97c4e") + F("M3.26-5.52H3.42V-3.86H3.26Z", "#d3aa77") + F("M1.64-5.5H3.26V-4H1.64Z", "#d58f33") + zellen([-4.72, -4.56, -4.4, -4.24, -4.1], "#a9642a", .14)
    + F("M1.64-5.5H3.26V-4.86H3.02V-4.76H2.82V-4.86H2.42V-4.78H2.22V-4.68H1.82V-4.78H1.64Z", "#f0d08c") + zellen([-5.32, -5.16, -5, -4.88], "#dcb264", .12) + F("M2.96-5.5H3.26V-4H3.06Z", "#fbe7b5", 'opacity=".55"') + F("M1.1-5.72H3.8V-5.48H1.1Z", "#c69a68") + F("M1.1-5.56H3.8V-5.48H1.1Z", "#94693f")
    + F([[2, -4.5], [2.5, -4.3], [2.3, -4.74], [2.92, -4.5]].map(([x, y]) => kreis(x, y, .14, .1)).join(""), "#54392b") + F([[1.94, -4.57], [2.44, -4.37], [2.24, -4.81], [2.86, -4.57]].map(([x, y]) => kreis(x, y, .08, .055)).join(""), "#fff8ea");
  // der weiße Anzug braucht vor dem hellen Himmel eine kühle, kräftige Schattenseite
  const anzug = "#f4f0ec", hose = "#e6e1e1", mann = figur({ mantel: anzug, hose, schuh: "#8a7d6c", kopf: "hut", hut: "#d8bd86", haar: "#8b6f5c", haut: "#f2d3b6", armV: [1.66, -4], armH: [1.5, -4.7], schatten: false, inHandH: wabe }).replaceAll(imSchatten(anzug, .11), "#bab6c7").replaceAll(imSchatten(anzug, .17), "#a9a5b9").replaceAll(imSchatten(hose, .11), "#b0acbe").replaceAll(imSchatten(hose, .17), "#a19db2");
  const fuesse = [575.55, 577.3, 579.05, 580.95];
  return F(fuesse.map(x => kreis(x - .16, 47.92, .42, .1)).join(""), "#55536a", `opacity=".3"`) + F(fuesse.map(x => rechteck(x - .09, 47.05, .18, .84)).join("") + fuesse.map(x => rechteck(x - .2, 47.82, .4, .1)).join(""), "#8b6f57") + F(fuesse.map(x => rechteck(x + .03, 47.1, .06, .74)).join(""), "#c2a27d") + F("M575 46.84H581.55V47.06H575Z", "#d0b18d") + F("M575 47H581.55V47.13H575Z", "#987a5f")
    + beute(575.2, "#d8c294") + `<g transform="translate(.35 0)">`
    // Smoker auf dem linken Deckel: Kanne mit Tülle, Blasebalg
    + F("M575.3 45.22V44.72H575.72V45.22Z", "#8e97a1") + F("M575.6 45.22V44.72H575.72V45.22Z", "#c9ced3") + F("M575.28 44.74L575.5 44.46L575.9 44.4L575.74 44.74Z", "#7b848e") + F("M575.02 44.78L575.24 44.84V45.16L575.02 45.2Z", "#a5674a")
    + [0, 1].map(i => `<g class="fu-auf" style="--d:3.6s;--v:${f(-i * 1.8)}s;--x:.7px;--h:-1.5px;--o:.75"><path fill="#f4f0ee" d="M575.8 44.3q-.2-.16 0-.3q.1-.22.3-.1q.26 0 .2.22q.08.2-.16.24q-.2.1-.34-.06Z"/></g>`).join("")
    // der Deckel der offenen Beute lehnt am Nachbarkasten
    + F("M576.22 46.84L576.02 45.5L576.24 45.47L576.44 46.84Z", "#b3b1b7") + F("M576.2 45.47L576.26 45.46L576.46 46.84H576.4Z", "#eceaea") + "</g>"
    + beute(579.02, "#a9bac4", true)
    + am(577.62, 46.86, .78, mann + F(K("-.84,-5! 1.02,-5.02! 1.12,-4.4 .98,-3.9 .62,-3.56! .1,-3.46 -.46,-3.52! -.84,-3.86 -.96,-4.4"), "#7d7689", `opacity=".2"`) + F(K("-.84,-5! -.4,-4.9! -.56,-4.2 -.3,-3.5! -.46,-3.52! -.84,-3.86 -.96,-4.4"), "#7d7689", `opacity=".22"`) + L("M-.5-3.56Q.06-3.36.64-3.58", "#8d8697", .1))
    // die Ernte: eine Kiste mit drei Gläsern
    + F([580.52, 580.86, 581.2].map(x => rechteck(x, 46.2, .27, .4)).join(""), "#dc9f3c") + F([580.67, 581.01, 581.35].map(x => rechteck(x, 46.2, .09, .4)).join(""), "#f3cc79") + F([580.5, 580.84, 581.18].map(x => rechteck(x, 46.1, .31, .12)).join(""), "#f4efe6") + F("M580.44 46.42H581.54V46.84H580.44Z", "#b18a61") + F("M580.44 46.42H581.54V46.48H580.44ZM580.44 46.62H581.54V46.66H580.44Z", "#8d6a47")
    // eine sitzt auf dem Hut und lässt sich tragen
    + `<g class="fu-si-gast">` + biene(577.72, 42.26, .8, "", "") + "</g>"
    + [[580.9, 42.6, .55, 1, 4.6, 0], [579.5, 42, .5, 2, 5.8, -2], [580.95, 43.7, .5, 1, 5.2, -4], [579.3, 45, .5, 2, 4.1, -1.2], [580.1, 44.7, .55, 1, 6.3, -3.4], [579.7, 44.3, .45, 2, 4.9, -3]].map(([x, y, g, a, d, v]) => biene(x, y, g, `fu-si-flug${a}`, `--d:${d}s;--v:${v}s`)).join(""); })();

// ---------------------------------------------------------------- Hügel
// Windrad: konischer Turm, Gondel, drei verwundene Blätter mit roter Tageskennzeichnung. Die Nabe schaut leicht zur Seite (schmale Ellipse).
const blatt = (x, y, r, winkel, T) => winkel.map(w => { const c = Math.cos(w * Math.PI / 180), s = Math.sin(w * Math.PI / 180); return T.map(([b, ...p]) => b + p.map(([q, h]) => { const X = q, Y = -h * r; return `${f(x + X * c - Y * s)} ${f(y + X * s + Y * c)}`; }).join(" ")).join("") + "Z"; }).join("");
const windrad = ([x, h, r, d, v], steht) => { const u = huegelFern(x) + .25, y = f(u - h), k = r / 3.3;
  const ganz = [["M", [-.07 * k, 0]], ["L", [-.08 * k, .1]], ["C", [-.11 * k, .16], [-.1 * k, .2], [-.09 * k, .3]], ["L", [-.02, 1]], ["L", [.03, 1]], ["C", [.1 * k, .6], [.24 * k, .34], [.24 * k, .21]], ["C", [.22 * k, .14], [.1 * k, .1], [.08 * k, 0]]];
  const dunkel = [["M", [.01, .05]], ["L", [0, .9]], ["L", [.03, 1]], ["C", [.1 * k, .6], [.24 * k, .34], [.24 * k, .21]], ["C", [.22 * k, .14], [.1 * k, .1], [.08 * k, .03]]], ring = (a, b) => [["M", [-.07 * k, a]], ["L", [-.035, b]], ["L", [.06 * k + .02, b]], ["L", [.09 * k + .03, a]]];
  const W = steht ? [180, 300, 60] : [0, 120, 240], fl = F(blatt(x, y, r, W, ganz), "#dfe0e2") + F(blatt(x, y, r, W, dunkel), "#a9b0ba") + F(blatt(x, y, r, W, ring(.76, .88)), "#cd6a61");
  return F("M" + [[-.1, -.02], [.9, 0], [2, .06], [1.2, .22], [.2, .2]].map(([a, c]) => `${f(x - a)} ${f(huegelFern(x - a) + .2 + c)}`).join("L") + "Z", "#6f7f5d", `opacity=".22"`) + F(vieleck([x - .22 * k - .03, u], [x - .1 * k, y], [x + .1 * k, y], [x + .22 * k + .03, u]), "#a5acb6") + F(vieleck([x - .22 * k - .03, u], [x - .1 * k, y], [x - .02, y], [x - .04, u]), "#e3e3e4")
    + F(`M${f(x - .1)} ${f(y - .18 * k)}H${f(x + .62 * k)}Q${f(x + .72 * k)} ${f(y - .16 * k)} ${f(x + .7 * k)} ${f(y + .1 * k)}L${f(x + .6 * k)} ${f(y + .17 * k)}H${f(x - .1)}Z`, "#959da8") + F(rechteck(x - .1, y - .18 * k, .74 * k, .1 * k), "#dfe0e2")
    + `<g transform="translate(${f(x * .12)} 0) scale(.88 1)">${steht ? fl : dreh("fu-dreh", x, y, fl, `--d:${d}s;--v:${v}s`)}</g>` + E(x - .03, y, .17 * k, .19 * k, "#8f97a3") + E(x - .08, y - .05, .08 * k, .09 * k, "#eceae8"); };
// Industriekletterer am stehenden Rad: hängt im Sitzgurt am Blatt, Füße gegen das Blatt gestemmt
const KLETTERER = (() => { const x = 693.4, y = huegelFern(x) + .25 - 8.2; return dreh("fu-pendel", x + .12, y + .2, L(`M${f(x + .14)} ${f(y + .1)}L${f(x + .55)} ${f(y + 1.5)}V${f(y + 4.6)}`, "#7c5a4e", .09)
  + am(f(x + .55), f(y + 1.55), .5, L("M-.02.95L-.5 1.15L-.84.8M.04 1L-.4 1.45L-.84 1.2", "#3f4a5c", .2) + F(K("-.2,.14 .16,.06 .34,.36 .26,1 -.06,1.1 -.2,.7"), "#e08a3c") + F("M-.18.52L.32.46L.3.6L-.18.66Z", "#f6e7b0") + L("M.02.3L-.36.52L-.72.34", "#c9732c", .17) + E(.03, -.14, .2, .22, "#d9a982") + F("M-.24-.14Q-.22-.46.06-.46Q.3-.44.28-.12Q.02-.2-.24-.14Z", "#fbf7ee") + F("M.22.9h.24v.34h-.24Z", "#8a5a3c")), "--w:1.6deg;--d:3.4s"); })();
const SERVICE = hang(695, 697, .55, F("M-1-.8H.28L.66-.46L.94-.4V-.1H-1Z", "#f6f2ea") + F("M-1-.3H.94V-.1H-1Z", "#c9c9cf") + F("M.1-.7H.26L.54-.42H.1Z", "#7f8b9b") + F("M-1-.56H-.02V-.44H-1Z", "#e08a3c") + F(kreis(-.58, -.1, .15) + kreis(.52, -.1, .15), "#4b4a50"));

// Hirsch: kräftiger Leib, Mähne am Träger, trockene Läufe mit deutlichem Sprunggelenk. Hals und Kopf drehen sich in zwei Gelenken.
const HIRSCH = (() => { const D = c => misch(c, "#eadccf", .15), g = D("#96714f"), s = D("#7c5a42"), fern = D("#6f5343"), l = D("#bd997a"), maehne = D("#70503d"), zotte = D("#8a664b"), geweih = D("#6a5343"), geweihFern = misch(geweih, "#f3e2d6", .42);
  const hinten = (dx, c) => F(K(`${f(-1.36 + dx)},-1.72 ${f(-.95 + dx)},-1.95 ${f(-.62 + dx)},-1.5 ${f(-.8 + dx)},-1.1 ${f(-1.02 + dx)},-.8 ${f(-.98 + dx)},-.42 ${f(-.96 + dx)},-.1 ${f(-.84 + dx)},0! ${f(-1.14 + dx)},0! ${f(-1.13 + dx)},-.42 ${f(-1.22 + dx)},-.84 ${f(-1.14 + dx)},-1.1 ${f(-1.4 + dx)},-1.4`), c), vorn = (dx, c) => F(K(`${f(.56 + dx)},-1.6 ${f(1.08 + dx)},-1.6 ${f(1.04 + dx)},-1.1 ${f(.9 + dx)},-.78 ${f(.9 + dx)},-.42 ${f(.91 + dx)},-.1 ${f(1.02 + dx)},0! ${f(.74 + dx)},0! ${f(.77 + dx)},-.42 ${f(.74 + dx)},-.78 ${f(.66 + dx)},-1.12`), c);
  // Geweih: Die Stangen laden nach hinten und außen aus und schwingen oben wieder nach vorn; je Stange Augspross, Mittelspross und Krone
  const stange = (d, sprossen, c, w) => `<g fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="${w}" d="${pfad(d)}"/><path stroke-width="${f(w * .68)}" d="${pfad(sprossen)}"/></g>`;
  const nah = stange("M1.34-3.5C1.2-3.78 .62-3.9 .42-4.36C.24-4.8 .44-5.14 .66-5.4", "M1.24-3.66C1.5-3.72 1.74-3.84 1.78-4.14M.5-4.2C.8-4.2 1.04-4.34 1.08-4.66M.5-5.18C.3-5.3 .2-5.44 .2-5.66M.66-5.4C.66-5.56 .62-5.66 .56-5.8M.62-5.36C.8-5.38 .98-5.46 1.06-5.64", geweih, .16);
  const weit = stange("M1.56-3.54C1.6-3.86 1.98-4 2.1-4.4C2.2-4.76 2.06-5 1.92-5.22", "M1.64-3.76C1.96-3.68 2.2-3.76 2.34-4M2.1-4.34C2.34-4.36 2.54-4.5 2.58-4.76M1.92-5.22C1.8-5.34 1.72-5.44 1.72-5.6M1.96-5.16C2.08-5.3 2.2-5.38 2.24-5.58", geweihFern, .13);
  const kopf = weit + F(K("1.5,-3.5! 1.72,-3.82 1.8,-3.66 1.66,-3.4"), s) + F(K("1.16,-3.2 1.24,-3.5 1.5,-3.6 1.8,-3.44 2.2,-3.2 2.36,-3.04 2.32,-2.88 2.02,-2.84 1.66,-2.82 1.3,-2.76"), g) + F(K("1.3,-2.94 1.7,-3.06 2.3,-2.94 2.3,-2.87 2.02,-2.83 1.66,-2.81 1.32,-2.72"), D("#d3b89f")) + F(K("2.24,-3.14 2.38,-3.04 2.34,-2.94 2.2,-3.02"), "#4b3f41") + E(1.68, -3.28, .055, .06, "#2c2a2e")
    + nah + dreh("fu-hi-ohr", 1.3, -3.4, F(K("1.36,-3.36! 1.06,-3.56 .74,-3.56 .9,-3.36 1.2,-3.24!"), g) + F(K("1.24,-3.38 1.04,-3.49 .86,-3.49 .98,-3.38"), D("#dcc3ae")));
  // Träger mit zottiger Mähne an Kehle und Brust
  const hals = dreh("fu-hi-hals", .84, -1.86, F(K(".5,-2.1 .76,-2.5 .98,-2.95 1.12,-3.34 1.46,-3.5 1.72,-3.2 1.66,-2.86 1.62,-2.4 1.48,-1.9 1.12,-1.42 .78,-1.5 .6,-1.74"), g)
    + F(K("1.3,-2.98 1.62,-2.96! 1.7,-2.72 1.66,-2.58! 1.84,-2.4 1.74,-2.24! 1.88,-2.02 1.72,-1.9! 1.78,-1.66 1.58,-1.62! 1.56,-1.36 1.38,-1.42! 1.24,-1.16 1.12,-1.34! .96,-1.3 .9,-1.5 1.06,-1.9 1.14,-2.4"), maehne) + F(K("1.24,-2.9! 1.42,-2.7 1.34,-2.5! 1.5,-2.3 1.36,-2.1! 1.42,-1.84 1.24,-1.72! 1.2,-1.5 1.02,-1.46! .8,-1.8 1,-2.3"), zotte) + dreh("fu-hi-kopf", 1.4, -3.14, kopf));
  // liegt über dem Halsgelenk und verbindet Rücken und Hals in jeder Haltung
  const schulter = F(K("-.3,-2.12 .3,-2.17 .78,-2.28 1.12,-2.12 1.24,-1.78 1.14,-1.42 .9,-1.16 .5,-1.14 .1,-1.3"), g) + F(K(".46,-1.9 .8,-1.96 1.02,-1.7 1.02,-1.36 .84,-1.16 .9,-1.5 .76,-1.78"), s);
  const rotkehl = `<g class="fu-hi-vogel">` + F("M-.18-.06L-.4.04L-.36.09L-.1.05Z", "#85705e") + E(0, 0, .2, .16, "#8d7862") + F(K("-.02,.02 .06,-.14 .2,-.14 .22,.02 .1,.14"), "#dd7f45") + F("M.2-.1L.32-.06L.2-.03Z", "#4b4038") + E(.13, -.1, .025, .025, "#2c2a2e") + `<g class="fu-hi-flug"><g class="fu-schlag" style="--d:.12s">${F("M.06-.06L-.1-.5Q-.3-.44-.34-.24L-.14-.02Z", "#6f5d4c")}</g></g></g>`;
  const hauch = [0, 1].map(i => `<g transform="translate(2.42 -3)"><g class="fu-hi-hauch" style="--v:${f(i * 1.5 - 13)}s">` + F("M-.05.05C-.1-.2.16-.3.28-.18C.42-.42.84-.34.84-.06C1.08 0 1.02.34.76.3C.6.5.3.42.24.24C.08.28-.06.2-.05.05Z", "#fff", `opacity=".9"`) + F("M.1.14C.3.2.5.08.62.16C.8.18.9.1.98.1C1 .26.9.32.76.3C.6.5.3.42.24.24Z", "#dcd6de", `opacity=".8"`) + "</g></g>").join("");
  return E(.1, .04, 1.8, .15, "#77829c", `opacity=".24"`) + hinten(.26, fern) + vorn(-.24, fern) + pendel(-1.36, -1.86, F(K("-1.26,-1.98 -1.48,-1.86 -1.56,-1.5 -1.4,-1.46 -1.24,-1.66"), s), 7, 1.9)
    + F(K("-1.4,-1.7 -1.28,-2.04 -.9,-2.18 -.3,-2.12 .3,-2.16 .78,-2.26 1.16,-2.02 1.2,-1.6 .98,-1.3 .4,-1.14 -.3,-1.2 -.8,-1.34 -1.2,-1.24"), g) + F(K("1.18,-1.6 .98,-1.3 .4,-1.13 -.3,-1.19 -.84,-1.34 -.3,-1.48 .4,-1.44"), s) + F(K("-1.26,-2 -.9,-2.16 -.3,-2.11 .3,-2.15 .6,-2.2 .2,-1.98 -.5,-1.96 -1,-1.98"), l) + F(K("-1.4,-1.74 -1.3,-1.98 -1.06,-1.9 -1.1,-1.54 -1.3,-1.36"), D("#e6d3bf"))
    + hinten(0, g) + vorn(0, g) + F("M-1.14 0L-1.12-.14H-.95L-.84 0ZM.74 0L.77-.14H.91L1.02 0Z", "#4b3f41") + hals + schulter + hauch + rotkehl; })();

// Rucksack mit Deckelfach und gerollter Matte, hinten an der Figur (Blick nach rechts)
const rucksack = (c, rolle) => (rolle ? F("M-1.3-3.95Q-1.4-4.34-1-4.34Q-.6-4.34-.66-3.95Z", rolle) : "") + F("M-.4-3.94H-.9Q-1.38-3.9-1.4-3.2L-1.34-2.24H-.5Z", c) + F("M-.86-3.05H-1.36Q-1.6-3-1.56-2.6Q-1.5-2.3-.86-2.4Z", misch(c, "#3c3550", .3)) + F("M-.4-3.96H-.9Q-1.36-3.94-1.38-3.36H-.5Z", misch(c, "#fff3e2", .25));
// Wanderstock an der Hand: schwingt mit dem Arm, Spitze vor dem Fuß
const stock = L("M.66-2.62L1.5-.16", "#6d6a72", .24) + L("M.66-2.62L.6-2.8", "#3f3b42", .26);

// Schaf: Vlies aus vielen Bögen, dunkler Kopf, schlanke Beine. kopf: 0 schaut, 1 grast. Sonne von links.
const VLIES = (() => { const n = 12, p = Array.from({ length: n }, (_, i) => { const w = i / n * 2 * Math.PI, e = 1 + .06 * Math.sin(i * 2.4); return [Math.cos(w) * 1.02 * e, -1.16 + Math.sin(w) * .58 * e]; });
  return `M${f(p[0][0])} ${f(p[0][1])}` + p.map((_, i) => { const [x, y] = p[(i + 1) % n], [a, b] = p[i], r = Math.hypot(x - a, y - b) * .58; return `A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y)}`; }).join("") + "Z"; })();
// Das weiße Schaf steht einmal als Vorlage da (Leib und Kopf), die Herde besteht aus Abbildern; Blick nach links = eigene Lichtkante.
const schafleib = (farbe, haut, hinten, sch, li) => F("M-.78-.8H-.56L-.6 0H-.76ZM.4-.8H.62L.6 0H.44Z", hinten) + F("M-.5-.7H-.3L-.34 0H-.48ZM.68-.75H.88L.86 0H.72Z", haut) + F(VLIES, farbe) + F(K("-1,-1 -.5,-.84 .1,-.96 .7,-.84 1.02,-1.12 .94,-.72 .5,-.56 0,-.6 -.5,-.54 -.9,-.72"), sch) + F(K("-.66,-1.5 -.3,-1.72 .2,-1.72 .6,-1.54 .2,-1.5 -.2,-1.5"), li);
const schafkopf = (farbe, haut, auge) => F(K(".84,-1.5 1.1,-1.86 1.4,-1.86 1.56,-1.6 1.76,-1.24 1.68,-1.06 1.44,-1.08 1.16,-1.24 .9,-1.2"), haut) + F(K("1.16,-1.66! .84,-1.66 .74,-1.48 .96,-1.46"), misch(haut, "#e3c9b6", .25)) + F(K(".74,-1.5 .86,-1.84 1.18,-2.02 1.4,-1.88 1.24,-1.7 1.1,-1.4 .9,-1.2"), farbe) + E(1.38, -1.58, .05, .06, auge);
const SCHAFVORLAGE = `<defs><g id="fu-schafleib">${schafleib("#f5f0e6", "#665a52", "#544943", "#d3cac4", "#fffdf8")}</g><g id="fu-schafkopf">${schafkopf("#f5f0e6", "#665a52", "#241f20")}</g></defs>`;
const SCHWARZ = [schafleib("#57504f", "#34302f", "#2f2b2b", "#3c3736", "#756d69"), schafkopf("#57504f", "#34302f", "#e9dfd0")];
const schaf = ([x, dy, s, grast, v, art]) => { const g = (.56 + dy * .035) * (art === "lamm" ? .6 : 1), [leib, kopf] = art === "schwarz" ? SCHWARZ : [`<use href="#fu-schafleib"/>`, `<use href="#fu-schafkopf"/>`];
  const tier = leib + dreh(grast ? "fu-sc-gras" : "fu-sc-schau", .8, -1.3, kopf, `--v:${v}s`);
  return `<g transform="translate(${f(x)} ${f(huegelFern(x) + dy)}) scale(${f(g * s)} ${f(g)})">` + E(0, .02, 1.2, .14, "#5f6f4a", `opacity=".3"`) + (art === "lamm" ? `<g class="fu-huepf" style="--d:3.6s;--v:-.9s;--h:-1.1px;--x:.5px">${tier}</g>` : tier) + "</g>"; };

// Kleine Leute fürs Weite: Rumpf, Kopf, Helm oder Hut – wenige Flächen, Füße bei (0, 0), rund 5 hoch, Blick nach rechts
const mini = ({ jacke, hose = "#565a66", hut = "#f4ead4", arm = "", haut = "#dcae88", weste }) => F("M-.5-2.3H.5L.56-.16H.12L0-1.7L-.14-.16H-.6Z", hose) + F("M-.62 0V-.24H-.1V0ZM.1 0V-.24H.56L.74 0Z", TINTE) + F(K("-.66,-3.6 -.24,-4 .3,-3.98 .66,-3.5 .62,-2.1 0,-2 -.64,-2.1"), jacke) + F(K("-.66,-3.6 -.24,-4 -.1,-3.2 -.2,-2.02 -.64,-2.1"), misch(jacke, "#4a4058", .24)) + (weste ? F("M-.64-2.9H.64V-2.6H-.64Z", weste) : "")
  + E(.08, -4.5, .5, .55, haut) + F("M-.5-4.5Q-.56-5.24.08-5.24Q.62-5.2.62-4.72L.86-4.6V-4.5H-.5Z", hut) + arm;

// ---------------------------------------------------------------- Weinlese
// Rebzeilen im Drahtrahmen, quer zum Hang. Zwei verschiedene Stücke Laubwand (4,2 breit) stehen als Vorlage da und wechseln sich ab, auch
// gespiegelt; die Zeile ist geschert statt gedreht, damit Pfähle und Stämmchen senkrecht bleiben.
const LAUB = (id, B, traube, rostig) => { const fl = (x, y, r) => `M${f(x - r)} ${f(y)}q${f(r * .5)} ${f(-r * 1.1)} ${f(r * 1.1)} ${f(-r * .8)}q${f(r)} ${f(r * .1)} ${f(r * .7)} ${f(r * .8)}q${f(-r * .9)} ${f(r * .9)} ${f(-r * 1.8)} 0Z`;
  // B: je Stock [Breite bis, Scheitelhöhe, Unterkante, Blattgröße]
  let a = 0, oben = "M-.04-.36V-.9", unten = "", stamm = "", licht = "", tief = ""; B.forEach(([b, h, u, r], i) => { const m = (a + b) / 2, e = i === B.length - 1; oben += `Q${f(m)} ${-h} ${f(e ? b + .04 : b)} ${e ? -.9 : f(-h * .68)}`; unten = `Q${f(m)} ${-u} ${f(i ? a : -.04)} -.36` + unten; stamm += `M${f(m)} 0V-.4`; licht += fl(m - .16, -h * .74, r); tief += fl(m + .24, -u - .26, r * .9); a = b; });
  return `<g id="${id}">` + L("M.06 0V-1.24", "#a89684", .12) + L(stamm, "#978473", .11) + F(oben + "V-.36" + unten + "Z", "#b9b37d") + F(tief, "#9d9a68") + F(licht, "#d5cb94") + F(rostig.map(p => fl(...p)).join(""), "#d2a47c") + F(traube.map(([x, y]) => kreis(x, y, .14, .17) + kreis(x + .05, y + .17, .08, .1)).join(""), "#7d5a82") + "</g>"; };
const REBE = "<defs>" + LAUB("fu-rebe", [[1.2, 1.3, .22, .32], [1.9, 1.02, .34, .2], [3.2, 1.42, .16, .34], [4.2, 1.16, .28, .24]], [[.5, -.3], [.78, -.24], [1.02, -.34], [3.5, -.28]], [[2.3, -.56, .24]])
  + LAUB("fu-rebe2", [[.8, 1.08, .3, .22], [2.2, 1.34, .2, .36], [3.3, 1.14, .3, .24], [4.2, 1.4, .2, .28]], [[2.5, -.26], [2.76, -.34]], [[.5, -.6, .2], [3.7, -.62, .28]]) + "</defs>";
// Streifen am Hang, läuft an beiden Enden spitz aus
const streifen = (x1, x2, d, b, farbe, o) => { const P = [0, .12, .5, .88, 1].map(t => x1 + (x2 - x1) * t), h = [0, .9, 1, .9, 0]; return F("M" + P.map((x, i) => `${f(x)} ${f(huegelFern(x) + d - b * h[i] * .5)}`).join("L") + "L" + P.map((x, i) => `${f(x)} ${f(huegelFern(x) + d + b * h[i] * .5)}`).reverse().join("L") + "Z", farbe, `opacity="${o}"`); };
// Reihe: w = Abfolge der Stücke (groß geschrieben = gespiegelt). Schräge Endpfähle mit Ankerdraht, schmaler Schatten, davor ein Streifen Erde
const rebzeile = (x1, dy, h, w, o) => { const n = w.length, W = n * 4.2, x2 = x1 + W * h, a = huegelFern(x1) + dy, b = huegelFern(x2) + dy, ende = (x, s) => `M${f(x)} .04L${f(x - s * .34)}-1.34M${f(x - s * .32)}-1.26L${f(x - s * 1.1)} .06`;
  return streifen(x1 - 1.4 * h, x2 + 1.4 * h, dy + .3 * h, .9 * h, "#d8c6a0", .75) + `<g opacity="${o}" transform="matrix(${f(h)} ${f((b - a) / (x2 - x1) * h)} 0 ${f(h)} ${f(x1)} ${f(a)})">` + F(`M-.7.02Q${f(W / 2)}-.16 ${f(W + .7)}.02Q${f(W / 2)}.5-.7.02Z`, "#8f9468", `opacity=".55"`) + L(ende(-.04, 1) + ende(W + .04, -1), "#a08a74", .1)
    + [...w].map((c, i) => `<use href="#fu-rebe${/b/i.test(c) ? 2 : ""}"${c < "a" ? ` transform="translate(${f((i + 1) * 4.2)} 0) scale(-1 1)"` : i ? ` x="${f(i * 4.2)}"` : ""}/>`).join("") + "</g>"; };
// Schmalspurschlepper mit Kelterwagen, Blick nach rechts
const SCHLEPPER = `<g class="fu-wipp" style="--d:.2s;--h:-.04px">` + L("M-.5-.5H.3", "#5f564c", .12) + F("M-2.3-1.16H-.44L-.56-.42H-2.18Z", "#b98d5f") + F("M-2.3-1.16H-.44L-.46-1H-2.28Z", "#dbb788") + F("M-2.24-.7H-.52L-.56-.42H-2.18Z", "#94704c") + F("M-2.22-1.1Q-2.2-1.34-1.94-1.34Q-1.8-1.52-1.58-1.44Q-1.36-1.6-1.16-1.44Q-.9-1.5-.8-1.32Q-.56-1.32-.52-1.1Z", "#7c5480") + F([[-1.94, -1.24], [-1.66, -1.36], [-1.36, -1.3], [-1.1, -1.38], [-.84, -1.22], [-1.5, -1.2]].map(([x, y]) => kreis(x, y, .07)).join(""), "#a987ab")
  + am(.42, -.62, .3, mini({ jacke: "#5f7fa6", hose: "#4d5563", hut: "#e3cd9a", arm: L("M.1-3.3L.8-2.7L1.5-2.9", "#5f7fa6", .42) })) + F("M.02-.98H.26V-.52H.02Z", "#4b454b") + L("M.1-.9V-2.5H.3", "#6f6a70", .09)
  + F("M.1-.78Q.5-1.06.86-.84L.92-1.14H1.9Q2.1-1.1 2.12-.84V-.44H.1Z", "#c9404a") + F("M.92-1.14H1.9Q2.1-1.1 2.12-.94H.9Z", "#e3817c") + F("M.1-.56H2.12V-.4H.1Z", "#97303d") + F("M1.96-.84H2.13V-.52H1.96Z", "#8d8a90") + L("M1.5-1.1V-1.86L1.62-1.94", "#6f6a70", .11) + L("M.96-1.16L.84-1.5", "#4b454b", .09)
  + F(kreis(-1.4, -.28, .3), "#4a464b") + F(kreis(-1.4, -.28, .14), "#cfc4b4") + F(kreis(.44, -.5, .52), "#4a464b") + F(kreis(.44, -.5, .28), "#d9b04e") + F(kreis(.44, -.5, .1), "#8a7440") + F(kreis(1.72, -.27, .28), "#4a464b") + F(kreis(1.72, -.27, .14), "#d9b04e") + "</g>"
  + [0, 1].map(i => `<g class="fu-auf" style="--d:2.2s;--v:${f(-i * 1.1)}s;--x:-1px;--h:-1.3px;--o:.7">` + F("M1.5-2q-.14-.16.06-.28q.12-.18.28-.04q.2.04.12.2q0 .18-.2.16q-.16.1-.26-.04Z", "#efebea") + "</g>").join("");
const LESE = (() => { const leser = (x, dy, g, o) => am(x, huegelFern(x) + dy, g, figur({ hose: "#6a6672", schatten: false, ...o, beine: "" }));
  // Bütte: schmaler, hoher Rückenkorb, bis oben voll
  const buette = F(K("-.5,-4.5! -1.66,-4.66! -1.42,-2.3! -.56,-2.2!"), "#b58a5c") + F(K("-1.3,-4.6! -1.66,-4.66! -1.42,-2.3! -1.18,-2.26!"), "#d9b384") + F(K("-.5,-4.5! -.8,-4.54! -.78,-2.22! -.56,-2.2!"), "#8f6a48") + L("M-1.6-4.06L-.52-3.94M-1.48-2.84L-.56-2.74", "#7f7a78", .1) + F([[-1.5, -4.74], [-1.18, -4.86], [-.86, -4.78], [-.62, -4.62], [-1.3, -4.66]].map(([x, y]) => kreis(x, y, .22)).join(""), "#7a5080") + F(kreis(-1.5, -4.84, .09) + kreis(-1.14, -4.96, .09), "#ab8aae") + F(K("-1.02,-4.94 -.84,-5.26 -.62,-5.1 -.78,-4.86"), "#a7a052");
  return REBE + hang(678, 697, .2, `<g class="fu-wl-fahrt">${SCHLEPPER}</g>`) + rebzeile(679.2, 1.95, .8, "abBA", .82)
    + leser(683.6, 4.42, .5, { mantel: "#f1e8d8", kopf: "hut", hut: "#ead9ae", haar: "#7d5a42", armV: [.97, -3.03], klV: "fu-wl-nasch", armH: [.9, -2.5], inHand: F(kreis(1.06, -3.1, .15) + kreis(.94, -3, .12), "#7a4a78") })
    + rebzeile(677.6, 4.5, .94, "BaAb", .92) + `<g class="fu-wl-traeger">` + leser(690.4, 7.3, .53, { mantel: "#5f86ae", kopf: "dutt", haar: "#d9b16a", hinten: buette, armV: [.34, -3.3] }) + "</g>" + rebzeile(675.8, 7.5, 1.1, "aBbAb", 1); })();

// ---------------------------------------------------------------- Kran
// Obendreher: Gittermast, Drehkranz, Kabine, Turmspitze mit Abspannung, Ausleger mit Laufkatze, Gegenausleger mit Ballast. Der Ausleger
// dreht sich (waagerecht verkürzt), die Last wandert im gleichen Takt mit und bleibt dabei unverzerrt.
const KRAN = (() => { const g = "#c79f52", s = "#a88548", h = "#e6c987", X = 586, oben = 35.2; let zick = "", stufen = "";
  for (let y = 55, i = 0; y > oben + .2; y -= 1.14, i++) { zick += `M${i % 2 ? 586.42 : 585.58} ${f(y)}L${i % 2 ? 585.58 : 586.42} ${f(y - 1.14)}`; stufen += `M585.58 ${f(y)}H586.42`; }
  const gitter = (a, b, n, u, o) => { let d = ""; const w = (b - a) / n; for (let i = 0; i < n; i++) d += `M${f(a + i * w)} ${u}L${f(a + (i + .5) * w)} ${o}L${f(a + (i + 1) * w)} ${u}`; return d; };
  const mast = L(zick + stufen, s, .1) + L("M585.55 55V35.2", s, .17) + L("M586.45 55V35.2", h, .17);
  const ausleger = L(gitter(586.5, 597.4, 11, 34.5, 33.72) + gitter(581.4, 585.6, 4, 34.5, 34.02), s, .09) + L("M581 34.5H598.1M587 33.72H597.5L598.1 34.5M581.4 34.02H585.6", g, .17) + L("M586 31.6L581.6 34.02M586 31.6L591.4 33.72M586 31.6L595.4 33.72", s, .08)
    + F("M585.56 34.5L585.9 31.5H586.1L586.44 34.5Z", g) + F("M586 31.5H586.1L586.44 34.5H586.1Z", h) + L("M585.7 33.4H586.3M585.78 32.6H586.22", s, .09)
    + F("M581.1 34.5H582.9V36H581.1Z", "#aaa4a2") + F("M581.68 34.5H581.76V36H581.68ZM582.28 34.5H582.36V36H582.28ZM581.1 35.8H582.9V36H581.1Z", "#87818a") + F("M582.9 34.5H582.66V36H582.9Z", "#c9c3bd")
    + F("M586.5 34.5H587.8L588 35.28V36.06H586.5Z", "#d3ae63") + F("M586.96 34.78H587.6L587.76 35.3V35.62H586.96Z", "#8fa3b4") + F(kreis(587.3, 35.2, .15) + "M587.08 35.62Q587.1 35.34 587.32 35.34Q587.54 35.36 587.54 35.62Z", "#55504f") + F("M586.5 35.86H588V36.06H586.5Z", s);
  // Die Last: eine große Holzletter – spiegelverkehrt, wie es sich für den Druck gehört
  const letter = F("M592.62 41H594.5V43.2H592.62Z", "#c8a27a") + F("M594.5 41L594.78 40.84V43L594.5 43.2Z", "#e6c9a2") + F("M592.62 41L592.9 40.84H594.78L594.5 41Z", "#f0dcbc") + F("M592.62 41H592.78V43.2H592.62ZM592.78 43.04H594.5V43.2H592.78Z", "#a98460")
    + F("M594.28 41.24V42.94H593.5C592.66 42.94 592.72 42.1 593.2 42.04C592.82 41.92 592.84 41.24 593.5 41.24ZM593.9 41.54H593.58C593.3 41.54 593.3 41.92 593.58 41.92H593.9ZM593.9 42.22H593.54C593.2 42.22 593.2 42.64 593.54 42.64H593.9Z", "#b43c46", `fill-rule="evenodd"`);
  const haken = F("M593.46 39.3h.48v.42h-.48Z", g) + L("M593.7 39.7V39.9M593.7 39.9L592.84 40.92M593.7 39.9L594.6 40.9", "#7c746f", .08);
  return mast + F("M585.36 34.5H586.64V35.3H585.36Z", s) + F("M585.36 34.5H586.64V34.66H585.36Z", h) + `<g class="fu-bk-dreh" style="transform-box:view-box;transform-origin:586px 34px">${ausleger}</g>` + `<g transform="translate(-2.3 0)"><g class="fu-bk-weg"><g transform="translate(593.7 0)">` + F("M-.5 34.5H.5V34.76H-.5Z", "#7c746f") + `</g>` + dreh("fu-pendel", 593.7, 34.7, dreh("fu-bk-seil", 593.7, 34.7, L("M593.56 34.7V39.4M593.84 34.7V39.4", "#857c77", .07)) + `<g class="fu-bk-last">${haken}${letter}</g>`, "--w:1.5deg;--d:2.9s") + "</g></g>"
    + `<circle class="fu-blink" style="--d:1.3s" cx="586" cy="31.35" r=".17" fill="#d9574d"/>`; })();
// Rohbau rechts neben dem Mast: drei Decken auf Stützen, oben wartet einer mit erhobenem Arm auf die Last
const ROHBAU = F("M588.5 46.2H596.1V55H588.5Z", "#c9bcba") + F([46.2, 48.7, 51.2].map(y => rechteck(588.2, y, 8.2, .42)).join(""), "#e6dcd2") + F([46.62, 49.12, 51.62].map(y => rechteck(588.5, y, 7.6, .5)).join(""), "#a99ca1") + F([46.56, 49.06, 51.56].map(y => rechteck(588.2, y, 8.2, .1)).join(""), "#b9aeb0") + F([588.5, 590.9, 593.3, 595.7].map(x => rechteck(x, 46.68, .36, 2.02) + rechteck(x, 49.18, .36, 2.02) + rechteck(x, 51.68, .36, 3.3)).join(""), "#e6dcd3") + F([588.5, 590.9, 593.3, 595.7].map(x => rechteck(x + .24, 46.68, .12, 2.02) + rechteck(x + .24, 49.18, .12, 2.02) + rechteck(x + .24, 51.68, .12, 3.3)).join("") + [46.2, 48.7, 51.2].map(y => rechteck(596.1, y, .3, .42)).join(""), "#fdf1df") + F(rechteck(589.3, 49.62, 1.4, 1.58) + rechteck(591.8, 47.12, 1.3, 1.58), "#a99ca1")
  + L("M588.62 46.2V45.3M588.86 46.2V45.4M593.4 46.2V45.3M593.62 46.2V45.45M595.8 46.2V45.2M596 46.2V45.36", "#a5705c", .09)
  + am(589.5, 46.2, .36, mini({ jacke: "#dd8440", weste: "#f6ecc0", hut: "#f3ead8", arm: "" }) + dreh("fu-bk-wink", .3, -3.6, L("M.3-3.6L1.1-4.3L1.2-5.3", "#dd8440", .42) + E(1.2, -5.5, .2, .22, "#dcae88")));

const ZAUN = F("M583.4 53.3H597.6V55.3H583.4Z", "#d9c4a2") + F("M583.4 53.3H597.6V53.5H583.4ZM583.4 54.5H597.6V54.66H583.4Z", "#eddfc6") + F(Array.from({ length: 8 }, (_, i) => rechteck(585.1 + i * 1.7, 53.3, .1, 2)).join(""), "#b39a78");

export default [
  // Winter: Der Schornstein raucht aus seinem Tonaufsatz (so kommt der Rauch auch aus der Schneehaube) – bauschig aufsteigend, vom Wind abgelenkt. Drei Spatzen rücken an die warmen Steine heran
  { n: "schornsteinrauch", ort: "stadt", platz: "dach-l3", zeit: "w", wetter: "sbn",
    bild: RAUCH.map(ballen).join("") + F("M579.28 45.8L579.36 45.36H580.06L580.14 45.8Z", "#c9a392") + F("M579.84 45.36H580.06L580.14 45.8H579.9Z", "#e3c6b6") + F("M579.43 45.42L579.48 44.72H579.94L579.99 45.42Z", "#c98a72") + F("M579.8 45.42V44.72H579.94L579.99 45.42Z", "#e6b59d") + F("M579.42 44.66H580V44.8H579.42Z", "#b0745f") + E(579.71, 44.67, .24, .05, "#5b4a50") + spatz(578.66, 47.04, .64) + `<g class="fu-sr-rueck2">${spatz(577.74, 47.04, .61)}</g><g class="fu-sr-rueck1">${spatz(576.72, 47.04, .64)}</g>`,
    css: `.fu-sr-zug{animation:fu-sr-zug 9.9s linear var(--v,0s) infinite}@keyframes fu-sr-zug{0%{transform:translate(579.7px,44.6px) scale(.3);opacity:0}2%{opacity:1}20%{transform:translate(579.9px,43.1px) scale(calc(.86*var(--g)))}48%{transform:translate(calc(580.9px + var(--b)*.4),40.8px) scale(calc(1.3*var(--g)));opacity:1}74%{transform:translate(calc(582.9px + var(--b)*.7),38.5px) scale(calc(1.66*var(--g)));opacity:.66}100%{transform:translate(calc(585.8px + var(--b)),36.7px) scale(calc(1.95*var(--g)));opacity:0}}
.fu-sr-rueck1{animation:fu-sr-rueck1 9s ease-in-out infinite}@keyframes fu-sr-rueck1{0%,20%{transform:translate(-1.5px,0)}22.5%{transform:translate(-1.26px,-.24px)}25%,31%{transform:translate(-1.02px,0)}33.5%{transform:translate(-.76px,-.22px)}36%,42%{transform:translate(-.5px,0)}44.5%{transform:translate(-.22px,-.2px)}47%,90%{transform:translate(.08px,0)}92%{transform:translate(-.32px,-.4px)}94%{transform:translate(-.7px,0)}97%{transform:translate(-1.12px,-.36px)}100%{transform:translate(-1.5px,0)}}
.fu-sr-rueck2{animation:fu-sr-rueck2 9s ease-in-out infinite}@keyframes fu-sr-rueck2{0%,45%{transform:translate(0,0)}49%,90%{transform:translate(.14px,0)}100%{transform:translate(0,0)}}
.fu-sr-lid{transform-box:fill-box;transform-origin:50% 60%;animation:fu-sr-lid 4.7s linear infinite}@keyframes fu-sr-lid{0%,94%,100%{transform:scale(1,1)}96%,98%{transform:scale(1,.1)}}`,
    // im Kalender steht das verschneite Walmdach vor einem kühlen Winterhimmel
    kalender: { hinter: WALM(true) + KAMIN, css: `svg.k-band:has(.fu-schornsteinrauch)>rect{fill:#cfd8e0}` } },
  // Die Stadtfahne weht auf der Kuppel: Die Welle läuft vom Mast nach außen, in Flauten sinkt das Tuch. Daneben auf dem Kreuz eine Dohle
  { n: "kuppelfahne", ort: "stadt", platz: "dach-kuppel", wetter: "sbr",
    bild: L("M551.1 29V21.1", "#857b78", .2) + L("M551.15 29V21.2", "#cfc6bf", .07) + L("M550.55 28.62H551.1M550.3 27.95L551.1 27.72", "#857b78", .18) + F("M550.4 28.4H550.72V28.84H550.4ZM550.98 28.44H551.24V28.8H550.98ZM550.98 27.54H551.24V27.9H550.98ZM550.1 27.74L550.42 27.66L550.52 28.04L550.2 28.14Z", "#6b625f") + F(kreis(551.1, 21, .2), "#c99b3f") + F(kreis(551.16, 20.94, .09), "#f3dc9c") + FAHNE + DOHLE(549.45, 25.17, .42),
    css: `.fu-kf-w{animation:fu-kf-w .85s ease-in-out var(--v) infinite alternate}@keyframes fu-kf-w{from{transform:skewY(calc(var(--a)*-1))}to{transform:skewY(var(--a))}}
.fu-kf-s{animation:fu-kf-s .85s ease-in-out var(--v) infinite alternate}@keyframes fu-kf-s{from{opacity:0}to{opacity:.3}}
.fu-kf-boe{transform-box:view-box;transform-origin:0 0;animation:fu-kf-boe 12s ease-in-out infinite}@keyframes fu-kf-boe{0%,50%{transform:skewY(0deg) scale(1,1)}66%{transform:skewY(19deg) scale(.86,1)}74%{transform:skewY(15deg) scale(.88,1)}88%,100%{transform:skewY(0deg) scale(1,1)}}
.fu-kf-duck{animation:fu-kf-duck 12s ease-in-out infinite}@keyframes fu-kf-duck{0%,30%,46%,80%,100%{transform:rotate(-10deg)}33%,42%{transform:rotate(16deg)}84%,92%{transform:rotate(12deg)}}`,
    kalender: { hinter: F("M549.2 32V28.9Q548.9 28.3 549.64 27.95Q549.9 27.8 549.9 27.4H550.1Q550.1 27.8 550.36 27.95Q551.1 28.3 550.8 28.9V32Z", "#c59c84") + F("M549.2 32V28.9Q548.9 28.3 549.64 27.95L549.7 32Z", "#a27c6b") + F("M548.9 28.95H551.1V29.3H548.9Z", "#d9b59d") + L("M550 27.4V24.5M549 25.3H551", "#d9ab57", .24) + F(kreis(550, 27.25, .28), "#e3bd6c") } },
  // Stadtimker auf dem Dach: Er hält eine Wabe gegen die Sonne, ringsum schwirrt es
  { n: "stadtimker", ort: "stadt", platz: "dach-l3", zeit: "fs", stufe: 2, bild: IMKER,
    css: `.fu-si-flug1{animation:fu-si-flug1 var(--d) ease-in-out var(--v) infinite}@keyframes fu-si-flug1{0%,100%{transform:translate(0,0)}18%{transform:translate(-.9px,-.7px)}34%{transform:translate(-1.5px,.2px)}46%,58%{transform:translate(-1.1px,.5px)}76%{transform:translate(.4px,.3px)}88%{transform:translate(.7px,-.5px)}}
.fu-si-flug2{animation:fu-si-flug2 var(--d) ease-in-out var(--v) infinite}@keyframes fu-si-flug2{0%,100%{transform:translate(0,0)}15%{transform:translate(.6px,-.9px)}30%{transform:translate(-.3px,-1.5px)}52%{transform:translate(-1.2px,-.7px)}70%,82%{transform:translate(-.6px,.1px)}}
.fu-si-gast{animation:fu-si-gast 7s ease-in-out infinite}@keyframes fu-si-gast{0%,40%,100%{transform:translate(0,0)}46%{transform:translate(.1px,-.2px)}52%,90%{transform:translate(.22px,0)}}`,
    kalender: { hinter: WALM() } },
  // ---- Hügel und ferne Stadt ----
  // Windräder auf dem fernen Hügel (drei links der Türme – die sieht man auch auf dem Handy –, drei rechts davon). Eines steht: Dort hängt einer am Blatt
  { n: "windraeder", ort: "ferne", platz: "huegel-r", wetter: "sbrn",
    bild: windrad([679.4, 8.2, 3, 6.4, -.8]) + windrad([686.2, 11, 3.7, 7.8, -4.3]) + windrad([693.4, 8.2, 3.1], true) + KLETTERER + SERVICE + `<g class="k-ohne">` + windrad([741.8, 8.8, 3.1, 6.6, 0]) + windrad([748.6, 10.6, 3.5, 7.6, -2.2]) + windrad([755, 8, 2.8, 6, -3.4]) + "</g>" },
  // Sendemast mit Abspannung, Richtfunk und Warnlicht; auf dem unteren Seil sitzen Stare wie Noten
  { n: "sendemast", ort: "ferne", platz: "huegel-r", wetter: "sbrn",
    bild: (() => { const x = 688, u = huegelFern(x) + .2, Y = a => f(u - a), b = .36, rot = "#c8645b", hell = "#f7f1ea"; let R = "", W = "", RZ = "", WZ = "", RF = "", WF = "";
      for (let i = 0; i < 12; i++) { const a = i * .97, o = a + .97, q = i % 2 ? 1 : -1, z = `M${f(x - q * b)} ${Y(a)}L${f(x + q * b)} ${Y(o)}M${f(x - b)} ${Y(o)}H${f(x + b)}`, h = `M${f(x - b)} ${Y(a)}V${Y(o)}`, r = `M${f(x + b)} ${Y(a)}V${Y(o)}`, fl = rechteck(x - b, u - o, 2 * b, .97); if (Math.floor(i / 2) % 2) { W += h + r; WZ += z; WF += fl; } else { R += h + r; RZ += z; RF += fl; } }
      const seil = (a, e) => { const t = Y(a), g = f(huegelFern(x + e) + .3), mx = x + e * .52, my = f((u - a + huegelFern(x + e) + .3) / 2 + .3); return `M${f(x + Math.sign(e) * b)} ${t}Q${f(mx)} ${my} ${f(x + e)} ${g}`; };
      const trommel = (q, a, r, s) => E(x + q - s * .16, u - a, r * .62, r, "#837d8a") + F(rechteck(x + Math.min(q, q - s * .16), u - a - r, .16, 2 * r), "#837d8a") + E(x + q, u - a, r * .62, r, "#fcf9f4") + F(`M${f(x + q + .02)} ${f(u - a - r)}a${f(r * .6)} ${r} 0 0 1 0 ${f(2 * r)}a${f(r * .24)} ${r} 0 0 0 0 ${f(-2 * r)}Z`, "#d3cdd2");
      // Stare auf dem linken Seil: t = Stelle auf dem Bogen
      const auf = t => { const p0 = [x - b, u - 4.4], p2 = [x - 5, huegelFern(x - 5) + .3], p1 = [x - 5 * .52, (p0[1] + p2[1]) / 2 + .3], q = 1 - t; return [0, 1].map(i => q * q * p0[i] + 2 * q * t * p1[i] + t * t * p2[i]); };
      const SITZ = "-.18,0 -.34,-.3 -.18,-.68 .06,-.92 .32,-.96 .46,-.8! .72,-.7! .42,-.62 .38,-.3 .12,0! -.3,.58! -.48,.5!", star = (t, s = 1, innen = F(K(SITZ), "#4b454e") + F(K("-.28,-.28 -.12,-.6 .06,-.44 0,-.06 -.2,.1"), "#7b727c")) => { const [a, c] = auf(t); return `<g transform="translate(${f(a)} ${f(c)}) scale(${f(s * .46)} .46)">${innen}</g>`; };
      // im Flug: beide Flügel offen, schräg von vorn
      const flieger = `<g class="fu-sm-star"><g class="fu-sm-sitzt">` + F(K(SITZ), "#4b454e") + `</g><g class="fu-sm-fliegt"><g transform="translate(0 -.5) scale(1.7)"><g class="fu-schlag" style="--d:.2s">` + F("M.06 0L.5-.72Q.78-.94 1.06-.9Q.84-.44.34 0Z", "#7b727c") + F("M.1 0L-.3-.62Q-.62-.86-1-.8Q-.72-.5-.3 0Z", "#5d555f") + "</g>" + F(K("-.86,.1! -.72,-.04 -.3,-.1 .2,-.16 .44,-.1 .66,0! .42,.1 0,.16 -.4,.1"), "#4b454e") + "</g></g></g>";
      return L(seil(4.4, -5) + seil(7.9, -5) + seil(11, -5) + seil(4.4, 4.6) + seil(7.9, 4.6) + seil(11, 4.6), "#a79c99", .09) + F(vieleck([x - 5.3, huegelFern(x - 5) + .5], [x - 5.2, huegelFern(x - 5) + .1], [x - 4.8, huegelFern(x - 5) + .05], [x - 4.6, huegelFern(x - 5) + .4]) + vieleck([x + 4.3, huegelFern(x + 4.6) + .5], [x + 4.4, huegelFern(x + 4.6) + .05], [x + 4.8, huegelFern(x + 4.6)], [x + 4.9, huegelFern(x + 4.6) + .4]), "#c0b7af")
        // Betriebshaus am Fuß
        + am(x + 1.05, huegelFern(x + 2.2) + .2, 1, F("M0-1.2H2.3V0H0Z", "#e0d5c8") + F("M0-1.2H.7V0H0Z", "#f5ece0") + F("M-.12-1.36H2.44V-1.16H-.12Z", "#a39a9c") + F("M.16-.86H.52V0H.16Z", "#7f9a8a") + F("M1.1-.86H1.9V-.5H1.1Z", "#8f9aa8") + F("M1.1-.7H1.9V-.66H1.1Z", "#c9ced3"))
        // Betonsockel, in den Hang gesetzt
        + E(x + .35, huegelFern(x) + .42, 1.35, .17, "#5f6f4a", `opacity=".3"`) + F(vieleck([x - .66, u - .3], [x + .66, u - .3], [x + .66, huegelFern(x + .66) + .34], [x - .66, huegelFern(x - .66) + .34]), "#b9b2ad") + F(vieleck([x - .66, u - .3], [x - .1, u - .3], [x - .1, huegelFern(x) + .34], [x - .66, huegelFern(x - .66) + .34]), "#dcd5cc") + F(rechteck(x - .74, u - .38, 1.48, .12), "#ece6dd")
        + F(RF, rot, `opacity=".22"`) + F(WF, hell, `opacity=".5"`) + L(RZ, "#d99a91", .08) + L(WZ, "#ddd6d2", .08) + L(R, rot, .16) + L(W, "#b9b1b2", .16) + L(`M${f(x - b - .02)} ${Y(3.9)}V${Y(1.95)}M${f(x - b - .02)} ${Y(7.8)}V${Y(5.9)}M${f(x - b - .02)} ${Y(11.6)}V${Y(9.7)}`, hell, .09)
        // Bühne mit Geländer, Richtfunktrommeln, Sektorantennen
        + F(rechteck(x - .95, u - 8.1, 1.9, .18), "#a29ba0") + L(`M${x - .9} ${Y(8.1)}V${Y(8.7)}H${x + .9}V${Y(8.1)}M${x - .45} ${Y(8.1)}V${Y(8.7)}M${x + .45} ${Y(8.1)}V${Y(8.7)}`, "#bbb4b6", .07)
        + trommel(-.72, 6.7, .5, -1) + trommel(.68, 5.5, .4, 1) + trommel(.62, 9.3, .33, 1) + F(rechteck(x - .74, u - 11.3, .2, 1.3) + rechteck(x + .54, u - 11.3, .2, 1.3), "#efe9e3") + F(rechteck(x - .58, u - 11.3, .06, 1.3) + rechteck(x + .68, u - 11.3, .06, 1.3), "#a59ea4") + L(`M${f(x - .6)} ${Y(10.4)}H${f(x + .6)}M${f(x - .6)} ${Y(11)}H${f(x + .6)}`, "#a59ea4", .07)
        + F(rechteck(x - .15, u - 13.8, .3, 2.2), hell) + F(rechteck(x - .15, u - 13.8, .3, .75) + rechteck(x - .15, u - 12.5, .3, .6), rot) + F(rechteck(x + .05, u - 13.8, .1, 2.2), "#6f5660", `opacity=".3"`)
        + `<circle class="fu-sm-hof" cx="${x}" cy="${Y(14)}" r=".62" fill="#e0665a"/>` + F(rechteck(x - .1, u - 14.02, .2, .24), "#8e878c") + `<circle class="fu-blink" style="--d:1.2s" cx="${x}" cy="${Y(14.08)}" r=".2" fill="#d9483f"/>`
        + star(.17) + star(.225, -1) + star(.36) + star(.415) + star(.47, -1) + star(.6, 1, flieger) + star(.73) + star(.785); })(),
    css: `.fu-sm-hof{transform-box:fill-box;transform-origin:50% 50%;animation:fu-sm-hof 2.4s ease-out infinite}@keyframes fu-sm-hof{0%{transform:scale(.4);opacity:.45}70%,100%{transform:scale(1.5);opacity:0}}
.fu-sm-star{animation:fu-sm-star 9s ease-in-out infinite}@keyframes fu-sm-star{0%,30%,62%,100%{transform:translate(0,0)}34%{transform:translate(-1.2px,-2px)}40%{transform:translate(-4px,-4.6px)}46%{transform:translate(-5.4px,-4.4px)}54%{transform:translate(-3.4px,-3.6px)}60%{transform:translate(-.2px,-.6px)}}
.fu-sm-sitzt{animation:fu-sm-sitzt 9s linear infinite}@keyframes fu-sm-sitzt{0%,30.5%,61%,100%{opacity:1}30.6%,60.9%{opacity:0}}
.fu-sm-fliegt{animation:fu-sm-fliegt 9s linear infinite}@keyframes fu-sm-fliegt{0%,30.5%,61%,100%{opacity:0}30.6%,60.9%{opacity:1}}` },
  // Ein Hirsch auf der Hügelkuppe: Er äst, hebt den Kopf, lauscht, und sein Atem steht in der Kälte. Das Rotkehlchen wechselt zwischen Rücken und Geweih
  { n: "hirsch", ort: "ferne", platz: "huegel-r", zeit: "hw", wetter: "sbn", stufe: 2,
    bild: am(688.5, huegelFern(688.5) + .28, .98, `<g transform="rotate(-5)">${HIRSCH}</g>`),
    css: `.fu-hi-hals{animation:fu-hi-hals 13s ease-in-out infinite}@keyframes fu-hi-hals{0%,6%{transform:rotate(126deg)}8%{transform:rotate(122deg)}10%{transform:rotate(126deg)}22%{transform:rotate(-5deg)}26%,70%{transform:rotate(0deg)}84%,92%{transform:rotate(126deg)}94%{transform:rotate(122deg)}96%,100%{transform:rotate(126deg)}}
.fu-hi-kopf{animation:fu-hi-kopf 13s ease-in-out infinite}@keyframes fu-hi-kopf{0%,10%{transform:rotate(-66deg)}22%,44%{transform:rotate(0deg)}48%,62%{transform:rotate(-9deg)}66%,70%{transform:rotate(0deg)}84%,100%{transform:rotate(-66deg)}}
.fu-hi-ohr{animation:fu-hi-ohr 6.5s ease-in-out infinite}@keyframes fu-hi-ohr{0%,50%,62%,70%,100%{transform:rotate(0deg)}54%,66%{transform:rotate(-24deg)}58%{transform:rotate(6deg)}}
.fu-hi-hauch{animation:fu-hi-hauch 13s ease-out var(--v) infinite}@keyframes fu-hi-hauch{0%,31%{transform:translate(0,0) scale(.25);opacity:0}34%{opacity:1}40%{opacity:.9}54%,100%{transform:translate(.85px,-.5px) scale(1.5);opacity:0}}
.fu-hi-vogel{animation:fu-hi-vogel 13s ease-in-out infinite}@keyframes fu-hi-vogel{0%,18%{transform:translate(-.5px,-2.24px)}22%{transform:translate(-.9px,-4.4px)}27%{transform:translate(-.2px,-6.1px)}31%,68%{transform:translate(.66px,-5.72px)}73%{transform:translate(-.4px,-5.3px)}80%{transform:translate(-.9px,-3.2px)}84%,100%{transform:translate(-.5px,-2.24px)}}
.fu-hi-flug{animation:fu-hi-flug 13s linear infinite}@keyframes fu-hi-flug{0%,17.9%{opacity:0}18%,30.5%{opacity:1}30.6%,67.9%{opacity:0}68%,83.5%{opacity:1}83.6%,100%{opacity:0}}` },
  // Wanderer auf dem Kamm: Zwei ziehen weiter, die Dritte bleibt am Wegweiser stehen und trinkt auf die Stadt
  { n: "wanderer", ort: "ferne", platz: "huegel-r", zeit: "fsh",
    bild: (() => { const u = huegelFern(682.9), q = -2.05;
      // Gehende lehnen sich in den Hang: Die Figur neigt sich um die Hüfte, die Beine bleiben im Lot
      const geher = (g, fw, o) => { const bein = (x, nr) => dreh(`fu-o${nr}`, x, q, dreh(`fu-u${nr}`, x, -1.1, beinbild({ x, y: -1.1, teil: "unter", fern: nr > 1, hose: o.hose, schuh: o.schuh })) + beinbild({ x, y: q, teil: "ober", fern: nr > 1, hose: o.hose }));
        return E(.1, .02, 1.3 * g, .11, "#5f6f4a", `opacity=".3"`) + `<g class="fu-geht" style="--takt:1s;--fw:${fw}"><g transform="scale(${g}) rotate(7 0 ${q})">` + figur({ gehen: true, schatten: false, inHand: stock, ...o, beine: `<g transform="rotate(-7 0 ${q})">${bein(-.26, 2)}${bein(.26, 1)}</g>` }) + "</g></g>"; };
      return E(683.1, u + .22, .9, .1, "#5f6f4a", `opacity=".3"`) + F(rechteck(682.78, u - 2.74, .24, 3), "#9a7a5f") + F(rechteck(682.78, u - 2.74, .1, 3), "#c9a885") + F(`M682.5 ${f(u - 2.6)}h1.7l.34.3l-.34.3h-1.7Z`, "#e0b54e") + F(`M682.5 ${f(u - 2.08)}h1.78l-.08.08h-1.7Z`, "#b48a35")
      + F(`M683.3 ${f(u - 1.9)}h-1.4l-.34.28l.34.28h1.4Z`, "#d9c3a0") + F(`M681.81 ${f(u - 1.41)}h1.49v.07h-1.4ZM683.2 ${f(u - 1.9)}h.1v.56h-.1Z`, "#a98c68") + L(`M682.8 ${f(u - 2.32)}h1.05M682 ${f(u - 1.62)}h.95`, "#6f5a48", .1)
      + am(685.6, huegelFern(685.6) + .25, .46, figur({ s: -1, mantel: "#5f8f9c", hose: "#6b6272", kopf: "lang", haar: "#a5623c", schuh: "#7a5238", armV: [-1.16, -4.86],
        // die Stöcke stecken zusammengeschoben hinten am Rucksack
        hinten: L("M1.5-1.9L.66-4.9M1.72-2L.9-4.94", "#6d6a72", .13) + F("M.56-5.14L.74-5.18L.8-4.8L.62-4.76ZM.82-5.16L1-5.2L1.04-4.84L.86-4.8Z", "#3f3b42") + `<g transform="scale(-1 1)">${rucksack("#d8a24a")}</g>`,
        // Mainzer Stange: schlank, gerade, gut voll
        inHand: F("M-1.56-6.56H-.8L-.87-4.82H-1.49Z", "#e4ecec") + F("M-1.54-6.2H-.82L-.88-4.94H-1.48Z", "#e6b52f") + F("M-1.54-6.2H-1.3L-1.28-4.94H-1.48Z", "#f5d873") + F("M-1-6.2H-.82L-.88-4.94H-1Z", "#c8942a") }))
      + `<g class="fu-wa-weg">` + geher(.45, .75, { mantel: "#c4434a", hose: "#5f5a55", kopf: "hut", hut: "#8b8a60", haar: "#a39a92", schuh: "#6b4a36", hinten: rucksack("#6f8fb0", "#d9c9a8") }) + `<g transform="translate(-2.7 .42)">` + geher(.42, .8, { mantel: "#e2bd62", hose: "#55607a", kopf: "zopf", haar: "#6b4a2e", schuh: "#6b4a36", hinten: rucksack("#6e9a78") }) + "</g></g>"; })(),
    css: `.fu-wa-weg{animation:fu-wa-weg 30s linear 0s infinite}` + weg("fu-wa-weg", 691, 698, .32) },
  // Schafe am Hang: Die Herde grast, das schwarze schaut woandershin, der Hund umrundet sie, der Schäfer stützt sich auf den Stab – und eines nascht an seinem Mantel
  { n: "schafe", ort: "ferne", platz: "huegel-r", zeit: "fs",
    bild: SCHAFVORLAGE + [[684.9, 2.1, 1, 0, 0], [686.1, 2.7, -1, 1, -2]].map(schaf).join("")
      + am(693.6, huegelFern(693.6) + 1.2, .46, L("M-1.66.1L-1.3-4.7", "#8a6a4c", .17) + L("M-1.3-4.7Q-1.28-5.3-1.62-5.28Q-1.94-5.2-1.84-4.9", "#8a6a4c", .15) + figur({ s: -1, mantel: "#7d8468", hose: "#5d564f", kopf: "hut", hut: "#6f6150", haar: "#cfc8bf", bart: true, rock: true, strumpf: "#5d564f", schuh: "#4d3f38", armV: [-1.4, -3.3], armH: [-1.36, -3.66] }) + F("M.62-2.5L.98-1.36L1.86-1.5L1.9-1.72Z", "#6a7156"))
      + [[695.48, 1.55, -1, 0, 0], [692.2, 3.2, -1, 1, -4.4], [684.5, 3.4, 1, 1, -.7], [691.3, 3.8, 1, 0, -2.6], [688.2, 3.9, -1, 0, -1.5, "schwarz"], [683, 5.3, 1, 1, -5.6], [689.6, 5.5, 1, 1, -3.1], [688.3, 5.9, 1, 0, -1, "lamm"]].map(schaf).join("")
      // Hütehund: rennt geduckt um die Herde, legt sich hin und starrt
      + `<g class="fu-sc-hund"><g transform="scale(.62)"><g class="fu-sc-rennt">` + [[-.9, "#3a3638", 0], [.62, "#e9e2d8", -.09]].map(([x, c, v]) => pendel(x, -.95, F(vieleck([x - .18, -1], [x + .14, -1], [x + .5, -.1], [x + .3, -.02]), c) + F(vieleck([x - .14, -1], [x + .18, -1], [x - .28, -.02], [x - .5, -.1]), "#5a5456"), 26, .17, v)).join("")
      + `<g class="fu-wipp" style="--d:.17s;--h:-.14px">` + F(K("-1.3,-1.3 -.7,-1.46 .2,-1.4 .8,-1.5 1.1,-1.2 .8,-.84 .1,-.84 -.7,-.86 -1.2,-.92"), "#3a3638") + F(K("-1.2,-1.24 -1.7,-1.2 -2.2,-1.36! -1.9,-1 -1.3,-.98"), "#3a3638") + F(kreis(-2.1, -1.3, .12, .08) + K(".66,-1.5 1.06,-1.4 1.1,-1 .8,-.84 .6,-1.1"), "#f6f1e9") + F(K(".9,-1.3 1.1,-1.66 1.46,-1.66 1.66,-1.46 2.06,-1.36 2.04,-1.2 1.6,-1.14 1.16,-1.06"), "#3a3638") + F(K("1.5,-1.52 1.7,-1.44 2.06,-1.34 2.04,-1.2 1.6,-1.16"), "#f6f1e9") + F("M1.1-1.6L.84-1.86L1.3-1.7Z", "#2c2a2e") + "</g></g><g class=\"fu-sc-liegt\">"
      + F(K("-1.3,-.2 -1.2,-.66 -.6,-.82 .2,-.74 .8,-.8 1,-.4 .8,-.04! -1.1,0!"), "#3a3638") + F(K("-1.1,-.3 -1.6,-.2 -2,0! -1.1,0!"), "#3a3638") + F(K(".5,-.74 .9,-.72 1,-.3 .7,-.1") + "M.6-.2H1.5Q1.66-.1 1.5 0H.5Z", "#f6f1e9") + F(K(".8,-.7 1,-1.06 1.36,-1.06 1.56,-.86 1.94,-.74 1.92,-.58 1.5,-.52 1.06,-.46"), "#3a3638") + F(K("1.4,-.92 1.6,-.84 1.94,-.72 1.92,-.58 1.5,-.54"), "#f6f1e9") + F("M1-1L.86-1.36L1.22-1.08Z", "#2c2a2e") + "</g></g></g>",
    css: (() => { const o = (x, dy, s) => `{transform:translate(${f(x)}px,${f(huegelFern(x) + dy)}px) scale(${s},1)}`; return `.fu-sc-hund{animation:fu-sc-hund 18s linear infinite}@keyframes fu-sc-hund{0%${o(679.6, 2.9, 1)}6%${o(681, 5.6, 1)}12%${o(684.6, 6.7, 1)}17%${o(688.6, 6.8, 1)}21%,49.9%${o(692, 6.2, 1)}50%${o(692, 6.2, -1)}55%${o(688.6, 6.8, -1)}60%${o(684.6, 6.7, -1)}66%${o(681, 5.6, -1)}71%,86%${o(679.6, 2.9, -1)}86.1%,100%${o(679.6, 2.9, 1)}}
.fu-sc-rennt{animation:fu-sc-rennt 18s linear infinite}@keyframes fu-sc-rennt{0%,21%{opacity:1}21.1%,49.9%{opacity:0}50%,71%{opacity:1}71.1%,99.9%{opacity:0}100%{opacity:1}}
.fu-sc-liegt{animation:fu-sc-liegt 18s linear infinite}@keyframes fu-sc-liegt{0%,21%{opacity:0}21.1%,49.9%{opacity:1}50%,71%{opacity:0}71.1%,99.9%{opacity:1}100%{opacity:0}}
.fu-sc-gras{animation:fu-sc-gras 8s ease-in-out var(--v,0s) infinite}@keyframes fu-sc-gras{0%,30%{transform:rotate(64deg)}33%{transform:rotate(56deg)}36%,58%{transform:rotate(64deg)}66%,84%{transform:rotate(8deg)}92%,100%{transform:rotate(64deg)}}
.fu-sc-schau{animation:fu-sc-schau 5s ease-in-out var(--v,0s) infinite}@keyframes fu-sc-schau{0%,40%,70%,100%{transform:rotate(0deg)}46%,52%{transform:rotate(-9deg)}58%{transform:rotate(5deg)}}`; })() },
  // Weinlese: Der Schlepper tuckert oben am Weg entlang, eine trägt die Bütte durch die Zeilen, einer liest – hauptsächlich für sich selbst
  { n: "weinlese", ort: "ferne", platz: "huegel-r", zeit: "h", bild: LESE,
    css: `.fu-wl-fahrt{animation:fu-wl-fahrt 52s linear -6s infinite}@keyframes fu-wl-fahrt{0%{transform:translate(2.6px,0) scale(1,1)}49.7%{transform:translate(17px,0) scale(1,1)}50%{transform:translate(17px,0) scale(-1,1)}99.7%{transform:translate(2.6px,0) scale(-1,1)}100%{transform:translate(2.6px,0) scale(1,1)}}
.fu-wl-nasch{animation:fu-wl-nasch 5s ease-in-out infinite}@keyframes fu-wl-nasch{0%,8%{transform:rotate(0deg)}11%{transform:rotate(12deg)}14%,26%{transform:rotate(0deg)}40%,56%{transform:rotate(-84deg)}60%{transform:rotate(-80deg)}64%{transform:rotate(-84deg)}80%,100%{transform:rotate(0deg)}}
.fu-wl-traeger{animation:fu-wl-traeger 16s ease-in-out infinite alternate}@keyframes fu-wl-traeger{0%,10%{transform:translate(-1.6px,.28px)}50%{transform:translate(.4px,-.08px)}90%,100%{transform:translate(2.4px,-.42px)}}` },
  // Über der fernen Stadt dreht sich ein Baukran; an seinem Haken hängt eine riesige Holzletter, spiegelverkehrt
  { n: "baukran", ort: "fern", platz: "fern-l", wetter: "sbrn", bild: ROHBAU + KRAN,
    css: (() => { const s = [["0%,16%", 1], ["28%", .93], ["38%", .7], ["44%", .42], ["48%", .12], ["51%", -.14], ["55%", -.38], ["63%", -.62], ["74%", -.76], ["86%,100%", -.8]], k = (n, z) => `.fu-bk-${n}{animation:fu-bk-${n} 46s linear infinite alternate}@keyframes fu-bk-${n}{${s.map(([a, w]) => `${a}{transform:${z(w)}}`).join("")}}`; return k("dreh", w => `scale(${w},1)`) + "\n" + k("weg", w => `translate(${f((w - 1) * 5.4)}px,0)`); })() + `
.fu-bk-seil{animation:fu-bk-seil 17s ease-in-out infinite alternate}@keyframes fu-bk-seil{0%,12%{transform:scale(1,1)}80%,100%{transform:scale(1,.6)}}
.fu-bk-last{animation:fu-bk-last 17s ease-in-out infinite alternate}@keyframes fu-bk-last{0%,12%{transform:translate(0,0)}80%,100%{transform:translate(0,-1.88px)}}
.fu-bk-wink{animation:fu-bk-wink 5s ease-in-out infinite}@keyframes fu-bk-wink{0%,44%,100%{transform:rotate(0deg)}52%,68%{transform:rotate(-22deg)}60%,76%{transform:rotate(10deg)}}`,
    kalender: { hinter: F("M560 54.5Q590 53.6 620 54.5V80H560Z", "#dcd6c8") + ZAUN } },
];
