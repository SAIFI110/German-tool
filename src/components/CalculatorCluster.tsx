import Link from "next/link";
import { SALARY_AMOUNTS, salaryAmountPath } from "@/lib/content/salaryAmounts";

export interface CalculatorLink {
  href: string;
  label: string;
}

export const ALL_CALCULATOR_LINKS: CalculatorLink[] = [
  { href: "/brutto-netto-rechner", label: "Brutto-Netto-Rechner 2026" },
  { href: "/steuerklasse-1-rechner", label: "Steuerklasse 1 Rechner" },
  { href: "/steuerklasse-3-rechner", label: "Steuerklasse 3 Rechner" },
  { href: "/steuerklasse-4-rechner", label: "Steuerklasse 4 Rechner" },
  { href: "/minijob-rechner", label: "Minijob-Rechner" },
  { href: "/mindestlohn-rechner", label: "Mindestlohn-Rechner" },
  { href: "/stundenlohn-rechner", label: "Stundenlohn berechnen" },
  { href: "/firmenwagen-rechner", label: "Firmenwagen (1-%-Regel)" },
  ...SALARY_AMOUNTS.map((item) => ({
    href: salaryAmountPath(item.amount),
    label: `${item.amount.toLocaleString("de-DE")} € Brutto in Netto`,
  })),
];

export default function CalculatorCluster({ current }: { current: string }) {
  const links = ALL_CALCULATOR_LINKS.filter((l) => l.href !== current);

  return (
    <nav aria-label="Verwandte Rechner" className="my-8 p-6 bg-slate-50 rounded-xl border border-slate-200">
      <h3 className="text-lg font-semibold text-slate-800 mb-3">Weitere Finanzrechner 2026</h3>
      <div className="flex flex-wrap gap-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="px-4 py-2 bg-white text-emerald-700 border border-emerald-200 rounded-lg text-sm font-medium hover:bg-emerald-50 transition-colors"
          >
            {link.label} &rarr;
          </Link>
        ))}
      </div>
    </nav>
  );
}

export { CalculatorCluster };
