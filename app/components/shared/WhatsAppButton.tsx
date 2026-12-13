"use client";

import { FaWhatsapp } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton() {
  const { t } = useTranslation();

  return (
    <a
      href="https://wa.me/212763835972"
      target="_blank"
      rel="noopener noreferrer"
      className={styles.button}
      aria-label={t("navigation.whatsapp")}
      title={t("navigation.whatsapp")}
    >
      <FaWhatsapp aria-hidden="true" />
    </a>
  );
}
