import { MetadataRoute } from "next";
import { legalConfig } from "@/lib/config/legal";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (legalConfig.siteUrl || "https://gehalt-karriere-tools.de").replace(/\/$/, "");

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
