import type { Metadata } from "next";
import Link from "next/link";
import { BruttoNettoForm } from "@/components/calculators/BruttoNettoForm";
import { CalculatorCluster } from "@/components/CalculatorCluster";
import { FAQJsonLd } from "@/components/FAQJsonLd";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { SourcesList } from "@/components/shared/SourcesList";
import { salaryAmountPath } from "@/lib/content/salaryAmounts";
import { ASSUMPTIONS_TEXT, eur, num, scenario } from "@/lib/content/salaryScenarios";
import { CONTENT_UPDATED_AT, CONTENT_UPDATED_LABEL, SALARY_SOURCES } from "@/lib/content/sources";

const PATH = "/steuerklasse-4-rechner";
const TITLE = "Steuerklasse 4 Rechner 2026: Netto für Verheiratete berechnen";
const DESCRIPTION =
  "Steuerklasse 4 Rechner 2026: Netto bei 4/4 berechnen und mit 3/5 vergleichen. Mit Tabelle für 2.000 bis 5.000 € Brutto und den amtlichen Werten 2026.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["Steuerklasse 4 Rechner", "Steuerklasse 4 Netto", "Steuerklasse 4/4 oder 3/5", "Steuerklasse 4 2026"],
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://bruttos.de${PATH}`, type: "article", locale: "de_DE" },
};

const TABLE_AMOUNTS = [2000, 2500, 3000, 3500, 4000, 4500, 5000];
const LINKED_AMOUNTS = new Set([2000, 2500, 3000, 3500, 4000, 4500, 5000]);

/** Paar mit ungleichen Gehältern: monatliches Netto bei 4/4, 3/5 und 5/3. */
const COUPLE = { hoeher: 4000, niedriger: 2500 };

const FAQS: FAQItem[] = [
  {
    question: "Wer bekommt Steuerklasse 4?",
    answer:
      "Verheiratete und eingetragene Lebenspartner, die beide Arbeitslohn beziehen, sind nach der Heirat automatisch in Steuerklasse 4. Sie können gemeinsam zur Kombination 3/5 wechseln oder das Faktorverfahren (4/4 mit Faktor) wählen.",
  },
  {
    question: "Ist Steuerklasse 4 dasselbe wie Steuerklasse 1?",
    answer:
      "Bei der monatlichen Lohnsteuer ja: Klasse 4 rechnet mit demselben Tarif und denselben Freibeträgen wie Klasse 1. Der Unterschied kommt erst mit der gemeinsamen Steuererklärung, bei der das Ehegattensplitting gilt.",
  },
  {
    question: "Lohnt sich 3/5 statt 4/4?",
    answer:
      "Bei sehr unterschiedlichen Gehältern bringt 3/5 monatlich mehr Netto. Die Jahressteuer ändert das aber nicht: Sie wird mit der Steuererklärung ausgeglichen, und bei 3/5 ist eine Steuererklärung Pflicht. Es kann also zu einer Nachzahlung kommen. Für Lohnersatzleistungen wie Elterngeld kann die Steuerklasse dagegen eine Rolle spielen.",
  },
  {
    question: "Was ist das Faktorverfahren?",
    answer:
      "Beim Faktorverfahren bleiben beide Partner in Klasse 4, die Lohnsteuer wird aber mit einem Faktor kleiner als 1 verringert. So verteilt sich der Splittingvorteil schon im Monat passend auf beide Gehälter. Unser Rechner bildet das Faktorverfahren nicht ab.",
  },
];

export default function Steuerklasse4RechnerPage() {
  const rows = TABLE_AMOUNTS.map((amount) => ({ amount, result: scenario(amount, { steuerklasse: 4 }) }));
  const couple = [
    {
      label: "4/4",
      a: scenario(COUPLE.hoeher, { steuerklasse: 4 }).nettoMonat,
      b: scenario(COUPLE.niedriger, { steuerklasse: 4 }).nettoMonat,
    },
    {
      label: "3/5 (höheres Gehalt in 3)",
      a: scenario(COUPLE.hoeher, { steuerklasse: 3 }).nettoMonat,
      b: scenario(COUPLE.niedriger, { steuerklasse: 5 }).nettoMonat,
    },
    {
      label: "5/3 (niedrigeres Gehalt in 3)",
      a: scenario(COUPLE.hoeher, { steuerklasse: 5 }).nettoMonat,
      b: scenario(COUPLE.niedriger, { steuerklasse: 3 }).nettoMonat,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <FAQJsonLd name="Steuerklasse 4 Rechner 2026" url={`https://bruttos.de${PATH}`} description={DESCRIPTION} faqs={FAQS} />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">Steuerklasse 4 Rechner 2026</h1>
          <p className="mt-3 text-base text-slate-700 sm:text-lg">
            In Steuerklasse 4 wird die Lohnsteuer im Monat genauso berechnet wie in Klasse 1. Bei 3.000 Euro brutto bleiben
            rund <strong className="tabular-nums">{eur(scenario(3000, { steuerklasse: 4 }).nettoMonat)}</strong> netto.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Aktualisiert am <time dateTime={CONTENT_UPDATED_AT}>{CONTENT_UPDATED_LABEL}</time> · Werte für das Jahr 2026
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-8 px-4 pt-8">
        <BruttoNettoForm initialBrutto={3000} initialSteuerklasse={4} />

        <section aria-labelledby="tabelle" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="tabelle" className="text-lg font-bold text-slate-900">
            Netto in Steuerklasse 4: Tabelle 2026
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th scope="col" className="py-2 pr-3 font-medium">Brutto</th>
                  <th scope="col" className="py-2 pr-3 text-right font-medium">Lohnsteuer</th>
                  <th scope="col" className="py-2 pr-3 text-right font-medium">Sozialbeiträge</th>
                  <th scope="col" className="py-2 text-right font-medium">Netto</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ amount, result }) => (
                  <tr key={amount} className="border-b border-slate-100">
                    <th scope="row" className="py-2 pr-3 font-semibold tabular-nums text-slate-900">
                      {LINKED_AMOUNTS.has(amount) ? (
                        <Link href={salaryAmountPath(amount)} className="underline underline-offset-2 hover:text-emerald-800">
                          {num(amount)} €
                        </Link>
                      ) : (
                        `${num(amount)} €`
                      )}
                    </th>
                    <td className="py-2 pr-3 text-right tabular-nums text-slate-700">{eur(result.steuernMonat.lohnsteuer)}</td>
                    <td className="py-2 pr-3 text-right tabular-nums text-slate-700">{eur(result.sozialabgabenMonat.gesamtAN)}</td>
                    <td className="py-2 text-right font-semibold tabular-nums text-slate-900">{eur(result.nettoMonat)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">{ASSUMPTIONS_TEXT}</p>
        </section>

        <section aria-labelledby="vergleich" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="vergleich" className="text-lg font-bold text-slate-900">
            4/4 oder 3/5? Ein Beispiel
          </h2>
          <p className="mt-2 text-sm text-slate-700">
            Ein Paar verdient {num(COUPLE.hoeher)} € und {num(COUPLE.niedriger)} € brutto im Monat. So viel kommt je nach
            Kombination monatlich zusammen an:
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[460px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th scope="col" className="py-2 pr-3 font-medium">Kombination</th>
                  <th scope="col" className="py-2 pr-3 text-right font-medium">Netto {num(COUPLE.hoeher)} €</th>
                  <th scope="col" className="py-2 pr-3 text-right font-medium">Netto {num(COUPLE.niedriger)} €</th>
                  <th scope="col" className="py-2 text-right font-medium">Zusammen</th>
                </tr>
              </thead>
              <tbody>
                {couple.map((row) => (
                  <tr key={row.label} className="border-b border-slate-100">
                    <th scope="row" className="py-2 pr-3 font-semibold text-slate-900">{row.label}</th>
                    <td className="py-2 pr-3 text-right tabular-nums text-slate-700">{eur(row.a)}</td>
                    <td className="py-2 pr-3 text-right tabular-nums text-slate-700">{eur(row.b)}</td>
                    <td className="py-2 text-right font-semibold tabular-nums text-slate-900">{eur(row.a + row.b)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-slate-700">
            Mit 3/5 kommt im Monat mehr an, wenn das höhere Gehalt in Klasse 3 liegt. Die Steuer für das ganze Jahr ist
            aber in allen Fällen gleich; der Unterschied wird mit der Steuererklärung ausgeglichen.
          </p>
        </section>

        <FAQAccordion items={FAQS} title="Häufige Fragen zu Steuerklasse 4" subtitle="Antworten mit den Werten für 2026" titleAs="h2" disableSchema />

        <SourcesList sources={SALARY_SOURCES} />

        <CalculatorCluster current={PATH} />
      </main>
    </div>
  );
}
