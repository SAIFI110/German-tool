import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Datenschutzerklärung (DSGVO) – Gehalt & Karriere Tools",
  description: "Informationen zur Datenverarbeitung und zum Schutz Ihrer Privatsphäre nach der DSGVO.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function DatenschutzPage() {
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
            <ShieldCheck className="h-4 w-4" />
            <span>Datenschutz &amp; Privatsphäre</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-6">
            Datenschutzerklärung (DSGVO)
          </h1>

          <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-200 text-xs text-emerald-900 mb-6 not-prose">
            <strong>Wichtigster Grundsatz:</strong> Alle Gehaltsberechnungen auf unseren Webseiten finden
            zu 100 % in deinem Browser (Client-Side) statt. Wir übertragen dein Gehalt, deine Steuerklasse
            oder deine persönlichen Parameter niemals an unsere Server.
          </div>

          <h2 className="text-lg font-bold text-slate-900 mt-6">1. Datenschutz auf einen Blick</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten
            passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie
            persönlich identifiziert werden können.
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">
            2. Verantwortliche Stelle für die Datenverarbeitung
          </h2>
          <p className="text-sm text-slate-600">
            Gehalt &amp; Karriere Tools Hub<br />
            Musterstraße 123, 10115 Berlin, Deutschland<br />
            E-Mail: datenschutz@gehalt-karriere-tools.de
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">
            3. Datenerfassung auf dieser Website
          </h2>
          <h3 className="text-sm font-bold text-slate-800 mt-3">Rechner-Eingaben</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Die von Ihnen in die Berechnungsformulare (z.B. Brutto-Netto-Rechner) eingegebenen Daten werden
            ausschließlich lokal im Arbeitsspeicher Ihres Endgerätes verarbeitet. Es erfolgt zu keinem
            Zeitpunkt eine serverseitige Speicherung, Profilbildung oder Übertragung an Dritte.
          </p>

          <h3 className="text-sm font-bold text-slate-800 mt-3">Server-Log-Dateien</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Der Provider der Seiten erhebt und speichert automatisch Informationen in so genannten
            Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt (Browsertyp, Betriebssystem,
            Referrer URL, Uhrzeit der Serveranfrage). Eine Zusammenführung dieser Daten mit anderen
            Datenquellen wird nicht vorgenommen. Grundlage ist Art. 6 Abs. 1 lit. f DSGVO.
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">
            4. Cookies &amp; Werbepartner (Affiliate-Links)
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Auf unserer Website binden wir Partnerprogramme (Affiliate-Netzwerke wie FinanceAds, Awin) ein.
            Wenn Sie auf einen unserer Empfehlungs-Links klicken, werden Sie auf die Seite des Anbieters
            weitergeleitet. Dabei können Cookies gesetzt werden, um nachzuvollziehen, dass Sie über unsere
            Seite gekommen sind. Die Rechtsgrundlage hierfür ist Art. 6 Abs. 1 lit. f DSGVO bzw. Ihre
            Einwilligung über unser Cookie-Consent-Banner (Art. 6 Abs. 1 lit. a DSGVO).
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">5. Ihre Rechte als betroffene Person</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten
            personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie
            ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Hierzu können Sie sich jederzeit
            an uns wenden.
          </p>
        </div>
      </div>
    </div>
  );
}
