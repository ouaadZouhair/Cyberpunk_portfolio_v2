"use client";
import { useCallback, useId, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useTranslation } from "react-i18next";
import type { Project } from "../../types";
import styles from "./Card.module.css";

const Modal = dynamic(() => import("./Modal"), { ssr: false });

const Card = ({ project, index }: { project: Project; index: number }) => {
  const { t } = useTranslation();
  const titleId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoadModal, setShouldLoadModal] = useState(false);
  const prepareModal = () => setShouldLoadModal(true);
  const openModal = () => {
    prepareModal();
    setIsOpen(true);
  };
  const closeModal = useCallback(() => setIsOpen(false), []);

  return (
    <article className={styles.card} aria-labelledby={titleId}>
      <button
        type="button"
        aria-label={t("workSection.discoverFor", { project: project.title })}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className={styles.previewButton}
        onMouseEnter={prepareModal}
        onFocus={prepareModal}
        onTouchStart={prepareModal}
        onClick={openModal}
      >
        {!isLoaded && (
          <div className="absolute inset-0 bg-white/5 overflow-hidden">
            <div
              className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-highlight/10 to-transparent"
            />
          </div>
        )}

        <div className={styles.preview} style={{ aspectRatio: project.previewAspectRatio }}>
          <Image
            src={project.image}
            alt={`${project.title} — ${project.summary}`}
            fill
            sizes="(min-width: 1280px) 588px, (min-width: 640px) 46vw, 94vw"
            priority={index < 2}
            onLoad={() => setIsLoaded(true)}
            className={`${styles.image} ${isLoaded ? styles.imageLoaded : ""}`}
          />
        </div>
      </button>

      <div className={styles.info}>
        <h2 id={titleId} className={styles.title}>{project.title}</h2>
        <p className={styles.summary}>{project.summary}</p>
      </div>

      {shouldLoadModal && (
        <Modal
          isOpen={isOpen}
          onClose={closeModal}
          project={project}
        />
      )}
    </article>
  );
};

export default Card;
