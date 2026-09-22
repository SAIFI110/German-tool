export type Kuendigungsart =
  | "ordentlich" // 4 Wochen zum 15. oder Monatsende (§ 622 Abs. 1 BGB)
  | "probezeit" // 2 Wochen Frist (§ 622 Abs. 3 BGB)
  | "fristlos" // Fristlos aus wichtigem Grund (§ 626 BGB)
  | "aufhebung"; // Einvernehmlicher Aufhebungsvertrag

export interface KuendigungData {
  // Arbeitnehmer (Absender)
  vorname: string;
  nachname: string;
  strasse: string;
  plzOrt: string;
  telefon?: string;
  email?: string;

  // Arbeitgeber (Empfänger)
  firma: string;
  ansprechpartner?: string; // z.B. "Personalabteilung" oder "Herr Müller"
  empfaengerStrasse: string;
  empfaengerPlzOrt: string;

  // Vertragsdaten & Kündigung
  personalnummer?: string;
  eintrittsdatum?: string;
  kuendigungsart: Kuendigungsart;
  zugangsdatum: string; // YYYY-MM-DD
  austrittsdatum: string; // YYYY-MM-DD (berechnet oder manuell)
  hilfsweiseZumNaechstmoeglichen: boolean;

  // Zusätzliche Klauseln & Optionen
  arbeitszeugnis: boolean; // Qualifiziertes Arbeitszeugnis anfordern
  zwischenzeugnis: boolean;
  resturlaub: boolean; // Resturlaub & Auszahlung fordern
  bestaetigung: boolean; // Schriftliche Empfangsbestätigung anfordern
  freistellung: boolean; // Bezahlte Freistellung erbitten

  // Ort & Datum
  unterschriftOrt: string;
  datum: string; // YYYY-MM-DD
}
