export type PerformanceLevel = "sehr gut" | "gut" | "befriedigend" | "ausreichend";

export interface Textbaustein {
  id: string;
  subjectId: string;
  level: PerformanceLevel;
  text: string;
}

export const PERFORMANCE_LEVELS: PerformanceLevel[] = [
  "sehr gut",
  "gut",
  "befriedigend",
  "ausreichend",
];

export const TEXTBAUSTEINE: Textbaustein[] = [
  // Deutsch
  {
    id: "de-sg-1",
    subjectId: "deutsch",
    level: "sehr gut",
    text: "liest fluessig und mit sehr gutem Textverstaendnis vor.",
  },
  {
    id: "de-sg-2",
    subjectId: "deutsch",
    level: "sehr gut",
    text: "verfasst eigene Texte kreativ, fehlerfrei und mit grossem Wortschatz.",
  },
  {
    id: "de-sg-3",
    subjectId: "deutsch",
    level: "sehr gut",
    text: "beteiligt sich stets engagiert und mit hervorragenden Beitraegen am Unterrichtsgespraech.",
  },
  {
    id: "de-g-1",
    subjectId: "deutsch",
    level: "gut",
    text: "liest sicher und versteht Texte gut.",
  },
  {
    id: "de-g-2",
    subjectId: "deutsch",
    level: "gut",
    text: "schreibt eigene Texte weitgehend fehlerfrei und ansprechend.",
  },
  {
    id: "de-g-3",
    subjectId: "deutsch",
    level: "gut",
    text: "beteiligt sich regelmaessig mit guten Beitraegen am Unterricht.",
  },
  {
    id: "de-b-1",
    subjectId: "deutsch",
    level: "befriedigend",
    text: "liest Texte in angemessenem Tempo und versteht die wesentlichen Inhalte.",
  },
  {
    id: "de-b-2",
    subjectId: "deutsch",
    level: "befriedigend",
    text: "verfasst kurze Texte, die inhaltlich verstaendlich sind.",
  },
  {
    id: "de-b-3",
    subjectId: "deutsch",
    level: "befriedigend",
    text: "beteiligt sich gelegentlich am Unterrichtsgespraech.",
  },
  {
    id: "de-a-1",
    subjectId: "deutsch",
    level: "ausreichend",
    text: "liest einfache Texte mit Unterstuetzung.",
  },
  {
    id: "de-a-2",
    subjectId: "deutsch",
    level: "ausreichend",
    text: "benoetigt beim Schreiben noch Hilfestellung und Uebung.",
  },
  {
    id: "de-a-3",
    subjectId: "deutsch",
    level: "ausreichend",
    text: "beteiligt sich selten am Unterrichtsgespraech, kann aber auf Nachfrage antworten.",
  },

  // Mathematik
  {
    id: "ma-sg-1",
    subjectId: "mathematik",
    level: "sehr gut",
    text: "loest mathematische Aufgaben sicher und zuegig.",
  },
  {
    id: "ma-sg-2",
    subjectId: "mathematik",
    level: "sehr gut",
    text: "zeigt ein hervorragendes Zahlenverstaendnis und logisches Denken.",
  },
  {
    id: "ma-sg-3",
    subjectId: "mathematik",
    level: "sehr gut",
    text: "kann mathematische Zusammenhaenge eigenstaendig erkennen und erklaeren.",
  },
  {
    id: "ma-g-1",
    subjectId: "mathematik",
    level: "gut",
    text: "beherrscht die Grundrechenarten sicher.",
  },
  {
    id: "ma-g-2",
    subjectId: "mathematik",
    level: "gut",
    text: "loest Sachaufgaben mit guter Auffassungsgabe.",
  },
  {
    id: "ma-g-3",
    subjectId: "mathematik",
    level: "gut",
    text: "arbeitet sorgfaeltig und mit gutem Ergebnis.",
  },
  {
    id: "ma-b-1",
    subjectId: "mathematik",
    level: "befriedigend",
    text: "beherrscht die Grundrechenarten im Wesentlichen.",
  },
  {
    id: "ma-b-2",
    subjectId: "mathematik",
    level: "befriedigend",
    text: "benoetigt bei komplexeren Aufgaben gelegentlich Unterstuetzung.",
  },
  {
    id: "ma-b-3",
    subjectId: "mathematik",
    level: "befriedigend",
    text: "kann einfache Sachaufgaben selbststaendig loesen.",
  },
  {
    id: "ma-a-1",
    subjectId: "mathematik",
    level: "ausreichend",
    text: "benoetigt bei den Grundrechenarten noch Uebung und Unterstuetzung.",
  },
  {
    id: "ma-a-2",
    subjectId: "mathematik",
    level: "ausreichend",
    text: "loest einfache Aufgaben mit Hilfestellung.",
  },

  // Sachunterricht
  {
    id: "su-sg-1",
    subjectId: "sachunterricht",
    level: "sehr gut",
    text: "zeigt grosses Interesse an naturwissenschaftlichen und gesellschaftlichen Themen.",
  },
  {
    id: "su-sg-2",
    subjectId: "sachunterricht",
    level: "sehr gut",
    text: "bringt umfangreiches Vorwissen ein und stellt weitergehende Fragen.",
  },
  {
    id: "su-g-1",
    subjectId: "sachunterricht",
    level: "gut",
    text: "verfolgt den Unterricht mit Interesse und beteiligt sich aktiv.",
  },
  {
    id: "su-g-2",
    subjectId: "sachunterricht",
    level: "gut",
    text: "kann Lerninhalte gut wiedergeben und anwenden.",
  },
  {
    id: "su-b-1",
    subjectId: "sachunterricht",
    level: "befriedigend",
    text: "nimmt am Unterricht teil und kann grundlegende Inhalte wiedergeben.",
  },
  {
    id: "su-b-2",
    subjectId: "sachunterricht",
    level: "befriedigend",
    text: "zeigt bei einzelnen Themen besonderes Interesse.",
  },
  {
    id: "su-a-1",
    subjectId: "sachunterricht",
    level: "ausreichend",
    text: "benoetigt Unterstuetzung, um Unterrichtsinhalte zu erfassen.",
  },

  // Kunst
  {
    id: "ku-sg-1",
    subjectId: "kunst",
    level: "sehr gut",
    text: "zeigt grosse Kreativitaet und Ausdauer bei kuenstlerischen Aufgaben.",
  },
  {
    id: "ku-sg-2",
    subjectId: "kunst",
    level: "sehr gut",
    text: "setzt eigene Ideen fantasievoll und gekonnt um.",
  },
  {
    id: "ku-g-1",
    subjectId: "kunst",
    level: "gut",
    text: "arbeitet kreativ und mit Freude an kuenstlerischen Aufgaben.",
  },
  {
    id: "ku-g-2",
    subjectId: "kunst",
    level: "gut",
    text: "setzt Aufgabenstellungen gut und ideenreich um.",
  },
  {
    id: "ku-b-1",
    subjectId: "kunst",
    level: "befriedigend",
    text: "fuehrt kuenstlerische Aufgaben ordentlich aus.",
  },
  {
    id: "ku-a-1",
    subjectId: "kunst",
    level: "ausreichend",
    text: "benoetigt Anleitung und Ermutigung bei gestalterischen Aufgaben.",
  },

  // Musik
  {
    id: "mu-sg-1",
    subjectId: "musik",
    level: "sehr gut",
    text: "singt sicher und mit Freude, hat ein gutes Rhythmusgefuehl.",
  },
  {
    id: "mu-sg-2",
    subjectId: "musik",
    level: "sehr gut",
    text: "zeigt grosses musikalisches Talent und Begeisterung.",
  },
  {
    id: "mu-g-1",
    subjectId: "musik",
    level: "gut",
    text: "singt gerne und beteiligt sich engagiert am Musikunterricht.",
  },
  {
    id: "mu-g-2",
    subjectId: "musik",
    level: "gut",
    text: "kann Rhythmen gut nachklatschen und einfache Lieder sicher singen.",
  },
  {
    id: "mu-b-1",
    subjectId: "musik",
    level: "befriedigend",
    text: "beteiligt sich am gemeinsamen Singen und Musizieren.",
  },
  {
    id: "mu-a-1",
    subjectId: "musik",
    level: "ausreichend",
    text: "nimmt am Musikunterricht teil, zeigt aber wenig Eigeninitiative.",
  },

  // Sport
  {
    id: "sp-sg-1",
    subjectId: "sport",
    level: "sehr gut",
    text: "zeigt hervorragende koerperliche Leistungen und grosse Sportbegeisterung.",
  },
  {
    id: "sp-sg-2",
    subjectId: "sport",
    level: "sehr gut",
    text: "ist stets fair und motiviert Mitschueler zu sportlichen Aktivitaeten.",
  },
  {
    id: "sp-g-1",
    subjectId: "sport",
    level: "gut",
    text: "zeigt gute sportliche Leistungen und Einsatzbereitschaft.",
  },
  {
    id: "sp-g-2",
    subjectId: "sport",
    level: "gut",
    text: "beteiligt sich engagiert und fair am Sportunterricht.",
  },
  {
    id: "sp-b-1",
    subjectId: "sport",
    level: "befriedigend",
    text: "nimmt am Sportunterricht teil und gibt sich Muehe.",
  },
  {
    id: "sp-a-1",
    subjectId: "sport",
    level: "ausreichend",
    text: "benoetigt Ermutigung zur aktiven Teilnahme am Sportunterricht.",
  },

  // Religion/Ethik
  {
    id: "re-sg-1",
    subjectId: "religion-ethik",
    level: "sehr gut",
    text: "setzt sich nachdenklich und engagiert mit ethischen Fragestellungen auseinander.",
  },
  {
    id: "re-sg-2",
    subjectId: "religion-ethik",
    level: "sehr gut",
    text: "zeigt grosse Empathie und Respekt im Umgang mit anderen.",
  },
  {
    id: "re-g-1",
    subjectId: "religion-ethik",
    level: "gut",
    text: "beteiligt sich aktiv an Gespraechen ueber Werte und Zusammenleben.",
  },
  {
    id: "re-g-2",
    subjectId: "religion-ethik",
    level: "gut",
    text: "zeigt Verstaendnis fuer verschiedene Sichtweisen.",
  },
  {
    id: "re-b-1",
    subjectId: "religion-ethik",
    level: "befriedigend",
    text: "hoert bei ethischen Themen aufmerksam zu und aeussert sich gelegentlich.",
  },
  {
    id: "re-a-1",
    subjectId: "religion-ethik",
    level: "ausreichend",
    text: "nimmt am Unterricht teil, beteiligt sich aber selten an Diskussionen.",
  },

  // Englisch
  {
    id: "en-sg-1",
    subjectId: "englisch",
    level: "sehr gut",
    text: "versteht englische Anweisungen sofort und spricht mit grosser Sicherheit.",
  },
  {
    id: "en-sg-2",
    subjectId: "englisch",
    level: "sehr gut",
    text: "zeigt grosses Interesse an der englischen Sprache und lernt neuen Wortschatz schnell.",
  },
  {
    id: "en-g-1",
    subjectId: "englisch",
    level: "gut",
    text: "versteht einfache englische Saetze und kann sich in bekannten Situationen ausdruecken.",
  },
  {
    id: "en-g-2",
    subjectId: "englisch",
    level: "gut",
    text: "beteiligt sich gerne an englischen Spielen und Liedern.",
  },
  {
    id: "en-b-1",
    subjectId: "englisch",
    level: "befriedigend",
    text: "versteht grundlegende englische Begriffe und einfache Anweisungen.",
  },
  {
    id: "en-a-1",
    subjectId: "englisch",
    level: "ausreichend",
    text: "benoetigt Unterstuetzung beim Verstehen und Sprechen englischer Woerter.",
  },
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
