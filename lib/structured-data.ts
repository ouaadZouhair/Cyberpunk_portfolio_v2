import { LOCALES, LOCALE_INFO, PAGE_PATHS, type Locale, type PageId } from "./locales";
import { absoluteUrl, SEO_COPY, SITE } from "./seo";

export function businessStructuredData(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person", "@id": `${SITE.url}/#developer`, name: SITE.developer,
        url: absoluteUrl(PAGE_PATHS.about[locale]), jobTitle: { fr: "Développeur web freelance", en: "Freelance web developer", ar: "مطوّر ويب مستقل" }[locale],
        image: absoluteUrl("/zouhair_picture.webp"), sameAs: SITE.profiles,
        homeLocation: { "@type": "Place", name: "Rabat, Morocco" },
        knowsLanguage: [...LOCALES], worksFor: { "@id": `${SITE.url}/#business` },
      },
      {
        "@type": "ProfessionalService", "@id": `${SITE.url}/#business`, name: SITE.name,
        url: SITE.url, description: SEO_COPY[locale].home.description,
        founder: { "@id": `${SITE.url}/#developer` }, image: absoluteUrl("/webElements/full_logo.png"),
        logo: absoluteUrl("/webElements/minimal_logo.png"), email: SITE.email, telephone: SITE.phone,
        address: { "@type": "PostalAddress", addressLocality: SITE.city, addressCountry: SITE.country },
        areaServed: { "@type": "Country", name: "Morocco" }, sameAs: SITE.profiles,
        contactPoint: { "@type": "ContactPoint", contactType: "customer service", telephone: SITE.phone, email: SITE.email, availableLanguage: ["French", "English", "Arabic"] },
      },
      {
        "@type": "WebSite", "@id": `${SITE.url}/#website`, name: SITE.name, url: SITE.url,
        inLanguage: LOCALES.map((language) => LOCALE_INFO[language].lang), publisher: { "@id": `${SITE.url}/#business` },
      },
    ],
  };
}

export function pageStructuredData(page: PageId, locale: Locale) {
  const url = absoluteUrl(PAGE_PATHS[page][locale]);
  return {
    "@context": "https://schema.org",
    "@type": page === "about" ? "AboutPage" : page === "contact" ? "ContactPage" : page === "projects" ? "CollectionPage" : "WebPage",
    "@id": `${url}#webpage`, url, name: SEO_COPY[locale][page].title,
    description: SEO_COPY[locale][page].description, inLanguage: LOCALE_INFO[locale].lang,
    isPartOf: { "@id": `${SITE.url}/#website` }, about: { "@id": `${SITE.url}/#business` },
  };
}
