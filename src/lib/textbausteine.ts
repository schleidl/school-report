export type PerformanceLevel = "sehr gut" | "gut" | "befriedigend" | "ausreichend";

export interface Textbaustein {
  id: string;
  subjectId: string;
  level: PerformanceLevel;
  text: string;
  competencyArea: string;
}

export const PERFORMANCE_LEVELS: PerformanceLevel[] = [
  "sehr gut",
  "gut",
  "befriedigend",
  "ausreichend",
];

export const COMPETENCY_AREAS: Record<string, string[]> = {
  deutsch: ["Lesen", "Schreiben", "Sprechen/Zuhoeren", "Sprachgebrauch"],
  mathematik: ["Zahlen/Operationen", "Geometrie", "Groessen/Messen", "Sachaufgaben"],
  sachunterricht: ["Natur", "Gesellschaft", "Technik", "Raum/Zeit"],
  kunst: ["Gestalten", "Wahrnehmen", "Kunstbetrachtung"],
  musik: ["Singen/Musizieren", "Hoeren", "Rhythmik"],
  sport: ["Koerperwahrnehmung", "Spielen", "Turnen/Bewegen"],
  "religion-ethik": ["Miteinander", "Werte", "Fragen/Nachdenken"],
  englisch: ["Hoerverstehen", "Sprechen", "Lesen", "Wortschatz"],
};

export const TEXTBAUSTEINE: Textbaustein[] = [
  // === DEUTSCH ===
  // Lesen
  { id: "de-sg-l1", subjectId: "deutsch", level: "sehr gut", competencyArea: "Lesen", text: "liest fluessig und mit sehr gutem Textverstaendnis vor." },
  { id: "de-sg-l2", subjectId: "deutsch", level: "sehr gut", competencyArea: "Lesen", text: "erfasst komplexe Texte schnell und kann Inhalte praezise wiedergeben." },
  { id: "de-g-l1", subjectId: "deutsch", level: "gut", competencyArea: "Lesen", text: "liest sicher und versteht Texte gut." },
  { id: "de-g-l2", subjectId: "deutsch", level: "gut", competencyArea: "Lesen", text: "kann Texte sinnentnehmend lesen und Fragen dazu beantworten." },
  { id: "de-b-l1", subjectId: "deutsch", level: "befriedigend", competencyArea: "Lesen", text: "liest Texte in angemessenem Tempo und versteht die wesentlichen Inhalte." },
  { id: "de-b-l2", subjectId: "deutsch", level: "befriedigend", competencyArea: "Lesen", text: "kann einfache Texte selbststaendig erlesen." },
  { id: "de-a-l1", subjectId: "deutsch", level: "ausreichend", competencyArea: "Lesen", text: "liest einfache Texte mit Unterstuetzung." },
  { id: "de-a-l2", subjectId: "deutsch", level: "ausreichend", competencyArea: "Lesen", text: "benoetigt beim Lesen noch haeufig Hilfestellung." },
  // Schreiben
  { id: "de-sg-s1", subjectId: "deutsch", level: "sehr gut", competencyArea: "Schreiben", text: "verfasst eigene Texte kreativ, fehlerfrei und mit grossem Wortschatz." },
  { id: "de-sg-s2", subjectId: "deutsch", level: "sehr gut", competencyArea: "Schreiben", text: "schreibt aeusserst strukturiert und verwendet abwechslungsreiche Satzanfaenge." },
  { id: "de-g-s1", subjectId: "deutsch", level: "gut", competencyArea: "Schreiben", text: "schreibt eigene Texte weitgehend fehlerfrei und ansprechend." },
  { id: "de-g-s2", subjectId: "deutsch", level: "gut", competencyArea: "Schreiben", text: "beachtet Rechtschreibregeln zuverlaessig und schreibt leserlich." },
  { id: "de-b-s1", subjectId: "deutsch", level: "befriedigend", competencyArea: "Schreiben", text: "verfasst kurze Texte, die inhaltlich verstaendlich sind." },
  { id: "de-b-s2", subjectId: "deutsch", level: "befriedigend", competencyArea: "Schreiben", text: "beachtet grundlegende Rechtschreibregeln meist korrekt." },
  { id: "de-a-s1", subjectId: "deutsch", level: "ausreichend", competencyArea: "Schreiben", text: "benoetigt beim Schreiben noch Hilfestellung und Uebung." },
  { id: "de-a-s2", subjectId: "deutsch", level: "ausreichend", competencyArea: "Schreiben", text: "schreibt kurze Saetze mit Unterstuetzung." },
  // Sprechen/Zuhoeren
  { id: "de-sg-sp1", subjectId: "deutsch", level: "sehr gut", competencyArea: "Sprechen/Zuhoeren", text: "beteiligt sich stets engagiert und mit hervorragenden Beitraegen am Unterrichtsgespraech." },
  { id: "de-sg-sp2", subjectId: "deutsch", level: "sehr gut", competencyArea: "Sprechen/Zuhoeren", text: "hoert anderen aufmerksam zu und kann Gehoertes praezise zusammenfassen." },
  { id: "de-g-sp1", subjectId: "deutsch", level: "gut", competencyArea: "Sprechen/Zuhoeren", text: "beteiligt sich regelmaessig mit guten Beitraegen am Unterricht." },
  { id: "de-g-sp2", subjectId: "deutsch", level: "gut", competencyArea: "Sprechen/Zuhoeren", text: "hoert aufmerksam zu und kann Inhalte wiedergeben." },
  { id: "de-b-sp1", subjectId: "deutsch", level: "befriedigend", competencyArea: "Sprechen/Zuhoeren", text: "beteiligt sich gelegentlich am Unterrichtsgespraech." },
  { id: "de-b-sp2", subjectId: "deutsch", level: "befriedigend", competencyArea: "Sprechen/Zuhoeren", text: "kann Gehoertes in eigenen Worten teilweise wiedergeben." },
  { id: "de-a-sp1", subjectId: "deutsch", level: "ausreichend", competencyArea: "Sprechen/Zuhoeren", text: "beteiligt sich selten am Unterrichtsgespraech, kann aber auf Nachfrage antworten." },
  { id: "de-a-sp2", subjectId: "deutsch", level: "ausreichend", competencyArea: "Sprechen/Zuhoeren", text: "benoetigt Aufforderung zur muendlichen Mitarbeit." },
  // Sprachgebrauch
  { id: "de-sg-sg1", subjectId: "deutsch", level: "sehr gut", competencyArea: "Sprachgebrauch", text: "beherrscht Wortarten und Satzglieder sicher und wendet sie korrekt an." },
  { id: "de-sg-sg2", subjectId: "deutsch", level: "sehr gut", competencyArea: "Sprachgebrauch", text: "verwendet einen differenzierten Wortschatz und drueckt sich gewandt aus." },
  { id: "de-g-sg1", subjectId: "deutsch", level: "gut", competencyArea: "Sprachgebrauch", text: "kennt die wichtigsten Wortarten und kann Saetze korrekt bilden." },
  { id: "de-g-sg2", subjectId: "deutsch", level: "gut", competencyArea: "Sprachgebrauch", text: "drueckt sich klar und verstaendlich aus." },
  { id: "de-b-sg1", subjectId: "deutsch", level: "befriedigend", competencyArea: "Sprachgebrauch", text: "erkennt grundlegende Wortarten und bildet einfache Saetze." },
  { id: "de-a-sg1", subjectId: "deutsch", level: "ausreichend", competencyArea: "Sprachgebrauch", text: "hat noch Schwierigkeiten bei der Unterscheidung von Wortarten." },

  // === MATHEMATIK ===
  // Zahlen/Operationen
  { id: "ma-sg-z1", subjectId: "mathematik", level: "sehr gut", competencyArea: "Zahlen/Operationen", text: "loest mathematische Aufgaben sicher und zuegig." },
  { id: "ma-sg-z2", subjectId: "mathematik", level: "sehr gut", competencyArea: "Zahlen/Operationen", text: "zeigt ein hervorragendes Zahlenverstaendnis und logisches Denken." },
  { id: "ma-sg-z3", subjectId: "mathematik", level: "sehr gut", competencyArea: "Zahlen/Operationen", text: "beherrscht alle Grundrechenarten im erweiterten Zahlenraum fehlerfrei." },
  { id: "ma-g-z1", subjectId: "mathematik", level: "gut", competencyArea: "Zahlen/Operationen", text: "beherrscht die Grundrechenarten sicher." },
  { id: "ma-g-z2", subjectId: "mathematik", level: "gut", competencyArea: "Zahlen/Operationen", text: "rechnet zuverlaessig im behandelten Zahlenraum." },
  { id: "ma-b-z1", subjectId: "mathematik", level: "befriedigend", competencyArea: "Zahlen/Operationen", text: "beherrscht die Grundrechenarten im Wesentlichen." },
  { id: "ma-b-z2", subjectId: "mathematik", level: "befriedigend", competencyArea: "Zahlen/Operationen", text: "benoetigt bei komplexeren Aufgaben gelegentlich Unterstuetzung." },
  { id: "ma-a-z1", subjectId: "mathematik", level: "ausreichend", competencyArea: "Zahlen/Operationen", text: "benoetigt bei den Grundrechenarten noch Uebung und Unterstuetzung." },
  { id: "ma-a-z2", subjectId: "mathematik", level: "ausreichend", competencyArea: "Zahlen/Operationen", text: "loest einfache Aufgaben mit Hilfestellung." },
  // Geometrie
  { id: "ma-sg-ge1", subjectId: "mathematik", level: "sehr gut", competencyArea: "Geometrie", text: "erkennt und beschreibt geometrische Formen und Koerper sicher." },
  { id: "ma-sg-ge2", subjectId: "mathematik", level: "sehr gut", competencyArea: "Geometrie", text: "loest Aufgaben zur Symmetrie und Raumvorstellung mit Leichtigkeit." },
  { id: "ma-g-ge1", subjectId: "mathematik", level: "gut", competencyArea: "Geometrie", text: "kennt geometrische Grundformen und kann sie beschreiben." },
  { id: "ma-b-ge1", subjectId: "mathematik", level: "befriedigend", competencyArea: "Geometrie", text: "erkennt grundlegende geometrische Formen." },
  { id: "ma-a-ge1", subjectId: "mathematik", level: "ausreichend", competencyArea: "Geometrie", text: "benoetigt Hilfe beim Erkennen und Benennen geometrischer Formen." },
  // Groessen/Messen
  { id: "ma-sg-gm1", subjectId: "mathematik", level: "sehr gut", competencyArea: "Groessen/Messen", text: "kann sicher mit Groessen und Einheiten umgehen und diese umrechnen." },
  { id: "ma-g-gm1", subjectId: "mathematik", level: "gut", competencyArea: "Groessen/Messen", text: "arbeitet zuverlaessig mit Laengen, Gewichten und Zeiteinheiten." },
  { id: "ma-b-gm1", subjectId: "mathematik", level: "befriedigend", competencyArea: "Groessen/Messen", text: "kann einfache Messaufgaben loesen." },
  { id: "ma-a-gm1", subjectId: "mathematik", level: "ausreichend", competencyArea: "Groessen/Messen", text: "benoetigt Unterstuetzung beim Umgang mit Masseinheiten." },
  // Sachaufgaben
  { id: "ma-sg-sa1", subjectId: "mathematik", level: "sehr gut", competencyArea: "Sachaufgaben", text: "kann mathematische Zusammenhaenge eigenstaendig erkennen und erklaeren." },
  { id: "ma-sg-sa2", subjectId: "mathematik", level: "sehr gut", competencyArea: "Sachaufgaben", text: "loest Sachaufgaben systematisch und findet auch kreative Loesungswege." },
  { id: "ma-g-sa1", subjectId: "mathematik", level: "gut", competencyArea: "Sachaufgaben", text: "loest Sachaufgaben mit guter Auffassungsgabe." },
  { id: "ma-b-sa1", subjectId: "mathematik", level: "befriedigend", competencyArea: "Sachaufgaben", text: "kann einfache Sachaufgaben selbststaendig loesen." },
  { id: "ma-a-sa1", subjectId: "mathematik", level: "ausreichend", competencyArea: "Sachaufgaben", text: "benoetigt Hilfe beim Erkennen der Rechenoperation in Sachaufgaben." },

  // === SACHUNTERRICHT ===
  // Natur
  { id: "su-sg-n1", subjectId: "sachunterricht", level: "sehr gut", competencyArea: "Natur", text: "zeigt grosses Interesse an naturwissenschaftlichen Themen und fuehrt Versuche eigenstaendig durch." },
  { id: "su-sg-n2", subjectId: "sachunterricht", level: "sehr gut", competencyArea: "Natur", text: "beobachtet Naturphaenomene aufmerksam und zieht eigenstaendig Schluesse." },
  { id: "su-g-n1", subjectId: "sachunterricht", level: "gut", competencyArea: "Natur", text: "kann Naturphaenomene beschreiben und einfache Zusammenhaenge erkennen." },
  { id: "su-b-n1", subjectId: "sachunterricht", level: "befriedigend", competencyArea: "Natur", text: "nimmt an naturwissenschaftlichen Versuchen teil und kann Ergebnisse benennen." },
  { id: "su-a-n1", subjectId: "sachunterricht", level: "ausreichend", competencyArea: "Natur", text: "benoetigt Unterstuetzung beim Verstehen naturwissenschaftlicher Zusammenhaenge." },
  // Gesellschaft
  { id: "su-sg-g1", subjectId: "sachunterricht", level: "sehr gut", competencyArea: "Gesellschaft", text: "bringt umfangreiches Vorwissen zu gesellschaftlichen Themen ein und stellt weitergehende Fragen." },
  { id: "su-g-g1", subjectId: "sachunterricht", level: "gut", competencyArea: "Gesellschaft", text: "verfolgt den Unterricht mit Interesse und beteiligt sich aktiv an Diskussionen." },
  { id: "su-b-g1", subjectId: "sachunterricht", level: "befriedigend", competencyArea: "Gesellschaft", text: "kann grundlegende gesellschaftliche Zusammenhaenge wiedergeben." },
  { id: "su-a-g1", subjectId: "sachunterricht", level: "ausreichend", competencyArea: "Gesellschaft", text: "benoetigt Hilfe beim Verstehen gesellschaftlicher Themen." },
  // Technik
  { id: "su-sg-t1", subjectId: "sachunterricht", level: "sehr gut", competencyArea: "Technik", text: "zeigt grosses Geschick beim Bauen und Konstruieren und entwickelt eigene Loesungen." },
  { id: "su-g-t1", subjectId: "sachunterricht", level: "gut", competencyArea: "Technik", text: "kann technische Aufgaben nach Anleitung gut umsetzen." },
  { id: "su-b-t1", subjectId: "sachunterricht", level: "befriedigend", competencyArea: "Technik", text: "fuehrt einfache technische Aufgaben mit Anleitung durch." },
  { id: "su-a-t1", subjectId: "sachunterricht", level: "ausreichend", competencyArea: "Technik", text: "benoetigt viel Unterstuetzung bei technischen Aufgaben." },
  // Raum/Zeit
  { id: "su-sg-rz1", subjectId: "sachunterricht", level: "sehr gut", competencyArea: "Raum/Zeit", text: "orientiert sich sicher auf Karten und kann historische Ablaeufe einordnen." },
  { id: "su-g-rz1", subjectId: "sachunterricht", level: "gut", competencyArea: "Raum/Zeit", text: "kann Lerninhalte zu Raum und Zeit gut wiedergeben und anwenden." },
  { id: "su-b-rz1", subjectId: "sachunterricht", level: "befriedigend", competencyArea: "Raum/Zeit", text: "zeigt bei einzelnen Themen zu Raum und Zeit besonderes Interesse." },
  { id: "su-a-rz1", subjectId: "sachunterricht", level: "ausreichend", competencyArea: "Raum/Zeit", text: "benoetigt Unterstuetzung bei der zeitlichen und raeumlichen Orientierung." },

  // === KUNST ===
  // Gestalten
  { id: "ku-sg-g1", subjectId: "kunst", level: "sehr gut", competencyArea: "Gestalten", text: "zeigt grosse Kreativitaet und Ausdauer bei kuenstlerischen Aufgaben." },
  { id: "ku-sg-g2", subjectId: "kunst", level: "sehr gut", competencyArea: "Gestalten", text: "setzt eigene Ideen fantasievoll und gekonnt um." },
  { id: "ku-g-g1", subjectId: "kunst", level: "gut", competencyArea: "Gestalten", text: "arbeitet kreativ und mit Freude an kuenstlerischen Aufgaben." },
  { id: "ku-g-g2", subjectId: "kunst", level: "gut", competencyArea: "Gestalten", text: "setzt Aufgabenstellungen gut und ideenreich um." },
  { id: "ku-b-g1", subjectId: "kunst", level: "befriedigend", competencyArea: "Gestalten", text: "fuehrt kuenstlerische Aufgaben ordentlich aus." },
  { id: "ku-b-g2", subjectId: "kunst", level: "befriedigend", competencyArea: "Gestalten", text: "setzt Gestaltungsaufgaben nach Vorgabe um." },
  { id: "ku-a-g1", subjectId: "kunst", level: "ausreichend", competencyArea: "Gestalten", text: "benoetigt Anleitung und Ermutigung bei gestalterischen Aufgaben." },
  // Wahrnehmen
  { id: "ku-sg-w1", subjectId: "kunst", level: "sehr gut", competencyArea: "Wahrnehmen", text: "nimmt Farben, Formen und Details in der Umgebung differenziert wahr." },
  { id: "ku-g-w1", subjectId: "kunst", level: "gut", competencyArea: "Wahrnehmen", text: "kann visuelle Eindruecke beschreiben und vergleichen." },
  { id: "ku-b-w1", subjectId: "kunst", level: "befriedigend", competencyArea: "Wahrnehmen", text: "nimmt Farben und Formen bewusst wahr." },
  { id: "ku-a-w1", subjectId: "kunst", level: "ausreichend", competencyArea: "Wahrnehmen", text: "benoetigt Anregungen zur bewussten Wahrnehmung." },
  // Kunstbetrachtung
  { id: "ku-sg-kb1", subjectId: "kunst", level: "sehr gut", competencyArea: "Kunstbetrachtung", text: "kann Kunstwerke differenziert beschreiben und eigene Meinungen begruenden." },
  { id: "ku-g-kb1", subjectId: "kunst", level: "gut", competencyArea: "Kunstbetrachtung", text: "aeussert sich interessiert zu Kunstwerken und erkennt Gestaltungsmittel." },
  { id: "ku-b-kb1", subjectId: "kunst", level: "befriedigend", competencyArea: "Kunstbetrachtung", text: "kann einfache Aussagen zu Kunstwerken machen." },
  { id: "ku-a-kb1", subjectId: "kunst", level: "ausreichend", competencyArea: "Kunstbetrachtung", text: "benoetigt Hilfe bei der Beschreibung von Kunstwerken." },

  // === MUSIK ===
  // Singen/Musizieren
  { id: "mu-sg-sm1", subjectId: "musik", level: "sehr gut", competencyArea: "Singen/Musizieren", text: "singt sicher und mit Freude, hat ein gutes Rhythmusgefuehl." },
  { id: "mu-sg-sm2", subjectId: "musik", level: "sehr gut", competencyArea: "Singen/Musizieren", text: "zeigt grosses musikalisches Talent und Begeisterung beim Musizieren." },
  { id: "mu-g-sm1", subjectId: "musik", level: "gut", competencyArea: "Singen/Musizieren", text: "singt gerne und beteiligt sich engagiert am Musikunterricht." },
  { id: "mu-g-sm2", subjectId: "musik", level: "gut", competencyArea: "Singen/Musizieren", text: "kann einfache Lieder sicher und texttreu singen." },
  { id: "mu-b-sm1", subjectId: "musik", level: "befriedigend", competencyArea: "Singen/Musizieren", text: "beteiligt sich am gemeinsamen Singen und Musizieren." },
  { id: "mu-a-sm1", subjectId: "musik", level: "ausreichend", competencyArea: "Singen/Musizieren", text: "nimmt am Singen teil, singt aber noch unsicher." },
  // Hoeren
  { id: "mu-sg-h1", subjectId: "musik", level: "sehr gut", competencyArea: "Hoeren", text: "hoert Musik aufmerksam und kann Instrumente und Stimmungen sicher benennen." },
  { id: "mu-g-h1", subjectId: "musik", level: "gut", competencyArea: "Hoeren", text: "kann verschiedene Instrumente beim Hoeren unterscheiden." },
  { id: "mu-b-h1", subjectId: "musik", level: "befriedigend", competencyArea: "Hoeren", text: "hoert Musikstuecken aufmerksam zu." },
  { id: "mu-a-h1", subjectId: "musik", level: "ausreichend", competencyArea: "Hoeren", text: "benoetigt Anleitung beim aufmerksamen Zuhoeren." },
  // Rhythmik
  { id: "mu-sg-r1", subjectId: "musik", level: "sehr gut", competencyArea: "Rhythmik", text: "kann Rhythmen sicher nachklatschen und eigene Rhythmen erfinden." },
  { id: "mu-g-r1", subjectId: "musik", level: "gut", competencyArea: "Rhythmik", text: "kann Rhythmen gut nachklatschen und sich rhythmisch bewegen." },
  { id: "mu-b-r1", subjectId: "musik", level: "befriedigend", competencyArea: "Rhythmik", text: "kann einfache Rhythmen nachvollziehen." },
  { id: "mu-a-r1", subjectId: "musik", level: "ausreichend", competencyArea: "Rhythmik", text: "nimmt am Musikunterricht teil, zeigt aber wenig Eigeninitiative bei rhythmischen Uebungen." },

  // === SPORT ===
  // Koerperwahrnehmung
  { id: "sp-sg-k1", subjectId: "sport", level: "sehr gut", competencyArea: "Koerperwahrnehmung", text: "zeigt hervorragende koerperliche Leistungen und grosse Sportbegeisterung." },
  { id: "sp-sg-k2", subjectId: "sport", level: "sehr gut", competencyArea: "Koerperwahrnehmung", text: "verfuegt ueber eine ausgezeichnete Koerperkoordination und Beweglichkeit." },
  { id: "sp-g-k1", subjectId: "sport", level: "gut", competencyArea: "Koerperwahrnehmung", text: "zeigt gute sportliche Leistungen und Einsatzbereitschaft." },
  { id: "sp-b-k1", subjectId: "sport", level: "befriedigend", competencyArea: "Koerperwahrnehmung", text: "nimmt am Sportunterricht teil und gibt sich Muehe." },
  { id: "sp-a-k1", subjectId: "sport", level: "ausreichend", competencyArea: "Koerperwahrnehmung", text: "benoetigt Ermutigung zur aktiven Teilnahme am Sportunterricht." },
  // Spielen
  { id: "sp-sg-sp1", subjectId: "sport", level: "sehr gut", competencyArea: "Spielen", text: "ist stets fair und motiviert Mitschueler zu sportlichen Aktivitaeten." },
  { id: "sp-sg-sp2", subjectId: "sport", level: "sehr gut", competencyArea: "Spielen", text: "zeigt ausgepraegte Spielintelligenz und Teamfaehigkeit." },
  { id: "sp-g-sp1", subjectId: "sport", level: "gut", competencyArea: "Spielen", text: "beteiligt sich engagiert und fair am Sportunterricht." },
  { id: "sp-b-sp1", subjectId: "sport", level: "befriedigend", competencyArea: "Spielen", text: "haelt sich an Spielregeln und beteiligt sich." },
  { id: "sp-a-sp1", subjectId: "sport", level: "ausreichend", competencyArea: "Spielen", text: "benoetigt Unterstuetzung bei Mannschaftsspielen." },
  // Turnen/Bewegen
  { id: "sp-sg-t1", subjectId: "sport", level: "sehr gut", competencyArea: "Turnen/Bewegen", text: "fuehrt Turnuebungen sicher und mit hoher Koerperbeherrschung aus." },
  { id: "sp-g-t1", subjectId: "sport", level: "gut", competencyArea: "Turnen/Bewegen", text: "bewegt sich sicher an Geraeten und zeigt gute Grundfertigkeiten." },
  { id: "sp-b-t1", subjectId: "sport", level: "befriedigend", competencyArea: "Turnen/Bewegen", text: "fuehrt einfache Turnuebungen mit Anleitung aus." },
  { id: "sp-a-t1", subjectId: "sport", level: "ausreichend", competencyArea: "Turnen/Bewegen", text: "benoetigt Hilfe und Ermutigung bei Turnuebungen." },

  // === RELIGION/ETHIK ===
  // Miteinander
  { id: "re-sg-m1", subjectId: "religion-ethik", level: "sehr gut", competencyArea: "Miteinander", text: "zeigt grosse Empathie und Respekt im Umgang mit anderen." },
  { id: "re-sg-m2", subjectId: "religion-ethik", level: "sehr gut", competencyArea: "Miteinander", text: "setzt sich fuer ein gutes Miteinander in der Klasse ein." },
  { id: "re-g-m1", subjectId: "religion-ethik", level: "gut", competencyArea: "Miteinander", text: "beteiligt sich aktiv an Gespraechen ueber Zusammenleben." },
  { id: "re-b-m1", subjectId: "religion-ethik", level: "befriedigend", competencyArea: "Miteinander", text: "kann Regeln des Zusammenlebens benennen." },
  { id: "re-a-m1", subjectId: "religion-ethik", level: "ausreichend", competencyArea: "Miteinander", text: "benoetigt Hilfe bei der Reflexion ueber Gemeinschaft." },
  // Werte
  { id: "re-sg-w1", subjectId: "religion-ethik", level: "sehr gut", competencyArea: "Werte", text: "setzt sich nachdenklich und engagiert mit ethischen Fragestellungen auseinander." },
  { id: "re-g-w1", subjectId: "religion-ethik", level: "gut", competencyArea: "Werte", text: "zeigt Verstaendnis fuer verschiedene Sichtweisen und Werte." },
  { id: "re-b-w1", subjectId: "religion-ethik", level: "befriedigend", competencyArea: "Werte", text: "hoert bei ethischen Themen aufmerksam zu und aeussert sich gelegentlich." },
  { id: "re-a-w1", subjectId: "religion-ethik", level: "ausreichend", competencyArea: "Werte", text: "nimmt am Unterricht teil, beteiligt sich aber selten an Diskussionen ueber Werte." },
  // Fragen/Nachdenken
  { id: "re-sg-f1", subjectId: "religion-ethik", level: "sehr gut", competencyArea: "Fragen/Nachdenken", text: "stellt tiefgruendige Fragen und denkt ueber existenzielle Themen nach." },
  { id: "re-g-f1", subjectId: "religion-ethik", level: "gut", competencyArea: "Fragen/Nachdenken", text: "stellt Fragen zu Sinnfragen und denkt darueber nach." },
  { id: "re-b-f1", subjectId: "religion-ethik", level: "befriedigend", competencyArea: "Fragen/Nachdenken", text: "hoert bei philosophischen Fragen zu und kann einfache Aussagen machen." },
  { id: "re-a-f1", subjectId: "religion-ethik", level: "ausreichend", competencyArea: "Fragen/Nachdenken", text: "benoetigt Anregungen zum Nachdenken ueber philosophische Fragen." },

  // === ENGLISCH ===
  // Hoerverstehen
  { id: "en-sg-hv1", subjectId: "englisch", level: "sehr gut", competencyArea: "Hoerverstehen", text: "versteht englische Anweisungen sofort und reagiert sicher." },
  { id: "en-sg-hv2", subjectId: "englisch", level: "sehr gut", competencyArea: "Hoerverstehen", text: "erfasst auch laengere englische Hoertexte und kann Details wiedergeben." },
  { id: "en-g-hv1", subjectId: "englisch", level: "gut", competencyArea: "Hoerverstehen", text: "versteht einfache englische Saetze und Anweisungen gut." },
  { id: "en-b-hv1", subjectId: "englisch", level: "befriedigend", competencyArea: "Hoerverstehen", text: "versteht grundlegende englische Begriffe und einfache Anweisungen." },
  { id: "en-a-hv1", subjectId: "englisch", level: "ausreichend", competencyArea: "Hoerverstehen", text: "benoetigt Unterstuetzung beim Verstehen englischer Anweisungen." },
  // Sprechen
  { id: "en-sg-s1", subjectId: "englisch", level: "sehr gut", competencyArea: "Sprechen", text: "spricht mit grosser Sicherheit und guter Aussprache." },
  { id: "en-g-s1", subjectId: "englisch", level: "gut", competencyArea: "Sprechen", text: "kann sich in bekannten Situationen auf Englisch ausdruecken." },
  { id: "en-b-s1", subjectId: "englisch", level: "befriedigend", competencyArea: "Sprechen", text: "spricht einzelne englische Saetze und Ausdruecke nach." },
  { id: "en-a-s1", subjectId: "englisch", level: "ausreichend", competencyArea: "Sprechen", text: "benoetigt Unterstuetzung beim Sprechen englischer Woerter." },
  // Lesen
  { id: "en-sg-le1", subjectId: "englisch", level: "sehr gut", competencyArea: "Lesen", text: "liest englische Texte fliessend und versteht die Inhalte." },
  { id: "en-g-le1", subjectId: "englisch", level: "gut", competencyArea: "Lesen", text: "liest einfache englische Texte und versteht deren Inhalt." },
  { id: "en-b-le1", subjectId: "englisch", level: "befriedigend", competencyArea: "Lesen", text: "kann einzelne englische Woerter und kurze Saetze erlesen." },
  { id: "en-a-le1", subjectId: "englisch", level: "ausreichend", competencyArea: "Lesen", text: "benoetigt Hilfe beim Lesen englischer Woerter." },
  // Wortschatz
  { id: "en-sg-wo1", subjectId: "englisch", level: "sehr gut", competencyArea: "Wortschatz", text: "zeigt grosses Interesse an der englischen Sprache und lernt neuen Wortschatz schnell." },
  { id: "en-sg-wo2", subjectId: "englisch", level: "sehr gut", competencyArea: "Wortschatz", text: "verfuegt ueber einen umfangreichen englischen Wortschatz." },
  { id: "en-g-wo1", subjectId: "englisch", level: "gut", competencyArea: "Wortschatz", text: "beteiligt sich gerne an englischen Spielen und Liedern und merkt sich Vokabeln gut." },
  { id: "en-b-wo1", subjectId: "englisch", level: "befriedigend", competencyArea: "Wortschatz", text: "kennt einen Grundwortschatz an englischen Woertern." },
  { id: "en-a-wo1", subjectId: "englisch", level: "ausreichend", competencyArea: "Wortschatz", text: "hat noch einen begrenzten englischen Wortschatz." },
];

export function getTextbausteineBySubject(subjectId: string): Textbaustein[] {
  return TEXTBAUSTEINE.filter((tb) => tb.subjectId === subjectId);
}

export function getTextbausteineBySubjectAndLevel(
  subjectId: string,
  level: PerformanceLevel
): Textbaustein[] {
  return TEXTBAUSTEINE.filter(
    (tb) => tb.subjectId === subjectId && tb.level === level
  );
}

export function getTextbausteineBySubjectAndArea(
  subjectId: string,
  competencyArea: string
): Textbaustein[] {
  return TEXTBAUSTEINE.filter(
    (tb) => tb.subjectId === subjectId && tb.competencyArea === competencyArea
  );
}
