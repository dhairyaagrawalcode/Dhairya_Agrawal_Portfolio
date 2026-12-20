"use client";

import React, { useEffect, useState } from "react";
import {
  MotionConfig,
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { SoundProvider } from "./SoundProvider";
import { SoundToggle } from "./SoundToggle";
import { AmbientCanvas } from "./AmbientCanvas";
import { CustomCursor } from "./CustomCursor";
import { IntroOverlay } from "./IntroOverlay";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { MarqueeBand } from "./MarqueeBand";
import { FourYearArc } from "./FourYearArc";
import { ProjectsSection } from "./ProjectsSection";
import { CodeforcesStudio } from "./CodeforcesStudio";
import { BackgroundSection } from "./BackgroundSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import type { PortfolioData } from "@/types/portfolio";

interface PortfolioClientProps {
  data: PortfolioData;
}

const SECTION_LABELS: { id: string; label: string }[] = [
  { id: "about", label: "00 HERO" },
  { id: "chronicle", label: "01 ARC" },
  { id: "projects", label: "02 WORK" },
  { id: "submissions", label: "03 CF" },
  { id: "background", label: "04 LOG" },
  { id: "contact", label: "05 TALK" },
];

export function PortfolioClient({ data }: PortfolioClientProps) {
  const displayName = data.profile?.name || "Dhairya Agrawal";
  const [activeSection, setActiveSection] = useState("00 HERO");

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  // Smooth warm amber cursor spotlight following pointer
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const spotX = useSpring(rawX, { stiffness: 120, damping: 24 });
  const spotY = useSpring(rawY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX - 280);
      rawY.set(e.clientY - 280);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawX, rawY]);

  // Always start from top on page load/refresh and clear hash jump
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search,
      );
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  // Track active section for the left perimeter rail
  useEffect(() => {
    const elements = SECTION_LABELS.map((s) => ({
      ...s,
      el: document.getElementById(s.id),
    })).filter((s): s is { id: string; label: string; el: HTMLElement } =>
      Boolean(s.el),
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const match = elements.find((item) => item.el === visible[0].target);
          if (match) setActiveSection(match.label);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <div className="relative min-h-screen overflow-x-clip bg-[#070707] text-[#d5d1c7]">
          {/* Layered analog film grain + subtle architectural grid + warm amber studio wash */}
          <div
            aria-hidden="true"
            className="editorial-grid-lines pointer-events-none fixed inset-0 z-0 opacity-65"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_65%_48%_at_50%_-8%,rgba(255,217,0,0.12),transparent_62%),radial-gradient(ellipse_45%_40%_at_88%_68%,rgba(255,190,0,0.065),transparent_65%),radial-gradient(ellipse_45%_38%_at_12%_88%,rgba(255,217,0,0.055),transparent_62%)]"
          />

          {/* Interactive warm amber spotlight following cursor */}
          <motion.div
            aria-hidden="true"
            style={{ x: spotX, y: spotY }}
            className="pointer-events-none fixed top-0 left-0 z-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,217,0,0.085)_0%,rgba(255,217,0,0.02)_42%,transparent_70%)] will-change-transform"
          />

          <div
            aria-hidden="true"
            className="editorial-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.065] mix-blend-overlay"
          />
          <AmbientCanvas />

          {/* Ring-and-dot cursor with interactive labels on pointer-fine devices */}
          <CustomCursor />

          {/* Left perimeter 1px vertical scroll rail + live section indicator (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
          >
            <div className="flex h-16 items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeSection}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="font-mono text-[9px] uppercase tracking-[0.24em] text-[#ffd900] [writing-mode:vertical-rl] rotate-180 tabular-nums"
                >
                  {activeSection}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="relative h-28 w-px bg-[#d5d1c7]/[0.12]">
              <motion.div
                style={{ scaleY: smoothProgress, transformOrigin: "top" }}
                className="h-full w-full bg-gradient-to-b from-[#ffd900] to-[#fffaeb]"
              />
            </div>
          </div>

          {/* Right perimeter rotated colophon (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 xl:flex"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#4c4a44] [writing-mode:vertical-rl] rotate-180">
              &copy; {new Date().getFullYear()} {displayName} — INDIA · IST
            </span>
          </div>

          {/* Persistent Bottom-Right Perimeter Sound Toggle */}
          <div className="fixed right-3 bottom-3 z-40 sm:right-8 sm:bottom-6">
            <SoundToggle className="border border-[#ffd900]/[0.16] bg-[#070707]/90 px-2.5 py-1.5 backdrop-blur-md sm:px-3" />
          </div>

          {/* Cinematic once-per-session starting curtain */}
          <IntroOverlay name={displayName} handle={data.codeforces.handle} />

          <Navbar name={displayName} codeforces={data.codeforces} />

          <div className="relative z-10 flex min-h-screen flex-col">
            <main className="flex-1 pt-16">
              <HeroSection profile={data.profile} codeforces={data.codeforces} />
              <MarqueeBand codeforces={data.codeforces} />
              <FourYearArc />
              <ProjectsSection projects={data.projects} />
              <CodeforcesStudio codeforces={data.codeforces} />
              <BackgroundSection
                journey={data.journey}
                milestones={data.milestones}
                techInventory={data.techInventory}
              />
              <ContactSection />
            </main>

            <Footer name={displayName} />
          </div>

          {/* Masked frosted bottom edge vignette so scrolled content dissolves cleanly */}
          <div
            aria-hidden="true"
            className="chrome-vignette-bottom pointer-events-none fixed inset-x-0 bottom-0 z-40 h-20"
          />
        </div>
      </SoundProvider>
    </MotionConfig>
  );
}
