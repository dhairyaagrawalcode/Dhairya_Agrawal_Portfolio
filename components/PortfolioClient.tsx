"use client";

import React from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ProjectsSection } from "./ProjectsSection";
import { CodeforcesStudio } from "./CodeforcesStudio";
import { BackgroundSection } from "./BackgroundSection";
import { FourYearArc } from "./FourYearArc";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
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

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-[#e5e5e5]">
      <Navbar
        name={displayName}
        codeforces={data.codeforces}
        resumeUrl={resumeUrl}
      />

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        <HeroSection
          profile={data.profile}
          codeforces={data.codeforces}
          resumeUrl={resumeUrl}
        />
        <ProjectsSection projects={data.projects} />
        <CodeforcesStudio codeforces={data.codeforces} />
        <BackgroundSection
          journey={data.journey}
          milestones={data.milestones}
          techInventory={data.techInventory}
          projects={data.projects}
        />
        <FourYearArc />
        <ContactSection />
      </main>

      <Footer name={displayName} />
    </div>
  );
}
