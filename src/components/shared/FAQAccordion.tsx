import { ChevronDown, HelpCircle } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQAccordionProps {
  items: FAQItem[];
  title?: string;
  subtitle?: string;
  titleAs?: "h2" | "h3";
  disableSchema?: boolean;
}

export function FAQAccordion({
  items,
  title = "Häufig gestellte Fragen (FAQ)",
  subtitle = "Wichtige rechtliche und steuerliche Antworten zur Lohnabrechnung 2026 in Deutschland",
  titleAs = "h3",
  disableSchema = false,
}: FAQAccordionProps) {
  // Schema.org FAQPage Structured Data
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const HeadingTag = titleAs;

  return (
    <section className="my-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
      {/* Inject JSON-LD Schema */}
      {!disableSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      )}

      <div className="mb-6">
        <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider">
          <HelpCircle className="h-4 w-4" />
          <span>Wissensdatenbank</span>
        </div>
        <HeadingTag className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{title}</HeadingTag>
        {subtitle && <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>}
      </div>

      <div className="divide-y divide-slate-100">
        {/* Native <details>: alle Antworten stehen im HTML (für Google und ohne JavaScript lesbar) */}
        {items.map((item, index) => (
          <details key={index} open={index === 0} className="group py-4 first:pt-0 last:pb-0">
            <summary className="flex w-full cursor-pointer list-none items-center justify-between text-left transition-colors [&::-webkit-details-marker]:hidden">
              <span className="text-base font-semibold text-slate-900 group-hover:text-emerald-700 pr-4">
                {item.question}
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:bg-emerald-100 group-open:text-emerald-700">
                <ChevronDown className="h-4 w-4" />
              </span>
            </summary>
            <div className="mt-3 text-sm leading-relaxed text-slate-600 pr-8">{item.answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
