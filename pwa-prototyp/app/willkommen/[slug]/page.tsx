import {notFound} from 'next/navigation'
import {manrope} from '@/lib/launch/font'
import {LaunchPage} from '@/components/launch/LaunchPage'
import {LAUNCH_CONFIGS} from '@/lib/launch/configs'
import '@/components/launch/launch.css'

// Template-Beweis: dieselbe Seite für ENDURO / E-MOUNTAINBIKE / GRAN FONDO (und downtown),
// nur aus der jeweiligen Konfiguration befüllt.

export function generateStaticParams() {
  return Object.keys(LAUNCH_CONFIGS).map((slug) => ({slug}))
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  const c = LAUNCH_CONFIGS[slug]
  if (!c) return {}
  return {title: `${c.name} — jetzt ohne App Store`, description: c.hero.tagline, robots: {index: false, follow: false}}
}

export default async function WillkommenSlugPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params
  const c = LAUNCH_CONFIGS[slug]
  if (!c) notFound()
  return <LaunchPage c={c} fontClass={manrope.className} />
}
