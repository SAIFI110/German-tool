"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, Cookie, Check, X } from "lucide-react";

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user already consented
    const consent = localStorage.getItem("dach-cookie-consent");
    if (!consent) {
      // Defer banner until idle so it never impacts FCP / LCP
      if (typeof window !== "undefined" && "requestIdleCallback" in window) {
        const handle = (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback(
          () => setIsVisible(true),
          { timeout: 3500 }
        );
        return () => {
          if ("cancelIdleCallback" in window) {
            (window as unknown as { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(handle);
          }
        };
      } else {
        const timer = setTimeout(() => setIsVisible(true), 2500);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem("dach-cookie-consent", "all");
    setIsVisible(false);
  };

  const handleEssentialOnly = () => {
    localStorage.setItem("dach-cookie-consent", "essential");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-2xl backdrop-blur transition-all duration-300 animate-in fade-in slide-in-from-bottom-5"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <Cookie className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
              <span>Datenschutz &amp; Cookies</span>
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
            </h3>
            <button
              onClick={handleEssentialOnly}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-md"
              aria-label="Schließen"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Wir verwenden essenzielle Cookies für den reibungslosen Betrieb der Rechner sowie optionale Cookies für anonymisierte Reichweitenmessung und relevante Affiliate-Angebote gemäß DSGVO.
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row items-center gap-2 pt-2 border-t border-slate-100">
        <button
          type="button"
          onClick={handleAcceptAll}
          className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors shadow-sm"
        >
          <Check className="h-3.5 w-3.5" />
          Alle akzeptieren
        </button>
        <button
          type="button"
          onClick={handleEssentialOnly}
          className="w-full sm:w-auto inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          Nur essenzielle
        </button>
      </div>

      <div className="mt-2 text-center sm:text-left">
        <Link
          href="/datenschutz"
          className="text-[11px] text-slate-500 hover:text-emerald-700 underline underline-offset-2"
        >
          Mehr Details in der Datenschutzerklärung
        </Link>
      </div>
    </div>
  );
}
