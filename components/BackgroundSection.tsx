"use client";

/**
 * Skills & Experience Section (`components/BackgroundSection.tsx`)
 * Tabbed overview defaulting to `Skills & Stack`, which classifies skills into
 * Languages, Web & Frameworks, and Tools & Backend and automatically links each
 * skill to matching portfolio projects, alongside a scroll-illuminated Experience
 * timeline and optional Milestones tab.
 */
import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { MaskedLine } from "./ScrollReveal";
import { useSound } from "./SoundProvider";
import type {
  JourneyItem,
  MilestoneItem,
  ProjectItem,
  TechItem,
} from "@/types/portfolio";

interface BackgroundSectionProps {
  journey: JourneyItem[];
  milestones: MilestoneItem[];
  techInventory: TechItem[];
  projects?: ProjectItem[];
}

type TabId = "skills" | "journey" | "milestones";
type SkillGroupKey = "Languages" | "Web & Frameworks" | "Tools & Backend";

function classifySkill(skill: TechItem): SkillGroupKey {
  const s = `${skill.name} ${skill.status ?? ""}`.toLowerCase();
  if (
    /\b(c\+\+|cpp|python|java|javascript|typescript|c\b|language|competitive)\b/.test(
      s,
    )
  ) {
    return "Languages";
  }
  if (
    /\b(supabase|postgres|sql|git|github|vercel|docker|chrome|api|backend|db|storage|tool)\b/.test(
      s,
    )
  ) {
    return "Tools & Backend";
  }
  return "Web & Frameworks";
}

function findMatchingProjects(
  skillName: string,
  projects: ProjectItem[],
): string[] {
  const lower = skillName.toLowerCase();
  const tokens: string[] = [];
  if (lower.includes("next")) tokens.push("next");
  if (lower.includes("react")) tokens.push("react");
  if (lower.includes("typescript")) tokens.push("typescript");
  if (lower.includes("javascript")) tokens.push("javascript");
  if (lower.includes("html") || lower.includes("css")) {
    tokens.push("html", "css", "tailwind");
  }
  if (lower.includes("tailwind")) tokens.push("tailwind");
  if (lower.includes("supabase")) tokens.push("supabase");
  if (lower.includes("chrome")) tokens.push("chrome");
  if (lower.includes("framer")) tokens.push("framer");
  if (tokens.length === 0) tokens.push(lower.split(/\s+/)[0]);

  return projects
    .filter((p) => {
      const haystack = `${p.title} ${(p.tech || []).join(" ")}`.toLowerCase();
      return tokens.some((t) => haystack.includes(t));
    })
    .map((p) => p.title);
}

function IlluminatedJourneyList({ journey }: { journey: JourneyItem[] }) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 55%"],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0.04, 1]);

  return (
    <div ref={listRef} className="relative pl-5 sm:pl-8">
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-0 w-px bg-[#d5d1c7]/[0.14]"
      >
        <motion.div
          style={{ scaleY: railScale, transformOrigin: "top" }}
          className="h-full w-full bg-gradient-to-b from-[#ffd900] to-[#fffaeb]"
        />
      </div>

      <div className="divide-y divide-dashed divide-[#d5d1c7]/[0.14] border-y border-dashed border-[#d5d1c7]/[0.14]">
        {journey.map((item, idx) => (
          <motion.div
            key={item.id ?? idx}
            initial={{ opacity: 0.25, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="group relative grid grid-cols-1 gap-4 py-7 md:grid-cols-12"
          >
            <span
              aria-hidden="true"
              className="absolute top-8 -left-[23px] h-1.5 w-1.5 bg-[#9b978e] transition-colors group-hover:bg-[#ffd900] sm:-left-[35px]"
            />

            <div className="space-y-1.5 md:col-span-3">
              <span className="block font-mono text-xs uppercase tracking-[0.14em] text-[#b4b0a6] tabular-nums">
                {item.period}
              </span>
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.16em] text-[#ffd900]/90">
                {item.type}
              </span>
            </div>

            <div className="space-y-1.5 md:col-span-9">
              <h3 className="text-xl font-medium tracking-[-0.02em] text-[#fffaeb]">
                {item.role}
              </h3>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#b4b0a6]">
                {item.institution}
              </p>
              <p className="max-w-[58ch] pt-1 text-sm leading-relaxed text-[#c2beb4] sm:text-[15px]">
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
  projects = [],
}: BackgroundSectionProps) {
  const availableTabs = useMemo(() => {
    const tabs: { id: TabId; label: string }[] = [];
    if (techInventory.length > 0)
      tabs.push({ id: "skills", label: "Skills & Stack" });
    if (journey.length > 0) tabs.push({ id: "journey", label: "Experience" });
    if (milestones.length > 0)
      tabs.push({ id: "milestones", label: "Milestones" });
    return tabs;
  }, [journey.length, milestones.length, techInventory.length]);

  const groupedSkills = useMemo(() => {
    const groups: Record<SkillGroupKey, TechItem[]> = {
      Languages: [],
      "Web & Frameworks": [],
      "Tools & Backend": [],
    };
    for (const skill of techInventory) {
      groups[classifySkill(skill)].push(skill);
    }
    return (
      Object.entries(groups) as [SkillGroupKey, TechItem[]][]
    ).filter(([, items]) => items.length > 0);
  }, [techInventory]);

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
    <section id="background" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-10">
          <div className="space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#ffd900]">
              03 / Skills
            </p>
            <MaskedLine>
              <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#fffaeb] sm:text-5xl">
                Skills{" "}
                <span className="font-serif italic font-normal tracking-normal text-[#ffd900]">
                  &amp; Experience
                </span>
              </h2>
            </MaskedLine>
          </div>

          {availableTabs.length > 1 && (
            <div
              role="tablist"
              aria-label="Skills and background sections"
              className="flex shrink-0 flex-wrap items-center gap-7 border-b border-[#d5d1c7]/[0.16] self-start sm:self-auto"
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
                    className={`relative pb-3 font-mono text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer outline-none ${
                      isActive
                        ? "text-[#fffaeb]"
                        : "text-[#9b978e] hover:text-[#eae6dc]"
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
            {activeTab === "skills" && groupedSkills.length > 0 && (
              <motion.div
                key="skills"
                role="tabpanel"
                id="panel-skills"
                aria-labelledby="tab-skills"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3"
              >
                {groupedSkills.map(([groupName, items]) => (
                  <div key={groupName} className="space-y-4">
                    <p className="border-b border-[#ffd900]/35 pb-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#ffd900]">
                      {groupName}
                    </p>

                    <div className="divide-y divide-dashed divide-[#d5d1c7]/[0.14]">
                      {items.map((skill, idx) => {
                        const usedIn = findMatchingProjects(
                          skill.name,
                          projects,
                        );
                        return (
                          <motion.div
                            key={skill.id ?? idx}
                            whileHover={{ x: 4 }}
                            onMouseEnter={() => playHover(0.96 + idx * 0.04)}
                            className="group py-3.5"
                          >
                            <h3 className="text-base font-medium text-[#fffaeb] transition-colors group-hover:text-[#ffd900]">
                              {skill.name}
                            </h3>
                            {usedIn.length > 0 && (
                              <p className="mt-1 font-mono text-xs text-[#b4b0a6]">
                                Used in:{" "}
                                <a
                                  href="#projects"
                                  className="text-[#eae6dc] underline decoration-[#ffd900]/40 underline-offset-4 transition-colors hover:text-[#ffd900]"
                                >
                                  {usedIn.slice(0, 3).join(", ")}
                                </a>
                              </p>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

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
                <div className="divide-y divide-dashed divide-[#d5d1c7]/[0.14] border-y border-dashed border-[#d5d1c7]/[0.14]">
                  {milestones.map((mile, idx) => (
                    <div
                      key={mile.id ?? idx}
                      className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline"
                    >
                      <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#b4b0a6] md:col-span-3">
                        {mile.tag || `0${idx + 1}`}
                      </div>
                      <div className="space-y-1.5 md:col-span-6">
                        <h3 className="text-lg font-medium text-[#fffaeb]">
                          {mile.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#c2beb4] sm:text-[15px]">
                          {mile.description}
                        </p>
                      </div>
                      <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#ffd900] md:col-span-3 md:text-right">
                        {mile.award}
                      </div>
                    </div>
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
