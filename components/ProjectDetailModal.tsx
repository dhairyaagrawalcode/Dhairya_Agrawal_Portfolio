"use client";

// Native <dialog> popup for each project's case study 

/**
 * Project Case-Study Modal (`components/ProjectDetailModal.tsx`)
 * Accessible native `<dialog>` overlay presenting each project's Problem Solved,
 * What I Built, Result & Outcome, tech stack, and Live Demo / GitHub actions.
 * Supports animated open/close, Prev/Next keyboard (`ArrowLeft`/`ArrowRight`)
 * browsing, `Escape`/backdrop dismissal, and non-jumping background scroll lock.
 */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { ActionBar } from "./ActionBar";
import { useSound } from "./SoundProvider";
import type { EnrichedProject } from "./ProjectsSection";

interface ProjectDetailModalProps {
  project: EnrichedProject | null;
  indexLabel: string;
  categoryLabel: string;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}

export function ProjectDetailModal({
  project,
  indexLabel,
  categoryLabel,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onClose,
}: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [renderedProject, setRenderedProject] =
    useState<EnrichedProject | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const closingRef = useRef(false);
  const { playClick, playModalClose } = useSound();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      closingRef.current = false;
      const frame = requestAnimationFrame(() => {
        setRenderedProject(project);
        if (!dialog.open) {
          dialog.showModal();
        }
        setIsVisible(true);
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [project]);

  const requestAnimatedClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    playModalClose();
    setIsVisible(false);
  }, [playModalClose]);

  const finishClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.returnValue = "";
      dialog.close();
    }
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setRenderedProject(null);
    closingRef.current = false;
    onClose();
  }, [onClose]);

  // Lock background scroll WITHOUT changing window.scrollY
  useEffect(() => {
    if (!renderedProject) return;

    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const preventBackgroundScroll = (e: WheelEvent | TouchEvent) => {
      const dialog = dialogRef.current;
      if (!dialog) {
        e.preventDefault();
        return;
      }
      const scrollContainer = dialog.querySelector<HTMLElement>(
        "[data-modal-scroll]",
      );
      const target = e.target as Node | null;
      if (!scrollContainer || !target || !scrollContainer.contains(target)) {
        e.preventDefault();
        return;
      }
      if (scrollContainer.scrollHeight <= scrollContainer.clientHeight) {
        e.preventDefault();
      }
    };

    window.addEventListener("wheel", preventBackgroundScroll, { passive: false });
    window.addEventListener("touchmove", preventBackgroundScroll, {
      passive: false,
    });

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      window.removeEventListener("wheel", preventBackgroundScroll);
      window.removeEventListener("touchmove", preventBackgroundScroll);
    };
  }, [renderedProject]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      requestAnimatedClose();
    };

    const handleClose = () => {
      if (!closingRef.current) {
        setIsVisible(false);
        setRenderedProject(null);
        onClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!dialog.open || !isVisible) return;
      if (e.key === "ArrowLeft" && hasPrev) {
        e.preventDefault();
        playClick(0.95);
        onPrev();
      } else if (e.key === "ArrowRight" && hasNext) {
        e.preventDefault();
        playClick(1.1);
        onNext();
      }
    };

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        requestAnimatedClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("cancel", handleCancel);
    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      dialog.removeEventListener("cancel", handleCancel);
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    isVisible,
    hasPrev,
    hasNext,
    onPrev,
    onNext,
    onClose,
    playClick,
    requestAnimatedClose,
  ]);

  const active = project ?? renderedProject;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      className="editorial-dialog"
    >
      <AnimatePresence onExitComplete={finishClose}>
        {isVisible && active && (
          <motion.div
            key="modal-shell"
            initial={{
              opacity: 0,
              y: 34,
              scale: 0.95,
              clipPath: "inset(6% 0% 6% 0%)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              clipPath: "inset(0% 0% 0% 0%)",
            }}
            exit={{
              opacity: 0,
              y: 22,
              scale: 0.965,
              clipPath: "inset(4% 0% 4% 0%)",
            }}
            transition={{
              duration: 0.36,
              ease: [0.22, 1, 0.36, 1],
            }}
            data-modal-scroll
            className="relative flex max-h-[92dvh] flex-col overflow-y-auto overscroll-contain border border-[#ffd900]/[0.24] bg-[#070707] shadow-[0_48px_140px_-24px_rgba(0,0,0,0.98)]"
          >
            {/* Animated Golden Top Accent Sweep */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left" }}
              className="h-[2px] w-full shrink-0 bg-gradient-to-r from-[#ffd900] via-[#ffe666] to-[#fffaeb]"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_60%_60%_at_75%_0%,rgba(255,217,0,0.08),transparent_70%)]"
            />

            {/* Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-dashed border-[#d5d1c7]/[0.16] bg-[#070707]/95 px-6 py-4 backdrop-blur-md sm:px-10">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]">
                <span className="text-[#b4b0a6] tabular-nums">{indexLabel}</span>
                <span className="bg-[#ffd900] px-2 py-0.5 text-[10px] font-semibold text-[#070707]">
                  {categoryLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={requestAnimatedClose}
                aria-label="Close project details"
                className="font-mono text-xs uppercase tracking-[0.18em] text-[#eae6dc] transition-colors hover:text-[#ffd900] cursor-pointer outline-none"
              >
                [ESC] Close
              </button>
            </div>

            {/* Structured Recruiter Case Study Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id ?? active.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{
                  duration: 0.26,
                  delay: 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="space-y-8 px-5 py-7 sm:px-10 sm:py-10"
              >
                {/* Optional Screenshot Preview */}
                {active.resolvedImageUrl && (
                  <div className="overflow-hidden border border-[#d5d1c7]/[0.14] bg-[#10100e]">
                    <img
                      src={active.resolvedImageUrl}
                      alt={`${active.title} screenshot`}
                      className="max-h-72 w-full object-cover object-top"
                    />
                  </div>
                )}

                <h1
                  id="project-modal-title"
                  className="text-3xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#fffaeb] sm:text-5xl"
                >
                  {active.title}
                </h1>

                {/* Problem / What I Built / Outcome Breakdown */}
                <div className="grid grid-cols-1 gap-8 border-t border-dashed border-[#d5d1c7]/[0.16] pt-7 md:grid-cols-12">
                  {/* Left: Stack & Metadata */}
                  <dl className="divide-y divide-dashed divide-[#d5d1c7]/[0.14] border-b border-dashed border-[#d5d1c7]/[0.14] font-mono text-xs md:col-span-4 md:self-start">
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="uppercase tracking-[0.16em] text-[#9b978e]">
                        Type
                      </dt>
                      <dd className="uppercase tracking-[0.12em] text-[#fffaeb]">
                        {categoryLabel}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="uppercase tracking-[0.16em] text-[#9b978e]">
                        Year
                      </dt>
                      <dd className="text-[#fffaeb] tabular-nums">
                        {active.year || "2026"}
                      </dd>
                    </div>
                    {active.resolvedTech.length > 0 && (
                      <div className="space-y-2 py-3.5">
                        <dt className="uppercase tracking-[0.16em] text-[#9b978e]">
                          Tech Used
                        </dt>
                        <dd className="flex flex-wrap gap-2 pt-1">
                          {active.resolvedTech.map((tag, i) => (
                            <span
                              key={i}
                              className="bg-[#161512] px-2 py-0.5 text-[11px] uppercase tracking-[0.1em] text-[#eae6dc]"
                            >
                              {tag}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {/* Right: Concrete Proof Sections */}
                  <div className="space-y-6 md:col-span-8">
                    <div className="space-y-1.5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ffd900]">
                        01 / Problem Solved
                      </p>
                      <p className="text-[15px] leading-[1.7] text-[#d5d1c7]">
                        {active.resolvedProblem}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ffd900]">
                        02 / What I Built
                      </p>
                      <p className="text-[15px] leading-[1.7] text-[#d5d1c7]">
                        {active.resolvedBuilt}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ffd900]">
                        03 / Result &amp; Outcome
                      </p>
                      <p className="text-[15px] leading-[1.7] text-[#eae6dc]">
                        {active.resolvedOutcome}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                      {active.resolvedLiveUrl && (
                        <ActionBar
                          href={active.resolvedLiveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="primary"
                          arrow="up-right"
                          icon={
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          }
                          className="flex-1"
                        >
                          Open Live Demo
                        </ActionBar>
                      )}

                      {active.git_url && (
                        <ActionBar
                          href={active.git_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant={active.resolvedLiveUrl ? "default" : "primary"}
                          arrow="up-right"
                          icon={<FiGithub size={14} aria-hidden="true" />}
                          className="flex-1"
                        >
                          View Source Code
                        </ActionBar>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Keyboard Navigation Footer */}
            {(hasPrev || hasNext) && (
              <div className="mt-auto flex items-center justify-between border-t border-dashed border-[#d5d1c7]/[0.16] px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-[#b4b0a6] sm:px-10">
                <button
                  type="button"
                  onClick={() => {
                    playClick(0.95);
                    onPrev();
                  }}
                  disabled={!hasPrev}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#fffaeb] disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer outline-none"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Prev</span>
                </button>

                <span className="hidden text-[#7e7a72] sm:inline">
                  ← → To Browse
                </span>

                <button
                  type="button"
                  onClick={() => {
                    playClick(1.1);
                    onNext();
                  }}
                  disabled={!hasNext}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#fffaeb] disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer outline-none"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
