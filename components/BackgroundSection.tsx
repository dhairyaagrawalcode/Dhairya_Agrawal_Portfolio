"use client";

import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { MaskedLine } from "./ScrollReveal";
import { ScrambleText } from "./ScrambleText";
import { useSound } from "./SoundProvider";
import type { JourneyItem, MilestoneItem, TechItem } from "@/types/portfolio";

interface BackgroundSectionProps {
  journey: JourneyItem[];
  milestones: MilestoneItem[];
  techInventory: TechItem[];
}

type TabId = "journey" | "milestones" | "skills";

function IlluminatedJourneyList({ journey }: { journey: JourneyItem[] }) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 55%"],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0.04, 1]);

  return (
    <div ref={listRef} className="relative pl-5 sm:pl-8">
      {/* Scroll-linked 1px vertical illumination rail */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-0 w-px bg-[#d5d1c7]/[0.1]"
      >
        <motion.div
          style={{ scaleY: railScale, transformOrigin: "top" }}
          className="h-full w-full bg-gradient-to-b from-[#ffd900] to-[#fffaeb]"
        />
      </div>

      <div className="divide-y divide-dashed divide-[#d5d1c7]/[0.12] border-y border-dashed border-[#d5d1c7]/[0.12]">
        {journey.map((item, idx) => (
          <motion.div
            key={item.id ?? idx}
            initial={{ opacity: 0.25, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="group relative grid grid-cols-1 gap-4 py-8 md:grid-cols-12"
          >
            <span
              aria-hidden="true"
              className="absolute top-9 -left-[23px] h-1.5 w-1.5 bg-[#7e7a72] transition-colors group-hover:bg-[#ffd900] sm:-left-[35px]"
            />

            <div className="space-y-1.5 md:col-span-3">
              <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#7e7a72] tabular-nums">
                {item.period}
              </span>
              <span className="inline-block font-mono text-[10px] uppercase tracking-[0.2em] text-[#4c4a44]">
                {item.type}
              </span>
            </div>

            <div className="space-y-1.5 md:col-span-9">
              <h3 className="text-xl font-medium tracking-[-0.02em] text-[#fffaeb]">
                {item.role}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7e7a72]">
                {item.institution}
              </p>
              <p className="max-w-[58ch] pt-1.5 text-sm leading-relaxed text-[#8f8b82]">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function BackgroundSection({
  journey,
  milestones,
  techInventory,
}: BackgroundSectionProps) {
  const availableTabs = useMemo(() => {
    const tabs: { id: TabId; label: string }[] = [];
    if (journey.length > 0) tabs.push({ id: "journey", label: "Experience" });
    if (milestones.length > 0)
      tabs.push({ id: "milestones", label: "Milestones" });
    if (techInventory.length > 0)
      tabs.push({ id: "skills", label: "Skills & Stack" });
    return tabs;
  }, [journey.length, milestones.length, techInventory.length]);

  const [selectedTab, setSelectedTab] = useState<TabId | null>(null);
  const { playClick, playHover } = useSound();

  if (availableTabs.length === 0) {
    return null;
  }

  const activeTab: TabId =
    selectedTab && availableTabs.some((t) => t.id === selectedTab)
      ? selectedTab
      : availableTabs[0].id;

  return (
    <section
      id="background"
      className="scroll-mt-20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-10">
          <div className="space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#ffd900]/90">
              <ScrambleText text="04 / Background" duration={500} />
            </p>
            <MaskedLine>
              <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#fffaeb] sm:text-5xl">
                Experience{" "}
                <span className="font-serif italic font-normal tracking-normal text-[#ffd900]">
                  &amp; Capabilities
                </span>
              </h2>
            </MaskedLine>
          </div>

          {/* Unboxed Typographic Tabs with Razor Underline */}
          {availableTabs.length > 1 && (
            <div
              role="tablist"
              aria-label="Background sections"
              className="flex shrink-0 flex-wrap items-center gap-7 border-b border-[#d5d1c7]/[0.12] self-start sm:self-auto"
            >
              {availableTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    id={`tab-${tab.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${tab.id}`}
                    onMouseEnter={() => playHover(1.02)}
                    onClick={() => {
                      playClick(1.06);
                      setSelectedTab(tab.id);
                    }}
                    className={`relative pb-3 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:text-[#fffaeb] ${
                      isActive
                        ? "text-[#fffaeb]"
                        : "text-[#7e7a72] hover:text-[#d5d1c7]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="editorial-bg-tab"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 36,
                        }}
                        className="absolute inset-x-0 -bottom-px h-[2px] bg-[#ffd900]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="min-h-[240px]">
          <AnimatePresence mode="wait">
            {activeTab === "journey" && journey.length > 0 && (
              <motion.div
                key="journey"
                role="tabpanel"
                id="panel-journey"
                aria-labelledby="tab-journey"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <IlluminatedJourneyList journey={journey} />
              </motion.div>
            )}

            {activeTab === "milestones" && milestones.length > 0 && (
              <motion.div
                key="milestones"
                role="tabpanel"
                id="panel-milestones"
                aria-labelledby="tab-milestones"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="divide-y divide-dashed divide-[#d5d1c7]/[0.12] border-y border-dashed border-[#d5d1c7]/[0.12]">
                  {milestones.map((mile, idx) => (
                    <div
                      key={mile.id ?? idx}
                      className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline"
                    >
                      <div className="md:col-span-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7e7a72]">
                        {mile.tag || `0${idx + 1}`}
                      </div>
                      <div className="space-y-1.5 md:col-span-6">
                        <h3 className="text-lg font-medium text-[#fffaeb]">
                          {mile.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#7e7a72]">
                          {mile.description}
                        </p>
                      </div>
                      <div className="md:col-span-3 md:text-right font-mono text-[11px] uppercase tracking-[0.14em] text-[#d5d1c7]">
                        {mile.award}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "skills" && techInventory.length > 0 && (
              <motion.div
                key="skills"
                role="tabpanel"
                id="panel-skills"
                aria-labelledby="tab-skills"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
                  {techInventory.map((skill, idx) => (
                    <motion.div
                      key={skill.id ?? idx}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: Math.min(idx * 0.05, 0.2),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ x: 5 }}
                      onMouseEnter={() => playHover(0.96 + idx * 0.05)}
                      className="group space-y-3 border-b border-dashed border-[#d5d1c7]/[0.12] pb-6 transition-colors hover:border-[#ffd900]/35"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-base font-medium tracking-tight text-[#fffaeb] transition-colors group-hover:text-[#ffd900]">
                          {skill.name}
                        </h3>
                        <div className="flex items-baseline gap-3 font-mono">
                          {skill.status && (
                            <span className="text-[10px] uppercase tracking-[0.16em] text-[#7e7a72]">
                              {skill.status}
                            </span>
                          )}
                          <span className="text-xs text-[#d5d1c7] tabular-nums">
                            {skill.bar_width}
                          </span>
                        </div>
                      </div>

                      <div className="h-[2px] w-full overflow-hidden bg-[#d5d1c7]/[0.12]">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: 0.75,
                            delay: Math.min(idx * 0.06, 0.25),
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          style={{
                            width: skill.bar_width,
                            transformOrigin: "left",
                          }}
                          className="h-full bg-gradient-to-r from-[#ffd900] to-[#fffaeb]"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
