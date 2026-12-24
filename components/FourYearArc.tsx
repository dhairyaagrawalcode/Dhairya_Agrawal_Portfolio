"use client";

import React from "react";
import { FOUR_YEAR_ROADMAP, SITE_CONFIG } from "@/data/portfolio";

export function FourYearArc() {
  return (
    <section id="chronicle" className="border-b border-zinc-800 py-16">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-wider text-yellow-400">
          About
        </p>
        <h2 className="mt-1 text-3xl font-bold text-white">
          4-Year Plan ({SITE_CONFIG.graduationWindow})
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300">
          {SITE_CONFIG.statement}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {FOUR_YEAR_ROADMAP.map((chapter) => (
          <div
            key={chapter.year}
            className={`rounded-lg border p-4 ${
              chapter.status === "active"
                ? "border-yellow-400/60 bg-zinc-900"
                : "border-zinc-800 bg-zinc-900/40"
            }`}
          >
            <p className="text-xs text-yellow-400">{chapter.year}</p>
            <h3 className="mt-1 text-lg font-semibold text-white">
              {chapter.label}
            </h3>
            <p className="mt-1 text-sm text-zinc-300">{chapter.focus}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
