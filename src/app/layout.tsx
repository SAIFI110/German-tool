import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B5C6B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://bruttos.de"),
  title: {
    default: "Bruttos – Brutto-Netto-Rechner und Gehaltsrechner 2026",
    template: "%s | Bruttos",
  },
  description:
    "Kostenlose Online-Rechner für Arbeitnehmer in Deutschland: Brutto-Netto-Rechner 2026, Kündigungsschreiben-Generator, Firmenwagen-Rechner und Stundenlohn. Mit den amtlichen Werten für 2026.",
  keywords: [
    "Gehaltsrechner",
    "Brutto Netto Rechner 2026",
    "Lohnsteuer berechnen",
    "Gehalt Deutschland",
    "Steuerklasse Rechner",
    "Krankenkassen Zusatzbeitrag 2026",
  ],
  authors: [{ name: "Bruttos Redaktion" }],
  creator: "Bruttos",
  publisher: "Bruttos",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Bruttos – Brutto-Netto-Rechner und Gehaltsrechner 2026",
    description:
      "Gehalt, Steuern und Sozialabgaben für 2026 berechnen, mit Quellen zu jedem Wert.",
    url: "https://bruttos.de",
    siteName: "Bruttos",
    locale: "de_DE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de-DE"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased overflow-x-hidden`}
    >
      <head>
        <meta name="google-site-verification" content="google39e8cf9e9fcb605f" />
        <Script
          id="adsbygoogle-init"
          strategy="lazyOnload"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6659313689857906"
          crossOrigin="anonymous"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#F6F7F9] text-[#13243A] selection:bg-emerald-100 selection:text-emerald-900 font-sans overflow-x-hidden"
      >
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
