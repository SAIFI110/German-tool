import { AlertTriangle, Info } from "lucide-react";
import { legalConfig } from "@/lib/config/legal";

export function LegalTodoNotice({ pageName }: { pageName: "Impressum" | "Datenschutz" }) {
  if (legalConfig.isConfigured) {
    return null;
  }

  return (
    <div className="mb-8 rounded-2xl border-2 border-amber-300 bg-amber-50/80 p-5 sm:p-6 text-amber-950 shadow-xs not-prose">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <div className="space-y-2 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm sm:text-base font-bold text-amber-950">
              TODO vor Live-Gang: Betreiberdaten konfigurieren
            </h2>
            <span className="rounded-full bg-amber-200/90 px-2.5 py-0.5 text-[11px] font-bold text-amber-900 uppercase tracking-wide">
              {pageName}-Vorlage
            </span>
          </div>

          <p className="text-xs sm:text-sm text-amber-900/90 leading-relaxed">
            Auf dieser Seite sind derzeit <strong>Musterdaten</strong> hinterlegt. Gemäß § 5 DDG (ehem. TMG) und DSGVO müssen für den deutschen Rechtsraum die tatsächlichen Betreiberdaten (Name, Anschrift, E-Mail) angegeben werden.
          </p>

          <div className="mt-3 rounded-xl bg-white/90 border border-amber-200 p-3 sm:p-4 text-xs font-mono text-slate-800 space-y-1.5 overflow-x-auto">
            <div className="flex items-center gap-1.5 text-slate-500 font-sans font-semibold text-[11px] uppercase tracking-wider mb-1">
              <Info className="h-3.5 w-3.5" />
              <span>In .env.local oder Umgebungsvariablen setzen:</span>
            </div>
            <div><span className="text-emerald-700">NEXT_PUBLIC_LEGAL_COMPANY_NAME</span>=&quot;Deine Firma GmbH&quot;</div>
            <div><span className="text-emerald-700">NEXT_PUBLIC_LEGAL_REPRESENTATIVE</span>=&quot;Vorname Nachname&quot;</div>
            <div><span className="text-emerald-700">NEXT_PUBLIC_LEGAL_STREET</span>=&quot;Musterstraße 123&quot;</div>
            <div><span className="text-emerald-700">NEXT_PUBLIC_LEGAL_CITY</span>=&quot;10115 Berlin&quot;</div>
            <div><span className="text-emerald-700">NEXT_PUBLIC_LEGAL_EMAIL</span>=&quot;kontakt@deine-domain.de&quot;</div>
            <div><span className="text-emerald-700">NEXT_PUBLIC_LEGAL_PHONE</span>=&quot;+49 30 12345678&quot;</div>
          </div>
          <p className="text-[11px] text-amber-800 pt-1">
            Sobald diese Werte in <code className="bg-amber-100 px-1 py-0.5 rounded font-mono text-amber-900">.env.local</code> hinterlegt oder direkt in <code className="bg-amber-100 px-1 py-0.5 rounded font-mono text-amber-900">src/lib/config/legal.ts</code> angepasst werden, wird dieser Hinweis automatisch ausgeblendet.
          </p>
        </div>
      </div>
    </div>
  );
}
