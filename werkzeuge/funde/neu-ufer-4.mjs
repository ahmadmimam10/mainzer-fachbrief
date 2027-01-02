// Fundstücke am Rheinufer, Teil 4 für den Jahreskalender 2027: Freizeit am Ufer, Winter und Feste.
// Alles steht in szene(): Darin gelten die Maße der Figur (Erwachsene 5,4 hoch, Boden y = 0), Platz ist von x = -6 bis 6.
import { f, am, dreh, hinher, figur, kopfbild, armbild, beinbild, schuhbild, rumpfform, vogel, imSchatten, pfad, TINTE, HAUT, kreis, rechteck, L, F, E, schatten, amUfer, FUSS } from "./hilfen.mjs";
import { geht, hund, taube, eichhoernchen, pendel } from "./teile.mjs";
import { flasche } from "./dinge.mjs";

// Pfade ohne überflüssige Nullen und Leerzeichen (spart rund 3 %)
const knapp = innen => innen.replace(/ d="([^"]+)"/g, (_, d) => ` d="${d.replace(/\b0\./g, ".").replace(/ -/g, "-").replace(/ ?([A-Za-z]) ?/g, "$1")}"`);
const szene = innen => amUfer(am(0, 0, 1.3, knapp(innen)));
const leute = (x, o, g = 1, y = 0) => am(x, y, g, figur(o));
// verlagert kaum merklich das Gewicht
const ruht = (x, o, d = 3.1, v = 0, g = 1) => am(x, 0, g, pendel(0, 0, figur(o), .9, d, v));
const gedreht = (w, x, y, innen) => `<g transform="rotate(${w} ${x} ${y})">${innen}</g>`;
const spiegelt = innen => `<g transform="scale(-1 1)">${innen}</g>`;

// Weiche geschlossene Form durch Punkte "x,y x,y …"; ein ! hinter dem Punkt macht eine Ecke, | trennt Formen
const K = t => t.split("|").map(form => { const P = form.trim().split(/\s+/).map(p => { const [x, y] = p.replace("!", "").split(",").map(Number); return { x, y, e: p.endsWith("!") }; }), n = P.length;
  const q = P.map((p, i) => { if (p.e) return [0, 0]; const a = P[(i + n - 1) % n], b = P[(i + 1) % n], d1 = Math.hypot(p.x - a.x, p.y - a.y) || 1, d2 = Math.hypot(b.x - p.x, b.y - p.y) || 1, t = [(p.x - a.x) / d1 * d2 + (b.x - p.x) / d2 * d1, (p.y - a.y) / d1 * d2 + (b.y - p.y) / d2 * d1], l = Math.hypot(...t) || 1; return [t[0] / l, t[1] / l]; });
  let d = `M${f(P[0].x)} ${f(P[0].y)}`;
  P.forEach((a, i) => { const j = (i + 1) % n, b = P[j], l = Math.hypot(b.x - a.x, b.y - a.y) * .36; d += a.e && b.e ? `L${f(b.x)} ${f(b.y)}` : `C${f(a.x + q[i][0] * l)} ${f(a.y + q[i][1] * l)} ${f(b.x - q[j][0] * l)} ${f(b.y - q[j][1] * l)} ${f(b.x)} ${f(b.y)}`; });
  return pfad(d + "Z"); }).join("");

// Bein mit gebeugtem Knie: Hüfte (x, y), a = Winkel des Oberschenkels, c = Winkel des Unterschenkels (positiv = nach vorn), w = Neigung des Fußes
const knie = ({ x = 0, y = -2.05, a = 0, c = 0, w = 0, hose, schuh = TINTE, fern, nackt } = {}) => { const r = Math.PI / 180, kx = x + Math.sin(a * r) * .95, ky = y + Math.cos(a * r) * .95, fx = kx + Math.sin(c * r) * .82, fy = ky + Math.cos(c * r) * .82;
  return gedreht(f(w), f(fx), f(fy), schuhbild({ x: f(fx), y: f(fy + .28), schuh: fern ? imSchatten(schuh, .25) : schuh })) + gedreht(f(-c), f(kx), f(ky), beinbild({ teil: "unter", x: f(kx), y: f(ky), hose, schuh: "", fern, nackt })) + gedreht(f(-a), x, y, beinbild({ teil: "ober", x, y, hose, fern, nackt })); };

// Kniet am Boden und beugt sich um w Grad vor (Blick nach rechts); hand = Lage der vorderen Hand in Bodenmaßen
const kniet = (o, hand, w = 16, mehr = "") => { const r = -w * Math.PI / 180, hose = o.hose || "#4b5261", sch = o.schuh || TINTE, lage = ([x, y]) => { const q = y - .95 + 2.05; return [f(x * Math.cos(r) - q * Math.sin(r)), f(x * Math.sin(r) + q * Math.cos(r) - 2.05)]; };
  const unten = (dx, h, s) => F(pfad("M-.58-.46C-.8-.52-1.04-.54-1.1-.42L-1.2-.02H-.94L-.84-.16L-.56-.06Z", 1, dx), s) + F(pfad("M-.62-.46L.3-.52Q.86-.5 .84-.18Q.8 .02 .5 .02L-.62-.02Z", 1, dx), imSchatten(h, .16)) + F(pfad("M-.34-1.2L.3-1.28C.6-1 .84-.6 .86-.22Q.72 .04 .44-.06C.2-.3-.1-.6-.34-1.2Z", 1, dx), h);
  return E(-.1, 0, 1.3, .17, "#112", `opacity=".14"`) + unten(.3, imSchatten(hose, .22), imSchatten(sch, .2)) + unten(0, hose, sch)
    + `<g transform="translate(0 .95) rotate(${w} 0 -2.05)">` + figur({ ...o, hose, beine: "", schatten: false, armV: lage(hand), ...(o.armH ? { armH: lage(o.armH) } : {}) }) + mehr + `</g>`; };

const dampf = (x, y, g = 1, v = 0, d = 3, o = .7, farbe = "#fff") => `<g transform="translate(${f(x)} ${f(y)}) scale(${g})"><path class="fu-auf" style="--d:${d}s;--v:${v}s;--x:${v ? -.2 : .24}px;--h:-1.5px;--o:${o}" fill="${farbe}" d="M0 0C-.34-.24-.3-.5-.04-.72C.2-.94 .2-1.1 .06-1.34C.42-1.12 .46-.86 .2-.6C0-.4 .02-.22 .14-.06Z"/></g>`;
// ---- Tischtennis ---- ein Satz dauert 10 s: neun Ballwechsel, den letzten Ball behält die Katze
const TT = (() => { const T = 10, W = .85, t0 = .6, p = t => f(t / T * 100) + "%", auf = "animation-timing-function:cubic-bezier(.33,.67,.67,1)", ab = "animation-timing-function:cubic-bezier(.33,0,.67,.33)", X = 3.02;
  let x = `0%,${p(t0)}{transform:translate(${-X}px,0)}`, y = `0%{transform:translate(0,-3.5px)}`, kopf = "", li = "", re = "";
  for (let i = 0; i <= 8; i++) { const t = t0 + i * W, s = i % 2 ? 1 : -1;
    if (i < 8) x += `${p(t + W)}{transform:translate(${-s * X}px,0)}`; else x += `${p(t + W * .5)}{transform:translate(0px,0)}${p(t + W * .5 + .3)},100%{transform:translate(.62px,0)}`;
    y += `${p(t)}{transform:translate(0,-3.5px);${auf}}${p(t + W * .3)}{transform:translate(0,-4.02px);${ab}}` + (i < 8 ? `${p(t + W * .78)}{transform:translate(0,-2.68px);${auf}}` : `${p(t + W * .5)}{transform:translate(0,-3.8px);${ab}}${p(t + W * .5 + .3)},100%{transform:translate(0,-2.68px)}`);
    kopf += `${p(t)}{transform:translate(${s * .13}px,0) rotate(${s * 5}deg)}`; const schlag = `${p(t - .3)}{transform:rotate(-16deg)}${p(t)}{transform:rotate(4deg)}${p(t + .16)}{transform:rotate(15deg)}`; if (i % 2) re += schlag.replace(/rotate\((-?)/g, (_, m) => "rotate(" + (m ? "" : "-")); else li += schlag; }
  const ende = t0 + 8 * W + W * .5;
  return `.fu-tischtennis-x,.fu-tischtennis-y,.fu-tischtennis-kopf,.fu-tischtennis-links,.fu-tischtennis-rechts,.fu-tischtennis-pfote{animation:fu-tischtennis-x ${T}s linear infinite}
.fu-tischtennis-y{animation-name:fu-tischtennis-y}.fu-tischtennis-kopf{animation-name:fu-tischtennis-kopf;animation-timing-function:ease-in-out}.fu-tischtennis-links,.fu-tischtennis-rechts,.fu-tischtennis-pfote{animation-name:fu-tischtennis-links;animation-timing-function:ease-in-out}.fu-tischtennis-rechts{animation-name:fu-tischtennis-rechts}.fu-tischtennis-pfote{animation-name:fu-tischtennis-pfote}
.fu-tischtennis-ball{animation:fu-tischtennis-ball ${T}s linear infinite}@keyframes fu-tischtennis-ball{0%{opacity:0}2%,${p(ende + 1.2)}{opacity:1}${p(ende + 1.3)},100%{opacity:0}}
@keyframes fu-tischtennis-x{${x}}@keyframes fu-tischtennis-y{${y}}@keyframes fu-tischtennis-kopf{0%{transform:translate(-.13px,0) rotate(-5deg)}${kopf}${p(ende + .3)},97%{transform:translate(.08px,.06px) rotate(9deg)}100%{transform:translate(-.13px,0) rotate(-5deg)}}
@keyframes fu-tischtennis-links{0%{transform:rotate(-5deg)}${li}100%{transform:rotate(-5deg)}}@keyframes fu-tischtennis-rechts{0%{transform:rotate(5deg)}${re}100%{transform:rotate(5deg)}}
@keyframes fu-tischtennis-pfote{0%,${p(ende - .3)},97%,100%{transform:rotate(0deg)}${p(ende)}{transform:rotate(-112deg)}${p(ende + .3)},${p(ende + 1.4)}{transform:rotate(-38deg)}}`; })();
const schlaeger = (x, y, w, farbe, haut) => gedreht(w, x, y, F(rechteck(x - .08, y - .5, .16, .62), "#a5713f") + F(kreis(x, y - .88, .46, .5), farbe) + F(`M${f(x - .43)} ${f(y - .68)}Q${f(x)} ${f(y - .5)} ${f(x + .43)} ${f(y - .68)}L${f(x + .12)} ${f(y - .36)}H${f(x - .12)}Z`, "#c99f6c") + L(`M${f(x - .07)} ${f(y - .1)}H${f(x + .1)}M${f(x - .07)} ${f(y + .03)}H${f(x + .08)}`, haut, .11));
// Katze von vorn, sitzt auf (0, 0); der Kopf folgt dem Ball
const KATZE_VORN = F(K("-.62,0! -.72,-.5 -.5,-1.1 -.3,-1.5 .3,-1.5 .5,-1.1 .72,-.5 .62,0!"), "#77737c") + F(K("-.62,0! -.72,-.5 -.5,-1.1 -.3,-1.5 -.2,-.9 -.34,-.4 -.3,0!"), "#605c66") + F(K("-.24,-1.4 .24,-1.4 .26,-.9 0,-.6 -.26,-.9"), "#f3eee6") + F(K("-.3,0! -.3,-.6 -.16,-.75 -.03,-.6 -.02,0!"), "#8a868e")
  + dreh("fu-tischtennis-pfote", .16, -.95, F(K(".02,0! .03,-.6 .1,-1 .3,-1 .32,-.6 .32,0!"), "#8a868e") + E(.17, -.1, .17, .12, "#f3eee6")) + E(-.17, -.1, .17, .12, "#f3eee6")
  + dreh("fu-tischtennis-kopf", 0, -1.5, F(K("-.56,-1.9 -.54,-2.62! -.18,-2.36 .18,-2.36 .54,-2.62! .56,-1.9 .34,-1.5 0,-1.38 -.34,-1.5"), "#8a868e") + F("M-.47-2.42L-.27-2.28L-.45-2.1ZM.47-2.42L.27-2.28L.45-2.1Z", "#c9a09a") + F("M-.06-2.35H.06L.03-2.02H-.03ZM-.22-2.33L-.13-2.35L-.12-2.1ZM.22-2.33L.13-2.35L.12-2.1Z", "#605c66")
    + F(K("-.26,-1.66 0,-1.84 .26,-1.66 .14,-1.45 -.14,-1.45"), "#f3eee6") + F(kreis(-.24, -1.93, .14) + kreis(.24, -1.93, .14), "#e8c65a") + am(0, -1.93, .5, `<g class="fu-tischtennis-kopf">` + E(-.48, 0, .15, .22, TINTE) + E(.48, 0, .15, .22, TINTE) + `</g>`) + F("M-.07-1.74H.07L0-1.65Z", "#c07a74"));
// ---- Slackline ---- Bock aus zwei gekreuzten Hölzern, das Band läuft darüber zum Erdanker
const BOCK = L("M-.62-.06L.34-2.3", "#8f6a45", .24) + L("M.62-.06L-.34-2.3", "#b98d5f", .24) + L("M.5-.3L-.26-2.1", "#d0a87a", .07) + F(kreis(0, -1.5, .1), "#5f564c");
// ---- Brezel um (0, 0), 2 breit ----
const BREZEL = L("M-.42 .66C.2 .42 .84 .1 .8-.3C.76-.72 .2-.74 0-.3C-.2-.74-.76-.72-.8-.3C-.84 .1-.2 .42 .42 .66", "#8f5628", .36) + L("M-.42 .66C.2 .42 .84 .1 .8-.3C.76-.72 .2-.74 0-.3C-.2-.74-.76-.72-.8-.3C-.84 .1-.2 .42 .42 .66", "#bd7a3c", .2) + F(kreis(-.62, -.5, .06) + kreis(.6, -.5, .06) + kreis(.72, .02, .06) + kreis(-.72, .02, .06) + kreis(0, .42, .06), "#fbf3e2");
// Drohne um (0, 0): flacher Leib, vier Ausleger, Kamera im Ring
const rotor = (x, y, r) => F(rechteck(x - .13, y - .2, .26, .34), "#3a3b42") + `<ellipse class="fu-flimmer2" cx="${x}" cy="${f(y - .26)}" rx="${r}" ry=".09" fill="#4b4d55" opacity=".55"/>` + E(x, y - .26, r, .09, "#8f949c", `opacity=".3"`);
const DROHNE = rotor(-1.5, -.42, .82) + rotor(1.5, -.42, .82) + F("M-1.56-.44L-.4-.14L.4-.14L1.56-.44V-.3L.5 .12H-.5L-1.56-.3Z", "#5c5e67")
  + F("M-1.9 .02L-.5-.16H.5L1.9 .02V.18L.5 .2H-.5L-1.9 .18Z", "#6f727c") + F("M-1.9 .1L-.5 .1H.5L1.9 .1V.18L.5 .2H-.5L-1.9 .18Z", "#4b4d55") + L("M-1.1 .12L-1.3 .78M1.1 .12L1.3 .78M-1.5 .78H-1.1M1.1 .78H1.5", "#4b4d55", .1)
  + F("M-.78-.02Q-.7-.42-.3-.46H.3Q.7-.42 .78-.02Q.7 .32 .3 .34H-.3Q-.7 .32-.78-.02Z", "#e9e6df") + F("M-.78-.02Q-.7 .32-.3 .34H.3Q.7 .32 .78-.02Q.3 .1-.78-.02Z", "#bdb9b6") + F("M-.3-.4H.3L.38-.26H-.38Z", "#fdfcf9") + rotor(-1.9, 0, 1) + rotor(1.9, 0, 1)
  + F(rechteck(-.2, .32, .4, .14), "#4b4d55") + F(kreis(0, .6, .24), "#3a3b42") + F(kreis(0, .6, .13), "#7fa9bd") + F(kreis(.05, .55, .045), "#eef4f5");
// ---- Römerhelm ---- Galea im Profil nach links, unten offen; der Kamm ist das einzige kräftige Rot
const HELM = F(K("-1.15,-2.75 -.7,-3.5 .2,-3.85 1.05,-3.5 1.5,-2.7 1.62,-1.5! 1.3,-1.6! 1.1,-2.3 .7,-2.85 .1,-3.05 -.5,-2.95 -.8,-2.6!"), "#c8102e") + F(K("-.8,-2.6! -.5,-2.95 .1,-3.05 .7,-2.85 1.1,-2.3 1.3,-1.6! 1.2,-1.5! .95,-2.1 .5,-2.55 0,-2.72 -.5,-2.62"), "#96182c") + F("M-.94-2.9L-.56-2.72L-.62-2.66L-1-2.82ZM-.6-3.3L-.26-2.9L-.34-2.87L-.68-3.22ZM0-3.62L.1-3.02H0L-.1-3.6ZM.66-3.5L.5-2.95L.42-2.98L.56-3.54ZM1.14-3.1L.82-2.74L.76-2.79L1.06-3.18ZM1.42-2.5L1.04-2.36L1-2.44L1.38-2.6Z", "#a81b30")
  // Schlitz mit Augen, Nackenschirm, Glocke, Stirnband, Wangenklappe
  + F(K("-1,-1.5! .5,-1.5! .5,.3! -.3,.3! -.72,.1 -.9,-.4 -1.02,-.9"), "#3a3430") + `<g class="fu-schatzsucher-augen">` + F(kreis(-.72, -.94, .15, .17) + kreis(-.28, -.94, .15, .17), "#fbf3e2") + F(kreis(-.79, -.93, .07, .09) + kreis(-.35, -.93, .07, .09), "#2c2a2e") + `</g>`
  + F(K("1,-1.3! 1.7,-.95 1.95,-.6! 1.9,-.45! 1,-.5!"), "#a98443") + F(K("-1.12,-1.25! -1.05,-1.9 -.55,-2.5 .1,-2.66 .75,-2.45 1.15,-1.85 1.22,-1!"), "#cfa75c") + F(K("1.22,-1! 1.15,-1.85 .75,-2.45 .1,-2.66 .55,-2.2 .72,-1.6 .72,-1.1!"), "#a98443") + F(K("-.85,-1.7 -.5,-2.25 -.1,-2.4 -.45,-1.95 -.6,-1.6"), "#ecd199")
  + F("M-1.36-1.34Q-.1-1.62 1.3-1.16V-.88Q-.1-1.3-1.36-1.06Z", "#dcb96f") + F("M-1.36-1.12Q-.1-1.36 1.3-.96V-.88Q-.1-1.3-1.36-1.06Z", "#8d6c36") + F(K(".3,-1.12! .98,-1.02! .92,-.3 .6,.1 .2,-.1 .34,-.55"), "#bd9650") + F(K(".98,-1.02! .92,-.3 .6,.1 .44,.02 .68,-.4 .72,-1.06!"), "#96763c") + F(kreis(.52, -.84, .08), "#ecd199");
// ---- Schnee ---- Kugel: Licht, Grund, Schatten am Bauch
const kugel = (x, y, r, q = .94) => F(kreis(x, y, r, r * q), "#f7f8f8") + F(`M${f(x - r)} ${f(y)}A${f(r)} ${f(r * q)} 0 0 0 ${f(x + r)} ${f(y)}C${f(x + r * .8)} ${f(y + r * .55)} ${f(x - r * .3)} ${f(y + r * .75)} ${f(x - r)} ${f(y)}Z`, "#d3dde7") + F(`M${f(x - r * .72)} ${f(y + r * .62)}A${f(r)} ${f(r * q)} 0 0 0 ${f(x + r * .72)} ${f(y + r * .62)}Q${f(x)} ${f(y + r * .92)} ${f(x - r * .72)} ${f(y + r * .62)}Z`, "#b9c7d5");
// ---- Glühweintasse ---- einmal gezeichnet, die Farbe gibt <use>
const TASSE = `<defs><g id="fu-gluehweinstand-tasse">` + `<path fill="none" stroke="#4a1020" stroke-opacity=".28" stroke-width=".08" d="M.2-.46Q.46-.5 .42-.28Q.38-.12 .19-.14"/>` + `<path d="M.18-.5Q.5-.56 .46-.28Q.42-.06 .17-.1L.18-.18Q.34-.16 .38-.3Q.4-.44 .2-.42ZM-.24-.6H.24L.2-.04Q0 .03-.2-.04Z"/>` + F("M-.24-.6H-.08L-.06 0Q-.14 0-.2-.04Z", "#1c1030", `opacity=".2"`) + E(0, -.6, .24, .06, "#f3eee6") + E(0, -.59, .19, .04, "#6b2433") + `</g></defs>`;
const tasse = (x, y, farbe = "#b3263a", g = 1) => `<use href="#fu-gluehweinstand-tasse" transform="translate(${x} ${y}) scale(${g})" fill="${farbe}"/>`;
// Gestrichelte Linie: Nadeln am Tannengrün, Fugen zwischen Schindeln
const strich = (d, farbe, w, muster, ab = 0) => `<path fill="none" stroke="${farbe}" stroke-width="${w}" stroke-dasharray="${muster}"${ab ? ` stroke-dashoffset="${ab}"` : ""} d="${d}"/>`;
const TANNE = "M-6-6.1Q-5-5.72-3.94-6.1Q-2.9-5.72-1.86-6.1Q-.8-5.72 .2-6.1Q1.3-5.72 2.28-6.1";
const herzform = (x, y, r) => { const p = (a, b) => `${f(x + a * r)} ${f(y + b * r)}`; return `M${p(0, .92)}C${p(-.34, .6)} ${p(-1, .18)} ${p(-1, -.34)}C${p(-1, -.72)} ${p(-.74, -.92)} ${p(-.5, -.92)}C${p(-.24, -.92)} ${p(-.06, -.76)} ${p(0, -.56)}C${p(.06, -.76)} ${p(.24, -.92)} ${p(.5, -.92)}C${p(.74, -.92)} ${p(1, -.72)} ${p(1, -.34)}C${p(1, .18)} ${p(.34, .6)} ${p(0, .92)}Z`; };
// ---- Sternsinger ---- bodenlanges Gewand mit Umhang, darunter laufen nur die Schuhe
const SAUM = "#dcb04a", GOLD = "#e5bd55", GOLD_S = "#b98d2f";
const koenig = (x, g, { haut, haar, arm, arm2, inHand = "", hinten = "" }, farbe, umhang, krone, mehr = "") => { const fuss = (v, c) => `<g class="fu-sternsinger-fuss" style="--v:${v}s">` + schuhbild({ schuh: c }) + `</g>`;
  return am(x, 0, g, E(0, 0, 1.3, .17, "#112", `opacity=".14"`) + fuss(-.55, "#4a3d36") + fuss(0, "#6b5546") + `<g class="fu-sternsinger-gang">` + hinten
    + (arm2 ? armbild({ von: [-.34, -3.7], bis: arm2, mantel: farbe, haut, fern: true }) : "") + `<use href="#fu-sternsinger-rock" fill="${farbe}"/>`
    + kopfbild({ x: .08, y: -4.66, haut, haar, hals: true })
    // Umhang über den Schultern
    + `<use href="#fu-sternsinger-umhang" fill="${umhang}"/>`
    + krone + mehr + armbild({ von: [.3, -3.7], bis: arm, mantel: farbe, haut }) + inHand + `</g>`); };
const KOENIGE = `<defs><g id="fu-sternsinger-rock"><path d="M-.25-4.05C-.5-3.98-.66-3.84-.69-3.5C-.72-2.5-.92-1.3-1-.3Q-.5-.16 0-.24Q.5-.14 .98-.28C.9-1.3 .72-2.5 .66-3.5C.61-3.82 .44-3.95 .23-4Z"/>` + F("M-.1-2.9C-.2-2-.3-1.2-.34-.2L-.1-.23C0-1.2 0-2-.1-2.9ZM.3-2.7C.36-1.8 .4-1 .42-.2L.62-.21C.56-1.1 .46-1.9 .3-2.7Z", "#1c1030", `opacity=".2"`) + F("M-1.02-.52Q-.5-.38 0-.46Q.5-.36 .96-.5L.98-.28Q.5-.14 0-.24Q-.5-.16-1-.3Z", SAUM)
  + `</g><g id="fu-sternsinger-umhang"><path d="M-.25-4.05C-.6-3.98-.76-3.8-.82-3.4C-.95-2.5-1.25-1.5-1.36-.72Q-1.1-.56-.72-.66C-.5-1.7-.34-2.8 .06-3.76Z"/>` + F("M-.25-4.05C-.6-3.98-.76-3.8-.82-3.4C-.95-2.5-1.25-1.5-1.36-.72Q-1.24-.64-1.08-.63C-.9-1.7-.74-3.1-.25-4.05Z", "#1c1030", `opacity=".2"`) + F("M-.72-.66C-.5-1.7-.34-2.8 .06-3.76L.16-3.72C-.2-2.8-.38-1.7-.58-.68ZM-.3-4.08Q0-3.72 .28-4.02L.3-3.84Q0-3.54-.36-3.92Z", SAUM)
  + `</g><g id="fu-sternsinger-krone">` + F("M-.64 .1L-.74-.72L-.42-.34L-.2-.86L.04-.36L.32-.84L.48-.3L.78-.64L.68 .06Q0 .24-.64 .1Z", GOLD) + F("M-.64 .1L-.74-.72L-.42-.34L-.3-.6L-.24 .17Q-.46 .15-.64 .1Z", GOLD_S) + F("M-.65 .02Q0 .16 .69-.02L.68 .1Q0 .26-.64 .14Z" + kreis(-.2, -.88, .07) + kreis(.32, -.86, .07) + kreis(-.74, -.74, .07) + kreis(.78, -.66, .07), "#f3d98f") + F(kreis(0, -.12, .1) + kreis(.44, -.14, .08), "#3f6f92") + `</g></defs>`;
// Krone auf dem Kopf; t = wie tief sie sitzt, q = Breite
const krone = (t = 0, q = 1) => `<use href="#fu-sternsinger-krone" transform="translate(.05 ${f(-5.06 + t)}) scale(${q} 1)"/>`;
// Stern mit acht Strahlen: je Strahl eine Hälfte (w = Winkel der Kehle)
const strahlen = w => Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4, r = i % 2 ? .92 : 1.36, p = (q, a) => `${f(Math.cos(a) * q)} ${f(Math.sin(a) * q)}`; return `M0 0L${p(r, a)}L${p(.5, a + w)}Z`; }).join("");
// ---- Domsilhouette für die Laterne ---- grob, r = halbe Breite, Grundlinie bei y = 0
const DOM = "M-1 0V-.5H-.84V-.86L-.74-1.1L-.64-.86V-.5H-.5V-.72H-.36V-1.12Q-.36-1.36-.2-1.44V-1.58L-.12-1.8L-.04-1.58V-1.44Q.12-1.36 .12-1.12V-.72H.5V-.9L.62-1.16L.74-.9V-.5H1V0Z";
// ---- Sandfarben: Licht, Grund, Schatten, Löcher
const S1 = "#efd69c", S2 = "#dcb872", S3 = "#bd9350", S4 = "#8f6a38";
// Turm aus Sand: links Schatten, rechts Licht. Helm spitz oder (rund) als Haube mit Laterne
const sandturm = (x, b, u, o, h, rund) => { const X = q => f(x + b * q), Y = q => f(o - h * q), haube = q => rund ? `C${X(q)} ${Y(.34)} ${X(q * .4)} ${Y(.4)} ${X(q * .26)} ${Y(.6)}V${Y(.76)}L${x} ${Y(1)}` : `L${X(q * .36)} ${Y(.55)}L${x} ${Y(1)}`, zu = q => rund ? `L${X(q * .26)} ${Y(.76)}V${Y(.6)}C${X(q * .4)} ${Y(.4)} ${X(q)} ${Y(.34)} ${X(q)} ${o}` : `L${X(q * .36)} ${Y(.55)}L${X(q)} ${o}`;
  return [`M${X(-1)} ${u}L${X(-.9)} ${o}H${X(.9)}L${X(1)} ${u}ZM${X(-1.1)} ${o}${haube(-1.1)}${zu(1.1)}Z`, `M${X(-1)} ${u}L${X(-.9)} ${o}H${X(-.3)}L${X(-.34)} ${u}ZM${X(-1.1)} ${o}${haube(-1.1)}${zu(-.3)}Z`, `M${X(.5)} ${u}L${X(.46)} ${o}H${X(.9)}L${X(1)} ${u}ZM${X(.5)} ${o}${haube(.5)}${zu(1.1)}Z`]; };
const sand = tuerme => [S2, S3, S1].map((c, i) => F(tuerme.map(t => sandturm(...t)[i]).join(""), c)).join("") + F(tuerme.map(([x, b, u, o]) => `M${f(x - b * 1.1)} ${o}H${f(x + b * 1.1)}L${f(x + b * .94)} ${f(o + .12)}H${f(x - b * .94)}Z`).join(""), S3);
// ---- Hund, der sitzt und die Nase in den Rauch hält ---- Blick nach links, Pfoten auf y = 0
const SCHNUPPERT = spiegelt(schattenhund() + F(K("-.75,-.1 -1.3,-.12 -1.9,-.4 -2.3,-.95! -2,-.24 -1.4,.02 -.7,0"), "#a87545") + F(K("-1,-.3 -1,-1 -.62,-1.75 -.1,-2.35 .4,-2.75 .95,-2.5 1,-1.7 .86,-1 .84,-.2 1.14,-.13 1.2,0! .52,0! .4,-.5 .2,0! -.75,0!"), "#c08a55") + F(K(".5,-2.3 .95,-2.4 1,-1.7 .86,-1 .66,-.9 .6,-1.6"), "#e6cba6") + F(K("-.5,-.06 -.92,-.5 -.68,-1.15 -.08,-1.1 .2,-.56 .1,-.16 .56,-.13 .6,0! -.4,0!"), "#a87545") + F(K("-.66,-1.7 -.1,-2.35 .3,-2.66 .3,-2.2 -.1,-1.7 -.5,-1.3"), "#8a5f3c")
  + dreh("fu-grill-schnuppert", .55, -2.5, F(K("-.1,-2.3 0,-3.1 .4,-3.5 .85,-3.5 1.1,-3.32 1.42,-3.42 1.78,-3.46 1.88,-3.3 1.72,-3.12 1.3,-2.92 1,-2.7 1,-2.3 .4,-2.1"), "#c08a55") + F(K("1.06,-3.1 1.5,-3.24 1.86,-3.3 1.72,-3.12 1.3,-2.92 1,-2.7 1,-2.3 .86,-2.6"), "#e6cba6") + F(K("1.7,-3.5 1.9,-3.54 1.98,-3.38 1.84,-3.28 1.72,-3.36"), TINTE) + L("M1.74-3.14Q1.5-3.02 1.3-3.08", "#8a5f3c", .05) + L("M.84-3.22Q.96-3.14 1.06-3.26", TINTE, .07)
    + F(K(".1,-3.3 .4,-3.42 .56,-3.1 .44,-2.6 .16,-2.3 -.04,-2.6"), "#7d5638") + F(K(".1,-3.3 .24,-3 .2,-2.6 .16,-2.3 -.04,-2.6"), "#64432b"))
  // Serviette
  + F(K(".02,-2.42! .5,-2.28 1.08,-2.5! 1.2,-2.2 .96,-1.5! .5,-1.96 -.02,-2.1"), "#f6efe6") + F(K(".02,-2.42! .5,-2.28 1.08,-2.5! 1.12,-2.36 .5,-2.1 0,-2.26"), "#d8485a"));
function schattenhund() { return E(-.1, 0, 1.6, .17, "#112", `opacity=".14"`); }
export default [
  // Tischtennis an der Betonplatte: Sie bleibt stehen, er rennt, die Katze ist Schiedsrichterin
  { n: "tischtennis", ort: "ufer", platz: "ufer-*", zeit: "fsh", wetter: "sb",
    bild: szene(schatten(2.9) + am(0, -2.5, .92, KATZE_VORN)
      // Platte aus Waschbeton mit Stahlnetz
      + F("M-2.1-2.2H-1.2L-1 0H-2.3ZM1.2-2.2H2.1L2.3 0H1Z", "#bdb6ab") + F("M-2.1-2.2H-1.75L-1.9 0H-2.3ZM1.2-2.2H1.5L1.36 0H1ZM-2.1-2.2H-1.2L-1.17-1.95H-2.12ZM1.2-2.2H2.1L2.12-1.95H1.17Z", "#978f88")
      + F("M-2.6-2.54H2.6L2.8-2.36H-2.8Z", "#6d9c8d") + F("M-2.6-2.54H2.6L2.62-2.51H-2.62ZM-2.77-2.4H2.77L2.8-2.36H-2.8Z", "#f3f0e8") + F(rechteck(-2.8, -2.36, 5.6, .22), "#d6cfc3") + F(rechteck(-2.8, -2.2, 5.6, .06), "#a9a198")
      + F("M-.14-2.36V-2.92L.1-3.08V-2.52Z", "#a3abad") + F("M-.14-2.92L.1-3.08V-3L-.14-2.84Z", "#e9ebe8")
      // er
      + E(-4.3, 0, 1.5, .17, "#112", `opacity=".14"`) + am(-4.4, .22, 1, knie({ x: -.26, a: -28, c: -44, w: 24, hose: "#3f4657", schuh: "#d9d4cb", fern: true }) + knie({ x: .26, a: 42, c: -6, hose: "#3f4657", schuh: "#f3eee6" }) + gedreht(8, 0, -2.05, figur({ mantel: "#5b8fae", hose: "#3f4657", haar: "#2c2624", haut: HAUT[1], kurzarm: true, schatten: false, beine: "", armV: [1.42, -3.14], armH: [-1.2, -2.9], klV: "fu-tischtennis-links", inHand: schlaeger(1.42, -3.14, 24, "#c8102e", "#d9a982") }) + F("M-.57-5.04Q.06-4.94 .6-5.12L.62-4.95Q.06-4.76-.58-4.85Z", "#f3eee6")))
      // sie
      + leute(4.3, { s: -1, mantel: "#a987b8", rock: true, kopf: "dutt", haar: "#b7aea6", brille: true, armV: [-1.3, -3.02], klV: "fu-tischtennis-rechts", inHand: schlaeger(-1.3, -3.02, -16, "#3f6f92", "#e8c9a8") })
      + `<g class="fu-tischtennis-ball"><g class="fu-tischtennis-x"><circle class="fu-tischtennis-y" r=".19" fill="#f08a3a"/></g></g>`),
    css: TT },
  // Slackline: Er rudert mit den Armen, hinter ihm sitzt ein Eichhörnchen auf dem Band und knabbert
  { n: "slackline", ort: "ufer", platz: "ufer-*", zeit: "fs", stufe: 2, wetter: "sb",
    bild: szene(schatten(1.3, 1) + am(-4.3, 0, 1, BOCK) + am(4.6, 0, 1, BOCK)
      + [-2.35, -3].map((x, i) => F(pfad("M-.27-.44C-.32-.24-.32-.1-.3 0H.5C.66 0 .66-.15 .52-.2C.36-.25 .26-.28 .16-.46Z", 1, x, -i * .02), i ? "#dba63f" : "#b8863a") + F(rechteck(x - .3, -.1, .92, .1), "#f3eee6")).join("")
      // Band, Ratsche, Erdanker
      + L("M-5.9-.08V-.34M6.1-.08V-.34", "#7d8a88", .2) + L("M-5.9-.2L-4.3-1.84Q-2-1.66 1-1.36Q3-1.62 4.6-1.84L6.1-.2", "#c8102e", .16) + L("M-4.2-1.85Q-2-1.68 1-1.38Q3-1.64 4.5-1.85", "#e0586a", .05)
      + gedreht(47, 5.5, -.86, F(rechteck(5.2, -1.02, .66, .3), "#8b979b") + F(rechteck(5.2, -1.02, .66, .1), "#c3cbcc"))
      + am(-2, -1.62, .68, eichhoernchen({ haltung: "sitzt", klKopf: "fu-slackline-nagt" }).replace(/<ellipse[^>]*opacity="\.1[0-9]"\/>/, ""))
      + dreh("fu-slackline-wackelt", 1, -1.4, am(1, -1.33, 1, dreh("fu-slackline-bein", -.14, -2.05, knie({ x: -.14, a: -26, c: -56, w: 62, hose: "#55607a", schuh: HAUT[0], fern: true })) + knie({ x: .02, a: 24, c: -20, w: 0, hose: "#55607a", schuh: HAUT[0] })
        + figur({ mantel: "#4f9088", haar: "#8a5a34", kurzarm: true, schatten: false, beine: "", armV: [1.66, -4.52], armH: [-1.62, -4.34], klV: "fu-slackline-arm", klH: "fu-slackline-arm2" })))),
    css: `.fu-slackline-wackelt{animation:fu-slackline-wackelt 7s ease-in-out -5s infinite}@keyframes fu-slackline-wackelt{0%,100%{transform:rotate(0deg)}14%{transform:rotate(2deg)}24%{transform:rotate(-3deg)}34%{transform:rotate(7deg)}43%{transform:rotate(-7deg)}52%{transform:rotate(5deg)}61%{transform:rotate(-3deg)}72%,86%{transform:rotate(1deg)}}
.fu-slackline-arm,.fu-slackline-arm2{animation:fu-slackline-arm 7s ease-in-out -5s infinite}.fu-slackline-arm2{animation-name:fu-slackline-arm2}@keyframes fu-slackline-arm{0%,72%,100%{transform:rotate(0deg)}24%{transform:rotate(14deg)}34%{transform:rotate(-26deg)}43%{transform:rotate(30deg)}52%{transform:rotate(-20deg)}61%{transform:rotate(12deg)}}
@keyframes fu-slackline-arm2{0%,72%,100%{transform:rotate(0deg)}24%{transform:rotate(10deg)}34%{transform:rotate(-34deg)}43%{transform:rotate(18deg)}52%{transform:rotate(-24deg)}61%{transform:rotate(8deg)}}
.fu-slackline-bein{animation:fu-slackline-bein 7s ease-in-out -5s infinite}@keyframes fu-slackline-bein{0%,80%,100%{transform:rotate(0deg)}14%{transform:rotate(-5deg)}24%{transform:rotate(8deg)}34%{transform:rotate(-16deg)}43%{transform:rotate(26deg)}52%{transform:rotate(-14deg)}61%{transform:rotate(10deg)}72%{transform:rotate(-3deg)}}
.fu-slackline-nagt{animation:fu-slackline-nagt 3.4s ease-in-out infinite}@keyframes fu-slackline-nagt{0%,36%,64%,100%{transform:rotate(0deg)}42%,54%{transform:rotate(6deg)}48%,60%{transform:rotate(1deg)}}` },
  // Drohnenpilot: Das Frühstück kommt pünktlich, zwei Tauben warten schon am Landeplatz
  { n: "drohnenpilot", ort: "ufer", platz: "ufer-*", stufe: 2, wetter: "sb",
    bild: szene(schatten(1.5, -3.6) + E(2.3, .06, 2, .24, "#e0863c") + E(2.3, .05, 1.72, .19, "#f3eee6") + E(2.3, .05, 1.5, .16, "#e0863c") + F("M1.8-.05H2.06L2.05 .02H2.55L2.54-.05H2.8L2.86 .16H2.6L2.57 .09H2.03L2 .16H1.74Z", "#f3eee6")
      + am(-.5, 0, .82, taube(1, -.6)) + am(5.1, 0, .82, taube(-1, 1.1))
      + ruht(-3.6, { mantel: "#63739b", hose: "#4f4a48", kopf: "kappe", hut: "#4b5261", haar: "#a8693c", bart: "kurz", schatten: false, armH: [1.2, -3.02], armV: [.98, -2.96],
        inHand: F("M.72-3.3L1.74-3.42L1.8-3.02L.8-2.9Z", "#3a3b42") + F("M.98-3.34L1.06-4.02L1.96-4.1L1.72-3.42Z", "#4b4d55") + F("M1.06-3.42L1.12-3.94L1.84-4.02L1.66-3.49Z", "#a9cfdb") + F("M1.06-3.42L1.09-3.66L1.72-3.72L1.66-3.49Z", "#a6c48b") + L("M1.74-3.36L1.98-3.7", "#3a3b42", .07) + L("M.8-3.02H1.06", HAUT[0], .12) }, 3.4)
      + `<g class="fu-drohnenpilot-schwebt">` + am(2.3, -7.4, 1, dreh("fu-drohnenpilot-seil", 0, .7, L("M0 .6V2.2", "#8d847a", .06) + F(kreis(0, 2.2, .07), "#8d847a") + am(0, 2.84, .82, BREZEL)) + DROHNE + F(kreis(-.56, .02, .07), "#8ccf7e")
        + `<circle class="fu-blink" style="--d:.8s" cx=".56" cy=".02" r=".09" fill="#c8102e"/>`) + `</g>`),
    css: `.fu-drohnenpilot-schwebt{animation:fu-drohnenpilot-schwebt 9s ease-in-out infinite}@keyframes fu-drohnenpilot-schwebt{0%,100%{transform:translate(-.5px,-.2px) rotate(1deg)}22%{transform:translate(.3px,.3px) rotate(-2deg)}45%{transform:translate(.5px,.9px) rotate(1deg)}62%{transform:translate(0,1.1px) rotate(0deg)}80%{transform:translate(-.3px,0) rotate(-1deg)}}
.fu-drohnenpilot-seil{animation:fu-drohnenpilot-seil 2.1s ease-in-out infinite alternate}@keyframes fu-drohnenpilot-seil{from{transform:rotate(-6deg)}to{transform:rotate(5deg)}}` },
  // Vogelguckerin: Im Buch ist er abgebildet, durchs Fernglas sucht sie ihn – er sitzt auf ihrem Hut
  { n: "vogelgucker", ort: "ufer", platz: "ufer-*", wetter: "sb",
    bild: szene(am(.3, 0, .88, schatten(1.6, 3.4)
      // Spektiv auf dem Dreibein
      + L("M3.4-3.1L2.5-.04M3.5-3.1L4.5-.04", "#7b776f", .17) + L("M3.45-3.1L3.6 0", "#57534e", .17) + L("M3.06-1.9H3.92", "#57534e", .09) + F("M3.2-3.5H3.7L3.64-2.96H3.28Z", "#57534e")
      + gedreht(-9, 3.4, -3.8, F("M1.9-4.02H2.6V-3.6H1.9Z", "#3f403f") + F("M2.5-4.14H4.2L4.3-4.24H5.3V-3.3H4.3L4.2-3.42H2.5Z", "#7f8d78") + F("M2.5-3.66H4.25L5.3-3.58V-3.3H4.3L4.2-3.42H2.5Z", "#637060") + F("M4.3-4.24H5.3V-4.1H4.26Z", "#a3af9a") + F("M5.18-4.28H5.42V-3.26H5.18Z", "#3f403f") + F("M3.1-4.14H3.24V-3.42H3.1Z", "#4f5a4d")))
      + ruht(-1.6, { mantel: "#8a9a6b", hose: "#77695a", schuh: "#6b4a34", kopf: "hut", hut: "#cdb98e", haar: "#c4bbb0", brille: false, armV: [1.16, -4.5], armH: [1.3, -2.78],
        hinten: F(K("-1.5,-3.7 -1.1,-3.95 -.5,-3.9 -.4,-2.1 -1.1,-1.98 -1.56,-2.2"), "#a5683c") + F(K("-1.5,-3.7 -1.1,-3.95 -1,-3.9 -1.14,-2.9 -1.1,-1.98 -1.56,-2.2"), "#85502e") + F("M-1.46-3.14H-.5V-2.98H-1.5Z", "#6b4023") + F(rechteck(-1.14, -3.2, .22, .3), "#d9bd7a"),
        // Bestimmungsbuch, aufgeschlagen bei genau diesem Vogel
        inHandH: gedreht(-12, 1.5, -2.9, F("M.96-3.02Q1.4-2.86 1.72-3Q2.1-2.86 2.5-3.02L2.44-2.84Q2.08-2.7 1.72-2.84Q1.36-2.7 1-2.84Z", "#4f6f7f") + F("M.98-3.72Q1.4-3.94 1.72-3.74V-2.98Q1.4-3.12 .98-2.98Z", "#e3dccf") + F("M1.72-3.74Q2.08-3.94 2.46-3.72V-2.98Q2.08-3.12 1.72-2.98Z", "#fdfaf2") + L("M1.12-3.58L1.58-3.62M1.12-3.42L1.58-3.46M1.12-3.26L1.46-3.29", "#b5aea4", .05) + am(2.08, -3.14, .4, vogel({ farbe: "#7d6650", bauch: "#d9703a", schnabel: "#57504a" }))),
        inHand: F("M.64-4.98H1.02L1.06-5.02H1.66V-4.44H1.06L1.02-4.5H.64Z", "#3f403f") + F("M.64-4.98H1.02L1.06-5.02H1.66V-4.88H.64Z", "#6b6c69") + F("M1.6-5.06H1.74V-4.4H1.6Z", "#2f302f") + L("M.98-4.44Q1.1-4.36 1.24-4.42", HAUT[0], .15) }, 4)
      + dreh("fu-vogelgucker-vogel", -1.5, -5.62, am(-1.5, -5.62, .8, vogel({ farbe: "#7d6650", bauch: "#d9703a", schnabel: "#57504a" })))),
    css: `.fu-vogelgucker-vogel{animation:fu-vogelgucker-vogel 6s ease-in-out infinite}@keyframes fu-vogelgucker-vogel{0%,18%,64%,100%{transform:translate(0,0) rotate(0deg)}22%{transform:translate(.1px,-.22px) rotate(-4deg)}26%{transform:translate(.24px,0) rotate(0deg)}34%,46%{transform:translate(.3px,.02px) rotate(34deg)}56%{transform:translate(.24px,0) rotate(0deg)}60%{transform:translate(.1px,-.22px) rotate(-4deg)}}` },
  // Schatzsucher: Mainz ist römisch – und der Besitzer trägt den Helm noch
  { n: "schatzsucher", ort: "ufer", platz: "ufer-weg", stufe: 2, spiegeln: true,
    bild: `<g transform="translate(714 0)">` + szene(
      // Spaten und die bisherige Ausbeute: eine Dose
      E(-4.7, 0, 1.15, .17, "#112", `opacity=".14"`) + gedreht(-6, -4.2, 0, L("M-4.2-.5V-3.5", "#b98d5f", .17) + L("M-4.56-3.56H-3.84", "#7a5233", .2) + F("M-4.6-1.2H-3.8V-.1H-4.6Z", "#8b979b") + F("M-4.6-1.2H-4.36V-.1H-4.6Z", "#6b777c")) + F("M-5-.02Q-4.9-.46-4.5-.42Q-4.2-.76-3.8-.4Q-3.4-.36-3.3-.02Z", "#8a6748") + F("M-5-.02Q-4.9-.46-4.5-.42L-4.2-.02Z", "#6f5139")
      + F("M-5.84-.66H-5.3V-.06H-5.84Z", "#a9b2b3") + F("M-5.84-.66H-5.7V-.06H-5.84ZM-5.84-.46H-5.3V-.42H-5.84ZM-5.84-.28H-5.3V-.24H-5.84Z", "#7d8789") + E(-5.57, -.66, .27, .08, "#d5dad8")
      // Helm in der Grube
      + `<clipPath id="fu-schatzsucher-grube"><rect x="1" y="-6" width="6" height="5.72"/></clipPath><g clip-path="url(#fu-schatzsucher-grube)"><g class="fu-schatzsucher-helm">` + am(4.15, -.2, .76, HELM) + `</g></g>`
      + F(K("2.3,0! 2.65,-.28 3.1,-.24 3.5,-.42 4,-.32 4.6,-.46 5.1,-.36 5.5,-.5 5.8,-.2 6,0!"), "#8a6748") + F(K("2.3,0! 2.65,-.28 3.1,-.24 3,-.1 3.6,-.14 3.5,0!|4.4,0! 4.6,-.2 5.1,-.14 5.5,-.3 5.8,-.2 6,0!"), "#6f5139") + F(kreis(2.7, -.3, .1) + kreis(5.3, -.42, .12) + kreis(3.8, -.34, .08), "#a98463")
      + E(-2, 0, 1.5, .17, "#112", `opacity=".14"`) + am(-2, 0, 1, knie({ x: -.24, a: -20, c: -24, w: 8, hose: "#6d6254", schuh: "#5b4636", fern: true }) + knie({ x: .24, a: 20, c: 14, w: -4, hose: "#6d6254", schuh: "#6b4f3b" })
        + `<g transform="translate(0 .1)">` + figur({ mantel: "#7d8f63", kopf: "hut", hut: "#c2a06c", haar: "#9a8f84", bart: true, schatten: false, beine: "", hinten: F(K("-1.4,-3.6 -1,-3.85 -.4,-3.8 -.4,-2.3 -1,-2.2 -1.44,-2.45"), "#a5683c") + F(K("-1.4,-3.6 -1,-3.85 -1,-3 -1,-2.2 -1.44,-2.45"), "#85502e") + F("M-1.38-3.1H-.5V-2.96H-1.42Z", "#6b4023"),
          armV: [1.18, -2.68], klV: "fu-schatzsucher-sucht", inHand: L("M.46-3L3.62-.62", "#4b4d55", .15) + L("M.5-2.97L1.9-1.92", "#8b979b", .06) + F("M.1-3.34L.66-3L.5-2.74L.04-2.98Z", "#3a3b42") + gedreht(37, 1.6, -2.3, F("M1.35-2.66H2.05V-2.24H1.35Z", "#3a3b42") + F("M1.44-2.6H1.84V-2.36H1.44Z", "#a9cfdb")) + L("M1.1-2.5L1.26-2.86", "#3a3b42", .12) + L("M1.1-2.76L1.26-2.7", HAUT[0], .14)
            + gedreht(5, 3.75, -.5, E(3.75, -.46, .86, .2, "#3a3b42") + E(3.75, -.52, .86, .2, "#63666f") + E(3.75, -.52, .4, .08, "#3a3b42")) })
        // Kopfhörer über dem Hut
        + F("M-.24-5.72Q-.06-5.84 .12-5.72L.06-4.8H-.18Z", "#3a3b42") + E(-.06, -4.6, .25, .32, "#3a3b42") + E(-.1, -4.6, .15, .22, "#63666f") + `</g>`)
      + `<g class="fu-schatzsucher-ton">` + L("M1.25-1.5Q1.75-1.8 2.25-1.5M1-2Q1.75-2.44 2.5-2", "#c9962e", .13) + `</g>`) + `</g>`,
    css: `.fu-schatzsucher-sucht,.fu-schatzsucher-helm,.fu-schatzsucher-ton,.fu-schatzsucher-augen{animation:fu-schatzsucher-sucht 8s ease-in-out infinite}@keyframes fu-schatzsucher-sucht{0%,50%,100%{transform:rotate(0deg)}12%,37%{transform:rotate(-4deg)}25%{transform:rotate(2deg)}64%,92%{transform:rotate(1deg)}}
.fu-schatzsucher-ton{animation-name:fu-schatzsucher-ton;animation-timing-function:linear}@keyframes fu-schatzsucher-ton{0%,49%,71%,100%{opacity:0}51%,55%{opacity:1}57%{opacity:.1}59%,63%{opacity:1}65%{opacity:.1}67%,70%{opacity:1}}
.fu-schatzsucher-helm{animation-name:fu-schatzsucher-helm}@keyframes fu-schatzsucher-helm{0%,26%,72%,100%{transform:translate(0,.5px) rotate(0deg)}32%,66%{transform:translate(0,-.12px) rotate(0deg)}}
.fu-schatzsucher-augen{animation-name:fu-schatzsucher-augen;transform-box:fill-box;transform-origin:50% 50%}@keyframes fu-schatzsucher-augen{0%,43%,47%,57%,61%,100%{transform:scale(1,1)}45%,59%{transform:scale(1,.1)}}` },
  // Schneemannbau: Er bekommt den Zylinder – und sein Dackel gerade die Nase
  { n: "schneemannbau", ort: "ufer", platz: "ufer-*", zeit: "w", wetter: "nsb",
    bild: szene(schatten(1.7, -1.2) + E(2.75, 0, 1.5, .17, "#112", `opacity=".12"`)
      // Schlitten als Leiter
      + E(-3.5, 0, 1.4, .17, "#112", `opacity=".14"`) + L("M-4.9-.5Q-5-.1-4.5-.07H-2.3M-4.3-.1V-.85M-2.8-.1V-.85", "#8f6a45", .17) + F("M-4.8-1.02H-2.2V-.82H-4.8Z", "#c99f6c") + F("M-4.8-.88H-2.2V-.82H-4.8Z", "#9a6f45")
      + am(-3.15, -1.02, .84, figur({ mantel: "#d9a441", hose: "#4f6278", kopf: "muetze", hut: "#3f7f86", haar: "#8a5a34", schuh: "#7a4a38", schatten: false, vorn: F(rechteck(-.5, -4.1, .96, .34), "#3f7f86") + F("M-.5-3.9L-.14-3.9L-.3-2.9H-.62Z", "#35696f"), armH: [1.9, -4.4], armV: [1.72, -4.1], klV: "fu-schneemannbau-hut", inHand: am(2.32, -4.68, 1.19, gedreht(-5, 0, 0, F("M-.5-.1L-.56-1.2Q0-1.34 .56-1.2L.5-.1Z", "#4a474d") + F("M-.5-.1L-.56-1.2Q-.4-1.25-.2-1.27L-.16-.1Z", "#35333a") + F("M-.51-.42Q0-.34 .52-.42L.5-.1H-.5Z", "#8f2f3f") + E(0, -.06, .92, .16, "#35333a") + E(0, -.1, .92, .13, "#4a474d"))) }))
      // Schneemann
      + F("M-3-.02Q-2.4-.34-1.2-.3Q.2-.34 .7-.02Z", "#dfe6ed") + kugel(-1.2, -1.2, 1.32) + kugel(-1.2, -3.05, .96) + kugel(-1.2, -4.4, .7)
      + F(kreis(-1.1, -2.75, .09) + kreis(-1.1, -2.35, .09) + kreis(-1.14, -1.9, .09) + kreis(-1.06, -4.56, .09) + kreis(-.72, -4.55, .08) + kreis(-1.06, -4.1, .05) + kreis(-.92, -4.04, .05) + kreis(-.76, -4.05, .05), TINTE) + F("M-.96-4.44Q-.5-4.42 .14-4.2Q-.5-4.2-.92-4.24Z", "#e98b3e") + F("M-.9-4.28Q-.5-4.28 .14-4.2Q-.5-4.18-.92-4.24Z", "#c46d2c")
      + F("M-1.84-3.96Q-1.2-3.62-.56-3.94L-.5-3.64Q-1.2-3.28-1.9-3.66Z", "#c8102e") + F("M-.86-3.62L-.5-3.72L-.32-2.7L-.72-2.62Z", "#c8102e") + F("M-1.5-3.83L-1.3-3.79V-3.47L-1.5-3.5ZM-1-3.8L-.8-3.84V-3.52L-1-3.48ZM-.8-3.28L-.44-3.36L-.4-3.18L-.78-3.1ZM-.72-2.62L-.32-2.7L-.3-2.58L-.7-2.5Z", "#f6efe6")
      + L("M-2-3L-2.9-3.5M-2.6-3.33L-2.72-3.66", "#6b4f3b", .13) + L("M-.4-2.95L1.1-2.5M.62-2.64L.9-2.9M1.1-2.5L1.34-2.66M1.1-2.5L1.3-2.34", "#6b4f3b", .13)
      // Leine und Schneedackel
      + L("M1.05-2.5Q1.5-1.5 3.5-1.32", "#c8102e", .09) + F("M1.4-.02Q2-.24 3.9-.22Q4.6-.2 4.8-.02Z", "#dfe6ed") + L("M1.66-1.02Q1.2-1.2 1.16-1.66", "#6b4f3b", .14) + kugel(1.98, -.36, .3) + kugel(3.3, -.34, .3) + kugel(2.02, -.82, .5, .9) + kugel(2.72, -.84, .5, .9) + kugel(3.36, -.9, .48, .9) + kugel(3.78, -1.5, .5, .9) + F(K("4.05,-1.64 4.5,-1.55 4.62,-1.38 4.4,-1.24 4,-1.22"), "#f7f8f8") + F(K("4.58,-1.34 4.4,-1.24 4,-1.22 3.9,-1.3"), "#d3dde7") + F(K("3.5,-1.86 3.72,-1.78 3.7,-1.3 3.5,-1 3.34,-1.3"), "#7a5a43") + F(kreis(3.98, -1.62, .08), TINTE)
      + spiegelt(am(-5.75, 0, .78, kniet({ mantel: "#a8587a", hose: "#5d6784", kopf: "muetze", hut: "#e6ddd0", haar: "#3f3029", haut: HAUT[1], schuh: "#57463c", klV: "fu-schneemannbau-nase" }, [1.42, -1.78], 14)))
      + dreh("fu-schneemannbau-nase", 5.3, -2, E(4.62, -1.44, .13, .12, TINTE))),
    css: `.fu-schneemannbau-hut{animation:fu-schneemannbau-hut 6s ease-in-out infinite}@keyframes fu-schneemannbau-hut{0%,30%,62%,100%{transform:rotate(0deg)}12%{transform:rotate(-9deg)}20%{transform:rotate(-7deg)}46%{transform:rotate(-5deg)}52%{transform:rotate(-1deg)}}
.fu-schneemannbau-nase{animation:fu-schneemannbau-nase 6s ease-in-out infinite}@keyframes fu-schneemannbau-nase{0%,40%,100%{transform:rotate(0deg)}60%,70%{transform:rotate(5deg)}80%{transform:rotate(-1deg)}}` },
  // Glühweinstand: Ihm ist warm, seine Brille ist beschlagen
  { n: "gluehweinstand", ort: "ufer", platz: "ufer-*", zeit: "w",
    bild: szene(TASSE + schatten(4.3, -1.9) + E(4.2, 0, 1.3, .17, "#112", `opacity=".14"`)
      // Hütte: Rückwand im warmen Licht, Regal, Verkäuferin
      + F(rechteck(-5.3, -6.3, 6.9, 6.3), "#8a5f3f") + F(rechteck(-5, -6.2, 6.3, 4), "#f0cf94") + F("M-5-6.2H1.3V-5.5H-5ZM-5-5.5H-4.5V-2.2H-5Z", "#d9ab6c") + F([-4, -3, -2, -1, 0].map(x => rechteck(x, -6.2, .05, 4)).join(""), "#dcb67c")
      + F(rechteck(-4.9, -4.5, 2, .14) , "#8a5f3f") + [-4.6, -4.15, -3.7, -3.25].map((x, i) => tasse(x, -4.5, i % 2 ? "#3f6f5a" : "#b3263a", .8)).join("")
      + am(-2.2, 0, 1, F(rumpfform(), "#4f7a66") + F("M-.25-4.05C-.5-3.98-.66-3.84-.69-3.5C-.71-3.2-.61-2.9-.61-2.3H-.2C-.1-3-.3-3.5-.25-4.05Z", "#42675a") + kopfbild({ x: .08, y: -4.66, kopf: "muetze", hut: "#e6ddd0", haar: "#8a5a34", haut: HAUT[4], hals: true }) + F("M-.34-3.5H.44L.5-2.3H-.46Z", "#f3eee6") + L("M-.3-3.5L-.2-4M.38-3.5L.2-3.98", "#f3eee6", .1)
        + dreh("fu-gluehweinstand-kelle", .3, -3.7, armbild({ von: [.3, -3.7], bis: [1.3, -4.02], mantel: "#4f7a66", haut: HAUT[4] }) + L("M1.2-4.3L1.9-2.9", "#7d8a8f", .1) + L("M1.24-4.04H1.42", HAUT[4], .14)))
      // Kupferkessel
      + dampf(-.4, -3.9, 1.3, 0, 3.2, .8) + dampf(.2, -3.9, 1.3, -1.6, 3.2, .7) + L("M-1.2-3.4Q-1.5-3.3-1.3-3.06M.88-3.4Q1.16-3.3.96-3.06", "#8f5128", .12) + F("M-1.2-3.74H.88V-2.9Q.8-2.4 .4-2.4H-.72Q-1.12-2.4-1.2-2.9Z", "#c47a45") + F("M-1.2-3.74H-.62V-2.4H-.72Q-1.12-2.4-1.2-2.9Z", "#9a572d") + F("M.2-3.6H.5V-2.7H.2Z", "#e3a878") + E(-.16, -3.74, 1.06, .2, "#e0a070") + E(-.16, -3.72, .9, .14, "#6b2433") + E(.2, -3.7, .2, .07, "#e0a13f")
      // Theke aus Brettern, Tannengrün
      + F(rechteck(-5.3, -2.3, 6.9, 2.26), "#a8744a") + F([-5.3, -3.35, -1.4, .55].map(x => rechteck(x, -2.3, .96, 2.26)).join(""), "#b3805a") + F([-4.36, -3.4, -2.44, -1.46, -.42, .52].map(x => rechteck(x, -2.3, .06, 2.26)).join("") + rechteck(-5.3, -2.3, 6.9, .2) + rechteck(-5.3, -.3, 6.9, .26), "#7d5233") + F("M-5.6-2.56H1.9V-2.3H-5.6Z", "#c99560") + F("M-5.6-2.36H1.9V-2.28H-5.6Z", "#8a5f3f")
      + tasse(-4.6, -2.56) + tasse(-3.9, -2.56)
      + F(herzform(-1.85, -1.2, .62), "#f0cf94")
      // Pfosten, Dach aus Schindeln, Giebelschild
      + F(rechteck(-5.3, -6.3, .28, 4) + rechteck(1.32, -6.3, .28, 4), "#7d5233")
      + F("M-5.1-8H1.4L2.3-6.2H-6Z", "#8f6750") + F("M-5.1-8H-3.9L-4.6-6.2H-6Z", "#775341") + [-7.5, -7.05, -6.6].map((y, j) => strich(`M${f(-5.3 - j * .23)} ${y}H${f(1.6 + j * .22)}`, "#6b4a3a", .08, ".44 .2", j * .32)).join("") + F("M-5.1-8H1.4L1.48-7.84H-5.18Z", "#b0876c")
      + `<g class="fu-gluehweinstand-schnee">` + F(K("-5.15,-8.05 -4,-8.24 -2,-8.2 0,-8.26 1.45,-8.05 1.9,-7.3! 1.2,-7.5 .6,-7.2 -.2,-7.5 -1.2,-7.3 -2.2,-7.6 -3.3,-7.26 -4.4,-7.5 -5.6,-7.2!"), "#f7f8f8") + F(K("-5.6,-7.2! -4.4,-7.5 -3.3,-7.26 -2.2,-7.6 -1.2,-7.3 -.2,-7.5 .6,-7.2 1.2,-7.5 1.9,-7.3! 1.2,-7.66 .5,-7.42 -.3,-7.66 -1.2,-7.5 -2.2,-7.78 -3.3,-7.46 -4.4,-7.7"), "#cfdae5") + `</g>`
      // Girlande mit Lichtern
      + `<path fill="none" stroke="#3a5f47" stroke-width=".3" d="${TANNE}"/>` + strich(TANNE, "#4f7a5a", .52, ".1 .13") + strich(TANNE, "#6f9a72", .3, ".07 .29", .1)
      + [0, 1].map(k => `<path class="fu-blink" style="--d:2.2s;--v:${-k * 2.2}s" fill="#ffdf8e" d="${[0, 1, 2, 3].map(i => kreis(f(-5.5 + (i * 2 + k) * 1.06), -5.9, .17)).join("")}"/>`).join("") + F([0, 1, 2, 3, 4, 5, 6, 7].map(i => kreis(f(-5.5 + i * 1.06), -5.9, .08)).join(""), "#fff6d6")
      // Kundschaft
      + am(4.2, 0, 1.02, pendel(0, 0, figur({ s: -1, mantel: "#6f7fa3", hose: "#55504f", kopf: "muetze", hut: "#c98a3f", haar: "#57463c", bart: true, schatten: false, vorn: F("M-.58-4.12Q-.1-3.74 .44-4.1L.5-3.74Q-.1-3.4-.62-3.78Z", "#efe6d6") + F("M.1-3.66L.44-3.74L.52-2.74L.16-2.7Z", "#efe6d6"), armH: [-1.3, -3.44], armV: [-1.24, -3.5], inHand: tasse(-1.42, -3.3, "#b3263a", 1.1) + L("M-1.34-3.6H-1.16M-1.34-3.44H-1.18", HAUT[0], .12) })
        + dampf(-1.44, -4.02, .62, -.7, 2.6, .9) + L("M-.3-4.72L.1-4.78", "#4a4540", .06) + F(kreis(-.5, -4.69, .2), "#4a4540") + F(kreis(-.5, -4.69, .15), "#a9c0c8") + `<g class="fu-gluehweinstand-beschlagen">` + F(kreis(-.5, -4.69, .15), "#f6f7f6") + `</g>`, .9, 3.3))),
    css: `.fu-gluehweinstand-schnee{display:none}.intro[data-wetter="schnee"] .fu-gluehweinstand-schnee{display:inline}
.fu-gluehweinstand-kelle{animation:fu-gluehweinstand-kelle 4.4s ease-in-out infinite}@keyframes fu-gluehweinstand-kelle{0%,40%,100%{transform:rotate(0deg)}10%{transform:rotate(5deg)}20%{transform:rotate(-3deg)}30%{transform:rotate(5deg)}60%,72%{transform:rotate(-12deg)}}
.fu-gluehweinstand-beschlagen{animation:fu-gluehweinstand-beschlagen 9s ease-in-out infinite}@keyframes fu-gluehweinstand-beschlagen{0%,8%,100%{opacity:0}20%,78%{opacity:1}}` },
  // Sternsinger (um den 6. Januar): Stern, Kasse – und der Kleinste trägt Papas Krone und die Süßigkeiten
  { n: "sternsinger", ort: "ufer", platz: "ufer-weg", zeit: "w", am: ["01-05", "01-06", "01-07"], spiegeln: true,
    bild: hinher(am(0, 0, 1.3, knapp(KOENIGE
      + koenig(-3.1, .7, { haut: HAUT[0], haar: "#c58a4a", arm: [.86, -2.5],
        hinten: F(K("-1.3,-3.9! -.8,-3.7! -.6,-3 -.5,-2.1 -1,-1.5 -1.9,-1.5 -2.4,-2.2 -2.1,-3.1"), "#c9a676") + F(K("-1.3,-3.9! -1.1,-3.8! -1.5,-3 -1.6,-2.1 -1.3,-1.5 -1.9,-1.5 -2.4,-2.2 -2.1,-3.1"), "#a8845a") + F("M-1.5-4.4L-1.06-4.06L-1.4-3.74L-1.66-4Z", "#c8102e") + F("M-.96-4.34L-.66-4.18L-.72-3.7L-1.1-3.8Z", "#6fa3c0") + L("M-1.38-3.78L-.72-3.64", "#7a5233", .12) }, "#5f9076", "#c98a3f", krone(.42, 1.16))
      + koenig(-.3, .86, { haut: HAUT[3], haar: "#2c2624", arm2: [1.12, -2.72], arm: [.98, -2.6], inHand: F("M.72-3.5H1.72V-2.44Q1.22-2.3 .72-2.44Z", "#b9c2c4") + F("M.72-3.5H1V-2.38Q.84-2.4 .72-2.44Z", "#8f9a9e") + F("M.72-3.2H1.72V-2.74H.72Z", "#c8102e") + E(1.22, -3.5, .5, .12, "#dde2e1") + F("M1.02-3.54H1.42V-3.47H1.02Z", "#3a3b42") + am(1.3, -2.97, .2, F("M0-1L.26-.34L1 0L.26 .34L0 1L-.26 .34L-1 0L-.26-.34Z", "#f3d98f")) + L("M.9-2.58H1.1M.92-2.44H1.1", HAUT[3], .13) }, "#4f6f9f", "#d9c9a8", krone(0, 1))
      + koenig(2.7, .98, { haut: HAUT[1], haar: "#6b4a2e", arm: [1.16, -3.3], arm2: [1.16, -2.6], inHand: L("M1.12-3.38H1.34M1.12-3.22H1.32", HAUT[1], .14) }, "#c8102e", "#6b4f7f", krone(0, 1),
        L("M1.24-1.2V-7.2", "#9a6f45", .15) + dreh("fu-sternsinger-stern", 1.24, -7.7, am(1.24, -7.7, 1.02, F(strahlen(-.39) + strahlen(.39), "#edc356") + F(strahlen(.39), "#c9962e") + F(kreis(0, 0, .3), "#f9e7b0")))))), { von: 524, bis: 572, d: 50, y: FUSS }),
    css: `.fu-sternsinger-fuss{animation:fu-sternsinger-fuss 1.1s linear var(--v,0s) infinite}@keyframes fu-sternsinger-fuss{0%{transform:translate(.44px,0) rotate(0deg)}50%{transform:translate(-.44px,0) rotate(0deg)}62%{transform:translate(-.38px,-.12px) rotate(3deg)}86%{transform:translate(.3px,-.14px) rotate(-2deg)}100%{transform:translate(.44px,0) rotate(0deg)}}
.fu-sternsinger-gang{animation:fu-sternsinger-gang .55s ease-in-out infinite alternate}@keyframes fu-sternsinger-gang{from{transform:translate(0,0)}to{transform:translate(0,-.1px)}}
.fu-sternsinger-stern{animation:fu-sternsinger-stern 9s ease-in-out infinite}@keyframes fu-sternsinger-stern{0%,100%{transform:rotate(0deg)}45%,55%{transform:rotate(45deg)}}` },
  // Laternenkind (im Herbst): Auf der selbst gebastelten Laterne steht der Dom vor der roten Sonne, der Hund trägt seine eigene
  { n: "laternenkind", ort: "ufer", platz: "ufer-weg", zeit: "h", spiegeln: true,
    bild: hinher(am(0, 0, 1.3, knapp(F(kreis(3.3, -3.9, 2.3), "#ffdf8e", `opacity=".14"`) + F(kreis(3.3, -3.9, 1.7), "#ffdf8e", `opacity=".2"`)
      + am(-3.7, 0, .84, hund({ farbe: "#c08a55", dunkel: "#7d5638", takt: .3, maul: L("M2.16-2.08L2.66-1.96", "#8f6a45", .1) + pendel(2.5, -2, L("M2.5-2V-1.72", "#57534e", .05) + F(K("2.5,-1.74! 2.95,-1.56 3.02,-1.22 2.95,-.88 2.5,-.7! 2.05,-.88 1.98,-1.22 2.05,-1.56"), "#edb84c") + F(K("2.5,-1.6 2.72,-1.22 2.5,-.84 2.28,-1.22"), "#fbe7a6") + F("M2.28-1.78H2.72V-1.64H2.28ZM2.28-.8H2.72V-.68H2.28Z", "#57534e"), 9, .9) }))
      + geht(.2, { mantel: "#55789a", hose: "#5a4e48", kopf: "muetze", hut: "#d9a441", haar: "#8a5a34", schuh: "#8f3f3a", armV: [1.28, -3.3], armH: [1.06, -2.96], vorn: F("M-.6-4.1Q-.1-3.72 .44-4.08L.5-3.74Q-.1-3.38-.64-3.76Z", "#e6ddd0") + F("M-.6-3.8L-.3-3.64C-.44-3.3-.4-3-.56-2.64L-.94-2.76C-.8-3.1-.86-3.4-.6-3.8Z", "#cfc3b4") + F("M-.92-2.82L-.54-2.7L-.56-2.58L-.94-2.7Z", "#c8102e") }, .96)
      + L("M1.02-2.86L3.3-5.5", "#8f6a45", .12) + L("M1.33-3.16L1.5-3.06M1.43-3.28L1.6-3.18", HAUT[0], .14)
      + pendel(3.3, -5.5, L("M3.3-5.5V-5.06", "#57534e", .06) + L("M2.94-4.84Q3.3-5.24 3.66-4.84", "#57534e", .06)
        // Papierballon: Rippen, Sonne, Dom
        + F(kreis(3.3, -3.86, 1.1, 1.04), "#e8603f") + F(kreis(3.3, -3.86, .84, 1.04), "#f08a52") + `<path class="fu-blink" style="--d:1.9s" fill="#fbc46e" d="${kreis(3.3, -3.8, .5, .88)}"/>`
        + L("M2.28-4.2Q3.3-4.34 4.32-4.2M2.24-3.72Q3.3-3.8 4.36-3.72", "#c8432f", .045) + F("M2.36-3.3H4.24Q4.1-3.05 3.82-2.9H2.78Q2.5-3.05 2.36-3.3Z", "#3b3336") + am(3.3, -3.3, .68, F(DOM, "#3b3336"))
        + F("M2.86-4.94H3.74V-4.78H2.86ZM2.86-2.94H3.74V-2.78H2.86Z", "#3a3633"), 7, 1.1))), { von: 708, bis: 750, d: 48, y: FUSS }) },
  // Sandburg (im Sommer): Es ist der Dom geworden, und der Domsgickel sitzt schon oben
  { n: "sandburg", ort: "ufer", platz: "ufer-*", zeit: "s", wetter: "sb",
    bild: szene(F("M-5.4 0Q-4-.24-2.4-.22Q-1-.6 .6-.56H4.8Q5.6-.3 6.1 0Z", S2) + F("M-5.4 0Q-4-.24-2.4-.22Q-1-.3-.2 0ZM1.4-.2Q3.4-.34 6.1 0H1Z", S3)
      // Ostgruppe, Langhaus, Westgruppe
      + sand([[3.5, .27, -.5, -2.5, .9], [5.3, .27, -.5, -2.5, .9], [4.4, .66, -.5, -2.8, 1.5, 1]])
      + F("M.9-2.3L1.2-2.95H3.4V-.5H.9Z", S2) + F("M1.1-2.76H3.3V-2.3H1Z", S1) + F("M.9-2.3H3.4V-2.14H.9Z", S3)
      + sand([[-.35, .3, -.5, -3.1, 1.2], [1.9, .3, -.5, -3.1, 1.2], [.78, .84, -.5, -3.3, .9, 1]]) + sand([[.78, .52, -3.72, -4.5, 1.4, 1]])
      // mit dem Finger gedrückte Fenster, Portal, Muschel als Rosette
      + F([[2.5, -1.7], [2.92, -1.7], [2.5, -1], [2.92, -1], [-.35, -2.6], [-.35, -1.9], [1.9, -2.6], [1.9, -1.9], [.45, -2.9], [.78, -2.9], [1.11, -2.9], [.6, -4.12], [.96, -4.12], [3.5, -2], [5.3, -2], [4.2, -2.3], [4.6, -2.3], [4.2, -1.5], [4.6, -1.5]].map(([x, y]) => kreis(x, y, .1, .15)).join("") + "M.5-.5V-1.2Q.78-1.6 1.06-1.2V-.5Z", S4) + F(K(".5,-1.95! .6,-2.35 .78,-2.43 .96,-2.35 1.06,-1.95! .78,-1.83"), "#f6ece0") + L("M.78-1.89L.62-2.29M.78-1.89V-2.35M.78-1.89L.94-2.29", "#d8b9a4", .05)
      + F([[-1, -.36], [-1.5, -.26], [2.4, -.4], [3.3, -.32], [5.5, -.2], [-3.9, -.14], [2.7, -1.36], [4.9, -.9], [1.3, -1.3], [.3, -1.6]].map(([x, y]) => kreis(x, y, .06)).join(""), S3)
      // echter Spatz statt Wetterhahn
      + `<g class="fu-sandburg-gickel">` + am(.74, -5.82, .5, vogel({ farbe: "#8a6a4c", bauch: "#e3d3bb", schnabel: "#57504a" })) + `</g>`
      // Eimer, Förmchen
      + am(-5.2, 0, 1, F("M-.5-.96H.5L.38 0H-.38Z", "#c8102e") + F("M-.5-.96H-.18L-.16 0H-.38Z", "#96182c") + E(0, -.96, .5, .12, "#7f1526") + F("M-.42-1Q0-1.3 .42-1Q0-.86-.42-1Z", S2) + L("M-.48-.94C-.7-.3 .5-.2 .5-.94", "#f3eee6", .07))
      + am(-2.5, 0, .86, kniet({ mantel: "#5f9a94", hose: "#c9a25a", kopf: "hut", hut: "#ecd08a", haar: "#a8693c", kurzarm: true, schuh: HAUT[0], klV: "fu-sandburg-klopft" }, [1.7, -2.3], 12))),
    css: `.fu-sandburg-klopft{animation:fu-sandburg-klopft 3.6s ease-in-out infinite}@keyframes fu-sandburg-klopft{0%,50%,100%{transform:rotate(0deg)}8%{transform:rotate(-12deg)}14%{transform:rotate(1deg)}22%{transform:rotate(-12deg)}28%{transform:rotate(1deg)}}
.fu-sandburg-gickel{transform-box:fill-box;transform-origin:50% 100%;animation:fu-sandburg-gickel 7s linear infinite}@keyframes fu-sandburg-gickel{0%,44%{transform:scale(1,1)}44.5%,70%{transform:scale(-1,1)}70.5%,100%{transform:scale(1,1)}}` },
  // Grillen am Ufer (im Sommer): Der Rauch zieht immer in dieselbe Richtung, dort sitzt der Hund
  { n: "grill", ort: "ufer", platz: "ufer-*", zeit: "s", wetter: "sb",
    bild: szene(schatten(1.5, -.3)
      // Kühlbox mit Wein
      + am(-5.1, 0, 1, E(0, 0, 1, .15, "#112", `opacity=".14"`) + flasche({ x: .25, y: -.6 }) + F("M-.8-.9H.8V0H-.8Z", "#6f9fb5") + F("M-.8-.9H-.5V0H-.8Z", "#55829a") + F("M-.86-1.06H.86V-.8H-.86Z", "#f3eee6") + F("M-.86-.88H.86V-.8H-.86Z", "#cdc8c2") + L("M-.6-.6H.6", "#55829a", .08))
      // Grillmeister
      + E(-2.6, 0, 1.2, .17, "#112", `opacity=".14"`) + ruht(-2.6, { mantel: "#e8e2d6", hose: "#566a80", kopf: "kurz", haar: "#57463c", bart: true, kurzarm: true, schatten: false, armH: [.74, -2.5], armV: [1.34, -3.36], klV: "fu-grill-zange",
        vorn: F("M-.36-3.6H.5L.66-1.5Q.1-1.3-.5-1.5Z", "#4f6f63") + F("M-.36-3.6H-.1L-.14-1.4Q-.36-1.42-.5-1.5Z", "#3e594f") + L("M-.34-3.6L-.22-4.02M.44-3.6L.24-4", "#4f6f63", .1) + F("M0-2.5H.5L.48-2.02Q.24-1.94 .02-2.02Z", "#3e594f") + F(kreis(.12, -3.1, .05), "#d9bd7a"),
        inHand: L("M1.2-3.42L2.5-3.2M1.2-3.3L2.5-3.08", "#8b979b", .08) + gedreht(8, 2.6, -3.14, L("M2.26-3.24Q2.8-2.94 3.4-3.2", "#a5522f", .27) + L("M2.44-3.24L2.38-3.08M2.7-3.16L2.66-2.98M2.98-3.14V-2.98M3.22-3.2L3.24-3.06", "#6f3420", .07) + L("M2.3-3.3Q2.8-3.04 3.34-3.26", "#cf8156", .05)) + L("M1.28-3.5V-3.3", HAUT[0], .15) }, 3.4)
      // Kugelgrill
      + L("M-.9-2L-1.3-.1M.3-2L.8-.5", "#57534e", .13) + L("M-.3-1.8V-.1", "#3f3d3c", .13) + L("M-1-.86H.6", "#57534e", .09) + F(kreis(.84, -.38, .38), "#3a3633") + F(kreis(.84, -.38, .17), "#cfc8be")
      + F("M-1.6-2.62H1V-2.5C.9-1.8 .3-1.5-.3-1.5C-.9-1.5-1.5-1.8-1.6-2.5Z", "#4a4b50") + F("M-1.6-2.62H-.9C-.9-2-.6-1.6-.3-1.5C-.9-1.5-1.5-1.8-1.6-2.5Z", "#35363b") + F("M.3-2.4H.56C.5-2.1 .36-1.9 .1-1.8C.3-2 .34-2.2 .3-2.4Z", "#74767d") + E(-.3, -2.62, 1.3, .2, "#35363b") + `<ellipse class="fu-blink" style="--d:1.4s" cx="-.3" cy="-2.6" rx="1.08" ry=".13" fill="#e9793c"/>` + L("M-1.44-2.72H.84", "#a9b2b3", .07)
      // Ring Fleischworscht und Bratwürste auf dem Rost
      + L("M-.02-2.86C-.06-3.16 .78-3.16 .74-2.86", "#8f3f34", .24) + L("M-.02-2.84C.04-2.68 .7-2.68 .74-2.84", "#b55a48", .24) + L("M.14-2.74Q.36-2.7 .56-2.74", "#d98a74", .06) + L("M-1.34-2.84Q-.84-2.96-.34-2.84", "#a5522f", .27) + L("M-1.16-2.96L-1.22-2.8M-.9-3L-.94-2.82M-.64-2.98L-.66-2.82", "#6f3420", .07)
      + [0, 1, 2].map(i => `<path class="fu-grill-rauch" style="--v:${f(-i * 1.5)}s" fill="#fbf9f5" d="${K("-.9,.1 -.5,-.34 -.1,-.2 .3,-.5 .8,-.3 1.1,-.36 1.4,-.06 .9,.12 .5,.02 .1,.24 -.4,.14")}"/>`).join("")
      + am(4.5, 0, 1, SCHNUPPERT)),
    css: `.fu-grill-zange{animation:fu-grill-zange 5.5s ease-in-out infinite}@keyframes fu-grill-zange{0%,44%,100%{transform:rotate(0deg)}56%,84%{transform:rotate(-15deg)}64%{transform:rotate(-12deg)}72%{transform:rotate(-16deg)}}
.fu-grill-rauch{opacity:0;animation:fu-grill-rauch 4.5s linear var(--v,0s) infinite}@keyframes fu-grill-rauch{0%{transform:translate(0,-3.1px) scale(.4,.5);opacity:0}15%{opacity:.85}60%{transform:translate(1.6px,-3.9px) scale(.9,.95);opacity:.75}100%{transform:translate(2.9px,-3.6px) scale(.8,.6);opacity:0}}
.fu-grill-schnuppert{animation:fu-grill-schnuppert 5s ease-in-out infinite}@keyframes fu-grill-schnuppert{0%,50%,100%{transform:rotate(0deg)}56%,66%{transform:rotate(-7deg)}61%,72%{transform:rotate(-4deg)}84%{transform:rotate(-8deg)}}` },
];
