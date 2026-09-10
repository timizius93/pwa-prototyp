# Launch-Konzept: Landingpage für die neue Magazin-App

*Lebendiges Dokument, Stand 10.09.2026. Erster Aufschlag Tim + Claude; Julian segnet Design ab. Konzept von Tim freigegeben (10.09.); Design-Canvas komplett und von Tim abgenommen (Struktur/Reihenfolge); Copy vorläufig, Redaktion + Robin Schmitt lesen drüber. **Bau erledigt (10.09.2026):** Route `/willkommen` in `pwa-prototyp/` (DOWNTOWN) + `/willkommen/<slug>` für die drei anderen als Template-Beweis; Details in CLAUDE.md „Nächster Schritt". Nächster Schritt: Gerätetest, echte Inhalte, Julian-Freigabe.*

**Design-Canvas (Schlüssel-Beats, 10.09.):** https://claude.ai/code/artifact/5288dd20-2ff8-4139-95db-8589a386ec92 — Hero (Desktop + iPhone), Beat 1, Install (Desktop + iPhone), Ausblick. Arbeitsdateien im Session-Scratchpad `downtown-launch/`.

## 1. Ausgangslage

- **Die Magazine erscheinen nur digital.** Es gibt kein gedrucktes Heft. Die Ausgabe ist die App. Konsequenz: keine Print-Kanäle (QR-Code, Umschlag), die alte App ist der wichtigste Kanal, weil dort alle heutigen Leser sind.
- **Testlauf mit DOWNTOWN** (kleinstes Magazin), danach ENDURO, E-MOUNTAINBIKE, GRAN FONDO.
- **Alte Button-Publish-App läuft parallel weiter** (alte Ausgaben blieben sonst verloren). In der alten App wird auf die neue Landingpage verlinkt.
- **Kein neuer Name.** Es bleibt „das DOWNTOWN Magazin", jetzt im Browser statt im Store.
- **Genug Zeit.** Teaser-Phase vor dem Launch ist möglich.
- **Gebaut von Tim + Claude**, Julian gibt Design frei. Unabhängig von der CMS-Entscheidung (Kirby/Sanity): reines Frontend.
- **Heutige Seite:** https://downtown-mag.com/magazin/ (WordPress, Storming). Klassische App-Seite: Hero-Claim, Feature-Tabs, Store-Buttons, 3-Schritte-Akkordeon, animierte Zähler (Bewertungen, Ausgaben, Bikes). Diese Seite wird abgelöst bzw. verlinkt auf die neue.

## 2. Die drei Jobs der Seite

1. **Begeistern.** Zeigen, was das Heft im Browser kann, was es im Store nie konnte. Scroll-Story mit echtem Inhalt, keine Mockups.
2. **Installieren.** Es gibt keinen Store-Button mehr. Der Leser muss „Zum Home-Bildschirm" selbst machen. Die Seite führt ihn dahin, geräteabhängig, ohne Umweg. Das ist der wichtigste Beat der Seite.
3. **Messen.** Der DOWNTOWN-Start ist ein Testlauf. Die Seite muss beantworten: Wie viele installieren, über welchen Kanal, wo springen sie ab. Das Wissen steuert die drei anderen Launches.

## 3. Einstiegs-Situationen

**Eine Seite für alle.** Keine Varianten je Herkunft, keine Cookies, keine Personalisierung. Die Herkunft wird nur per UTM gemessen. Die Seite muss trotzdem drei Leser gleichzeitig bedienen:

- **Aus der alten App:** kennt die App, will nichts verlieren, will schnell zum Ziel. Der Link aus der alten App zeigt auf die Sprungmarke `#installieren`, so landet er direkt beim Install-Beat, die Story liegt darüber und lässt sich hochscrollen. Die Beruhigung „alte Ausgaben bleiben in der alten App" steht direkt beim Install-Beat.
- **Von Website oder Newsletter:** kennt DOWNTOWN, hat die App vielleicht nie genutzt. Liest die Story von oben.
- **Von Social:** Kaltkontakt, wenige Sekunden. Der Hero muss allein tragen: Loop, ein Satz, ein Button.

Was das für den Aufbau heißt: Der Install-Button ist als **sticky Pill immer sichtbar** (unten auf Mobile) und springt zum Install-Beat. Wer die Story nicht will, braucht sie nicht. Mehr Unterscheidung braucht es nicht.

## 4. Look & Feel

**Referenz:** Lightship RV (https://styles.refero.design/style/fdcd4cbb-4db6-4138-9cfd-964795f1e1d6). Übersetzt auf DOWNTOWN:

- **Fotografie zuerst.** Vollbild-Landschaften und Produktfotos tragen die Seite, UI-Chrome ist fast unsichtbar. Passt exakt zu DOWNTOWNs Lifestyle-Ton („selbstbewusst, progressiv, neugierig").
- **Hero-Muster von Lightship (Tim: „extrem cool"):** riesige Display-Typo über die volle Breite, davor zwei überlappende, versetzt gestapelte Fotos mit 20-px-Radius, die beim Scrollen leicht gegeneinander wandern. Pill-Navigation schwebt oben.
- **Inhalts-Regel (Tim, 10.09.): Die Seite verkauft das Magazin, nicht die App.** Faustregel 60 % Inhalt (Geschichten, Tests, Bildmaterial), 40 % App-Argumente. Jeder App-Beat zeigt einen echten DOWNTOWN-Inhalt, nie ein abstraktes Feature.
- **Warme, helle Leinwand** (Creme statt Weiß), Schwarz für Text, **eine einzige Akzentfarbe** nur für Buttons, Marker, Highlights: **DOWNTOWN-Lila `#94375B`** (Tim, 10.09.).
- **Eine geometrische Grotesk**, eng gesetzt (negatives Tracking bei Display-Größen), zwei Schnitte: Regular für Text, Bold für Headlines. Schrift = DOWNTOWN-Hausschrift, Julian.
- **Pill-Formen** für Navigation und Buttons, **20 px Radius** auf Fotos, keine Schatten, keine Verläufe.
- **Asymmetrische Collagen** statt starrer Raster, viel Weißraum (~100 px vertikal zwischen Abschnitten).
- **Motion-Regel:** Lightship ist bewusst statisch. Wir ergänzen Scroll-Animation (GSAP ScrollTrigger + Lenis), aber nur dort, wo Bewegung etwas **erklärt** (Heftseite wird lebendig, Hotspot öffnet sich, Größe wechselt). Keine Deko-Parallax auf jedem Bild. `prefers-reduced-motion` wird respektiert: dann statische Endzustände.
- **Template-Gedanke:** Farbe, Logo, Schrift, Beispiel-Artikel, Cover als Tokens. Die drei anderen Magazine werden befüllt, nicht neu gebaut.

## 5. Storyboard (überarbeitet 10.09., inhalts-first)

Jeder Beat = ein Abschnitt. „Pinned" heißt: der Abschnitt bleibt stehen, das Scrollen treibt die Animation. Bildmaterial = echte DOWNTOWN-Fotos (Website-Bestand, für den Bau aus dem Archiv in hoher Auflösung).

### Beat 0: Hero (Lightship-Muster)
- Riesige Typo über die volle Breite: **„Das ist DOWNTOWN."** Davor zwei überlappende Fotos: eine Reportage-Landschaft (z. B. Patagonien) und das aktuelle Cover hochkant. Beim Scrollen wandern die Fotos leicht gegeneinander.
- Darunter ein Satz: „Das Lifestyle-Magazin für Stadt, Rad und alles dazwischen. Jetzt ohne App Store, direkt auf deinem Handy."
- Ein Button: „Aufs Handy holen". Klein: „Kostenlos · Kein Store · Kein Konto".

### Beat 1: Geschichten
- Foto-Collage (asymmetrisch, Lightship-Stil) mit drei, vier echten Storys aus dem Bestand: Patagonien-Pferderennen, Damastmesser-Schmiedekurs, Dachzelt-Test, Coffee Special. Titel als Overlay, Rubrik klein.
- Copy: **„Geschichten, für die man sich Zeit nimmt."**
- Zweck: Kaltkontakte verstehen in drei Sekunden, was DOWNTOWN ist. Für Kenner: Wiedererkennen.

### Beat 2: Ein Magazin. Jedes Gerät. (Kern-Beat, pinned; bis 10.09. „Dreh dein Handy nie wieder")
- **Überarbeitet im Bau (Tim, 10.09.):** „Dreh dein Handy" ist 2026 kein Argument mehr (Leser können auch quer lesen). Die Drehung bleibt als Visualisierung „Seiten-Bild → echter Inhalt", danach verwandelt sich DASSELBE Gerät weiter (Tim-Go 10.09., „Variante A"): es wächst zum Tablet und klappt zum Laptop auf, der Artikel darin ordnet sich live um (Foto wird breiter, Text springt daneben, Tabelle in die zweite Spalte). Drei Geräte nebeneinander war der erste Wurf, Tim: „stylisch, aber kein Wow". Headline „Ein Magazin. Jedes Gerät.", Sub „Echter Text statt Seiten-Bild. Fotos zum Antippen, Tabellen zum Sortieren, auf Handy, Tablet und Laptop. Eine Adresse, kein Store." (vorläufig).
- Das Querformat-zu-Hochformat-Visual bleibt: eine flache Querformat-Seite dreht sich beim Scrollen ins Hochformat und wird zum echten Artikel (echter Text, Hotspot-Marker auf dem Produktfoto, Tabelle).
- Neue Botschaft, aus Lesersicht: **„Dreh dein Handy nie wieder."** Sub: „DOWNTOWN gibt es jetzt hochkant. Echter Text, Fotos zum Antippen, Tabellen zum Sortieren." (Ersetzt „Kein Foto einer Seite mehr", das kein Leser versteht. Der frühere Beat 2 „Hochformat" ist hier aufgegangen.)
- Beispiel-Inhalt: ein echter Test (z. B. LEMMO ZERO Klapprad).

### Beat 3: Tests, die du sortieren kannst (pinned, interaktiv)
- Ein echter Vergleichstest (Dachzelte 18 ½, E-Gravel 9, Hundeanhänger 9): großes Testfoto, daneben die Tabelle, die beim Scrollen einmal nach Preis und einmal nach Gewicht sortiert. Auf Mobile als Karten.
- Copy: **„Deine Reihenfolge, nicht unsere."**

### Beat 4: Was die App sonst kann (kompakt, ein Streifen)
- Drei kurze Spalten statt drei Einzel-Beats: **Offline** („Einmal speichern, überall lesen"), **Zuerst hier** („Tests im Magazin, bevor sie auf der Website stehen", gilt weiterhin, Tim prüft), **Deutsch und Englisch** („One tap"). Dazu eine Zeile: kein Store, kein Download pro Ausgabe, eine Adresse für Handy, Tablet und Laptop.
- Beruhigung für Alt-Nutzer: „Deine alten Ausgaben bleiben in der bisherigen App. Alles Neue findest du hier."
- **Mini-Demos (10.09., Tim: Streifen war „langweilig"):** Jede Karte spielt ihre Funktion oben in einer kleinen Bühne vor, sobald sie ins Bild scrollt: Offline = Download-Balken füllt sich, „Gespeichert", Flugmodus-Schalter kippt an; Zuerst hier = Zeitstrahl mit „Magazin · heute" vor „Website · später"; Deutsch/Englisch = ein DE|EN-Schalter schaltet von selbst um, der Artikeltitel rollt mit. Passt zur Motion-Regel: Bewegung erklärt die Funktion, kein Deko-Effekt.

### Beat 5: Installieren (Sprungmarke `#installieren`)
Geräteabhängig, siehe Abschnitt 6. Schritt-Karten mit echten System-Screenshots.

### Beat 6: Die aktuelle Ausgabe
- Cover #012 „Rein ins Leben" hochkant, Inhaltsverzeichnis als Teaser, „Jetzt lesen" öffnet die Ausgabe im Browser.
- Eine Zeile Beleg: „Seit 20XX · XX Ausgaben · XXX getestete Produkte · kostenlos." (Zahlen von der heutigen Seite übernehmen.)

### Beat 7: Ausblick
- Vier Logos, DOWNTOWN aktiv, die anderen gedimmt: **„DOWNTOWN macht den Anfang."** Optional Newsletter-Feld.

### Beat 8: FAQ (Akkordeon, kurz)
- Kostet das was? Nein. · Brauche ich ein Konto? Nein. · Was passiert mit der alten App? Bleibt, für alte Ausgaben. · Tablet / Laptop? Ja, gleiche Adresse. · Wie viel Speicher braucht eine Ausgabe?

### Abgleich mit der heutigen Seite (downtown-mag.com/magazin)

| Heutiges Argument | Status im neuen Konzept |
|---|---|
| Vorabzugang („vor allen anderen lesen") | **Übernommen** als Beat 6b. Stärkstes inhaltliches Argument, fehlte. |
| Offline lesen | Beat 5, jetzt ohne Download-Zwang pro Ausgabe. |
| Komplett kostenlos | Hero-Subline + FAQ + Beleg-Zeile. |
| Interaktives Lese-Erlebnis, „fürs digitale Format designt" | Die alte Seite behauptet es, unsere zeigt es (Beat 1, 3, 4). Wort „interaktiv" nicht als Claim benutzen, nur vorführen. |
| Deutsch und Englisch | Beat 6. |
| Für Tablets & Smartphones | Beat 7, erweitert um Laptop/Desktop: eine Adresse für alles. |
| Inhalts-Säulen (Tests, Inspiration, Community) | Beat 9, für Kaltkontakte. |
| Zähler (Bewertungen, Ausgaben, Bikes) | Als eine ruhige Beleg-Zeile übernommen; bisherige Store-Bewertungen als Vergangenheitswert. |
| 3-Schritte-Anleitung (Store, Ausgabe laden, lesen) | Ersetzt durch den geräteabhängigen Install-Beat; Schritt „Ausgabe laden" entfällt. |

Neu und nur bei uns: Hochformat, Anfassen (Hotspots, Geometrie), Sortieren, kein Store, kein Download pro Ausgabe, Desktop, Ausblick auf die vier Magazine.

## 6. Install-Flow

| Gerät | Erkennung | Was die Seite zeigt |
|---|---|---|
| iPhone/iPad Safari | User-Agent + kein `standalone` | 3 Schritte mit echten Screenshots: Teilen-Symbol → „Zum Home-Bildschirm" → „Hinzufügen". Hinweis: klappt nur in Safari (nicht in Instagram-/Mail-Browser) → Button „In Safari öffnen". |
| iPhone in anderem Browser (Chrome iOS) | User-Agent | Hinweis + Link, der die Seite in Safari öffnet. |
| Android Chrome | `beforeinstallprompt` gefangen | Ein Button „Installieren", löst den nativen Prompt aus. Fallback: Menü → „App installieren". |
| Desktop | Alles andere | Zwei Wege: QR-Code fürs Handy + „Im Browser lesen"-Button. |
| Schon installiert | `display-mode: standalone` oder `appinstalled`-Event | Kein Install-Beat, stattdessen „Du hast die App schon. Weiterlesen." |

Der Install-Button ist als sticky Pill immer sichtbar und springt zu Beat 8.

## 7. Kanäle & Messung

**Kanäle, die auf die Seite zeigen (alle mit eigenem UTM):**
1. **Alte App (wichtigster Kanal, dort sind alle heutigen Leser):** Hinweis-Seite als erste Seite jeder neuen Ausgabe („DOWNTOWN gibt es jetzt auch ohne Store"), Link auf `#installieren`. Falls Button Publish Push-Nachrichten kann: eine Push zum Launch. Store-Listing-Text ergänzen.
2. **downtown-mag.com:** die heutige /magazin/-Seite wird Verweis oder Redirect; Banner auf der Startseite und unter Artikeln.
3. **Newsletter:** Launch-Mail + Reminder.
4. **Social:** Kurz-Video (Beat 1 als 15-Sekunden-Clip taugt 1:1 als Reel). Link in Bio.
5. **Anzeigen im eigenen Magazin:** eine Vollbild-„Anzeige" in Eigenregie in der alten App und in der neuen, genau der Werbeplatz, den wir sonst verkaufen.

**Messpunkte (Pixel-frei, DSGVO-arm, z. B. Plausible oder eigener Beacon):**
- Seitenaufruf pro Kanal (UTM)
- Scroll-Tiefe pro Beat (welcher Beat verliert Leute)
- Klick auf Install-Button
- **Installation erkannt:** erster Start im `standalone`-Modus sendet einmalig ein Event (Android zusätzlich `appinstalled`)
- „Ausgabe offline gespeichert" (existiert bereits als Aktion im Reader)
- Wiederkehrende Leser nach 7 / 30 Tagen

**Fragen, die der DOWNTOWN-Testlauf beantworten soll:**
- Welcher Kanal bringt Installationen, nicht nur Klicks?
- Wie groß ist der iOS-Abbruch beim Teilen-Schritt? (Entscheidet, wie stark die anderen drei Launches die Anleitung betonen müssen.)
- Bleiben alte-App-Nutzer hängen oder wechseln sie?

## 8. Technik & Ort

- **Ort:** eigene Route in der PWA (z. B. `/willkommen` bzw. `/app`) auf der DOWNTOWN-Domain der neuen App. Vorteil: gleiche Origin wie die App, `beforeinstallprompt` und `standalone`-Erkennung funktionieren direkt, Install-Button und „Jetzt lesen" bleiben in einer Domain. Die WordPress-Seite verweist nur (Storming muss nichts bauen außer einem Link/Redirect).
- **Stack:** Next.js-Route wie `/pitch`, GSAP (ScrollTrigger) + Lenis, alle Assets lokal (kein CDN-Zwang, Offline-robust). Screen-Recordings als WebM/MP4 mit Poster, Video nur muted/autoplay/loop.
- **Reuse:** `PitchIntro` (Beat-Mechanik, Levo-Footage-Stil), Logos in `public/logos/`, Reader-Komponenten für die interaktiven Beats (Hotspots, Tabelle) direkt einbinden statt nachzubauen.
- **Template:** eine Konfiguration pro Magazin (Slug, Farbe, Schrift, Cover, Beispiel-Artikel-Slugs, Copy). DOWNTOWN ist die erste Instanz.
- **Performance-Ziel:** Hero sichtbar < 1,5 s auf Mobile. GSAP/Lenis lazy nach dem Hero laden.
- **Prototyp = Produktionscode (Tim-Frage 10.09.):** Die Seite wird von Anfang an so gebaut, dass sie die echte Landingpage werden kann: Next.js-Route + GSAP ScrollTrigger + Lenis sind Produktions-Bibliotheken, keine Demo-Tools. Portabilität als Regel: Beats als schlichte HTML/CSS-Abschnitte mit GSAP-Timelines, so wenig React-Kopplung wie möglich, damit die Seite bei Option 3A (Kirby Headless + Next.js) direkt weiterlebt und bei 3B (alles Kirby) als Template mit denselben Assets/Skripten portiert werden kann.
- **CMS-Anbindung (Tim-Frage 10.09.): kein eigenes CMS für die Landingpage, aber die ausgaben-abhängigen Teile kommen aus dem Magazin-CMS.** Aufteilung:
  - **Fest im Code (Konfiguration pro Magazin):** Struktur, Beats, Scroll-Mechanik, Copy-Zeilen, Install-Flow, Logo/Akzent/Schrift. Ändert sich selten, ein Edit pro Magazin.
  - **Aus dem Magazin-CMS (heute Sanity, später ggf. Kirby, gleiche API wie die App):** aktuelle Ausgabe (Cover, Titel, Nummer, Inhaltsverzeichnis, „Jetzt lesen"-Link), die vier Story-Kacheln in „Geschichten" (Artikel mit einem Flag „auf der Landingpage zeigen"), die Beleg-Zahlen (Ausgaben zählen sich selbst). So bleibt die Seite mit jeder Ausgabe aktuell, ohne dass jemand die Landingpage anfasst.
  - Optional später: ein kleines Dokument „Landingpage" im CMS für die Copy-Zeilen, falls die Redaktion Texte ohne Deploy ändern will. In Sanity wie in Kirby ein Nachmittag.
- **Prototyp-Stand (gebaut 10.09.):** zieht Ausgabe/Storys aus einer TypeScript-Konfiguration pro Magazin (`pwa-prototyp/lib/launch/configs.ts`, kein DOWNTOWN-Inhalt im CMS); die Felder (`issue`, `stories`) sind so geschnitten, dass sie später gegen die CMS-Abfrage getauscht werden. Scroll-Mechanik liegt framework-frei in `components/launch/motion.ts` (nur DOM + data-Attribute), die Beats sind HTML/CSS in `LaunchPage.tsx` + `launch.css` — beides 1:1 in ein Kirby-Template übertragbar.

## 9. Abhängigkeiten

- **DOWNTOWN-Inhalt in der neuen App.** Die Seite zeigt echte Artikel. Mindestens eine DOWNTOWN-Ausgabe muss im CMS liegen, bevor die Seite final wird. Bis dahin: E-MTB-Pilotinhalt als Platzhalter für den Bau.
- **Domain** der neuen App für DOWNTOWN (Produktions-Thema mit Storming).
- **Julian:** Akzentfarbe, Schrift, Hero-Motiv, Freigabe der Copy-Zeilen.
- **Screen-Recordings** der echten App (hochkant, iPhone) für Hero und Beats.
- **Alte App:** wer pflegt die Hinweis-Seite und den Store-Text ein (GZD?). Externe Links aus einer Seite heraus funktionieren (Tim, 10.09.). Push-Nachrichten vermutlich nicht, Tim lässt es prüfen.
- **Vorabzugang:** gilt die Regel „Magazin vor Website" weiterhin? Sonst Beat 6b streichen.

## 10. Arbeitsplan

1. **Konzept abstimmen** (dieses Dokument, Tim). Copy-Zeilen als Vorschlag, Julian wählt.
2. **Design-Canvas der Schlüssel-Beats** (Hero, Beat 1, Install-Beat, Ausblick) als Artboards zum Anfassen, für die Julian-Freigabe.
3. **Bau der Seite** mit Platzhalter-Inhalt (E-MTB-Pilot), GSAP/Lenis, Install-Flow, Messpunkte.
4. **Geräte-Test:** iPhone Safari, iPhone in Instagram-Browser, Android Chrome, Desktop. Install-Flow auf jedem echt durchspielen.
5. **DOWNTOWN-Inhalt einsetzen**, Recordings drehen, Julian-Feinschliff.
6. **Launch-Timing an eine neue DOWNTOWN-Ausgabe koppeln:** die Ausgabe erscheint am selben Tag in der alten App (mit Hinweis-Seite) und in der neuen. Optional 2 Wochen Teaser vorher (Social + Newsletter: „Bald ohne Store").
7. **Nach 4 Wochen auswerten**, Konzept für ENDURO anpassen.

## 11. Offene Punkte

- Hero-Claim (zwei Vorschläge in Beat 0) → Julian/Tim
- Akzentfarbe + Schrift → Julian
- Analytics-Werkzeug (Plausible vs. eigener Beacon) → mit Storming/Datenschutz klären
- Domain-Struktur pro Magazin → Storming
- Newsletter-Feld im Ausblick: ja/nein, welches Tool
- Wird die heutige /magazin/-Seite auf WordPress ersetzt oder nur verlinkt?
- Zahlen für die Beleg-Zeile (Ausgaben, getestete Produkte, bisherige 5-Sterne-Bewertungen) → Tim
- Copy-Freigabe aller Zeilen → Redaktion + Robin Schmitt (Tim, 10.09.)
- Template-Rollout: pro Magazin eine Konfiguration (Logo, Akzent, Schrift, Hero-Fotos, vier Storys, Test-Beispiel, Cover) — Reihenfolge nach DOWNTOWN offen
