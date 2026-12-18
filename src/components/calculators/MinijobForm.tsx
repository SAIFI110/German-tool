"use client";

import { useState } from "react";
import { MINDESTLOHN_2026, MINIJOB_GRENZE_2026, calculateMinijob } from "@/lib/calculations/minijob";

const eur = (value: number) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(value);

export function MinijobForm() {
  const [stundenlohn, setStundenlohn] = useState(MINDESTLOHN_2026);
  const [stunden, setStunden] = useState(40);
  const [rvBefreit, setRvBefreit] = useState(true);
  const [gkv, setGkv] = useState(true);

  const verdienst = Math.round(stundenlohn * stunden * 100) / 100;
  const result = calculateMinijob({
    verdienstMonat: verdienst,
    rvBefreit,
    gesetzlichKrankenversichert: gkv,
    pauschsteuer: true,
  });
  const unterMindestlohn = stundenlohn < MINDESTLOHN_2026;
  const maxStunden = Math.floor((MINIJOB_GRENZE_2026 / Math.max(stundenlohn, 0.01)) * 10) / 10;

  return (
    <div className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 md:grid-cols-2">
      <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
        <label className="block text-sm font-medium text-slate-800">
          Stundenlohn in €
          <input
            type="number"
            inputMode="decimal"
            min={0}
            step={0.01}
            value={stundenlohn}
            onChange={(event) => setStundenlohn(Number(event.target.value) || 0)}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 tabular-nums focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
          />
        </label>
        <label className="block text-sm font-medium text-slate-800">
          Stunden im Monat
          <input
            type="number"
            inputMode="decimal"
            min={0}
            step={0.5}
            value={stunden}
            onChange={(event) => setStunden(Number(event.target.value) || 0)}
            className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 tabular-nums focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-700/20"
          />
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-800">
          <input type="checkbox" checked={rvBefreit} onChange={(event) => setRvBefreit(event.target.checked)} />
          Von der Rentenversicherungspflicht befreit
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-800">
          <input type="checkbox" checked={gkv} onChange={(event) => setGkv(event.target.checked)} />
          Gesetzlich krankenversichert
        </label>
        <p className="text-xs text-slate-500">
          Mit {eur(stundenlohn)} pro Stunde bleibst du bis {maxStunden.toLocaleString("de-DE")} Stunden im Monat unter der
          Grenze von {eur(MINIJOB_GRENZE_2026)}.
        </p>
      </form>

      <div aria-live="polite" className="space-y-3">
        {unterMindestlohn && (
          <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            Der Stundenlohn liegt unter dem Mindestlohn von {eur(MINDESTLOHN_2026)}.
          </p>
        )}
        {result.ueberGrenze && (
          <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            {eur(verdienst)} liegen über der Minijob-Grenze von {eur(MINIJOB_GRENZE_2026)}. Das wäre ein Midijob mit
            regulären, aber verringerten Sozialbeiträgen.
          </p>
        )}
        <dl className="divide-y divide-slate-100 text-sm">
          <div className="flex justify-between py-2">
            <dt className="text-slate-600">Verdienst im Monat</dt>
            <dd className="tabular-nums text-slate-900">{eur(result.verdienstMonat)}</dd>
          </div>
          <div className="flex justify-between py-2">
            <dt className="text-slate-600">Eigenanteil Rentenversicherung</dt>
            <dd className="tabular-nums text-slate-900">− {eur(result.rvArbeitnehmer)}</dd>
          </div>
          <div className="flex justify-between py-2 font-bold">
            <dt className="text-slate-900">Netto für dich</dt>
            <dd className="tabular-nums text-slate-900">{eur(result.nettoMonat)}</dd>
          </div>
          <div className="flex justify-between py-2">
            <dt className="text-slate-600">Arbeitgeber: Rente 15 %</dt>
            <dd className="tabular-nums text-slate-900">{eur(result.rvArbeitgeber)}</dd>
          </div>
          <div className="flex justify-between py-2">
            <dt className="text-slate-600">Arbeitgeber: Krankenversicherung 13 %</dt>
            <dd className="tabular-nums text-slate-900">{eur(result.kvArbeitgeber)}</dd>
          </div>
          <div className="flex justify-between py-2">
            <dt className="text-slate-600">Arbeitgeber: Pauschsteuer 2 %</dt>
            <dd className="tabular-nums text-slate-900">{eur(result.pauschsteuer)}</dd>
          </div>
          <div className="flex justify-between py-2 font-semibold">
            <dt className="text-slate-900">Kosten Arbeitgeber (ohne Umlagen)</dt>
            <dd className="tabular-nums text-slate-900">{eur(result.arbeitgeberKostenMonat)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
