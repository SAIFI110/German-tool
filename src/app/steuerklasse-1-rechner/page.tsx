import { Metadata } from "next";
import Link from "next/link";
import { User, ShieldCheck, ArrowRight } from "lucide-react";
import { BruttoNettoForm } from "@/components/calculators/BruttoNettoForm";
import { AffiliateBox } from "@/components/shared/AffiliateBox";
import { FAQAccordion, FAQItem } from "@/components/shared/FAQAccordion";

export const metadata: Metadata = {
  title: "Steuerklasse 1 Rechner 2026 – Brutto Netto für Singles & Ledige",
  description:
    "Kostenloser Gehaltsrechner für Steuerklasse 1 im Jahr 2026. Berechne dein Nettogehalt als Single mit Grundfreibetrag (12.348 €), Lohnsteuer und Sozialabgaben.",
  keywords: [
    "Steuerklasse 1 Rechner",
    "Steuerklasse 1 Brutto Netto 2026",
    "Gehaltsrechner Ledig",
    "Lohnsteuerklasse 1 Abzüge",
    "Nettolohn Single",
    "Freibeträge Steuerklasse 1",
  ],
  alternates: {
    canonical: "/steuerklasse-1-rechner",
  },
  openGraph: {
    title: "Steuerklasse 1 Rechner 2026 – Nettogehalt für Singles berechnen",
    description:
      "Berechne dein exaktes Nettogehalt in Steuerklasse 1 nach den BMF-Formeln 2026. Lohnsteuer, Krankenversicherung und Abzugstabelle im Überblick.",
    url: "https://bruttos.de/steuerklasse-1-rechner",
    type: "website",
    locale: "de_DE",
  },
};

const STEUERKLASSE_1_FAQS: FAQItem[] = [
  {
    question: "Wer wird in Steuerklasse 1 eingestuft?",
    answer:
      "In Steuerklasse 1 sind alle Arbeitnehmer eingestuft, die ledig, dauernd getrennt lebend, geschieden oder verwitwet sind (ab dem zweiten Kalenderjahr nach dem Todesfall) und keine minderjährigen Kinder im eigenen Haushalt versorgen. Sie ist die reguläre Grundsteuerklasse in Deutschland.",
  },
  {
    question: "Welche Freibeträge gelten 2026 in Steuerklasse 1?",
    answer:
      "Im Steuerjahr 2026 wird in Steuerklasse 1 automatisch der steuerliche Grundfreibetrag von 12.348 Euro berücksichtigt. Zusätzlich fließen der Arbeitnehmerpauschbetrag für Werbungskosten (1.230 Euro) sowie die Sonderausgabenpauschale (36 Euro) und die Vorsorgepauschale automatisch in die laufende monatliche Lohnsteuerberechnung ein.",
  },
  {
    question: "Muss ich in Steuerklasse 1 Solidaritätszuschlag bezahlen?",
    answer:
      "Nur bei sehr hohem Einkommen. Der Solidaritätszuschlag fällt für Alleinstehende in Steuerklasse 1 im Jahr 2026 erst an, wenn die tarifliche Einkommensteuer rund 19.950 Euro überschreitet. Das entspricht einem Jahresbruttogehalt von etwa 68.000 bis 70.000 Euro.",
  },
  {
    question: "Kann ich aus Steuerklasse 1 in eine andere Steuerklasse wechseln?",
    answer:
      "Ein Wechsel ist bei Heirat möglich (automatisch in Steuerklasse 4/4 oder auf Antrag in 3/5 bzw. 4 mit Faktor). Wenn du als Alleinerziehender ein kindergeldberechtigtes Kind in deinem Haushalt betreust, kannst du beim Finanzamt den Wechsel in die günstigere Steuerklasse 2 (Entlastungsbetrag 4.260 €) beantragen.",
  },
  {
    question: "Wie viel Prozent Netto bleiben in Steuerklasse 1 durchschnittlich übrig?",
    answer:
      "In Steuerklasse 1 liegt die Nettoquote bei mittleren Gehältern zwischen 2.500 € und 4.500 € Brutto typischerweise zwischen 60 % und 68 %. Bei niedrigeren Gehältern (z. B. 2.000 €) kann die Nettoquote über 72 % liegen, da der Eingangssteuersatz gering ist.",
  },
];

const PRESETS = [
  { label: "2.500 €", amount: 2500 },
  { label: "3.200 €", amount: 3200 },
  { label: "3.800 €", amount: 3800 },
  { label: "4.500 €", amount: 4500 },
  { label: "5.500 €", amount: 5500 },
];

export default function Steuerklasse1RechnerPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Steuerklasse 1 Rechner 2026 Deutschland",
    operatingSystem: "All",
    applicationCategory: "FinanceApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    featureList: [
      "Vorauswahl Steuerklasse 1 (Ledige, Singles, Getrennte)",
      "Automatischer Grundfreibetrag von 12.348 € für 2026",
      "Berechnung von Lohnsteuer, Solidaritätszuschlag und Kirchensteuer",
      "Genaue Aufschlüsselung aller Sozialabgaben (KV, PV, RV, AV)",
      "100% anonyme Berechnung direkt im Browser",
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16 overflow-x-hidden">
      {/* Inject JSON-LD Schema */}
      <script
        id="steuerklasse-1-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-100 py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800 shadow-2xs mb-3">
            <User className="h-3.5 w-3.5 text-emerald-600" />
            <span>Tarif für Singles, Ledige &amp; Alleinstehende</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
            Steuerklasse 1 Rechner 2026: <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
              Nettogehalt für Singles berechnen
            </span>
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Ermittle dein monatliches und jährliches Nettogehalt in Steuerklasse 1. 
            Mit allen aktuellen Freibeträgen, BMF-Lohnsteuertabellen und Sozialversicherungsbeiträgen für 2026.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium text-emerald-800">
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ Grundfreibetrag 12.348 €
            </span>
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ Werbungskostenpauschale 1.230 €
            </span>
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ 100% DSGVO-konform
            </span>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-20 lg:pb-16 space-y-12">
        {/* Pre-configured Calculator */}
        <BruttoNettoForm
          initialBrutto={3800}
          initialSteuerklasse={1}
          customPresets={PRESETS}
        />

        {/* Informative Educational Guide */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2.5 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            <span>Ratgeber Steuerklasse 1</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Steuerklasse 1 im Detail: Freibeträge, Abzüge und Steuertarif 2026
          </h2>

          <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
            <p>
              Die <strong>Steuerklasse 1</strong> ist die Standard-Steuerklasse für alle Arbeitnehmer ohne Trauschein oder Kinder.
              Sie erfasst Ledige, Geschiedene sowie dauernd getrennt Lebende. Im Jahr 2026 wurde der steuerliche 
              <strong>Grundfreibetrag auf 12.348 Euro</strong> angehoben. Bis zu diesem Jahresbetrag fällt für dein Einkommen 
              kein einziger Euro Einkommensteuer an.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 not-prose my-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Grundfreibetrag 2026</span>
                <span className="text-xl font-black text-slate-900 block mt-1">12.348 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Steuerfreies Existenzminimum</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Arbeitnehmerpauschale</span>
                <span className="text-xl font-black text-emerald-800 block mt-1">1.230 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Werbungskosten ohne Nachweis</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Ø Nettoquote</span>
                <span className="text-xl font-black text-slate-900 block mt-1">60% – 70%</span>
                <span className="text-xs text-slate-500 mt-1 block">Vom monatlichen Bruttogehalt</span>
              </div>
            </div>

            <p>
              <strong>Wie wird die Lohnsteuer in Steuerklasse 1 berechnet?</strong> Das Finanzamt wendet einen progressiven Steuertarif an.
              Der Eingangssteuersatz startet bei 14 % und steigt kontinuierlich bis zum Spitzensteuersatz von 42 % (greift ab einem zu versteuernden
              Einkommen von ca. 68.430 Euro im Jahr 2026). Vom Brutto werden vorab die Sozialversicherungsbeiträge (Vorsorgeaufwendungen)
              steuerentlastend abgezogen.
            </p>

            <p>
              <strong>Netto legal optimieren:</strong> Auch in Steuerklasse 1 kannst du dein monatliches Nettogehalt steigern:
              Trage hohe regelmäßige Werbungskosten (z. B. für Fahrtwege oder Weiterbildungen) über einen 
              <em>Lohnsteuerfreibetrag</em> direkt beim Finanzamt ein oder nutze steuerfreie Arbeitgeber-Extras wie ein Jobticket oder 
              betriebliche Altersvorsorge (bAV).
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-slate-500">Möchtest du alle 6 Steuerklassen vergleichen?</span>
            <Link
              href="/brutto-netto-rechner"
              className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:text-emerald-900"
            >
              <span>Zum vollständigen Brutto-Netto-Rechner</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Affiliate Promotion */}
        <AffiliateBox
          variant="banner"
          category="girokonto"
          customHeadline="Gehaltseingang für Steuerklasse 1 optimieren"
          customSubtitle="Sichere dir bis zu 150 € Prämie bei Eröffnung eines kostenlosen Gehaltskontos ohne Mindestgeldeingang."
          ctaText="Girokonto-Vergleich starten"
        />

        {/* FAQ Accordion */}
        <FAQAccordion
          items={STEUERKLASSE_1_FAQS}
          title="Häufig gestellte Fragen zu Steuerklasse 1"
          subtitle="Antworten zu Freibeträgen, Abzügen und Lohnsteuertarifen für Alleinstehende"
        />
      </main>
    </div>
  );
}
