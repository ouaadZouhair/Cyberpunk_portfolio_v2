export type Locale = "fr" | "en";

// French URLs remain unchanged. English pages have their own crawlable URLs.
export const PAGE_PATHS = {
  home: { fr: "/", en: "/en" },
  about: { fr: "/about", en: "/en/about" },
  services: { fr: "/services", en: "/en/services" },
  projects: { fr: "/projects", en: "/en/projects" },
  contact: { fr: "/contact", en: "/en/contact" },
  quote: { fr: "/devis", en: "/en/quote" },
  website: { fr: "/services/site-vitrine", en: "/en/services/business-website" },
  ecommerce: { fr: "/services/ecommerce", en: "/en/services/ecommerce" },
  webApp: { fr: "/services/application-web", en: "/en/services/web-application" },
  hosting: { fr: "/services/hebergement-maintenance", en: "/en/services/hosting-maintenance" },
} as const;

export type PageId = keyof typeof PAGE_PATHS;
export const PAGE_IDS = Object.keys(PAGE_PATHS) as PageId[];

export function pageForPath(pathname: string): PageId | undefined {
  const path = pathname.replace(/\/$/, "") || "/";
  return PAGE_IDS.find((id) => Object.values(PAGE_PATHS[id]).some((value) => value === path));
}

export function localizedPath(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const separator = href.search(/[?#]/);
  const pathname = separator < 0 ? href : href.slice(0, separator);
  const suffix = separator < 0 ? "" : href.slice(separator);
  const page = pageForPath(pathname);
  return page ? PAGE_PATHS[page][locale] + suffix : href;
}
