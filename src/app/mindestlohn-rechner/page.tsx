import { Metadata } from "next";
import Link from "next/link";
import { Coins, Clock, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { BruttoNettoForm } from "@/components/calculators/BruttoNettoForm";
import { AffiliateBox } from "@/components/shared/AffiliateBox";
import { FAQAccordion, FAQItem } from "@/components/shared/FAQAccordion";

export const metadata: Metadata = {
  title: "Mindestlohn-Rechner 2026 – Netto vom Mindestlohn berechnen",
  description:
    "Wie viel Netto bleibt 2026 vom gesetzlichen Mindestlohn (12,82 €/h)? Berechne dein Nettogehalt bei 40h, 35h oder 20h Vollzeit & Teilzeit nach Steuern und Abgaben.",
  keywords: [
    "Mindestlohn Rechner 2026",
    "Mindestlohn Netto berechnen",
    "Mindestlohn Vollzeit Gehalt",
    "12,82 Euro Mindestlohn",
    "Mindestlohn Abzüge",
    "Gehalt 40 Stunden Mindestlohn",
  ],
  alternates: {
    canonical: "/mindestlohn-rechner",
  },
  openGraph: {
    title: "Mindestlohn-Rechner 2026 – Netto vom Mindestlohn (12,82 €) berechnen",
    description:
      "Berechne dein exaktes Nettogehalt bei gesetzlichem Mindestlohn 2026. Vollzeit, Teilzeit, Abzüge und Midijob-Regelungen im Überblick.",
    url: "https://bruttos.de/mindestlohn-rechner",
    type: "website",
    locale: "de_DE",
  },
};

const MINDESTLOHN_FAQS: FAQItem[] = [
  {
    question: "Wie hoch ist der gesetzliche Mindestlohn 2026 in Deutschland?",
    answer:
      "Der gesetzliche Mindestlohn in Deutschland liegt 2026 bei 12,82 Euro brutto je Zeitstunde. Dieser Betrag ist eine zwingende gesetzliche Lohnuntergrenze nach dem Mindestlohngesetz (MiLoG) und darf von keinem Arbeitgeber unterschritten werden.",
  },
  {
    question: "Wie viel Netto bleibt von 2.222 Euro Mindestlohn (40h Vollzeit)?",
    answer:
      "Bei einer regulären 40-Stunden-Woche verdient ein Vollzeitbeschäftigter zum Mindestlohn von 12,82 € monatlich rund 2.222 € brutto (173,33 Arbeitsstunden). In Steuerklasse 1 (Single, keine Kinder, gesetzlich versichert) verbleiben nach Abzug von Lohnsteuer und Sozialabgaben ca. 1.630 € netto im Monat (Nettoquote ca. 73 %).",
  },
  {
    question: "Wie wird das monatliche Bruttogehalt aus dem Mindestlohn berechnet?",
    answer:
      "Nach der offiziellen Formel des Bundesarbeitsgerichts wird die wöchentliche Arbeitszeit mit 13 Wochen multipliziert und durch 3 Monate geteilt. Bei 40 Wochenstunden: 40 × 13 ÷ 3 = 173,33 Stunden pro Monat. Multipliziert mit 12,82 € ergibt das ein rechnerisches Monatsbrutto von 2.222,13 €.",
  },
  {
    question: "Gilt der Mindestlohn auch für Minijobs und Überstunden?",
    answer:
      "Ja. Der Mindestlohn gilt uneingeschränkt auch für Minijobber und geleistete Überstunden. Bei einem Minijob mit der Verdienstgrenze von 538 € monatlich darfst du bei 12,82 € Stundenlohn maximal rund 41,96 Stunden pro Monat arbeiten, ohne versicherungspflichtig zu werden.",
  },
  {
    question: "Was ist der Übergangsbereich (Midijob) und welche Vorteile bringt er?",
    answer:
      "Der Übergangsbereich erstreckt sich von 538,01 € bis 2.000 € Monatsbrutto. Arbeitnehmer in dieser Spanne zahlen reduzierte Sozialversicherungsbeiträge, erhalten jedoch die vollen Leistungsansprüche bei Renten-, Kranken- und Arbeitslosenversicherung. Erst ab 2.000 € greift der volle Arbeitnehmeranteil von ca. 20,7 %.",
  },
];

const PRESETS = [
  { label: "40h Vollzeit (2.222 €)", amount: 2222 },
  { label: "35h Woche (1.944 €)", amount: 1944 },
  { label: "30h Teilzeit (1.666 €)", amount: 1666 },
  { label: "20h Teilzeit (1.111 €)", amount: 1111 },
  { label: "Minijob (538 €)", amount: 538 },
];

export default function MindestlohnRechnerPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Mindestlohn-Rechner 2026 Deutschland",
    operatingSystem: "All",
    applicationCategory: "FinanceApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    featureList: [
      "Gesetzlicher Mindestlohn 12,82 € / Stunde hinterlegt",
      "Berechnung von Vollzeit- und Teilzeitgehältern",
      "Brutto-Netto-Abrechnung für alle Steuerklassen",
      "Midijob- und Übergangsbereich-Berücksichtigung",
      "Aktuelle BMF-Werte und Sozialversicherung 2026",
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16 overflow-x-hidden">
      {/* Inject JSON-LD Schema */}
      <script
        id="mindestlohn-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-100 py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-800 shadow-2xs mb-3">
            <Coins className="h-3.5 w-3.5 text-amber-600" />
            <span>Gesetzlicher Mindestlohn: 12,82 € / Stunde (2026)</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
            Mindestlohn-Rechner 2026: <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
              Wie viel Netto bleibt von 12,82 €?
            </span>
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Berechne dein monatliches und jährliches Nettogehalt auf Basis des gesetzlichen Mindestlohns.
            Wähle deine Wochenarbeitszeit oder passe das Bruttogehalt individuell an.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium text-emerald-800">
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ 40h Vollzeit = ca. 2.222 € Brutto
            </span>
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ BMF-konform 2026
            </span>
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ 100% DSGVO-geschützt
            </span>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-20 lg:pb-16 space-y-12">
        {/* Pre-configured Calculator */}
        <BruttoNettoForm
          initialBrutto={2222}
          initialSteuerklasse={1}
          customPresets={PRESETS}
        />

        {/* Informative Educational Guide */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2.5 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Clock className="h-4 w-4" />
            <span>Hintergrundwissen</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Mindestlohn in Deutschland: Monatslohn, Abzüge und Arbeitszeiten
          </h2>

          <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
            <p>
              In Deutschland beträgt der gesetzliche Mindestlohn im Jahr 2026 verbindlich <strong>12,82 Euro brutto je Stunde</strong>.
              Für Beschäftigte in Vollzeit (40 Wochenstunden) errechnet sich daraus ein monatliches Bruttogehalt von rund <strong>2.222 Euro</strong>.
              Grundlage für die Umrechnung ist die arbeitsrechtlich anerkannte Quartalsformel (Wochenstunden × 13 ÷ 3).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 not-prose my-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Stundensatz</span>
                <span className="text-xl font-black text-slate-900 block mt-1">12,82 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Gesetzliche Lohnuntergrenze 2026</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Vollzeit 40h / Monat</span>
                <span className="text-xl font-black text-emerald-800 block mt-1">~ 2.222 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Brutto bei 173,33 Monatsstunden</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Netto-Auszahlung (Stkl. 1)</span>
                <span className="text-xl font-black text-slate-900 block mt-1">~ 1.630 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Über 73% verbleibende Nettoquote</span>
              </div>
            </div>

            <p>
              <strong>Welche Abzüge fallen beim Mindestlohn an?</strong> Wer Vollzeit zum Mindestlohn arbeitet, überschreitet
              den jährlichen Grundfreibetrag (12.348 Euro in 2026). Daher wird eine moderate Lohnsteuer fällig. Den größten Abzugsposten
              stellen die gesetzlichen Sozialversicherungsbeiträge dar: Rentenversicherung (9,3 %), Krankenversicherung (~8,55 %),
              Pflegeversicherung (2,0 % bzw. 2,6 % für Kinderlose) und Arbeitslosenversicherung (1,3 %).
            </p>

            <p>
              <strong>Besonderheit bei Teilzeit &amp; Midijob:</strong> Bei Arbeitszeiten unter 35 Stunden monatlich greift häufig
              der sogenannte Übergangsbereich (538,01 € bis 2.000 €). In dieser Gleitzone zahlen Beschäftigte einen verringerten
              prozentualen Sozialversicherungsbeitrag, sind jedoch vollständig sozialversichert.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-500">Möchtest du Überstunden und Zuschläge berechnen?</span>
            <Link
              href="/stundenlohn-rechner"
              className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:text-emerald-900"
            >
              <span>Zum Stundenlohn- &amp; Überstundenrechner</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Affiliate Promotion */}
        <AffiliateBox
          variant="banner"
          category="girokonto"
          customHeadline="Mindestlohn voll ausschöpfen: Bis zu 150 € Kontowechsel-Prämie sichern"
          customSubtitle="Vermeide unnötige Kontoführungsgebühren. Finde ein dauerhaft gebührenfreies Gehaltskonto mit Top-Konditionen und Willkommensbonus."
          ctaText="Kostenlose Girokonten vergleichen"
        />

        {/* FAQ Accordion */}
        <FAQAccordion
          items={MINDESTLOHN_FAQS}
          title="Häufig gestellte Fragen zum Mindestlohn 2026"
          subtitle="Rechtliche Grundlagen, Abzüge und Arbeitszeitberechnung bei 12,82 € Mindestlohn"
        />
      </main>
    </div>
  );
}
