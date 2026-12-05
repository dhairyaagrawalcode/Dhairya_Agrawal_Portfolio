"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { FOUR_YEAR_ROADMAP, SITE_CONFIG } from "@/data/portfolio";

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
      className={`mr-[0.26em] inline-block ${
        italic ? "font-serif italic text-zinc-200" : "text-[#f4f4f0]"
      }`}
    >
      {word}
    </motion.span>
  );
}

export function FourYearArc() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 82%", "end 52%"],
  });

  const lineScale = useTransform(scrollYProgress, [0.15, 0.95], [0.05, 1]);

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
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
            01 / The 4-Year Arc
          </p>
          <p className="font-mono text-xs text-zinc-400">
            {SITE_CONFIG.college} · {SITE_CONFIG.graduationWindow}
          </p>
        </div>

        <div className="lg:col-span-8 space-y-14">
          {/* Word-by-word scroll-scrubbed editorial manifesto */}
          <h2 className="text-2xl font-normal leading-[1.32] tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.24]">
            {allWords.map((item, i) => {
              const start = (i / allWords.length) * 0.58;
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

          {/* Scroll-driven progress bar + 4-Year College Chapters */}
          <div className="space-y-6">
            <div className="relative h-px w-full bg-white/[0.08]">
              <motion.div
                style={{ scaleX: lineScale, transformOrigin: "left" }}
                className="absolute inset-0 bg-gradient-to-r from-amber-400 via-blue-400 to-[#f4f4f0]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FOUR_YEAR_ROADMAP.map((chapter, idx) => (
                <motion.div
                  key={chapter.year}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`rounded-xl border p-5 transition-colors ${
                    chapter.status === "active"
                      ? "border-white/[0.18] bg-[#12151c]"
                      : "border-white/[0.07] bg-[#0c0e12]/70 hover:border-white/[0.14]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-zinc-400 tabular-nums">
                      {chapter.year}
                    </span>
                    {chapter.status === "active" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Current
                      </span>
                    ) : (
                      <span className="text-[10px] uppercase tracking-wider text-zinc-600">
                        Planned
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-zinc-100">
                    {chapter.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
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
