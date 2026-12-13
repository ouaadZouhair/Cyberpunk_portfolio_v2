"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FiArrowUpRight, FiFileText } from "react-icons/fi";
import ScrambleHover from "../shared/ScrambleHover";
import { getQuoteDefaults, QUOTE_BUDGETS, QUOTE_NEEDS, QUOTE_PROJECT_TYPES } from "./quote-options";
import styles from "./Quote.module.css";

export default function Quote({ initialService }: { initialService?: string }) {
  const { t } = useTranslation();
  const [selection, setSelection] = useState(() => getQuoteDefaults(initialService));

  const toggleNeed = (need: (typeof QUOTE_NEEDS)[number]) => {
    setSelection((current) => ({
      ...current,
      needs: current.needs.includes(need)
        ? current.needs.filter((item) => item !== need)
        : [...current.needs, need],
    }));
  };

  return (
    <section className={`page-container page-section ${styles.page}`} aria-labelledby="quote-page-heading">
      <div className={styles.container}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}><FiFileText aria-hidden="true" />{t("quotePage.eyebrow")}</p>
          <h1 id="quote-page-heading" className={styles.title}>
            {t("quotePage.headingLead")} <span>{t("quotePage.headingAccent")}</span>
          </h1>
          <p className={styles.description}>{t("quotePage.description")}</p>
        </header>

        <form action="https://formsubmit.co/contact@zouhairod.com" method="POST" className={styles.form}>
          <input type="hidden" name="_captcha" value="false" />
          <input type="hidden" name="_template" value="table" />
          <input type="hidden" name="_subject" value={t("quotePage.emailSubject")} />
          <input
            type="hidden"
            name="requirements"
            value={selection.needs.map((need) => t(`quotePage.needs.options.${need}`)).join(", ") || t("quotePage.needs.unspecified")}
          />

          <div className={styles.selectionColumns}>
            <fieldset className={styles.fieldset}>
              <legend>{t("quotePage.projectType.title")}</legend>
              <div className={styles.options}>
                {QUOTE_PROJECT_TYPES.map(({ id, value }) => (
                  <label key={id} className={styles.choice}>
                    <input
                      type="radio"
                      name="project_type"
                      value={value}
                      checked={selection.projectType === id}
                      onChange={() => setSelection((current) => ({ ...current, projectType: id }))}
                      required
                    />
                    <span>{t(`quotePage.projectType.options.${id}`)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className={styles.fieldset}>
              <legend>{t("quotePage.needs.title")}</legend>
              <div className={styles.options}>
                {QUOTE_NEEDS.map((need) => (
                  <label key={need} className={styles.choice}>
                    <input
                      type="checkbox"
                      checked={selection.needs.includes(need)}
                      onChange={() => toggleNeed(need)}
                    />
                    <span>{t(`quotePage.needs.options.${need}`)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <hr className={styles.divider} />

          <fieldset className={styles.fieldset}>
            <legend>{t("quotePage.budget.title")}</legend>
            <div className={styles.budgetOptions}>
              {QUOTE_BUDGETS.map(({ id, value }) => (
                <label key={id} className={styles.choice}>
                  <input
                    type="radio"
                    name="budget"
                    value={value}
                    checked={selection.budget === id}
                    onChange={() => setSelection((current) => ({ ...current, budget: id }))}
                    required
                  />
                  <span>{t(`quotePage.budget.options.${id}`)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <hr className={styles.divider} />

          <fieldset className={styles.fieldset}>
            <legend>{t("quotePage.contact.title")}</legend>
            <div className={styles.fields}>
              <div className={styles.field}>
                <label htmlFor="quote-name">{t("quotePage.contact.name")}</label>
                <input id="quote-name" name="name" type="text" autoComplete="name" placeholder={t("quotePage.placeholder.name")} required />
              </div>
              <div className={styles.field}>
                <label htmlFor="quote-email">{t("quotePage.contact.email")}</label>
                <input id="quote-email" name="email" type="email" autoComplete="email" placeholder={t("quotePage.placeholder.email")} required />
              </div>
              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label htmlFor="quote-phone">{t("quotePage.contact.phone")}</label>
                <input id="quote-phone" name="phone" type="tel" autoComplete="tel" placeholder="+212…" />
              </div>
              <div className={`${styles.field} ${styles.fullWidth}`}>
                <label htmlFor="quote-message">{t("quotePage.contact.message")}</label>
                <textarea id="quote-message" name="message" rows={6} placeholder={t("quotePage.placeholder.message")} required />
              </div>
            </div>
          </fieldset>

          <button type="submit" className={styles.submitButton}>
            <ScrambleHover>{t("quotePage.submit")}</ScrambleHover> <FiArrowUpRight aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
