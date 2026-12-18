export interface LegalConfig {
  siteName: string;
  siteUrl: string;
  companyName: string;
  legalForm?: string;
  representative?: string;
  street: string;
  city: string;
  country: string;
  email: string;
  phone?: string;
  registerCourt?: string;
  registerNumber?: string;
  vatId?: string;
  contentResponsible: string;
  privacyEmail: string;
  isConfigured: boolean;
}

// Keine erfundenen Musterdaten: Fehlende Pflichtangaben werden sichtbar als Platzhalter
// angezeigt, bis die NEXT_PUBLIC_LEGAL_* Variablen (z. B. in Vercel) gesetzt sind.
const missing = (label: string) => `[${label} fehlt]`;

const clean = (value: string | undefined): string | undefined => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
};

// NEXT_PUBLIC_* Variablen werden direkt referenziert, damit Next.js sie beim Build einsetzen kann.
const companyName = clean(process.env.NEXT_PUBLIC_LEGAL_COMPANY_NAME) ?? missing("Name bzw. Firma");
const representative = clean(process.env.NEXT_PUBLIC_LEGAL_REPRESENTATIVE);
const street = clean(process.env.NEXT_PUBLIC_LEGAL_STREET) ?? missing("Straße und Hausnummer");
const city = clean(process.env.NEXT_PUBLIC_LEGAL_CITY) ?? missing("PLZ und Ort");
const email = clean(process.env.NEXT_PUBLIC_LEGAL_EMAIL) ?? missing("E-Mail-Adresse");

// Erst wenn alle Pflichtfelder gesetzt sind, verschwindet der Hinweis auf /impressum und /datenschutz
const isConfigured = Boolean(
  clean(process.env.NEXT_PUBLIC_LEGAL_COMPANY_NAME) &&
  clean(process.env.NEXT_PUBLIC_LEGAL_STREET) &&
  clean(process.env.NEXT_PUBLIC_LEGAL_CITY) &&
  clean(process.env.NEXT_PUBLIC_LEGAL_EMAIL)
);

export const legalConfig: LegalConfig = {
  siteName: clean(process.env.NEXT_PUBLIC_SITE_NAME) ?? "Bruttos",
  siteUrl: clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://bruttos.de",
  companyName,
  legalForm: clean(process.env.NEXT_PUBLIC_LEGAL_FORM),
  representative,
  street,
  city,
  country: clean(process.env.NEXT_PUBLIC_LEGAL_COUNTRY) ?? "Deutschland",
  email,
  phone: clean(process.env.NEXT_PUBLIC_LEGAL_PHONE),
  registerCourt: clean(process.env.NEXT_PUBLIC_LEGAL_REGISTER_COURT),
  registerNumber: clean(process.env.NEXT_PUBLIC_LEGAL_REGISTER_NUMBER),
  vatId: clean(process.env.NEXT_PUBLIC_LEGAL_VAT_ID),
  contentResponsible:
    clean(process.env.NEXT_PUBLIC_LEGAL_CONTENT_RESPONSIBLE) ?? `${companyName}, ${street}, ${city}`,
  privacyEmail: clean(process.env.NEXT_PUBLIC_LEGAL_PRIVACY_EMAIL) ?? email,
  isConfigured,
};
