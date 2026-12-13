import type { Viewport } from "next";
import { cyber, digital, tech } from "../../fonts";
import Providers from "../../providers";
import PortfolioShell from "./PortfolioShell";
import JsonLd from "../shared/JsonLd";
import { businessStructuredData } from "../../../lib/structured-data";
import type { Locale } from "../../../lib/locales";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootDocument({ children, locale }: Readonly<{ children: React.ReactNode; locale: Locale }>) {
  return (
    <html lang={locale === "fr" ? "fr-MA" : "en"} className={`${cyber.variable} ${digital.variable} ${tech.variable}`}>
      {/* Extensions may add body attributes before React hydrates the page. */}
      <body suppressHydrationWarning>
        <JsonLd data={businessStructuredData(locale)} />
        <Providers locale={locale}><PortfolioShell>{children}</PortfolioShell></Providers>
      </body>
    </html>
  );
}
