"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { FiArrowUpRight, FiCode, FiServer, FiTool, FiZap } from "react-icons/fi";
import { oxanium } from "../../hero-font";
import AnimatedBtn from "../shared/AnimatedBtn";
import ScrambleHover from "../shared/ScrambleHover";
import styles from "./Hero.module.css";

export default function Hero() {
  const { t } = useTranslation();
  const title = t("hero.title");

  return (
    <section className={`page-container page-section ${styles.hero}`}>
      <div className={styles.copy}>
        <div className={styles.intro}>
          <h1 className={`${oxanium.className} ${styles.title}`} data-text={title}>{title}</h1>
          <p className={styles.tagline}>
            <ScrambleHover className="text-highlight">{`${t("hero.subtitle.imagine")}.`}</ScrambleHover>
            <ScrambleHover className="text-highlight">{`${t("hero.subtitle.build")}.`}</ScrambleHover>
            <ScrambleHover className="text-highlight">{`${t("hero.subtitle.grow")}.`}</ScrambleHover>
          </p>
          <p className={styles.description}>{t("hero.description")}</p>
          <ul className={styles.services} role="list">
            <li><FiCode aria-hidden="true" /><span>{t("hero.services.development")}</span></li>
            <li><FiServer aria-hidden="true" /><span>{t("hero.services.hosting")}</span></li>
            <li><FiTool aria-hidden="true" /><span>{t("hero.services.maintenance")}</span></li>
          </ul>
        </div>
        <div className={styles.actions}>
          <AnimatedBtn
            text={t("hero.connect")}
            href="/services"
            className={`${styles.button} ${styles.primaryButton}`}
            textColor="text-black"
            startIcon={<FiZap aria-hidden="true" />}
          />
          <AnimatedBtn
            text={t("hero.view_projects")}
            href="/projects"
            className={`${styles.button} ${styles.secondaryButton}`}
            textColor="text-white"
            endIcon={<FiArrowUpRight aria-hidden="true" />}
          />
        </div>
      </div>

      <Image
        src="/muckup.webp"
        sizes="(min-width: 1440px) 560px, (min-width: 1024px) min(45vw, 560px), (min-width: 640px) min(88vw, 600px), min(calc(100vw - 32px), 420px)"
        alt="Website mockups displayed on a laptop and mobile phones"
        width={1024}
        height={1024}
        priority
        className={styles.avatar}
      />
    </section>
  );
}
