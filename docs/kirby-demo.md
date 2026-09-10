# Kirby-Demo — Redaktions-Erlebnis am eigenen Inhalt

> **Stand:** 02.09.2026 · Anlass: Stormings Kirby-Vorschlag (`storming-angebot-bewertung.md`)
> **Frage:** Bekommen wir in Kirby das gleiche Arbeitserlebnis wie im Sanity-Studio, oder ein besseres?
> **Aufbau:** `~/Documents/claude code/kirby-test/` (außerhalb des Repos), Start mit `./start.sh`, Login `tim@41publishing.com / magazin41`.
> Kirby 5.5.3, lokal mit PHP 8, ohne Lizenz (zum Testen erlaubt).

---

## 0. Kurzfassung

Der Nicolai-Artikel lebt jetzt komplett in einem Kirby-Panel: 21 Bausteine, 16 Fotos, DE + EN, Hotspot-Placer, Ausgaben-Sortierung. **Kirby kann das Arbeitserlebnis des Piloten abbilden.** In drei Punkten ist es ab Werk sogar besser (Sprachumschalter, Drag-Sortierung der Ausgabe, Versions-Vergleich), in zwei Punkten dauerhaft schwächer (keine Live-Vorschau beim Tippen, Übersetzung als Kopie statt als Feld-Paar). Der Hotspot-Placer war in gut einer Stunde als Kirby-Plugin gebaut und speichert sauber.

**Empfehlung für den Editor-UX-Termin:** Tim und Julian klicken beide Panels mit demselben Artikel durch. Die Entscheidung sollte an den zwei Punkten unter §3 hängen, nicht an den Bausteinen, die sind gleichwertig.

---

## 1. Was die Demo zeigt

| Bereich | Umsetzung in Kirby |
|---|---|
| Hierarchie | 41 Publishing → E-MOUNTAINBIKE → Ausgabe #042 → Artikel / Anzeigen. Identisch zum Piloten. |
| Ausgabe | **Eine gemischte Liste** aus Artikeln und Anzeigen, per Drag & Drop sortierbar. Bordmittel, kein Plugin. Genau das, was wir in Sanity als „später bauen, ½ Tag" notiert hatten. Entwürfe stehen in einer zweiten Liste darunter. |
| Bausteine | 11 Block-Typen als Blueprint-YAML: Titelseite, Fließtext, Vollbild-Foto, Foto-Raster, Interaktives Bike, Zitat, Tuning-Tipp, Hervorhebung, Vergleichstabelle, Fazit, Call-to-Action. Gruppiert wie im Studio (Layout / Text / Test-Bausteine). Felder werden **direkt im Block** bearbeitet, nicht in einem Seiten-Dialog. |
| Fotos | Liegen physisch beim Artikel (Tab „Fotos"), Cover bei der Ausgabe, Logo beim Magazin. **Kein zentraler Medienpool ab Werk**, aber jedes Bild-Feld ist per `query` so konfigurierbar, dass es den gesamten Bildbestand anbietet (in der Demo seit 03.09. so: `site.index.files`, mit Suche). Ein Foto aus dem Nicolai-Artikel lässt sich damit im Motoren-Artikel referenzieren, ohne es erneut hochzuladen; es bleibt an seinem Ursprungsort. Upload landet weiter beim eigenen Artikel. **Tims Einwand (03.09.): Alles-Liste + nur Suchfeld ist bei vielen Bildern unhandlich.** Drei Stufen: (1) per Konfiguration die Reihenfolge steuern, eigene Artikelfotos zuerst, dann der Rest (`page.images.add(site.index.images.not(page.images))`, in der Demo aktiv) plus Artikelname als Zeile unter dem Dateinamen (`info: "{{ file.parent.title }}"`); (2) per Konfiguration den Umfang begrenzen, etwa nur aktuelle Ausgabe + zentraler Pool; (3) echter Filter-Umschalter im Dialog („Dieser Artikel / Diese Ausgabe / Alle") = eigenes Feld-Plugin mit eigenem Auswahl-Dialog, Kirby sieht Custom-Dialogs vor, Aufwand 1–2 Tage. Empfohlenes Mischmodell: Artikelfotos beim Artikel, Cover bei der Ausgabe, Logos/Siegel/Badges in einem zentralen Pool, Tester-Porträts bei Personen-Seiten. Grenze: Der Hotspot-Placer bietet aktuell nur die eigenen Artikel-Fotos an (Plugin-Detail, erweiterbar). Kirby rechnet Größen serverseitig. |
| Hotspot-Placer | Eigenes Feld `hotspots`: Foto wählen, aufs Foto klicken, Marker ziehen, Liste synchron mit Nummern, Detail-Text + Detail-Foto, „Groß bearbeiten"-Vollbild. Getestet: Setzen, Ziehen, Speichern, Verwerfen. |
| Sprachen | DE | EN als Umschalter oben rechts. Nicht-übersetzbare Felder (Fotos, Zahlen, Rubrik) sind einmal gepflegt. |
| Vorschau | Kirby 5 zeigt „Neueste Version" neben „Geänderte Version" im Panel, plus Link zur echten Seite. |
| Anzeigen | Zwei Modi wie im Piloten: Standard (Bilder + Klick-Zonen-Tabelle) / Custom-Modul (Komponenten-Name). |
| Veröffentlichung einer Ausgabe (Tims Frage, 03.09.) | Kirby hat **keinen eingebauten Zeitplaner**. Übliches Muster, in der Demo gebaut: das **Erscheinungsdatum der Ausgabe ist der Schalter**. Alle Artikel und Anzeigen werden im Panel fertig gemacht und auf „In der Ausgabe" gesetzt; die Ausgabe selbst ist für Leser unsichtbar (404, nicht im Regal), bis das Datum erreicht ist. Eingeloggte Redakteure sehen die Vorschau trotzdem. Demo: #042 online, **#043 „Shifting the Focus" mit Datum 15.10.2026 vorbereitet, aber unsichtbar**. Umsetzung: `site/models/issue.php` (`isReleased()`), `site/snippets/guard.php`, Regal filtert. Für den Headless-Reader (Option 3A) macht dasselbe die API-Abfrage. **Zu beachten:** Seiten-Cache und CDN müssen zum Termin geleert werden (Cron oder Cache-Regel), sonst hängt die alte Regal-Ansicht nach. Alternative für den Notfall: Ausgabe als Entwurf halten und am Termin von Hand auf „gelistet" setzen. |

Ein Mini-Frontend (PHP-Templates) rendert die Bausteine, nur damit die Vorschau etwas zeigt. Das ist **nicht** der Reader und sagt nichts über Option 3A/3B aus.

---

## 2. Aufwand, ehrlich

| Teil | Zeit | Anmerkung |
|---|---|---|
| Struktur + 11 Bausteine als Blueprints | ~1 h | Reines YAML, kein Code. Deutlich schneller als die Sanity-Schema-Dateien. |
| Hotspot-Placer als Plugin | ~1 h | ~250 Zeilen Vue-Template + CSS, **ohne Build-Schritt**. Kein Code aus dem Sanity-Placer übernommen, nur die Idee. |
| Inhalt aus Sanity übernehmen | ~1 h | Skript, das Sanity-Blocks in Kirby-Blocks umschreibt. Zeigt: Migration Sanity → Kirby ist mechanisch, kein Neuschreiben. |
| Frontend-Stubs + Test | ~1 h | |

Geometrie-Wizard und Klick-Zonen-Placer sind **nicht** gebaut. Der Hotspot-Placer zeigt, dass der Weg funktioniert; der Wizard wäre nach demselben Muster 3 bis 5 Tage.

---

## 3. Die zwei Punkte, die dauerhaft anders bleiben

**a) Live-Vorschau beim Tippen.** Sanity Presentation: Studio links, echter Reader rechts, jeder Tastendruck erscheint sofort. Kirby: Änderungen speichern, dann Vorschau-Ansicht öffnen (Versions-Vergleich ist gut gemacht, aber ein eigener Schritt). Ein echtes Side-by-side mit Sofort-Refresh ist in Kirby Zusatzarbeit, nicht Bordmittel. **Das ist der spürbarste Unterschied im Alltag.** Wer beim Schreiben ständig aufs Ergebnis schaut, merkt es bei jedem Artikel. Wer erst schreibt und dann prüft, merkt es kaum.

**b) Übersetzung.** Sanity-Pilot: ein Artikel, jedes Textfeld hat DE und EN nebeneinander, die Baustein-Reihenfolge existiert einmal. Kirby: EN ist eine **Kopie der Baustein-Liste** in eigener Datei. Fügt man in DE ein Foto-Raster ein, fehlt es in EN, bis man es dort auch einfügt. Fotos selbst sind geteilt, Zahlenfelder auch. Für den Workflow „DE fertig, dann EN übersetzen" funktioniert das gut. Für „beide Sprachen parallel pflegen" ist Sanitys Modell besser. Kirby-Plugins, die Blöcke zwischen Sprachen synchron halten, existieren, sind aber Drittanbieter.

**Mechanik im Detail (im Kirby-Code verifiziert, `Content/Version.php`):** Die EN-Ansicht ist DE-Inhalt plus EN-Inhalt, gemergt **pro Feld**. Solange die Bausteine in EN nie gespeichert wurden, zeigt der EN-Tab alle DE-Bausteine mit deutschen Texten. Beim ersten Speichern in EN wird die komplette Baustein-Liste als eigene Kopie geschrieben. **Achtung: „erstes Speichern in EN" heißt jedes Speichern, auch wenn man nur den EN-Titel oder Teaser anfasst.** Kirby schreibt beim Speichern einer Sprache immer alle übersetzbaren Felder der Seite, die Bausteine inklusive. (Tim ist beim Test am 03.09. genau darüber gestolpert: Der Seed hatte in EN nur Titel + Teaser gesetzt, damit war der Body schon eine Kopie, ein neuer DE-Block erschien in EN nicht.) Regel für die Redaktion: **In EN erst etwas speichern, wenn die DE-Struktur fertig ist.** Ab dann laufen DE und EN getrennt: neue Bausteine, Umsortieren oder Foto-Tausch in DE müssen in EN von Hand nachgezogen werden. Fotos, Rubrik, Kiosk-Bild und Zahlen (`translate: false`) kommen immer aus DE. Im Sprach-Menü lässt sich eine Übersetzung löschen, dann fällt EN wieder komplett auf DE zurück (EN-Texte sind dann weg). Ein Kommentar im Kirby-Code kündigt an, dass dieser Fallback in einer künftigen Version wegfallen soll, dann wäre EN von Anfang an eine eigene Kopie.

**Tims Einordnung (03.09.):** Beides kein Nachteil. Die Live-Vorschau war in Sanity nur wichtig, weil man sich in langen Texten sonst nicht orientieren konnte; in Kirby sieht man Text und Reihenfolge direkt. Übersetzung läuft auch in InDesign heute erst DE, dann EN. **Damit ist die Editor-UX-Frage aus Redaktionssicht zugunsten Kirby beantwortet.**

---

## 4. Wo Kirby ab Werk besser ist

- **Alle Texte liegen offen im Artikel (Tims Beobachtung, 03.09.).** In Kirby steht der Fließtext direkt im Baustein, man scrollt durch den ganzen Artikel wie durch ein Dokument und sieht sofort, in welchem Abschnitt man ist. In Sanity muss jeder Textblock erst angeklickt werden und öffnet sich in einem Overlay. Das ist im Sanity-Studio Standardverhalten für Array-Bausteine und nur mit eigenen Input-Komponenten zu ändern, also Aufwand statt Bordmittel. **Tim findet das Kirby-Panel deshalb insgesamt angenehmer.**
- **Sprachumschalter** im Panel statt Feld-Paare im Formular. Die Formulare sind halb so lang.
- **Drag-Sortierung der Ausgabe** inklusive Anzeigen. In Sanity nur mit Eigenbau.
- **Versions-Vergleich** vor dem Veröffentlichen (links alt, rechts neu, gleiche Scrollposition).
- **Inhalte als Dateien.** Jeder Artikel ist ein Ordner mit Textdateien und Fotos. Git-versionierbar, Backup per Kopie, kein Export-Format.
- **Bausteine in YAML.** Ein neuer Block-Typ ist eine Datei mit 20 Zeilen, kein TypeScript.

## 5. Wo Sanity ab Werk besser ist

- **Live-Vorschau** (§3a).
- **Übersetzungsmodell** für parallele Pflege (§3b).
- **Gleichzeitiges Arbeiten** mehrerer Personen im selben Artikel. Kirby sperrt die Seite für andere.
- **Bild-Transformationen on-the-fly** (srcset-Leiter aus der URL). Kirby rechnet Thumbs auf dem Server, das ist okay, braucht aber einen PHP-Host und Speicherplatz.
- **Referenzen** (Tester-Carousel zieht Personen-Dokumente). In Kirby über Seiten-Felder machbar, in der Demo nicht gebaut.

---

## 6. Für die Entscheidung

Die Bausteine, Placer und die Ausgaben-Struktur sind in beiden Systemen gleichwertig herstellbar. Die Frage an Storming bleibt, ob sie die Placer im 3A-Preis haben (Rückfrage 3). Die Frage an Tim und Julian ist §3: Wie wichtig ist Live-Vorschau beim Tippen, und wie wird übersetzt? Wer beides mit „unwichtig / nacheinander" beantwortet, verliert mit Kirby nichts und gewinnt Betreiber-Nähe zu Storming. Wer „wichtig / parallel" sagt, sollte auf Sanity bestehen und Storming die Einarbeitung zumuten.

---

## 7. Abhängigkeit und Langzeit-Risiko (Tims Frage, 02.09.)

**Ausfall-Szenario:** Sanity ist ein gehosteter Dienst, Einstellung oder Preisänderung trifft sofort (Studio weg, Umzug unter Zeitdruck; Export sauber möglich). Kirby läuft auf dem eigenen Server weiter, Quellcode offen auf GitHub, Inhalte als Textdateien + Fotos. Nichts kann abgeschaltet werden.

**Stand Kirby (Sept. 2026):** Content Folder GmbH & Co. KG, Neckargemünd, unter 10 Leute, seit 2012, bootstrapped (Lizenzen, keine Investoren). Sicherheitsupdates: Kirby 4 bis 28.11.2026, Kirby 5 bis 24.06.2028, Kirby 6 geplant H2 2026. Monatlicher Sicherheits-Release-Rhythmus, kritische Lücken außer der Reihe.

**Die Abhängigkeit wandert, sie verschwindet nicht:** (1) Sicherheitsupdates spielt Storming von Hand ein (Wartungsstunden fehlen in allen vier Angebots-Optionen, Rückfrage 5); (2) Major-Versionen (Kirby 6) können eigene Panel-Felder wie den Hotspot-Placer treffen, YAML-Bausteine meist nicht; (3) PHP/Hoster/Backups liegen bei Storming + Timme statt bei einem Managed-Dienst.

Quellen: [endoflife.date/kirby](https://endoflife.date/kirby), [getkirby.com/security](https://getkirby.com/security), [getkirby.com/new-company](https://getkirby.com/new-company), [getkirby.com/buy](https://getkirby.com/buy)
