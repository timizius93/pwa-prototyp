import type {LaunchConfig} from './types'

// Copy-Bausteine, die für alle vier Magazine identisch sind (nur der Magazin-Name wird
// eingesetzt). Vorläufige Zeilen — Redaktion + Robin lesen drüber (Tim, 10.09.2026).
export function sharedCopy(name: string): Pick<LaunchConfig, 'app' | 'install' | 'outlook' | 'faq'> {
  return {
    app: {
      kicker: 'Die App',
      title: 'Was sie sonst noch kann.',
      cards: [
        {
          kind: 'offline',
          title: 'Offline lesen',
          text: 'Einmal speichern, überall lesen. Im Flieger, im Zug, im Zelt. Kein Download pro Ausgabe, du liest sofort und speicherst nur, wenn du willst.',
        },
        {
          kind: 'first',
          title: 'Zuerst hier',
          text: 'Tests und Reportagen erscheinen im Magazin, bevor sie auf der Website stehen. Du liest sie, bevor alle sie lesen.',
        },
        {
          kind: 'lang',
          title: 'Deutsch. English.',
          text: 'Jede Ausgabe in beiden Sprachen. Ein Tipp, und der Artikel wechselt.',
        },
      ],
      // Mini-Demos in den Karten (Beat 4). MB-Wert ist illustrativ, bis die echte Ausgabengröße
      // gemessen ist (siehe FAQ „[XX] MB").
      demo: {
        offline: {issue: 'Aktuelle Ausgabe', mb: 38, toggle: 'Flugmodus', done: 'Gespeichert'},
        first: {a: ['Magazin', 'heute'], b: ['Website', 'später']},
        lang: {de: ['Reportage', 'Am Ende der Welt.'], en: ['Feature', 'At the end of the world.']},
      },
      line: 'Kein Store · Kein Konto · Eine Adresse für Handy, Tablet und Laptop',
      oldAppLabel: 'Alte App?',
      oldAppText: 'Deine bisherigen Ausgaben bleiben dort. Alles Neue findest du hier.',
    },
    install: {
      title: 'Aufs Handy holen.',
      subMobile: 'Kein Store. Drei Schritte, keine Minute.',
      subDesktop:
        'Scanne den Code mit deinem Handy. Die Seite öffnet sich dort und führt dich in drei Schritten auf den Home-Bildschirm. Kein Store, kein Konto.',
      kickerIos: 'Für dein iPhone',
      kickerAndroid: 'Für dein Android-Handy',
      kickerDesktop: 'Am Laptop unterwegs',
      kickerOther: 'Fast geschafft',
      installedTitle: 'Du hast die App schon.',
      installedText: `${name} liegt auf deinem Home-Bildschirm. Weiterlesen?`,
      readLabel: 'Erst mal im Browser lesen',
      readUrl: '/',
      readNote: 'Eine Adresse für Handy, Tablet und Laptop.',
    },
    outlook: {
      kicker: 'Vier Magazine, eine App',
      title: `${name} macht den Anfang.`,
      text: 'Die anderen drei folgen. Wir sagen dir Bescheid.',
    },
    faq: [
      {q: 'Kostet das was?', a: 'Nein. Das Magazin bleibt kostenlos, ohne Abo und ohne Konto.'},
      {q: 'Brauche ich ein Konto?', a: 'Nein. Du öffnest die Adresse, fertig. Nichts anlegen, nichts bestätigen.'},
      {
        q: 'Was passiert mit der alten App?',
        a: 'Sie bleibt. Deine bisherigen Ausgaben liest du weiterhin dort. Alles Neue erscheint hier.',
      },
      {q: 'Geht das auch auf Tablet und Laptop?', a: 'Ja, gleiche Adresse. Auf dem Tablet auch als App auf dem Home-Bildschirm.'},
      {
        q: 'Wie viel Speicher braucht eine Ausgabe?',
        a: 'Zum Lesen gar keinen, sie kommt aus dem Netz. Offline speichern ist freiwillig, eine Ausgabe braucht dann etwa [XX] MB.',
      },
    ],
  }
}
