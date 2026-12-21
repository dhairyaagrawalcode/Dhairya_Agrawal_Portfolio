"use client";

import React, { useMemo } from "react";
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

export function BackgroundSection({
  journey,
  milestones,
  techInventory,
  projects = [],
}: BackgroundSectionProps) {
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

  if (
    groupedSkills.length === 0 &&
    journey.length === 0 &&
    milestones.length === 0
  ) {
    return null;
  }

  return (
    <section id="background" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl space-y-16 px-5 sm:px-8">
        {/* Skills & Stack */}
        {groupedSkills.length > 0 && (
          <div>
            <div className="mb-8 space-y-1.5">
              <p className="text-xs font-medium text-[#ffd900]">Skills</p>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#fffaeb] sm:text-4xl">
                Tools &amp;{" "}
                <span className="font-serif italic font-normal tracking-normal text-[#ffd900]">
                  stack
                </span>
              </h2>
            </div>

            <dl className="divide-y divide-[#eae6dc]/[0.1] border-y border-[#eae6dc]/[0.1]">
              {groupedSkills.map(([groupName, items]) => (
                <div
                  key={groupName}
                  className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline"
                >
                  <dt className="text-xs font-medium text-[#9e9a91] md:col-span-3">
                    {groupName}
                  </dt>
                  <dd className="flex flex-wrap items-baseline gap-x-6 gap-y-2 md:col-span-9">
                    {items.map((skill, idx) => {
                      const usedIn = findMatchingProjects(skill.name, projects);
                      return (
                        <div key={skill.id ?? idx} className="inline-flex items-baseline gap-1.5">
                          <span className="text-base font-medium text-[#f4f1ea]">
                            {skill.name}
                          </span>
                          {usedIn.length > 0 && (
                            <span className="text-xs text-[#9e9a91]">
                              ({usedIn.slice(0, 2).join(", ")})
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Experience / Journey */}
        {journey.length > 0 && (
          <div>
            <div className="mb-8 space-y-1.5">
              <p className="text-xs font-medium text-[#ffd900]">Journey</p>
              <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#fffaeb] sm:text-3xl">
                Experience
              </h3>
            </div>

            <div className="divide-y divide-[#eae6dc]/[0.1] border-y border-[#eae6dc]/[0.1]">
              {journey.map((item, idx) => (
                <div
                  key={item.id ?? idx}
                  className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline"
                >
                  <div className="space-y-0.5 md:col-span-3">
                    <p className="font-mono text-xs text-[#9e9a91] tabular-nums">
                      {item.period}
                    </p>
                    <p className="text-xs text-[#ffd900]">{item.type}</p>
                  </div>
                  <div className="space-y-1 md:col-span-9">
                    <h4 className="text-lg font-medium text-[#f4f1ea]">
                      {item.role}
                    </h4>
                    <p className="text-xs text-[#9e9a91]">{item.institution}</p>
                    <p className="max-w-[58ch] pt-1 text-sm leading-relaxed text-[#b8b4aa]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Milestones */}
        {milestones.length > 0 && (
          <div>
            <div className="mb-8 space-y-1.5">
              <p className="text-xs font-medium text-[#ffd900]">Highlights</p>
              <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[#fffaeb] sm:text-3xl">
                Milestones
              </h3>
            </div>

            <div className="divide-y divide-[#eae6dc]/[0.1] border-y border-[#eae6dc]/[0.1]">
              {milestones.map((mile, idx) => (
                <div
                  key={mile.id ?? idx}
                  className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:items-baseline"
                >
                  <p className="text-xs text-[#9e9a91] md:col-span-3">
                    {mile.tag || `0${idx + 1}`}
                  </p>
                  <div className="space-y-1 md:col-span-6">
                    <h4 className="text-base font-medium text-[#f4f1ea]">
                      {mile.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-[#b8b4aa]">
                      {mile.description}
                    </p>
                  </div>
                  <p className="text-xs font-medium text-[#ffd900] md:col-span-3 md:text-right">
                    {mile.award}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
