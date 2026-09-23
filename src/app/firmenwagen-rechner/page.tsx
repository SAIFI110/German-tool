import { Metadata } from "next";
import { FirmenwagenForm } from "@/components/calculators/FirmenwagenForm";
import { FAQAccordion, FAQItem } from "@/components/shared/FAQAccordion";
import { AffiliateBox } from "@/components/shared/AffiliateBox";

export const metadata: Metadata = {
  title: "Firmenwagen-Rechner 2026 (1%-Regelung) – Geldwerter Vorteil & Netto",
  description:
    "Kostenloser Firmenwagenrechner 2026 für Deutschland. Berechne den geldwerten Vorteil nach der 1%-Regel, 0,5%-Hybridregel oder 0,25%-Elektroautoförderung.",
  keywords: [
    "Firmenwagen Rechner 2026",
    "1 Prozent Regelung Rechner",
    "Geldwerter Vorteil Dienstwagen",
    "Elektroauto 0.25 Prozent Regelung",
    "Firmenwagen Netto Rechner",
  ],
  alternates: {
    canonical: "/firmenwagen-rechner",
  },
  openGraph: {
    title: "Firmenwagen-Rechner 2026 (1%-Regel) – Geldwerten Vorteil berechnen",
    description:
      "Was kostet dich dein Dienstwagen monatlich netto wirklich? Berechne geldwerten Vorteil und Netto-Gehaltsabzug in Echtzeit.",
    type: "website",
    locale: "de_DE",
  },
};

const FAQ_LIST: FAQItem[] = [
  {
    question: "Wie funktioniert die 1%-Regelung für Firmenwagen 2026?",
    answer:
      "Nach der 1%-Pauschale (§ 6 Abs. 1 Nr. 4 EStG) wird monatlich 1 Prozent des Bruttolistenpreises (UVP bei Erstzulassung inklusive Sonderausstattung, abgerundet auf volle 100 Euro) als geldwerter Vorteil auf dein Bruttogehalt aufgeschlagen. Dieser Betrag erhöht dein zu versteuerndes Einkommen. Vom errechneten Nettolohn wird der Betrag als Sachbezug wieder abgezogen.",
  },
  {
    question: "Welche Steuervergünstigungen gelten 2026 für Elektrofahrzeuge und Hybride?",
    answer:
      "Für reine batterieelektrische Fahrzeuge (BEV) gilt bis zu einem Bruttolistenpreis von 95.000 Euro der besonders günstige Steuersatz von nur 0,25 % monatlich (Wachstumschancengesetz). Über 95.000 Euro greift der Satz von 0,5 %. Extern aufladbare Plug-in-Hybride mit mindestens 80 km elektrischer Reichweite werden ebenfalls mit 0,5 % besteuert.",
  },
  {
    question: "Wie wird der Arbeitsweg (Wohnung zur ersten Tätigkeitsstätte) versteuert?",
    answer:
      "Für Fahrten zwischen Wohnung und erster Tätigkeitsstätte gibt es zwei Methoden: Die pauschale 0,03%-Methode (0,03 % des Bruttolistenpreises pro Entfernungskilometer monatlich) oder die Einzelbewertung mit 0,002 % pro tatsächlich gefahrenem Arbeitstag (max. 15 Tage/Monat). Wer häufig im Home-Office arbeitet, spart mit der 0,002%-Methode jeden Monat Steuern.",
  },
  {
    question: "Mindern eigene Zuzahlungen (Eigenanteil) den geldwerten Vorteil?",
    answer:
      "Ja! Wenn du als Arbeitnehmer eine monatliche Zuzahlung leistest (z.B. zur Leasingrate oder für Treibstoff), mindert diese Zuzahlung den steuerpflichtigen geldwerten Vorteil Euro für Euro bis auf maximal 0 Euro.",
  },
];

export default function FirmenwagenPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Firmenwagen-Rechner 2026 (1%-Regelung & Elektroauto)",
    operatingSystem: "All",
    applicationCategory: "FinanceApplication",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    featureList: [
      "1%-Regelung für Verbrenner-Fahrzeuge",
      "0,5%-Regelung für Plug-in-Hybride",
      "0,25%-Förderung für Elektroautos bis 95.000 € BLP",
      "0,03% Pauschale vs. 0,002% Home-Office Einzelbewertung",
      "Echtzeit-Berechnung des realen monatlichen Netto-Abzugs",
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-24 lg:pb-16 overflow-x-hidden">
      {/* Inject JSON-LD Schema */}
      <script
        id="firmenwagen-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-100 py-6 sm:py-8">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-900">
            Firmenwagen-Rechner 2026
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500">
            Berechne den geldwerten Vorteil (1%-Regel) und deinen tatsächlichen Netto-Abzug.
          </p>
          <div className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200/60 rounded-full px-3 py-0.5">
            <span>✓ BMF-konform 2026 • 0,25% E-Auto bis 95k • DSGVO-geschützt</span>
          </div>
        </div>
      </section>

      {/* Main Form & Results */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 space-y-12">
        <FirmenwagenForm />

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
              <span>Ratgeber: Firmenwagen versteuern nach deutschem Steuerrecht 2026</span>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 group-open:hidden">
                Details anzeigen +
              </span>
            </summary>

            <div className="mt-6 pt-6 border-t border-slate-100 prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
              <p>
                Die Besteuerung eines Dienstwagens erfolgt in Deutschland nach der pauschalen 1%-Methode (§ 6 Abs. 1 Nr. 4 EStG) oder durch ein lückenloses Fahrtenbuch. Maßgeblich ist der Bruttolistenpreis (UVP) bei Erstzulassung inklusive Sonderausstattung, abgerundet auf volle 100 Euro.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-4">
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm mb-2">
                    Steuersätze 2026
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                    <li><strong>Reine Elektroautos:</strong> 0,25 % bis 95.000 € BLP (0,5 % darüber)</li>
                    <li><strong>Plug-in-Hybride:</strong> 0,5 % (mind. 80 km Reichweite)</li>
                    <li><strong>Verbrenner:</strong> 1,0 % des BLP</li>
                  </ul>
                </div>

                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <h4 className="font-bold text-slate-900 text-xs sm:text-sm mb-2">
                    Arbeitsweg &amp; Home-Office
                  </h4>
                  <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
                    <li><strong>0,03% Monatspauschale:</strong> Für tägliches Pendeln ins Büro</li>
                    <li><strong>0,002% Einzelbewertung:</strong> Für Home-Office (nur tatsächliche Bürotage)</li>
                    <li><strong>Eigenanteile:</strong> Zuzahlungen mindern den geldwerten Vorteil 1:1</li>
                  </ul>
                </div>
              </div>
            </div>
          </details>
        </section>

        {/* FAQ Accordion */}
        <FAQAccordion
          items={FAQ_LIST}
          title="Häufige Fragen zum Firmenwagen-Rechner"
          subtitle="Wichtige steuerliche Antworten zur 1%-Regelung, Fahrtenbuch und Elektroauto-Besteuerung"
        />
      </main>
    </div>
  );
}
