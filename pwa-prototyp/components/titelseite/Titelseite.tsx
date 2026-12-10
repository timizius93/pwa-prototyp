'use client'

import {useState} from 'react'
import {TsBar, TsMenu, useTsState} from './chrome'

const START = [0, 1, 2, 3]

export function Titelseite({fontVars}: {fontVars: string}) {
  const {mag, magIdx, dark, pickMag: setMag, toggleDark, href, vars} = useTsState()
  // order[0] = Titelgeschichte, Rest = Zeilen im Fuß. Klick auf eine Zeile tauscht die Plätze.
  const [order, setOrder] = useState(START)
  const active = mag.stories[order[0]]

  function pickMag(i: number) {
    setMag(i)
    setOrder(START)
  }

  function pickStory(pos: number) {
    setOrder((o) => {
      const n = o.slice()
      ;[n[0], n[pos]] = [n[pos], n[0]]
      return n
    })
  }

  return (
    <div className={`ts ${fontVars}`} data-mag={mag.slug} data-mode={dark ? 'dark' : 'light'} style={vars}>
      <TsBar magIdx={magIdx} dark={dark} pickMag={pickMag} toggleDark={toggleDark} />

      <header className="ts-head ts-wrap">
        {/* Logo steht frei auf der Fläche (41-Styleguide: nicht über unruhigen Bildern). */}
        <img key={mag.slug + (dark ? 'n' : 'p')} className="ts-logo" src={dark ? mag.logoNeg : mag.logoPos} alt={mag.name} />
        <TsMenu mag={mag} />
      </header>

      <main className="ts-hero">
        <div className="ts-story" key={`${mag.slug}-${order[0]}`}>
          <div className="ts-over">TITELGESCHICHTE · {active.kick}</div>
          <div className="ts-sache">{active.sache}</div>
          <h1 className={`ts-punch${active.long ? ' is-long' : ''}${active.xl ? ' is-xl' : ''}`}>{active.punch}</h1>
          <div className="ts-meta">
            Von der {mag.name}-Redaktion · {mag.minutes} Min. Lesezeit
          </div>
          <a className="ts-cta" href={href('/titelseite/artikel', order[0])}>
            Jetzt lesen&nbsp;&nbsp;→
          </a>
        </div>

        <a className="ts-photo" href={href('/titelseite/artikel', order[0])} aria-label={`${active.sache} lesen`}>
          {mag.stories.map((s, i) =>
            s.photo ? (
              <img key={mag.slug + i} src={s.photo.src} alt={s.photo.alt} className={i === order[0] ? 'is-on' : ''} />
            ) : (
              <div key={mag.slug + i} className={`ts-photo__ph${i === order[0] ? ' is-on' : ''}`}>
                Foto folgt
              </div>
            ),
          )}
        </a>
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
