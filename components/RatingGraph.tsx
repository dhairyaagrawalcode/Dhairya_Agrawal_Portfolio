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
      <div className="flex h-36 items-center justify-center rounded-lg border border-white/[0.06] bg-[#0b0c10] text-xs font-mono text-zinc-500">
        No rated contests recorded yet
      </div>
    );
  }

  const width = 420;
  const height = 152;
  const padX = 28;
  const padY = 18;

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

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath =
    points.length > 1
      ? `M ${points[0].x} ${height - padY} ` +
        points.map((p) => `L ${p.x} ${p.y}`).join(" ") +
        ` L ${points[points.length - 1].x} ${height - padY} Z`
      : "";

  // Subtle CF tier threshold lines
  const tiers = [
    { val: 1200, label: "1200", color: "rgba(52, 211, 153, 0.25)" },
    { val: 1400, label: "1400", color: "rgba(34, 211, 238, 0.25)" },
    { val: 1600, label: "1600", color: "rgba(96, 165, 250, 0.25)" },
    { val: 1900, label: "1900", color: "rgba(192, 132, 252, 0.25)" },
  ].filter((t) => t.val > minVal && t.val < maxVal);

  const activePoint =
    hoveredIdx !== null ? points[hoveredIdx] : points[points.length - 1];
  const delta = activePoint.item.newRating - activePoint.item.oldRating;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
        <span className="truncate text-zinc-400" title={activePoint.item.contestName}>
          {activePoint.item.contestName}
        </span>
        <span className="shrink-0 flex items-center gap-1.5 tabular-nums">
          <span className="font-semibold text-zinc-100">
            {activePoint.item.newRating}
          </span>
          <span
            className={
              delta >= 0 ? "text-emerald-400" : "text-red-400"
            }
          >
            ({delta >= 0 ? `+${delta}` : delta})
          </span>
        </span>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-white/[0.06] bg-[#0b0c10] p-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-36 w-full overflow-visible"
          role="img"
          aria-label="Codeforces contest rating history graph"
        >
          <defs>
            <linearGradient id="cfAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accentHex} stopOpacity="0.22" />
              <stop offset="100%" stopColor={accentHex} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Horizontal tier reference lines */}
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
                  x={4}
                  y={y + 3}
                  fill="#71717a"
                  fontSize="9"
                  fontFamily="var(--font-mono)"
                >
                  {tier.label}
                </text>
              </g>
            );
          })}

          {/* Baseline */}
          <line
            x1={padX}
            x2={width - padX}
            y1={height - padY}
            y2={height - padY}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />

          {/* Area fill */}
          {areaPath && <path d={areaPath} fill="url(#cfAreaGrad)" />}

          {/* Rating line */}
          {points.length > 1 && (
            <polyline
              fill="none"
              stroke={accentHex}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={polylinePoints}
            />
          )}

          {/* Contest nodes */}
          {points.map((pt, i) => {
            const isActive =
              hoveredIdx === i || (hoveredIdx === null && i === points.length - 1);
            return (
              <g
                key={pt.item.contestId}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <circle cx={pt.x} cy={pt.y} r="10" fill="transparent" />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 4.5 : 3}
                  fill="#0b0c10"
                  stroke={isActive ? "#fafafa" : accentHex}
                  strokeWidth="2"
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
