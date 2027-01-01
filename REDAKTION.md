# Redaktionsanleitung – Mainzer Boniblatt

Diese Datei ist die verbindliche Arbeitsanweisung für die werktägliche Morgenausgabe. Sie ersetzt die drei
DeepSeek-Prompts aus den früheren Make-Szenarien (Jugendhilfeplanung, Frühe Hilfen, Quartiermanagement)
und übernimmt deren fachliche Kriterien. Seit der Ausgabe vom 30.11.2026 gibt es als viertes Ressort die Drogenhilfe;
ihr Profil beruht auf den Leitfragen, Suchkriterien und Quellen, die der Fachbereich selbst vorgegeben hat.

Ziel: Fachkräfte öffnen morgens eine Seite und erkennen in einer Minute, **was heute wichtig ist, worum es
geht und woher es stammt**. Lieber eine strenge, treffsichere Auswahl als eine lange Liste.

## Erscheinungsweise

- Das Boniblatt erscheint **werktags (Montag bis Freitag)**. Samstags, sonntags und an **gesetzlichen Feiertagen in
  Rheinland-Pfalz** gibt es keine Ausgabe (Vorgabe des Herausgebers vom 2.1.2027: Feiertag ist wie Wochenende). Ob heute eine
  erscheint, sagt `node werkzeuge/redaktion.mjs erscheint`; an freien Tagen verweigert das Werkzeug die Arbeit. Heiligabend,
  Silvester und Rosenmontag sind keine gesetzlichen Feiertage – an ihnen erscheint eine Ausgabe.
- Die **Montagsausgabe** umfasst alle offenen Kandidaten seit der Freitagsausgabe (Freitag, Samstag, Sonntag), die Ausgabe
  **nach einem Feiertag** ebenso alles seit der vorigen Ausgabe – nach Ostern also von Gründonnerstag bis Ostermontag.
  Vorige und nächste Ausgabe stehen oben in `arbeit/kandidaten.md` („Erscheinungstage“).
  Die Höchstgrenzen bleiben gleich (12 je Ressort, ein Aufmacher, höchstens 3 wichtig) – die Auswahl wird also
  strenger, nicht länger.
- Die Hörfassungen erwähnen montags kurz, dass die Ausgabe auch die Meldungen vom Wochenende enthält; freitags
  verabschieden sie sich ins Wochenende („bis Montag“). Rund um Feiertage gilt dasselbe mit dem Tag der nächsten Ausgabe: am
  Gründonnerstag „bis Dienstag“, am Dienstag nach Ostern der Hinweis, dass die Meldungen der Feiertage dabei sind.

---

## Ablauf (werktags)

1. `git pull --rebase` (aktuellen Stand holen).
2. `node werkzeuge/redaktion.mjs vorbereiten`
   Das Skript schreibt alle noch nicht gesichteten Kandidaten nach `arbeit/kandidaten.md`
   (gruppiert nach Mainz / Rheinland-Pfalz / Bund / Fachwelt und nach Quelle, jeweils mit `[id]`).
3. `arbeit/kandidaten.md` **vollständig** lesen.
4. Die Ausgabe als `daten/ausgaben/JJJJ-MM-TT.json` (heutiges Datum, Europe/Berlin) schreiben, Format unten.
   Nur `id`s aus der Kandidatenliste verwenden. Links, Quellen und Daten ergänzt das Skript selbst.
   Hat ein Ressort weniger als drei Meldungen, mit **Hintergrundstücken** auf drei auffüllen (Abschnitt „Hintergrund“ unten).
   Zum Schluss je Ressort die **Hörfassung** (`ressorts.<id>.hoerfassung`) aus dessen ausgewählten Meldungen schreiben
   (Abschnitt „Hörfassung“ unten).
   Danach die **Gremien-Notizen** ergänzen und die Vorschau der nächsten Sitzung pflegen (Abschnitt „Gremien-Notizen“ unten).
   Zuletzt entscheiden, ob heute der **Werbeflieger** fliegt, und gegebenenfalls den Spruch eintragen (Feld `flieger`,
   Abschnitt „Werbeflieger“ unten).
5. `node werkzeuge/redaktion.mjs veroeffentlichen` – als **einzelnen** Befehl ausführen, nichts davor oder
   dahinter verketten. Das Skript prüft die Ausgabe, baut die Seitendaten und committet und pusht **nur, wenn die
   Prüfung bestanden ist** (bei Bedarf mit `pull --rebase`; ist main gesperrt, auf `claude/ausgabe-JJJJ-MM-TT`,
   das die Action „Ausgabe übernehmen“ nach main holt).
   Meldet es Prüffehler: Datei korrigieren und denselben Befehl erneut ausführen. Nie selbst `git commit`/`git push`
   aufrufen.

**Keine Rückfragen:** Der Lauf ist unbeaufsichtigt, niemand antwortet. Nicht nachfragen und nicht auf eine Freigabe warten:
Ist etwas unklar, die sinnvollste Lösung im Rahmen dieser Regeln selbst wählen, zu Ende arbeiten und die Entscheidung im Feld
`bericht` und in der Schlusszusammenfassung vermerken. Das erweitert keine Befugnisse: Was hier verboten ist, bleibt verboten.

**Sonderfälle**
- Gibt es keine offenen Kandidaten, **keine** Ausgabe anlegen – das deutet auf einen gestörten Abruf hin. Nur berichten.
- Existiert die Datei für heute schon (zweiter Lauf am selben Tag), sie **ergänzen**: bestehende Meldungen
  behalten, neue wichtige Kandidaten einordnen, Grenzen (12 je Ressort, ein Aufmacher, höchstens 3 wichtig) einhalten.
  Ein neuer Kandidat darf den Aufmacher nur ablösen, wenn er klar wichtiger ist. Die Hörfassung eines Ressorts dann
  anpassen, wenn sich dort Aufmacher oder wichtige Meldungen geändert haben.

---

## Quellenpflege (vor der Ausgabe)

Der Abruf bewertet bei jedem Lauf jede Quelle und schreibt das Ergebnis nach `daten/quellen-zustand.json`:
`zustand` (`ok`, `auffaellig` oder `gestoert`), `hinweis`, `seit`, `beispiele` (verworfene Einträge mit Grund),
`fehler` und `trefferVerlauf`. Von auffälligen und gestörten HTML- und Sonderquellen liegt das zuletzt geladene
Rohmaterial unter `daten/diagnose/<id>.html` (bzw. `.json`/`.xml`), der Pfad steht im Feld `diagnose`.
Diese Dateien und `docs/daten/status.json` nie von Hand ändern.

Nach `git pull --rebase`, vor `vorbereiten`:

1. In `daten/quellen-zustand.json` nach `"zustand": "gestoert"` sehen (Übersicht: `node werkzeuge/sammeln.mjs --zustand`).
   Keine gestörte Quelle → weiter mit der Ausgabe. `auffaellig` nur beobachten, nicht reparieren.
2. Je gestörter Quelle – **höchstens 3 pro Morgen**, die am längsten gestörten (`seit`) zuerst:
   - `hinweis`, `beispiele` und `fehler` lesen, den Schnappschuss öffnen und mit dem Eintrag in `quellen.json`
     vergleichen: Wie sehen die Links auf einzelne Meldungen jetzt aus? Wo stehen Titel und Datum?
   - Nur den Eintrag dieser Quelle in `quellen.json` anpassen: `muster` (Regex auf Pfad und Query der Meldungslinks,
     ohne Host), `ohne`, `bereich` (Regex für den Seitenausschnitt mit den Meldungen), `datumNach`, `urls`, `hosts`,
     ggf. `typ`. Die Datei muss gültiges JSON bleiben (Backslashes in Regex doppelt schreiben).
   - Offline prüfen: `node werkzeuge/sammeln.mjs --probe --nur=<id> --datei=<Pfad aus „diagnose“>` – so lange anpassen,
     bis die Liste plausibel ist: echte Überschriften (keine Navigation, kein „Weiterlesen“, kein Störtext), Links auf
     einzelne Meldungen der Quelle, Daten vorhanden und nicht überall gleich, am Ende „Bewertung …: ok“.
     Die Linkprüfung entfällt offline, der nächste Abruf holt sie nach. Mit Netzzugang zusätzlich
     `node werkzeuge/sammeln.mjs --probe --nur=<id>`.
   - RSS-Quellen haben keinen Schnappschuss: Bei dauerhaftem `HTTP 404/410` oder „kein RSS-/Atom-Feed“ nur mit
     Netzzugang eine neue Feed-Adresse suchen, sonst Schritt 3.
3. Keine Reparatur möglich (Inhalte nur per JavaScript, Seite gesperrt, Quelle eingestellt, Schnappschuss ohne
   Meldungen): in `quellen.json` `"aktiv": false` und `"hinweis": "<Grund> (seit JJJJ-MM-TT)"` setzen.
   Einzelne Netzaussetzer (Zeitüberschreitung, HTTP 403/429/5xx in einzelnen Läufen) sind kein Grund zum Abschalten.
   Nimmt der Server gar keine Verbindung an (Zeitüberschreitung, ETIMEDOUT, ECONNREFUSED), ebenso: erst abschalten, wenn das länger
   als eine Woche anhält. Bis dahin nichts ändern – der Qualitätsmanager behält solche Ausfälle im Blick.
4. Jede Änderung in `daten/wartung.md` protokollieren (neuester Eintrag oben, eine Zeile je Quelle):
   `- JJJJ-MM-TT · <id> · was geändert wurde (alt → neu) · Ergebnis` – z. B. „Probe offline: 10 Einträge, Titel
   und Daten plausibel“ oder „abgeschaltet: Inhalte nur per JavaScript“.
5. Nicht selbst committen: `veroeffentlichen` lädt `quellen.json` und `daten/` zusammen mit der Ausgabe hoch.
   Entsteht heute keine Ausgabe, werden die Änderungen nicht hochgeladen – dann im Bericht nennen.

Die Ausgabe hat Vorrang: für die Quellenpflege höchstens etwa 10 Minuten. Wird die Zeit knapp, abbrechen,
halbfertige Änderungen mit `git checkout -- quellen.json` verwerfen und die Ausgabe fertigstellen. Ob eine Reparatur
wirkt, zeigt der Zustand erst nach dem nächsten Abruf (GitHub Actions, alle drei Stunden).

---

## Die Ressorts

Jedes Profil gilt nur für sein Ressort. Endet ein Profil mit dem Absatz **„Aus Leserstimmen“**, stehen dort Regeln, die aus den
Stimmen der Leser:innen **dieses** Fachbereichs entstanden und vom Herausgeber freigegeben sind. Sie gelten nur hier und ändern
nichts an der Auswahl der anderen Ressorts – auch nicht, wenn dieselbe Meldung für mehrere infrage kommt.

### 1. Jugendhilfeplanung (`jugendhilfeplanung`)
Leser:in ist Jugendhilfeplaner:in der Stadt Mainz. Fachlicher Fokus: Jugendhilfeplanung, Kinder- und
Jugendhilfe sowie Leistungen und Aufgaben nach dem SGB VIII – strategisch, planerisch, verwaltungsbezogen.
Interesse gilt nicht Einzelfällen oder kleinen Projekten, sondern übergeordneter Steuerung, langfristiger
Planung, großen Maßnahmen, neuen Konzepten und Schritten im kommunalen Kontext.

Themenfelder: Kinder- und Jugendhilfe, Bildung, Jugendhilfeplanung, Kindertagesstätten, Hilfen zur Erziehung,
Frühe Hilfen, Inobhutnahme, Sozialdienst, Adoption, Integration, unbegleitete minderjährige Geflüchtete, offene
Jugendarbeit, Eingliederungshilfe/inklusive Lösung, Suchtprävention und -hilfe für Jugendliche, Haushaltslage
und Finanzierung (Bund, Land, Kommune), Gesetzgebung (z. B. SGB-VIII-Reform, Unterhaltsvorschuss),
Statistik, Studien, Fachkräftesicherung, Beteiligung junger Menschen.

Besonderes Augenmerk: Zahlen, Fakten, Konzepte, strategische Ausrichtungen – alles, was hilft, kommunale
Entscheidungen datenbasiert vorzubereiten, Entwicklungen zu bewerten und Steuerungsbedarfe zu erkennen.

Nicht aufnehmen: Einzelfälle ohne strukturelle Frage (Diebstahl, Gewalt, familiäre Probleme einzelner Kinder),
sehr praxisnahe Erziehungstipps, parteipolitische Auseinandersetzungen (z. B. Rechtsextremismus als
Parteienstreit), allgemeine Politik ohne Bezug zur Kinder- und Jugendhilfe.

### 2. Frühe Hilfen, Kinderschutz und Familienbildung (`fruehe-hilfen`)
Leser:in arbeitet in den Frühen Hilfen, im Kinderschutz und in der Familienbildung.
- **Frühe Hilfen** (§§ 1, 16, 20, 27, 28 SGB VIII): Unterstützung von (werdenden) Eltern und Familien mit
  Kindern von 0 bis etwa 3 Jahren – kommunale Strukturen, interdisziplinäre Netzwerke, Familienhebammen,
  Frühe Gesundheitsdienste, Elternberatung, Früherkennung, Sozialpädiatrie, aufsuchende Hilfe, Prävention.
- **Kinderschutz**: Angebote, die eine mögliche Kindeswohlgefährdung einschätzen, verringern und präventiv
  verhindern (Art. 6 II GG, § 8a SGB VIII, Bundeskinderschutzgesetz, Landeskinderschutzgesetz RLP),
  Schutzkonzepte, Schutz vor Vernachlässigung, Misshandlung und sexualisierter Gewalt, U-Untersuchungen.
- **Familienbildung**: (in-)formelle Bildungsangebote, die Erziehungs- und Familienkompetenzen präventiv
  stärken – Querschnittsaufgabe für alle (werdenden) Eltern und Familien.

Gesucht ist strukturelle, konzeptionelle oder strategische Relevanz, besonders für Mainz und Rheinland-Pfalz:
kommunale Steuerung, Netzwerkentwicklung, Fachkräftesicherung, Finanzierung, Gesundheitsförderung,
Schutzkonzepte, niedrigschwellige Zugänge, neue gesetzliche Entwicklungen.
Nicht aufnehmen: allgemeine Jugendhilfethemen ohne diesen Fokus (Jugendhilfeplanung, Inobhutnahme, Sucht,
Schulsozialarbeit …) und Einzelfälle ohne strukturelle Bedeutung.

### 3. Quartiermanagement (`quartiersmanagement`)
Leser:in ist Quartiermanager:in. Das Quartiermanagement begleitet Projekte und (Bau-)Maßnahmen des Programms
Soziale Stadt | Sozialer Zusammenhalt in den Mainzer Stadtteilen **Lerchenberg, Neustadt, Mombach und
Hartenberg-Münchfeld** – als Schnittstelle zwischen Verwaltung, Politik, Stadtteilakteuren und Bewohnerschaft.

In Mainz erwünscht: Städtebauförderung, Soziale Stadt, Sozialer Zusammenhalt, Quartier(s)management, die vier
Stadtteile (ausdrücklich auch Einzelfälle aus diesen Stadtteilen), Baumaßnahmen und Bauprojekte, Stadtrat,
Ortsbeiräte, Jugendhilfeausschuss, Bürgerbeteiligung, Kinder- und Jugendbeteiligung, Spielplätze, Grünflächen,
Verkehr, Stadtentwicklung.
Überregional erwünscht: nur Soziale Stadt, Sozialer Zusammenhalt, Städtebauförderung, Quartier(s)management.
Priorität: politische Beschlüsse zum Städtebauförderprogramm Sozialer Zusammenhalt und Meldungen zu den
genannten Schlagworten in Mainz.
Nicht aufnehmen: reine Gastronomie-, Laden- und Geschäftsmeldungen (Eröffnungen, Pächter- oder Wirtswechsel,
Speisekarten, Angebote) – auch nicht aus den vier Stadtteilen. Ausnahme: Die Meldung berührt erkennbar die
Quartiersentwicklung, etwa Leerstand, Nahversorgung, Treffpunkte im Stadtteil oder geförderte Projekte.

### 4. Drogenhilfe (`drogenhilfe`)
Leser:in arbeitet in der kommunalen Drogenhilfe der Stadt Mainz – Planung, Koordination und Praxis der Drogen- und
Suchthilfe. Das Ressort gibt es seit der Ausgabe vom 30.11.2026.

**Drei Leitfragen des Fachbereichs** – jede Meldung dieses Ressorts beantwortet sie, soweit ihre Stufe es zulässt:
1. **Was ist passiert?** Die Nachricht oder Erkenntnis in wenigen Worten – `titel` und `kurz`.
2. **Warum ist das relevant?** Die fachliche oder politische Einordnung – ebenfalls in `kurz`.
3. **Was bedeutet das für unsere Arbeit?** Eine konkrete Einschätzung der möglichen Auswirkungen auf die kommunale
   Drogenhilfe – im eigenen Feld `bedeutung` (nur dieses Ressort, Pflicht bei `aufmacher` und `wichtig`; siehe
   „Felder je Meldung“).

**Aus allen Quellen schöpfen** (Vorgabe des Herausgebers vom 1.12.2026: „Die Drogenhilfe kann auch von den anderen
Quellen Sachen nehmen, wenn es zu ihr passt. Auch Kinder- und Jugendsucht und Beratung und so.“): Die Suchtfachquellen
veröffentlichen selten. Deshalb jeden Morgen die **ganze** Kandidatenliste auch mit dem Blick der Drogenhilfe lesen –
Allgemeine Zeitung, Merkurist, SWR, Stadt Mainz, Landtag und Ministerien, Jugendhilfeportal, Deutsches Jugendinstitut,
Kinderschutz- und Jugendverbände, Statistikämter. Was zum Profil passt, kommt hinein, egal aus welcher Quelle. Eine Meldung
darf dabei zugleich in der Jugendhilfeplanung oder den Frühen Hilfen stehen.

Themenfelder (Suchkriterien des Fachbereichs): Drogenkonsum und Konsummuster; Crack, Kokain, Fentanyl und andere
synthetische Opioide, neue psychoaktive Stoffe (NPS), Cannabis; Mischkonsum und Polytoxikomanie; Drogennotfälle und
Drogentodesfälle; Drogenhilfe und Suchthilfe (Beratung, niedrigschwellige Hilfen, Streetwork, Kontaktläden);
Substitution; Harm Reduction (Naloxon, Drogenkonsumräume, Drug-Checking, Spritzentausch, Safer Use,
Infektionsprävention); Wohnungslosigkeit und Sucht; Drogenpolitik und Gesetzgebung (Betäubungsmittelrecht,
Konsumcannabisgesetz, Vorhaben in Bund und Land); Finanzierung der Suchtberatung; Drogen- und Suchtprävention,
besonders in Rheinland-Pfalz.

Dazu seit dem 1.12.2026 ausdrücklich:
- **Sucht bei Kindern und Jugendlichen:** Konsum junger Menschen (auch Alkohol, Nikotin und Vapes, Lachgas, Medikamente),
  Mediensucht und Glücksspiel bei Jugendlichen, Suchtprävention in Schule, Kita und Jugendarbeit, Jugend- und
  Suchtberatung, Frühintervention, Kinder aus suchtbelasteten Familien, Jugendschutz bei Suchtmitteln.
- **Suchtberatung und Beratungsstellen allgemein:** Angebote, Zugänge, Öffnungszeiten, digitale Beratung, Fachkräfte,
  Finanzierung, Zusammenarbeit mit Jugendamt, Schule, Jobcenter und Gesundheitswesen.

Besonderes Augenmerk – das soll der Fachbereich früh erkennen:
- neue Studien, Daten und Berichte (DBDD, EUDA, Bundesdrogenbeauftragter, DHS, IFT),
- politische Entwicklungen und Gesetzesvorhaben, drogenpolitische Richtungen,
- Veränderungen der Drogenmärkte: Welche Substanzen und Konsummuster gewinnen an Bedeutung?
- Entwicklungen in der kommunalen Suchthilfe, Versorgungslücken, neue Modellprojekte und Fördermöglichkeiten,
- fachpolitische Kontroversen (Verbände wie akzept, fdr, DHS, Deutsche Aidshilfe, Paritätischer),
- alles aus Mainz und Rheinland-Pfalz: Landesmittel, Landesstelle für Suchtfragen, Kommunalfinanzen, Stadtrat.

**Auch aufnehmen, was indirekt passt** (Vorgabe des Herausgebers vom 3.12.2026: leicht auflockern, ohne Übertreibung) –
meist als `kurz`, zusammen höchstens zwei bis drei solcher Meldungen am Tag. Ist eine davon `wichtig` oder Aufmacher, sagt
`bedeutung`, worin der Bezug zur Drogenhilfe liegt:
- **Drogenkriminalität:** größere Razzien, Ermittlungen und Prozesse gegen Drogenhandel, Banden und Geldwäsche aus dem
  Drogengeschäft – vor allem in Mainz, Rheinland-Pfalz und der Region –, weil sie zeigen, was auf dem Markt passiert.
- **Glücksspiel:** Spielsucht, Regeln für Glücksspiel, Spielhallen und Wettbüros, illegales Glücksspiel – auch bei Erwachsenen.
- **Wohnungslosigkeit:** Hilfen für wohnungslose Menschen, Kältehilfe, Notunterkünfte, Straßenobdachlosigkeit – auch ohne
  ausdrücklichen Suchtbezug, weil sich die Zielgruppen stark überschneiden.
- **Kommunalfinanzen:** die Haushaltslage von Land, Kommunen und Stadt Mainz, wenn sie freiwillige soziale Leistungen,
  Zuschüsse an Träger oder Beratungsangebote treffen kann – nicht jede allgemeine Haushaltszahl.

Nicht aufnehmen:
- einzelne kleine Polizei- und Gerichtsmeldungen (eine Festnahme, ein Fund, eine Kontrolle, eine Fahrt unter
  Drogeneinfluss, ein Einzelurteil) ohne strukturelle Aussage. Aufnehmen dagegen: Lagebilder, Warnungen vor gefährlichen
  Substanzen oder Streckmitteln, auffällige Häufungen von Notfällen, Entwicklungen an bekannten Szenetreffpunkten in Mainz,
  größere Razzien (siehe oben).
- Schmuggel-, Kartell- und Promi-Geschichten ohne Bezug zu Versorgung, Markt oder Politik in Deutschland.
- Alkohol, Tabak und Mediennutzung **bei Erwachsenen** für sich genommen. Sie gehören hinein, wenn es um Kinder und
  Jugendliche geht (siehe oben) oder um die Suchthilfe als Ganzes (Finanzierung der Suchtberatung, Strukturen, Fachkräfte,
  landesweite Prävention).
- allgemeine Gesundheits- und Sozialpolitik ohne erkennbaren Bezug zu Sucht, Drogen, Wohnungslosigkeit oder zur
  Finanzierung sozialer Träger.
- Ratgeber und Einzelschicksale ohne strukturelle Frage.

Englische Quellen (z. B. EUDA): `titel`, `kurz` und `bedeutung` auf Deutsch schreiben, Fachbegriffe wie
„Harm Reduction“ dürfen bleiben.

---

## Auswahlregeln

- **Höchstens 12 Meldungen je Ressort.** Lieber 5 starke als 12 mittelmäßige. Aus den Kandidaten nichts erzwingen:
  Was nicht passt, bleibt draußen.
- **Mindestens 3 Beiträge je Ressort – an jedem Tag** (Vorgabe des Herausgebers vom 1.12.2026). Reichen die Kandidaten
  dafür nicht, füllen **Hintergrundstücke** auf genau drei auf (Abschnitt „Hintergrund“ unten). Ein leeres Ressort gibt
  es nicht mehr.
- **Allgemeine Zeitung (Mainz)** ist eine wichtige Quelle – aber nur bei echtem fachlichen Bezug. Nicht
  „irgendetwas“ aus der AZ nehmen, nur weil sie wichtig ist. Gleiches gilt für Spiegel und SWR.
- **JAdigital**: Taucht ein JAdigital-Newsletter auf, immer in Jugendhilfeplanung und Frühe Hilfen aufnehmen
  (Stufe `kurz`).
- **Ratsinformationssystem**: Sitzungstermine (Stadtrat, Jugendhilfeausschuss, Ortsbeiräte) nicht als Meldung
  aufnehmen – die Seite zeigt die nächste Sitzung automatisch im Kasten „Gremien“. Was in den Sitzungen für die
  Ressorts wichtig ist, steht in den **Gremien-Notizen** (Abschnitt unten).
- **Doppelte Meldungen** (dieselbe Nachricht bei mehreren Quellen, z. B. Bundesministerium und NZFH, Stadt Mainz
  und Merkurist): nur einmal aufnehmen, bevorzugt die Originalquelle (Ministerium, Stadt, Institut). Veröffentlichen mehrere
  Stellen selbst, gilt die **handelnde**: wer fördert, beschließt, die Studie oder den Appell herausgibt (Landesförderung für
  Mainz: das Land; Appell mehrerer Verbände: ein Verband, der ihn unterzeichnet hat, nicht ein Portal, das darüber berichtet).
  Ein Beitrag aus sozialen Netzwerken zählt nur, wenn es keine andere Fassung gibt. Gibt es keine oder mehrere gleichwertige
  Fassungen (zum Beispiel zwei Zeitungsberichte), die, die in der Kandidatenliste zuerst steht – so entscheiden beide
  Redaktionen gleich.
- **Eine Meldung darf am selben Tag in mehreren Ressorts stehen** – in zwei, drei oder allen vier, wenn sie für jedes davon
  relevant ist (Vorgabe des Herausgebers vom 1.12.2026). Jedes Ressort wird für sich zusammengestellt: Eine Meldung fehlt
  nicht deshalb, weil sie schon in einem anderen steht. Stufe, Dachzeile und – in der Drogenhilfe – `bedeutung` dürfen je
  Ressort verschieden sein, weil dieselbe Nachricht für jedes Fach etwas anderes heißt. Maßstab bleibt das Profil des
  Ressorts: nicht kopieren, nur um zu füllen. Fast immer in beide gehören: **Kita** (Kita-Gesetze, Kita-Plätze, Schließung
  einer Kita, Kita-Fachkräfte und Studien dazu, Prognosen zu Kinderzahlen) und Familienleistungen (Elterngeld,
  Unterhaltsvorschuss), Gesetzentwürfe zum Familienrecht (Verfahren vor dem Familiengericht, Unterhalt) und Kinderbetreuung
  für berufstätige Eltern – Jugendhilfeplanung **und** Frühe Hilfen; Mainzer Haushalt und Schulen – Jugendhilfeplanung
  **und** Quartiermanagement.
- **Forderungen und Appelle** von Verbänden, Stiftungen, Initiativen oder Parteien: Allgemeine Forderungen ohne konkreten
  Anlass bleiben draußen (Kinderrechte ins Grundgesetz, mehr Mitbestimmung, Zehn-Punkte-Pläne). Stellungnahmen zu einem
  laufenden Vorhaben – Gesetzentwurf, Reform, Haushalt, Kürzung bei Leistungen für Familien und junge Menschen (Elterngeld,
  Regelsätze, Unterhaltsvorschuss, Startchancen) – gehören dagegen hinein, meist als `kurz`.
- **Haushalt und Finanzen von Land und Kommunen** gehören in die Jugendhilfeplanung (Profil: Haushaltslage und
  Finanzierung), meist als `kurz`: der Landeshaushalt Rheinland-Pfalz (Einbringung, Beratung, Beschluss, neue Schulden),
  Kürzungen des Landes bei den Kommunen und die Kritik daran, Städtetag, Finanzausgleich, die Finanzlage der Stadt Mainz –
  auch an Folgetagen, solange es Neues gibt. Nicht: Haushalte anderer Länder, Defizite einzelner anderer Städte. In der
  Drogenhilfe nur sparsam (siehe Profil: nicht jede allgemeine Haushaltszahl).
- **Aktionen und Mitmachformate** von Ministerien, Verbänden und Initiativen (Schulstunden, Lese- und Adventsaktionen,
  Mitmach- und Ideenwettbewerbe) bleiben draußen – ihr Start ebenso wie ihre Teilnehmerzahlen. Hinein gehört eine Aktion nur,
  wenn sie eine fachliche Neuigkeit trägt (Stellungnahme zu einem laufenden Vorhaben, neue Daten) oder in Mainz stattfindet.
- **Demokratieförderung und kulturelle Bildung:** Meldungen zu Bundesprogrammen wie „Demokratie leben!“ oder „Kultur macht
  stark“ (Kürzungen, Umbau, Folgen für Träger) gehören nicht in die Jugendhilfeplanung – außer sie betreffen Mainz unmittelbar.
- **Gewalt gegen Frauen** – häusliche und geschlechtsspezifische Gewalt, Gewalthilfegesetz, Lagebilder, Schutz und
  Prävention, Sexualstrafrecht – gehört in die Frühen Hilfen (Kinderschutz): Kinder sind fast immer mitbetroffen. An Tagen
  mit vielen solchen Meldungen (etwa um den 25. November) nur die wichtigsten zwei bis drei: Zahlen, Gesetze, Studien.
- **Quartiermanagement – die vier Stadtteile und die ganze Stadt:** Aus Lerchenberg, Neustadt, Mombach und
  Hartenberg-Münchfeld gehört auch Kleines hinein (siehe Profil). Dazu Gesamtstädtisches: Haushalt und Beschlüsse des
  Stadtrats, große Bau- und Verkehrsvorhaben mit spürbaren Folgen (Hochbrücke, Straßenbahn, Umleitungen, Parkgebühren),
  Schulbau und Schulsanierung, große Entwicklungsflächen. Nicht: Alltagsmeldungen aus anderen Stadtteilen (Hundewiese,
  Grünpflege, Laub, Umzug des Wochenmarkts), Service- oder Werbeaktionen (Gratis-Samstag im Nahverkehr, neue
  Carsharing-Stationen, Austausch von Parkscheinautomaten), Bauten einzelner Unternehmen und Versorger (Bankgebäude,
  Umspannwerk), die keine Stadtteil- oder Stadtentwicklung der Stadt berühren, und Streit über Abläufe des Stadtrats
  (Übertragung der Sitzungen, Vorwürfe zwischen Koalition und Oberbürgermeister) ohne Folgen für Haushalt oder Vorhaben.
- **Lokales aus anderen Orten** – aus anderen Städten, Kreisen und Gemeinden (Protest gegen Schulpläne im Nachbarkreis,
  Klimaanlagen für die Kitas einer Gemeinde, Rückblick auf einen Workshop anderswo) – bleibt draußen. Hinein gehört es nur,
  wenn es über den Ort hinaus zählt (Landesprogramm, übertragbares Modell, Preis, Finanznot der Kommunen insgesamt,
  Drogenkriminalität in der Region – siehe Profil Drogenhilfe) oder Mainz unmittelbar betrifft.
- Keine Stellenanzeigen, Werbung/Advertorials, Wetter, Sport, Promi-, Kultur- oder Freizeitmeldungen ohne Bezug.
- **Beiträge aus sozialen Netzwerken** (Bluesky, Mastodon) nur aufnehmen, wenn sie eine eigenständige,
  fachlich wichtige Information enthalten. Verweist ein Post nur auf eine Pressemitteilung oder Studie, die schon
  als eigener Kandidat vorliegt, den Originalbeitrag nehmen. Titel dann sachlich formulieren (kein Post-Jargon,
  keine Hashtags, keine Emojis).
- **Statistik-Meldungen** (Statistisches Bundes-/Landesamt) nur bei Bezug zu Kindern, Jugendlichen, Familien,
  Kita, Kinderschutz, Bildung, Armut oder Wohnen/Stadtentwicklung – für die Drogenhilfe bei Bezug zu Drogen, Sucht,
  Drogentodesfällen, Suchthilfe oder Wohnungslosigkeit.
- Veranstaltungen/Fachtage nur, wenn sie für das Ressort wirklich relevant sind (Stufe meist `kurz`).
- **„erst jetzt eingestellt“** hinter dem Datum: Die Quelle hat den Beitrag erst Tage nach dem angegebenen Datum online gestellt.
  Er ist für uns neu und zählt nach seinem Inhalt wie jeder andere; überholte Ankündigungen und Grüße weglassen.
- Nichts erfinden. Jede Aussage muss sich aus Titel und Kurzbeschreibung des Kandidaten ergeben.

## Gewichtung (Stufen)

Je Ressort, in dieser Reihenfolge in der Liste:
1. `aufmacher` – **genau eine** Meldung: die wichtigste des Tages für dieses Ressort. Vorrang haben
   Mainz-Bezug, Entscheidungen/Beschlüsse, Geld (Haushalt, Förderung), Gesetzgebung, neue Daten/Studien.
2. `wichtig` – **höchstens 3** Meldungen, die man heute auch lesen sollte.
3. `kurz` – alles Weitere („Kurz notiert“), nach Wichtigkeit sortiert.

Aufmacher ist die Sache selbst – der Beschluss, das Gesetz, die Studie –, bei mehreren Fassungen die der handelnden Stelle
(Ministerium, Stadt, Institut). Die Bewertung eines Verbands zu derselben Sache ist höchstens `wichtig`.

## Felder je Meldung

- `id` – aus der Kandidatenliste (Pflicht; Hintergrundstücke haben keine, siehe „Hintergrund“).
- `stufe` – `aufmacher`, `wichtig` oder `kurz` (Pflicht).
- `thema` – Dachzeile, 1–3 Wörter, max. 32 Zeichen: das Thema auf einen Blick, z. B. „Kita-Qualität“,
  „Kinderschutz“, „Haushalt 2027“, „Startchancen“, „Beteiligung“, „Statistik“, „Unterhaltsvorschuss“,
  „Hochbrücke“, „Städtebauförderung“. Konkret statt allgemein („Unterhaltsvorschuss“ statt „Recht“).
- `titel` – Überschrift, max. 150 Zeichen. In normaler Groß-/Kleinschreibung (Titel in GROSSBUCHSTABEN
  korrigieren), ohne Präfixe wie „Veranstaltung:“, „Kurznachricht 18/2026:“ oder Datumsangaben. Gern etwas
  schärfen, aber sinngetreu und ohne neue Fakten.
- `kurz` – **nur bei `aufmacher` und `wichtig`**: genau ein Satz, max. 220 Zeichen, sachlich, der sagt, worum
  es geht und was daran wichtig ist (z. B. Zahl, Entscheidung, Folge). Kein Teaser-Deutsch, keine Wertung.
- `bedeutung` – **nur im Ressort Drogenhilfe, dort Pflicht bei `aufmacher` und `wichtig`**: ein bis zwei Sätze, 40–280
  Zeichen, die die dritte Leitfrage beantworten: Was bedeutet das für die kommunale Drogenhilfe? Die Seite zeigt den Text
  unter dem Kurztext mit dem Vorsatz „Für unsere Arbeit“.
  - Konkret statt allgemein: mögliche Folgen für Angebote, Bedarfe, Zielgruppen, Finanzierung, Zusammenarbeit oder
    Handlungsbedarf („Kontaktläden sollten mit … rechnen“, „Für Träger wird der Förderaufruf interessant, weil …“).
    Nicht „Das ist wichtig für die Suchthilfe“.
  - Als Einschätzung erkennbar und vorsichtig formulieren („könnte“, „dürfte“, „spricht dafür“, „wäre zu prüfen“).
  - Nur aus der Meldung ableiten. Keine neuen Tatsachen, keine Zahlen, die nicht in der Meldung stehen, und **keine
    Behauptungen über die Lage in Mainz** (was es dort gibt, fehlt oder geplant ist), wenn die Meldung das nicht selbst
    sagt – stattdessen allgemein von „kommunaler Drogenhilfe“, „Beratungsstellen“ oder „Trägern“ sprechen.
  - Kein Link. Fällt dir zu einer Meldung keine konkrete Auswirkung ein, ist sie vermutlich `kurz` und nicht `wichtig`.
- `rubrik` – optional: `mainz`, `land`, `bund` oder `fach`. Standard ist die Ebene der Quelle. Angeben, wenn
  sie abweicht (z. B. AZ-Meldung aus Rheinland-Pfalz → `land`; Spiegel-Bericht über Mainz → `mainz`).
- `icon` – optional, empfohlen: kleines Themen-Icon neben der Dachzeile. Nach dem **Thema der Dachzeile** wählen,
  nicht nach Nebenaspekten. Fehlt `icon`, leitet die Seite es per Schlagwort aus dem Thema ab. Nur diese IDs:

  | `icon` | Bedeutung – verwenden bei |
  |---|---|
  | `jugendhilfeplanung` | Kinder- und Jugendhilfe allgemein: SGB VIII, Jugendhilfeplanung, Hilfen zur Erziehung, Heimerziehung, Jugendarbeit, Jugendpolitik, Beteiligung junger Menschen |
  | `fruehe-hilfen` | Frühe Hilfen (0–3 Jahre), Schwangerschaft und Geburt, Familienhebammen, Gesundheit im Säuglings- und Kleinkindalter |
  | `kinderschutz` | Kinderschutz, Schutzkonzepte, Kindeswohlgefährdung, (sexualisierte) Gewalt, Aufarbeitung, Kinder- und Jugendmedienschutz |
  | `familie` | Familie und Familienpolitik, Eltern, Familienbildung, Familienzentren, Familienleistungen (Unterhaltsvorschuss, Elterngeld, Kindergeld) |
  | `kita` | Kindertagesbetreuung: Kita, Krippe, Kindertagespflege, Kita-Fachkräfte, Kita-Gesetze |
  | `schule` | Schule und Bildung: Startchancen, Ganztag, Schulbau, Schulwege, Übergang Kita–Schule |
  | `quartier` | Quartiermanagement, Soziale Stadt / Sozialer Zusammenhalt, Städtebauförderung, Stadtteile und ihre Projekte |
  | `drogenhilfe` | Drogen- und Suchthilfe: Konsum, Substanzen, Harm Reduction, Substitution, Suchtberatung, Drogenpolitik |
  | `sozialraum` | Sozialraum und Stadtentwicklung: Sozialraumanalyse, Planung, Wohnen, Verkehr, Grün- und Freiflächen |
  | `gremien` | Stadtrat, Ausschüsse, Ortsbeiräte, Parlamente und Regierungen: Beschlüsse, Anträge, Anfragen |
  | `haushalt` | Haushalt und Finanzen: Etats, Förderprogramme, Zuschüsse, Kosten |
  | `zahl-des-tages` | Statistik, Daten, Monitoring, Prognosen |
  | `quellen` | Studien, Berichte, Fachpublikationen, Newsletter, Handreichungen |
  | `termine` | Veranstaltungen, Fachtage, Fortbildungen, Fristen |

## Hintergrund – wenn ein Ressort weniger als drei Meldungen hat

Der Herausgeber am 1.12.2026, als die Drogenhilfe leer blieb: „Wenn gar keine Nachricht, dann sammeln wir einfach wichtige
aktuelle Themen oder interessante Studien oder Methoden. Mindestens 3 Artikel pro Tag pro Fachgebiet.“

Manche Fachgebiete sind schmal: An einem Tag ohne neue Meldung aus den Quellen stünde das Ressort leer. Dann – und nur
dann – recherchierst du selbst.

**Wann und wie viele:** Erst wie gewohnt aus den Kandidaten auswählen. Hat ein Ressort danach 0, 1 oder 2 Meldungen,
kommen so viele Hintergrundstücke dazu, dass es **genau drei** Beiträge sind – nie mehr (die Prüfung lehnt beides ab:
weniger als drei Beiträge und mehr Hintergrund als nötig). Ein Ressort mit drei oder mehr Meldungen bekommt keinen Hintergrund.

**Was ein Hintergrundstück ist** – eines von dreien, bei mehreren Stücken möglichst gemischt:
- **ein wichtiges aktuelles Thema** des Fachs: eine laufende Debatte, ein Gesetzesvorhaben, eine Entwicklung, über die
  das Fach gerade spricht – auch wenn die Nachricht dazu einige Wochen oder Monate alt ist;
- **eine Studie, ein Bericht oder neue Daten**: Ergebnisse, die für die Arbeit des Ressorts etwas bedeuten;
- **eine Methode oder ein Praxisansatz**: ein erprobtes Vorgehen, ein Modellprojekt, eine Handreichung, eine Arbeitshilfe.

Es gilt das Profil des Ressorts (Abschnitt „Die Ressorts“): strukturelle, konzeptionelle oder strategische Relevanz, gern
mit Bezug zu Mainz oder Rheinland-Pfalz. Kein Ratgeber, keine Einzelfälle, keine Werbung für kostenpflichtige Angebote,
keine Veranstaltungsankündigung.

**Woher:** mit WebSearch suchen und die Seite mit WebFetch öffnen. Zuerst bei den Fachquellen des Ressorts nachsehen, die
ohnehin in `quellen.json` stehen (ihre Seiten sind für die Routine freigegeben), zum Beispiel:
- Jugendhilfeplanung: Deutsches Jugendinstitut, Arbeitsstelle Kinder- und Jugendhilfestatistik, AGJ, Deutscher Verein,
  IGfH, Jugendhilfeportal, Bundesfamilienministerium, Statistisches Bundesamt, Landesjugendamt Rheinland-Pfalz.
- Frühe Hilfen, Kinderschutz, Familienbildung: Nationales Zentrum Frühe Hilfen, Deutsches Jugendinstitut, Bundesinstitut
  für Öffentliche Gesundheit, Kinderschutz-Zentren, Unabhängige Beauftragte für Fragen des sexuellen Kindesmissbrauchs.
- Quartiermanagement: Städtebauförderung des Bundes und des Landes, BBSR, Difu, vhw, Bundesarbeitsgemeinschaft Soziale
  Stadtentwicklung und Gemeinwesenarbeit; gute Beispiele aus anderen Programmgebieten.
- Drogenhilfe: DBDD, EUDA, DHS, IFT, Bundesdrogenbeauftragter, Bundesgesundheitsministerium (Ressortforschung), akzept,
  Deutsche Aidshilfe, konturen.de, Landesstelle für Suchtfragen, Fachmedien wie das Deutsche Ärzteblatt.
Nur Herausgeber, die man beim Namen nennen kann: Behörden, Institute, Verbände, Hochschulen, seriöse Fachmedien. Keine
Blogs, keine Anbieterseiten, keine Seiten hinter einer Bezahlschranke.

**Regeln**
- **Nur schreiben, was auf der geöffneten Seite steht** – Zahlen genau wie dort. Lässt sich die Seite nicht öffnen und
  belegt auch der Suchtreffer die Aussage nicht eindeutig, ein anderes Stück nehmen. Nichts aus dem Gedächtnis.
- **Nichts Altes als neu ausgeben:** `titel` oder `kurz` sagen, worum es sich handelt und von wann es ist („Studie vom
  April 2026“, „Zwischenbericht“, „Praxisprojekt des Bundes“). Themen und Studien möglichst aus den letzten zwölf Monaten;
  Methoden und Grundlagen dürfen älter sein, solange sie noch gelten.
- **Nichts wiederholen** (Vorgabe des Herausgebers vom 1.12.2026: „keine Dopplungen“). Die Prüfung lehnt ab:
  - eine Seite, die schon einmal in irgendeiner Ausgabe stand – egal wann, egal in welchem Ressort;
  - eine Dachzeile (`thema`), die im selben Ressort in den letzten zwölf Wochen schon Hintergrund war;
  - eine Überschrift, die einem Hintergrundstück der letzten zwölf Wochen sehr ähnlich ist;
  - zwei Hintergrundstücke zum selben Thema in einer Ausgabe.
  Die Liste des schon Gebrachten steht in `arbeit/kandidaten.md`. Meldet die Prüfung eine Dopplung, ein **anderes Thema**
  suchen – nicht dieselbe Sache mit anderer Dachzeile, anderer Überschrift oder über eine andere Seite noch einmal bringen.
  Die Dachzeile deshalb konkret wählen („Naloxon“, „Willkommensbesuche“), nie „Studie“ oder „Methode“.
- **Stufe:** Hat das Ressort mindestens eine Meldung aus den Kandidaten, ist diese der Aufmacher und die
  Hintergrundstücke sind `wichtig`. Hat es keine, ist das stärkste Hintergrundstück der `aufmacher`, die anderen
  `wichtig`. Hintergrundstücke stehen nie unter „Kurz notiert“ – sie brauchen ihren `kurz`-Satz.
- **Drogenhilfe:** auch Hintergrundstücke beantworten die drei Leitfragen und tragen `bedeutung`.
- **Hörfassung:** offen sagen, dass es heute wenig oder keine neue Meldung gab und was stattdessen kommt („Aus den Quellen
  kam heute keine neue Meldung. Deshalb drei Hintergrundstücke: …“). Bei Hintergrundstücken darf die Hörfassung nennen,
  was auf der geöffneten Seite steht.
- Höchstens 10 Suchen je Morgen für Hintergrund; die Ausgabe hat Vorrang. Steht die Websuche nicht bereit, ganz oben in
  der Ausgabe `"luecke": "<Grund>"` eintragen – nur dann lässt die Prüfung weniger als drei Beiträge durch.

**Felder** – ein Hintergrundstück hat keine `id`, dafür:

| Feld | Inhalt |
| --- | --- |
| `hintergrund` | `true` |
| `stufe`, `thema`, `icon`, `titel`, `kurz` | wie bei jeder Meldung; `kurz` ist hier immer Pflicht |
| `bedeutung` | nur Drogenhilfe, dort Pflicht |
| `url` | die geöffnete Seite (https://…) – möglichst die Seite des Herausgebers, keine Suchergebnisseite |
| `quelle` | Name des Herausgebers, ausgeschrieben, 3–60 Zeichen: „Nationales Zentrum Frühe Hilfen“, „Deutsches Ärzteblatt“ |
| `datum` | Erscheinungsdatum der Seite: `JJJJ-MM-TT`, notfalls `JJJJ-MM` oder `JJJJ` |
| `rubrik` | optional (`mainz`, `land`, `bund`, `fach`); Standard `fach` |

Die Seite schreibt über ein Hintergrundstück „Hintergrund“ statt „Aufmacher“, damit niemand es für eine Tagesmeldung hält.

## „Wusstest du schon?“ – abgeschafft

Den Kasten „Wusstest du schon?“ (früher „Zahl des Tages“) gibt es seit dem 20.11.2026 nicht mehr. Die Felder
`wusstest` und `zahl` **nicht mehr schreiben**; stehen sie noch in einer Datei, werden sie beim Abschließen entfernt.

## Hörfassung („Anhören“) – je Ressort

Teil jeder Ausgabe: **je Ressort** ein Sprechtext im Feld `hoerfassung` neben `meldungen`
(`ressorts.<id>.hoerfassung`). Beim Veröffentlichen spricht eine KI-Stimme von ElevenLabs jeden Text als MP3 ein (vier
Stimmen im Wechsel: Mira, Jonas, Anja, Jens – für alle vier Ressorts; Ersatz: Azure, auch wenn die Credits sonst für den Podcast
nicht mehr reichten); die Seite spielt sie über den Knopf „Anhören“ oben auf dem Bogen. Fehlt die MP3, liest die Sprachausgabe des Browsers den Text vor.
Werktags für jedes Ressort schreiben – seit dem 1.12.2026 hat jedes mindestens drei Beiträge (notfalls Hintergrundstücke).
Das frühere Feld `hoerfassung` auf oberster Ebene (ein Text für alle Ressorts) gilt nur noch für alte Ausgaben.

- **Schreibweise:** Es heißt **„Quartiermanagement“ – ohne s** (auch „Quartiermanagerin“, „Quartiermanager“), in allen Texten der
  Ausgabe und besonders in der Hörfassung, sonst spricht die Stimme das s mit. Nur die technische Kennung des Ressorts lautet
  weiter `quartiersmanagement`.
- **Länge:** höchstens 3 Minuten Sprechzeit, also etwa **250–400 Wörter**. `pruefen` verlangt 900–2800 Zeichen je Text.
- **Jeder Text steht für sich** – wer nur ein Ressort hört, versteht alles ohne die anderen:
  1. ein einziger kurzer Einstiegssatz mit Datum und Ressort („Guten Morgen, hier ist das Mainzer Boniblatt für die
     Jugendhilfeplanung am Freitag, 20. November.“) – danach sofort zur ersten Meldung,
  2. der Aufmacher,
  3. die wichtigen Meldungen,
  4. ein bis drei Punkte aus „Kurz notiert“,
  5. ein Schluss von höchstens zwei kurzen Sätzen („Alle Meldungen und Quellen finden Sie auf der Seite. Bis morgen.“).
  Montags kurz erwähnen, dass die Ausgabe auch das Wochenende umfasst; freitags ins Wochenende verabschieden
  („bis Montag“). Vor und nach Feiertagen ebenso, mit dem Tag der nächsten Ausgabe aus `arbeit/kandidaten.md`.
- **Stil: kompakt und zur Sache.** Lebendig formuliert, aber ohne Füllsätze – jeder Satz trägt eine Information.
  Spielerisch heißt hier: anschauliche Verben, gute Übergänge, mal eine pointierte Zuspitzung einer Zahl; keine Gags.
  Die Hörfassung läuft jeden Werktag – wiederkehrende Sprüche nerven schnell.
- **Keine Floskeln:** nicht „Kaffee bereit?“, „Dann legen wir los“, „Schön, dass Sie reinhören“, „Schnappen Sie
  sich …“, „Bleiben Sie dran“; keine rhetorischen Fragen an die Hörer, keine Wetter- oder Wochentagswitze. Einstieg
  und Schluss knapp halten und nicht jeden Tag wortgleich formulieren.
- **Ernste Themen** – Gewalt, Missbrauch, Todesfälle, Armut – sachlich und ohne lockeren Übergang.
- **Nur Fakten aus den ausgewählten Meldungen dieses Ressorts** (Titel, Kurztext). Nichts
  erfinden, nichts ergänzen, keine eigenen Wertungen, keine Gremien-Notizen, keine Kandidaten, die nicht in der
  Ausgabe stehen. Zahlen genau wie in der Meldung.
- **Drogenhilfe:** Die Hörfassung dieses Ressorts folgt den drei Leitfragen. Beim Aufmacher und bei den wichtigen
  Meldungen jeweils: was passiert ist, warum es relevant ist, und was es für die Arbeit bedeuten kann. Der dritte Teil
  kommt aus dem Feld `bedeutung` und wird als Einschätzung angekündigt („Für die Drogenhilfe vor Ort heißt das
  voraussichtlich …“, „Das könnte bedeuten …“). Das ist die einzige Stelle, an der eine Hörfassung einordnen darf.
- **Für das Ohr schreiben:** kurze Sätze (höchstens etwa 25 Wörter), keine Klammern, keine Aufzählungszeichen,
  kein Markdown, keine Emojis. Absätze durch eine Leerzeile trennen (`\n\n` im JSON), etwa einer je Abschnitt.
- **Keine Links**, keine Adressen, keine IDs, keine Quellenangaben in Klammern (`pruefen` lehnt Links ab).
- **Abkürzungen und Zeichen ausschreiben:** „Millionen Euro“ statt „Mio. €“, „Milliarden“ statt „Mrd.“,
  „Paragraf 8a“ statt „§ 8a“, „Prozent“ statt „%“, „zum Beispiel“ statt „z. B.“, „Rheinland-Pfalz“ statt „RLP“,
  „Nationales Zentrum Frühe Hilfen“ statt „NZFH“, „Deutsches Jugendinstitut“ statt „DJI“,
  „Sozialgesetzbuch Acht“ statt „SGB VIII“, „neue psychoaktive Stoffe“ statt „NPS“, „Betäubungsmittelgesetz“ statt
  „BtMG“, „Deutsche Hauptstelle für Suchtfragen“ statt „DHS“, „Europäische Drogenagentur“ statt „EUDA“. Gängige, buchstabiert gesprochene Kürzel wie EU, OECD oder SWR dürfen
  bleiben. Daten ohne Jahreszahl, wenn klar („am Samstag“, „im Januar“).

## Werbeflieger – der Spruch des Tages

Im Intro der Seite zieht an manchen Tagen ein kleines Flugzeug ein Banner über den Himmel. Ob es heute fliegt und was
auf dem Banner steht, entscheidest du beim Schreiben der Ausgabe: Feld `flieger` ganz oben in der Ausgabe (neben
`datum`). Kein Flug = Feld weglassen.

**Wie oft:** etwa in jeder dritten Ausgabe. `arbeit/kandidaten.md` nennt ganz oben die Lage für heute (Wochentag,
Jahreszeit, Wetter in Mainz, besondere Tage, letzte Flüge) und eine Empfehlung. Nie in zwei Ausgaben hintereinander –
das lehnt die Prüfung ab. Fällt dir nichts wirklich Gutes ein, bleibt der Flieger am Boden: lieber einen Tag später
als ein schwacher Spruch.

**Der Spruch:** eine Zeile, höchstens 34 Zeichen (besser bis 28), trocken und leicht selbstironisch – der Humor von
Leuten, die in Jugendamt, Sozialplanung und Quartiersarbeit arbeiten und über ihren eigenen Alltag schmunzeln.
Woran er anknüpfen kann, in dieser Reihenfolge der Vorliebe:

1. eine Meldung der heutigen Ausgabe (Gesetz, Förderprogramm, Statistik, Sitzung),
2. das Fach allgemein: Jugendhilfe, Jugendhilfeplanung, Frühe Hilfen, Quartiermanagement, Soziale Stadt bzw. Sozialer
   Zusammenhalt (Abkürzungen, Fristen, Fallzahlen, Bedarfsplanung, Verfügungsfonds, Gremien, Fördermittelabruf),
3. Wetter, Wochentag oder ein besonderer Tag (steht in der Lage).

**Regeln**

- Gelacht wird über Verwaltung, Fachsprache, Fristen, Geld, Sitzungen und das Wetter – **nie** über Kinder, Jugendliche,
  Familien, Betroffene, einzelne Personen, Parteien oder Träger.
- Nichts Zynisches zu Kinderschutzfällen, Gewalt, Armut oder Tod. Ist die Hauptmeldung des Tages schwer, fliegt er nicht.
- Keine Behauptungen, die jemand für eine Nachricht halten könnte (keine erfundenen Zahlen, Beschlüsse oder Termine).
- Keine Links, Hashtags oder Emojis; normale Groß- und Kleinschreibung. Abkürzungen des Fachs sind willkommen
  (HzE, JHA, SGB VIII, KJSG, ISEK, QM, ASD).
- Jeder Spruch nur einmal – die Prüfung vergleicht mit den früheren.

**Beispiele** (nur zur Orientierung, nicht übernehmen)

| Anlass | Spruch |
|---|---|
| Meldung: Gesetzentwurf | `KJSG-Reform incoming` |
| Meldung: Kosten der Hilfen zur Erziehung | `Wie viel kostet HzE? Ja.` |
| Meldung: Kita-Bedarfsplan | `Bedarfsplanung: Bedarf ja, Plan folgt` |
| Meldung: Fachkräftemangel | `Fachkräfte gesucht. Überall.` |
| Meldung: Förderprogramm läuft aus | `Fördermittel bis 31.12. abrufen!` |
| Fach: Sitzungswoche | `JHA tagt. Kaffee steht bereit.` |
| Fach: Statistik | `Sozialraumdaten: Es ist kompliziert` |
| Fach: Quartiersarbeit | `Verfügungsfonds: Ist noch was da?` |
| Fach: Programmname | `Soziale Stadt heißt jetzt anders` |
| Fach: Beteiligung | `Beteiligung! Bitte alle mitmachen` |
| Wetter: Regen | `Regen. Die Akten bleiben trocken.` |
| Wetter: Sonne | `Sonne satt – Sitzung trotzdem` |
| Wetter: Schnee | `Schnee! Hausbesuch mit Schlitten` |
| Montag | `Montag. Kaffee ist Fachstandard.` |
| Freitag | `Freitag ab eins … Sie wissen schon` |
| Brückentag | `Brückentag: Wer ist eigentlich da?` |
| Advent | `Noch drei Sitzungen bis Weihnachten` |
| Fastnacht | `Helau! Auch im Jugendhilfeausschuss` |

## „Was geht?“ – Termine der nächsten 7 Tage

Unten auf der Seite steht eine Reihe kleiner Karten mit dem, was vom Erscheinungstag an in den nächsten 7 Tagen los ist –
gedacht für Feierabend und Wochenende. Das Feld `termine` der Ausgabe ist eine Liste mit **2 bis 8 Einträgen** (Vorgabe des Herausgebers vom 1.12.2026: mindestens 2, höchstens 8), jeder mit
seinem Tag. Die Seite zeigt daraus immer nur, was noch nicht vorbei ist. **Das Feld ist Pflicht** (seit dem
2.12.2026; am 1.12. fehlte die Kachel, weil der Lauf nach vier Suchen aufgegeben hatte – der Herausgeber: „Was geht sehe
ich gerade gar nicht“). Die Prüfung lehnt weniger als zwei und mehr als acht Einträge ab. Je Bereich mindestens einmal suchen (Fußball,
Kino, Streaming, Spiele, Technik, Essen und Neueröffnungen); die Abrufadressen stehen oben in `arbeit/kandidaten.md`.
Lässt sich eine Seite nicht öffnen, mit den anderen Bereichen weitermachen. Reichen die belegten Termine nicht, füllen
Tipps auf zwei auf – sie brauchen kein Datum (laufende Tipps zählen mit, siehe „Empfehlungen“). Nur wenn die Websuche gar nicht bereitsteht, ganz oben in der Ausgabe
`"luecke": "<Grund>"` eintragen; dann darf das Feld fehlen.

**Für wen:** Die Auswahl folgt allein dem Geschmack des Herausgebers (Rückmeldung vom 30.11.2026: „gerade ist alles Theater
und komische Sachen, die ich eigentlich nicht mag“; schon am 27.11.2026: „nicht so viel Theater und Konzerte“). Es ist kein
Veranstaltungskalender für alle. Gedacht ist an einen Erwachsenen, der allein oder zu zweit unterwegs ist: gut essen gehen,
Technik, Videospiele, Filme und Serien, Fußball. Aus allem Belegten die acht besten auswählen – lieber wenige, die wirklich passen, als acht zum Auffüllen, aber immer **gemischt** (siehe „Mischung“ unten).

**Was hineingehört**

- **Fußball zuerst – nur diese vier Mannschaften, jede einzeln nachsehen** (am 1.12.2026 fehlte das Barcelona-Spiel vom
  Folgetag, weil nur der Spieltag am Wochenende geprüft worden war – der Herausgeber: „Warum kommt das Spiel von Real Madrid am
  Wochenende, aber Barcelona morgen nicht?“). Auch Spiele unter der Woche zählen: Nachholspiele, Pokal, Champions League.
  Spielpläne der Liga und Hinweise zur Uhrzeit stehen oben in `arbeit/kandidaten.md`.
- **Die vier Mannschaften:** FC Barcelona, Real Madrid, die spanische und die ägyptische
  Nationalmannschaft (Männer). Ihre Pflicht- und Länderspiele der 7 Tage eintragen; die Seite zeigt je Mannschaft nur das
  nächste Spiel, damit es nicht zu viel wird. Keine anderen Vereine, auch nicht Mainz 05, und keine weiteren
  Champions-League-Spiele. Der Mannschaftsname muss im `titel` genau so stehen: „FC Barcelona“, „Real Madrid“, „Spanien“,
  „Ägypten“. Anstoß immer in deutscher Zeit (Europe/Berlin); `ort` nennt den Wettbewerb.
- **Kinostarts** (`art: "kino"`): große Filme, die in den 7 Tagen in Deutschland anlaufen – vor allem Action, Thriller, Krimi
  und Dokumentarfilme oder wahre Geschichten. `tag` ist der Starttag, `ort` nennt die Art („Kinostart · Thriller“).
  Kino, Streaming und Filmtipp zusammen höchstens zwei je Ausgabe (siehe „Mischung“). Keine Kinderfilme, keine Romanzen, keine Musicals.
- **Streaming-Starts** (`art: "serie"`): große Serien-, Film- und Doku-Starts bei Netflix, Prime Video, Disney+, Apple TV+,
  WOW und Co. – dieselben Vorlieben wie im Kino. `tag` ist der Starttag, `ort` nennt Dienst und Art („Netflix · Doku-Serie“).
  Zählt mit Kino und Filmtipp zusammen: höchstens zwei je Ausgabe.
- **Spiele-Neuheiten** (`art: "spiel"`): Videospiel-Veröffentlichungen der 7 Tage für **PC, Xbox oder Nintendo Switch** –
  große Titel, über die breit berichtet wird, und gut besprochene Indie-Spiele. Bevorzugt Fußball und Sport,
  Action und Abenteuer. `tag` ist der Erscheinungstag, `titel` der Name des Spiels, `ort` die Plattformen
  („PC, Xbox, Switch“), `url` die Seite des Herstellers oder ein seriöser Bericht. Höchstens zwei je Ausgabe. Nichts, das nur
  für PlayStation erscheint, keine Erweiterungen, Betas oder Mobilspiele.
- **Technik** (`art: "technik"`): was in den 7 Tagen wirklich ansteht – ein neues KI-Modell oder KI-Werkzeug, eine große
  Software-Veröffentlichung, die Vorstellung oder der Verkaufsstart eines Geräts (Smartphone, Laptop, Kopfhörer, Konsole,
  Smart Home), eine große Herstellerveranstaltung. `ort` nennt Hersteller oder Art („Apple · Vorstellung“). Höchstens zwei
  je Ausgabe. Keine Treffen, Meetups, Messen oder Vorträge vor Ort, keine Gerüchte ohne Termin.
- **Neu eröffnet** (`art: "neu"`): neue Restaurants, Cafés und Läden, die in den 7 Tagen aufmachen (`tag` = Eröffnungstag)
  oder gerade aufgemacht haben (`tag` = heute). Schon offene laufen wie ein Tipp drei Ausgaben lang; höchstens eine neue je Ausgabe.
- **Essen** (`art: "essen"`): Ereignisse rund ums Essen – Streetfood-Markt, Food-Festival, besondere Aktionswoche.
- **Große Märkte und Feste** (`art: "markt"`, `"fest"`, `"fastnacht"`): nur die großen, die jeder kennt – Weihnachtsmarkt,
  Johannisnacht, Fastnacht, große Stadtfeste. **Keine** kleinen Stadtteil-, Advents-, Floh- oder Sammlermärkte. Ein Markt,
  der mehrere Wochen läuft, steht einmal je Ausgabe, nicht mit jedem Programmpunkt.
- **Wein** (`art: "wein"`): nur am Rande – höchstens ein großes Weinfest je Ausgabe. Keine Weinproben, keine Bars,
  keine Brauerei-Abende.

**Was nicht hineingehört** (die Prüfung in `redaktion.mjs` lehnt diese Arten ab): Theater, Kabarett, Comedy und jede andere
Bühne · Konzerte · alles für Kinder und Familien, Spielzeug und Brettspiele · anderer Sport als die vier Fußballmannschaften ·
Ausstellungen und Museen · Vereine und Mitmach-Angebote · Partys · Vorträge, Lesungen, Führungen · Flohmärkte.
Außerdem nichts Nischiges, keine Werbung, keine Dauerangebote ohne Anlass.

**Wo:** Mainz zuerst, dann Wiesbaden und Frankfurt. Für ein besonderes Restaurant oder ein besonderes Ziel darf es auch
weiter weg sein (eine Stunde und mehr) – dann steht die Stadt im `ort`.

**Mischung** (Pflicht seit 9.12.2026 – der Herausgeber am 8.12.: „Bei den Empfehlungen kommen aktuell fast nur Fußball und Netflix.
Ich will etwas Mischung. Fußball ist aber immer dabei, falls die Mannschaften anstehende Spiele haben.“):
- Fußball der vier Mannschaften hat Vorrang und ist immer dabei, wenn sie in den 7 Tagen spielen.
- Alles andere gehört zu einem von fünf Bereichen: **Film & Serie** (`kino`, `serie`, `filmtipp`) · **Spiele** (`spiel`,
  `spieltipp`) · **Technik & KI** (`technik`, `techtipp`) · **Essen & Café** (`neu`, `essen`, `restaurant`, `cafe`) ·
  **Märkte, Feste & Ausflüge** (`markt`, `fest`, `fastnacht`, `wein`, `entdecken`).
- Außer Fußball **mindestens drei verschiedene Bereiche**, jeder Bereich **höchstens zwei** Einträge – Film und Serie also
  zusammen höchstens zwei. Dazu bleibt: jede Art höchstens zweimal, Wein einmal.
- Laufende Tipps zählen mit. Fehlt danach noch ein Bereich, füllt ihn ein neuer Tipp aus genau diesem Bereich (siehe „Empfehlungen“).
- Nicht alles aus einer Fundstelle holen. Die Prüfung in `redaktion.mjs` lehnt eine Liste ohne diese Mischung ab.

**Empfehlungen – Tipps rotieren** (seit 29.12.2026, damit der Vorrat an guten Orten reicht):
- **Jeder Tipp bleibt drei Ausgaben stehen.** Das Werkzeug trägt laufende Tipps beim Veröffentlichen selbst ein: nicht suchen, nicht
  abschreiben. Wird der Platz knapp, gehen Termine vor.
- **Es laufen immer etwa zwei Tipps.** Ein neuer kommt erst, wenn einer ausgelaufen ist oder der Mischung ein Bereich fehlt.
- **Nie zwei Tipps aus demselben Bereich:** Solange ein Restaurant, Café oder eine Neueröffnung läuft, kommt kein weiteres Lokal dazu.
- Danach ist ein Tipp **acht Wochen gesperrt** und darf dann wiederkommen.
- Was läuft, ob heute ein neuer Tipp dran ist und aus welchem Bereich, steht unter „Laufende Tipps“ und „Tipp heute“ in
  `arbeit/kandidaten.md`. Die Prüfung lehnt überzählige Tipps ab.

Die sechs Bereiche:
- `restaurant` – ein Restaurant, das sich lohnt: gern neu und mit eigenem Konzept, gern orientalische und levantinische
  Küche (arabisch, türkisch, persisch, libanesisch), sonst bunt gemischt. Kein Lokal, dessen Reiz die Weinkarte oder die Bar ist.
- `cafe` – ein Café, ein Frühstücks- oder Brunch-Ort, eine Patisserie, ein Eis- oder Dessertladen, guter Kaffee.
- `entdecken` – ein besonderer Ort oder eine kleine Unternehmung für zwei: Aussichtspunkt, schöne Ecke, ein Ziel, für das
  sich die Fahrt lohnt.
- `spieltipp` – ein Videospiel für PC, Xbox oder Switch, das sich lohnt, auch wenn es nicht neu ist: ein Indie-Spiel,
  ein Fußball- oder Sportspiel, ein Action-Abenteuer. `ort` nennt Plattformen und Art („PC, Switch · Indie“).
- `filmtipp` – ein Film, eine Serie oder eine Doku zum Streamen: Action, Thriller, Krimi, Dokus, wahre Geschichten.
  `ort` nennt Dienst und Art („Netflix · Thriller-Serie“).
- `techtipp` – ein KI-Werkzeug, ein Programm oder ein Gerät, das sich lohnt. `ort` nennt die Art („KI-Werkzeug“, „Kopfhörer“).

Die Tipps müssen nicht neu sein, aber besonders – und sie sollen Spaß machen. Nur Orte und Angebote, die es nachweislich gibt und die
geöffnet haben bzw. erhältlich sind (eigene Seite oder ein seriöser Führer, siehe „Fundstellen“), keine Ketten, keine Werbung, keine
Verkaufslinks zu Großhändlern. `tag` ist der Erscheinungstag, `wann` bleibt leer; die Seite schreibt statt des Tages „Tipp“
(bei Neueröffnungen „Neu“).

**Fundstellen** – hier wird gut gesammelt (diese Seiten stehen auch in der Netzfreigabe der Routine, `daten/netzfreigabe.txt`;
die Websuche funktioniert immer):
- Fußball: kicker.de (Spielpläne, deutsche Anstoßzeiten), realmadrid.com, fcbarcelona.com, laliga.com, uefa.com.
- Kino und Streaming: kino.de, filmstarts.de, moviepilot.de (Kinostarts der Woche, Neu im Streaming), justwatch.com,
  werstreamt.es.
- Spiele: Wochenübersichten wie instant-gaming.com („Die Neuerscheinungen der Woche“), news.xbox.com, nintendo.com,
  store.steampowered.com, dazu gamestar.de, gamepro.de, pcgames.de, eurogamer.de; Wertungen: opencritic.com, metacritic.com.
- Technik: heise.de, golem.de, computerbase.de, theverge.com, dazu die Seiten der Hersteller.
- Essen, Cafés, Neueröffnungen: sensor-magazin.de, merkurist.de, journal-frankfurt.de, frankfurt-tipp.de, prinz.de,
  falstaff.com, guide.michelin.com, schlemmer-atlas.de.
- Große Märkte und Feste: Veranstaltungskalender der Städte (mainz.de, wiesbaden.de, frankfurt.de), mainzplus.com.
- Besondere Orte: rheinhessen.de, mainzplus.com, rlp-tourismus.com, freizeitinsider.de.

Nicht bei mvp.de, eventim.de oder dem Staatstheater suchen – dort steht fast nur Bühne.

Nur Einträge mit verlässlicher Quelle (Veranstalter, Stadt, Hersteller, Verband, seriöse Medien) – nichts erfinden und nichts
aus dem Gedächtnis schreiben. Lässt sich ein Termin nicht belegen, bleibt er weg.

| Feld | Inhalt |
| --- | --- |
| `art` | bestimmt das Bild. Termine: `fussball`, `kino` (Kinostart), `serie` (Streaming-Start), `spiel` (Videospiel-Neuheit), `technik`, `neu` (Neueröffnung), `essen`, `markt`, `fest`, `fastnacht`, `wein`. Tipps: `restaurant`, `cafe`, `entdecken`, `spieltipp`, `filmtipp`, `techtipp` |
| `tag` | Datum des Termins, `JJJJ-MM-TT`, vom Erscheinungstag bis 7 Tage danach |
| `wann` | kurz, höchstens 16 Zeichen: „21 Uhr“, „ab 16 Uhr“; ganztägig: leer |
| `titel` | 4–52 Zeichen: „Real Madrid – FC Barcelona“, „Weihnachtsmarkt am Dom“ |
| `ort` | 2–34 Zeichen: „La Liga“, „Netflix · Doku-Serie“, „PC, Xbox, Switch“, „Mainz, Domplätze“ |
| `url` | die Quelle (https://…) |

## Gremien-Notizen (Ratsinformationssystem)

`docs/daten/gremien.json` enthält die Sitzungen der Mainzer Gremien (letzte 14 Tage, nächste 60 Tage) mit
Tagesordnungspunkten (`tops`: `titel`, `ergebnis`, `art`). Daraus entsteht in `daten/gremien-notizen.json` je Sitzung
eine Notiz **je Ressort**. Die Seite zeigt im Kasten „Gremien“ unter „Das kommt“ alle Sitzungen der nächsten 7 Tage mit einem
Thema für das gewählte Ressort und unter „Das war“ alle der letzten Woche (Jugendhilfeausschuss, Sozialausschuss und
Stadtrat 14 Tage) – ohne Obergrenze, die drei Kern-Gremien zuerst.

```json
{ "notizen": {
  "5137": { "gremium": "Jugendhilfeausschuss", "datum": "2026-11-10", "url": "https://bi.mainz.de/si0057.php?__ksinr=5137",
    "ressorts": {
      "jugendhilfeplanung": "Teilhaushalt Jugend 2027, 2,4 Mio. € Mehrbedarf HzE/§ 35a und Campus-Modell beschlossen; Kita-Schutzkonzept zurückgestellt.",
      "fruehe-hilfen": "Familienzentren/Campus-Modell beschlossen; Rahmenschutzkonzept für städtische Kitas zurückgestellt." } },
  "4961": { "gremium": "Stadtrat", "datum": "2026-11-25", "url": "https://bi.mainz.de/si0057.php?__ksinr=4961", "vorschau": true,
    "ressorts": { "jugendhilfeplanung": "Haushalt 2027, 2,4 Mio. € Mehrbedarf HzE/§ 35a, Krippe Pusteblume, Sozialraumanalyse." } },
  "5189": { "gremium": "Werkausschuss der Stadtreinigung Mainz", "datum": "2026-11-13", "url": "https://bi.mainz.de/si0057.php?__ksinr=5189",
    "ressorts": {} }
} }
```
- Schlüssel ist die `id` der Sitzung; `gremium`, `datum` und `url` aus `gremien.json` übernehmen.
- `ressorts`: einen Schlüssel (`jugendhilfeplanung`, `fruehe-hilfen`, `quartiersmanagement`, `drogenhilfe`) **nur**, wenn die Sitzung
  einen echten Bezug zu diesem Ressort hat (Profile oben). Hat sie für kein Ressort etwas: `"ressorts": {}` – so ist
  erkennbar, dass sie gesichtet wurde.
- Text je Ressort **eine kurze Zeile** (Richtwert 60–120 Zeichen, höchstens 160): die relevanten Punkte als Stichworte
  und, falls vorhanden, das Ergebnis („beschlossen“, „zurückgestellt“, „zur Kenntnis genommen“). Nur aus Titeln und
  Ergebnissen, nichts erfinden. Formalien, Personalien und Punkte ohne Ressortbezug weglassen.
- `ergebnis` (nur bei vergangenen Sitzungen mit veröffentlichtem Ergebnis, nie bei `vorschau`): je Ressort eine Liste mit
  ein bis zwei festen Wörtern – `beschlossen`, `einstimmig`, `mehrheitlich`, `abgelehnt`, `vertagt`, `zurückgestellt`,
  `zur Kenntnis`. Beispiel: `"ergebnis": { "jugendhilfeplanung": ["beschlossen", "zurückgestellt"] }`. Die Seite zeigt
  daraus die Marken am Eintrag. Nur setzen, wenn das Ergebnis in `gremien.json` (`tops[].ergebnis`) eindeutig so steht;
  im Zweifel weglassen – dann liest die Seite es vorsichtig aus dem Text oder zeigt nichts.
- Maßstab: **Jugendhilfeplanung** – Jugendhilfeausschuss, Haushalt der Jugendhilfe, Kita-Bedarfsplanung und
  Kita-Plätze, Schule und Bildung, Sozialraumanalyse, Integration und anderes mit städtischer Tragweite.
  **Frühe Hilfen** – Kinderschutz, Schutzkonzepte, Frühe Hilfen, Familienbildung und Familienzentren.
  **Quartiermanagement** – die vier Stadtteile Lerchenberg, Neustadt, Mombach, Hartenberg-Münchfeld (auch ihre
  Ortsbeiräte), Soziale Stadt / Sozialer Zusammenhalt, Städtebauförderung, Sozialraumanalyse. Ortsbeiräte anderer
  Stadtteile nur bei ausdrücklichem Bezug.
  **Drogenhilfe** – Punkte zu Drogen, Sucht und Suchthilfe: Drogen- und Suchtberatung, Substitution, Drogenkonsumraum,
  Streetwork, Szenetreffpunkte und Sicherheit im öffentlichen Raum mit Drogenbezug, Wohnungslosenhilfe (auch ohne
  ausdrücklichen Suchtbezug), Spielhallen und Glücksspiel, Zuschüsse an Träger der Suchthilfe und Kürzungen bei
  freiwilligen sozialen Leistungen, Cannabis (Verbotszonen, Prävention). Allgemeine Sozial- oder Ordnungsthemen ohne
  diesen Bezug nicht.
- `vorschau: true` – die Notiz beruht nur auf der Tagesordnung (kommende Sitzung oder noch keine Ergebnisse
  veröffentlicht). Dann ohne Ergebnis formulieren („auf der Tagesordnung“, „Anfragen zu …“).

**Werktags**, nach der Ausgabe:
1. **Neue vergangene Sitzungen:** Jede vergangene Sitzung in `gremien.json` mit Tagesordnung (`tops`), die noch keine
   Notiz hat, bekommt eine. Sitzungen ohne `tops` überspringen.
2. **Ergebnisse nachtragen:** Notizen mit `vorschau: true`, deren Sitzung vorbei ist und für die jetzt Ergebnisse
   (`ergebnis`) vorliegen, neu schreiben und `vorschau` entfernen.
3. **Vorschau der nächsten Sitzung:** Die nächste kommende Sitzung von Jugendhilfeausschuss, Sozialausschuss oder
   Stadtrat (wer zuerst tagt) bekommt eine Notiz mit `vorschau: true`, **sobald ihre Tagesordnung steht** (`tops` nicht
   leer); ändert sich die Tagesordnung, die Vorschau anpassen. Ohne Punkte für ein Ressort schreibt die Seite
   „Keine Punkte mit Bezug zu …“.
4. Notizen ohne `vorschau` nicht mehr ändern. `veroeffentlichen` prüft die Datei (Format, Ressorts, höchstens
   160 Zeichen) und lädt sie hoch; die Seite zeigt vergangene Sitzungen der letzten 21 Tage und die kommenden.

## Format von `daten/ausgaben/JJJJ-MM-TT.json`

```json
{
  "datum": "2026-11-23",
  "flieger": "Wie viel kostet HzE? Ja.",
  "termine": [
    { "art": "fussball", "tag": "2026-11-25", "wann": "21 Uhr", "titel": "Real Madrid – FC Barcelona", "ort": "La Liga", "url": "https://…" },
    { "art": "markt", "tag": "2026-11-26", "wann": "ab 16 Uhr", "titel": "Feierabendmarkt", "ort": "Mainz, Altstadt", "url": "https://…" }
  ],
  "ressorts": {
    "jugendhilfeplanung": { "meldungen": [
      { "id": "4b8006a55f", "stufe": "aufmacher", "thema": "Haushalt 2027", "icon": "haushalt",
        "titel": "Bund kürzt den Familienetat deutlich",
        "kurz": "Der Etat des Bundesfamilienministeriums sinkt 2027 auf 15,93 Milliarden Euro – mit Folgen für Programme der Kinder- und Jugendhilfe." },
      { "id": "045f39dc49", "stufe": "wichtig", "thema": "Startchancen", "icon": "schule", "titel": "…", "kurz": "…" },
      { "id": "883477e153", "stufe": "kurz", "thema": "Frühe Hilfen", "icon": "fruehe-hilfen", "titel": "…" }
    ],
      "hoerfassung": "Guten Morgen und willkommen beim Mainzer Boniblatt für Montag, den 23. November 2026 – heute in der Jugendhilfeplanung, mit allem, was seit Freitag passiert ist. …\n\n…" },
    "fruehe-hilfen": { "meldungen": [
      { "id": "7a31c09e5d", "stufe": "aufmacher", "thema": "Elterngeld", "icon": "familie", "titel": "…", "kurz": "…" },
      { "id": "c88f76ada8", "stufe": "kurz", "thema": "Pflegeeltern", "icon": "familie", "titel": "…" },
      { "hintergrund": true, "stufe": "wichtig", "thema": "Willkommensbesuche", "icon": "fruehe-hilfen",
        "titel": "NZFH-Studien: Willkommensbesuche erleichtern Familien den Zugang zu Hilfen",
        "kurz": "In rund 60 Prozent der 564 befragten Kommunen gehören Willkommensbesuche zum Angebot der Frühen Hilfen; …",
        "url": "https://www.fruehehilfen.de/…", "quelle": "Nationales Zentrum Frühe Hilfen", "datum": "2026-04-21" }
    ],
      "hoerfassung": "…" },
    "quartiersmanagement": { "meldungen": [ "… mindestens drei Beiträge, wie oben …" ], "hoerfassung": "…" },
    "drogenhilfe": { "meldungen": [
      { "id": "9c1e02ab47", "stufe": "aufmacher", "thema": "Synthetische Opioide", "icon": "drogenhilfe",
        "titel": "…", "kurz": "…",
        "bedeutung": "Beratungsstellen und Kontaktläden dürften häufiger nach Naloxon und Schnelltests gefragt werden; eine Abstimmung mit dem Rettungsdienst wäre zu prüfen." },
      { "id": "51d0c7e2f8", "stufe": "kurz", "thema": "Suchtberatung", "icon": "haushalt", "titel": "…" }
    ],
      "hoerfassung": "…" }
  }
}
```

`flieger` ist freiwillig (etwa jede dritte Ausgabe, siehe „Werbeflieger“) – sonst die Zeile weglassen.

`bericht` (ganz oben neben `datum`, empfohlen): zwei bis vier Sätze an den Herausgeber, höchstens 700 Zeichen, ohne Links –
was heute auffiel: Notlösungen, Seiten, die sich nicht öffnen ließen, eine dünne Lage in einem Ressort, Zweifel an einer
Meldung. Keine Zahlen wiederholen: Die prüft `werkzeuge/tagesbericht.mjs` beim Veröffentlichen selbst (Abruf, Beiträge je
Ressort, Hörfassungen, „Was geht?“, Verbrauch) und schreibt sie nach `daten/tagesbericht.json`; die Verwaltung zeigt den
Bericht von heute und die zehn davor. Dein Text steht dort als „Anmerkung der Redaktion“ darunter.

**Sparsam arbeiten:** Die Läufe sollen unter etwa 51 % eines 5-Stunden-Kontingents im 20-€-Tarif bleiben (Vorgabe des
Herausgebers vom 27.12.2026, vorher 30 %; der Podcast läuft deshalb sonntags um 22 Uhr in einem eigenen Fenster). Deshalb: nicht mehr suchen und öffnen als nötig (Hintergrund höchstens 10,
„Was geht?“ höchstens 15 Suchen und Abrufe), keine Datei zweimal lesen, keine Schleifen aus Versuch und Irrtum. Der
Tagesbericht nennt den geschätzten Anteil jedes Laufs.
Die Felder `gesichtet`, `erstellt`, Links, Quellen und Daten ergänzt `redaktion.mjs abschliessen` selbst – nur bei
Hintergrundstücken (`"hintergrund": true`) schreibst du `url`, `quelle` und `datum` selbst, siehe „Hintergrund“.
