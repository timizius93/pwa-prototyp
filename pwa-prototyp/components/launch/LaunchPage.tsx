'use client'

import {useEffect, useRef} from 'react'
import type {LaunchConfig} from '@/lib/launch/types'
import {LAUNCH_CONFIGS, LAUNCH_ORDER} from '@/lib/launch/configs'
import {BRAND_LOGOS} from '@/lib/brandLogos'
import {Install} from './Install'
import {initLaunch} from './motion'
import {IconArrow, IconCheck, IconInstall, IconOffline, IconPlane, IconPlus, IconSortBoth, IconSortDown, IconSortUp} from './icons'

// Launch-Landingpage (docs/launch-konzept.md). Beats sind schlichte HTML/CSS-Abschnitte mit
// data-Attributen; die Scroll-Mechanik (GSAP ScrollTrigger + Lenis) hängt sich in motion.ts an
// diese Attribute — bewusst ohne React-State, damit die Seite portabel bleibt (Kirby-Template).

export function LaunchPage({c, fontClass}: {c: LaunchConfig; fontClass: string}) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!root.current) return
    return initLaunch(root.current)
  }, [])

  // Riesen-Typo: lange Namen (E-MOUNTAINBIKE.) müssen in die Breite passen → Fit-Faktor in vw.
  const fitB = Math.round((88 / (c.hero.lineB.length * 0.66)) * 10) / 10

  const [sortA] = c.test.scrollSort

  return (
    <div
      ref={root}
      className={`lp ${fontClass}`}
      style={{['--lp-accent' as string]: c.accent, ['--lb-fit' as string]: `${fitB}vw`}}
      data-launch={c.slug}
    >
      {/* ---------- Nav-Pill (schwebt) ---------- */}
      <nav className="lp-nav" aria-label="Seitennavigation">
        <a className="lp-nav__logo" href="#top" aria-label={c.name}>
          <img src={c.logoPos} alt={c.name} style={{height: c.logoHeight ?? 18}} />
        </a>
        <div className="lp-nav__links">
          <a href="#geschichten">Geschichten</a>
          <a href="#tests">Tests</a>
          <a href="#app">Die App</a>
        </div>
        <a className="lp-btn lp-btn--sm" href="#installieren">Aufs Handy holen</a>
      </nav>

      {/* ---------- Beat 0: Hero ---------- */}
      <section className="lp-hero" id="top" data-beat="hero">
        <h1 className="lp-hero__title">
          <span className="lp-hero__a" data-hero="a">{c.hero.lineA}</span>
          <span className="lp-hero__b" data-hero="b">{c.hero.lineB}</span>
        </h1>
        <div className="lp-hero__photos">
          <img className="lp-hero__photo" data-hero="photo" src={c.hero.photo.src} alt={c.hero.photo.alt} />
          <img className="lp-hero__cover" data-hero="cover" src={c.hero.cover.src} alt={c.hero.cover.alt} />
        </div>
        <div className="lp-hero__copy" data-hero="copy">
          <p>{c.hero.tagline}</p>
          <a className="lp-btn lp-hero__cta" href="#installieren"><IconInstall /> Aufs Handy holen</a>
          <span className="lp-small">{c.hero.note}</span>
        </div>
      </section>

      {/* ---------- Beat 1: Geschichten ---------- */}
      <section className="lp-section lp-stories" id="geschichten" data-beat="stories">
        <div className="lp-wrap">
          <header className="lp-head lp-stories__head">
            <span className="lp-kicker"><i />{c.stories.kicker}</span>
            <h2 className="lp-h2">{c.stories.title}</h2>
            <p className="lp-lead">{c.stories.text}</p>
          </header>
          <div className="lp-collage">
            <aside className="lp-stories__aside" data-stories="aside">
              <strong>{c.stories.aside.lead}</strong>
              <span>{c.stories.aside.text}</span>
              <a className="lp-link" href="#ausgabe">{c.stories.aside.link} <IconArrow size={16} /></a>
            </aside>
            {c.stories.items.map((s, i) => (
              <figure className={`lp-story lp-story--${i}`} key={i}>
                <img src={s.photo.src} alt={s.photo.alt} style={s.photo.pos ? {objectPosition: s.photo.pos} : undefined} />
                <figcaption>
                  <span className="lp-story__kicker">{s.kicker}</span>
                  <span className="lp-story__title">{s.title}</span>
                </figcaption>
                {/* Klickfläche über der ganzen Karte — Ziel: der Artikel in der App (Prototyp: Kiosk) */}
                <a href={s.href ?? c.issue.readUrl} aria-label={s.title} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Beat 2: Ein Magazin, jedes Gerät (pinned) ----------
          Phase 1: Handy dreht sich von quer (Seiten-Bild) nach hochkant (echter Artikel).
          Phase 2: EIN Gerät verwandelt sich weiter — wächst zum Tablet, klappt zum Laptop auf —
          und der Artikel darin ordnet sich live um (Container Queries). Nur Desktop. */}
      <section className="lp-section lp-live" id="app" data-beat="live">
        <div className="lp-wrap lp-live__grid">
          <header className="lp-head">
            <span className="lp-kicker"><i />{c.live.kicker}</span>
            <h2 className="lp-h2">{c.live.title.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}</h2>
            <p className="lp-lead">{c.live.text}</p>
          </header>
          {/* Rollende Typo im leeren Bereich links, synchron zum Geräte-Wechsel (nur Desktop) */}
          <div className="lp-live__word" aria-hidden>
            <span data-live="w0">Handy.</span>
            <span data-live="w1">Tablet.</span>
            <span data-live="w2">Laptop.</span>
          </div>
          {/* Bisher/Jetzt-Pills: Desktop am unteren Rand des Beats (wie Artboard), Phone im Fluss */}
          <div className="lp-live__pills">
            <span className="lp-pill lp-pill--outline" data-live="before">{c.live.before}</span>
            <span className="lp-pill lp-pill--outline" data-live="after">{c.live.after}</span>
          </div>

          <div className="lp-stage">
            <div className="lp-device" data-live="device">
              <div className="lp-screen">
                {/* Alte App: die Seite als Bild, quer. Liegt im Gerät um 90° gedreht, damit sie im
                    Querformat (Gerät liegt) aufrecht lesbar ist — und nach dem Drehen ins Hochformat
                    genau das Problem zeigt: man müsste das Handy drehen. */}
                <div className="lp-old" data-live="old" aria-hidden>
                  <img src={c.live.article.photo.src} alt="" />
                  <div className="lp-old__lines">
                    <i style={{width: '90%', height: 18}} /><i style={{width: '55%', height: 18}} />
                    <b />
                    <i style={{width: '100%'}} /><i style={{width: '96%'}} /><i style={{width: '98%'}} /><i style={{width: '88%'}} /><i style={{width: '100%'}} /><i style={{width: '70%'}} />
                    <b />
                    <i style={{width: '95%'}} /><i style={{width: '80%'}} /><i style={{width: '92%'}} />
                  </div>
                </div>
                {/* Neue App: echter Artikel. Das Layout reagiert per Container Query auf die
                    Screen-Größe — beim Morph Handy → Tablet → Laptop ordnet sich der Inhalt live um. */}
                <div className="lp-new" data-live="new">
                  <div className="lp-new__bar"><span>{c.name}</span><span>{c.live.article.kicker}</span></div>
                  <div className="lp-new__photo">
                    <img src={c.live.article.photo.src} alt={c.live.article.photo.alt} style={c.live.article.photo.pos ? {objectPosition: c.live.article.photo.pos} : undefined} />
                    {c.live.article.hotspots.map((h, i) => (
                      <span className="lp-hs" data-live="hs" key={i} style={{left: `${h.x}%`, top: `${h.y}%`}}><IconPlus /></span>
                    ))}
                  </div>
                  <div className="lp-new__body">
                    <div className="lp-new__text">
                      <span className="lp-new__kicker">{c.live.article.kicker}</span>
                      <h3>{c.live.article.title}</h3>
                      <p>{c.live.article.teaser}</p>
                    </div>
                    <div className="lp-new__specs">
                      <div className="lp-new__row lp-new__row--head"><span>Technische Daten</span><span className="lp-accent">Antippen</span></div>
                      {c.live.article.specs.map(([k, v], i) => (
                        <div className="lp-new__row" data-live="spec" key={i}><span>{k}</span><span>{v}</span></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* Laptop-Fuß — erscheint erst in der letzten Morph-Stufe */}
              <div className="lp-device__base" data-live="base" aria-hidden />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Beat 3: Tests, die du sortieren kannst ---------- */}
      <section className="lp-section lp-test" id="tests" data-beat="test" data-sort-a={sortA} data-sort-b={c.test.scrollSort[1]}>
        <div className="lp-wrap lp-test__grid">
          <figure className="lp-test__photo">
            <img src={c.test.photo.src} alt={c.test.photo.alt} />
            <span className="lp-pill lp-pill--white">{c.test.badge}</span>
          </figure>
          <div className="lp-test__side">
            <header className="lp-head">
              <span className="lp-kicker"><i />{c.test.kicker}</span>
              <h2 className="lp-h2">{c.test.title.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}</h2>
              <p className="lp-lead">{c.test.text}</p>
            </header>
            <div className="lp-table" data-sort-table role="table">
              <div className="lp-table__head" role="row">
                {c.test.columns.map((col, i) => (
                  i === 0 ? (
                    <span key={i} role="columnheader">{col.label}</span>
                  ) : (
                    <button key={i} type="button" role="columnheader" data-col={i - 1} className="lp-table__sort">
                      {col.label}
                      <em className="lp-table__icon"><IconSortBoth /></em>
                      <em className="lp-table__icon lp-table__icon--up"><IconSortUp /></em>
                      <em className="lp-table__icon lp-table__icon--down"><IconSortDown /></em>
                    </button>
                  )
                ))}
              </div>
              <div className="lp-table__body" data-rows>
                {c.test.rows.map((r, i) => (
                  <div className="lp-table__row" role="row" key={i} data-v={r.values.join('|')}>
                    <span className="lp-table__name">{r.name}</span>
                    {r.values.map((v, k) => (
                      <span key={k} className="lp-table__num">{v.toLocaleString('de-DE')} {c.test.columns[k + 1].unit}</span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <span className="lp-small">{c.test.note}</span>
          </div>
        </div>
      </section>

      {/* ---------- Beat 4: Was die App sonst noch kann ---------- */}
      <section className="lp-section lp-app" data-beat="app">
        <div className="lp-wrap">
          <header className="lp-head">
            <span className="lp-kicker"><i />{c.app.kicker}</span>
            <h2 className="lp-h2 lp-h2--md">{c.app.title}</h2>
          </header>
          <div className="lp-cards">
            {c.app.cards.map((k, i) => (
              <div className="lp-card" key={i} data-app-card={k.kind}>
                {/* Mini-Demo: jede Karte spielt ihre Funktion vor (Timelines in motion.ts) */}
                <div className="lp-demo" aria-hidden="true">
                  {k.kind === 'offline' && (
                    <>
                      <div className="lp-dl">
                        <span className="lp-dl__icon"><IconOffline size={15} /></span>
                        <span className="lp-dl__name">{c.app.demo.offline.issue}</span>
                        <span className="lp-dl__size" data-app="size" data-mb={c.app.demo.offline.mb}>{c.app.demo.offline.mb} MB</span>
                        <span className="lp-dl__done" data-app="done"><IconCheck /> {c.app.demo.offline.done}</span>
                        <i className="lp-dl__bar"><b data-app="bar" /></i>
                      </div>
                      <div className="lp-dl__row">
                        <span className="lp-dl__plane"><IconPlane /> {c.app.demo.offline.toggle}</span>
                        <span className="lp-switch" data-app="switch"><b data-app="knob" /></span>
                      </div>
                    </>
                  )}
                  {k.kind === 'first' && (
                    <div className="lp-tl">
                      <i className="lp-tl__track"><b data-app="track" /></i>
                      <div className="lp-tl__pt lp-tl__pt--a" data-app="pt-a">
                        <span className="lp-tl__dot" />
                        <span className="lp-tl__lbl"><strong>{c.app.demo.first.a[0]}</strong> {c.app.demo.first.a[1]}</span>
                      </div>
                      <div className="lp-tl__pt lp-tl__pt--b" data-app="pt-b">
                        <span className="lp-tl__dot" />
                        <span className="lp-tl__lbl"><strong>{c.app.demo.first.b[0]}</strong> {c.app.demo.first.b[1]}</span>
                      </div>
                    </div>
                  )}
                  {k.kind === 'lang' && (
                    <>
                      <span className="lp-seg" data-app="seg">
                        <b className="lp-seg__knob" data-app="segknob" />
                        <span data-app="lbl-de">DE</span>
                        <span data-app="lbl-en">EN</span>
                      </span>
                      <div className="lp-lang">
                        <div className="lp-lang__v" data-app="de"><small>{c.app.demo.lang.de[0]}</small><span>{c.app.demo.lang.de[1]}</span></div>
                        <div className="lp-lang__v lp-lang__v--en" data-app="en"><small>{c.app.demo.lang.en[0]}</small><span>{c.app.demo.lang.en[1]}</span></div>
                      </div>
                    </>
                  )}
                </div>
                <strong>{k.title}</strong>
                <span>{k.text}</span>
              </div>
            ))}
          </div>
          <div className="lp-app__foot">
            <span className="lp-small">{c.app.line}</span>
            <span className="lp-pill lp-pill--soft"><b>{c.app.oldAppLabel}</b> {c.app.oldAppText}</span>
          </div>
        </div>
      </section>

      {/* ---------- Beat 5: Installieren ---------- */}
      <Install c={c} />

      {/* ---------- Beat 6: Die aktuelle Ausgabe ---------- */}
      <section className="lp-section lp-issue" id="ausgabe" data-beat="issue">
        <div className="lp-wrap lp-issue__grid">
          <figure className="lp-issue__cover">
            <img src={c.issue.cover.src} alt={c.issue.cover.alt} />
            {c.issue.coverNote && <figcaption className="lp-small">{c.issue.coverNote}</figcaption>}
          </figure>
          <div className="lp-issue__side">
            <span className="lp-kicker"><i />{c.issue.kicker}</span>
            <h2 className="lp-h2">{c.issue.title}</h2>
            <ul className="lp-toc">
              {c.issue.toc.map((t, i) => (
                <li key={i} data-toc-row>
                  <a href={t.href ?? c.issue.readUrl}><span>{t.title}</span><em>{t.rubrik}</em><i className="lp-toc__arrow"><IconArrow size={16} /></i></a>
                </li>
              ))}
              <li className="lp-toc__more">{c.issue.more}</li>
            </ul>
            <div className="lp-actions">
              <a className="lp-btn" href={c.issue.readUrl}>{c.issue.readLabel} <IconArrow /></a>
              <span className="lp-small">{c.issue.readNote}</span>
            </div>
            <span className="lp-small lp-issue__proof">{c.issue.proof}</span>
          </div>
        </div>
      </section>

      {/* ---------- Beat 7: Ausblick ---------- */}
      <section className="lp-section lp-outlook" data-beat="outlook">
        <div className="lp-wrap lp-outlook__inner">
          <header className="lp-head lp-head--center">
            <span className="lp-kicker"><i />{c.outlook.kicker}</span>
            <h2 className="lp-h2">{c.outlook.title}</h2>
            <p className="lp-lead">{c.outlook.text}</p>
          </header>
          <div className="lp-mags">
            {LAUNCH_ORDER.map((slug) => {
              const active = slug === c.slug
              const logo = BRAND_LOGOS[slug]
              return (
                <div className={`lp-mag ${active ? 'is-active' : ''} ${logo.stacked ? 'is-stacked' : ''}`} key={slug}>
                  <img src={logo.pos} alt={LAUNCH_CONFIGS[slug].name} />
                  <span className="lp-mag__pill">{active ? 'Jetzt' : 'Bald'}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------- Beat 8: FAQ ---------- */}
      <section className="lp-section lp-faq" data-beat="faq">
        <div className="lp-wrap lp-faq__inner">
          <h2 className="lp-h2 lp-h2--md">Kurz gefragt.</h2>
          <div className="lp-faq__list">
            {c.faq.map((f, i) => (
              <details key={i}>
                <summary>{f.q}<IconPlus size={16} /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="lp-footer">
        <div className="lp-wrap lp-footer__inner">
          <img src={c.logoPos} alt={c.name} style={{height: (c.logoHeight ?? 18) * 0.85}} />
          <span className="lp-small">
            Ein Magazin von 41 Publishing · <a href={`${c.siteUrl}/impressum/`} rel="noopener">Impressum</a> · <a href={`${c.siteUrl}/datenschutz/`} rel="noopener">Datenschutz</a>
          </span>
        </div>
      </footer>

      {/* Sticky Install-Pill (Mobile) — verschwindet, sobald der Install-Beat im Bild ist. */}
      <a className="lp-sticky" href="#installieren" data-sticky><IconInstall /> Aufs Handy holen</a>
    </div>
  )
}
