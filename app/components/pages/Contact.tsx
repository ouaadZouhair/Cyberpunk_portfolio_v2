"use client";

import { useState, type ChangeEvent } from "react";
import Link from "../shared/LocalizedLink";
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaPhone } from "react-icons/fa";
import { FiArrowRight, FiArrowUpRight, FiCalendar, FiCheck, FiChevronDown, FiClock, FiCopy, FiFileText, FiMapPin, FiMessageSquare, FiSend } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import ScrambleHover from "../shared/ScrambleHover";
import styles from "./Contact.module.css";

const CONTACT_EMAIL = "contact@zouhairod.com";

type ContactForm = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialForm: ContactForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<ContactForm>(initialForm);
  const [copiedChannel, setCopiedChannel] = useState<string | null>(null);

  const copyChannel = async (channel: "email" | "phone", value: string) => {
    setCopiedChannel(channel);
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Keep the visual confirmation even when the browser blocks clipboard access.
    }
    window.setTimeout(() => setCopiedChannel(null), 1600);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const field = event.target.name as keyof ContactForm;
    setFormData((current) => ({ ...current, [field]: event.target.value }));
  };

  const mainChannels = [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ouaadzouhair", icon: <FaLinkedin aria-hidden="true" /> },
    { label: "GitHub", href: "https://github.com/ouaadzouhair", icon: <FaGithub aria-hidden="true" /> },
    { label: "Instagram", href: "https://www.instagram.com/zouhaiir.od/", icon: <FaInstagram aria-hidden="true" /> },
  ];

  return (
    <section className={`page-container page-section ${styles.page}`}>
      <div className={styles.container}>
        <header className={styles.intro}>
          <h1 className={styles.title}>
            {t("contact.headingLead")} <span>{t("contact.headingAccent")}</span>
          </h1>
          <p>{t("contact.intro")}</p>
          <p>{t("contact.introClosing")}</p>
        </header>

        <div className={styles.columns}>
          <section className={styles.panel} aria-labelledby="transmission-heading">
            <h2 id="transmission-heading" className={styles.panelTitle}>
              <FiSend aria-hidden="true" /> {t("contact.newTransmission")}
            </h2>

            <form action={`https://formsubmit.co/${CONTACT_EMAIL}`} method="POST" className={styles.form}>
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div className={styles.field}>
                <label htmlFor="contact-name">{t("contact.fullName")}</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t("contact.placeholder.name")}
                  required
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-email">{t("contact.email")}</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={t("contact.placeholder.email")}
                  required
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-subject">{t("contact.subject")}</label>
                <div className={styles.selectWrap}>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>{t("contact.placeholder.subject")}</option>
                    <option value="General Inquiry">{t("contact.subjectOptions.generalInquiry")}</option>
                    <option value="New Project">{t("contact.subjectOptions.newProject")}</option>
                    <option value="Business Collaboration">{t("contact.subjectOptions.businessCollaboration")}</option>
                    <option value="Hosting & Maintenance">{t("contact.subjectOptions.hostingMaintenance")}</option>
                    <option value="Technical Support">{t("contact.subjectOptions.technicalSupport")}</option>
                    <option value="Other">{t("contact.subjectOptions.other")}</option>
                  </select>
                  <FiChevronDown aria-hidden="true" />
                </div>
              </div>
              <div className={styles.field}>
                <label htmlFor="contact-message">{t("contact.message")}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t("contact.placeholder.message")}
                  required
                />
              </div>
              <button type="submit" className={styles.primaryButton}>
                <ScrambleHover>{t("contact.sendMessage")}</ScrambleHover> <FiArrowRight data-directional aria-hidden="true" />
              </button>
            </form>
          </section>

          <div className={styles.rightColumn}>
            <section className={styles.panel} aria-labelledby="channels-heading">
              <h2 id="channels-heading" className={styles.panelTitle}>
                <FiMessageSquare aria-hidden="true" /> {t("contact.communicationChannels")}
              </h2>
              <div className={styles.channelGrid}>
                {mainChannels.map((channel) => (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={styles.channel}
                  >
                    {channel.icon}
                    <ScrambleHover>{channel.label}</ScrambleHover>
                  </a>
                ))}
              </div>
              <div className={styles.extraChannels}>
                <span>
                  <FaEnvelope aria-hidden="true" /> <span className={styles.channelValue} dir="ltr">{CONTACT_EMAIL}</span>
                  <button
                    type="button"
                    className={`${styles.copyButton} ${copiedChannel === "email" ? styles.copyButtonCopied : ""}`}
                    onClick={() => copyChannel("email", CONTACT_EMAIL)}
                    aria-label={t("contact.copyEmail")}
                  >
                    {copiedChannel === "email" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                    <ScrambleHover>{t(copiedChannel === "email" ? "contact.copied" : "contact.copy")}</ScrambleHover>
                  </button>
                </span>
                <span>
                  <FaPhone aria-hidden="true" /> <span className={styles.channelValue} dir="ltr">+212 763 835 972</span>
                  <button
                    type="button"
                    className={`${styles.copyButton} ${copiedChannel === "phone" ? styles.copyButtonCopied : ""}`}
                    onClick={() => copyChannel("phone", "+212 763 835 972")}
                    aria-label={t("contact.copyPhone")}
                  >
                    {copiedChannel === "phone" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                    <ScrambleHover>{t(copiedChannel === "phone" ? "contact.copied" : "contact.copy")}</ScrambleHover>
                  </button>
                </span>
              </div>
            </section>

            <section className={styles.panel} aria-labelledby="status-heading">
              <h2 id="status-heading" className={styles.panelTitle}>
                <FiCalendar aria-hidden="true" /> {t("contact.developerStatus")}
              </h2>
              <ul className={styles.statusList}>
                <li><span className={styles.onlineDot} aria-hidden="true" />{t("contact.statusAvailable")}</li>
                <li><FiMapPin aria-hidden="true" />{t("contact.statusLocation")}</li>
                <li><FiClock aria-hidden="true" />{t("contact.statusResponse")}</li>
              </ul>
            </section>

            <section className={styles.panel} aria-labelledby="quote-heading">
              <h2 id="quote-heading" className={styles.panelTitle}>
                <FiFileText aria-hidden="true" /> {t("contact.quote.title")}
              </h2>
              <p className={styles.quoteDescription}>{t("contact.quote.description")}</p>
              <Link href="/devis" className={styles.quoteButton}>
                <ScrambleHover>{t("contact.quote.button")}</ScrambleHover> <FiArrowUpRight data-directional aria-hidden="true" />
              </Link>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
