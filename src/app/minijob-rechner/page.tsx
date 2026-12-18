import type { Metadata } from "next";
import Link from "next/link";
import { MinijobForm } from "@/components/calculators/MinijobForm";
import { CalculatorCluster } from "@/components/CalculatorCluster";
import { FAQJsonLd } from "@/components/FAQJsonLd";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { SourcesList } from "@/components/shared/SourcesList";
import { MINIJOB_GRENZE_2026, calculateMinijob } from "@/lib/calculations/minijob";
import { CONTENT_UPDATED_AT, CONTENT_UPDATED_LABEL, SOURCES } from "@/lib/content/sources";
import { eur } from "@/lib/content/salaryScenarios";

const PATH = "/minijob-rechner";
const TITLE = "Minijob-Rechner 2026: 603-€-Grenze, Netto und Arbeitgeberkosten";
const DESCRIPTION =
  "Minijob 2026 berechnen: Grenze 603 € im Monat, bis zu 43 Stunden beim Mindestlohn von 13,90 €. Netto mit und ohne Rentenversicherung und was der Arbeitgeber zahlt.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["Minijob Rechner", "Minijob 2026", "Minijob 603 Euro", "Minijob Stunden Mindestlohn", "Minijob Arbeitgeber Kosten"],
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://bruttos.de${PATH}`, type: "article", locale: "de_DE" },
};

const FAQS: FAQItem[] = [
  {
    question: "Wie viel darf ich 2026 im Minijob verdienen?",
    answer:
      "Die Verdienstgrenze liegt 2026 bei 603 Euro im Monat. Sie ist an den Mindestlohn gekoppelt (13,90 Euro × 130 ÷ 3, aufgerundet). Ab 2027 steigt sie mit dem Mindestlohn von 14,60 Euro auf 633 Euro.",
  },
  {
    question: "Wie viele Stunden darf ich im Minijob arbeiten?",
    answer:
      "Beim Mindestlohn von 13,90 Euro sind es höchstens rund 43 Stunden im Monat (603 ÷ 13,90 = 43,38). Bei einem höheren Stundenlohn sind es entsprechend weniger Stunden.",
  },
  {
    question: "Muss ich im Minijob Rentenversicherung zahlen?",
    answer:
      "Grundsätzlich ja: Der Arbeitgeber zahlt 15 %, du stockst auf den vollen Beitragssatz von 18,6 % auf, also 3,6 % deines Verdienstes. Bei 603 Euro sind das 21,71 Euro im Monat. Du kannst dich davon schriftlich bei deinem Arbeitgeber befreien lassen; dann zahlst du nichts, erwirbst aber auch weniger Rentenansprüche.",
  },
  {
    question: "Zahle ich im Minijob Steuern?",
    answer:
      "Meist nicht. Üblich ist, dass der Arbeitgeber eine Pauschsteuer von 2 % zahlt, die Lohnsteuer, Solidaritätszuschlag und Kirchensteuer abdeckt. Der Arbeitgeber kann stattdessen auch nach deiner Steuerklasse abrechnen.",
  },
  {
    question: "Was kostet ein Minijob den Arbeitgeber?",
    answer: `Bei ${eur(MINIJOB_GRENZE_2026)} zahlt der Arbeitgeber 15 % Rentenversicherung, 13 % Krankenversicherung (wenn du gesetzlich versichert bist) und 2 % Pauschsteuer, zusammen ${eur(calculateMinijob({ verdienstMonat: MINIJOB_GRENZE_2026, rvBefreit: true, gesetzlichKrankenversichert: true, pauschsteuer: true }).arbeitgeberKostenMonat)} im Monat. Dazu kommen Umlagen und die Unfallversicherung.`,
  },
  {
    question: "Darf ich die 603 Euro einmal überschreiten?",
    answer:
      "Ein gelegentliches und nicht vorhersehbares Überschreiten, etwa durch eine Krankheitsvertretung, ist in bis zu zwei Monaten im Jahr erlaubt. Wer regelmäßig mehr verdient, ist im Midijob mit verringerten Sozialbeiträgen.",
  },
];

const TABLE_AMOUNTS = [200, 300, 400, 500, MINIJOB_GRENZE_2026];

export default function MinijobRechnerPage() {
  const rows = TABLE_AMOUNTS.map((amount) => ({
    amount,
    pflicht: calculateMinijob({ verdienstMonat: amount, rvBefreit: false, gesetzlichKrankenversichert: true, pauschsteuer: true }),
    befreit: calculateMinijob({ verdienstMonat: amount, rvBefreit: true, gesetzlichKrankenversichert: true, pauschsteuer: true }),
  }));

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <FAQJsonLd name="Minijob-Rechner 2026" url={`https://bruttos.de${PATH}`} description={DESCRIPTION} faqs={FAQS} />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">Minijob-Rechner 2026</h1>
          <p className="mt-3 text-base text-slate-700 sm:text-lg">
            Im Minijob darfst du 2026 bis zu <strong>603 Euro im Monat</strong> verdienen. Beim Mindestlohn von 13,90 Euro
            sind das rund 43 Stunden.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Aktualisiert am <time dateTime={CONTENT_UPDATED_AT}>{CONTENT_UPDATED_LABEL}</time> · Werte für das Jahr 2026
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-8 px-4 pt-8">
        <MinijobForm />

        <section aria-labelledby="tabelle" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="tabelle" className="text-lg font-bold text-slate-900">
            Minijob-Tabelle 2026
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th scope="col" className="py-2 pr-3 font-medium">Verdienst</th>
                  <th scope="col" className="py-2 pr-3 text-right font-medium">Netto mit Rentenbeitrag</th>
                  <th scope="col" className="py-2 pr-3 text-right font-medium">Netto befreit</th>
                  <th scope="col" className="py-2 text-right font-medium">Kosten Arbeitgeber</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.amount} className="border-b border-slate-100">
                    <th scope="row" className="py-2 pr-3 font-semibold tabular-nums text-slate-900">{eur(row.amount)}</th>
                    <td className="py-2 pr-3 text-right tabular-nums text-slate-700">{eur(row.pflicht.nettoMonat)}</td>
                    <td className="py-2 pr-3 text-right tabular-nums text-slate-700">{eur(row.befreit.nettoMonat)}</td>
                    <td className="py-2 text-right tabular-nums text-slate-700">{eur(row.pflicht.arbeitgeberKostenMonat)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Gewerblicher Minijob, gesetzlich krankenversichert, Pauschsteuer zahlt der Arbeitgeber. Arbeitgeberkosten
            ohne Umlagen und Unfallversicherung. Minijobs in Privathaushalten haben niedrigere Sätze.
          </p>
        </section>

        <section aria-labelledby="erklaerung" className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 sm:p-8">
          <h2 id="erklaerung" className="text-lg font-bold text-slate-900">
            So funktioniert der Minijob 2026
          </h2>
          <p>
            Die Grenze für Minijobs ist seit Oktober 2022 an den Mindestlohn gekoppelt. Mit dem Mindestlohn von 13,90 Euro
            ergibt sich für 2026 eine Grenze von 603 Euro im Monat. Arbeitest du für einen höheren Stundenlohn, sinkt die
            Zahl der Stunden, die du arbeiten darfst.
          </p>
          <p>
            Für dich ist der Minijob meist abgabenfrei. Nur in der Rentenversicherung zahlst du einen kleinen Eigenanteil
            von 3,6 %, wenn du dich nicht befreien lässt. Bei sehr kleinen Verdiensten unter 175 Euro wird dieser Beitrag
            von mindestens 175 Euro berechnet.
          </p>
          <p>
            Der Arbeitgeber zahlt pauschale Beiträge: 15 % zur Rentenversicherung, 13 % zur Krankenversicherung und
            meist 2 % Pauschsteuer. Verdienst du regelmäßig mehr als 603 Euro, bist du im Übergangsbereich (Midijob) bis
            2.000 Euro. Was dann netto übrig bleibt, zeigt der{" "}
            <Link href="/brutto-netto-rechner" className="font-semibold text-emerald-800 underline underline-offset-2">
              Brutto-Netto-Rechner
            </Link>
            . Die Grundlage, den Mindestlohn, berechnet der{" "}
            <Link href="/mindestlohn-rechner" className="font-semibold text-emerald-800 underline underline-offset-2">
              Mindestlohn-Rechner
            </Link>
            .
          </p>
        </section>

        <FAQAccordion items={FAQS} title="Häufige Fragen zum Minijob" subtitle="Antworten mit den Werten für 2026" titleAs="h2" disableSchema />

        <SourcesList
          sources={[SOURCES.minijobGrenze, SOURCES.mindestlohn, SOURCES.minijobRv, SOURCES.minijobKv, SOURCES.pauschsteuer]}
        />

        <CalculatorCluster current={PATH} />
      </main>
    </div>
  );
}
