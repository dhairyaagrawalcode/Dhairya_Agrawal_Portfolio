"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getCFRankStyle } from "@/lib/codeforces";
import { RatingGraph } from "./RatingGraph";
import { MaskedLine } from "./ScrollReveal";
import { ScrambleText } from "./ScrambleText";
import { ActionBar } from "./ActionBar";
import { useSound } from "./SoundProvider";
import type { CodeforcesData } from "@/types/portfolio";

interface CodeforcesStudioProps {
  codeforces: CodeforcesData;
}

function AnimatedNumber({
  value,
  suffix = "",
}: {
  value: number | null;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState<number>(value ?? 0);

  useEffect(() => {
    if (!inView || value === null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value]);

  if (value === null) return <span>—</span>;
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function CodeforcesStudio({ codeforces }: CodeforcesStudioProps) {
  const rankStyle = getCFRankStyle(codeforces.rating);
  const maxRankStyle = getCFRankStyle(codeforces.maxRating);
  const { playHover, playClick } = useSound();

  return (
    <section
      id="submissions"
      className="scroll-mt-20 border-t border-dashed border-[#d5d1c7]/[0.12] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-6xl space-y-14 px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#ffd900]/90">
              <ScrambleText text="03 / Competitive Programming" duration={520} />
            </p>
            <MaskedLine>
              <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#fffaeb] sm:text-5xl">
                Codeforces{" "}
                <span className="font-serif italic font-normal tracking-normal text-[#ffd900]">
                  Telemetry
                </span>
              </h2>
            </MaskedLine>
          </div>

          <ActionBar
            href={`https://codeforces.com/profile/${codeforces.handle}`}
            target="_blank"
            rel="noopener noreferrer"
            arrow="up-right"
            className="shrink-0 self-start sm:self-auto"
          >
            cf/{codeforces.handle}
          </ActionBar>
        </div>

        {/* Unboxed Asymmetric Telemetry Layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Tabular Metrics + Minimalist Rating Graph */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between space-y-8 lg:col-span-5"
          >
            <div className="space-y-8">
              {/* Top 3 Metrics — pure scale & dashed hairline */}
              <div className="grid grid-cols-3 gap-3 border-y border-dashed border-[#d5d1c7]/[0.14] py-5 sm:gap-6 sm:py-6">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7e7a72] sm:text-[10px] sm:tracking-[0.2em]">
                    Rating
                  </p>
                  <p
                    className={`mt-2 font-mono text-xl font-light tabular-nums sm:text-3xl ${rankStyle.textClass}`}
                  >
                    <AnimatedNumber value={codeforces.rating} />
                  </p>
                  {codeforces.maxRating !== null && (
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#4c4a44] tabular-nums sm:text-[10px] sm:tracking-[0.14em]">
                      max{" "}
                      <span className={maxRankStyle.textClass}>
                        {codeforces.maxRating}
                      </span>
                    </p>
                  )}
                </div>

                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7e7a72] sm:text-[10px] sm:tracking-[0.2em]">
                    Contests
                  </p>
                  <p className="mt-2 font-mono text-xl font-light text-[#fffaeb] tabular-nums sm:text-3xl">
                    <AnimatedNumber
                      value={codeforces.contestsCount || null}
                    />
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#4c4a44] sm:text-[10px] sm:tracking-[0.14em]">
                    rated
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#7e7a72] sm:text-[10px] sm:tracking-[0.2em]">
                    Solved
                  </p>
                  <p className="mt-2 font-mono text-xl font-light text-[#fffaeb] tabular-nums sm:text-3xl">
                    <AnimatedNumber
                      value={
                        codeforces.solvedCount > 0
                          ? codeforces.solvedCount
                          : null
                      }
                      suffix="+"
                    />
                  </p>
                  <p className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.12em] text-[#4c4a44] sm:text-[10px] sm:tracking-[0.14em]">
                    {codeforces.rank}
                  </p>
                </div>
              </div>

              <RatingGraph
                history={codeforces.ratingHistory}
                accentHex={rankStyle.hex}
              />
            </div>

            {codeforces.topTags.length > 0 && (
              <div className="space-y-3 border-t border-dashed border-[#d5d1c7]/[0.12] pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7e7a72]">
                  Frequent Problem Tags
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#d5d1c7] tabular-nums">
                  {codeforces.topTags.map((t) => (
                    <span key={t.tag}>
                      {t.tag}{" "}
                      <span className="text-[#ffd900]">×{t.count}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right: Unboxed Submissions Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-dashed border-[#d5d1c7]/[0.14] pb-4 font-mono text-[10px] uppercase tracking-[0.22em]">
              <span className="text-[#eae6dc]">Recent Accepted Submissions</span>
              <a
                href={`https://codeforces.com/submissions/${codeforces.handle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#7e7a72] transition-colors hover:text-[#fffaeb]"
              >
                <span>View All</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            {codeforces.recentAccepted.length === 0 ? (
              <div className="flex flex-1 items-center justify-center py-16 font-mono text-xs uppercase tracking-[0.16em] text-[#7e7a72]">
                Live submissions will appear here once synced.
              </div>
            ) : (
              <div className="divide-y divide-dashed divide-[#d5d1c7]/[0.1]">
                {codeforces.recentAccepted.map((sub, idx) => {
                  const pStyle = getCFRankStyle(sub.rating);
                  return (
                    <motion.a
                      key={sub.id}
                      href={sub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.42,
                        delay: Math.min(idx * 0.05, 0.25),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onMouseEnter={() => playHover(1.0 + idx * 0.04)}
                      onClick={() => playClick(1.08)}
                      className="group relative flex flex-col justify-between gap-2 py-4 pl-0 transition-all duration-200 hover:bg-[#ffd900]/[0.03] hover:pl-3 sm:flex-row sm:items-center"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] bg-[#ffd900] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                      />
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-[11px] text-[#7e7a72] tabular-nums transition-colors group-hover:text-[#ffd900]">
                            {sub.contestId}
                            {sub.index}
                          </span>
                          <span className="truncate text-sm font-medium text-[#eae6dc] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#fffaeb]">
                            {sub.name}
                          </span>
                        </div>
                        {sub.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#4c4a44] sm:gap-2.5 sm:pl-12">
                            {sub.tags.slice(0, 3).map((tag) => (
                              <span key={tag}>#{tag}</span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-4 font-mono text-[11px]">
                        <span className={`tabular-nums ${pStyle.textClass}`}>
                          {sub.rating ?? "—"}
                        </span>
                        <span className="hidden text-[10px] uppercase tracking-[0.12em] text-[#4c4a44] sm:inline">
                          {sub.language}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-emerald-400">
                          AC
                        </span>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
