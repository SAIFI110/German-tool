import Link from "next/link";
import { Calculator, ShieldCheck, Scale, FileText } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand & Description */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <Calculator className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Gehalt &amp; Karriere Tools
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Präzise, client-seitige Finanz- und Lohnsteuerrechner für Deutschland, Österreich und die Schweiz.
              100% datenschutzkonform, ohne Speicherung personenbezogener Daten und stets auf dem neuesten Stand der Gesetzgebung 2026.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-emerald-400 border border-slate-700">
                <ShieldCheck className="h-3.5 w-3.5" /> DSGVO-konform
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 border border-slate-700">
                EStG 2026 verifiziert
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-300 border border-slate-700">
                DACH-Fokus (de-DE)
              </span>
            </div>
          </div>

          {/* Tools & Rechner */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Finanz- &amp; Karriere-Tools
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/brutto-netto-rechner"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span>
                  Brutto-Netto-Rechner 2026
                </Link>
              </li>
              <li>
                <Link
                  href="/kuendigungsschreiben-generator"
                  className="hover:text-emerald-400 transition-colors text-slate-400"
                >
                  Kündigungsschreiben Generator
                </Link>
              </li>
              <li>
                <Link
                  href="/firmenwagen-rechner"
                  className="hover:text-emerald-400 transition-colors text-slate-400"
                >
                  Firmenwagen-Rechner (1%-Regel)
                </Link>
              </li>
              <li>
                <Link
                  href="/stundenlohn-rechner"
                  className="hover:text-emerald-400 transition-colors text-slate-400"
                >
                  Stundenlohn- &amp; Überstundenrechner
                </Link>
              </li>
              <li className="pt-2 border-t border-slate-800 text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
                Gehalts-Checks
              </li>
              <li>
                <Link
                  href="/mindestlohn-rechner"
                  className="hover:text-emerald-400 transition-colors text-slate-400 text-xs"
                >
                  Mindestlohn-Rechner (12,82 €)
                </Link>
              </li>
              <li>
                <Link
                  href="/steuerklasse-1-rechner"
                  className="hover:text-emerald-400 transition-colors text-slate-400 text-xs"
                >
                  Steuerklasse 1 Rechner
                </Link>
              </li>
              <li>
                <Link
                  href="/steuerklasse-3-rechner"
                  className="hover:text-emerald-400 transition-colors text-slate-400 text-xs"
                >
                  Steuerklasse 3 Rechner
                </Link>
              </li>
              <li>
                <Link
                  href="/brutto-netto-3000-euro"
                  className="hover:text-emerald-400 transition-colors text-slate-400 text-xs"
                >
                  3.000 € Brutto Netto
                </Link>
              </li>
              <li>
                <Link
                  href="/brutto-netto-4000-euro"
                  className="hover:text-emerald-400 transition-colors text-slate-400 text-xs"
                >
                  4.000 € Brutto Netto
                </Link>
              </li>
            </ul>
          </div>

          {/* Rechtliches & Compliance */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              Rechtliches &amp; Compliance
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/impressum"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 text-slate-300"
                >
                  <Scale className="h-3.5 w-3.5 text-slate-400" />
                  Impressum (TMG § 5)
                </Link>
              </li>
              <li>
                <Link
                  href="/datenschutz"
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 text-slate-300"
                >
                  <FileText className="h-3.5 w-3.5 text-slate-400" />
                  Datenschutzerklärung (DSGVO)
                </Link>
              </li>
            </ul>

            <div className="mt-6 rounded-lg bg-slate-800/80 p-3 border border-slate-700/70 text-[11px] text-slate-400">
              <span className="font-semibold text-slate-200 block mb-1">Rechtlicher Hinweis:</span>
              Alle Berechnungen und Gesetzestexte erfolgen ohne Gewähr. Dieser Rechner ersetzt keine steuerliche Beratung durch Steuerberater oder Lohnsteuerhilfevereine.
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Gehalt &amp; Karriere Tools. Alle Rechte vorbehalten.</p>
          <div className="flex gap-4">
            <Link href="/impressum" className="hover:underline">Impressum</Link>
            <Link href="/datenschutz" className="hover:underline">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
