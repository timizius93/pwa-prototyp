# Storming-Angebot „Business-Analyse Magazin-Plattform" — Bewertung

> **Stand:** 02.09.2026 · Bezug: `docs/2026-08-27_41Publishing_Magazin-Plattform_Analyse.pdf` (Storming AG, 27.08.2026)
> **Zweck:** Faktencheck des Angebots gegen unsere eigenen Messungen (`skeptiker-review.md`, `image-delivery-spike.md`, `cms-entscheidung.md`), Einordnung der vier Optionen, kopierfertige Rückfragen an Storming.

---

## 0. Kurzfassung

Storming stellt vier Optionen gegenüber und empfiehlt Kirby (3A). Die Empfehlung steht auf **einer Kostenannahme, die für Option 1 nicht stimmt**: Die laufenden Sanity-Kosten (€5k–15k+/Jahr) sind gerechnet, als würden alle Bilder ungecacht direkt aus Sanity ausgeliefert. Genau dafür haben wir den Cloudflare-Layer konzipiert und im Code fertig vorbereitet (nur DNS fehlt). Mit CDN liegt Option 1 bei **~€1k/Jahr** und über drei Jahre **gleichauf mit 3A**.

Damit ist Kosten **nicht** das Entscheidungskriterium. Die echten Fragen sind:

1. **Wer betreibt und wartet es?** Storming kann Kirby, nicht Sanity. Ein Partner sollte den Stack können, den er verantwortet.
2. **Was geht bei Kirby verloren, und was kostet der Nachbau?** Die visuellen Studio-Placer (Hotspots, Geometrie, Klick-Zonen) und die Live-Vorschau sind Sanity-spezifisch. Ob sie im 3A-Preis stecken, steht nicht im Angebot.
3. **Blog-Strategie.** Storming sagt in 3B selbst, das Magazin sei der „Testlauf von Kirby", um danach die Websites umzustellen. Wenn Websites + Magazin langfristig aus einer Quelle kommen sollen, ist Kirby strategisch konsistent. Wenn WordPress bleibt, fällt dieses Argument weg.

**Empfehlung:** Nicht auf Basis dieser Zahlen entscheiden. Erst die Rückfragen (§7) klären, dann Option 1 (korrigiert) und 3A auf Augenhöhe vergleichen. Option 2 und 3B würde ich verwerfen.

---

## 1. Was Storming vorschlägt

| Option | Stack | Initial | Zeit | Laufend/Jahr (lt. Storming) |
|---|---|---|---|---|
| 1 | Sanity + bestehendes Next.js produktionsreif machen | €5–8k | 2–3 Wo | €5k–15k+ |
| 2 | Sanity als CMS, Medien über Timme Hosting | €7–9,5k | 3–4 Wo | €1–2k |
| 3A | Kirby Headless + bestehendes Next.js | €8–13k | 4–6 Wo | €100–300 |
| 3B | Komplett Kirby (Backend + Frontend) | €10–14k | 4–5 Wo | €100–300 |

Storming empfiehlt 3A („bestes Verhältnis Investition / Migrationsrisiko / langfristiger Nutzen"), alternativ 2 bei Zeitdruck.

**Positiv vorweg:** Storming hat die Codebase offensichtlich gelesen. Die Maßnahmenliste in Option 1 (Draft/Published trennen, Cache- und Rendering-Strategie, Tests, Monitoring, Token-Absicherung) ist **exakt unsere eigene Härtungsliste** aus dem Skeptiker-Review und dem Codex-Review. Die Erkenntnis „gleiche Medien für DE + EN, nur einmal speichern" ist korrekt und in unserem Schema bereits so umgesetzt. Das Angebot ist seriös, aber es lenkt Richtung Hauskompetenz.

---

## 2. Faktencheck der Planungsannahmen

| Annahme Storming | Unser Stand | Konsequenz |
|---|---|---|
| Ausgabe = ca. 40 Artikel × 10 Bilder | Real durchgezählt (#042): **24 Artikel + 9 Anzeigen = 33 Panels, 474 Bilder** (Median 17/Artikel) | Bildzahl grob richtig, Artikelzahl zu hoch. Unkritisch. |
| **Downloadgröße 200 MB je Ausgabe** | 200 MB ist die **Button-Publish-Zahl** (Texte als PNG gerendert). PWA gemessen: 6-Panel-Pilot 8,5 MB volle Auflösung, mobil 4–6 MB mit srcset → **hochgerechnet ~30–40 MB mobil, ~60 MB Desktop** pro ganzer Ausgabe | **Storming rechnet die Bandbreite mit dem 3–5-fachen Wert.** Alle TB-Zahlen in §3 des Angebots sind entsprechend zu hoch. |
| 8 Ausgaben/Jahr (2 je Marke) | Memory: 3–4 Ausgaben/Jahr je Magazin ≈ **~14/Jahr**. Storming versteht die zwei Sprachversionen offenbar als „zwei Ausgaben" | **Klären.** Wenn 14 statt 8, steigt die Bandbreite wieder, aber die CDN-Logik ändert sich nicht. |
| Downloads 5.000–50.000 je Ausgabe | Mediakit: **21–35k Leser** je Ausgabe (Vermarktungszahl, keine Analytics) | Storming kennt die Leserzahl nicht. Tim liefert sie nach. |
| Bandbreite = größter variabler Kostentreiber bei Sanity | Richtig **ohne CDN** ($0,30/GB Overage). Falsch **mit CDN**: Cloudflare cached jede Bildvariante nach dem ersten Abruf, Sanity sieht ~0 Leser-Traffic | Das ist der Kern der Verzerrung, siehe §3. |
| Speicher kein Kostentreiber | Stimmt (100 GB Assets inklusive, $0,50/GB darüber) | Einig. |

---

## 3. Die eigentliche Verzerrung: Option 1 ohne CDN

Storming rechnet Option 1 so, wie der Pilot **heute bewusst** läuft: Bilder direkt von `cdn.sanity.io`, kein Caching. Das haben wir im Skeptiker-Review selbst als „die $600-pro-Ausgabe-Falle" benannt. Die Lösung ist beschlossen (`cms-entscheidung.md`), gebaut (`lib/image.ts`, Host-Swap über eine env-Variable) und dokumentiert (`image-delivery-spike.md` §3, Worker-Code liegt bereit). Es fehlt ein Nachmittag Cloudflare-DNS.

**Korrigierte Rechnung Option 1 (Produktion, 4 Magazine, mit CDN + statischem Rendering):**

| Posten | Kosten |
|---|---|
| Sanity Growth, 3 Seats (private Datasets Pflicht für unveröffentlichte Ausgaben) | ~$45/Monat |
| Vercel Pro, 1–2 Seats | ~$20–40/Monat |
| Cloudflare Free (CDN vor eigener Bild-Domain) | $0 |
| **Summe** | **~€800–1.000/Jahr** |

Über drei Jahre: Initial €5–8k + Betrieb ~€2,5–3k = **€7,5–11k**. Storming schreibt €20k–53k+. 3A liegt bei €8,3k–13,9k. **Beide Optionen kosten über drei Jahre praktisch dasselbe.**

Was in Option 1 bleibt und in 3A neu gebaut werden müsste: die drei visuellen Placer, die Live-Vorschau (Presentation Tool), das Media-Plugin, die on-the-fly-Bildtransformation (srcset-Leiter kommt heute aus Sanity, in Kirby serverseitig via Thumbs machbar), und der Reader-Datenpfad (GROQ, Portable Text).

Fairerweise: Storming trifft in Option 1 einen echten Punkt, den unser Skeptiker-Review auch nennt. **Sanity ist SaaS mit Preismodell-Drift** (2024 wurden Bestandskunden teurer). Kirby ist eine einmalige Lizenz, flat-file, Git-versionierbar. Das ist ein legitimes Unabhängigkeits-Argument, aber ein qualitatives, kein €40k-Argument.

---

## 4. Option für Option

**Option 1 — Sanity + Next.js härten.** Das ist unser Plan „Substanz portieren, Hülle neu bauen". Storming nennt den Piloten „überwiegend durch AI-gestütztes Vibe Coding entstanden". Das ist eine Spitze, aber sachlich okay und kein Geheimnis. Wichtig: Die Maßnahmenliste deckt sich mit dem Architektur-Briefing aus dem Codex-Review (Routen pro Ausgabe, ISR, published-Client, Preview-Client). 2–3 Wochen für alles inkl. Tests und Monitoring ist sportlich, aber plausibel, weil die Hülle klein ist. **Offen: Kann Storming Sanity überhaupt betreiben und warten?** Das Angebot sagt es nicht.

**Option 2 — Sanity + Medien bei Timme Hosting.** Das ist die „Variante B" aus `cms-entscheidung.md`, die wir bewusst verworfen haben: Bilder aus Sanity auslagern bricht die Redaktions-UX (keine Mediathek im Studio, kein Hotspot-Placer auf dem Sanity-Asset, kein srcset aus dem CMS, zwei Systeme pflegen). Cloudflare-CDN (Variante A) erreicht **dasselbe Kostenziel kostenlos und ohne Pflege-Verlust**. Option 2 löst ein Problem, das mit dem CDN nicht existiert, und kostet dafür €2–3,5k mehr als Option 1. **Verwerfen.**

**Option 3A — Kirby Headless + Next.js.** Die inhaltlich stärkste Alternative. Kirby hat natives Multi-Language (besser als unser localeString-Muster), Blocks/Layouts für Bausteine, eine ordentliche Panel-UI. Was das Angebot nicht sagt: Die Custom-Inputs (Hotspot-, Geometrie-, Klick-Zonen-Placer, Vollbild-Bühne) sind React auf Sanity-UI und müssten als **Kirby-Panel-Plugins in Vue neu gebaut** werden. Das war im Piloten die aufwendigste Arbeit. „Nachbau nur der tatsächlich benötigten Redaktionsfunktionen" lässt offen, ob die Placer dazugehören. 80–130 Agentur-Stunden für Content-Modelle, API, Migration, Frontend-Umbau, Preview-Workflow, Deployment **und** drei visuelle Placer halte ich für zu knapp. Ebenfalls offen: Traffic bei Timme Hosting (10+ TB/Jahr bei echten Leserzahlen, ohne CDN läuft jeder Bild-Request gegen einen PHP-Server), und ob ein CDN davor geplant ist.

**Option 3B — Komplett Kirby.** Frontend in PHP-Templates neu: Swipe-Carousel mit Lazy-Mount, Service Worker/Offline, interaktive Bike-Komponenten, Custom-Anzeigenmodule, Sprachumschalter. Das ist mehr Arbeit als 3A, soll aber **weniger Zeit** brauchen (4–5 statt 4–6 Wochen). Das ist inkonsistent. Realistisch schrumpfen die interaktiven Komponenten dann auf das, was ohne React bequem geht. Und Storming schreibt selbst, der Hauptvorteil sei der „Testlauf von Kirby" für die späteren Websites. **Das ist Stormings Interesse, nicht unseres. Verwerfen.**

---

## 5. Was in allen vier Optionen fehlt

- **Laufende Agentur-Betreuung.** Die Betriebskosten enthalten nur Hosting und Lizenzen. Wer macht Bugfixes, Updates, den Support beim ersten Redaktionsschluss? Bei Kirby/Timme fallen Updates auf Storming (Stunden), bei Sanity/Vercel auf die Anbieter. Ohne diese Position sind die Betriebskosten nicht vergleichbar.
- **Werbung.** Das Zwei-Modi-Modell (Standard mit Klick-Zonen + Custom-Module) taucht nur in 3B als Stichwort auf. Die Premium-Werbeklasse ist unser Refinanzierungs-Argument.
- **Der Blog.** Die Kernfrage des Storming-Termins vom 29.07. („Magazin + Blog aus einer Quelle") wird nicht behandelt. Nur 3B deutet den Weg an.
- **Design-Pass mit Julian, Hochformat-Umbau, Cover-Strategie.** Nicht enthalten, in keiner Option.
- **Offline-PWA in 3B.** In der Frontend-Aufwandsliste fehlt der Service Worker explizit.
- **Editor-UX als Abnahmekriterium.** Niemand aus der Redaktion hat ein Kirby-Panel gesehen. Benchmark sollten die Placer und die Live-Vorschau sein, die im Sanity-Studio existieren.

---

## 6. Die drei echten Entscheidungsfragen

1. **Betreiber-Kompetenz.** Storming ist der wahrscheinliche Umsetzungspartner. Wenn Storming Sanity nicht kennt, ist Option 1 für Storming Neuland und für uns ein Wartungsrisiko. Umgekehrt: Wenn 41 Publishing Sanity will, braucht es entweder Storming-Einarbeitung oder einen anderen Partner (Aaron?). Das ist die wichtigste Frage und steht nirgends im Angebot.
2. **Editor-UX und Nachbau-Kosten.** Julian und Tim pflegen später. Die Placer sind das, was den Piloten von „CMS mit Bildern" unterscheidet. Ihr Nachbau in Kirby muss bepreist sein, sonst vergleicht man Äpfel mit Birnen.
3. **Gesamt-Digitalstrategie.** Wenn die Magazin-Websites mittelfristig weg von WordPress und auf Kirby sollen, ist ein Kirby-Magazin der logische erste Schritt (eine Quelle, ein Stack, ein Partner). Dann wäre 3A trotz Nachbau-Kosten die richtige Wahl. Wenn WordPress bleibt, gibt es keinen strategischen Grund, das laufende Sanity-System zu ersetzen.

---

## 7. Rückfragen an Storming (kopierfertig)

1. **Zu Option 1:** Die laufenden Kosten sind ohne CDN-Layer gerechnet. Unser Konzept sieht Cloudflare vor einer eigenen Bild-Domain vor (Worker-Code und Anleitung in `docs/image-delivery-spike.md`, im Übergabe-Paket). Damit liegt die Sanity-Origin-Last nahe null. Könnt ihr Option 1 mit CDN neu kalkulieren?
2. **Zu den Annahmen:** Die 200 MB sind die Button-Publish-Größe (Texte als PNG). Die PWA-Ausgabe liegt gemessen bei ~30–40 MB mobil. Leser je Ausgabe laut Mediakit 21–35k, ~14 Ausgaben/Jahr über alle Magazine. Bitte Bandbreiten-Tabelle damit aktualisieren.
3. **Zu 3A:** Sind die drei visuellen Studio-Inputs (Hotspot-Placer, Geometrie-Wizard, Klick-Zonen-Placer inkl. Vollbild-Bühne) und die Live-Vorschau (Studio neben Reader) im Preis als Kirby-Panel-Plugins enthalten? Wenn nein, was kosten sie zusätzlich?
4. **Zu 3A:** Wie werden srcset-Bildvarianten erzeugt (Kirby-Thumbs serverseitig?), ist Traffic bei Timme Hosting bei 10+ TB/Jahr inkludiert, und ist ein CDN davor vorgesehen?
5. **Zu allen Optionen:** Welche laufende Betreuung (Wartung, Updates, Support, Reaktionszeit) ist enthalten oder was kostet ein Wartungsvertrag pro Jahr?
6. **Zu Option 1:** Könnt ihr Sanity + Next.js + Vercel langfristig betreuen, oder wäre das für euch Neuland?
7. **Zur Strategie:** Ist 3A/3B an eine spätere Migration der Magazin-Websites von WordPress auf Kirby gekoppelt? Wenn ja, was wäre der grobe Rahmen dafür, und wie würde „eine Content-Quelle für Website + Magazin" konkret aussehen?
8. **Zur Werbung:** Wie werden das Zwei-Modi-Anzeigenmodell (Standard mit Klick-Zonen, Custom-Module in React) und die Anzeigen-Auslieferung nach Sprache in 3A abgebildet?
9. **Zur Redaktion:** Können Julian und Tim vor der Entscheidung ein Kirby-Panel mit Blocks und Multi-Language sehen, idealerweise mit einem unserer Artikel?
10. **Zu 3B (ergänzt 03.09.):** Ist der Reader bei 3B eine JavaScript-App, die Kirby als Datenquelle nutzt, oder werden Artikel als einzelne Seiten ausgeliefert? Welches Framework? Abnahmekriterien: Wischen durch die Ausgabe ohne Seitenwechsel, Offline-Speichern, die sieben interaktiven Bausteine (Swipe-Carousel mit Lazy-Mount, Interaktives Bike, sortierbare Tabelle, Tester-Slideshow, Custom-Anzeigenmodul, Offline-Speichern, srcset/CDN-Bilder). Bitte den Frontend-Aufwand für 3B damit neu schätzen.

---

## 8. Empfehlung

- **Jetzt nicht entscheiden.** Die Zahlen für Option 1 sind um Faktor 5–15 verzerrt, und die Nachbau-Kosten für 3A fehlen. Rückfragen (§7) an Storming, Antwort abwarten.
- **Option 2 und 3B streichen.** Beide lösen entweder ein Problem, das mit dem CDN nicht existiert, oder dienen Stormings Kirby-Testlauf.
- **Option 1 (korrigiert) gegen 3A auf Augenhöhe stellen.** Beide ~€8–11k über drei Jahre. Entscheidend sind Betreiber-Kompetenz, Editor-UX und die Blog-Frage.
- **Mein Bauchgefühl:** Wenn Storming Sanity nicht betreuen will oder kann und die Websites ohnehin Richtung Kirby sollen, ist 3A die ehrliche Wahl, aber mit bepreistem Placer-Nachbau und einem Editor-UX-Termin für Julian als Bedingung. Wenn WordPress bleibt und ein Sanity-fähiger Partner existiert (Aaron als zweite Meinung einholen), ist Option 1 die risikoärmere und schnellere.
- **Für Max & Robin:** Die Aussage „Sanity kostet €15k–45k über drei Jahre" darf so nicht stehen bleiben, sonst ist die CMS-Entscheidung auf einer falschen Zahl gefallen. Ein Satz reicht: „Das rechnet ohne den CDN-Layer, der im Konzept und im Code schon drin ist."

---

## 9. Nachtrag 03.09.2026: Kirby am eigenen Inhalt getestet

Nach dieser Bewertung wurde eine lokale Kirby-Demo mit dem Nicolai-Artikel gebaut (`kirby-demo.md`). **Tims Urteil nach eigenem Klicken: Das Kirby-Panel gefällt ihm besser als das Sanity-Studio** (Texte liegen offen im Artikel statt hinter Overlays; Sprachumschalter; Ausgabe per Drag & Drop sortierbar; Freischaltung per Erscheinungsdatum; Medien-Auswahl über den gesamten Bestand). Die zwei Sanity-Vorteile Live-Vorschau und Übersetzungsmodell hat Tim als für die Redaktion unerheblich bewertet. Der Hotspot-Placer ließ sich als Kirby-Plugin in gut einer Stunde nachbauen.

**Konsequenz für die Empfehlung in §8:** Die Editor-UX spricht nicht mehr gegen Kirby, sondern dafür. Damit bleiben als Entscheidungskriterien nur noch die Angebots-Rückfragen aus §7, vor allem: Placer und Filter-Dialoge im 3A-Preis (Frage 3), Wartungsvertrag (Frage 5), korrigierte Option-1-Rechnung als faire Vergleichsbasis (Frage 1), Blog-Strategie (Frage 7). Option 2 bleibt gestrichen.

**Korrektur zu 3B (03.09., nach Tims Nachfrage):** „Streichen" war zu hart. PHP deckelt das Leser-Erlebnis nicht, alles Interaktive ist Browser-Technik und vom Server unabhängig. Die Weiche ist die Bauweise: Reader als JavaScript-App mit Kirby als Datenquelle (dann ist 3B gleichwertig zu 3A, mit einem Stack und ohne Node-Hosting-Frage) oder Einzelseiten mit gestreutem JavaScript (dann schmälert es das Erlebnis). Das Angebot sagt nicht, welche gemeint ist. **3B ist deshalb zurückgestellt, nicht gestrichen**, bis Frage 10 beantwortet und der Frontend-Aufwand ehrlich neu geschätzt ist. Vorlage für die interne Runde: `entscheidungsvorlage-cms.md`.
