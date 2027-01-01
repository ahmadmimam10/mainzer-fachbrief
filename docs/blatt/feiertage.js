/* Erscheinungstage: Das Boniblatt erscheint Montag bis Freitag, außer an gesetzlichen Feiertagen in Rheinland-Pfalz (Feiertagsgesetz, § 2).
   Eine Regel für alle: die Seite (blatt/lage.js), die Verwaltung und die Werkzeuge (werkzeuge/redaktion.mjs, tagesbericht.mjs) laden diese Datei.
   Alles wird berechnet, nichts ist jährlich zu pflegen. Tage als JJJJ-MM-TT.
   Heiligabend, Silvester und Rosenmontag sind keine gesetzlichen Feiertage: An ihnen erscheint eine Ausgabe. */
(welt => {
  const plus = (tag, n) => new Date(Date.parse(tag + "T12:00:00Z") + n * 864e5).toISOString().slice(0, 10);
  const wochentag = tag => new Date(tag + "T12:00:00Z").getUTCDay();   // 0 = Sonntag
  const ostern = j => {
    const a = j % 19, b = Math.floor(j / 100), c = j % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), s = h + l - 7 * m + 114;
    return `${j}-${String(Math.floor(s / 31)).padStart(2, "0")}-${String(s % 31 + 1).padStart(2, "0")}`;
  };
  const jahre = {};
  const jahr = j => jahre[j] || (jahre[j] = (o => ({
    [j + "-01-01"]: "Neujahr", [plus(o, -2)]: "Karfreitag", [plus(o, 1)]: "Ostermontag", [j + "-05-01"]: "Tag der Arbeit",
    [plus(o, 39)]: "Christi Himmelfahrt", [plus(o, 50)]: "Pfingstmontag", [plus(o, 60)]: "Fronleichnam", [j + "-10-03"]: "Tag der Deutschen Einheit",
    [j + "-11-01"]: "Allerheiligen", [j + "-12-25"]: "1. Weihnachtstag", [j + "-12-26"]: "2. Weihnachtstag",
  }))(ostern(+j)));
  const feiertag = tag => jahr(tag.slice(0, 4))[tag] || "";            // Name des Feiertags, sonst ""
  const erscheint = tag => ![0, 6].includes(wochentag(tag)) && !feiertag(tag);
  const suche = (tag, schritt) => { let t = plus(tag, schritt); while (!erscheint(t)) t = plus(t, schritt); return t; };
  welt.BONIBLATT_TAGE = { feiertag, erscheint, voriger: tag => suche(tag, -1), naechster: tag => suche(tag, 1) };
})(globalThis);
