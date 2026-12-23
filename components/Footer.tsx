/**
 * Site Footer (`components/Footer.tsx`)
 * Minimal colophon displaying copyright year, college graduation window,
 * and external social links in vertical scroll mode.
 */
import React from "react";
import { SOCIAL_LINKS } from "@/lib/constants";

interface FooterProps {
  name: string;
}

export function Footer({ name }: FooterProps) {
  return (
    <footer className="border-t border-dashed border-[#d5d1c7]/[0.12] bg-[#070707] py-12 pb-28 sm:pb-24">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#7e7a72] tabular-nums">
          <span>
            &copy; {new Date().getFullYear()} {name}
          </span>
          <span className="text-[#4c4a44]">/</span>
          <span className="text-[#4c4a44]">NST · 2026–2030</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em]">
          {SOCIAL_LINKS.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7e7a72] transition-colors hover:text-[#fffaeb]"
            >
              {soc.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
