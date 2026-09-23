import { Bundesland, Steuerklasse, KrankenversicherungType } from "./calculator";

export type CarDriveType = "verbrenner" | "hybrid" | "elektro";

export type CommuteTaxMethod = "pauschal" | "tage"; // 0,03% Monatspauschale vs 0,002% Einzelbewertung pro tatsächlicher Bürotag

export interface FirmenwagenInput {
  bruttolistenpreis: number; // Inkl. Sonderausstattung und MwSt.
  antriebsart: CarDriveType;
  entfernungWohnungArbeitKm: number;
  arbeitswegMethode: CommuteTaxMethod;
  buerotageProMonat: number; // Standard 8 Tage (2 Tage/Woche) bis max 15 Tage
  zuzahlungMonat: number; // Eigenanteil / monatliches Nutzungsentgelt
  
  // Gehalts- & Steuerdaten für Netto-Auswirkung
  bruttoMonatsgehalt: number;
  steuerklasse: Steuerklasse;
  bundesland: Bundesland;
  kirchensteuer: boolean;
  kinderAnzahl: number;
  krankenversicherung: KrankenversicherungType;
  kvZusatzbeitrag: number; // z.B. 2.5 %
  
  // Optional: Für Fahrtenbuchvergleich
  fahrtenbuchAktiv?: boolean;
  gesamtkostenKfzJahr?: number; // Leasing/Abschreibung, Benzin/Strom, Versicherung, Werkstatt
  jahreskilometerGesamt?: number; // z.B. 30.000 km
  jahreskilometerPrivat?: number; // z.B. 8.000 km
}

export interface FirmenwagenResult {
  // Besteuerungsdetails
  bruttolistenpreisBerechnet: number; // Nach § 6 Abs. 1 Nr. 4 EStG auf volle 100 € abgerundet
  besteuerungssatzProzent: number; // 1,0%, 0,5% oder 0,25%
  
  // Geldwerte Vorteile (Brutto-Beträge)
  pauschalePrivatnutzungMonat: number;
  pauschalePrivatnutzungJahr: number;
  
  pauschaleArbeitswegMonat: number;
  pauschaleArbeitswegJahr: number;
  
  arbeitswegMethode: CommuteTaxMethod;
  pauschaleArbeitswegAlternativMonat: number; // Betrag der jeweils anderen Methode
  sparpotenzialEinzelbewertungMonat: number; // Ersparnis durch 0,002% Methode gegenüber 0,03% Pauschale
  
  zuzahlungMonat: number;
  geldwerterVorteilGesamtMonat: number; // (Privat + Weg) - Zuzahlung (mindestens 0)
  geldwerterVorteilGesamtJahr: number;
  
  // Auswirkung auf das Nettogehalt
  basisNettoMonat: number; // Nettogehalt OHNE Firmenwagen
  firmenwagenNettoMonat: number; // Auszahlungs-Nettogehalt MIT Firmenwagen
  nettoKostenFirmenwagenMonat: number; // Was kostet der Firmenwagen real netto im Monat
  nettoKostenFirmenwagenJahr: number;
  
  steuermehrbelastungMonat: number;
  abgabenmehrbelastungMonat: number;
  
  // Fahrtenbuch-Vergleich
  fahrtenbuchVorteilMonat?: number;
  fahrtenbuchErsparnisMonat?: number; // Positiv = Fahrtenbuch spart Geld, Negativ = 1% Regel günstiger
  fahrtenbuchEmpfehlung?: "fahrtenbuch" | "pauschale";
  
  // Privat-Pkw Vergleich
  geschaetztePrivatwagenKostenMonat: number;
  ersparnisGegenueberPrivatwagenMonat: number;
}
