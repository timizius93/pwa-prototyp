'use client'

import {useEffect, useRef, useState} from 'react'
import {ARTIKEL} from '@/lib/titelseite/artikel'
import {TsBar, TsMenu, useTsState} from './chrome'

// Artikelseite des Titelseiten-Prototyps: gleiche 41-Leiste, kompakter Kopf, große Überschrift
// in der Magazin-Stimme, Aufmacherfoto, 680-px-Textspalte mit Meta-Spalte. Das Inhaltsverzeichnis
// folgt der Idee aus dem Storming-PoC: mitlaufende Leiste mit aktuellem Kapitel, Zähler und
// Fortschrittslinie; auf breiten Fenstern zusätzlich als Liste neben dem Text.
export function Artikel({fontVars}: {fontVars: string}) {
  const {mag, magIdx, dark, story, pickMag, toggleDark, href, vars} = useTsState()
  const s = mag.stories[story]
  const copy = ARTIKEL[mag.slug]
  const others = mag.stories.map((st, i) => ({st, i})).filter((o) => o.i !== story)
  const second = others.find((o) => o.st.photo)

  const bodyRef = useRef<HTMLDivElement>(null)
  const [chapter, setChapter] = useState(0)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onScroll() {
      const body = bodyRef.current
      if (!body) return
      const heads = Array.from(body.querySelectorAll<HTMLElement>('[data-chapter]'))
      let cur = 0
      heads.forEach((h, i) => {
        if (h.getBoundingClientRect().top < window.innerHeight * 0.35) cur = i
      })
      setChapter(cur)
      const r = body.getBoundingClientRect()
      const done = (window.innerHeight * 0.35 - r.top) / r.height
      setProgress(Math.max(0, Math.min(1, done)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [mag.slug, story])

  function goTo(i: number) {
    setOpen(false)
    bodyRef.current?.querySelectorAll<HTMLElement>('[data-chapter]')[i]?.scrollIntoView({behavior: 'smooth', block: 'start'})
  }

  return (
    <div className={`ts ts--artikel ${fontVars}`} data-mag={mag.slug} data-mode={dark ? 'dark' : 'light'} style={vars}>
      <TsBar magIdx={magIdx} dark={dark} pickMag={pickMag} toggleDark={toggleDark} />

      <header className="ts-ahead ts-wrap">
        <a href={href('/titelseite')} aria-label={`${mag.name} Titelseite`}>
          <img key={mag.slug + (dark ? 'n' : 'p')} className="ts-alogo" src={dark ? mag.logoNeg : mag.logoPos} alt={mag.name} />
        </a>
        <TsMenu mag={mag} />
      </header>

      <article key={`${mag.slug}-${story}`}>
        <div className="ts-atitle ts-wrap">
          <div className="ts-over">
            {s.kick} · 10. DEZEMBER 2026
          </div>
          <div className="ts-sache">{s.sache}</div>
          <h1 className={`ts-punch${s.long ? ' is-long' : ''}${s.xl ? ' is-xl' : ''}`}>{s.punch}</h1>
          <p className="ts-lead">{copy.lead}</p>
        </div>

        <figure className="ts-afig">
          {s.photo ? <img src={s.photo.src} alt={s.photo.alt} /> : <div className="ts-photo__ph is-on">Foto folgt</div>}
          <figcaption>{s.photo ? `${s.photo.alt} · Foto: ${mag.name}` : 'Bildplatzhalter'}</figcaption>
        </figure>

        <div className="ts-toc">
          <div className="ts-toc__row ts-wrap">
            <button type="button" className="ts-toc__btn" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
              <span className="ts-toc__label">
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M4 7h16M4 12h16M4 17h10" />
                </svg>
                Inhalt
              </span>
              <span className="ts-toc__cur">{copy.chapters[chapter]}</span>
              <svg className="ts-toc__chev" aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <span className="ts-toc__count">
              {chapter + 1}/{copy.chapters.length}
            </span>
          </div>
          <div className="ts-toc__line" aria-hidden="true" style={{transform: `scaleX(${progress})`}} />
          {open && (
            <ol className="ts-toc__menu ts-wrap">
              {copy.chapters.map((c, i) => (
                <li key={c}>
                  <button type="button" className={i === chapter ? 'is-on' : ''} onClick={() => goTo(i)}>
                    <span>0{i + 1}</span>
                    {c}
                  </button>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="ts-abody ts-wrap" ref={bodyRef}>
          <aside className="ts-ameta">
            <div>
              <span>Text</span>
              {copy.author}
            </div>
            <div>
              <span>Lesezeit</span>
              {mag.minutes} Minuten
            </div>
            <div>
              <span>Rubrik</span>
              {s.kick.charAt(0) + s.kick.slice(1).toLowerCase()}
            </div>
          </aside>

          <div className="ts-atext">
            <h2 data-chapter>{copy.chapters[0]}</h2>
            <p className="ts-first">{copy.paras[0]}</p>
            <h2 data-chapter>{copy.chapters[1]}</h2>
            <p>{copy.paras[1]}</p>
            <blockquote className="ts-quote">{copy.quote}</blockquote>
            <h2 data-chapter>{copy.chapters[2]}</h2>
            <p>{copy.paras[2]}</p>
            {second?.st.photo && (
              <figure className="ts-inline">
                <img src={second.st.photo.src} alt={second.st.photo.alt} loading="lazy" />
                <figcaption>{second.st.photo.alt}</figcaption>
              </figure>
            )}
            <h2 data-chapter>{copy.chapters[3]}</h2>
            <p>{copy.paras[3]}</p>
          </div>

          <aside className="ts-side">
            <div className="ts-side__title">Inhalt</div>
            <ol>
              {copy.chapters.map((c, i) => (
                <li key={c}>
                  <button type="button" className={i === chapter ? 'is-on' : ''} onClick={() => goTo(i)}>
                    <span>0{i + 1}</span>
                    {c}
                  </button>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </article>

      <section className="ts-foot ts-wrap" aria-label="Weiterlesen">
        <div className="ts-foot__label">
          WEITERLESEN
          <br />
          IN {mag.name}
        </div>
        {others.map((o, n) => (
          <a key={`${mag.slug}-${o.i}`} className="ts-line" href={href('/titelseite/artikel', o.i)}>
            <span className="ts-line__kick">
              <span className="ts-line__no">0{n + 1}</span>
              <span className="ts-line__rub">{o.st.kick}</span>
            </span>
            <span className="ts-line__title">{o.st.title}</span>
          </a>
        ))}
      </section>
    </div>
  )
}
