# Startbild: was noch offen ist (Stand 2.1.2027)

Stadt, Rhein, Himmel, Festschmuck und alle 261 Fundstücke sind neu gezeichnet und eingebaut. Werktags wechseln die Ansichten (`sichten.mjs`), am Wochenende und an Feiertagen steht die ganze Stadt da.
Alle Werktage 2027 sind am PC und am Handy durchgemessen, alle Festtage angesehen. Was bleibt, sind Kleinigkeiten:

1. **Nur in Chrome geprüft.** Auf einem iPhone (Safari) und in Firefox einmal ansehen. Bewegungen wurden als Standbilder zu mehreren Zeitpunkten geprüft, nicht im Ablauf.
2. **Am Handy klein:** Leute und Tiere an den Bonifaziustürmen messen dort etwa 8 bis 20 Bildpunkte. Am schwächsten: kopierer, bueroparty, liegestuhl. Bei der kehrmaschine ist das Orange zu laut.
3. **Schwere Stücke** (über 15 KB ungepackt, geladen nur an ihrem Tag): schneeballschlacht, katzenrettung, looping, baggerschiff.
4. **Sehr breite, niedrige Bildschirme** (ab etwa 2600 Bildpunkten): Ganz außen steht in den Tagesansichten nichts mehr außer Ufer, Hügeln und ferner Stadt.
5. **Jahresplan:** Der Plan 2027 steht in `../funde/jahresplan-2027.json`. Für 2028 am Jahreswechsel `KALENDERJAHR` in `../intro-funde.mjs` umstellen und das Skript laufen lassen, es rechnet den Plan dann aus; danach `intro-einbauen.mjs` laufen lassen (die Seite merkt sich die Tage, an denen das
   Fundstück eine bestimmte Ansicht braucht) und die Feiertage auf Überschneidungen mit dem Festschmuck ansehen (Weihnachten: kein Himmelsstück am Tag des Schlittens, nichts in den Fenstern von Turm B).
