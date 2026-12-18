/**
 * Amtliche Quellen für die Werte 2026.
 * Jede Zahl auf der Seite soll auf eine dieser Quellen zurückgehen.
 */
export interface Source {
  id: string;
  label: string;
  publisher: string;
  url: string;
  covers: string;
}

export const SOURCES: Record<string, Source> = {
  estgTarif: {
    id: "estgTarif",
    label: "§ 32a EStG – Einkommensteuertarif",
    publisher: "Bundesministerium der Justiz (gesetze-im-internet.de)",
    url: "https://www.gesetze-im-internet.de/estg/__32a.html",
    covers: "Grundfreibetrag 12.348 €, Tarifzonen und Spitzensteuersatz 2026",
  },
  estgLohnsteuer: {
    id: "estgLohnsteuer",
    label: "§ 39b EStG – Lohnsteuerabzug",
    publisher: "Bundesministerium der Justiz (gesetze-im-internet.de)",
    url: "https://www.gesetze-im-internet.de/estg/__39b.html",
    covers: "Vorsorgepauschale und Lohnsteuer der Steuerklassen V und VI",
  },
  solzg: {
    id: "solzg",
    label: "§ 3 SolZG – Solidaritätszuschlag",
    publisher: "Bundesministerium der Justiz (gesetze-im-internet.de)",
    url: "https://www.gesetze-im-internet.de/solzg_1995/__3.html",
    covers: "Freigrenze 20.350 € (Zusammenveranlagung 40.700 €)",
  },
  bbg: {
    id: "bbg",
    label: "Beitragsbemessungsgrenzen 2026",
    publisher: "Bundesregierung",
    url: "https://www.bundesregierung.de/breg-de/aktuelles/beitragsgemessungsgrenzen-2386514",
    covers: "BBG Renten- und Arbeitslosenversicherung 8.450 €, Kranken- und Pflegeversicherung 5.812,50 € im Monat",
  },
  gkvBeitraege: {
    id: "gkvBeitraege",
    label: "Beiträge zur Krankenversicherung",
    publisher: "Bundesministerium für Gesundheit",
    url: "https://www.bundesgesundheitsministerium.de/beitraege",
    covers: "Beitragssatz 14,6 %, ermäßigt 14,0 %, Ø Zusatzbeitrag 2,9 %, Versicherungspflichtgrenze 77.400 €",
  },
  mindestlohn: {
    id: "mindestlohn",
    label: "Mindestlohn 2026 auf 13,90 Euro erhöht",
    publisher: "Bundesregierung",
    url: "https://www.bundesregierung.de/breg-de/schwerpunkte/wirksam-regieren/mindestlohn-steigt-2391010",
    covers: "Mindestlohn 13,90 € je Stunde ab 1. Januar 2026",
  },
  minijobGrenze: {
    id: "minijobGrenze",
    label: "Minijob-Verdienstgrenze steigt 2026 auf 603 Euro",
    publisher: "Deutsche Rentenversicherung",
    url: "https://www.deutsche-rentenversicherung.de/BadenWuerttemberg/DE/Presse/Pressemitteilungen/2025/251222_Minijob.html",
    covers: "Minijob-Grenze 603 € im Monat",
  },
  pauschsteuer: {
    id: "pauschsteuer",
    label: "§ 40a EStG – Pauschalierung der Lohnsteuer",
    publisher: "Bundesministerium der Justiz (gesetze-im-internet.de)",
    url: "https://www.gesetze-im-internet.de/estg/__40a.html",
    covers: "Pauschsteuer 2 % bei Minijobs",
  },
  minijobRv: {
    id: "minijobRv",
    label: "§ 172 SGB VI – Arbeitgeberanteil bei Minijobs",
    publisher: "Bundesministerium der Justiz (gesetze-im-internet.de)",
    url: "https://www.gesetze-im-internet.de/sgb_6/__172.html",
    covers: "Pauschaler Rentenbeitrag des Arbeitgebers 15 %",
  },
  minijobKv: {
    id: "minijobKv",
    label: "§ 249b SGB V – Krankenversicherung bei Minijobs",
    publisher: "Bundesministerium der Justiz (gesetze-im-internet.de)",
    url: "https://www.gesetze-im-internet.de/sgb_5/__249b.html",
    covers: "Pauschaler Krankenversicherungsbeitrag des Arbeitgebers 13 %",
  },
};

/** Quellen, die für jede Brutto-Netto-Berechnung gelten. */
export const SALARY_SOURCES: Source[] = [
  SOURCES.estgTarif,
  SOURCES.estgLohnsteuer,
  SOURCES.solzg,
  SOURCES.bbg,
  SOURCES.gkvBeitraege,
];

/** Stand der Werte auf den Rechnerseiten. */
export const CONTENT_UPDATED_AT = "2026-12-18";
export const CONTENT_UPDATED_LABEL = "18. Dezember 2026";
