export interface Project {
  id: string;
  name: string;
  sentence: string;
  repo: string;
  demo?: string;
  featured?: boolean;
  caseStudy?: {
    problem: string;
    solution: string;
    effect: string;
  };
  previewNote?: string;
}

export const projects: Project[] = [
  {
    id: "ember",
    name: "Ember Dining",
    sentence: "Strona restauracji z działającym formularzem rezerwacji, API i panelem administracyjnym.",
    repo: "https://github.com/adupepe/ember-dining",
    featured: true,
    caseStudy: {
      problem: "Potrzebna była strona restauracji, która nie tylko wygląda, ale też przyjmuje rezerwacje i pozwala je przeglądać.",
      solution: "Frontend w public/ + prosty serwer Python (server.py) obsługujący POST /api/reservations i GET dla panelu admina. Dane zapisywane lokalnie w data/reservations.json.",
      effect: "Odpal python server.py, wejdź na localhost:8000, wypełnij formularz, sprawdź panel admina (klucz: ember-demo-2026)."
    },
    previewNote: "Formularz rezerwacji + lista w panelu admina."
  },
  {
    id: "abyss",
    name: "ABYSS",
    sentence: "Interaktywne zejście sondą. Sonar odczytuje geometrię sceny, a głębokość prowadzi przez wrak, hydrofony i dno.",
    repo: "https://github.com/adupepe/abyss",
    demo: "https://adupepe.github.io/adupepe/abyss/"
  },
  {
    id: "atelier",
    name: "Atelier Noir",
    sentence: "Minimalistyczna strona fine dining z menu degustacyjnym i formularzem rezerwacji (demo).",
    repo: "https://github.com/adupepe/atelier-noir"
  },
  {
    id: "scale",
    name: "Scale/OS",
    sentence: "Eksperymentalna platforma growth intelligence z interaktywnym modelem scenariuszy.",
    repo: "https://github.com/adupepe/scale-os"
  },
  {
    id: "terra",
    name: "Terra Coffee",
    sentence: "Strona kawiarni specialty z menu, galerią i formularzem rezerwacji stolika.",
    repo: "https://github.com/adupepe/terra-coffee",
    demo: "https://adupepe.github.io/terra-coffee/"
  }
];

export const featured = projects.find(p => p.featured)!;
export const others = projects.filter(p => !p.featured);
