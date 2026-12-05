"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { MaskedLine } from "./ScrollReveal";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="scroll-mt-20 border-t border-white/[0.07] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:mb-14 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
              02 / Selected Work
            </p>
            <MaskedLine>
              <h2 className="text-3xl font-medium tracking-tight text-[#f4f4f0] sm:text-5xl">
                Problemset{" "}
                <span className="font-serif italic font-normal text-zinc-300">
                  &amp; Projects
                </span>
              </h2>
            </MaskedLine>
          </div>

          <a
            href="https://github.com/dhairyaagrawalcode"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100 sm:self-auto"
          >
            <FiGithub size={14} aria-hidden="true" />
            <span>View all on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#101216]/80 p-12 text-center">
            <p className="font-serif italic text-2xl text-zinc-300">
              New builds shipping soon.
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              Add projects anytime in Supabase or{" "}
              <code className="font-mono text-zinc-300">data/portfolio.ts</code>.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {projects.map((proj, idx) => {
              const num = String(idx + 1).padStart(2, "0");
              const cfIndex = `P${LETTERS[idx % LETTERS.length]}`;

              return (
                <motion.article
                  key={proj.id ?? idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.06, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group grid grid-cols-1 gap-5 py-7 transition-colors duration-300 hover:bg-white/[0.02] sm:px-4 sm:py-8 md:grid-cols-12 md:items-center md:gap-6"
                >
                  {/* Left: Editorial Index + CF Problem Code + Status */}
                  <div className="flex items-center justify-between md:col-span-2 md:flex-col md:items-start md:gap-2">
                    <div className="flex items-baseline gap-2 font-mono">
                      <span className="text-2xl font-light text-zinc-500 transition-colors group-hover:text-zinc-100 tabular-nums">
                        {num}
                      </span>
                      <span className="text-xs font-semibold text-blue-400">
                        /{cfIndex}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-400">
                      <Check className="h-3 w-3" aria-hidden="true" />
                      <span>Accepted</span>
                    </span>
                  </div>

                  {/* Center: Title, Description & Full-Width Tech Pills */}
                  <div className="md:col-span-7 space-y-3">
                    <div className="space-y-1.5">
                      <h3 className="text-xl font-medium tracking-tight text-[#f4f4f0] transition-transform duration-300 group-hover:translate-x-1 sm:text-2xl">
                        {proj.title}
                      </h3>
                      <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
                        {proj.description}
                      </p>
                    </div>

                    {Array.isArray(proj.tech) && proj.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-0.5">
                        {proj.tech.map((tag, i) => (
                          <span
                            key={i}
                            className="rounded-full border border-white/[0.08] bg-[#0b0d11] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Clean Action Button */}
                  <div className="flex pt-1 md:col-span-3 md:justify-end md:pt-0">
                    {proj.git_url && (
                      <a
                        href={proj.git_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-5 font-mono text-xs font-medium text-zinc-200 transition-all duration-200 hover:border-white/30 hover:bg-[#f4f4f0] hover:text-[#07080a] sm:w-auto"
                      >
                        <span>View Source</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
