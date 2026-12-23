import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.markazjeddah.site";
  const routes = [
    "",
    "/services",
    "/dent-repair-jeddah",
    "/oven-paint-jeddah",
    "/accident-repair-najm-jeddah",
    "/periodic-inspection-prep-jeddah",
    "/gallery",
    "/about",
    "/contact",
    "/faq",
  ];
  const locales = ["ar", "en"];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      const url = `${baseUrl}/${locale}${route ? `${route}/` : "/"}`;
      sitemapEntries.push({
        url,
        lastModified: new Date(),
        changeFrequency: route === "" ? "daily" : "weekly",
        priority:
          route === ""
            ? 1.0
            : route.includes("-jeddah") || route === "/services"
              ? 0.9
              : 0.8,
        alternates: {
          languages: {
            ar: `${baseUrl}/ar${route ? `${route}/` : "/"}`,
            en: `${baseUrl}/en${route ? `${route}/` : "/"}`,
          },
        },
      });
    }
  }

  return sitemapEntries;
}
