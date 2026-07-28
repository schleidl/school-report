export type RatingLevel = "sehr gut" | "gut" | "befriedigend" | "ausreichend";

export const RATING_LEVELS: RatingLevel[] = [
  "sehr gut",
  "gut",
  "befriedigend",
  "ausreichend",
];

export interface FormfixSubcategory {
  id: string;
  name: string;
  formulations: Record<RatingLevel, string>;
}

export interface FormfixCategory {
  id: string;
  name: string;
  subcategories: FormfixSubcategory[];
}

export const FORMFIX_CATEGORIES: FormfixCategory[] = [
  {
    id: "arbeitsverhalten",
    name: "Arbeitsverhalten",
    subcategories: [
      {
        id: "selbststaendigkeit",
        name: "Selbststaendigkeit",
        formulations: {
          "sehr gut":
            "arbeitet stets eigenstaendig und findet kreative Loesungswege",
          gut: "arbeitet ueberwiegend selbststaendig und benoetigt nur selten Hilfestellung",
          befriedigend:
            "arbeitet mit gelegentlicher Unterstuetzung weitgehend selbststaendig",
          ausreichend:
            "benoetigt haeufig Anleitung und Hilfestellung bei der Bearbeitung von Aufgaben",
        },
      },
      {
        id: "sorgfalt",
        name: "Sorgfalt",
        formulations: {
          "sehr gut":
            "erledigt alle Aufgaben mit grosser Sorgfalt und Genauigkeit",
          gut: "arbeitet in der Regel sorgfaeltig und achtet auf eine ordentliche Darstellung",
          befriedigend:
            "arbeitet meist sorgfaeltig, koennte aber stellenweise genauer sein",
          ausreichend:
            "muss noch lernen, Aufgaben sorgfaeltiger und gewissenhafter zu erledigen",
        },
      },
      {
        id: "ausdauer",
        name: "Ausdauer",
        formulations: {
          "sehr gut":
            "zeigt eine ausgezeichnete Ausdauer und arbeitet auch bei schwierigen Aufgaben konzentriert weiter",
          gut: "arbeitet ausdauernd und laesst sich auch von Schwierigkeiten nicht leicht entmutigen",
          befriedigend:
            "zeigt eine zufriedenstellende Ausdauer, gibt bei laengeren Aufgaben aber gelegentlich vorzeitig auf",
          ausreichend:
            "hat Schwierigkeiten, laengere Arbeitsphasen durchzuhalten und benoetigt regelmaessige Motivation",
        },
      },
      {
        id: "zuverlaessigkeit",
        name: "Zuverlaessigkeit",
        formulations: {
          "sehr gut":
            "erledigt alle uebertragenen Aufgaben stets zuverlaessig und termingerecht",
          gut: "erledigt Aufgaben zuverlaessig und haelt Absprachen ein",
          befriedigend:
            "erfuellt die meisten Pflichten zuverlaessig, vergisst aber gelegentlich Materialien oder Aufgaben",
          ausreichend:
            "muss noch lernen, Aufgaben und Absprachen zuverlaessiger einzuhalten",
        },
      },
      {
        id: "konzentration",
        name: "Konzentration",
        formulations: {
          "sehr gut":
            "kann sich stets sehr gut konzentrieren und laesst sich kaum ablenken",
          gut: "kann sich gut konzentrieren und arbeitet aufmerksam mit",
          befriedigend:
            "kann sich ueber angemessene Zeitraeume konzentrieren, laesst sich aber manchmal ablenken",
          ausreichend:
            "hat Schwierigkeiten, sich ueber laengere Zeit zu konzentrieren und laesst sich leicht ablenken",
        },
      },
    ],
  },
  {
    id: "sozialverhalten",
    name: "Sozialverhalten",
    subcategories: [
      {
        id: "hilfsbereitschaft",
        name: "Hilfsbereitschaft",
        formulations: {
          "sehr gut":
            "ist stets hilfsbereit und unterstuetzt Mitschueler bereitwillig und einfuehlsam",
          gut: "hilft anderen gerne und bietet von sich aus Unterstuetzung an",
          befriedigend:
            "ist bereit, anderen zu helfen, wenn man ihn/sie darum bittet",
          ausreichend:
            "sollte noch lernen, Mitschueler oefter zu unterstuetzen und Hilfe anzubieten",
        },
      },
      {
        id: "konfliktfaehigkeit",
        name: "Konfliktfaehigkeit",
        formulations: {
          "sehr gut":
            "loest Konflikte stets ruhig und sachlich und findet faire Kompromisse",
          gut: "kann Konflikte in der Regel friedlich loesen und zeigt Kompromissbereitschaft",
          befriedigend:
            "bemuet sich, Konflikte friedlich zu loesen, braucht dabei aber gelegentlich Unterstuetzung",
          ausreichend:
            "hat noch Schwierigkeiten, Konflikte angemessen zu loesen und benoetigt dabei haeufig Hilfe",
        },
      },
      {
        id: "teamfaehigkeit",
        name: "Teamfaehigkeit",
        formulations: {
          "sehr gut":
            "arbeitet hervorragend im Team, bringt sich aktiv ein und foerdert die Zusammenarbeit",
          gut: "arbeitet gut mit anderen zusammen und bringt eigene Ideen konstruktiv ein",
          befriedigend:
            "kann in Gruppenarbeiten mitarbeiten, uebernimmt aber selten eine fuehrende Rolle",
          ausreichend:
            "hat noch Schwierigkeiten, sich in Gruppenarbeiten produktiv einzubringen",
        },
      },
      {
        id: "respekt",
        name: "Respekt",
        formulations: {
          "sehr gut":
            "begegnet Mitschuelern und Lehrkraeften stets mit grossem Respekt und Wertschaetzung",
          gut: "verhaelt sich respektvoll gegenueber Mitschuelern und Lehrkraeften",
          befriedigend:
            "verhaelt sich meistens respektvoll, muss aber gelegentlich an hoefliche Umgangsformen erinnert werden",
          ausreichend:
            "muss noch lernen, anderen gegenueber durchgehend respektvoll und hoeflich aufzutreten",
        },
      },
      {
        id: "regelverhalten",
        name: "Regelverhalten",
        formulations: {
          "sehr gut":
            "haelt sich stets vorbildlich an alle vereinbarten Regeln und erinnert auch andere daran",
          gut: "haelt sich zuverlaessig an die vereinbarten Klassen- und Schulregeln",
          befriedigend:
            "haelt sich meistens an die Regeln, muss aber gelegentlich daran erinnert werden",
          ausreichend:
            "hat noch Schwierigkeiten, sich an vereinbarte Regeln zu halten und braucht regelmaessige Erinnerungen",
        },
      },
    ],
  },
];
