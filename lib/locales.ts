export const LOCALES = ["fr", "en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_INFO = {
  fr: { lang: "fr-MA", direction: "ltr", numberLocale: "fr-MA", openGraph: "fr_MA", name: "Français", label: "FR" },
  en: { lang: "en", direction: "ltr", numberLocale: "en-US", openGraph: "en_US", name: "English", label: "EN" },
  ar: { lang: "ar-MA", direction: "rtl", numberLocale: "ar-MA", openGraph: "ar_MA", name: "العربية", label: "ع" },
} as const;

export function getLocale(language?: string): Locale {
  const locale = language?.split("-")[0];
  return LOCALES.find((supported) => supported === locale) ?? "fr";
}

// French URLs remain unchanged. Other languages have their own crawlable URLs.
export const PAGE_PATHS = {
  home: { fr: "/", en: "/en", ar: "/ar" },
  about: { fr: "/about", en: "/en/about", ar: "/ar/about" },
  services: { fr: "/services", en: "/en/services", ar: "/ar/services" },
  projects: { fr: "/projects", en: "/en/projects", ar: "/ar/projects" },
  contact: { fr: "/contact", en: "/en/contact", ar: "/ar/contact" },
  quote: { fr: "/devis", en: "/en/quote", ar: "/ar/quote" },
  website: { fr: "/services/site-vitrine", en: "/en/services/business-website", ar: "/ar/services/business-website" },
  ecommerce: { fr: "/services/ecommerce", en: "/en/services/ecommerce", ar: "/ar/services/ecommerce" },
  webApp: { fr: "/services/application-web", en: "/en/services/web-application", ar: "/ar/services/web-application" },
  hosting: { fr: "/services/hebergement-maintenance", en: "/en/services/hosting-maintenance", ar: "/ar/services/hosting-maintenance" },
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
