"use client";

import Link from "../shared/LocalizedLink";
import { useTranslation } from "react-i18next";
import ScrambleHover from "../shared/ScrambleHover";
import { FiArrowUpRight, FiGrid, FiMonitor, FiServer, FiShoppingCart } from "react-icons/fi";
import styles from "./Services.module.css";
import { SERVICE_CATALOG } from "../../../lib/service-catalog";
import { getLocale, LOCALE_INFO, PAGE_PATHS } from "../../../lib/locales";

const SERVICE_ICONS = { website: FiMonitor, ecommerce: FiShoppingCart, webApp: FiGrid, hosting: FiServer };
const SERVICE_ITEMS = SERVICE_CATALOG.map((service) => ({ ...service, Icon: SERVICE_ICONS[service.id] }));

export default function Services() {
  const { t, i18n } = useTranslation();
  const priceFormatter = new Intl.NumberFormat(LOCALE_INFO[getLocale(i18n.resolvedLanguage)].numberLocale);

  return (
    <section className={`page-container page-section ${styles.servicesPage}`} aria-labelledby="services-heading">
      <header className={styles.header}>
        <h1 id="services-heading">
          {t("servicesSection.headingLead")} <span>{t("servicesSection.headingAccent")}</span>
        </h1>
        <p className={styles.description}>{t("servicesSection.description")}</p>
      </header>

      <div className={styles.grid}>
        {SERVICE_ITEMS.map(({ id, Icon, price, annual }) => (
          <article key={id} className={styles.card} aria-labelledby={`service-${id}-heading`}>
            <div className={styles.cardHeader}>
              <Icon className={styles.icon} aria-hidden="true" />
              <h2 id={`service-${id}-heading`}><Link href={PAGE_PATHS[id].fr}>{t(`servicesSection.items.${id}.title`)}</Link></h2>
            </div>
            <p className={styles.cardDescription}>{t(`servicesSection.items.${id}.description`)}</p>
            <div className={styles.cardFooter}>
              <div className={styles.cardPricing}>
                <p className={styles.priceLabel}>
                  {t(annual ? "servicesSection.hostingStartingAt" : "servicesSection.startingAt")}
                </p>
                <p className={styles.price}>
                  {t("servicesSection.price", { amount: priceFormatter.format(price) })}
                  {annual && t("servicesSection.perYear")}
                </p>
              </div>
              <Link
                href={PAGE_PATHS[id].fr}
                className={styles.detailsButton}
                aria-label={`${t("servicesSection.exploreService")} : ${t(`servicesSection.items.${id}.title`)}`}
              >
                <ScrambleHover>{t("servicesSection.exploreService")}</ScrambleHover>
                <FiArrowUpRight data-directional aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>

    </section>
  );
}
