"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useTranslation } from "react-i18next";
import { localizedPath } from "../../../lib/locales";

export default function LocalizedLink({ href, ...props }: ComponentProps<typeof Link>) {
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage === "en" ? "en" : "fr";
  return <Link {...props} href={typeof href === "string" ? localizedPath(href, locale) : href} />;
}
