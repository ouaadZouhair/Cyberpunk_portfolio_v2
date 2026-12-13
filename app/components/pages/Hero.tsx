import Image from "next/image";
import { getDictionary } from "../../../lib/translations";
import type { Locale } from "../../../lib/locales";
import { FiArrowUpRight, FiCode, FiServer, FiTool } from "react-icons/fi";
import { oxanium } from "../../hero-font";
import AnimatedBtn from "../shared/AnimatedBtn";
import ScrambleHover from "../shared/ScrambleHover";
import styles from "./Hero.module.css";

export default function Hero({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const title = dictionary.hero.title;

  return (
    <section className={`page-container page-section ${styles.hero}`}>
      <div className={styles.copy}>
        <div className={styles.intro}>
          <h1 className={`${oxanium.className} ${styles.title}`} data-text={title}>{title}</h1>
          <p className={styles.tagline}>
            <ScrambleHover className="text-highlight">{`${dictionary.hero.subtitle.imagine}.`}</ScrambleHover>
            <ScrambleHover className="text-highlight">{`${dictionary.hero.subtitle.build}.`}</ScrambleHover>
            <ScrambleHover className="text-highlight">{`${dictionary.hero.subtitle.grow}.`}</ScrambleHover>
          </p>
          <p className={styles.description}>{dictionary.hero.description}</p>
          <ul className={styles.services} role="list">
            <li><FiCode aria-hidden="true" /><span>{dictionary.hero.services.development}</span></li>
            <li><FiServer aria-hidden="true" /><span>{dictionary.hero.services.hosting}</span></li>
            <li><FiTool aria-hidden="true" /><span>{dictionary.hero.services.maintenance}</span></li>
          </ul>
        </div>
        <div className={styles.actions}>
          <AnimatedBtn
            text={dictionary.hero.connect}
            href="/devis"
            className={`${styles.button} ${styles.primaryButton}`}
            textColor="text-black"
          />
          <AnimatedBtn
            text={dictionary.hero.view_projects}
            href="/projects"
            className={`${styles.button} ${styles.secondaryButton}`}
            textColor="text-white"
            endIcon={<FiArrowUpRight data-directional aria-hidden="true" />}
          />
        </div>
      </div>

      <Image
        src="/muckup.webp"
        sizes="(min-width: 1440px) 560px, (min-width: 1024px) min(45vw, 560px), (min-width: 640px) min(88vw, 600px), min(calc(100vw - 32px), 420px)"
        alt={dictionary.hero.imageAlt}
        width={1024}
        height={1024}
        priority
        className={styles.avatar}
      />
    </section>
  );
}
