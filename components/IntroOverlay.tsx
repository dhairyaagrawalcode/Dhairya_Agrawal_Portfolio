"use client";

// Starting welcome animation curtain (Skip / Esc supported)

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrambleText } from "./ScrambleText";
import { useSound } from "./SoundProvider";

interface IntroOverlayProps {
  name: string;
  handle: string;
}

export function IntroOverlay({ name, handle }: IntroOverlayProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const { unlock, playClick } = useSound();

  const unlockOverflowRef = React.useRef<(() => void) | null>(null);

  useEffect(() => {
    // Ensure page is pinned to the top while the welcome animation runs
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let frameId = 0;
    let closeTimeout: ReturnType<typeof setTimeout> | null = null;

    if (reduced) {
      frameId = requestAnimationFrame(() => setVisible(false));
      return () => cancelAnimationFrame(frameId);
    }

    const previousOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    let closed = false;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        unlockAndClose();
      }
    };

    const unlockAndClose = () => {
      if (closed) return;
      closed = true;
      cancelAnimationFrame(frameId);
      if (closeTimeout) clearTimeout(closeTimeout);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      setVisible(false);
    };

    unlockOverflowRef.current = unlockAndClose;
    window.addEventListener("keydown", handleKeyDown);

    const start = performance.now();
    const duration = 1150;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased =
        ratio < 0.5
          ? 4 * ratio * ratio * ratio
          : 1 - Math.pow(-2 * ratio + 2, 3) / 2;
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        closeTimeout = setTimeout(() => {
          unlockAndClose();
        }, 180);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      if (closeTimeout) clearTimeout(closeTimeout);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, []);

  const [firstName, ...rest] = name.split(" ");
  const lastName = rest.join(" ");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-stage"
          onPointerDown={() => unlock()}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex h-dvh w-screen flex-col justify-between overflow-hidden bg-[#070707] px-6 py-6 sm:px-10 sm:py-8"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-[#7e7a72]">
            <span>cf/{handle}</span>
            <button
              type="button"
              onClick={() => {
                unlock();
                playClick(1.1);
                if (unlockOverflowRef.current) {
                  unlockOverflowRef.current();
                } else {
                  setVisible(false);
                }
              }}
              className="text-[#7e7a72] transition-colors hover:text-[#fffaeb] cursor-pointer"
            >
              Skip [ESC]
            </button>
          </div>

          {/* Center Monumental Identity */}
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#7e7a72]">
              <ScrambleText
                text="Engineering Chronicle · 2026 — 2030"
                duration={580}
              />
            </p>

            <div className="mt-5 overflow-hidden py-1">
              <motion.div
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[clamp(2.5rem,9vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-[#fffaeb]"
              >
                {firstName}{" "}
                <span className="font-serif italic font-normal tracking-[-0.015em] text-[#d5d1c7]">
                  {lastName}
                </span>
              </motion.div>
            </div>
          </div>

          {/* Bottom Hairline & Tabular Counter */}
          <div className="space-y-3">
            <div className="flex items-end justify-between font-mono">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#4c4a44]">
                Newton School of Technology
              </span>
              <span className="text-2xl font-light text-[#eae6dc] tabular-nums sm:text-3xl">
                {String(progress).padStart(3, "0")}
                <span className="text-xs text-[#7e7a72]">%</span>
              </span>
            </div>

            <div className="h-px w-full overflow-hidden bg-[#d5d1c7]/[0.1]">
              <div
                className="h-full bg-[#fffaeb] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
