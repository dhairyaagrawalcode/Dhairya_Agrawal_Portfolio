"use client";

import React, { useEffect } from "react";
import type { EnrichedProject } from "./ProjectsSection";

interface ProjectDetailModalProps {
  project: EnrichedProject | null;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-zinc-700 bg-[#121214] p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-yellow-400">
              {project.resolvedCategory}
            </p>
            <h3 className="mt-1 text-2xl font-bold text-white">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300 hover:border-zinc-500"
          >
            Close
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-zinc-300">
          <div>
            <h4 className="font-semibold text-white">Problem</h4>
            <p className="mt-1">{project.resolvedProblem}</p>
          </div>
          <div>
            <h4 className="font-semibold text-white">What I Built</h4>
            <p className="mt-1">{project.resolvedBuilt}</p>
          </div>
          <div>
            <h4 className="font-semibold text-white">Outcome</h4>
            <p className="mt-1">{project.resolvedOutcome}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.resolvedTech.map((tech) => (
            <span
              key={tech}
              className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          {project.resolvedLiveUrl && (
            <a
              href={project.resolvedLiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-yellow-400 px-4 py-2 text-sm font-medium text-black hover:bg-yellow-300"
            >
              Live Demo
            </a>
          )}
          {project.git_url && (
            <a
              href={project.git_url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-500"
            >
              Source Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
