"use client";

import React, { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";
import { getCFRankStyle } from "@/lib/codeforces";
import { SocialIcon } from "./SocialIcon";
import type { CodeforcesData } from "@/types/portfolio";

interface NavbarProps {
  name: string;
  codeforces: CodeforcesData;
}

export function Navbar({ name, codeforces }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const rankStyle = getCFRankStyle(codeforces.rating);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  // Lock body scroll & handle Escape when full-screen menu is open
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

    // Wait briefly so body overflow unlocks before smooth scrolling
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
      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#07080a]/80 backdrop-blur-xl">
        {/* Hairline scroll-driven progress indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress, transformOrigin: "left" }}
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-400 via-blue-400 to-zinc-100"
        />

        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a
            href="#about"
            className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-[#f4f4f0] transition-opacity hover:opacity-85"
          >
            <span
              className="flex shrink-0 items-end gap-[2.5px] rounded-md border border-white/[0.09] bg-white/[0.03] px-2 py-1.5"
              aria-hidden="true"
            >
              <span className="h-2.5 w-[2.5px] rounded-xs bg-amber-400" />
              <span className="h-4 w-[2.5px] rounded-xs bg-blue-500" />
              <span className="h-3 w-[2.5px] rounded-xs bg-red-500" />
            </span>
            <span className="truncate font-medium tracking-tight">{name}</span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 font-mono text-xs text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-[#f4f4f0]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={`https://codeforces.com/profile/${codeforces.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] transition-colors hover:border-white/[0.22] hover:bg-white/[0.07]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className={`font-semibold ${rankStyle.textClass}`}>
                {codeforces.rating ?? "CF"}
              </span>
              <span className="text-zinc-500">{codeforces.rank}</span>
              <ArrowUpRight className="h-3 w-3 text-zinc-500" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-nav-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.09] hover:text-white cursor-pointer md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Sliding Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="fullscreen-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] flex h-dvh w-screen flex-col justify-between overflow-y-auto bg-[#07080a] px-6 py-6 sm:px-10 sm:py-8"
          >
            {/* Subtle ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(59,130,246,0.12),transparent_55%)]"
            />

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-5">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex items-end gap-[2.5px] rounded-md border border-white/[0.09] bg-white/[0.03] px-2 py-1.5"
                  aria-hidden="true"
                >
                  <span className="h-2.5 w-[2.5px] rounded-xs bg-amber-400" />
                  <span className="h-4 w-[2.5px] rounded-xs bg-blue-500" />
                  <span className="h-3 w-[2.5px] rounded-xs bg-red-500" />
                </span>
                <span className="text-sm font-medium text-[#f4f4f0]">
                  {name}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.05] text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.1] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Center Full-Screen Editorial Links */}
            <nav
              aria-label="Full screen menu"
              className="relative z-10 my-auto flex flex-col gap-2 py-8"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMenuNavigate(e, link.href)}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.08 + idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-baseline justify-between border-b border-white/[0.06] py-3.5 transition-colors hover:border-white/[0.2]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="text-3xl font-medium tracking-tight text-[#f4f4f0] transition-transform duration-200 group-hover:translate-x-1.5 sm:text-4xl">
                      {link.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 text-zinc-600 transition-colors group-hover:text-zinc-200"
                    aria-hidden="true"
                  />
                </motion.a>
              ))}
            </nav>

            {/* Bottom Live CF Status & Socials */}
            <div className="relative z-10 space-y-4 border-t border-white/[0.08] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="text-zinc-500">Codeforces</span>
                <a
                  href={`https://codeforces.com/profile/${codeforces.handle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-200"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span className={`font-semibold ${rankStyle.textClass}`}>
                    {codeforces.rating ?? "CF"}
                  </span>
                  <span className="text-zinc-500">· {codeforces.rank}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.name}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100"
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
