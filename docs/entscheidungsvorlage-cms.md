# Magazin-Plattform: CMS-Entscheidung — Vorlage für die interne Runde

> **Stand:** 03.09.2026 · **Für:** interne Besprechung in der Woche ab 07.09.2026 (Tim + Kollege mit Technik-Hintergrund)
> **Ziel der Runde:** Rückfragen an Storming verabschieden, interne Vorentscheidungen treffen, Termin mit Julian planen.
> **Kurzfassung:** Option 2 streichen. 3A als Arbeitshypothese, 3B zurückgestellt bis geklärt ist, ob der Reader dort eine JavaScript-App bleibt (Rückfrage 7). Sieben Rückfragen an Storming, dazu Blog-Strategie und Budget intern.
> Quellen: `storming-angebot-bewertung.md`, `kirby-demo.md`, `skeptiker-review.md`, `image-delivery-spike.md`.

---

## 1. Ausgangslage in drei Sätzen

Der Risiko-Pilot der Magazin-PWA läuft (Sanity + Next.js auf Vercel), Max und Robin haben ihn im Juli gesehen und wollen weitermachen. Storming Studios, die Agentur hinter den Magazin-Websites, hat am 27.08. eine „Business-Analyse" mit vier Umsetzungsoptionen geliefert und empfiehlt Kirby als CMS. Seitdem haben wir das Angebot gegen unsere Messungen geprüft und Kirby mit unserem eigenen Inhalt getestet.

## 2. Drei Befunde seit dem Angebot

**a) Die Kostenrechnung im Angebot ist für Option 1 verzerrt.** Storming rechnet die laufenden Sanity-Kosten (€5k–15k+/Jahr) so, als würden alle Bilder ungecacht aus Sanity kommen. Unser Konzept hat einen Cloudflare-Layer davor, im Code fertig, nur DNS fehlt. Mit CDN kostet Option 1 rund €1k/Jahr. Zusätzlich rechnet Storming mit 200 MB pro Ausgabe (das ist die Button-Publish-Größe), gemessen sind es 30–40 MB mobil. **Über drei Jahre liegen Option 1 und 3A gleichauf (je ~€8–11k).** Kosten sind damit kein Entscheidungskriterium.

**b) Kirby kann unser Redaktions-Erlebnis abbilden, und Tim findet es besser.** Der komplette Nicolai-Artikel (21 Bausteine, 16 Fotos, DE + EN) lebt in einer lokalen Kirby-Demo. Der Hotspot-Placer war in gut einer Stunde als Kirby-Plugin nachgebaut. Ab Werk besser als Sanity: Texte liegen offen im Artikel statt hinter Overlays, Sprachumschalter, Ausgabe per Drag & Drop sortierbar, Freischaltung per Erscheinungsdatum, Medien-Auswahl über den ganzen Bestand. Die zwei Sanity-Vorteile (Live-Vorschau beim Tippen, Übersetzung als Feld-Paar) hat Tim als unerheblich bewertet: Orientierung im Text ist in Kirby ohnehin gegeben, übersetzt wird wie in InDesign erst DE, dann EN.

**c) Die Abhängigkeit verschwindet mit Kirby nicht, sie wandert.** Sanity ist ein gehosteter Dienst mit Investorengeld und Preisdrift; Kirby ist Software auf dem eigenen Server, kann nicht abgeschaltet werden, Quellcode offen, Sicherheitsupdates für Kirby 5 zugesichert bis Juni 2028. Dafür spielt Storming Updates von Hand ein und verantwortet Server und Backups. **Diese Wartungsstunden fehlen in allen vier Angebots-Optionen.**

## 3. Die vier Optionen

| Option | Stack | Initial | Laufend/Jahr lt. Storming | Korrigiert | Einschätzung |
|---|---|---|---|---|---|
| 1 | Sanity + bestehendes Next.js härten | €5–8k | €5k–15k+ | **~€1k** (mit CDN) | Schnellster Weg, aber Storming kann Sanity nicht |
| 2 | Sanity, Medien bei Timme Hosting | €7–9,5k | €1–2k | – | **Streichen.** Löst ein Problem, das mit CDN nicht existiert, und bricht die Redaktions-UX |
| 3A | Kirby Headless + bestehendes Next.js | €8–13k | €100–300 | + Wartung, + Placer-Nachbau | **Favorit**, wenn die Rückfragen sauber beantwortet werden |
| 3B | Komplett Kirby (Backend + Frontend von Storming) | €10–14k | €100–300 | + ehrliche Neuschätzung | **Zurückgestellt.** Gleichwertig zu 3A, wenn der Reader eine JavaScript-App bleibt und die sieben interaktiven Bausteine 1:1 kommen (Rückfrage 7). Die Wochenzahl im Angebot (Backend + Frontend-Neubau in weniger Zeit als 3A) ist nicht plausibel |

Zur Einordnung von 3A: Der Reader (alles, was Leser sehen) bleibt unser Next.js-Code. Storming tauscht nur den Unterbau: Sanity-Abfragen gegen Kirby-API, Text-Renderer, Bild-Helfer. Das Sanity-Studio mit den Placern fällt weg und wird im Kirby-Panel neu gebaut.

**Zur Einordnung von 3B, und warum PHP nicht die Grenze ist:** Alles, was Leser als Erlebnis wahrnehmen (Wischen, Hotspots, Parallax, Offline, künftig 3D oder Push), ist Browser-Technik und unabhängig davon, ob der Server mit PHP oder Node arbeitet. Die eigentliche Weiche ist die Bauweise des Readers: (1) Kirby liefert Einzelseiten, JavaScript wird obendrauf gestreut, dann wird Wischen zum Seitenwechsel und Offline umständlich, das wäre der alte Baustil und würde das Erlebnis schmälern; (2) Kirby liefert Daten, der Reader ist eine JavaScript-App, dann ist 3B im Kern 3A mit Stormings eigenem Werkzeug statt unserem Next.js, Erlebnis gleichwertig, ein Stack, ein Hoster, kein Node-Hosting nötig. Welche Bauweise Storming meint, steht nicht im Angebot. Zukunftssicher ist die Kombination aus Inhalten als Dateien in Kirby (portabel) und einem Reader als App auf Web-Standards (PWA, Service Worker, Gesten). Das Framework dahinter ist zweitrangig, die Bauweise nicht.

**Die sieben interaktiven Bausteine, die in jeder Option 1:1 kommen müssen:** Swipe-Carousel mit Lazy-Mount (Lösung für den iOS-Speicherabsturz), Interaktives Bike (Hotspots + Geometrie-Umschalter), sortierbare Vergleichstabelle (Handy: Karten), Tester-Slideshow, Custom-Anzeigenmodul (Specialized inkl. iOS-Compositing-Fix), Offline-Speichern einer Ausgabe, Bild-Auslieferung mit srcset + CDN-Host.

## 4. Sanity und Kirby aus Redaktionssicht

| Thema | Sanity (Pilot) | Kirby (Demo) |
|---|---|---|
| Texte bearbeiten | Block anklicken, Overlay | offen im Artikel, wie ein Dokument |
| Sprachen | DE/EN als Feld-Paare im selben Formular | Umschalter, halb so lange Formulare; EN ist Kopie der Baustein-Liste |
| Ausgabe sortieren | Eigenbau nötig | Drag & Drop, Bordmittel |
| Freischaltung zum Termin | Eigenbau nötig | Erscheinungsdatum als Schalter, in der Demo gebaut |
| Placer (Hotspots, Geometrie, Klick-Zonen) | gebaut (React) | Hotspot-Placer als Plugin nachgebaut; Geometrie-Wizard wäre 3–5 Tage |
| Live-Vorschau beim Tippen | ja | nein, Versions-Vergleich nach dem Speichern |
| Medien | globale Mediathek | Dateien beim Artikel, Auswahl über alles per Konfiguration; Filter-Dialog wäre 1–2 Tage |
| Mehrere Personen im selben Artikel | ja | nein, Seite wird gesperrt |
| Inhalte als | Datenbank beim Anbieter, Export als JSON | Textdateien + Fotos in Ordnern |
| Wer betreibt | Sanity + Vercel automatisch | Storming + Timme von Hand |

## 5. Was offen ist

**Rückfragen an Storming (Kurzfassung, Langfassung in `storming-angebot-bewertung.md` §7):**

1. Option 1 mit CDN-Layer neu kalkulieren, Bandbreite mit 30–40 MB/Ausgabe und 21–35k Lesern.
2. Sind die drei visuellen Placer und ein Medien-Filter-Dialog als Kirby-Plugins im 3A-Preis enthalten? Wenn nein, was kosten sie?
3. Welche laufende Betreuung (Updates, Support, Reaktionszeit) ist enthalten, was kostet ein Wartungsvertrag pro Jahr?
4. **Neu:** Wo läuft bei 3A das Next.js-Frontend? Timme Hosting ist ein PHP-Hoster; Node-Hosting, Vercel oder etwas anderes?
5. Ist 3A an eine spätere Migration der Websites von WordPress auf Kirby gekoppelt, und wie sähe „eine Content-Quelle für Website + Magazin" aus?
6. Können Julian und Tim vor der Entscheidung ein Kirby-Panel bei Storming sehen?
7. **Neu, zu 3B:** Ist der Reader eine JavaScript-App, die Kirby als Datenquelle nutzt, oder werden Artikel als einzelne Seiten ausgeliefert? Welches Framework? Abnahmekriterien: Wischen durch die Ausgabe ohne Seitenwechsel, Offline-Speichern, die sieben interaktiven Bausteine aus §3. Bitte den Frontend-Aufwand für 3B damit neu schätzen.

**Intern zu klären:**

- **Blog-Strategie.** Bleibt WordPress, oder sollen die Websites mittelfristig auf Kirby? Das entscheidet, ob 3A strategisch konsistent ist oder nur ein CMS-Wechsel.
- **Betreiber.** Storming als Umsetzungs- und Wartungspartner ist der wahrscheinliche Weg. Wer ist intern Ansprechpartner, wer nimmt ab?
- **Budget-Rahmen.** Initialkosten plus Wartung plus die noch nicht bepreisten Plugins. Ehrliche Hausnummer für Max und Robin: eher €15–20k im ersten Jahr als die €8–13k aus dem Angebot.
- **Julian.** Er hat den Piloten noch nicht offiziell gesehen. Design-Pass und Editor-UX-Abnahme gehören zu ihm.
- **Ausgabenzahl.** Storming rechnet mit 8 Ausgaben/Jahr, unsere Unterlagen sagen ~14. Welche stimmt?

## 6. Vorschlag für die Runde

1. **Option 2 streichen, 3B zurückstellen** bis Rückfrage 7 beantwortet ist.
2. **3A als Arbeitshypothese** unter drei Bedingungen: Placer und Filter-Dialog bepreist, Wartungsvertrag bepreist, Hosting des Next.js-Frontends geklärt. **3B rückt gleichauf**, wenn Storming den Reader als JavaScript-App baut und den Frontend-Aufwand ehrlich neu schätzt; dann entscheidet Wartbarkeit und Hosting, nicht die Wochenzahl.
3. **Rückfragen 1–7 an Storming schicken**, mit der Kirby-Demo als Anschauungsmaterial dafür, welche Redaktionsfunktionen erwartet werden.
4. **Blog-Frage intern vorentscheiden**, bevor Storming antwortet, sonst beantwortet Storming sie mit.
5. **Termin mit Julian** ansetzen, sobald Stormings Antwort da ist: Sanity-Studio und Kirby-Panel mit demselben Artikel nebeneinander.

## 7. Selbst anklicken

| Was | Wo |
|---|---|
| PWA-Pilot (Leser-Sicht) | https://41-magazin.vercel.app · Einstieg über https://41-magazin.vercel.app/pitch |
| Sanity-Studio (heutiges Backend) | https://magazin-41.sanity.studio |
| Kirby-Demo (Backend-Alternative) | lokal auf Tims Mac, `~/Documents/claude code/kirby-test/start.sh`, Login tim@41publishing.com / magazin41 |
| Storming-Angebot | `docs/2026-08-27_41Publishing_Magazin-Plattform_Analyse.pdf` |

## 8. Dokumente

- `docs/storming-angebot-bewertung.md` — Faktencheck des Angebots, Rückfragen, Nachtrag nach der Kirby-Demo
- `docs/kirby-demo.md` — was die Demo zeigt, Unterschiede zu Sanity, Abhängigkeitsfrage
- `docs/skeptiker-review.md` — Adversarial Review des Piloten mit verifizierten Sanity-/Vercel-Preisen
- `docs/image-delivery-spike.md` — Bild-Bandbreite gemessen, Cloudflare-Anleitung
- `docs/zeit-pro-artikel.md` — ~30 min pro Artikel einsprachig, ~45 min bilingual
