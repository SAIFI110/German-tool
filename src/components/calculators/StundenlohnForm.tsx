"use client";

import { useState, useMemo } from "react";
import {
  Clock,
  Coins,
  Calendar,
  Gift,
  AlertTriangle,
  CheckCircle2,
  Moon,
  ChevronDown,
  Calculator,
  ArrowDown,
} from "lucide-react";
import {
  StundenlohnInput,
  StundenlohnModus,
} from "@/lib/types/stundenlohn";
import { calculateStundenlohn } from "@/lib/calculations/hourlyWage";
import { formatEuro, formatGermanNumber, cn } from "@/lib/utils";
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

export function StundenlohnForm() {
  const [modus, setModus] = useState<StundenlohnModus>("gehalt-zu-stundenlohn");

  // Gehalts- und Arbeitszeitdaten
  const [monatsbrutto, setMonatsbrutto] = useState<number>(3800);
  const [stundenlohnEingabe, setStundenlohnEingabe] = useState<number>(22.5);
  const [wochenstunden, setWochenstunden] = useState<number>(40);
  const arbeitstageProWoche = 5;

  // Sonderzahlungen
  const [showBonuses, setShowBonuses] = useState<boolean>(false);
  const [weihnachtsgeld, setWeihnachtsgeld] = useState<number>(0);
  const [urlaubsgeld, setUrlaubsgeld] = useState<number>(0);
  const [sonstigeBoni, setSonstigeBoni] = useState<number>(0);

  // Überstunden
  const [ueberstundenAnzahl, setUeberstundenAnzahl] = useState<number>(10);
  const [ueberstundenzuschlagProzent, setUeberstundenzuschlagProzent] = useState<number>(25);

  // SFN Steuerfreie Zuschläge (§ 3b EStG)
  const [nachtstunden25, setNachtstunden25] = useState<number>(8);
  const [nachtstunden40, setNachtstunden40] = useState<number>(0);
  const [sonntagsstunden50, setSonntagsstunden50] = useState<number>(6);
  const [feiertagsstunden125, setFeiertagsstunden125] = useState<number>(0);
  const [feiertagsstunden150, setFeiertagsstunden150] = useState<number>(0);

  // Steuerdaten
  const [showTaxSettings, setShowTaxSettings] = useState<boolean>(false);
  const [steuerklasse, setSteuerklasse] = useState<Steuerklasse>(1);
  const [bundesland, setBundesland] = useState<Bundesland>("Nordrhein-Westfalen");
  const [kirchensteuer, setKirchensteuer] = useState<boolean>(false);
  const [kinderAnzahl, setKinderAnzahl] = useState<number>(0);
  const [krankenversicherung, setKrankenversicherung] = useState<KrankenversicherungType>("gesetzlich");

  const input: StundenlohnInput = useMemo(
    () => ({
      modus,
      monatsbrutto,
      stundenlohnEingabe,
      wochenstunden,
      arbeitstageProWoche,
      weihnachtsgeld,
      urlaubsgeld,
      sonstigeBoni,
      ueberstundenAnzahl,
      ueberstundenzuschlagProzent,
      nachtstunden25,
      nachtstunden40,
      sonntagsstunden50,
      feiertagsstunden125,
      feiertagsstunden150,
      steuerklasse,
      bundesland,
      kirchensteuer,
      kinderAnzahl,
      krankenversicherung,
    }),
    [
      modus,
      monatsbrutto,
      stundenlohnEingabe,
      wochenstunden,
      arbeitstageProWoche,
      weihnachtsgeld,
      urlaubsgeld,
      sonstigeBoni,
      ueberstundenAnzahl,
      ueberstundenzuschlagProzent,
      nachtstunden25,
      nachtstunden40,
      sonntagsstunden50,
      feiertagsstunden125,
      feiertagsstunden150,
      steuerklasse,
      bundesland,
      kirchensteuer,
      kinderAnzahl,
      krankenversicherung,
    ]
  );

  const result = useMemo(() => calculateStundenlohn(input), [input]);

  const weeklyHoursPresets = [
    { label: "40h", value: 40 },
    { label: "38.5h", value: 38.5 },
    { label: "35h", value: 35 },
    { label: "20h", value: 20 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Linke Spalte: Formular */}
      <div className="lg:col-span-7 space-y-5">
        {/* Modus Tabs */}
        <div className="rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            <button
              type="button"
              onClick={() => setModus("gehalt-zu-stundenlohn")}
              className={cn(
                "flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition-all duration-150 active:scale-95",
                modus === "gehalt-zu-stundenlohn"
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <Coins className="h-3.5 w-3.5" />
              <span>Gehalt ➔ Std.</span>
            </button>

            <button
              type="button"
              onClick={() => setModus("stundenlohn-zu-gehalt")}
              className={cn(
                "flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition-all duration-150 active:scale-95",
                modus === "stundenlohn-zu-gehalt"
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>Std. ➔ Gehalt</span>
            </button>

            <button
              type="button"
              onClick={() => setModus("ueberstunden")}
              className={cn(
                "flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition-all duration-150 active:scale-95",
                modus === "ueberstunden"
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>Überstunden</span>
            </button>

            <button
              type="button"
              onClick={() => setModus("sfn-zuschlaege")}
              className={cn(
                "flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition-all duration-150 active:scale-95",
                modus === "sfn-zuschlaege"
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <Moon className="h-3.5 w-3.5" />
              <span>§ 3b Zuschläge</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Gehalt zu Stundenlohn */}
        {modus === "gehalt-zu-stundenlohn" && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4 animate-fadeIn">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Coins className="h-4 w-4 text-emerald-600" />
              <span>Monatsgehalt in Stundenlohn</span>
            </h2>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="monatsbrutto-input" className="text-xs font-semibold text-slate-700">
                  Monatliches Bruttogehalt
                </label>
                <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  {formatEuro(monatsbrutto, 0)}
                </span>
              </div>
              <div className="relative">
                <input
                  id="monatsbrutto-input"
                  type="number"
                  min="500"
                  max="50000"
                  step="50"
                  value={monatsbrutto}
                  onChange={(e) => setMonatsbrutto(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
                <span className="absolute right-3.5 top-2.5 text-xs text-slate-400 font-bold">EUR</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="wochenstunden-slider" className="text-xs font-semibold text-slate-700">
                  Wöchentliche Arbeitsstunden
                </label>
                <span className="text-xs font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
                  {wochenstunden} Std.
                </span>
              </div>
              <input
                id="wochenstunden-slider"
                type="range"
                min="5"
                max="50"
                step="0.5"
                value={wochenstunden}
                onChange={(e) => setWochenstunden(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {weeklyHoursPresets.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setWochenstunden(preset.value)}
                    className={cn(
                      "text-xs font-semibold px-2.5 py-1 rounded-lg border transition-all duration-150 active:scale-95",
                      wochenstunden === preset.value
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800 font-bold"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                    )}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sonderzahlungen */}
            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowBonuses(!showBonuses)}
                className="w-full flex items-center justify-between text-left text-xs font-bold text-slate-700 select-none py-1"
              >
                <span className="flex items-center gap-1.5">
                  <Gift className="h-4 w-4 text-emerald-600" />
                  Sonderzahlungen &amp; Boni (Optional)
                </span>
                <ChevronDown
                  className={cn("h-4 w-4 text-slate-400 transition-transform", showBonuses && "rotate-180")}
                />
              </button>

              {showBonuses && (
                <div className="mt-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-3 animate-fadeIn">
                  <div>
                    <label htmlFor="weihnachtsgeld-input" className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Weihnachtsgeld
                    </label>
                    <input
                      id="weihnachtsgeld-input"
                      type="number"
                      min="0"
                      step="100"
                      value={weihnachtsgeld}
                      onChange={(e) => setWeihnachtsgeld(Number(e.target.value))}
                      placeholder="0 €"
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900 bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="urlaubsgeld-input" className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Urlaubsgeld
                    </label>
                    <input
                      id="urlaubsgeld-input"
                      type="number"
                      min="0"
                      step="100"
                      value={urlaubsgeld}
                      onChange={(e) => setUrlaubsgeld(Number(e.target.value))}
                      placeholder="0 €"
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900 bg-white"
                    />
                  </div>
                  <div>
                    <label htmlFor="boni-input" className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Boni / Provisionen
                    </label>
                    <input
                      id="boni-input"
                      type="number"
                      min="0"
                      step="100"
                      value={sonstigeBoni}
                      onChange={(e) => setSonstigeBoni(Number(e.target.value))}
                      placeholder="0 €"
                      className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900 bg-white"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Stundenlohn zu Gehalt */}
        {modus === "stundenlohn-zu-gehalt" && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4 animate-fadeIn">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Clock className="h-4 w-4 text-emerald-600" />
              <span>Stundenlohn in Monatsgehalt</span>
            </h2>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="stundenlohn-input" className="text-xs font-semibold text-slate-700">
                  Brutto-Stundenlohn
                </label>
                <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  {formatEuro(stundenlohnEingabe)} / Std.
                </span>
              </div>
              <div className="relative">
                <input
                  id="stundenlohn-input"
                  type="number"
                  min="5"
                  max="200"
                  step="0.5"
                  value={stundenlohnEingabe}
                  onChange={(e) => setStundenlohnEingabe(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
                <span className="absolute right-3.5 top-2.5 text-xs text-slate-400 font-bold">EUR</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label htmlFor="wochenstunden-slider-2" className="text-xs font-semibold text-slate-700">
                  Wöchentliche Arbeitszeit
                </label>
                <span className="text-xs font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
                  {wochenstunden} Std.
                </span>
              </div>
              <input
                id="wochenstunden-slider-2"
                type="range"
                min="5"
                max="50"
                step="0.5"
                value={wochenstunden}
                onChange={(e) => setWochenstunden(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {weeklyHoursPresets.map((preset) => (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setWochenstunden(preset.value)}
                    className={cn(
                      "text-xs font-semibold px-2.5 py-1 rounded-lg border transition-all duration-150 active:scale-95",
                      wochenstunden === preset.value
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800 font-bold"
                        : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                    )}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Überstunden */}
        {modus === "ueberstunden" && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-4 animate-fadeIn">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <Calendar className="h-4 w-4 text-emerald-600" />
              <span>Überstunden erfassen</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ueberstunden-count" className="block text-xs font-semibold text-slate-700 mb-1">
                  Überstunden im Monat
                </label>
                <input
                  id="ueberstunden-count"
                  type="number"
                  min="1"
                  max="100"
                  step="1"
                  value={ueberstundenAnzahl}
                  onChange={(e) => setUeberstundenAnzahl(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Zuschlag
                </label>
                <div className="flex gap-2">
                  {[0, 25, 50].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setUeberstundenzuschlagProzent(rate)}
                      className={cn(
                        "flex-1 py-2 rounded-xl border text-xs font-bold transition-all duration-150 active:scale-95",
                        ueberstundenzuschlagProzent === rate
                          ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                          : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300"
                      )}
                    >
                      +{rate} %
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Steuerfreie Zuschläge nach § 3b EStG */}
        {modus === "sfn-zuschlaege" && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs space-y-3 animate-fadeIn">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 mb-3">
              <Moon className="h-4 w-4 text-emerald-600" />
              <span>Steuerfreie Zuschläge (§ 3b EStG)</span>
            </h2>

            <div className="space-y-2.5">
              {[
                { label: "Nachtarbeit (20–06 Uhr)", rate: "+25%", value: nachtstunden25, setter: setNachtstunden25 },
                { label: "Kernnacht (00–04 Uhr)", rate: "+40%", value: nachtstunden40, setter: setNachtstunden40 },
                { label: "Sonntagsarbeit", rate: "+50%", value: sonntagsstunden50, setter: setSonntagsstunden50 },
                { label: "Gesetzliche Feiertage", rate: "+125%", value: feiertagsstunden125, setter: setFeiertagsstunden125 },
                { label: "1. Mai / Weihnachten", rate: "+150%", value: feiertagsstunden150, setter: setFeiertagsstunden150 },
              ].map((row, idx) => (
                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50/50">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-800">{row.label}</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                      {row.rate}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={row.value}
                      onChange={(e) => row.setter(Number(e.target.value))}
                      className="w-16 rounded-lg border border-slate-300 px-2 py-1 text-xs text-right font-bold text-slate-900 bg-white"
                    />
                    <span className="text-xs text-slate-400">Std.</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Steuer-Einstellungen (Klappbar) */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs">
          <button
            type="button"
            onClick={() => setShowTaxSettings(!showTaxSettings)}
            className="w-full flex items-center justify-between text-left select-none"
          >
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Steuer- &amp; Sozialversicherungsdaten
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Klasse {steuerklasse} • {bundesland} • {krankenversicherung === "gesetzlich" ? "GKV" : "PKV"}
              </p>
            </div>
            <ChevronDown
              className={cn("h-4 w-4 text-slate-400 transition-transform", showTaxSettings && "rotate-180")}
            />
          </button>

          {showTaxSettings && (
            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3.5 animate-fadeIn">
              <div>
                <label htmlFor="sk-select" className="block text-xs font-semibold text-slate-700 mb-1">
                  Steuerklasse
                </label>
                <select
                  id="sk-select"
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
                <label htmlFor="bl-select" className="block text-xs font-semibold text-slate-700 mb-1">
                  Bundesland
                </label>
                <select
                  id="bl-select"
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
                <label htmlFor="kv-select" className="block text-xs font-semibold text-slate-700 mb-1">
                  Krankenversicherung
                </label>
                <select
                  id="kv-select"
                  value={krankenversicherung}
                  onChange={(e) => setKrankenversicherung(e.target.value as KrankenversicherungType)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 bg-white"
                >
                  <option value="gesetzlich">Gesetzlich (GKV)</option>
                  <option value="privat">Privat (PKV)</option>
                </select>
              </div>

              <div className="flex items-center gap-4 pt-4">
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
      </div>

      {/* Rechte Spalte: Kompakte Ergebniskarte */}
      <div id="stundenlohn-ergebnis" className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
        <div className="rounded-3xl border border-emerald-300 bg-gradient-to-b from-white to-emerald-50/30 p-5 sm:p-6 shadow-xl shadow-emerald-950/5 ring-1 ring-emerald-500/20">
          <div className="flex items-center justify-between pb-3 border-b border-emerald-100">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                Ergebnis Stundenlohn 2026
              </span>
              <h3 className="text-xl font-black text-slate-900">
                Stundenabrechnung
              </h3>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
              <Calculator className="h-5 w-5" />
            </div>
          </div>

          {/* Haupt-KPI */}
          <div className="my-5 rounded-2xl bg-white border border-emerald-200 p-4 text-center shadow-xs">
            <span className="text-xs font-semibold text-slate-500">Grundstundenlohn (Brutto)</span>
            <div className="mt-1 text-3xl font-black text-emerald-800 tracking-tight">
              {formatEuro(result.grundstundenlohn)}
              <span className="text-xs font-semibold text-slate-500"> / Std.</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Netto ca. <strong className="text-slate-700">{formatEuro(result.nettoStundenlohn)}</strong> / Std.
            </p>
          </div>

          {/* Mindestlohn Check */}
          <div
            className={cn(
              "flex items-center gap-2 p-2.5 rounded-xl border text-xs mb-4",
              result.mindestlohnStatus === "erfuellt"
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-red-50 border-red-200 text-red-900"
            )}
          >
            {result.mindestlohnStatus === "erfuellt" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-red-600 shrink-0" />
            )}
            <span className="font-bold">
              {result.mindestlohnStatus === "erfuellt"
                ? `Mindestlohn 2026 erfüllt (+${formatEuro(result.grundstundenlohn - result.mindestlohnReferenz)} über 13,90 €)`
                : `Achtung: Unter Mindestlohn (-${formatEuro(result.mindestlohnDifferenz)} unter 13,90 €)`}
            </span>
          </div>

          {/* Monats- und Jahreswerte */}
          <div className="grid grid-cols-2 gap-2.5 mb-4">
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <span className="text-[11px] text-slate-500 block">Monatsbrutto</span>
              <span className="text-base font-bold text-slate-900 block mt-0.5">
                {formatEuro(result.monatsbruttoErrechnet, 0)}
              </span>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <span className="text-[11px] text-slate-500 block">Effektiver Stundensatz</span>
              <span className="text-base font-bold text-emerald-700 block mt-0.5">
                {formatEuro(result.effektiverStundenlohn)}
              </span>
            </div>
          </div>

          {/* Überstunden Ergebnis */}
          {modus === "ueberstunden" && (
            <div className="rounded-2xl bg-amber-50/80 border border-amber-200 p-3.5 space-y-1.5 text-xs">
              <span className="font-bold text-amber-900 block">
                Überstunden ({input.ueberstundenAnzahl} Std. à {formatEuro(result.grundstundenlohn * (1 + ueberstundenzuschlagProzent / 100))})
              </span>
              <div className="flex justify-between text-slate-700">
                <span>Brutto:</span>
                <span className="font-bold">{formatEuro(result.ueberstundenVerguetungBrutto)}</span>
              </div>
              <div className="flex justify-between text-emerald-800 font-extrabold text-sm">
                <span>Netto ca.:</span>
                <span>{formatEuro(result.ueberstundenVerguetungNetto)}</span>
              </div>
              <div className="pt-1.5 border-t border-amber-200/60 flex justify-between text-slate-500 text-[11px]">
                <span>Freizeitausgleich:</span>
                <span className="font-medium">
                  {result.freizeitausgleichStunden} Std. (~{formatGermanNumber(result.freizeitausgleichTage, 1)} Tage)
                </span>
              </div>
            </div>
          )}

          {/* § 3b Steuerfreie Zuschläge Ergebnis */}
          {modus === "sfn-zuschlaege" && (
            <div className="rounded-2xl bg-indigo-50/80 border border-indigo-200 p-3.5 space-y-2 text-xs">
              <div className="flex justify-between items-center pb-1.5 border-b border-indigo-200/60">
                <span className="font-bold text-indigo-950">Steuerfreier Bonus (§ 3b)</span>
                <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                  100% Netto
                </span>
              </div>
              <div className="text-center py-2 bg-white rounded-xl border border-indigo-100">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Netto-Zuschlag</span>
                <span className="text-2xl font-black text-indigo-900 block mt-0.5">
                  +{formatEuro(result.sfnSteuerfreiNetto)}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Floating Bottom Bar (< lg screens) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3 shadow-lg lg:hidden flex items-center justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
            {modus === "sfn-zuschlaege"
              ? "Steuerfreier Bonus:"
              : modus === "ueberstunden"
              ? "Überstunden Netto:"
              : "Grundlohn (Brutto):"}
          </p>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-black text-emerald-800 tracking-tight">
              {modus === "sfn-zuschlaege"
                ? `+${formatEuro(result.sfnSteuerfreiNetto)}`
                : modus === "ueberstunden"
                ? formatEuro(result.ueberstundenVerguetungNetto)
                : `${formatEuro(result.grundstundenlohn)} / Std.`}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            document.getElementById("stundenlohn-ergebnis")?.scrollIntoView({ behavior: "smooth" });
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
