"use client";
import { useTranslation } from "react-i18next";
import Link from "../shared/LocalizedLink";
import { PAGE_PATHS } from "../../../lib/locales";
import { SERVICE_CATALOG } from "../../../lib/service-catalog";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t, i18n } = useTranslation();
  const fr = i18n.resolvedLanguage !== "en";
  
  return (
    <footer className="bg-black/30 backdrop-blur-lg border-t-2 border-primary/60">
      <div className="max-w-6xl mx-auto py-4 px-6">
        <nav aria-label={fr ? "Services et devis" : "Services and quotation"} className="mb-5 font-tech text-sm">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {SERVICE_CATALOG.map(({ id }) => <li key={id}><Link href={PAGE_PATHS[id].fr} className="inline-flex min-h-11 items-center text-white underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:text-primary">{t(`servicesSection.items.${id}.title`)}</Link></li>)}
            <li><Link href="/devis" className="inline-flex min-h-11 items-center text-highlight underline-offset-4 hover:underline">{t("navigation.freeQuote")}</Link></li>
          </ul>
        </nav>
        <p className="text-center text-gray-400 font-tech text-sm">
          <span className="text-primary">&lt;</span> © {currentYear} {t('footer')}<span className="text-primary">/&gt;</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer
