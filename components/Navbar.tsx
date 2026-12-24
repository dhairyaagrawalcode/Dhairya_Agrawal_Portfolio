"use client";

/**
 * Fixed Top Navigation & Mobile Drawer (`components/Navbar.tsx`)
 * Displays brand identity, section anchor links (in vertical mode), live
 * Codeforces rating badge, desktop Horizontal/Vertical mode toggle, and a
 * full-screen accessible sliding navigation drawer on mobile screens.
 */
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FileText, MoveHorizontal, MoveVertical } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";
import { SITE_CONFIG } from "@/data/portfolio";
import { getCFRankStyle } from "@/lib/codeforces";
import { SocialIcon } from "./SocialIcon";
import { useSound } from "./SoundProvider";
import { useHorizontalNav } from "./HorizontalStage";
import type { CodeforcesData } from "@/types/portfolio";

interface NavbarProps {
  name: string;
  codeforces: CodeforcesData;
  resumeUrl?: string;
}

export function Navbar({
  name,
  codeforces,
  resumeUrl = SITE_CONFIG.resumeUrl,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const rankStyle = getCFRankStyle(codeforces.rating);
  const { playHover, playClick, playModalOpen, playModalClose } = useSound();
  const { isDesktop, isHorizontal, toggleLayoutMode } = useHorizontalNav();

  // Track which vertical section is in view to glide the active navbar underline
  useEffect(() => {
    if (isHorizontal) return;

    const sectionIds = NAV_LINKS.map((l) => l.href.replace(/^#/, ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const heroEl = document.getElementById("about");
    const visibleMap = new Map<string, number>();

    const updateActive = () => {
      // Clear highlight when back at the top Hero section
      if (heroEl && heroEl.getBoundingClientRect().bottom > window.innerHeight * 0.55) {
        setActiveHref(null);
        return;
      }

      let bestId: string | null = null;
      let bestRatio = 0;
      for (const id of sectionIds) {
        const ratio = visibleMap.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }
      if (bestId) setActiveHref(`#${bestId}`);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        }
        updateActive();
      },
      {
        rootMargin: "-20% 0px -35% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    for (const el of elements) observer.observe(el);
    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActive);
    };
  }, [isHorizontal]);

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const handleMenuNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setMenuOpen(false);

    requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (window.history?.replaceState) {
        window.history.replaceState(null, "", href);
      }
    });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* Deep masked frosted vignette so scrolled copy dissolves cleanly */}
        <div
          aria-hidden="true"
          className="chrome-vignette-top pointer-events-none absolute inset-x-0 top-0 h-28"
        />

        {/* Borderless perimeter-pinned top bar */}
        <div className="relative z-10 mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Left Identity */}
          <a
            href="#about"
            className="group flex min-w-0 items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#eae6dc] transition-colors hover:text-[#fffaeb]"
          >
            <span
              className="h-1.5 w-1.5 shrink-0 bg-[#ffd900]"
              aria-hidden="true"
            />
            <span className="truncate">{name}</span>
          </a>

          {/* Center Spread Navigation — shown in vertical mode (tablet + desktop vertical); hidden in desktop horizontal mode */}
          {!isHorizontal && (
            <nav
              aria-label="Primary"
              className="hidden md:flex items-center gap-5 lg:gap-9 xl:gap-12"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => playHover(1.02)}
                    onClick={() => {
                      playClick(1.05);
                      setActiveHref(link.href);
                    }}
                    className={`relative py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-200 lg:text-xs ${
                      isActive
                        ? "text-[#ffd900]"
                        : "text-[#b4b0a6] hover:text-[#fffaeb]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 36,
                        }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#ffd900]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>
          )}

          {/* Right Live Telemetry, Desktop Scroll-Mode Toggle & Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-3.5 sm:gap-5">
            {isDesktop && (
              <button
                type="button"
                onMouseEnter={() => playHover(1.08)}
                onClick={() => {
                  playClick(1.12);
                  toggleLayoutMode();
                }}
                aria-label={
                  isHorizontal
                    ? "Switch to vertical scroll"
                    : "Switch to horizontal scroll"
                }
                title={
                  isHorizontal
                    ? "Switch to vertical scroll"
                    : "Switch to horizontal scroll"
                }
                className="hidden lg:inline-flex items-center gap-2 border border-[#d5d1c7]/[0.16] bg-[#0e0e0d]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#d5d1c7] backdrop-blur-md transition-colors hover:border-[#ffd900]/60 hover:text-[#ffd900] cursor-pointer outline-none"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isHorizontal ? "horiz" : "vert"}
                    initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                    className="inline-flex items-center"
                  >
                    {isHorizontal ? (
                      <MoveHorizontal
                        className="h-3 w-3 text-[#ffd900]"
                        aria-hidden="true"
                      />
                    ) : (
                      <MoveVertical
                        className="h-3 w-3 text-[#ffd900]"
                        aria-hidden="true"
                      />
                    )}
                  </motion.span>
                </AnimatePresence>
                <span>{isHorizontal ? "Horizontal" : "Vertical"}</span>
              </button>
            )}
            <a
              href={`https://codeforces.com/profile/${codeforces.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#b4b0a6] transition-colors hover:text-[#fffaeb]"
            >
              <span className="text-[#7e7a72]">CF</span>
              <span className={`font-semibold tabular-nums ${rankStyle.textClass}`}>
                {codeforces.rating ?? "—"}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => {
                playModalOpen();
                setMenuOpen(true);
              }}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-nav-drawer"
              aria-label="Open navigation menu"
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#eae6dc] transition-colors hover:text-[#fffaeb] cursor-pointer md:hidden"
            >
              [Menu]
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] flex h-dvh w-screen flex-col justify-between overflow-y-auto bg-[#070707]/98 px-6 py-6 backdrop-blur-xl sm:px-10 sm:py-8"
          >
            <div className="flex items-center justify-between pb-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7e7a72]">
                {name}
              </span>

              <button
                type="button"
                onClick={() => {
                  playModalClose();
                  setMenuOpen(false);
                }}
                aria-label="Close navigation menu"
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#eae6dc] transition-colors hover:text-[#ffd900] cursor-pointer"
              >
                [ESC] Close
              </button>
            </div>

            <nav
              aria-label="Full screen menu"
              className="my-auto flex flex-col divide-y divide-dashed divide-[#d5d1c7]/[0.12] border-y border-dashed border-[#d5d1c7]/[0.12]"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMenuNavigate(e, link.href)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{
                    duration: 0.32,
                    delay: 0.05 + idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-baseline justify-between py-5"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-[11px] text-[#7e7a72] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-3xl font-medium tracking-[-0.03em] text-[#eae6dc] transition-transform duration-200 group-hover:translate-x-2 group-hover:text-[#fffaeb] sm:text-4xl">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#4c4a44] transition-colors group-hover:text-[#fffaeb]"
                    aria-hidden="true"
                  />
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 font-mono text-xs uppercase tracking-[0.16em] text-[#b4b0a6]">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#ffd900]/50 bg-[#ffd900]/10 px-3 py-1.5 text-[#ffd900]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>

              <div className="flex items-center gap-4">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.name}
                    className="text-[#7e7a72] transition-colors hover:text-[#fffaeb]"
                  >
                    <SocialIcon id={soc.id} size={14} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
