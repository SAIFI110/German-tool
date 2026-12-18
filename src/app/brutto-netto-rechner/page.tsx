import { Metadata } from "next";
import Link from "next/link";
import { BruttoNettoForm } from "@/components/calculators/BruttoNettoForm";
import { AffiliateBox } from "@/components/shared/AffiliateBox";
import { FAQAccordion, FAQItem } from "@/components/shared/FAQAccordion";
import { CalculatorCluster } from "@/components/CalculatorCluster";
import { SourcesList } from "@/components/shared/SourcesList";
import { SALARY_SOURCES } from "@/lib/content/sources";
import { FAQJsonLd } from "@/components/FAQJsonLd";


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
      "Für das Veranlagungsjahr 2026 wurde der steuerliche Grundfreibetrag an die Inflation angepasst (12.348 € für Alleinstehende). Gleichzeitig stiegen die Beitragsbemessungsgrenzen der gesetzlichen Kranken- und Pflegeversicherung auf 5.812,50 € monatlich (69.750 € jährlich) und der Renten- und Arbeitslosenversicherung auf 8.450 € monatlich (101.400 € jährlich). Der durchschnittliche Zusatzbeitrag der Krankenkassen liegt 2026 bei 2,9 %.",
  },
  {
    question: "Welche Steuerklasse ist 2026 für mich die richtige?",
    answer:
      "Alleinstehende und Geschiedene ohne Kinder sind in Steuerklasse 1. Alleinerziehende profitieren in Steuerklasse 2 vom Entlastungsbetrag (4.260 €). Verheiratete Paare können zwischen der Kombination 4/4 (gleiches Einkommen) oder 3/5 (ein Partner verdient über 60 % des Haushaltseinkommens) sowie dem Faktorverfahren wählen. Ein Nebenjob oder Zweitjob wird stets in Steuerklasse 6 abgerechnet.",
  },
  {
    question: "Muss ich 2026 noch Solidaritätszuschlag bezahlen?",
    answer:
      "Rund 90 % der Arbeitnehmer in Deutschland zahlen dank hoher Freigrenzen keinen Solidaritätszuschlag mehr. Für Alleinstehende fällt der Soli 2026 erst ab einer tariflichen Einkommensteuer von mehr als 20.350 € an (bei Zusammenveranlagung 40.700 €). Bei darüberliegenden Einkommen greift zunächst eine Milderungszone, bevor der volle Satz von 5,5 % greift.",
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
  return (
    <div className="min-h-screen bg-slate-50/60 pb-16 overflow-x-hidden">
      {/* Inject Unified Schema: WebApplication + FAQPage */}
      <FAQJsonLd
        name="Brutto-Netto-Rechner 2026 Deutschland"
        url="https://bruttos.de/brutto-netto-rechner"
        description="Kostenloser Brutto-Netto-Rechner 2026 für Deutschland. Berechne dein exaktes Nettogehalt in Echtzeit."
        faqs={FAQ_LIST}
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-100 py-6 sm:py-8">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-900">
            Brutto-Netto-Rechner 2026
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
            Berechne dein exaktes Nettogehalt in Echtzeit.
          </p>
          <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-full px-3 py-0.5">
            <span>✓ Werte 2026 mit Quellen • Rechnet im Browser</span>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-20 lg:pb-16 space-y-12">
        {/* The Calculator Engine */}
        <BruttoNettoForm />

        {/* Streamlined Recommendations */}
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

        {/* Collapsible Educational Content / SEO Guide */}
        <section className="pt-2">
          <details className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs transition-all">
            <summary className="flex items-center justify-between cursor-pointer font-bold text-slate-900 text-sm sm:text-base select-none">
              <span>Ratgeber: So funktioniert die Gehaltsabrechnung 2026 in Deutschland</span>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 group-open:hidden">
                Details anzeigen +
              </span>
            </summary>

            <div className="mt-6 pt-6 border-t border-slate-100 prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
              <p>
                Der Unterschied zwischen Brutto- und Nettolohn ist in Deutschland oft beträchtlich. Arbeitnehmer
                zahlen je nach Einkommenshöhe, Steuerklasse und Bundesland bis zu 45 % ihres Bruttoeinkommens
                an das Finanzamt sowie an die Träger der gesetzlichen Sozialversicherung.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-4">
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-2 mb-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-600 text-white text-[10px] font-bold">1</span>
                    Steuerliche Abzüge (Finanzamt)
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4">
                    <li><strong>Lohnsteuer:</strong> 14 % bis 45 % abzüglich Grundfreibetrag (12.348 € in 2026).</li>
                    <li><strong>Solidaritätszuschlag:</strong> 5,5 % Zuschlag, entfällt für ca. 90 % der Steuerzahler.</li>
                    <li><strong>Kirchensteuer:</strong> 8 % (BY, BW) bzw. 9 % in anderen Bundesländern.</li>
                  </ul>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-2 mb-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-blue-600 text-white text-[10px] font-bold">2</span>
                    Gesetzliche Sozialabgaben
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-1 list-disc pl-4">
                    <li><strong>Rentenversicherung:</strong> 18,6 % (AN-Anteil: 9,3 %) bis 8.450 €/Monat.</li>
                    <li><strong>Arbeitslosenversicherung:</strong> 2,6 % (AN-Anteil: 1,3 %).</li>
                    <li><strong>Krankenversicherung:</strong> 14,6 % + Zusatzbeitrag (Ø 2,9 % in 2026), bis 5.812,50 €/Monat.</li>
                    <li><strong>Pflegeversicherung:</strong> 3,6 % (AN-Anteil 1,8 %, in Sachsen 2,3 %), + 0,6 % für Kinderlose ab 23 J.</li>
                  </ul>
                </div>
              </div>

              <h4 className="font-bold text-slate-900 text-sm">Nettogehalt legal optimieren &amp; Rechner-Vergleiche</h4>
              <ul className="space-y-1.5 pl-4 list-disc text-xs">
                <li><strong>Steuerklasse wechseln:</strong> Verheiratete können durch Steuerklassenwahl ihr Netto anpassen. Berechne dein Gehalt auch direkt im <Link href="/steuerklasse-1-rechner" className="text-emerald-700 underline font-semibold hover:text-emerald-900">Steuerklasse 1 Rechner</Link> oder <Link href="/steuerklasse-3-rechner" className="text-emerald-700 underline font-semibold hover:text-emerald-900">Steuerklasse 3 Rechner</Link>.</li>
                <li><strong>Gehaltsextras &amp; Sachbezüge:</strong> Dienstwagen mit der 1%-Regel oder 0,25%-Elektroförderung im <Link href="/firmenwagen-rechner" className="text-emerald-700 underline font-semibold hover:text-emerald-900">Firmenwagen-Rechner</Link> durchrechnen.</li>
                <li><strong>Stundenlohn &amp; Mindestlohn:</strong> Prüfe deinen Lohn im <Link href="/stundenlohn-rechner" className="text-emerald-700 underline font-semibold hover:text-emerald-900">Stundenlohn-Rechner</Link> und kalkuliere Überstunden oder den gesetzlichen Mindestlohn im <Link href="/mindestlohn-rechner" className="text-emerald-700 underline font-semibold hover:text-emerald-900">Mindestlohn-Rechner</Link>.</li>
                <li><strong>Beliebte Gehaltsstufen:</strong> Detaillierte Monatsabrechnungen für <Link href="/brutto-netto-3000-euro" className="text-emerald-700 underline font-semibold hover:text-emerald-900">3.000 € Brutto Netto</Link> und <Link href="/brutto-netto-4000-euro" className="text-emerald-700 underline font-semibold hover:text-emerald-900">4.000 € Brutto Netto</Link>.</li>
                <li><strong>Freibetrag auf der Lohnsteuerkarte:</strong> Hohe Werbungskosten direkt als Freibetrag beim Finanzamt eintragen.</li>
                <li><strong>Betriebliche Altersvorsorge:</strong> Entgeltumwandlung vor Steuern und Sozialabgaben nutzen.</li>
              </ul>
            </div>
          </details>
        </section>

        {/* FAQ Accordion */}
        <FAQAccordion items={FAQ_LIST} disableSchema={true} />

        {/* Cross-linking Cluster */}
        <SourcesList sources={SALARY_SOURCES} />

        <CalculatorCluster current="/brutto-netto-rechner" />
      </main>
    </div>
  );
}
