export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQJsonLdProps {
  name?: string;
  url?: string;
  description?: string;
  faqs?: FAQItem[];
}

export function FAQJsonLd({
  name = "Bruttos.de Gehaltsrechner 2026",
  url = "https://bruttos.de",
  description,
  faqs,
}: FAQJsonLdProps = {}) {
  const activeFaqs =
    faqs && faqs.length > 0
      ? faqs.map((faq) => ({
          "@type": "Question" as const,
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer" as const,
            text: faq.answer,
          },
        }))
      : [
          {
            "@type": "Question" as const,
            name: "Wie hoch ist der Grundfreibetrag im Jahr 2026?",
            acceptedAnswer: {
              "@type": "Answer" as const,
              text: "Der steuerfreie Grundfreibetrag liegt im Veranlagungsjahr 2026 bei 12.348 Euro für Alleinstehende.",
            },
          },
        ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name,
        url,
        ...(description ? { description } : {}),
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        browser: "Requires JavaScript",
        browserRequirements: "Requires JavaScript",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EUR",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: activeFaqs,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default FAQJsonLd;
