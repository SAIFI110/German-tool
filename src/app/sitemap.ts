import type { MetadataRoute } from "next";
import { SALARY_AMOUNTS, salaryAmountPath } from "@/lib/content/salaryAmounts";
import { CONTENT_UPDATED_AT } from "@/lib/content/sources";

const BASE_URL = "https://bruttos.de";

// Fester Stand statt new Date(): Suchmaschinen sollen nur echte Änderungen sehen.
const lastModified = new Date(CONTENT_UPDATED_AT);

const PAGES: { path: string; priority: number }[] = [
  { path: "", priority: 1.0 },
  { path: "/brutto-netto-rechner", priority: 1.0 },
  { path: "/steuerklasse-1-rechner", priority: 0.9 },
  { path: "/steuerklasse-3-rechner", priority: 0.9 },
  { path: "/steuerklasse-4-rechner", priority: 0.9 },
  { path: "/mindestlohn-rechner", priority: 0.9 },
  { path: "/minijob-rechner", priority: 0.9 },
  { path: "/stundenlohn-rechner", priority: 0.8 },
  { path: "/firmenwagen-rechner", priority: 0.8 },
  { path: "/kuendigungsschreiben-generator", priority: 0.8 },
  ...SALARY_AMOUNTS.map((item) => ({ path: salaryAmountPath(item.amount), priority: 0.8 })),
];

// Impressum und Datenschutz sind noindex und gehören deshalb nicht in die Sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  }));
}
