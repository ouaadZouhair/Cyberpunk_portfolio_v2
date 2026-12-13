import { getDictionary } from "../../../lib/translations";
import type { Locale } from "../../../lib/locales";
import { TbBolt, TbFingerprint, TbHeadset, TbMessages, TbShieldCheck, TbTrendingUp } from "react-icons/tb";
import styles from "./WhyChooseSection.module.css";

const BENEFITS = [
  { id: "tailored", Icon: TbFingerprint },
  { id: "performance", Icon: TbBolt },
  { id: "security", Icon: TbShieldCheck },
  { id: "communication", Icon: TbMessages },
  { id: "support", Icon: TbHeadset },
  { id: "business", Icon: TbTrendingUp },
] as const;

export default function WhyChooseSection({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);

  return (
    <section className={styles.whyChoose} aria-labelledby="why-choose-heading">
      <h2 id="why-choose-heading" className={styles.title}>{dictionary.whyChooseSection.title}</h2>
      <div className={styles.grid}>
        {BENEFITS.map(({ id, Icon }) => (
          <article key={id} className={styles.card} aria-labelledby={`benefit-${id}-heading`}>
            <div className={styles.cardHeader}>
              <Icon className={styles.icon} aria-hidden="true" />
              <h3 id={`benefit-${id}-heading`}>{dictionary.whyChooseSection.items[id].title}</h3>
            </div>
            <p>{dictionary.whyChooseSection.items[id].description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
