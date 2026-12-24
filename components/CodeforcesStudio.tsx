"use client";

import React from "react";
import { getCFRankStyle } from "@/lib/codeforces";
import { RatingGraph } from "./RatingGraph";
import type { CodeforcesData } from "@/types/portfolio";

interface CodeforcesStudioProps {
  codeforces: CodeforcesData;
}

export function CodeforcesStudio({ codeforces }: CodeforcesStudioProps) {
  const rankStyle = getCFRankStyle(codeforces.rating);

  return (
    <section id="submissions" className="border-b border-zinc-800 py-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-yellow-400">
            Codeforces
          </p>
          <h2 className="mt-1 text-3xl font-bold text-white">
            Competitive Programming
          </h2>
        </div>
        <a
          href={`https://codeforces.com/profile/${codeforces.handle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-zinc-400 underline hover:text-white"
        >
          cf/{codeforces.handle}
        </a>
      </div>

      {/* Simple Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-xs uppercase text-zinc-400">Rating</p>
          <p className={`mt-1 text-3xl font-bold ${rankStyle.textClass}`}>
            {codeforces.rating ?? "—"}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Max: {codeforces.maxRating ?? "—"}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-xs uppercase text-zinc-400">Contests</p>
          <p className="mt-1 text-3xl font-bold text-white">
            {codeforces.contestsCount || "—"}
          </p>
          <p className="mt-1 text-xs text-zinc-500">Rated contests</p>
        </div>

        <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4">
          <p className="text-xs uppercase text-zinc-400">Solved</p>
          <p className="mt-1 text-3xl font-bold text-white">
            {codeforces.solvedCount > 0 ? `${codeforces.solvedCount}+` : "—"}
          </p>
          <p className="mt-1 text-xs text-zinc-500">{codeforces.rank}</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <h3 className="mb-3 text-lg font-semibold text-white">
            Recent Contests
          </h3>
          <RatingGraph history={codeforces.ratingHistory} />

          {codeforces.topTags.length > 0 && (
            <div className="mt-6">
              <h4 className="mb-2 text-sm font-medium text-zinc-300">
                Top Problem Tags
              </h4>
              <div className="flex flex-wrap gap-2">
                {codeforces.topTags.map((item) => (
                  <span
                    key={item.tag}
                    className="rounded bg-zinc-800 px-2 py-1 text-xs text-zinc-300"
                  >
                    {item.tag} ({item.count})
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div>
          <h3 className="mb-3 text-lg font-semibold text-white">
            Recent Accepted Submissions
          </h3>
          {codeforces.recentAccepted.length === 0 ? (
            <p className="text-sm text-zinc-400">No submissions loaded yet.</p>
          ) : (
            <ul className="divide-y divide-zinc-800 rounded-lg border border-zinc-800">
              {codeforces.recentAccepted.slice(0, 5).map((sub) => (
                <li key={sub.id} className="p-3">
                  <a
                    href={sub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 text-sm hover:text-yellow-400"
                  >
                    <span className="truncate">
                      {sub.contestId}
                      {sub.index}. {sub.name}
                    </span>
                    <span className="shrink-0 text-xs text-emerald-400">
                      {sub.rating ?? "—"} · AC
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
