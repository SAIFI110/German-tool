import { StundenlohnInput, StundenlohnResult } from "../types/stundenlohn";
import { calculateBruttoNetto } from "./germanTax2026";
import { BruttoNettoInput } from "../types/calculator";

function round2(val: number): number {
  return Math.round(val * 100) / 100;
}

export const MINDESTLOHN_2026 = 13.9; // Gesetzlicher Mindestlohn ab 1.1.2026 (Vierte Mindestlohnanpassungsverordnung)

/**
 * Berechnet den Grundstundenlohn nach der BAG- und BUrlG-Standardformel:
 * Stundensatz = (Monatsbrutto * 3) / (Wochenstunden * 13)
 */
export function calculateBasicHourlyWage(monatsbrutto: number, wochenstunden: number): number {
  if (wochenstunden <= 0) return 0;
  return round2((monatsbrutto * 3) / (wochenstunden * 13));
}

/**
 * Berechnet das Monatsbrutto aus einem vorgegebenen Stundenlohn:
 * Monatsbrutto = (Stundenlohn * Wochenstunden * 13) / 3
 */
export function calculateMonthlyWageFromHourly(stundenlohn: number, wochenstunden: number): number {
  if (wochenstunden <= 0) return 0;
  return round2((stundenlohn * wochenstunden * 13) / 3);
}

/**
 * Führt die vollständige Stundenlohn-, Überstunden- und SFN-Zuschlagsberechnung durch.
 */
export function calculateStundenlohn(input: StundenlohnInput): StundenlohnResult {
  const wochenstunden = Math.max(1, input.wochenstunden || 40);
  const arbeitstage = Math.max(1, input.arbeitstageProWoche || 5);
  const taeglicheArbeitszeit = wochenstunden / arbeitstage;

  // 1. Monats- & Grundstundenlohn bestimmen
  let monatsbrutto = Math.max(0, input.monatsbrutto || 0);
  let grundstundenlohn = 0;

  if (input.modus === "stundenlohn-zu-gehalt" && input.stundenlohnEingabe !== undefined) {
    grundstundenlohn = Math.max(0, input.stundenlohnEingabe);
    monatsbrutto = calculateMonthlyWageFromHourly(grundstundenlohn, wochenstunden);
  } else {
    grundstundenlohn = calculateBasicHourlyWage(monatsbrutto, wochenstunden);
  }

  // 2. Effektiver Stundenlohn inkl. Sonderzahlungen
  const weihnachtsgeld = Math.max(0, input.weihnachtsgeld || 0);
  const urlaubsgeld = Math.max(0, input.urlaubsgeld || 0);
  const sonstigeBoni = Math.max(0, input.sonstigeBoni || 0);
  const sonderzahlungenGesamt = weihnachtsgeld + urlaubsgeld + sonstigeBoni;

  const jahresbrutto = round2(monatsbrutto * 12 + sonderzahlungenGesamt);
  const monatsbruttoErrechnet = monatsbrutto;
  const jahresstunden = wochenstunden * 52;
  const effektiverStundenlohn = round2(jahresstunden > 0 ? jahresbrutto / jahresstunden : 0);

  // 3. Mindestlohn-Check (13,90 €)
  const mindestlohnStatus: "erfuellt" | "unterschritten" =
    grundstundenlohn >= MINDESTLOHN_2026 ? "erfuellt" : "unterschritten";
  const mindestlohnDifferenz = round2(Math.abs(grundstundenlohn - MINDESTLOHN_2026));

  // 4. Netto-Monat & Netto-Stundenlohn ermitteln
  const taxInput: BruttoNettoInput = {
    bruttoBetrag: monatsbrutto,
    zeitraum: "monat",
    steuerklasse: input.steuerklasse,
    bundesland: input.bundesland,
    kirchensteuer: input.kirchensteuer,
    alter: 30,
    hatKinder: input.kinderAnzahl > 0,
    kinderAnzahl: input.kinderAnzahl,
    krankenversicherung: input.krankenversicherung,
    kvZusatzbeitrag: 2.5,
    jahr: 2026,
  };

  const taxResult = calculateBruttoNetto(taxInput);
  const nettoMonatErrechnet = taxResult.nettoMonat;
  const monatsstunden = (wochenstunden * 13) / 3;
  const nettoStundenlohn = round2(monatsstunden > 0 ? nettoMonatErrechnet / monatsstunden : 0);

  // 5. Überstundenberechnung
  const ueberstundenAnzahl = Math.max(0, input.ueberstundenAnzahl || 0);
  const zuschlagProzent = Math.max(0, input.ueberstundenzuschlagProzent || 0);
  const ueberstundenGrundlohn = round2(ueberstundenAnzahl * grundstundenlohn);
  const ueberstundenZuschlagBetrag = round2(ueberstundenGrundlohn * (zuschlagProzent / 100));
  const ueberstundenVerguetungBrutto = round2(ueberstundenGrundlohn + ueberstundenZuschlagBetrag);

  // Netto-Auszahlung der Überstunden (Grenzbelastung)
  let ueberstundenVerguetungNetto = 0;
  if (ueberstundenVerguetungBrutto > 0) {
    const taxWithOvertime = calculateBruttoNetto({
      ...taxInput,
      bruttoBetrag: monatsbrutto + ueberstundenVerguetungBrutto,
    });
    ueberstundenVerguetungNetto = round2(
      Math.max(0, taxWithOvertime.nettoMonat - taxResult.nettoMonat)
    );
  }

  // Freizeitausgleich
  const freizeitausgleichStunden = round2(ueberstundenAnzahl * (1 + zuschlagProzent / 100));
  const freizeitausgleichTage = round2(
    taeglicheArbeitszeit > 0 ? freizeitausgleichStunden / taeglicheArbeitszeit : 0
  );

  // 6. Steuerfreie Zuschläge nach § 3b EStG (SFN-Zuschläge)
  // Kappungsgrenzen: Steuerfreiheit bis max. 50 €/h, Beitragsfreiheit SV bis max. 25 €/h
  const kappungSteuer = 50;
  const kappungSV = 25;

  const basisFuerSteuerfrei = Math.min(kappungSteuer, grundstundenlohn);
  const nacht25 = Math.max(0, input.nachtstunden25 || 0);
  const nacht40 = Math.max(0, input.nachtstunden40 || 0);
  const sonntag50 = Math.max(0, input.sonntagsstunden50 || 0);
  const feiertag125 = Math.max(0, input.feiertagsstunden125 || 0);
  const feiertag150 = Math.max(0, input.feiertagsstunden150 || 0);

  const nacht25Betrag = round2(nacht25 * basisFuerSteuerfrei * 0.25);
  const nacht40Betrag = round2(nacht40 * basisFuerSteuerfrei * 0.4);
  const sonntag50Betrag = round2(sonntag50 * basisFuerSteuerfrei * 0.5);
  const feiertag125Betrag = round2(feiertag125 * basisFuerSteuerfrei * 1.25);
  const feiertag150Betrag = round2(feiertag150 * basisFuerSteuerfrei * 1.5);

  const sfnSteuerfreiNetto = round2(
    nacht25Betrag + nacht40Betrag + sonntag50Betrag + feiertag125Betrag + feiertag150Betrag
  );

  // Anteil über 50 €/h ist steuerpflichtig
  let sfnSteuerpflichtigBetrag = 0;
  if (grundstundenlohn > kappungSteuer) {
    const diff = grundstundenlohn - kappungSteuer;
    sfnSteuerpflichtigBetrag = round2(
      nacht25 * diff * 0.25 +
        nacht40 * diff * 0.4 +
        sonntag50 * diff * 0.5 +
        feiertag125 * diff * 1.25 +
        feiertag150 * diff * 1.5
    );
  }

  // Anteil über 25 €/h ist sozialversicherungspflichtig
  let sfnSvPflichtigBetrag = 0;
  if (grundstundenlohn > kappungSV) {
    const diffSV = grundstundenlohn - kappungSV;
    sfnSvPflichtigBetrag = round2(
      nacht25 * diffSV * 0.25 +
        nacht40 * diffSV * 0.4 +
        sonntag50 * diffSV * 0.5 +
        feiertag125 * diffSV * 1.25 +
        feiertag150 * diffSV * 1.5
    );
  }

  const sfnZuschlaegeGesamtBrutto = round2(sfnSteuerfreiNetto + sfnSteuerpflichtigBetrag);

  return {
    grundstundenlohn,
    effektiverStundenlohn,
    nettoStundenlohn,

    monatsbruttoErrechnet,
    jahresbruttoErrechnet: jahresbrutto,
    nettoMonatErrechnet,

    mindestlohnReferenz: MINDESTLOHN_2026,
    mindestlohnStatus,
    mindestlohnDifferenz,

    ueberstundenVerguetungBrutto,
    ueberstundenVerguetungNetto,
    ueberstundenGrundlohn,
    ueberstundenZuschlagBetrag,
    freizeitausgleichStunden,
    freizeitausgleichTage,

    sfnZuschlaegeGesamtBrutto,
    sfnSteuerfreiNetto,
    sfnKappungsgrenzeSteuer: kappungSteuer,
    sfnKappungsgrenzeSV: kappungSV,
    sfnSteuerpflichtigBetrag,
    sfnSvPflichtigBetrag,

    sfnDetails: {
      nacht25Betrag,
      nacht40Betrag,
      sonntag50Betrag,
      feiertag125Betrag,
      feiertag150Betrag,
    },
  };
}
