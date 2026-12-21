"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { SoundProvider } from "./SoundProvider";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ProjectsSection } from "./ProjectsSection";
import { CodeforcesStudio } from "./CodeforcesStudio";
import { BackgroundSection } from "./BackgroundSection";
import { FourYearArc } from "./FourYearArc";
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
      <SoundProvider>
        <div className="min-h-screen bg-[#0a0a09] text-[#e0dcd2]">
          <Navbar name={displayName} codeforces={data.codeforces} />

          <main className="pt-16">
            <HeroSection profile={data.profile} codeforces={data.codeforces} />

            <div className="mx-auto max-w-5xl px-5 sm:px-8">
              <hr className="border-[#eae6dc]/[0.09]" />
            </div>

            <ProjectsSection projects={data.projects} />

            <div className="mx-auto max-w-5xl px-5 sm:px-8">
              <hr className="border-[#eae6dc]/[0.09]" />
            </div>

            <CodeforcesStudio codeforces={data.codeforces} />

            <div className="mx-auto max-w-5xl px-5 sm:px-8">
              <hr className="border-[#eae6dc]/[0.09]" />
            </div>

            <BackgroundSection
              journey={data.journey}
              milestones={data.milestones}
              techInventory={data.techInventory}
              projects={data.projects}
            />

            <div className="mx-auto max-w-5xl px-5 sm:px-8">
              <hr className="border-[#eae6dc]/[0.09]" />
            </div>

            <FourYearArc />

            <div className="mx-auto max-w-5xl px-5 sm:px-8">
              <hr className="border-[#eae6dc]/[0.09]" />
            </div>

            <ContactSection />
          </main>

          <Footer name={displayName} />
        </div>
      </SoundProvider>
    </MotionConfig>
  );
}
