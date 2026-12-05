"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Flame, Trophy } from "lucide-react";
import { getCFRankStyle } from "@/lib/codeforces";
import { RatingGraph } from "./RatingGraph";
import { MaskedLine } from "./ScrollReveal";
import type { CodeforcesData } from "@/types/portfolio";

interface CodeforcesStudioProps {
  codeforces: CodeforcesData;
}

export function CodeforcesStudio({ codeforces }: CodeforcesStudioProps) {
  const rankStyle = getCFRankStyle(codeforces.rating);
  const maxRankStyle = getCFRankStyle(codeforces.maxRating);

  return (
    <section
      id="submissions"
      className="scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              03 / Competitive Programming
            </p>
            <MaskedLine>
              <h2 className="text-3xl font-medium tracking-tight text-[#f4f4f0] sm:text-5xl">
                Codeforces{" "}
                <span className="font-serif italic font-normal text-zinc-300">
                  Telemetry
                </span>
              </h2>
            </MaskedLine>
          </div>

          <a
            href={`https://codeforces.com/profile/${codeforces.handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full items-center gap-2 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <span className="flex shrink-0 items-end gap-[2px]" aria-hidden="true">
              <span className="h-2 w-[2.5px] rounded-xs bg-amber-400" />
              <span className="h-3.5 w-[2.5px] rounded-xs bg-blue-500" />
              <span className="h-2.5 w-[2.5px] rounded-xs bg-red-500" />
            </span>
            <span className="truncate">codeforces.com/profile/{codeforces.handle}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric Bento: Rating Graph + Live Submissions */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Live Rating & Graph */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#101216]/90 p-6 sm:p-7 lg:col-span-5"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="font-mono text-xs font-semibold text-zinc-200">
                    {codeforces.handle}
                  </span>
                </div>
                <span
                  className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${rankStyle.badgeClass}`}
                >
                  {codeforces.rank}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                <div className="rounded-xl border border-white/[0.07] bg-[#07080a] p-2.5 sm:p-3.5">
                  <p className="flex items-center gap-1 font-mono text-[10px] uppercase text-zinc-500">
                    <Trophy className="h-3 w-3 shrink-0 text-amber-400" aria-hidden="true" />
                    <span className="truncate">Rating</span>
                  </p>
                  <p
                    className={`mt-1.5 font-mono text-base sm:text-xl font-bold tabular-nums ${rankStyle.textClass}`}
                  >
                    {codeforces.rating ?? "—"}
                  </p>
                  {codeforces.maxRating !== null && (
                    <p className="font-mono text-[10px] text-zinc-500">
                      max{" "}
                      <span className={maxRankStyle.textClass}>
                        {codeforces.maxRating}
                      </span>
                    </p>
                  )}
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#07080a] p-2.5 sm:p-3.5">
                  <p className="flex items-center gap-1 font-mono text-[10px] uppercase text-zinc-500">
                    <Flame className="h-3 w-3 shrink-0 text-blue-400" aria-hidden="true" />
                    <span className="truncate">Contests</span>
                  </p>
                  <p className="mt-1.5 font-mono text-base sm:text-xl font-bold text-zinc-100 tabular-nums">
                    {codeforces.contestsCount || "—"}
                  </p>
                  <p className="font-mono text-[10px] text-zinc-500">rated</p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#07080a] p-2.5 sm:p-3.5">
                  <p className="flex items-center gap-1 font-mono text-[10px] uppercase text-zinc-500">
                    <CheckCircle2
                      className="h-3 w-3 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span className="truncate">Solved</span>
                  </p>
                  <p className="mt-1.5 font-mono text-base sm:text-xl font-bold text-zinc-100 tabular-nums">
                    {codeforces.solvedCount > 0
                      ? `${codeforces.solvedCount}+`
                      : "—"}
                  </p>
                  <p className="font-mono text-[10px] text-zinc-500">recent</p>
                </div>
              </div>

              <RatingGraph
                history={codeforces.ratingHistory}
                accentHex={rankStyle.hex}
              />
            </div>

            {codeforces.topTags.length > 0 && (
              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Frequent Problem Tags
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {codeforces.topTags.map((t) => (
                    <span
                      key={t.tag}
                      className="rounded-md border border-white/[0.07] bg-[#07080a] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {t.tag} <span className="text-zinc-500">×{t.count}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Right: Live Accepted Submissions Feed */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101216]/90 lg:col-span-7 flex flex-col"
          >
            <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-4">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="text-blue-400">→</span>
                <span className="font-semibold text-zinc-100">
                  Recent Accepted Submissions
                </span>
              </div>
              <a
                href={`https://codeforces.com/submissions/${codeforces.handle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-400 hover:text-zinc-100"
              >
                <span>All</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            {codeforces.recentAccepted.length === 0 ? (
              <div className="flex flex-1 items-center justify-center p-10 text-sm text-zinc-500 font-mono">
                Live submissions will appear here once synced.
              </div>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {codeforces.recentAccepted.map((sub) => {
                  const pStyle = getCFRankStyle(sub.rating);
                  return (
                    <a
                      key={sub.id}
                      href={sub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between gap-2 px-6 py-4 transition-colors hover:bg-white/[0.025] sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-bold text-blue-400">
                            {sub.contestId}
                            {sub.index}
                          </span>
                          <span className="truncate text-sm font-medium text-zinc-100 group-hover:text-white">
                            {sub.name}
                          </span>
                        </div>
                        {sub.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {sub.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="font-mono text-[10px] text-zinc-500"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-4 shrink-0 font-mono text-xs">
                        <span className={`tabular-nums ${pStyle.textClass}`}>
                          {sub.rating ?? "—"}
                        </span>
                        <span className="hidden sm:inline text-[11px] text-zinc-500">
                          {sub.language}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          AC
                        </span>
                      </div>
                    </a>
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
