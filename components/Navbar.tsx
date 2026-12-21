"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS } from "@/lib/constants";
import { SITE_CONFIG } from "@/data/portfolio";
import { getCFRankStyle } from "@/lib/codeforces";
import { SocialIcon } from "./SocialIcon";
import type { CodeforcesData } from "@/types/portfolio";

interface NavbarProps {
  name: string;
  codeforces: CodeforcesData;
}

export function Navbar({ name, codeforces }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const rankStyle = getCFRankStyle(codeforces.rating);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          scrolled
            ? "border-b border-[#eae6dc]/[0.09] bg-[#0a0a09]/90 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          {/* Brand */}
          <a
            href="#about"
            className="flex min-w-0 items-center gap-2.5 text-sm font-medium tracking-[-0.01em] text-[#f4f1ea] transition-colors hover:text-[#ffd900]"
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[#ffd900]"
              aria-hidden="true"
            />
            <span className="truncate">{name}</span>
          </a>

          {/* Primary Nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#9e9a91] transition-colors hover:text-[#f4f1ea]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right action */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={`https://codeforces.com/profile/${codeforces.handle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-[#eae6dc]/[0.14] px-3 py-1.5 text-xs text-[#d8d4ca] transition-colors hover:border-[#eae6dc]/35 hover:text-[#f4f1ea] sm:inline-flex"
            >
              <span className="text-[#9e9a91]">CF</span>
              <span className={`font-medium tabular-nums ${rankStyle.textClass}`}>
                {codeforces.rating ?? "—"}
              </span>
              <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#eae6dc]/[0.14] text-[#f4f1ea] transition-colors hover:border-[#eae6dc]/35 cursor-pointer md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] flex h-dvh w-screen flex-col justify-between overflow-y-auto bg-[#0a0a09]/98 px-6 py-6 backdrop-blur-lg"
          >
            <div className="flex items-center justify-between pb-6">
              <span className="text-sm font-medium text-[#f4f1ea]">{name}</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#eae6dc]/[0.16] text-[#f4f1ea] transition-colors hover:border-[#ffd900] hover:text-[#ffd900] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile menu"
              className="my-auto flex flex-col divide-y divide-[#eae6dc]/[0.1] border-y border-[#eae6dc]/[0.1]"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMenuNavigate(e, link.href)}
                  className="flex items-center justify-between py-5 text-2xl font-medium tracking-[-0.02em] text-[#f4f1ea] transition-colors hover:text-[#ffd900]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#9e9a91]" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#ffd900] px-4 py-2 text-xs font-medium text-[#0a0a09]"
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
                    className="text-[#9e9a91] transition-colors hover:text-[#f4f1ea]"
                  >
                    <SocialIcon id={soc.id} size={15} />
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
