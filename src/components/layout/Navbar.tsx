"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, FileText, Car, Clock, ShieldCheck, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    {
      href: "/brutto-netto-rechner",
      label: "Brutto-Netto-Rechner",
      icon: Calculator,
      active: pathname === "/brutto-netto-rechner" || pathname === "/",
      badge: "2026",
    },
    {
      href: "/kuendigungsschreiben-generator",
      label: "Kündigungsschreiben",
      icon: FileText,
      active: pathname === "/kuendigungsschreiben-generator",
      badge: "PDF",
    },
    {
      href: "/firmenwagen-rechner",
      label: "Firmenwagen-Rechner",
      icon: Car,
      active: pathname === "/firmenwagen-rechner",
      badge: "1%",
    },
    {
      href: "/stundenlohn-rechner",
      label: "Stundenlohn-Rechner",
      icon: Clock,
      active: pathname === "/stundenlohn-rechner",
      badge: "Neu",
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md shadow-2xs transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 transition-transform hover:scale-[1.02] active:scale-[0.98] min-w-0">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-700/20">
            <Calculator className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="truncate">
            <div className="flex items-center gap-1 sm:gap-1.5">
              <span className="text-sm sm:text-base md:text-lg font-bold tracking-tight text-slate-900 truncate">
                Gehalt &amp; Karriere
              </span>
              <span className="shrink-0 rounded-full bg-emerald-100 px-1.5 py-0.2 text-[9px] sm:text-[10px] font-semibold text-emerald-800">
                DACH
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-500 font-medium truncate">
              Finanz- &amp; Lohnsteuertool 2026
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isCurrent = link.active;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                  isCurrent
                    ? "bg-emerald-50 text-emerald-800 font-semibold shadow-2xs"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon className={`h-4 w-4 transition-colors ${isCurrent ? "text-emerald-700" : "text-slate-400 group-hover:text-slate-700"}`} />
                <span>{link.label}</span>
                {link.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold transition-all ${
                      isCurrent
                        ? "bg-emerald-200/80 text-emerald-900"
                        : "bg-slate-200/70 text-slate-600 group-hover:bg-slate-300"
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action / Mobile menu button */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/80 px-2.5 py-1 text-xs font-medium text-emerald-800">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            <span>2026 BMF</span>
          </div>

          <Link
            href="/brutto-netto-rechner"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all duration-150 active:scale-95"
          >
            <Calculator className="h-3.5 w-3.5" />
            <span>Rechner starten</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex lg:hidden items-center justify-center rounded-xl p-2.5 min-h-[44px] min-w-[44px] text-slate-600 hover:bg-slate-100 hover:text-slate-900 active:scale-90 transition-transform"
            aria-label="Navigation umschalten"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white/95 backdrop-blur-md px-3 pt-2 pb-4 shadow-xl space-y-1 animate-slideDown">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isCurrent = link.active;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-colors min-h-[44px] ${
                  isCurrent
                    ? "bg-emerald-50 text-emerald-800 font-bold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`h-4 w-4 ${isCurrent ? "text-emerald-700" : "text-slate-400"}`} />
                  <span>{link.label}</span>
                </div>
                {link.badge && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
