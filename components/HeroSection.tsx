"use client";

import React from "react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { SITE_CONFIG } from "@/data/portfolio";
import type { CodeforcesData, Profile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: Profile | null;
  codeforces: CodeforcesData;
  resumeUrl?: string;
}

export function HeroSection({
  profile,
  codeforces,
  resumeUrl = SITE_CONFIG.resumeUrl,
}: HeroSectionProps) {
  const name = profile?.name || "Dhairya Agrawal";
  const bio =
    profile?.bio ||
    "First-year B.Tech Computer Science student building web apps and practicing competitive programming on Codeforces.";
  const college = profile?.college || SITE_CONFIG.college;
  const photoUrl = profile?.photo_url;

  return (
    <section
      id="about"
      className="flex flex-col gap-8 border-b border-zinc-800 py-16 md:flex-row md:items-center md:justify-between md:py-24"
    >
      <div className="max-w-2xl space-y-5">
        <p className="text-xs uppercase tracking-wider text-yellow-400">
          {college} · {SITE_CONFIG.graduationWindow}
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Hi, I&apos;m {name}
        </h1>

        <p className="text-base leading-relaxed text-zinc-300">{bio}</p>

        <p className="text-sm text-zinc-400">
          Codeforces:{" "}
          <a
            href={`https://codeforces.com/profile/${codeforces.handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow-400 underline"
          >
            {codeforces.handle}
          </a>{" "}
          (Rating: {codeforces.rating ?? "—"}, {codeforces.rank})
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="#projects"
            className="rounded bg-yellow-400 px-4 py-2 text-sm font-medium text-black hover:bg-yellow-300"
          >
            View Projects
          </a>
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-500"
          >
            Resume PDF
          </a>
          <a
            href="#contact"
            className="rounded border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-500"
          >
            Contact
          </a>
        </div>

        <div className="flex flex-wrap gap-4 pt-2 text-sm text-zinc-400">
          {SOCIAL_LINKS.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              {soc.name}
            </a>
          ))}
        </div>
      </div>

      {/* Profile Image */}
      <div className="shrink-0">
        {photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photoUrl}
            alt={name}
            className="h-36 w-36 rounded-full border border-zinc-700 object-cover sm:h-44 sm:w-44"
          />
        ) : (
          <div className="flex h-36 w-36 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 text-3xl font-semibold text-yellow-400 sm:h-44 sm:w-44">
            DA
          </div>
        )}
      </div>
    </section>
  );
}
