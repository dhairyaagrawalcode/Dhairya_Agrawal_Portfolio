"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { getCFRankStyle } from "@/lib/codeforces";
import { RatingGraph } from "./RatingGraph";
import type { CodeforcesData } from "@/types/portfolio";

interface CodeforcesStudioProps {
  codeforces: CodeforcesData;
}

export function CodeforcesStudio({ codeforces }: CodeforcesStudioProps) {
  const rankStyle = getCFRankStyle(codeforces.rating);
  const maxRankStyle = getCFRankStyle(codeforces.maxRating);

  return (
    <section id="submissions" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#ffd900]">
              Competitive programming
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#fffaeb] sm:text-4xl">
              Codeforces{" "}
              <span className="font-serif italic font-normal tracking-normal text-[#ffd900]">
                practice
              </span>
            </h2>
          </div>

          <a
            href={`https://codeforces.com/profile/${codeforces.handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start text-sm text-[#d8d4ca] underline decoration-[#eae6dc]/25 underline-offset-4 transition-colors hover:text-[#ffd900] hover:decoration-[#ffd900] sm:self-auto"
          >
            <span>cf/{codeforces.handle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Metrics + Graph */}
          <div className="space-y-8 lg:col-span-5">
            <div className="grid grid-cols-3 gap-4 border-y border-[#eae6dc]/[0.1] py-5">
              <div>
                <p className="text-xs text-[#9e9a91]">Rating</p>
                <p
                  className={`mt-1 text-2xl font-semibold tabular-nums sm:text-3xl ${rankStyle.textClass}`}
                >
                  {codeforces.rating ?? "—"}
                </p>
                {codeforces.maxRating !== null && (
                  <p className="mt-0.5 text-xs text-[#9e9a91] tabular-nums">
                    Peak{" "}
                    <span className={maxRankStyle.textClass}>
                      {codeforces.maxRating}
                    </span>
                  </p>
                )}
              </div>

              <div>
                <p className="text-xs text-[#9e9a91]">Contests</p>
                <p className="mt-1 text-2xl font-semibold text-[#fffaeb] tabular-nums sm:text-3xl">
                  {codeforces.contestsCount || "—"}
                </p>
                <p className="mt-0.5 text-xs text-[#9e9a91]">Rated</p>
              </div>

              <div>
                <p className="text-xs text-[#9e9a91]">Solved</p>
                <p className="mt-1 text-2xl font-semibold text-[#fffaeb] tabular-nums sm:text-3xl">
                  {codeforces.solvedCount > 0
                    ? `${codeforces.solvedCount}+`
                    : "—"}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#9e9a91]">
                  {codeforces.rank}
                </p>
              </div>
            </div>

            <RatingGraph
              history={codeforces.ratingHistory}
              accentHex={rankStyle.hex}
            />

            {codeforces.topTags.length > 0 && (
              <div className="space-y-2 border-t border-[#eae6dc]/[0.1] pt-5">
                <p className="text-xs text-[#9e9a91]">Frequent tags</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#d8d4ca] tabular-nums">
                  {codeforces.topTags.map((t) => (
                    <span key={t.tag}>
                      {t.tag}{" "}
                      <span className="text-[#ffd900]">×{t.count}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Recent Accepted Submissions */}
          <div className="flex flex-col lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#eae6dc]/[0.1] pb-3.5 text-xs">
              <span className="font-medium text-[#f4f1ea]">
                Recent accepted submissions
              </span>
              <a
                href={`https://codeforces.com/submissions/${codeforces.handle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#9e9a91] transition-colors hover:text-[#fffaeb]"
              >
                <span>View all</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            {codeforces.recentAccepted.length === 0 ? (
              <div className="flex flex-1 items-center justify-center py-14 text-sm text-[#9e9a91]">
                Live submissions will appear here once synced.
              </div>
            ) : (
              <div className="divide-y divide-[#eae6dc]/[0.1]">
                {codeforces.recentAccepted.slice(0, 5).map((sub) => {
                  const pStyle = getCFRankStyle(sub.rating);
                  return (
                    <a
                      key={sub.id}
                      href={sub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-[#ffffff]/[0.02]"
                    >
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span className="shrink-0 font-mono text-xs text-[#9e9a91] tabular-nums">
                          {sub.contestId}
                          {sub.index}
                        </span>
                        <span className="truncate text-sm font-medium text-[#f4f1ea] sm:text-[15px]">
                          {sub.name}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-3 text-xs">
                        <span className={`font-mono tabular-nums ${pStyle.textClass}`}>
                          {sub.rating ?? "—"}
                        </span>
                        <span className="text-emerald-400">AC</span>
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
