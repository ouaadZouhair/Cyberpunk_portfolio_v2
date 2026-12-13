"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import ScrambleHover from "../shared/ScrambleHover";
import { FiArrowUpRight, FiCheck, FiGrid, FiInfo, FiMonitor, FiServer, FiShoppingCart, FiX } from "react-icons/fi";
import styles from "./Services.module.css";

const SERVICE_ITEMS = [
  { id: "website", Icon: FiMonitor, price: 2990, annual: false },
  { id: "ecommerce", Icon: FiShoppingCart, price: 5990, annual: false },
  { id: "webApp", Icon: FiGrid, price: 15000, annual: false },
  { id: "hosting", Icon: FiServer, price: 790, annual: true },
] as const;

export default function Services() {
  const { t, i18n } = useTranslation();
  const [selectedServiceId, setSelectedServiceId] = useState<(typeof SERVICE_ITEMS)[number]["id"] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const selectedService = SERVICE_ITEMS.find((service) => service.id === selectedServiceId);
  const priceFormatter = new Intl.NumberFormat(i18n.resolvedLanguage === "en" ? "en-US" : "fr-FR");
  const features = selectedService
    ? t(`servicesSection.items.${selectedService.id}.features`, { returnObjects: true }) as string[]
    : [];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!selectedService || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedService]);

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
              <h2 id={`service-${id}-heading`}>{t(`servicesSection.items.${id}.title`)}</h2>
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
              <button
                type="button"
                className={styles.detailsButton}
                aria-label={t("servicesSection.viewDetailsFor", { service: t(`servicesSection.items.${id}.title`) })}
                aria-haspopup="dialog"
                aria-expanded={selectedServiceId === id}
                aria-controls={dialogId}
                onClick={() => setSelectedServiceId(id)}
              >
                <ScrambleHover>{t("servicesSection.viewDetails")}</ScrambleHover>
                <FiArrowUpRight aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        id={dialogId}
        className={styles.detailsDialog}
        aria-labelledby={`${dialogId}-title`}
        aria-describedby={`${dialogId}-description`}
        onClose={() => setSelectedServiceId(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {selectedService && (
          <div className={styles.dialogInner}>
            <div className={styles.dialogHeader}>
              <span><FiInfo aria-hidden="true" />{t("servicesSection.detailsHeading")}</span>
              <button
                type="button"
                className={styles.closeButton}
                onClick={() => dialogRef.current?.close()}
                aria-label={t("servicesSection.closeDetails")}
              >
                <FiX aria-hidden="true" />
              </button>
            </div>
            <div className={styles.dialogContent}>
              <selectedService.Icon className={styles.icon} aria-hidden="true" />
              <h2 id={`${dialogId}-title`} className={styles.dialogTitle}>
                {t(`servicesSection.items.${selectedService.id}.title`)}
              </h2>
              <p id={`${dialogId}-description`} className={styles.dialogDescription}>
                {t(`servicesSection.items.${selectedService.id}.details`)}
              </p>
              <h3 className={styles.featuresHeading}>{t("servicesSection.featuresHeading")}</h3>
              <ul className={styles.features} role="list">
                {features.map((feature) => (
                  <li key={feature}><FiCheck aria-hidden="true" /><span>{feature}</span></li>
                ))}
              </ul>
              <div className={`${styles.pricing} ${styles.dialogPricing}`}>
                <p className={styles.priceLabel}>
                  {t(selectedService.annual ? "servicesSection.hostingStartingAt" : "servicesSection.startingAt")}
                </p>
                <p className={styles.price}>
                  {t("servicesSection.price", { amount: priceFormatter.format(selectedService.price) })}
                  {selectedService.annual && t("servicesSection.perYear")}
                </p>
              </div>
              <Link href={`/devis?service=${selectedService.id}`} className={styles.quoteAction} onNavigate={() => dialogRef.current?.close()}>
                <ScrambleHover>{t("servicesSection.requestQuote")}</ScrambleHover>
                <FiArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
