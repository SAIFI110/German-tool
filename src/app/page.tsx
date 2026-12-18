import Link from "next/link";
import { Metadata } from "next";
import {
  Calculator,
  FileText,
  Car,
  Clock,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  Percent,
  Info,
  Sparkles,
  Layers,
  Landmark,
} from "lucide-react";
import { TrustBadgeBar } from "@/components/shared/TrustBadge";
import { AffiliateBox } from "@/components/shared/AffiliateBox";
import { LiveHeroCalculator } from "@/components/home/LiveHeroCalculator";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { CalculatorCluster } from "@/components/CalculatorCluster";
import { SourcesList } from "@/components/shared/SourcesList";
import { SALARY_SOURCES } from "@/lib/content/sources";
import { FAQJsonLd } from "@/components/FAQJsonLd";

export const metadata: Metadata = {
  title: { absolute: "Bruttos – Brutto-Netto-Rechner und Gehaltsrechner 2026" },
  description:
    "Brutto-Netto-Rechner 2026, Steuerklassen, Minijob, Mindestlohn und Firmenwagen: kostenlose Gehaltsrechner für Deutschland mit den amtlichen Werten 2026 und Quellen.",
  alternates: { canonical: "/" },
};

const HOME_FAQS: FAQItem[] = [
  {
    question: "Wie funktioniert die Berechnung von Brutto zu Netto in Deutschland?",
    answer:
      "Die Berechnung des Nettogehalts basiert auf dem Bruttoeinkommen abzüglich zweier Hauptblöcke: Steuern (Lohnsteuer, Solidaritätszuschlag, Kirchensteuer) und gesetzliche Sozialversicherungsbeiträge (Kranken-, Pflege-, Renten- und Arbeitslosenversicherung). Unser Rechner berücksichtigt dabei den steuerlichen Grundfreibetrag (12.348 € in 2026), deine individuelle Steuerklasse, das Bundesland, Kinderfreibeträge sowie den spezifischen Zusatzbeitrag deiner Krankenkasse nach dem Einkommensteuertarif 2026 (§ 32a EStG) und den Regeln für die Lohnsteuer (§ 39b EStG).",
  },
  {
    question: "Welche gesetzlichen Abzüge werden 2026 vom Gehalt einbehalten?",
    answer:
      "Vom Bruttogehalt gehen gesetzliche Steuern sowie vier Sozialversicherungszweige ab. Auf der Steuerseite sind das die progressive Lohnsteuer (14 % bis 45 %), der Solidaritätszuschlag (nur noch bei hohen Einkommen) und ggf. die Kirchensteuer (8 % in BY/BW, sonst 9 %). Bei den Sozialabgaben teilen sich Arbeitnehmer und Arbeitgeber die Rentenversicherung (18,6 %, AN-Anteil: 9,3 %), die Arbeitslosenversicherung (2,6 %, AN-Anteil: 1,3 %), die Krankenversicherung (14,6 % + Ø 2,9 % Zusatzbeitrag, AN-Anteil: 8,75 %) und die Pflegeversicherung (3,6 % Basissatz, AN: 1,8 % bzw. 2,4 % für Kinderlose ab 23 Jahren).",
  },
  {
    question: "Wie unterscheiden sich die Steuerklassen 1 bis 6 und welche ist optimal?",
    answer:
      "Steuerklasse 1 gilt für Alleinstehende und Singles. Steuerklasse 2 gewährt Alleinerziehenden den Entlastungsbetrag (4.260 €). Verheiratete Paare können zwischen der Kombination 4/4 (bei ähnlichem Gehalt) oder 3/5 (wenn ein Partner mindestens 60 % des Haushaltseinkommens erzielt) sowie dem Faktorverfahren wählen. Steuerklasse 6 greift bei Nebenjobs und Zweitarbeitsverhältnissen ohne Grundfreibetrag. Die Wahl der Steuerklasse beeinflusst das monatliche Nettoeinkommen, hat aber keinen Einfluss auf die finale Jahreseinkommensteuerschuld.",
  },
  {
    question: "Was hat sich 2026 bei Steuern und Beitragsbemessungsgrenzen geändert?",
    answer:
      "Im Steuerjahr 2026 wurde der Grundfreibetrag zur Abmilderung der kalten Progression auf 12.348 € angehoben. Gleichzeitig wurden die Beitragsbemessungsgrenzen (BBG) angepasst: In der gesetzlichen Kranken- und Pflegeversicherung liegt die BBG bundeseinheitlich bei 5.812,50 € pro Monat (69.750 € jährlich). In der gesetzlichen Renten- und Arbeitslosenversicherung beträgt sie 8.450 € monatlich (101.400 € jährlich). Zudem stieg der durchschnittliche Zusatzbeitrag der Krankenkassen von 2,5 % auf 2,9 %.",
  },
  {
    question: "Sind die Berechnungen auf diesem Portal verbindlich und datenschutzkonform?",
    answer:
      "Die Rechner verwenden den Einkommensteuertarif nach § 32a EStG in der für 2026 geltenden Fassung sowie die amtlichen Sozialversicherungswerte 2026; die Quellen nennen wir auf jeder Seite. Deine Eingaben werden in deinem Browser berechnet und nicht auf unseren Servern gespeichert. Die Ergebnisse sind eine gute Näherung, können aber von deiner Lohnabrechnung abweichen, etwa durch Freibeträge, Einmalzahlungen oder die genaue Vorsorgepauschale. Sie ersetzen keine Steuerberatung.",
  },
];

export default function HomeHubPage() {
  const tools = [
    {
      id: "brutto-netto",
      title: "Brutto-Netto-Rechner 2026",
      badge: "Beliebt",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      kpiTag: "Steuerklassen 1 bis 6",
      description:
        "Berechne dein monatliches und jährliches Nettogehalt nach den neuesten Werten für Grundfreibetrag, Lohnsteuer, Krankenkassensätze und Pflegeversicherung.",
      href: "/brutto-netto-rechner",
      icon: Calculator,
      highlight: true,
      features: [
        "Steuerklassen 1 bis 6 & Freibeträge",
        "Neueste 2026 Beitragsbemessungsgrenzen",
        "Interaktive SVG-Grafik & Abzugstabelle",
      ],
    },
    {
      id: "kuendigung",
      title: "Kündigungsschreiben-Generator",
      badge: "§ 622 BGB",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      kpiTag: "DIN 5008 PDF-Export",
      description:
        "Kündigungsvorlagen für Arbeitsverträge mit automatischer Berechnung der gesetzlichen Kündigungsfristen (§ 622 BGB) als druckfertiges PDF.",
      href: "/kuendigungsschreiben-generator",
      icon: FileText,
      highlight: false,
      features: [
        "Fristenrechner nach § 622 BGB",
        "PDF-Export ohne Wasserzeichen",
        "Eingaben bleiben im Browser",
      ],
    },
    {
      id: "firmenwagen",
      title: "Firmenwagen-Rechner (1%-Regel)",
      badge: "E-Auto 2026",
      badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
      kpiTag: "0,25 % E-Auto bis 100.000 €",
      description:
        "Ermittle den geldwerten Vorteil deines Dienstwagens nach der 1%-Pauschale, 0,5%-Hybridregelung oder 0,25%-Elektroautoförderung inklusive Fahrtenbuch-Vergleich.",
      href: "/firmenwagen-rechner",
      icon: Car,
      highlight: false,
      features: [
        "1 % Verbrenner & 0,25 % E-Auto (bis 100.000 €)",
        "Entfernungspauschale & 0,002% Home-Office",
        "Nettolohn-Auswirkung in Echtzeit",
      ],
    },
    {
      id: "stundenlohn",
      title: "Stundenlohn- & Überstundenrechner",
      badge: "Neu 2026",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      kpiTag: "Mindestlohn 13,90 €",
      description:
        "Rechne dein Monatsgehalt in einen exakten Stundensatz um und berechne Überstundenzuschläge, Nacht- sowie Sonntagszuschläge steuerfrei.",
      href: "/stundenlohn-rechner",
      icon: Clock,
      highlight: false,
      features: [
        "Ermittlung des echten Stundenlohns (BAG)",
        "Steuerfreie Nacht- & Feiertagszuschläge § 3b",
        "Mindestlohn-Check & Überstunden-Netto",
      ],
    },
  ];

  const taxClasses = [
    {
      id: "sk-1",
      number: "1",
      name: "Steuerklasse 1",
      target: "Ledige & Alleinstehende",
      desc: "Für Arbeitnehmer ohne Kinder, die ledig, dauernd getrennt lebend, geschieden oder verwitwet sind. Der reguläre Grundfreibetrag (12.348 €) wird automatisch voll berücksichtigt.",
      keyFact: "Voller Grundfreibetrag • Standard für Alleinstehende",
    },
    {
      id: "sk-2",
      number: "2",
      name: "Steuerklasse 2",
      target: "Alleinerziehende",
      desc: "Für Alleinerziehende, in deren Haushalt mindestens ein minderjähriges oder kindergeldberechtigtes Kind lebt. Beinhaltet den steuermindernden Entlastungsbetrag für Alleinerziehende (4.260 € p. a.).",
      keyFact: "Inkl. 4.260 € Entlastungsbetrag • Höheres Monatsnetto",
    },
    {
      id: "sk-3",
      number: "3",
      name: "Steuerklasse 3",
      target: "Verheiratete Hauptverdiener",
      desc: "Für verheiratete Paare in Kombination mit Steuerklasse 5. Ideal, wenn ein Partner mindestens 60 % des Familieneinkommens beisteuert. Überträgt Freibeträge des Partners und senkt die monatliche Lohnsteuer drastisch.",
      keyFact: "Doppelter Grundfreibetrag (24.696 €) • Geringste Abzüge",
    },
    {
      id: "sk-4",
      number: "4",
      name: "Steuerklasse 4",
      target: "Verheiratete mit ähnlichem Gehalt",
      desc: "Automatische Standardeinstufung für Ehepaare und Lebenspartner. Beide Partner werden wie in Steuerklasse 1 besteuert. Auch mit Faktorverfahren wählbar, um Steuernachzahlungen präzise vorzubeugen.",
      keyFact: "Gleiche Abzüge wie Klasse 1 • Optional mit Faktor",
    },
    {
      id: "sk-5",
      number: "5",
      name: "Steuerklasse 5",
      target: "Verheiratete Zweitverdiener",
      desc: "Das Pendant zu Steuerklasse 3 für den Partner mit geringerem Einkommen. Da Freibeträge auf Steuerklasse 3 übertragen wurden, fallen hier prozentual höhere monatliche Abzüge an.",
      keyFact: "Kein Grundfreibetrag • Ausgleich via Steuererklärung",
    },
    {
      id: "sk-6",
      number: "6",
      name: "Steuerklasse 6",
      target: "Zweit- & Nebenjobs",
      desc: "Gilt zwingend für jedes zweite und weitere Beschäftigungsverhältnis, sofern es kein pauschal versteuerter Minijob ist. Hier greifen keinerlei Freibeträge – die Abzüge sind ab dem ersten Euro am höchsten.",
      keyFact: "Keine Freibeträge • Abzug ab dem 1. Euro",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 pb-16 sm:pb-24 overflow-x-hidden">
      {/* JSON-LD Unified Schema: WebApplication + FAQPage */}
      <FAQJsonLd
        name="Bruttos – Gehaltsrechner Deutschland 2026"
        url="https://bruttos.de"
        description="Kostenlose Online-Rechner für Arbeitnehmer in Deutschland: Brutto-Netto-Rechner 2026, Steuerklassen-Ratgeber, Firmenwagenbesteuerung und Fristenrechner."
        faqs={HOME_FAQS}
      />

      {/* Radiant Light Fintech Hero Section */}
      <section className="relative overflow-hidden bg-radiant-mesh pt-8 sm:pt-14 pb-12 sm:pb-20 border-b border-slate-200/80">
        {/* Soft Ambient Mesh Glow */}
        <div className="hero-mesh-glow" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Hero Column: Copy & Trust (7 cols) */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-bold text-emerald-800">
                <span>Gehaltsrechner für Deutschland · Werte 2026</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.12]">
                Gehalt, Steuern &amp; Recht. <br />
                <span className="text-emerald-700">
                  Mit den Werten für 2026 berechnet.
                </span>
              </h1>

              <p className="max-w-xl text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed mx-auto lg:mx-0">
                Kostenlose Online-Rechner für Arbeitnehmer und Fachkräfte in Deutschland.
                Berechne dein Gehalt 2026, optimiere Lohnsteuerabzüge und erstelle Kündigungsschreiben in Sekunden.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  href="/brutto-netto-rechner"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-emerald-700 hover:bg-emerald-800 px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-colors duration-150"
                >
                  <Calculator className="h-4 w-4" />
                  <span>Zum Brutto-Netto-Rechner 2026</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <a
                  href="#tools-directory"
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-white/90 hover:bg-white border border-slate-200 px-5 py-3.5 text-xs sm:text-sm font-bold text-slate-700 shadow-xs hover:border-slate-300 transition-all duration-200 active:scale-95"
                >
                  <span>Alle Rechner ansehen</span>
                </a>
              </div>

              {/* 3 Quick Trust Micro-Cards */}
              <div className="pt-3 grid grid-cols-3 gap-2 text-left max-w-lg mx-auto lg:mx-0">
                <div className="rounded-xl border border-slate-200/70 bg-white/80 p-2.5 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-semibold block">Gesetzgebung</span>
                  <span className="text-xs font-bold text-slate-900 block mt-0.5">Tarif 2026 (§ 32a EStG)</span>
                </div>
                <div className="rounded-xl border border-slate-200/70 bg-white/80 p-2.5 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-semibold block">Datenschutz</span>
                  <span className="text-xs font-bold text-emerald-800 block mt-0.5">Rechnet im Browser</span>
                </div>
                <div className="rounded-xl border border-slate-200/70 bg-white/80 p-2.5 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-semibold block">Nutzung</span>
                  <span className="text-xs font-bold text-slate-900 block mt-0.5">Kostenlos</span>
                </div>
              </div>
            </div>

            {/* Right Hero Column: Interactive Live Salary Calculator (5 cols) */}
            <div className="lg:col-span-5">
              <LiveHeroCalculator />
            </div>
          </div>

          {/* Trust Badge Bar */}
          <div className="mt-10 sm:mt-14">
            <TrustBadgeBar />
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main id="tools-directory" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 space-y-16 sm:space-y-24">

        {/* Das Wichtigste für 2026 */}
        <section aria-labelledby="werte-2026" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="werte-2026" className="text-lg font-bold text-slate-900">
            Das Wichtigste für 2026
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { term: "Grundfreibetrag", value: "12.348 €" },
              { term: "Mindestlohn", value: "13,90 €/h" },
              { term: "Minijob-Grenze", value: "603 €" },
              { term: "Ø Zusatzbeitrag KV", value: "2,9 %" },
              { term: "BBG Rente (Monat)", value: "8.450 €" },
              { term: "BBG Kranken (Monat)", value: "5.812,50 €" },
            ].map((item) => (
              <div key={item.term} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <dt className="text-xs font-medium text-slate-500">{item.term}</dt>
                <dd className="mt-1 text-lg font-bold tabular-nums text-slate-900">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-slate-500">Die Quellen zu jedem Wert stehen unten auf der Seite.</p>
        </section>

        {/* Main Tool Directory Grid */}
        <section>
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-0.5 text-[11px] font-bold text-slate-600 shadow-2xs mb-2">
              <TrendingUp className="h-3 w-3 text-emerald-600" />
              <span>Finanzsuite für Arbeitnehmer</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              Unsere Rechner &amp; Generatoren
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Wähle das passende Tool für deine Gehaltsberechnung, Fristen oder Steueroptimierung
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7">
            {tools.map((tool) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.id}
                  className="group relative flex flex-col justify-between rounded-3xl glass-card glass-card-hover p-5 sm:p-7 transition-all duration-300 shadow-xs hover:shadow-xl"
                >
                  <div>
                    {/* Top Bar: Icon, Title & KPI tag */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-700 text-white">
                        <Icon className="h-6 w-6" />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                          {tool.kpiTag}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${tool.badgeColor}`}
                        >
                          {tool.badge}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-emerald-950 transition-colors">
                      {tool.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {tool.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5">
                      {tool.features.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 text-xs text-slate-700 font-medium"
                        >
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <Link
                      href={tool.href}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs sm:text-sm font-bold bg-slate-900 hover:bg-emerald-700 text-white shadow-sm transition-all duration-200 active:scale-98"
                    >
                      <span>Tool öffnen</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 1: Calculator Explanation / Wie funktioniert... */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-xs">
          <div className="max-w-3xl mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 mb-3">
              <Calculator className="h-3.5 w-3.5 text-emerald-600" />
              <span>Transparenz &amp; Funktionsweise</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Wie funktioniert die Gehaltsberechnung 2026?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              Vom vertraglichen Bruttogehalt bis zum tatsächlichen Auszahlungsbetrag auf deinem Bankkonto: 
              So berechnet unser System deine Lohnsteuer und Sozialabgaben nach dem Tarif 2026 und den Beitragssätzen der Sozialversicherung.
            </p>
          </div>

          {/* 4 Process Step Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="relative rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 transition-all hover:bg-white hover:shadow-md">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-700 text-white text-xs font-black shadow-xs mb-3.5">
                01
              </span>
              <h3 className="text-sm font-bold text-slate-900 mb-1.5">Brutto &amp; Stammdaten</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Eingabe deines Bruttogehalts, der Steuerklasse (1 bis 6), des Bundeslands, des Alters und deiner Krankenversicherung.
              </p>
            </div>

            <div className="relative rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 transition-all hover:bg-white hover:shadow-md">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-700 text-white text-xs font-black shadow-xs mb-3.5">
                02
              </span>
              <h3 className="text-sm font-bold text-slate-900 mb-1.5">Steuerabzüge ermitteln</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automatische Absetzung des Grundfreibetrags (12.348 €), Berechnung der progressiven Lohnsteuer, Soli-Prüfung und Kirchensteuer.
              </p>
            </div>

            <div className="relative rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 transition-all hover:bg-white hover:shadow-md">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-700 text-white text-xs font-black shadow-xs mb-3.5">
                03
              </span>
              <h3 className="text-sm font-bold text-slate-900 mb-1.5">Sozialabgaben anwenden</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Paritätische Berechnung für Renten-, Kranken-, Pflege- und Arbeitslosenversicherung unter Berücksichtigung der 2026-Beitragsbemessungsgrenzen.
              </p>
            </div>

            <div className="relative rounded-2xl border border-slate-200/80 bg-slate-50/60 p-5 transition-all hover:bg-white hover:shadow-md">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-700 text-white text-xs font-black shadow-xs mb-3.5">
                04
              </span>
              <h3 className="text-sm font-bold text-slate-900 mb-1.5">Netto auf einen Blick</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sofortige Ausgabe deines Monats- und Jahresnettos, der Nettoquote sowie der tatsächlichen Arbeitgeber-Gesamtkosten.
              </p>
            </div>
          </div>

          {/* 2026 Highlights Info Box */}
          <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-700 text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-emerald-950">
                  Neu im Veranlagungsjahr 2026 berücksichtigt
                </h4>
                <p className="mt-0.5 text-xs text-emerald-900 leading-relaxed">
                  Grundfreibetrag auf <strong>12.348 €</strong> erhöht • BBG Krankenversicherung: <strong>5.812,50 € / Monat</strong> (69.750 € / Jahr) • BBG Rentenversicherung: <strong>8.450 € / Monat</strong> (101.400 € / Jahr) • Ø Zusatzbeitrag: <strong>2,9 %</strong>.
                </p>
              </div>
            </div>
            <Link
              href="/brutto-netto-rechner"
              className="inline-flex items-center gap-1.5 shrink-0 text-xs font-bold text-emerald-800 hover:text-emerald-950 underline underline-offset-4"
            >
              <span>Vollständige Abrechnung öffnen</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* SECTION 2: Legal Deductions Overview / Gesetzliche Abzüge... */}
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-2xs mb-2">
              <Landmark className="h-3.5 w-3.5 text-emerald-600" />
              <span>Abgabenübersicht 2026</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
              Gesetzliche Abzüge im Detail: Steuern &amp; Sozialabgaben
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600">
              Der Unterschied zwischen deinem Brutto- und Nettogehalt setzt sich aus zwei Säulen zusammen: 
              den staatlichen Steuern und den Beiträgen zur gesetzlichen Sozialversicherung.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Column A: Steuern */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 border border-rose-200">
                  <Percent className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">1. Steuerliche Abzüge (Finanzamt)</h3>
                  <span className="text-xs text-slate-500">Gemeinschaftssteuern nach Einkommensteuertarif</span>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex items-center justify-between font-bold text-slate-900 mb-1">
                    <span>Lohnsteuer (EStG)</span>
                    <span className="text-rose-600 font-mono text-xs">14 % – 45 %</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Wird direkt vom Arbeitgeber an das Finanzamt abgeführt. Erst Einkünfte oberhalb des jährlichen Grundfreibetrags (12.348 € in 2026) unterliegen der Lohnsteuer. Der Spitzensteuersatz von 42 % greift ab 69.879 € zvE.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex items-center justify-between font-bold text-slate-900 mb-1">
                    <span>Solidaritätszuschlag</span>
                    <span className="text-rose-600 font-mono text-xs">0 % bzw. bis 5,5 %</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Dank hoher Freigrenzen (20.350 € Lohn- bzw. Einkommensteuer im Jahr bei Alleinstehenden, 40.700 € bei Zusammenveranlagung) entfällt der Soli für rund 90 % aller Beschäftigten vollständig. Erst darüber greift er schrittweise bis zum Höchstsatz von 5,5 %.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex items-center justify-between font-bold text-slate-900 mb-1">
                    <span>Kirchensteuer</span>
                    <span className="text-rose-600 font-mono text-xs">8 % / 9 %</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Fällt nur für Mitglieder der katholischen oder evangelischen Kirche an. Sie beträgt in Bayern und Baden-Württemberg 8 %, in allen anderen 14 Bundesländern 9 % der festgesetzten Lohnsteuer.
                  </p>
                </div>
              </div>
            </div>

            {/* Column B: Sozialabgaben */}
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">2. Gesetzliche Sozialversicherung</h3>
                  <span className="text-xs text-slate-500">Paritätische Beiträge (Arbeitnehmeranteile 2026)</span>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex items-center justify-between font-bold text-slate-900 mb-1">
                    <span>Gesetzliche Rentenversicherung (GRV)</span>
                    <span className="text-indigo-600 font-mono text-xs">9,3 % (gesamt 18,6 %)</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Sichert die spätere gesetzliche Rente. Gedeckelt durch die bundeseinheitliche Beitragsbemessungsgrenze von 8.450 € monatlich (101.400 € im Jahr).
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex items-center justify-between font-bold text-slate-900 mb-1">
                    <span>Gesetzliche Krankenversicherung (GKV)</span>
                    <span className="text-indigo-600 font-mono text-xs">Ø 8,55 % (gesamt 17,1 %)</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Allgemeiner Satz von 14,6 % (AN: 7,3 %) zzgl. des kassenindividuellen Zusatzbeitrags (Ø 2,9 %, AN: 1,45 %) bis zur Beitragsbemessungsgrenze von 5.812,50 € monatlich.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex items-center justify-between font-bold text-slate-900 mb-1">
                    <span>Pflege- &amp; Arbeitslosenversicherung</span>
                    <span className="text-indigo-600 font-mono text-xs">SPV ab 2,0 % • ALV 1,3 %</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Pflegeversicherung: 3,6 % Basissatz (AN: 1,8 %, in Sachsen 2,3 %). Kinderlose ab 23 Jahren zahlen +0,6 % Beitragszuschlag (AN: 2,4 %), ab dem zweiten Kind sinkt der AN-Anteil um 0,25 % je Kind. Arbeitslosenversicherung: 2,6 % gesamt (AN: 1,3 %).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Tax Classes Guide / Steuerklassen 1 bis 6 */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-xs space-y-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 mb-3">
              <Layers className="h-3.5 w-3.5 text-emerald-600" />
              <span>Steuerklassen-Ratgeber</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Steuerklassen 1 bis 6: Welcher Steuertarif passt zu dir?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
              Deine Steuerklasse bestimmt, wie viel Lohnsteuer dein Arbeitgeber jeden Monat einbehält. 
              Hier erfährst du, welche Steuerklasse für deine Lebenssituation optimal ist.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {taxClasses.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5 flex flex-col justify-between transition-all hover:bg-white hover:border-emerald-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white font-black text-sm">
                      {item.number}
                    </span>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      {item.target}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{item.name}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">{item.desc}</p>
                </div>

                <div className="pt-3 border-t border-slate-200/60 text-[11px] font-medium text-emerald-800 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>{item.keyFact}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Pro-Tipp Box */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 flex items-start gap-3.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white mt-0.5">
              <Info className="h-4 w-4" />
            </div>
            <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              <strong className="text-slate-900 font-semibold block mb-0.5">
                Pro-Tipp zur Steuerklassenwahl für Ehepaare:
              </strong>
              Verheiratete Paare können die Steuerklasse beim Finanzamt beliebig oft anpassen. Wenn du die Steuerklassen 3/5 wählst,
              bist du gesetzlich zur Abgabe einer Einkommensteuererklärung verpflichtet. Das <strong>Faktorverfahren in Steuerklasse 4</strong>
              ist oft die gerechtere Alternative, da es Nachzahlungen verhindert und Lohnersatzleistungen (wie Elterngeld) optimal verteilt.
            </div>
          </div>
        </section>

        {/* Featured Callout Banner */}
        <div>
          <AffiliateBox
            variant="banner"
            category="girokonto"
            customHeadline="Gehaltseingang optimieren: Bis zu 150 € Prämie sichern"
            customSubtitle="Lass dein Nettogehalt für dich arbeiten. Wechsle zu einem kostenlosen Gehaltskonto mit Top-Konditionen und dauerhaft gebührenfreier Kontoführung."
            ctaText="Girokonto-Vergleich öffnen"
          />
        </div>

        {/* SECTION 4: FAQ Accordion */}
        <section>
          <FAQAccordion
            items={HOME_FAQS}
            title="Häufig gestellte Fragen (FAQ)"
            subtitle="Wichtige Antworten zu Brutto-Netto, Lohnsteuern, Sozialversicherung und Rechtsgrundlagen 2026 in Deutschland."
            disableSchema={true}
          />
        </section>

        {/* Cross-linking Cluster */}
        <SourcesList sources={SALARY_SOURCES} />

        <CalculatorCluster current="/" />
      </main>
    </div>
  );
}

