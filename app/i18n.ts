import { createInstance } from "i18next";
import { dictionaries } from "../lib/translations";
import type { Locale } from "../lib/locales";

export function createI18n(locale: Locale) {
  // Each rendered document owns its instance: concurrent localized
  // requests must never change one another's language.
  const instance = createInstance();
  void instance.init({
    resources: { fr: { translation: dictionaries.fr }, en: { translation: dictionaries.en }, ar: { translation: dictionaries.ar } },
    lng: locale,
    fallbackLng: "fr",
    initImmediate: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
  });
  return instance;
}
