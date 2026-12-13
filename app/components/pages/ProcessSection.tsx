"use client";

import { useTranslation } from "react-i18next";
import styles from "./ProcessSection.module.css";

const PROCESS_STEPS = ["discovery", "proposal", "development", "launch", "support"] as const;

export default function ProcessSection() {
  const { t } = useTranslation();

  return (
    <section className={styles.process} aria-labelledby="process-heading">
      <h2 id="process-heading" className={styles.title}>{t("processSection.title")}</h2>
      <ol className={styles.steps} role="list">
        {PROCESS_STEPS.map((step, index) => (
          <li key={step} className={styles.step}>
            <span className={styles.number} aria-hidden="true">{index + 1}</span>
            <div className={styles.stepContent}>
              <h3>{t(`processSection.steps.${step}.title`)}</h3>
              <p>{t(`processSection.steps.${step}.description`)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
