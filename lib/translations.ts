import fr from "../lang/FrLanguage.json";
import en from "../lang/EnLanguage.json";
import type { Locale } from "./locales";

export const dictionaries = { fr, en };
export const getDictionary = (locale: Locale) => dictionaries[locale];
