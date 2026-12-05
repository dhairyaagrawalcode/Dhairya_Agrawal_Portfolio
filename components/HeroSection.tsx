"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { getCFRankStyle } from "@/lib/codeforces";
import { SITE_CONFIG } from "@/data/portfolio";
import { SocialIcon } from "./SocialIcon";
import type { CodeforcesData, Profile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: Profile | null;
  codeforces: CodeforcesData;
}

export function HeroSection({ profile, codeforces }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [istTime, setIstTime] = useState<string>("");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Kinetic split-scroll motion on the display headline + subtle portrait lift
  const lineOneX = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const lineTwoX = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.18]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30_000);
    return () => clearInterval(id);
  }, []);

  const name = profile?.name || "Dhairya Agrawal";
  const bio =
    profile?.bio ||
    "Computer Science undergraduate at Newton School of Technology. I design and build modern web software, compete on Codeforces, and share what I learn along the way.";
  const college = profile?.college || SITE_CONFIG.college;
  const photoUrl = profile?.photo_url;
  const rankStyle = getCFRankStyle(codeforces.rating);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative mx-auto flex min-h-[calc(100dvh-4rem)] max-w-6xl scroll-mt-20 flex-col justify-center overflow-x-clip px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      {/* Top Status Strip */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-4 font-mono text-[11px] text-zinc-500 sm:mb-14"
      >
        <div className="inline-flex items-center gap-2 text-zinc-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>{SITE_CONFIG.availability}</span>
        </div>

        <div className="flex items-center gap-3 tabular-nums">
          <span className="hidden sm:inline text-zinc-400">{college}</span>
          <span className="hidden sm:inline text-zinc-700">·</span>
          <span>{istTime || SITE_CONFIG.location}</span>
        </div>
      </motion.div>

      {/* Main Two-Column Balanced Editorial Grid */}
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Typography, Copy, Actions, Socials */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="lg:col-span-7 space-y-7"
        >
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-zinc-400">
              {name} · B.Tech {SITE_CONFIG.graduationWindow}
            </p>

            <h1 className="overflow-hidden text-[clamp(2.4rem,7.8vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[#f4f4f0]">
              <motion.span style={{ x: lineOneX }} className="block">
                Building fast web
              </motion.span>
              <motion.span
                style={{ x: lineTwoX }}
                className="block font-serif italic font-normal text-zinc-300"
              >
                &amp; solving algorithms.
              </motion.span>
            </h1>
          </div>

          <p className="max-w-lg text-[15px] leading-[1.7] text-zinc-400 sm:text-base">
            {bio}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#f4f4f0] px-7 text-sm font-medium text-[#07080a] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>View Projects</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-7 text-sm font-medium text-zinc-200 transition-colors hover:border-white/[0.3] hover:bg-white/[0.08] hover:text-white"
            >
              <Mail className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Clean Compact Social Links */}
          <div className="flex flex-wrap items-center gap-2 pt-3">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.name}
                title={`${soc.name} (${soc.handle})`}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] px-3 font-mono text-[11px] text-zinc-400 transition-colors hover:border-white/[0.22] hover:bg-white/[0.06] hover:text-zinc-100"
              >
                <SocialIcon id={soc.id} size={13} />
                <span className="hidden sm:inline">{soc.name}</span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Editorial Portrait + Live CF Card */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-[380px] lg:justify-self-end"
        >
          <div className="group overflow-hidden rounded-2xl border border-white/[0.1] bg-[#101216]/90 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md">
            <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-[#14171f]">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={name}
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.16),transparent_60%)]">
                  <span className="font-serif italic text-6xl text-zinc-600">
                    DA
                  </span>
                  <span className="mt-2 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                    {codeforces.handle}
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0f14] via-transparent to-transparent opacity-80" />

              {/* Floating Live CF Pill inside portrait */}
              <a
                href={`https://codeforces.com/profile/${codeforces.handle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-3 rounded-xl border border-white/[0.12] bg-[#07080a]/80 px-4 py-2.5 backdrop-blur-md transition-colors hover:border-white/25"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Codeforces · {codeforces.rank}
                  </p>
                  <p className="truncate font-mono text-xs font-semibold text-zinc-100">
                    {codeforces.handle}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span
                    className={`rounded-md border px-2 py-0.5 font-mono text-xs font-semibold tabular-nums ${rankStyle.badgeClass}`}
                  >
                    {codeforces.rating ?? "—"}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-zinc-400"
                    aria-hidden="true"
                  />
                </div>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
