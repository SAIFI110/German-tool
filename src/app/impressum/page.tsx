import { Metadata } from "next";
import Link from "next/link";
import { Scale, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Impressum – Gehalt & Karriere Tools",
  description: "Gesetzliche Anbieterkennzeichnung gemäß § 5 TMG / § 18 MStV.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ImpressumPage() {
  return (
    <div className="min-h-screen bg-slate-50/60 py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-700 transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Zurück zur Startseite</span>
        </Link>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs prose prose-slate max-w-none">
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Scale className="h-4 w-4" />
            <span>Rechtliche Angaben</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-6">Impressum</h1>

          <h2 className="text-lg font-bold text-slate-900 mt-6">Angaben gemäß § 5 TMG</h2>
          <p className="text-sm text-slate-600">
            Gehalt &amp; Karriere Tools Hub<br />
            Musterstraße 123<br />
            10115 Berlin<br />
            Deutschland
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">Kontakt</h2>
          <p className="text-sm text-slate-600">
            E-Mail: kontakt@gehalt-karriere-tools.de<br />
            Website: https://gehalt-karriere-tools.de
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">
            Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
          </h2>
          <p className="text-sm text-slate-600">
            Redaktion Gehalt &amp; Karriere Tools<br />
            Musterstraße 123<br />
            10115 Berlin
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">Haftung für Inhalte</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den
            allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht
            verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen
            zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">Haftung für Links</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss
            haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte
            der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">Hinweis zu den Berechnungsergebnissen</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Alle Berechnungen, Tabellen und Auswertungen auf dieser Website dienen ausschließlich der
            unverbindlichen Information und Orientierung. Sie stellen keine steuerliche oder rechtliche
            Beratung im Sinne des Steuerberatungsgesetzes (StBerG) oder Rechtsdienstleistungsgesetzes (RDG) dar.
          </p>
        </div>
      </div>
    </div>
  );
}
