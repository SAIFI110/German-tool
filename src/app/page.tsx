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
} from "lucide-react";
import { TrustBadgeBar } from "@/components/shared/TrustBadge";
import { AffiliateBox } from "@/components/shared/AffiliateBox";
import { LiveHeroCalculator } from "@/components/home/LiveHeroCalculator";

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
      badge: "Beliebt",
      badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      kpiTag: "Ø 61% Nettoquote",
      description:
        "Berechne dein exaktes monatliches und jährliches Nettogehalt nach den neuesten Werten für Grundfreibetrag, Lohnsteuer, Krankenkassensätze und Pflegeversicherung.",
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
      badge: "Rechtssicher",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      kpiTag: "DIN 5008 PDF-Export",
      description:
        "Rechtssichere Kündigungsvorlagen für Arbeitsverträge mit automatischer Berechnung der gesetzlichen Kündigungsfristen (§ 622 BGB) als druckfertiges PDF.",
      href: "/kuendigungsschreiben-generator",
      icon: FileText,
      highlight: false,
      features: [
        "Fristenrechner nach § 622 BGB",
        "PDF-Export ohne Wasserzeichen",
        "100% DSGVO-konform im Browser",
      ],
    },
    {
      id: "firmenwagen",
      title: "Firmenwagen-Rechner (1%-Regel)",
      badge: "Wachstumschance",
      badgeColor: "bg-teal-100 text-teal-800 border-teal-200",
      kpiTag: "0,25% E-Auto bis 95k",
      description:
        "Ermittle den geldwerten Vorteil deines Dienstwagens nach der 1%-Pauschale, 0,5%-Hybridregelung oder 0,25%-Elektroautoförderung inklusive Fahrtenbuch-Vergleich.",
      href: "/firmenwagen-rechner",
      icon: Car,
      highlight: false,
      features: [
        "1% Verbrenner & 0,25% E-Auto (bis 95k)",
        "Entfernungspauschale & 0,002% Home-Office",
        "Nettolohn-Auswirkung in Echtzeit",
      ],
    },
    {
      id: "stundenlohn",
      title: "Stundenlohn- & Überstundenrechner",
      badge: "Neu 2026",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      kpiTag: "Mindestlohn 12,82 €",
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

  return (
    <div className="min-h-screen bg-slate-50/50 pb-16 sm:pb-24 overflow-x-hidden">
      {/* Radiant Light Fintech Hero Section */}
      <section className="relative overflow-hidden bg-radiant-mesh pt-8 sm:pt-14 pb-12 sm:pb-20 border-b border-slate-200/80">
        {/* Soft Ambient Mesh Glow */}
        <div className="hero-mesh-glow" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Hero Column: Copy & Trust (7 cols) */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/90 bg-emerald-50/90 px-3.5 py-1 text-xs font-bold text-emerald-800 shadow-2xs animate-float">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Finanz- &amp; Karriereportal für Deutschland (DACH 2026)</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.12]">
                Gehalt, Steuern &amp; Recht. <br />
                <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 bg-clip-text text-transparent">
                  Präzise auf den Cent berechnet.
                </span>
              </h1>

              <p className="max-w-xl text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed mx-auto lg:mx-0">
                Kostenlose, bankenunabhängige Online-Rechner für Arbeitnehmer und Fachkräfte in Deutschland.
                Berechne dein Gehalt 2026, optimiere Lohnsteuerabzüge und erstelle rechtssichere Dokumente in Sekunden.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  href="/brutto-netto-rechner"
                  className="group inline-flex items-center gap-2 rounded-2xl bg-emerald-700 hover:bg-emerald-800 px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-emerald-700/25 transition-all duration-200 hover:scale-[1.02] active:scale-95"
                >
                  <Calculator className="h-4 w-4" />
                  <span>Zum Brutto-Netto-Rechner 2026</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <a
                  href="#tools-directory"
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-white/90 hover:bg-white border border-slate-200 px-5 py-3.5 text-xs sm:text-sm font-bold text-slate-700 shadow-xs hover:border-slate-300 transition-all duration-200 active:scale-95"
                >
                  <span>Alle 4 Tools entdecken</span>
                </a>
              </div>

              {/* 3 Quick Trust Micro-Cards */}
              <div className="pt-3 grid grid-cols-3 gap-2 text-left max-w-lg mx-auto lg:mx-0">
                <div className="rounded-xl border border-slate-200/70 bg-white/80 p-2.5 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-semibold block">Gesetzgebung</span>
                  <span className="text-xs font-bold text-slate-900 block mt-0.5">BMF 2026 verifiziert</span>
                </div>
                <div className="rounded-xl border border-slate-200/70 bg-white/80 p-2.5 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-semibold block">Datenschutz</span>
                  <span className="text-xs font-bold text-emerald-800 block mt-0.5">100% DSGVO Browser</span>
                </div>
                <div className="rounded-xl border border-slate-200/70 bg-white/80 p-2.5 shadow-2xs">
                  <span className="text-[10px] text-slate-500 font-semibold block">Nutzung</span>
                  <span className="text-xs font-bold text-slate-900 block mt-0.5">100% Kostenlos</span>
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

      {/* Main Tool Directory Grid */}
      <main id="tools-directory" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16">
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
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-700/20 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                        {tool.kpiTag}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold transition-transform duration-200 group-hover:scale-105 ${tool.badgeColor}`}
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

        {/* Featured Callout */}
        <div className="mt-12 sm:mt-16">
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
