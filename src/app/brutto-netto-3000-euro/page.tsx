import { Metadata } from "next";
import Link from "next/link";
import { Euro, TrendingUp, ArrowRight } from "lucide-react";
import { BruttoNettoForm } from "@/components/calculators/BruttoNettoForm";
import { AffiliateBox } from "@/components/shared/AffiliateBox";
import { FAQAccordion, FAQItem } from "@/components/shared/FAQAccordion";

export const metadata: Metadata = {
  title: "3.000 € Brutto in Netto 2026 – Wie viel bleibt übrig? (Rechner)",
  description:
    "3000 Euro Bruttogehalt: Wie viel Netto bleibt 2026 übrig? Berechne deinen exakten Nettolohn für Steuerklasse 1 bis 6 inklusive aller Steuern und Sozialabgaben.",
  keywords: [
    "3000 Euro Brutto in Netto",
    "3000 Brutto Steuerklasse 1",
    "3000 Gehalt Netto 2026",
    "3000 Euro Gehalt Abzüge",
    "Nettolohn 3000 Euro",
    "3000 Euro Brutto wieviel Netto",
  ],
  alternates: {
    canonical: "/brutto-netto-3000-euro",
  },
  openGraph: {
    title: "3.000 € Brutto in Netto 2026 – Gehaltsabrechnung & Nettoquote",
    description:
      "Wie viel Netto bleibt von 3.000 Euro Gehalt? Alle Steuerklassen, Abzüge für Rente, Krankenkasse und Steuern auf den Cent genau berechnet.",
    url: "https://bruttos.de/brutto-netto-3000-euro",
    type: "website",
    locale: "de_DE",
  },
};

const BRUTTO_3000_FAQS: FAQItem[] = [
  {
    question: "Wie viel Netto bleibt von 3.000 Euro Brutto in Steuerklasse 1?",
    answer:
      "Als lediger Arbeitnehmer in Steuerklasse 1 (kinderlos, gesetzlich versichert mit 2,5 % KV-Zusatzbeitrag) verbleiben dir von 3.000 Euro Brutto im Jahr 2026 rund 2.050 bis 2.110 Euro netto pro Monat. Deine Nettoquote liegt damit bei ca. 70 Prozent.",
  },
  {
    question: "Muss ich bei 3.000 Euro Bruttogehalt Solidaritätszuschlag zahlen?",
    answer:
      "Nein. Bei einem monatlichen Bruttogehalt von 3.000 Euro (36.000 Euro Jahresbrutto) zahlst du im Veranlagungsjahr 2026 null Euro Solidaritätszuschlag. Die Freigrenze für den Soli greift erst ab einem wesentlich höheren Einkommen (ca. 68.000 € Brutto für Alleinstehende).",
  },
  {
    question: "Wie viel kostet ein Mitarbeiter mit 3.000 Euro Brutto den Arbeitgeber?",
    answer:
      "Der Arbeitgeber zahlt zusätzlich zum vereinbarten Bruttogehalt die paritätischen Arbeitgeberanteile zur Sozialversicherung sowie Umlagen (U1, U2, Insolvenzgeldumlage und Berufsgenossenschaft). Bei 3.000 Euro Brutto liegen die Gesamtkosten für den Arbeitgeber bei rund 3.620 bis 3.680 Euro monatlich.",
  },
  {
    question: "Wie viel Netto bleibt bei 3.000 Euro Brutto in Steuerklasse 3?",
    answer:
      "In Steuerklasse 3 (Allein- oder Hauptverdiener bei verheirateten Paaren) verbleiben dir von 3.000 Euro Brutto rund 2.370 Euro netto monatlich. Das sind über 260 Euro mehr Netto pro Monat als in Steuerklasse 1, da der doppelte Grundfreibetrag greift.",
  },
  {
    question: "Wie kann ich mein Netto bei 3.000 Euro Brutto legal erhöhen?",
    answer:
      "Mögliche Hebel sind: Steuerfreie Arbeitgebersachbezüge (bis 50 €/Monat steuerfrei), ein steuerfreies Deutschlandticket (Jobticket), Entgeltumwandlung für die betriebliche Altersvorsorge (bAV) oder das Eintragen eines Lohnsteuerfreibetrags bei hohen Fahrtkosten zur Arbeitsstätte.",
  },
];

const PRESETS = [
  { label: "2.500 €", amount: 2500 },
  { label: "2.800 €", amount: 2800 },
  { label: "3.000 € (Ziel)", amount: 3000 },
  { label: "3.200 €", amount: 3200 },
  { label: "3.500 €", amount: 3500 },
];

export default function BruttoNetto3000EuroPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "3000 Euro Brutto Netto Rechner 2026",
    operatingSystem: "All",
    applicationCategory: "FinanceApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    featureList: [
      "Vorkonfiguriertes Bruttogehalt von 3.000 € monatlich",
      "Echtzeit-Berechnung für alle 6 Steuerklassen",
      "Präzise Aufschlüsselung von Lohnsteuer und Sozialabgaben 2026",
      "Nettoquoten- und Arbeitgeberkosten-Ermittlung",
      "100% datenschutzkonforme Berechnung",
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16 overflow-x-hidden">
      {/* Inject JSON-LD Schema */}
      <script
        id="brutto-3000-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-100 py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800 shadow-2xs mb-3">
            <Euro className="h-3.5 w-3.5 text-emerald-600" />
            <span>Gehalts-Check 2026: 3.000 € Monatsbrutto (36.000 € / Jahr)</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
            3.000 € Brutto in Netto: <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
              Wie viel Gehalt bleibt 2026 übrig?
            </span>
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Berechne deinen genauen Auszahlungsbetrag bei 3.000 Euro Monatsgehalt.
            Sieh sofort, wie viel Lohnsteuer, Kranken- und Rentenversicherung abgezogen werden.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium text-emerald-800">
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ Ø ~2.100 € Netto (Klasse 1)
            </span>
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ 0 € Solidaritätszuschlag
            </span>
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ BMF-Berechnung 2026
            </span>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-20 lg:pb-16 space-y-12">
        {/* Pre-configured Calculator */}
        <BruttoNettoForm
          initialBrutto={3000}
          initialSteuerklasse={1}
          customPresets={PRESETS}
        />

        {/* Informative Educational Guide */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2.5 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <TrendingUp className="h-4 w-4" />
            <span>Gehaltsanalyse 3.000 €</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Gehaltsabrechnung für 3.000 Euro Brutto: Alle Abzüge 2026 aufgeschlüsselt
          </h2>

          <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
            <p>
              Ein Bruttogehalt von <strong>3.000 Euro pro Monat</strong> entspricht einem soliden Jahresgehalt von 36.000 Euro.
              In Deutschland zählt dieser Verdienst zum stabilen Facharbeiter- und Angestelltenniveau. Am Monatsende landen
              bei diesem Brutto in <strong>Steuerklasse 1 rund 2.050 bis 2.110 Euro netto</strong> auf dem Konto.
              Die Nettoquote beträgt beachtliche <strong>über 70 Prozent</strong>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 not-prose my-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Lohnsteuer (Klasse 1)</span>
                <span className="text-xl font-black text-rose-600 block mt-1">~ 265 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Monatlicher Steuerabzug</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Sozialabgaben gesamt</span>
                <span className="text-xl font-black text-indigo-600 block mt-1">~ 625 €</span>
                <span className="text-xs text-slate-500 mt-1 block">RV, GKV, PV &amp; ALV</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Nettolohn auf dem Konto</span>
                <span className="text-xl font-black text-emerald-800 block mt-1">~ 2.110 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Reine Nettoauszahlung</span>
              </div>
            </div>

            <p>
              <strong>Die Sozialabgaben bei 3.000 Euro im Detail:</strong> 
              Vom monatlichen Brutto gehen 9,3 % an die gesetzliche Rentenversicherung (279 Euro), ca. 8,55 % an die Krankenversicherung 
              (rund 256,50 Euro inklusive Zusatzbeitrag), 1,3 % an die Arbeitslosenversicherung (39 Euro) sowie 2,0 % bzw. 2,6 % (kinderlos ab 23 J.) 
              an die Pflegeversicherung (ca. 60 bis 78 Euro).
            </p>

            <p>
              <strong>Steuerklassen-Vergleich bei 3.000 €:</strong> 
              Während Singles in Steuerklasse 1 ca. 2.110 Euro erhalten, bleibt Verheirateten in Steuerklasse 3 mit rund 2.370 Euro 
              deutlich mehr Netto. Alleinerziehende in Steuerklasse 2 erhalten dank des Entlastungsbetrags etwa 2.180 Euro Netto.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-500">Möchtest du eine Gehaltserhöhung auf 4.000 Euro durchrechnen?</span>
            <Link
              href="/brutto-netto-4000-euro"
              className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:text-emerald-900"
            >
              <span>Zum 4.000 € Brutto-Netto-Rechner</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Affiliate Promotion */}
        <AffiliateBox
          variant="banner"
          category="depot"
          customHeadline="Mehr aus deinem Netto machen: ETF-Sparplan ab 1 €"
          customSubtitle="Investiere deinen monatlichen Gehaltsüberschuss rentabel in weltweite Indexfonds ohne Ordergebühren."
          ctaText="Top-Wertpapierdepots im Test"
        />

        {/* FAQ Accordion */}
        <FAQAccordion
          items={BRUTTO_3000_FAQS}
          title="Häufig gestellte Fragen zu 3.000 € Brutto"
          subtitle="Antworten zu Steuern, Sozialabgaben und Nettoquote bei 3.000 Euro Gehalt"
        />
      </main>
    </div>
  );
}
