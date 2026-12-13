"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PAGE_PATHS, pageForPath } from "../../../lib/locales";
import ScrambleHover from "../shared/ScrambleHover";
import styles from "./LanguageSwitcher.module.css";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const currentLanguage = i18n.resolvedLanguage?.startsWith("fr") ? "fr" : "en";
  const pathname = usePathname();
  const page = pageForPath(pathname) ?? "home";

  return (
    <div className={styles.switcher} role="group" aria-label={t("navigation.language")}>
      {(["fr", "en"] as const).map((language) => (
        <Link
          key={language}
          href={PAGE_PATHS[page][language]}
          hrefLang={language === "fr" ? "fr-MA" : "en"}
          lang={language}
          aria-label={t("navigation.switchLanguage", { language: language.toUpperCase() })}
          aria-current={currentLanguage === language ? "true" : undefined}
          title={t("navigation.switchLanguage", { language: language.toUpperCase() })}
          className={styles.language}
        >
          <ScrambleHover>{language.toUpperCase()}</ScrambleHover>
        </Link>
      ))}
    </div>
  );
}
