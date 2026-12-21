"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { MaskedLine } from "./ScrollReveal";
import { ScrambleText } from "./ScrambleText";
import { ActionBar } from "./ActionBar";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { useSound } from "./SoundProvider";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function inferCategory(project: ProjectItem): string {
  if (project.category) return project.category;
  const joined = `${project.title} ${project.description} ${(project.tech || []).join(" ")}`.toLowerCase();
  if (
    /\b(ai|ml|llm|gpt|neural|openai|gemini|langchain|machine learning|whisper|meetwise)\b/.test(
      joined,
    )
  )
    return "AI / ML";
  if (/\b(algorithm|graph|codeforces|cpp|c\+\+|compiler|systems)\b/.test(joined))
    return "Systems / DSA";
  if (
    /\b(supabase|postgres|prisma|node|express|mongodb|websocket|realtime|next\.js|nextjs|full-stack|fullstack)\b/.test(
      joined,
    )
  )
    return "Full-Stack";
  return "Web Craft";
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { playHover, playClick, playModalOpen } = useSound();

  const activeProject =
    selectedIdx !== null ? (projects[selectedIdx] ?? null) : null;
  const activeIndexLabel =
    selectedIdx !== null
      ? `${String(selectedIdx + 1).padStart(2, "0")} / P${LETTERS[selectedIdx % LETTERS.length]}`
      : "";
  const activeCategoryLabel = activeProject ? inferCategory(activeProject) : "";

  return (
    <section
      id="projects"
      className="scroll-mt-20 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end lg:mb-8">
          <div className="space-y-2.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#ffd900]/90">
              <ScrambleText text="02 / Selected Work" duration={520} />
            </p>
            <MaskedLine>
              <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#fffaeb] sm:text-5xl">
                Problemset{" "}
                <span className="font-serif italic font-normal tracking-normal text-[#ffd900]">
                  &amp; Projects
                </span>
              </h2>
            </MaskedLine>
          </div>

          <ActionBar
            href="https://github.com/dhairyaagrawalcode"
            target="_blank"
            rel="noopener noreferrer"
            arrow="up-right"
            icon={<FiGithub size={13} aria-hidden="true" />}
            meta={`${String(projects.length).padStart(2, "0")}`}
            className="shrink-0 self-start sm:self-auto"
          >
            GitHub Archive
          </ActionBar>
        </div>

        {projects.length === 0 ? (
          <div className="border-y border-dashed border-[#d5d1c7]/[0.14] py-16 text-center">
            <p className="font-serif italic text-2xl text-[#d5d1c7]">
              New builds shipping soon.
            </p>
            <p className="mt-2 font-mono text-xs text-[#7e7a72]">
              Add projects anytime in Supabase or{" "}
              <code className="text-[#fffaeb]">data/portfolio.ts</code>.
            </p>
          </div>
        ) : (
          <div
            onMouseLeave={() => setHoveredIdx(null)}
            className="relative divide-y divide-dashed divide-[#d5d1c7]/[0.14] border-y border-dashed border-[#d5d1c7]/[0.14]"
          >
            {/* Floating Generative Blueprint Preview Card on Desktop Hover */}
            <AnimatePresence>
              {hoveredIdx !== null && projects[hoveredIdx] && (
                <motion.div
                  key={projects[hoveredIdx].id ?? hoveredIdx}
                  aria-hidden="true"
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none fixed right-10 bottom-20 z-30 hidden w-72 overflow-hidden border border-[#ffd900]/30 bg-[#0b0a08]/95 p-4 shadow-[0_24px_70px_-18px_rgba(0,0,0,0.95)] backdrop-blur-xl xl:block"
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "left" }}
                    className="absolute inset-x-0 top-0 h-[2px] bg-[#ffd900]"
                  />
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em]">
                    <span className="text-[#7e7a72] tabular-nums">
                      {String(hoveredIdx + 1).padStart(2, "0")} / P
                      {LETTERS[hoveredIdx % LETTERS.length]}
                    </span>
                    <span className="bg-[#ffd900] px-1.5 py-0.5 font-semibold text-[#070707]">
                      {inferCategory(projects[hoveredIdx])}
                    </span>
                  </div>
                  <p className="mt-3 text-base font-semibold tracking-tight text-[#fffaeb]">
                    {projects[hoveredIdx].title}
                  </p>
                  <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-[#8f8b82]">
                    {projects[hoveredIdx].description}
                  </p>
                  {Array.isArray(projects[hoveredIdx].tech) &&
                    projects[hoveredIdx].tech.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-dashed border-[#d5d1c7]/[0.12] pt-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#ffd900]/90">
                        {projects[hoveredIdx].tech.slice(0, 4).map((t, i) => (
                          <span key={i}>{t}</span>
                        ))}
                      </div>
                    )}
                </motion.div>
              )}
            </AnimatePresence>
            {projects.map((proj, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const cfIndex = `P${LETTERS[idx % LETTERS.length]}`;
              const category = inferCategory(proj);
              const isHovered = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;

              return (
                <motion.article
                  key={proj.id ?? idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.48,
                    delay: Math.min(idx * 0.05, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => {
                    setHoveredIdx(idx);
                    playHover(0.95 + idx * 0.08);
                  }}
                  data-cursor-label="INSPECT"
                  className={`group relative py-7 transition-all duration-300 sm:py-8 lg:py-4 ${
                    isDimmed
                      ? "opacity-30"
                      : isHovered
                        ? "bg-[#ffd900]/[0.035] px-3 opacity-100 sm:-mx-4 sm:px-4"
                        : "opacity-100"
                  }`}
                >
                  {/* Crisp vertical-reveal golden hover rail (immune to horizontal track transform) */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] origin-center bg-[#ffd900] transition-transform duration-300 ease-out ${
                      isHovered ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center md:gap-6">
                    {/* Left: Quiet Tabular Index */}
                    <div className="flex items-center justify-between md:col-span-2 md:flex-col md:items-start md:gap-2">
                      <span className="font-mono text-xs tracking-[0.16em] text-[#7e7a72] tabular-nums transition-colors group-hover:text-[#fffaeb]">
                        {num} / {cfIndex}
                      </span>

                      {/* Sparing #ffd900 category badge — crisp high-contrast signal */}
                      <span
                        className={`inline-block px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] transition-colors duration-200 ${
                          isHovered
                            ? "bg-[#ffd900] text-[#070707]"
                            : "bg-[#141412] text-[#7e7a72]"
                        }`}
                      >
                        {category}
                      </span>
                    </div>

                    {/* Center: Oversized Editorial Title + Concise Preview */}
                    <div className="space-y-3 md:col-span-8">
                      <button
                        type="button"
                        onClick={() => {
                          playModalOpen();
                          setSelectedIdx(idx);
                        }}
                        className="block w-full text-left outline-none cursor-pointer"
                      >
                        <h3 className="text-2xl font-semibold tracking-[-0.035em] text-[#eae6dc] transition-all duration-300 group-hover:translate-x-2 group-hover:tracking-[-0.015em] group-hover:text-[#fffaeb] sm:text-3xl lg:text-[32px] lg:leading-[1.06]">
                          {proj.title}
                        </h3>
                        <p className="mt-1.5 max-w-[58ch] text-xs leading-relaxed text-[#7e7a72] line-clamp-1 transition-colors duration-200 group-hover:text-[#d5d1c7]/85 sm:text-sm lg:line-clamp-1">
                          {proj.description}
                        </p>
                      </button>

                      {Array.isArray(proj.tech) && proj.tech.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#4c4a44] transition-colors group-hover:text-[#7e7a72]">
                          {proj.tech.map((tag, i) => (
                            <span key={i}>{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Right: Minimalist Inspect Trigger & Source Link */}
                    <div className="flex items-center gap-5 pt-2 md:col-span-2 md:justify-end md:pt-0">
                      <button
                        type="button"
                        onClick={() => {
                          playModalOpen();
                          setSelectedIdx(idx);
                        }}
                        className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7e7a72] transition-colors group-hover:text-[#fffaeb] cursor-pointer"
                      >
                        [Case Brief]
                      </button>

                      {proj.git_url && (
                        <a
                          href={proj.git_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => playClick(1.1)}
                          aria-label={`View ${proj.title} source on GitHub`}
                          className="text-[#4c4a44] transition-colors hover:text-[#fffaeb]"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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

      {/* Focused Native Modal Case-Study Overlay with [ESC] close & Prev/Next */}
      <ProjectDetailModal
        project={activeProject}
        indexLabel={activeIndexLabel}
        categoryLabel={activeCategoryLabel}
        hasPrev={selectedIdx !== null && selectedIdx > 0}
        hasNext={selectedIdx !== null && selectedIdx < projects.length - 1}
        onPrev={() =>
          setSelectedIdx((i) => (i !== null && i > 0 ? i - 1 : i))
        }
        onNext={() =>
          setSelectedIdx((i) =>
            i !== null && i < projects.length - 1 ? i + 1 : i,
          )
        }
        onClose={() => setSelectedIdx(null)}
      />
    </section>
  );
}
