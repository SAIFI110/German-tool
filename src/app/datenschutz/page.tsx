import { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, ArrowLeft, Building2, MapPin, Mail } from "lucide-react";
import { legalConfig } from "@/lib/config/legal";
import { LegalTodoNotice } from "@/components/legal/LegalTodoNotice";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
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

        {/* Visual TODO notice for site administrators */}
        <LegalTodoNotice pageName="Datenschutz" />

        <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs prose prose-slate max-w-none">
          <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="h-4 w-4" />
            <span>Datenschutz &amp; Privatsphäre</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-6">
            Datenschutzerklärung (DSGVO)
          </h1>

          <div className="rounded-2xl bg-emerald-50/80 p-5 border border-emerald-200/80 text-xs sm:text-sm text-emerald-950 mb-6 not-prose space-y-1.5">
            <div className="font-bold flex items-center gap-2 text-emerald-900">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span>Rechner laufen im Browser</span>
            </div>
            <p className="text-emerald-900/90 leading-relaxed text-xs">
              Alle Berechnungen (z.&nbsp;B. Brutto-Netto, Firmenwagen, Kündigungsfristen) finden
              ausschließlich lokal im Arbeitsspeicher Ihres Endgeräts statt. Ihre Gehaltsangaben,
              Steuerklassen und Familienverhältnisse werden weder serverseitig gespeichert, noch in
              URL-Parametern übertragen oder unverschlüsselt persistiert.
            </p>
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

            <div className="flex items-center gap-2.5 pt-1">
              <Mail className="h-4 w-4 text-slate-400 shrink-0" />
              <span>
                Datenschutz-Kontakt:{" "}
                <a
                  href={`mailto:${legalConfig.privacyEmail}`}
                  className="font-medium text-emerald-700 hover:underline"
                >
                  {legalConfig.privacyEmail}
                </a>
              </span>
            </div>
          </div>

          <h2 className="text-lg font-bold text-slate-900 mt-6">
            3. Datenerfassung auf dieser Website
          </h2>
          <h3 className="text-sm font-bold text-slate-800 mt-3">Rechner-Eingaben &amp; Formulare</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Die von Ihnen in die Rechner (z.&nbsp;B. Brutto-Netto-Rechner, Kündigungsschreiben-Generator)
            eingegebenen Werte verbleiben strikt im temporären Arbeitsspeicher (React State) Ihres Webbrowsers.
            Es erfolgt keine Übermittlung dieser Daten an unsere Webserver und keine Speicherung in persistenten
            Browser-Datenbanken (wie IndexedDB oder unverschlüsseltem LocalStorage).
          </p>

          <h3 className="text-sm font-bold text-slate-800 mt-3">Server-Log-Dateien</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Der Hosting-Provider dieser Seiten erhebt und speichert automatisch Informationen in so genannten
            Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt (Browsertyp, Betriebssystem,
            Referrer URL, Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage). Eine Zusammenführung
            dieser Daten mit anderen Datenquellen wird nicht vorgenommen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">
            4. Cookies &amp; Externe Partner
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Auf unserer Website können Partnerprogramme und Affiliate-Links (z.&nbsp;B. FinanceAds, Awin)
            eingebunden sein. Wenn Sie auf einen solchen Link klicken, werden Sie zum Anbieter weitergeleitet.
            Dabei können Cookies zur Abrechnung der Vermittlung gesetzt werden. Rechtsgrundlage ist Art. 6 Abs. 1
            lit. a bzw. lit. f DSGVO in Verbindung mit Ihrer Auswahl im Cookie-Einwilligungsbanner.
          </p>

          <h3 className="text-sm font-bold text-slate-800 mt-3">Werbung über Google AdSense</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Diese Website kann Werbung über Google AdSense anzeigen. Anbieter ist für Nutzer im Europäischen
            Wirtschaftsraum die Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland. Das
            AdSense-Skript wird erst geladen, nachdem Sie im Cookie-Banner „Alle akzeptieren“ gewählt haben.
            Ohne diese Einwilligung wird keine Verbindung zu Google-Werbediensten aufgebaut und es werden keine
            Werbe-Cookies gesetzt. Nach Ihrer Einwilligung kann Google Cookies oder ähnliche Technologien
            verwenden, um Anzeigen auszuliefern und auszuwerten; dabei können Daten wie Ihre IP-Adresse an
            Google übermittelt und auch in den USA verarbeitet werden. Google LLC ist nach dem EU-US Data Privacy
            Framework zertifiziert. Rechtsgrundlage ist Ihre Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und
            § 25 Abs. 1 TDDDG. Weitere Informationen finden Sie in der Datenschutzerklärung von Google unter
            policies.google.com/privacy.
          </p>

          <h3 className="text-sm font-bold text-slate-800 mt-3">Ihre Cookie-Auswahl</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Ihre Auswahl im Cookie-Banner wird im lokalen Speicher (LocalStorage) Ihres Browsers gespeichert,
            damit wir Sie nicht bei jedem Besuch erneut fragen. Diese Speicherung ist technisch erforderlich
            (§ 25 Abs. 2 Nr. 2 TDDDG). Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft
            widerrufen, indem Sie unten auf der Seite „Cookie-Einstellungen“ öffnen und „Nur essenzielle“ wählen.
          </p>

          <h2 className="text-lg font-bold text-slate-900 mt-6">5. Ihre Rechte als betroffene Person</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen
            Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf
            Berichtigung oder Löschung dieser Daten nach Art. 15–20 DSGVO. Wenden Sie sich hierzu jederzeit an
            die oben genannte Kontaktadresse.
          </p>
        </div>
      </div>
    </div>
  );
}
