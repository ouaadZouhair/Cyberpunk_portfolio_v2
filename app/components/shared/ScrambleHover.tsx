"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ScrambleHover.module.css";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

type Glyph = {
  text: string;
  left: number;
  top: number;
  width: number;
  height: number;
  scale: number;
};

export default function ScrambleHover({ children, className = "" }: { children: string; className?: string }) {
  const labelRef = useRef<HTMLSpanElement>(null);
  const sourceRef = useRef<HTMLSpanElement>(null);
  const [glyphs, setGlyphs] = useState<Glyph[] | null>(null);

  useEffect(() => {
    const label = labelRef.current;
    if (!label) return;

    // Arabic letters must remain connected; per-character overlays break shaping.
    if (/\p{Script=Arabic}/u.test(children)) return;

    const trigger = label.closest<HTMLElement>("a, button") ?? label;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const characters = Array.from(children);
    let frame: number | undefined;

    const stop = () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      frame = undefined;
      setGlyphs(null);
    };

    const start = (event: PointerEvent) => {
      if (
        event.pointerType === "touch" || reducedMotion.matches || !children ||
        trigger.matches(":disabled, [aria-disabled='true']") ||
        trigger.closest("[inert]") || label.getClientRects().length === 0
      ) return;

      if (frame !== undefined) return;
      const textNode = sourceRef.current?.firstChild;
      if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return;

      const bounds = label.getBoundingClientRect();
      const font = getComputedStyle(label);
      const lineHeight = parseFloat(font.lineHeight) || parseFloat(font.fontSize) * 1.2;
      const range = document.createRange();
      let offset = 0;
      let firstLineTop = 0;

      // Measure the original text once so proportional fonts and wrapped labels
      // retain their exact character positions throughout the animation.
      const layout = characters.map((text, index) => {
        range.setStart(textNode, offset);
        offset += text.length;
        range.setEnd(textNode, offset);
        const rect = range.getBoundingClientRect();
        if (index === 0) firstLineTop = rect.top;
        return { text, left: rect.left - bounds.left, top: rect.top - firstLineTop, width: rect.width, height: lineHeight, scale: 1 };
      });

      const context = document.createElement("canvas").getContext("2d");
      if (context) context.font = `${font.fontStyle} ${font.fontWeight} ${font.fontSize} ${font.fontFamily}`;
      const widths = new Map<string, number>();
      const startedAt = performance.now();
      const duration = 600;
      let lastUpdate = -Infinity;

      const update = (now: number) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        if (progress === 1) {
          stop();
          return;
        }

        if (now - lastUpdate >= 45) {
          lastUpdate = now;
          const revealed = Math.floor(progress * characters.length);
          setGlyphs(layout.map((glyph, index) => {
            if (index < revealed || !/[\p{L}\p{N}]/u.test(glyph.text)) return glyph;
            const text = LETTERS[Math.floor(Math.random() * LETTERS.length)];
            const width = widths.get(text) ?? context?.measureText(text).width ?? glyph.width;
            widths.set(text, width);
            return { ...glyph, text, scale: width > 0 ? Math.min(1, glyph.width / width) : 1 };
          }));
        }

        frame = requestAnimationFrame(update);
      };

      update(startedAt);
    };

    const updateMotionPreference = () => {
      if (reducedMotion.matches) stop();
    };

    setGlyphs(null);
    trigger.addEventListener("pointerenter", start);
    trigger.addEventListener("pointerleave", stop);
    trigger.addEventListener("pointercancel", stop);
    window.addEventListener("resize", stop);
    reducedMotion.addEventListener("change", updateMotionPreference);

    return () => {
      if (frame !== undefined) cancelAnimationFrame(frame);
      trigger.removeEventListener("pointerenter", start);
      trigger.removeEventListener("pointerleave", stop);
      trigger.removeEventListener("pointercancel", stop);
      window.removeEventListener("resize", stop);
      reducedMotion.removeEventListener("change", updateMotionPreference);
    };
  }, [children]);

  return (
    <span ref={labelRef} className={`${styles.label} ${className}`} data-scramble-text={children} data-scrambling={glyphs !== null || undefined}>
      <span ref={sourceRef} className={glyphs !== null ? styles.hiddenSource : undefined}>{children}</span>
      {glyphs !== null && (
        <span className={styles.visual} aria-hidden="true">
          {glyphs.map((glyph, index) => (
            <span key={index} className={styles.glyph} style={{ left: glyph.left, top: glyph.top, width: glyph.width, height: glyph.height }}>
              <span className={styles.character} style={{ transform: `scaleX(${glyph.scale})` }}>{glyph.text}</span>
            </span>
          ))}
        </span>
      )}
    </span>
  );
}
