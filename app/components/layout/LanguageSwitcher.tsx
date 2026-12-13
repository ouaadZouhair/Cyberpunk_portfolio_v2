"use client";

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, LOCALE_INFO, PAGE_PATHS, getLocale, pageForPath } from "../../../lib/locales";
import ScrambleHover from "../shared/ScrambleHover";
import styles from "./LanguageSwitcher.module.css";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const currentLanguage = getLocale(i18n.resolvedLanguage);
  const pathname = usePathname();
  const page = pageForPath(pathname) ?? "home";

  return (
    <div className={styles.switcher} role="group" aria-label={t("navigation.language")}>
      {LOCALES.map((language) => (
        <Link
          key={language}
          href={PAGE_PATHS[page][language]}
          hrefLang={LOCALE_INFO[language].lang}
          lang={language}
          dir={LOCALE_INFO[language].direction}
          aria-label={t("navigation.switchLanguage", { language: LOCALE_INFO[language].name })}
          aria-current={currentLanguage === language ? "true" : undefined}
          title={t("navigation.switchLanguage", { language: LOCALE_INFO[language].name })}
          className={styles.language}
        >
          <ScrambleHover>{LOCALE_INFO[language].label}</ScrambleHover>
        </Link>
      ))}
    </div>
  );
}
