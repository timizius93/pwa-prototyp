'use client'

import {useEffect, useState, type CSSProperties} from 'react'
import {MAGS, type Mag} from '@/lib/titelseite/data'

const START = [0, 1, 2, 3]

function magFromHash(): number {
  const h = window.location.hash.replace('#', '')
  const i = MAGS.findIndex((m) => m.slug === h)
  return i < 0 ? 0 : i
}

export function Titelseite({fontVars}: {fontVars: string}) {
  const [magIdx, setMagIdx] = useState(0)
  const [dark, setDark] = useState(true)
  // order[0] = Titelgeschichte, Rest = Zeilen im Fuß. Klick auf eine Zeile tauscht die Plätze.
  const [order, setOrder] = useState(START)

  useEffect(() => {
    setMagIdx(magFromHash())
    if (new URLSearchParams(window.location.search).get('modus') === 'light') setDark(false)
  }, [])

  const mag: Mag = MAGS[magIdx]
  const active = mag.stories[order[0]]

  function pickMag(i: number) {
    setMagIdx(i)
    setOrder(START)
    window.history.replaceState(null, '', `#${MAGS[i].slug}`)
  }

  function pickStory(pos: number) {
    setOrder((o) => {
      const n = o.slice()
      ;[n[0], n[pos]] = [n[pos], n[0]]
      return n
    })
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

  return (
    <div className={`ts ${fontVars}`} data-mag={mag.slug} data-mode={dark ? 'dark' : 'light'} style={vars}>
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
        <button type="button" className="ts-bar__mode" onClick={() => setDark((d) => !d)} aria-label={dark ? 'Zum hellen Modus wechseln' : 'Zum dunklen Modus wechseln'}>
          {dark ? 'HELL' : 'DUNKEL'}
        </button>
      </div>

      <header className="ts-head ts-wrap">
        {/* Logo steht frei auf der Fläche (41-Styleguide: nicht über unruhigen Bildern). */}
        <img key={mag.slug + (dark ? 'n' : 'p')} className="ts-logo" src={dark ? mag.logoNeg : mag.logoPos} alt={mag.name} />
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
      </header>

      <main className="ts-hero">
        <div className="ts-story" key={`${mag.slug}-${order[0]}`}>
          <div className="ts-over">TITELGESCHICHTE · {active.kick}</div>
          <div className="ts-sache">{active.sache}</div>
          <h1 className={`ts-punch${active.long ? ' is-long' : ''}`}>{active.punch}</h1>
          <div className="ts-meta">
            Von der {mag.name}-Redaktion · {mag.minutes} Min. Lesezeit
          </div>
          <a className="ts-cta" href="#" onClick={(e) => e.preventDefault()}>
            Jetzt lesen&nbsp;&nbsp;→
          </a>
        </div>

        <div className="ts-photo">
          {mag.stories.map((s, i) =>
            s.photo ? (
              <img key={mag.slug + i} src={s.photo.src} alt={s.photo.alt} className={i === order[0] ? 'is-on' : ''} />
            ) : (
              <div key={mag.slug + i} className={`ts-photo__ph${i === order[0] ? ' is-on' : ''}`}>
                Foto folgt
              </div>
            ),
          )}
        </div>
      </main>

      <section className="ts-foot ts-wrap" aria-label="Außerdem auf dem Titel">
        <div className="ts-foot__label">
          AUSSERDEM
          <br />
          AUF DEM TITEL
        </div>
        {order.slice(1).map((id, i) => {
          const s = mag.stories[id]
          return (
            <button key={`${mag.slug}-${id}`} type="button" className="ts-line" onClick={() => pickStory(i + 1)}>
              <span className="ts-line__kick">
                <span className="ts-line__no">0{i + 2}</span>
                <span className="ts-line__rub">{s.kick}</span>
              </span>
              <span className="ts-line__title">{s.title}</span>
            </button>
          )
        })}
      </section>
    </div>
  )
}
