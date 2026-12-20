"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { FOUR_YEAR_ROADMAP, SITE_CONFIG } from "@/data/portfolio";
import { ScrambleText } from "./ScrambleText";
import { useSound } from "./SoundProvider";

function ScrollWord({
  word,
  progress,
  range,
  italic,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  italic?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.25em] inline-block ${
        italic ? "font-serif italic text-[#ffd900]" : "text-[#eae6dc]"
      }`}
    >
      {word}
    </motion.span>
  );
}

export function FourYearArc() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { playHover } = useSound();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 82%", "end 52%"],
  });

  const lineScale = useTransform(scrollYProgress, [0.1, 0.92], [0.02, 1]);

  const [leadPart = "", italicPart = ""] = SITE_CONFIG.statement.split("—");
  const leadWords = `${leadPart.trim()} —`.split(/\s+/);
  const italicWords = italicPart.trim().split(/\s+/).filter(Boolean);
  const allWords = [
    ...leadWords.map((w) => ({ text: w, italic: false })),
    ...italicWords.map((w) => ({ text: w, italic: true })),
  ];

  return (
    <section
      id="chronicle"
      ref={containerRef}
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32 lg:py-40"
    >
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
        <div className="space-y-3 lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#ffd900]/90">
            <ScrambleText text="01 / The 4-Year Arc" duration={520} />
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#4c4a44] tabular-nums">
            {SITE_CONFIG.college}
            <br />
            {SITE_CONFIG.graduationWindow}
          </p>
        </div>

        <div className="space-y-16 lg:col-span-8">
          {/* Word-by-word scroll-scrubbed editorial manifesto */}
          <h2 className="text-xl font-normal leading-[1.35] tracking-[-0.02em] sm:text-3xl lg:text-[42px] lg:leading-[1.22]">
            {allWords.map((item, i) => {
              const start = (i / allWords.length) * 0.56;
              const end = start + 0.14;
              return (
                <ScrollWord
                  key={`${item.text}-${i}`}
                  word={item.text}
                  italic={item.italic}
                  progress={scrollYProgress}
                  range={[start, Math.min(end, 0.85)]}
                />
              );
            })}
          </h2>

          {/* Unboxed Dashed-Rule Chapter Ledger with scroll-driven hairline */}
          <div className="space-y-2">
            <div className="relative mb-6 h-px w-full bg-[#d5d1c7]/[0.1]">
              <motion.div
                style={{ scaleX: lineScale, transformOrigin: "left" }}
                className="absolute inset-0 bg-gradient-to-r from-[#ffd900] to-[#fffaeb]"
              />
            </div>

            <div className="divide-y divide-dashed divide-[#d5d1c7]/[0.12] border-b border-dashed border-[#d5d1c7]/[0.12]">
              {FOUR_YEAR_ROADMAP.map((chapter, idx) => (
                <motion.div
                  key={chapter.year}
                  initial={{ opacity: 0.22, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => playHover(0.95 + idx * 0.06)}
                  whileHover={{ x: 6 }}
                  className={`grid grid-cols-1 gap-2 py-5 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-6 ${
                    chapter.status === "active"
                      ? "border-l-2 border-l-[#ffd900] bg-[#ffd900]/[0.05] px-3 sm:-mx-3"
                      : "hover:bg-[#ffd900]/[0.025] sm:hover:-mx-3 sm:hover:px-3"
                  }`}
                >
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] sm:col-span-3">
                    {chapter.status === "active" ? (
                      <span
                        className="h-1.5 w-1.5 shrink-0 bg-[#ffd900]"
                        aria-label="Current chapter"
                      />
                    ) : (
                      <span
                        className="h-1.5 w-1.5 shrink-0 bg-[#4c4a44]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={`tabular-nums ${
                        chapter.status === "active"
                          ? "text-[#fffaeb]"
                          : "text-[#7e7a72]"
                      }`}
                    >
                      {chapter.year}
                    </span>
                  </div>

                  <div className="sm:col-span-4">
                    <h3
                      className={`text-sm font-medium tracking-tight ${
                        chapter.status === "active"
                          ? "text-[#fffaeb]"
                          : "text-[#d5d1c7]"
                      }`}
                    >
                      {chapter.label}
                    </h3>
                  </div>

                  <p className="text-xs leading-relaxed text-[#7e7a72] sm:col-span-5">
                    {chapter.focus}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
