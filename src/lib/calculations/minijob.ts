/**
 * Minijob (geringfügig entlohnte Beschäftigung im gewerblichen Bereich) 2026.
 * Privathaushalte (Haushaltsscheck) haben andere Sätze und sind hier nicht abgebildet.
 */
export const MINIJOB_GRENZE_2026 = 603; // § 8 Abs. 1a SGB IV: Mindestlohn 13,90 × 130 ÷ 3, aufgerundet
export const MINDESTLOHN_2026 = 13.9;

export const MINIJOB_SAETZE = {
  rvGesamt: 0.186, // allgemeiner Beitragssatz der Rentenversicherung
  rvArbeitgeber: 0.15, // § 172 Abs. 3 SGB VI
  kvArbeitgeber: 0.13, // § 249b SGB V, nur wenn gesetzlich krankenversichert
  pauschsteuer: 0.02, // § 40a Abs. 2 EStG, enthält Soli und Kirchensteuer
  rvMindestbemessung: 175, // § 163 Abs. 8 SGB VI
} as const;

export interface MinijobInput {
  verdienstMonat: number;
  rvBefreit: boolean;
  gesetzlichKrankenversichert: boolean;
  /** Arbeitgeber übernimmt die Pauschsteuer (üblich) oder rechnet nach Steuerklasse ab. */
  pauschsteuer: boolean;
}

export interface MinijobResult {
  verdienstMonat: number;
  ueberGrenze: boolean;
  rvArbeitnehmer: number;
  nettoMonat: number;
  rvArbeitgeber: number;
  kvArbeitgeber: number;
  pauschsteuer: number;
  arbeitgeberKostenMonat: number;
  maxStundenMindestlohn: number;
}

const round2 = (value: number) => Math.round(value * 100) / 100;

export function calculateMinijob(input: MinijobInput): MinijobResult {
  const verdienst = Math.max(0, input.verdienstMonat);
  const { rvGesamt, rvArbeitgeber, kvArbeitgeber, pauschsteuer, rvMindestbemessung } = MINIJOB_SAETZE;

  const agRv = verdienst * rvArbeitgeber;
  // Eigenanteil: Differenz zum vollen Beitrag, bei kleinen Verdiensten mindestens von 175 € berechnet
  const anRv = input.rvBefreit ? 0 : Math.max(0, Math.max(verdienst, rvMindestbemessung) * rvGesamt - agRv);
  const agKv = input.gesetzlichKrankenversichert ? verdienst * kvArbeitgeber : 0;
  const steuer = input.pauschsteuer ? verdienst * pauschsteuer : 0;

  return {
    verdienstMonat: round2(verdienst),
    ueberGrenze: verdienst > MINIJOB_GRENZE_2026,
    rvArbeitnehmer: round2(anRv),
    nettoMonat: round2(verdienst - anRv),
    rvArbeitgeber: round2(agRv),
    kvArbeitgeber: round2(agKv),
    pauschsteuer: round2(steuer),
    arbeitgeberKostenMonat: round2(verdienst + agRv + agKv + steuer),
    maxStundenMindestlohn: Math.floor((MINIJOB_GRENZE_2026 / MINDESTLOHN_2026) * 100) / 100,
  };
}
