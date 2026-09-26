"use client";

import { useState, useMemo } from "react";
import {
  BruttoNettoInput,
  Steuerklasse,
  Bundesland,
  KrankenversicherungType,
  Abrechnungszeitraum,
  CalculationResult,
} from "@/lib/types/calculator";
import { calculateBruttoNetto } from "@/lib/calculations/germanTax2026";
import { formatEuro, formatPercent } from "@/lib/utils";
import { DeductionPieChart } from "./DeductionPieChart";
import { TaxBreakdownTable } from "./TaxBreakdownTable";
import {
  RotateCcw,
  Euro,
  FileText,
  ChevronDown,
  ArrowDown,
} from "lucide-react";

const BUNDESLAENDER: Bundesland[] = [
  "Baden-Württemberg",
  "Bayern",
  "Berlin",
  "Brandenburg",
  "Bremen",
  "Hamburg",
  "Hessen",
  "Mecklenburg-Vorpommern",
  "Niedersachsen",
  "Nordrhein-Westfalen",
  "Rheinland-Pfalz",
  "Saarland",
  "Sachsen",
  "Sachsen-Anhalt",
  "Schleswig-Holstein",
  "Thüringen",
];

const PRESETS = [
  { label: "2.200 €", amount: 2200 },
  { label: "3.200 €", amount: 3200 },
  { label: "4.150 €", amount: 4150 },
  { label: "5.600 €", amount: 5600 },
  { label: "7.800 €", amount: 7800 },
];

const STEUERKLASSEN_INFOS: Record<Steuerklasse, string> = {
  1: "Klasse 1: Ledig, getrennt oder kinderlos",
  2: "Klasse 2: Alleinerziehend mit Entlastungsbetrag",
  3: "Klasse 3: Verheiratet (Höherverdiener)",
  4: "Klasse 4: Verheiratet (gleiches Einkommen)",
  5: "Klasse 5: Verheiratet (Geringerverdiener)",
  6: "Klasse 6: Zweitjob / Nebenbeschäftigung",
};

function VisualBreakdownBar({
  netto,
  steuern,
  abgaben,
  brutto,
}: {
  netto: number;
  steuern: number;
  abgaben: number;
  brutto: number;
}) {
  const nettoPct = brutto > 0 ? Math.max(0, Math.min(100, (netto / brutto) * 100)) : 0;
  const steuernPct = brutto > 0 ? Math.max(0, Math.min(100, (steuern / brutto) * 100)) : 0;
  const abgabenPct = brutto > 0 ? Math.max(0, Math.min(100, (abgaben / brutto) * 100)) : 0;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-3">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
        <span>Verteilung</span>
        <span>Brutto: {formatEuro(brutto, 0)}</span>
      </div>

      {/* Progress Bar */}
      <div className="h-2.5 w-full rounded-full bg-slate-100 flex overflow-hidden gap-0.5">
        <div
          style={{ width: `${nettoPct}%` }}
          className="bg-emerald-500 rounded-l-full transition-all duration-300"
        />
        <div
          style={{ width: `${steuernPct}%` }}
          className="bg-rose-500 transition-all duration-300"
        />
        <div
          style={{ width: `${abgabenPct}%` }}
          className="bg-indigo-500 rounded-r-full transition-all duration-300"
        />
      </div>

      {/* Legend */}
      <div className="grid grid-cols-3 gap-2 pt-1 text-center">
        <div>
          <div className="flex items-center gap-1 justify-center text-[11px] text-slate-500">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
            <span>Netto</span>
          </div>
          <p className="text-xs font-bold text-slate-900 mt-0.5">{formatEuro(netto, 0)}</p>
        </div>

        <div>
          <div className="flex items-center gap-1 justify-center text-[11px] text-slate-500">
            <span className="h-2 w-2 rounded-full bg-rose-500 shrink-0" />
            <span>Steuern</span>
          </div>
          <p className="text-xs font-bold text-slate-900 mt-0.5">{formatEuro(steuern, 0)}</p>
        </div>

        <div>
          <div className="flex items-center gap-1 justify-center text-[11px] text-slate-500">
            <span className="h-2 w-2 rounded-full bg-indigo-500 shrink-0" />
            <span>Abgaben</span>
          </div>
          <p className="text-xs font-bold text-slate-900 mt-0.5">{formatEuro(abgaben, 0)}</p>
        </div>
      </div>
    </div>
  );
}

function QuickComparisonTable({
  result,
  zeitraum,
  kirchensteuer,
}: {
  result: CalculationResult;
  zeitraum: Abrechnungszeitraum;
  kirchensteuer: boolean;
}) {
  const isMonat = zeitraum === "monat";
  const brutto = isMonat ? result.bruttoMonat : result.bruttoJahr;
  const netto = isMonat ? result.nettoMonat : result.nettoJahr;
  const steuern = isMonat ? result.steuernMonat : result.steuernJahr;
  const abgaben = isMonat ? result.sozialabgabenMonat : result.sozialabgabenJahr;
  const agKosten = isMonat ? result.arbeitgeberKostenMonat : result.arbeitgeberKostenJahr;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs space-y-3">
      <div className="flex items-center justify-between text-xs font-bold text-slate-700 uppercase tracking-wider pb-2 border-b border-slate-100">
        <span>Übersicht</span>
        <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-semibold">
          {formatPercent(result.nettoQuoteProzent, 1)} Nettoquote
        </span>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex items-center justify-between font-semibold text-slate-900">
          <span>Bruttogehalt</span>
          <span>{formatEuro(brutto)}</span>
        </div>

        <div className="flex items-center justify-between text-slate-600 pl-2 border-l-2 border-rose-300">
          <span>- Lohnsteuer</span>
          <span className="text-rose-600 font-medium">- {formatEuro(steuern.lohnsteuer)}</span>
        </div>

        {steuern.solidaritaetszuschlag > 0 && (
          <div className="flex items-center justify-between text-slate-600 pl-2 border-l-2 border-rose-300">
            <span>- Solidaritätszuschlag</span>
            <span className="text-rose-600 font-medium">- {formatEuro(steuern.solidaritaetszuschlag)}</span>
          </div>
        )}

        {kirchensteuer && steuern.kirchensteuer > 0 && (
          <div className="flex items-center justify-between text-slate-600 pl-2 border-l-2 border-rose-300">
            <span>- Kirchensteuer</span>
            <span className="text-rose-600 font-medium">- {formatEuro(steuern.kirchensteuer)}</span>
          </div>
        )}

        <div className="flex items-center justify-between text-slate-600 pl-2 border-l-2 border-indigo-300">
          <span>- Sozialabgaben</span>
          <span className="text-indigo-600 font-medium">- {formatEuro(abgaben.gesamtAN)}</span>
        </div>

        <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-sm font-black text-slate-900">
          <span className="text-emerald-950 font-bold">Nettolohn</span>
          <span className="text-emerald-700 text-base">{formatEuro(netto)}</span>
        </div>

        <div className="pt-1 border-t border-dashed border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <span>Arbeitgeberkosten</span>
          <span className="text-slate-600 font-medium">{formatEuro(agKosten)}</span>
        </div>
      </div>
    </div>
  );
}

export interface BruttoNettoFormProps {
  initialBrutto?: number;
  initialZeitraum?: Abrechnungszeitraum;
  initialSteuerklasse?: Steuerklasse;
  initialBundesland?: Bundesland;
  initialKirchensteuer?: boolean;
  initialAlter?: number;
  initialHatKinder?: boolean;
  initialKinderAnzahl?: number;
  initialKrankenversicherung?: KrankenversicherungType;
  initialKvZusatzbeitrag?: number;
  initialPkvMonatsbeitrag?: number;
  initialSteuerfreibetragMonat?: number;
  customPresets?: { label: string; amount: number }[];
}

export function BruttoNettoForm({
  initialBrutto = 4150,
  initialZeitraum = "monat",
  initialSteuerklasse = 1,
  initialBundesland = "Nordrhein-Westfalen",
  initialKirchensteuer = false,
  initialAlter = 30,
  initialHatKinder = false,
  initialKinderAnzahl = 0,
  initialKrankenversicherung = "gesetzlich",
  initialKvZusatzbeitrag = 2.5,
  initialPkvMonatsbeitrag = 450,
  initialSteuerfreibetragMonat = 0,
  customPresets,
}: BruttoNettoFormProps = {}) {
  const [bruttoBetrag, setBruttoBetrag] = useState<number>(initialBrutto);
  const [zeitraum, setZeitraum] = useState<Abrechnungszeitraum>(initialZeitraum);
  const [steuerklasse, setSteuerklasse] = useState<Steuerklasse>(initialSteuerklasse);
  const [bundesland, setBundesland] = useState<Bundesland>(initialBundesland);
  const [kirchensteuer, setKirchensteuer] = useState<boolean>(initialKirchensteuer);
  const [alter, setAlter] = useState<number>(initialAlter);
  const [hatKinder, setHatKinder] = useState<boolean>(initialHatKinder);
  const [kinderAnzahl, setKinderAnzahl] = useState<number>(initialKinderAnzahl);
  const [krankenversicherung, setKrankenversicherung] =
    useState<KrankenversicherungType>(initialKrankenversicherung);
  const [kvZusatzbeitrag, setKvZusatzbeitrag] = useState<number>(initialKvZusatzbeitrag);
  const [pkvMonatsbeitrag, setPkvMonatsbeitrag] = useState<number>(initialPkvMonatsbeitrag);
  const [steuerfreibetragMonat, setSteuerfreibetragMonat] = useState<number>(initialSteuerfreibetragMonat);

  // Compute live result
  const calculationResult = useMemo(() => {
    const input: BruttoNettoInput = {
      bruttoBetrag: Number(bruttoBetrag) || 0,
      zeitraum,
      steuerklasse,
      bundesland,
      kirchensteuer,
      alter: Number(alter) || 30,
      hatKinder,
      kinderAnzahl: hatKinder ? Number(kinderAnzahl) || 1 : 0,
      krankenversicherung,
      kvZusatzbeitrag: Number(kvZusatzbeitrag) || 2.5,
      pkvMonatsbeitrag: Number(pkvMonatsbeitrag) || 0,
      pkvArbeitgeberzuschuss: true,
      steuerfreibetragMonat: Number(steuerfreibetragMonat) || 0,
      jahr: 2026,
    };

    return calculateBruttoNetto(input);
  }, [
    bruttoBetrag,
    zeitraum,
    steuerklasse,
    bundesland,
    kirchensteuer,
    alter,
    hatKinder,
    kinderAnzahl,
    krankenversicherung,
    kvZusatzbeitrag,
    pkvMonatsbeitrag,
    steuerfreibetragMonat,
  ]);

  const handleReset = () => {
    setBruttoBetrag(initialBrutto);
    setZeitraum(initialZeitraum);
    setSteuerklasse(initialSteuerklasse);
    setBundesland(initialBundesland);
    setKirchensteuer(initialKirchensteuer);
    setAlter(initialAlter);
    setHatKinder(initialHatKinder);
    setKinderAnzahl(initialKinderAnzahl);
    setKrankenversicherung(initialKrankenversicherung);
    setKvZusatzbeitrag(initialKvZusatzbeitrag);
    setPkvMonatsbeitrag(initialPkvMonatsbeitrag);
    setSteuerfreibetragMonat(initialSteuerfreibetragMonat);
  };

  const isMonat = zeitraum === "monat";
  const displayNetto = isMonat ? calculationResult.nettoMonat : calculationResult.nettoJahr;
  const displayBrutto = isMonat ? calculationResult.bruttoMonat : calculationResult.bruttoJahr;
  const displaySteuern = isMonat
    ? calculationResult.steuernMonat.gesamtSteuern
    : calculationResult.steuernJahr.gesamtSteuern;
  const displayAbgaben = isMonat
    ? calculationResult.sozialabgabenMonat.gesamtAN
    : calculationResult.sozialabgabenJahr.gesamtAN;
  const displayAGKosten = isMonat
    ? calculationResult.arbeitgeberKostenMonat
    : calculationResult.arbeitgeberKostenJahr;

  return (
    <div className="space-y-8 w-full">
      {/* 2-Column Split View Grid on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ================= LEFT COLUMN: Modern Clean Form Controls (7 cols) ================= */}
        <div className="lg:col-span-7 space-y-5">
          {/* Card 1: Gehalt */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                1. Gehalt
              </h2>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-slate-700 transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Zurücksetzen</span>
              </button>
            </div>

            {/* Bruttogehalt input & Month/Year Switch */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="bruttoInput"
                  className="text-xs font-semibold text-slate-600 flex items-center gap-1"
                >
                  <Euro className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Brutto</span>
                </label>

                {/* Monthly / Yearly Toggle */}
                <div className="inline-flex rounded-lg bg-slate-100 p-0.5 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setZeitraum("monat")}
                    className={`rounded-md px-2.5 py-1 transition-all ${
                      isMonat
                        ? "bg-white text-slate-900 shadow-xs font-bold"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Monat
                  </button>
                  <button
                    type="button"
                    onClick={() => setZeitraum("jahr")}
                    className={`rounded-md px-2.5 py-1 transition-all ${
                      !isMonat
                        ? "bg-white text-slate-900 shadow-xs font-bold"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Jahr
                  </button>
                </div>
              </div>

              {/* Large Input Field */}
              <div className="relative">
                <input
                  id="bruttoInput"
                  type="number"
                  min="0"
                  step="50"
                  value={bruttoBetrag || ""}
                  onChange={(e) => setBruttoBetrag(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/40 py-2.5 pl-4 pr-24 text-2xl font-extrabold text-slate-900 shadow-xs focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:bg-white focus:outline-none transition-all"
                  placeholder={String(initialBrutto)}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 pointer-events-none">
                  € / {isMonat ? "Monat" : "Jahr"}
                </span>
              </div>

              {/* Minimal Presets */}
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                {(customPresets || PRESETS).map((p) => {
                  const val = isMonat ? p.amount : p.amount * 12;
                  const isActive = bruttoBetrag === val;
                  return (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setBruttoBetrag(val)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all ${
                        isActive
                          ? "ring-2 ring-emerald-500 bg-emerald-50 border border-emerald-500 text-emerald-950 font-bold"
                          : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {p.label || formatEuro(val, 0)}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Card 2: Steuerangaben */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                2. Steuerklasse &amp; Bundesland
              </h2>
            </div>

            {/* Steuerklasse Pills */}
            <div className="space-y-2">
              <div className="grid grid-cols-6 gap-1.5">
                {([1, 2, 3, 4, 5, 6] as Steuerklasse[]).map((sk) => {
                  const isActive = steuerklasse === sk;
                  return (
                    <button
                      key={sk}
                      type="button"
                      onClick={() => setSteuerklasse(sk)}
                      className={`flex items-center justify-center rounded-xl py-2 transition-all ${
                        isActive
                          ? "ring-2 ring-emerald-500 bg-emerald-50 border border-emerald-500 text-emerald-950 font-bold"
                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="text-sm font-bold">{sk}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-slate-500 pt-0.5">
                {STEUERKLASSEN_INFOS[steuerklasse]}
              </p>
            </div>

            {/* Bundesland & Kirchensteuer Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="space-y-1">
                <label htmlFor="bundeslandSelect" className="text-xs font-semibold text-slate-600">
                  Bundesland
                </label>
                <select
                  id="bundeslandSelect"
                  value={bundesland}
                  onChange={(e) => setBundesland(e.target.value as Bundesland)}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                >
                  {BUNDESLAENDER.map((bl) => (
                    <option key={bl} value={bl}>
                      {bl}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">
                  Kirchensteuer
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setKirchensteuer(false)}
                    className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                      !kirchensteuer
                        ? "ring-2 ring-emerald-500 bg-emerald-50 border border-emerald-500 text-emerald-950 font-bold"
                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    Nein
                  </button>
                  <button
                    type="button"
                    onClick={() => setKirchensteuer(true)}
                    className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                      kirchensteuer
                        ? "ring-2 ring-emerald-500 bg-emerald-50 border border-emerald-500 text-emerald-950 font-bold"
                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    Ja
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Card 3: Sozialversicherung */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
              <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                3. Sozialversicherung
              </h2>
            </div>

            {/* Kinder & Alter Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Kinder Toggle */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">Kinder?</label>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setHatKinder(false);
                      setKinderAnzahl(0);
                    }}
                    className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                      !hatKinder
                        ? "ring-2 ring-emerald-500 bg-emerald-50 border border-emerald-500 text-emerald-950 font-bold"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    Nein
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setHatKinder(true);
                      if (kinderAnzahl === 0) setKinderAnzahl(1);
                    }}
                    className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                      hatKinder
                        ? "ring-2 ring-emerald-500 bg-emerald-50 border border-emerald-500 text-emerald-950 font-bold"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    Ja
                  </button>
                </div>
              </div>

              {/* Kinder Anzahl */}
              <div className="space-y-1">
                <label htmlFor="kinderAnzahl" className="text-xs font-semibold text-slate-600">
                  Kinderanzahl
                </label>
                <select
                  id="kinderAnzahl"
                  disabled={!hatKinder}
                  value={kinderAnzahl}
                  onChange={(e) => setKinderAnzahl(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-800 disabled:opacity-30 focus:outline-none"
                >
                  <option value={1}>1 Kind</option>
                  <option value={2}>2 Kinder</option>
                  <option value={3}>3 Kinder</option>
                  <option value={4}>4 Kinder</option>
                  <option value={5}>5+ Kinder</option>
                </select>
              </div>

              {/* Alter */}
              <div className="space-y-1">
                <label htmlFor="alterInput" className="text-xs font-semibold text-slate-600">
                  Alter
                </label>
                <input
                  id="alterInput"
                  type="number"
                  min="16"
                  max="99"
                  value={alter}
                  onChange={(e) => setAlter(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-800 focus:outline-none"
                />
              </div>
            </div>

            {/* Krankenversicherung */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-600">
                  Krankenversicherung
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setKrankenversicherung("gesetzlich")}
                    className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                      krankenversicherung === "gesetzlich"
                        ? "ring-2 ring-emerald-500 bg-emerald-50 border border-emerald-500 text-emerald-950 font-bold"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    Gesetzlich (GKV)
                  </button>
                  <button
                    type="button"
                    onClick={() => setKrankenversicherung("privat")}
                    className={`rounded-xl py-2 text-xs font-semibold transition-all ${
                      krankenversicherung === "privat"
                        ? "ring-2 ring-emerald-500 bg-emerald-50 border border-emerald-500 text-emerald-950 font-bold"
                        : "border border-slate-200 bg-white text-slate-600"
                    }`}
                  >
                    Privat (PKV)
                  </button>
                </div>
              </div>

              {/* GKV Slider or PKV Input */}
              {krankenversicherung === "gesetzlich" ? (
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                    <span>Zusatzbeitrag</span>
                    <span className="text-emerald-800 font-bold">{kvZusatzbeitrag.toFixed(1)} %</span>
                  </div>
                  <input
                    id="kvZusatzInput"
                    type="range"
                    min="0.5"
                    max="4.0"
                    step="0.1"
                    value={kvZusatzbeitrag}
                    onChange={(e) => setKvZusatzbeitrag(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer h-2 bg-slate-200 rounded-lg mt-1"
                  />
                </div>
              ) : (
                <div className="space-y-1">
                  <label htmlFor="pkvMonat" className="text-xs font-semibold text-slate-600">
                    Monatlicher Beitrag (€)
                  </label>
                  <input
                    id="pkvMonat"
                    type="number"
                    min="0"
                    step="10"
                    value={pkvMonatsbeitrag}
                    onChange={(e) => setPkvMonatsbeitrag(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-800 focus:outline-none"
                  />
                </div>
              )}
            </div>

            {/* Optional Collapsible: Steuerfreibetrag */}
            <div className="pt-1">
              <details className="group">
                <summary className="cursor-pointer text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors">
                  <ChevronDown className="h-3 w-3 transition-transform group-open:rotate-180" />
                  <span>Optional: Steuerfreibetrag eintragen</span>
                </summary>
                <div className="mt-2.5 max-w-xs space-y-1 pl-4">
                  <input
                    id="freibetragInput"
                    type="number"
                    min="0"
                    step="50"
                    value={steuerfreibetragMonat}
                    onChange={(e) => setSteuerfreibetragMonat(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-800 focus:outline-none"
                    placeholder="Freibetrag in € pro Monat"
                  />
                </div>
              </details>
            </div>
          </section>
        </div>

        {/* ================= RIGHT COLUMN: Clean Sticky Summary Sidebar (5 cols) ================= */}
        <div id="ergebnis-summary" className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
          {/* 1. Dark Result Card */}
          <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-5 sm:p-6 text-white shadow-lg border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="uppercase tracking-wider font-semibold">Dein Netto</span>
              <span>{isMonat ? "Monatlich" : "Jährlich"}</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                {formatEuro(displayNetto)}
              </span>
              <span className="rounded-full bg-emerald-400/20 border border-emerald-400/30 px-2 py-0.5 text-xs font-bold text-emerald-300">
                {formatPercent(calculationResult.nettoQuoteProzent, 1)}
              </span>
            </div>

            {/* 3 Clean Stats */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center">
              <div>
                <p className="text-[10px] text-slate-400">Steuern</p>
                <p className="text-xs font-bold text-rose-300 mt-0.5 truncate">
                  - {formatEuro(displaySteuern, 0)}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-slate-400">Abgaben</p>
                <p className="text-xs font-bold text-indigo-300 mt-0.5 truncate">
                  - {formatEuro(displayAbgaben, 0)}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-slate-400">Arbeitgeber</p>
                <p className="text-xs font-bold text-emerald-300 mt-0.5 truncate">
                  {formatEuro(displayAGKosten, 0)}
                </p>
              </div>
            </div>
          </div>

          {/* 2. Visual Breakdown Bar */}
          <VisualBreakdownBar
            netto={displayNetto}
            steuern={displaySteuern}
            abgaben={displayAbgaben}
            brutto={displayBrutto}
          />

          {/* 3. Quick Comparison Table */}
          <QuickComparisonTable
            result={calculationResult}
            zeitraum={zeitraum}
            kirchensteuer={kirchensteuer}
          />
        </div>
      </div>

      {/* ================= OPTIONAL FULL DETAILED BREAKDOWN (Collapsible) ================= */}
      <div className="pt-2">
        <details className="group rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs transition-all">
          <summary className="flex items-center justify-between cursor-pointer font-bold text-slate-900 text-sm sm:text-base select-none">
            <span className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-emerald-600" />
              <span>Detaillierte Gehaltsabrechnung &amp; Diagramm</span>
            </span>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 group-open:hidden">
              Tabelle anzeigen +
            </span>
          </summary>

          <div className="mt-6 pt-6 border-t border-slate-100 space-y-8">
            <TaxBreakdownTable result={calculationResult} />

            <DeductionPieChart
              brutto={calculationResult.bruttoMonat}
              netto={calculationResult.nettoMonat}
              steuern={calculationResult.steuernMonat.gesamtSteuern}
              abgaben={calculationResult.sozialabgabenMonat.gesamtAN}
              zeitraumLabel={isMonat ? "Monat" : "Jahr"}
            />
          </div>
        </details>
      </div>

      {/* ================= MOBILE FLOATING BOTTOM BAR (< lg screens) ================= */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 shadow-lg lg:hidden flex items-center justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Dein Netto:</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-black text-slate-900 tracking-tight">
              {formatEuro(displayNetto)}
            </span>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
              {formatPercent(calculationResult.nettoQuoteProzent, 0)}
            </span>
          </div>
        </div>

        <a
          href="#ergebnis-summary"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("ergebnis-summary")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all active:scale-95 shrink-0"
        >
          <span>Ergebnis</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
