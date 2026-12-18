import { ShieldCheck, CheckCircle2, Zap, Lock, Sparkles } from "lucide-react";

interface TrustBadgeProps {
  type?: "year" | "privacy" | "speed" | "verified" | "free";
  text?: string;
  className?: string;
}

export function TrustBadge({ type = "year", text, className = "" }: TrustBadgeProps) {
  const badgeConfig = {
    year: {
      icon: Sparkles,
      label: text || "Stand 2026",
      fullLabel: "Aktualisiert für 2026",
      classes: "bg-emerald-50/80 text-emerald-800 border-emerald-200/90",
      iconClass: "text-emerald-600",
    },
    privacy: {
      icon: Lock,
      label: text || "Im Browser",
      fullLabel: "Im Browser berechnet, nichts gespeichert",
      classes: "bg-blue-50/80 text-blue-800 border-blue-200/90",
      iconClass: "text-blue-600",
    },
    speed: {
      icon: Zap,
      label: text || "Echtzeit",
      fullLabel: "Echtzeit-Berechnung ohne Ladezeit",
      classes: "bg-amber-50/80 text-amber-800 border-amber-200/90",
      iconClass: "text-amber-600",
    },
    verified: {
      icon: ShieldCheck,
      label: text || "Werte 2026",
      fullLabel: "Amtliche Werte 2026 mit Quellen",
      classes: "bg-purple-50/80 text-purple-800 border-purple-200/90",
      iconClass: "text-purple-600",
    },
    free: {
      icon: CheckCircle2,
      label: text || "Kostenlos",
      fullLabel: "Kostenlos & ohne Anmeldung",
      classes: "bg-teal-50/80 text-teal-800 border-teal-200/90",
      iconClass: "text-teal-600",
    },
  };

  const config = badgeConfig[type];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] sm:text-xs font-semibold shadow-2xs backdrop-blur-xs transition-all duration-200 hover:scale-[1.02] ${config.classes} ${className}`}
    >
      <Icon className={`h-3.5 w-3.5 ${config.iconClass}`} />
      <span className="sm:hidden">{config.label}</span>
      <span className="hidden sm:inline">{config.fullLabel}</span>
    </span>
  );
}

export function TrustBadgeBar() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-2 sm:py-3">
      <TrustBadge type="year" />
      <TrustBadge type="privacy" />
      <TrustBadge type="verified" />
      <TrustBadge type="free" />
    </div>
  );
}
