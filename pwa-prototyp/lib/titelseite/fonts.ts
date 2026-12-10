import {
  Barlow_Condensed,
  DM_Serif_Display,
  Instrument_Sans,
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
} from 'next/font/google'

// Schriften des Titelseiten-Prototyps. Alles Stellvertreter: Die Hausschriften laut
// 41-Styleguide sind DIN Pro / DIN Engschrift (keine freien Webfonts). Gemeinsam für alle
// Magazine: Grotesk + Mono. Je Magazin eine eigene Schrift für die große Überschrift.
export const sans = Instrument_Sans({subsets: ['latin'], weight: ['400', '500', '600'], variable: '--ts-sans', display: 'swap'})
export const mono = JetBrains_Mono({subsets: ['latin'], weight: ['500'], variable: '--ts-mono', display: 'swap'})
export const dtDisplay = DM_Serif_Display({subsets: ['latin'], weight: ['400'], variable: '--ts-d-downtown', display: 'swap'})
export const enDisplay = Barlow_Condensed({subsets: ['latin'], weight: ['800'], style: ['italic'], variable: '--ts-d-enduro', display: 'swap'})
export const emDisplay = Space_Grotesk({subsets: ['latin'], weight: ['700'], variable: '--ts-d-emtb', display: 'swap'})
export const gfDisplay = Instrument_Serif({subsets: ['latin'], weight: ['400'], style: ['italic'], variable: '--ts-d-granfondo', display: 'swap'})

export const fontVars = [sans, mono, dtDisplay, enDisplay, emDisplay, gfDisplay].map((f) => f.variable).join(' ')
