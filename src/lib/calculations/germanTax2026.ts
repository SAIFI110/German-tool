import { BruttoNettoInput, CalculationResult, TaxBreakdown } from "../types/calculator";
import { calculateSocialSecurity } from "./socialSecurity";

// 2026 Grundfreibetrag und Eckwerte
export const TAX_CONSTANTS_2026 = {
  GRUNDFREIBETRAG: 12348,
  WERBUNGSKOSTENPAUSCHALE: 1230,
  SONDERAUSGABENPAUSCHALE: 36,
  ENTLASTUNGSBETRAG_ALLEINERZIEHENDE: 4260,
  
  // Soli Freigrenzen (jährliche Lohnsteuer)
  SOLI_FREIGRENZE_SINGLE: 20350, // § 3 Abs. 3 SolzG
  SOLI_FREIGRENZE_VERHEIRATET: 40700,
  SOLI_SATZ: 0.055, // 5,5%
  SOLI_MILDERUNG_FAKTOR: 0.119, // 11,9% der Differenz zur Freigrenze
};

/**
 * Berechnet die Einkommensteuer nach dem progressiven deutschen Steuertarif (§ 32a EStG) in der ab 2026 geltenden Fassung.
 */
export function calculateAnnualIncomeTax(taxableIncome: number): number {
  const x = Math.max(0, Math.floor(taxableIncome));

  if (x <= TAX_CONSTANTS_2026.GRUNDFREIBETRAG) {
    return 0;
  }

  // Tarif nach § 32a Abs. 1 EStG ab Veranlagungszeitraum 2026
  // Zone 2: Progressionszone 1 (12.349 € bis 17.799 €)
  if (x <= 17799) {
    const y = (x - TAX_CONSTANTS_2026.GRUNDFREIBETRAG) / 10000;
    return Math.floor((914.51 * y + 1400) * y);
  }

  // Zone 3: Progressionszone 2 (17.800 € bis 69.878 €)
  if (x <= 69878) {
    const z = (x - 17799) / 10000;
    return Math.floor((173.1 * z + 2397) * z + 1034.87);
  }

  // Zone 4: Proportionalzone 1 (Spitzensteuersatz 42 %: 69.879 € bis 277.825 €)
  if (x <= 277825) {
    return Math.floor(0.42 * x - 11135.63);
  }

  // Zone 5: Proportionalzone 2 (Reichensteuer 45 %: ab 277.826 €)
  return Math.floor(0.45 * x - 19470.38);
}

/**
 * Ermittelt das zu versteuernde Jahreseinkommen unter Berücksichtigung von Steuerklasse,
 * Werbungskostenpauschale, Sonderausgaben und Vorsorgeaufwendungen.
 */
export function estimateTaxableIncome(
  annualGross: number,
  input: BruttoNettoInput,
  socialSecurityAnnualAN: number
): number {
  let income = annualGross;

  // 1. Werbungskostenpauschale abziehen
  income -= TAX_CONSTANTS_2026.WERBUNGSKOSTENPAUSCHALE;

  // 2. Sonderausgabenpauschale
  income -= TAX_CONSTANTS_2026.SONDERAUSGABENPAUSCHALE;

  // 3. Vorsorgeaufwendungen (vereinfachter Ansatz der Vorsorgepauschale nach § 39b EStG)
  // Sozialversicherungsbeiträge des AN sind größtenteils steuerlich absetzbar
  const deductibleVorsorge = Math.min(socialSecurityAnnualAN * 0.95, 27566);
  income -= deductibleVorsorge;

  // 4. Entlastungsbetrag für Alleinerziehende (Steuerklasse 2)
  if (input.steuerklasse === 2) {
    income -= TAX_CONSTANTS_2026.ENTLASTUNGSBETRAG_ALLEINERZIEHENDE;
  }

  // 5. Individueller Freibetrag (falls eingetragen)
  if (input.steuerfreibetragMonat && input.steuerfreibetragMonat > 0) {
    income -= input.steuerfreibetragMonat * 12;
  }

  return Math.max(0, income);
}

/**
 * Berechnet die Lohnsteuer nach Steuerklasse 1 bis 6.
 */
export function calculateWageTaxByClass(
  taxableIncomeAnnual: number,
  steuerklasse: number
): number {
  switch (steuerklasse) {
    case 1:
    case 4:
      // Normaler Grundtarif
      return calculateAnnualIncomeTax(taxableIncomeAnnual);

    case 2:
      // Alleinerziehende: Grundtarif (Entlastungsbetrag ist bereits im zvE abgezogen)
      return calculateAnnualIncomeTax(taxableIncomeAnnual);

    case 3: {
      // Verheiratet / Splittingtarif: Steuer auf halbes Einkommen verdoppelt
      const halfTax = calculateAnnualIncomeTax(taxableIncomeAnnual / 2);
      return halfTax * 2;
    }

    case 5: {
      // Gegenstück zu Klasse 3: Höhere Besteuerung (kein Grundfreibetrag, progressiver Start)
      // Näherung gemäß Lohnsteuertabelle: Steuerklasse 5 zahlt ungefähr 2 * Steuer(zvE) - Steuer(2 * zvE) / 2
      const baseTax = calculateAnnualIncomeTax(taxableIncomeAnnual);
      const surcharge = taxableIncomeAnnual * 0.12;
      return baseTax + surcharge;
    }

    case 6: {
      // Zweitkarte: Kein Grundfreibetrag, ab dem 1. Euro voll besteuert (Einstieg bei mind. 14%)
      const adjustedIncome = taxableIncomeAnnual + TAX_CONSTANTS_2026.GRUNDFREIBETRAG;
      const baseTax = calculateAnnualIncomeTax(adjustedIncome);
      return Math.max(taxableIncomeAnnual * 0.14, baseTax);
    }

    default:
      return calculateAnnualIncomeTax(taxableIncomeAnnual);
  }
}

/**
 * Berechnet den Solidaritätszuschlag mit Freigrenzen und Milderungszone 2026.
 */
export function calculateSolidaritySurcharge(annualWageTax: number, steuerklasse: number): number {
  const isKlasse3 = steuerklasse === 3;
  const freigrenze = isKlasse3
    ? TAX_CONSTANTS_2026.SOLI_FREIGRENZE_VERHEIRATET
    : TAX_CONSTANTS_2026.SOLI_FREIGRENZE_SINGLE;

  if (annualWageTax <= freigrenze) {
    return 0;
  }

  // Milderungszone (§ 4 SolzG): Max 11,9% der Differenz zur Freigrenze
  const excess = annualWageTax - freigrenze;
  const milderungsBetrag = excess * TAX_CONSTANTS_2026.SOLI_MILDERUNG_FAKTOR;
  const regulärerSoli = annualWageTax * TAX_CONSTANTS_2026.SOLI_SATZ;

  return Math.min(milderungsBetrag, regulärerSoli);
}

/**
 * Berechnet die Kirchensteuer (8% in BY/BW, 9% in sonstigen Bundesländern).
 */
export function calculateChurchTax(
  annualWageTax: number,
  bundesland: string,
  kirchensteuerAktiv: boolean
): number {
  if (!kirchensteuerAktiv || annualWageTax <= 0) {
    return 0;
  }

  const rate = bundesland === "Bayern" || bundesland === "Baden-Württemberg" ? 0.08 : 0.09;
  return annualWageTax * rate;
}

/**
 * Führt die vollständige monatliche und jährliche Brutto-Netto-Berechnung durch.
 */
export function calculateBruttoNetto(input: BruttoNettoInput): CalculationResult {
  const monthlyGross =
    input.zeitraum === "jahr" ? input.bruttoBetrag / 12 : input.bruttoBetrag;
  const annualGross = monthlyGross * 12;

  // 1. Sozialversicherungsbeiträge berechnen
  const socialSecurityMonth = calculateSocialSecurity(input, monthlyGross);
  const socialSecurityAnnualAN = socialSecurityMonth.gesamtAN * 12;
  const socialSecurityAnnualAG = socialSecurityMonth.gesamtAG * 12;

  const socialSecurityYear = {
    krankenversicherung: round(socialSecurityMonth.krankenversicherung * 12),
    krankenversicherungAG: round(socialSecurityMonth.krankenversicherungAG * 12),
    pflegeversicherung: round(socialSecurityMonth.pflegeversicherung * 12),
    pflegeversicherungAG: round(socialSecurityMonth.pflegeversicherungAG * 12),
    rentenversicherung: round(socialSecurityMonth.rentenversicherung * 12),
    rentenversicherungAG: round(socialSecurityMonth.rentenversicherungAG * 12),
    arbeitslosenversicherung: round(socialSecurityMonth.arbeitslosenversicherung * 12),
    arbeitslosenversicherungAG: round(socialSecurityMonth.arbeitslosenversicherungAG * 12),
    gesamtAN: round(socialSecurityAnnualAN),
    gesamtAG: round(socialSecurityAnnualAG),
  };

  // 2. Zu versteuerndes Einkommen ermitteln
  const zvE = estimateTaxableIncome(annualGross, input, socialSecurityAnnualAN);

  // 3. Jährliche Steuern berechnen
  const annualWageTax = calculateWageTaxByClass(zvE, input.steuerklasse);
  const annualSoli = calculateSolidaritySurcharge(annualWageTax, input.steuerklasse);
  const annualChurchTax = calculateChurchTax(
    annualWageTax,
    input.bundesland,
    input.kirchensteuer
  );
  const annualTotalTax = annualWageTax + annualSoli + annualChurchTax;

  // 4. Monatliche Steuern ableiten
  const monthlyWageTax = annualWageTax / 12;
  const monthlySoli = annualSoli / 12;
  const monthlyChurchTax = annualChurchTax / 12;
  const monthlyTotalTax = annualTotalTax / 12;

  const steuernMonat: TaxBreakdown = {
    lohnsteuer: round(monthlyWageTax),
    solidaritaetszuschlag: round(monthlySoli),
    kirchensteuer: round(monthlyChurchTax),
    gesamtSteuern: round(monthlyTotalTax),
  };

  const steuernJahr: TaxBreakdown = {
    lohnsteuer: round(annualWageTax),
    solidaritaetszuschlag: round(annualSoli),
    kirchensteuer: round(annualChurchTax),
    gesamtSteuern: round(annualTotalTax),
  };

  // 5. Gesamtabzüge & Nettoeinkommen
  const abzuegeGesamtMonat = steuernMonat.gesamtSteuern + socialSecurityMonth.gesamtAN;
  const abzuegeGesamtJahr = steuernJahr.gesamtSteuern + socialSecurityYear.gesamtAN;

  const nettoMonat = Math.max(0, monthlyGross - abzuegeGesamtMonat);
  const nettoJahr = Math.max(0, annualGross - abzuegeGesamtJahr);

  // 6. Arbeitgebergesamtkosten
  const arbeitgeberKostenMonat = monthlyGross + socialSecurityMonth.gesamtAG;
  const arbeitgeberKostenJahr = annualGross + socialSecurityYear.gesamtAG;

  // 7. Prozentuale Quoten
  const nettoQuoteProzent = monthlyGross > 0 ? (nettoMonat / monthlyGross) * 100 : 0;
  const steuerQuoteProzent =
    monthlyGross > 0 ? (steuernMonat.gesamtSteuern / monthlyGross) * 100 : 0;
  const abgabenQuoteProzent =
    monthlyGross > 0 ? (socialSecurityMonth.gesamtAN / monthlyGross) * 100 : 0;
  const effektiverSteuersatzProzent =
    monthlyGross > 0 ? (steuernMonat.lohnsteuer / monthlyGross) * 100 : 0;

  return {
    bruttoMonat: round(monthlyGross),
    bruttoJahr: round(annualGross),
    nettoMonat: round(nettoMonat),
    nettoJahr: round(nettoJahr),
    steuernMonat,
    steuernJahr,
    sozialabgabenMonat: socialSecurityMonth,
    sozialabgabenJahr: socialSecurityYear,
    abzuegeGesamtMonat: round(abzuegeGesamtMonat),
    abzuegeGesamtJahr: round(abzuegeGesamtJahr),
    arbeitgeberKostenMonat: round(arbeitgeberKostenMonat),
    arbeitgeberKostenJahr: round(arbeitgeberKostenJahr),
    nettoQuoteProzent: round(nettoQuoteProzent),
    steuerQuoteProzent: round(steuerQuoteProzent),
    abgabenQuoteProzent: round(abgabenQuoteProzent),
    effektiverSteuersatzProzent: round(effektiverSteuersatzProzent),
  };
}

function round(val: number): number {
  return Math.round((val + Number.EPSILON) * 100) / 100;
}
