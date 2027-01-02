// Gemeinsames der Festmotive: Maße, Farben, kleine Helfer und die Grundregeln (CSS). Einheiten in Stadt/Ufer/Wasser wie in der Szene
// (128 = Logobreite, Bandmitte 640, Horizont y = 60 bzw. 0).
export const f = n => +n.toFixed(2);
export const kreis = (cx, cy, rx, ry = rx) => `M${f(cx - rx)} ${f(cy)}a${f(rx)} ${f(ry)} 0 1 0 ${f(rx * 2)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-rx * 2)} 0Z`;
export const zufall = seed => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
export const BUNT = ["#e9506b", "#f4c542", "#6fb0e6", "#8ccf7e", "#f19a4a", "#b07cd8"];
export const FUSS = 58.4;                                   // Oberkante der Kaimauer im Uferband
export const FUNKEL = "M0 -1.6L.42 -.42L1.6 0L.42 .42L0 1.6L-.42 .42L-1.6 0L-.42 -.42Z";   // vierzackiger Funkelstern
export const am = (x, y, mass, innen, kl = "") => `<g transform="translate(${x} ${y}) scale(${mass})">${kl ? `<g class="${kl}">${innen}</g>` : innen}</g>`;
// Himmel: frei schwebende Elemente. Lage in % der Logofläche; auf breiten Bildschirmen rücken sie seitlich neben den Dom (--lb/--tb), weil dort über dem Logo die Höhe fehlt
export const himmel = (name, l, t, g, fx, innen, vb) => `<div class="f f-h f-${name}" style="--l:${l}%;--t:${t}%;--lb:${l < 50 ? l - 58 : l + 58}%;--tb:${f(t * .42)}%;--g:${g};--fx:${fx}"><svg viewBox="${vb}">${innen}</svg></div>`;
// Kacheln für Hintergründe (Wimpelkette, Konfetti)
export const packe = t => t.replace(/[%#<>]/g, c => "%" + c.charCodeAt(0).toString(16).toUpperCase());

// Grundregeln: unsichtbar, bis der Name des Motivs in data-fest steht (die Anzeige-Regeln je Name ergänzt intro-feste.mjs).
// Bewegt wird nur mit transform und opacity, je Element nur eine Bewegung mit transform – sonst rechnet der Hauptprozessor ständig mit.
export const GRUND_CSS = `/* Besondere Tage und Überraschungen: unsichtbar, bis der Name in data-fest steht */
.f{display:none}

.f-h{position:absolute;left:var(--l);top:max(var(--t),calc(8px - var(--lo,999px)));width:calc(var(--L) * var(--g));translate:calc(var(--ie,0) * var(--fx,0vw)) calc(var(--ie,0) * -10vh);opacity:calc(1 - var(--ip,0) * 1.8)}
@media (min-aspect-ratio:1/1){.f-h{left:var(--lb,var(--l));top:max(var(--tb,var(--t)),calc(8px - var(--lo,999px)))}}
.f-h>svg{width:100%;height:auto;overflow:visible}
/* ohne Gewicht, damit die eigene Bewegung eines Motivs (Papierflieger, Fledermäuse, Schlitten) immer gilt, auch wenn ein anderes Motiv diese Grundregel später noch einmal mitbringt */
:where(.f-h)>svg{animation:i-ein 1.2s ease 1.6s both}
.f-h>svg,.intro[data-fest] .f-h>svg{display:block}
.f-ufer-el,.f-tannenbaum,.f-maibaum,.f-riesenrad,.f-fahne,.f-schultuete,.f-kuerbisse,.f-laternen,.f-ostern,.f-schneemann,.f-lichterkette,.f-nikolaus{animation:i-ein 1s ease 1.3s both}
.f-schweb{transform-box:fill-box;transform-origin:50% 0;animation:f-schweb 7s ease-in-out infinite alternate}
.f-wackel{transform-box:fill-box;transform-origin:50% 100%;animation:f-wackel 3.4s ease-in-out infinite alternate}
.f-flamme{transform-box:fill-box;transform-origin:50% 100%;animation:f-flamme .5s ease-in-out infinite alternate}
.f-regenbogen{position:absolute;left:104%;bottom:39.45%;width:calc(var(--L) * 2.7);opacity:calc(.5 - var(--ip,0) * 1.2);translate:0 calc(var(--ie,0) * 30vh)}
.f-regenbogen svg{display:block;width:100%;height:auto;animation:f-bogen 2.6s ease 1.6s both}
.f-funke{transform-box:view-box;transform-origin:0 0;animation:f-funke 3s cubic-bezier(.12,.72,.2,1) infinite}
.f-rakete{animation:f-rakete 3s ease-out infinite}
.f2 .f-funke,.f2 .f-rakete{animation-delay:1s}.f3 .f-funke,.f3 .f-rakete{animation-delay:2s}
.f-glitzer{transform-box:fill-box;transform-origin:50% 50%;animation:f-glitzer .9s ease-in-out infinite alternate}
.f-blink{transform-box:fill-box;transform-origin:50% 50%;animation:f-blink 1.8s ease-in-out infinite alternate}
.f-schlitten.f-schlitten{left:50%;margin-left:calc(var(--L) * -.31)}
.f-schlitten>svg{animation:i-ein 1s ease 1.6s both,f-fahrt 18s linear 1.6s infinite}
.f-huepf{transform-box:fill-box;transform-origin:50% 50%;animation:f-huepf 1.5s ease-in-out infinite alternate}
.f-galopp{transform-box:fill-box;transform-origin:50% 50%;animation:f-galopp .75s ease-in-out infinite alternate}
.f-wind{transform-box:fill-box;transform-origin:50% 55%;animation:f-wind 4.6s ease-in-out infinite alternate}
.f-schwanz{transform-box:fill-box;transform-origin:50% 0;animation:f-wind 1.7s ease-in-out infinite alternate-reverse}
.f-steig{animation:f-steig 5.5s ease-in infinite}
.f-papierflieger>svg{animation:i-ein .6s ease 1.8s both,f-gleit 11s ease-in-out 1.8s infinite}
.f-papierflieger.p2>svg{animation:i-ein .6s ease 3s both,f-gleit 15s ease-in-out 3.4s infinite}
.f-flugzeug>svg{animation:i-ein 2s ease 1.6s both,f-zug 60s linear infinite}
.f-flatter{transform-box:fill-box;transform-origin:50% 50%;animation:f-flatter .3s ease-in-out infinite alternate}
.f-h>svg.f-gaukel{animation:i-ein 1s ease 1.8s both,f-gaukel 11s ease-in-out infinite alternate}
.f-flatter2{transform-box:fill-box;transform-origin:50% 40%;animation:f-flatter2 .24s ease-in-out infinite alternate}
.f-fledermaeuse>svg{animation:i-ein 1s ease 1.6s both,f-zickzack 7s ease-in-out infinite alternate}
.intro[data-fest~="fledermaeuse"] .i-vogel{display:none}
.f-birne{animation:f-blink2 1.6s ease-in-out infinite alternate}
.f-bommel{transform-box:fill-box;transform-origin:0 100%;animation:f-wind 2.6s ease-in-out infinite alternate}
.f-baender{transform-box:fill-box;transform-origin:50% 0;animation:f-wind 2.8s ease-in-out infinite alternate}
.f-krone{transform-box:fill-box;transform-origin:50% 100%;animation:f-wind 5s ease-in-out infinite alternate}
.f-rad{transform-box:view-box;transform-origin:754px 41.5px;animation:i-drehen 48s linear infinite}
.f-glimm{animation:f-blink2 2.2s ease-in-out infinite alternate}
.f-wehen{transform-box:fill-box;transform-origin:0 50%;animation:f-wehen 1.7s ease-in-out infinite alternate}
.f-kind{animation:f-wippen .62s ease-in-out infinite alternate}
.f-pendel{transform-box:fill-box;transform-origin:50% 0;animation:f-pendel 1.24s ease-in-out infinite alternate}
.f-hoppel{animation:f-hoppel 6s ease-in-out infinite}
.f-ohren{transform-box:fill-box;transform-origin:50% 100%;animation:f-ohren 6s ease-in-out infinite}
.f-schal{transform-box:fill-box;transform-origin:0 0;animation:f-wind 2.2s ease-in-out infinite alternate}
.f-schaukel{transform-box:fill-box;transform-origin:50% 100%;animation:f-wind 3.8s ease-in-out infinite alternate}
.f-segelboot{animation:i-schiff 80s ease-in-out infinite alternate-reverse}
.f-segelboot .s-spiegel{fill:none;stroke:#fff;stroke-width:.5;opacity:.8}
.f-treib{animation:f-treib 26s ease-in-out infinite alternate}
.f-wiege{animation:f-wiege 3.2s ease-in-out infinite alternate}
.f-treib2{animation:f-treib2 120s linear infinite alternate}
.intro[data-fest~="frachtschiff"] .i-schiff{display:none}
.f-wimpel{position:absolute;left:0;right:0;top:0;height:26px;z-index:1;pointer-events:none;background-repeat:repeat-x;background-position:50% 0;opacity:calc(1 - var(--ip,0) * 3);transform-origin:50% 0;animation:f-herab .9s cubic-bezier(.2,.9,.3,1.2) 1.4s both,f-flattern 2.6s ease-in-out 2.4s infinite alternate}
.intro[data-fest~="konfetti"]{--wieg:18px}
@keyframes f-schweb{from{transform:translateY(-2.5%) rotate(-1.5deg)}to{transform:translateY(2.5%) rotate(1.5deg)}}
@keyframes f-wackel{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}
@keyframes f-flamme{from{transform:scaleY(.7)}to{transform:scaleY(1.25)}}
@keyframes f-bogen{from{opacity:0;clip-path:inset(0 100% 0 0)}to{opacity:1;clip-path:inset(0 0 0 0)}}
@keyframes f-rakete{0%{transform:translateY(0);opacity:0}3%{opacity:.9}11%{transform:translateY(-22px);opacity:.9}13%,100%{transform:translateY(-24px);opacity:0}}
@keyframes f-funke{0%,11%{transform:scale(.04);opacity:0}13%{opacity:1}55%{opacity:1}100%{transform:translateY(3px) scale(1);opacity:0}}
@keyframes f-glitzer{from{transform:scale(.4);opacity:.5}to{transform:scale(1.15);opacity:1}}
@keyframes f-blink{from{transform:scale(.88);opacity:.82}to{transform:scale(1.08);opacity:1}}
@keyframes f-blink2{from{opacity:.4}to{opacity:1}}
@keyframes f-fahrt{from{transform:translateX(60vw)}to{transform:translateX(-80vw)}}
@keyframes f-huepf{from{transform:translateY(-7%) rotate(-2.5deg)}to{transform:translateY(7%) rotate(2deg)}}
@keyframes f-galopp{from{transform:rotate(-5deg)}to{transform:rotate(6deg)}}
@keyframes f-wind{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
@keyframes f-steig{0%{transform:translateY(40%) scale(.6);opacity:0}15%{opacity:1}100%{transform:translate(18%,-260%) scale(1.1);opacity:0}}
@keyframes f-gleit{0%{transform:translate(-20vw,0) rotate(6deg);opacity:0}6%{opacity:1}30%{transform:translate(20vw,-3vh) rotate(-8deg)}50%{transform:translate(45vw,-9vh) rotate(-12deg)}70%{transform:translate(78vw,-5vh) rotate(8deg)}94%{opacity:1}100%{transform:translate(120vw,-3vh) rotate(4deg);opacity:0}}
@keyframes f-zug{from{transform:translateX(-30vw)}to{transform:translateX(70vw)}}
@keyframes f-flatter{from{transform:scaleX(1)}to{transform:scaleX(.22)}}
@keyframes f-flatter2{from{transform:scaleY(1)}to{transform:scaleY(.4)}}
@keyframes f-gaukel{0%{transform:translate(0,0)}20%{transform:translate(140%,-110%)}40%{transform:translate(60%,-220%)}60%{transform:translate(-120%,-140%)}80%{transform:translate(-40%,-30%)}100%{transform:translate(90%,20%)}}
@keyframes f-zickzack{0%{transform:translate(0,0)}25%{transform:translate(60%,-50%)}50%{transform:translate(-30%,-90%)}75%{transform:translate(-90%,-20%)}100%{transform:translate(40%,40%)}}
@keyframes f-wehen{from{transform:skewY(-5deg)}to{transform:skewY(5deg) scaleX(.94)}}
@keyframes f-wippen{from{transform:translateY(0)}to{transform:translateY(-.45px)}}
@keyframes f-pendel{from{transform:rotate(-9deg)}to{transform:rotate(9deg)}}
@keyframes f-hoppel{0%,62%,78%,100%{transform:translateY(0)}68%{transform:translateY(-1.3px)}73%{transform:translateY(-.2px)}}
@keyframes f-ohren{0%,30%,44%,100%{transform:rotate(0)}34%{transform:rotate(-9deg)}39%{transform:rotate(5deg)}}
@keyframes f-treib{from{transform:translateX(-5px)}to{transform:translateX(7px)}}
@keyframes f-wiege{from{transform:translateY(-.12px) rotate(-1.5deg)}to{transform:translateY(.12px) rotate(1.5deg)}}
@keyframes f-treib2{from{transform:translateX(4px)}to{transform:translateX(-52px)}}
@keyframes f-herab{from{transform:translateY(-110%)}}
@keyframes f-flattern{from{transform:scaleY(1)}to{transform:scaleY(1.1)}}`;
