export interface LegalConfig {
  siteName: string;
  siteUrl: string;
  companyName: string;
  legalForm?: string;
  representative: string;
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

const DEFAULT_COMPANY_NAME = "Musterfirma GmbH";
const DEFAULT_REPRESENTATIVE = "Max Mustermann";
const DEFAULT_STREET = "Musterstraße 123";
const DEFAULT_CITY = "10115 Berlin";
const DEFAULT_EMAIL = "kontakt@gehalt-karriere-tools.de";

// Read from environment variables with structured fallbacks
const companyName = process.env.NEXT_PUBLIC_LEGAL_COMPANY_NAME || DEFAULT_COMPANY_NAME;
const representative = process.env.NEXT_PUBLIC_LEGAL_REPRESENTATIVE || DEFAULT_REPRESENTATIVE;
const street = process.env.NEXT_PUBLIC_LEGAL_STREET || DEFAULT_STREET;
const city = process.env.NEXT_PUBLIC_LEGAL_CITY || DEFAULT_CITY;
const email = process.env.NEXT_PUBLIC_LEGAL_EMAIL || DEFAULT_EMAIL;

// If any core field is still using the default placeholder, mark isConfigured as false
const isConfigured = Boolean(
  process.env.NEXT_PUBLIC_LEGAL_COMPANY_NAME &&
  process.env.NEXT_PUBLIC_LEGAL_REPRESENTATIVE &&
  process.env.NEXT_PUBLIC_LEGAL_STREET &&
  process.env.NEXT_PUBLIC_LEGAL_CITY &&
  process.env.NEXT_PUBLIC_LEGAL_EMAIL
);

export const legalConfig: LegalConfig = {
  siteName: process.env.NEXT_PUBLIC_SITE_NAME || "Gehalt & Karriere Tools Hub",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://gehalt-karriere-tools.de",
  companyName,
  legalForm: process.env.NEXT_PUBLIC_LEGAL_FORM || "GmbH",
  representative,
  street,
  city,
  country: process.env.NEXT_PUBLIC_LEGAL_COUNTRY || "Deutschland",
  email,
  phone: process.env.NEXT_PUBLIC_LEGAL_PHONE || "+49 (0) 30 12345678",
  registerCourt: process.env.NEXT_PUBLIC_LEGAL_REGISTER_COURT || "Amtsgericht Charlottenburg (Berlin)",
  registerNumber: process.env.NEXT_PUBLIC_LEGAL_REGISTER_NUMBER || "HRB 123456 B",
  vatId: process.env.NEXT_PUBLIC_LEGAL_VAT_ID || "DE 123 456 789",
  contentResponsible:
    process.env.NEXT_PUBLIC_LEGAL_CONTENT_RESPONSIBLE ||
    `${representative}, ${street}, ${city}`,
  privacyEmail: process.env.NEXT_PUBLIC_LEGAL_PRIVACY_EMAIL || email,
  isConfigured,
};
