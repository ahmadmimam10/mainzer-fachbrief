// Fundstücke am Rheinufer, Teil 2: kleine Szenen an einem festen Platz (höchstens 16 breit, um x = 0 gezeichnet).
// Alle Szenen stehen in szene(): Darin gelten die Maße der Figur (Erwachsene 5,4 hoch, Boden y = 0), Platz ist von x = -6 bis 6.
import { f, am, dreh, figur, vogel, kopfbild, armbild, beinbild, schuhbild, misch, imSchatten, TINTE, HAUT, kreis, rechteck, L, F, E, schatten, amUfer } from "./hilfen.mjs";
import { standrad, pendel, taube, katze, ente } from "./teile.mjs";
import { bank, becher, glas, zeitung, note, herz, funkelstern, warnweste } from "./dinge.mjs";

// Pfade ohne überflüssige Nullen und Leerzeichen (spart rund 3 %)
const knapp = innen => innen.replace(/ d="([^"]+)"/g, (_, d) => ` d="${d.replace(/\b0\./g, ".").replace(/ -/g, "-").replace(/ ?([A-Za-z]) ?/g, "$1")}"`);
const szene = innen => amUfer(am(0, 0, 1.3, knapp(innen)));
const leute = (x, o, g = 1) => am(x, 0, g, figur(o));
// verlagert kaum merklich das Gewicht
const ruht = (x, o, d = 3.1, v = 0, g = 1) => am(x, 0, g, pendel(0, 0, figur(o), .9, d, v));
const gedreht = (w, x, y, innen) => `<g transform="rotate(${w} ${x} ${y})">${innen}</g>`;

// Brezel um (x, y), r = halbe Breite; platt = liegt (Höhe gestaucht)
const brezel = (x, y, r, platt = 1) => { const d = "M-.42 .66C.2 .42 .84 .1 .8-.3C.76-.72 .2-.74 0-.3C-.2-.74-.76-.72-.8-.3C-.84 .1-.2 .42 .42 .66";
  return `<g transform="translate(${x} ${y}) scale(${r} ${f(r * platt)})">` + L(d, "#8f5628", .36) + L(d, "#b9763a", .2) + F(kreis(-.62, -.5, .06) + kreis(.6, -.5, .06) + kreis(.72, .02, .06) + kreis(-.72, .02, .06) + kreis(0, .42, .06), "#fbf3e2") + `</g>`; };

// ---- Malerei auf der Staffelei: der Dom des Logos in groben Zügen (Maße des Logos, 1/10 der 128er-Teilung)
const DOM = "M253 790V643H234L274 564L308 632V536L299 530L368 408V378H352V367H368V353H380V367H396V378H380V408L450 530L440 537V668L504 640V482L494 469L523 440V378L515 369L535 352Q539 299 591 249V221Q591 192 615 174V155H593V132H615V110H639V132H662V155H639V174Q661 191 661 221V249Q710 295 718 352L738 369L730 378V440L755 464L745 480V650L775 671V790Z";

// ---- Luftballon aus zwei gemeinsamen Formen: Haut in der Farbe, Schatten und Licht darüber
const BAL = "M0 1.18C-.5 .92-1 .42-1-.16C-1-.76-.56-1.16 0-1.16C.56-1.16 1-.76 1-.16C1 .42 .5 .92 0 1.18L-.14 1.36H.14Z";
const BALLONS = `<defs><path id="fu-bal-f" d="${BAL}"/><g id="fu-bal-s"><path fill="#4a2748" opacity=".17" d="M0 1.18C-.5 .92-1 .42-1-.16C-1-.6-.76-.94-.42-1.08C-.86-.4-.5 .5 .22 1.04L0 1.18L.14 1.36H-.14Z"/><path fill="#fff" opacity=".6" d="M.3-.88Q.8-.68 .76-.08Q.58-.54 .3-.88Z"/></g></defs>`;
const ballon = (x, y, r, c) => `<g transform="translate(${x} ${y}) scale(${r})"><use href="#fu-bal-f" fill="${c}"/><use href="#fu-bal-s"/></g>`;

const TRAUBE = [[-.9, -8.1, .78, "#8fb98a"], [2, -8.2, .8, "#8f7fb8"], [.6, -8.9, .84, "#e3984f"], [-1.5, -9.2, .84, "#d8596a"], [2.3, -9.7, .84, "#6f9fc4"], [-.35, -9.9, .86, "#edc04c"], [1.05, -10.3, .88, "#c8102e"], [.62, -7.6, .74, "#7fb0cc"]];
// Gitarre, liegend um (0, 0), Hals nach rechts
const GITARRE = "M-1 0C-1-.5-.62-.68-.3-.66C0-.64 .06-.42 .28-.42C.45-.42 .56-.5 .74-.46C.95-.4 1-.2 1 0C1 .2 .95 .4 .74 .46C.56 .5 .45 .42 .28 .42C.06 .42 0 .64-.3 .66C-.62 .68-1 .5-1 0Z";

// Weinglas, dessen Wein die Füllfarbe von <use> annimmt
const GLAS = glas({ wein: "#eed77e" }).replace(' fill="#eed77e"', "").replace(imSchatten("#eed77e", .17), '#3a1030" opacity=".16').replace(misch("#eed77e", "#fff3e2", .28), '#fff3e2" opacity=".3');

// Offene Ringschachtel, Boden bei (x, y): Deckel steht hinten hoch, der Ring funkelt
const ringkasten = (x, y, g, v = 0) => am(x, y, g, F("M-.3-.3L-.44-.8L.04-.92L.3-.3Z", "#a3415a") + F("M-.2-.32L-.3-.7L0-.78L.18-.32Z", "#f3e4d8") + F("M-.3-.28H.3V0H-.3Z", "#8e2f4a") + F("M-.3-.28H-.18V0H-.3ZM-.3-.08H.3V0H-.3Z", "#6d2138") + L("M-.1-.32a.14 .15 0 1 1 .2 0", "#d9a93e", .08) + funkelstern({ y: -.68, r: .4, farbe: "#fffaf0", blinkt: true, v }));

export default [
  // Angler auf dem Klappstuhl; hinter ihm sitzt jemand, der sich nur für den Eimer interessiert
  { n: "angler", ort: "ufer", platz: "ufer-*", wetter: "sbr",
    bild: szene(schatten(1.3, -3) + am(-4.3, 0, .84, katze({ sitzt: true, farbe: "#c98b56", auge: "#8aa35a" }))
      // Eimer mit Fang
      + E(-2.7, -1.28, .56, .13, "#3f6f92") + dreh("fu-ang-fisch", -2.7, -1.2, F("M-2.86-1.16C-2.84-1.5-2.8-1.66-2.68-1.84L-3-2.3Q-2.7-2.3-2.56-2.06Q-2.4-2.26-2.1-2.16L-2.44-1.76C-2.46-1.56-2.46-1.4-2.5-1.16Z", "#9db0ba") + F("M-2.86-1.16C-2.84-1.5-2.8-1.66-2.68-1.84L-3-2.3Q-2.84-2.3-2.72-2.22L-2.56-1.86C-2.7-1.6-2.7-1.4-2.7-1.16Z", "#7b919d"))
      + F("M-3.27-1.28Q-2.7-1.02-2.13-1.28L-2.28-.06Q-2.7 .08-3.12-.06Z", "#6f9fc0") + F("M-3.27-1.28Q-3.1-1.2-2.94-1.17L-2.92 .01Q-3.04 0-3.12-.06Z", "#557f9f") + F("M-3.27-1.28Q-2.7-1.02-2.13-1.28L-2.15-1.12Q-2.7-.88-3.25-1.12Z", "#8db6d2")
      + L("M-3.2-1.16C-3.5-.5-2-.3-2.2-1.16", "#6b645a", .07)
      // Klappstuhl
      + L("M-1.15-1.7L.15-.05M.15-1.7L-1.15-.05", "#7f8a86", .15) + L("M-1.3-.05H-1M0-.05H.3", "#5f6966", .15)
      + F("M-1.3-1.84Q-.5-1.56 .36-1.84V-1.68Q-.5-1.36-1.3-1.68Z", "#b9634a")
      + am(-.5, 0, 1, figur({ sitzen: true, mantel: "#7d8f63", hose: "#6a6052", kopf: "hut", hut: "#9a8f63", haar: "#a8a096", bart: "kurz", haut: HAUT[4], armV: [1.05, -2.85], armH: [1.5, -2.95], schatten: false, schuh: "#56614a" })
        + F("M.72-1.1H1.24V0H.72Z", "#4a543c") + F("M1.2-1.1H1.74L1.69-.34C1.81-.24 2.02-.2 2.06-.1Q2.08 0 1.96 0H1.2Z", "#6c7a54") + F("M1.2-1.1H1.38L1.36 0H1.2Z", "#555f44") + F("M1.18-1.18H1.76V-1.02H1.18Z", "#8b996e")
        // Fliegen am Hutband
        + F("M.1-5.25L.26-5.42L.3-5.2L.46-5.3L.36-5.1Z", "#c8102e") + F("M-.2-5.2L-.06-5.38L0-5.16Z", "#edc04c"))
      // Rute: Korkgriff, Rolle, feine Spitze
      + dreh("fu-ang-rute", .5, -2.85, F("M-.3-2.5L-.22-2.36Q2.8-4.5 5.52-5.76L5.5-5.81Q2.7-4.62-.3-2.5Z", "#7a5233") + F("M-.36-2.47L-.22-2.28L1-3.1L.9-3.27Z", "#c99f6c") + F("M-.36-2.47L-.22-2.28L-.06-2.39L-.19-2.58Z", "#56473a")
        + L("M2.2-4.02V-3.86M3.5-4.76V-4.62M4.6-5.34V-5.22", "#56473a", .09) + F(kreis(1.25, -3.02, .27), "#8b949a") + F(kreis(1.25, -3.02, .15), "#dfe4e4") + L("M1.25-3.02L1.5-2.72", "#56473a", .08) + F(kreis(1.53, -2.68, .09), "#56473a")
        + L("M1.3-3.24Q3.6-4.68 5.5-5.8", "#aab3b7", .07))
      // Die Schnur hängt an der Spitze und wird um genau so viel länger, wie der Schwimmer sinkt. Beides taucht an der Wasserlinie ein (y = 1.26):
      // Zieht der Fisch, ist der Schwimmer weg. Im Startbild liegt das Wasser als eigenes Bild davor und deckt alles unter y = 1 bis 1.2.
      + `<clipPath id="fu-ang-w"><path d="M4-9H8V1.26H4Z"/></clipPath><g clip-path="url(#fu-ang-w)">` + dreh("fu-ang-rute", .5, -2.85, dreh("fu-ang-schnur", 5.5, -5.8, L("M5.5-5.8Q5.66-2 5.55 .2", "#aab3b7", .07))
        + `<g class="fu-ang-pose">` + L("M5.55 .3V.08", "#4a4540", .08) + F("M5.34 .92Q5.3 .28 5.55 .26Q5.8 .28 5.76 .92Z", "#d6243a") + F("M5.34 .92Q5.3 .28 5.55 .26Q5.46 .48 5.49 .92Z", "#a81b30") + F("M5.34 .92H5.76Q5.7 1.26 5.55 1.32Q5.4 1.26 5.34 .92Z", "#fdfcf9") + `</g>`) + `</g>`
      + F("M5.1 1.28Q5.55 1.2 6 1.28Q5.55 1.35 5.1 1.28Z", "#fff", `opacity=".8"`) + `<path class="fu-ang-ring" fill="#fff" fill-rule="evenodd" d="${kreis(5.4, 1.34, 1.1, .16) + kreis(5.4, 1.33, .96, .11)}"/>`),
    css: `.fu-ang-rute{animation:fu-ang-r 6.5s ease-in-out infinite}@keyframes fu-ang-r{0%,100%{transform:rotate(-.7deg)}30%{transform:rotate(.5deg)}60%{transform:rotate(-.5deg)}72%{transform:rotate(.3deg)}75%{transform:rotate(2.4deg)}78%{transform:rotate(-.3deg)}82%{transform:rotate(3deg)}88%{transform:rotate(-1deg)}}
.fu-ang-pose{animation:fu-ang-p 6.5s ease-in-out infinite}@keyframes fu-ang-p{0%,72%,92%,100%{transform:translate(0,0)}75%{transform:translate(0,.34px)}78%{transform:translate(0,.04px)}82%{transform:translate(0,.7px)}}
.fu-ang-schnur{animation:fu-ang-s 6.5s ease-in-out infinite}@keyframes fu-ang-s{0%,72%,92%,100%{transform:scale(1,1)}75%{transform:scale(1,1.0567)}78%{transform:scale(1,1.0067)}82%{transform:scale(1,1.1167)}}
.fu-ang-ring{transform-box:fill-box;transform-origin:50% 50%;animation:fu-ang-o 6.5s ease-out infinite}@keyframes fu-ang-o{0%,73%{transform:scale(.25);opacity:0}74%{opacity:.95}80%{transform:scale(1.05);opacity:0}80.1%{transform:scale(.25);opacity:0}81%{opacity:.95}93%,100%{transform:scale(1.5);opacity:0}}
.fu-ang-fisch{animation:fu-ang-f 6.5s ease-in-out infinite}@keyframes fu-ang-f{0%,40%,54%,100%{transform:rotate(0deg)}43%{transform:rotate(13deg)}46%{transform:rotate(-10deg)}49%{transform:rotate(9deg)}}` },

  // Auf der Bank liest jemand das Boniblatt – so vertieft, dass die Taube an die Brezel kommt
  { n: "zeitungsleser", ort: "ufer", platz: "ufer-*",
    bild: szene(bank({ x: .5, breite: 6.8 })
      // Kopf von vorn, schaut ab und zu über den Blattrand
      + `<g class="fu-zl-kopf"><g transform="translate(0 .3)">` + F("M-1.72-4.9C-1.74-4.2-1.5-3.9-1-3.9C-.5-3.9-.26-4.2-.28-4.9Z", HAUT[4]) + F("M-1.72-4.9C-1.8-4.86-1.82-4.62-1.7-4.5L-1.6-4.9ZM-.28-4.9C-.2-4.86-.18-4.62-.3-4.5L-.4-4.9Z", "#cf9a78") + F("M-1.72-4.98Q-1.76-4.66-1.66-4.54L-1.54-4.98ZM-.28-4.98Q-.24-4.66-.34-4.54L-.46-4.98Z", "#b9b1a5")
        + L("M-1.42-4.66a.2 .2 0 1 0 .4 0a.2 .2 0 1 0-.4 0M-.98-4.66a.2 .2 0 1 0 .4 0a.2 .2 0 1 0-.4 0M-1.02-4.7Q-1-4.74-.98-4.7", "#4a4540", .06) + F(kreis(-1.2, -4.62, .07) + kreis(-.8, -4.62, .07), TINTE) + F("M-1.05-4.56Q-1-4.5-.95-4.56L-.9-4.34Q-1-4.24-1.1-4.34Z", "#cf9a78") + E(-1.42, -4.34, .14, .09, "#e2452f", `opacity=".14"`) + E(-.58, -4.34, .14, .09, "#e2452f", `opacity=".14"`)
        + F("M-1.62-5.04C-1.7-5.6-1.6-5.92-1.4-5.94Q-1.2-6-1-5.86Q-.8-6-.6-5.94C-.4-5.92-.3-5.6-.38-5.04Z", "#7a7466") + F("M-1.62-5.04C-1.7-5.6-1.6-5.92-1.4-5.94Q-1.3-5.97-1.2-5.94C-1.36-5.7-1.34-5.3-1.3-5.04Z", "#625d52") + F("M-1.64-5.32Q-1-5.18-.36-5.32L-.37-5.04H-1.63Z", "#8e2f4a")
        + F("M-2.02-5.12Q-1.9-5.02-1.62-5.1Q-1-5.24-.38-5.1Q-.1-5.02 .02-5.12Q-.1-4.82-1-4.82Q-1.9-4.82-2.02-5.12Z", "#857f70") + F("M-2.02-5.12Q-1.9-4.96-1-4.95Q-.1-4.96 .02-5.12Q-.1-4.82-1-4.82Q-1.9-4.82-2.02-5.12Z", "#625d52") + `</g></g>`
      // Mantel, Beine übereinandergeschlagen
      + F("M-1.72-3.6Q-1-3.9-.28-3.6L-.12-1.7H-1.88Z", "#8a6b4f") + F(rechteck(-1.62, -1.9, .5, 1.72), "#4b5261") + F(rechteck(-1.62, -1.9, .16, 1.72), "#3d4350") + F("M-1.68 0Q-1.7-.3-1.37-.3Q-1.04-.3-1.06 0Z", TINTE)
      + F("M-1.74-2.3Q-1.2-2.5-.5-2.34Q-.18-2.2-.06-1.96L.5-1.06L.14-.8L-.62-1.66Q-1.2-1.56-1.74-1.72Z", "#5b6273") + F("M-1.74-1.9L-.66-1.84L.24-.87L.14-.8L-.62-1.66Q-1.2-1.56-1.74-1.72Z", "#454b59") + F("M.5-1.06L.62-.86L.28-.62L.14-.8Z", "#c8102e")
      + F("M.68-.94C.78-.8 1.06-.76 1.2-.58Q1.24-.44 1.06-.44Q.7-.46 .3-.56L.26-.68Z", TINTE)
      // Ärmel schauen unter dem Blatt hervor
      + F("M-2.1-2.5Q-2.5-2.3-2.9-2.9L-2.66-3.2L-1.9-2.4ZM.1-2.5Q.5-2.3 .9-2.9L.66-3.2L-.1-2.4Z", "#8a6b4f") + F("M-2.1-2.5Q-2.5-2.3-2.9-2.9L-2.82-3Q-2.4-2.5-1.96-2.46ZM.1-2.5Q.5-2.3 .9-2.9L.82-3Q.4-2.5-.04-2.46Z", "#70563f")
      + `<g class="fu-zl-blatt" style="transform-box:view-box;transform-origin:-1px -2.4px">` + zeitung({ x: -1, y: -3.34, art: "offen", g: 1.36 })
        + F([-3.34, -3.16, -2.98].map(y => `M-2.9 ${f(y - .08)}H-2.62Q-2.5 ${y}-2.62 ${f(y + .08)}H-2.9ZM.9 ${f(y - .08)}H.62Q.5 ${y} .62 ${f(y + .08)}H.9Z`).join(""), HAUT[4]) + `</g>`
      + schatten(.5, -1.36) + becher({ x: 1.16, y: -1.84, dampf: true })
      + F("M1.56-1.7L1.8-2.02L2.66-1.98L2.6-1.68Z", "#fbf6ec") + F("M1.56-1.7L2.6-1.68L2.6-1.6L1.54-1.62Z", "#d9d2c6") + brezel(2.1, -1.98, .46, .68)
      + am(3.34, -1.8, .86, taube(-1, -.4, 24))),
    css: `.fu-zl-kopf{animation:fu-zl-k 8s ease-in-out infinite}@keyframes fu-zl-k{0%,50%,78%,100%{transform:translate(0,0)}56%,72%{transform:translate(0,-.38px)}}
.fu-zl-blatt{animation:fu-zl-b 8s ease-in-out infinite}@keyframes fu-zl-b{0%,48%,82%,100%{transform:rotate(0deg)}16%{transform:rotate(-.8deg)}20%{transform:rotate(1.2deg)}24%{transform:rotate(0deg)}56%,72%{transform:rotate(1.6deg)}}` },

  // Eiswagen mit gestreiftem Dach; das Kind hat fünf Kugeln bestellt, die sechste kommt gerade
  { n: "eiswagen", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "s",
    bild: szene(schatten(2.6, 1.4) + schatten(.8, -3.4) + L("M-.5-2.7V-6.2M3.1-2.7V-6.2", "#b9a78f", .1)
      + ruht(1.6, { s: -1, mantel: "#a7c3b4", hose: "#6b7488", kopf: "hut", hut: "#ecd59c", haar: "#4a3a2e", bart: "kurz", haut: HAUT[1], schatten: false, armV: [-1.7, -3.15], armH: [-1, -2.6],
        inHand: L("M-1.55-3.1L-2.06-3.44", "#8b949a", .11) + F(kreis(-2.32, -3.74, .29), "#f1dfae") + F("M-2.66-3.72H-1.98A.34 .34 0 0 1-2.66-3.72Z", "#b4bec2") + F("M-2.66-3.72H-2.4Q-2.4-3.5-2.24-3.4A.34 .34 0 0 1-2.66-3.72Z", "#8b969c") }, 2.6)
      // Wagen: gewölbte Wanne, Deckel, Schiebegriff
      + L("M3.3-2.4Q4-2.5 4.3-2.9", "#8d847a", .13) + L("M4.16-2.94H4.5", "#4a4540", .17)
      + F("M-1-2.62H3.6V-1.2Q3.6-.72 3.1-.72H-.5Q-1-.72-1-1.2Z", "#fbf3e4") + F("M-1-2.62H-.5V-.72Q-1-.72-1-1.2Z" + "M-1-1.2Q-1-.72-.5-.72H3.1Q3.6-.72 3.6-1.2V-1.08H-1Z", "#e3d5c4") + F("M-.98-1.1H3.58Q3.5-.72 3.1-.72H-.5Q-.9-.72-.98-1.1Z", "#e59aa8") + F("M-.98-1.1H-.5V-.72Q-.9-.72-.98-1.1Z", "#c97f8f")
      + F("M-1.16-2.78H3.76V-2.52H-1.16Z", "#e59aa8") + F("M-1.16-2.6H3.76V-2.52H-1.16Z", "#c97f8f")
      + F("M.5-2.78A.5 .42 0 0 1 1.5-2.78ZM1.9-2.78A.5 .42 0 0 1 2.9-2.78Z", "#c3ccd0") + F("M.5-2.78A.5 .42 0 0 1 .86-3.17Q.7-2.96 .74-2.78ZM1.9-2.78A.5 .42 0 0 1 2.26-3.17Q2.1-2.96 2.14-2.78Z", "#98a4aa") + F(kreis(1, -3.22, .09) + kreis(2.4, -3.22, .09), "#7d888e")
      // Bild auf der Wanne
      + F("M.98-1.9H1.62L1.3-1.16Z", "#d9a765") + F("M.98-1.9H1.16L1.3-1.16Z", "#bd8a4b") + F(kreis(1.1, -2.04, .24), "#d98a98") + F(kreis(1.5, -2.04, .24), "#9cc7a4") + F(kreis(1.3, -2.24, .22), "#f1dfae")
      + standrad(-.1, -.78, .74) + standrad(2.7, -.78, .74)
      // Dach mit Volant
      + F("M-.86-7.1H3.46L3.96-6.02H-1.36Z", "#fbf6ec") + F("M-.86-7.1H0L-.3-6.02H-1.36ZM.86-7.1H1.73L1.83-6.02H.77ZM2.6-7.1H3.46L3.96-6.02H2.9Z", "#e59aa8") + F("M-.86-7.1H-.5L-.9-6.02H-1.36Z", "#c97f8f")
      + F("M-.3-6.02H.77V-5.86Q.23-5.5-.3-5.86ZM1.83-6.02H2.9V-5.86Q2.36-5.5 1.83-5.86Z", "#e6ded2") + F("M-1.36-6.02H-.3V-5.86Q-.83-5.5-1.36-5.86ZM.77-6.02H1.83V-5.86Q1.3-5.5 .77-5.86ZM2.9-6.02H3.96V-5.86Q3.43-5.5 2.9-5.86Z", "#cf8494") + F("M-.96-7.18H3.56V-7.04H-.96Z", "#b9a78f")
      // Das Kind und sein Turm
      + am(-3.5, 0, .74, figur({ mantel: "#6f9fc4", hose: "#4b5261", kopf: "zopf", haar: "#c79a5c", schuh: "#c8553d", schatten: false, armV: [1.3, -3.35], armH: [1.05, -3.2],
        inHand: F("M1.02-4.3H1.66L1.36-3.1Z", "#d9a765") + F("M1.02-4.3H1.2L1.36-3.1Z", "#bd8a4b") }))
      + dreh("fu-eis-turm", -2.5, -3.1, [[-2.5, -3.4, "#e9a0ac"], [-2.42, -3.78, "#f1dfae"]].map(k => kugel(...k)).join("")
        + dreh("fu-eis-turm", -2.44, -3.9, [[-2.48, -4.16, "#9c6b4c"], [-2.36, -4.54, "#9cc7a4"], [-2.44, -4.92, "#d8596a"]].map(k => kugel(...k)).join(""), "--w:5deg;--d:1.7s"), "--w:2.5deg;--d:1.7s")
      + am(-4.95, 0, .52, vogel({ farbe: "#8a6a4c", bauch: "#dccdb6", schnabel: "#6b5a48" }), "fu-huepf", "--d:3.4s;--h:-.5px")),
    css: `.fu-eis-turm{animation:fu-eis-t var(--d) ease-in-out infinite alternate}@keyframes fu-eis-t{from{transform:rotate(calc(var(--w) * -1))}to{transform:rotate(var(--w))}}` },

  // Straßenmusik: Gitarre, Noten – und im offenen Koffer schläft die Katze auf den Münzen
  { n: "strassenmusiker", ort: "ufer", platz: "ufer-*",
    bild: szene(am(-2, 0, 1, figur({ mantel: "#a05a6c", hose: "#4b4e5e", kopf: "hut", hut: "#4f4842", haar: "#5f4630", bart: "kurz", armH: [1.34, -3.3], armV: [.42, -2.66], klV: "fu-mus-arm",
        vorn: L("M-.24-3.98L.3-3.3L.7-2.9", "#5a3f2c", .13) + `<g transform="translate(.12 -2.62) rotate(-30) scale(.88)">`
          + F("M.9-.09H2.5L2.56-.17L3.06-.15V.15L2.56 .17L2.5 .09H.9Z", "#5f4330") + F("M2.66-.28h.1v.56h-.1ZM2.88-.27h.1v.54h-.1Z", "#d9c9a4") + F(GITARRE, "#a8672f", `transform="translate(-.04 .1)"`) + F(GITARRE, "#d79a55") + F("M-1 0C-1 .5-.62 .68-.3 .66C0 .64 .06 .42 .28 .42C.45 .42 .56 .5 .74 .46C.95 .4 1 .2 1 0C.8 .3 .6 .24 .3 .22C0 .24-.1 .46-.4 .46Q-.8 .44-1 0Z", "#c08444")
          + F(kreis(.3, 0, .2), "#5a3a26") + F("M-.52-.2h.12v.4h-.12Z", "#5a3a26") + F("M.56-.07H2.5V.07H.56Z", "#4a3428") + L("M-.46-.04H2.56M-.46 .04H2.56", "#f3ead2", .03) + `</g>` + F("M1.24-3.5q.14-.06 .2 .08l-.2 .1ZM1.38-3.58q.14-.06 .2 .08l-.2 .1ZM1.1-3.42q.14-.06 .2 .08l-.2 .1Z", HAUT[0]) }), "fu-wipp", "--d:.56s;--h:-.05px")
      // Koffer: Deckel steht offen, Samt innen
      + schatten(2.4, 2.4) + F("M.4-.5C.3-1.5 .7-2.2 1.5-2.16C2.1-2.14 2.2-1.74 2.6-1.72C2.96-1.7 3.1-2 3.5-1.9C3.9-1.8 3.9-1.4 4-1.3L5-1.24V-.5Z", "#4a403a") + F("M.56-.5C.5-1.4 .84-2.02 1.5-2C2-1.98 2.16-1.58 2.6-1.56C2.96-1.54 3.1-1.82 3.46-1.74C3.8-1.66 3.76-1.24 3.92-1.14L4.86-1.1V-.5Z", "#9c4257") + F("M.56-.5C.53-.9 .6-1.2 .7-1.42C.74-1 1.1-.8 1.7-.76L4.86-.72V-.5Z", "#7d3246")
      // schlafende Katze
      + `<g class="fu-mus-katze">` + F("M.82-.4C.66-1.06 1.16-1.5 1.9-1.44C2.66-1.4 3.1-1 2.98-.4Z", "#cf935c") + F("M.82-.4C.66-1.06 1.16-1.5 1.9-1.44C1.2-1.3 1-.9 1.3-.4Z", "#b27741") + F("M1.5-1.43L1.66-1.1L1.72-1.45ZM1.98-1.43L2.06-1.1L2.22-1.38ZM2.44-1.3L2.44-1L2.64-1.18Z", "#a86c3a") + `</g>`
      + F("M2.2-.5C2.1-.9 2.2-1.16 2.34-1.22L2.3-1.5L2.58-1.28Q2.74-1.3 2.9-1.26L3.14-1.44L3.14-1.12Q3.32-.86 3.2-.5Z", "#d9a06a") + F("M2.34-1.42L2.4-1.24L2.52-1.3ZM3.1-1.38L2.98-1.24L3.08-1.14Z", "#b9705a") + L("M2.42-.9Q2.5-.82 2.6-.88M2.86-.88Q2.96-.82 3.04-.9", "#4a3326", .06) + F("M2.68-.78H2.8L2.74-.7Z", "#a85a50")
      + F("M1.1-.5Q1.3-.86 2-.74Q2.6-.62 2.7-.5Z", "#b27741")
      + F("M.3-.56H5.1L5 0H.44Z", "#5a4d45") + F("M.3-.56H1L1.04 0H.44ZM.38-.14H5.04L5 0H.44Z", "#463c36") + F("M.28-.62H5.12V-.5H.28Z", "#7a6a5c") + F("M1.5-.46h.3v.26h-.3ZM3.7-.46h.3v.26h-.3Z", "#d3b46a")
      + F(kreis(3.56, -.66, .15, .1) + kreis(3.9, -.7, .15, .1) + kreis(4.3, -.64, .15, .1) + kreis(1.76, -1.42, .15, .08), "#e0b548") + F(kreis(3.56, -.69, .09, .05) + kreis(3.9, -.73, .09, .05) + kreis(4.3, -.67, .09, .05), "#f3d98a")
      + [["achtel", -.1, 0], ["paar", .5, -1.4], ["achtel", 1.3, -2.8]].map(([art, x, v], i) => `<g class="fu-auf" style="--d:4.2s;--v:${v}s;--x:${f(.9 + i * .3)}px;--h:-2.2px;--o:.9">${note({ x: .2 + x, y: -4.6 - i * .25, art, g: .62 })}</g>`).join("")),
    css: `.fu-mus-arm{animation:fu-mus 2.24s ease-in-out infinite}@keyframes fu-mus{0%,25%,50%,62%,100%{transform:rotate(-7deg)}12%,37%,56%,75%{transform:rotate(8deg)}88%{transform:rotate(-3deg)}}
.fu-mus-katze{transform-box:fill-box;transform-origin:50% 100%;animation:fu-mus-k 2.3s ease-in-out infinite alternate}@keyframes fu-mus-k{from{transform:scale(1,1)}to{transform:scale(1.01,1.07)}}` },

  // Weinstand am Rhein: Zwei stoßen an, auf dem Fass stehen Spundekäs und kleine Brezeln
  { n: "weinstand", ort: "ufer", platz: "ufer-*", zeit: "fs",
    bild: szene(`<defs><g id="fu-wein-g">${GLAS}</g><g id="fu-wein-q">${brezel(0, 0, .25)}</g></defs>` + schatten(2.4, -3.9) + F("M-5.6-6.2h.12V-2.3h-.12ZM-2.3-6.2h.12V-2.3h-.12Z", "#8a6540")
      // Winzerin schenkt ein
      + am(-4.2, 0, 1, pendel(0, 0, F("M-.34-4.1Q0-3.9 .3-4.04L.22-4.5H-.3Z", "#cfae8f") + F("M-.25-4.05C-.5-3.98-.66-3.84-.69-3.5C-.71-3.2-.61-2.9-.61-2.62V-2H.63V-2.72C.63-3 .71-3.2 .66-3.5C.61-3.82 .44-3.95 .23-4Z", "#f3eee4") + F("M-.25-4.05C-.5-3.98-.66-3.84-.69-3.5C-.71-3.2-.61-2.9-.61-2.62V-2H-.26C-.3-2.3-.1-2.6-.18-3C-.25-3.35-.4-3.6-.25-4.05Z", "#d9d2ce") + F("M-.42-3.3H.5L.62-1.95H-.56Z", "#6d8a72") + F("M-.42-3.3H-.14L-.2-1.95H-.56Z", "#566f5b")
        + kopfbild({ x: .08, y: -4.66, haar: "#7a5236", kopf: "dutt" })
        + `<g transform="translate(.98 -2.7) rotate(9)">` + F("M-.23 .1V-.68C-.23-.96-.1-1.08-.085-1.32V-1.6H.085V-1.32C.1-1.08 .23-.96 .23-.68V.1Z", "#4f7d5c") + F("M-.23 .1V-.68C-.23-.96-.1-1.08-.085-1.32V-1.6H-.02V-1.3C-.03-1-.12-.9-.12-.64V.1Z", "#3f6649") + F("M-.23-.5H.23V-.04H-.23Z", "#f6efdf") + F("M-.1-.26A.12 .12 0 0 1 .14-.26Z", "#c8102e") + `</g>`
        + armbild({ von: [.3, -3.7], bis: [1.08, -2.92], mantel: "#f3eee4" }), .9, 3.4))
      // Theke mit Trauben im Bogen
      + F("M-5.8-2.16H-1.96V0H-5.8Z", "#b98a5a") + F("M-5.8-2.16H-5.16V0H-5.8ZM-5.8-2.16H-1.96V-1.96H-5.8Z", "#946a42") + L("M-4.52-1.9V-.06M-3.88-1.9V-.06M-3.24-1.9V-.06M-2.6-1.9V-.06", "#946a42", .07) + F("M-6-2.4H-1.76V-2.16H-6Z", "#cfa26e")
      + F("M-4.5-.6C-4.5-1.3-4.2-1.66-3.88-1.66C-3.56-1.66-3.26-1.3-3.26-.6Z", "#f0e4d0") + F([[-4.12, -1.16], [-3.88, -1.2], [-3.64, -1.16], [-4, -.96], [-3.76, -.96], [-3.88, -.76]].map(p => kreis(...p, .12)).join(""), "#84476a") + F("M-3.88-1.3Q-3.7-1.56-3.5-1.42Q-3.66-1.24-3.88-1.3Z", "#7d9a52")
      + `<use href="#fu-wein-g" fill="#eed77e" x="-2.52" y="-2.4"/><use href="#fu-wein-g" fill="#8e2f4a" x="-5.3" y="-2.4"/>` + F("M-5.86-6.2h.15V-2.3h-.15ZM-2.05-6.2h.15V-2.3h-.15Z", "#b98a5a")
      + F("M-5.5-7.1H-2.26L-1.66-6H-6.1Z", "#fbf6ec") + F("M-5.5-7.1H-4.85L-5.21-6H-6.1ZM-4.2-7.1H-3.56L-3.43-6H-4.32ZM-2.91-7.1H-2.26L-1.66-6H-2.54Z", "#98405a") + F("M-5.21-6H-4.32V-5.84Q-4.76-5.5-5.21-5.84ZM-3.43-6H-2.54V-5.84Q-2.98-5.5-3.43-5.84Z", "#e6ded2") + F("M-6.1-6H-5.21V-5.84Q-5.65-5.5-6.1-5.84ZM-4.32-6H-3.43V-5.84Q-3.87-5.5-4.32-5.84ZM-2.54-6H-1.66V-5.84Q-2.1-5.5-2.54-5.84Z", "#7d3249") + F("M-5.6-7.18H-2.16V-7.06H-5.6Z", "#b98a5a")
      // Fass
      + F("M1.75-2.5Q1.35-1.25 1.75-.06Q2.55 .12 3.35-.06Q3.75-1.25 3.35-2.5Z", "#b98a5a") + F("M1.75-2.5Q1.35-1.25 1.75-.06Q2 0 2.16 .02Q1.84-1.25 2.14-2.42Z", "#8f6540")
      + F("M1.63-2.06Q2.55-1.84 3.47-2.06L3.53-1.82Q2.55-1.6 1.57-1.82ZM1.56-.86Q2.55-.64 3.54-.86L3.48-.6Q2.55-.38 1.62-.6Z", "#6f6a66") + E(2.55, -2.52, 1.02, .2, "#8f6540") + E(2.55, -2.58, 1.02, .2, "#cfa26e")
      + leute(.95, { mantel: "#6787a8", hose: "#4b5261", haar: "#a09890", bart: "kurz", haut: HAUT[4], armV: [1.32, -4.02], klV: "fu-wein-a", inHand: `<use href="#fu-wein-g" fill="#eed77e" x="1.34" y="-3.62"/>`, vorn: F("M-.34-4.06Q0-3.66 .36-3.98L.38-3.72Q0-3.42-.4-3.8ZM.06-3.66L.38-3.74L.48-2.8L.16-2.74Z", "#c8102e") + F("M.08-3.4L.42-3.48L.44-3.28L.11-3.2ZM.14-2.96L.47-3.02L.48-2.84L.16-2.78ZM-.2-3.9L-.04-3.8L-.1-3.58L-.26-3.68Z", "#fdfcf9") })
      + leute(4.3, { s: -1, mantel: "#c99a4a", rock: true, kopf: "lang", haar: "#8a4f34", schuh: "#8e2f4a", armV: [-1.42, -4.02], klV: "fu-wein-b", inHand: `<use href="#fu-wein-g" fill="#8e2f4a" x="-1.44" y="-3.62"/>` })
      // Spundekäs mit Brezeln
      + F("M2.14-3.04Q2.3-3.5 2.55-3.56Q2.82-3.5 2.96-3.04Z", "#fdfaf2") + F("M2.14-3.04Q2.3-3.5 2.55-3.56Q2.36-3.3 2.4-3.04Z", "#ded8cc") + F("M2.5-3.52Q2.64-3.54 2.72-3.38L2.84-3.2L2.6-3.24Z", "#d98a4e") + [[2.14, -3.16, -24], [2.96, -3.16, 26]].map(([x, y, w]) => `<use href="#fu-wein-q" transform="translate(${x} ${y}) rotate(${w})"/>`).join("") + F("M2.02-3.06Q2.55-2.92 3.08-3.06Q3-2.62 2.55-2.58Q2.1-2.62 2.02-3.06Z", "#7f9db0") + F("M2.02-3.06Q2.2-3 2.32-3Q2.3-2.7 2.5-2.58Q2.1-2.62 2.02-3.06Z", "#64808f")
      + `<use href="#fu-wein-q" transform="translate(1.82 -2.62) scale(1 .7)"/><use href="#fu-wein-q" transform="translate(3.27 -2.62) scale(1 .7)"/>`
      + `<g class="fu-wein-kling">${funkelstern({ x: 2.56, y: -5.05, r: .55, farbe: "#fffaf0" })}</g>`),
    css: `.fu-wein-a{animation:fu-wein 5.6s ease-in-out infinite}.fu-wein-b{animation:fu-wein2 5.6s ease-in-out infinite}
@keyframes fu-wein{0%,46%,76%,100%{transform:rotate(-9deg)}14%,32%{transform:rotate(-15deg)}84%,92%{transform:rotate(0deg)}88%{transform:rotate(-2deg)}}@keyframes fu-wein2{0%,10%,54%,76%,100%{transform:rotate(9deg)}24%,40%{transform:rotate(14deg)}84%,92%{transform:rotate(0deg)}88%{transform:rotate(2deg)}}
.fu-wein-kling{transform-box:fill-box;transform-origin:50% 50%;animation:fu-wein-k 5.6s ease-out infinite}@keyframes fu-wein-k{0%,83%,97%,100%{opacity:0;transform:scale(.3)}86%{opacity:1;transform:scale(1.1)}92%{opacity:.6;transform:scale(.85)}}` },

  // Malerin an der Staffelei – auf der Leinwand entsteht genau das Bild, das man gerade sieht, samt Malerin
  { n: "malerin", ort: "ufer", platz: "ufer-*", zeit: "fs", stufe: 2,
    bild: szene(schatten(1.5, 2.3) + L("M2.34-5L3-.06", "#7c5a3a", .15)
      // Bild: Himmel, Sonne, Dom, Rhein; rechts fehlt noch Farbe
      + F("M.35-5.9H4.25V-2.66H.35Z", "#fdfaf3") + F("M.45-5.8H3.84Q3.96-5.66 3.8-5.56H3.56Q3.44-5.44 3.58-5.34H3.96Q4.08-5.2 3.92-5.1H3.66Q3.54-5 3.68-4.9H3.8Q3.9-4.76 3.76-4.68H3.56Q3.46-4.56 3.6-4.46H3.94Q4.02-4.32 3.88-4.24H3.7V-3.66H.45Z", "#f7dcc6") + F("M.45-4.9L1-5.1L1.7-4.7L2.6-5L3.2-4.8L3.54-4.88Q3.6-4.86 3.68-4.9H3.8Q3.9-4.76 3.76-4.68H3.56Q3.46-4.56 3.6-4.46H3.94Q4.02-4.32 3.88-4.24H3.7V-3.66H.45Z", "#fae9d9") + F("M.45-4.02L.8-4.2L1-4.06L1.3-4.16V-3.66H.45ZM3.3-3.66V-4.1L3.5-4L3.7-4.18V-3.66Z", "#c9a9a2")
      + F("M1.16-3.66A1.14 1.14 0 0 1 3.44-3.66Z", "#c8102e") + `<g transform="translate(.99 -5.32) scale(.0021)">` + F(DOM, "#2c2a2e") + F("M775 790V34H953V720L998 624L1040 713H1027V790Z", "#2c2a2e") + `</g>`
      + F("M.45-3.66H3.7Q3.94-3.6 3.84-3.46H3.66Q3.52-3.36 3.66-3.26H3.9Q4-3.12 3.84-3.04H3.5Q3.4-2.9 3.56-2.76H.45Z", "#aecbdc") + F("M1.5-3.6H3.1L2.9-3.46H1.7ZM1.8-3.36H2.8L2.7-3.24H1.9ZM2-3.12H2.6L2.5-3.02H2.1Z", "#c9566a") + F("M.45-3.66H3.7V-3.54H.45Z", "#8b8378")
      + F("M.72-3.55V-3.84Q.8-3.94 .88-3.84V-3.55Z", "#3f7a52") + F(kreis(.8, -3.95, .07), "#4a3226") + F("M.7-3.99Q.8-4.12 .9-3.99Z", "#a3415a") + F("M1-3.82h.22v.16H1Z", "#fdfaf3") + L("M1.02-3.54L1.1-3.66L1.2-3.54", "#7c5a3a", .03) + L("M3.78-3.68V-4.14L3.9-4.3L4.02-4.14V-3.68M4.02-3.94H4.18M3.76-3.66H4.2", "#a59c92", .03)
      + F("M.35-5.9H.45V-2.66H.35ZM.35-2.76H4.25V-2.66H.35Z", "#d9d0c2")
      // Staffelei vorn: Beine, Ablage, Klemme
      + F("M1.3-2.66H1.5L1 0H.8ZM3.1-2.66H3.3L3.86 0H3.66Z", "#a9784c") + F("M1.3-2.66H1.37L.87 0H.8ZM3.1-2.66H3.17L3.73 0H3.66Z", "#84592f") + F("M.6-2.66H4V-2.46H.6Z", "#b98a5a") + F("M.6-2.52H4V-2.44H.6Z", "#84592f") + F("M1.14-1.3H3.46V-1.16H1.14Z", "#a9784c") + F("M2.2-6.3H2.4V-5.9H2.2Z", "#a9784c") + F("M2.06-5.98H2.54V-5.8H2.06Z", "#84592f")
      + am(-1.75, 0, 1, figur({ mantel: "#5d8a73", hose: "#4b5261", kopf: "lang", haar: "#5a3d2e", armV: [1.45, -3.9], klV: "fu-mal-arm", inHand: L("M1.2-3.82L2.16-4.16", "#b98a5a", .08) + F("M2.06-4.24Q2.3-4.4 2.56-4.34Q2.42-4.1 2.14-4.06Z", "#c8102e"), vorn: F("M-.3-3.5Q0-3.36 .46-3.44L.58-2Q.1-1.84-.5-1.96Z", "#ece2d2") + F("M-.3-3.5L-.12-3.44L-.24-1.9L-.5-1.96Z", "#d3c7b6") + F(kreis(.1, -2.5, .09) + kreis(.34, -2.86, .06), "#c8102e") + F(kreis(.34, -2.3, .08), "#6f9fc4") + F(kreis(-.02, -2.86, .06), "#edc04c"),
          armH: [1.2, -2.75], hinten: "", inHandH: F("M.9-2.94C1.2-3.3 2-3.2 2.1-2.84C2.16-2.5 1.6-2.3 1.3-2.44C1.2-2.5 1.24-2.62 1.1-2.64C.9-2.64 .8-2.8 .9-2.94Z", "#c9a67c") + F(kreis(1.36, -2.94, .12), "#c8102e") + F(kreis(1.66, -2.96, .11), "#edc04c") + F(kreis(1.88, -2.78, .11), "#6f9fc4") + F(kreis(1.64, -2.6, .1), "#fdfcf9") })
        // Baskenmütze
        + F("M-.66-5.16C-.9-5.5-.5-5.78 0-5.74C.5-5.72 .84-5.5 .66-5.24Q.1-5.36-.66-5.16Z", "#a3415a") + F("M-.66-5.16C-.9-5.5-.5-5.78 0-5.74C-.34-5.62-.44-5.44-.36-5.24ZM-.66-5.16Q.1-5.36 .66-5.24L.6-5.14Q.06-5.24-.62-5.04Z", "#7f2f47") + L("M0-5.72L.06-5.9", "#7f2f47", .08))),
    css: `.fu-mal-arm{animation:fu-mal 7s ease-in-out infinite}@keyframes fu-mal{0%,100%{transform:rotate(-3deg)}7%{transform:rotate(4deg)}14%{transform:rotate(-2deg)}21%{transform:rotate(5deg)}28%{transform:rotate(0deg)}38%,56%{transform:rotate(-24deg)}66%{transform:rotate(3deg)}74%{transform:rotate(-3deg)}82%{transform:rotate(5deg)}91%{transform:rotate(-1deg)}}` },

  // Erinnerungsfoto: Im Augenblick des Blitzes streckt das Kind die Zunge heraus
  { n: "fotograf", ort: "ufer", platz: "ufer-*",
    bild: szene(am(-3.4, .5, 1, figur({ mantel: "#6a8f86", hose: "#6a6052", kopf: "kappe", hut: "#d9a94a", haar: "#4a3a2e", schatten: false, armV: [1.12, -4.2], armH: [.95, -4.36],
          beine: hocke(-.26, true) + hocke(.3, false), hinten: F("M-.4-3.86H-.86Q-1.36-3.8-1.38-3.3V-2.4Q-1.36-2.12-1.1-2.1H-.4Z", "#b08a5e") + F("M-1.38-3.1V-2.4Q-1.36-2.12-1.1-2.1H-.4V-2.34H-1Q-1.2-2.4-1.2-3.1Z", "#8c6b45") + F("M-1.44-3H-.9V-2.44H-1.3Q-1.44-2.46-1.44-2.6Z", "#c39d70") + F("M-1.38-3.42H-.5V-3.28H-1.38Z", "#8c6b45"), vorn: L("M-.12-3.96C.16-3.5 .1-3-.3-2.66", "#8c6b45", .15),
          inHand: F("M.74-5.02H1Q1.04-5.2 1.2-5.2Q1.36-5.2 1.4-5.02H1.5V-4.42H.74Z", "#4a464e") + F("M.74-4.58H1.5V-4.42H.74Z", "#37343b") + F("M1.5-4.98H2.02V-4.46H1.5Z", "#5d5962") + F("M1.5-4.6H2.02V-4.46H1.5ZM1.66-4.98H1.74V-4.46H1.66Z", "#37343b") + E(2.02, -4.72, .07, .26, "#9fc0cd") + F("M1.02-5.5H1.46V-5.2H1.02Z", "#4a464e") + F("M1.4-5.46H1.5V-5.24H1.4Z", "#f4efe2") }))
      + schatten(1.1, -3.3) + `<g class="fu-foto-blitz">` + E(-1.8, -4.84, 1.5, 1.5, "#fff", `opacity=".16"`) + E(-1.8, -4.84, 1.05, 1.05, "#fff", `opacity=".2"`) + E(-1.8, -4.84, .65, .65, "#fff", `opacity=".3"`) + funkelstern({ x: -1.8, y: -4.84, r: 1.15, farbe: "#fffdf4" }) + `</g>`
      + schatten(.9, 1.85) + am(1.9, 0, .74, dreh("fu-foto-kind", 0, 0, `<g class="fu-foto-zunge">` + F("M-.58-4.38Q-.9-4.44-1.12-4.24Q-1.28-4.04-1.15-3.93Q-1-3.84-.88-4Q-.78-4.16-.58-4.2Z", "#d8596a") + L("M-.74-4.3Q-.94-4.27-1.06-4.08", "#b23c50", .045) + `</g>` + figur({ s: -1, mantel: "#e0a64c", hose: "#5f7a98", kopf: "muetze", hut: "#c8553d", haar: "#7a5236", armV: [-.62, -2.2], armH: [.5, -2.2], schuh: "#c8553d", schatten: false })))
      + ruht(3.45, { s: -1, mantel: "#b9607a", rock: true, kopf: "lang", haar: "#b98a55", armV: [-1.3, -2.86], schuh: "#7f2f47" }, 3.3)),
    css: `.fu-foto-blitz{transform-box:fill-box;transform-origin:50% 50%;animation:fu-foto 6s ease-out infinite}@keyframes fu-foto{0%,80%,92%,100%{opacity:0;transform:scale(.25)}82%{opacity:1;transform:scale(1.05)}86%{opacity:.75;transform:scale(.9)}}
.fu-foto-kind{animation:fu-foto-k 6s ease-in-out infinite}@keyframes fu-foto-k{0%,70%,97%,100%{transform:rotate(0deg)}76%,92%{transform:rotate(-7deg)}}
.fu-foto-zunge{transform-box:fill-box;transform-origin:100% 20%;animation:fu-foto-z 6s ease-out infinite}@keyframes fu-foto-z{0%,74%,94%,100%{transform:scale(0,.3)}78%,91%{transform:scale(1,1)}}` },

  // Baustelle: Einer schaufelt, zwei schauen zu – der eine dienstlich, der andere seit 1998 im Ruhestand
  { n: "baustelle", ort: "ufer", platz: "ufer-*", wetter: "sbr",
    bild: szene(
      schatten(1.1, -5.2) + gedreht(4, -5.3, 0, ruht(-5.3, { schatten: false, mantel: "#b3a383", hose: "#6a6052", schnitt: "jacke", kopf: "hut", hut: "#8a8272", haar: "#b5aea4", brille: true, haut: HAUT[4], armV: [-.72, -2.5], armH: [-.8, -2.62] }, 3.7))
      + leute(-2.9, { mantel: "#5a6a7a", hose: "#4b5261", kopf: "helm", hut: "#f6f1e6", haut: HAUT[1], bart: true, haar: "#3a2c24", armV: [.95, -3.35], klV: "fu-bau-kaffee", inHand: becher({ x: 1, y: -3.06, farbe: "#8aa39a" }), vorn: warnweste() })
      // Schranke mit Warnleuchte
      + F("M-6-2.1h.14V-.1h-.14ZM-1.7-2.1h.14V-.1h-.14Z", "#8d8f8c") + F("M-6.3-.16H-5.56V0H-6.3ZM-2-.16H-1.26V0H-2Z", "#5f6260") + F("M-6.2-2.2H-1.36V-1.6H-6.2Z", "#fbf8f0") + F([0, 1, 2, 3].map(i => `M${f(-5.9 + i * 1.3)}-2.2h.62l-.4 .6h-.62Z`).join(""), "#cf3a42") + F("M-6.2-1.68H-1.36V-1.6H-6.2Z", "#5a3c4a", `opacity=".16"`)
      + F("M-4.24-2.2V-2.34H-3.76V-2.2ZM-4.18-2.34Q-4.18-2.76-4-2.76Q-3.82-2.76-3.82-2.34Z", "#e9b13c") + `<path class="fu-blink" style="--d:.9s" fill="#fff3c4" d="${kreis(-3.98, -2.54, .12)}"/>`
      // Grube: Aushub hinten, Arbeiter bis zu den Knien darin, vorn der Rand
      + F("M2.5 0C2.9-.9 3.5-1.5 4.1-1.66C4.9-1.6 5.6-.7 6 0Z", "#cfae7c") + F("M2.5 0C2.9-.9 3.5-1.5 4.1-1.66C3.9-1 4.3-.4 3.9 0Z", "#b3905f") + F("M4.1-1.66C4.9-1.6 5.3-1 5.6-.6C5.1-.9 4.6-1.2 4.1-1.66Z", "#e0c597") + F(kreis(4.6, -.5, .12) + kreis(5.1, -.3, .1) + kreis(3.7, -.6, .1), "#9c7c50")
      + am(.7, .75, 1, dreh("fu-bau-leib", 0, -1.6, figur({ mantel: "#5a6a7a", kopf: "helm", hut: "#e9b13c", haut: HAUT[3], haar: "#2f2622", schatten: false, armV: [1.42, -2.6], armH: [.98, -3.16],
          beine: beinbild({ x: -.26, y: -2.05, teil: "ober", lang: .92, hose: "#4b5261", fern: true }) + beinbild({ x: .26, y: -2.05, teil: "ober", lang: .92, hose: "#4b5261" }), inHandH: L("M.62-3.6L2-1.9", "#b98a5a", .14) + L("M.46-3.5L.76-3.74", "#6b4a2c", .16) + `<g transform="translate(-.14 -.2)"><g class="fu-bau-last">` + F("M2.1-1.7Q2.2-2 2.5-1.84Q2.9-1.7 2.86-1.1Z", "#cfae7c") + `</g>` + F("M1.94-1.72L2.28-1.98Q2.84-1.56 2.94-.9Q2.3-.98 1.94-1.72Z", "#8b949a") + F("M1.94-1.72L2.1-1.84Q2.4-1.2 2.94-.9Q2.3-.98 1.94-1.72Z", "#69737a") + `</g>`, vorn: warnweste() })))
      + [[0, 0, .15], [.24, -.16, .11], [-.18, .1, .1]].map(([x, y, r], i) => `<g class="fu-bau-wurf" style="--x:${f(.9 + i * .22)}px"><circle class="fu-bau-sand" cx="${f(3.1 + x)}" cy="${f(-1.9 + y)}" r="${r}" fill="#b3905f"/></g>`).join("")
      + F("M-1 0C-.8-.5-.3-.84 .4-.78C1.2-.9 1.8-.66 2.4-.72C2.9-.6 3.3-.3 3.5 0Z", "#c4a06c") + F("M-1 0C-.8-.5-.3-.84 .4-.78C.1-.5 .2-.14-.1 0Z", "#a58355") + F(kreis(1.1, -.3, .1) + kreis(2.3, -.24, .12), "#98794d") + F("M.4-.78C1.2-.9 1.8-.66 2.4-.72Q2.8-.64 3-.48Q1.6-.56 .4-.78Z", "#dcc08f")),
    css: `.fu-bau-leib{animation:fu-bau-l 2.5s ease-in-out infinite}@keyframes fu-bau-l{0%,100%{transform:rotate(-2deg)}30%,40%{transform:rotate(5deg)}60%{transform:rotate(-13deg)}72%{transform:rotate(-9deg)}}
.fu-bau-last{animation:fu-bau-t 2.5s linear infinite}@keyframes fu-bau-t{0%,36%{opacity:0}42%,58%{opacity:1}62%,100%{opacity:0}}
.fu-bau-wurf{animation:fu-bau-w 2.5s linear infinite}@keyframes fu-bau-w{0%,59%{transform:translate(0,0);opacity:0}61%{transform:translate(0,0);opacity:1}82%{transform:translate(var(--x),0);opacity:1}84%,100%{transform:translate(var(--x),0);opacity:0}}
.fu-bau-sand{animation:fu-bau-s 2.5s infinite}@keyframes fu-bau-s{0%,60%{transform:translate(0,0);animation-timing-function:ease-out}69%{transform:translate(0,-.5px);animation-timing-function:ease-in}82%,100%{transform:translate(0,.5px)}}
.fu-bau-kaffee{animation:fu-bau-k 7.5s ease-in-out infinite}@keyframes fu-bau-k{0%,52%,76%,100%{transform:rotate(0deg)}60%,68%{transform:rotate(-34deg)}}` },

  // Vermessung: „noch ein Stück … zurück“ – die Ente hinter ihm muss jedes Mal mit
  { n: "vermessung", ort: "ufer", platz: "ufer-*", stufe: 2,
    bild: szene(am(-.7, 0, 1, schatten(1.1, -4.4) + schatten(1.3, -2.6) + L("M-2.6-4L-2.3-.1", "#b9853a", .15) + L("M-2.66-4L-3.7-.1M-2.54-4L-1.5-.1", "#dba94e", .19) + L("M-3.22-1.95L-3.7-.1M-2.02-1.95L-1.5-.1", "#b9853a", .13) + F("M-3.06-4.2H-2.14V-3.94H-3.06Z", "#8b949a")
      // Tachymeter: Gabel, Fernrohr, Okular
      + F("M-2.98-4.3H-2.22V-4.18H-2.98Z", "#4a464e") + F("M-3.34-4.86H-1.94V-4.46H-3.34Z", "#5d5962") + F("M-3.48-4.76H-3.34V-4.56H-3.48Z", "#37343b") + F("M-2-4.94H-1.82V-4.38H-2Z", "#37343b") + F("M-1.82-4.86H-1.76V-4.46H-1.82Z", "#9fc0cd") + F("M-2.98-4.3V-5Q-2.98-5.16-2.82-5.16H-2.38Q-2.22-5.16-2.22-5V-4.3Z", "#edc04c") + F("M-2.98-4.3V-5Q-2.98-5.16-2.82-5.16H-2.76V-4.3Z", "#c99a34") + F(kreis(-2.56, -4.68, .17), "#8b949a") + F("M-2.8-5.3H-2.4V-5.16H-2.8Z", "#4a464e")
      + gedreht(5, -4.5, 0, leute(-4.5, { mantel: "#5a6a7a", hose: "#6a6052", kopf: "kappe", hut: "#5d8a73", schatten: false, armV: [1.56, -3.2], armH: [.95, -3.92], klV: "fu-verm-arm", vorn: warnweste() })))
      + am(-.95, 0, 1, `<g class="fu-verm-m">` + am(3.1, 0, 1, figur({ s: -1, mantel: "#76879b", hose: "#4b5261", kopf: "helm", hut: "#f6f1e6", haut: HAUT[1], haar: "#3a2c24", armV: [-1.34, -3.25], armH: [-1.3, -2.6], vorn: warnweste({ s: -1, farbe: "#e6c84a" }) }))
        + am(-.36, 0, 1, F("M1.98-6.6h.2V0h-.2Z", "#fbf8f0") + F([0, 1, 2, 3].map(i => rechteck(1.98, -6.6 + i * 1.66, .2, .83)).join(""), "#cf3a42") + F("M1.98-6.6h.07V0h-.07Z", "#5a3c4a", `opacity=".18"`) + F("M2.02-.04L2.08 .14L2.14-.04Z", "#4a464e")
        + F(kreis(2.08, -6.96, .4), "#4a464e") + F(kreis(2.05, -6.96, .28), "#9fc0cd") + F("M2.05-7.24A.28 .28 0 0 1 2.33-6.96L2.05-6.96Z", "#dcebf1") + F(kreis(2.06, -3.32, .1) + kreis(2.1, -3.14, .09), HAUT[1])) + `</g>`)
      + `<g class="fu-verm-e">` + am(4.1, 0, .78, ente({ s: 1, kopf: "#4f7a5f", farbe: "#a39a90", bauch: "#d6cec2", gehen: false })) + `</g>`),
    css: `.fu-verm-m{animation:fu-verm 7s ease-in-out infinite}@keyframes fu-verm{0%,20%,100%{transform:translate(0,0)}23%{transform:translate(.14px,-.1px)}26%,36%{transform:translate(.3px,0)}39%{transform:translate(.44px,-.1px)}42%,52%{transform:translate(.6px,0)}55%{transform:translate(.74px,-.1px)}58%,82%{transform:translate(.9px,0)}}
.fu-verm-e{animation:fu-verm-e 7s ease-in-out infinite}@keyframes fu-verm-e{0%,25%,100%{transform:translate(0,0)}27%{transform:translate(.15px,-.25px)}29%,41%{transform:translate(.3px,0)}43%{transform:translate(.45px,-.25px)}45%,57%{transform:translate(.6px,0)}59%{transform:translate(.75px,-.3px)}61%,84%{transform:translate(.9px,0)}}
.fu-verm-arm{animation:fu-verm-a 7s ease-in-out infinite}@keyframes fu-verm-a{0%,14%,31%,47%{transform:rotate(12deg)}20%,36%,52%{transform:rotate(-13deg)}64%,90%{transform:rotate(48deg)}100%{transform:rotate(12deg)}}` },

  // Heiratsantrag am Rhein – sie hat hinter dem Rücken dieselbe Idee
  { n: "heiratsantrag", ort: "ufer", platz: "ufer-*", zeit: "fs", wetter: "s", stufe: 2,
    bild: szene(schatten(1.7, -1.5) + am(-1.6, 1.05, 1, figur({ mantel: "#43506a", hose: "#3d4659", schnitt: "anzug", haar: "#3a2c24", haut: HAUT[1], schatten: false, armV: [1.5, -3.6], armH: [1.1, -3.3],
          beine: beinbild({ x: -.26, y: -1.98, teil: "ober", lang: .74, hose: "#3d4659", fern: true }) + gedreht(86, -.26, -1.26, beinbild({ x: -.26, y: -1.26, teil: "unter", lang: 1.1, hose: "#3d4659", fern: true, schuh: "" })) + F("M-1.1-1.46L-1.56-1.5Q-1.72-1.3-1.64-1.05H-1.34Q-1.34-1.16-1.1-1.12Z", "#2f2b2a")
            + beinbild({ x: 1.08, y: -1.98, teil: "unter", lang: .93, hose: "#3d4659" }) + gedreht(-86, .22, -1.94, beinbild({ x: .22, y: -1.94, teil: "ober", lang: .9, hose: "#3d4659" })),
          inHand: ringkasten(1.62, -3.66, 1.2) }))
      + am(1.85, 0, 1, figur({ s: -1, mantel: "#6f9a94", rock: true, kopf: "lang", haar: "#8a4f34", schuh: "#7f2f47", armV: [-.62, -4.12], armH: [-.1, -2.1],
          hinten: dreh("fu-hei-box", .5, -3.5, ringkasten(1.44, -2.9, 1.2, -1.6) + armbild({ von: [.5, -3.5], bis: [1.34, -2.84], mantel: "#6f9a94", fern: true, lang: .62 })) }), "fu-huepf", "--d:3.2s;--h:-.2px")
      + [[-.1, 0, "#d8596a", -.5], [.7, -2.2, "#e59aa8", .5]].map(([x, v, c, w], i) => `<g class="fu-auf" style="--d:4.4s;--v:${v}s;--x:${w}px;--h:-2.6px;--o:.95">${herz({ x, y: -5.5 - i * .4, r: .36 - i * .07, farbe: c })}</g>`).join("")),
    css: `.fu-hei-box{animation:fu-hei-b 6s ease-in-out infinite}@keyframes fu-hei-b{0%,40%,80%,100%{transform:rotate(0deg)}50%,70%{transform:rotate(-16deg)}54%,62%{transform:rotate(-12deg)}58%,66%{transform:rotate(-17deg)}}` },

  // Ballonverkäufer: Die Traube ist ein paar Ballons zu groß geraten, das Kind hält ihn am Boden
  { n: "ballonverkaeufer", ort: "ufer", platz: "ufer-*", zeit: "fsh",
    bild: szene(BALLONS + `<ellipse class="fu-bal-sch" cx="-.9" cy="0" rx="1" ry=".15" fill="#112" opacity=".14"/>`
      + `<g class="fu-bal-hoch">` + am(-1.1, -.7, 1, dreh("fu-pendel", 1.3, -5.16,
          `<g transform="translate(.8 .24)">` + L(TRAUBE.map(([x, y, r]) => `M.52-5.4Q${f(.52 + (x - .52) * .72)} ${f(-5.4 + (y + r * 1.3 + 5.4) * .4)} ${x} ${f(y + r * 1.3)}`).join(""), "#9a9086", .05)
          + TRAUBE.map(([x, y, r, c]) => ballon(x, y, r, c)).join("") + `</g>`
          + gedreht(-9, 1.3, -5.16, figur({ mantel: "#b8604c", hose: "#5a5f6e", kopf: "hut", hut: "#e3cf9f", haar: "#6b4a30", bart: true, schatten: false, armV: [1.34, -5.04], armH: [1.2, -5.2],
            beine: gedreht(7, -.26, -2.05, beinbild({ x: -.26, y: -2.05, hose: "#5a5f6e", fern: true, schuh: "" }) + gedreht(38, -.26, -.2, schuhbild({ x: -.26, y: 0, schuh: "#2f2b2a" }))) + gedreht(-5, .26, -2.05, beinbild({ x: .26, y: -2.05, hose: "#5a5f6e", schuh: "" }) + gedreht(34, .26, -.2, schuhbild({ x: .26, y: 0 }))) })), "--w:1.6deg;--d:3.3s")) + `</g>`
      + schatten(.9, 1.1) + am(1.15, 0, .74, dreh("fu-bal-kind", 0, 0, figur({ s: -1, mantel: "#d9a94a", hose: "#4f6f8f", kopf: "zopf", haar: "#7a5236", armV: [-1.72, -3.5], armH: [-1.62, -3.24], schuh: "#c8102e", schatten: false })))),
    css: `.fu-bal-hoch{animation:fu-bal-h 3.6s ease-in-out infinite alternate}@keyframes fu-bal-h{from{transform:translate(0,.1px)}to{transform:translate(0,-.16px)}}
.fu-bal-sch{transform-box:fill-box;transform-origin:50% 50%;animation:fu-bal-s 3.6s ease-in-out infinite alternate}@keyframes fu-bal-s{from{transform:scale(1)}to{transform:scale(.78)}}
.fu-bal-kind{animation:fu-bal-k 3.6s ease-in-out infinite alternate}@keyframes fu-bal-k{from{transform:rotate(7deg)}to{transform:rotate(9deg)}}` },
];

// ---- Kleinteile (als Funktionen, damit sie oben schon gelten) ----
// Eiskugel mit Kragen
function kugel(x, y, c) { return F(kreis(x, y, .27), c) + F(`M${f(x - .27)} ${y}A.27 .27 0 0 0 ${f(x + .2)} ${f(y + .18)}Q${f(x - .1)} ${f(y + .14)} ${f(x - .14)} ${f(y - .23)}Q${f(x - .27)} ${f(y - .15)} ${f(x - .27)} ${y}Z`, imSchatten(c, .15)); }
// Bein in der Hocke: Knie nach vorn, Sohle auf y = -.5
function hocke(x, fern) { const kx = f(x + .62), ky = -1.28; return schuhbild({ x: f(x - .06), y: -.5, schuh: fern ? "#2f2b2a" : TINTE }) + gedreht(41, kx, ky, beinbild({ x: kx, y: ky, teil: "unter", lang: .98, hose: "#6a6052", schuh: "", fern })) + gedreht(-39, x, -2.02, beinbild({ x, y: -2.02, teil: "ober", lang: .98, hose: "#6a6052", fern })); }
