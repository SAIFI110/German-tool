import { BruttoNettoInput, CalculationResult, SocialSecurityBreakdown, TaxBreakdown } from "../types/calculator";
import { calculateSocialSecurity, KV_ZUSATZBEITRAG_DURCHSCHNITT_2026 } from "./socialSecurity";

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

// Höchstbetrag für Kranken-, Pflege- und Arbeitslosenversicherung in der Vorsorgepauschale (§ 39b Abs. 2 Satz 5 Nr. 3 Buchst. e EStG)
const VORSORGE_HOECHSTBETRAG_KV_PV_AV = 1900;
// Ermäßigter allgemeiner Beitragssatz der GKV (§ 243 SGB V): 14,0 %, Arbeitnehmeranteil 7,0 %
const KV_ERMAESSIGT_HALF = 0.07;

/**
 * Vorsorgepauschale für den Lohnsteuerabzug 2026 (§ 39b Abs. 2 Satz 5 Nr. 3 EStG):
 * a) RV-Arbeitnehmeranteil, b) GKV-Anteil mit ermäßigtem Satz plus halbem Zusatzbeitrag,
 * c) PV-Arbeitnehmeranteil, d) PKV-Beitrag abzüglich AG-Zuschuss (nur I bis V),
 * e) AV-Arbeitnehmeranteil (nur I bis V), soweit b) bis e) zusammen 1.900 € nicht übersteigen.
 */
export function calculateVorsorgepauschale(
  input: BruttoNettoInput,
  socialSecurityMonth: SocialSecurityBreakdown
): number {
  const rv = socialSecurityMonth.rentenversicherung * 12;

  let kv = 0;
  let pv = 0;
  if (input.krankenversicherung === "gesetzlich") {
    const zusatzHalf = (input.kvZusatzbeitrag || KV_ZUSATZBEITRAG_DURCHSCHNITT_2026) / 100 / 2;
    // Beitrag mit allgemeinem Satz auf den ermäßigten Satz umrechnen (gleiche Bemessungsgrundlage)
    kv = socialSecurityMonth.krankenversicherung * 12 * ((KV_ERMAESSIGT_HALF + zusatzHalf) / (0.073 + zusatzHalf));
    pv = socialSecurityMonth.pflegeversicherung * 12;
  } else if (input.steuerklasse !== 6) {
    kv = socialSecurityMonth.krankenversicherung * 12;
  }

  let kvPvAv = kv + pv;
  if (input.steuerklasse !== 6) {
    const av = socialSecurityMonth.arbeitslosenversicherung * 12;
    kvPvAv += Math.max(0, Math.min(av, VORSORGE_HOECHSTBETRAG_KV_PV_AV - kvPvAv));
  }

  return Math.ceil(rv + kvPvAv);
}

/**
 * Ermittelt den zu versteuernden Jahresbetrag für den Lohnsteuerabzug unter Berücksichtigung von Steuerklasse,
 * Arbeitnehmer-Pauschbetrag, Sonderausgaben-Pauschbetrag und Vorsorgepauschale.
 */
export function estimateTaxableIncome(
  annualGross: number,
  input: BruttoNettoInput,
  socialSecurityMonth: SocialSecurityBreakdown
): number {
  let income = annualGross;

  // 1. + 2. Arbeitnehmer-Pauschbetrag und Sonderausgaben-Pauschbetrag
  // (nur in den Steuerklassen I bis V, § 39b Abs. 2 Satz 5 Nr. 1 und 2 EStG)
  if (input.steuerklasse !== 6) {
    income -= TAX_CONSTANTS_2026.WERBUNGSKOSTENPAUSCHALE;
    income -= TAX_CONSTANTS_2026.SONDERAUSGABENPAUSCHALE;
  }

  // 3. Vorsorgepauschale
  income -= calculateVorsorgepauschale(input, socialSecurityMonth);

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

// Grenzbeträge für die Steuerklassen V und VI (§ 39b Abs. 2 Satz 7 EStG, Fassung 2026)
const STKL5_6_W1 = 14071;
const STKL5_6_W2 = 34939;
const STKL5_6_W3 = 222260;

function taxClass5And6Base(zvE: number): number {
  // Zweifacher Unterschiedsbetrag zwischen der Steuer für das 1,25-fache und das 0,75-fache, mindestens 14 %
  const diff = (calculateAnnualIncomeTax(zvE * 1.25) - calculateAnnualIncomeTax(zvE * 0.75)) * 2;
  return Math.max(diff, Math.floor(zvE * 0.14));
}

/**
 * Jahreslohnsteuer in den Steuerklassen V und VI (§ 39b Abs. 2 Satz 7 EStG).
 */
export function calculateWageTaxClass5And6(taxableIncomeAnnual: number): number {
  const zvE = Math.max(0, Math.floor(taxableIncomeAnnual));

  if (zvE > STKL5_6_W2) {
    let tax = taxClass5And6Base(STKL5_6_W2);
    if (zvE > STKL5_6_W3) {
      tax += (STKL5_6_W3 - STKL5_6_W2) * 0.42 + (zvE - STKL5_6_W3) * 0.45;
    } else {
      tax += (zvE - STKL5_6_W2) * 0.42;
    }
    return Math.floor(tax);
  }

  const tax = taxClass5And6Base(zvE);
  if (zvE > STKL5_6_W1) {
    const capped = taxClass5And6Base(STKL5_6_W1) + (zvE - STKL5_6_W1) * 0.42;
    return Math.floor(Math.min(tax, capped));
  }
  return tax;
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

    case 5:
    case 6:
      // Steuerklassen V und VI nach § 39b Abs. 2 Satz 7 EStG
      return calculateWageTaxClass5And6(taxableIncomeAnnual);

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
  const zvE = estimateTaxableIncome(annualGross, input, socialSecurityMonth);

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
