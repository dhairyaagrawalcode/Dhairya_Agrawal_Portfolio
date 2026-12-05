"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface IntroOverlayProps {
  name: string;
  handle: string;
}

export function IntroOverlay({ name, handle }: IntroOverlayProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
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
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setVisible(false);
        document.body.style.overflow = previousOverflow;
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    const start = performance.now();
    const duration = 1450;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth easeInOutQuart feel
      const eased =
        ratio < 0.5
          ? 4 * ratio * ratio * ratio
          : 1 - Math.pow(-2 * ratio + 2, 3) / 2;
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        closeTimeout = setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = previousOverflow;
        }, 280);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      if (closeTimeout) clearTimeout(closeTimeout);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const [firstName, ...rest] = name.split(" ");
  const lastName = rest.join(" ");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-stage"
          initial={{ opacity: 1 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex h-dvh w-screen flex-col justify-between overflow-hidden bg-[#07080a] px-5 py-6 sm:px-12 sm:py-10"
        >
          {/* Subtle atmospheric glow inside intro */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.12),transparent_58%)]"
          />

          {/* Top Bar */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex items-center justify-between font-mono text-xs text-zinc-500"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex items-end gap-[3px]" aria-hidden="true">
                <motion.span
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  style={{ transformOrigin: "bottom" }}
                  className="h-2.5 w-[3px] rounded-xs bg-amber-400"
                />
                <motion.span
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.4, delay: 0.18 }}
                  style={{ transformOrigin: "bottom" }}
                  className="h-4 w-[3px] rounded-xs bg-blue-500"
                />
                <motion.span
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.4, delay: 0.26 }}
                  style={{ transformOrigin: "bottom" }}
                  className="h-3 w-[3px] rounded-xs bg-red-500"
                />
              </span>
              <span className="text-zinc-300">cf/{handle}</span>
            </div>

            <button
              type="button"
              onClick={() => setVisible(false)}
              className="rounded-full border border-white/[0.1] px-3 py-1 text-[11px] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100 cursor-pointer"
            >
              Skip
            </button>
          </motion.div>

          {/* Center Kinetic Display */}
          <div className="relative z-10 mx-auto max-w-5xl text-center">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "120%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-[11px] uppercase tracking-[0.3em] text-zinc-400"
              >
                Engineering Chronicle · 2026 — 2030
              </motion.p>
            </div>

            <div className="mt-5 overflow-hidden py-1">
              <motion.div
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.78,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[clamp(2.5rem,10vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#f4f4f0]"
              >
                {firstName}{" "}
                <span className="font-serif italic font-normal text-zinc-300">
                  {lastName}
                </span>
              </motion.div>
            </div>

            <div className="mt-4 overflow-hidden">
              <motion.p
                initial={{ y: "120%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs text-zinc-500"
              >
                Software · Algorithms · Competitive Programming
              </motion.p>
            </div>
          </div>

          {/* Bottom Loading Bar & Giant Counter */}
          <div className="relative z-10 space-y-4">
            <div className="flex items-end justify-between">
              <span className="font-mono text-xs text-zinc-500">
                Newton School of Technology
              </span>
              <span className="font-mono text-4xl font-light tracking-tight text-[#f4f4f0] tabular-nums sm:text-5xl">
                {String(progress).padStart(3, "0")}
                <span className="text-lg text-zinc-500">%</span>
              </span>
            </div>

            <div className="h-[2px] w-full overflow-hidden bg-white/[0.08]">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-blue-400 to-[#f4f4f0] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
