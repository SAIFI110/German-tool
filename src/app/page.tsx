import Link from "next/link";
import { Metadata } from "next";
import {
  Calculator,
  FileText,
  Car,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { TrustBadgeBar } from "@/components/shared/TrustBadge";
import { AffiliateBox } from "@/components/shared/AffiliateBox";

export const metadata: Metadata = {
  title: "Gehalt & Karriere Tools – Kostenlose Finanzrechner für Deutschland 2026",
  description:
    "Dein zentrales Portal für Lohnsteuer, Gehaltsberechnung, Kündigungsschreiben und Arbeitsrecht in Deutschland. Präzise, DSGVO-konform und aktuell für 2026.",
};

export default function HomeHubPage() {
  const tools = [
    {
      id: "brutto-netto",
      title: "Brutto-Netto-Rechner 2026",
      badge: "Jetzt Berechnen",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      description:
        "Berechne dein exaktes monatliches und jährliches Nettogehalt nach den neuesten Werten für Grundfreibetrag, Lohnsteuer, Krankenkassensätze und Pflegeversicherung.",
      href: "/brutto-netto-rechner",
      icon: Calculator,
      highlight: true,
      features: [
        "Steuerklassen 1 bis 6",
        "Neueste 2026 Beitragsbemessungsgrenzen",
        "Interaktive SVG-Grafik & Abzugstabelle",
      ],
    },
    {
      id: "kuendigung",
      title: "Kündigungsschreiben-Generator",
      badge: "Jetzt Erstellen",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      description:
        "Rechtssichere Kündigungsvorlagen für Arbeitsverträge mit automatischer Berechnung der gesetzlichen Kündigungsfristen (§ 622 BGB) als druckfertiges PDF.",
      href: "/kuendigungsschreiben-generator",
      icon: FileText,
      highlight: true,
      features: [
        "Fristenrechner nach § 622 BGB",
        "PDF-Export ohne Wasserzeichen",
        "100% DSGVO-konform im Browser",
      ],
    },
    {
      id: "firmenwagen",
      title: "Firmenwagen-Rechner (1%-Regel)",
      badge: "Jetzt Berechnen",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      description:
        "Ermittle den geldwerten Vorteil deines Dienstwagens nach der 1%-Pauschale, 0,5%-Hybridregelung oder 0,25%-Elektroautoförderung inklusive Fahrtenbuch-Vergleich.",
      href: "/firmenwagen-rechner",
      icon: Car,
      highlight: true,
      features: [
        "1% Verbrenner & 0,25% E-Auto (bis 95k)",
        "Entfernungspauschale & 0,002% Home-Office",
        "Nettolohn-Auswirkung in Echtzeit",
      ],
    },
    {
      id: "stundenlohn",
      title: "Stundenlohn- & Überstundenrechner",
      badge: "Jetzt Berechnen",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      description:
        "Rechne dein Monatsgehalt in einen exakten Stundensatz um und berechne Überstundenzuschläge, Nacht- sowie Sonntagszuschläge steuerfrei.",
      href: "/stundenlohn-rechner",
      icon: Clock,
      highlight: true,
      features: [
        "Ermittlung des echten Stundenlohns (BAG)",
        "Steuerfreie Nacht- & Feiertagszuschläge § 3b",
        "Mindestlohn-Check & Überstunden-Netto",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/60 pb-16 sm:pb-20 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-slate-50 to-slate-100/70 pt-8 sm:pt-12 pb-10 sm:pb-16">
        <div className="mx-auto max-w-5xl px-3 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-[11px] sm:text-xs font-bold text-emerald-800 shadow-2xs mb-3 sm:mb-4 animate-float">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>Finanz- &amp; Karriereportal für Deutschland (DACH)</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-tight">
            Gehalt, Steuern &amp; Recht. <br />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
              Präzise auf den Cent berechnet.
            </span>
          </h1>

          <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-xs sm:text-base md:text-lg text-slate-600 leading-relaxed">
            Kostenlose, datenschutzkonforme Online-Tools für Arbeitnehmer und Fachkräfte in Deutschland.
            Berechne dein Gehalt 2026, Steuern, Sozialabgaben und plane deine nächsten Karriereschritte.
          </p>

          <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/brutto-netto-rechner"
              className="group inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-700/25 hover:bg-emerald-800 transition-all hover:scale-[1.02] active:scale-95 duration-200"
            >
              <Calculator className="h-4 w-4" />
              <span>Zum Brutto-Netto-Rechner 2026</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <TrustBadgeBar />
        </div>
      </section>

      {/* Main Tool Directory Grid */}
      <main className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="text-center mb-6 sm:mb-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
            Unsere Rechner &amp; Generatoren
          </h2>
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-500">
            Wähle das passende Tool für deine finanzielle oder berufliche Fragestellung
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.id}
                className={`group relative flex flex-col justify-between rounded-2xl sm:rounded-3xl border p-4 sm:p-6 lg:p-8 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl ${
                  tool.highlight
                    ? "border-emerald-200 bg-white shadow-md shadow-emerald-900/5 ring-1 ring-emerald-400/20 hover:border-emerald-400 hover:ring-emerald-400/40"
                    : "border-slate-200 bg-white shadow-xs hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3 sm:mb-4">
                    <div
                      className={`flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                        tool.highlight
                          ? "bg-emerald-600 text-white shadow-md shadow-emerald-700/20"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] sm:text-xs font-bold transition-transform duration-200 group-hover:scale-105 ${tool.badgeColor}`}
                    >
                      {tool.badge}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-xl font-bold text-slate-900 group-hover:text-emerald-950 transition-colors">
                    {tool.title}
                  </h3>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {tool.description}
                  </p>

                  <ul className="mt-3 sm:mt-4 space-y-1 sm:space-y-1.5 border-t border-slate-100 pt-3">
                    {tool.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-xs text-slate-700 font-medium"
                      >
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            tool.highlight ? "text-emerald-600" : "text-slate-400"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-100">
                  <Link
                    href={tool.href}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 sm:py-3 px-4 text-xs sm:text-sm font-bold transition-all duration-200 active:scale-98 ${
                      tool.highlight
                        ? "bg-emerald-700 text-white hover:bg-emerald-800 shadow-sm hover:shadow-md hover:shadow-emerald-700/20"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    <span>Tool öffnen</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Featured Callout */}
        <div className="mt-10 sm:mt-14">
          <AffiliateBox
            variant="banner"
            category="girokonto"
            customHeadline="Gehaltseingang optimieren: Bis zu 150 € Prämie sichern"
            customSubtitle="Lass dein Nettogehalt für dich arbeiten. Wechsle zu einem kostenlosen Gehaltskonto mit Top-Konditionen und dauerhaft gebührenfreier Kontoführung."
            ctaText="Girokonto-Vergleich öffnen"
          />
        </div>
      </main>
    </div>
  );
}
