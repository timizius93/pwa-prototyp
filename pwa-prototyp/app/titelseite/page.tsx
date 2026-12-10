import {Titelseite} from '@/components/titelseite/Titelseite'
import {fontVars} from '@/lib/titelseite/fonts'
import '@/components/titelseite/titelseite.css'

// Design-Prototyp „Titelseite" (Variante A2 aus der Header-Canvas): ein Hero-Raster für alle
// vier Magazine, umschaltbar über die 41-Leiste. Statische Demo-Inhalte, kein CMS, kein Reader-Chrome.
export const metadata = {
  title: 'Titelseite · Hero-Prototyp für alle vier Magazine',
  description: 'Design-Prototyp: ein Titelseiten-Raster für DOWNTOWN, ENDURO, E-MOUNTAINBIKE und GRAN FONDO.',
  robots: {index: false, follow: false},
}

export default function TitelseitePage() {
  return <Titelseite fontVars={fontVars} />
}
