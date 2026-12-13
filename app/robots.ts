import type { MetadataRoute } from "next";
import { absoluteUrl, isIndexable, SITE } from "../lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    // Keep preview URLs crawlable so crawlers can see their noindex directives.
    // There are currently no private routes to exclude.
    rules: { userAgent: "*", allow: "/" },
    ...(isIndexable ? { sitemap: absoluteUrl("/sitemap.xml"), host: SITE.url } : {}),
  };
}
