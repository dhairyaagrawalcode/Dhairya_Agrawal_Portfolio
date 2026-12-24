"use client";

/**
 * Interactive SVG Rating Graph (`components/RatingGraph.tsx`)
 * Plots Codeforces contest rating history using an animated SVG path (`pathLength`),
 * tier threshold guidelines, interactive hover crosshair, contest delta readout,
 * and pitch-mapped Web Audio feedback as the user sweeps across contests.
 */
import React, { useState } from "react";
import { motion } from "framer-motion";
import { useSound } from "./SoundProvider";
import type { CFRatingPoint } from "@/types/portfolio";

interface RatingGraphProps {
  history: CFRatingPoint[];
  accentHex: string;
}

export function RatingGraph({ history, accentHex }: RatingGraphProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { playHover } = useSound();

  if (!history || history.length === 0) {
    return (
      <div className="flex h-36 items-center justify-center border-y border-dashed border-[#d5d1c7]/[0.1] font-mono text-[10px] uppercase tracking-[0.2em] text-[#7e7a72]">
        No rated contests recorded yet
      </div>
    );
  }

  const width = 420;
  const height = 148;
  const padX = 28;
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
    { val: 1900, label: "1900", color: "rgba(255, 217, 0, 0.22)" },
  ].filter((t) => t.val > minVal && t.val < maxVal);

  const activePoint =
    hoveredIdx !== null ? points[hoveredIdx] : points[points.length - 1];
  const delta = activePoint.item.newRating - activePoint.item.oldRating;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
        <span
          className="truncate text-[#7e7a72]"
          title={activePoint.item.contestName}
        >
          {activePoint.item.contestName}
        </span>
        <span className="flex shrink-0 items-center gap-1.5 tabular-nums">
          <span className="font-semibold text-[#fffaeb]">
            {activePoint.item.newRating}
          </span>
          <span className={delta >= 0 ? "text-emerald-400" : "text-red-400"}>
            ({delta >= 0 ? `+${delta}` : delta})
          </span>
        </span>
      </div>

      <div className="relative overflow-hidden bg-[#0b0b0a] py-2">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-36 w-full overflow-visible"
          role="img"
          aria-label="Codeforces contest rating history graph"
        >
          <defs>
            <linearGradient id="cfAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffd900" stopOpacity="0.22" />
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
                  x={4}
                  y={y + 3}
                  fill="#4c4a44"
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
            stroke="rgba(213,209,199,0.08)"
            strokeWidth="1"
          />

          {/* Vertical tracking crosshair on active contest */}
          <line
            x1={activePoint.x}
            x2={activePoint.x}
            y1={padY}
            y2={height - padY}
            stroke="rgba(255, 217, 0, 0.25)"
            strokeDasharray="2 3"
            strokeWidth="1"
          />

          {areaPath && (
            <motion.path
              d={areaPath}
              fill="url(#cfAreaGrad)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          )}

          {linePath && (
            <motion.path
              d={linePath}
              fill="none"
              stroke="#ffd900"
              strokeWidth="1.9"
              strokeLinejoin="round"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            />
          )}

          {points.map((pt, i) => {
            const isActive =
              hoveredIdx === i ||
              (hoveredIdx === null && i === points.length - 1);
            const normalizedPitch =
              0.85 + ((pt.item.newRating - minVal) / range) * 0.55;
            return (
              <g
                key={pt.item.contestId}
                onMouseEnter={() => {
                  setHoveredIdx(i);
                  playHover(normalizedPitch);
                }}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                <motion.circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 4.5 : 2.75}
                  fill="#070707"
                  stroke={isActive ? "#ffd900" : accentHex}
                  strokeWidth="1.75"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.28,
                    delay:
                      points.length > 1
                        ? (i / (points.length - 1)) * 0.85
                        : 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
