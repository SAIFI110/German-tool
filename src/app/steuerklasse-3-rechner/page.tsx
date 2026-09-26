import { Metadata } from "next";
import Link from "next/link";
import { Users, Heart, ArrowRight } from "lucide-react";
import { BruttoNettoForm } from "@/components/calculators/BruttoNettoForm";
import { AffiliateBox } from "@/components/shared/AffiliateBox";
import { FAQAccordion, FAQItem } from "@/components/shared/FAQAccordion";

export const metadata: Metadata = {
  title: "Steuerklasse 3 Rechner 2026 – Brutto Netto für Verheiratete",
  description:
    "Brutto-Netto-Rechner für Steuerklasse 3 (2026). Berechne das maximale Monatsnetto für verheiratete Allein- und Hauptverdiener mit doppeltem Grundfreibetrag.",
  keywords: [
    "Steuerklasse 3 Rechner",
    "Steuerklasse 3 Brutto Netto 2026",
    "Steuerklasse 3 Vorteile",
    "Kombination 3 5 Rechner",
    "Nettogehalt Hauptverdiener",
    "Doppelter Grundfreibetrag Steuerklasse 3",
  ],
  alternates: {
    canonical: "/steuerklasse-3-rechner",
  },
  openGraph: {
    title: "Steuerklasse 3 Rechner 2026 – Maximales Netto für Verheiratete",
    description:
      "Berechne den monatlichen Nettolohn für Hauptverdiener in Steuerklasse 3 mit doppeltem Grundfreibetrag und Steuerklassenkombination 3/5.",
    url: "https://bruttos.de/steuerklasse-3-rechner",
    type: "website",
    locale: "de_DE",
  },
};

const STEUERKLASSE_3_FAQS: FAQItem[] = [
  {
    question: "Wann lohnt sich die Steuerklasse 3 für Ehepaare?",
    answer:
      "Steuerklasse 3 empfiehlt sich, wenn ein Partner Alleinverdiener ist oder mindestens 60 % des gemeinsamen Haushaltsbruttoeinkommens erwirtschaftet. Der Besserverdiener wählt Steuerklasse 3, während der geringer verdienende Partner Steuerklasse 5 erhält. Dadurch verbleibt der Familie im laufenden Monat das maximale Nettoeinkommen.",
  },
  {
    question: "Wie hoch ist der Grundfreibetrag in Steuerklasse 3 im Jahr 2026?",
    answer:
      "In Steuerklasse 3 wird der verdoppelte steuerliche Grundfreibetrag beider Ehepartner angewendet: Er beträgt 2026 genau 24.696 Euro (2 × 12.348 Euro). Im Gegenzug steht dem Partner in Steuerklasse 5 kein eigener Grundfreibetrag beim laufenden Lohnsteuerabzug zur Verfügung.",
  },
  {
    question: "Muss man mit Steuerklasse 3 eine Steuererklärung abgeben?",
    answer:
      "Ja. Ehepaare, welche die Kombination aus den Steuerklassen 3 und 5 gewählt haben, sind gesetzlich verpflichtet, bis zum 31. Juli des Folgejahres eine gemeinsame Einkommensteuererklärung beim Finanzamt einzureichen (§ 46 EStG).",
  },
  {
    question: "Warum kann es bei Steuerklasse 3 und 5 zu Steuernachzahlungen kommen?",
    answer:
      "Weil der monatliche Lohnsteuerabzug in Steuerklasse 3 extrem niedrig ist, während Steuerklasse 5 überproportional stark besteuert wird. Wenn das tatsächliche Einkommensverhältnis nicht genau 60:40 beträgt, reicht der einbehaltene Steuerbetrag am Jahresende oft nicht ganz aus, sodass eine Nachzahlung fällig wird. Das Faktorverfahren in Steuerklasse 4 verhindert dies zuverlässig.",
  },
  {
    question: "Wie hilft Steuerklasse 3 bei der Optimierung des Elterngeldes?",
    answer:
      "Das staatliche Elterngeld berechnet sich nach dem durchschnittlichen Nettoeinkommen der letzten 12 Monate vor der Geburt. Wechselt der Partner, der die Hauptelternzeit nimmt, rechtzeitig (mindestens 7 Monate vor Beginn des Mutterschutzes) in Steuerklasse 3, steigt sein Monatsnetto – und damit oft auch das monatliche Elterngeld um hunderte Euro.",
  },
];

const PRESETS = [
  { label: "3.500 €", amount: 3500 },
  { label: "4.200 €", amount: 4200 },
  { label: "4.800 €", amount: 4800 },
  { label: "6.000 €", amount: 6000 },
  { label: "7.500 €", amount: 7500 },
];

export default function Steuerklasse3RechnerPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Steuerklasse 3 Rechner 2026 Deutschland",
    operatingSystem: "All",
    applicationCategory: "FinanceApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    featureList: [
      "Vorauswahl Steuerklasse 3 (Verheiratete Haupt- und Alleinverdiener)",
      "Doppelter Grundfreibetrag von 24.696 € für 2026",
      "Maximierte monatliche Nettoauszahlung im Ehegattensplitting",
      "Genaue Berechnung von Kranken-, Renten- und Pflegeversicherung",
      "DSGVO-konforme Berechnung ohne Datenspeicherung",
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16 overflow-x-hidden">
      {/* Inject JSON-LD Schema */}
      <script
        id="steuerklasse-3-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-100 py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1 text-xs font-bold text-teal-800 shadow-2xs mb-3">
            <Heart className="h-3.5 w-3.5 text-teal-600" />
            <span>Kombination 3/5 für verheiratete Paare &amp; Hauptverdiener</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
            Steuerklasse 3 Rechner 2026: <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
              Maximales Monatsnetto für Verheiratete
            </span>
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Berechne dein optimiertes Gehalt als Haupt- oder Alleinverdiener in Steuerklasse 3.
            Profitiere vom doppelten Grundfreibetrag (24.696 €) und minimalen monatlichen Lohnsteuerabzügen.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium text-emerald-800">
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ Doppelter Freibetrag 24.696 €
            </span>
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ Höchste Nettoquote für Paare
            </span>
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ BMF-Werte 2026
            </span>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-20 lg:pb-16 space-y-12">
        {/* Pre-configured Calculator */}
        <BruttoNettoForm
          initialBrutto={4500}
          initialSteuerklasse={3}
          customPresets={PRESETS}
        />

        {/* Informative Educational Guide */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2.5 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Users className="h-4 w-4" />
            <span>Ratgeber Steuerklasse 3</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Steuerklasse 3: Funktionsweise, Vorteile und Nachzahlungsrisiko
          </h2>

          <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
            <p>
              Die <strong>Steuerklasse 3</strong> ist ausschließlich verheirateten Paaren und eingetragenen Lebenspartnern
              vorbehalten, die zusammenleben und nicht dauernd getrennt sind. Sie wird zwingend mit der Steuerklasse 5 des Partners
              gekoppelt. Als Faustregel gilt: Wenn ein Partner <strong>mindestens 60 Prozent des gesamten Familieneinkommens</strong> erzielt,
              führt die Kombination 3/5 während des Jahres zum höchsten monatlichen Nettohaushaltseinkommen.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 not-prose my-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Freibetrag 2026</span>
                <span className="text-xl font-black text-slate-900 block mt-1">24.696 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Doppelter Grundfreibetrag</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Empfohlenes Verhältnis</span>
                <span className="text-xl font-black text-emerald-800 block mt-1">60 : 40</span>
                <span className="text-xs text-slate-500 mt-1 block">Oder höherer Gehaltsunterschied</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Pflicht zur Erklärung</span>
                <span className="text-xl font-black text-rose-700 block mt-1">Pflicht</span>
                <span className="text-xs text-slate-500 mt-1 block">Bis 31.07. beim Finanzamt</span>
              </div>
            </div>

            <p>
              <strong>Der Doppelter-Freibetrag-Effekt:</strong> Weil der Grundfreibetrag des Ehepartners auf Steuerklasse 3 übertragen
              wird, zahlt der Hauptverdiener bis zu einem Jahresbetrag von 24.696 Euro keine Lohnsteuer. Dadurch fällt der monatliche
              Steuerabzug im Vergleich zu Steuerklasse 1 oder 4 drastisch geringer aus.
            </p>

            <p>
              <strong>Wichtig: Steuernachzahlungen vermeiden:</strong> Die Steuerklasse bestimmt nur die monatliche Vorauszahlung,
              nicht die endgültige Steuerschuld. Am Jahresende ermittelt das Finanzamt über die Steuererklärung die tatsächliche
              Einkommensteuer nach dem Ehegattensplitting. Wer Nachzahlungen vermeiden will, kann alternativ die
              <strong>Steuerklasse 4 mit Faktor</strong> wählen.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-500">Möchtest du die Kombination 4 mit Faktor vergleichen?</span>
            <Link
              href="/brutto-netto-rechner"
              className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:text-emerald-900"
            >
              <span>Zum Gesamtvergleich im Brutto-Netto-Rechner</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Affiliate Promotion */}
        <AffiliateBox
          variant="banner"
          category="girokonto"
          customHeadline="Gemeinsames Familienkonto mit Top-Konditionen"
          customSubtitle="Führe dein Gehalts- oder Gemeinschaftskonto dauerhaft ohne Kontoführungsgebühren mit kostenlosen Karten für beide Partner."
          ctaText="Gemeinschaftskonten vergleichen"
        />

        {/* FAQ Accordion */}
        <FAQAccordion
          items={STEUERKLASSE_3_FAQS}
          title="Häufig gestellte Fragen zu Steuerklasse 3"
          subtitle="Antworten zu Freibeträgen, Kombination 3/5 und Pflichtveranlagung für Ehepaare"
        />
      </main>
    </div>
  );
}
