import React from "react";
import type { CodeforcesData } from "@/types/portfolio";

interface MarqueeBandProps {
  codeforces: CodeforcesData;
}

export function MarqueeBand({ codeforces }: MarqueeBandProps) {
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
        className="inline-flex items-center gap-6 px-3 font-mono text-xs uppercase tracking-[0.22em] text-zinc-400"
      >
        <span>{text}</span>
        <span className="h-1 w-1 rounded-full bg-zinc-600" aria-hidden="true" />
      </span>
    ));

  return (
    <div
      aria-label="Core areas of focus"
      className="marquee-container relative overflow-hidden border-y border-white/[0.07] bg-[#0b0d11]/80 py-4 backdrop-blur-sm"
    >
      <div className="marquee-track">
        <div className="flex shrink-0 items-center">{renderSequence("a")}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {renderSequence("b")}
        </div>
      </div>
    </div>
  );
}
