# Shot-Liste — Studio-Pflege-Video (~80 Sek.)

Ziel: 6 kurze Screen-Recordings. Ich (Claude) übernehme danach Schnitt, Text-Einblendungen, Voiceover und Montage. **Lieber jeden Clip 10–20 Sek. länger aufnehmen als nötig — geschnitten wird später.**

## Setup (einmalig, ~5 Min)

- Studio + Reader lokal starten: `cd sanity-studio && npm run dev` (Port 3333) und `cd pwa-prototyp && npm run dev` (Port 3000).
- Im Studio den **Presentation-Tab** öffnen (Studio links, Reader rechts — das ist unser Splitscreen, keine Bastelei nötig).
- **QuickTime → Neue Bildschirmaufnahme**, ganzer Bildschirm. Vorher: Dock automatisch ausblenden, Benachrichtigungen aus (Fokus-Modus), Browser-Vollbild.
- Maus **langsam und bewusst** führen, nach jeder Aktion 1–2 Sek. stillhalten. Kein Hektik-Klicken — Ruhe wirkt souveräner und ich kann besser schneiden.
- ⚠️ **Pitch-Schutz:** Jede Inhalts-Änderung im Studio direkt im selben Clip wieder rückgängig machen (Wort zurücktippen, Test-Hotspot löschen, Baustein zurückschieben). Studio-Edits erzeugen Drafts, die der Reader live zeigt — nach dem Dreh kurz prüfen, dass alles wieder im Original-Zustand ist.

## Die Clips

### Clip 1 — PWA pur (für Szene 1) · am iPhone
- iOS-Bildschirmaufnahme (Kontrollzentrum) auf deinem iPhone, PWA öffnen.
- Ablauf: Nicolai-Artikel mit Cover-Hero → langsam scrollen → zurück zum Kiosk oder direkt im Carousel: **2–3 Artikel durchswipen** → beim Nicolai stoppen → **einen +-Hotspot antippen**, Popup 2 Sek. offen lassen, schließen.
- Hochformat ist okay — ich setze das iPhone-Video zentriert vor einen unscharfen Hintergrund.

### Clip 2 — entfällt
Der Übergang „PWA schrumpft, Studio schiebt sich rein" entsteht im Schnitt aus Clip 1 + Clip 3. Nichts aufzunehmen.

### Clip 3 — Tippen & live sehen (Kern-Clip!) · Presentation-Tab
- Artikel: „Ecoismus statt Extremismus" (oder Nicolai).
- Ablauf: In ein **Überschriften-Feld** klicken → ein Wort sichtbar umtippen → rechts aktualisiert sich der Reader → 2 Sek. wirken lassen → **Wort wieder zurücktippen** (bleibt im Clip, ist sogar charmant).
- Danach: zu einem **Foto-Grid** scrollen → in ein `caption`-Feld eine Bildunterschrift tippen → rechts erscheint die Überblendung → Caption wieder leeren (falls vorher leer war).
- Dieser Clip trägt die „Echtzeit. Kein Schnitt."-Einblendung — **ein durchgehender Take**, keine Pausen nötig, aber nicht rausschneiden-müssen wäre ideal.

### Clip 4 — Bausteine (Szene 4) · Studio, Body-Liste
- Im selben Artikel die Baustein-Liste zeigen.
- Ablauf: Einen Block (z. B. ein Zitat oder Foto) **per Drag & Drop eine Position verschieben** → rechts sortiert sich der Artikel um → Block **wieder zurückschieben**.
- Danach: **„+ Add item"** klicken, das Baustein-Menü (Zitat, Foto-Grid, Vergleichstabelle, Hervorhebung …) 2–3 Sek. offen zeigen, wieder schließen (nichts einfügen).

### Clip 5 — Hotspot-Placer + Sprach-Toggle (Szene 5)
- **5a:** Im Nicolai-Artikel den `interactiveBike`-Baustein öffnen → **aufs Bike-Foto klicken** → große Bearbeitungs-Bühne → **einen neuen Hotspot aufs Foto klicken**, kurzen Text eintippen → Bühne schließen → rechts im Reader den neuen Marker zeigen → **Hotspot wieder löschen** (× auf dem Marker).
- **5b:** Im Reader (Desktop oder iPhone): **DE|EN-Toggle** in der Artikel-Topbar tippen → Seite springt auf Englisch → 2 Sek. → zurück auf DE.

### Clip 6 — Highlight-Feuerwerk (Szene 6) · mehrere Mini-Clips okay
Je 5–8 Sek., einzeln aufnehmen ist völlig fein:
- Cover-Hero-Scroll (INSTINCTIV oder Nicolai)
- **Vergleichstabelle sortieren** (Motoren-VT, Spaltenkopf klicken, Pfeil dreht)
- Award-Box ins Bild scrollen
- Kiosk: **„Ausgabe offline speichern"**-Button (nur zeigen/antippen)
- `/magazine`-Regal mit den vier Logos (Schlussbild)

## Abgabe

Alle Clips (QuickTime `.mov` / iPhone-Videos) in einen Ordner legen, z. B. `~/Desktop/video-rohmaterial/`, und mir den Pfad nennen. Ich übernehme ab da: Schnitt aufs Voiceover, Einblendungen, Übergänge, Musik-Sync, Export.
