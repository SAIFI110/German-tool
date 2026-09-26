import { Metadata } from "next";
import Link from "next/link";
import { Euro, TrendingUp, ArrowRight } from "lucide-react";
import { BruttoNettoForm } from "@/components/calculators/BruttoNettoForm";
import { AffiliateBox } from "@/components/shared/AffiliateBox";
import { FAQAccordion, FAQItem } from "@/components/shared/FAQAccordion";

export const metadata: Metadata = {
  title: "4.000 € Brutto in Netto 2026 – Gehaltsabrechnung & Rechner",
  description:
    "Wie viel Netto bleibt von 4000 Euro Brutto im Jahr 2026? Berechne deinen Nettolohn für Steuerklasse 1, 2, 3, 4, 5, 6 mit Abzügen für Steuern und Sozialkassen.",
  keywords: [
    "4000 Euro Brutto in Netto",
    "4000 Brutto Steuerklasse 1",
    "4000 Gehalt Netto 2026",
    "4000 Euro Gehalt Abzüge",
    "Nettolohn 4000 Euro",
    "4000 Euro Brutto wieviel Netto",
  ],
  alternates: {
    canonical: "/brutto-netto-4000-euro",
  },
  openGraph: {
    title: "4.000 € Brutto in Netto 2026 – Lohnsteuer & Nettoquote berechnen",
    description:
      "Genaue Berechnung für 4.000 Euro Monatsgehalt: Steuerabzüge, Sozialversicherung, Nettoquote und Arbeitgeberkosten im Detail.",
    url: "https://bruttos.de/brutto-netto-4000-euro",
    type: "website",
    locale: "de_DE",
  },
};

const BRUTTO_4000_FAQS: FAQItem[] = [
  {
    question: "Wie viel Netto bleibt von 4.000 Euro Brutto in Steuerklasse 1?",
    answer:
      "Bei einem monatlichen Bruttogehalt von 4.000 Euro verbleiben einem kinderlosen Alleinstehenden in Steuerklasse 1 rund 2.650 bis 2.685 Euro netto monatlich (nach Abzug von ca. 485 € Lohnsteuer und ca. 830 € Sozialabgaben). Die Nettoquote liegt bei rund 67 Prozent.",
  },
  {
    question: "Zahle ich bei 4.000 Euro Brutto Solidaritätszuschlag oder Kirchensteuer?",
    answer:
      "Solidaritätszuschlag fällt bei 4.000 Euro Monatsbrutto (48.000 Euro im Jahr) für Singles nicht an, da die Freigrenze erst ab ca. 68.000 Euro Brutto greift. Kirchensteuer fällt nur an, wenn du Mitglied einer Kirche bist (in Bayern und Baden-Württemberg 8 % der Lohnsteuer, in anderen Bundesländern 9 %, d. h. ca. 38 bis 43 Euro monatlich).",
  },
  {
    question: "Wie hoch sind die Arbeitgeber-Gesamtkosten bei 4.000 Euro Gehalt?",
    answer:
      "Dein Arbeitgeber zahlt zu deinem Bruttogehalt von 4.000 Euro paritätisch die gesetzlichen Sozialversicherungsbeiträge (Renten-, Kranken-, Pflege- und Arbeitslosenversicherung) sowie Umlagen. Die monatlichen Gesamtkosten des Arbeitgebers belaufen sich auf ca. 4.820 bis 4.900 Euro.",
  },
  {
    question: "Wie viel Netto bleibt bei 4.000 Euro in Steuerklasse 3 oder 4?",
    answer:
      "In Steuerklasse 4 entspricht das Netto genau der Steuerklasse 1 (ca. 2.685 €). In Steuerklasse 3 (Alleinverdiener mit Partner in Steuerklasse 5) verbleiben dir dank des doppelten Grundfreibetrags rund 3.010 Euro netto – also über 320 Euro mehr monatlicher Auszahlungsbetrag.",
  },
  {
    question: "Lohnt sich eine Gehaltserhöhung von 3.500 auf 4.000 Euro trotz Steuerprogression?",
    answer:
      "Ja, definitiv. Deutschland hat ein Grenzsteuersystem, bei dem nur der Betrag oberhalb der vorherigen Grenze mit dem höheren Steuersatz versteuert wird. Von einer Gehaltserhöhung um 500 Euro Brutto (von 3.500 auf 4.000 €) bleiben dir in Steuerklasse 1 rund 260 bis 280 Euro netto mehr pro Monat.",
  },
];

const PRESETS = [
  { label: "3.500 €", amount: 3500 },
  { label: "3.800 €", amount: 3800 },
  { label: "4.000 € (Ziel)", amount: 4000 },
  { label: "4.500 €", amount: 4500 },
  { label: "5.000 €", amount: 5000 },
];

export default function BruttoNetto4000EuroPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "4000 Euro Brutto Netto Rechner 2026",
    operatingSystem: "All",
    applicationCategory: "FinanceApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    featureList: [
      "Vorkonfiguriertes Monatsbrutto von 4.000 €",
      "Genaue Lohnsteuer- und Sozialabgabenberechnung für 2026",
      "Vergleich aller 6 Steuerklassen in Echtzeit",
      "Nettoquoten- und Arbeitgeberkosten-Ausweisung",
      "100% datenschutzkonforme Client-Berechnung",
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16 overflow-x-hidden">
      {/* Inject JSON-LD Schema */}
      <script
        id="brutto-4000-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-100 py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800 shadow-2xs mb-3">
            <Euro className="h-3.5 w-3.5 text-emerald-600" />
            <span>Gehalts-Check 2026: 4.000 € Monatsbrutto (48.000 € / Jahr)</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
            4.000 € Brutto in Netto: <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
              Gehaltsabrechnung 2026 aufgeschlüsselt
            </span>
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Wie viel bleibt von 4.000 Euro Gehalt nach Steuern und Sozialkassen übrig?
            Berechne dein exaktes Netto für alle Steuerklassen und Bundesländer nach den offiziellen BMF-Tarifen 2026.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium text-emerald-800">
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ Ø ~2.685 € Netto (Klasse 1)
            </span>
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ 67% Nettoquote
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
          initialBrutto={4000}
          initialSteuerklasse={1}
          customPresets={PRESETS}
        />

        {/* Informative Educational Guide */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2.5 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <TrendingUp className="h-4 w-4" />
            <span>Gehaltsanalyse 4.000 €</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Gehaltsabrechnung für 4.000 Euro Brutto: Steuern, Abgaben und Progressionszone
          </h2>

          <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
            <p>
              Ein monatliches Gehalt von <strong>4.000 Euro brutto</strong> (48.000 Euro Jahresbrutto) liegt über dem
              statistischen Bundesmedian in Deutschland. In <strong>Steuerklasse 1 verbleiben dir monatlich rund 2.685 Euro netto</strong>.
              Die Abzüge belaufen sich auf insgesamt ca. 1.315 Euro, aufgeteilt in Lohnsteuer und gesetzliche Sozialabgaben.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 not-prose my-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Lohnsteuer (Klasse 1)</span>
                <span className="text-xl font-black text-rose-600 block mt-1">~ 485 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Progressiver Steuersatz</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Sozialabgaben gesamt</span>
                <span className="text-xl font-black text-indigo-600 block mt-1">~ 830 €</span>
                <span className="text-xs text-slate-500 mt-1 block">RV, GKV, PV &amp; ALV</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Nettogehalt</span>
                <span className="text-xl font-black text-emerald-800 block mt-1">~ 2.685 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Rund 67% Nettoquote</span>
              </div>
            </div>

            <p>
              <strong>Aufteilung der Sozialabgaben bei 4.000 Euro:</strong>
              Die Beiträge teilen sich wie folgt auf: 372 Euro für die Rentenversicherung (9,3 %), rund 342 Euro für die gesetzliche
              Krankenversicherung (inklusive durchschnittlichem Zusatzbeitrag von 2,5 %), ca. 80 bis 104 Euro für die Pflegeversicherung
              (abhängig von Kinderlosigkeit oder Elternschaft) und 52 Euro für die Arbeitslosenversicherung (1,3 %).
            </p>

            <p>
              <strong>Grenzsteuersatz und Beitragsbemessungsgrenzen:</strong>
              Bei 4.000 Euro Brutto liegst du noch unter den Beitragsbemessungsgrenzen (5.800 € bei KV/PV und 8.350 € bei RV/ALV).
              Jeder zusätzliche Gehaltseuro unterliegt daher dem regulären Grenzsteuersatz sowie den Sozialabgaben.
              Wer mehr Netto vom Brutto behalten möchte, sollte steuerfreie Arbeitgeberleistungen wie Dienstfahrräder,
              betriebliche Altersvorsorge oder steuerfreie Sachbezüge prüfen.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-500">Möchtest du Dienstwagen und 1%-Regel bei 4.000 € Gehalt berechnen?</span>
            <Link
              href="/firmenwagen-rechner"
              className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:text-emerald-900"
            >
              <span>Zum Firmenwagen-Rechner</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Affiliate Promotion */}
        <AffiliateBox
          variant="banner"
          category="depot"
          customHeadline="Vermögensaufbau bei 4.000 € Gehalt beschleunigen"
          customSubtitle="Nutze deinen monatlichen Gehaltsüberschuss für einen automatisierten ETF-Sparplan mit niedrigen Kosten und solider Rendite."
          ctaText="Top-Wertpapierdepots im Test"
        />

        {/* FAQ Accordion */}
        <FAQAccordion
          items={BRUTTO_4000_FAQS}
          title="Häufig gestellte Fragen zu 4.000 € Brutto"
          subtitle="Antworten zu Steuersätzen, Sozialversicherung und Nettoquote bei 4.000 Euro Gehalt"
        />
      </main>
    </div>
  );
}
