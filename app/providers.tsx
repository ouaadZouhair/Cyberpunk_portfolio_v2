"use client";

import { useState } from "react";
import { I18nextProvider } from "react-i18next";
import { createI18n } from "./i18n";
import type { Locale } from "../lib/locales";

export default function Providers({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  const [i18n] = useState(() => createI18n(locale));
  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
