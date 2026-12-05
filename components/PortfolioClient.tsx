"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { AmbientCanvas } from "./AmbientCanvas";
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

export function PortfolioClient({ data }: PortfolioClientProps) {
  const displayName = data.profile?.name || "Dhairya Agrawal";

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#07080a] text-[#f4f4f0]">
        {/* Living generative algorithmic graph canvas */}
        <AmbientCanvas />

        {/* Subtle top atmospheric light */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px] bg-[radial-gradient(ellipse_55%_45%_at_50%_-10%,rgba(59,130,246,0.11),transparent)]"
        />

        {/* Cinematic once-per-session starting curtain */}
        <IntroOverlay name={displayName} handle={data.codeforces.handle} />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar name={displayName} codeforces={data.codeforces} />

          <main className="flex-1">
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
      </div>
    </MotionConfig>
  );
}
