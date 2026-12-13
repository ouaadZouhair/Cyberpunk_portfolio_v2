import type { MetadataRoute } from "next";
import { PAGE_IDS, PAGE_PATHS } from "../lib/locales";
import { absoluteUrl, isIndexable, languageAlternates } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable) return [];
  return PAGE_IDS.flatMap((id) => (["fr", "en"] as const).map((locale) => ({
    url: absoluteUrl(PAGE_PATHS[id][locale]),
    alternates: { languages: languageAlternates(id) },
    // Omit lastModified until a reliable content modification date is available.
  })));
}
