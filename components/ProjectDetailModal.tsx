"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { ActionBar } from "./ActionBar";
import { useSound } from "./SoundProvider";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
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
  const [renderedProject, setRenderedProject] = useState<ProjectItem | null>(
    null,
  );
  const [isVisible, setIsVisible] = useState(false);
  const closingRef = useRef(false);
  const { playClick, playModalClose } = useSound();

  // Open dialog smoothly when a project is selected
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
    setRenderedProject(null);
    closingRef.current = false;
    onClose();
  }, [onClose]);

  // Bulletproof background page scroll lock while modal is open (position: fixed prevents wheel/touch scroll)
  useEffect(() => {
    if (!renderedProject) return;

    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyLeft = body.style.left;
    const prevBodyRight = body.style.right;
    const prevBodyWidth = body.style.width;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPaddingRight = body.style.paddingRight;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.left = prevBodyLeft;
      body.style.right = prevBodyRight;
      body.style.width = prevBodyWidth;
      body.style.overflow = prevBodyOverflow;
      body.style.paddingRight = prevBodyPaddingRight;
      window.scrollTo({ top: scrollY, left: 0, behavior: "instant" });
    };
  }, [renderedProject]);

  // Handle native Esc / cancel, backdrop clicks, and ArrowLeft/ArrowRight browsing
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
              duration: 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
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

            {/* Subtle warm studio glow inside modal */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_60%_60%_at_75%_0%,rgba(255,217,0,0.09),transparent_70%)]"
            />
            {/* Top Bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-dashed border-[#d5d1c7]/[0.14] bg-[#070707]/95 px-6 py-5 backdrop-blur-md sm:px-10">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em]">
                <span className="text-[#7e7a72] tabular-nums">{indexLabel}</span>
                <span className="bg-[#ffd900] px-2 py-0.5 font-semibold text-[#070707]">
                  {categoryLabel}
                </span>
              </div>

              <button
                type="button"
                autoFocus
                onClick={requestAnimatedClose}
                aria-label="Close project details"
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#eae6dc] transition-colors hover:text-[#ffd900] cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#fffaeb]"
              >
                [ESC] Close
              </button>
            </div>

            {/* Monumental Title & Asymmetric Two-Column Case Study Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id ?? active.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{
                  duration: 0.28,
                  delay: 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="space-y-8 px-5 py-7 sm:space-y-10 sm:px-10 sm:py-12"
              >
                <motion.h1
                  id="project-modal-title"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.36,
                    delay: 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-3xl font-semibold leading-[1.0] tracking-[-0.04em] text-[#fffaeb] sm:text-5xl lg:text-6xl"
                >
                  {active.title}
                </motion.h1>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.36,
                    delay: 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="grid grid-cols-1 gap-10 border-t border-dashed border-[#d5d1c7]/[0.14] pt-8 md:grid-cols-12"
                >
                  {/* Left Column: Dashed-Rule Metadata Ledger */}
                  <dl className="divide-y divide-dashed divide-[#d5d1c7]/[0.12] border-b border-dashed border-[#d5d1c7]/[0.12] font-mono text-[11px] md:col-span-5">
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="uppercase tracking-[0.18em] text-[#7e7a72]">
                        Discipline
                      </dt>
                      <dd className="uppercase tracking-[0.12em] text-[#eae6dc]">
                        {categoryLabel}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="uppercase tracking-[0.18em] text-[#7e7a72]">
                        Status
                      </dt>
                      <dd className="uppercase tracking-[0.12em] text-[#eae6dc]">
                        Shipped · AC
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="uppercase tracking-[0.18em] text-[#7e7a72]">
                        Year
                      </dt>
                      <dd className="text-[#eae6dc] tabular-nums">
                        {active.year || "2026"}
                      </dd>
                    </div>
                    {Array.isArray(active.tech) && active.tech.length > 0 && (
                      <div className="space-y-2 py-3.5">
                        <dt className="uppercase tracking-[0.18em] text-[#7e7a72]">
                          Stack
                        </dt>
                        <dd className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.1em] text-[#d5d1c7]">
                          {active.tech.map((tag, i) => (
                            <span key={i}>{tag}</span>
                          ))}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {/* Right Column: Editorial Description & Sharp Action Bars */}
                  <div className="flex flex-col justify-between gap-8 md:col-span-7">
                    <p className="text-[15px] leading-[1.78] text-[#d5d1c7]/90 sm:text-base">
                      {active.description}
                    </p>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      {active.git_url && (
                        <ActionBar
                          href={active.git_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="primary"
                          arrow="up-right"
                          icon={<FiGithub size={14} aria-hidden="true" />}
                          className="flex-1"
                        >
                          Inspect Source
                        </ActionBar>
                      )}

                      {active.live_url && (
                        <ActionBar
                          href={active.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          arrow="up-right"
                          icon={
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          }
                          className="flex-1"
                        >
                          Launch Live
                        </ActionBar>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* 3-Slot Editorial Keyboard Navigation Footer */}
            {(hasPrev || hasNext) && (
              <div className="mt-auto flex items-center justify-between border-t border-dashed border-[#d5d1c7]/[0.14] px-6 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7e7a72] sm:px-10">
                <button
                  type="button"
                  onClick={() => {
                    playClick(0.95);
                    onPrev();
                  }}
                  disabled={!hasPrev}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#fffaeb] disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
                >
                  <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                  <span>Prev</span>
                </button>

                <span className="hidden text-[#4c4a44] sm:inline">
                  ← → To Browse
                </span>

                <button
                  type="button"
                  onClick={() => {
                    playClick(1.1);
                    onNext();
                  }}
                  disabled={!hasNext}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#fffaeb] disabled:cursor-not-allowed disabled:opacity-30 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}
