"use client";

import React, { useState } from "react";
import type { CFRatingPoint } from "@/types/portfolio";

interface RatingGraphProps {
  history: CFRatingPoint[];
  accentHex: string;
}

export function RatingGraph({ history, accentHex }: RatingGraphProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (!history || history.length === 0) {
    return (
      <div className="flex h-36 items-center justify-center border-y border-[#eae6dc]/[0.1] text-xs text-[#9e9a91]">
        No rated contests recorded yet
      </div>
    );
  }

  const width = 420;
  const height = 148;
  const padX = 32;
  const padY = 16;

  const ratings = history.map((h) => h.newRating);
  const rawMin = Math.min(...ratings);
  const rawMax = Math.max(...ratings);
  const minVal = Math.max(0, Math.floor((rawMin - 150) / 100) * 100);
  const maxVal = Math.max(1300, Math.ceil((rawMax + 180) / 100) * 100);
  const range = Math.max(maxVal - minVal, 200);

  const getX = (i: number) => {
    if (history.length === 1) return width / 2;
    return padX + (i / (history.length - 1)) * (width - padX * 2);
  };

  const getY = (val: number) => {
    return height - padY - ((val - minVal) / range) * (height - padY * 2);
  };

  const points = history.map((item, i) => ({
    x: getX(i),
    y: getY(item.newRating),
    item,
  }));

  const linePath =
    points.length > 1
      ? `M ${points[0].x} ${points[0].y} ` +
        points
          .slice(1)
          .map((p) => `L ${p.x} ${p.y}`)
          .join(" ")
      : "";

  const areaPath =
    points.length > 1
      ? `M ${points[0].x} ${height - padY} ` +
        points.map((p) => `L ${p.x} ${p.y}`).join(" ") +
        ` L ${points[points.length - 1].x} ${height - padY} Z`
      : "";

  const tiers = [
    { val: 1200, label: "1200", color: "rgba(213, 209, 199, 0.14)" },
    { val: 1400, label: "1400", color: "rgba(213, 209, 199, 0.14)" },
    { val: 1600, label: "1600", color: "rgba(213, 209, 199, 0.14)" },
    { val: 1900, label: "1900", color: "rgba(255, 217, 0, 0.25)" },
  ].filter((t) => t.val > minVal && t.val < maxVal);

  const activePoint =
    hoveredIdx !== null ? points[hoveredIdx] : points[points.length - 1];
  const delta = activePoint.item.newRating - activePoint.item.oldRating;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span
          className="truncate text-[#9e9a91]"
          title={activePoint.item.contestName}
        >
          {activePoint.item.contestName}
        </span>
        <span className="flex shrink-0 items-center gap-1.5 font-mono tabular-nums">
          <span className="font-semibold text-[#fffaeb]">
            {activePoint.item.newRating}
          </span>
          <span className={delta >= 0 ? "text-emerald-400" : "text-red-400"}>
            ({delta >= 0 ? `+${delta}` : delta})
          </span>
        </span>
      </div>

      <div className="relative overflow-hidden rounded-lg bg-[#111110] py-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-36 w-full overflow-visible"
          role="img"
          aria-label="Codeforces contest rating history graph"
        >
          <defs>
            <linearGradient id="cfAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffd900" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#ffd900" stopOpacity="0" />
            </linearGradient>
          </defs>

          {tiers.map((tier) => {
            const y = getY(tier.val);
            return (
              <g key={tier.val}>
                <line
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke={tier.color}
                  strokeDasharray="3 4"
                  strokeWidth="1"
                />
                <text
                  x={2}
                  y={y + 3}
                  fill="#9e9a91"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                >
                  {tier.label}
                </text>
              </g>
            );
          })}

          <line
            x1={padX}
            x2={width - padX}
            y1={height - padY}
            y2={height - padY}
            stroke="rgba(213,209,199,0.1)"
            strokeWidth="1"
          />

          <line
            x1={activePoint.x}
            x2={activePoint.x}
            y1={padY}
            y2={height - padY}
            stroke="rgba(255, 217, 0, 0.25)"
            strokeDasharray="2 3"
            strokeWidth="1"
          />

          {areaPath && <path d={areaPath} fill="url(#cfAreaGrad)" />}

          {linePath && (
            <path
              d={linePath}
              fill="none"
              stroke="#ffd900"
              strokeWidth="1.9"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}

          {points.map((pt, i) => {
            const isActive =
              hoveredIdx === i ||
              (hoveredIdx === null && i === points.length - 1);
            return (
              <g
                key={pt.item.contestId}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 4.5 : 2.75}
                  fill="#0a0a09"
                  stroke={isActive ? "#ffd900" : accentHex}
                  strokeWidth="1.75"
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
