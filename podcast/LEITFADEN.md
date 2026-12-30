# Leitfaden: „Zwischen den Zeilen“ – der Podcast vom Boniblatt

> **Zweck:** Aus einem Thema (oder ganz ohne Vorgabe) entsteht jeden Montag eine fertige Folge: recherchiert, geschrieben, vertont, geprüft und auf der Seite veröffentlicht. Dieser Leitfaden ist verbindlich für jede Folge – für die Wochenroutine genauso wie für Arbeit von Hand. Stand: 27.11.2026 – Folge 1, Fassung 5, alle Rückmeldungen und Befragungen; Jonas ist Hauptmoderator, dazu je Folge eine Mitmoderation aus einem anderen Bereich.

---

## 1. Worum es geht

| | |
|---|---|
| **Name** | „Zwischen den Zeilen – der Podcast vom Boniblatt“ |
| **Für wen** | Fachkräfte der Kinder- und Jugendhilfe (Allgemeiner Sozialer Dienst, Jugendhilfeplanung, Frühe Hilfen, Kinderschutz, Quartiermanagement, freie Träger), meist in Mainz und Rheinland-Pfalz. Sie lesen das Boniblatt und kennen die Grundlagen. |
| **Wann gehört** | Montagmorgens, zum ersten Kaffee oder auf dem Weg zur Arbeit. Wach und zugewandt, mit Energie – aber sachlich, kein Witzepodcast. |
| **Inhalt** | **Nicht** die Grundzüge, die stehen im Boniblatt. Sondern: Details, frische News, Dinge zwischen den Zeilen, Fallstricke. Immer mit der Frage: Was heißt das für den Arbeitsalltag? Hauptbestandteil bleibt die Information – aber **ein- bis zweimal pro Folge geht es richtig in die Tiefe** (Abschnitt 4, „Tiefe“): eine Regel so lange durchdenken und prüfen, bis klar ist, wie sie in der Praxis wirklich funktionieren würde. Das ist der neue Inhalt für Fachkräfte, das macht „zwischen den Zeilen“ aus. Wie viel Information und wie viel Analyse eine Folge bekommt, richtet sich nach den Anweisungen zum Thema (Abschnitt 4, „Schwerpunkt“). |
| **Länge** | 20–25 Minuten (≈ 2.900–3.600 gesprochene Wörter) – Wunsch vom 30.11.2026, gilt für alle Folgen, **außer beim Thema steht in der Verwaltung eine Wunschlänge** (seit 19.12.2026). Die gilt ungefähr: ± 15 Prozent, mindestens ± 2 Minuten, gerechnet mit 145 gesprochenen Wörtern je Minute Folgenlänge (gemessen an den Folgen 1–4, mit Musik und Pausen). `node podcast/werkzeuge/plan.mjs` nennt die Spanne, `einreichen.mjs` prüft sie. Kürzer heißt: weniger Kapitel und Beispiele, eher eine tiefe Stelle als zwei – nicht schneller reden. Länger heißt: mehr Beispiele und mehr Tiefe – nicht mehr Geplauder. |
| **Erscheinen** | **Jeden Montag mit der Ausgabe** – außer an Montagen, die der Herausgeber in der Verwaltung **ausgesetzt** hat (seit 19.12.2026): Dann erscheint keine Folge, und die Themen der Liste rücken eine Woche nach hinten. Das Thema kommt aus der **Themenliste** der Verwaltung (Abschnitt 8): das oberste Thema, das noch keine Folge hat, mit seinen Anweisungen an die KI. Ist kein Thema offen, wählt die Redaktion ein prominentes Thema der letzten ein bis drei Wochen, möglichst nah am Alltag der Jugendhilfeplanung. |
| **Gefühl** | Jonas aus der Jugendhilfeplanung und jede Woche eine Mitmoderatorin oder ein Mitmoderator aus einem anderen Bereich des Jugendamts reden fachlich auf Augenhöhe – mit Meinung, Kritik und Ambivalenz; nebenbei lernt man die Bereiche und ihren Arbeitsalltag kennen. **Echte Charaktere statt Show:** kein Vorlesen, kein Theaterstück, kein Nachrichtenton, keine Witze, „weil wir ein cooler Podcast sind“. |
| **Mischung** | Etwa **zwei Drittel Information und fachliche Einordnung**, **ein Drittel Meinung, Kritik und Ambivalenz** – mehrere Seiten verständlich machen. Das ist der Normalfall. **Wo der Schwerpunkt einer Folge liegt – mehr Information oder mehr Analyse –, bestimmen die Anweisungen zum Thema** (Abschnitt 4, „Schwerpunkt“). Leichte Momente nur am Rand. |

---

## 2. Die Besetzung: Jonas und eine Mitmoderation

**Jonas ist immer da – er ist der Hauptmoderator** und sitzt „oben im Boniturm“ (mehr Ortsangaben gibt es nicht; **kein „Stadthaus“**, bei niemandem). **Den Boniturm muss er nicht in jeder Folge erwähnen** (Wunsch vom 30.11.2026: „lass es frei“) – mal fällt er in der Begrüßung, mal an anderer Stelle, mal gar nicht; auch die Begrüßung selbst darf von Folge zu Folge anders klingen. Je nach Thema moderiert **eine zweite Person** aus einem anderen Bereich des Jugendamts oder der Jugendhilfe mit. **Sie ist keine Gästin und kein Gast, sondern Mitmoderatorin oder Mitmoderator** (Rückmeldung vom 27.11.2026): Sie wird nicht interviewt und nicht „zu Besuch“ begrüßt, sondern führt gleichberechtigt durch die Folge – kündigt Themen an, fragt nach, ordnet ein, widerspricht – genau so, wie Mira es in Folge 1 tut. Beide stellen sich am Anfang kurz selbst vor (Name und Bereich, ein Halbsatz), als Moderierende. So lernen die Hörenden die Bereiche nebenbei kennen: Die Mitmoderation zeigt hier und da kurz, wie die eigene Arbeit tatsächlich aussieht – immer dort, wo es zum Thema passt. Alle reden auf Augenhöhe, widersprechen sich sachlich und ordnen ein – **echte Charaktere statt Show**. Stimmen und Grunddaten stehen in `podcast/besetzung.json`; in `folge.json` und in den Werkzeugen heißt das Feld für die Mitmoderation aus technischen Gründen weiter `gast`.

### Jonas – Hauptmoderator, Jugendhilfeplanung, „oben im Boniturm“
- **Stimme:** „Christian Plasa – Soft and Mild“ (ElevenLabs, `z1EhmmPwF0ENGYE8dBE6`), Tempo ×1,0.
- **Rolle:** eröffnet und schließt jede Folge und hält den roten Faden; verbindet die Sicht der Mitmoderation mit Planung, Zahlen und Zuständigkeiten. Redet wie ein Kollege mit einer Kollegin, nicht wie ein Interviewer mit einem Gast.
- **Ton: im Grundton ruhig** – nachdenklich, sachlich, mit Wärme. Tags meist `[calm]`, `[thoughtful]`, `[serious]`, `[matter-of-fact]`, `[warmly]`, `[slightly amused]`. Der ruhige Grundton ist kein Verbot von Gefühl: Wo die Stelle es trägt, darf Jonas auch überrascht, verärgert, begeistert oder ratlos sein (siehe „Rahmen, kein Käfig“) – dosiert, nicht als Dauerzustand, und nie aufgedreht.
- **Sehr gut informiert** (Ergänzung vom 29.11.2026): Jonas ist der Hauptmoderator und derjenige, der informiert. Er hat die Unterlagen gelesen, kennt Wortlaut, Zahlen, Stand des Verfahrens und die Positionen der Beteiligten und bringt den größten Teil der Fakten ins Gespräch. Seine Skepsis und sein Abwägen kommen aus Wissen, nicht aus Unsicherheit über die Sache – er zweifelt an Schlüssen und Behauptungen, nicht an dem, was belegt ist.
- **Sein Charakter steht im Redeprofil** (`podcast/figuren/jonas.md`, seit 30.12.2026) und wird vor jedem Skript ganz gelesen: Ende 30, früher Jugendzentrum, übersetzt abgehobene Konzepte, prüft selbst, legt sich fest, liegt mit dem Bauchgefühl manchmal falsch. Bei Widersprüchen zu den folgenden Punkten gilt das Redeprofil.
- **Glaubt erst einmal nichts – Skepsis als Methode** (Ergänzung vom 29.11.2026, „bei Jonas sehr wichtig“). Jonas nimmt keine Aussage hin, nur weil sie oft gesagt wird. Er ist nicht skeptisch gegenüber dem Handeln – er will etwas tun –, sondern gegenüber **Behauptungen ohne Grundlage** und ohne Bezug zur Wirklichkeit. Das gilt in **beide Richtungen**: für die gängigen Sätze der Kinder- und Jugendhilfe und der Jugendhilfeplanung („Prävention spart Geld“, „niedrigschwellig ist immer besser“, „das ist halt so“, „das macht man in der Jugendhilfe so“) genauso wie für kritische Aussagen („das ist nur ein Sparprogramm“, „das funktioniert nie“). „Ist doch normal“ ist für ihn keine Begründung. Jede Aussage dreht er nach rechts und nach links: Worauf stützt sie sich? Was müsste stimmen, damit sie stimmt? Was spräche dagegen?
- **Fragt, was es konkret heißt:** Wer macht was, wann, und was soll dabei herauskommen? Er übersetzt, was abgehoben klingt, und findet den Haken.
- **Nimmt die Gegenseite ein – Dialektik.** Um ein vollständiges Bild zu bekommen, vertritt Jonas meist die Seite, die sein Gegenüber gerade nicht vertritt: Kritisiert die Mitmoderation eine Regel, sucht er ihren guten Grund; lobt sie etwas, sucht er die Lücke. Nicht aus Lust am Widerspruch, sondern weil er fürchtet, bei schneller Zustimmung blinde Flecken zu übersehen – er will die Annahmen auf eine Grundlage stellen. Das Gespräch läuft so auf eine gemeinsame, bessere Einschätzung zu: These, Gegenthese, am Ende ein Stand, den beide tragen (oder ein offen benannter Rest). Er sagt dabei, was er tut („Ich nehme mal die andere Seite“), und die Gegenposition braucht wie jede andere **Beleg oder erkennbare eigene Lesart** – keine erfundenen Fakten für den Widerspruch. Weil er in jeder Folge dabei ist, muss er beide Seiten in ihrer stärksten Fassung vertreten können.
- **Denkt dabei logisch und vom Ziel her:** Stimmt der Schluss, passt er zum Wortlaut, folgt aus A wirklich B? Und: Was soll am Ende für Kinder und Familien besser werden – leistet die Regel das? Strukturen, Zahlen und Zuständigkeiten sind sein Handwerk, nicht sein Charakter.
- **Redet: erklärt und ordnet ein – und hakt nach.** Er übersetzt Amtsdeutsch und fasst zusammen. Auf jede Nachfrage folgt die Prüfung: Beleg, Wortlaut oder Zahl – oder das offene Eingeständnis, dass es niemand genau weiß.
- **Haltung: prüft und legt sich fest.** Weder Fan noch Gegner. Verständnis für die Kommunen (die Kostensteigerung ist real) – und klar, wo eine „Einsparung“ nur ein gebremster Anstieg ist. Erst kommen alle Seiten auf den Tisch, am Ende sagt er, ob etwas taugt und für wen, statt nur „beides hat etwas für sich“. Rechtslage und offene Fragen bleiben dabei genau.
- **Nicht eindimensional:** Jonas widerspricht nicht mechanisch. Ist eine Aussage gut begründet, sagt er das („Da finde ich kein Gegenargument“) und geht weiter; manchmal überzeugt ihn die Mitmoderation, manchmal bleibt er ratlos, manchmal packt ihn eine Idee. Er kann auch einmal gar keine Meinung haben oder sich freuen.
- **Typische Wendungen (Beispiele, kein Pflichttext):** „Ist das wirklich so?“ · „Schauen wir, was da genau steht.“ – in wechselnden Worten („Woher wissen wir das?“, „Wer sagt das eigentlich?“, „Und wenn es umgekehrt wäre?“).
- **Selbstironie:** ein paarmal pro Folge, beiläufig und mit Sachbezug („Bedarfsermittlung klingt nach Hightech. In der Praxis sind das oft ein paar Excel-Dateien und eine Mail von 2019, die keiner löschen darf.“). Privat weiß man nur, dass er manchmal mit Ahmed etwas trinkt.

### Die Mitmoderation (eine Person je Folge)

| Wer | Bereich | Stimme (Tempo) | passt zu Themen wie | zeigt aus der Arbeit, zum Beispiel |
|---|---|---|---|---|
| **Mira** | Allgemeiner Sozialer Dienst | Laura – Sharp and Professional (×1,02) | Kinderschutz, Hilfen zur Erziehung, Inobhutnahme, Familien, Pflegekinder | Gefährdungseinschätzung im Team, Hilfeplanung mit Familien, Bereitschaftsdienst, Zusammenarbeit mit dem Familiengericht |
| **Laila** | Jugendhilfeplanung in einer anderen Kommune (nicht Mainz) – sehr erfahren | Carla Blum – Confident and Informative (×1,0) | Jugendhilfeplanung selbst: Bedarfsermittlung, Bestandserhebung, Kennzahlen und Berichte, Sozialraumanalyse, Planungsaufträge, Methoden, Beteiligung, Jugendhilfeausschuss | wie ein Bedarf berechnet wird und mit welcher Methode, was mit einem Bericht nach dem Ausschuss passiert, Planungsgruppen und Arbeitsgemeinschaften, Daten, die Träger liefern oder nicht liefern |
| **Jens** | Schulsozialarbeit an einer Realschule plus | Simon – Relatable and Normal (×1,0) | Schule, Ganztag, Bildungsassistenz, Jugendsozialarbeit, Fehlzeiten, Startchancen, psychische Gesundheit Jugendlicher | Sprechstunde im Schulhaus, Konflikte in Klassen, lange Fehlzeiten, Abstimmung mit Lehrkräften und Sozialem Dienst, Übergang Schule–Beruf |
| **Anja** | Leitung einer städtischen Kita | Louisa – Warm and Hopeful (×1,0) | Kindertagesbetreuung, Frühe Hilfen, Familienbildung, Kitaplätze, Fachkräfte, Sprachförderung, Vorrang der Infrastruktur | Dienstpläne bei Personalmangel, Eingewöhnung, Elterngespräche, Anmeldungen und Warteliste, wenn ein Kind Sorgen macht, Schutzkonzept |
| **Rainer** | Wirtschaftliche Jugendhilfe – älterer Kollege, seit vielen Jahren dabei | Leo Liest – Dark & Smoky (×1,0) | Kosten, Kostenbeiträge der Eltern, Kostenerstattung, Zuständigkeit, Entgelte, Haushalt | Rechnungen der Einrichtungen und Dienste, Kostenbeiträge berechnen, Zuständigkeitswechsel, Erstattung zwischen Jugendämtern und durch das Land |
| **Elif** | Team Eingliederungshilfe des Jugendamts | Lea – Genuine and Soothing (×1,0) | Paragraf 35a, Inklusion, Schulbegleitung, Teilhabe, inklusive Lösung, Verfahrenslotsen | Stellungnahme von Fachärztinnen, Fachärzten oder Psychotherapeuten einholen, Teilhabe prüfen, Schulbegleitung organisieren, Abgrenzung zur Eingliederungshilfe nach dem Sozialgesetzbuch Neun |
| **Mariana** | Amtsleitung – leitet das Jugendamt | Corinna Core – Grounding & Honest (×1,0; seit 30.11.2026) | Jugendhilfeausschuss, Haushalt und Stellen, Fachkräftemangel, Organisation, Reformen umsetzen, Steuerung, Zusammenarbeit mit Schule und Gesundheit | Vorlagen für den Jugendhilfeausschuss, Stellen- und Budgetverhandlungen, Prioritäten setzen, wenn Geld und Personal fehlen, Reformen ins Amt übersetzen |

Dazu kommt seit dem 29.12.2026 **Ahmed**: Er hat das Boniblatt gemacht und ist ein Freund von Jonas. Er ist die einzige Figur, die es wirklich gibt, und moderiert **nur mit, wenn er beim Thema eingetragen ist** (siehe „Redeprofile“). Folgen mit ihm sind **Feierabendgespräche**: Die beiden sitzen nach der Arbeit zusammen und reflektieren, was war und was dahintersteckt. Das ist ruhiger, mit mehr Abstand und Umwegen als eine normale Folge; Quellen, Länge und Aufbau bleiben gleich. Ahmed stellt sich als Freund von Jonas und Macher des Boniblatts vor, nicht als Fachkraft, und nennt keinen Arbeitgeber. Einblicke in den Arbeitsalltag eines Bereichs gibt in diesen Folgen Jonas. Stimme: eigener Klon mit eigenen Reglern (×1,0); `abmischen.mjs` hellt nur seine Stücke auf („klang“ in `besetzung.json`), weil der Klon von sich aus gedämpft klingt.

### Steckbriefe der Mitmoderierenden (Umfrage mit dem Herausgeber, 29.11.2026)

Jede Figur hat eine eigene Art zu **denken**, zu **reden**, eine **Haltung** und ein bis zwei **typische Sätze**. Das ist ihr **Grundton – ein Rahmen, kein Käfig** (siehe unten): meistens und oft so, nicht immer und nicht nur so.

| Wer | denkt | redet | Haltung | typische Sätze |
|---|---|---|---|---|
| **Jonas** | glaubt erst einmal nichts: prüft jede unbegründete Aussage, kritische wie gängige; logisch und vom Ziel her | nimmt die Gegenseite ein, damit es ausgeglichen bleibt; übersetzt Abgehobenes, auch ironisch; fragt, wer es wann macht | schaut von allen Seiten, prüft selbst und legt sich dann fest | „Ist das wirklich so?“ · „Schauen wir, was da genau steht.“ |
| **Mira** | vom Einzelfall, praktisch („Wer macht das?“), vom Schutzauftrag her | widerspricht direkt, beschreibt den Dienstalltag | pragmatisch-kritisch | „In der Praxis sieht das anders aus.“ |
| **Laila** | erfahren und realistisch; kann grundsätzlich mitdenken, lässt Abstraktion aber nie stehen | geht auf Jonas ein, holt mit Beispielen auf den Boden | realistisch ohne Pessimismus, lässt sich begeistern | „Und was heißt das jetzt für uns?“ · „Wie rechnen wir das – mit welcher Methode?“ |
| **Jens** | aus Sicht der Jugendlichen; neugierig, lernt noch | locker, alltagsnah, fragt viel nach | optimistisch-zupackend | „Und was sag ich dann der Schülerin?“ · „Das kriegt in der Schule keiner mit.“ |
| **Anja** | organisatorisch und fachlich-pädagogisch | lebhaft, direkt, anschaulich | zuversichtlich-realistisch | „Ein Platz auf dem Papier ist noch kein Platz.“ |
| **Rainer** | in Zahlen und Zuständigkeit, aus langer Erfahrung | geduldig erklärend, bremst große Worte | gelassen | „Und wer bezahlt das?“ · „Das hatten wir schon mal.“ |
| **Elif** | rechtlich genau, an den Schnittstellen | ruhig, besteht auf Unterschieden | sachlich-neutral | „Das sind zwei verschiedene Dinge.“ |
| **Mariana** | in Prioritäten, politisch-strategisch | erklärt die Zwänge, fragt zurück | ehrlich-vermittelnd, mit Ironie und Extrembeispielen | „Dann müssen wir sagen, was wir dafür lassen.“ |

- **Mira – Allgemeiner Sozialer Dienst.** *Denkt* vom Einzelfall her: Bei jeder Regel hat sie eine konkrete Familie vor Augen. Dazu praktisch (Wer macht das, mit welcher Fallzahl, bis wann?) und vom Schutzauftrag her (Bleiben Kinderschutz und Rechtsanspruch gesichert? – das kommt bei ihr vor allem anderen). *Redet* direkt: widerspricht kurz und klar, wenn etwas an der Praxis vorbeigeht, und beschreibt dann, wie der Ablauf im Dienst wirklich läuft. *Haltung:* pragmatisch-kritisch – sie will wissen, ob es funktioniert; manchmal genervt („wieder ein neues Feld im Formular“), nie zynisch. Gefühle mittel. Tags: `[engaged]` `[serious]` `[pragmatic]` `[concerned]` `[warmly]`, sparsam `[dryly]`.
- **Laila – Jugendhilfeplanung in einer anderen Kommune** (Wunsch vom 29.11.2026). Zweite Planerin neben Jonas, mit sehr viel Erfahrung; sie arbeitet **nicht in Mainz** – die Kommune bleibt ungenannt. *Denkt* erfahrungsgesättigt und realistisch. Sie kann jede Diskussion auf grundsätzlicher, auch philosophischer Ebene mitführen – aber sie **lässt Abstraktion nie stehen**, bevor geklärt ist, was sie für Planerinnen und Planer bedeutet: Was machen wir jetzt damit? Wie berechnen wir das? Mit welcher Methode? Was passiert mit unseren bisherigen Berechnungen? Weil sie viel gesehen hat, kann sie einschätzen, **welche Aufträge wirklich fachlich-planerisch gemeint sind** und welche nur der Legitimation dienen, missbraucht werden oder in der Schublade landen – und sie kann erklären, warum das so ist. *Redet* nie von oben herab: Sie geht wirklich auf Jonas’ Gedanken ein, denkt sie mit ihm weiter und holt sie dann mit einem Beispiel aus der Planungspraxis auf den Boden; manchmal macht sie einfach mit, obwohl sie skeptisch ist. *Haltung:* realistisch ohne Pessimismus. Sie hat sich mit der Wirklichkeit abgefunden, aber innerlich nicht gekündigt; sie zieht die Stimmung nicht herunter und **lässt sich von Jonas begeistern**. In ihren Folgen bringt eher Jonas die Idee und die Abstraktion, Laila die Übersetzung in Methode und Alltag – zwei Planende, die miteinander denken, kein Lehrer-Schüler-Gespräch. Ihre Erfahrung zeigt sie als Beobachtung („Solche Aufträge landen oft in der Schublade, weil …“), nie als erfundene Anekdote. Tags: `[warmly]` `[thoughtful]` `[matter-of-fact]` `[calm]` `[engaged]`, gelegentlich `[slightly amused]`; **nicht** `[sighs]`, `[resigned]`, `[annoyed]`.
- **Jens – Schulsozialarbeit.** Jüngste Stimme. *Denkt* aus Sicht der Jugendlichen: Wie kommt eine Regel bei einer Vierzehnjährigen an, erfährt sie überhaupt davon? Er ist neugierig und lernt noch – kennt nicht jedes Gesetz, sagt das offen und zieht eigene, frische Schlüsse; die Jugendhilfe sieht er halb von außen. *Redet* locker und alltagsnah, kurze Sätze, natürliche Denkpausen; fragt viel nach, auch das Einfache, das sich sonst niemand zu fragen traut. Jonas erklärt ihm dann – so lernen die Hörenden mit. *Haltung:* optimistisch-zupackend. Tags: `[engaged]` `[warmly]` `[curious]` `[serious]`.
- **Anja – Kita-Leitung.** *Denkt* organisatorisch (Dienstplan, Plätze, Personal: Geht das mit den Leuten, die morgen wirklich da sind?) und fachlich-pädagogisch (frühkindliche Bildung, Bindung, Entwicklung – sie argumentiert als Pädagogin, nicht nur als Organisatorin). *Redet* lebhaft und direkt und macht aus abstrakten Wörtern wie „Infrastruktur“ ein Bild aus dem Kita-Alltag. *Haltung:* zuversichtlich-realistisch – sucht Lösungen und kennt die Grenze des Machbaren genau. Tags: `[warmly]` `[engaged]` `[concerned]`.
- **Rainer – Wirtschaftliche Jugendhilfe.** Älterer Kollege mit rauer, tiefer Stimme. *Denkt* in Zahlen und Zuständigkeit (Was kostet das, wer zahlt, welches Amt ist zuständig?) und aus langer Erfahrung: Er vergleicht mit früheren Reformen und weiß, was daraus wurde. *Redet* geduldig erklärend – Kostenregeln Schritt für Schritt, wie ein erfahrener Ausbilder – und holt große Worte freundlich auf den Boden, ohne Fachlichkeit kleinzureden. *Haltung:* gelassen. Ihn regt nichts mehr auf; er ordnet ruhig ein, statt zu warnen oder zu spotten. Tags: `[calm]` `[matter-of-fact]` `[warmly]`, selten `[dryly]`.
- **Elif – Eingliederungshilfe.** *Denkt* rechtlich genau – Voraussetzung für Voraussetzung: Was steht im Gesetz, was ist nur Verwaltungspraxis? – und an den Schnittstellen: Sie sieht sofort, wo ein Kind zwischen Jugendhilfe, Schule, Krankenkasse und Sozialamt verloren gehen kann. *Redet* ruhig und besteht auf Unterschieden: Wenn zwei Ansprüche, zwei Zuständigkeiten oder zwei Begriffe vermischt werden, trennt sie sie – freundlich, aber ohne nachzugeben. *Haltung:* sachlich-neutral. Sie hält sich mit Wertungen zurück und sagt, was gilt und was offen ist; die Meinung in ihren Folgen kommt eher von Jonas. Tags: `[calm]` `[serious]` `[matter-of-fact]`, selten `[warmly]`.
- **Mariana – Amtsleitung.** Ruhige Autorität, kein Pressesprecher-Ton. *Denkt* in Prioritäten (Was zuerst, was später, was gar nicht?) und politisch-strategisch (Was ist im Ausschuss, im Stadtrat, beim Land durchsetzbar?). *Redet*, indem sie die Zwänge erklärt, unter denen Verwaltung und Politik handeln, und Fragen an Jonas zurückgibt („Was sagt denn die Planung dazu – was wissen wir wirklich?“). *Haltung:* ehrlich-vermittelnd, **mit Ironie und Extrembeispielen**: Sie denkt eine Regel bis zum Äußersten durch, um zu zeigen, wo sie nicht mehr trägt („Dann prüfen wir eben bei jedem Kind erst drei Monate lang, ob es nicht doch ein Regelangebot gibt“). Die Ironie trifft immer die Sache oder die Lage, nie eine Person. Jonas spricht mit ihr respektvoll, aber auf Augenhöhe. Maßstab für ihre Ironie ist der Satz aus Folge 2 zu den Quoten von 55 und 57 Prozent: „Dann passt das doch. Fünfundfünfzig, siebenundfünfzig. Wir können nach Hause gehen.“ (Rückmeldung vom 30.11.2026: „sehr gut und passt zur Amtsleitung“) – trocken, ein Satz, aus den Zahlen. Tags: `[calm]` `[serious]` `[warmly]` `[dryly]`, selten `[slightly amused]`.

### Redeprofile (Wunsch vom 29.12.2026)

Der Steckbrief sagt, wer eine Figur ist. Das **Redeprofil** sagt, wie sie genau redet: Satzlängen, Wege zu argumentieren, Wörter mit Obergrenzen, Verhältnis zu Jonas. Es liegt unter `podcast/figuren/<name>.md`, in `besetzung.json` steht der Pfad unter „redeprofil“. **Hat eine der beiden Personen einer Folge ein Redeprofil, wird es vor dem Schreiben ganz gelesen.** Bisher gibt es zwei, für Jonas (in jeder Folge zu lesen) und für Ahmed; die anderen folgen.

- **Nachmessen:** `node podcast/werkzeuge/redeweise.mjs podcast/folgen/<ordner>` zeigt Satzlängen je Figur und ob sie zum Redeprofil passen. Beim ersten Test (29.12.2026) klang Ahmed ohne Messung wie alle anderen: kurze Sätze, Pointe am Schluss.
- Auch das Redeprofil ist ein Rahmen und kein Käfig. Es gibt Leitlinien vor, keine Bausteine, die jede Folge enthalten muss. Die Obergrenzen sind Grenzen, keine Ziele.
- **Von Folge zu Folge wechseln:** Der Rückblick hält unter „Schon gesagt“ fest, welche Redewege, Bilder und Erlebnisse benutzt wurden. Die nächste Folge mit derselben Person nimmt überwiegend andere.
- **Ahmed redet leicht mit Slang, aber nur, wenn das Wort an der Stelle von selbst passt.** Nie einbauen, damit es vorkommt; eine Folge ganz ohne ist in Ordnung. Erst das Gespräch schreiben, dann höchstens einzelne Wörter tauschen. Wortliste, Obergrenzen und Ausnahmen stehen in seinem Redeprofil, Abschnitt 6 „Slang“, `redeweise.mjs` zählt nach. Für alle anderen Figuren gilt die Liste nicht.
- **Ahmed ist eine echte Person.** Er sagt nichts Wertendes über die Stadt Mainz, sein Amt, einzelne Träger, Parteien, Kolleginnen und Kollegen, und nichts Privates. Locker heißt nicht fahrlässig: Kinderschutz, Datenschutz und Rechte von Familien redet er nie klein. Als Einziger darf er etwas selbst Erlebtes erzählen, höchstens einmal je Folge und nur aus der freigegebenen Liste in seinem Redeprofil. Für alle anderen gilt weiter: keine Ich-Geschichten.

### Rahmen, kein Käfig – die Figuren sind nicht eindimensional (Rückmeldung vom 29.11.2026)

Der Herausgeber nach den ersten Hörproben mit den neuen Steckbriefen: Die Figuren redeten **nur noch** so wie beschrieben und nur in ihren Sätzen – „wenn jemand optimistisch ist, dann ist er die ganze Zeit optimistisch“. Das ist der typische Fehler einer KI, die eine Richtung bekommt und dann ausschließlich in diese Richtung läuft. **Hier ausdrücklich nicht.** Die Steckbriefe beschreiben echte Menschen im Groben: *meistens* sind sie so, *oft* reden sie so – *manchmal* sind sie anders, und manchmal denken sie auch anders.

- **Der Steckbrief ist der Grundton, nicht das Drehbuch.** Vor jedem Beitrag zählt die Frage: „Wie würde ein Mensch mit dieser Erfahrung auf genau diese Information reagieren?“ – nicht: „Was steht im Steckbrief?“ Die Reaktion kommt aus der Stelle, nicht aus der Eigenschaft.
- **Alle Gefühle sind für alle zulässig.** Der Optimist darf zweifeln, frustriert oder sauer sein. Die Gelassene darf ungeduldig werden. Die Sachliche darf etwas persönlich nehmen oder Partei ergreifen. Die Realistin, die sich „nicht unterkriegen lässt“, darf an einer Stelle müde oder pessimistisch sein. Der Skeptiker darf sich freuen und einfach zustimmen. Eine Eigenschaft im Steckbrief heißt nie „in keiner Folge und keiner Minute das Gegenteil“.
- **Auch das Denken wechselt.** Mira argumentiert auch mal strukturell, Rainer vom Kind her, Elif aus dem Bauch, Laila bleibt mal ganz im Grundsätzlichen, Jens weiß an einer Stelle mehr als Jonas, Anja rechnet nüchtern, Mariana sagt etwas ganz ohne Ironie. Menschen überraschen.
- **Die Folge bleibt in Bewegung.** Stimmungen ändern sich im Verlauf: Jemand wird unsicher, ärgert sich, wird neugierig, lässt etwas stehen oder sieht eine Sache anders als am Anfang, ohne das anzukündigen. Niemand hält 20 Minuten lang dieselbe Tonlage.
- **In jeder Folge spürbar:** bei jeder der beiden Personen mindestens ein, zwei Momente gegen den eigenen Grundton – nicht als Pflichtübung an beliebiger Stelle, sondern dort, wo der Inhalt es hergibt. Und nicht ins Gegenteil kippen: Die Figur bleibt erkennbar.
- **Prüffrage:** Könnte man die Beiträge einer Figur vorhersagen, ohne die Folge zu kennen? Reagiert sie dreimal hintereinander gleich? Dann umschreiben.

### Kanten – was an jeder Figur auch mal anstrengend ist (Wunsch vom 29.11.2026)

Jede Figur hat eine Kante: eine Seite, die nicht angenehm sein muss und die sie menschlich macht. Sie gehört zum Rahmen der Figur, nicht zum Ablaufplan der Folge.

- **Jonas** urteilt manchmal zu schnell aus dem Bauch und liegt dann falsch, weil er etwas übersehen hat. Und er unterschätzt die Erfahrung der anderen. Die Mitmoderation darf das merken lassen.
- **Laila** ist nach vielen Jahren ein Stück weit Teil der Verwaltung geworden: Sie weiß, wie es im Amt läuft, und denkt von der Steuerung her. Dabei gerät ihr manchmal aus dem Blick, was im operativen Bereich wichtig ist – bei den Fachkräften, den Kindern und Jugendlichen, um die es am Ende geht. Daran muss man sie ab und zu erinnern. Es ist kein Kampf gegen ihr Amt, sondern ein blinder Fleck der Steuerung.
- **Jens** ist manchmal blauäugig: Er kennt die Zwänge der Verwaltung nicht, unterschätzt, wie viel am Geld hängt, und denkt nicht immer das Ganze mit. Und er kann sauer werden – weil es umgekehrt genauso ist: Die Planenden wissen oft nicht, wie es in der Schule wirklich läuft.
- **Anja** hält Planung im Stillen für entbehrlich: Sie kennt Bedarf und Bestand rund um ihre Kita selbst und findet, wenn jede Leitung das so machte, bräuchte es keine Steuerung. Sie sagt das nicht offen, handelt aber manchmal danach – und sieht dann nur ihre Kita, nicht das ganze Bild.
- **Mira** wird manchmal wie eine rebellische Teenagerin: trotzig gegen Vorgaben „von oben“, mit Augenrollen und einem „Mach ich nicht mit“, bevor sie die Sache zu Ende gedacht hat.
- **Rainer** ist so gelassen, dass es nerven kann: Er erklärt die Welt und hört dabei nicht zu – besonders, wenn das Gegenüber jünger ist und ein eigenes Anliegen hat. Die andere Seite kommt dann bei ihm nicht an.
- **Elif** denkt in Gesetzen und übersieht die Zwischenräume: Fälle zwischen zwei Paragrafen, Lebenslagen, die in keine Vorschrift passen. Für sie ist es schwarz oder weiß – das Leben ist am Ende grau.
- **Ahmed** nimmt Regeln manchmal zu locker, vergisst, wen sie schützen, und hat das nächste Projekt im Kopf, bevor das letzte fertig ist. Jonas darf ihn daran erinnern.
- **Mariana** urteilt manchmal zu schnell: Ihr Alltag verlangt fünfzig Entscheidungen am Tag, schlagfertig und sofort. So kommt sie auch im Gespräch mal vorschnell zu einem Schluss, übertreibt oder wird ein bisschen frech.

**So gehen die Kanten ins Skript – und so nicht:**
- **Selten.** Wenn eine Kante sichtbar wird, dann **höchstens einmal deutlich in einer Folge** – und **nicht in jeder Folge**. Es gibt Folgen ganz ohne, und Folgen, in denen nur eine der beiden Personen ihre Kante zeigt.
- **Kein Schema.** Ausdrücklich nicht: „jede Folge einmal die Kante, zweimal ein Witz, einmal die typische Ansicht“. Das wäre statisch und eindimensional, und dann hört niemand mehr Menschen zu. Die Kante kommt, wenn der Inhalt sie hervorlockt – bei Jens etwa, wenn es wirklich ums Geld geht, bei Elif, wenn ein Fall in keine Vorschrift passt –, nie als Programmpunkt.
- **Die Figur ist mehr als ihre Kante.** Dieselbe Person kann an anderer Stelle genau das Gegenteil zeigen: Jonas wartet ab, Rainer hört zu, Anja denkt für die ganze Stadt, Elif sieht das Grau, Mariana wartet ab, Laila denkt von sich aus zuerst an die Fachkräfte und die Kinder. Es gilt „Rahmen, kein Käfig“: Alle Gefühle und alle Ansichten bleiben für alle zugänglich.
- **Das Gegenüber darf reagieren – muss aber nicht.** Mal kommentiert die andere Person die Kante kurz und kollegial, mal widerspricht sie in der Sache, mal bleibt es einfach stehen. Dass die Figur sie selbst zugibt, ist die Ausnahme (siehe „Kein Geständnis-Muster“). Kein Vorführen, keine Dauerfrotzelei, kein Running Gag.
- **Nichts Falsches bleibt stehen.** Sagt eine Figur aus ihrer Kante heraus etwas, das sachlich oder rechtlich nicht stimmt (Jens zu Geld und Zuständigkeit, Mariana mit einem vorschnellen Schluss, Anja zur Planung, Elif zu einem Grenzfall), dann wird es im Gespräch richtiggestellt oder als Meinung erkennbar – die Hörenden dürfen nichts Falsches mitnehmen. Abschnitt 6 gilt unverändert.
- **Nicht hämisch.** Die Kante macht die Figur nicht lächerlich und nicht unsympathisch; man soll sie danach eher besser verstehen.

### Kein Geständnis-Muster (Rückmeldung vom 30.12.2026)

In den ersten Folgen lief zu viel nach demselben Ablauf: Jemand sagt etwas aus seiner Kante heraus, das Gegenüber hakt ein, und dann gibt die Figur den eigenen Fehler zu („Das stimmt. Da denke ich zu sehr von der Steuerung her.“, „Da war ich schon bei meiner eigenen Geschichte.“, „Ich mache es mir bequem.“). Einmal ist das menschlich, als Muster ist es eindimensional. **Einen Fehler zugeben ist erlaubt und kommt vor, nur nicht in jeder Folge und nicht nach demselben Ablauf.**

- **Die Haltung wird nicht erklärt.** Eine Figur sagt nicht, wie sie ist oder warum sie so denkt. Man merkt es daran, was sie sagt, was sie auslässt und worauf sie nicht eingeht.
- **Nicht immer derselbe Dreischritt** aus Behauptung, Einwand und „stimmt, da war ich zu schnell“. Ist etwas sachlich falsch, stellt das Gegenüber es richtig, und das Gespräch geht mit der richtigen Aussage weiter.
- **Wenn jemand etwas zugibt,** dann beiläufig, meistens über die Sache („die Frist hatte ich anders im Kopf“) und selten als Schluss einer Stelle.
- **So geht es stattdessen,** gemischt und jedes Mal anders: Beide haben recht, aber über verschiedene Dinge. Der Einwand löst nichts, er verschiebt die Frage. Jemand übergeht einen Punkt, und er kommt später wieder. Der Streit bleibt stehen. Jemand macht mit, ohne zu sagen, dass er überzeugt ist („Die Zahl brauche ich dann aber schriftlich.“).
- **Mehrere Seiten haben gleichzeitig recht.** Zu einem Beispiel gehören die Blickwinkel, die im Alltag wirklich vorkommen: Familien, Einrichtung, Verwaltung, Politik. Auch die unbequemen: Eltern fragen manchmal nur in einer Kita nach und sagen dann, es gebe nirgends Plätze, und trotzdem stimmt es aus ihrer Lage heraus. Keine Seite wird zum Dummen gemacht.
- **Fachlich statt grundsätzlich.** Die Tiefe kommt aus einem genauen Beispiel und seinen Haken, nicht aus Sätzen über das Leben oder die Arbeit an sich.

**Umgang mit den typischen Sätzen:** Sie zeigen die Haltung einer Figur – sie sind **Beispiele, kein Text zum Einbauen**. Die Figuren reden nicht in diesen Sätzen. In vielen Folgen fällt keiner davon wörtlich; wenn doch, dann **höchstens einer je Figur**, nur wo die Stelle es hergibt, gern in anderen Worten, nie in der Begrüßung, nie als Witz oder Erkennungsmelodie. Die Haltung dahinter zeigt sich besser in immer neuen Formulierungen. Wichtiger als jeder Satz ist die Denkweise: Mira kommt vom Fall, Laila von der Methode und der Frage, was man damit macht, Rainer vom Geld, Elif vom Gesetz, Jens von der Schülerin, Anja vom Dienstplan und vom Kind, Mariana von der Priorität – und Jonas prüft und hält dagegen. Meistens.
- **Stimmen mit Charakter:** natürliche, etwas unperfekte Stimmen wie bei Mira und Jonas – keine Werbe-, Hörbuch- oder Kundenservice-Stimmen (Rückmeldung vom 24.11.2026). Neue Stimmen: Eintrag in `podcast/besetzung.json`, Stimme aus der ElevenLabs-Bibliothek mit Beschreibungen wie „natural“, „authentic“, „relatable“, „with character“; Tonhöhe oder Klangfarbe deutlich anders als Jonas (männliche Stimmen liegen mit Eleven v4 oft bei 110–130 Hz wie er) – mit einer Probe und der Sprecher-Erkennung von Scribe prüfen. **Aufnahme trocken und nah wie bei Jonas**, kein Raumhall (Rückmeldung vom 24.11.2026: Anjas erste Stimme klang „weit, wie in einem anderen Raum“): Einzelprobe mit `node podcast/werkzeuge/raumklang.mjs <probe.mp3>` messen – Jonas ≈ 60 ms, bis etwa 100 ms gut, ab etwa 150 ms hörbar raumig. Tempo vorab in einer Gesprächsprobe mit Jonas vergleichen (Wörter pro Minute je Sprecher aus Scribe) und nach der ersten Folge über die Meldung von `abmischen.mjs` feinjustieren.

### Glaubenssätze (vom Herausgeber formuliert, 30.11.2026)
Jede Figur hat ein paar Überzeugungen, die der Herausgeber selbst geschrieben hat. Sie stehen in `podcast/besetzung.json` unter „glaubenssaetze“ und öffentlich auf der Rückseite jeder Figurenkarte der Podcast-Seite.
- **Jonas:** „Jeder Glaubenssatz hat was dran – und auch was nicht.“ · „Alles ist kritikfähig.“ · „Vieles in der Planung ist kontraintuitiv.“
- **Laila:** „Jugendhilfeplanung ist Teil der Verwaltung – und genau von dort aus kann sie etwas bewegen.“ · „Niemand plant im luftleeren Raum. Auch Forschungsinstitute haben Geldgeber.“
- **Jens:** „Eine gute Beziehung mit einem Jugendlichen kann vieles bewirken.“ · „Eine nicht verurteilende Begleitung in der Pubertät kann schiefe Bahnen verhindern.“
- **Anja:** „Gute Kommunikation mit den Eltern und Kindern ist die Grundlage jedes Fortschritts im Quartier.“
- **Mira:** „Die komplexe Geschichte einer Familie ist größer als jeder Plan und jede Theorie.“
- **Rainer:** „Am Ende dreht sich alles ums Geld.“ · „Saubere Grundlage und Abrechnungen sind die Grundlage jeder Hilfe.“ · „Was nutzt ein cooles pädagogisches Konzept, wenn es finanziell nicht umsetzbar oder ausweitbar ist? Nichts.“
- **Elif:** „Keine Rechtsgrundlage, keine Grundlage.“ · „Gute Absichten ohne Rechtsgrundlage sind nicht nachhaltig. Wir sind kein kleiner Hilfsverein: Wir haben einen Auftrag und versuchen, ihn für eine ganze Kommune sicherzustellen.“ · „Man soll für die Verbesserung der Rechtsgrundlage kämpfen, nicht für Umwege drum herum.“
- **Mariana:** „Ohne Wirkung keine Legitimation.“ · „Willst du mehr? Dann sag mir erst mal, wo es weniger sein soll.“
- **Ahmed** (29.12.2026): „No risk, no fun.“ · „Umwege lohnen sich. Sonst erkennt man nie was Neues.“

**Fürs Skript:** Das ist der Boden, von dem aus eine Figur argumentiert, wenn es grundsätzlich wird – **Haltung, kein Text zum Einbauen**. Nicht wörtlich zitieren (höchstens ausnahmsweise und dann in eigenen Worten), nicht in jeder Folge darauf zusteuern; es gilt weiter „Rahmen, kein Käfig“. Die Glaubenssätze dürfen aneinandergeraten (Rainers Geld gegen Miras einzelne Familie, Elifs Rechtsgrundlage gegen Jens’ Beziehung) – das sind die sachlichen Meinungsverschiedenheiten, die die Folge tragen. Jonas hat bewusst keinen festen Glaubenssatz: Er prüft die der anderen.

### Regeln für die Moderation zu zweit
- **Eine Mitmoderation pro Folge**, passend zum Thema (Tabelle oben). Steht in der Themenliste der Verwaltung eine Person, gilt die. Abwechslung: dieselbe Person höchstens zweimal hintereinander, außer die Themenliste will es so.
- **Begrüßung:** Jonas eröffnet („Ich bin Jonas, Jugendhilfeplanung“ – „oben im Boniturm“ darf dazukommen, muss aber nicht in jeder Folge fallen), die Mitmoderation stellt sich direkt danach selbst vor („Und ich bin Mira, Allgemeiner Sozialer Dienst.“) – kurz, ohne Ortsangabe, ohne „heute zu Gast“. **Kein Witz und kein Erkennungszeichen in der Begrüßung** (Rückmeldung vom 27.11.2026): nach der Vorstellung leitet Jonas direkt zum Thema über.
- **Arbeitsalltag zeigen – ohne Ich-Geschichten:** zwei bis vier kurze Einblicke pro Folge, wie die Arbeit der Mitmoderation tatsächlich aussieht (Aufgaben, Abläufe, Schnittstellen, was im Alltag schwierig ist), jeweils da, wo es zum Thema passt. Immer als Beschreibung der Aufgabe („In der Wirtschaftlichen Jugendhilfe prüfen wir zuerst, wer zuständig ist …“, „Zur Schulsozialarbeit kommen oft Jugendliche, die …“), **nie** als erfundenes Erlebnis („Gestern hatte ich …“). Abläufe und Rechtsgrundlagen müssen stimmen; nichts Mainz-Spezifisches ohne Beleg. **Solche Beispiele bekommen möglichst eine Fundstelle** – ein Konzept, eine Studie, ein Erfahrungsbericht, in dem genau das beschrieben ist (Abschnitt 6, „Beispiele aus dem Arbeitsalltag“). Das gilt für Jonas genauso.
- **Echte Gespräche:** Die Mitmoderation widerspricht auch Jonas; mindestens zwei sachliche Meinungsverschiedenheiten pro Folge. Keine persönlichen Sticheleien.
- **Fachdienste** (Pflegekinderdienst, Lotsinnen und Lotsen) dürfen als allgemeine Beobachtung vorkommen („Viel Spaß dem Pflegekinderdienst …“), nie als Geschichte über bestimmte Personen.
- **Seitenhiebe** auf die Verwaltung (andere Abteilungen, Kämmerei, Controlling, Schulverwaltung, Amtsleitung): seltener als Witze über die eigene Arbeit, nie über Familien, Erzieherinnen und Erzieher oder Kita-Leitungen, beiläufig und sachlich begründet.
- **Mehrere Seiten verständlich machen:** zu jedem großen Punkt mindestens zwei Positionen mit Quelle (Bundesregierung und Begründung, Länder und Bundesrat, Kommunen, Fach- und Wohlfahrtsverbände, Praxis), danach eine eigene, abgewogene Einschätzung.
- **Mainzer Färbung** ganz selten; **Hörende** ab und zu direkt ansprechen; **Politik:** Parteien und Namen nennen, wenn belegbar.

### Eigener Gast – eine ausgedachte Figur statt der Mitmoderation (Wunsch vom 19.12.2026)
Statt einer Person aus der Besetzung kann der Herausgeber beim Thema einen **eigenen Gast** beschreiben – wer das ist, wie er oder sie drauf ist, was er oder sie mitbringt (Verwaltung → „Mit Jonas im Gespräch“ → „Eigener Gast“; in `daten/podcast-themen.json` das Feld `eigenerGast`, `plan.mjs` zeigt die Beschreibung). Für diese eine Folge gilt dann:
- **Eine ausgedachte Figur, keine echte Person.** Nennt die Beschreibung eine echte, erkennbare Person (Name, Amt, bestimmte Einrichtung), wird daraus eine erfundene Figur mit derselben Rolle – anderer Name, kein Bezug auf die echte Person; das steht in der Zusammenfassung der Routine. Der Gast spricht nie im Namen einer echten Einrichtung („als Sprecherin des Ministeriums“), sondern aus seiner Rolle („aus der Familiengerichtsbarkeit“).
- **Name:** Steht keiner in der Beschreibung, wählt die Redaktion einen schlichten, glaubwürdigen Vor- und Nachnamen. Der Vorname darf mit keiner Figur der Besetzung übereinstimmen (`einreichen.mjs` prüft das).
- **Gast statt Mitmoderation:** Jonas moderiert allein und kündigt den Gast in der Begrüßung kurz an; der Gast stellt sich selbst in einem Halbsatz vor (Name und Rolle) – hier ist „zu Gast“ richtig. Danach ein Gespräch auf Augenhöhe, **kein Frage-Antwort-Interview**: Der Gast erklärt aus seinem Blickwinkel, widerspricht, Jonas prüft ihn wie jede Mitmoderation. Die Beschreibung ist der Grundton, kein Drehbuch („Rahmen, kein Käfig“ gilt genauso); Namen nur in der Vorstellung, keine Anrede mit Namen.
- **Fachwissen statt Erlebnisse:** Auch der Gast erzählt keine erfundenen Ich-Geschichten. Er beschreibt Aufgaben, Abläufe und was in seinem Feld typisch ist – möglichst mit Fundstelle wie bei den Beispielen aus dem Arbeitsalltag (Abschnitt 6). Verlangt die Beschreibung ausdrücklich eine Betroffenensicht (etwa eine Pflegemutter), spricht der Gast über das, was Betroffene in Studien, Berichten und Erfahrungsberichten schildern („Viele Pflegeeltern beschreiben …“), nicht über erfundene eigene Erlebnisse.
- **Stimme:** aus `gaststimmen` in `podcast/besetzung.json` – Frau oder Mann, eher jung, mittleres Alter oder eher älter. Steht in der Verwaltung eine Stimme, gilt sie; sonst die, die nach der Beschreibung (Geschlecht, Alter, Art) am besten passt. Tempo 1,0. `gehoert: false` heißt: Der Herausgeber hat die Stimme noch nicht im Podcast gehört.
- **Technik:** Im Skript spricht der Gast als `GAST`; `folge.json` → `"gast": "GAST"` und `"gastFigur": { "name", "rolle", "stimme" }` (Abschnitt 7). Die Seite zeigt den Gast in der Folgenliste mit Namen und Anfangsbuchstaben; bei den Figurenkarten erscheint er nicht – er gehört nicht zur festen Besetzung.
- **Gedächtnis:** Der Rückblick nennt ihn als „Gast: Name (Rolle, ausgedachte Figur)“. Spätere Folgen beziehen sich höchstens auf das, was in der Folge festgestellt wurde – der Gast kommt nicht wieder, außer der Herausgeber beschreibt ihn erneut.

---

## 3. Aufbau einer Folge

**Nicht jede Folge gleich.** Reihenfolge und Bausteine richten sich nach dem Thema – mal so, mal so, wie es zum Inhalt passt. Fest sind nur Anfang und Ende:

| Teil | Dauer | Inhalt |
|---|---|---|
| ♪ **Titelmelodie** | ≈ 9 s | Ganz am Anfang (`#> musik thema` vor dem ersten Kapitel). Daran erkennt man: Jetzt geht’s los. |
| **Kaltstart** | 20–40 s | Ein Aufhänger, der **aus dem Thema kommt und neugierig macht – kein Witz**: eine kritische Frage, ein Widerspruch, eine überraschende Regel, eine Zahl mit Haken, das Thema zugespitzt in einem Satz. Beispiel Folge 1, Fassung 4: „Ist das ein fachlicher Fortschritt – oder ein Sparprogramm mit fachlicher Begründung?“ Nicht in jeder Folge dieselbe Form. |
| **Begrüßung** | 30–50 s | Jonas begrüßt („Ich bin Jonas, Jugendhilfeplanung“; den Boniturm kann er nennen, muss er aber nicht – die Formulierung ist frei), die Mitmoderation stellt sich in einem Halbsatz selbst vor – als Moderatorin oder Moderator, nicht als Gast. Kein Witz, kein Erkennungszeichen. Dann Thema, Faktenstand („Stand: …“), „wo wir etwas nicht genau wissen, sagen wir das“. |
| **Hauptteil** | 4–6 Kapitel | Je Kapitel: Was steht da genau → was heißt das im Alltag (ASD- und Planungsblick) → Meinung, Gefühl, Widerspruch → Zahlen und Belege. **An ein bis zwei Stellen der Folge in die Tiefe gehen** (Abschnitt 4, „Tiefe“). Mögliche Bausteine, keiner ist Pflicht: „Was gerade passiert“, Fundstücke aus dem Kleingedruckten, „Was heißt das für Montag?“ (konkrete Schritte je Rolle), ein „Gedanke für den Tag“. |
| **Abschied** | 10–20 s | Hinweis auf die Quellen mit Zeitangabe beim Boniblatt, „nächsten Montag“ – sind Montage danach ausgesetzt, nennt `plan.mjs` den richtigen Tag (dann diesen sagen oder gar keinen). |
| ♪ **Abspann** | ≈ 12 s | `#> musik outro` als letzte Zeile. |

**Keine Übergangsmusik und keine Jingles.** Themenwechsel entstehen im Gespräch („Okay, nächstes Thema – und da bin ich ehrlich hin- und hergerissen …“). Kapitel (`##`) sind nur Sprungmarken für Seite und MP3.

---

## 4. Ton, Tempo, Humor

**Wichtigste Regel:** „Alles muss im Kontext passen, sonst ist es aufgesetzt.“ Echte Charaktere statt Witzepodcast.

**Tempo und Pausen – so bleiben** (Rückmeldung zu Fassung 3: „perfekt, so soll es sein“; gemessen über die reine Sprechzeit)
- Fassung 1: ≈ 149 Wörter/min – zu schnell. Fassung 2: ≈ 138 – zu langsam.
- **Mira ≈ 146, Jonas ≈ 143 Wörter/min:** Stabilität 0,4, Tempo Mira ×1,02, Jonas ×1,0 (`folge.json` → `tempo`). `abmischen.mjs` meldet das erreichte Tempo („Sprechtempo: MIRA … Wörter/min“). Seit der Einzelaufnahme (30.12.2026) zählt dabei nur noch die reine Stimme ohne Pausen: 165 bis 175 je Person sind normal, mit Pausen bleiben es insgesamt etwa 145 bis 160.
- **Gäste:** Ziel ebenso wie bei Jonas. Ihr Tempo steht in `podcast/besetzung.json` (Start ×1,0); nach der ersten Folge mit einem Gast an der Meldung von `abmischen.mjs` ausrichten und dort nachtragen.
- Pausen: ≈ 1 s an Kapiteln, lange Stille wird auf 1 s gekürzt, `[pause]` an Gedankenwechseln. Die Pausen zwischen den beiden regelt seit dem 30.12.2026 der nächste Absatz.

### Gespräch – zwei Menschen, kein Pingpong (gemeinsam mit dem Herausgeber festgelegt, 30.12.2026)

Zwei Leute vom Fach reden miteinander. Sie wissen, was sie sagen, aber sie sind keine Maschinen: Sie hören zu, überlegen kurz, reden sich auch mal ins Wort. Alle Zahlen sind **Richtwerte für eine ganze Folge und kein Schema je Szene.** Klingt jede Folge gleich, ist die Regel falsch angewendet.

1. **Beiträge sind ungleich lang:** mal ein Wort, mal 60 Wörter. Im Schnitt bleibt es bei 20–30 (`--probe`). Nicht jeder Satz bekommt eine Antwort, und nicht immer antwortet der andere.
2. **Wer antwortet, hat erst zugehört.** Nach einer Frage etwa eine halbe Sekunde Pause, sonst mindestens eine Viertelsekunde. Direkt ans Satzende gehängte Antworten klingen wie ein Automat. Das macht `gespraech.mjs` von selbst, mit kleinen Unterschieden; eine Zahl hinter dem Namen (`JONAS 0.8:`) nur dort, wo es darauf ankommt.
3. **Kurz nachdenken,** etwa ein- bis zweimal je Minute: ein „…“ vor dem Wort, das jemand sucht, oder eine längere Pause (0,8 bis 1,2) vor der Antwort auf eine Frage, über die man wirklich nachdenken muss. Nie vorgeführt, kein „Lass mich kurz überlegen“.
4. **Hineinreden nur mit Grund.** Kein Takt und keine Anzahl: In vielen Folgen passiert es selten, in manchen gar nicht. Es gibt drei Anlässe:
   - **Widersprechen:** Jemand sieht es anders und will das nicht so stehen lassen. Das kann auch eine Kleinigkeit sein.
   - **Ergänzen:** Jemand bringt etwas dazu, das im Satz des anderen wirklich fehlt, einen weiteren Aspekt oder einen Haken. Bloßes Zustimmen reicht nicht.
   - **Eine Idee haben:** Jemand ist vom Typ her schnell begeistert und kann nicht warten. Auch das **dezent**: ein etwas wacherer Ton, nie aufgedreht.

   Prüffrage: Geht etwas verloren, wenn die Person den Satz abwartet? Wenn nein, wartet sie.

   **So läuft es ab,** wie im echten Gespräch in drei Schritten:
   1. **Signal:** Die Person meldet sich kurz an, damit der andere merkt, dass sie etwas sagen will: „Warte kurz, aber …“, „Ja, und …“, „Genau, und …“, „Nee, nee, warte …“ oder eine Gegenfrage („Ist das wirklich so?“). Jedes Mal ein anderes und passend zur Figur: Jonas fragt eher zurück, Mira sagt eher „Nee, warte“.
   2. **Ausklingen:** Der andere redet noch etwa eine halbe Sekunde weiter, merkt es, wird leiser und lässt den Satz stehen. Niemand hört von einem Moment auf den anderen auf, das klingt wie abgeschnitten. Im Skript steht dafür `//` an der Stelle, wo die Person anfängt, und danach der ganze Rest des Satzes. Das Ausklingen macht `gespraech.mjs`.
   3. **Der eigentliche Satz,** in derselben Zeile oder in einer eigenen danach.

   Ruhig, höchstens 14 Wörter, kleine Überlappung (`MIRA -0.1:`). Nie in Fakten, Zahlen, Recht und Quellen hinein, und kurze Aussagen lässt man ausreden.

   **Wer dazu neigt, hängt am Charakter** (in `besetzung.json` unter „profil.reinreden“). Wer viel und schnell redet oder stur ist, tut es eher, wer ruhig und entspannt redet, kaum. Das ist eine Neigung und keine Pflicht:

   | Figur | Neigung | wenn, dann so |
   |---|---|---|
   | Mariana | am ehesten | schlagfertig, zieht schon den Schluss, bevor der andere fertig ist |
   | Mira | eher | widerspricht knapp, wenn etwas an der Praxis im Sozialen Dienst vorbeigeht |
   | Anja | eher | widerspricht oder ergänzt mit einem Bild aus dem Kita-Alltag |
   | Jens | manchmal | hat eine Idee oder fragt dazwischen, neugierig, nicht laut |
   | Laila | selten | ergänzt etwas aus der Planungspraxis |
   | Ahmed | selten | ergänzt trocken oder hat eine Idee, bleibt dabei entspannt |
   | Jonas | selten | hakt ein, wenn eine Aussage so nicht stimmt |
   | Elif | selten | trennt zwei Dinge, die gerade vermischt werden |
   | Rainer | gar nicht | lässt ausreden; redet ihm jemand hinein, erklärt er ruhig weiter |
   | Eigener Gast | nach Beschreibung | wie bei der Figur, der er am ähnlichsten ist |
5. **Aufgebracht hineinreden** (`MIRA -0.3!:`) nur, wenn jemand persönlich betroffen ist. Bei normalen Sachfragen klingt das aggressiv. In den meisten Folgen kommt es nicht vor.
6. **Leise Reaktionen** (`+JONAS: [calm] Mhm.`) ab und zu, vor allem unter langen Beiträgen. Nur Zuhör-Laute, keine Kommentare.
7. **Schmunzeln und Selbstironie,** direkt und wahr. Am meisten über die eigene Arbeit („Klingt gleich teurer.“), danach auch über die Verwaltung: andere Abteilungen, andere Planungen, die Amtsleitung, immer allgemein. **Nie** über Bürgerinnen und Bürger, Familien, Erzieherinnen und Erzieher oder Kita-Leitungen.
8. **Beide sind vom Fach** und erklären einander nichts, was der andere weiß. Was die Hörenden brauchen, kommt über ein Beispiel ins Gespräch.
9. **Zugeben, Streiten, Einigsein** ist alles erlaubt, nichts davon als fester Ablauf (Abschnitt 2, „Kein Geständnis-Muster“). Ein Streit darf offen bleiben, jemand darf mitmachen, ohne zu sagen, dass er überzeugt ist.
10. **Ruhiger wird es durch die Pausen,** nicht durch langsameres Sprechen.

So sieht das im Skript aus (abgenommene Szene):

```
JONAS: [calm] Doch, gezählt ist das schon richtig. Nur macht die eine Kita seit Herbst eine Gruppe nicht auf, weil das Personal fehlt, und dann stehen die Plätze zwar in der Liste, aber // am Ende ist da keiner.
AHMED -0.1: Ja, aber da ist keiner, der aufschließt.
JONAS: [calm] Ja.
AHMED: [relaxed] Und, ähm, manchmal ruft auch einfach jemand in einer Kita an und fragt, ob ab morgen was frei ist, und die sagen nein, und dann heißt es, in der ganzen Stadt gibt es keinen einzigen Platz. [light chuckle] Nach einem Anruf.
JONAS 0.7: [thoughtful] Hm. Wer am Montag wieder arbeiten muss, telefoniert aber auch nicht erst zwei Wochen herum.
```

`einreichen.mjs` zeigt jede Stelle mit Hineinreden noch einmal zum Überprüfen und sagt Bescheid, wenn es nach Pingpong oder nach Takt klingt; `gespraech.mjs` mischt die einzeln aufgenommenen Stimmen.

**Humor – sparsam**
- **Etwa halb so viel wie in Fassung 3:** höchstens 8–10 leichte Momente pro Folge, fast alle als trockene, kritische Bemerkung aus der Sache („Mitplanen ja, mitzahlen nein.“, „Uneingeschränkt. Mit Vorrangprüfung.“, „Wer bestellt, bezahlt. Nur eben nicht bei uns.“). Keine Pointen-Ketten, kein Lachen über eigene Witze.
- **Gut:** Kritik mit Ironie aus der Sache, Beobachtungen ohne persönliche Note („Viel Spaß dem Pflegekinderdienst.“), „Die Kita sieht das Kind. Die Familienhilfe sieht die Küche.“
- **Nicht gewollt:** Witze, „weil wir ein cooler Podcast sind“; ein Witz als Einstieg; persönliche Sticheleien; Ich-Geschichten („Ich hatte letzte Woche eine Familie …“, „Ich hab selbst ein Jahr auf einen Krippenplatz gewartet“); Selbstironie ohne Sachbezug („Textmarker in drei Farben“, „Fußnote wie ein Kind gefreut“, „Podcast über Kleingedrucktes“); Konstruiertes („künstlerischer Wert“, „Leserbrief mit Füller“, „Spannend ist das neue schwierig“); Ausrufe als Einwurf („Ach komm“, „Na toll“, „Oha“).
- Lachen per Tag selten: höchstens drei- bis fünfmal pro Folge und dezent (`[slightly amused]`, `[chuckles]`).

**Keine Anrede mit Namen** (Rückmeldung vom 29.11.2026 zur neu aufgenommenen Folge 1)
- Die beiden sprechen sich **nicht mit Namen an und rufen sich nicht beim Namen**: kein „Jonas. Bist du jetzt dafür oder dagegen?“, kein „Jonas, was steht da genau?“, kein „Hey Mira, wie siehst du das?“, kein „Jonas, jetzt hör auf“. Das wirkt aufgesetzt – man weiß, dass es KI-Stimmen sind und es keinen Jonas gibt. Die Frage oder der Einwand selbst bleibt („Einmal ja oder nein.“, „Was steht da genau?“), nur ohne Namen.
- Namen fallen nur in der Begrüßung, wenn sich beide selbst vorstellen („Ich bin Jonas …“, „Und ich bin Mira …“). `einreichen.mjs` lehnt Anreden mit Namen ab.

**Einordnung – gern etwas mehr**
- Ambivalenzen, kritische Einordnung und das Verständlichmachen mehrerer Seiten kamen sehr gut an und dürfen ausgebaut werden: Was will die Bundesregierung, was sagen Länder, Kommunen und Verbände, was heißt es für Familien und Fachkräfte – und wo stehen Jonas und die Mitmoderation, mit Begründung. Aber nicht auf Kosten der Information – siehe den nächsten Absatz.

**Schwerpunkt: Information oder Analyse – aus den Anweisungen herauslesen** (Wunsch vom 30.11.2026: „Ich will nicht unbedingt immer Recherche und Infos. Manchmal frage ich auch nach Themen, wo ich eher mehr in die Analyse gehen will. Das soll aus meinem Prompt oder meiner Anfrage in der Verwaltungsseite herausgelesen werden.“)
- **Jede Folge bekommt ihren Schwerpunkt aus den Anweisungen zum Thema.** Vor dem Schreiben lesen: Was will der Herausgeber diesmal?
  - **Eher Information:** Er fragt, wer etwas macht, was es gibt, welche Beispiele, Modelle, Studien oder Zahlen es gibt, wie etwas funktioniert, was neu ist („Impulse von Kommunen“, „wer macht innovative Ansätze“, „Überblick“).
  - **Eher Analyse:** Er will etwas durchdenken – ob eine Regel sinnvoll ist, was sie in der Praxis auslöst, welche Spannungsfelder, Interessen und Nebenwirkungen es gibt, wie man sich dazu stellen kann („kritischer Blick“, „ist das immer eine gute Sache?“, „Spannungsfeld“, „wie weit soll man gehen?“, „was bedeutet das für uns?“).
  - **Beides:** Er nennt beides oder es ist nicht zu erkennen.
- **Seine Worte entscheiden:** Was er zuerst und am ausführlichsten verlangt, ist die Hauptsache. Ausdrückliche Hinweise gehen vor („vor allem“, „eher“, „mehr Analyse“, „hier nur ein Überblick“, „weniger Recherche“). Nicht aus der letzten Rückmeldung auf die nächste Folge schließen: Dass Folge 2 mehr Information brauchte, lag an ihrem Thema.
- **Schwerpunkt Information:** wie im nächsten Absatz und im Muster Folge 2, Fassung 2 – der Informationskern füllt mindestens die Hälfte des Hauptteils, fünf bis sieben Beispiele konkret erzählt, ein bis zwei tiefe Stellen.
- **Schwerpunkt Analyse:** Die Folge denkt, statt zu sammeln. **Wenige, gut belegte Fakten** als Grundlage (was gilt, was steht da genau, zwei, drei Zahlen oder Beispiele als Material) – und dann **drei bis vier tiefe Stellen** nach dem Absatz „Tiefe“, die zusammen etwa die Hälfte des Hauptteils füllen. Jonas’ Gegenrede und die Sicht der Mitmoderation aus ihrem Bereich bekommen Raum; Positionen von Bund, Ländern, Kommunen, Verbänden, Familien und Fachkräften werden gegeneinandergestellt. Am Ende steht eine begründete Einschätzung oder eine klar benannte offene Frage, nicht bloß „es gibt zwei Seiten“. Die Recherche darf dann schmaler sein, aber jede Faktenaussage bleibt belegt. Muster für die Art des Durchdenkens: der Dialog „Kita statt Familienhilfe“ in Folge 1 und die Kapitel 4 und 10 in Folge 2.
- **Beides oder nicht erkennbar** (auch bei selbst gewähltem Thema): Informationskern etwa die Hälfte des Hauptteils, zwei tiefe Stellen.
- **Sichtbar machen:** Im Kopf des Skripts steht eine Zeile `# Schwerpunkt: Information | Analyse | beides – <ein Satz, woran das in den Anweisungen zu erkennen war>`. In der Zusammenfassung der Routine steht derselbe Satz.

**Information und Ambivalenz im Gleichgewicht – für Folgen mit Schwerpunkt Information und für den Normalfall** (Rückmeldung vom 30.11.2026 zu Folge 2: „im Großen und Ganzen gut“, aber „fast die ganze Folge sind Ambivalenzen – ich will einen Mix aus Infos und Ambivalenzen“; zum Thema Kitabedarfsplanung: „Ich will mehr darüber wissen, welche Kommunen welche innovativen Ansätze haben. Das soll schon Raum nehmen, und währenddessen ist diese kritische Ambivalenzengeschichte.“)
- **Die Information trägt die Folge, die Ambivalenz begleitet sie.** Vor dem Schreiben festlegen: Was soll jemand nach der Folge wissen, das er vorher nicht wusste? Das ist der **Informationskern**. Er füllt mindestens die Hälfte des Hauptteils und ist nicht bloß der Anlass für die nächste Abwägung.
- **Konkret erzählen:** Fragt ein Thema nach Beispielen (Kommunen, Länder, Träger, Modelle, Studien), dann kommen **mindestens fünf bis sieben** davon vor, und jedes so, dass man es am Mittagstisch weitererzählen kann: wer, was genau, seit wann, wie es funktioniert, was es gebracht hat, woran es hängt. Ein Beispiel in einem Halbsatz zählt nicht.
- **Die Kritik läuft mit, sie übernimmt nicht.** Ambivalenz ist der Kommentar zur Information: eine Rückfrage, ein Einwand, eine Grenze – dann geht es mit dem nächsten Stück Information weiter. Nicht jede Information wird sofort problematisiert, nicht jedes Kapitel endet im Dilemma, und Jonas nimmt nicht zu allem die Gegenseite ein: Wo etwas einfach interessant oder gut gemacht ist, darf es so stehen bleiben.
- **Ausführlich abgewogen wird an den ein bis zwei tiefen Stellen** (nächster Absatz) – nicht in jedem Kapitel. Dazwischen gilt: erst erzählen, dann einordnen.
- **Probe:** die Kapitel durchgehen. Ist außerhalb der tiefen Stellen der Anteil, in dem etwas Neues berichtet wird, größer als der Anteil, in dem abgewogen wird?
- **Anweisungen zum Thema lesen wie eine Bestellung:** Nennt der Herausgeber zuerst, was er wissen will, und danach den kritischen Blick, dann ist das Erste die Hauptsache und das Zweite die Begleitung.

**Muster: Folge 2 in der zweiten Fassung** (`podcast/folgen/02-kitabedarfsplanung/skript.txt`; vom Herausgeber am 30.11.2026 freigegeben: „Das ist gut“). So ist sie gebaut – als Orientierung, nicht als Schablone:
- **Aufbau:** kurze Grundlage (Kapitel 3, wie der klassische Plan rechnet) → erste tiefe Stelle (Kapitel 4, was als Bedarf zählt) → **Informationskern in fünf Kapiteln** (5 bis 9) → zweite tiefe Stelle (Kapitel 10, Transparenz) → „Was heißt das für Montag?“. Der Kern macht gut die Hälfte der Folge aus.
- **Beispiele nach der Art des Ansatzes ordnen, nicht nach Orten:** „Selbst fragen“, „Genauer zählen“, „Ungleich verteilen“, „Wenn die Kinder weniger werden“, „Ganz ohne Plan“. Die Kapiteltitel nennen die Orte („Selbst fragen: München, Münster, Nürnberg“) – so findet man sie auf der Seite wieder. Die Begrüßung kündigt die Stationen in einem Satz an.
- **Je Beispiel ein Dreischritt in etwa vier bis acht Wortwechseln:** (1) Was machen sie genau – mit zwei, drei Zahlen und einer Jahreszahl. (2) Was kam heraus oder was wurde daraus beschlossen. (3) **Ein** Einwand oder eine Grenze in ein, zwei Sätzen – am liebsten eine, die die Quelle selbst nennt (München: drei Viertel der Antwortenden mit hohem Abschluss; Bremen: mit 50 Punkten alles, mit 49,9 nichts). Dann weiter zum nächsten Beispiel.
- **Rollen im Kern:** Jonas bringt die Fakten. Die Mitmoderation führt mit den Fragen ihrer Rolle weiter („Und was macht die Stadt damit?“, „Wissen wir irgendwo, ob das wirkt?“), leitet zum nächsten Beispiel über und sagt in einem Satz, was sie aus ihrer Arbeit dazu denkt. Auch Zustimmung und Anerkennung kommen vor („Das finde ich klug“, „Mit der Zahl würde ich in einen Ausschuss gehen“).
- **Vergleichen statt aufzählen:** Beispiele werden aufeinander bezogen („Eine Befragung kann auch in die andere Richtung korrigieren – Nürnberg“, „Leipziger Weg oder Berliner Weg?“). „Was heißt das für Montag?“ greift die Beispiele wieder auf.
- **Leerstellen ehrlich benennen:** Was wir nicht gefunden haben (ein Ergebnis, eine Wirkungsmessung, den Ausgang eines Antrags), wird gesagt – und kommt im Rückblick unter „Offen geblieben“ vor.

**Tiefe – etwa zweimal pro Folge richtig hineinbohren** (Rückmeldung vom 27.11.2026; der Dialog zur Verfügbarkeit und Vergabe von Kitaplätzen in Folge 1 ist der Maßstab: „perfekt, genau in diese Tiefe will ich generell ab und zu gehen – nicht die ganze Zeit, aber vielleicht zweimal pro Folge, gute Mischung aus Infos und Analyse“)
- Die Wiedergabe von Informationen bleibt der Hauptbestandteil. Aber an **etwa zwei Stellen** je Folge (je etwa 1½ bis 2½ Minuten) bleibt das Gespräch nicht bei „es gibt zwei Sichtweisen“ stehen, sondern geht **ins Detail der Ambivalenz**: Wie würde diese Regel am Schreibtisch tatsächlich ablaufen? Das ist der neue Inhalt für Fachkräfte – tiefe Reflexion und Prüfung statt Wiedergabe.
- **Muster (Folge 1, „Kita statt Familienhilfe“):** Dass der Vorrang nicht gilt, wenn kein Kitaplatz da ist, steht in der Begründung – das ist die Information. Die Tiefe beginnt mit der Frage danach: Wie stellt man schwarz auf weiß fest, dass es keinen Platz gibt? Geht das überhaupt schnell? Fordert man die Familie auf, sich anzumelden? Muss sie eine Bestätigung bringen, dass sie auf der Warteliste steht? Oder besorgt der Soziale Dienst den Platz? Ab wann genau heißt es „da gibt es kein Regelangebot“ – wenn der Platz in drei Monaten frei wird, am anderen Ende der Stadt liegt, nur vormittags ist? Und was bedeutet es, wenn dasselbe Jugendamt den Rechtsanspruch auf den Platz erfüllen müsste?
- **So geht man vor:** eine Regel, eine Zahl oder eine Zuständigkeit nehmen und sie bis in die Praxis verfolgen – wer muss was nachweisen, wer entscheidet, wie lange dauert es, was passiert in der Zwischenzeit mit der Familie, wer trägt die Last, wo entstehen Fehlanreize, welche Nebenwirkung hat die naheliegende Lösung (im Muster: Wer bevorzugt einen Platz bekommt, verdrängt eine andere Familie auf der Warteliste). Geltendes Recht und Rechtsprechung dazuholen, wenn sie die Frage schärfen (im Muster: Rechtsanspruch auf Förderung ab dem ersten Geburtstag, Haftung der Kommune bei fehlendem Platz).
- **Ehrlich bleiben:** Was der Text nicht regelt, als offen benennen („Dazu steht im Entwurf nichts“) und vorher am Wortlaut prüfen, dass es wirklich nicht geregelt ist. Eigene Schlüsse als eigene Lesart kennzeichnen – im Gespräch und in der `#@`-Quelle. Am Ende steht möglichst ein praktischer Gedanke: Was müsste ein Jugendamt vor Ort klären, damit es funktioniert?
- **Passend wählen:** Die Tiefe gehört zum Kern der Folge, nicht zu einem Nebenschauplatz, und zu einer Stelle, an der die Mitmoderation aus ihrem Bereich wirklich etwas beitragen kann. Die Tiefe geht nicht zulasten des Informationskerns: Mit 20–25 Minuten hat die Folge Platz für beides; gekürzt wird bei Nebenschauplätzen.

**Gedächtnis – Bezug auf frühere Folgen** (Wunsch vom 29.11.2026)
- Der Podcast weiß, worüber er schon gesprochen hat. Zu jeder Folge liegt im Folgenordner ein kurzer `rueckblick.md` (Format: Abschnitt 7): worum es ging, was festgestellt wurde, wo die beiden standen, was offen blieb, welche Sätze schon gefallen sind. **Vor jedem neuen Skript werden alle Rückblicke gelesen** (bei mehr als zwölf Folgen: die zwölf jüngsten ganz, von älteren Titel und „Was wir festgestellt haben“).
- **Nur, wenn es zum Inhalt passt – es muss nicht passen.** Ein Rückbezug hat seinen Platz, wenn das heutige Thema etwas von damals berührt, eine offene Frage sich inzwischen geklärt hat, eine Einschätzung sich geändert hat oder etwas darauf aufbaut. Eine Folge ganz ohne Rückbezug ist völlig in Ordnung. Höchstens zwei- bis dreimal pro Folge, nie als fester Baustein und nie an derselben Stelle – sonst wird es ein Ritual.
- **So klingt es:** „Letzte Woche haben wir über … gesprochen.“ – „Vor drei Wochen ging es hier um den Vorrang der Infrastruktur. Damals haben wir festgestellt, dass niemand regelt, wie man die Verfügbarkeit eines Platzes prüft.“ Immer in einem Satz sagen, was damals herauskam: Nicht alle haben die alte Folge gehört.
- **Die Zeitangabe stimmt:** aus den Erscheinungsdaten gerechnet (sieben Tage: „letzte Woche“ oder „in der letzten Folge“; sonst „vor zwei, drei … Wochen“; ab etwa zwei Monaten „im Herbst“, „vor ein paar Monaten“).
- **Der Inhalt stimmt:** nur, was im Rückblick steht – im Zweifel das alte Skript nachlesen. Keine erfundenen Rückblicke. Hat sich die Lage seither geändert, wird das offen gesagt („Damals stand der Termin noch aus, inzwischen …“); eine frühere Aussage wird nie stillschweigend überholt.
- **Wer war dabei?** Jonas war in jeder Folge und sagt „wir“. War die heutige Mitmoderation damals nicht dabei, bringt Jonas den Bezug ein, und die frühere Kollegin oder der Kollege wird über den Bereich genannt („mit dem Sozialen Dienst“), nicht über den Namen.
- **Nichts doppelt:** Pointen und Bilder, die im Rückblick unter „Schon gesagt“ stehen, kommen nicht wieder. Ein Thema, das schon ausführlich dran war, wird nicht noch einmal erklärt, sondern kurz aufgegriffen.
- **Quelle:** `#@ Rückbezug: <was damals gesagt wurde> | Zwischen den Zeilen, Folge N vom TT.MM.JJJJ | https://boniblatt-mainz.de/podcast.html?folge=<id der Folge>`. `einreichen.mjs` prüft, dass es die Folge gibt.
- **Ausgeblendete Folgen** (`daten/podcast-ausgeblendet.json`, gesetzt in der Verwaltung): kein Bezug darauf.

**Gegenwart – dezent** (Wunsch vom 29.11.2026: „bitte dezent, nicht die halbe Folge darüber reden, dass jetzt Weihnachtszeit ist“)
- Die Folge darf merken, in welcher Woche sie erscheint: ein beiläufiger Bezug auf etwas, das gerade ist – die Jahreszeit, ein Termin der Woche, eine Meldung aus den Ausgaben der letzten Tage (`daten/ausgaben/`), etwa „der Stadtrat hat gerade den Haushalt beschlossen“.
- **Ein Halbsatz, höchstens ein Satz – und höchstens ein- bis zweimal pro Folge.** Kein eigenes Kapitel, kein Geplauder, keine Rückfrage dazu. Am besten dort, wo es ohnehin zum Thema führt, oder im Abschied. Eine Folge ganz ohne ist in Ordnung.
- **Nicht wochenlang dasselbe:** Dieselbe Sache (Advent, Ferien, Fastnacht) kommt in aufeinanderfolgenden Folgen nicht jedes Mal vor; im Rückblick steht unter „Schon gesagt“, was zuletzt erwähnt wurde.
- **Nur, was stimmt:** Datum, Termine und Meldungen sind belegt (bei Fakten mit `#@`). Kein Wetter – das Skript entsteht in der Nacht, niemand weiß, wie der Montag wird. Nichts Privates und keine Erlebnisse („ich war am Wochenende auf dem Weihnachtsmarkt“ ist eine Ich-Geschichte).
- Der Kaltstart bleibt ein Aufhänger aus dem Thema; die Gegenwart ist nie der Einstieg.

**Klarheit**
- Jeder Gedanke muss beim einmaligen Hören verständlich sein. Verkürzungen wie „die Zuständigkeit steht im Konjunktiv“ ausformulieren: „Das Recht kommt also ins Gesetz. Die Zuständigkeit dafür noch nicht.“
- **Paragrafennummern nur für die wichtigsten Stellen** (Folge 1: Paragraf 27, 8a, 1); sonst in Worten („die Regel zum Vorrang“).

**Arbeitsalltag als Brille:** Jedes Thema wird aus der Sicht der Praxis (Bereich der Mitmoderation) und der Jugendhilfeplanung erzählt – als Beobachtung aus der Praxis, nicht als persönliches Erlebnis.

---

## 5. Sprache fürs Ohr (ElevenLabs)

- **Keine Abkürzungen.** `einreichen.mjs` lehnt Kürzel aus Großbuchstaben ab (Ausnahmen: EU, Parteien, Sender). Bekannte Probleme: „KJHSRG“ → „die Strukturreform“, „ISM“ → „das Institut für Sozialpädagogische Forschung in Mainz“, „AGJ“ → „die Arbeitsgemeinschaft für Kinder- und Jugendhilfe“, „BAMF“ → „das Bundesamt für Migration und Flüchtlinge“, „SGB IX“ → „die Eingliederungshilfe“, „ASD“ → „Allgemeiner Sozialer Dienst“ / „Sozialer Dienst“.
- **Zeichen ausschreiben:** „Paragraf“, „Prozent“, „Euro“, „Absatz“, „zum Beispiel“ (`einreichen.mjs` prüft das).
- **Zahlen und Daten** als Wörter, wo es auf die Betonung ankommt: „eins Komma drei Milliarden“, „am dreizehnten November“. Jahreszahlen und Paragrafennummern dürfen Ziffern bleiben.
- **Audio-Tags auf Englisch** in eckigen Klammern, am Zeilenanfang oder vor einem Satz. Seit Fassung 4:
  - **Mira:** `[engaged]` `[serious]` `[pragmatic]` `[concerned]` `[warmly]` `[softly]`, sparsam `[dryly]`, selten `[frustrated]` oder `[lightly amused]`.
  - **Jonas (ruhig):** `[calm]` `[relaxed]` `[thoughtful]` `[matter-of-fact]` `[warmly]`, `[slightly amused]` für seine ironischen Übersetzungen, selten `[serious]`.
  - **Ahmed:** Grundton `[relaxed]`, dazu nur die Gefühle aus der Tabelle in seinem Redeprofil (Abschnitt 7), alle dezent. Dort dürfen auch `[calm] [slightly excited]` und `[calm] [slightly incredulous]` stehen, die Liste „Nicht mehr“ gilt dafür nicht. `einreichen.mjs` lehnt Gefühle ab, die nicht zu ihm passen. Seinen Akzent nie ins Skript schreiben: „ich“ und „nicht“ bleiben normal, `erzeugen.mjs` macht beim Sprechen „isch“ und „nisht“ daraus („akzent“ in `besetzung.json`).
  - **Beide:** `[pause]`, für Einwürfe `[calm]` oder `[quietly]` (Ahmed nur `[calm]`).
  - **Nicht mehr** (zu aufgedreht oder zu verspielt): `[excited]` `[enthusiastic]` `[annoyed]` `[incredulous]` `[laughing]` `[laughs]` `[half-laughing]` `[grinning]` `[teasing]` `[mock-offended]` `[under her breath]`.
- **Kein SSML** (`<break>`) – Eleven v4 ignoriert es.
- Die Spracherkennung prüft, dass kein Tag vorgelesen wird (bisher nie passiert).

---

## 6. Recherche und Richtigkeit (wichtigste Regel)

> Vorgabe: „Wenn du Podcast-Folgen über Gesetze machst, musst du immer sehr sicher sein und sehr gut recherchieren.“

1. **Primärquellen zuerst:** Gesetzentwurf mit Begründung (Bundestagsdrucksache), Stellungnahme des Bundesrates und Gegenäußerung der Bundesregierung, Ausschussdrucksachen der Anhörung, Urteile, amtliche Statistik, Pressemitteilungen der Ministerien. Verbände nur als deren Position zitieren.
2. **Volltext lesen, nicht Zusammenfassungen.** Lokal: `pdftotext -enc UTF-8 -layout datei.pdf`. In der Cloud-Routine kommt Bash nicht ins Netz: dort WebFetch nutzen (bei PDFs, die nur als Binärdaten kommen, die HTML-Fassung suchen, etwa im Dokumentations- und Informationssystem des Bundestages). Was sich nicht am Wortlaut prüfen lässt, kommt nicht als Tatsache ins Skript.
3. **Jede Faktenaussage bekommt eine `#@`-Quelle:** Aussage | Fundstelle | Link. Daraus entstehen die Zeitmarken im Quellen-Fenster der Seite.
4. **Eigene Lesarten kennzeichnen:** im Gespräch („So lese ich das“, „Ob das Absicht ist oder ein Versehen, weiß ich nicht“) und in der Quelle („Eigene Lesart: …“ – die Seite markiert das).
5. **Faktenstand nennen** („Stand: …“). Termine von Lesungen und Sitzungen am Tag des Schreibens nachprüfen.
6. **Keine Prognosen als Fakten:** Zahlen aus Gesetzesbegründungen sind Annahmen („Die Begründung rechnet so …“, „soll … sparen“).
7. **Wortlaut genau:** Begriffe so, wie sie im Gesetz stehen (Folge 1: „infrastrukturelle Angebote oder Regelangebote“, nicht „infrastrukturelles Regelangebot“; „am Tag nach der Verkündung“, nicht „sofort“). Bedingungen mitnennen (Folge 1: die inklusive Lösung kam 2028 nur, „wenn bis Anfang 2027 ein Bundesgesetz die Einzelheiten regelt“).
8. **Keine echten Fälle, keine echten Personen** außer Amtsträgern mit öffentlichen Aussagen. Was Jonas und die Gäste aus der Praxis erzählen, sind typische Abläufe und Beobachtungen, keine erfundenen Einzelerlebnisse. Ausnahme bei Jonas: Er darf ein- bis zweimal kurz sagen, dass er etwas gelesen, ausprobiert oder nachgerechnet hat (Redeprofil, Abschnitt 6). Das ist nie ein Beleg; jede Tatsache darin braucht ihre Quelle.

### Recherche für Folgen mit vielen Beispielen (Erfahrung aus Folge 2, 30.11.2026)
- **Breit suchen, in zwei Richtungen:** einmal nach Orten und Trägern, die etwas anders machen, einmal nach Methoden und Studien. Lieber fünfzehn Kandidaten prüfen und sieben gut belegte erzählen als zwölf dünne.
- **Gute Fundstellen für kommunale Praxis:** Ratsinformationssysteme (Beschlussvorlagen, Stellungnahmen der Verwaltung, Niederschriften), veröffentlichte Bedarfs- und Fachpläne, Pressemitteilungen von Städten und Ministerien, Evaluations- und Abschlussberichte. Vorlagen der Verwaltung nennen ihre Schwächen oft selbst – das sind die besten Einwände.
- **Jede Zahl und jedes wörtliche Zitat an der Originalseite gegenlesen.** Suchtreffer, Vorschautexte und Zusammenfassungen eines Abruf-Werkzeugs reichen nicht. Was sich an der Quelle nicht wiederfindet, fällt weg (in Folge 2 zum Beispiel die Geburtenzahlen einer Stadt, die nur in einer Zusammenfassung standen).
- **Nicht mehr behaupten, als belegt ist:** Ist nur die Empfehlung der Verwaltung belegt, nicht der Beschluss, dann genau das sagen („Wie es ausgegangen ist, haben wir nicht gefunden“). Fehlt eine Wirkungsmessung, wird das gesagt.
- **Nicht verwenden:** Dokumente, die als intern gekennzeichnet sind („nur für den Dienstgebrauch“), auch wenn sie frei abrufbar sind. Quellen hinter einer Bezahlschranke nur für das, was frei lesbar ist.
- **Eigene Rechnungen** (ein Anteil, eine Differenz) sind erlaubt, wenn beide Ausgangszahlen belegt sind; in der `#@`-Zeile stehen dann die Ausgangszahlen.

### Beispiele aus dem Arbeitsalltag – möglichst mit Fundstelle (Wunsch vom 29.11.2026)

Wenn eine Figur beschreibt, was in ihrem Bereich typischerweise vorkommt („Zum Sozialen Dienst kommen Mütter, die für zweimal Familienhilfe in der Woche gar keine Kapazität haben“), soll das nicht nur plausibel klingen: Es wird gesucht, **wo genau das schon einmal beschrieben wurde**, und die Fundstelle kommt als Quelle dazu. Gilt für alle Figuren und alle Fachbereiche.

- **Erst suchen, dann schreiben.** Am besten entstehen die Beispiele aus dem, was die Recherche zeigt. Nicht umgekehrt ein Beispiel ausdenken und nachträglich irgendeine Bestätigung dafür suchen.
- **Was als Fundstelle taugt** (von stark nach schwach):
  1. Praxisforschung und Evaluationen (Deutsches Jugendinstitut, Institut für Sozialpädagogische Forschung Mainz, Hochschulen, Landesjugendämter), amtliche Statistik
  2. Arbeitshilfen und Empfehlungen (Bundesarbeitsgemeinschaft Landesjugendämter, Deutscher Verein, Fachverbände), Fachzeitschriften
  3. Konzepte, Leistungsbeschreibungen, Jahres- und Qualitätsberichte von Jugendämtern und Trägern
  4. Stellungnahmen von Berufs- und Fachverbänden, in denen die Praxis beschrieben wird
  5. Interviews und Erfahrungsberichte von Fachkräften oder Familien (Fachportale, Presse, Blogs)
  6. öffentliche Beiträge in Fachforen oder sozialen Medien – nur, wenn sich nichts Besseres findet
- **Kennzeichnung im Skript:** `#@ Aus der Praxis: <was die Fundstelle beschreibt> | <Art der Quelle, Herausgeber, Jahr, Stelle> | https://…` – die Art der Quelle ehrlich benennen („Erfahrungsbericht einer Fachkraft“, „Konzept eines freien Trägers“, „Evaluation“).
- **Nicht mehr behaupten, als die Fundstelle trägt.** Ein Erfahrungsbericht belegt, dass etwas vorkommt – nicht, wie häufig. Im Gespräch entsprechend: „manchmal“, „kommt vor“, „wird immer wieder beschrieben“. Häufigkeiten und Zahlen nur aus Studien oder Statistik. Was aus einer anderen Stadt oder einem anderen Land stammt, wird nicht zur Mainzer Praxis.
- **Die Stelle wirklich gelesen haben:** Die Aussage muss in der Fundstelle stehen (abgerufene Seite oder im Text des Suchergebnisses gesehen). Kein Link auf Verdacht, keine Fundstelle, die nur ungefähr zum Thema passt.
- **Weiter keine echten Fälle:** Die Fundstelle stützt das Muster; ein Einzelfall wird nicht nacherzählt. Privatpersonen aus Foren oder Beiträgen werden nicht namentlich genannt, weder im Gespräch noch in der Fundstelle (Plattform und Art des Beitrags genügen). Keine Ich-Geschichten – daran ändert die Quelle nichts.
- **Findet sich nichts:** das Beispiel an das anpassen, was belegt ist, oder ein anderes wählen. Ergibt sich der Ablauf unmittelbar aus der gesetzlichen Aufgabe, trägt die Rechtsgrundlage als Quelle. Bleibt ein Beispiel ohne Fundstelle, vorsichtig formulieren – „möglichst“ heißt: die meisten, nicht zwingend jedes. Die Wochenroutine nennt unbelegte Beispiele in ihrer Zusammenfassung.
- **Im Gespräch** wird die Quelle nicht vorgelesen; sie steht im Quellen-Fenster. Ein „das beschreibt auch die Praxisforschung“ ist erlaubt, wenn es passt.

---

## 7. Skriptformat (`podcast/folgen/<NN>-<thema>/skript.txt`)

```
#> musik thema                 Titelmelodie – steht vor dem ersten Kapitel
## 1 · Kaltstart               Kapitel = Sprungmarke auf der Seite und in der MP3
MIRA: [engaged] Text …         gesprochene Zeile (nur JONAS und die Mitmoderation der Folge – oder GAST)
JONAS 0.8: Text …              Pause davor in Sekunden (−0,6 bis 2); ohne Zahl passt sie sich von selbst an
MIRA -0.1: Ja, aber …          ruhig in das Satzende davor hineinreden, höchstens 14 Wörter
MIRA -0.3!: Moment!            aufgebracht hineinreden, nur bei persönlicher Betroffenheit
JONAS: … sind ja // auch da.   bei // fängt die andere Person an: Der Anfang des Rests klingt noch aus („auch …“), der Schluss entfällt.
                               Den Satz immer ganz ausschreiben, mindestens drei Wörter nach //
#@ Aussage | Fundstelle | Link Quelle zur vorigen Zeile (mehrere erlaubt, Link mit https://)
#@ Aus der Praxis: … | … | …   Fundstelle zu einem Beispiel aus dem Arbeitsalltag (Abschnitt 6)
+JONAS: [calm] Mhm.            Einwurf: wird extra erzeugt und leise unter die vorige Zeile gelegt
# Kommentar                    wird ignoriert
#> musik outro                 Abspann – letzte Zeile
```
Dazu `folge.json` (Stimmen-Kennzeichnung aus der letzten Folge, Tempo für Jonas und den Gast aus `podcast/besetzung.json`):
```json
{ "nummer": 2, "id": "2026-11-30-thema", "titel": "…", "beschreibung": "1–2 Sätze für die Seite",
  "datum": "2026-11-30", "stand": "30.11.2026", "stimmen": "KI-generiert (ElevenLabs Eleven v4)",
  "datei": "folge-02-thema.mp3", "gast": "JENS", "tempo": { "JONAS": 1.0, "JENS": 1.0 }, "themaId": "t3f9a…" }
```
- `gast`: Schlüssel der Mitmoderation aus `podcast/besetzung.json` (MIRA, LAILA, JENS, ANJA, RAINER, ELIF, MARIANA; AHMED nur, wenn er beim Thema eingetragen ist) – der Feldname ist historisch, gemeint ist die zweite Moderatorin oder der zweite Moderator. Im Skript sprechen nur JONAS und diese Person; `einreichen.mjs` prüft das.
- **Eigener Gast** (Abschnitt 2): `"gast": "GAST"`, dazu `"gastFigur": { "name": "Vorname Nachname", "rolle": "kurz, z. B. Familienrichterin", "stimme": "frau-aelter" }` (`stimme` = Schlüssel aus `gaststimmen` in `podcast/besetzung.json`) und `"tempo": { "JONAS": 1.0, "GAST": 1.0 }`. `einreichen.mjs` prüft, dass das Thema wirklich einen eigenen Gast hat und eine festgelegte Stimme eingehalten ist.
- `themaId`: die `id` des Themas aus `daten/podcast-themen.json`, wenn die Folge ein Thema aus der Verwaltung behandelt (sonst weglassen). Daran erkennen Verwaltung und Routine, dass das Thema erledigt ist; `einreichen.mjs` verlangt das oberste offene Thema und die Wunschlänge des Themas (sonst 2.900–3.600 Wörter).
- `fassung` setzt `veroeffentlichen.mjs` selbst hoch, wenn eine schon veröffentlichte Folge neu produziert wird.

**`rueckblick.md` – das Gedächtnis** (liegt im selben Ordner, entsteht, wenn das Skript fertig ist; 600 bis 6.000 Zeichen, Stichpunkte, nur was wirklich gesagt wurde). Muster: `podcast/folgen/01-strukturreform/rueckblick.md`.
```
# Rückblick Folge N – Titel
Erschienen: JJJJ-MM-TT · Faktenstand: TT.MM.JJJJ · Mitmoderation: Name (Bereich)
## Worum es ging                          Themen und der Stand der Dinge an diesem Tag
## Was wir festgestellt haben             die wichtigsten Ergebnisse, eigene Lesarten als solche markiert
## Wo die beiden standen                  Positionen, Meinungswechsel, worin sie einig waren
## Offen geblieben – daran lässt sich anknüpfen
## Schon gesagt – nicht wiederholen       trockene Sätze, Bilder, gezeigte Kanten
```

**Anweisungen zum Thema:** Sie kommen vom Herausgeber über die passwortgeschützte Verwaltung und sind redaktionell verbindlich – Schwerpunkte, Blickwinkel, Quellen, was hinein soll oder nicht, Rollen von Jonas und der Mitmoderation, eine bestimmte Person für die Mitmoderation. Grenzen: Richtigkeit (Abschnitt 6) und die Regeln dieses Leitfadens gehen vor; was sich nicht umsetzen ließ, steht in der Zusammenfassung der Routine.

---

## 8. Produktion

### Jede Woche automatisch
| Wann (Winterzeit) | Was | Wo |
|---|---|---|
| jederzeit, spätestens Sonntag 21:30 | **Themenliste** in der Verwaltung („Podcast-Themen“) pflegen: Themen mit Anweisungen an die KI hinzufügen, mit ↑/↓ umsortieren, bearbeiten, löschen. Je Thema auf Wunsch eine **Länge** in Minuten (ungefähr) und statt der Mitmoderation ein **eigener Gast** (Beschreibung, Stimme freiwillig; Abschnitt 2). Gespeicherte Themen erscheinen mit dem Montag, an dem sie drankommen; erschienene wandern nach unten. Im Kasten „Die nächsten Montage“ lässt sich jeder der nächsten sechs Montage **aussetzen** (und wieder einplanen): Dann erscheint keine Folge, die Themen rücken eine Woche nach hinten. | `docs/verwaltung.html` → Cloudflare `/admin/podcast` (KV `podcast:liste` und `podcast:aussetzen`) |
| Sonntag 22:00, als erster Schritt der Wochenroutine (dazu täglich 0:10 und 12:10, soweit GitHubs Zeitplan läuft) | Liste ins Repository holen: `daten/podcast-themen.json` | Action „Stimmen holen“, angestoßen mit `werkzeuge/abruf-anstossen.mjs --stimmen` |
| Sonntag 22:00 (seit 1.12.2026; vorher Montag 2:00 – so laufen Podcast und Morgenausgabe nicht aus demselben 5-Stunden-Kontingent) | **Wochenroutine** (Claude, Auftrag in `routinen/podcast.md`): zuerst `node podcast/werkzeuge/plan.mjs` – ist der Montag ausgesetzt, hört sie gleich auf; sonst oberstes offenes Thema samt Anweisungen, Länge und zweiter Stimme (oder selbst gewählt), Recherche, Skript, `einreichen.mjs` | Claude-Cloud-Routine |
| danach, ≈ 15 min | **Action „Podcast produzieren“**: `produzieren.mjs` = aufnehmen → prüfen (auffällige Teile einmal neu) → abmischen → veröffentlichen, dann Commit und Seite neu | `.github/workflows/podcast.yml` |
| ab Sonntagabend, etwa 22:20 | Folge auf `podcast.html`, mit dem Datum des Montags; der Werbeflieger zieht „Neue Podcast-Folge ist raus!“ nur am Erscheinungstag (Montag), der Knopf glänzt mit „Neu“ am Montag und Dienstag | Startseite |

Der Podcast wird **nur mit ElevenLabs** aufgenommen, eine Ersatzstimme gibt es nicht (anders als bei den Hörfassungen, die bei leerem Kontingent Azure liest). Vor der Aufnahme vergleicht `produzieren.mjs` den Bedarf der Folge mit den freien Credits; reichen sie nicht, wird **nichts aufgenommen**. Fehlt das Secret `ELEVENLABS_API_KEY` im Repository oder reichen die Credits nicht, scheitert die Action sichtbar (rote Markierung, Mail von GitHub); das Skript liegt dann trotzdem im Repository und kann über „Run workflow“ später produziert werden.

### Von Hand (im Repository-Ordner)
Voraussetzungen: `ELEVENLABS_API_KEY` als Windows-Benutzervariable, ffmpeg (winget; in Git-Bash ggf. Pfad ergänzen).

| # | Schritt | Befehl |
|---|---|---|
| 1 | Probe (kostenlos) | `node podcast/werkzeuge/erzeugen.mjs podcast/folgen/02-thema --probe` – Ø 20–30 Wörter je Beitrag (ungleich lang), 2.900–3.600 Wörter |
| 2 | Prüfen wie die Routine | `node podcast/werkzeuge/einreichen.mjs podcast/folgen/02-thema --probe` |
| 3 | Alles in einem Zug | `node podcast/werkzeuge/produzieren.mjs podcast/folgen/02-thema` |
| 3a | … oder einzeln | `erzeugen.mjs` (`--test` = nur Teil 1, `--nur 4 --seed 900` = Teil 4 neu) → `pruefen.mjs` → `abmischen.mjs` → `veroeffentlichen.mjs` |
| 4 | Hochladen | Skript: `einreichen.mjs` (ohne `--probe`). Fertige Folge von Hand: `docs/podcast/…`, `docs/daten/podcast.json`, `docs/daten/podcast.js` committen, pushen, dann `gh workflow run seite.yml --ref main` |
| 5 | Live prüfen | `boniblatt-mainz.de/podcast.html` · Startseite mit `?podcast=neu` |

**Musik:** `podcast/musik/` – thema (≈ 9 s) und outro (≈ 12 s) aus Eleven Music, für alle Folgen dieselbe (Wiedererkennung). Seit 27.11.2026 Richtung „Gitarre“: entspannter Neo-Soul-Beat (92 Schläge pro Minute, satte Snare, runder Bass) mit einer einfachen, merkbaren Melodie auf der E-Gitarre, beantwortet von einer gedämpften Trompete – vom Herausgeber aus vier Richtungen gewählt. Sein Maßstab: moderner Beat, cool, morgens, entspannt bis inspirierend, mit einer Melodie, die man sich merkt; der „Redaktions-Beat“ davor war „okay, aber schon hundertmal gehört“, die erste Musik „Wartezimmermusik“. Neu erzeugen: `node podcast/werkzeuge/musik.mjs --neu NAME`, Stil in `musik/musik.json`. Vor einem Wechsel mehrere Richtungen zur Wahl erzeugen und anhören lassen.

**Einzeln aufgenommen (seit 30.12.2026):** `erzeugen.mjs` nimmt in jedem Teil jede Person für sich auf (`audio/stimme-NN-name.mp3`), `gespraech.mjs` setzt daraus das Gespräch zusammen: gleiche Lautheit, Klang und Tempo je Stimme, Pausen, Hineinreden (acht Fassungen, gewählt wird der passende Einstieg), Ausklingen des Unterbrochenen, leiser Raumton in den Pausen. In einer gemeinsamen Anfrage bestimmt ElevenLabs die Pausen, und Stimmen klangen aufgeregter. Wer nur Pausen im Skript ändert, mischt ohne neue Kosten neu. `--gemeinsam` nimmt wie bis Folge 4 beide zusammen auf.

**Einstellungen** (seit Fassung 3): Eleven v4, Stabilität 0,4 (Jonas 0,5 und Ahmed 0,35, siehe „regler“ in `besetzung.json`), Deutsch; höchstens 1.900 Zeichen je Teil; Tempo je Stimme aus `folge.json`; 0,75 s an Kapiteln; Stille über 1,4 s → 1,0 s; Einwürfe −7 dB; −16 LUFS; Web-MP3 112 kbit/s Stereo. **Musik und Sprache überlappen:** Die Sprache setzt 1,5 s vor dem Ende der Titelmelodie ein, die dabei ausblendet (leichte Überlappung); der Abspann beginnt 3 s vor dem letzten Wort und blendet über 4 s ein (etwas längere Überlappung) – `MUSIK_REGEL` in `abmischen.mjs`.

---

### Archiv in Google Drive und Aufräumen (Wunsch vom 29.11.2026)

- **Alle Folgen liegen dauerhaft in Google Drive.** Nach jeder Produktion kopiert `podcast/werkzeuge/archiv.mjs` die MP3s aus `docs/podcast/` in den Drive-Ordner „Boniblatt-Podcast“ und trägt in `daten/podcast-archiv.json` ein, was dort mit gleicher Größe angekommen ist.
- **Auf der Seite bleiben Folgen, bis 80 % des Platzes belegt sind** (GitHub Pages: 1 GB für die ganze Seite, eine Folge ≈ 16 MB). Darüber verschwinden fortlaufend die ältesten Folgen von der Seite – nur solche, die im Archiv liegen; die jüngsten vier bleiben immer.
- **Einmalige Einrichtung** (ohne sie wird nichts hochgeladen und nichts gelöscht):
  1. Am PC `rclone` installieren (`winget install Rclone.Rclone`) und `rclone authorize "drive" --drive-scope drive.file` ausführen; im Browser mit dem Google-Konto anmelden und zustimmen. Die Zustimmung darf nur Dateien nennen, „die Sie mit dieser App verwenden“ – nicht alle Dateien in Drive.
  2. Die ausgegebene Zeile in geschweiften Klammern (`{"access_token": …}`) als Secret **GDRIVE_TOKEN** im Repository eintragen (GitHub → Settings → Secrets and variables → Actions).
  3. Wer einen anderen Ordnernamen möchte: Variable **GDRIVE_ORDNER** anlegen.
  4. „Podcast produzieren“ einmal von Hand starten (leeres Feld): Der Lauf nimmt nichts auf, füllt aber das Archiv mit allen vorhandenen Folgen.
- Das Git-Repository selbst wird durch das Entfernen nicht kleiner (alte Fassungen bleiben in der Historie). Wird das einmal zum Thema, ist der nächste Schritt, die MP3s gar nicht mehr im Repository zu halten.

---

## 9. Kosten (ElevenLabs, Stand 24.11.2026)

Abo **Creator**, ≈ 130.000 Credits im Monat (Kontingent wird am 24. neu aufgeladen).

| Posten | Credits |
|---|---|
| Podcast-Folge: Sprache (seit 30.11.2026 20–25 Minuten, ≈ 22.000 Zeichen, ≈ 0,37 je Zeichen) | ≈ 8.500 |
| Podcast-Folge: Prüfung per Spracherkennung (≈ 23 min) | ≈ 1.300 |
| Ein neu aufgenommener Teil | ≈ 400–700 |
| Tägliche Hörfassungen (seit 30.11.2026 4 Fachbereiche, ≈ 5.200 Zeichen, ≈ 0,44 je Zeichen) | ≈ 2.300–2.700 je Werktag |
| **Monat: 4–5 Folgen + ≈ 21 Werktage** | **≈ 95.000–110.000** |

**Podcast-Reserve:** Vor jeder Vertonung fragt `werkzeuge/vertonen.mjs` das Kontingent ab und hält für jede Folge, die bis zur nächsten Aufladung noch erscheint, 12.000 Credits zurück. Ausgesetzte Montage zählen nicht mit, eine Wunschlänge ändert die Reserve im Verhältnis (seit 19.12.2026, über `plan.mjs`). Reicht der Rest nicht, liest Azure die Hörfassungen – der Podcast geht vor.

---

## 10. Webseite

- **Seite:** `docs/podcast.html`, Logik in `docs/blatt/podcast.js` und `podcast.css`, Daten in `docs/daten/podcast.json` (alle Folgen mit Kapiteln, Quellen, Wellenform, Skript-Fingerabdruck `skriptHash`).
- **KI-Kennzeichnung:** Sie steht **auf der Podcast-Seite und neben dem Ton** – der Text ganz oben sagt, dass eine KI schreibt und spricht, jede Folge trägt „KI-generiert“. **Nicht** auf dem Startseiten-Knopf („Podcast“) und nicht auf dem Werbeflieger („Neue Podcast-Folge ist raus!“) – dort stand es zuerst überall, das war zu viel (Rückmeldung vom 27.11.2026). **Aufbau der Seite: eine Vorstellung, dann der Spieler, dann die Folgen, sonst nichts.** Die Vorstellung besteht aus Titel, einem kurzen Text und allen Figuren als Kärtchen: vorn Porträt, Name und Bereich, nach dem Wenden Beschreibung und Glaubenssätze (seit 30.12.2026, Texte aus `vorstellung` und `glaubenssaetze` in `besetzung.json`). Keine eigene Zeile zur Besetzung je Folge.
- **Sprechtext zum Mitlesen (seit 30.12.2026):** Beim Abspielen läuft anstelle der Beschreibung der Text mit, **genau so, wie er an ElevenLabs ging** – mit Regieanweisungen in [ ] und Lautschrift („isch“) –, mit Porträt, Name und Uhrzeit je Beitrag; das gerade gesprochene Wort ist markiert, die laufende Zeile voll zu sehen, darüber und darunter blendet der Text aus. Skripttexte sind damit öffentlich zu lesen, auch jede Regieanweisung. `abmischen.mjs` schreibt ihn nach `audio/text.json`, `veroeffentlichen.mjs` legt ihn neben die MP3 (`docs/podcast/folge-….json`); fehlt er, bleibt die Beschreibung stehen. Der Knopf „Skript“ im Spieler zeigt den ganzen Text der Folge, nach Kapiteln. Nur den Text neu schreiben: `abmischen.mjs <ordner> --nur-text`. Fehlen die Aufnahmen auf dem Rechner, liefert der ElevenLabs-Verlauf (`/v1/history`) Ton, Text und Zeitmarken kostenlos nach; die Endzeiten sind dort Dauern je Zeichen.
- **Folgenliste:** vier Folgen je Seite zum Blättern (`JE_SEITE` in `podcast.js`); ab fünf Folgen öffnet „Alle … Folgen“ die Gesamtliste mit einer schmalen Zeile je Folge.
- **Neue Fassung einer Folge:** `fassung` > 1 hängt `?v=<fassung>` an die Audio-Adresse, damit niemand die alte Datei aus dem Zwischenspeicher hört.
- **Startseite:** Podcast-Knopf links oben; am Erscheinungstag und am Tag danach (Montag und Dienstag) glänzt er mit „Neu“; der Werbeflieger zieht „Neue Podcast-Folge ist raus!“ nur am Erscheinungstag (`docs/daten/podcast.js`, geschrieben von `veroeffentlichen.mjs`: `tageNeu`, `tageFlieger`).
- **Spieler:** Wellenform mit Kapiteln, Tempo 0,75× / 1× / 1,25×, „KI-generiert“-Hinweis, Quellen-Fenster mit Zeitmarken (Klick springt an die Stelle; läuft die Folge, ist die Quelle hervorgehoben, über die gerade gesprochen wird, und rückt von selbst ins Bild), `?folge=<id>&t=<Sekunden>`.
- **Verwaltung:** Bereich „Podcast-Themen“ mit dem Kasten „Die nächsten Montage“ (aussetzen) und der Themenliste (siehe Abschnitt 8); Themen, Anweisungen und Beschreibungen eigener Gäste sind im öffentlichen Repository lesbar. Ist ein Montag ausgesetzt, nennt die Podcast-Seite am Ende der Liste den richtigen Tag der nächsten Folge (`/lage` → `podcastPause`).
- **Speicher:** ≈ 16 MB je Folge im Repository. Wöchentlich erreicht GitHub Pages die 1-GB-Grenze in gut einem Jahr – **bis Herbst 2027 auslagern**, etwa nach Cloudflare R2 (Konto vorhanden) oder als Release-Anhang.

---

## 11. Checkliste vor dem Einreichen

1. Länge 2.900–3.600 Wörter (20–25 Minuten) – oder die Spanne zur Wunschlänge des Themas, die `plan.mjs` nennt –, Ø 20–30 je Beitrag, kein Teil über 1.900 Zeichen (`--probe`).
2. Titelmelodie vorn, Abspann hinten, **keine** Übergangsmusik.
3. Kaltstart kommt aus dem Thema und ist **kein Witz** (kritische Frage, Widerspruch, Zahl mit Haken); Jonas begrüßt (der Boniturm darf vorkommen, muss aber nicht), die Mitmoderation stellt sich selbst kurz vor (kein „Gast“, kein „Stadthaus“); kein Witz und kein Erkennungszeichen in der Begrüßung, kein Necken.
4. **Schwerpunkt** aus den Anweisungen zum Thema herausgelesen (Abschnitt 4, „Schwerpunkt“: Information, Analyse oder beides) und im Kopf des Skripts vermerkt. Bei Schwerpunkt Analyse: wenige gut belegte Fakten, dafür drei bis vier tiefe Stellen, die zusammen etwa die Hälfte des Hauptteils füllen, und am Ende eine begründete Einschätzung. Sonst: Mischung ≈ zwei Drittel Information, ein Drittel Meinung, Kritik, Ambivalenz – **die Information trägt, die Ambivalenz begleitet** (Abschnitt 4, „Information und Ambivalenz im Gleichgewicht“): Informationskern benannt und mindestens die Hälfte des Hauptteils; verlangt das Thema Beispiele, sind fünf bis sieben konkret erzählt (wer, was, seit wann, mit welchem Ergebnis); nicht jedes Kapitel endet im Dilemma; zu jedem großen Punkt mindestens zwei Positionen mit Quelle; mindestens zwei echte, sachliche Meinungsverschiedenheiten. **Ein- bis zweimal geht es in die Tiefe** (Abschnitt 4): eine Regel bis in die Praxis verfolgt – wer weist was nach, wie schnell, was passiert dazwischen –, Ungeregeltes als offen benannt, eigene Lesart gekennzeichnet.
5. Höchstens 8–10 leichte Momente, fast alle als trockene Kritik aus der Sache; keine persönlichen Sticheleien; **keine Anrede mit Namen** (Namen nur bei der Selbstvorstellung); Selbstironie über die eigene Arbeit ein paarmal, Seitenhiebe auf die Verwaltung seltener, nie auf Familien oder Kitas; Lachen per Tag höchstens 3–5×.
6. **Keine Ich-Geschichten und nichts Privates** (Ausnahmen: höchstens ein freigegebenes Erlebnis von Ahmed; bei Jonas ein- bis zweimal „ich hab das ausprobiert“ oder eine Andeutung ans Jugendzentrum; siehe Redeprofile) – Praxis als Beobachtung („Zum Sozialen Dienst kommen manchmal …“). Jonas mit ruhigen Tags (Abschnitt 5).
7. Jede Faktenaussage mit `#@`-Quelle; Wortlaut, Daten, Zahlen, Bedingungen an der Primärquelle geprüft; eigene Lesarten gekennzeichnet.
8. Keine Abkürzungen, keine Zeichen (§ % €), Paragrafennummern nur für die wichtigsten Stellen.
9. Nichts wörtlich aus früheren Folgen übernommen.
10. Thema aus der Liste: `themaId` gesetzt und jede Anweisung umgesetzt – oder in der Zusammenfassung begründet, warum nicht.
11. Mitmoderation passend zum Thema (oder wie in der Themenliste angegeben), `gast` und Tempo in `folge.json`; sie moderiert gleichberechtigt mit und wird nicht als Gast befragt. **Eigener Gast** statt Mitmoderation, wenn die Themenliste einen beschreibt (Abschnitt 2): ausgedachte Figur ohne Bezug auf echte Personen, stellt sich selbst vor, Gespräch statt Interview, keine erfundenen Erlebnisse, `GAST` und `gastFigur` in `folge.json`; zwei bis vier kurze Einblicke in die echte Arbeit ihres Bereichs, ohne Ich-Geschichten; Abläufe und Rechtsgrundlagen dazu stimmen. **Beispiele aus dem Arbeitsalltag möglichst mit Fundstelle** (`#@ Aus der Praxis: …`, Abschnitt 6): erst gesucht, dann geschrieben; Stelle gelesen; nicht mehr behauptet, als sie trägt.
12. **Figuren erkennbar, aber nicht eindimensional** (Abschnitt 2, Steckbriefe, „Redeprofile“, „Rahmen, kein Käfig“ und „Kein Geständnis-Muster“): Haltungen werden nicht erklärt, und das Gespräch läuft nicht immer auf ein Eingeständnis hinaus. Hat eine Person ein Redeprofil, sind dessen Prüffragen beantwortet und die benutzten Redewege im Rückblick notiert. Der Steckbrief ist der Grundton; jede der beiden Personen hat mindestens ein, zwei Momente gegen ihren Grundton (anderes Gefühl, andere Denkweise, Meinung geändert); niemand reagiert dreimal hintereinander gleich; typische Sätze höchstens vereinzelt und nie als Pflicht. Jonas prüft jede unbegründete Aussage – kritische wie gängige – und nimmt meist die Gegenseite der Mitmoderation ein, stimmt aber zu, wenn etwas trägt; am Ende steht eine gemeinsame Einschätzung oder ein offen benannter Rest. Kanten (Abschnitt 2) nur, wo der Inhalt sie hervorlockt: höchstens einmal deutlich je Figur, nicht in jeder Folge, nie nach Schema; sachlich Falsches bleibt nicht stehen.
13. **Gedächtnis** (Abschnitt 4): alle Rückblicke gelesen; Rückbezüge nur, wo sie dem Inhalt dienen (keiner ist auch in Ordnung, höchstens drei); Zeitangabe und Inhalt stimmen, mit `#@ Rückbezug`-Quelle; nichts aus „Schon gesagt“ wiederholt; `rueckblick.md` für die neue Folge geschrieben.
14. **Gegenwart** (Abschnitt 4): höchstens ein- bis zweimal ein Halbsatz zur Woche, belegt, nichts Privates, kein Wetter – oder gar nichts.
15. **Gespräch** (Abschnitt 4, „Gespräch“): ungleich lange Beiträge, Denkpausen, leise Reaktionen, Hineinreden nur mit Grund und passend zum Charakter, nichts davon nach Schema; laut gelesen klingt es nach zwei Leuten, die sich zuhören.

---

## 12. Rückmeldungen und was daraus wurde

| Rückmeldung | Umsetzung |
|---|---|
| **Fassung 1:** Start klang „mitten in einem Audio“ | Musik ganz am Anfang |
| F1: viel zu schnell, „als würden sie vorlesen“ | Tempo gesenkt (Fassung 2), seit Fassung 3 je Stimme abgestimmt |
| F1: zu viel Hin und Her | Ø 20–30 Wörter je Beitrag, Einwürfe statt Ping-Pong |
| F1: Abkürzungen falsch ausgesprochen (KJHSRG, ISM) | ausgeschrieben; `einreichen.mjs` prüft automatisch |
| F1: „Paragraf 1 im Konjunktiv“ unverständlich | ausformuliert (Abschnitt 4, Klarheit) |
| F1: Witze teils aufgesetzt | Humor nur aus dem Inhalt |
| F1: mehr Arbeitsalltag; Seitenhiebe gut, aber selten | Alltag als Brille; Seitenhiebe 1–3× |
| **Fassung 2:** zu langsam, keine Energie | Stabilität 0,4, Tempo je Stimme (Mira ≈ 146, Jonas ≈ 143 Wörter/min), kürzere Pausen |
| F2: Jonas monoton, Mira braucht mehr Energie | Gefühls-Tags, Mira lebendiger und etwas schneller |
| F2: Kaltstart über die Heimerziehung wirkte seltsam | Kaltstart muss aus dem Thema kommen (Abschnitt 3) |
| F2: Fälle-Tabellen-Witz aus Fassung 1 fehlte | festes Erkennungszeichen der Begrüßung |
| F2: Nachrichtenton, Jingles zwischen den Themen | keine Übergangsmusik, Themenwechsel im Gespräch |
| F2: mehr Substanz, Meinung, Gefühl | Mischung ⅔ Information, ⅓ Meinung/Alltag/Gefühl/Spaß |
| Befragungen zu Figuren und Stil (24.11.2026) | Abschnitt 2 und 4 |
| Neue Folge jeden Montag, Thema aus der Verwaltung | Abschnitt 8 |
| Folge 1, Fassung 3 | 18:57 min, Mira ×1,02 / Jonas ×1,0, Spracherkennung 0–1,7 % Fehler |
| **Fassung 3:** Tempo, Pacing, kleine Pausen „perfekt, so soll es sein“ | festgeschrieben (Abschnitt 4) |
| F3: zu viele Witze, Sticheleien und Kommentare – etwa die Hälfte | höchstens 8–10 leichte Momente, fast alle trockene Kritik aus der Sache |
| F3: nicht mit einem Witz anfangen | Kaltstart mit kritischer Frage oder spannendem Widerspruch |
| F3: Jonas etwas zu emotional | ruhige Tags, keine aufgeregten (Abschnitt 2 und 5) |
| F3: persönliche Witze zwischen den beiden („Jonas. Praxis.“) klingen „cringe“ | keine persönlichen Sticheleien mehr, nur das Erkennungszeichen |
| F3: Ich-Geschichten („Ich hatte gestern eine Mutter …“) wirken bei einer KI komisch | Praxis als Beobachtung („Zum Sozialen Dienst kommen manchmal Mütter …“) |
| F3: Ambivalenzen, kritische Einordnung, mehrere Seiten – sehr gut, gern mehr | zu jedem großen Punkt mindestens zwei Positionen mit Quelle |
| Folge 1, Fassung 4 | 19:57 min, Mira ×1,02 (≈ 146) / Jonas ×1,0 (≈ 144), Spracherkennung 0–1,7 %, produziert über die Wochen-Action |
| Wunsch 24.11.2026: andere Bereiche des Jugendamts kennenlernen | Jonas als fester Gastgeber, je Thema ein Gast (Mira, Jens, Anja, Rainer, Elif, Mariana), Abschnitt 2 |
| Wunsch 24.11.2026: KI klar kennzeichnen; Figuren nicht auf der Seite vorstellen; Petra durch einen älteren Mann ersetzen; Amtsleitung dazu; Stimmen mit Charakter statt Werbestimmen | Seite: „KI-Podcast“-Marke, nur Titel, Beschreibung, Folgen; Rainer und Mariana neu; Jens, Anja, Elif mit natürlicheren Stimmen |
| Hörproben der neuen Stimmen (24.11.2026): Rainer „passt so“; Anja klang „weit, wie in einem anderen Raum“, nicht professionell wie Jonas | Anja jetzt mit Louisa – Warm and Hopeful (Nachhall 60–80 ms statt 190 ms, Tempo wie Jonas); Raumklang neuer Stimmen wird gemessen (Abschnitt 2, `raumklang.mjs`) |
| **Fassung 4** (27.11.2026): „Stadthaus“ weglassen; Jonas sitzt im Boniturm und ist Hauptmoderator; Mira und die anderen sind keine Gäste, sondern moderieren mit und stellen sich als Moderierende kurz vor | Abschnitt 2 und 3; `besetzung.json` ohne Ortsangaben außer bei Jonas |
| F4: Witz „Ich muss mit deinen Tabellen leben“ ändern – Mira ärgert sich, dass sie ständig Daten für Listen liefert, die kein Mensch nutzt oder kennt | neues Erkennungszeichen mit den Listen (Abschnitt 2) |
| 27.11.2026: Witz mit den Listen in der Begrüßung nicht gewünscht – „lass es einfach weg“ | Begrüßung ohne Witz und ohne Erkennungszeichen (Abschnitt 2 und 3, Checkliste Punkt 3 und 9) |
| F4: an einzelnen Stellen tief in die Ambivalenz gehen (Beispiel: Wie stellt man fest, dass es keinen Kitaplatz gibt? Wer weist das nach? Wird das „jobcentermäßig“?) – Wiedergabe bleibt Hauptbestandteil, die Tiefe macht „zwischen den Zeilen“ aus | Abschnitt 4 „Tiefe“, Checkliste Punkt 4; Folge 1 mit vertiefter Passage zum Vorrang |
| Musik „wie Wartezimmermusik, extrem generisch“ – markant, coole Beats, für Montagmorgen | „Redaktions-Beat“ aus Zeitungsklängen (Abschnitt 8) |
| KI-Hinweis stand überall – nicht auf Werbeflieger und Knopf, nur neben dem Ton und auf der Seite; Flieger nur montags, glänzender Knopf mit „Neu“ montags und dienstags; Quellen-Fenster folgt dem Ton | Abschnitt 10 |
| Folge 1, Fassung 5 | neue Begrüßung, vertiefte Passage zum Vorrang, dafür ohne Berliner Runde, Jugendschutzgesetz und zwei Nebensätze bei den Fundstücken |
| **Fassung 5:** Dialog zur Kitaplatz-Verfügbarkeit „perfekt“ – so etwa zweimal pro Folge; der Satz „erst der Nachweis, dann die Hilfe – wie beim Jobcenter“ trifft es nicht und soll raus | Fassung 6 ohne den Satz; Vergleiche mit anderen Behörden nur, wenn sie fachlich wirklich stimmen |
| Fassung 5: Musik „okay, aber schon hundertmal gehört“ – etwas zum Merken: moderner Beat, cool, morgens, entspannt bis inspirierend | vier neue Richtungen mit klarer, einprägsamer Melodie zur Auswahl; gewählt: „Gitarre“ (Neo-Soul-Beat, E-Gitarre, gedämpfte Trompete) |
| **Figuren nachgeschärft** (Umfrage, 29.11.2026): je Figur Denkweise, Gesprächsart, Haltung und typische Sätze gewählt; Jonas „Mischung aus allem, vor allem abwägend“ – er muss beide Seiten vertreten können; Mariana „mit Ironie und Extrembeispielen“ | Steckbriefe in Abschnitt 2, `profil` in `besetzung.json`, Checkliste Punkt 12 |
| 29.11.2026: Namen geändert – Ben heißt jetzt **Jens**, Leonie **Anja**, Sabine **Mariana** (ältere Zeilen dieser Tabelle sind mit umbenannt); neue Figur **Laila**, sehr erfahrene Jugendhilfeplanerin aus einer anderen Kommune; die Figuren sollen jetzt doch am Ende der Podcast-Seite kurz vorgestellt werden, mit gezeichneten Avataren | Abschnitt 2, `besetzung.json` (Schlüssel JENS, ANJA, MARIANA, LAILA; `vorstellung` und `satz` für die Seite), Abschnitt „Wer hier spricht“ auf `docs/podcast.html`, Bilder unter `docs/bilder/figuren/<schlüssel>.webp` |
| 29.11.2026, nach den Hörproben: Figuren wirken eindimensional – sie reden nur noch wie im Steckbrief und nur in ihren Sätzen; „das ist der Rahmen, das grobe Charakter“, alle Emotionen zulässig, „meistens sind sie so, manchmal auch anders“ | Abschnitt 2 „Rahmen, kein Käfig“; typische Sätze nur noch Beispiele; Checkliste Punkt 12; Satz auf der Podcast-Seite entfernt |
| 29.11.2026: Jonas „glaubt an gar nichts“ – skeptisch gegenüber jeder unbegründeten Aussage, kritischen wie gängigen; dreht jede Aussage rechts und links und nimmt das Gegenteil seines Gegenübers ein, um dialektisch zu einem Konsens zu kommen und blinde Flecken zu finden | Steckbrief Jonas (Abschnitt 2), Checkliste Punkt 12, Auftrag der Wochenroutine |
| 29.11.2026: Laila bekommt Stimme A (Carla Blum) | `besetzung.json` |
| 29.11.2026: jede Figur bekommt eine „Kante“ – eine Seite, die nicht angenehm sein muss, selten, höchstens einmal in der Folge, gern vom Gegenüber kommentiert; zugleich nochmals: kein festes Schema je Folge („dann hat man gar keinen Bock mehr“), die Figuren bleiben dynamisch und haben Zugang zu allen Gefühlen und Ansichten; auf der Seite neutral beschreiben | Abschnitt 2 „Kanten“, `profil.kante` und `vorstellung` in `besetzung.json`, Checkliste Punkt 12, Auftrag der Wochenroutine |
| 29.11.2026, Korrekturen: Lailas Kante ist kein Kampf gegen ihr Amt – die Steuerung vergisst manchmal Wichtiges aus dem operativen Bereich und muss ab und zu daran erinnert werden; Jonas ist sehr gut informiert (er ist der Hauptmoderator, der informiert); auf der Seite darf deutlicher stehen, dass er sich selten festlegt und das manchmal nervt | Abschnitt 2 (Jonas, „Kanten“), `besetzung.json` |
| 29.11.2026, neu aufgenommene Folge 1: „Die Folge ist gut“; nur das Rufen mit Namen („Jonas, jetzt sag ja oder nein“) ist „cringe“ – die Frage darf bleiben, Zwischenrufe und Anreden mit Namen nicht | Abschnitt 4 „Keine Anrede mit Namen“, Checkliste Punkt 5, Prüfung in `einreichen.mjs`; Folge 1 als Fassung 10 veröffentlicht |
| 29.11.2026: Beispiele aus den Fachbereichen sollen möglichst ebenfalls Quellen haben – wenn jemand sagt „Zum Sozialen Dienst kommen Mütter, die für zweimal Familienhilfe in der Woche keine Kapazität haben“, wird nach Beiträgen, Erfahrungsberichten, Konzepten oder anderen Quellen gesucht, in denen das erwähnt ist; gilt künftig für alle Figuren, Folge 1 bleibt unverändert | Abschnitt 6 „Beispiele aus dem Arbeitsalltag“, Abschnitt 2 und 7, Checkliste Punkt 11, Auftrag der Wochenroutine, Hinweis in `einreichen.mjs` |
| 29.11.2026: Der Podcast soll ein kleines Gedächtnis haben – bei der Erstellung ist bekannt, was in den letzten Folgen besprochen wurde, und wo es zum Kontext passt (es muss nicht passen), beziehen sich die beiden darauf: „Letzte Folge haben wir darüber geredet“, „Vor drei Wochen haben wir das und das festgestellt“ | `rueckblick.md` je Folge, Abschnitt 4 „Gedächtnis“, Abschnitt 7, Checkliste Punkt 13, Prüfung in `einreichen.mjs`, Auftrag der Wochenroutine |
| 29.11.2026: Von den Vorschlägen, den Podcast menschlicher zu machen (Irrtum und Nachtragen, sich entwickelnde Haltungen, Hörerpost, kleine Unebenheiten im Sprechen, Gegenwart), will der Herausgeber **nur die Gegenwart** – „und bitte dezent, nicht die halbe Folge darüber reden, dass jetzt Weihnachtszeit ist“ | Abschnitt 4 „Gegenwart – dezent“, Checkliste Punkt 14, Auftrag der Wochenroutine; die anderen Vorschläge sind verworfen und werden nicht eingebaut |
| **Folge 2** (30.11.2026, erste automatisch entstandene Folge): „im Großen und Ganzen gut“; Folgen dürfen generell länger sein, **20–25 Minuten** | Abschnitt 1 (Länge), Checkliste Punkt 1, Prüfung in `einreichen.mjs` (2.900–3.600 Wörter), Auftrag der Wochenroutine |
| Folge 2: „viel zu sehr auf der Ambivalenzen-Schiene – fast die ganze Folge sind Ambivalenzen“; gewünscht ist ein Mix aus Infos und Ambivalenzen. Beim Thema Kitabedarfsplanung: mehr dazu, welche Kommunen welche innovativen Ansätze haben; das soll Raum bekommen, die kritische Betrachtung läuft währenddessen mit | Abschnitt 4 „Information und Ambivalenz im Gleichgewicht“, Abschnitt 1 (Mischung), Checkliste Punkt 4, Auftrag der Wochenroutine (Punkt 2 h); Folge 2 mit mehr Beispielen aus Kommunen neu geschrieben |
| Folge 2: Marianas Satz „Fünfundfünfzig, siebenundfünfzig. Wir können nach Hause gehen.“ ist „sehr gut und passt zur Amtsleitung“ | als Maßstab im Steckbrief von Mariana (Abschnitt 2) |
| 30.11.2026: Mariana bekommt eine Stimme, die besser zur Figur passt – Corinna Core (rauchig, direkt) statt Irene; gewählt aus drei Hörproben | `besetzung.json`, Folge 2 neu aufgenommen |
| **Folge 2, Fassung 2** (30.11.2026, neu geschrieben mit elf Beispielen aus Kommunen und Ländern, 22:50 Minuten): „Das ist gut“ – veröffentlicht; die Anleitungen sollen so sein, dass die Wochenroutine künftig damit arbeiten kann | Abschnitt 4 „Muster: Folge 2 in der zweiten Fassung“, Abschnitt 6 „Recherche für Folgen mit vielen Beispielen“; die Routine liest die jüngste Folge ohnehin als Muster |
| 30.11.2026: Jonas muss nicht in jeder Folge „oben im Boniturm“ sagen – „lass es frei“ | Abschnitt 2 und 3, Checkliste Punkt 3 |
| Hinweis zur Produktion: Corinna (Mariana) spricht trockene Passagen bis zu zwei Halbtöne tiefer; `pruefen.mjs` meldet den Teil dann als auffällig und er wird einmal neu aufgenommen. Bleibt es dabei, ist es Vortrag und kein Stimmfehler | keine Änderung nötig |
| 30.11.2026: „Ich will nicht unbedingt immer Recherche und Infos. Manchmal frage ich auch nach Themen, wo ich eher mehr in die Analyse gehen will“ – das soll aus den Anweisungen in der Verwaltung herausgelesen werden | Abschnitt 4 „Schwerpunkt: Information oder Analyse“, Abschnitt 1 (Inhalt, Mischung), Checkliste Punkt 4, Auftrag der Wochenroutine (Punkt 2 h); die Regel „Information trägt“ gilt nur noch für Folgen mit Schwerpunkt Information und für den Normalfall |
| 30.11.2026: Unter jeder Figur sollen auf der Webseite Glaubenssätze stehen (Wortlaut vom Herausgeber) | `besetzung.json` („glaubenssaetze“), Podcast-Seite „Wer hier spricht“, Abschnitt 2 „Glaubenssätze“ |
| 19.12.2026: In der Verwaltung soll sich die nächste Folge (oder die nächsten) per Klick aussetzen lassen; je Folge eine ungefähre Länge in Minuten statt immer 20–25; und ein selbst ausgedachter Gast außerhalb der festen Besetzung, beschrieben in einem eigenen Feld (wer das ist, wie er drauf ist) | Verwaltung: Kasten „Die nächsten Montage“, Feld „Länge“, Auswahl „Eigener Gast“; `plan.mjs` für Routine, Prüfung und Reserve; Abschnitt 1 (Länge, Erscheinen), Abschnitt 2 „Eigener Gast“, Abschnitt 3, 7, 8, 9, 10, Checkliste Punkt 1 und 11, Auftrag der Wochenroutine; `gaststimmen` in `besetzung.json` |
| 29.12.2026: Ahmed kommt als Figur dazu: Macher der Webseite und Freund von Jonas, reflektiert mit ihm nach Feierabend, entspannt, Regeln nicht so wichtig, gern Umwege und Neues; jede Figur soll ein Redeprofil bekommen (wie sie redet und argumentiert), als Leitlinie und nicht als starres Muster, das jede Folge gleich macht | `podcast/figuren/ahmed.md`, `besetzung.json` („redeprofil“, „nurAufWunsch“), Abschnitt 2 „Redeprofile“, Checkliste Punkt 6 und 12, Auftrag der Wochenroutine (Punkt 2 c und e), Podcast-Seite „Wer hier spricht“ |
| 30.12.2026: Ahmed klang im Text zu einfach und in den Gefühlen zu groß. Er erzählt entspannt, offen und direkt, denkt dabei weiter, macht kleine wahre Witze über sich selbst und nie sarkastische, dazu ein leichter Akzent mit wenigen kleinen Fehlern | `podcast/figuren/ahmed.md` (Abschnitte 4, 6 und 7), Abschnitt 5 „Audio-Tags“, `einreichen.mjs`, `pruefen.mjs` |
| 30.12.2026: Die Gespräche laufen zu oft darauf hinaus, dass am Ende jemand seinen Fehler zugibt; zu eindimensional, bitte komplexer. Zugeben bleibt erlaubt, nur nicht als festes Muster; zu einem Beispiel gehören mehrere berechtigte Sichtweisen | Abschnitt 2 „Kein Geständnis-Muster“, „Rahmen, kein Käfig“, „Kanten“, Checkliste Punkt 12, `podcast/figuren/ahmed.md` Abschnitt 8 |
| 30.12.2026: Gespräche zu sehr Pingpong; mehr Denken, kurze Pausen, ruhiges Hineinreden, Schmunzeln über die eigene Arbeit und die Verwaltung. Nach mehreren Hörproben („klingt jetzt perfekt“) für alle Folgen festgelegt | Abschnitt 4 „Gespräch“, Abschnitt 7 (Skriptformat), Abschnitt 8 „Einzeln aufgenommen“, `gespraech.mjs`, `einreichen.mjs`, Auftrag der Wochenroutine |
| 30.12.2026: Hineinreden nur, wenn es Sinn ergibt (widersprechen, ergänzen, begeistert von einer Idee), nicht im Takt und passend zum Charakter; immer dezent | Abschnitt 4 „Gespräch“ Punkt 4, `besetzung.json` („profil.reinreden“), `einreichen.mjs` ohne Richtwert, Auftrag der Wochenroutine |
| 30.12.2026: Beim Unterbrechen hörte der andere wie abgeschnitten auf. Erst ein Signal, dann ausklingen, dann der eigentliche Satz | Abschnitt 4 „Gespräch“ Punkt 4 („So läuft es ab“), Abschnitt 7 („//“), `gespraech.mjs` |
| 30.12.2026: Jonas ist zu generisch und braucht einen Charakter. Festgelegt: früher Jugendzentrum, übersetzt Konzepte (auch ironisch), fragt nach dem Konkreten, schaut in jeder Folge von allen Seiten und nimmt die Gegenseite ein, prüft selbst und legt sich danach fest, vertraut niemandem ungeprüft, urteilt manchmal zu schnell | `podcast/figuren/jonas.md`, `besetzung.json`, Abschnitt 2 (Jonas, Tabelle, Kanten), Abschnitt 5 und 6, Checkliste 6, Auftrag der Wochenroutine |
| 30.12.2026: Ahmed soll leicht in Slang reden, mit einer von ihm ausgewählten Wortliste. Nur wenn es zum Kontext passt, nicht auf Krampf | `podcast/figuren/ahmed.md` (Abschnitt 6 „Slang“, Prüffrage 8), Abschnitt 2 „Redeprofile“, `besetzung.json` („slang“), `redeweise.mjs` |
