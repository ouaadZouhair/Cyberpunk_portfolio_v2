"use client";

import { useEffect, useRef, useState } from "react";
import Link from "../shared/LocalizedLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
import { FiMenu, FiX } from "react-icons/fi";
import LanguageSwitcher from "./LanguageSwitcher";
import LinkStatus from "../shared/LinkStatus";
import ScrambleHover from "../shared/ScrambleHover";
import { getLocale, localizedPath } from "../../../lib/locales";
import { NAV_ITEMS } from "./navigation";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const { t, i18n } = useTranslation();
  const locale = getLocale(i18n.resolvedLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const page = document.querySelector<HTMLElement>("main.page");
    const pageWasInert = page?.hasAttribute("inert") ?? false;
    document.body.style.overflow = "hidden";
    page?.setAttribute("inert", "");
    const focusFrame = window.requestAnimationFrame(() => firstMobileLinkRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      if (!pageWasInert) page?.removeAttribute("inert");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.hud}>
        <Link href="/" prefetch={true} onNavigate={() => setMenuOpen(false)} className={styles.brand} aria-label={`Zouhair Ouaad — ${t("navigation.home")}`}>
          <Image
            src="/webElements/full_logo.png"
            alt="Zouhair.od"
            width={1080}
            height={193}
            sizes="(max-width: 380px) 130px, (min-width: 1024px) 190px, 140px"
            priority
            className={styles.brandLogo}
          />
          <LinkStatus />
        </Link>

        <nav aria-label={t("navigation.primary")} className={styles.navLinks}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.labelKey}
              href={item.href}
              prefetch={true}
              aria-current={pathname === localizedPath(item.href, locale) ? "page" : undefined}
              data-active={pathname === localizedPath(item.href, locale)}
              className={styles.navLink}
            >
              <span className={styles.linkNumber} aria-hidden="true">{item.number}</span>
              <ScrambleHover className={styles.linkLabel}>{t(item.labelKey).toUpperCase()}</ScrambleHover>
              <LinkStatus />
            </Link>
          ))}
        </nav>

        <div className={styles.topActions}>
          <Link href="/devis" prefetch={true} className={`${styles.quoteButton} ${styles.desktopQuote}`}>
            <ScrambleHover>{t("navigation.freeQuote")}</ScrambleHover>
          </Link>
          <LanguageSwitcher />
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={t(menuOpen ? "navigation.closeMenu" : "navigation.openMenu")}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-panel"
            onClick={() => setMenuOpen((open) => !open)}
            className={styles.menuToggle}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="mobile-navigation-panel" className={styles.mobileOverlay} data-open={menuOpen} aria-hidden={!menuOpen} inert={!menuOpen}>
        <div className="mx-auto flex h-full w-full max-w-2xl flex-col px-5 pb-8 pt-9 sm:px-8">
          <div className="mb-6 flex items-center justify-between border-b border-primary/20 pb-3 font-tech text-[10px] tracking-[0.22em] text-primary/70">
            <span>{"// "}{t("navigation.mobile").toUpperCase()}</span>
            <span>01—{String(NAV_ITEMS.length).padStart(2, "0")}</span>
          </div>
          <nav aria-label={t("navigation.mobile")} className="grid gap-1">
            {NAV_ITEMS.map((item, index) => {
              const active = pathname === localizedPath(item.href, locale);
              return (
                <Link
                  key={item.labelKey}
                  ref={index === 0 ? firstMobileLinkRef : undefined}
                  href={item.href}
                  prefetch={true}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  data-active={active}
                  className={styles.mobileLink}
                >
                  <span className={styles.mobileNumber} aria-hidden="true">{item.number}</span>
                  <ScrambleHover>{t(item.labelKey).toUpperCase()}</ScrambleHover>
                  <LinkStatus />
                </Link>
              );
            })}
          </nav>
          <Link
            href="/devis"
            prefetch={true}
            onClick={() => setMenuOpen(false)}
            className={`${styles.quoteButton} ${styles.mobileQuote}`}
          >
            <ScrambleHover>{t("navigation.freeQuote")}</ScrambleHover>
          </Link>
        </div>
      </div>
    </header>
  );
}
