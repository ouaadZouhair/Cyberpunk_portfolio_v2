import Image from "next/image";
import { getDictionary } from "../../../lib/translations";
import type { Locale } from "../../../lib/locales";
import { FiBriefcase, FiMapPin } from "react-icons/fi";
import ProcessSection from "./ProcessSection";
import WhyChooseSection from "./WhyChooseSection";
import styles from "./About.module.css";

export default function AboutPage({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);

  return (
    <div className={`page-container page-section text-gray-200 font-tech ${styles.aboutPage}`}>
      <section className={styles.intro} aria-labelledby="about-story-heading">
        <header className={styles.introHeading}>
          <h1 id="about-story-heading" className={styles.identity}>
            {dictionary.about.title}
          </h1>
        </header>

        <figure className={styles.profile}>
          <div className={styles.portrait}>
            <Image
              src="/zouhair_picture.webp"
              alt={dictionary.about.imageAlt}
              fill
              priority
              sizes="(min-width: 901px) 320px, 240px"
              className={styles.image}
            />
          </div>
          <div className={styles.experienceRow}>
            <span className={styles.experience}>
              <FiBriefcase aria-hidden="true" />
              {dictionary.about.experience}
            </span>
          </div>
          <figcaption className={styles.profileFacts}>
            <span className={styles.location}>
              <FiMapPin aria-hidden="true" />
              {dictionary.about.profile.location}
            </span>
            <span className={styles.availability}>
              <i aria-hidden="true" />
              {dictionary.navigation.availableShort}
            </span>
          </figcaption>
        </figure>

        <div className={styles.story}>
          <article className={styles.storyEntry}>
            <h2>{dictionary.about.headings.identity}</h2>
            <p>{dictionary.about.intro}</p>
          </article>
          <article className={styles.storyEntry}>
            <h2>{dictionary.about.headings.services}</h2>
            <p>{dictionary.about.services}</p>
          </article>
          <article className={styles.storyEntry}>
            <h2>{dictionary.about.headings.philosophy}</h2>
            <p>{dictionary.about.philosophy}</p>
          </article>
        </div>
      </section>

      <WhyChooseSection locale={locale} />
      <ProcessSection locale={locale} />
    </div>
  );
}
