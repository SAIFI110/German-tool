import { Bundesland, Steuerklasse, KrankenversicherungType } from "./calculator";

export type StundenlohnModus =
  | "gehalt-zu-stundenlohn"
  | "stundenlohn-zu-gehalt"
  | "ueberstunden"
  | "sfn-zuschlaege";

export interface StundenlohnInput {
  modus: StundenlohnModus;
  
  // Gehalt & Arbeitszeit
  monatsbrutto: number;
  jahresbrutto?: number;
  stundenlohnEingabe?: number;
  wochenstunden: number; // z.B. 40, 38.5, 35, 20
  arbeitstageProWoche: number; // z.B. 5 Tage
  urlaubstageProJahr?: number; // z.B. 30 Tage
  
  // Sonderzahlungen
  weihnachtsgeld: number; // z.B. 13. Monatsgehalt
  urlaubsgeld: number;
  sonstigeBoni: number; // Jahresboni, Provisionen
  
  // Überstunden
  ueberstundenAnzahl: number;
  ueberstundenzuschlagProzent: number; // 0%, 25%, 50%
  
  // Steuerfreie Zuschläge nach § 3b EStG (SFN)
  nachtstunden25: number; // 20:00 - 06:00 (25%)
  nachtstunden40: number; // 00:00 - 04:00 bei Arbeitsbeginn vor 00:00 (40%)
  sonntagsstunden50: number; // 00:00 - 24:00 (50%)
  feiertagsstunden125: number; // Gesetzliche Feiertage & 31. Dez ab 14 Uhr (125%)
  feiertagsstunden150: number; // 1. Mai, 24. Dez ab 14 Uhr, 25. & 26. Dez (150%)
  
  // Steuerdaten für Netto-Schätzung
  steuerklasse: Steuerklasse;
  bundesland: Bundesland;
  kirchensteuer: boolean;
  kinderAnzahl: number;
  krankenversicherung: KrankenversicherungType;
}

export interface StundenlohnResult {
  // Grund-Stundenlohn
  grundstundenlohn: number; // Standard-Formel: (Monatsbrutto * 3) / (Wochenstunden * 13)
  effektiverStundenlohn: number; // Inklusive Urlaubs-, Weihnachtsgeld und Boni
  nettoStundenlohn: number; // Was bleibt real netto pro Stunde nach Steuern & SV
  
  // Rechnerische Monats- und Jahreswerte
  monatsbruttoErrechnet: number;
  jahresbruttoErrechnet: number;
  nettoMonatErrechnet: number;
  
  // Gesetzlicher Mindestlohn-Check (12,82 € in Deutschland 2026)
  mindestlohnReferenz: number;
  mindestlohnStatus: "erfuellt" | "unterschritten";
  mindestlohnDifferenz: number;
  
  // Überstunden-Ergebnis
  ueberstundenVerguetungBrutto: number;
  ueberstundenVerguetungNetto: number;
  ueberstundenGrundlohn: number;
  ueberstundenZuschlagBetrag: number;
  freizeitausgleichStunden: number;
  freizeitausgleichTage: number;
  
  // § 3b EStG Steuerfreie SFN-Zuschläge
  sfnZuschlaegeGesamtBrutto: number;
  sfnSteuerfreiNetto: number; // 100% steuerfrei direkt aufs Konto (Brutto = Netto)
  sfnKappungsgrenzeSteuer: number; // Max 50 €/h
  sfnKappungsgrenzeSV: number; // Max 25 €/h
  sfnSteuerpflichtigBetrag: number; // Betrag über 50 €/h
  sfnSvPflichtigBetrag: number; // Betrag über 25 €/h
  
  // Aufschlüsselung der einzelnen SFN Posten
  sfnDetails: {
    nacht25Betrag: number;
    nacht40Betrag: number;
    sonntag50Betrag: number;
    feiertag125Betrag: number;
    feiertag150Betrag: number;
  };
}
