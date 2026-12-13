"use client";

import Image from "next/image";
import { useTranslation } from "react-i18next";
import { FiBriefcase, FiMapPin } from "react-icons/fi";
import ProcessSection from "./ProcessSection";
import WhyChooseSection from "./WhyChooseSection";
import styles from "./About.module.css";

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className={`page-container page-section text-gray-200 font-tech ${styles.aboutPage}`}>
      <section className={styles.intro} aria-labelledby="about-story-heading">
        <header className={styles.introHeading}>
          <h1 id="about-story-heading" className={styles.identity}>
            {t("about.title")}
          </h1>
        </header>

        <figure className={styles.profile}>
          <div className={styles.portrait}>
            <Image
              src="/zouhair_picture.webp"
              alt="Mohammed Zouhair Ouaad"
              fill
              priority
              sizes="(min-width: 901px) 320px, 240px"
              className={styles.image}
            />
          </div>
          <div className={styles.experienceRow}>
            <span className={styles.experience}>
              <FiBriefcase aria-hidden="true" />
              {t("about.experience")}
            </span>
          </div>
          <figcaption className={styles.profileFacts}>
            <span className={styles.location}>
              <FiMapPin aria-hidden="true" />
              {t("about.profile.location")}
            </span>
            <span className={styles.availability}>
              <i aria-hidden="true" />
              {t("navigation.availableShort")}
            </span>
          </figcaption>
        </figure>

        <div className={styles.story}>
          <article className={styles.storyEntry}>
            <h2>{t("about.headings.identity")}</h2>
            <p>{t("about.intro")}</p>
          </article>
          <article className={styles.storyEntry}>
            <h2>{t("about.headings.services")}</h2>
            <p>{t("about.services")}</p>
          </article>
          <article className={styles.storyEntry}>
            <h2>{t("about.headings.philosophy")}</h2>
            <p>{t("about.philosophy")}</p>
          </article>
        </div>
      </section>

      <WhyChooseSection />
      <ProcessSection />
    </div>
  );
}
