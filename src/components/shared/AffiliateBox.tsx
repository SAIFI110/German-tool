import { ArrowUpRight, CheckCircle, Gift } from "lucide-react";

interface AffiliateBoxProps {
  category?: "girokonto" | "pkv" | "depot" | "kredit";
  variant?: "banner" | "card" | "sidebar";
  customHeadline?: string;
  customSubtitle?: string;
  ctaText?: string;
  ctaUrl?: string;
}

export function AffiliateBox({
  category = "girokonto",
  variant = "card",
  customHeadline,
  customSubtitle,
  ctaText,
  ctaUrl,
}: AffiliateBoxProps) {
  // Ohne echten Partnerlink keine Werbebox anzeigen (vorher führte der Button auf "#")
  if (!ctaUrl || ctaUrl === "#") {
    return null;
  }

  const offers = {
    girokonto: {
      tag: "Gehalt & Finanzen",
      title: customHeadline || "Das beste Gehaltskonto 2026 im Vergleich",
      description:
        customSubtitle ||
        "Sichere dir bis zu 150 € Wechselprämie, kostenlose Kontoführung und attraktive Tagesgeldzinsen auf dein monatliches Gehalt.",
      cta: ctaText || "Kostenloses Gehaltskonto vergleichen",
      badge: "Beliebteste Wahl",
      perks: ["0 € Kontoführungsgebühr", "Kostenlose Visa Debitkarte", "Attraktive Zinsen aufs Guthaben"],
      accent: "from-emerald-500 to-teal-700",
      border: "border-emerald-200 hover:border-emerald-300",
    },
    pkv: {
      tag: "Besserverdiener & Beamte",
      title: customHeadline || "Private Krankenversicherung: Bis zu 2.800 € jährlich sparen",
      description:
        customSubtitle ||
        "Ab einem Jahreseinkommen über der Versicherungspflichtgrenze (2026: 77.400 €) lohnt sich der Wechsel in die PKV mit besseren Leistungen.",
      cta: ctaText || "Kostenlosen PKV-Vergleich anfordern",
      badge: "Hohes Sparpotenzial",
      perks: ["Chefarztbehandlung & 1-Bett-Zimmer", "Schnellere Facharzttermine", "Altersrückstellungen inklusive"],
      accent: "from-blue-600 to-indigo-700",
      border: "border-blue-200 hover:border-blue-300",
    },
    depot: {
      tag: "Vermögensaufbau",
      title: customHeadline || "ETF-Sparplan ab 1 €: Mehr aus deinem Netto machen",
      description:
        customSubtitle ||
        "Investiere deinen monatlichen Netto-Überschuss rentabel in weltweite Indexfonds ohne Ordergebühren.",
      cta: ctaText || "Top-Depots im Test ansehen",
      badge: "Frugalisten-Tipp",
      perks: ["Kostenlose Sparplanausführung", "Große ETF-Auswahl", "Deutsche Einlagensicherung"],
      accent: "from-purple-600 to-violet-800",
      border: "border-purple-200 hover:border-purple-300",
    },
    kredit: {
      tag: "Finanzierung",
      title: customHeadline || "Umschuldung & Ratenkredit: Zinsen senken",
      description:
        customSubtitle ||
        "Vergleiche günstige Kredite mit Sofortauszahlung und reduziere deine monatlichen Zinsaufwendungen spürbar.",
      cta: ctaText || "Kreditkonditionen prüfen",
      badge: "Günstige Zinsen",
      perks: ["Schufa-neutrale Voranfrage", "Auszahlung in 24h", "Kostenlose Sondertilgung"],
      accent: "from-amber-600 to-orange-700",
      border: "border-amber-200 hover:border-amber-300",
    },
  };

  const offer = offers[category];

  if (variant === "banner") {
    return (
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 p-6 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300 border border-emerald-500/30">
                {offer.tag}
              </span>
              <span className="text-[11px] text-slate-400">Werbung / Affiliate-Empfehlung</span>
            </div>
            <h4 className="text-xl font-bold tracking-tight text-white">{offer.title}</h4>
            <p className="text-sm text-slate-300 leading-relaxed">{offer.description}</p>
          </div>
          <div className="shrink-0">
            <a
              href={ctaUrl}
              target="_blank"
              rel="sponsored noopener noreferrer nofollow"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/30 hover:brightness-110 transition-all"
            >
              <span>{offer.cta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all hover:shadow-md ${offer.border}`}
    >
      {/* Top Banner Tag */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
          <Gift className="h-3 w-3" />
          {offer.badge}
        </span>
        <span className="text-[10px] text-slate-400 uppercase tracking-wider">
          Anzeige / Partner
        </span>
      </div>

      <h4 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
        {offer.title}
      </h4>
      <p className="mt-2 text-xs text-slate-600 leading-relaxed">{offer.description}</p>

      {/* Perks */}
      <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
        {offer.perks.map((perk, idx) => (
          <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
            <CheckCircle className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>{perk}</span>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div className="mt-5">
        <a
          href={ctaUrl}
          target="_blank"
          rel="sponsored noopener noreferrer nofollow"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-2.5 px-4 text-xs font-bold text-white hover:bg-emerald-700 transition-colors shadow-xs"
        >
          <span>{offer.cta}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
