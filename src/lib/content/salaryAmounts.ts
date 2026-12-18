/**
 * Gehaltsseiten "X € Brutto in Netto".
 * Die Zahlen auf den Seiten werden beim Rendern mit dem Rechenkern berechnet.
 * Hier steht nur, was je Betrag redaktionell anders ist.
 */
export interface SalaryAmount {
  amount: number;
  /** Zwei bis drei Sätze, die nur für diesen Betrag gelten. */
  context: string[];
  keywords: string[];
}

export const SALARY_AMOUNTS: SalaryAmount[] = [
  {
    amount: 2000,
    context: [
      "2.000 Euro brutto sind genau die Obergrenze des Übergangsbereichs (Midijob). Bis zu diesem Betrag zahlen Beschäftigte verringerte Sozialbeiträge; bei genau 2.000 Euro ist die Ermäßigung aufgebraucht, sodass die vollen Beiträge anfallen.",
      "Bei Vollzeit mit 40 Wochenstunden entspräche das rund 11,54 Euro pro Stunde und läge damit unter dem Mindestlohn von 13,90 Euro. 2.000 Euro sind deshalb meist ein Teilzeitgehalt.",
    ],
    keywords: ["2000 Brutto wie viel Netto", "2000 Euro Brutto in Netto", "2000 Brutto Steuerklasse 1", "2000 Euro Gehalt Netto 2026"],
  },
  {
    amount: 2500,
    context: [
      "Bei 2.500 Euro brutto liegt das Gehalt oberhalb des Übergangsbereichs, es fallen also die vollen Sozialbeiträge an.",
      "Bei Vollzeit mit 40 Wochenstunden sind das rund 14,42 Euro pro Stunde und damit etwas mehr als der Mindestlohn von 13,90 Euro.",
    ],
    keywords: ["2500 Brutto wie viel Netto", "2500 Euro Brutto in Netto", "2500 Brutto Steuerklasse 1", "2500 Euro Gehalt Netto 2026"],
  },
  {
    amount: 3000,
    context: [
      "3.000 Euro im Monat ergeben 36.000 Euro im Jahr. Bei Vollzeit mit 40 Wochenstunden sind das rund 17,31 Euro pro Stunde.",
      "In diesem Bereich steigt die Lohnsteuer mit jedem zusätzlichen Euro spürbar an, Solidaritätszuschlag fällt aber noch lange nicht an.",
    ],
    keywords: ["3000 Euro Brutto in Netto", "3000 Brutto Steuerklasse 1", "3000 Gehalt Netto 2026", "3000 Euro Brutto wieviel Netto"],
  },
  {
    amount: 3500,
    context: [
      "3.500 Euro im Monat ergeben 42.000 Euro im Jahr. Bei Vollzeit mit 40 Wochenstunden sind das rund 20,19 Euro pro Stunde.",
      "Von jeder Gehaltserhöhung bleibt in diesem Bereich in Steuerklasse 1 nur noch gut die Hälfte netto übrig, weil Lohnsteuer und Sozialbeiträge zusammen kräftig zugreifen.",
    ],
    keywords: ["3500 Brutto wie viel Netto", "3500 Euro Brutto in Netto", "3500 Brutto Steuerklasse 1", "3500 Euro Gehalt Netto 2026"],
  },
  {
    amount: 4000,
    context: [
      "4.000 Euro im Monat ergeben 48.000 Euro im Jahr. Bei Vollzeit mit 40 Wochenstunden sind das rund 23,08 Euro pro Stunde.",
      "Der Unterschied zwischen Steuerklasse 1 und Steuerklasse 3 wird in diesem Bereich deutlich größer, weil in Klasse 3 der doppelte Grundfreibetrag gilt.",
    ],
    keywords: ["4000 Brutto wie viel Netto", "4000 Euro Brutto in Netto", "4000 Brutto Steuerklasse 1", "4000 Euro Gehalt Netto 2026"],
  },
  {
    amount: 4500,
    context: [
      "4.500 Euro im Monat ergeben 54.000 Euro im Jahr. Bei Vollzeit mit 40 Wochenstunden sind das rund 25,96 Euro pro Stunde.",
      "Die Kranken- und Pflegeversicherung wächst noch bis zur Beitragsbemessungsgrenze von 5.812,50 Euro im Monat mit, danach bleibt dieser Beitrag gleich.",
    ],
    keywords: ["4500 Brutto wie viel Netto", "4500 Euro Brutto in Netto", "4500 Brutto Steuerklasse 1", "4500 Euro Gehalt Netto 2026"],
  },
  {
    amount: 5000,
    context: [
      "5.000 Euro im Monat ergeben 60.000 Euro im Jahr. Bei Vollzeit mit 40 Wochenstunden sind das rund 28,85 Euro pro Stunde.",
      "Das Gehalt liegt noch unter der Beitragsbemessungsgrenze der Krankenversicherung von 5.812,50 Euro im Monat, alle Sozialbeiträge steigen also noch mit. Der Spitzensteuersatz von 42 % greift erst ab 69.879 Euro zu versteuerndem Einkommen im Jahr.",
    ],
    keywords: ["5000 Brutto wie viel Netto", "5000 Euro Brutto in Netto", "5000 Brutto Steuerklasse 1", "5000 Euro Gehalt Netto 2026"],
  },
];

export function getSalaryAmount(amount: number): SalaryAmount {
  const found = SALARY_AMOUNTS.find((item) => item.amount === amount);
  if (!found) throw new Error(`Keine Gehaltsseite für ${amount} € definiert`);
  return found;
}

export const salaryAmountPath = (amount: number) => `/brutto-netto-${amount}-euro`;
