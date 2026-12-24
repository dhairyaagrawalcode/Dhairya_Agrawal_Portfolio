"use client";

import React, { useState } from "react";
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

  return {
    ...project,
    resolvedCategory: project.category || note?.category || "Web App",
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
  const [selectedProject, setSelectedProject] =
    useState<EnrichedProject | null>(null);

  const enriched = projects.map(enrichProject);

  return (
    <section id="projects" className="border-b border-zinc-800 py-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-yellow-400">
            Projects
          </p>
          <h2 className="mt-1 text-3xl font-bold text-white">
            Selected Projects
          </h2>
        </div>
        <a
          href="https://github.com/dhairyaagrawalcode"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-zinc-400 underline hover:text-white"
        >
          GitHub Profile
        </a>
      </div>

      {enriched.length === 0 ? (
        <p className="text-sm text-zinc-400">No projects added yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {enriched.map((project, index) => (
            <div
              key={project.id ?? index}
              onClick={() => setSelectedProject(project)}
              className="flex cursor-pointer flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/50 p-5 hover:border-zinc-600"
            >
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-400">
                  {project.resolvedCategory}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-300">
                  {project.resolvedTagline}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.resolvedTech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-4 text-sm">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="text-yellow-400 hover:underline"
                >
                  View Details
                </button>
                {project.resolvedLiveUrl && (
                  <a
                    href={project.resolvedLiveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-zinc-300 hover:text-white"
                  >
                    Live Demo
                  </a>
                )}
                {project.git_url && (
                  <a
                    href={project.git_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-zinc-300 hover:text-white"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
