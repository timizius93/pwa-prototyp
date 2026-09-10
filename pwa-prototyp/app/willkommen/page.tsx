import {LaunchPage} from '@/components/launch/LaunchPage'
import {LAUNCH_DEFAULT} from '@/lib/launch/configs'
import '@/components/launch/launch.css'

// Launch-Landingpage — DOWNTOWN als erste Instanz (docs/launch-konzept.md).
// Eigene Route ohne Reader-Chrome, Vercel-deploybar. Die anderen Magazine: /willkommen/<slug>.
import {manrope} from '@/lib/launch/font'

export const metadata = {
  title: `${LAUNCH_DEFAULT.name} — jetzt ohne App Store`,
  description: LAUNCH_DEFAULT.hero.tagline,
  robots: {index: false, follow: false},
}

export default function WillkommenPage() {
  return <LaunchPage c={LAUNCH_DEFAULT} fontClass={manrope.className} />
}
