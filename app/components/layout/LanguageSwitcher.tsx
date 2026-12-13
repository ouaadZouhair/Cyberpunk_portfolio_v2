"use client";

import { useTranslation } from "react-i18next";
import ScrambleHover from "../shared/ScrambleHover";
import styles from "./LanguageSwitcher.module.css";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const currentLanguage = i18n.resolvedLanguage?.startsWith("fr") ? "fr" : "en";

  const selectLanguage = (language: "fr" | "en") => {
    void i18n.changeLanguage(language);
    window.localStorage.setItem("portfolio-language", language);
    document.documentElement.lang = language;
  };

  return (
    <div className={styles.switcher} role="group" aria-label={t("navigation.language")}>
      {(["fr", "en"] as const).map((language) => (
        <button
          key={language}
          type="button"
          onClick={() => selectLanguage(language)}
          aria-label={t("navigation.switchLanguage", { language: language.toUpperCase() })}
          aria-pressed={currentLanguage === language}
          title={t("navigation.switchLanguage", { language: language.toUpperCase() })}
          className={styles.language}
        >
          <ScrambleHover>{language.toUpperCase()}</ScrambleHover>
        </button>
      ))}
    </div>
  );
}
