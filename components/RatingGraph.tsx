"use client";

import React from "react";
import type { CFRatingPoint } from "@/types/portfolio";

interface RatingGraphProps {
  history: CFRatingPoint[];
  accentHex?: string;
}

export function RatingGraph({ history }: RatingGraphProps) {
  if (!history || history.length === 0) {
    return <p className="text-sm text-zinc-400">No rated contests yet.</p>;
  }

  const recent = history.slice(-6).reverse();

  return (
    <div className="overflow-x-auto rounded-lg border border-zinc-800">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-zinc-800 bg-zinc-900 text-xs text-zinc-400">
          <tr>
            <th className="px-3 py-2">Contest</th>
            <th className="px-3 py-2">Rating</th>
            <th className="px-3 py-2">Change</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800">
          {recent.map((item) => {
            const delta = item.newRating - item.oldRating;
            return (
              <tr key={item.contestId}>
                <td className="max-w-[200px] truncate px-3 py-2 text-zinc-300">
                  {item.contestName}
                </td>
                <td className="px-3 py-2 text-white">{item.newRating}</td>
                <td
                  className={`px-3 py-2 ${
                    delta >= 0 ? "text-emerald-400" : "text-red-400"
                  }`}
                >
                  {delta >= 0 ? `+${delta}` : delta}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
