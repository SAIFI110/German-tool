import { BruttoNettoInput, SocialSecurityBreakdown } from "../types/calculator";

// Beitragsbemessungsgrenzen 2026 (Monatlich & Jährlich)
// Quelle: Sozialversicherungs-Rechengrößenverordnung 2026, siehe bundesregierung.de "Rechengrößen in der Sozialversicherung"
export const BBG_2026 = {
  KV_PV_MONAT: 5812.5, // 69.750 € / Jahr
  KV_PV_JAHR: 69750.0,
  RV_AV_MONAT: 8450.0, // 101.400 € / Jahr
  RV_AV_JAHR: 101400.0,
};

// Durchschnittlicher Zusatzbeitrag der GKV 2026 (BMG-Bekanntmachung): 2,9 %
export const KV_ZUSATZBEITRAG_DURCHSCHNITT_2026 = 2.9;

// Minijob- und Übergangsbereich 2026 (§ 8 Abs. 1a SGB IV, § 20 Abs. 2 SGB IV)
// Geringfügigkeitsgrenze = Mindestlohn 13,90 € × 130 ÷ 3 = 602,33 € → aufgerundet 603 €
export const GERINGFUEGIGKEITSGRENZE_2026 = 603;
export const UEBERGANGSBEREICH_OBERGRENZE = 2000;
// Faktor F 2026 = 28 % ÷ durchschnittlicher Gesamtsozialversicherungsbeitragssatz
// (18,6 + 2,6 + 14,6 + 2,9 + 3,6 = 42,3 %) → 0,6619
export const FAKTOR_F_2026 = 0.6619;

/**
 * Beitragspflichtige Einnahmen im Übergangsbereich (Midijob, § 20 Abs. 2a SGB IV).
 * an: Bemessungsgrundlage für den Arbeitnehmeranteil
 * gesamt: Bemessungsgrundlage für den Gesamtbeitrag (AN + AG)
 */
export function uebergangsbereichBemessung(monthlyGross: number): { an: number; gesamt: number } {
  const G = GERINGFUEGIGKEITSGRENZE_2026;
  const O = UEBERGANGSBEREICH_OBERGRENZE;
  const F = FAKTOR_F_2026;
  const an = (O / (O - G)) * (monthlyGross - G);
  const gesamt = F * G + (O / (O - G) - (G / (O - G)) * F) * (monthlyGross - G);
  return { an, gesamt };
}

// Beitragssätze 2026
export const RATES_2026 = {
  RV_TOTAL: 0.186, // 18,6%
  RV_HALF: 0.093, // 9,3%

  AV_TOTAL: 0.026, // 2,6%
  AV_HALF: 0.013, // 1,3%

  KV_BASE_TOTAL: 0.146, // 14,6%
  KV_BASE_HALF: 0.073, // 7,3%

  PV_BASE_TOTAL: 0.036, // 3,6% (§ 55 SGB XI)
  PV_BASE_HALF: 0.018, // 1,8%
  PV_SACHSEN_AN: 0.023, // Sachsen: AN 2,3%
  PV_SACHSEN_AG: 0.013, // Sachsen: AG 1,3%
  PV_KINDERLOS_ZUSCHLAG: 0.006, // +0,6% für Kinderlose ab 23
};

/**
 * Berechnet die monatlichen Sozialversicherungsabgaben für Arbeitnehmer und Arbeitgeber nach den Regeln für 2026.
 */
export function calculateSocialSecurity(input: BruttoNettoInput, monthlyGross: number): SocialSecurityBreakdown {
  const isSachsen = input.bundesland === "Sachsen";

  // Minijob bis 603 €: keine Arbeitnehmerbeiträge zu KV, PV und AV.
  // Annahme: Befreiung von der Rentenversicherungspflicht (häufigster Fall), daher auch kein AN-Anteil zur RV.
  // Die Pauschalabgaben des Arbeitgebers werden hier nicht abgebildet.
  if (monthlyGross <= GERINGFUEGIGKEITSGRENZE_2026) {
    return {
      krankenversicherung: 0,
      krankenversicherungAG: 0,
      pflegeversicherung: 0,
      pflegeversicherungAG: 0,
      rentenversicherung: 0,
      rentenversicherungAG: 0,
      arbeitslosenversicherung: 0,
      arbeitslosenversicherungAG: 0,
      gesamtAN: 0,
      gesamtAG: 0,
    };
  }

  // Übergangsbereich (Midijob) 603,01 € bis 2.000 €: reduzierte Bemessungsgrundlage
  const isMidijob = monthlyGross < UEBERGANGSBEREICH_OBERGRENZE;
  const midi = isMidijob ? uebergangsbereichBemessung(monthlyGross) : null;

  // Bemessungsgrundlagen deckeln
  const grossKvPv = Math.min(monthlyGross, BBG_2026.KV_PV_MONAT);
  const grossRvAv = Math.min(monthlyGross, BBG_2026.RV_AV_MONAT);

  // AN- und AG-Anteil je Zweig: im Übergangsbereich trägt der AN den Beitrag auf die reduzierte
  // AN-Bemessungsgrundlage, der AG den Rest des Gesamtbeitrags.
  const split = (basis: number, rateAN: number, rateAG: number) => {
    if (midi) {
      const an = midi.an * rateAN;
      return { an, ag: midi.gesamt * (rateAN + rateAG) - an };
    }
    return { an: basis * rateAN, ag: basis * rateAG };
  };

  // 1. Rentenversicherung (RV)
  const rv = split(grossRvAv, RATES_2026.RV_HALF, RATES_2026.RV_HALF);
  const rentenversicherung = rv.an;
  const rentenversicherungAG = rv.ag;

  // 2. Arbeitslosenversicherung (AV)
  const av = split(grossRvAv, RATES_2026.AV_HALF, RATES_2026.AV_HALF);
  const arbeitslosenversicherung = av.an;
  const arbeitslosenversicherungAG = av.ag;

  // 3. Krankenversicherung (KV)
  let krankenversicherung = 0;
  let krankenversicherungAG = 0;

  if (input.krankenversicherung === "gesetzlich") {
    const zusatzRate = (input.kvZusatzbeitrag || KV_ZUSATZBEITRAG_DURCHSCHNITT_2026) / 100;
    const zusatzHalf = zusatzRate / 2;
    const kvRate = RATES_2026.KV_BASE_HALF + zusatzHalf;
    const kv = split(grossKvPv, kvRate, kvRate);
    krankenversicherung = kv.an;
    krankenversicherungAG = kv.ag;
  } else {
    // Privat versichert (PKV)
    const pkvBeitrag = input.pkvMonatsbeitrag || 0;
    if (input.pkvArbeitgeberzuschuss) {
      // Maximaler AG-Zuschuss gedeckelt auf gesetzlichen Höchstzuschuss
      const maxAgZuschuss = grossKvPv * (RATES_2026.KV_BASE_HALF + KV_ZUSATZBEITRAG_DURCHSCHNITT_2026 / 100 / 2);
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
    // Sachsen-Sonderregelung: AG zahlt 1,3%, AN zahlt 2,3% Basis (sonst je 1,8%)
    const pvBaseAN = isSachsen ? RATES_2026.PV_SACHSEN_AN : RATES_2026.PV_BASE_HALF;
    const pvBaseAG = isSachsen ? RATES_2026.PV_SACHSEN_AG : RATES_2026.PV_BASE_HALF;

    // Zu- und Abschläge tragen allein die Arbeitnehmer
    let pvAdjustAN = 0;
    if (!input.hatKinder && input.alter >= 23) {
      // Kinderlosenzuschlag (+0,6% für AN)
      pvAdjustAN = RATES_2026.PV_KINDERLOS_ZUSCHLAG;
    } else if (input.hatKinder && input.kinderAnzahl >= 2) {
      // Kinderabschläge ab 2. Kind: je Kind -0,25% (bis max. 5 Kinder = -1,0%)
      const discountCount = Math.min(input.kinderAnzahl, 5) - 1;
      pvAdjustAN = -discountCount * 0.0025;
    }

    const pv = split(grossKvPv, pvBaseAN, pvBaseAG);
    const anBasis = midi ? midi.an : grossKvPv;
    pflegeversicherung = Math.max(0, pv.an + anBasis * pvAdjustAN);
    pflegeversicherungAG = pv.ag;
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
