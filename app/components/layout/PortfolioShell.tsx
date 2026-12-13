"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import CyberpunkBackground from "../effects/CyberpunkBackground";
import { useTranslation } from "react-i18next";
import { localizedPath } from "../../../lib/locales";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { NAV_ITEMS } from "./navigation";
import WhatsAppButton from "../shared/WhatsAppButton";

const paths = NAV_ITEMS.map((item) => item.href);

export default function PortfolioShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage === "en" ? "en" : "fr";

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;

    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    if (connection?.saveData || connection?.effectiveType?.includes("2g")) return;

    // Warm the router cache even when mobile navigation links are hidden.
    const prefetchRoutes = () => {
      for (const path of paths) {
        const href = localizedPath(path, locale);
        if (href !== window.location.pathname) router.prefetch(href);
      }
    };

    if ("requestIdleCallback" in window) {
      const idle = window.requestIdleCallback(prefetchRoutes, { timeout: 2000 });
      return () => window.cancelIdleCallback(idle);
    }

    const timer = globalThis.setTimeout(prefetchRoutes, 1000);
    return () => globalThis.clearTimeout(timer);
  }, [router, locale]);

  return (
    <div className="min-h-svh bg-black/95 text-gray font-cyber relative overflow-x-clip">
      <CyberpunkBackground />
      <div className="fixed inset-0 opacity-40 z-0 pointer-events-none cyber-grid" />
      <div className="fixed z-0 w-80 h-80 rounded-full blur-[100px] bg-secondary/40 animate-pulse duration-1000 pointer-events-none" style={{ top: "130px", right: "10%" }} />
      <div className="fixed z-0 w-80 h-80 rounded-full blur-[100px] bg-primary/40 animate-pulse delay-1000 duration-500 pointer-events-none" style={{ top: "330px", left: "10%" }} />
      <Navbar />
      <main className="page portfolio-main relative z-10">
        {children}
        <WhatsAppButton />
      </main>
      <Footer />
    </div>
  );
}
