import type {LaunchConfig} from './types'
import {sharedCopy} from './shared'

// --- DOWNTOWN: erste Instanz (Testlauf), Referenz für die anderen drei ---------------------
// Fotos: Web-Versionen von downtown-mag.com als Stellvertreter (Archiv-Originale folgen).
const downtown: LaunchConfig = {
  slug: 'downtown',
  name: 'DOWNTOWN',
  accent: '#94375B',
  logoPos: '/logos/downtown-pos.png',
  logoNeg: '/logos/downtown-neg.png',
  logoHeight: 18,
  siteUrl: 'https://downtown-mag.com',

  hero: {
    lineA: 'Das ist',
    lineB: 'DOWNTOWN.',
    tagline: 'Das Lifestyle-Magazin für Stadt, Rad und alles dazwischen. Jetzt ohne App Store, direkt auf deinem Handy.',
    photo: {src: '/launch/downtown/patagonien.jpg', alt: 'Reiter beim Pass of Tears in Patagonien'},
    cover: {src: '/launch/downtown/cover012.jpg', alt: 'DOWNTOWN Ausgabe #012 „Rein ins Leben"'},
    note: 'Kostenlos · Kein Store · Kein Konto',
  },

  stories: {
    kicker: 'Was drin ist',
    title: 'Geschichten, für die man sich Zeit nimmt.',
    text: 'Reportagen aus Patagonien, Schmiedekurse, Dachzelte, Espressomaschinen, Lastenräder. Ehrlich getestet, schön erzählt.',
    aside: {
      lead: 'Fahrzeit ist Lebenszeit.',
      text: 'Urban Mobility, Outdoor, Good Life. Jede Ausgabe ein Buch fürs Wochenende.',
      link: 'Aktuelle Ausgabe lesen',
    },
    items: [
      {
        photo: {src: '/launch/downtown/patagonien.jpg', alt: 'Pferderennen in Patagonien'},
        kicker: 'Reportage · Patagonien',
        title: 'Als Anfänger beim härtesten Pferderennen der Welt',
      },
      {
        photo: {src: '/launch/downtown/messer.jpg', alt: 'Damastmesser schmieden'},
        kicker: 'Reportage · Handwerk',
        title: '18 Stunden Aufmerksamkeit: ein Damastmesser schmieden',
      },
      {
        photo: {src: '/launch/downtown/burley.jpg', alt: 'Burley Hopper Lastenanhänger'},
        kicker: 'Test · Familie',
        title: 'Burley Hopper: vom Lastenanhänger zum Bollerwagen',
      },
      {
        photo: {src: '/launch/downtown/lemmo.jpg', alt: 'LEMMO ZERO Klapprad', pos: '60% 50%'},
        kicker: 'Test · Urban',
        title: 'LEMMO ZERO: Less is more?',
      },
    ],
  },

  live: {
    kicker: 'Die neue App',
    title: 'Ein Magazin.\nJedes Gerät.',
    text: 'Echter Text statt Seiten-Bild. Fotos zum Antippen, Tabellen zum Sortieren, auf Handy, Tablet und Laptop. Eine Adresse, kein Store.',
    before: 'Bisher: Handy drehen, Seite als Bild, zoomen',
    after: 'Jetzt: echter Inhalt, auf jedem Bildschirm',
    article: {
      kicker: 'Test · Klapprad',
      title: 'Less is more? Das LEMMO ZERO im Test',
      teaser: 'Ein Klapprad aus Carbon für die Stadt. [Teaser-Absatz aus dem echten Test]',
      photo: {src: '/launch/downtown/lemmo.jpg', alt: 'LEMMO ZERO', pos: '55% 50%'},
      hotspots: [
        {x: 45, y: 72},
        {x: 63, y: 58},
        {x: 84, y: 79},
      ],
      specs: [
        ['Gewicht', '[kg]'],
        ['Preis', '[€]'],
        ['Faltmaß', '[cm]'],
      ],
    },
  },

  test: {
    kicker: 'Ehrlich getestet',
    title: 'Deine Reihenfolge,\nnicht unsere.',
    text: 'Welche Fahrradtasche passt auf deinen Gepäckträger? Tipp auf Preis, Volumen oder Gewicht, und die Tabelle sortiert sich um.',
    photo: {src: '/launch/downtown/tasche.jpg', alt: 'Fahrradtaschen im Vergleichstest'},
    badge: 'Vergleichstest',
    note: 'Beim Scrollen sortiert die Tabelle einmal nach Preis, dann nach Gewicht. [Werte sind Platzhalter, echte Daten aus dem Test folgen.]',
    columns: [
      {label: 'Tasche', unit: ''},
      {label: 'Preis', unit: '€'},
      {label: 'Volumen', unit: 'l'},
      {label: 'Gewicht', unit: 'g'},
    ],
    rows: [
      {name: '[Tasche A]', values: [149, 25, 1180]},
      {name: '[Tasche B]', values: [89, 20, 940]},
      {name: '[Tasche C]', values: [199, 27, 1320]},
      {name: '[Tasche D]', values: [119, 18, 760]},
      {name: '[Tasche E]', values: [169, 22, 1050]},
    ],
    scrollSort: [0, 2],
  },

  issue: {
    kicker: 'Aktuelle Ausgabe · #012 · September 2026',
    title: 'Rein ins Leben.',
    cover: {src: '/launch/downtown/cover012.jpg', alt: 'DOWNTOWN #012 Rein ins Leben'},
    coverNote: 'Cover im Hochformat folgt mit der ersten Ausgabe in der neuen App.',
    toc: [
      {title: '[Artikel 1 aus #012]', rubrik: '[Rubrik]'},
      {title: '[Artikel 2 aus #012]', rubrik: '[Rubrik]'},
      {title: '[Artikel 3 aus #012]', rubrik: '[Rubrik]'},
      {title: '[Artikel 4 aus #012]', rubrik: '[Rubrik]'},
    ],
    more: 'und [XX] weitere Artikel',
    readLabel: 'Jetzt lesen',
    readUrl: '/',
    readNote: 'Direkt im Browser, auch ohne Installation. [Prototyp: öffnet den E-MTB-Piloten]',
    proof: 'Seit [JAHR] · [XX] Ausgaben · [XXX] getestete Produkte · kostenlos',
  },

  ...sharedCopy('DOWNTOWN'),
}

// --- Die anderen drei: gleiche Seite, andere Tokens ------------------------------------------
// Akzente vorläufig aus den Logos gezogen (Julian entscheidet). Storys/Test-Beat sind bewusst
// noch DOWNTOWN-Platzhalter, bis die Redaktionen ihre vier Storys + ein Test-Beispiel nennen.
function variant(
  base: LaunchConfig,
  o: Pick<LaunchConfig, 'slug' | 'name' | 'accent' | 'logoPos' | 'logoNeg' | 'logoHeight' | 'siteUrl'> & {
    tagline: string
    photo: LaunchConfig['hero']['photo']
    cover: LaunchConfig['hero']['cover']
    issueKicker: string
    issueTitle: string
  },
): LaunchConfig {
  return {
    ...base,
    ...o,
    hero: {...base.hero, lineB: `${o.name}.`, tagline: o.tagline, photo: o.photo, cover: o.cover},
    stories: {
      ...base.stories,
      text: '[Vier Storys aus dem aktuellen Bestand — nennt die Redaktion]',
      items: base.stories.items.map((s, i) => ({
        ...s,
        photo: i === 0 ? o.photo : s.photo,
        kicker: `[Rubrik ${i + 1}]`,
        title: `[Story ${i + 1} aus ${o.name}]`,
      })),
    },
    live: {...base.live, text: base.live.text.replace('DOWNTOWN', o.name)},
    issue: {
      ...base.issue,
      kicker: o.issueKicker,
      title: o.issueTitle,
      cover: o.cover,
      toc: base.issue.toc.map((t, i) => ({title: `[Artikel ${i + 1} aus der Ausgabe]`, rubrik: t.rubrik})),
    },
    ...sharedCopy(o.name),
  }
}

const enduro = variant(downtown, {
  slug: 'enduro',
  name: 'ENDURO',
  accent: '#2493D1',
  logoPos: '/logos/enduro-pos.png',
  logoNeg: '/logos/enduro-neg.png',
  logoHeight: 22,
  siteUrl: 'https://enduro-mtb.com',
  tagline: 'Das Mountainbike-Magazin für Trail und Enduro. Ehrliche Tests, große Vergleiche, echte Geschichten. Jetzt ohne App Store, direkt auf deinem Handy.',
  photo: {src: '/launch/enduro/story.jpg', alt: 'Enduro World Cup, Insider-Story'},
  cover: {src: '/launch/enduro/cover.jpg', alt: 'ENDURO Ausgabe #068 „Zieh durch!"'},
  issueKicker: 'Aktuelle Ausgabe · #068',
  issueTitle: 'Zieh durch!',
})

const emtb = variant(downtown, {
  slug: 'emtb',
  name: 'E-MOUNTAINBIKE',
  accent: '#1FA77A',
  logoPos: '/logos/emtb-pos.png',
  logoNeg: '/logos/emtb-neg.png',
  logoHeight: 22,
  siteUrl: 'https://ebike-mtb.com',
  tagline: 'Das führende E-Mountainbike-Magazin. Riesige Vergleichstests, Motoren, Know-how. Jetzt ohne App Store, direkt auf deinem Handy.',
  photo: {src: '/launch/emtb/story.jpg', alt: 'Overnighter mit dem E-MTB'},
  cover: {src: '/launch/emtb/cover.jpg', alt: 'E-MOUNTAINBIKE Ausgabe #044'},
  issueKicker: 'Aktuelle Ausgabe · #044',
  issueTitle: '[Titel der Ausgabe]',
})

const granfondo = variant(downtown, {
  slug: 'granfondo',
  name: 'GRAN FONDO',
  accent: '#E23A1B',
  logoPos: '/logos/granfondo-pos.png',
  logoNeg: '/logos/granfondo-neg.png',
  logoHeight: 44,
  siteUrl: 'https://granfondo-cycling.com',
  tagline: 'Das Magazin für Rennrad, Gravel und Abenteuer. Journalistische Tiefe, große Gruppentests, weite Wege. Jetzt ohne App Store, direkt auf deinem Handy.',
  photo: {src: '/launch/granfondo/story.jpg', alt: 'Gravel-Bike-Test 2026'},
  cover: {src: '/launch/granfondo/cover.jpg', alt: 'GRAN FONDO Ausgabe #033'},
  issueKicker: 'Aktuelle Ausgabe · #033',
  issueTitle: '[Titel der Ausgabe]',
})

export const LAUNCH_CONFIGS: Record<string, LaunchConfig> = {downtown, enduro, emtb, granfondo}
export const LAUNCH_DEFAULT = downtown

// Reihenfolge + Logos für den Ausblick-Beat (DOWNTOWN aktiv, Rest gedimmt).
export const LAUNCH_ORDER = ['downtown', 'enduro', 'emtb', 'granfondo'] as const
