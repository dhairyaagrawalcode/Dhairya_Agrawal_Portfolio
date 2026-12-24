"use client";

//  Project list, click-anywhere rows, compact hover stack preview

/**
 * Selected Projects Index (`components/ProjectsSection.tsx`)
 * Enriches Supabase `real_projects` rows with structured case-study metadata
 * (problem, what was built, outcome, live demo/screenshot), renders a scannable
 * focus-dimmed index, and opens `ProjectDetailModal` on selection.
 */
import React, { useEffect, useMemo, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { PROJECT_CASE_NOTES } from "@/data/portfolio";
import { MaskedLine } from "./ScrollReveal";
import { ActionBar } from "./ActionBar";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { useSound } from "./SoundProvider";
import { useHorizontalNav } from "./HorizontalStage";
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
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [canFloatPreview, setCanFloatPreview] = useState(false);
  const { playHover, playClick, playModalOpen } = useSound();
  const { isHorizontal } = useHorizontalNav();

  // Spring-driven floating preview card coordinates (desktop fine-pointer only)
  const rawPreviewX = useMotionValue(-400);
  const rawPreviewY = useMotionValue(-400);
  const previewX = useSpring(rawPreviewX, { stiffness: 260, damping: 28, mass: 0.45 });
  const previewY = useSpring(rawPreviewY, { stiffness: 260, damping: 28, mass: 0.45 });
  const xVelocity = useVelocity(previewX);
  const smoothTilt = useSpring(
    useTransform(xVelocity, [-900, 0, 900], [-4.5, 0, 4.5]),
    { stiffness: 240, damping: 26 },
  );

  useEffect(() => {
    const mqPointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCanFloatPreview(mqPointer.matches && !mqMotion.matches);
    update();
    mqPointer.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqPointer.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  const handleListPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canFloatPreview || e.pointerType !== "mouse") return;
    const cardW = 216;
    const cardH = 88;
    const maxX = window.innerWidth - cardW - 20;
    const preferredX = e.clientX + 20;
    const clampedX = preferredX > maxX ? e.clientX - cardW - 20 : preferredX;
    const clampedY = Math.max(84, Math.min(e.clientY + 16, window.innerHeight - cardH - 20));
    rawPreviewX.set(clampedX);
    rawPreviewY.set(clampedY);
  };

  const enriched = useMemo(() => projects.map(enrichProject), [projects]);

  const hoveredProject =
    hoveredIdx !== null && selectedIdx === null ? (enriched[hoveredIdx] ?? null) : null;

  const activeProject =
    selectedIdx !== null ? (enriched[selectedIdx] ?? null) : null;
  const activeIndexLabel =
    selectedIdx !== null ? String(selectedIdx + 1).padStart(2, "0") : "";

  const openProject = (idx: number) => {
    playModalOpen();
    setSelectedIdx(idx);
  };

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          className={`flex flex-col justify-between gap-5 sm:flex-row sm:items-end ${
            isHorizontal ? "mb-5" : "mb-10 sm:mb-12"
          }`}
        >
          <div className="space-y-1.5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#ffd900]">
              01 / Projects
            </p>
            <MaskedLine>
              <h2
                className={`font-semibold tracking-[-0.035em] text-[#fffaeb] ${
                  isHorizontal ? "text-3xl sm:text-4xl" : "text-3xl sm:text-5xl"
                }`}
              >
                Selected{" "}
                <span className="font-serif italic font-normal tracking-normal text-[#ffd900]">
                  Projects
                </span>
              </h2>
            </MaskedLine>
          </div>

          <ActionBar
            href="https://github.com/dhairyaagrawalcode"
            target="_blank"
            rel="noopener noreferrer"
            arrow="up-right"
            icon={<FiGithub size={14} aria-hidden="true" />}
            meta={`${String(enriched.length).padStart(2, "0")}`}
            className="shrink-0 self-start sm:self-auto"
          >
            All on GitHub
          </ActionBar>
        </div>

        {enriched.length === 0 ? (
          <div className="border-y border-dashed border-[#d5d1c7]/[0.16] py-16 text-center">
            <p className="font-serif italic text-2xl text-[#d5d1c7]">
              New builds shipping soon.
            </p>
            <p className="mt-2 font-mono text-xs text-[#b4b0a6]">
              Add projects anytime in Supabase or{" "}
              <code className="text-[#fffaeb]">data/portfolio.ts</code>.
            </p>
          </div>
        ) : (
          <div
            onMouseLeave={() => setHoveredIdx(null)}
            onPointerMove={handleListPointerMove}
            className="relative divide-y divide-dashed divide-[#d5d1c7]/[0.16] border-y border-dashed border-[#d5d1c7]/[0.16]"
          >
            {enriched.map((proj, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const isHovered = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;

              return (
                <motion.article
                  key={proj.id ?? idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.05, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={(e) => {
                    if (canFloatPreview) {
                      const cardW = 216;
                      const cardH = 88;
                      const maxX = window.innerWidth - cardW - 20;
                      const preferredX = e.clientX + 20;
                      const clampedX =
                        preferredX > maxX ? e.clientX - cardW - 20 : preferredX;
                      const clampedY = Math.max(
                        84,
                        Math.min(e.clientY + 16, window.innerHeight - cardH - 20),
                      );
                      if (hoveredIdx === null) {
                        previewX.jump(clampedX);
                        previewY.jump(clampedY);
                      }
                      rawPreviewX.set(clampedX);
                      rawPreviewY.set(clampedY);
                    }
                    setHoveredIdx(idx);
                    playHover(0.95 + idx * 0.08);
                  }}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("a, button")) return;
                    openProject(idx);
                  }}
                  className={`group relative cursor-pointer transition-all duration-300 ${
                    isHorizontal ? "py-3" : "py-6 sm:py-7"
                  } ${
                    isDimmed
                      ? "opacity-45"
                      : isHovered
                        ? "bg-[#ffd900]/[0.035] px-3 opacity-100 sm:-mx-4 sm:px-4"
                        : "opacity-100"
                  }`}
                >
                  {/* Crisp vertical-reveal golden hover rail */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] origin-center bg-[#ffd900] transition-transform duration-300 ease-out ${
                      isHovered ? "scale-y-100" : "scale-y-0"
                    }`}
                  />

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center md:gap-6">
                    {/* Left: Index + Honest Category Tag */}
                    <div className="flex items-center justify-between md:col-span-2 md:flex-col md:items-start md:gap-2">
                      <span className="font-mono text-xs tracking-[0.16em] text-[#b4b0a6] tabular-nums transition-colors group-hover:text-[#fffaeb]">
                        {num}
                      </span>

                      <span
                        className={`inline-block px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                          isHovered
                            ? "bg-[#ffd900] text-[#070707]"
                            : "bg-[#191815] text-[#c2beb4]"
                        }`}
                      >
                        {proj.resolvedCategory}
                      </span>
                    </div>

                    {/* Center: Title + Crisp 1-Sentence Hook */}
                    <div className="md:col-span-7">
                      <button
                        type="button"
                        onClick={() => openProject(idx)}
                        className="block w-full text-left outline-none cursor-pointer"
                      >
                        <h3
                          className={`font-semibold tracking-[-0.03em] text-[#fffaeb] transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-[#ffd900] ${
                            isHorizontal
                              ? "text-xl sm:text-2xl"
                              : "text-2xl sm:text-3xl"
                          }`}
                        >
                          {proj.title}
                        </h3>
                        <p
                          className={`max-w-[58ch] leading-relaxed text-[#c2beb4] ${
                            isHorizontal
                              ? "mt-0.5 line-clamp-1 text-sm"
                              : "mt-1.5 text-sm sm:text-[15px]"
                          }`}
                        >
                          {proj.resolvedTagline}
                        </p>
                      </button>
                    </div>

                    {/* Right: Details + Live Demo (if available) + GitHub */}
                    <div className="flex flex-wrap items-center gap-4 pt-1 md:col-span-3 md:justify-end md:pt-0">
                      <button
                        type="button"
                        onClick={() => openProject(idx)}
                        className="font-mono text-xs uppercase tracking-[0.16em] text-[#eae6dc] transition-colors hover:text-[#ffd900] cursor-pointer outline-none"
                      >
                        [Case Study]
                      </button>

                      {proj.resolvedLiveUrl && (
                        <a
                          href={proj.resolvedLiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => {
                            e.stopPropagation();
                            playClick(1.12);
                          }}
                          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-[#ffd900] transition-opacity hover:opacity-80"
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
                          onClick={(e) => {
                            e.stopPropagation();
                            playClick(1.1);
                          }}
                          aria-label={`View ${proj.title} source on GitHub`}
                          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-[#b4b0a6] transition-colors hover:text-[#fffaeb]"
                        >
                          <span>Code</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Compact cursor-following preview (desktop fine-pointer only) */}
      {canFloatPreview && (
        <motion.div
          aria-hidden="true"
          style={{ x: previewX, y: previewY, rotate: smoothTilt }}
          className="pointer-events-none fixed top-0 left-0 z-40 hidden w-[216px] will-change-transform lg:block"
        >
          <AnimatePresence mode="wait">
            {hoveredProject && (
              <motion.div
                key={String(hoveredProject.id ?? hoveredIdx)}
                initial={{ opacity: 0, scale: 0.94, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 2 }}
                transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden border border-[#d5d1c7]/15 bg-[#0c0c0b]/92 shadow-[0_14px_32px_-12px_rgba(0,0,0,0.85)] backdrop-blur-md"
              >
                {hoveredProject.resolvedImageUrl ? (
                  <div className="relative h-[122px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={hoveredProject.resolvedImageUrl}
                      alt=""
                      className="h-full w-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070707]/90 via-transparent to-transparent" />
                  </div>
                ) : (
                  <div className="space-y-2 px-3 py-2.5">
                    <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em]">
                      <span className="text-[#ffd900] tabular-nums">
                        Stack
                      </span>
                      <span className="text-[#7e7a72]">
                        {String((hoveredIdx ?? 0) + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {hoveredProject.resolvedTech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="bg-[#181714] px-1.5 py-0.5 font-mono text-[9px] tracking-[0.06em] text-[#d5d1c7]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Structured Recruiter Case-Study Overlay */}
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
