import type { Metadata } from "next";
import { LOCALES, LOCALE_INFO, PAGE_PATHS, type Locale, type PageId } from "./locales";

export const SITE = {
  url: "https://www.zouhairod.com",
  name: "Zouhair.od",
  developer: "Mohammed Zouhair Ouaad",
  email: "contact@zouhairod.com",
  phone: "+212763835972",
  city: "Rabat",
  country: "MA",
  image: "/social-image",
  profiles: [
    "https://www.linkedin.com/in/ouaadzouhair",
    "https://github.com/ouaadzouhair",
    "https://www.instagram.com/zouhaiir.od/",
  ],
} as const;

// Set SITE_INDEXABLE=false for previews on hosts other than Vercel.
export const isIndexable = process.env.SITE_INDEXABLE !== "false" &&
  (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");

type PageCopy = Record<PageId, { title: string; description: string }>;
export const SEO_COPY: Record<Locale, PageCopy> = {
  ar: {
    home: { title: "إنشاء المواقع الإلكترونية في المغرب", description: "تطوير مواقع احترافية في المغرب مع Zouhair.od: مواقع تعريفية ومتاجر إلكترونية وتطبيقات ويب مخصّصة. مطوّر مستقل في الرباط. اطلب عرض سعر مجانياً." },
    about: { title: "مطوّر ويب مستقل في الرباط", description: "تعرّف على محمد زهير وعاد، مطوّر ويب مستقل في الرباط بالمغرب. تواصل مباشرة مع مطوّر موقعك أو متجرك الإلكتروني أو تطبيق الويب." },
    services: { title: "خدمات تطوير الويب في المغرب", description: "اكتشف خدمات تطوير الويب في المغرب: مواقع تعريفية ابتداءً من 2,990 درهم ومتاجر إلكترونية من 5,990 درهم وتطبيقات مخصّصة واستضافة وصيانة." },
    projects: { title: "معرض مشاريع الويب والتجارة الإلكترونية", description: "اكتشف مشاريع المتاجر الإلكترونية والمواقع التعريفية وتطبيقات الويب. اطّلع على الواجهات والوظائف والتقنيات المستخدمة في كل مشروع." },
    contact: { title: "تواصل مع مطوّر موقعك في المغرب", description: "تواصل مع محمد زهير وعاد في الرباط لمناقشة موقعك أو متجرك الإلكتروني أو تطبيقك عبر البريد الإلكتروني أو الهاتف أو واتساب." },
    quote: { title: "عرض سعر مجاني لإنشاء موقعك في المغرب", description: "اطلب عرض سعر مجانياً وبدون التزام لإنشاء موقع في المغرب. أخبرني باحتياجات موقعك التعريفي أو متجرك أو تطبيقك أو خدمات الصيانة." },
    website: { title: "إنشاء مواقع تعريفية في المغرب", description: "موقع تعريفي احترافي لعرض شركتك وخدماتك وتسهيل تواصل العملاء معك. تطوير في الرباط والمغرب ابتداءً من 2,990 درهم. اطلب عرض سعر مجانياً." },
    ecommerce: { title: "إنشاء متاجر إلكترونية في المغرب", description: "أنشئ متجرك الإلكتروني في المغرب ابتداءً من 5,990 درهم: كتالوج المنتجات والمخزون والطلبات وتجربة شراء تناسب عملاءك. اطلب عرض سعرك." },
    webApp: { title: "تطوير تطبيقات ويب مخصّصة في المغرب", description: "تطبيقات ويب مخصّصة في المغرب ابتداءً من 15,000 درهم: لوحات تحكم وإدارة بيانات وأتمتة سير العمل حسب متطلبات فريقك." },
    hosting: { title: "استضافة المواقع وصيانتها في المغرب", description: "استضافة مواقع في المغرب ابتداءً من 790 درهماً سنوياً، مع إدارة النطاق والنسخ الاحتياطي والصيانة حسب احتياجاتك. ناقش متابعة موقعك التقنية." },
  },
  fr: {
    home: { title: "Création de sites web au Maroc", description: "Création de sites web au Maroc avec Zouhair.od : sites vitrines, e-commerce et applications sur mesure. Développeur freelance à Rabat. Devis gratuit." },
    about: { title: "Développeur web freelance à Rabat", description: "Découvrez Mohammed Zouhair Ouaad, développeur web freelance à Rabat. Un interlocuteur direct pour vos projets de sites web et d'applications au Maroc." },
    services: { title: "Services de développement web au Maroc", description: "Comparez mes services web au Maroc : site vitrine dès 2 990 DH, e-commerce dès 5 990 DH, applications sur mesure, hébergement et maintenance." },
    projects: { title: "Réalisations web et e-commerce", description: "Découvrez mon portfolio de projets web : boutiques en ligne, sites vitrines et applications. Explorez les interfaces et fonctionnalités développées." },
    contact: { title: "Contactez votre développeur web au Maroc", description: "Contactez Mohammed Zouhair Ouaad à Rabat pour votre site web, boutique en ligne ou application. Échangez sur vos besoins par email, téléphone ou WhatsApp." },
    quote: { title: "Devis gratuit pour votre site web au Maroc", description: "Demandez un devis de création de site web au Maroc, gratuit et sans engagement. Précisez vos besoins en site vitrine, e-commerce, application ou maintenance." },
    website: { title: "Création de site vitrine au Maroc", description: "Un site vitrine professionnel pour présenter votre entreprise et recevoir des demandes de contact. Création à Rabat et au Maroc dès 2 990 DH. Devis gratuit." },
    ecommerce: { title: "Création de site e-commerce au Maroc", description: "Créez votre boutique en ligne au Maroc dès 5 990 DH : catalogue, stocks, commandes et parcours d'achat adapté à vos clients. Demandez votre devis." },
    webApp: { title: "Développement d'applications web au Maroc", description: "Application web sur mesure au Maroc dès 15 000 DH : gestion métier, tableaux de bord et automatisation. Définissons les fonctionnalités utiles à votre équipe." },
    hosting: { title: "Hébergement et maintenance web au Maroc", description: "Hébergement de site web au Maroc dès 790 DH/an. Gestion du domaine, sauvegardes et maintenance selon votre besoin. Confiez le suivi technique à Zouhair.od." },
  },
  en: {
    home: { title: "Website development in Morocco", description: "Professional website development in Morocco by Zouhair.od. Business websites, e-commerce stores and custom web applications. Based in Rabat. Get a free quote." },
    about: { title: "Freelance web developer in Rabat", description: "Meet Mohammed Zouhair Ouaad, a freelance web developer in Rabat, Morocco. Work directly with your developer on business websites, online stores and web apps." },
    services: { title: "Web development services in Morocco", description: "Explore web development services in Morocco: business websites from 2,990 MAD, e-commerce from 5,990 MAD, custom applications, hosting and maintenance." },
    projects: { title: "Web development and e-commerce portfolio", description: "Explore my web development portfolio: online stores, business websites and interactive applications. See project interfaces, features and technologies." },
    contact: { title: "Contact your web developer in Morocco", description: "Contact Mohammed Zouhair Ouaad in Rabat about your website, online store or web application. Discuss your requirements by email, phone or WhatsApp." },
    quote: { title: "Get a free website development quote", description: "Request a free website development quote in Morocco with no obligation. Tell me about your business website, e-commerce, custom application or maintenance needs." },
    website: { title: "Business website development in Morocco", description: "Professional business websites in Morocco from 2,990 MAD. Present your services, work well on mobile and make it easy for customers to contact you. Get a quote." },
    ecommerce: { title: "E-commerce website development in Morocco", description: "Online store development in Morocco from 5,990 MAD. Product catalogs, inventory, orders and checkout tailored to your business. Request your e-commerce quote." },
    webApp: { title: "Custom web application development", description: "Custom web applications in Morocco from 15,000 MAD. Business dashboards, data management and workflow automation designed around your team's requirements." },
    hosting: { title: "Website hosting and maintenance", description: "Website hosting in Morocco from 790 MAD per year. Domain management, backups and maintenance tailored to your site. Discuss ongoing technical support." },
  },
};

export function absoluteUrl(path: string): string {
  const url = new URL(path, SITE.url).toString();
  // Next serializes canonical root URLs without a trailing slash. Keep the
  // sitemap and hreflang root URLs byte-for-byte consistent with that value.
  return url === `${SITE.url}/` ? SITE.url : url;
}

export function languageAlternates(page: PageId) {
  return {
    fr: absoluteUrl(PAGE_PATHS[page].fr),
    en: absoluteUrl(PAGE_PATHS[page].en),
    ar: absoluteUrl(PAGE_PATHS[page].ar),
    "x-default": absoluteUrl(PAGE_PATHS[page].fr),
  };
}

export function pageMetadata(page: PageId, locale: Locale): Metadata {
  const { title, description } = SEO_COPY[locale][page];
  const fullTitle = `${title} | ${SITE.name}`;
  const url = absoluteUrl(PAGE_PATHS[page][locale]);
  const imageDescriptions = { fr: "Développement web à Rabat, Maroc", en: "Web development in Rabat, Morocco", ar: "تطوير الويب في الرباط، المغرب" };
  const images = [{ url: absoluteUrl(SITE.image), width: 1200, height: 630, alt: `${SITE.name} — ${imageDescriptions[locale]}` }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url, languages: languageAlternates(page) },
    robots: isIndexable ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } } : { index: false, follow: false },
    openGraph: { type: "website", siteName: SITE.name, title: fullTitle, description, url, locale: LOCALE_INFO[locale].openGraph, alternateLocale: LOCALES.filter((language) => language !== locale).map((language) => LOCALE_INFO[language].openGraph), images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.name,
  authors: [{ name: SITE.developer, url: SITE.url }],
  creator: SITE.developer,
  publisher: SITE.name,
  icons: { icon: "/webElements/minimal_logo.png", shortcut: "/webElements/minimal_logo.png", apple: "/webElements/minimal_logo.png" },
};
