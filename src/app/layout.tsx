import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#047857",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://bruttos.de"),
  title: {
    default: "Gehalt & Karriere Tools – Finanz- & Lohnsteuerrechner Deutschland 2026",
    template: "%s | Gehalt & Karriere Tools",
  },
  description:
    "Kostenlose Online-Rechner für Arbeitnehmer in Deutschland: Brutto-Netto-Rechner 2026, Kündigungsschreiben-Generator, Firmenwagen-Rechner und Stundenlohn. Präzise und DSGVO-konform.",
  keywords: [
    "Gehaltsrechner",
    "Brutto Netto Rechner 2026",
    "Lohnsteuer berechnen",
    "Gehalt Deutschland",
    "Steuerklasse Rechner",
    "Krankenkassen Zusatzbeitrag 2026",
  ],
  authors: [{ name: "Gehalt & Karriere Redaktion" }],
  creator: "Gehalt & Karriere Tools",
  publisher: "Gehalt & Karriere Tools",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Gehalt & Karriere Tools – Rechner & Generatoren 2026",
    description:
      "Präzise Berechnung von Gehalt, Steuern und Sozialabgaben nach deutschem Recht 2026.",
    url: "https://bruttos.de",
    siteName: "Gehalt & Karriere Tools",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-hidden`}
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
        className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-100 selection:text-emerald-900 font-sans overflow-x-hidden"
      >
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
