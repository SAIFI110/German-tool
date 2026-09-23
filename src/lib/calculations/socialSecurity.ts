import { BruttoNettoInput, SocialSecurityBreakdown } from "../types/calculator";

// Beitragsbemessungsgrenzen 2026 (Monatlich & Jährlich)
export const BBG_2026 = {
  KV_PV_MONAT: 5800.0, // 69.600 € / Jahr
  KV_PV_JAHR: 69600.0,
  RV_AV_MONAT: 8350.0, // 100.200 € / Jahr
  RV_AV_JAHR: 100200.0,
};

// Beitragssätze 2026
export const RATES_2026 = {
  RV_TOTAL: 0.186, // 18,6%
  RV_HALF: 0.093, // 9,3%

  AV_TOTAL: 0.026, // 2,6%
  AV_HALF: 0.013, // 1,3%

  KV_BASE_TOTAL: 0.146, // 14,6%
  KV_BASE_HALF: 0.073, // 7,3%

  PV_BASE_TOTAL: 0.04, // 4,0%
  PV_KINDERLOS_ZUSCHLAG: 0.006, // +0,6% für Kinderlose ab 23
};

/**
 * Berechnet die monatlichen Sozialversicherungsabgaben für Arbeitnehmer und Arbeitgeber nach den Regeln für 2026.
 */
export function calculateSocialSecurity(input: BruttoNettoInput, monthlyGross: number): SocialSecurityBreakdown {
  const isSachsen = input.bundesland === "Sachsen";

  // Bemessungsgrundlagen deckeln
  const grossKvPv = Math.min(monthlyGross, BBG_2026.KV_PV_MONAT);
  const grossRvAv = Math.min(monthlyGross, BBG_2026.RV_AV_MONAT);

  // 1. Rentenversicherung (RV)
  const rentenversicherung = grossRvAv * RATES_2026.RV_HALF;
  const rentenversicherungAG = grossRvAv * RATES_2026.RV_HALF;

  // 2. Arbeitslosenversicherung (AV)
  const arbeitslosenversicherung = grossRvAv * RATES_2026.AV_HALF;
  const arbeitslosenversicherungAG = grossRvAv * RATES_2026.AV_HALF;

  // 3. Krankenversicherung (KV)
  let krankenversicherung = 0;
  let krankenversicherungAG = 0;

  if (input.krankenversicherung === "gesetzlich") {
    const zusatzRate = (input.kvZusatzbeitrag || 2.5) / 100;
    const zusatzHalf = zusatzRate / 2;

    const kvRateAN = RATES_2026.KV_BASE_HALF + zusatzHalf;
    const kvRateAG = RATES_2026.KV_BASE_HALF + zusatzHalf;

    krankenversicherung = grossKvPv * kvRateAN;
    krankenversicherungAG = grossKvPv * kvRateAG;
  } else {
    // Privat versichert (PKV)
    const pkvBeitrag = input.pkvMonatsbeitrag || 0;
    if (input.pkvArbeitgeberzuschuss) {
      // Maximaler AG-Zuschuss gedeckelt auf gesetzlichen Höchstzuschuss
      const maxAgZuschuss = grossKvPv * (RATES_2026.KV_BASE_HALF + 0.025 / 2);
      krankenversicherungAG = Math.min(pkvBeitrag / 2, maxAgZuschuss);
      krankenversicherung = pkvBeitrag - krankenversicherungAG;
    } else {
      krankenversicherung = pkvBeitrag;
      krankenversicherungAG = 0;
    }
  }

  // 4. Pflegeversicherung (PV)
  let pflegeversicherung = 0;
  let pflegeversicherungAG = 0;

  if (input.krankenversicherung === "gesetzlich") {
    // Gesetzliche Pflegeversicherung
    // Sachsen-Sonderregelung: AG zahlt 1,3%, AN zahlt 2,7% Basis
    let pvBaseAN = isSachsen ? 0.027 : 0.02;
    const pvBaseAG = isSachsen ? 0.013 : 0.02;

    if (!input.hatKinder && input.alter >= 23) {
      // Kinderlosenzuschlag (+0,6% für AN)
      pvBaseAN += RATES_2026.PV_KINDERLOS_ZUSCHLAG;
    } else if (input.hatKinder && input.kinderAnzahl >= 2) {
      // Kinderabschläge ab 2. Kind: je Kind -0,25% (bis max. 5 Kinder = -1,0%)
      const discountCount = Math.min(input.kinderAnzahl, 5) - 1;
      const discount = discountCount * 0.0025;
      pvBaseAN = Math.max(0.007, pvBaseAN - discount);
    }

    pflegeversicherung = grossKvPv * pvBaseAN;
    pflegeversicherungAG = grossKvPv * pvBaseAG;
  } else {
    // Privat versicherte Pflegepflichtversicherung ist oft im PKV-Beitrag enthalten oder gering
    pflegeversicherung = 0;
    pflegeversicherungAG = 0;
  }

  const gesamtAN =
    rentenversicherung +
    arbeitslosenversicherung +
    krankenversicherung +
    pflegeversicherung;

  const gesamtAG =
    rentenversicherungAG +
    arbeitslosenversicherungAG +
    krankenversicherungAG +
    pflegeversicherungAG;

  return {
    krankenversicherung: round(krankenversicherung),
    krankenversicherungAG: round(krankenversicherungAG),
    pflegeversicherung: round(pflegeversicherung),
    pflegeversicherungAG: round(pflegeversicherungAG),
    rentenversicherung: round(rentenversicherung),
    rentenversicherungAG: round(rentenversicherungAG),
    arbeitslosenversicherung: round(arbeitslosenversicherung),
    arbeitslosenversicherungAG: round(arbeitslosenversicherungAG),
    gesamtAN: round(gesamtAN),
    gesamtAG: round(gesamtAG),
  };
}

function round(val: number): number {
  return Math.round((val + Number.EPSILON) * 100) / 100;
}
