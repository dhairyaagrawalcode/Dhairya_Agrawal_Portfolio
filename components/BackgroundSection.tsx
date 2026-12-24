"use client";

import React, { useState } from "react";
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

export function BackgroundSection({
  journey,
  milestones,
  techInventory,
}: BackgroundSectionProps) {
  const [activeTab, setActiveTab] = useState<TabId>("skills");

  const tabs: { id: TabId; label: string; show: boolean }[] = [
    { id: "skills", label: "Skills", show: techInventory.length > 0 },
    { id: "journey", label: "Experience", show: journey.length > 0 },
    { id: "milestones", label: "Milestones", show: milestones.length > 0 },
  ];

  const visibleTabs = tabs.filter((t) => t.show);
  if (visibleTabs.length === 0) return null;

  const currentTab = visibleTabs.some((t) => t.id === activeTab)
    ? activeTab
    : visibleTabs[0].id;

  return (
    <section id="background" className="border-b border-zinc-800 py-16">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs uppercase tracking-wider text-yellow-400">
            Background
          </p>
          <h2 className="mt-1 text-3xl font-bold text-white">
            Skills &amp; Experience
          </h2>
        </div>

        <div className="flex gap-2">
          {visibleTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded border px-3 py-1.5 text-sm ${
                currentTab === tab.id
                  ? "border-yellow-400 bg-yellow-400 font-medium text-black"
                  : "border-zinc-700 text-zinc-300 hover:border-zinc-500"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {currentTab === "skills" && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {techInventory.map((skill, idx) => (
            <div
              key={skill.id ?? idx}
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3"
            >
              <p className="text-sm font-medium text-white">{skill.name}</p>
              {skill.status && (
                <p className="mt-1 text-xs text-zinc-400">{skill.status}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {currentTab === "journey" && (
        <div className="space-y-4">
          {journey.map((item, idx) => (
            <div
              key={item.id ?? idx}
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4"
            >
              <p className="text-xs text-yellow-400">
                {item.period} · {item.type}
              </p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                {item.role}
              </h3>
              <p className="text-sm text-zinc-400">{item.institution}</p>
              <p className="mt-2 text-sm text-zinc-300">{item.description}</p>
            </div>
          ))}
        </div>
      )}

      {currentTab === "milestones" && (
        <div className="space-y-4">
          {milestones.map((mile, idx) => (
            <div
              key={mile.id ?? idx}
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4"
            >
              <p className="text-xs text-yellow-400">{mile.tag}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">
                {mile.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-300">{mile.description}</p>
              {mile.award && (
                <p className="mt-2 text-xs text-zinc-400">{mile.award}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
