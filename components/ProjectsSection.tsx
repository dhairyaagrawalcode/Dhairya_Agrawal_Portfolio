"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Plus } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { PROJECT_CASE_NOTES } from "@/data/portfolio";
import { ProjectDetailModal } from "./ProjectDetailModal";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export interface EnrichedProject extends ProjectItem {
  resolvedCategory: string;
  resolvedTagline: string;
  resolvedProblem: string;
  resolvedBuilt: string;
  resolvedOutcome: string;
  resolvedTech: string[];
  resolvedLiveUrl: string | null;
  resolvedImageUrl: string | null;
}

function enrichProject(project: ProjectItem): EnrichedProject {
  const key = project.title.trim().toLowerCase();
  const note = PROJECT_CASE_NOTES[key];

  const fallbackCategory = (() => {
    if (project.category) return project.category;
    const joined = `${project.title} ${(project.tech || []).join(" ")}`.toLowerCase();
    if (/\b(chrome extension|extension)\b/.test(joined)) return "Chrome Extension";
    if (/\b(supabase|postgres|prisma|node|express|mongodb)\b/.test(joined))
      return "Full-Stack";
    return "Web App";
  })();

  return {
    ...project,
    resolvedCategory: project.category || note?.category || fallbackCategory,
    resolvedTagline: note?.tagline || project.description,
    resolvedProblem: project.problem || note?.problem || project.description,
    resolvedBuilt: project.built || note?.built || project.description,
    resolvedOutcome:
      project.outcome ||
      note?.outcome ||
      "Built end-to-end as a hands-on student project.",
    resolvedTech:
      note?.techOverride && note.techOverride.length > 0
        ? note.techOverride
        : project.tech || [],
    resolvedLiveUrl: project.live_url || note?.live_url || null,
    resolvedImageUrl: project.image_url || note?.image_url || null,
  };
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const enriched = useMemo(() => projects.map(enrichProject), [projects]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(enriched.map((p) => p.resolvedCategory)));
    return ["All", ...unique];
  }, [enriched]);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return enriched;
    return enriched.filter((p) => p.resolvedCategory === activeCategory);
  }, [activeCategory, enriched]);

  const activeProject =
    selectedIdx !== null ? (enriched[selectedIdx] ?? null) : null;
  const activeIndexLabel =
    selectedIdx !== null ? String(selectedIdx + 1).padStart(2, "0") : "";

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#ffd900]">Projects</p>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#fffaeb] sm:text-4xl">
              Selected{" "}
              <span className="font-serif italic font-normal tracking-normal text-[#ffd900]">
                work
              </span>
            </h2>
          </div>

          <a
            href="https://github.com/dhairyaagrawalcode"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start text-sm text-[#d8d4ca] underline decoration-[#eae6dc]/25 underline-offset-4 transition-colors hover:text-[#ffd900] hover:decoration-[#ffd900] sm:self-auto"
          >
            <FiGithub size={14} aria-hidden="true" />
            <span>All on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Filter bar */}
        {categories.length > 2 && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    aria-pressed={isActive}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#ffd900] text-[#0a0a09]"
                        : "border border-[#eae6dc]/[0.14] text-[#9e9a91] hover:border-[#eae6dc]/30 hover:text-[#f4f1ea]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#9e9a91] tabular-nums">
              {filtered.length} {filtered.length === 1 ? "project" : "projects"}
            </p>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="border-y border-[#eae6dc]/[0.1] py-14 text-center">
            <p className="text-lg text-[#d8d4ca]">New builds shipping soon.</p>
          </div>
        ) : (
          <div className="divide-y divide-[#eae6dc]/[0.1] border-y border-[#eae6dc]/[0.1]">
            {filtered.map((proj) => {
              const globalIdx = enriched.indexOf(proj);
              const num = String(globalIdx + 1).padStart(2, "0");

              return (
                <article
                  key={proj.id ?? globalIdx}
                  className="group py-6 transition-colors hover:bg-[#ffffff]/[0.02]"
                >
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center md:gap-6">
                    {/* Index + Category */}
                    <div className="flex items-center gap-3 md:col-span-3 md:flex-col md:items-start md:gap-1">
                      <span className="font-mono text-xs text-[#9e9a91] tabular-nums">
                        {num}
                      </span>
                      <span className="text-xs text-[#9e9a91]">
                        {proj.resolvedCategory}
                      </span>
                    </div>

                    {/* Title + One-Line Summary */}
                    <div className="md:col-span-6">
                      <button
                        type="button"
                        onClick={() => setSelectedIdx(globalIdx)}
                        className="block w-full text-left outline-none cursor-pointer"
                      >
                        <h3 className="text-xl font-semibold tracking-[-0.025em] text-[#fffaeb] transition-colors group-hover:text-[#ffd900] sm:text-2xl">
                          {proj.title}
                        </h3>
                        <p className="mt-1 max-w-[54ch] text-sm leading-relaxed text-[#b8b4aa]">
                          {proj.resolvedTagline}
                        </p>
                      </button>
                    </div>

                    {/* Direct Actions */}
                    <div className="flex flex-wrap items-center gap-4 pt-1 md:col-span-3 md:justify-end md:pt-0">
                      {proj.resolvedLiveUrl && (
                        <a
                          href={proj.resolvedLiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#ffd900] transition-opacity hover:opacity-80"
                        >
                          <span>Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      {proj.git_url && (
                        <a
                          href={proj.git_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${proj.title} source on GitHub`}
                          className="inline-flex items-center gap-1 text-xs text-[#b8b4aa] transition-colors hover:text-[#fffaeb]"
                        >
                          <span>Code</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedIdx(globalIdx)}
                        aria-label={`Read ${proj.title} case study`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#eae6dc]/[0.16] text-[#d8d4ca] transition-colors hover:border-[#ffd900] hover:bg-[#ffd900] hover:text-[#0a0a09] cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectDetailModal
        project={activeProject}
        indexLabel={activeIndexLabel}
        categoryLabel={activeProject?.resolvedCategory || ""}
        hasPrev={selectedIdx !== null && selectedIdx > 0}
        hasNext={selectedIdx !== null && selectedIdx < enriched.length - 1}
        onPrev={() =>
          setSelectedIdx((i) => (i !== null && i > 0 ? i - 1 : i))
        }
        onNext={() =>
          setSelectedIdx((i) =>
            i !== null && i < enriched.length - 1 ? i + 1 : i,
          )
        }
        onClose={() => setSelectedIdx(null)}
      />
    </section>
  );
}
