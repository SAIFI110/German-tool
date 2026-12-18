import { calculateBruttoNetto } from "@/lib/calculations/germanTax2026";
import type { BruttoNettoInput, CalculationResult, Steuerklasse } from "@/lib/types/calculator";

/**
 * Standardannahmen für alle Beispielrechnungen auf den Gehaltsseiten.
 * Sie werden auf jeder Seite offen genannt.
 */
export const DEFAULT_SCENARIO: BruttoNettoInput = {
  bruttoBetrag: 3000,
  zeitraum: "monat",
  steuerklasse: 1,
  bundesland: "Nordrhein-Westfalen",
  kirchensteuer: false,
  alter: 30,
  hatKinder: false,
  kinderAnzahl: 0,
  krankenversicherung: "gesetzlich",
  kvZusatzbeitrag: 2.9,
  jahr: 2026,
};

export const ASSUMPTIONS_TEXT =
  "Annahmen: 30 Jahre, gesetzlich versichert mit dem durchschnittlichen Zusatzbeitrag von 2,9 %, keine Kinder, keine Kirchensteuer, Wohnort Nordrhein-Westfalen, keine Freibeträge.";

export function scenario(amount: number, overrides: Partial<BruttoNettoInput> = {}): CalculationResult {
  return calculateBruttoNetto({ ...DEFAULT_SCENARIO, bruttoBetrag: amount, ...overrides });
}

/** Steuerklasse 2 setzt ein Kind voraus, daher rechnen wir sie mit einem Kind. */
export function taxClassScenario(amount: number, steuerklasse: Steuerklasse): CalculationResult {
  if (steuerklasse === 2) {
    return scenario(amount, { steuerklasse, hatKinder: true, kinderAnzahl: 1 });
  }
  return scenario(amount, { steuerklasse });
}

/** Vollzeit mit 40 Wochenstunden: 40 × 13 ÷ 3 = 173,33 Stunden im Monat. */
export const VOLLZEIT_STUNDEN_MONAT = (40 * 13) / 3;

const euroFormatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const euroRoundFormatter = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 });
const percentFormatter = new Intl.NumberFormat("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const eur = (value: number) => euroFormatter.format(value);
export const eurRound = (value: number) => euroRoundFormatter.format(value);
export const num = (value: number) => numberFormatter.format(value);
export const pct = (value: number) => `${percentFormatter.format(value)} %`;
