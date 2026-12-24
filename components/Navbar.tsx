"use client";

import React, { useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { SITE_CONFIG } from "@/data/portfolio";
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

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800 bg-[#0b0b0c]/95">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a href="#about" className="text-sm font-semibold text-white">
          {name}
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-zinc-700 px-3 py-1 text-xs text-zinc-200 hover:border-zinc-500"
          >
            Resume
          </a>
        </nav>

        {/* Right Info / Mobile Button */}
        <div className="flex items-center gap-3">
          <a
            href={`https://codeforces.com/profile/${codeforces.handle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-xs text-zinc-400 hover:text-white sm:inline"
          >
            CF: {codeforces.rating ?? "—"}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded border border-zinc-700 px-2.5 py-1 text-xs text-zinc-200 md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Simple Mobile Menu */}
      {menuOpen && (
        <nav className="border-t border-zinc-800 bg-[#0b0b0c] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-zinc-300 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="text-sm text-yellow-400 hover:underline"
            >
              Resume PDF
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
