"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { FiArrowUpRight, FiCheck, FiInfo, FiX } from "react-icons/fi";
import type { Project } from "../../types";
import ScrambleHover from "../shared/ScrambleHover";
import styles from "./Modal.module.css";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
};

export default function Modal({ isOpen, onClose, project }: ModalProps) {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.window}
      aria-labelledby={`${dialogId}-title`}
      aria-describedby={`${dialogId}-description`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {isOpen && (
        <div className={styles.inner}>
          <div className={styles.dialogHeader}>
            <span><FiInfo aria-hidden="true" />{t("projectDialog.detailsHeading")}</span>
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              className={styles.closeButton}
              aria-label={t("projectDialog.close")}
            >
              <FiX aria-hidden="true" />
            </button>
          </div>

          <div className={styles.content}>
            <h2 id={`${dialogId}-title`} className={styles.title}>{project.title}</h2>

            <div className={styles.imagePanel}>
              <Image
                src={project.image}
                alt={t("projectDialog.preview", { project: project.title })}
                fill
                sizes="(min-width: 720px) 614px, calc(100vw - 74px)"
                loading="eager"
                className={styles.image}
              />
            </div>

            <section className={styles.objective} aria-labelledby={`${dialogId}-objective`}>
              <h3 id={`${dialogId}-objective`}>{t("projectDialog.objective")}</h3>
              <p id={`${dialogId}-description`}>{project.objective}</p>
            </section>

            <section className={styles.section} aria-labelledby={`${dialogId}-features`}>
              <h3 id={`${dialogId}-features`}>{t("projectDialog.features")}</h3>
              <ul className={styles.features}>
                {project.features.map((feature) => (
                  <li key={feature}><FiCheck aria-hidden="true" /><span>{feature}</span></li>
                ))}
              </ul>
            </section>

            <section className={styles.section} aria-labelledby={`${dialogId}-technologies`}>
              <h3 id={`${dialogId}-technologies`}>{t("projectDialog.technologies")}</h3>
              <ul className={styles.technologies} role="list">
                {project.technologies.map((tech) => <li key={tech} className={styles.technology}>{tech}</li>)}
              </ul>
            </section>

            {project.liveLink && (
              <div className={styles.actions}>
                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className={styles.action}>
                  <ScrambleHover>{t("projectDialog.viewDemo")}</ScrambleHover>
                  <FiArrowUpRight data-directional aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
