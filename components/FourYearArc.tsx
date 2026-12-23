"use client";

/**
 * About & 4-Year College Roadmap (`components/FourYearArc.tsx`)
 * Displays a staggered word-by-word personal statement followed by a 4-year
 * B.Tech roadmap (2026–2030) highlighting the currently active academic year.
 */
import React from "react";
import { motion } from "framer-motion";
import { FOUR_YEAR_ROADMAP, SITE_CONFIG } from "@/data/portfolio";
import { useSound } from "./SoundProvider";

export function FourYearArc() {
  const { playHover } = useSound();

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
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-3 lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#ffd900]">
            04 / About
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#b4b0a6] tabular-nums">
            {SITE_CONFIG.college}
            <br />
            {SITE_CONFIG.graduationWindow}
          </p>
        </div>

        <div className="space-y-10 lg:col-span-8 lg:space-y-10">
          {/* Staggered word-by-word editorial manifesto illumination */}
          <h2 className="text-xl font-normal leading-[1.35] tracking-[-0.02em] sm:text-3xl lg:text-[36px] lg:leading-[1.22]">
            {allWords.map((item, i) => (
              <motion.span
                key={`${item.text}-${i}`}
                initial={{ opacity: 0.16, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(i * 0.025, 0.55),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`mr-[0.25em] inline-block ${
                  item.italic ? "font-serif italic text-[#ffd900]" : "text-[#eae6dc]"
                }`}
              >
                {item.text}
              </motion.span>
            ))}
          </h2>

          {/* Unboxed Dashed-Rule Chapter Ledger with self-drawing hairline */}
          <div className="space-y-2">
            <div className="relative mb-4 h-px w-full bg-[#d5d1c7]/[0.1]">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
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
                  className={`grid grid-cols-1 gap-2 py-4 transition-colors sm:grid-cols-12 sm:items-baseline sm:gap-6 ${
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

                  <p className="text-sm leading-relaxed text-[#c2beb4] sm:col-span-5">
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
