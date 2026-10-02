import { Metadata } from "next";
import Link from "next/link";
import {
  Coins,
  Clock,
  Calculator,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  HelpCircle,
  Info,
  Sparkles,
  Scale,
  FileSpreadsheet,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import { BruttoNettoForm } from "@/components/calculators/BruttoNettoForm";
import { AffiliateBox } from "@/components/shared/AffiliateBox";
import { FAQAccordion, FAQItem } from "@/components/shared/FAQAccordion";

export const metadata: Metadata = {
  title: "Mindestlohn Rechner 2026 – Gesetzlichen Mindestlohn berechnen",
  description:
    "Aktuellen gesetzlichen Mindestlohn in Deutschland für 2026 berechnen. Monatsgehalt, Stundenlohn, Minijob-Grenze & Ausnahmen auf Bruttos.de prüfen.",
  keywords: [
    "Mindestlohn Rechner 2026",
    "Gesetzlichen Mindestlohn berechnen",
    "Mindestlohn Deutschland 2026",
    "Mindestlohn Monatsgehalt berechnen",
    "Mindestlohn Netto berechnen",
    "Mindestlohn Stundenlohn 12,82",
    "Minijob Grenze 2026",
    "Mindestlohn Ausnahmen MiLoG",
    "Mindestlohn 40 Stunden Vollzeit",
  ],
  alternates: {
    canonical: "https://bruttos.de/mindestlohn-rechner",
  },
  openGraph: {
    title: "Mindestlohn Rechner 2026 – Gesetzlichen Mindestlohn berechnen",
    description:
      "Aktuellen gesetzlichen Mindestlohn in Deutschland für 2026 berechnen. Monatsgehalt, Stundenlohn, Minijob-Grenze & Ausnahmen auf Bruttos.de prüfen.",
    url: "https://bruttos.de/mindestlohn-rechner",
    type: "website",
    locale: "de_DE",
    siteName: "Bruttos.de",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mindestlohn Rechner 2026 – Gesetzlichen Mindestlohn berechnen",
    description:
      "Aktuellen gesetzlichen Mindestlohn in Deutschland für 2026 berechnen. Monatsgehalt, Stundenlohn, Minijob-Grenze & Ausnahmen auf Bruttos.de prüfen.",
  },
};

const MINDESTLOHN_FAQS: FAQItem[] = [
  {
    question: "Gilt der Mindestlohn auch für Minijobs?",
    answer:
      "Ja, der gesetzliche Mindestlohn gilt uneingeschränkt auch für geringfügig Beschäftigte (Minijobber nach § 8 SGB IV). Seit der Reform ist die Minijob-Verdienstgrenze dynamisch an die Entwicklung des Mindestlohns gekoppelt (Formel: Mindestlohn × 130 ÷ 3, gerundet auf volle Euro). Bei einem Mindestlohn von 12,82 Euro pro Stunde beträgt die monatliche Verdienstgrenze 556 Euro (bzw. zuvor 538 Euro bei 12,41 Euro). Ein Minijobber darf bei 12,82 Euro somit maximal rund 43,3 Stunden pro Monat arbeiten, um versicherungsfrei zu bleiben.",
  },
  {
    question: "Dürfen Überstunden unter dem Mindestlohn vergütet werden?",
    answer:
      "Nein, keinesfalls. Das Mindestlohngesetz (MiLoG) schreibt zwingend vor, dass jede tatsächlich geleistete Arbeitsstunde – einschließlich aller Überstunden und Mehrarbeit – mit mindestens dem Mindestlohn vergütet werden muss. Vertragsklauseln wie 'Überstunden sind mit dem Gehalt pauschal abgegolten' sind unwirksam, wenn dadurch der rechnerische Stundenlohn unter die Grenze von 12,82 Euro fällt. Werden Überstunden in Freizeit ausgeglichen, muss dies auf einem schriftlich oder elektronisch geführten Arbeitszeitkonto manipulationssicher erfasst werden.",
  },
  {
    question: "Wie hoch ist der gesetzliche Mindestlohn 2026 in Deutschland?",
    answer:
      "Der gesetzliche Mindestlohn in Deutschland liegt 2026 bei 12,82 Euro brutto je Zeitstunde. Dieser Betrag ist eine zwingende gesetzliche Lohnuntergrenze nach dem Mindestlohngesetz (MiLoG) und darf in keinem Arbeitsvertrag – weder in Vollzeit, Teilzeit noch im Nebenjob – unterschritten werden.",
  },
  {
    question: "Wie wird das Mindestlohn-Monatsgehalt bei 40 Stunden Vollzeit berechnet?",
    answer:
      "Nach der offiziellen BAG-Quartalsformel (Wochenstunden × 13 ÷ 3 = Wochenstunden × 4,3333) ergeben 40 Wochenstunden durchschnittlich 173,33 Arbeitsstunden im Monat. Multipliziert mit dem Mindestlohn von 12,82 Euro errechnet sich ein Monatsbrutto von 2.222,13 Euro. In Steuerklasse 1 (Single, keine Kinder, gesetzlich versichert) verbleiben nach Steuern und Sozialabgaben ca. 1.630 Euro netto monatlich.",
  },
  {
    question: "Für wen gilt der Mindestlohn nicht? Welche Ausnahmen gibt es?",
    answer:
      "Gemäß § 22 MiLoG gilt der Mindestlohn nicht für: 1. Pflichtpraktika im Rahmen von Schule, Ausbildung oder Studium sowie freiwillige Orientierungspraktika bis zu drei Monaten; 2. Jugendliche unter 18 Jahren ohne abgeschlossene Berufsausbildung; 3. Langzeitarbeitslose in den ersten 6 Monaten nach Wiederaufnahme einer versicherungspflichtigen Beschäftigung; 4. Auszubildende nach dem BBiG (für sie gilt die Mindestausbildungsvergütung) sowie ehrenamtlich Tätige.",
  },
  {
    question: "Was ist der Übergangsbereich (Midijob) und welche Vorteile bringt er?",
    answer:
      "Der Übergangsbereich (früher Gleitzone) erstreckt sich von 556,01 Euro bis 2.000 Euro Monatsbrutto. Arbeitnehmer in dieser Einkommensspanne zahlen reduzierte Sozialversicherungsbeiträge, erhalten jedoch die vollen Leistungsansprüche bei Renten-, Kranken- und Arbeitslosenversicherung. Erst ab 2.000 Euro greift der volle Arbeitnehmeranteil von ca. 20,7 %.",
  },
];

const PRESETS = [
  { label: "40h Vollzeit (2.222 €)", amount: 2222 },
  { label: "35h Woche (1.944 €)", amount: 1944 },
  { label: "30h Teilzeit (1.666 €)", amount: 1666 },
  { label: "20h Teilzeit (1.111 €)", amount: 1111 },
  { label: "Minijob (556 €)", amount: 556 },
];

export default function MindestlohnRechnerPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": "https://bruttos.de/mindestlohn-rechner#webapp",
        name: "Mindestlohn Rechner 2026 – Gesetzlichen Mindestlohn berechnen",
        url: "https://bruttos.de/mindestlohn-rechner",
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript. Requires HTML5.",
        description:
          "Aktuellen gesetzlichen Mindestlohn in Deutschland für 2026 berechnen. Monatsgehalt, Stundenlohn, Minijob-Grenze & Ausnahmen auf Bruttos.de prüfen.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
        },
        featureList: [
          "Gesetzlicher Mindestlohn 12,82 € / Stunde hinterlegt",
          "Berechnung von Vollzeit- und Teilzeitgehältern",
          "Formelberechnung: Stundenlohn × Wochenstunden × 4,3333",
          "Minijob-Grenze (556 €) und Übergangsbereich (Midijob)",
          "Brutto-Netto-Abrechnung für alle 6 Steuerklassen nach BMF 2026",
          "Überprüfung gesetzlicher Ausnahmen nach § 22 MiLoG",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://bruttos.de/mindestlohn-rechner#faq",
        mainEntity: MINDESTLOHN_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16 overflow-x-hidden">
      {/* Inject JSON-LD Schema: WebApplication + FAQPage */}
      <script
        id="mindestlohn-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-100 py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-800 shadow-2xs mb-3">
            <Coins className="h-3.5 w-3.5 text-amber-600" />
            <span>Gesetzlicher Mindestlohn: 12,82 € / Stunde (2026)</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
            Mindestlohn Rechner 2026: <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
              Gesetzlichen Mindestlohn &amp; Netto berechnen
            </span>
          </h1>

          <p className="mt-3 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Aktuellen gesetzlichen Mindestlohn in Deutschland für 2026 berechnen. Monatsgehalt, Stundenlohn,
            Minijob-Grenze &amp; Ausnahmen auf Bruttos.de prüfen. Wähle deine Wochenarbeitszeit oder passe das
            Bruttogehalt individuell an.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] font-medium text-emerald-800">
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ 40h Vollzeit = ca. 2.222 € Brutto
            </span>
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ Minijob-Grenze: 556 € / Monat
            </span>
            <span className="bg-emerald-50 border border-emerald-200 px-3 py-0.5 rounded-full">
              ✓ BMF-konform 2026 &amp; DSGVO-geschützt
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

        {/* Section 1: H2 Gesetzlicher Mindestlohn 2026 in Deutschland */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider">
            <Coins className="h-4 w-4" />
            <span>Rechtliche Grundlagen &amp; Lohnuntergrenze</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Gesetzlicher Mindestlohn 2026 in Deutschland
          </h2>

          <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
            <p>
              In Deutschland beträgt der gesetzliche Mindestlohn im Jahr 2026 verbindlich{" "}
              <strong className="text-slate-900">12,82 Euro brutto je Zeitstunde</strong>.
              Diese Lohnuntergrenze ist im Mindestlohngesetz (MiLoG) verankert und gilt bundeseinheitlich für alle
              Bundesländer und Branchen. Arbeitgeber sind gesetzlich verpflichtet, diesen Stundensatz ausnahmslos zu
              gewähren. Vereinbarungen im Arbeitsvertrag, die einen geringeren Stundenlohn vorsehen, sind nach § 3 MiLoG
              unwirksam.
            </p>

            <p>
              Die Einhaltung des Mindestlohns wird von der Bundeszollverwaltung (Finanzkontrolle Schwarzarbeit – FKS)
              streng kontrolliert. Bei Verstößen drohen Arbeitgebern empfindliche Nachzahlungen von Sozialversicherungsbeiträgen
              sowie Bußgelder von bis zu 500.000 Euro.
            </p>

            {/* Quick KPI Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 not-prose my-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:border-emerald-200 hover:bg-emerald-50/30">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Mindestlohn</span>
                <span className="text-2xl font-black text-slate-900 block mt-1">12,82 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Brutto pro geleistete Arbeitsstunde</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:border-emerald-200 hover:bg-emerald-50/30">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Minijob-Grenze</span>
                <span className="text-2xl font-black text-emerald-700 block mt-1">556 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Dynamische Grenze (§ 8 Abs. 1a SGB IV)</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:border-emerald-200 hover:bg-emerald-50/30">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Vollzeit 40h / Monat</span>
                <span className="text-2xl font-black text-slate-900 block mt-1">~ 2.222 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Brutto bei 173,33 Monatsstunden</span>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-all hover:border-emerald-200 hover:bg-emerald-50/30">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Netto-Auszahlung</span>
                <span className="text-2xl font-black text-emerald-700 block mt-1">~ 1.630 €</span>
                <span className="text-xs text-slate-500 mt-1 block">Steuerklasse 1, keine Kinder (ca. 73,4 %)</span>
              </div>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 pt-2">
              Minijob-Grenze: Gesetzliche Anpassung an den Mindestlohn
            </h3>
            <p>
              Seit der grundlegenden Reform der geringfügigen Beschäftigung ist die Minijob-Verdienstgrenze dynamisch an die
              Entwicklung des gesetzlichen Mindestlohns gekoppelt. Gemäß § 8 Abs. 1a SGB IV berechnet sich die monatliche
              Minijob-Grenze nach der gesetzlichen Formel:
            </p>
            <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 font-mono text-xs sm:text-sm text-slate-800 not-prose">
              Minijob-Grenze = (Mindestlohn × 130) ÷ 3 [auf volle Euro gerundet]
            </div>
            <p>
              Bei einem Mindestlohn von 12,82 Euro ergibt sich: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 font-mono text-xs">(12,82 € × 130) ÷ 3 = 555,53 €</code>,
              aufgerundet auf <strong>556 Euro im Monat</strong> (zuvor 538 Euro bei 12,41 Euro Mindestlohn). Minijobber
              können damit monatlich bis zu <strong>43,37 Stunden</strong> zum Mindestlohn arbeiten, ohne eigene
              Sozialabgaben oder Steuern zahlen zu müssen.
            </p>
            <p>
              Liegt der monatliche Verdienst zwischen <strong>556,01 Euro und 2.000,00 Euro</strong>, befindet sich der
              Arbeitnehmer im sogenannten <strong>Übergangsbereich (Midijob)</strong>. In dieser Gleitzone steigen die
              Arbeitnehmerbeiträge zur Sozialversicherung gleitend an, während bereits volle Rentenpunkte und ein lückenloser
              Krankenversicherungsschutz erworben werden.
            </p>
          </div>
        </section>

        {/* Section 2: H2 Wie wird das Mindestlohn-Monatsgehalt berechnet? */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider">
            <Calculator className="h-4 w-4" />
            <span>Berechnungsformel &amp; Vollzeitbeispiel</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Wie wird das Mindestlohn-Monatsgehalt berechnet?
          </h2>

          <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
            <p>
              Da Kalendermonate nicht aus exakt vier Wochen bestehen, sondern im Schnitt 4,3333 Wochen umfassen,
              darf das Monatsgehalt nicht einfach mit dem Faktor 4 multipliziert werden. Nach ständiger Rechtsprechung
              des Bundesarbeitsgerichts (BAG) und § 11 Abs. 1 Bundesurlaubsgesetz (BUrlG) erfolgt die Umrechnung über die
              offizielle 13-Wochen-Quartalsformel:
            </p>

            {/* Formula Display Box */}
            <div className="not-prose my-5 rounded-2xl border-2 border-emerald-500/20 bg-emerald-950/5 p-5 sm:p-6 text-center shadow-xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 block mb-1.5">
                Amtliche Berechnungsformel
              </span>
              <div className="text-lg sm:text-2xl font-black font-mono text-slate-900 tracking-tight">
                Monatsgehalt = Stundenlohn × Wochenstunden × 4,3333
              </div>
              <p className="mt-2 text-xs text-slate-500 max-w-xl mx-auto">
                Der Faktor <strong className="text-slate-700">4,3333</strong> ergibt sich aus den 13 Wochen eines Kalenderquartals
                geteilt durch 3 Monate (13 ÷ 3 = 4,33333...).
              </p>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 pt-2">
              Beispielrechnung: 40 Stunden pro Woche mit Mindestlohn
            </h3>
            <p>
              Für eine reguläre Vollzeitbeschäftigung mit 40 Wochenstunden zum gesetzlichen Mindestlohn von 12,82 Euro
              gestaltet sich die Abrechnung wie folgt:
            </p>

            <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Schritt-für-Schritt Bruttoberechnung
                </h4>
                <ul className="text-xs sm:text-sm text-slate-600 space-y-2">
                  <li className="flex justify-between border-b border-slate-200/80 pb-1.5">
                    <span>Wöchentliche Arbeitszeit:</span>
                    <strong className="text-slate-900 font-mono">40,00 Std.</strong>
                  </li>
                  <li className="flex justify-between border-b border-slate-200/80 pb-1.5">
                    <span>Monatliche Arbeitszeit (40 × 4,3333):</span>
                    <strong className="text-slate-900 font-mono">173,33 Std.</strong>
                  </li>
                  <li className="flex justify-between border-b border-slate-200/80 pb-1.5">
                    <span>Stundenlohn:</span>
                    <strong className="text-slate-900 font-mono">12,82 €</strong>
                  </li>
                  <li className="flex justify-between pt-1 text-emerald-800 font-bold">
                    <span>Monatsbrutto (173,33 × 12,82 €):</span>
                    <span className="font-mono text-base">2.222,13 €</span>
                  </li>
                  <li className="flex justify-between text-xs text-slate-500">
                    <span>Jahresbruttogehalt (12 Monate):</span>
                    <span className="font-mono">26.665,56 €</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-teal-600" />
                  Netto-Auszahlung (Steuerklasse 1, keine Kinder)
                </h4>
                <ul className="text-xs sm:text-sm text-slate-600 space-y-2">
                  <li className="flex justify-between border-b border-slate-200/80 pb-1.5">
                    <span>Bruttogehalt:</span>
                    <strong className="text-slate-900 font-mono">2.222,13 €</strong>
                  </li>
                  <li className="flex justify-between border-b border-slate-200/80 pb-1.5">
                    <span>Lohnsteuer (BMF 2026):</span>
                    <span className="text-slate-700 font-mono">ca. -125,50 €</span>
                  </li>
                  <li className="flex justify-between border-b border-slate-200/80 pb-1.5">
                    <span>Sozialabgaben (KV, PV, RV, AV):</span>
                    <span className="text-slate-700 font-mono">ca. -466,50 €</span>
                  </li>
                  <li className="flex justify-between pt-1 text-emerald-800 font-bold">
                    <span>Netto-Auszahlung auf das Konto:</span>
                    <span className="font-mono text-base">ca. 1.630,13 €</span>
                  </li>
                  <li className="flex justify-between text-xs text-slate-500">
                    <span>Nettoquote vom Brutto:</span>
                    <span className="font-mono font-semibold">ca. 73,4 %</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Comparison Table for Working Times */}
            <h3 className="text-base sm:text-lg font-bold text-slate-900 pt-2">
              Mindestlohn-Verdienst nach Wochenarbeitszeit im Überblick
            </h3>
            <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 text-slate-700 border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 font-bold">Arbeitsmodell</th>
                    <th className="py-3 px-4 font-bold">Wochenstunden</th>
                    <th className="py-3 px-4 font-bold">Monatsstunden</th>
                    <th className="py-3 px-4 font-bold">Monatsbrutto</th>
                    <th className="py-3 px-4 font-bold text-emerald-800">Netto (Stkl. 1)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600">
                  <tr className="bg-emerald-50/30">
                    <td className="py-3 px-4 font-bold text-slate-900">Vollzeit (Standard)</td>
                    <td className="py-3 px-4 font-mono">40 Std.</td>
                    <td className="py-3 px-4 font-mono">173,33 Std.</td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-900">2.222,13 €</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-700">~ 1.630 €</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Vollzeit (35h-Woche)</td>
                    <td className="py-3 px-4 font-mono">35 Std.</td>
                    <td className="py-3 px-4 font-mono">151,67 Std.</td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-900">1.944,37 €</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-700">~ 1.480 €</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Teilzeit (30h-Woche)</td>
                    <td className="py-3 px-4 font-mono">30 Std.</td>
                    <td className="py-3 px-4 font-mono">130,00 Std.</td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-900">1.666,60 €</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-700">~ 1.305 €</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Halbtags (20h-Woche)</td>
                    <td className="py-3 px-4 font-mono">20 Std.</td>
                    <td className="py-3 px-4 font-mono">86,67 Std.</td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-900">1.111,07 €</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-700">~ 905 €</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-slate-900">Minijob (Geringfügig)</td>
                    <td className="py-3 px-4 font-mono">~ 10 Std.</td>
                    <td className="py-3 px-4 font-mono">43,37 Std.</td>
                    <td className="py-3 px-4 font-mono font-semibold text-slate-900">556,00 €</td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-700">556,00 € (abgabenfrei)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Strategic Internal Links Callout */}
            <div className="not-prose my-6 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                <TrendingUp className="h-4 w-4 text-emerald-700" />
                <span>Weiterführende Rechner für Ihre Gehaltskalkulation</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Für variable Arbeitszeiten nutzen Sie unseren{" "}
                <Link
                  href="/stundenlohn-rechner"
                  className="font-bold text-emerald-700 hover:text-emerald-900 underline decoration-emerald-300 underline-offset-2 hover:decoration-emerald-700 transition-colors"
                >
                  Stundenlohn-Rechner
                </Link>
                , um unregelmäßige Monatsstunden, Überstundenzuschläge und steuerfreie Nacht- und Sonntagszuschläge nach
                § 3b EStG exakt zu kalkulieren.
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Berechnen Sie Ihre Nettoauszahlung mit unserem{" "}
                <Link
                  href="/brutto-netto-rechner"
                  className="font-bold text-emerald-700 hover:text-emerald-900 underline decoration-emerald-300 underline-offset-2 hover:decoration-emerald-700 transition-colors"
                >
                  Brutto-Netto-Rechner
                </Link>
                , um individuelle Steuerklassen (z. B. Steuerklasse 3 oder 4 für Verheiratete), Freibeträge, Kinderstaffelungen
                und spezifische Krankenkassen-Zusatzbeiträge zentimetergenau zu ermitteln.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: H2 Für wen gilt der Mindestlohn nicht? (Ausnahmen) */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-2 text-amber-700 text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="h-4 w-4" />
            <span>Rechtliche Einschränkungen &amp; Sonderregelungen</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Für wen gilt der Mindestlohn nicht? (Ausnahmen)
          </h2>

          <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-600 leading-relaxed space-y-4">
            <p>
              Grundsätzlich gilt der gesetzliche Mindestlohn für alle erwachsenen Arbeitnehmerinnen und Arbeitnehmer in
              Deutschland. Das Mindestlohngesetz (MiLoG) definiert in § 22 jedoch bewusst einige eng umgrenzte
              Ausnahmetatbestände, bei denen Arbeitgeber keinen Mindestlohn zahlen müssen:
            </p>

            {/* Short Bullet List of Exceptions */}
            <div className="not-prose grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-amber-900 text-xs">1</span>
                  <span>Pflichtpraktika</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Praktika, die verpflichtend in einer Schul-, Ausbildungs- oder Studienordnung vorgeschrieben sind
                  (z. B. studentische Pflichtpraktika), fallen nicht unter das MiLoG. Ebenso ausgenommen sind freiwillige
                  Orientierungspraktika von bis zu 3 Monaten vor Beginn einer Lehre oder eines Studiums.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-amber-900 text-xs">2</span>
                  <span>Jugendliche unter 18</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Minderjährige Beschäftigte ohne abgeschlossene Berufsausbildung haben keinen Mindestlohnanspruch. Der
                  Gesetzgeber will damit verhindern, dass Jugendliche eine lukrative Aushilfstätigkeit dem Erlernen einer
                  soliden, zukunftsfähigen Berufsausbildung vorziehen.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
                <div className="flex items-center gap-2 text-amber-800 font-bold text-sm">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-amber-900 text-xs">3</span>
                  <span>Langzeitarbeitslose</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Personen, die vor der Einstellung mindestens ein Jahr ununterbrochen arbeitslos gemeldet waren (§ 18 SGB III),
                  können in den ersten 6 Monaten der Beschäftigung unterhalb des Mindestlohns entlohnt werden, um Hemmschwellen
                  beim Wiedereinstieg in den ersten Arbeitsmarkt abzubauen (§ 22 Abs. 4 MiLoG).
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 not-prose flex items-start gap-3 text-xs text-amber-900">
              <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold block mb-1">Wichtiger rechtlicher Hinweis für Praktikanten:</strong>
                Absolvierst du ein freiwilliges Praktikum, das <strong>länger als drei Monate</strong> dauert, oder hast du
                bereits ein Studium oder eine Ausbildung abgeschlossen, gilt der gesetzliche Mindestlohn ab dem allerersten
                Arbeitstag rückwirkend für die gesamte Praktikumsdauer.
              </div>
            </div>

            <p>
              <strong>Weitere Sondergruppen:</strong> Für Auszubildende greift nicht das MiLoG, sondern die gesetzliche
              Mindestausbildungsvergütung nach dem Berufsbildungsgesetz (§ 17 BBiG). Auch ehrenamtlich Tätige,
              Übungsleiter mit Aufwandsentschädigung sowie Selbstständige und freie Mitarbeiter unterliegen nicht dem
              Arbeitnehmerbegriff des Mindestlohngesetzes.
            </p>
          </div>
        </section>

        {/* Affiliate Promotion Banner */}
        <AffiliateBox
          variant="banner"
          category="girokonto"
          customHeadline="Mindestlohn voll ausschöpfen: Bis zu 150 € Kontowechsel-Prämie sichern"
          customSubtitle="Vermeide unnötige Kontoführungsgebühren. Finde ein dauerhaft gebührenfreies Gehaltskonto mit Top-Konditionen und Willkommensbonus."
          ctaText="Kostenlose Girokonten vergleichen"
        />

        {/* Section 4: H2 Häufig gestellte Fragen (FAQ) */}
        <FAQAccordion
          items={MINDESTLOHN_FAQS}
          title="Häufig gestellte Fragen (FAQ)"
          subtitle="Rechtliche Grundlagen, Minijobs, Überstunden und Ausnahmen beim Mindestlohn 2026"
          titleAs="h2"
          disableSchema={true}
        />

        {/* Strategic Cross-linking Cards */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Beliebte Gehalts- &amp; Finanzrechner
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Nutzen Sie unsere kostenlosen Werkzeuge für präzise Lohnberechnungen nach deutschem Steuerrecht.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <Link
              href="/brutto-netto-rechner"
              className="group rounded-2xl border border-slate-200 p-4 transition-all hover:border-emerald-500 hover:bg-emerald-50/20"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 group-hover:text-emerald-700">
                  Brutto-Netto-Rechner
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Echtes Nettogehalt für alle 6 Steuerklassen mit aktuellen Sozialabgaben berechnen.
              </p>
            </Link>

            <Link
              href="/stundenlohn-rechner"
              className="group rounded-2xl border border-slate-200 p-4 transition-all hover:border-emerald-500 hover:bg-emerald-50/20"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 group-hover:text-emerald-700">
                  Stundenlohn-Rechner
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Monatsgehalt in Stundenlohn umrechnen, Überstunden &amp; § 3b EStG Zuschläge kalkulieren.
              </p>
            </Link>

            <Link
              href="/steuerklasse-1-rechner"
              className="group rounded-2xl border border-slate-200 p-4 transition-all hover:border-emerald-500 hover:bg-emerald-50/20"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 group-hover:text-emerald-700">
                  Steuerklasse 1 Rechner
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-emerald-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Spezifischer Rechner für Ledige, Alleinstehende und kinderlose Singles in Deutschland.
              </p>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
