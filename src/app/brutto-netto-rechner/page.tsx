import { Metadata } from "next";
import { BruttoNettoForm } from "@/components/calculators/BruttoNettoForm";
import { TrustBadgeBar } from "@/components/shared/TrustBadge";
import { AffiliateBox } from "@/components/shared/AffiliateBox";
import { FAQAccordion, FAQItem } from "@/components/shared/FAQAccordion";
import { Calculator } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Brutto-Netto-Rechner 2026 – Gehaltsrechner Deutschland (Aktuell)",
  description:
    "Kostenloser Brutto-Netto-Rechner 2026 für Arbeitnehmer. Berechne dein Nettogehalt in Echtzeit nach den neuesten Werten für Grundfreibetrag, Lohnsteuer und Sozialabgaben.",
  keywords: [
    "Brutto Netto Rechner 2026",
    "Gehaltsrechner Deutschland",
    "Nettolohn berechnen",
    "Lohnsteuerrechner 2026",
    "Steuerklassen Rechner",
    "Beitragsbemessungsgrenzen 2026",
  ],
  alternates: {
    canonical: "/brutto-netto-rechner",
  },
  openGraph: {
    title: "Brutto-Netto-Rechner 2026 – Gehalt & Lohnsteuer aktuell berechnen",
    description:
      "Wie viel Netto bleibt von deinem Bruttolohn im Jahr 2026 übrig? Präzise Berechnung inklusive Steuerklassen, Kranken- und Pflegeversicherung.",
    type: "website",
    locale: "de_DE",
  },
};

const FAQ_LIST: FAQItem[] = [
  {
    question: "Was ändert sich 2026 bei Steuern und Sozialabgaben in Deutschland?",
    answer:
      "Für das Veranlagungsjahr 2026 wurde der steuerliche Grundfreibetrag an die Inflation angepasst (12.348 € für Alleinstehende). Gleichzeitig stiegen die Beitragsbemessungsgrenzen der gesetzlichen Kranken- und Pflegeversicherung auf 5.800 € monatlich (69.600 € jährlich) und der Renten- und Arbeitslosenversicherung auf 8.350 € monatlich (100.200 € jährlich). Der durchschnittliche Zusatzbeitrag der Krankenkassen liegt 2026 bei etwa 2,5 %.",
  },
  {
    question: "Welche Steuerklasse ist 2026 für mich die richtige?",
    answer:
      "Alleinstehende und Geschiedene ohne Kinder sind in Steuerklasse 1. Alleinerziehende profitieren in Steuerklasse 2 vom Entlastungsbetrag (4.260 €). Verheiratete Paare können zwischen der Kombination 4/4 (gleiches Einkommen) oder 3/5 (ein Partner verdient über 60 % des Haushaltseinkommens) sowie dem Faktorverfahren wählen. Ein Nebenjob oder Zweitjob wird stets in Steuerklasse 6 abgerechnet.",
  },
  {
    question: "Muss ich 2026 noch Solidaritätszuschlag bezahlen?",
    answer:
      "Rund 90 % der Arbeitnehmer in Deutschland zahlen dank hoher Freigrenzen keinen Solidaritätszuschlag mehr. Für Alleinstehende fällt der Soli 2026 erst ab einer tariflichen Einkommensteuer von ca. 19.950 € an. Bei darüberliegenden Einkommen greift zunächst eine Milderungszone, bevor der volle Satz von 5,5 % greift.",
  },
  {
    question: "Wie wirken sich Kinder auf mein Nettogehalt aus?",
    answer:
      "Kinder führen in der laufenden monatlichen Gehaltsabrechnung zu Ersparnissen bei der Pflegeversicherung: Eltern zahlen keinen Kinderlosenzuschlag (+0,6 % ab 23 Jahren). Ab dem zweiten bis zum fünften Kind unter 25 Jahren gibt es zudem einen zusätzlichen Beitragsrabatt von jeweils 0,25 % pro Kind. Der steuerliche Kinderfreibetrag wirkt sich vor allem auf Kirchensteuer und Soli aus.",
  },
  {
    question: "Was bedeutet das Arbeitgeberbrutto und die Gesamtkosten?",
    answer:
      "Das Bruttogehalt auf deinem Arbeitsvertrag ist nicht der Gesamtbetrag, den der Arbeitgeber aufwenden muss. Zusätzlich zu deinem Bruttogehalt zahlt der Arbeitgeber paritätisch die Arbeitgeberanteile zur Renten-, Kranken-, Pflege- und Arbeitslosenversicherung (ca. 19–21 % zusätzlich). Unser Rechner weist diese Personalkosten transparent aus.",
  },
];

export default function BruttoNettoPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Brutto-Netto-Rechner 2026 Deutschland",
    operatingSystem: "All",
    applicationCategory: "FinanceApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    featureList: [
      "Echtzeit-Berechnung des Nettogehalts für 2026",
      "Unterstützung aller 6 Steuerklassen",
      "Aktuelle Beitragsbemessungsgrenzen 2026",
      "Pflegeversicherungsreform mit Kinderstaffelung",
      "Sachsen-Sonderregelung für Pflegeversicherung",
      "Arbeitgeber-Gesamtkostenrechnung",
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16 overflow-x-hidden">
      {/* Inject JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* Hero Header */}
      <section className="border-b border-slate-200 bg-white pt-6 sm:pt-8 pb-8 sm:pb-10">
        <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-8 text-center">
          {/* Breadcrumb */}
          <nav className="flex justify-center text-xs text-slate-500 mb-3" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
              <li>
                <Link href="/" className="hover:text-emerald-700">
                  Startseite
                </Link>
              </li>
              <li>/</li>
              <li className="font-semibold text-slate-800">Brutto-Netto-Rechner 2026</li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] sm:text-xs font-bold text-emerald-800 shadow-2xs mb-3">
            <Calculator className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>Offizieller Gehaltsrechner für das Steuerjahr 2026</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Brutto-Netto-Rechner 2026
          </h1>

          <p className="mx-auto mt-2.5 sm:mt-3 max-w-2xl text-xs sm:text-base text-slate-600 leading-relaxed">
            Berechne dein exaktes Nettogehalt in Sekundenschnelle. Mit allen aktuellen Änderungen bei
            Grundfreibetrag, Beitragsbemessungsgrenzen, Krankenkassen-Zusatzbeiträgen und Pflegeversicherung.
          </p>

          <TrustBadgeBar />
        </div>
      </section>

      {/* Main Container */}
      <main className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* The Calculator Engine */}
        <BruttoNettoForm />

        {/* Affiliate Recommendations */}
        <div className="mt-10 sm:mt-12 space-y-6">
          <div className="border-l-4 border-emerald-600 pl-3 sm:pl-4">
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Finanz-Optimierung: Mehr aus deinem Nettoeinkommen herausholen
            </h3>
            <p className="text-xs text-slate-500">
              Unabhängige Vergleiche für dein monatliches Gehalt und deine Absicherung
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <AffiliateBox category="girokonto" />
            <AffiliateBox category="pkv" />
            <AffiliateBox category="depot" />
          </div>

          <AffiliateBox
            variant="banner"
            category="girokonto"
            customHeadline="Gratis Gehaltskonto mit Prämie & Zinsen sichern"
            customSubtitle="Nutze dein neues Nettogehalt optimal: Wechsle zu einem dauerhaft gebührenfreien Girokonto mit bis zu 150 € Startbonus und kostenlosen Abhebungen."
            ctaText="Top Girokonten vergleichen"
          />
        </div>

        {/* Educational Content / SEO Guide */}
        <article className="mt-10 sm:mt-14 rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-4 sm:p-8 lg:p-10 shadow-xs prose prose-slate max-w-none">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4">
            Ratgeber: So funktioniert die Gehaltsabrechnung 2026 in Deutschland
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Der Unterschied zwischen Brutto- und Nettolohn ist in Deutschland oft beträchtlich. Arbeitnehmer
            zahlen je nach Einkommenshöhe, Steuerklasse und Bundesland bis zu 45 % ihres Bruttoeinkommens
            an das Finanzamt sowie an die Träger der gesetzlichen Sozialversicherung.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 my-5 sm:my-6 not-prose">
            <div className="rounded-2xl bg-slate-50 p-4 sm:p-5 border border-slate-200">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 mb-2">
                <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-md bg-emerald-600 text-white text-[10px] sm:text-xs font-bold">1</span>
                Steuerliche Abzüge (Finanzamt)
              </h4>
              <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 sm:pl-5">
                <li><strong>Lohnsteuer:</strong> Progressiver Steuersatz von 14 % bis max. 45 % abzüglich des Grundfreibetrags (12.348 € in 2026).</li>
                <li><strong>Solidaritätszuschlag:</strong> 5,5 % Zuschlag auf die Lohnsteuer, entfällt für ca. 90 % aller Steuerzahler.</li>
                <li><strong>Kirchensteuer:</strong> 8 % (Bayern, Baden-Württemberg) bzw. 9 % in allen anderen Bundesländern für Kirchenmitglieder.</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 sm:p-5 border border-slate-200">
              <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2 mb-2">
                <span className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-md bg-blue-600 text-white text-[10px] sm:text-xs font-bold">2</span>
                Gesetzliche Sozialabgaben
              </h4>
              <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4 sm:pl-5">
                <li><strong>Rentenversicherung (RV):</strong> 18,6 % (Arbeitnehmeranteil: 9,3 %) bis zur BBG von 8.350 €/Monat.</li>
                <li><strong>Arbeitslosenversicherung (AV):</strong> 2,6 % (Arbeitnehmeranteil: 1,3 %).</li>
                <li><strong>Krankenversicherung (KV):</strong> 14,6 % Basissatz + Zusatzbeitrag (ca. 2,5 % in 2026), paritätisch geteilt.</li>
                <li><strong>Pflegeversicherung (PV):</strong> 4,0 % Basissatz, für Kinderlose ab 23 Jahren zzgl. 0,6 % Kinderlosenzuschlag.</li>
              </ul>
            </div>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-5 sm:mt-6 mb-2">
            Wie du dein Nettogehalt legal maximieren kannst
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Es gibt verschiedene gesetzliche Möglichkeiten, um die monatliche Steuer- und Abgabenlast zu senken:
          </p>
          <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 sm:space-y-2 pl-4 sm:pl-5 list-disc">
            <li><strong>Steuerklasse wechseln:</strong> Verheiratete können durch die Wahl der richtigen Steuerklassenkombination (3/5, 4/4 oder 4 mit Faktor) ihr monatliches Netto optimieren.</li>
            <li><strong>Freibetrag auf der Lohnsteuerkarte:</strong> Hohe Werbungskosten (z.B. Fahrtweg zur Arbeit) können direkt beim Finanzamt als Freibetrag eingetragen werden.</li>
            <li><strong>Gehaltsextras &amp; Sachbezüge:</strong> Steuerfreie Sachbezüge (bis zu 50 € monatlich) oder Jobtickets erhöhen den Nettowert ohne Steuerlast.</li>
            <li><strong>Betriebliche Altersvorsorge (bAV):</strong> Beiträge zur Entgeltumwandlung fließen vor Steuer- und Sozialabgaben in die Vorsorge.</li>
          </ul>
        </article>

        {/* FAQ Accordion with Schema.org */}
        <FAQAccordion items={FAQ_LIST} />
      </main>
    </div>
  );
}
