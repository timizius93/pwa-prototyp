'use client'

import {useEffect, useState, type CSSProperties} from 'react'
import {MAGS, type Mag} from '@/lib/titelseite/data'

// Gemeinsamer Zustand + Kopfleiste von Titelseite und Artikelseite. Magazin steht im Hash
// (#enduro), heller Modus und Geschichte im Query (?modus=light&s=2), damit beides beim
// Wechsel zwischen den Seiten erhalten bleibt.
export function useTsState() {
  const [magIdx, setMagIdx] = useState(0)
  const [dark, setDark] = useState(true)
  const [story, setStory] = useState(0)

  useEffect(() => {
    const i = MAGS.findIndex((m) => m.slug === window.location.hash.replace('#', ''))
    if (i >= 0) setMagIdx(i)
    const q = new URLSearchParams(window.location.search)
    if (q.get('modus') === 'light') setDark(false)
    const s = Number(q.get('s'))
    if (s >= 1 && s <= 3) setStory(s)
  }, [])

  const mag: Mag = MAGS[magIdx]

  function sync(nextMag: Mag, nextDark: boolean) {
    const q = new URLSearchParams(window.location.search)
    if (nextDark) q.delete('modus')
    else q.set('modus', 'light')
    const qs = q.toString()
    window.history.replaceState(null, '', `${window.location.pathname}${qs ? `?${qs}` : ''}#${nextMag.slug}`)
  }

  function pickMag(i: number) {
    setMagIdx(i)
    sync(MAGS[i], dark)
  }

  function toggleDark() {
    setDark((d) => {
      sync(mag, !d)
      return !d
    })
  }

  /** Link innerhalb des Prototyps, der Magazin und Modus mitnimmt. */
  function href(path: string, s?: number) {
    const q = new URLSearchParams()
    if (s) q.set('s', String(s))
    if (!dark) q.set('modus', 'light')
    const qs = q.toString()
    return `${path}${qs ? `?${qs}` : ''}#${mag.slug}`
  }

  const vars = {
    '--bg': dark ? mag.bgDark : mag.bgLight,
    '--fg': dark ? '#FFFFFF' : '#1A1519',
    '--line': dark ? 'rgba(255,255,255,0.22)' : 'rgba(26,21,25,0.22)',
    '--acc': mag.acc,
    '--acc-t': dark ? mag.accDark : mag.accLight,
    '--acc-bar': mag.accDark,
    '--logo-w': `${mag.logoW}px`,
    '--logo-w-m': `${mag.logoWMobile}px`,
  } as CSSProperties

  return {mag, magIdx, dark, story, pickMag, toggleDark, href, vars}
}

/** Schwarze 41-Leiste: Magazin-Umschalter + Hell/Dunkel. */
export function TsBar({magIdx, dark, pickMag, toggleDark}: {magIdx: number; dark: boolean; pickMag: (i: number) => void; toggleDark: () => void}) {
  return (
    <div className="ts-bar">
      <span className="ts-bar__41">
        41<span className="ts-bar__pub"> PUBLISHING</span>
      </span>
      <span className="ts-bar__rule" aria-hidden="true" />
      <nav className="ts-bar__mags" aria-label="Magazin wechseln">
        {MAGS.map((m, i) => (
          <button key={m.slug} type="button" className="ts-bar__mag" aria-pressed={i === magIdx} onClick={() => pickMag(i)}>
            <span className="ts-bar__full">{m.name}</span>
            <span className="ts-bar__short">{m.short}</span>
          </button>
        ))}
      </nav>
      <button type="button" className="ts-bar__mode" onClick={toggleDark} aria-label={dark ? 'Zum hellen Modus wechseln' : 'Zum dunklen Modus wechseln'}>
        {dark ? 'HELL' : 'DUNKEL'}
      </button>
    </div>
  )
}

export function TsMenu({mag}: {mag: Mag}) {
  return (
    <>
      <nav className="ts-menu" aria-label="Rubriken">
        {mag.menu.map((m) => (
          <span key={m}>{m}</span>
        ))}
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      </nav>
      <svg className="ts-burger" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M3 7h18M3 12h18M3 17h18" />
      </svg>
    </>
  )
}
