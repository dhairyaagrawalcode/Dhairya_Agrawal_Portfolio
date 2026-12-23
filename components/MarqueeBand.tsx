"use client";

/**
 * Momentum Marquee Strip (`components/MarqueeBand.tsx`)
 * Infinite CSS compositor-only ticker highlighting core focus areas, enhanced
 * with scroll-velocity horizontal skew/shift and a WCAG-compliant Pause/Play control.
 */
import React, { useState } from "react";
import { motion, useScroll, useVelocity, useSpring, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useSound } from "./SoundProvider";
import type { CodeforcesData } from "@/types/portfolio";

interface MarqueeBandProps {
  codeforces: CodeforcesData;
}

export function MarqueeBand({ codeforces }: MarqueeBandProps) {
  const [paused, setPaused] = useState(false);
  const { playClick } = useSound();

  // Scroll-velocity physical momentum skew & lateral nudge
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 40,
    stiffness: 300,
  });
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [-6, 0, 6]);
  const shiftX = useTransform(smoothVelocity, [-1800, 0, 1800], [-24, 0, 24]);

  const items = [
    "Full-Stack Web Engineering",
    `Codeforces · ${codeforces.rating ?? "Active"}`,
    "Newton School of Technology",
    "Class of 2030",
    "Algorithms & Data Structures",
    "Building in Public",
    "Open Source & YouTube",
  ];

  const renderSequence = (prefix: string) =>
    items.map((text, idx) => (
      <span
        key={`${prefix}-${idx}`}
        className="inline-flex items-center gap-8 px-4 font-mono text-[10px] uppercase tracking-[0.26em] text-[#d5d1c7]/85 tabular-nums"
      >
        <span>{text}</span>
        <span className="text-[#ffd900]" aria-hidden="true">
          /
        </span>
      </span>
    ));

  return (
    <div
      aria-label="Core areas of focus"
      data-paused={paused ? "true" : "false"}
      className="marquee-container relative flex items-center overflow-hidden border-y border-[#ffd900]/20 bg-[#ffd900]/[0.05] py-3.5 backdrop-blur-sm"
    >
      <motion.div style={{ skewX, x: shiftX }} className="w-full will-change-transform">
        <div className="marquee-track">
          <div className="flex shrink-0 items-center">{renderSequence("a")}</div>
          <div className="flex shrink-0 items-center" aria-hidden="true">
            {renderSequence("b")}
          </div>
        </div>
      </motion.div>

      {/* Minimalist WCAG 2.2.2 Pause/Play control */}
      <button
        type="button"
        onClick={() => {
          playClick(paused ? 1.1 : 0.9);
          setPaused((p) => !p);
        }}
        aria-label={paused ? "Play focus ticker" : "Pause focus ticker"}
        className="absolute right-4 z-10 inline-flex h-6 items-center gap-1.5 bg-[#070707]/95 px-2 font-mono text-[9px] uppercase tracking-[0.2em] text-[#7e7a72] transition-colors hover:text-[#fffaeb] cursor-pointer"
      >
        {paused ? (
          <>
            <Play className="h-2.5 w-2.5" aria-hidden="true" />
            <span className="hidden sm:inline">Play</span>
          </>
        ) : (
          <>
            <Pause className="h-2.5 w-2.5" aria-hidden="true" />
            <span className="hidden sm:inline">Pause</span>
          </>
        )}
      </button>
    </div>
  );
}
