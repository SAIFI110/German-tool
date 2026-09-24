"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Sparkles } from "lucide-react";
import { calculateBruttoNetto } from "@/lib/calculations/germanTax2026";
import { formatEuro, formatPercent } from "@/lib/utils";

const QUICK_PRESETS = [
  { label: "2.800 €", value: 2800 },
  { label: "3.800 €", value: 3800 },
  { label: "4.800 €", value: 4800 },
  { label: "6.500 €", value: 6500 },
];

export function LiveHeroCalculator() {
  const [brutto, setBrutto] = useState<number>(4200);

  const result = useMemo(() => {
    return calculateBruttoNetto({
      bruttoBetrag: brutto,
      zeitraum: "monat",
      steuerklasse: 1,
      bundesland: "Nordrhein-Westfalen",
      kirchensteuer: false,
      hatKinder: false,
      kinderAnzahl: 0,
      alter: 30,
      krankenversicherung: "gesetzlich",
      kvZusatzbeitrag: 2.5,
      pkvMonatsbeitrag: 0,
      pkvArbeitgeberzuschuss: true,
      steuerfreibetragMonat: 0,
      jahr: 2026,
    });
  }, [brutto]);

  const nettoPct = brutto > 0 ? Math.max(0, Math.min(100, (result.nettoMonat / brutto) * 100)) : 0;
  const steuernPct = brutto > 0 ? Math.max(0, Math.min(100, (result.steuernMonat.gesamtSteuern / brutto) * 100)) : 0;
  const abgabenPct = brutto > 0 ? Math.max(0, Math.min(100, (result.sozialabgabenMonat.gesamtAN / brutto) * 100)) : 0;

  return (
    <div className="relative mx-auto w-full max-w-lg rounded-3xl border border-emerald-200/80 bg-white/95 p-5 sm:p-7 shadow-2xl shadow-emerald-950/10 backdrop-blur-xl ring-1 ring-emerald-500/20">
      {/* Header with live indicator */}
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <Calculator className="h-4 w-4" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900 block">
              Live Netto-Vorschau
            </span>
            <span className="text-[10px] text-slate-500 block">Steuerklasse 1 • BMF 2026</span>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Echtzeit-Berechnung</span>
        </div>
      </div>

      {/* Salary Slider & Input */}
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="hero-salary-slider" className="text-xs font-semibold text-slate-600">
            Monatliches Brutto
          </label>
          <span className="font-mono text-sm font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-lg shadow-2xs">
            {formatEuro(brutto, 0)}
          </span>
        </div>

        <input
          id="hero-salary-slider"
          type="range"
          min="1200"
          max="10000"
          step="50"
          value={brutto}
          onChange={(e) => setBrutto(Number(e.target.value))}
          className="w-full accent-emerald-600 cursor-pointer"
        />

        {/* Preset Chips */}
        <div className="flex items-center justify-between gap-1.5 pt-1">
          {QUICK_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => setBrutto(preset.value)}
              className={`flex-1 rounded-lg py-1 px-1.5 text-[11px] font-bold transition-all duration-150 active:scale-95 text-center ${
                brutto === preset.value
                  ? "bg-emerald-700 text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/80"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Netto KPI Display */}
      <div className="mt-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-4 text-white shadow-lg space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-300">
          <span className="uppercase tracking-wider font-semibold">Geschätztes Netto</span>
          <span className="rounded-full bg-emerald-400/20 border border-emerald-400/30 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
            {formatPercent(result.nettoQuoteProzent, 0)} Nettoquote
          </span>
        </div>

        <div className="flex items-baseline gap-1.5">
          <span className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            {formatEuro(result.nettoMonat)}
          </span>
          <span className="text-xs font-semibold text-slate-400">/ Monat</span>
        </div>

        {/* Visual Distribution Bar */}
        <div className="space-y-1.5 pt-1">
          <div className="h-2 w-full rounded-full bg-slate-800 flex overflow-hidden gap-0.5">
            <div
              style={{ width: `${nettoPct}%` }}
              className="bg-emerald-500 rounded-l-full transition-all duration-200"
              title={`Netto: ${formatEuro(result.nettoMonat, 0)}`}
            />
            <div
              style={{ width: `${steuernPct}%` }}
              className="bg-rose-500 transition-all duration-200"
              title={`Steuern: ${formatEuro(result.steuernMonat.gesamtSteuern, 0)}`}
            />
            <div
              style={{ width: `${abgabenPct}%` }}
              className="bg-indigo-500 rounded-r-full transition-all duration-200"
              title={`Abgaben: ${formatEuro(result.sozialabgabenMonat.gesamtAN, 0)}`}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 pt-0.5">
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
              <span>Steuern: -{formatEuro(result.steuernMonat.gesamtSteuern, 0)}</span>
            </span>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
              <span>Abgaben: -{formatEuro(result.sozialabgabenMonat.gesamtAN, 0)}</span>
            </span>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="mt-4">
        <Link
          href={`/brutto-netto-rechner?brutto=${brutto}`}
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 py-3 px-4 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-700/25 transition-all duration-200 active:scale-98"
        >
          <Sparkles className="h-4 w-4" />
          <span>Vollständige Abrechnung berechnen</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
