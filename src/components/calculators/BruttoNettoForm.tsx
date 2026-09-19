"use client";

import { useState, useMemo } from "react";
import {
  BruttoNettoInput,
  Steuerklasse,
  Bundesland,
  KrankenversicherungType,
  Abrechnungszeitraum,
} from "@/lib/types/calculator";
import { calculateBruttoNetto } from "@/lib/calculations/germanTax2026";
import { formatEuro, formatPercent } from "@/lib/utils";
import { DeductionPieChart } from "./DeductionPieChart";
import { TaxBreakdownTable } from "./TaxBreakdownTable";
import {
  RotateCcw,
  Euro,
  Building,
  Heart,
  Users,
  Calendar,
  Percent,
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
  { label: "Mindestlohn", amount: 2200 },
  { label: "Pflege / Handwerk", amount: 3200 },
  { label: "Durchschnitt", amount: 4150 },
  { label: "Fachkraft", amount: 5600 },
  { label: "Führungskraft", amount: 7800 },
];

const STEUERKLASSEN_INFOS: Record<Steuerklasse, { name: string; desc: string }> = {
  1: { name: "Klasse 1", desc: "Ledig, geschieden, ohne Kinder" },
  2: { name: "Klasse 2", desc: "Alleinerziehend mit Entlastungsbetrag" },
  3: { name: "Klasse 3", desc: "Verheiratet (Höherverdiener, Partner Kl. 5)" },
  4: { name: "Klasse 4", desc: "Verheiratet mit ähnlichem Einkommen" },
  5: { name: "Klasse 5", desc: "Verheiratet (Geringerverdiener, Partner Kl. 3)" },
  6: { name: "Klasse 6", desc: "Zweitjob / Nebenbeschäftigung" },
};

export function BruttoNettoForm() {
  const [bruttoBetrag, setBruttoBetrag] = useState<number>(4150);
  const [zeitraum, setZeitraum] = useState<Abrechnungszeitraum>("monat");
  const [steuerklasse, setSteuerklasse] = useState<Steuerklasse>(1);
  const [bundesland, setBundesland] = useState<Bundesland>("Nordrhein-Westfalen");
  const [kirchensteuer, setKirchensteuer] = useState<boolean>(false);
  const [alter, setAlter] = useState<number>(30);
  const [hatKinder, setHatKinder] = useState<boolean>(false);
  const [kinderAnzahl, setKinderAnzahl] = useState<number>(0);
  const [krankenversicherung, setKrankenversicherung] =
    useState<KrankenversicherungType>("gesetzlich");
  const [kvZusatzbeitrag, setKvZusatzbeitrag] = useState<number>(2.5);
  const [pkvMonatsbeitrag, setPkvMonatsbeitrag] = useState<number>(450);
  const [steuerfreibetragMonat, setSteuerfreibetragMonat] = useState<number>(0);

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
    setBruttoBetrag(4150);
    setZeitraum("monat");
    setSteuerklasse(1);
    setBundesland("Nordrhein-Westfalen");
    setKirchensteuer(false);
    setAlter(30);
    setHatKinder(false);
    setKinderAnzahl(0);
    setKrankenversicherung("gesetzlich");
    setKvZusatzbeitrag(2.5);
    setPkvMonatsbeitrag(450);
    setSteuerfreibetragMonat(0);
  };

  return (
    <div className="space-y-6 sm:space-y-8 w-full max-w-full overflow-hidden">
      {/* Top Hero Highlight Card */}
      <div className="overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-slate-900 via-slate-850 to-emerald-950 p-4 sm:p-6 lg:p-8 text-white shadow-xl border border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-2 max-w-full">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] sm:text-xs font-semibold text-emerald-300 border border-emerald-500/30">
                Offizielle 2026 Berechnung
              </span>
              <span className="text-[11px] sm:text-xs text-slate-400">
                {zeitraum === "monat" ? "Monatliche Auszahlung" : "Jährliche Auszahlung"}
              </span>
            </div>

            <p className="text-[11px] sm:text-xs uppercase tracking-wider text-slate-400">
              Dein geschätztes Nettogehalt:
            </p>

            <div className="flex flex-wrap items-baseline gap-2 sm:gap-3">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white break-all sm:break-normal">
                {formatEuro(
                  zeitraum === "monat"
                    ? calculationResult.nettoMonat
                    : calculationResult.nettoJahr
                )}
              </span>
              <span className="text-xs sm:text-sm lg:text-base font-semibold text-emerald-400 whitespace-nowrap">
                ({formatPercent(calculationResult.nettoQuoteProzent, 1)} vom Brutto)
              </span>
            </div>

            <p className="text-xs text-slate-400">
              Bei einem Brutto von{" "}
              <strong className="text-slate-200">
                {formatEuro(
                  zeitraum === "monat"
                    ? calculationResult.bruttoMonat
                    : calculationResult.bruttoJahr
                )}
              </strong>{" "}
              in Steuerklasse {steuerklasse} ({bundesland})
            </p>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full lg:w-auto shrink-0">
            <div className="rounded-xl sm:rounded-2xl bg-white/5 p-2.5 sm:p-3.5 backdrop-blur border border-white/10">
              <p className="text-[10px] sm:text-[11px] text-slate-400">Steuerlast</p>
              <p className="text-xs sm:text-base lg:text-lg font-bold text-rose-300 whitespace-nowrap">
                -{" "}
                {formatEuro(
                  zeitraum === "monat"
                    ? calculationResult.steuernMonat.gesamtSteuern
                    : calculationResult.steuernJahr.gesamtSteuern
                )}
              </p>
              <p className="text-[9px] sm:text-[10px] text-slate-400">
                {formatPercent(calculationResult.effektiverSteuersatzProzent, 1)} Satz
              </p>
            </div>

            <div className="rounded-xl sm:rounded-2xl bg-white/5 p-2.5 sm:p-3.5 backdrop-blur border border-white/10">
              <p className="text-[10px] sm:text-[11px] text-slate-400">Sozialabgaben</p>
              <p className="text-xs sm:text-base lg:text-lg font-bold text-blue-300 whitespace-nowrap">
                -{" "}
                {formatEuro(
                  zeitraum === "monat"
                    ? calculationResult.sozialabgabenMonat.gesamtAN
                    : calculationResult.sozialabgabenJahr.gesamtAN
                )}
              </p>
              <p className="text-[9px] sm:text-[10px] text-slate-400">
                {formatPercent(calculationResult.abgabenQuoteProzent, 1)} Quote
              </p>
            </div>

            <div className="rounded-xl sm:rounded-2xl bg-white/5 p-2.5 sm:p-3.5 backdrop-blur border border-white/10">
              <p className="text-[10px] sm:text-[11px] text-slate-400">AG-Kosten</p>
              <p className="text-xs sm:text-base lg:text-lg font-bold text-emerald-300 whitespace-nowrap">
                {formatEuro(
                  zeitraum === "monat"
                    ? calculationResult.arbeitgeberKostenMonat
                    : calculationResult.arbeitgeberKostenJahr
                )}
              </p>
              <p className="text-[9px] sm:text-[10px] text-slate-400">Personalaufwand</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Interactive Form Card */}
      <div className="rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 lg:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Gehalt &amp; Steuermerkmale 2026
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Live-Berechnung ohne Ladezeiten direkt im Browser
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Zurücksetzen</span>
          </button>
        </div>

        {/* Form Fields */}
        <div className="mt-5 sm:mt-6 space-y-5 sm:space-y-6">
          {/* 1. Bruttolohn & Zeitraum */}
          <div className="space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label htmlFor="bruttoInput" className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Euro className="h-4 w-4 text-emerald-600" />
                <span>Dein Bruttogehalt</span>
              </label>

              {/* Monat / Jahr Switch */}
              <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setZeitraum("monat")}
                  className={`rounded-lg px-3 py-1 transition-all ${
                    zeitraum === "monat"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Monatlich
                </button>
                <button
                  type="button"
                  onClick={() => setZeitraum("jahr")}
                  className={`rounded-lg px-3 py-1 transition-all ${
                    zeitraum === "jahr"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Jährlich
                </button>
              </div>
            </div>

            <div className="relative">
              <input
                id="bruttoInput"
                type="number"
                min="0"
                step="50"
                value={bruttoBetrag || ""}
                onChange={(e) => setBruttoBetrag(Number(e.target.value))}
                className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50/50 py-3 pl-3.5 pr-28 sm:pr-32 text-xl sm:text-2xl font-black text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none transition-all"
                placeholder="4150"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs sm:text-sm font-bold text-slate-500 pointer-events-none">
                € / {zeitraum === "monat" ? "Monat" : "Jahr"}
              </span>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-semibold text-slate-400 mr-1 hidden sm:inline">
                Schnellwahl:
              </span>
              {PRESETS.map((p) => {
                const val = zeitraum === "monat" ? p.amount : p.amount * 12;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setBruttoBetrag(val)}
                    className={`rounded-lg border px-2 py-1 text-[11px] sm:text-xs font-medium transition-all ${
                      bruttoBetrag === val
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800 font-bold"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {p.label} ({formatEuro(val, 0)})
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Steuerklasse (1 bis 6) */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Building className="h-4 w-4 text-emerald-600" />
                <span>Steuerklasse</span>
              </label>
              <span className="text-xs font-medium text-slate-500">
                {STEUERKLASSEN_INFOS[steuerklasse].desc}
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 sm:gap-2">
              {([1, 2, 3, 4, 5, 6] as Steuerklasse[]).map((sk) => (
                <button
                  key={sk}
                  type="button"
                  onClick={() => setSteuerklasse(sk)}
                  className={`flex flex-col items-center justify-center rounded-xl p-2 sm:p-3 border-2 transition-all ${
                    steuerklasse === sk
                      ? "border-emerald-600 bg-emerald-50/80 text-emerald-950 font-bold shadow-xs"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                >
                  <span className="text-sm sm:text-base font-extrabold">{sk}</span>
                  <span className="text-[9px] sm:text-[10px] text-slate-500 font-medium">
                    Klasse {sk}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Bundesland & Kirchensteuer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2 border-t border-slate-100">
            {/* Bundesland */}
            <div className="space-y-1.5">
              <label htmlFor="bundeslandSelect" className="text-sm font-bold text-slate-900">
                Bundesland
              </label>
              <select
                id="bundeslandSelect"
                value={bundesland}
                onChange={(e) => setBundesland(e.target.value as Bundesland)}
                className="w-full rounded-xl border border-slate-200 bg-white p-2.5 text-xs sm:text-sm font-semibold text-slate-800 focus:border-emerald-600 focus:outline-none"
              >
                {BUNDESLAENDER.map((bl) => (
                  <option key={bl} value={bl}>
                    {bl} {bl === "Sachsen" ? "(Sonderbeitrag PV)" : ""}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500">
                Kirchensteuersatz: {bundesland === "Bayern" || bundesland === "Baden-Württemberg" ? "8%" : "9%"}
              </p>
            </div>

            {/* Kirchensteuer Switch */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-900">Kirchensteuerpflichtig?</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setKirchensteuer(false)}
                  className={`rounded-xl border p-2.5 text-xs font-bold transition-all ${
                    !kirchensteuer
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  Nein (0 €)
                </button>
                <button
                  type="button"
                  onClick={() => setKirchensteuer(true)}
                  className={`rounded-xl border p-2.5 text-xs font-bold transition-all ${
                    kirchensteuer
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  Ja ({bundesland === "Bayern" || bundesland === "Baden-Württemberg" ? "8%" : "9%"})
                </button>
              </div>
            </div>
          </div>

          {/* 4. Kinder & Alter (Pflegeversicherung) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-2 border-t border-slate-100">
            {/* Kinder Toggle */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Users className="h-4 w-4 text-emerald-600" />
                <span>Hast du Kinder?</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setHatKinder(false);
                    setKinderAnzahl(0);
                  }}
                  className={`rounded-xl border p-2 text-xs font-bold transition-all ${
                    !hatKinder
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  Keine Kinder
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHatKinder(true);
                    if (kinderAnzahl === 0) setKinderAnzahl(1);
                  }}
                  className={`rounded-xl border p-2 text-xs font-bold transition-all ${
                    hatKinder
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  Ja
                </button>
              </div>
            </div>

            {/* Kinder Anzahl */}
            <div className="space-y-1.5">
              <label htmlFor="kinderAnzahl" className="text-sm font-bold text-slate-900">
                Kinderanzahl (unter 25 J.)
              </label>
              <select
                id="kinderAnzahl"
                disabled={!hatKinder}
                value={kinderAnzahl}
                onChange={(e) => setKinderAnzahl(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs sm:text-sm font-semibold text-slate-800 disabled:opacity-40"
              >
                <option value={1}>1 Kind (kein Zuschlag)</option>
                <option value={2}>2 Kinder (-0,25% PV)</option>
                <option value={3}>3 Kinder (-0,50% PV)</option>
                <option value={4}>4 Kinder (-0,75% PV)</option>
                <option value={5}>5 oder mehr Kinder (-1,00% PV)</option>
              </select>
            </div>

            {/* Alter */}
            <div className="space-y-1.5">
              <label htmlFor="alterInput" className="text-sm font-bold text-slate-900 flex items-center gap-1">
                <Calendar className="h-4 w-4 text-emerald-600" />
                <span>Dein Alter</span>
              </label>
              <input
                id="alterInput"
                type="number"
                min="16"
                max="99"
                value={alter}
                onChange={(e) => setAlter(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs sm:text-sm font-semibold text-slate-800"
              />
              <p className="text-[11px] text-slate-500">
                {alter >= 23 && !hatKinder
                  ? "+0,6% Kinderlosenzuschlag PV"
                  : "Kein Zuschlag"}
              </p>
            </div>
          </div>

          {/* 5. Krankenversicherung & Zusatzbeitrag */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2 border-t border-slate-100">
            {/* KV Type */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Heart className="h-4 w-4 text-rose-600" />
                <span>Krankenversicherung</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setKrankenversicherung("gesetzlich")}
                  className={`rounded-xl border p-2.5 text-xs font-bold transition-all ${
                    krankenversicherung === "gesetzlich"
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  Gesetzlich (GKV)
                </button>
                <button
                  type="button"
                  onClick={() => setKrankenversicherung("privat")}
                  className={`rounded-xl border p-2.5 text-xs font-bold transition-all ${
                    krankenversicherung === "privat"
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  Privat (PKV)
                </button>
              </div>
            </div>

            {/* Zusatzbeitrag GKV or PKV Beitrag */}
            {krankenversicherung === "gesetzlich" ? (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="kvZusatzInput" className="text-sm font-bold text-slate-900 flex items-center gap-1">
                    <Percent className="h-3.5 w-3.5 text-emerald-600" />
                    <span>GKV Zusatzbeitrag</span>
                  </label>
                  <span className="text-xs font-bold text-emerald-800">
                    {kvZusatzbeitrag.toFixed(1)} %
                  </span>
                </div>
                <input
                  id="kvZusatzInput"
                  type="range"
                  min="0.5"
                  max="4.0"
                  step="0.1"
                  value={kvZusatzbeitrag}
                  onChange={(e) => setKvZusatzbeitrag(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>0,5% (Günstig)</span>
                  <span>2,5% (2026 Ø)</span>
                  <span>4,0% (Hoch)</span>
                </div>
              </div>
            ) : (
              <div className="space-y-1.5">
                <label htmlFor="pkvMonat" className="text-sm font-bold text-slate-900">
                  Monatlicher PKV-Beitrag (€)
                </label>
                <input
                  id="pkvMonat"
                  type="number"
                  min="0"
                  step="10"
                  value={pkvMonatsbeitrag}
                  onChange={(e) => setPkvMonatsbeitrag(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs sm:text-sm font-semibold text-slate-800"
                />
                <p className="text-[11px] text-slate-500">
                  AG-Zuschuss wird bis zur BBG automatisch berücksichtigt.
                </p>
              </div>
            )}
          </div>

          {/* Optionaler Freibetrag */}
          <div className="pt-2 border-t border-slate-100">
            <details className="group">
              <summary className="cursor-pointer text-xs font-semibold text-slate-600 hover:text-emerald-700 flex items-center gap-1.5">
                <span>Erweiterte Optionen: Steuerfreibetrag (Lohnsteuerkarte)</span>
              </summary>
              <div className="mt-2.5 max-w-xs space-y-1">
                <label htmlFor="freibetragInput" className="text-xs font-medium text-slate-700">
                  Eingetragener Freibetrag pro Monat (€)
                </label>
                <input
                  id="freibetragInput"
                  type="number"
                  min="0"
                  step="50"
                  value={steuerfreibetragMonat}
                  onChange={(e) => setSteuerfreibetragMonat(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 bg-white p-2 text-xs sm:text-sm font-semibold text-slate-800"
                  placeholder="0"
                />
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* SVG Pie Chart Breakdown */}
      <DeductionPieChart
        brutto={calculationResult.bruttoMonat}
        netto={calculationResult.nettoMonat}
        steuern={calculationResult.steuernMonat.gesamtSteuern}
        abgaben={calculationResult.sozialabgabenMonat.gesamtAN}
        zeitraumLabel="Monat"
      />

      {/* Detailed Table Breakdown */}
      <TaxBreakdownTable result={calculationResult} />
    </div>
  );
}
