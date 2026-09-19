"use client";

import { useMemo } from "react";
import { formatEuro, formatPercent } from "@/lib/utils";

interface DeductionPieChartProps {
  netto: number;
  steuern: number;
  abgaben: number;
  brutto: number;
  zeitraumLabel?: "Monat" | "Jahr";
}

export function DeductionPieChart({
  netto,
  steuern,
  abgaben,
  brutto,
  zeitraumLabel = "Monat",
}: DeductionPieChartProps) {
  const chartData = useMemo(() => {
    if (brutto <= 0) {
      return {
        nettoPercent: 0,
        steuernPercent: 0,
        abgabenPercent: 0,
        nettoOffset: 0,
        steuernOffset: 0,
        abgabenOffset: 0,
      };
    }

    const nettoP = (netto / brutto) * 100;
    const steuernP = (steuern / brutto) * 100;
    const abgabenP = (abgaben / brutto) * 100;

    // Circumference for r=40 is 2 * PI * 40 = 251.327
    const c = 2 * Math.PI * 40;

    const nettoStroke = (nettoP / 100) * c;
    const steuernStroke = (steuernP / 100) * c;
    const abgabenStroke = (abgabenP / 100) * c;

    return {
      nettoPercent: nettoP,
      steuernPercent: steuernP,
      abgabenPercent: abgabenP,
      circumference: c,
      nettoStroke,
      steuernStroke,
      abgabenStroke,
    };
  }, [netto, steuern, abgaben, brutto]);

  const c = chartData.circumference || 251.327;
  const nettoDash = `${chartData.nettoStroke || 0} ${c}`;
  const steuernDash = `${chartData.steuernStroke || 0} ${c}`;
  const abgabenDash = `${chartData.abgabenStroke || 0} ${c}`;

  const steuernOffset = -(chartData.nettoStroke || 0);
  const abgabenOffset = -((chartData.nettoStroke || 0) + (chartData.steuernStroke || 0));

  return (
    <div className="rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-100 pb-3">
        <div>
          <h4 className="text-base sm:text-lg font-bold text-slate-900">Gehaltsverteilung</h4>
          <p className="text-xs text-slate-500">Prozentuale Aufteilung ({zeitraumLabel})</p>
        </div>
        <span className="self-start sm:self-auto rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
          Brutto: {formatEuro(brutto)}
        </span>
      </div>

      <div className="mt-5 flex flex-col md:flex-row items-center justify-center gap-6 sm:gap-8">
        {/* SVG Donut */}
        <div className="relative flex h-40 w-40 sm:h-48 sm:w-48 shrink-0 items-center justify-center">
          <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
            {/* Background ring */}
            <circle
              cx="50"
              cy="50"
              r="40"
              className="text-slate-100 stroke-current"
              strokeWidth="14"
              fill="transparent"
            />

            {/* Netto slice (Emerald) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              strokeWidth="14"
              className="text-emerald-500 stroke-current transition-all duration-500"
              strokeDasharray={nettoDash}
              strokeDashoffset="0"
            />

            {/* Steuern slice (Rose) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              strokeWidth="14"
              className="text-rose-500 stroke-current transition-all duration-500"
              strokeDasharray={steuernDash}
              strokeDashoffset={steuernOffset}
            />

            {/* Sozialabgaben slice (Blue) */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              strokeWidth="14"
              className="text-blue-500 stroke-current transition-all duration-500"
              strokeDasharray={abgabenDash}
              strokeDashoffset={abgabenOffset}
            />
          </svg>

          {/* Center text */}
          <div className="absolute flex flex-col items-center justify-center text-center px-1">
            <span className="text-[10px] sm:text-[11px] font-medium text-slate-500">Dein Netto</span>
            <span className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
              {formatPercent(chartData.nettoPercent, 1)}
            </span>
            <span className="text-[9px] sm:text-[10px] text-emerald-700 font-semibold">vom Brutto</span>
          </div>
        </div>

        {/* Legend Cards */}
        <div className="flex-1 w-full space-y-2.5 sm:space-y-3">
          {/* Netto */}
          <div className="flex items-center justify-between rounded-xl bg-emerald-50/80 p-2.5 sm:p-3 border border-emerald-100">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-500 shrink-0"></span>
              <div>
                <p className="text-xs font-bold text-emerald-950">Netto-Auszahlung</p>
                <p className="text-[10px] sm:text-[11px] text-emerald-700">
                  {formatPercent(chartData.nettoPercent, 1)} vom Bruttolohn
                </p>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-extrabold text-emerald-900 whitespace-nowrap">
              {formatEuro(netto)}
            </span>
          </div>

          {/* Steuern */}
          <div className="flex items-center justify-between rounded-xl bg-rose-50/80 p-2.5 sm:p-3 border border-rose-100">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-rose-500 shrink-0"></span>
              <div>
                <p className="text-xs font-bold text-rose-950">Steuerlast (LSt, Soli, KiSt)</p>
                <p className="text-[10px] sm:text-[11px] text-rose-700">
                  {formatPercent(chartData.steuernPercent, 1)} vom Bruttolohn
                </p>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-extrabold text-rose-900 whitespace-nowrap">
              {formatEuro(steuern)}
            </span>
          </div>

          {/* Sozialabgaben */}
          <div className="flex items-center justify-between rounded-xl bg-blue-50/80 p-2.5 sm:p-3 border border-blue-100">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-blue-500 shrink-0"></span>
              <div>
                <p className="text-xs font-bold text-blue-950">Sozialabgaben (KV, PV, RV, AV)</p>
                <p className="text-[10px] sm:text-[11px] text-blue-700">
                  {formatPercent(chartData.abgabenPercent, 1)} vom Bruttolohn
                </p>
              </div>
            </div>
            <span className="text-xs sm:text-sm font-extrabold text-blue-900 whitespace-nowrap">
              {formatEuro(abgaben)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
