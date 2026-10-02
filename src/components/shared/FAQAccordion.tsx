"use client";

import { useState } from "react";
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
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={index} className="py-4 first:pt-0 last:pb-0">
              <button
                type="button"
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between text-left transition-colors group"
                aria-expanded={isOpen}
              >
                <span className="text-base font-semibold text-slate-900 group-hover:text-emerald-700 pr-4">
                  {item.question}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-transform duration-200 ${
                    isOpen ? "rotate-180 bg-emerald-100 text-emerald-700" : ""
                  }`}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>

              {isOpen && (
                <div className="mt-3 text-sm leading-relaxed text-slate-600 pr-8 animate-in fade-in duration-200">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
