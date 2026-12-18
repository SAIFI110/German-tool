"use client";

import { useState, useMemo } from "react";
import {
  Car,
  Zap,
  Fuel,
  ChevronDown,
  ArrowDown,
} from "lucide-react";
import {
  CarDriveType,
  CommuteTaxMethod,
  FirmenwagenInput,
} from "@/lib/types/firmenwagen";
import { calculateFirmenwagen } from "@/lib/calculations/carTax";
import { formatEuro, formatPercent, cn } from "@/lib/utils";
import { Bundesland, Steuerklasse, KrankenversicherungType } from "@/lib/types/calculator";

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

export function FirmenwagenForm() {
  // Fahrzeug & Arbeitsweg
  const [bruttolistenpreis, setBruttolistenpreis] = useState<number>(55000);
  const [antriebsart, setAntriebsart] = useState<CarDriveType>("elektro");
  const [entfernungKm, setEntfernungKm] = useState<number>(25);
  const [arbeitswegMethode, setArbeitswegMethode] = useState<CommuteTaxMethod>("pauschal");
  const [buerotageProMonat, setBuerotageProMonat] = useState<number>(8);
  const [zuzahlungMonat, setZuzahlungMonat] = useState<number>(0);

  // Gehalt & Steuern
  const [bruttoMonatsgehalt, setBruttoMonatsgehalt] = useState<number>(4500);
  const [steuerklasse, setSteuerklasse] = useState<Steuerklasse>(1);
  const [bundesland, setBundesland] = useState<Bundesland>("Nordrhein-Westfalen");
  const [kirchensteuer, setKirchensteuer] = useState<boolean>(false);
  const [kinderAnzahl, setKinderAnzahl] = useState<number>(0);
  const [krankenversicherung, setKrankenversicherung] = useState<KrankenversicherungType>("gesetzlich");
  const kvZusatzbeitrag = 2.9;

  // Fahrtenbuch (Optional)
  const [showFahrtenbuch, setShowFahrtenbuch] = useState<boolean>(false);
  const [jahreskilometerGesamt, setJahreskilometerGesamt] = useState<number>(30000);
  const [jahreskilometerPrivat, setJahreskilometerPrivat] = useState<number>(7500);
  const [gesamtkostenKfzJahr, setGesamtkostenKfzJahr] = useState<number>(12000);

  // Steuerdaten Klappbox
  const [showAdvancedTax, setShowAdvancedTax] = useState<boolean>(false);

  const input: FirmenwagenInput = useMemo(
    () => ({
      bruttolistenpreis,
      antriebsart,
      entfernungWohnungArbeitKm: entfernungKm,
      arbeitswegMethode,
      buerotageProMonat,
      zuzahlungMonat,
      bruttoMonatsgehalt,
      steuerklasse,
      bundesland,
      kirchensteuer,
      kinderAnzahl,
      krankenversicherung,
      kvZusatzbeitrag,
      fahrtenbuchAktiv: showFahrtenbuch,
      jahreskilometerGesamt,
      jahreskilometerPrivat,
      gesamtkostenKfzJahr,
    }),
    [
      bruttolistenpreis,
      antriebsart,
      entfernungKm,
      arbeitswegMethode,
      buerotageProMonat,
      zuzahlungMonat,
      bruttoMonatsgehalt,
      steuerklasse,
      bundesland,
      kirchensteuer,
      kinderAnzahl,
      krankenversicherung,
      kvZusatzbeitrag,
      showFahrtenbuch,
      jahreskilometerGesamt,
      jahreskilometerPrivat,
      gesamtkostenKfzJahr,
    ]
  );

  const result = useMemo(() => calculateFirmenwagen(input), [input]);

  const listPricePresets = [
    { label: "35.000 €", value: 35000 },
    { label: "55.000 €", value: 55000 },
    { label: "75.000 €", value: 75000 },
    { label: "100.000 €", value: 100000 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Linke Spalte: Formular */}
      <div className="lg:col-span-7 space-y-5">
        {/* 1. Fahrzeug & Listenpreis */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Car className="h-4 w-4 text-emerald-600" />
            <span>Fahrzeug &amp; Listenpreis</span>
          </h2>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="blp-input" className="text-xs font-semibold text-slate-700">
                  Bruttolistenpreis (UVP inkl. Sonderausstattung &amp; MwSt.)
                </label>
                <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  {formatEuro(bruttolistenpreis, 0)}
                </span>
              </div>
              <div className="relative">
                <input
                  id="blp-input"
                  type="number"
                  min="5000"
                  max="300000"
                  step="500"
                  value={bruttolistenpreis}
                  onChange={(e) => setBruttolistenpreis(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
                <span className="absolute right-3.5 top-2.5 text-xs text-slate-400 font-bold">EUR</span>
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5">
                {listPricePresets.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setBruttolistenpreis(preset.value)}
                    className={cn(
                      "text-xs font-semibold px-2.5 py-1 rounded-lg border transition-all duration-150 active:scale-95",
                      bruttolistenpreis === preset.value
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800 font-bold"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                    )}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Antriebsart */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Antriebsart
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAntriebsart("elektro")}
                  className={cn(
                    "flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-150 active:scale-95 text-center",
                    antriebsart === "elektro"
                      ? "border-emerald-600 bg-emerald-50/60 ring-2 ring-emerald-600/20 text-emerald-950 font-bold"
                      : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                  )}
                >
                  <Zap className="h-4 w-4 mb-1 text-emerald-600" />
                  <span className="text-xs font-bold">Elektro (BEV)</span>
                  <span className="text-[10px] font-semibold text-emerald-700 mt-0.5">
                    {bruttolistenpreis <= 100000 ? "0,25 %" : "0,50 %"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setAntriebsart("hybrid")}
                  className={cn(
                    "flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-150 active:scale-95 text-center",
                    antriebsart === "hybrid"
                      ? "border-emerald-600 bg-emerald-50/60 ring-2 ring-emerald-600/20 text-emerald-950 font-bold"
                      : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                  )}
                >
                  <Fuel className="h-4 w-4 mb-1 text-teal-600" />
                  <span className="text-xs font-bold">Plug-in-Hybrid</span>
                  <span className="text-[10px] font-semibold text-teal-700 mt-0.5">0,50 %</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAntriebsart("verbrenner")}
                  className={cn(
                    "flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-150 active:scale-95 text-center",
                    antriebsart === "verbrenner"
                      ? "border-emerald-600 bg-emerald-50/60 ring-2 ring-emerald-600/20 text-emerald-950 font-bold"
                      : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                  )}
                >
                  <Fuel className="h-4 w-4 mb-1 text-amber-600" />
                  <span className="text-xs font-bold">Verbrenner</span>
                  <span className="text-[10px] font-semibold text-slate-600 mt-0.5">1,00 %</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Arbeitsweg & Zuzahlung */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
          <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4">
            Arbeitsweg &amp; Zuzahlung
          </h2>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="distance-slider" className="text-xs font-semibold text-slate-700">
                  Entfernung zur Arbeitsstätte (einfache Strecke)
                </label>
                <span className="text-xs font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
                  {entfernungKm} km
                </span>
              </div>
              <input
                id="distance-slider"
                type="range"
                min="0"
                max="100"
                step="1"
                value={entfernungKm}
                onChange={(e) => setEntfernungKm(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Besteuerung des Arbeitswegs
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setArbeitswegMethode("pauschal")}
                  className={cn(
                    "p-3 rounded-xl border text-left transition-all duration-150 active:scale-95 text-xs font-bold",
                    arbeitswegMethode === "pauschal"
                      ? "border-emerald-600 bg-emerald-50/60 ring-2 ring-emerald-600/20 text-slate-900"
                      : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                  )}
                >
                  <span className="block">0,03 % Monatspauschale</span>
                  <span className="text-[11px] font-normal text-slate-500">Tägliches Pendeln</span>
                </button>

                <button
                  type="button"
                  onClick={() => setArbeitswegMethode("tage")}
                  className={cn(
                    "p-3 rounded-xl border text-left transition-all duration-150 active:scale-95 text-xs font-bold",
                    arbeitswegMethode === "tage"
                      ? "border-emerald-600 bg-emerald-50/60 ring-2 ring-emerald-600/20 text-slate-900"
                      : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                  )}
                >
                  <span className="block">0,002 % Einzelbewertung</span>
                  <span className="text-[11px] font-normal text-slate-500">Home-Office / Teilzeit</span>
                </button>
              </div>

              {arbeitswegMethode === "tage" && (
                <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700">Tatsächliche Bürotage / Monat:</span>
                    <span className="font-bold text-emerald-800 bg-white border border-slate-200 px-2 py-0.5 rounded">
                      {buerotageProMonat} Tage
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="15"
                    step="1"
                    value={buerotageProMonat}
                    onChange={(e) => setBuerotageProMonat(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>
              )}
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="zuzahlung-input" className="text-xs font-semibold text-slate-700">
                  Monatliche Mitarbeiter-Zuzahlung (Eigenanteil)
                </label>
                <span className="text-xs font-mono font-bold text-slate-900">
                  {formatEuro(zuzahlungMonat)}
                </span>
              </div>
              <input
                id="zuzahlung-input"
                type="number"
                min="0"
                max="2000"
                step="25"
                value={zuzahlungMonat}
                onChange={(e) => setZuzahlungMonat(Number(e.target.value))}
                placeholder="0 €"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* 3. Gehalt & Steuerklasse (Klappbar) */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
          <button
            type="button"
            onClick={() => setShowAdvancedTax(!showAdvancedTax)}
            className="w-full flex items-center justify-between text-left select-none"
          >
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Gehalts- &amp; Steuerdaten für Netto-Berechnung
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {formatEuro(bruttoMonatsgehalt, 0)} • Steuerklasse {steuerklasse} • {bundesland}
              </p>
            </div>
            <ChevronDown
              className={cn("h-4 w-4 text-slate-400 transition-transform", showAdvancedTax && "rotate-180")}
            />
          </button>

          {showAdvancedTax && (
            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3.5 animate-in fade-in">
              <div>
                <label htmlFor="salary-input" className="block text-xs font-semibold text-slate-700 mb-1">
                  Monatliches Bruttogehalt
                </label>
                <input
                  id="salary-input"
                  type="number"
                  min="1000"
                  max="50000"
                  step="100"
                  value={bruttoMonatsgehalt}
                  onChange={(e) => setBruttoMonatsgehalt(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 bg-white"
                />
              </div>

              <div>
                <label htmlFor="taxclass-select" className="block text-xs font-semibold text-slate-700 mb-1">
                  Steuerklasse
                </label>
                <select
                  id="taxclass-select"
                  value={steuerklasse}
                  onChange={(e) => setSteuerklasse(Number(e.target.value) as Steuerklasse)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 bg-white"
                >
                  <option value={1}>Klasse 1 (Single)</option>
                  <option value={2}>Klasse 2 (Alleinerziehend)</option>
                  <option value={3}>Klasse 3 (Verheiratet höher)</option>
                  <option value={4}>Klasse 4 (Verheiratet gleich)</option>
                  <option value={5}>Klasse 5 (Verheiratet geringer)</option>
                  <option value={6}>Klasse 6 (Zweitjob)</option>
                </select>
              </div>

              <div>
                <label htmlFor="state-select" className="block text-xs font-semibold text-slate-700 mb-1">
                  Bundesland
                </label>
                <select
                  id="state-select"
                  value={bundesland}
                  onChange={(e) => setBundesland(e.target.value as Bundesland)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 bg-white"
                >
                  {BUNDESLAENDER.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="insurance-select" className="block text-xs font-semibold text-slate-700 mb-1">
                  Krankenversicherung
                </label>
                <select
                  id="insurance-select"
                  value={krankenversicherung}
                  onChange={(e) => setKrankenversicherung(e.target.value as KrankenversicherungType)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 bg-white"
                >
                  <option value="gesetzlich">Gesetzlich (GKV)</option>
                  <option value="privat">Privat (PKV)</option>
                </select>
              </div>

              <div className="sm:col-span-2 flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
                  <input
                    type="checkbox"
                    checked={kirchensteuer}
                    onChange={(e) => setKirchensteuer(e.target.checked)}
                    className="rounded accent-emerald-600 h-4 w-4"
                  />
                  <span>Kirchensteuer</span>
                </label>

                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-700">Kinder:</span>
                  <select
                    value={kinderAnzahl}
                    onChange={(e) => setKinderAnzahl(Number(e.target.value))}
                    className="rounded border border-slate-300 px-2 py-0.5 text-xs bg-white"
                  >
                    <option value={0}>0</option>
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3+</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4. Fahrtenbuch-Vergleich (Klappbar) */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
          <button
            type="button"
            onClick={() => setShowFahrtenbuch(!showFahrtenbuch)}
            className="w-full flex items-center justify-between text-left select-none"
          >
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Fahrtenbuch-Vergleich (Optional)
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Prüfe, ob sich ein Fahrtenbuch gegenüber der 1%-Pauschale lohnt
              </p>
            </div>
            <ChevronDown
              className={cn("h-4 w-4 text-slate-400 transition-transform", showFahrtenbuch && "rotate-180")}
            />
          </button>

          {showFahrtenbuch && (
            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3 animate-in fade-in">
              <div>
                <label htmlFor="km-tot" className="block text-xs font-semibold text-slate-700 mb-1">
                  Jahres-km Gesamt
                </label>
                <input
                  id="km-tot"
                  type="number"
                  step="1000"
                  value={jahreskilometerGesamt}
                  onChange={(e) => setJahreskilometerGesamt(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs bg-white"
                />
              </div>
              <div>
                <label htmlFor="km-priv" className="block text-xs font-semibold text-slate-700 mb-1">
                  Davon privat km
                </label>
                <input
                  id="km-priv"
                  type="number"
                  step="500"
                  value={jahreskilometerPrivat}
                  onChange={(e) => setJahreskilometerPrivat(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs bg-white"
                />
              </div>
              <div>
                <label htmlFor="costs-yr" className="block text-xs font-semibold text-slate-700 mb-1">
                  Kfz-Gesamtkosten/Jahr
                </label>
                <input
                  id="costs-yr"
                  type="number"
                  step="500"
                  value={gesamtkostenKfzJahr}
                  onChange={(e) => setGesamtkostenKfzJahr(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs bg-white"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Rechte Spalte: Kompakte Ergebniskarte */}
      <div id="firmenwagen-ergebnis" className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
        <div className="rounded-3xl border border-emerald-300 bg-gradient-to-b from-white to-emerald-50/30 p-5 sm:p-6 shadow-xl shadow-emerald-950/5 ring-1 ring-emerald-500/20">
          <div className="flex items-center justify-between pb-3 border-b border-emerald-100">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                Ergebnis Firmenwagen 2026
              </span>
              <h3 className="text-xl font-black text-slate-900">
                Deine Netto-Kosten
              </h3>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
              <Car className="h-5 w-5" />
            </div>
          </div>

          {/* Haupt-KPI */}
          <div className="my-5 rounded-2xl bg-white border border-emerald-200 p-4 text-center shadow-xs">
            <span className="text-xs font-semibold text-slate-500">Tatsächlicher Netto-Abzug</span>
            <div className="mt-1 text-3xl font-black text-emerald-800 tracking-tight">
              {formatEuro(result.nettoKostenFirmenwagenMonat)}
              <span className="text-xs font-semibold text-slate-500"> / Monat</span>
            </div>
          </div>

          {/* Sub-KPIs */}
          <div className="grid grid-cols-2 gap-2.5 mb-5">
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <span className="text-[11px] text-slate-500 block">Geldwerter Vorteil</span>
              <span className="text-base font-bold text-slate-900 block mt-0.5">
                {formatEuro(result.geldwerterVorteilGesamtMonat)}
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <span className="text-[11px] text-slate-500 block">Besteuerungssatz</span>
              <span className="text-base font-bold text-emerald-700 block mt-0.5">
                {formatPercent(result.besteuerungssatzProzent)}
              </span>
            </div>
          </div>

          {/* Aufschlüsselung */}
          <div className="space-y-2 text-xs text-slate-700 border-t border-emerald-100 pt-3">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Privatnutzung ({result.besteuerungssatzProzent}%):</span>
              <span className="font-semibold">{formatEuro(result.pauschalePrivatnutzungMonat)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Arbeitsweg ({result.arbeitswegMethode === "tage" ? "Tage" : "Pauschal"}):</span>
              <span className="font-semibold">{formatEuro(result.pauschaleArbeitswegMonat)}</span>
            </div>
            {result.zuzahlungMonat > 0 && (
              <div className="flex justify-between items-center text-emerald-800 font-semibold">
                <span>Mitarbeiter-Zuzahlung:</span>
                <span>-{formatEuro(result.zuzahlungMonat)}</span>
              </div>
            )}
            <div className="border-t border-slate-200 pt-2 flex justify-between items-center font-bold text-slate-900">
              <span>Geldwerter Vorteil gesamt:</span>
              <span>{formatEuro(result.geldwerterVorteilGesamtMonat)}</span>
            </div>
          </div>

          {/* Netto-Gehalt Vergleich */}
          <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Auszahlung ohne Firmenwagen:</span>
              <span className="font-semibold">{formatEuro(result.basisNettoMonat)}</span>
            </div>
            <div className="flex justify-between text-slate-900 font-bold">
              <span>Auszahlung mit Firmenwagen:</span>
              <span className="text-emerald-800 font-extrabold">{formatEuro(result.firmenwagenNettoMonat)}</span>
            </div>
          </div>

          {/* Fahrtenbuch Empfehlung (nur falls aktiv) */}
          {showFahrtenbuch && result.fahrtenbuchEmpfehlung && (
            <div className="mt-4 rounded-xl p-3 bg-blue-50 border border-blue-200 text-blue-900 text-xs">
              <span className="font-bold block">
                {result.fahrtenbuchEmpfehlung === "fahrtenbuch"
                  ? "Fahrtenbuch spart Geld!"
                  : "1%-Pauschale ist günstiger"}
              </span>
              <span className="text-[11px] text-blue-800">
                {result.fahrtenbuchEmpfehlung === "fahrtenbuch"
                  ? `Ersparnis ca. ${formatEuro(result.fahrtenbuchErsparnisMonat || 0)} / Monat.`
                  : "Die 1%-Regel ist in deinem Fall günstiger und ohne Aufwand."}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Floating Bottom Bar (< lg screens) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 shadow-lg lg:hidden flex items-center justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Netto-Kosten Kfz:</p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-black text-emerald-800 tracking-tight">
              {formatEuro(result.nettoKostenFirmenwagenMonat)}
            </span>
            <span className="text-[11px] font-bold text-slate-500">/ Mon.</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            document.getElementById("firmenwagen-ergebnis")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all active:scale-95 duration-150 shrink-0"
        >
          <span>Ergebnis</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
