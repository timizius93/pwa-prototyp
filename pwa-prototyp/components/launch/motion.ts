import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

// Scroll-Mechanik der Launch-Landingpage — bewusst framework-frei (nur DOM + data-Attribute),
// damit Beats + Timelines 1:1 in ein Kirby-Template wandern können.
//
// Bewegung nur, wo sie etwas erklärt (Konzept §4):
//   Hero     — die beiden Fotos wandern beim Scrollen leicht gegeneinander (Lightship-Muster)
//   Beat 2   — pinned: Gerät dreht Quer→Hoch, Seiten-Bild wird echter Artikel, Hotspots + Tabelle erscheinen
//   Beat 3   — pinned (Desktop): Tabelle sortiert sich beim Scrollen nach Preis, dann nach Gewicht
//   Beat 4   — App-Karten: jede Karte spielt ihre Funktion in Miniatur (Download, Zeitstrahl, DE/EN)
// prefers-reduced-motion → keine Timelines, keine Pins, Endzustände per CSS-Klasse `is-static`.

gsap.registerPlugin(ScrollTrigger)

export function initLaunch(root: HTMLElement): () => void {
  const cleanups: (() => void)[] = []
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches

  // --- Sortierbare Tabelle (immer aktiv, auch ohne Motion) ---------------------------------
  const table = root.querySelector<HTMLElement>('[data-sort-table]')
  const sorter = table ? setupSortTable(table, !reduced) : null

  // --- Sticky-Pill: weg, sobald der Install-Beat sichtbar ist (oder App schon installiert) --
  const sticky = root.querySelector<HTMLElement>('[data-sticky]')
  const install = root.querySelector<HTMLElement>('[data-beat="install"]')
  if (sticky && install) {
    const io = new IntersectionObserver(
      ([e]) => {
        sticky.classList.toggle('is-hidden', e.isIntersecting || install.dataset.kind === 'installed')
        // Install-Beat: Inhalt (QR / Schritte) entsteht erst nach der Geräte-Erkennung, also NACH dem
        // GSAP-Setup → seine Mikro-Animationen sind reines CSS und starten über diese Klasse.
        if (e.isIntersecting) install.classList.add('is-inview')
      },
      {threshold: 0.15},
    )
    io.observe(install)
    cleanups.push(() => io.disconnect())
  }

  if (reduced) {
    root.classList.add('is-static')
    sorter?.apply(Number(root.querySelector<HTMLElement>('[data-beat="test"]')?.dataset.sortA ?? 0), false)
    return () => cleanups.forEach((f) => f())
  }

  // --- Lenis (weiches Scrollen) + ScrollTrigger-Sync --------------------------------------
  const lenis = new Lenis({autoRaf: false})
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t: number) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  cleanups.push(() => {
    gsap.ticker.remove(tick)
    lenis.destroy()
  })

  // Sprungmarken (#installieren etc.) über Lenis, mit Luft für die schwebende Nav
  const onAnchor = (e: Event) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]')
    if (!a) return
    const target = root.querySelector<HTMLElement>(a.getAttribute('href')!)
    if (!target) return
    e.preventDefault()
    history.replaceState(null, '', a.getAttribute('href'))
    lenis.scrollTo(target, {offset: -72, duration: 1.1})
  }
  root.addEventListener('click', onAnchor)
  cleanups.push(() => root.removeEventListener('click', onAnchor))

  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia()

    // --- Hero ---
    // Desktop (Lightship-Muster), zwei Phasen im Pin: (1) die beiden Fotos scrollen mit
    // unterschiedlichem Tempo nach oben raus, „Das ist DOWNTOWN." steht komplett frei;
    // (2) Textblock + Button schieben sich hoch und blenden aus. Dann löst der Pin und die
    // Geschichten schieben die Headline von unten hoch. Phone: nur leichte Drift, kein Pin.
    const hero = root.querySelector('[data-beat="hero"]')
    if (hero) {
      mm.add('(min-width: 901px)', () => {
        gsap.timeline({
          scrollTrigger: {trigger: hero, start: 'top top', end: '+=115%', pin: true, scrub: true, anticipatePin: 1, invalidateOnRefresh: true},
          defaults: {ease: 'none'},
        })
          .to('[data-hero="photo"]', {y: () => -window.innerHeight * 0.95, duration: 0.6}, 0)
          .to('[data-hero="cover"]', {y: () => -window.innerHeight * 1.35, duration: 0.6}, 0)
          .to('[data-hero="copy"]', {y: -90, autoAlpha: 0, duration: 0.22, ease: 'power1.in'}, 0.55)
          .to({}, {duration: 0.23}) // die Geschichten schieben sich währenddessen von unten ein
      })
      mm.add('(max-width: 900px)', () => {
        const st = {trigger: hero, start: 'top top', end: 'bottom top', scrub: true}
        gsap.to('[data-hero="photo"]', {y: -50, ease: 'none', scrollTrigger: st})
        gsap.to('[data-hero="cover"]', {y: 40, ease: 'none', scrollTrigger: st})
      })
    }

    // --- Geschichten: Headline steht (CSS sticky); die Collage zieht schneller als die Seite nach
    //     oben (Parallax auf dem Container — NICHT auf den Karten, sonst überschreibt GSAPs inline
    //     transform den CSS-Hover) und alle Karten faden gemeinsam aus, kurz bevor die Headline
    //     ihren Sticky-Halt verliert und mit nach oben fährt ---
    const stories = root.querySelector<HTMLElement>('[data-beat="stories"]')
    const collage = root.querySelector<HTMLElement>('.lp-collage')
    const aside = root.querySelector('[data-stories="aside"]')
    if (stories && collage && aside) {
      mm.add('(min-width: 901px)', () => {
        gsap.to(aside, {autoAlpha: 0, ease: 'none', scrollTrigger: {trigger: aside, start: 'top 68%', end: 'top 52%', scrub: true}})
        gsap.to(collage, {y: -220, ease: 'none', scrollTrigger: {trigger: stories, start: 'top 70%', end: 'bottom top', scrub: true}})
        gsap.to(stories.querySelectorAll('.lp-story'), {
          autoAlpha: 0, ease: 'none',
          scrollTrigger: {trigger: stories, start: 'bottom 72%', end: 'bottom 50%', scrub: true}, // abgestimmt auf die gekürzte Sektion (.lp-collage margin-bottom): Headline löst bei ~halbem Fade
        })
      })
    }

    // --- Beat 2: Ein Gerät, das sich verwandelt ---
    // Phase 1: Handy liegt unten links (Seiten-Bild), wandert nach rechts, richtet sich auf,
    //          Seiten-Bild wird echter Artikel, Hotspots + Spec-Zeilen erscheinen.
    // Phase 2 (Desktop): dasselbe Gerät wächst zum Tablet und klappt zum Laptop auf — der Artikel
    //          im Screen ordnet sich dabei live um (Container Queries in launch.css).
    const live = root.querySelector<HTMLElement>('[data-beat="live"]')
    if (live) {
      mm.add({desktop: '(min-width: 901px)', mobile: '(max-width: 900px)'}, (ctx) => {
        const {mobile} = ctx.conditions as {mobile: boolean}
        const device = live.querySelector<HTMLElement>('[data-live="device"]')!
        const W = () => window.innerWidth
        const H = () => window.innerHeight
        // Geräte-Maße (Desktop) — Phone wie im Artboard, Tablet 3:4, Laptop 16:10
        const phone = () => ({w: Math.min(320, 0.26 * W())})
        const tablet = () => ({w: Math.min(500, 0.36 * W())})
        const laptop = () => ({w: Math.min(720, 0.5 * W())})

        gsap.set('[data-live="new"]', {autoAlpha: 0})
        gsap.set('[data-live="hs"]', {scale: 0, autoAlpha: 0})
        gsap.set('[data-live="spec"]', {y: 14, autoAlpha: 0})
        gsap.set('[data-live="after"]', {autoAlpha: 0, y: 6})

        if (mobile) {
          // Phone: dreht an Ort und Stelle, leicht nach oben versetzt, keine Verwandlung
          gsap.set(device, {rotate: -90, scale: 0.74, y: -110})
          const tl = gsap.timeline({
            scrollTrigger: {trigger: live, start: 'top top', end: '+=220%', pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true},
            defaults: {ease: 'none'},
          })
          tl.to(device, {rotate: 0, scale: 1, y: 0, duration: 0.45, ease: 'power2.inOut'}, 0)
            .to('[data-live="old"]', {autoAlpha: 0, filter: 'blur(6px)', duration: 0.12}, 0.45)
            .to('[data-live="new"]', {autoAlpha: 1, duration: 0.12}, 0.47)
            .to('[data-live="before"]', {autoAlpha: 0, y: -6, duration: 0.08}, 0.45)
            .to('[data-live="after"]', {autoAlpha: 1, y: 0, duration: 0.08}, 0.5)
            .to('[data-live="hs"]', {scale: 1, autoAlpha: 1, duration: 0.1, stagger: 0.06, ease: 'back.out(2)'}, 0.62)
            .to('[data-live="spec"]', {y: 0, autoAlpha: 1, duration: 0.08, stagger: 0.05}, 0.72)
            .to({}, {duration: 0.12})
          return
        }

        // Desktop: Gerät ist absolut in der Section zentriert (xPercent/yPercent), Offsets steuern die Lage.
        // Start: liegend unten links unter der Copy. Phone: rechts. Tablet: etwas zur Mitte.
        // Laptop: unter der Copy-Zeile, mittig-rechts (Header endet ~430 px → Laptop ab ~440 px).
        const screen = device.querySelector<HTMLElement>('.lp-screen')!
        gsap.set(device, {xPercent: -50, yPercent: -50, rotate: -94, x: -0.22 * W(), y: 0.15 * H()})

        // Rollende Typo: alle Wörter unten geparkt, „Handy." kommt mit dem Artikel
        gsap.set('[data-live="w0"], [data-live="w1"], [data-live="w2"]', {yPercent: 110, autoAlpha: 0})

        // Raststufen (Timeline-Fortschritt): Handy → Tablet → Laptop. Ab der Handy-Stufe rastet der
        // Scroll ein: ein Stück weiterscrollen genügt, der Rest der Verwandlung läuft von selbst.
        const STOPS = [0.4, 0.62, 0.9]
        // Stellschrauben fürs Einrasten (Tim, 10.09.: „Impuls → Start → Ende" war zu lang)
        const SNAP_DURATION = 0.9 // Sekunden für die Fahrt zur nächsten Stufe (0.7 war Tim zu snappy)
        const SNAP_IDLE_MS = 60 // Wartezeit nach dem letzten Scroll-Event, falls der Impuls sehr klein war
        const SNAP_TOLERANCE = 0.015 // so nah an einer Stufe gilt als „liegt drauf"
        const tl = gsap.timeline({
          scrollTrigger: {trigger: live, start: 'top top', end: '+=400%', pin: true, scrub: 0.6, anticipatePin: 1, invalidateOnRefresh: true},
          defaults: {ease: 'none'},
        })
        // Einrasten über Lenis (nicht über ScrollTriggers `snap`): Lenis fährt den Scroll selbst
        // per Lerp und würde einen fremden Snap-Tween jedes Frame überschreiben. Also: sobald Lenis
        // zur Ruhe kommt, Zielstufe bestimmen und mit lenis.scrollTo (lock = Eingabe gesperrt) anfahren.
        const st = tl.scrollTrigger!
        let snapping = false
        let idle: ReturnType<typeof setTimeout> | undefined
        const targetFor = (v: number, dir: number) => {
          if (v < 0.34) return v // Phase 1 bleibt frei scrubbar
          const near = STOPS.find((x) => Math.abs(x - v) < SNAP_TOLERANCE)
          if (near !== undefined) return near // auf einer Stufe liegen bleiben
          if (dir > 0) return STOPS.find((x) => x > v) ?? 1
          return [...STOPS].reverse().find((x) => x < v) ?? v
        }
        const trySnap = () => {
          if (snapping || !st.isActive) return
          const v = st.progress
          const target = targetFor(v, st.direction)
          if (Math.abs(target - v) < 0.004 || target >= 1) return
          snapping = true
          lenis.scrollTo(st.start + target * (st.end - st.start), {
            duration: SNAP_DURATION,
            easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), // cubic in-out: weicher Anlauf
            lock: true,
            onComplete: () => {
              snapping = false
            },
          })
        }
        const onLenisScroll = () => {
          if (snapping || !st.isActive) return
          clearTimeout(idle)
          // Sobald der Scroll eine Stufe verlassen hat, sofort losfahren — nicht erst warten, bis
          // Lenis ausgerollt ist (das war die spürbare Pause zwischen Impuls und Start).
          const v = st.progress
          const onStop = STOPS.some((x) => Math.abs(x - v) < SNAP_TOLERANCE)
          if (v >= 0.34 && !onStop) {
            trySnap()
            return
          }
          idle = setTimeout(trySnap, SNAP_IDLE_MS)
        }
        lenis.on('scroll', onLenisScroll)
        const cleanupSnap = () => {
          lenis.off('scroll', onLenisScroll)
          clearTimeout(idle)
        }
        // Phase 1 (0–0.36): Gerät wandert nach rechts und richtet sich dabei auf — fährt bewusst
        // über die Copy (Tim: „fand ich cool")
        tl.to(device, {rotate: 0, x: 0.25 * W(), y: 0, duration: 0.2, ease: 'power2.inOut'}, 0)
          .to('[data-live="old"]', {autoAlpha: 0, filter: 'blur(6px)', duration: 0.06}, 0.2)
          .to('[data-live="new"]', {autoAlpha: 1, duration: 0.06}, 0.21)
          .to('[data-live="w0"]', {yPercent: 0, autoAlpha: 1, duration: 0.07, ease: 'power2.out'}, 0.22)
          .to('[data-live="before"]', {autoAlpha: 0, y: -6, duration: 0.05}, 0.2)
          .to('[data-live="after"]', {autoAlpha: 1, y: 0, duration: 0.05}, 0.23)
          .to('[data-live="hs"]', {scale: 1, autoAlpha: 1, duration: 0.05, stagger: 0.03, ease: 'back.out(2)'}, 0.27)
          .to('[data-live="spec"]', {y: 0, autoAlpha: 1, duration: 0.05, stagger: 0.025}, 0.31)
        // Geräte-Zustände: Rahmen = padding, Ecken = borderRadius (Gerät + Screen) — alles native
        // CSS-Properties, die GSAP sauber liest und interpoliert.
        const tw = tablet().w
        const lw = laptop().w
        const ease = 'power2.inOut'
        // Der Artikel schaltet sein Layout per Container Query um (diskret) — deshalb blendet der
        // Inhalt in der Mitte jeder Verwandlung kurz aus und wieder ein, kein sichtbarer Ruck.
        const content = '[data-live="new"]'
        // Phase 2a (0.44–0.6): Phone → Tablet
        tl.to(device, {width: tw, height: tw * (4 / 3), padding: tw * 0.026, borderRadius: tw * 0.06, x: 0.2 * W(), y: 0.04 * H(), duration: 0.16, ease}, 0.44)
          .to(screen, {borderRadius: tw * 0.034, duration: 0.16, ease}, 0.44)
          .to(content, {autoAlpha: 0, duration: 0.05}, 0.45)
          .to(content, {autoAlpha: 1, duration: 0.06}, 0.54)
          .to('[data-live="w0"]', {yPercent: -110, autoAlpha: 0, duration: 0.08, ease: 'power2.in'}, 0.44)
          .to('[data-live="w1"]', {yPercent: 0, autoAlpha: 1, duration: 0.08, ease: 'power2.out'}, 0.5)
        // Phase 2b (0.66–0.84): Tablet → Laptop (+ Fuß klappt aus)
        tl.to(device, {width: lw, height: lw * 0.625, padding: lw * 0.013, borderRadius: lw * 0.018, x: 0.13 * W(), y: 0.19 * H(), duration: 0.18, ease}, 0.66)
          .to(screen, {borderRadius: lw * 0.006, duration: 0.18, ease}, 0.66)
          .to(content, {autoAlpha: 0, duration: 0.05}, 0.67)
          .to(content, {autoAlpha: 1, duration: 0.06}, 0.77)
          .to('[data-live="w1"]', {yPercent: -110, autoAlpha: 0, duration: 0.08, ease: 'power2.in'}, 0.66)
          .to('[data-live="w2"]', {yPercent: 0, autoAlpha: 1, duration: 0.08, ease: 'power2.out'}, 0.73)
        tl.to('[data-live="base"]', {scaleY: 1, opacity: 1, duration: 0.06, ease: 'power1.out'}, 0.8)
        tl.to({}, {duration: 0.1}) // Endzustand kurz stehen lassen
        return cleanupSnap
      })
    }

    // --- Beat 3: Tabelle sortiert beim Scrollen ---
    const test = root.querySelector<HTMLElement>('[data-beat="test"]')
    if (test && sorter) {
      const a = Number(test.dataset.sortA ?? 0)
      const b = Number(test.dataset.sortB ?? 2)
      let current = -1
      const onUpdate = (self: ScrollTrigger) => {
        if (sorter.manual) return
        const want = self.progress < 0.12 ? -1 : self.progress < 0.42 ? a : b
        if (want !== current) {
          current = want
          sorter.apply(want, true)
        }
      }
      mm.add('(min-width: 901px)', () => {
        ScrollTrigger.create({trigger: test, start: 'top top', end: '+=160%', pin: true, anticipatePin: 1, onUpdate})
      })
      mm.add('(max-width: 900px)', () => {
        ScrollTrigger.create({trigger: test, start: 'top 60%', end: 'bottom 70%', onUpdate})
      })
    }

    // --- Beat 4: App-Karten — jede Karte spielt ihre Funktion in Miniatur vor ---
    // WICHTIG: nach Beat 3 anlegen — ScrollTrigger berechnet Positionen in Erstellungsreihenfolge,
    // Trigger vor dem Test-Pin bekämen dessen Pin-Strecke (160 %) nicht eingerechnet.
    // Karten steigen gestaffelt ein; die Mini-Demo startet, sobald die Karte im Bild ist.
    // Offline + Zuerst-hier laufen einmal (Hover = nochmal), der Sprach-Schalter loopt langsam,
    // solange die Karte sichtbar ist.
    root.querySelectorAll<HTMLElement>('[data-app-card]').forEach((card, i) => {
      gsap.from(card, {y: 28, autoAlpha: 0, duration: 0.7, delay: i * 0.1, ease: 'power2.out', scrollTrigger: {trigger: card, start: 'top 88%'}})
      const tl = buildCardDemo(card)
      if (!tl) return
      if (card.dataset.appCard === 'lang') {
        ScrollTrigger.create({trigger: card, start: 'top 80%', end: 'bottom top', onEnter: () => tl.play(), onLeave: () => tl.pause(), onEnterBack: () => tl.play(), onLeaveBack: () => tl.pause()})
      } else {
        ScrollTrigger.create({trigger: card, start: 'top 78%', once: true, onEnter: () => tl.play()})
        card.addEventListener('mouseenter', () => { if (!tl.isActive()) tl.restart() })
      }
    })

    // --- Beat 6: Aktuelle Ausgabe — Cover steigt ein, Inhaltsverzeichnis-Zeilen folgen gestaffelt ---
    const issue = root.querySelector<HTMLElement>('[data-beat="issue"]')
    if (issue) {
      gsap.from(issue.querySelector('.lp-issue__cover'), {y: 40, autoAlpha: 0, duration: 0.9, ease: 'power2.out', scrollTrigger: {trigger: issue, start: 'top 75%'}})
      gsap.from(issue.querySelectorAll('[data-toc-row]'), {x: -16, autoAlpha: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out', scrollTrigger: {trigger: issue, start: 'top 70%'}})
    }
  }, root)
  cleanups.push(() => ctx.revert())

  // Deep-Link (#installieren aus der alten App): erst nach den Pins positionieren, sonst landet
  // der Sprung um die Pin-Strecken versetzt.
  requestAnimationFrame(() => {
    ScrollTrigger.refresh()
    if (location.hash) {
      const t = root.querySelector<HTMLElement>(location.hash)
      if (t) lenis.scrollTo(t, {offset: -72, immediate: true})
    }
  })

  return () => cleanups.forEach((f) => f())
}

// --- Beat 4: Mini-Demos der App-Karten ---------------------------------------------------------
// CSS zeigt den Endzustand (Reduced Motion). Hier werden die Startwerte gesetzt und eine pausierte
// Timeline gebaut; Abspielen übernimmt der ScrollTrigger in initLaunch.
function buildCardDemo(card: HTMLElement): gsap.core.Timeline | null {
  const q = (n: string) => card.querySelector<HTMLElement>(`[data-app="${n}"]`)!
  const accent = getComputedStyle(card).getPropertyValue('--lp-accent').trim() || '#94375b'
  const kind = card.dataset.appCard

  if (kind === 'offline') {
    // Balken füllt sich, MB zählen hoch → „Gespeichert ✓" → Flugmodus-Schalter kippt auf An.
    const bar = q('bar'), size = q('size'), done = q('done'), sw = q('switch'), knob = q('knob')
    const mb = Number(size.dataset.mb ?? 0)
    const counter = {v: 0}
    const tl = gsap.timeline({paused: true, defaults: {ease: 'power2.out'}})
    tl.set(bar, {scaleX: 0})
      .set(counter, {v: 0})
      .set(size, {autoAlpha: 1})
      .set(done, {autoAlpha: 0, scale: 0.6})
      .set(sw, {backgroundColor: '#d9d2c6'})
      .set(knob, {x: 0})
      .to(bar, {scaleX: 1, duration: 1.4, ease: 'power1.inOut'}, 0.3)
      .to(counter, {v: mb, duration: 1.4, ease: 'power1.inOut', onUpdate: () => { size.textContent = `${Math.round(counter.v)} MB` }}, 0.3)
      .to(size, {autoAlpha: 0, duration: 0.2}, 1.65)
      .to(done, {autoAlpha: 1, scale: 1, duration: 0.4, ease: 'back.out(2.5)'}, 1.7)
      .to(knob, {x: 16, duration: 0.3, ease: 'power2.inOut'}, 2.3)
      .to(sw, {backgroundColor: accent, duration: 0.3}, 2.3)
    return tl
  }

  if (kind === 'first') {
    // Zeitstrahl wächst; „Magazin · heute" poppt sofort, „Website · später" erst am Ende.
    const track = q('track'), a = q('pt-a'), b = q('pt-b')
    const tl = gsap.timeline({paused: true})
    tl.set(track, {scaleX: 0})
      .set([a, b], {scale: 0, autoAlpha: 0})
      .to(track, {scaleX: 1, duration: 1.8, ease: 'power1.inOut'}, 0.2)
      .to(a, {scale: 1, autoAlpha: 1, duration: 0.45, ease: 'back.out(2)'}, 0.45)
      .to(b, {scale: 1, autoAlpha: 1, duration: 0.45, ease: 'back.out(2)'}, 1.8)
    return tl
  }

  if (kind === 'lang') {
    // Schalter DE→EN, Titel rollt raus/rein; yoyo + Pause = ruhiges Hin und Her.
    const seg = q('seg'), knob = q('segknob'), lde = q('lbl-de'), len = q('lbl-en'), de = q('de'), en = q('en')
    const travel = () => seg.clientWidth - knob.offsetWidth - 6
    const tl = gsap.timeline({paused: true, repeat: -1, yoyo: true, repeatDelay: 1.8})
    tl.set(en, {yPercent: 40, autoAlpha: 0})
      .set(de, {yPercent: 0, autoAlpha: 1})
      .set(knob, {x: 0})
      .to(knob, {x: travel, duration: 0.35, ease: 'power2.inOut'}, 1.0)
      .to(lde, {color: '#6b6259', duration: 0.25}, 1.0)
      .to(len, {color: '#ffffff', duration: 0.25}, 1.05)
      .to(de, {yPercent: -40, autoAlpha: 0, duration: 0.3, ease: 'power2.in'}, 1.0)
      .to(en, {yPercent: 0, autoAlpha: 1, duration: 0.4, ease: 'power2.out'}, 1.15)
      .to({}, {duration: 0.6})
    return tl
  }
  return null
}

// --- Sortier-Tabelle: Zeilen werden im DOM umgehängt, FLIP-Animation via GSAP ------------------
// Klick auf einen Spaltenkopf schaltet auf „manuell" (der Scroll sortiert dann nicht mehr dazwischen).
function setupSortTable(table: HTMLElement, animate: boolean) {
  const body = table.querySelector<HTMLElement>('[data-rows]')!
  const original = Array.from(body.children) as HTMLElement[]
  const heads = Array.from(table.querySelectorAll<HTMLButtonElement>('[data-col]'))
  const state = {manual: false, col: -1, dir: 1}
  const num = (row: HTMLElement, col: number) => Number((row.dataset.v ?? '').split('|')[col] ?? 0)

  function apply(col: number, anim: boolean, dir = 1) {
    state.col = col
    state.dir = dir
    const before = new Map(original.map((r) => [r, r.getBoundingClientRect().top]))
    const order = col < 0 ? original.slice() : original.slice().sort((x, y) => (num(x, col) - num(y, col)) * dir)
    order.forEach((r) => body.appendChild(r))
    heads.forEach((h) => {
      const on = Number(h.dataset.col) === col
      h.classList.toggle('is-active', on)
      h.dataset.dir = on ? (dir > 0 ? 'asc' : 'desc') : ''
    })
    if (anim && animate) {
      order.forEach((r) => {
        const d = (before.get(r) ?? 0) - r.getBoundingClientRect().top
        if (d) gsap.fromTo(r, {y: d}, {y: 0, duration: 0.55, ease: 'power3.out', overwrite: true})
      })
    }
  }

  heads.forEach((h) =>
    h.addEventListener('click', () => {
      state.manual = true
      const col = Number(h.dataset.col)
      apply(col, true, state.col === col ? -state.dir : 1)
    }),
  )

  return {
    apply,
    get manual() {
      return state.manual
    },
  }
}
