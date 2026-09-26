import { Metadata } from "next";
import Link from "next/link";
import { Scale, ArrowLeft, Mail, Phone, MapPin, Building2 } from "lucide-react";
import { legalConfig } from "@/lib/config/legal";
import { LegalTodoNotice } from "@/components/legal/LegalTodoNotice";

export const metadata: Metadata = {
  title: `Impressum – ${legalConfig.siteName}`,
  description: "Gesetzliche Anbieterkennzeichnung gemäß § 5 DDG / § 18 MStV.",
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

        {/* Visual TODO notice for site administrators */}
        <LegalTodoNotice pageName="Impressum" />

        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs prose prose-slate max-w-none">
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Scale className="h-4 w-4" />
            <span>Rechtliche Angaben</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-6">Impressum</h1>

          <h2 className="text-lg font-bold text-slate-900 mt-6">
            Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)
          </h2>
          <div className="not-prose rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm text-slate-700">
            <div className="flex items-start gap-2.5">
              <Building2 className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-bold text-slate-900">{legalConfig.companyName}</p>
                {legalConfig.representative && (
                  <p className="text-xs text-slate-600 mt-0.5">
                    Vertreten durch: {legalConfig.representative}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2.5 pt-1">
              <MapPin className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
              <div>
                <p>{legalConfig.street}</p>
                <p>{legalConfig.city}</p>
                <p>{legalConfig.country}</p>
              </div>
            </div>
          </div>

          <h2 className="text-lg font-bold text-slate-900 mt-6">Kontakt</h2>
          <div className="not-prose rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2 text-sm text-slate-700">
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-slate-400 shrink-0" />
              <span>
                E-Mail:{" "}
                <a
                  href={`mailto:${legalConfig.email}`}
                  className="font-medium text-emerald-700 hover:underline"
                >
                  {legalConfig.email}
                </a>
              </span>
            </div>
            {legalConfig.phone && (
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-slate-400 shrink-0" />
                <span>Telefon: {legalConfig.phone}</span>
              </div>
            )}
            <div className="text-xs text-slate-500 pt-1">
              Website: {legalConfig.siteUrl}
            </div>
          </div>

          {(legalConfig.registerCourt || legalConfig.vatId) && (
            <>
              <h2 className="text-lg font-bold text-slate-900 mt-6">Register &amp; Steuern</h2>
              <div className="not-prose rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5 text-sm text-slate-700">
                {legalConfig.registerCourt && (
                  <p>
                    <strong>Registergericht:</strong> {legalConfig.registerCourt}
                  </p>
                )}
                {legalConfig.registerNumber && (
                  <p>
                    <strong>Registernummer:</strong> {legalConfig.registerNumber}
                  </p>
                )}
                {legalConfig.vatId && (
                  <p>
                    <strong>Umsatzsteuer-Identifikationsnummer (USt-IdNr.):</strong>{" "}
                    {legalConfig.vatId}
                  </p>
                )}
              </div>
            </>
          )}

          <h2 className="text-lg font-bold text-slate-900 mt-6">
            Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
          </h2>
          <p className="text-sm text-slate-600">
            {legalConfig.contentResponsible}
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">Haftung für Inhalte</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den
            allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht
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
