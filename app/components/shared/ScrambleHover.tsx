"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ScrambleHover.module.css";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

export default function ScrambleHover({ children, className = "" }: { children: string; className?: string }) {
  const labelRef = useRef<HTMLSpanElement>(null);
  const [displayText, setDisplayText] = useState<string | null>(null);

  useEffect(() => {
    const label = labelRef.current;
    if (!label) return;

    const trigger = label.closest<HTMLElement>("a, button") ?? label;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const characters = Array.from(children);
    let interval: ReturnType<typeof setInterval> | undefined;

    const stop = () => {
      clearInterval(interval);
      interval = undefined;
      setDisplayText(null);
    };

    const start = (event: PointerEvent) => {
      if (
        event.pointerType === "touch" || reducedMotion.matches || !children ||
        trigger.matches(":disabled, [aria-disabled='true']") ||
        trigger.closest("[inert]") || label.getClientRects().length === 0
      ) return;

      clearInterval(interval);
      const startedAt = performance.now();
      const duration = Math.min(1200, Math.max(400, characters.length * 60));

      const update = () => {
        const progress = Math.min((performance.now() - startedAt) / duration, 1);
        if (progress === 1) {
          stop();
          return;
        }

        const revealed = Math.floor(progress * characters.length);
        setDisplayText(characters.map((character, index) => (
          index < revealed || !/[\p{L}\p{N}]/u.test(character)
            ? character
            : LETTERS[Math.floor(Math.random() * LETTERS.length)]
        )).join(""));
      };

      update();
      interval = setInterval(update, 30);
    };

    const updateMotionPreference = () => {
      if (reducedMotion.matches) stop();
    };

    setDisplayText(null);
    trigger.addEventListener("pointerenter", start);
    trigger.addEventListener("pointerleave", stop);
    trigger.addEventListener("pointercancel", stop);
    reducedMotion.addEventListener("change", updateMotionPreference);

    return () => {
      clearInterval(interval);
      trigger.removeEventListener("pointerenter", start);
      trigger.removeEventListener("pointerleave", stop);
      trigger.removeEventListener("pointercancel", stop);
      reducedMotion.removeEventListener("change", updateMotionPreference);
    };
  }, [children]);

  return (
    <span ref={labelRef} className={`${styles.label} ${className}`} data-scramble-text={children} data-scrambling={displayText !== null || undefined}>
      <span className={displayText !== null ? styles.hiddenSource : undefined}>{children}</span>
      {displayText !== null && <span className={styles.visual} aria-hidden="true">{displayText}</span>}
    </span>
  );
}
