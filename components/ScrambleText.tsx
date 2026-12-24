"use client";

// Block-glyph (`░▒▓`) decode text animation

/**
 * Block-Glyph Scramble Text (`components/ScrambleText.tsx`)
 * Reveals text by decoding block glyphs (`░▒▓`) into final characters over a
 * short `requestAnimationFrame` timeline; renders static text immediately when
 * `prefers-reduced-motion` is enabled.
 */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const BLOCK_GLYPHS = "░▒▓";

interface ScrambleTextProps {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
  triggerOnHover?: boolean;
  as?: "span" | "p" | "div";
}

export function ScrambleText({
  text,
  className = "",
  duration = 560,
  delay = 0,
  triggerOnHover = false,
  as: Tag = "span",
}: ScrambleTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.2 });
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number>(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runScramble = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(text);
      return;
    }

    cancelAnimationFrame(rafRef.current);
    const start = performance.now();
    const chars = Array.from(text);

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const revealedCount = Math.floor(progress * chars.length);

      let next = "";
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (ch === " " || ch === "\n" || i < revealedCount) {
          next += ch;
        } else if (i < revealedCount + 4) {
          const glyphIndex =
            (Math.floor(elapsed / 38) + i * 7) % BLOCK_GLYPHS.length;
          next += BLOCK_GLYPHS[glyphIndex];
        } else {
          next += BLOCK_GLYPHS[0];
        }
      }

      setDisplay(next);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [duration, text]);

  useEffect(() => {
    if (!inView) return;

    timeoutRef.current = setTimeout(runScramble, Math.max(delay, 0));

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      cancelAnimationFrame(rafRef.current);
    };
  }, [inView, delay, runScramble]);

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      onMouseEnter={triggerOnHover ? runScramble : undefined}
      className={className}
      aria-label={text}
    >
      <span aria-hidden="true">{display}</span>
    </Tag>
  );
}
