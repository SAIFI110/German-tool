"use client";

import { useState } from "react";
import { CalculationResult } from "@/lib/types/calculator";
import { formatEuro } from "@/lib/utils";
import { Printer, Copy, Check, Info } from "lucide-react";

interface TaxBreakdownTableProps {
  result: CalculationResult;
}

export function TaxBreakdownTable({ result }: TaxBreakdownTableProps) {
  const [copied, setCopied] = useState(false);
  const [mobileView, setMobileView] = useState<"beide" | "monat" | "jahr">("monat");

  const handleCopySummary = () => {
    const text = `Gehaltsabrechnung 2026:
Brutto (Monat): ${formatEuro(result.bruttoMonat)}
Netto (Monat): ${formatEuro(result.nettoMonat)}
Steuern: ${formatEuro(result.steuernMonat.gesamtSteuern)}
Sozialabgaben: ${formatEuro(result.sozialabgabenMonat.gesamtAN)}
Arbeitgeberkosten: ${formatEuro(result.arbeitgeberKostenMonat)}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const showMonat = mobileView === "beide" || mobileView === "monat";
  const showJahr = mobileView === "beide" || mobileView === "jahr";

  return (
    <div className="rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs">
      {/* Table Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Detaillierte Gehaltsabrechnung 2026
          </h3>
          <p className="text-xs text-slate-500">
            Übersicht aller Steuern, Pflichtabgaben und Nettoeinkommen
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopySummary}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Kopiert!" : "Kopieren"}</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Drucken</span>
          </button>
        </div>
      </div>

      {/* Mobile view switch (Monat / Jahr / Beide) */}
      <div className="mt-3 sm:hidden flex items-center justify-between bg-slate-100 p-1 rounded-xl text-xs font-semibold">
        <span className="text-[11px] text-slate-500 pl-2">Ansicht:</span>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setMobileView("monat")}
            className={`px-3 py-1 rounded-lg transition-all ${
              mobileView === "monat"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Monat
          </button>
          <button
            type="button"
            onClick={() => setMobileView("jahr")}
            className={`px-3 py-1 rounded-lg transition-all ${
              mobileView === "jahr"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Jahr
          </button>
          <button
            type="button"
            onClick={() => setMobileView("beide")}
            className={`px-2.5 py-1 rounded-lg transition-all ${
              mobileView === "beide"
                ? "bg-white text-slate-900 shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Beide
          </button>
        </div>
      </div>

      {/* Table container with smooth scroll */}
      <div className="mt-3 overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
        <table
          className={`w-full text-left text-xs sm:text-sm ${
            mobileView === "beide" ? "min-w-[460px]" : "min-w-full"
          }`}
        >
          <thead>
            <tr className="border-b border-slate-200 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-500">
              <th className="py-2.5 sm:py-3 px-2 sm:px-3">Posten / Abzug</th>
              {showMonat && (
                <th className="py-2.5 sm:py-3 px-2 sm:px-3 text-right whitespace-nowrap">
                  Monat
                </th>
              )}
              {showJahr && (
                <th className="py-2.5 sm:py-3 px-2 sm:px-3 text-right whitespace-nowrap">
                  Jahr
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-medium">
            {/* Bruttolohn */}
            <tr className="bg-slate-50/80 font-bold text-slate-900">
              <td className="py-3 px-2 sm:px-3 text-sm sm:text-base">Bruttolohn</td>
              {showMonat && (
                <td className="py-3 px-2 sm:px-3 text-right text-sm sm:text-base text-slate-950 whitespace-nowrap">
                  {formatEuro(result.bruttoMonat)}
                </td>
              )}
              {showJahr && (
                <td className="py-3 px-2 sm:px-3 text-right text-sm sm:text-base text-slate-950 whitespace-nowrap">
                  {formatEuro(result.bruttoJahr)}
                </td>
              )}
            </tr>

            {/* Steuern Header */}
            <tr className="bg-rose-50/40 text-rose-950 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              <td colSpan={1 + (showMonat ? 1 : 0) + (showJahr ? 1 : 0)} className="py-1.5 px-2 sm:px-3">
                Steuerabzüge (Finanzamt)
              </td>
            </tr>
            <tr className="text-slate-700 hover:bg-slate-50/50">
              <td className="py-2 sm:py-2.5 px-2 sm:px-3 sm:pl-6">Lohnsteuer</td>
              {showMonat && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-rose-700 whitespace-nowrap">
                  - {formatEuro(result.steuernMonat.lohnsteuer)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-rose-700 whitespace-nowrap">
                  - {formatEuro(result.steuernJahr.lohnsteuer)}
                </td>
              )}
            </tr>
            <tr className="text-slate-700 hover:bg-slate-50/50">
              <td className="py-2 sm:py-2.5 px-2 sm:px-3 sm:pl-6">Solidaritätszuschlag</td>
              {showMonat && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-rose-700 whitespace-nowrap">
                  - {formatEuro(result.steuernMonat.solidaritaetszuschlag)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-rose-700 whitespace-nowrap">
                  - {formatEuro(result.steuernJahr.solidaritaetszuschlag)}
                </td>
              )}
            </tr>
            <tr className="text-slate-700 hover:bg-slate-50/50">
              <td className="py-2 sm:py-2.5 px-2 sm:px-3 sm:pl-6">Kirchensteuer</td>
              {showMonat && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-rose-700 whitespace-nowrap">
                  - {formatEuro(result.steuernMonat.kirchensteuer)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-rose-700 whitespace-nowrap">
                  - {formatEuro(result.steuernJahr.kirchensteuer)}
                </td>
              )}
            </tr>
            <tr className="font-semibold text-rose-900 bg-rose-50/20">
              <td className="py-2 sm:py-2.5 px-2 sm:px-3">Summe Steuern</td>
              {showMonat && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right whitespace-nowrap">
                  - {formatEuro(result.steuernMonat.gesamtSteuern)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right whitespace-nowrap">
                  - {formatEuro(result.steuernJahr.gesamtSteuern)}
                </td>
              )}
            </tr>

            {/* Sozialabgaben Header */}
            <tr className="bg-blue-50/40 text-blue-950 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              <td colSpan={1 + (showMonat ? 1 : 0) + (showJahr ? 1 : 0)} className="py-1.5 px-2 sm:px-3">
                Sozialversicherungsabgaben (Arbeitnehmeranteil)
              </td>
            </tr>
            <tr className="text-slate-700 hover:bg-slate-50/50">
              <td className="py-2 sm:py-2.5 px-2 sm:px-3 sm:pl-6">Rentenversicherung (9,3%)</td>
              {showMonat && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-blue-700 whitespace-nowrap">
                  - {formatEuro(result.sozialabgabenMonat.rentenversicherung)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-blue-700 whitespace-nowrap">
                  - {formatEuro(result.sozialabgabenJahr.rentenversicherung)}
                </td>
              )}
            </tr>
            <tr className="text-slate-700 hover:bg-slate-50/50">
              <td className="py-2 sm:py-2.5 px-2 sm:px-3 sm:pl-6">Arbeitslosenversicherung (1,3%)</td>
              {showMonat && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-blue-700 whitespace-nowrap">
                  - {formatEuro(result.sozialabgabenMonat.arbeitslosenversicherung)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-blue-700 whitespace-nowrap">
                  - {formatEuro(result.sozialabgabenJahr.arbeitslosenversicherung)}
                </td>
              )}
            </tr>
            <tr className="text-slate-700 hover:bg-slate-50/50">
              <td className="py-2 sm:py-2.5 px-2 sm:px-3 sm:pl-6">
                Krankenversicherung <span className="text-[10px] text-slate-500 hidden sm:inline">(7,3% + Zusatz)</span>
              </td>
              {showMonat && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-blue-700 whitespace-nowrap">
                  - {formatEuro(result.sozialabgabenMonat.krankenversicherung)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-blue-700 whitespace-nowrap">
                  - {formatEuro(result.sozialabgabenJahr.krankenversicherung)}
                </td>
              )}
            </tr>
            <tr className="text-slate-700 hover:bg-slate-50/50">
              <td className="py-2 sm:py-2.5 px-2 sm:px-3 sm:pl-6">Pflegeversicherung</td>
              {showMonat && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-blue-700 whitespace-nowrap">
                  - {formatEuro(result.sozialabgabenMonat.pflegeversicherung)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-blue-700 whitespace-nowrap">
                  - {formatEuro(result.sozialabgabenJahr.pflegeversicherung)}
                </td>
              )}
            </tr>
            <tr className="font-semibold text-blue-900 bg-blue-50/20">
              <td className="py-2 sm:py-2.5 px-2 sm:px-3">Summe Sozialabgaben (AN)</td>
              {showMonat && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right whitespace-nowrap">
                  - {formatEuro(result.sozialabgabenMonat.gesamtAN)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right whitespace-nowrap">
                  - {formatEuro(result.sozialabgabenJahr.gesamtAN)}
                </td>
              )}
            </tr>

            {/* Total deductions */}
            <tr className="text-slate-600 font-semibold bg-slate-50">
              <td className="py-2 sm:py-2.5 px-2 sm:px-3">Gesamtabzüge</td>
              {showMonat && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-rose-800 whitespace-nowrap">
                  - {formatEuro(result.abzuegeGesamtMonat)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-right text-rose-800 whitespace-nowrap">
                  - {formatEuro(result.abzuegeGesamtJahr)}
                </td>
              )}
            </tr>

            {/* Netto Highlight */}
            <tr className="border-t-2 border-b-2 border-emerald-500 bg-emerald-50/90 font-extrabold text-emerald-950">
              <td className="py-3 sm:py-4 px-2 sm:px-3 text-base sm:text-lg">
                Nettogehalt
              </td>
              {showMonat && (
                <td className="py-3 sm:py-4 px-2 sm:px-3 text-right text-lg sm:text-xl text-emerald-700 whitespace-nowrap">
                  {formatEuro(result.nettoMonat)}
                </td>
              )}
              {showJahr && (
                <td className="py-3 sm:py-4 px-2 sm:px-3 text-right text-lg sm:text-xl text-emerald-700 whitespace-nowrap">
                  {formatEuro(result.nettoJahr)}
                </td>
              )}
            </tr>

            {/* Employer costs section */}
            <tr className="bg-slate-100/60 text-slate-800 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              <td colSpan={1 + (showMonat ? 1 : 0) + (showJahr ? 1 : 0)} className="py-1.5 px-2 sm:px-3">
                Arbeitgeberbelastung (Arbeitgeberbrutto)
              </td>
            </tr>
            <tr className="text-slate-600 text-xs">
              <td className="py-2 px-2 sm:px-3 sm:pl-6">Arbeitgeberanteile SV</td>
              {showMonat && (
                <td className="py-2 px-2 sm:px-3 text-right whitespace-nowrap">
                  + {formatEuro(result.sozialabgabenMonat.gesamtAG)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 px-2 sm:px-3 text-right whitespace-nowrap">
                  + {formatEuro(result.sozialabgabenJahr.gesamtAG)}
                </td>
              )}
            </tr>
            <tr className="text-slate-800 font-semibold text-xs">
              <td className="py-2 px-2 sm:px-3 sm:pl-6">Gesamter Personalaufwand AG</td>
              {showMonat && (
                <td className="py-2 px-2 sm:px-3 text-right font-bold text-slate-900 whitespace-nowrap">
                  {formatEuro(result.arbeitgeberKostenMonat)}
                </td>
              )}
              {showJahr && (
                <td className="py-2 px-2 sm:px-3 text-right font-bold text-slate-900 whitespace-nowrap">
                  {formatEuro(result.arbeitgeberKostenJahr)}
                </td>
              )}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex items-start gap-2 text-[11px] sm:text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
        <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
        <span>
          Berechnungsgrundlage: Einkommensteuertarif 2026 (§ 32a EStG), Vorsorgepauschale (§ 39b EStG) und Beitragssätze der Sozialversicherung 2026. Näherungswerte, keine Steuerberatung.
        </span>
      </div>
    </div>
  );
}
