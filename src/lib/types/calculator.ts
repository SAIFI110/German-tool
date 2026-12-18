export type Steuerklasse = 1 | 2 | 3 | 4 | 5 | 6;

export type Bundesland =
  | "Baden-Württemberg"
  | "Bayern"
  | "Berlin"
  | "Brandenburg"
  | "Bremen"
  | "Hamburg"
  | "Hessen"
  | "Mecklenburg-Vorpommern"
  | "Niedersachsen"
  | "Nordrhein-Westfalen"
  | "Rheinland-Pfalz"
  | "Saarland"
  | "Sachsen"
  | "Sachsen-Anhalt"
  | "Schleswig-Holstein"
  | "Thüringen";

export type KrankenversicherungType = "gesetzlich" | "privat";

export type Abrechnungszeitraum = "monat" | "jahr";

export interface BruttoNettoInput {
  bruttoBetrag: number;
  zeitraum: Abrechnungszeitraum;
  steuerklasse: Steuerklasse;
  bundesland: Bundesland;
  kirchensteuer: boolean;
  alter: number;
  hatKinder: boolean;
  kinderAnzahl: number;
  krankenversicherung: KrankenversicherungType;
  kvZusatzbeitrag: number; // e.g. 2.9% (Durchschnitt 2026)
  pkvMonatsbeitrag?: number; // for private health insurance
  pkvArbeitgeberzuschuss?: boolean;
  steuerfreibetragMonat?: number;
  jahr: 2026;
}

export interface SocialSecurityBreakdown {
  krankenversicherung: number;
  krankenversicherungAG: number;
  pflegeversicherung: number;
  pflegeversicherungAG: number;
  rentenversicherung: number;
  rentenversicherungAG: number;
  arbeitslosenversicherung: number;
  arbeitslosenversicherungAG: number;
  gesamtAN: number;
  gesamtAG: number;
}

export interface TaxBreakdown {
  lohnsteuer: number;
  solidaritaetszuschlag: number;
  kirchensteuer: number;
  gesamtSteuern: number;
}

export interface CalculationResult {
  bruttoMonat: number;
  bruttoJahr: number;
  nettoMonat: number;
  nettoJahr: number;
  
  steuernMonat: TaxBreakdown;
  steuernJahr: TaxBreakdown;
  
  sozialabgabenMonat: SocialSecurityBreakdown;
  sozialabgabenJahr: SocialSecurityBreakdown;
  
  abzuegeGesamtMonat: number;
  abzuegeGesamtJahr: number;
  
  arbeitgeberKostenMonat: number;
  arbeitgeberKostenJahr: number;
  
  nettoQuoteProzent: number;
  steuerQuoteProzent: number;
  abgabenQuoteProzent: number;
  
  effektiverSteuersatzProzent: number;
}
