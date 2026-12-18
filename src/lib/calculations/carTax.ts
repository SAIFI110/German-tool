import { FirmenwagenInput, FirmenwagenResult } from "../types/firmenwagen";
import { calculateBruttoNetto } from "./germanTax2026";
import { BruttoNettoInput } from "../types/calculator";

/**
 * Rundet den Betrag kaufmännisch auf 2 Nachkommastellen.
 */
function round2(val: number): number {
  return Math.round(val * 100) / 100;
}

/**
 * Rundet den Bruttolistenpreis nach § 6 Abs. 1 Nr. 4 Satz 2 EStG auf volle 100 € ab.
 */
export function roundBLP(blp: number): number {
  return Math.floor(Math.max(0, blp) / 100) * 100;
}

/** Grenze für die 0,25-%-Regel bei reinen E-Autos (Anschaffung nach dem 30.06.2025). */
export const E_AUTO_VIERTEL_GRENZE = 100000;

/**
 * Ermittelt den Besteuerungssatz nach deutschem Steuerrecht 2026:
 * - Verbrenner (Benzin / Diesel): 1,0 %
 * - Plug-in Hybrid: 0,5 %
 * - Elektrofahrzeug bis 100.000 € Bruttolistenpreis: 0,25 % (§ 6 Abs. 1 Nr. 4 EStG, Grenze für
 *   Anschaffungen nach dem 30.06.2025; davor 70.000 €)
 * - Elektrofahrzeug über 100.000 €: 0,50 %
 */
export function getCarTaxFactor(blp: number, antriebsart: "verbrenner" | "hybrid" | "elektro"): number {
  if (antriebsart === "elektro") {
    return blp <= E_AUTO_VIERTEL_GRENZE ? 0.0025 : 0.005;
  }
  if (antriebsart === "hybrid") {
    return 0.005;
  }
  return 0.01;
}

/**
 * Vollständige Berechnung des Firmenwagens inklusive 1%-Regel, Arbeitsweg-Besteuerung,
 * Netto-Gehaltsauswirkung, Home-Office-Optimierung und Fahrtenbuch-Vergleich.
 */
export function calculateFirmenwagen(input: FirmenwagenInput): FirmenwagenResult {
  const blpBerechnet = roundBLP(input.bruttolistenpreis);
  const factor = getCarTaxFactor(blpBerechnet, input.antriebsart);
  const factorRatio = factor / 0.01; // Verhältnis zur regulären 1%-Besteuerung (1.0, 0.5 oder 0.25)

  // 1. Pauschale Privatnutzung (1%, 0,5% oder 0,25% des BLP)
  const pauschalePrivatnutzungMonat = round2(blpBerechnet * factor);
  const pauschalePrivatnutzungJahr = round2(pauschalePrivatnutzungMonat * 12);

  // 2. Arbeitsweg (Erste Tätigkeitsstätte)
  // Methode A: 0,03% Monatspauschale
  const faktor003 = 0.0003 * factorRatio;
  const pauschale003Monat = round2(blpBerechnet * faktor003 * Math.max(0, input.entfernungWohnungArbeitKm));

  // Methode B: 0,002% Einzelbewertung pro tatsächlichem Bürotag (max. 15 Tage/Monat)
  const safeBuerotage = Math.min(15, Math.max(0, input.buerotageProMonat || 8));
  const faktor002 = 0.00002 * factorRatio;
  const pauschale002Monat = round2(
    blpBerechnet * faktor002 * Math.max(0, input.entfernungWohnungArbeitKm) * safeBuerotage
  );

  const pauschaleArbeitswegMonat =
    input.arbeitswegMethode === "tage" ? pauschale002Monat : pauschale003Monat;
  const pauschaleArbeitswegJahr = round2(pauschaleArbeitswegMonat * 12);

  const pauschaleArbeitswegAlternativMonat =
    input.arbeitswegMethode === "tage" ? pauschale003Monat : pauschale002Monat;

  const sparpotenzialEinzelbewertungMonat = round2(
    Math.max(0, pauschale003Monat - pauschale002Monat)
  );

  // 3. Eigenanteil / Zuzahlung des Arbeitnehmers
  const zuzahlungMonat = Math.max(0, input.zuzahlungMonat || 0);
  const bruttoVorteilUngekuerzt = pauschalePrivatnutzungMonat + pauschaleArbeitswegMonat;
  const geldwerterVorteilGesamtMonat = round2(Math.max(0, bruttoVorteilUngekuerzt - zuzahlungMonat));
  const geldwerterVorteilGesamtJahr = round2(geldwerterVorteilGesamtMonat * 12);

  // 4. Exakte Berechnung der Netto-Gehaltsauswirkung
  const baseSalaryInput: BruttoNettoInput = {
    bruttoBetrag: Math.max(0, input.bruttoMonatsgehalt),
    zeitraum: "monat",
    steuerklasse: input.steuerklasse,
    bundesland: input.bundesland,
    kirchensteuer: input.kirchensteuer,
    alter: 35,
    hatKinder: input.kinderAnzahl > 0,
    kinderAnzahl: input.kinderAnzahl,
    krankenversicherung: input.krankenversicherung,
    kvZusatzbeitrag: input.kvZusatzbeitrag || 2.5,
    jahr: 2026,
  };

  const basisResult = calculateBruttoNetto(baseSalaryInput);

  // Berechnung MIT geldwertem Vorteil (erhöhtes Steuer- und ggf. SV-Brutto)
  const carSalaryInput: BruttoNettoInput = {
    ...baseSalaryInput,
    bruttoBetrag: Math.max(0, input.bruttoMonatsgehalt) + geldwerterVorteilGesamtMonat,
  };

  const carResult = calculateBruttoNetto(carSalaryInput);

  // Auszahlungs-Nettogehalt:
  // Da der geldwerte Vorteil ein Sachbezug ist, wird er vom errechneten Netto wieder abgezogen.
  // Zuzahlungen des Arbeitnehmers werden ebenfalls vom Netto abgezogen.
  const firmenwagenNettoMonat = round2(
    Math.max(0, carResult.nettoMonat - geldwerterVorteilGesamtMonat - zuzahlungMonat)
  );

  const steuermehrbelastungMonat = round2(
    Math.max(0, carResult.steuernMonat.gesamtSteuern - basisResult.steuernMonat.gesamtSteuern)
  );

  const abgabenmehrbelastungMonat = round2(
    Math.max(0, carResult.sozialabgabenMonat.gesamtAN - basisResult.sozialabgabenMonat.gesamtAN)
  );

  // Tatsächliche monatliche Kosten für den Mitarbeiter (Netto-Verlust)
  const nettoKostenFirmenwagenMonat = round2(
    Math.max(0, basisResult.nettoMonat - firmenwagenNettoMonat)
  );
  const nettoKostenFirmenwagenJahr = round2(nettoKostenFirmenwagenMonat * 12);

  // 5. Fahrtenbuch-Vergleich
  const jahreskmGesamt = input.jahreskilometerGesamt || 30000;
  const jahreskmPrivat = input.jahreskilometerPrivat || 9000;
  const privatAnteil = Math.min(1, Math.max(0, jahreskmPrivat / Math.max(1, jahreskmGesamt)));

  // Geschätzte Gesamtkosten des Kfz p.a. (falls nicht manuell angegeben: ca. 24 % des BLP pro Jahr für Vollkosten)
  const kfzGesamtkostenJahr =
    input.gesamtkostenKfzJahr && input.gesamtkostenKfzJahr > 0
      ? input.gesamtkostenKfzJahr
      : round2(blpBerechnet * 0.24);

  const fahrtenbuchVorteilJahr = kfzGesamtkostenJahr * privatAnteil;
  const fahrtenbuchVorteilMonat = round2(fahrtenbuchVorteilJahr / 12);

  // Differenz: Pauschale vs. Fahrtenbuch
  const fahrtenbuchErsparnisMonat = round2(geldwerterVorteilGesamtMonat - fahrtenbuchVorteilMonat);
  const fahrtenbuchEmpfehlung: "fahrtenbuch" | "pauschale" = fahrtenbuchErsparnisMonat > 30 ? "fahrtenbuch" : "pauschale";

  // 6. Privat-Pkw Kostenvergleich (ADAC-Referenzwerte ca. 1,8% des BLP Vollkosten monatlich)
  const geschaetztePrivatwagenKostenMonat = round2(blpBerechnet * 0.018);
  const ersparnisGegenueberPrivatwagenMonat = round2(
    Math.max(0, geschaetztePrivatwagenKostenMonat - nettoKostenFirmenwagenMonat)
  );

  return {
    bruttolistenpreisBerechnet: blpBerechnet,
    besteuerungssatzProzent: factor * 100,

    pauschalePrivatnutzungMonat,
    pauschalePrivatnutzungJahr,

    pauschaleArbeitswegMonat,
    pauschaleArbeitswegJahr,

    arbeitswegMethode: input.arbeitswegMethode,
    pauschaleArbeitswegAlternativMonat,
    sparpotenzialEinzelbewertungMonat,

    zuzahlungMonat,
    geldwerterVorteilGesamtMonat,
    geldwerterVorteilGesamtJahr,

    basisNettoMonat: basisResult.nettoMonat,
    firmenwagenNettoMonat,
    nettoKostenFirmenwagenMonat,
    nettoKostenFirmenwagenJahr,

    steuermehrbelastungMonat,
    abgabenmehrbelastungMonat,

    fahrtenbuchVorteilMonat,
    fahrtenbuchErsparnisMonat,
    fahrtenbuchEmpfehlung,

    geschaetztePrivatwagenKostenMonat,
    ersparnisGegenueberPrivatwagenMonat,
  };
}
