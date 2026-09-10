'use client'

import {useEffect, useState} from 'react'
import type {LaunchConfig} from '@/lib/launch/types'
import {IconArrow, IconInstall, IconMenu, IconPlus, IconScan, IconShare} from './icons'

// Install-Beat (Sprungmarke #installieren) — geräteabhängig, siehe docs/launch-konzept.md §6.
// Erkennung läuft erst im Browser; bis dahin rendert der Server die iPhone-Variante (häufigster
// Fall auf Mobile), danach wird korrigiert. Zum Prüfen aller Varianten am Mac:
// ?device=ios | ios-other | android | desktop | installed

type Kind = 'ios-safari' | 'ios-other' | 'android' | 'desktop' | 'installed'

type BIP = Event & {prompt: () => Promise<void>; userChoice: Promise<{outcome: 'accepted' | 'dismissed'}>}

function detect(): Kind {
  const q = new URLSearchParams(location.search).get('device')
  if (q === 'ios') return 'ios-safari'
  if (q === 'ios-other' || q === 'android' || q === 'desktop' || q === 'installed') return q
  const nav = navigator as Navigator & {standalone?: boolean}
  const standalone = matchMedia('(display-mode: standalone)').matches || nav.standalone === true
  if (standalone) return 'installed'
  const ua = navigator.userAgent
  const iOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  if (iOS) {
    // Safari selbst: kein anderer Browser-/In-App-Marker im UA. Instagram/Facebook/Chrome/Firefox
    // auf iOS können nicht „Zum Home-Bildschirm" → Umweg über Safari.
    const other = /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|Instagram|FBAN|FBAV|FB_IAB|Line\/|Twitter|DuckDuckGo|Brave/.test(ua)
    return other ? 'ios-other' : 'ios-safari'
  }
  if (/Android/.test(ua)) return 'android'
  return 'desktop'
}

export function Install({c}: {c: LaunchConfig}) {
  const [kind, setKind] = useState<Kind>('ios-safari')
  const [mounted, setMounted] = useState(false)
  const [bip, setBip] = useState<BIP | null>(null)
  const [qr, setQr] = useState<string>('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setKind(detect())
    setMounted(true)
    const onBip = (e: Event) => {
      e.preventDefault()
      setBip(e as BIP)
    }
    const onInstalled = () => setKind('installed')
    window.addEventListener('beforeinstallprompt', onBip)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBip)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  // QR nur am Desktop bauen (Lib lazy, ~15 kB) — Ziel: dieselbe Seite am Handy, direkt beim Install-Beat.
  useEffect(() => {
    if (kind !== 'desktop') return
    const url = `${location.origin}${location.pathname}?utm_source=qr#installieren`
    import('qrcode').then((m) =>
      m.toString(url, {type: 'svg', margin: 0, color: {dark: '#111111', light: '#ffffff'}}).then(setQr),
    )
  }, [kind])

  const pageUrl = mounted ? `${location.origin}${location.pathname}` : ''

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl + '#installieren')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  const triggerPrompt = async () => {
    if (!bip) return
    await bip.prompt()
    const {outcome} = await bip.userChoice
    if (outcome === 'accepted') setKind('installed')
    setBip(null)
  }

  const kicker =
    kind === 'android' ? c.install.kickerAndroid
    : kind === 'desktop' ? c.install.kickerDesktop
    : kind === 'ios-other' ? c.install.kickerOther
    : c.install.kickerIos

  const OldApp = () => (
    <div className="lp-note">
      <strong>Du hattest schon die alte App?</strong>
      <span>Deine alten Ausgaben bleiben in der bisherigen App. Alles Neue findest du hier.</span>
    </div>
  )

  const IosSteps = () => (
    <ol className="lp-steps">
      <li className="lp-step" style={{['--i' as string]: 0}}>
        <div className="lp-step__head"><span className="lp-step__n">1</span><span>Tippe unten auf Teilen <IconShare /></span></div>
        <div className="lp-shot">[iOS-Screenshot: Safari-Leiste mit Teilen-Symbol]</div>
      </li>
      <li className="lp-step" style={{['--i' as string]: 1}}>
        <div className="lp-step__head"><span className="lp-step__n">2</span><span>Wähle „Zum Home-Bildschirm"</span></div>
        <div className="lp-shot">[iOS-Screenshot: Teilen-Menü, Eintrag markiert]</div>
      </li>
      <li className="lp-step" style={{['--i' as string]: 2}}>
        <div className="lp-step__head"><span className="lp-step__n">3</span><span>Tippe auf „Hinzufügen"</span></div>
        <div className="lp-shot">[iOS-Screenshot: {c.name}-Icon auf dem Home-Bildschirm]</div>
      </li>
    </ol>
  )

  return (
    <section className="lp-section lp-install" id="installieren" data-beat="install" data-kind={kind}>
      <div className="lp-wrap lp-install__grid">
        <header className="lp-head">
          <span className="lp-kicker"><i />{kicker}</span>
          {kind === 'installed' ? (
            <>
              <h2 className="lp-h2">{c.install.installedTitle}</h2>
              <p className="lp-lead">{c.install.installedText}</p>
              <div className="lp-actions">
                <a className="lp-btn" href={c.install.readUrl}>Weiterlesen <IconArrow /></a>
              </div>
            </>
          ) : (
            <>
              <h2 className="lp-h2">{c.install.title}</h2>
              <p className="lp-lead">{kind === 'desktop' ? c.install.subDesktop : c.install.subMobile}</p>
              {kind === 'desktop' && (
                <>
                  {/* Was am Handy passiert, in drei Schritten — gestaffelt eingeblendet (CSS, .is-inview) */}
                  <ol className="lp-ministeps" aria-label="So geht es am Handy weiter">
                    <li style={{['--i' as string]: 0}}><span className="lp-ministeps__n"><IconScan size={16} /></span>Scannen</li>
                    <li style={{['--i' as string]: 1}}><span className="lp-ministeps__n"><IconShare size={16} /></span>Teilen</li>
                    <li style={{['--i' as string]: 2}}><span className="lp-ministeps__n"><IconPlus size={14} /></span>Zum Home-Bildschirm</li>
                  </ol>
                  <div className="lp-actions">
                    <a className="lp-btn" href={c.install.readUrl}>Hier im Browser lesen <IconArrow /></a>
                    <span className="lp-small">{c.install.readNote}</span>
                  </div>
                </>
              )}
            </>
          )}
        </header>

        {kind === 'desktop' && (
          <div className="lp-qr">
            <div className="lp-qr__card">
              {/* Kamera-Sucher: vier Ecken rasten ein, eine Scan-Linie fährt über den Code (CSS-Animationen, starten mit .is-inview) */}
              <div className="lp-qr__frame">
                {qr ? <div className="lp-qr__svg" dangerouslySetInnerHTML={{__html: qr}} /> : <div className="lp-qr__svg" />}
                <i className="lp-qr__vf" aria-hidden="true"><b /><b /><b /><b /></i>
                <i className="lp-qr__scan" aria-hidden="true" />
              </div>
              <span className="lp-pill lp-pill--dashed">[QR-Code: Adresse der {c.name}-App]</span>
            </div>
            <span className="lp-small lp-qr__hint">Mit der Kamera scannen, fertig.</span>
          </div>
        )}

        {kind === 'ios-safari' && (
          <div className="lp-install__body">
            <IosSteps />
            <OldApp />
          </div>
        )}

        {kind === 'ios-other' && (
          <div className="lp-install__body">
            <div className="lp-card lp-card--hint">
              <strong>Diese Seite läuft gerade in einem anderen Browser.</strong>
              <span>„Zum Home-Bildschirm" gibt es nur in Safari. Öffne die Seite dort, dann sind es drei Schritte.</span>
              <div className="lp-actions">
                <a className="lp-btn" href={`x-safari-${pageUrl}#installieren`}>In Safari öffnen <IconArrow /></a>
                <button className="lp-btn lp-btn--ghost" type="button" onClick={copy}>{copied ? 'Kopiert' : 'Link kopieren'}</button>
              </div>
            </div>
            <IosSteps />
            <OldApp />
          </div>
        )}

        {kind === 'android' && (
          <div className="lp-install__body">
            {bip ? (
              <div className="lp-card lp-card--hint">
                <strong>Ein Tipp, fertig.</strong>
                <span>Android fragt dich einmal, ob {c.name} auf den Startbildschirm darf.</span>
                <div className="lp-actions">
                  <button className="lp-btn" type="button" onClick={triggerPrompt}><IconInstall /> Installieren</button>
                </div>
              </div>
            ) : (
              <ol className="lp-steps">
                <li className="lp-step" style={{['--i' as string]: 0}}>
                  <div className="lp-step__head"><span className="lp-step__n">1</span><span>Tippe oben rechts auf das Menü <IconMenu /></span></div>
                  <div className="lp-shot">[Android-Screenshot: Chrome-Menü]</div>
                </li>
                <li className="lp-step" style={{['--i' as string]: 1}}>
                  <div className="lp-step__head"><span className="lp-step__n">2</span><span>Wähle „App installieren" oder „Zum Startbildschirm"</span></div>
                  <div className="lp-shot">[Android-Screenshot: Menüeintrag markiert]</div>
                </li>
                <li className="lp-step" style={{['--i' as string]: 2}}>
                  <div className="lp-step__head"><span className="lp-step__n">3</span><span>Bestätige mit „Installieren"</span></div>
                  <div className="lp-shot">[Android-Screenshot: {c.name}-Icon auf dem Startbildschirm]</div>
                </li>
              </ol>
            )}
            <OldApp />
          </div>
        )}

        {kind !== 'desktop' && kind !== 'installed' && (
          <a className="lp-btn lp-btn--outline lp-install__read" href={c.install.readUrl}>{c.install.readLabel}</a>
        )}
      </div>
    </section>
  )
}
