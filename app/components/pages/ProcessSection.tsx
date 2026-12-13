import { getDictionary } from "../../../lib/translations";
import type { Locale } from "../../../lib/locales";
import styles from "./ProcessSection.module.css";

const PROCESS_STEPS = ["discovery", "proposal", "development", "launch", "support"] as const;

export default function ProcessSection({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);

  return (
    <section className={styles.process} aria-labelledby="process-heading">
      <h2 id="process-heading" className={styles.title}>{dictionary.processSection.title}</h2>
      <ol className={styles.steps} role="list">
        {PROCESS_STEPS.map((step, index) => (
          <li key={step} className={styles.step}>
            <span className={styles.number} aria-hidden="true">{index + 1}</span>
            <div className={styles.stepContent}>
              <h3>{dictionary.processSection.steps[step].title}</h3>
              <p>{dictionary.processSection.steps[step].description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
