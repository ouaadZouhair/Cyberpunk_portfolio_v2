import fr from "../lang/FrLanguage.json";
import en from "../lang/EnLanguage.json";
import ar from "../lang/ArLanguage.json";
import type { Locale } from "./locales";

export const dictionaries = { fr, en, ar } satisfies Record<Locale, typeof en>;
export const getDictionary = (locale: Locale) => dictionaries[locale];
