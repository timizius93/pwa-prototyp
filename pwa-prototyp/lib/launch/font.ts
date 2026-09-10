import {Manrope} from 'next/font/google'

// Stellvertreter-Schrift der Landingpage (Lightship-Look: geometrische Grotesk), self-hosted
// via next/font. Wird gegen die Hausschrift getauscht, sobald Julian sie nennt.
export const manrope = Manrope({subsets: ['latin'], weight: ['400', '600', '700', '800'], display: 'swap'})
