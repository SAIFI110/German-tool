import { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowLeft, ArrowRight, Calculator } from "lucide-react";

export const metadata: Metadata = {
  title: "Stundenlohn- & Überstundenrechner 2026 – Gehalt & Karriere Tools",
  description: "Berechne deinen exakten Stundenlohn aus deinem Monatsgehalt und kalkuliere steuerfreie Zuschläge.",
};

export default function StundenlohnPage() {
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
            <Clock className="h-8 w-8" />
          </div>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 border border-slate-200">
            Geplantes Tool 4
          </span>

          <h1 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Stundenlohn- &amp; Überstundenrechner
          </h1>

          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            Rechne dein Monatsgehalt in deinen tatsächlichen Stundenlohn um und ermittle
            steuerfreie Nacht-, Feiertags- und Sonntagszuschläge nach § 3b EStG.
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
