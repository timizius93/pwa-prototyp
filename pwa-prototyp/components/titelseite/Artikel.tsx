'use client'

import {ARTIKEL} from '@/lib/titelseite/artikel'
import {TsBar, TsMenu, useTsState} from './chrome'

// Artikelseite des Titelseiten-Prototyps: gleiche 41-Leiste, kompakter Kopf, große Überschrift
// in der Magazin-Stimme, Aufmacherfoto, 680-px-Textspalte mit Meta-Spalte und Faktenkasten.
export function Artikel({fontVars}: {fontVars: string}) {
  const {mag, magIdx, dark, story, pickMag, toggleDark, href, vars} = useTsState()
  const s = mag.stories[story]
  const copy = ARTIKEL[mag.slug]
  const others = mag.stories.map((st, i) => ({st, i})).filter((o) => o.i !== story)
  const second = others.find((o) => o.st.photo)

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
          <h1 className={`ts-punch${s.long ? ' is-long' : ''}`}>{s.punch}</h1>
          <p className="ts-lead">{copy.lead}</p>
        </div>

        <figure className="ts-afig">
          {s.photo ? <img src={s.photo.src} alt={s.photo.alt} /> : <div className="ts-photo__ph is-on">Foto folgt</div>}
          <figcaption>{s.photo ? `${s.photo.alt} · Foto: ${mag.name}` : 'Bildplatzhalter'}</figcaption>
        </figure>

        <div className="ts-abody ts-wrap">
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
            <p className="ts-first">{copy.paras[0]}</p>
            <p>{copy.paras[1]}</p>
            <blockquote className="ts-quote">{copy.quote}</blockquote>
            <h2>{copy.h2}</h2>
            <p>{copy.paras[2]}</p>
            {second?.st.photo && (
              <figure className="ts-inline">
                <img src={second.st.photo.src} alt={second.st.photo.alt} loading="lazy" />
                <figcaption>{second.st.photo.alt}</figcaption>
              </figure>
            )}
            <p>{copy.paras[3]}</p>
          </div>

          <aside className="ts-facts">
            <div className="ts-facts__title">{copy.factsTitle}</div>
            <dl>
              {copy.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="ts-facts__note">Beispielwerte</div>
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
