import { Metadata } from "next";
import { StundenlohnForm } from "@/components/calculators/StundenlohnForm";
import { FAQAccordion, FAQItem } from "@/components/shared/FAQAccordion";
import { AffiliateBox } from "@/components/shared/AffiliateBox";

export const metadata: Metadata = {
  title: "Stundenlohn- & Überstundenrechner 2026 – Gehalt, Mindestlohn & § 3b EStG",
  description:
    "Kostenloser Stundenlohn-Rechner 2026 für Deutschland. Rechne dein Monatsgehalt in einen exakten Stundenlohn um, prüfe den Mindestlohn (12,82 €), berechne Überstundenauszahlungen und steuerfreie Zuschläge.",
  keywords: [
    "Stundenlohn Rechner 2026",
    "Monatsgehalt in Stundenlohn umrechnen",
    "Überstunden Rechner Brutto Netto",
    "Steuerfreie Zuschläge § 3b EStG",
    "Mindestlohn 2026 Deutschland",
  ],
  alternates: {
    canonical: "/stundenlohn-rechner",
  },
  openGraph: {
    title: "Stundenlohn- & Überstundenrechner 2026 – Exakt berechnen",
    description:
      "Ermittle deinen echten Stundenlohn inklusive Boni, berechne steuerfreie Nacht- und Sonntagszuschläge nach § 3b EStG und kalkuliere Überstundenauszahlungen.",
    type: "website",
    locale: "de_DE",
  },
};

const FAQ_LIST: FAQItem[] = [
  {
    question: "Wie wird das Monatsgehalt korrekt in den Stundenlohn umgerechnet?",
    answer:
      "Nach der BAG- und BUrlG-Formel lautet die offizielle Berechnungsformel: Stundensatz = (Monatsbruttogehalt × 3) ÷ (Wöchentliche Arbeitsstunden × 13). Da ein Quartal aus 13 Wochen und 3 Monaten besteht, ergibt sich ein Monatsfaktor von ca. 4,333 Wochen.",
  },
  {
    question: "Welche Zuschläge sind nach § 3b EStG steuerfrei?",
    answer:
      "Steuerfrei sind: Nachtarbeit (20:00 bis 06:00 Uhr) mit bis zu 25 % (bzw. 40 % für Kernnacht); Sonntagsarbeit mit bis zu 50 %; gesetzliche Feiertage mit bis zu 125 %; und an besonderen Feiertagen (1. Mai, 24.12. ab 14 Uhr, 25. und 26.12.) bis zu 150 %.",
  },
  {
    question: "Wie wird der Mindestlohn von 12,82 € im Stundenlohnrechner geprüft?",
    answer:
      "Der Rechner vergleicht deinen ermittelten Grundstundenlohn automatisch mit der gesetzlichen Lohnuntergrenze von 12,82 Euro brutto für das Jahr 2026. Liegt dein Stundensatz darunter, weist das Tool die Unterschreitung sofort transparent aus.",
  },
  {
    question: "Was ist der Unterschied zwischen Grundstundenlohn und effektivem Stundenlohn?",
    answer:
      "Der Grundstundenlohn berechnet sich rein aus dem Monatsgehalt und der Wochenarbeitszeit. Der effektive Stundenlohn berücksichtigt zusätzlich alle jährlichen Sondervergütungen wie Urlaubs- und Weihnachtsgeld geteilt durch die Jahresarbeitsstunden (Wochenstunden × 52).",
  },
];

export default function StundenlohnPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Stundenlohn- & Überstundenrechner 2026 Deutschland",
    operatingSystem: "All",
    applicationCategory: "FinanceApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    featureList: [
      "Offizielle BAG-Formel für Monatslohn zu Stundenlohn",
      "Stundenlohn zu Monats- und Jahresgehalt",
      "Mindestlohn-Prüfung 2026 (12,82 € Referenzwert)",
      "Überstundenrechner mit Zuschlagssätzen und Freizeitausgleich",
      "Steuerfreie Nacht-, Sonntags- und Feiertagszuschläge nach § 3b EStG",
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-24 lg:pb-16 overflow-x-hidden">
      {/* Inject JSON-LD Schema */}
      <script
        id="stundenlohn-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-100 py-6 sm:py-8">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-900">
            Stundenlohn- &amp; Überstundenrechner 2026
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
            Rechne dein Monatsgehalt in deinen Stundenlohn um, prüfe den Mindestlohn und berechne Zuschläge.
          </p>
          <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-full px-3 py-0.5">
            <span>✓ § 11 BUrlG &amp; § 3b EStG • Mindestlohn 12,82 € • DSGVO-geschützt</span>
          </div>
        </div>
      </section>

      {/* Main Form & Results */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-12">
        <StundenlohnForm />

        {/* Recommendations */}
        <section className="space-y-4 pt-4 border-t border-slate-200/60">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Finanz-Optimierung
            </h3>
            <span className="text-xs text-slate-400">Unabhängige Vergleiche</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <AffiliateBox category="girokonto" />
            <AffiliateBox category="pkv" />
            <AffiliateBox category="depot" />
          </div>
        </section>

        {/* Collapsible Guide (Default Closed) */}
        <section className="pt-2">
          <details className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs transition-all">
            <summary className="flex items-center justify-between cursor-pointer font-bold text-slate-900 text-sm sm:text-base select-none">
              <span>Ratgeber: Gesetzliche Berechnungsformel (§ 11 BUrlG) &amp; Steuerfreie Zuschläge</span>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 group-open:hidden">
                Details anzeigen +
              </span>
            </summary>

            <div className="mt-6 pt-6 border-t border-slate-100 prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
              <p>
                Die arbeitsrechtlich korrekte Umrechnung erfolgt über die 13-Wochen-Quartalsformel: <strong>(Monatsbrutto × 3) ÷ (Wochenstunden × 13)</strong>.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-4">
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm mb-2">
                    Steuerfreie SFN-Zuschläge (§ 3b EStG)
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                    <li><strong>Nachtarbeit (20–06 Uhr):</strong> 25 % (Kernnacht 00–04 Uhr: 40 %)</li>
                    <li><strong>Sonntagsarbeit:</strong> 50 %</li>
                    <li><strong>Feiertage:</strong> 125 % (1. Mai / Weihnachten: 150 %)</li>
                  </ul>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm mb-2">
                    Gesetzliche Freigrenzen
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                    <li><strong>Steuerfreiheit:</strong> Grundlohn bis max. 50 €/h</li>
                    <li><strong>Beitragsfreiheit SV:</strong> Grundlohn bis max. 25 €/h</li>
                    <li><strong>Mindestlohn 2026:</strong> Gesetzlich mind. 12,82 €/h</li>
                  </ul>
                </div>
              </div>
            </div>
          </details>
        </section>

        {/* FAQ Accordion */}
        <FAQAccordion
          items={FAQ_LIST}
          title="Häufige Fragen zum Stundenlohn-Rechner"
          subtitle="Antworten zu Arbeitszeitrecht, Mindestlohn und steuerfreien Zuschlägen"
        />
      </main>
    </div>
  );
}
