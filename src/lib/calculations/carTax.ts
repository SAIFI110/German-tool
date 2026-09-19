/**
 * Firmenwagen-Rechner (1% Regelung & 0,25% / 0,5% Elektrofahrzeuge)
 * Spezifikation für deutsches Steuerrecht 2026.
 */

export interface CarTaxInput {
  bruttolistenpreis: number;
  antriebsart: "verbrenner" | "hybrid" | "elektro";
  entfernungWohnungArbeitKm: number;
  nutzungstageProMonat?: number;
  jahr: 2026;
}

export interface CarTaxResult {
  geldwerterVorteilMonat: number;
  pauschale1Prozent: number;
  entfernungsPauschale: number;
  besteuerungssatz: number;
}

export function calculateCarTax(input: CarTaxInput): CarTaxResult {
  // Besteuerungsfaktor: 1% für Verbrenner, 0,5% für Hybride, 0,25% für reine E-Autos bis Höchstgrenze
  let faktor = 0.01;
  if (input.antriebsart === "elektro") {
    // E-Auto Grenze für 0,25% Regelung (Wachstumschancengesetz 70.000 € bzw. 95.000 € ab 2024/2025/2026)
    faktor = 0.0025;
  } else if (input.antriebsart === "hybrid") {
    faktor = 0.005;
  }

  const pauschale1Prozent = input.bruttolistenpreis * faktor;
  // 0,03% pro Kilometer Entfernung Wohnung - erste Tätigkeitsstätte
  const entfernungsFaktor = (faktor * 0.03) / 0.01;
  const entfernungsPauschale =
    input.bruttolistenpreis * entfernungsFaktor * input.entfernungWohnungArbeitKm;

  const geldwerterVorteilMonat = pauschale1Prozent + entfernungsPauschale;

  return {
    geldwerterVorteilMonat: Math.round(geldwerterVorteilMonat * 100) / 100,
    pauschale1Prozent: Math.round(pauschale1Prozent * 100) / 100,
    entfernungsPauschale: Math.round(entfernungsPauschale * 100) / 100,
    besteuerungssatz: faktor * 100,
  };
}
