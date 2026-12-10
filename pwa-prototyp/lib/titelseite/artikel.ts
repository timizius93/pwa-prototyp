import type {Mag} from './data'

// Demo-Fließtext der Artikelseite (/titelseite/artikel). Alles PLATZHALTER: Der Text ist pro
// Magazin geschrieben, nicht pro Geschichte, und die Zahlen im Faktenkasten sind Beispielwerte.
export type ArtikelCopy = {
  author: string
  lead: string
  paras: string[]
  h2: string
  quote: string
  factsTitle: string
  facts: [string, string][]
}

export const ARTIKEL: Record<Mag['slug'], ArtikelCopy> = {
  downtown: {
    author: 'DOWNTOWN-Redaktion',
    lead: 'Weniger Gewicht, weniger Kabel, weniger Ausreden. Wir waren zwei Wochen im Stadtverkehr unterwegs und wollten wissen, wie viel Reduktion im Alltag wirklich trägt.',
    paras: [
      'Die Stadt ist ein ehrlicher Ort für Tests. Niemand interessiert sich für Datenblätter, wenn die Ampel auf Grün springt, der Lieferwagen in zweiter Reihe parkt und die Treppe zur S-Bahn näher ist als der Aufzug. Was zählt, ist, ob ein Produkt mitmacht oder im Weg steht.',
      'Genau dort setzt dieser Test an. Wir haben nicht gemessen, was sich messen lässt, sondern beobachtet, was sich im Alltag verändert: Welche Wege fahren wir plötzlich lieber? Was bleibt zu Hause, weil es zu umständlich ist? Und an welcher Stelle wünschen wir uns doch wieder mehr Ausstattung?',
      'Nach zwei Wochen ist das Bild erstaunlich klar. Reduktion funktioniert, solange sie konsequent gedacht ist. Sobald ein Detail fehlt, das man täglich braucht, kippt das Konzept von elegant zu anstrengend. Die Grenze verläuft schmaler, als es das Marketing verspricht.',
      'Am Ende steht keine Kaufempfehlung für alle, sondern eine ziemlich genaue Beschreibung der Menschen, für die das hier die beste Lösung ist. Wer sich darin wiederfindet, wird sehr glücklich. Alle anderen sparen sich Geld und Nerven.',
    ],
    h2: 'Was im Alltag wirklich zählt',
    quote: 'Reduktion ist kein Verzicht, solange nichts fehlt, das man jeden Tag braucht.',
    factsTitle: 'Auf einen Blick',
    facts: [['Preis', '2.490 €'], ['Gewicht', '16,2 kg'], ['Reichweite', '70 km'], ['Testdauer', '14 Tage']],
  },
  enduro: {
    author: 'ENDURO-Redaktion',
    lead: 'Vierzehn Bikes, ein Bikepark, eine Frage: Welches Rad macht dich schneller, ohne dir den Spaß zu nehmen? Unser größter Vergleichstest des Jahres liefert Antworten.',
    paras: [
      'Es gibt Bikes, die auf dem Papier alles richtig machen und auf dem Trail trotzdem nicht zünden. Und es gibt Bikes, bei denen nach der ersten Kurve klar ist, dass hier etwas zusammenpasst. Den Unterschied findet man nicht in Geometrietabellen, sondern in der Abfahrt.',
      'Deshalb sind wir jedes Rad auf denselben Strecken gefahren, mit denselben Reifen und mit derselben Crew. Wir haben getauscht, diskutiert, wieder getauscht. Erst wenn sich alle Tester einig waren oder genau wussten, warum sie es nicht sind, haben wir ein Urteil notiert.',
      'Auffällig ist, wie eng das Feld geworden ist. Wirklich schlechte Bikes gibt es in dieser Klasse nicht mehr. Die Unterschiede liegen im Charakter: Manche Räder verlangen eine aktive Fahrweise und belohnen sie, andere bügeln alles glatt und lassen dich dabei fast vergessen, wie schnell du bist.',
      'Unser Fazit fällt deshalb in zwei Teilen aus. Es gibt einen Testsieger, der die meisten Fahrer am glücklichsten macht. Und es gibt eine Handvoll Spezialisten, die für den richtigen Menschen die bessere Wahl sind.',
    ],
    h2: 'Eng beieinander, klar verschieden',
    quote: 'Schlechte Bikes gibt es in dieser Klasse nicht mehr. Die Frage ist, welches zu dir passt.',
    factsTitle: 'Der Test in Zahlen',
    facts: [['Bikes im Test', '14'], ['Tester', '6'], ['Tiefenmeter', '38.400'], ['Preisspanne', '4.999 – 11.499 €']],
  },
  emtb: {
    author: 'E-MOUNTAINBIKE-Redaktion',
    lead: 'Zwei Tage, eine Nacht draußen und nur so viel Gepäck, wie ans Bike passt. Ein Overnighter zeigt, was ein E-MTB jenseits der Feierabendrunde kann.',
    paras: [
      'Die beste Idee des Sommers beginnt mit einer schlechten Packliste. Zu viel Kleidung, zu wenig Wasser, und die Frage, wohin eigentlich der Schlafsack soll. Wer zum ersten Mal mit dem E-MTB über Nacht losfährt, lernt schnell, was wirklich wichtig ist.',
      'Der Motor verändert die Rechnung. Das Gepäck fällt bergauf kaum ins Gewicht, dafür wird die Reichweite zum Thema, über das am Lagerfeuer länger gesprochen wird als über die Route. Wir haben mitgeschrieben, wie weit wir mit welcher Unterstützungsstufe gekommen sind.',
      'Am zweiten Tag hat sich der Rhythmus eingestellt. Früh los, lange Pausen, spät ankommen. Das Bike ist dabei weniger Sportgerät als Transportmittel für ein kleines Abenteuer, das vor der Haustür beginnt und trotzdem weit weg führt.',
      'Was bleibt, ist die Erkenntnis, dass es für diese Art von Tour kein Spezialrad braucht. Ein paar Taschen, ein realistischer Plan für den Akku und die Bereitschaft, den Tag nicht durchzutakten, reichen völlig.',
    ],
    h2: 'Reichweite ist Planungssache',
    quote: 'Am Lagerfeuer wird länger über den Akku gesprochen als über die Route.',
    factsTitle: 'Die Tour in Zahlen',
    facts: [['Distanz', '96 km'], ['Höhenmeter', '2.350'], ['Akku', '2 × 800 Wh'], ['Gepäck', '9,5 kg']],
  },
  granfondo: {
    author: 'GRAN FONDO-Redaktion',
    lead: 'Achtzehn Gravel-Bikes, ein gemeinsamer Tag auf Schotter und Feldwegen und die Frage, wie viel Rennrad in einem guten Gravel-Bike stecken darf.',
    paras: [
      'Gravel war einmal die Antwort auf die Frage, was man mit einem Rennrad nicht machen sollte. Inzwischen ist daraus eine eigene Welt geworden, mit Rädern, die vom schnellen Allroad-Renner bis zum bepackten Abenteuerrad reichen. Ein Vergleich muss das aushalten.',
      'Wir haben deshalb nicht nach dem einen besten Bike gesucht, sondern nach den besten Antworten auf verschiedene Fragen. Wer will schnell sein, wer weit kommen, wer einfach raus? Jede dieser Fragen führt zu einem anderen Rad und zu anderen Kompromissen.',
      'Im Sattel zeigt sich, wie groß die Unterschiede sind. Reifenfreiheit, Sitzposition und Lenkverhalten prägen den Charakter stärker als das Gewicht. Manche Räder fühlen sich auf Asphalt verloren an, andere werden unruhig, sobald der Untergrund grob wird.',
      'Am Ende des Tages liegen Staub auf den Rahmen und sehr klare Notizen im Block. Die besten Bikes sind nicht die extremsten, sondern die, die ihren Einsatzbereich ehrlich benennen und dort keine Wünsche offen lassen.',
    ],
    h2: 'Eine Kategorie, viele Antworten',
    quote: 'Die besten Bikes sind nicht die extremsten, sondern die ehrlichsten.',
    factsTitle: 'Der Test in Zahlen',
    facts: [['Bikes im Test', '18'], ['Tester', '5'], ['Testkilometer', '1.240'], ['Reifenbreiten', '35 – 50 mm']],
  },
}
