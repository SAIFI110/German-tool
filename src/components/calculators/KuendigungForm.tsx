"use client";

import { useState, useEffect } from "react";
import { KuendigungData, Kuendigungsart } from "@/lib/types/kuendigung";
import { calculateEarliestExitDate, formatGermanDate } from "@/lib/calculations/noticePeriodBGB";
import { LetterPreview } from "./LetterPreview";
import {
  User,
  Building,
  Calendar,
  Eye,
  PenTool,
} from "lucide-react";

export function KuendigungForm() {
  const todayISO = new Date().toISOString().split("T")[0];
  const initialCalculatedDate = calculateEarliestExitDate(todayISO, "ordentlich");

  const [formData, setFormData] = useState<KuendigungData>({
    vorname: "Max",
    nachname: "Mustermann",
    strasse: "Musterstraße 12",
    plzOrt: "10115 Berlin",
    telefon: "",
    email: "",

    firma: "Beispiel Digital GmbH",
    ansprechpartner: "Personalabteilung",
    empfaengerStrasse: "Innovationsallee 42",
    empfaengerPlzOrt: "10117 Berlin",

    personalnummer: "",
    eintrittsdatum: "",
    kuendigungsart: "ordentlich",
    zugangsdatum: todayISO,
    austrittsdatum: initialCalculatedDate,
    hilfsweiseZumNaechstmoeglichen: true,

    arbeitszeugnis: true,
    zwischenzeugnis: false,
    resturlaub: true,
    bestaetigung: true,
    freistellung: false,

    unterschriftOrt: "Berlin",
    datum: todayISO,
  });

  const [useCustomExitDate, setUseCustomExitDate] = useState(false);
  const [mobileActiveTab, setMobileActiveTab] = useState<"form" | "preview">("form");

  // Automatically recalculate earliest exit date when zugangsdatum or kuendigungsart changes
  useEffect(() => {
    if (!useCustomExitDate) {
      const calculated = calculateEarliestExitDate(formData.zugangsdatum, formData.kuendigungsart);
      setFormData((prev) => ({ ...prev, austrittsdatum: calculated }));
    }
  }, [formData.zugangsdatum, formData.kuendigungsart, useCustomExitDate]);

  const updateField = (field: keyof KuendigungData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleKuendigungsartChange = (art: Kuendigungsart) => {
    updateField("kuendigungsart", art);
    const calculated = calculateEarliestExitDate(formData.zugangsdatum, art);
    updateField("austrittsdatum", calculated);
    setUseCustomExitDate(false);
  };

  const earliestCalculated = calculateEarliestExitDate(formData.zugangsdatum, formData.kuendigungsart);

  const getExitDateHelper = () => {
    switch (formData.kuendigungsart) {
      case "ordentlich":
        return `Fristgerecht zum: ${formatGermanDate(earliestCalculated)}`;
      case "probezeit":
        return `2 Wochen Frist: ${formatGermanDate(earliestCalculated)}`;
      case "fristlos":
        return "Mit sofortiger Wirkung";
      case "aufhebung":
        return "Zum vereinbarten Wunschtermin";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-8 w-full">
      {/* Mobile Tab Switcher (< lg) */}
      <div className="lg:hidden flex rounded-xl bg-slate-200/80 p-1 text-xs font-bold">
        <button
          type="button"
          onClick={() => setMobileActiveTab("form")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all ${
            mobileActiveTab === "form"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <PenTool className="h-3.5 w-3.5" />
          <span>Formular bearbeiten</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileActiveTab("preview")}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all ${
            mobileActiveTab === "preview"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          <span>Live-Vorschau &amp; PDF</span>
        </button>
      </div>

      {/* 2-Column Split Layout on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ================= LEFT COLUMN: Form Inputs (7 cols) ================= */}
        <div className={`lg:col-span-7 space-y-6 ${mobileActiveTab === "preview" ? "hidden lg:block" : "block"}`}>
          {/* Card 1: Absender & Empfänger */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-2xs">
                  1
                </span>
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Beteiligte Parteien
                </h2>
              </div>
            </div>

            {/* Arbeitnehmer (Absender) */}
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-emerald-600" />
                <span>Deine Absenderangaben</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">Vorname</label>
                  <input
                    type="text"
                    value={formData.vorname}
                    onChange={(e) => updateField("vorname", e.target.value)}
                    placeholder="Max"
                    className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">Nachname</label>
                  <input
                    type="text"
                    value={formData.nachname}
                    onChange={(e) => updateField("nachname", e.target.value)}
                    placeholder="Mustermann"
                    className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">Straße &amp; Hausnummer</label>
                  <input
                    type="text"
                    value={formData.strasse}
                    onChange={(e) => updateField("strasse", e.target.value)}
                    placeholder="Musterstraße 12"
                    className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">PLZ &amp; Ort</label>
                  <input
                    type="text"
                    value={formData.plzOrt}
                    onChange={(e) => {
                      updateField("plzOrt", e.target.value);
                      if (!formData.unterschriftOrt) {
                        updateField("unterschriftOrt", e.target.value.replace(/^[0-9\s]+/, ""));
                      }
                    }}
                    placeholder="10115 Berlin"
                    className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Arbeitgeber (Empfänger) */}
            <div className="space-y-3 pt-3 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Building className="h-3.5 w-3.5 text-slate-700" />
                <span>Arbeitgeber (Empfänger)</span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">Firmenname</label>
                  <input
                    type="text"
                    value={formData.firma}
                    onChange={(e) => updateField("firma", e.target.value)}
                    placeholder="Musterfirma GmbH"
                    className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">Ansprechpartner / Abteilung</label>
                  <input
                    type="text"
                    value={formData.ansprechpartner}
                    onChange={(e) => updateField("ansprechpartner", e.target.value)}
                    placeholder="Personalabteilung / z.Hd. Herrn Müller"
                    className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">Straße der Firma</label>
                  <input
                    type="text"
                    value={formData.empfaengerStrasse}
                    onChange={(e) => updateField("empfaengerStrasse", e.target.value)}
                    placeholder="Innovationsstraße 1"
                    className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-500">PLZ &amp; Ort der Firma</label>
                  <input
                    type="text"
                    value={formData.empfaengerPlzOrt}
                    onChange={(e) => updateField("empfaengerPlzOrt", e.target.value)}
                    placeholder="10117 Berlin"
                    className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Card 2: Kündigungsart & Fristenrechner (§ 622 BGB) */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-2xs">
                  2
                </span>
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Kündigungsart &amp; Frist (§ 622 BGB)
                </h2>
              </div>
            </div>

            {/* Kündigungsart Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-700">Art der Kündigung</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "ordentlich", label: "Ordentlich", sub: "4 Wochen Frist" },
                  { id: "probezeit", label: "Probezeit", sub: "2 Wochen Frist" },
                  { id: "fristlos", label: "Fristlos", sub: "Sofort (§ 626)" },
                  { id: "aufhebung", label: "Aufhebung", sub: "Einvernehmlich" },
                ].map((item) => {
                  const isActive = formData.kuendigungsart === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleKuendigungsartChange(item.id as Kuendigungsart)}
                      className={`flex flex-col items-center justify-center p-2.5 rounded-xl transition-all ${
                        isActive
                          ? "ring-2 ring-emerald-500 bg-emerald-50 border border-emerald-500 text-emerald-950 font-bold shadow-xs"
                          : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-bold">{item.label}</span>
                      <span className="text-[10px] text-slate-500">{item.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Zugang & Berechnetes Austrittsdatum */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Datum des Zugangs (Übergabe)</span>
                </label>
                <input
                  type="date"
                  value={formData.zugangsdatum}
                  onChange={(e) => updateField("zugangsdatum", e.target.value)}
                  className="w-full mt-1.5 rounded-xl border border-slate-200 bg-white p-2.5 text-xs sm:text-sm font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                />
                <p className="text-[10px] text-slate-400 mt-1">Tag, an dem der Arbeitgeber das Schreiben erhält.</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 flex items-center justify-between">
                  <span>Austrittsdatum</span>
                  <button
                    type="button"
                    onClick={() => setUseCustomExitDate(!useCustomExitDate)}
                    className="text-[11px] text-emerald-700 hover:underline font-medium"
                  >
                    {useCustomExitDate ? "Gesetzlich berechnen" : "Manuell anpassen"}
                  </button>
                </label>

                <input
                  type="date"
                  value={formData.austrittsdatum}
                  disabled={!useCustomExitDate}
                  onChange={(e) => updateField("austrittsdatum", e.target.value)}
                  className="w-full mt-1.5 rounded-xl border border-slate-200 bg-white p-2.5 text-xs sm:text-sm font-bold text-slate-900 shadow-xs disabled:bg-slate-50 disabled:text-slate-700 focus:border-emerald-500 focus:outline-none"
                />

                <p className="text-[10px] text-emerald-800 font-medium mt-1">
                  {getExitDateHelper()}
                </p>
              </div>
            </div>

            {/* Optional Contracts Meta */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
              <div>
                <label className="text-[11px] font-semibold text-slate-500">Personalnummer (optional)</label>
                <input
                  type="text"
                  value={formData.personalnummer}
                  onChange={(e) => updateField("personalnummer", e.target.value)}
                  placeholder="z.B. 12345"
                  className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-500">Kündigungsort (für Unterschrift)</label>
                <input
                  type="text"
                  value={formData.unterschriftOrt}
                  onChange={(e) => updateField("unterschriftOrt", e.target.value)}
                  placeholder="Berlin"
                  className="w-full mt-1 rounded-xl border border-slate-200 bg-white p-2 text-xs font-semibold text-slate-800 shadow-xs focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Hilfsweise Klausel Toggle */}
            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700">
                <input
                  type="checkbox"
                  checked={formData.hilfsweiseZumNaechstmoeglichen}
                  onChange={(e) => updateField("hilfsweiseZumNaechstmoeglichen", e.target.checked)}
                  className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
                <span>Hilfsweise Kündigung zum nächstmöglichen Termin beifügen (Rechtssicherheits-Standard)</span>
              </label>
            </div>
          </section>

          {/* Card 3: Optionen & Klauseln */}
          <section className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-2xs">
                  3
                </span>
                <h2 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                  Rechtliche Klauseln &amp; Wünsche
                </h2>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={formData.arbeitszeugnis}
                  onChange={(e) => updateField("arbeitszeugnis", e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
                <div>
                  <p className="text-xs font-bold text-slate-800">Qualifiziertes Arbeitszeugnis anfordern</p>
                  <p className="text-[11px] text-slate-500">
                    Gesetzlicher Anspruch nach § 109 GewO mit Beurteilung von Führung und Leistung.
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={formData.resturlaub}
                  onChange={(e) => updateField("resturlaub", e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
                <div>
                  <p className="text-xs font-bold text-slate-800">Resturlaub &amp; Überstundenausgleich geltend machen</p>
                  <p className="text-[11px] text-slate-500">
                    Verbleibende Urlaubstage gewähren oder finanziell abgelten lassen.
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={formData.bestaetigung}
                  onChange={(e) => updateField("bestaetigung", e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
                <div>
                  <p className="text-xs font-bold text-slate-800">Schriftliche Eingangsbestätigung fordern</p>
                  <p className="text-[11px] text-slate-500">
                    Fügt Bestätigungsbitte und optionalen Empfangs-Abschnitt am Briefende hinzu.
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                <input
                  type="checkbox"
                  checked={formData.freistellung}
                  onChange={(e) => updateField("freistellung", e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 h-4 w-4"
                />
                <div>
                  <p className="text-xs font-bold text-slate-800">Bezahlte Freistellung erbitten (optional)</p>
                  <p className="text-[11px] text-slate-500">
                    Freistellung von der Arbeitspflicht unter Fortzahlung des regulären Gehalts.
                  </p>
                </div>
              </label>
            </div>
          </section>
        </div>

        {/* ================= RIGHT COLUMN: Sticky Live Letter Preview (5 cols) ================= */}
        <div
          id="preview-section"
          className={`lg:col-span-5 lg:sticky lg:top-20 space-y-4 ${
            mobileActiveTab === "form" ? "hidden lg:block" : "block"
          }`}
        >
          <LetterPreview data={formData} />
        </div>
      </div>
    </div>
  );
}
