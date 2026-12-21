"use client";

import React from "react";
import { ArrowDownRight, ArrowUpRight, FileText } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { getCFRankStyle } from "@/lib/codeforces";
import { SITE_CONFIG } from "@/data/portfolio";
import type { CodeforcesData, Profile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: Profile | null;
  codeforces: CodeforcesData;
}

export function HeroSection({ profile, codeforces }: HeroSectionProps) {
  const name = profile?.name || "Dhairya Agrawal";
  const bio =
    profile?.bio ||
    "First-year B.Tech Computer Science student at Newton School of Technology. I build web apps and developer tools, compete regularly on Codeforces, and share what I learn in public.";
  const college = profile?.college || SITE_CONFIG.college;
  const photoUrl = profile?.photo_url;
  const rankStyle = getCFRankStyle(codeforces.rating);

  return (
    <section
      id="about"
      className="mx-auto max-w-5xl scroll-mt-20 px-5 pt-12 pb-20 sm:px-8 sm:pt-20 sm:pb-24"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Core Intro & Single-Primary Action Hierarchy */}
        <div className="space-y-6 lg:col-span-8">
          <div className="inline-flex items-center gap-2 text-xs text-[#9e9a91]">
            <span
              className="h-2 w-2 rounded-full bg-[#ffd900]"
              aria-hidden="true"
            />
            <span>
              {college} · {SITE_CONFIG.graduationWindow}
            </span>
          </div>

          <h1 className="text-[clamp(2.5rem,6.8vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#fffaeb]">
            Building fast web{" "}
            <span className="font-serif italic font-normal tracking-[-0.01em] text-[#ffd900]">
              &amp; solving algorithms.
            </span>
          </h1>

          <p className="max-w-[54ch] text-base leading-[1.65] text-[#c8c4ba] sm:text-[18px]">
            {bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#ffd900] px-5 py-2.5 text-sm font-medium text-[#0a0a09] transition-colors hover:bg-[#ffea5c]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#eae6dc]/[0.18] px-5 py-2.5 text-sm font-medium text-[#f4f1ea] transition-colors hover:border-[#eae6dc]/40 hover:bg-[#161614]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center px-3 py-2.5 text-sm text-[#d8d4ca] underline decoration-[#eae6dc]/25 underline-offset-4 transition-colors hover:text-[#ffd900] hover:decoration-[#ffd900]"
            >
              Get in touch
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-xs text-[#9e9a91]">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#f4f1ea]"
              >
                {soc.name}
              </a>
            ))}
          </div>
        </div>

        {/* Right: Quiet Portrait + Live Codeforces Summary */}
        <div className="flex flex-row items-center gap-5 lg:col-span-4 lg:flex-col lg:items-end lg:text-right">
          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-[#eae6dc]/[0.12] bg-[#121210] sm:h-28 sm:w-28 lg:h-40 lg:w-40">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={name}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-serif italic text-3xl text-[#ffd900]/75 sm:text-4xl">
                  DA
                </span>
              </div>
            )}
          </div>

          <div className="space-y-1">
            <p className="text-xs text-[#9e9a91]">Codeforces</p>
            <a
              href={`https://codeforces.com/profile/${codeforces.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f4f1ea] transition-colors hover:text-[#ffd900]"
            >
              <span className="truncate">{codeforces.handle}</span>
              <span className={`tabular-nums ${rankStyle.textClass}`}>
                {codeforces.rating ?? "—"}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>
            <p className="text-xs text-[#9e9a91]">
              {codeforces.rank}
              {codeforces.solvedCount > 0
                ? ` · ${codeforces.solvedCount}+ solved`
                : ""}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
