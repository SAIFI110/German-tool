import type { Metadata } from "next";
import Link from "next/link";
import { BruttoNettoForm } from "@/components/calculators/BruttoNettoForm";
import { CalculatorCluster } from "@/components/CalculatorCluster";
import { FAQJsonLd } from "@/components/FAQJsonLd";
import { FAQAccordion, type FAQItem } from "@/components/shared/FAQAccordion";
import { SourcesList } from "@/components/shared/SourcesList";
import { SALARY_AMOUNTS, getSalaryAmount, salaryAmountPath } from "@/lib/content/salaryAmounts";
import {
  ASSUMPTIONS_TEXT,
  eur,
  eurRound,
  num,
  pct,
  scenario,
  taxClassScenario,
} from "@/lib/content/salaryScenarios";
import { CONTENT_UPDATED_AT, CONTENT_UPDATED_LABEL, SALARY_SOURCES } from "@/lib/content/sources";
import type { Steuerklasse } from "@/lib/types/calculator";

const SITE_URL = "https://bruttos.de";
const UEBERGANGSBEREICH_OBERGRENZE = 2000;

const TAX_CLASS_NOTES: Record<Steuerklasse, string> = {
  1: "Ledig, ohne Kinder",
  2: "Alleinerziehend (gerechnet mit 1 Kind)",
  3: "Verheiratet, Partner in Klasse 5 oder ohne Lohn",
  4: "Verheiratet, beide mit ähnlichem Lohn",
  5: "Verheiratet, Partner in Klasse 3",
  6: "Zweiter oder weiterer Job",
};

const formatAmount = (amount: number) => num(amount);

/** Kurzbeschreibung mit dem berechneten Netto, damit jede Seite einen eigenen Text hat. */
export function salaryAmountMetadata(amount: number): Metadata {
  const result = scenario(amount);
  const label = formatAmount(amount);
  const path = salaryAmountPath(amount);
  const title = `${label} € Brutto in Netto 2026 – Wie viel bleibt übrig?`;
  const description = `${label} € brutto sind 2026 in Steuerklasse 1 rund ${eurRound(result.nettoMonat)} netto im Monat. Alle Steuerklassen, Abzüge und Arbeitgeberkosten mit den amtlichen Werten 2026.`;

  return {
    title,
    description,
    keywords: getSalaryAmount(amount).keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}${path}`,
      type: "article",
      locale: "de_DE",
    },
  };
}

function buildFaqs(amount: number): FAQItem[] {
  const label = formatAmount(amount);
  const sk1 = scenario(amount);
  const sk3 = taxClassScenario(amount, 3);
  const plus100 = scenario(amount + 100);
  const raiseNet = plus100.nettoMonat - sk1.nettoMonat;

  const faqs: FAQItem[] = [
    {
      question: `Wie viel Netto bleibt von ${label} Euro Brutto in Steuerklasse 1?`,
      answer: `In Steuerklasse 1 bleiben von ${label} Euro brutto im Jahr 2026 rund ${eur(sk1.nettoMonat)} netto im Monat, also ${pct(sk1.nettoQuoteProzent)} des Bruttos. Abgezogen werden ${eur(sk1.steuernMonat.gesamtSteuern)} Steuern und ${eur(sk1.sozialabgabenMonat.gesamtAN)} Sozialbeiträge. ${ASSUMPTIONS_TEXT}`,
    },
    {
      question: `Wie viel Netto bleibt von ${label} Euro Brutto in Steuerklasse 3?`,
      answer: `In Steuerklasse 3 bleiben rund ${eur(sk3.nettoMonat)} netto im Monat, das sind ${eur(sk3.nettoMonat - sk1.nettoMonat)} mehr als in Steuerklasse 1. Der Grund ist der doppelte Grundfreibetrag. Der Partner in Steuerklasse 5 zahlt dafür mehr Lohnsteuer; bei der Steuererklärung wird das ausgeglichen.`,
    },
    {
      question: `Muss ich bei ${label} Euro Brutto Solidaritätszuschlag zahlen?`,
      answer:
        sk1.steuernMonat.solidaritaetszuschlag > 0
          ? `Ja, in Steuerklasse 1 fallen ${eur(sk1.steuernMonat.solidaritaetszuschlag)} Soli im Monat an.`
          : `Nein. Der Solidaritätszuschlag fällt 2026 erst an, wenn die Lohnsteuer im Jahr mehr als 20.350 Euro beträgt (Freigrenze nach § 3 SolZG). In Steuerklasse 1 ohne Kinder ist das erst ab etwa 92.000 Euro Jahresbrutto der Fall.`,
    },
    {
      question: `Was kostet ein Gehalt von ${label} Euro brutto den Arbeitgeber?`,
      answer: `Der Arbeitgeber zahlt zusätzlich seinen Anteil an Renten-, Arbeitslosen-, Kranken- und Pflegeversicherung. Damit liegen die Kosten bei rund ${eur(sk1.arbeitgeberKostenMonat)} im Monat. Dazu kommen je nach Betrieb noch Umlagen (U1, U2, Insolvenzgeld) und die Unfallversicherung, die wir nicht mitrechnen.`,
    },
    {
      question: `Wie viel bleibt von 100 Euro Gehaltserhöhung bei ${label} Euro Brutto?`,
      answer: `Bei ${label} Euro brutto bleiben von 100 Euro mehr Gehalt in Steuerklasse 1 rund ${eur(raiseNet)} netto übrig. Der Rest geht an Lohnsteuer und Sozialversicherung.`,
    },
  ];

  if (amount <= UEBERGANGSBEREICH_OBERGRENZE) {
    faqs.push({
      question: `Ist ${label} Euro Brutto ein Midijob?`,
      answer:
        "Der Übergangsbereich (Midijob) reicht 2026 von 603,01 bis 2.000 Euro im Monat. In diesem Bereich zahlen Beschäftigte verringerte Sozialbeiträge, die zur Obergrenze hin auf den vollen Satz ansteigen. Bei genau 2.000 Euro fallen bereits die vollen Beiträge an.",
    });
  }

  return faqs;
}

export function SalaryAmountPage({ amount }: { amount: number }) {
  const content = getSalaryAmount(amount);
  const label = formatAmount(amount);
  const path = salaryAmountPath(amount);

  const sk1 = scenario(amount);
  const taxClasses = ([1, 2, 3, 4, 5, 6] as Steuerklasse[]).map((klasse) => ({
    klasse,
    result: taxClassScenario(amount, klasse),
  }));
  const variations = [
    { label: "Standard (siehe Annahmen)", result: sk1 },
    { label: "Mit Kirchensteuer 9 % (z. B. NRW)", result: scenario(amount, { kirchensteuer: true }) },
    { label: "Mit Kirchensteuer 8 % (Bayern)", result: scenario(amount, { kirchensteuer: true, bundesland: "Bayern" }) },
    { label: "Mit 1 Kind", result: scenario(amount, { hatKinder: true, kinderAnzahl: 1 }) },
    { label: "Wohnort Sachsen (höhere Pflegeversicherung)", result: scenario(amount, { bundesland: "Sachsen" }) },
  ];
  const sv = sk1.sozialabgabenMonat;
  const tax = sk1.steuernMonat;
  const raiseNet = scenario(amount + 100).nettoMonat - sk1.nettoMonat;

  const deductions = [
    { label: "Lohnsteuer", rate: "nach Tarif 2026", value: tax.lohnsteuer },
    { label: "Solidaritätszuschlag", rate: "5,5 % ab Freigrenze", value: tax.solidaritaetszuschlag },
    { label: "Rentenversicherung", rate: "9,3 %", value: sv.rentenversicherung },
    { label: "Arbeitslosenversicherung", rate: "1,3 %", value: sv.arbeitslosenversicherung },
    { label: "Krankenversicherung", rate: "7,3 % + 1,45 % Zusatzbeitrag", value: sv.krankenversicherung },
    { label: "Pflegeversicherung", rate: "1,8 % + 0,6 % kinderlos", value: sv.pflegeversicherung },
  ];

  const faqs = buildFaqs(amount);
  const neighbours = SALARY_AMOUNTS.filter((item) => item.amount !== amount);
  const presets = [amount - 500, amount - 250, amount, amount + 250, amount + 500]
    .filter((value) => value > 0)
    .map((value) => ({ label: `${formatAmount(value)} €`, amount: value }));

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <FAQJsonLd
        name={`${label} € Brutto in Netto Rechner 2026`}
        url={`${SITE_URL}${path}`}
        description={`${label} € brutto sind 2026 in Steuerklasse 1 rund ${eurRound(sk1.nettoMonat)} netto im Monat.`}
        faqs={faqs}
      />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
          <nav aria-label="Brotkrumen" className="text-xs text-slate-500">
            <Link href="/" className="hover:text-slate-800">
              Startseite
            </Link>{" "}
            › <Link href="/brutto-netto-rechner" className="hover:text-slate-800">Brutto-Netto-Rechner</Link> › {label} €
          </nav>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {label} € Brutto in Netto 2026
          </h1>
          <p className="mt-3 text-base text-slate-700 sm:text-lg">
            Von {label} Euro brutto bleiben in Steuerklasse 1 rund{" "}
            <strong className="tabular-nums text-slate-900">{eur(sk1.nettoMonat)}</strong> netto im Monat.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Aktualisiert am <time dateTime={CONTENT_UPDATED_AT}>{CONTENT_UPDATED_LABEL}</time> · Werte für das Jahr
            2026 · Quellen unten auf der Seite
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-8 px-4 pt-8">
        <section aria-labelledby="wichtigste" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="wichtigste" className="text-lg font-bold text-slate-900">
            Das Wichtigste bei {label} € Brutto
          </h2>
          <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              { term: "Netto im Monat", value: eur(sk1.nettoMonat) },
              { term: "Netto im Jahr", value: eur(sk1.nettoJahr) },
              { term: "Nettoquote", value: pct(sk1.nettoQuoteProzent) },
              { term: "Lohnsteuer", value: eur(tax.lohnsteuer) },
              { term: "Sozialbeiträge", value: eur(sv.gesamtAN) },
              { term: "Kosten Arbeitgeber", value: eur(sk1.arbeitgeberKostenMonat) },
            ].map((item) => (
              <div key={item.term} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <dt className="text-xs font-medium text-slate-500">{item.term}</dt>
                <dd className="mt-1 text-lg font-bold tabular-nums text-slate-900">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-slate-500">{ASSUMPTIONS_TEXT}</p>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
            {content.context.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="eigene-werte">
          <h2 id="eigene-werte" className="mb-3 text-lg font-bold text-slate-900">
            Mit eigenen Angaben rechnen
          </h2>
          <BruttoNettoForm initialBrutto={amount} initialSteuerklasse={1} customPresets={presets} />
        </section>

        <section aria-labelledby="steuerklassen" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="steuerklassen" className="text-lg font-bold text-slate-900">
            {label} € Brutto in allen Steuerklassen
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th scope="col" className="py-2 pr-3 font-medium">Klasse</th>
                  <th scope="col" className="py-2 pr-3 font-medium">Für wen</th>
                  <th scope="col" className="py-2 pr-3 text-right font-medium">Lohnsteuer</th>
                  <th scope="col" className="py-2 text-right font-medium">Netto</th>
                </tr>
              </thead>
              <tbody>
                {taxClasses.map(({ klasse, result }) => (
                  <tr key={klasse} className="border-b border-slate-100">
                    <th scope="row" className="py-2 pr-3 font-semibold text-slate-900">{klasse}</th>
                    <td className="py-2 pr-3 text-slate-600">{TAX_CLASS_NOTES[klasse]}</td>
                    <td className="py-2 pr-3 text-right tabular-nums text-slate-700">{eur(result.steuernMonat.lohnsteuer)}</td>
                    <td className="py-2 text-right font-semibold tabular-nums text-slate-900">{eur(result.nettoMonat)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Steuerklasse 4 rechnet mit demselben Tarif wie Klasse 1. Das Faktorverfahren rechnen wir nicht mit.
          </p>
        </section>

        <section aria-labelledby="abzuege" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="abzuege" className="text-lg font-bold text-slate-900">
            Alle Abzüge bei {label} € in Steuerklasse 1
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs text-slate-500">
                  <th scope="col" className="py-2 pr-3 font-medium">Abzug</th>
                  <th scope="col" className="py-2 pr-3 font-medium">Satz (Anteil Beschäftigte)</th>
                  <th scope="col" className="py-2 text-right font-medium">Betrag</th>
                </tr>
              </thead>
              <tbody>
                {deductions.map((row) => (
                  <tr key={row.label} className="border-b border-slate-100">
                    <th scope="row" className="py-2 pr-3 font-medium text-slate-900">{row.label}</th>
                    <td className="py-2 pr-3 text-slate-600">{row.rate}</td>
                    <td className="py-2 text-right tabular-nums text-slate-900">− {eur(row.value)}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row" className="py-2 pr-3 font-bold text-slate-900">Netto</th>
                  <td className="py-2 pr-3" />
                  <td className="py-2 text-right font-bold tabular-nums text-slate-900">{eur(sk1.nettoMonat)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          {amount < UEBERGANGSBEREICH_OBERGRENZE && (
            <p className="mt-3 text-xs text-slate-500">
              Das Gehalt liegt im Übergangsbereich (Midijob). Die Sozialbeiträge werden auf eine verringerte
              Bemessungsgrundlage berechnet, deshalb sind sie niedriger als die genannten Sätze.
            </p>
          )}
          <p className="mt-4 text-sm text-slate-700">
            Von 100 Euro mehr Brutto bleiben bei diesem Gehalt rund <strong className="tabular-nums">{eur(raiseNet)}</strong>{" "}
            netto übrig.
          </p>
        </section>

        <section aria-labelledby="varianten" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="varianten" className="text-lg font-bold text-slate-900">
            So ändert sich das Netto bei {label} €
          </h2>
          <ul className="mt-4 divide-y divide-slate-100 text-sm">
            {variations.map((row) => (
              <li key={row.label} className="flex items-center justify-between gap-4 py-2">
                <span className="text-slate-700">{row.label}</span>
                <span className="font-semibold tabular-nums text-slate-900">{eur(row.result.nettoMonat)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-500">Alle Werte in Steuerklasse 1, sonst wie in den Annahmen.</p>
        </section>

        <FAQAccordion
          items={faqs}
          title={`Häufige Fragen zu ${label} € Brutto`}
          subtitle="Antworten mit den Werten für 2026"
          titleAs="h2"
          disableSchema
        />

        <nav aria-labelledby="andere-gehaelter" className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 id="andere-gehaelter" className="text-lg font-bold text-slate-900">
            Andere Gehälter im Vergleich
          </h2>
          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {neighbours.map((item) => (
              <li key={item.amount}>
                <Link
                  href={salaryAmountPath(item.amount)}
                  className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm hover:border-emerald-600 hover:bg-emerald-50"
                >
                  <span className="font-medium text-slate-900">{formatAmount(item.amount)} € Brutto</span>
                  <span className="tabular-nums text-slate-600">{eur(scenario(item.amount).nettoMonat)} netto</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <SourcesList sources={SALARY_SOURCES} />

        <CalculatorCluster current={path} />
      </main>
    </div>
  );
}
