import {Artikel} from '@/components/titelseite/Artikel'
import {fontVars} from '@/lib/titelseite/fonts'
import '@/components/titelseite/titelseite.css'

// Artikelseite zum Titelseiten-Prototyp. Statische Demo-Inhalte (lib/titelseite/artikel.ts).
export const metadata = {
  title: 'Artikel · Prototyp für alle vier Magazine',
  description: 'Design-Prototyp: eine Artikelseite für DOWNTOWN, ENDURO, E-MOUNTAINBIKE und GRAN FONDO.',
  robots: {index: false, follow: false},
}

export default function ArtikelPage() {
  return <Artikel fontVars={fontVars} />
}
