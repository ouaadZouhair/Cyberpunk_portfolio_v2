import type { Metadata } from "next";
import Link from "next/link";
import RootDocument from "./components/layout/RootDocument";
import MissingPage from "./components/pages/MissingPage";
import "./globals.css";
import "./animations.css";

export const metadata: Metadata = {
  title: "Page introuvable / Page not found | Zouhair.od",
  robots: { index: false, follow: true },
};

// Multiple root layouts need an explicit complete document for unmatched URLs.
// French is the default, with an English message and home link as well.
export default function GlobalNotFound() {
  return (
    <RootDocument locale="fr">
      <MissingPage locale="fr" />
      <p lang="en" className="page-container pb-8 text-center font-tech text-gray-300">
        This page could not be found. <Link href="/en" hrefLang="en" className="inline-flex min-h-11 items-center text-primary underline">Return to the English homepage</Link>.
      </p>
    </RootDocument>
  );
}
