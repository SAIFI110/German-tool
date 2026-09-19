import { Metadata } from "next";
import Link from "next/link";
import { FileText, ArrowLeft, ArrowRight, Calculator, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Kündigungsschreiben Generator – Gehalt & Karriere Tools",
  description: "Erstelle rechtssichere Kündigungsschreiben für Arbeitsverträge mit Kündigungsfristen nach § 622 BGB als PDF.",
};

export default function KuendigungPage() {
  return (
    <div className="min-h-screen bg-slate-50/60 py-16">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-700 transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Zurück zur Übersicht</span>
        </Link>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 shadow-xs">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 mb-4">
            <FileText className="h-8 w-8" />
          </div>

          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 border border-amber-200">
            Nächster Entwicklungsschritt (Tool 2)
          </span>

          <h1 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Kündigungsschreiben-Generator
          </h1>

          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            Dieses Tool wird im nächsten Schritt freigeschaltet. Es ermöglicht die Erstellung
            rechtssicherer Kündigungsschreiben mit Fristenberechnung nach § 622 BGB und clientseitigem PDF-Download.
          </p>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-xs text-slate-500 mb-3">Aktuell voll funktionsfähig und freigeschaltet:</p>
            <Link
              href="/brutto-netto-rechner"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800 transition-all shadow-sm"
            >
              <Calculator className="h-4 w-4" />
              <span>Zum Brutto-Netto-Rechner 2026</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
