import { Metadata } from "next";
import { KuendigungForm } from "@/components/calculators/KuendigungForm";
import { CalculatorCluster } from "@/components/CalculatorCluster";

export const metadata: Metadata = {
  title: "Kündigungsschreiben Generator 2026 – Arbeitsvertrag rechtssicher kündigen (PDF)",
  description:
    "Kostenloser Kündigungsschreiben-Generator für Arbeitnehmer. Berechne Kündigungsfristen nach § 622 BGB, erstelle ein rechtssicheres Kündigungsschreiben und lade es als druckfertiges PDF herunter.",
  keywords: [
    "Kündigungsschreiben Vorlage",
    "Arbeitsvertrag kündigen",
    "Kündigungsfrist § 622 BGB Rechner",
    "Kündigung PDF erstellen",
    "Kündigungsschreiben Arbeitnehmer",
    "Probezeit Kündigung",
  ],
  alternates: {
    canonical: "/kuendigungsschreiben-generator",
  },
  openGraph: {
    title: "Kündigungsschreiben Generator 2026 – Kostenlos & Rechtssicher",
    description:
      "Erstelle in wenigen Schritten ein rechtssicheres Kündigungsschreiben mit Fristenberechnung nach § 622 BGB und direktem PDF-Download.",
    type: "website",
    locale: "de_DE",
  },
};

export default function KuendigungPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Kündigungsschreiben Generator für Arbeitsverträge",
    operatingSystem: "All",
    applicationCategory: "BusinessApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    featureList: [
      "Gesetzliche Kündigungsfristen nach § 622 BGB",
      "DIN 5008 konforme Live-Briefvorschau",
      "Kostenloser PDF-Export ohne Wasserzeichen",
      "100% DSGVO-konform und clientseitig",
      "Optionen für Arbeitszeugnis und Resturlaub",
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-20 overflow-x-hidden">
      {/* Inject JSON-LD */}
      <script
        id="kuendigung-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-100 py-6 sm:py-8">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-900">
            Kündigungsschreiben-Generator
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
            Erstelle ein rechtssicheres Kündigungsschreiben nach § 622 BGB als druckfertiges PDF.
          </p>
          <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-full px-3 py-0.5">
            <span>✓ § 622 BGB konform • DSGVO-geschützt • Kostenloser PDF-Export</span>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-12">
        {/* The Generator Engine */}
        <KuendigungForm />

        {/* Collapsible Educational Guide & Legal Notice */}
        <section className="pt-2">
          <details className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs transition-all">
            <summary className="flex items-center justify-between cursor-pointer font-bold text-slate-900 text-sm sm:text-base select-none">
              <span>Ratgeber: Gesetzliche Kündigungsfristen (§ 622 BGB) &amp; Formvorschriften</span>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 group-open:hidden">
                Details anzeigen +
              </span>
            </summary>

            <div className="mt-6 pt-6 border-t border-slate-100 prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
              <p>
                Die Kündigung eines Arbeitsverhältnisses muss nach <strong>§ 623 BGB zwingend schriftlich</strong> auf Papier mit
                eigenhändiger Originalunterschrift erfolgen. Eine Kündigung per E-Mail, WhatsApp, Fax oder SMS ist gesetzlich
                unwirksam!
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-4">
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm mb-2">
                    Kündigungsfristen für Arbeitnehmer
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                    <li>
                      <strong>Probezeit:</strong> Innerhalb einer vereinbarten Probezeit (max. 6 Monate) beträgt die Frist
                      gemäß § 622 Abs. 3 BGB genau <strong>2 Wochen zu jedem beliebigen Tag</strong>.
                    </li>
                    <li>
                      <strong>Grundkündigungsfrist:</strong> Nach der Probezeit beträgt die Frist gemäß § 622 Abs. 1 BGB
                      genau <strong>4 Wochen zum 15. oder zum Ende eines Kalendermonats</strong>.
                    </li>
                    <li>
                      <strong>Vertragliche Klauseln:</strong> Prüfe deinen Arbeitsvertrag: Manche Verträge binden Arbeitnehmer
                      an längere Fristen (z.B. &quot;3 Monate zum Quartalsende&quot;).
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm mb-2">
                    Wichtige Tipps zur Übergabe
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                    <li>
                      <strong>Nachweis des Zugangs:</strong> Übergebe die Kündigung idealerweise persönlich gegen schriftliche
                      Empfangsbestätigung oder sende sie per <em>Einwurf-Einschreiben</em>.
                    </li>
                    <li>
                      <strong>Arbeitsagentur informieren:</strong> Melde dich spätestens 3 Monate vor Beendigung des
                      Arbeitsverhältnisses arbeitssuchend (bei kürzerer Frist innerhalb von 3 Tagen), um Sperrzeiten beim
                      Arbeitslosengeld zu vermeiden (§ 38 SGB III).
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </details>
        </section>

        {/* Cross-linking Cluster */}
        <CalculatorCluster current="/kuendigungsschreiben-generator" />
      </main>
    </div>
  );
}
