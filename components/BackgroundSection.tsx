"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Briefcase, TrendingUp } from "lucide-react";
import { MaskedLine } from "./ScrollReveal";
import type { JourneyItem, MilestoneItem, TechItem } from "@/types/portfolio";

interface BackgroundSectionProps {
  journey: JourneyItem[];
  milestones: MilestoneItem[];
  techInventory: TechItem[];
}

type TabId = "journey" | "milestones" | "skills";

const TABS: { id: TabId; label: string }[] = [
  { id: "journey", label: "Experience" },
  { id: "milestones", label: "Milestones" },
  { id: "skills", label: "Skills & Stack" },
];

export function BackgroundSection({
  journey,
  milestones,
  techInventory,
}: BackgroundSectionProps) {
  const [activeTab, setActiveTab] = useState<TabId>("journey");

  return (
    <section
      id="background"
      className="scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              04 / Background
            </p>
            <MaskedLine>
              <h2 className="text-3xl font-medium tracking-tight text-[#f4f4f0] sm:text-5xl">
                Experience{" "}
                <span className="font-serif italic font-normal text-zinc-300">
                  &amp; Capabilities
                </span>
              </h2>
            </MaskedLine>
          </div>

          {/* Editorial Pill Tabs */}
          <div
            role="tablist"
            aria-label="Background sections"
            className="inline-flex max-w-full overflow-x-auto rounded-full border border-white/[0.09] bg-[#101216] p-1 self-start sm:self-auto"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isActive
                      ? "text-[#07080a]"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="editorial-bg-tab"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-[#f4f4f0]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-h-[280px]">
          <AnimatePresence mode="wait">
            {activeTab === "journey" && (
              <motion.div
                key="journey"
                role="tabpanel"
                id="panel-journey"
                aria-labelledby="tab-journey"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {journey.length === 0 ? (
                  <p className="rounded-2xl border border-white/[0.08] bg-[#101216]/80 p-10 text-center text-sm text-zinc-400">
                    Experience &amp; education entries will grow here over 2026–2030.
                  </p>
                ) : (
                  <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
                    {journey.map((item, idx) => (
                      <div
                        key={item.id ?? idx}
                        className="grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-white/[0.015] sm:px-3 md:grid-cols-12"
                      >
                        <div className="md:col-span-3 space-y-1.5">
                          <span className="block font-mono text-xs text-zinc-400 tabular-nums">
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                            <Briefcase className="h-3 w-3" aria-hidden="true" />
                            {item.type}
                          </span>
                        </div>

                        <div className="md:col-span-9 space-y-1.5">
                          <h3 className="text-lg font-medium tracking-tight text-[#f4f4f0]">
                            {item.role}
                          </h3>
                          <p className="font-mono text-xs text-zinc-400">
                            {item.institution}
                          </p>
                          <p className="pt-1 max-w-2xl text-sm leading-relaxed text-zinc-400">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "milestones" && (
              <motion.div
                key="milestones"
                role="tabpanel"
                id="panel-milestones"
                aria-labelledby="tab-milestones"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {milestones.length === 0 ? (
                  <p className="rounded-2xl border border-white/[0.08] bg-[#101216]/80 p-10 text-center text-sm text-zinc-400">
                    Awards, hackathon wins, and contest milestones will appear here.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {milestones.map((mile, idx) => (
                      <div
                        key={mile.id ?? idx}
                        className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#101216]/90 p-6 transition-colors hover:border-white/[0.18]"
                      >
                        <div className="space-y-3.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-300">
                              <Award className="h-4 w-4" aria-hidden="true" />
                            </div>
                            {mile.tag && (
                              <span className="rounded-full border border-white/[0.08] bg-[#07080a] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                                {mile.tag}
                              </span>
                            )}
                          </div>
                          <h3 className="text-base font-medium text-[#f4f4f0]">
                            {mile.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-zinc-400">
                            {mile.description}
                          </p>
                        </div>

                        {mile.award && (
                          <div className="mt-5 flex items-center gap-1.5 border-t border-white/[0.07] pt-3.5 font-mono text-xs font-medium text-amber-300">
                            <TrendingUp
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{mile.award}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "skills" && (
              <motion.div
                key="skills"
                role="tabpanel"
                id="panel-skills"
                aria-labelledby="tab-skills"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {techInventory.length === 0 ? (
                  <p className="rounded-2xl border border-white/[0.08] bg-[#101216]/80 p-10 text-center text-sm text-zinc-400">
                    Technical skills will appear here.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {techInventory.map((skill, idx) => (
                      <div
                        key={skill.id ?? idx}
                        className="rounded-2xl border border-white/[0.08] bg-[#101216]/90 p-5 transition-colors hover:border-white/[0.18]"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-sm font-medium text-[#f4f4f0]">
                            {skill.name}
                          </h3>
                          <div className="flex items-center gap-2 font-mono">
                            {skill.status && (
                              <span className="rounded-full border border-white/[0.08] bg-[#07080a] px-2.5 py-0.5 text-[10px] text-zinc-400">
                                {skill.status}
                              </span>
                            )}
                            <span className="text-xs font-semibold text-zinc-200 tabular-nums">
                              {skill.bar_width}
                            </span>
                          </div>
                        </div>

                        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{
                              duration: 0.7,
                              delay: Math.min(idx * 0.05, 0.25),
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            style={{
                              width: skill.bar_width,
                              transformOrigin: "left",
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-zinc-200 to-blue-400"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
