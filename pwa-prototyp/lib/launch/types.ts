// Launch-Landingpage — Konfiguration pro Magazin.
// Alles, was sich zwischen DOWNTOWN / ENDURO / E-MOUNTAINBIKE / GRAN FONDO unterscheidet,
// steht hier als Daten. Struktur, Beats, Scroll-Mechanik und Install-Flow sind für alle gleich
// (siehe docs/launch-konzept.md §4 „Template-Gedanke" und §8 „CMS-Anbindung").
//
// Platzhalter-Konvention: Texte in eckigen Klammern sind sichtbar als vorläufig markiert
// (Tim-Regel). Fotos sind Web-Versionen der Magazin-Websites; Archiv-Originale folgen.

export type Photo = {src: string; alt: string; pos?: string}

export type Story = {
  photo: Photo
  kicker: string
  title: string
  href?: string // Ziel-Artikel in der App (später aus dem CMS); ohne Angabe → aktuelle Ausgabe
}

export type SpecRow = [label: string, value: string]

export type TestRow = {name: string; values: number[]} // Reihenfolge = columns[1..]

export type LaunchConfig = {
  slug: string // Magazin-Slug (wie BRAND_LOGOS / Sanity)
  name: string // „DOWNTOWN"
  accent: string // einzige Akzentfarbe der Seite
  logoPos: string // farbiges Logo für helle Flächen
  logoNeg?: string
  logoHeight?: number // Nav-Logo-Höhe in px (gestapelte Logos brauchen mehr)
  siteUrl: string // heutige Website (Footer)

  hero: {
    lineA: string // „Das ist"
    lineB: string // „DOWNTOWN."
    tagline: string
    photo: Photo // Reportage-Landschaft
    cover: Photo // aktuelles Cover
    note: string // „Kostenlos · Kein Store · Kein Konto"
  }

  stories: {
    kicker: string
    title: string
    text: string
    aside: {lead: string; text: string; link: string}
    items: Story[] // vier Storys: groß, mittel, klein, hochkant
  }

  live: {
    kicker: string
    title: string
    text: string
    before: string // Pill „Bisher: …"
    after: string // Pill „Jetzt: …"
    article: {
      kicker: string
      title: string
      teaser: string
      photo: Photo
      hotspots: {x: number; y: number}[] // Prozent auf dem Foto
      specs: SpecRow[]
    }
  }

  test: {
    kicker: string
    title: string
    text: string
    photo: Photo
    badge: string
    note: string
    columns: {label: string; unit: string}[] // erste Spalte = Produkt, danach numerisch
    rows: TestRow[]
    scrollSort: [number, number] // welche Spalten (Index in values) beim Scrollen nacheinander sortiert werden
  }

  app: {
    kicker: string
    title: string
    // kind = welche Mini-Demo die Karte oben spielt (motion.ts, Beat 4)
    cards: {kind: 'offline' | 'first' | 'lang'; title: string; text: string}[]
    demo: {
      offline: {issue: string; mb: number; toggle: string; done: string} // Download-Zeile + Flugmodus-Schalter
      first: {a: [string, string]; b: [string, string]} // Zeitstrahl: [Ort, Zeitpunkt]
      lang: {de: [string, string]; en: [string, string]} // [Rubrik, Titel] in beiden Sprachen
    }
    line: string
    oldAppLabel: string
    oldAppText: string
  }

  install: {
    title: string
    subMobile: string
    subDesktop: string
    kickerIos: string
    kickerAndroid: string
    kickerDesktop: string
    kickerOther: string
    installedTitle: string
    installedText: string
    readLabel: string // „Erst mal im Browser lesen"
    readUrl: string
    readNote: string
  }

  issue: {
    kicker: string // „Aktuelle Ausgabe · #012 · September 2026"
    title: string
    cover: Photo
    coverNote?: string
    toc: {title: string; rubrik: string; href?: string}[] // href = Ziel-Artikel in der App; ohne → readUrl
    more: string
    readLabel: string
    readUrl: string
    readNote: string
    proof: string
  }

  outlook: {
    kicker: string
    title: string
    text: string
  }

  faq: {q: string; a: string}[]
}
