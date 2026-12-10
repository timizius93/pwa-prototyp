// Inhalte des Titelseiten-Prototyps (/titelseite). Überschriften der drei Bike-Magazine sind
// PLATZHALTER, nur DOWNTOWN und die Ausgaben-Titel stammen aus echtem Material.
export type Story = {
  kick: string
  sache: string
  punch: string
  /** Zeile im Fuß („Außerdem auf dem Titel") */
  title: string
  /** lange Überschrift → kleinere Schriftstufe */
  long?: boolean
  /** sehr lange Überschrift (über ~55 Zeichen) → kleinste Schriftstufe */
  xl?: boolean
  photo?: {src: string; alt: string}
}

export type Mag = {
  slug: 'downtown' | 'enduro' | 'emtb' | 'granfondo'
  name: string
  short: string
  /** Akzent laut 41-Styleguide 2024 */
  acc: string
  /** hellere / dunklere Abstufung für Text auf dunklem bzw. hellem Grund */
  accDark: string
  accLight: string
  bgDark: string
  bgLight: string
  logoNeg: string
  logoPos: string
  /** Logo-Breite Desktop / Mobil in px */
  logoW: number
  logoWMobile: number
  menu: string[]
  minutes: number
  stories: Story[]
}

export const MAGS: Mag[] = [
  {
    slug: 'downtown',
    name: 'DOWNTOWN',
    short: 'DOWNTOWN',
    acc: '#97385B',
    accDark: '#E79AB9',
    accLight: '#97385B',
    bgDark: '#1A1519',
    bgLight: '#F6F1EE',
    logoNeg: '/logos/downtown-neg.png',
    logoPos: '/logos/downtown-pos.png',
    logoW: 560,
    logoWMobile: 350,
    menu: ['Inspiration', 'Vergleichstest', 'Mobilität', 'Outdoor & Gadgets', 'Lifestyle'],
    minutes: 9,
    stories: [
      {kick: 'TEST', sache: 'LEMMO ZERO im Test', punch: 'Less is more?', title: 'LEMMO ZERO: Less is more?', photo: {src: '/launch/downtown/lemmo.jpg', alt: 'LEMMO ZERO in der Stadt'}},
      {kick: 'REPORTAGE', sache: 'Reportage aus Patagonien', punch: 'Als Anfänger beim härtesten Pferderennen der Welt', title: 'Als Anfänger beim härtesten Pferderennen der Welt', long: true, photo: {src: '/launch/downtown/patagonien.jpg', alt: 'Pferderennen in Patagonien'}},
      {kick: 'HANDWERK', sache: 'Ein Damastmesser schmieden', punch: '18 Stunden Aufmerksamkeit', title: '18 Stunden Aufmerksamkeit: ein Damastmesser schmieden', long: true, photo: {src: '/launch/downtown/messer.jpg', alt: 'Ein Damastmesser wird geschmiedet'}},
      {kick: 'TEST', sache: 'Burley Hopper im Test', punch: 'Vom Lastenanhänger zum Bollerwagen und zurück: ein Anhänger für jeden Tag', title: 'Burley Hopper: vom Lastenanhänger zum Bollerwagen', xl: true, photo: {src: '/launch/downtown/burley.jpg', alt: 'Burley Hopper Lastenanhänger'}},
    ],
  },
  {
    slug: 'enduro',
    name: 'ENDURO',
    short: 'ENDURO',
    acc: '#0095DB',
    accDark: '#5CC0F0',
    accLight: '#0077B3',
    bgDark: '#141416',
    bgLight: '#F4F3F1',
    logoNeg: '/logos/enduro-neg.png',
    logoPos: '/logos/enduro-pos.png',
    logoW: 560,
    logoWMobile: 350,
    menu: ['Tests', 'Vergleichstests', 'Know-how', 'Stories', 'Magazin'],
    minutes: 12,
    stories: [
      {kick: 'VERGLEICHSTEST', sache: 'Best Enduro Bike 2026', punch: 'Zieh durch!', title: 'Best Enduro Bike 2026: Zieh durch!', photo: {src: '/titelseite/enduro-vergleich.jpg', alt: 'Zwei Fahrer im Anlieger'}},
      {kick: 'TEST', sache: 'Ghost Poacha im Test', punch: 'Wilderer im Wald', title: 'Ghost Poacha: Wilderer im Wald', photo: {src: '/titelseite/enduro-ghost.jpg', alt: 'Ghost Poacha auf einer Felsplatte'}},
      {kick: 'TEST', sache: 'Dharco Gravity Knee Pads', punch: 'Schoner, die man vergisst', title: 'Dharco Knee Pads: Schoner, die man vergisst', long: true, photo: {src: '/titelseite/enduro-dharco.jpg', alt: 'Knieschoner im Detail'}},
      {kick: 'MEINUNG', sache: '32 Zoll am Mountainbike', punch: 'Größer, schneller, sinnvoll? Was 32 Zoll auf dem Trail wirklich bringt', title: '32 Zoll: größer, schneller, sinnvoll?', xl: true, photo: {src: '/titelseite/enduro-32.jpg', alt: 'Mountainbike mit 32-Zoll-Laufrädern im Wald'}},
    ],
  },
  {
    slug: 'emtb',
    name: 'E-MOUNTAINBIKE',
    short: 'E-MTB',
    acc: '#00A983',
    accDark: '#3FD1AE',
    accLight: '#00805F',
    bgDark: '#141416',
    bgLight: '#F4F3F1',
    logoNeg: '/logos/emtb-neg.png',
    logoPos: '/logos/emtb-pos.png',
    logoW: 720,
    logoWMobile: 350,
    menu: ['Tests', 'Vergleichstests', 'Know-how', 'Stories', 'Magazin'],
    minutes: 10,
    stories: [
      {kick: 'ABENTEUER', sache: 'Overnighter mit dem E-MTB', punch: 'Akku voll, Kopf frei', title: 'Overnighter: Akku voll, Kopf frei', photo: {src: '/launch/emtb/story.jpg', alt: 'Zwei Fahrer mit bepackten E-MTBs'}},
      {kick: 'TITELTHEMA', sache: 'Aus der Ausgabe #044', punch: 'Was wollen wir erleben?', title: 'Was wollen wir erleben?', long: true, photo: {src: '/titelseite/emtb-044.jpg', alt: 'Bikepacking im Wald'}},
      {kick: 'EDITORIAL', sache: 'Aus der Ausgabe #042', punch: 'Run, Forrest, run!', title: 'Run, Forrest, run!', photo: {src: '/titelseite/emtb-042.jpg', alt: 'Fahrer auf einem Bergrücken'}},
      {kick: 'VERGLEICHSTEST', sache: 'Die Motoren der Saison', punch: 'Wer schiebt am besten? Die Motoren der Saison im großen Vergleich', title: 'Motoren: Wer schiebt am besten?', xl: true},
    ],
  },
  {
    slug: 'granfondo',
    name: 'GRAN FONDO',
    short: 'GRAN FONDO',
    acc: '#E63312',
    accDark: '#FF7A5C',
    accLight: '#C42A0E',
    bgDark: '#141416',
    bgLight: '#F4F3F1',
    logoNeg: '/logos/granfondo-neg.png',
    logoPos: '/logos/granfondo-pos.png',
    logoW: 260,
    logoWMobile: 180,
    menu: ['Tests', 'Vergleichstests', 'Know-how', 'Stories', 'Magazin'],
    minutes: 14,
    stories: [
      {kick: 'VERGLEICHSTEST', sache: 'Gravel-Bike-Test 2026', punch: 'Staub statt Asphalt', title: 'Gravel-Bikes: Staub statt Asphalt', photo: {src: '/launch/granfondo/story.jpg', alt: 'Gravel-Bikes auf einem Feld'}},
      {kick: 'TITELTHEMA', sache: 'Aus der Ausgabe #033', punch: 'Just a matter of time', title: 'Just a matter of time', photo: {src: '/titelseite/gf-033.jpg', alt: 'Rennradfahrer in einer Kurve'}},
      {kick: 'REPORTAGE', sache: 'Ein langer Tag in den Dolomiten', punch: 'Höhenmeter zum Frühstück, Espresso zum Abschluss: ein langer Tag in den Dolomiten', title: 'Dolomiten: Höhenmeter zum Frühstück', xl: true},
      {kick: 'KNOW-HOW', sache: 'Die richtige Reifenbreite', punch: 'Was wirklich schneller ist', title: 'Reifenbreite: Was wirklich schneller ist', long: true},
    ],
  },
]
