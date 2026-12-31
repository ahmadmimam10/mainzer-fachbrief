# Quellenwartung

Protokoll der Quellenreparaturen durch die Morgenroutine (REDAKTION.md, Abschnitt „Quellenpflege“).
Neueste Einträge oben, eine Zeile je Quelle und Eingriff:
`- JJJJ-MM-TT · <id> · was geändert wurde (alt → neu) · Ergebnis`

- 2026-12-28 · bagljae · aktiv → false · pausiert: seit über 100 Stunden ETIMEDOUT (auch über den Umweg), offline nicht reparierbar; im Januar erneut prüfen
- 2026-12-28 · aerztezeitung · aktiv → false · pausiert: seit über 90 Stunden Verbindungs-Timeout (auch über den Umweg), offline nicht reparierbar; im Januar erneut prüfen
- 2026-12-04 · ratsinfo · nicht geändert · Probe offline: Seite lädt, zeigt im Dezember nur Klimaschutzbeirat und Vergabeausschuss (kein gesuchtes Gremium); keine Strukturstörung, Leser unverändert

## 2026-12-31 · Umweg aus Frankfurt

- bagljae: Umweg (Cloudflare-Dienst) läuft jetzt fest in Frankfurt (`[placement]` in cloudflare/bestenliste/wrangler.toml) statt nahe bei GitHub · nach 26 Fehlläufen beim ersten vollen Abruf wieder da (38 Treffer, neuester Beitrag 09.12., nichts versäumt). Direkt von GitHub aus weiter nicht erreichbar; der Umweg braucht manchmal rund 20 s (Grenze 25 s).
- aerztezeitung: Server antwortet weiter nirgends, auch nicht aus Frankfurt; Versuch bleibt offen.

## 2026-12-28 · Nacharbeit zu den Notizen

- dv: `dvLesen` begrenzt Veranstaltungen und übrige Einträge getrennt (je 40, übrige nach Datum) · vorher 80 Treffer, nur Veranstaltungen, nachher 120 · einmalig mit `--alter=20` nachgeholt: 7 Einträge seit 09.12.
- jugendgerecht und alle anderen Quellen: Was älter als 3 Tage ist, beim ersten Auftauchen aber noch nie gesehen wurde, zählt bis 14 Tage als neu (`nachzuegler`); nur bei Quellen, die seit mindestens 14 Tagen beobachtet werden. Betraf auch dksb, bagw, dbdd, bmbfsfj, dstgb.
- Abruftakt: Bei Feeds mit Filter zählten aussortierte Meldungen bei jedem Abruf als unbekannt (Bundestag Gesundheit 15 von 15 auch im Abstand von 22 Minuten). Jetzt Vergleich mit dem vorigen Abruf (`zuletzt`); die 30 verfälschten Messreihen beginnen neu. bundestag-gesundheit: stündlich → normaler Takt.
- aerztezeitung: Server 195.128.8.58 aus drei Netzen nicht erreichbar, Ausfall beim Anbieter; Versuch bleibt offen. bagljae: aus Deutschland erreichbar (unter 2 s), von GitHub aus weiter ETIMEDOUT, Umweg teils über 20 s – vermutlich Sperre für Zugriffe aus dem Ausland; Versuch bleibt offen.
- Umweg (Cloudflare-Dienst): 25 fehlende Adressen der Ende November ergänzten Quellen nachgetragen (59 → 84).

## 2026-12-28 · Qualitätsprüfung

- Lage: 81 ok, 3 pausiert (startchancen; bagljae, aerztezeitung seit heute früh). Keine Versuche, keine Schnappschuss-Anfragen. Laufprotokoll: Netzfehler (bagljae, aerztezeitung, bildungsserver, bundesrat, dji/lss-rlp HTTP 415).
- aerztezeitung, bagljae: aktiv false → eingeschaltet, als Versuch (Ausfall erst 3–4 Tage; Probe weiterhin Zeitüberschreitung). Ist er am 04.01. noch gestört: zurück auf die Werte in versuch.vorher.
- startchancen: unverändert (neuester Beitrag 01.12.2025, kein Feed).
- Stichprobe: 6 aktuell (afet, dbjr, kosmo, bildungsserver, sozial-de, jadigital), 2 Lücken (dv: dvLesen schneidet nach 40 Veranstaltungen ab; jugendgerecht: vermutlich rückdatiert) → Notizen.
- Abruftakt: az „…/mainz/stadt-mainz/“ stündlich → 3-stündlich; bundestag-gesundheit → stündlich (110× ohne Überlappung). Übrige 11 Empfehlungen: Notiz.
- Ausgaben der letzten 5 Werktage vorhanden, Pflichtfelder der Meldungen ohne Befund. Betrieb: 0 fehlende Ausgaben, größte Lücke 4,1 h. Gremien: keine Fehler, Stadtrat 16.12. notiert. Webseite (auch live): keine Befunde.
- Termine: TERMINE 2027 johannisnacht 25.–28.06. (mainz.de, Faustregel hätte 18.–21.06. ergeben); Weinmarkt 2027 noch nicht veröffentlicht.

## 2026-12-21 · Qualitätsprüfung

- Lage: 81 ok, 1 auffällig (ratsinfo, ruhiger Dezember, Notiz besteht), 1 still (liga-kind), startchancen pausiert. Keine Versuche, keine Schnappschuss-Anfragen, keine Lauffehler.
- liga-kind: Feed live bestätigt (jüngster Eintrag 05.11.2026, Probe 10 Einträge) · takt_tage fehlte → 75.
- Stichprobe: 7 aktuell (ikj, jugendhilfeportal, dji, nzfh, dijuf, agj, akjstat), difu nicht prüfbar (503).
- Abruftakt: Empfehlungen unverändert, keine Übernahme (Notiz besteht). Ausgaben 15.–18. und 21.12. vorhanden. Betrieb: Lücke 4,0 h, Ersatz-Zeitgeber trägt (30 von 48), kein Befund. Gremien: keine fehler-Felder. Webseite: keine Befunde. Termine 2027 plausibel.

## 2026-12-14 · Qualitätsprüfung

- Lage: 83 ok, 0 auffällig/gestört, startchancen pausiert. Zu Beginn 2 still (ism 48 Tage, isa 46 Tage). Keine Versuche, keine Schnappschuss-Anfragen.
- ism, isa: Seiten live angesehen, letzte Meldungen 27.10. bzw. 29.10. (kein Fehler) · `takt_tage` fehlte → 75 · beide nicht mehr still.
- Stichprobe: 7 aktuell (bmbfsfj, bundestag, destatis [Filter gewollt], ubskm, bmwsb, staedtebaufoerderung, ism), spiegel nicht prüfbar.
- Abruftakt: keine Übernahme (Notiz bleibt). Ausgaben 8.–11. und 14.12. vorhanden. Betrieb: Lücke 4,1 h (unter 4,5), Ersatz-Zeitgeber trägt (31 von 41 Abrufen); Podcast 38 % über der Grenze (Notiz); Notiz zur Lücke am 1.12. entfernt (gegenstandslos). Gremien: keine fehler-Felder. Webseite: keine Befunde. Termine 2027: Johannisnacht/Weinmarkt noch nicht veröffentlicht, Faustregel gilt.

## 2026-12-07 · Qualitätsprüfung

- Lage: 82 ok, 1 gestört (ratsinfo: Seite lädt, im Dezember nur Klimaschutzbeirat, Vergabeausschuss, Mobilitätsbeirat; „Stadtrat (Sondersitzung Haushalt)“ fällt durch den Gremienfilter – Notiz), startchancen pausiert. Keine Versuche, keine Schnappschuss-Anfragen.
- Stichprobe: 7 aktuell (bm-rlp, masffj, mkbwk, lsjv, kita-rlp, staedtetag-rlp, netzwerk-familie-rlp; die beiden letzten Artikel älter als drei Tage), statistik-rlp nicht prüfbar.
- Abruftakt: 31 Empfehlungen, keine übernommen (Notiz). Ausgaben 1.–4.12. und 7.12. vorhanden (Mo–Fr lückenlos); Betrieb: Lücke 9,3 h am 1.12. (Notiz). Gremien: keine fehler-Felder. Webseite: keine Befunde. Keine Änderungen an quellen.json.

## 2026-11-30 · Qualitätsprüfung

- Lage: 55 ok, 1 auffällig (dji, HTTP 415 wechselhaft; Probe von hier liefert 30 Einträge – Netzaussetzer, nicht angefasst), 1 still (agj), startchancen pausiert. Keine Versuche, keine Schnappschüsse.
- agj: veröffentlicht laut Seite wirklich nichts Neueres (letzter Beitrag 09.10.2026) · `takt_tage` 70 gesetzt · nicht mehr still.
- merkurist: Muster `^/mainz/(?!rubriken/)[a-z0-9-]{16,}` → `^/mainz/(?!rubriken/)(?:[a-z0-9-]+/)?[a-z0-9-]{16,}-art-[0-9]+` · offline vorher 6 (alle alt), nachher 17 Artikel, 11 neu, Daten 27.–29.11.
- Stichprobe: merkurist Lücke (behoben), sensor aktuell, übrige nicht prüfbar (WebFetch verweigert / keine Liste).
- Abruftakt: az (2 Feeds) und destatis hochgestuft (stündlich) per abruf-takt --anwenden.
- Ausgaben, Gremien, Webseite, Termine: siehe Lauf; keine Eingriffe.

## 2026-11-23 · Qualitätsprüfung

- Lage: 48 ok, 1 auffällig (paritaet, Timeout 1. Lauf), 1 gestört (bundesrat, Timeout seit 4 Läufen), 6 still (wohnbau-mainz, igfh, kommune360, startchancen, bagljae, bag-ssg), afet pausiert. Keine offenen Versuche, keine Schnappschüsse, Laufprotokoll ohne Fehler.
- Quellen: WebFetch scheitert an allen Quellhosts (ENOTFOUND, nicht freigegeben) – keine Ursachenprüfung, keine Änderungen an quellen.json.
- Stichprobe: acht Quellen eingetragen, alle „nicht pruefbar“.
- Abruftakt: keine Empfehlungen. Ausgaben 16.–20. und 23.11. vorhanden; `redaktion.mjs bauen` ok. Webseite: keine Befunde. Gremien: keine fehler-Felder, Notizen nicht vertieft geprüft. Termine 2027: Plan plausibel.
- Offen: Notizen afet, qm-seiten-nicht-erreichbar.

## 2026-11-22 · Qualitätsprüfung

- Punkt 1: Pull ohne Konflikte.
- Punkt 2: Laufprotokoll – alle Läufe „ok“; nur nächtliche Pause (~6 h) zwischen 21:30 und 03:35 Uhr; auffällig nur Netzaussetzer (bundesrat, sozial.de 503, ratsinfo, bildungsserver Timeout) – nicht angefasst.
- Punkt 3: Quellenzustand – 0 gestört; bildungsserver 1× Verbindungs-Timeout (Netzaussetzer), kein Schnappschuss/Diagnose nötig.
- Punkt 4: Stille Ausfälle – nicht belastbar prüfbar (Pool enthält nur 2 Tage, Treffer-Verläufe konstant); kein Hinweis auf Fehler.
- Punkt 5: Ausgaben 18.–20.11. vorhanden (Mo–Fr lückenlos seit Start 20.11.; frühere Tage nachträglich); alle Meldungen mit url/quelle/titel, keine Dubletten, keine auffälligen Titel; `redaktion.mjs bauen` fehlerfrei.
- Punkt 6: Gremien – keine `fehler`-Felder; alle Sitzungen 17.–19.11. mit Tagesordnung haben Notizen; Notiz 5146 (Schulträgerausschuss) mit Ergebnis nachgetragen, `vorschau` entfernt. Übrige Vorschau-Notizen ohne veröffentlichte Ergebnisse unverändert.
- Punkt 7: Webseite unverändert.
- Punkt 8: Termine 2027 – Ferien vorhanden; Johannisnacht und Weinmarkt 2027 noch nicht eingetragen (Faustregel aktiv). mainz.de/mainzplus.com aus der Routine nicht erreichbar (Proxy 403), daher nichts eingetragen; im nächsten Lauf erneut prüfen. Plan 2027 plausibel (Ostern Mi–Mo, Weihnachten ab 22.12.).

