"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { CONSENT_CHANGE_EVENT, readConsent, type ConsentValue } from "@/lib/consent";

const ADSENSE_SRC =
  "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6659313689857906";

/**
 * Loads Google AdSense only after the visitor chose "Alle akzeptieren".
 * Without that choice no Google script is requested and no ad cookies are set
 * (§ 25 TDDDG, Art. 6 Abs. 1 lit. a DSGVO).
 */
export function AdsLoader() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(readConsent() === "all");
    const onChange = (event: Event) => {
      const value = (event as CustomEvent<ConsentValue>).detail;
      setAllowed(value === "all");
    };
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
  }, []);

  if (!allowed) return null;

  return (
    <Script id="adsbygoogle-init" strategy="lazyOnload" src={ADSENSE_SRC} crossOrigin="anonymous" />
  );
}
