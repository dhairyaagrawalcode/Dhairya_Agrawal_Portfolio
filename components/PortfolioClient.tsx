"use client";

// Main Page

/**
 * Portfolio Client Shell (`components/PortfolioClient.tsx`)
 * Top-level client boundary that wraps the entire app in Framer Motion's
 * reduced-motion config and SoundProvider, renders global atmospheric layers
 * (grid, film grain, cursor spotlight, particle canvas, custom cursor),
 * and passes the 6 ordered portfolio sections into `HorizontalStageProvider`.
 */
import React, { useEffect } from "react";
import { MotionConfig, motion, useMotionValue, useSpring } from "framer-motion";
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
import { HorizontalStageProvider } from "./HorizontalStage";
import { SITE_CONFIG } from "@/data/portfolio";
import type { PortfolioData } from "@/types/portfolio";

interface PortfolioClientProps {
  data: PortfolioData;
}

export function PortfolioClient({ data }: PortfolioClientProps) {
  const displayName = data.profile?.name || "Dhairya Agrawal";
  const rawResumeUrl = data.profile?.resume_url?.trim();
  const resumeUrl =
    rawResumeUrl && /^(\/|https?:\/\/)/i.test(rawResumeUrl)
      ? rawResumeUrl
      : SITE_CONFIG.resumeUrl;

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

  // Proof-first section order: Intro -> Projects -> Codeforces -> Skills & Experience -> About (4-Year Plan) -> Contact
  const panels = [
    {
      id: "about",
      content: (
        <>
          <HeroSection
            profile={data.profile}
            codeforces={data.codeforces}
            resumeUrl={resumeUrl}
          />
          <div className="in-[.horizontal-panel]:hidden">
            <MarqueeBand codeforces={data.codeforces} />
          </div>
        </>
      ),
    },
    {
      id: "projects",
      content: <ProjectsSection projects={data.projects} />,
    },
    {
      id: "submissions",
      content: <CodeforcesStudio codeforces={data.codeforces} />,
    },
    {
      id: "background",
      content: (
        <BackgroundSection
          journey={data.journey}
          milestones={data.milestones}
          techInventory={data.techInventory}
          projects={data.projects}
        />
      ),
    },
    {
      id: "chronicle",
      content: <FourYearArc />,
    },
    {
      id: "contact",
      content: <ContactSection />,
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <div className="relative min-h-screen overflow-x-clip bg-[#070707] text-[#e0dcd2]">
          {/* Layered analog film grain + subtle architectural grid + warm amber studio wash */}
          <div
            aria-hidden="true"
            className="editorial-grid-lines pointer-events-none fixed inset-0 z-0 opacity-55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_65%_48%_at_50%_-8%,rgba(255,217,0,0.10),transparent_62%),radial-gradient(ellipse_45%_40%_at_88%_68%,rgba(255,190,0,0.055),transparent_65%),radial-gradient(ellipse_45%_38%_at_12%_88%,rgba(255,217,0,0.045),transparent_62%)]"
          />

          {/* Interactive warm amber spotlight following cursor */}
          <motion.div
            aria-hidden="true"
            style={{ x: spotX, y: spotY }}
            className="pointer-events-none fixed top-0 left-0 z-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,217,0,0.075)_0%,rgba(255,217,0,0.018)_42%,transparent_70%)] will-change-transform"
          />

          <div
            aria-hidden="true"
            className="editorial-grain pointer-events-none fixed inset-0 z-[1] opacity-[0.05] mix-blend-overlay"
          />
          <AmbientCanvas />

          {/* Ring-and-dot cursor on pointer-fine devices */}
          <CustomCursor />

          {/* Persistent Bottom-Right Opt-In Sound Toggle (Off by default) */}
          <div className="fixed right-3 bottom-3 z-40 sm:right-8 sm:bottom-5">
            <SoundToggle className="border border-[#d5d1c7]/[0.16] bg-[#070707]/90 px-2.5 py-1.5 backdrop-blur-md sm:px-3" />
          </div>

          {/* Cinematic starting welcome curtain */}
          <IntroOverlay name={displayName} handle={data.codeforces.handle} />

          {/* Vertical by default for immediate recruiter access; optional Horizontal mode on desktop */}
          <HorizontalStageProvider
            panels={panels}
            header={
              <Navbar
                name={displayName}
                codeforces={data.codeforces}
                resumeUrl={resumeUrl}
              />
            }
            footer={<Footer name={displayName} />}
          />

          {/* Masked frosted bottom edge vignette */}
          <div
            aria-hidden="true"
            className="chrome-vignette-bottom pointer-events-none fixed inset-x-0 bottom-0 z-30 h-16"
          />
        </div>
      </SoundProvider>
    </MotionConfig>
  );
}
