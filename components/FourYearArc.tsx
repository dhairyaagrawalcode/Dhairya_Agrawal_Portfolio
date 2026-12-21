"use client";

import React from "react";
import { FOUR_YEAR_ROADMAP, SITE_CONFIG } from "@/data/portfolio";

export function FourYearArc() {
  const [leadPart = "", italicPart = ""] = SITE_CONFIG.statement.split("—");

  return (
    <section
      id="chronicle"
      className="mx-auto max-w-5xl scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-2 lg:col-span-4">
          <p className="text-xs font-medium text-[#ffd900]">About</p>
          <p className="text-sm text-[#9e9a91]">
            {SITE_CONFIG.college}
            <br />
            {SITE_CONFIG.graduationWindow}
          </p>
        </div>

        <div className="space-y-10 lg:col-span-8">
          <h2 className="max-w-[40ch] text-2xl font-normal leading-[1.35] tracking-[-0.02em] text-[#f4f1ea] sm:text-3xl">
            {leadPart.trim()}
            {italicPart ? (
              <>
                {" — "}
                <span className="font-serif italic text-[#ffd900]">
                  {italicPart.trim()}
                </span>
              </>
            ) : null}
          </h2>

          <div className="divide-y divide-[#eae6dc]/[0.1] border-y border-[#eae6dc]/[0.1]">
            {FOUR_YEAR_ROADMAP.map((chapter) => (
              <div
                key={chapter.year}
                className={`grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4 ${
                  chapter.status === "active"
                    ? "border-l-2 border-l-[#ffd900] pl-4"
                    : ""
                }`}
              >
                <div className="flex items-center gap-2 text-xs sm:col-span-3">
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      chapter.status === "active"
                        ? "bg-[#ffd900]"
                        : "bg-[#6e6b63]"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-mono tabular-nums ${
                      chapter.status === "active"
                        ? "text-[#fffaeb]"
                        : "text-[#9e9a91]"
                    }`}
                  >
                    {chapter.year}
                  </span>
                </div>

                <h3
                  className={`text-sm font-medium sm:col-span-4 ${
                    chapter.status === "active"
                      ? "text-[#fffaeb]"
                      : "text-[#d8d4ca]"
                  }`}
                >
                  {chapter.label}
                </h3>

                <p className="text-sm leading-relaxed text-[#b8b4aa] sm:col-span-5">
                  {chapter.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
