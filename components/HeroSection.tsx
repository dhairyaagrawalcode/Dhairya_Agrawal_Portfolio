"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { getCFRankStyle } from "@/lib/codeforces";
import { SITE_CONFIG } from "@/data/portfolio";
import { ActionBar } from "./ActionBar";
import { ScrambleText } from "./ScrambleText";
import { useSound } from "./SoundProvider";
import { useHorizontalNav } from "./HorizontalStage";
import type { CodeforcesData, Profile } from "@/types/portfolio";

interface HeroSectionProps {
  profile: Profile | null;
  codeforces: CodeforcesData;
}

export function HeroSection({ profile, codeforces }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [istTime, setIstTime] = useState<string>("");
  const [holdingField, setHoldingField] = useState(false);
  const [calloutIdx, setCalloutIdx] = useState(0);
  const { playHover, playClick, startBreathe, stopBreathe } = useSound();
  const { isHorizontal } = useHorizontalNav();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const lineOneX = useTransform(scrollYProgress, [0, 1], [0, -44]);
  const lineTwoX = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.14]);

  // Subtle 3D mouse-driven parallax depth on the hero stage
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const headlineShiftX = useSpring(mouseX, { stiffness: 110, damping: 24 });
  const headlineShiftY = useSpring(mouseY, { stiffness: 110, damping: 24 });
  const portraitShiftX = useTransform(headlineShiftX, (v) => -v * 0.7);
  const portraitShiftY = useTransform(headlineShiftY, (v) => -v * 0.7);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 14);
    mouseY.set(ny * 10);
  };

  const handleHeroPointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const callouts = useMemo(
    () => [
      `// LIVE TELEMETRY · CF ${codeforces.rating ?? "ACTIVE"}`,
      "// NEXT.JS · TYPESCRIPT · SYSTEMS",
      `// ${SITE_CONFIG.college.toUpperCase()}`,
      "// ALGORITHMS · DATA STRUCTURES · WEB",
    ],
    [codeforces.rating],
  );

  useEffect(() => {
    const id = setInterval(() => {
      setCalloutIdx((prev) => (prev + 1) % callouts.length);
    }, 3400);
    return () => clearInterval(id);
  }, [callouts.length]);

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

  useEffect(() => {
    const handlePointerUp = () => {
      if (holdingField) {
        setHoldingField(false);
        stopBreathe();
        playClick(1.25);
      }
    };
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    return () => {
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [holdingField, stopBreathe, playClick]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("a, button, input, textarea")) return;
    setHoldingField(true);
    startBreathe();
  };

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
      onPointerDown={handleStagePointerDown}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      className={`relative mx-auto flex max-w-6xl scroll-mt-20 flex-col justify-between overflow-x-clip px-5 pt-10 pb-16 select-none sm:select-auto sm:px-8 sm:pt-14 sm:pb-24 ${
        isHorizontal ? "min-h-[76dvh]" : "min-h-[calc(100dvh-4rem)]"
      }`}
    >
      {/* Whisper-quiet top metadata row */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7e7a72]"
      >
        <div className="inline-flex items-center gap-2.5">
          <span
            className="h-1.5 w-1.5 bg-[#ffd900] transition-transform duration-300"
            style={{ transform: holdingField ? "scale(1.8)" : "scale(1)" }}
            aria-hidden="true"
          />
          <ScrambleText
            text={SITE_CONFIG.availability}
            duration={620}
            className="text-[#d5d1c7]"
          />
        </div>

        <div className="flex items-center gap-3 tabular-nums">
          <span className="hidden sm:inline">{college}</span>
          <span className="hidden sm:inline text-[#4c4a44]">/</span>
          <span>{istTime || SITE_CONFIG.location}</span>
        </div>
      </motion.div>

      {/* Monumental Asymmetric Staggered Display Statement */}
      <motion.div
        style={{ opacity: heroOpacity, x: headlineShiftX, y: headlineShiftY }}
        animate={{ scale: holdingField ? 0.98 : 1 }}
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        className="relative my-auto py-14 sm:py-20 will-change-transform"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.28em]">
          <p className="text-[#ffd900]/90">
            <ScrambleText
              text={`${name} — B.Tech ${SITE_CONFIG.graduationWindow}`}
              duration={540}
              triggerOnHover
            />
          </p>

          <span
            className={`hidden transition-colors duration-300 sm:inline ${
              holdingField ? "text-[#ffd900]" : "text-[#7e7a72]"
            }`}
          >
            {holdingField
              ? "PULLING FIELD — RELEASE TO BURST"
              : "HOLD VOID TO PULL FIELD"}
          </span>
        </div>

        <h1
          className={`text-[clamp(2.3rem,8.8vw,6.6rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#fffaeb] transition-[text-shadow] duration-200 ${
            holdingField ? "chromatic-active" : ""
          }`}
        >
          <span className="block overflow-hidden pb-1">
            <motion.span
              style={{ x: lineOneX }}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.82,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block"
            >
              Building fast web
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              style={{ x: lineTwoX }}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                duration: 0.88,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block pl-[3vw] font-serif italic font-normal tracking-[-0.015em] text-[#ffd900] sm:pl-[8vw]"
            >
              &amp; solving algorithms.
            </motion.span>
          </span>
        </h1>

        {/* Live Cycling Floating Telemetry Callout */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="h-5 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={calloutIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7e7a72]"
              >
                <ScrambleText text={callouts[calloutIdx]} duration={420} />
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.a
            href="#chronicle"
            onMouseEnter={() => playHover(1.04)}
            onClick={() => playClick(1)}
            aria-label="Scroll to 4-Year Arc"
            className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7e7a72] transition-colors hover:text-[#ffd900] sm:inline-flex"
          >
            <span>{isHorizontal ? "Scroll Sideways" : "Scroll"}</span>
            {isHorizontal ? (
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-[#ffd900]"
              >
                →
              </motion.span>
            ) : (
              <motion.span
                animate={{ y: [0, 4, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-[#ffd900]"
              >
                ↓
              </motion.span>
            )}
          </motion.a>
        </div>
      </motion.div>

      {/* Lower Asymmetric Editorial Split — frameless portrait + right-offset reading column */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-1 items-end gap-10 border-t border-dashed border-[#d5d1c7]/[0.14] pt-8 lg:grid-cols-12 lg:gap-12"
      >
        {/* Left: Interactive Portrait + Live CF Line */}
        <div className="flex items-center gap-5 lg:col-span-5">
          <motion.div
            style={{ x: portraitShiftX, y: portraitShiftY }}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="group/pic relative h-20 w-20 shrink-0 overflow-hidden border border-[#ffd900]/25 bg-[#0d0d0c] will-change-transform sm:h-24 sm:w-24"
          >
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={name}
                className="h-full w-full object-cover object-center grayscale-[18%] contrast-[1.05] transition-all duration-500 group-hover/pic:scale-105 group-hover/pic:grayscale-0"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-serif italic text-3xl text-[#ffd900]/60">
                  DA
                </span>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#ffd900]/15 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/pic:opacity-100"
            />
          </motion.div>

          <div className="min-w-0 space-y-1.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7e7a72]">
              Codeforces Telemetry
            </p>
            <a
              href={`https://codeforces.com/profile/${codeforces.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => playHover(1.1)}
              onClick={() => playClick(1.1)}
              data-cursor-label="PROFILE"
              className="group inline-flex items-center gap-2 font-mono text-xs text-[#eae6dc] transition-colors hover:text-[#fffaeb]"
            >
              <span className="truncate">{codeforces.handle}</span>
              <span className="text-[#4c4a44]">/</span>
              <span className={`font-semibold tabular-nums ${rankStyle.textClass}`}>
                {codeforces.rating ?? "—"}
              </span>
              <ArrowUpRight
                className="h-3 w-3 text-[#7e7a72] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ffd900]"
                aria-hidden="true"
              />
            </a>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#4c4a44]">
              {codeforces.rank} ·{" "}
              {codeforces.solvedCount > 0
                ? `${codeforces.solvedCount}+ solved`
                : "Active"}
            </p>
          </div>
        </div>

        {/* Right: Narrow Editorial Bio + Magnetic Action Bars */}
        <div className="space-y-6 lg:col-span-7">
          <p className="max-w-[52ch] text-[15px] leading-[1.72] text-[#9b978e] sm:text-base">
            {bio}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <ActionBar
              href="#projects"
              variant="primary"
              arrow="down-right"
              meta="INDEX"
              className="w-full sm:w-auto sm:min-w-[210px]"
            >
              Explore Work
            </ActionBar>

            <ActionBar
              href="#contact"
              arrow="right"
              className="w-full sm:w-auto sm:min-w-[195px]"
            >
              Get in Touch
            </ActionBar>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-mono text-[10px] uppercase tracking-[0.2em]">
            {SOCIAL_LINKS.map((soc) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => playHover(1.05)}
                onClick={() => playClick(1)}
                className="text-[#7e7a72] transition-colors hover:text-[#ffd900]"
              >
                {soc.name}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
