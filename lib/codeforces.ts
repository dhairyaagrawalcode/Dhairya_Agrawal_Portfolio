/**
 * Codeforces API Integration (`lib/codeforces.ts`)
 * Fetches live user rating, contest history, and recent accepted submissions
 * from the public Codeforces REST API with a 5-second timeout, 1-hour ISR
 * revalidation, and safe offline fallbacks.
 */
import type {
  CodeforcesData,
  CFRatingPoint,
  CFSubmissionItem,
} from "@/types/portfolio";

export const CF_HANDLE = "dhairyaagrawalcode";

export interface CFRankStyle {
  label: string;
  textClass: string;
  badgeClass: string;
  hex: string;
}

// Maps a numeric Codeforces rating to its official rank title and UI color tokens
export function getCFRankStyle(rating: number | null | undefined): CFRankStyle {
  if (rating == null || rating < 1200) {
    return {
      label: "Newbie",
      textClass: "text-zinc-300",
      badgeClass: "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
      hex: "#a1a1aa",
    };
  }
  if (rating < 1400) {
    return {
      label: "Pupil",
      textClass: "text-emerald-400",
      badgeClass: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
      hex: "#34d399",
    };
  }
  if (rating < 1600) {
    return {
      label: "Specialist",
      textClass: "text-cyan-400",
      badgeClass: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
      hex: "#22d3ee",
    };
  }
  if (rating < 1900) {
    return {
      label: "Expert",
      textClass: "text-blue-400",
      badgeClass: "border-blue-500/30 bg-blue-500/10 text-blue-300",
      hex: "#60a5fa",
    };
  }
  if (rating < 2100) {
    return {
      label: "Candidate Master",
      textClass: "text-purple-400",
      badgeClass: "border-purple-500/30 bg-purple-500/10 text-purple-300",
      hex: "#c084fc",
    };
  }
  if (rating < 2400) {
    return {
      label: "Master",
      textClass: "text-amber-400",
      badgeClass: "border-amber-500/30 bg-amber-500/10 text-amber-300",
      hex: "#fbbf24",
    };
  }
  return {
    label: "Grandmaster",
    textClass: "text-red-400",
    badgeClass: "border-red-500/30 bg-red-500/10 text-red-300",
    hex: "#f87171",
  };
}

export function formatRankTitle(rank?: string | null): string {
  if (!rank) return "Unrated";
  return rank
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

const FALLBACK_CF: CodeforcesData = {
  handle: CF_HANDLE,
  rating: null,
  maxRating: null,
  rank: "Unrated",
  maxRank: "Unrated",
  friendOfCount: 0,
  contestsCount: 0,
  solvedCount: 0,
  ratingHistory: [],
  recentAccepted: [],
  topTags: [],
  isLive: false,
};

// Fetches user profile, contest rating history, and last 200 submissions in parallel
export async function fetchCodeforcesData(
  handle: string = CF_HANDLE,
): Promise<CodeforcesData> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const fetchOpts: RequestInit & { next?: { revalidate: number } } = {
      signal: controller.signal,
      next: { revalidate: 3600 },
    };

    const [infoRes, ratingRes, statusRes] = await Promise.all([
      fetch(
        `https://codeforces.com/api/user.info?handles=${encodeURIComponent(handle)}`,
        fetchOpts,
      ),
      fetch(
        `https://codeforces.com/api/user.rating?handle=${encodeURIComponent(handle)}`,
        fetchOpts,
      ),
      fetch(
        `https://codeforces.com/api/user.status?handle=${encodeURIComponent(handle)}&from=1&count=200`,
        fetchOpts,
      ),
    ]);

    clearTimeout(timeout);

    const [infoJson, ratingJson, statusJson] = await Promise.all([
      infoRes.ok ? infoRes.json() : null,
      ratingRes.ok ? ratingRes.json() : null,
      statusRes.ok ? statusRes.json() : null,
    ]);

    if (infoJson?.status !== "OK" || !Array.isArray(infoJson.result)) {
      return FALLBACK_CF;
    }

    const user = infoJson.result[0];
    const ratingHistory: CFRatingPoint[] =
      ratingJson?.status === "OK" && Array.isArray(ratingJson.result)
        ? ratingJson.result.map((r: CFRatingPoint) => ({
            contestId: r.contestId,
            contestName: r.contestName,
            rank: r.rank,
            ratingUpdateTimeSeconds: r.ratingUpdateTimeSeconds,
            oldRating: r.oldRating,
            newRating: r.newRating,
          }))
        : [];

    // Deduplicate accepted problems, count frequent algorithm tags, and extract latest 6 ACs
    const solvedSet = new Set<string>();
    const tagCounts = new Map<string, number>();
    const recentAccepted: CFSubmissionItem[] = [];

    if (statusJson?.status === "OK" && Array.isArray(statusJson.result)) {
      for (const sub of statusJson.result) {
        if (sub.verdict !== "OK" || !sub.problem) continue;
        const key = `${sub.problem.contestId ?? ""}-${sub.problem.index ?? ""}-${sub.problem.name}`;
        if (solvedSet.has(key)) continue;
        solvedSet.add(key);

        if (Array.isArray(sub.problem.tags)) {
          for (const tag of sub.problem.tags) {
            if (tag === "*special") continue;
            tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
          }
        }

        if (recentAccepted.length < 6 && sub.problem.contestId) {
          recentAccepted.push({
            id: sub.id,
            contestId: sub.problem.contestId,
            index: sub.problem.index,
            name: sub.problem.name,
            rating: sub.problem.rating,
            tags: Array.isArray(sub.problem.tags) ? sub.problem.tags : [],
            language: sub.programmingLanguage || "C++",
            verdict: "Accepted",
            creationTimeSeconds: sub.creationTimeSeconds,
            url: `https://codeforces.com/problemset/problem/${sub.problem.contestId}/${sub.problem.index}`,
          });
        }
      }
    }

    const topTags = Array.from(tagCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([tag, count]) => ({ tag, count }));

    return {
      handle: user.handle || handle,
      rating: typeof user.rating === "number" ? user.rating : null,
      maxRating: typeof user.maxRating === "number" ? user.maxRating : null,
      rank: formatRankTitle(user.rank),
      maxRank: formatRankTitle(user.maxRank),
      friendOfCount: user.friendOfCount ?? 0,
      contestsCount: ratingHistory.length,
      solvedCount: solvedSet.size,
      ratingHistory,
      recentAccepted,
      topTags,
      isLive: true,
    };
  } catch (err) {
    console.error("Codeforces API fetch failed:", err);
    return FALLBACK_CF;
  }
}
