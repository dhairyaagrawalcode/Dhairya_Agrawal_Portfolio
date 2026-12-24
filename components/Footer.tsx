"use client";

/**
 * Site Footer (`components/Footer.tsx`)
 * Minimal colophon displaying copyright year, college graduation window,
 * external social links, and a scroll-linked monumental watermark signature.
 */
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SOCIAL_LINKS } from "@/lib/constants";

interface FooterProps {
  name: string;
}

export function Footer({ name }: FooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const wordmarkX = useTransform(scrollYProgress, [0, 1], ["-4%", "2%"]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.75, 1], [0.02, 0.09, 0.14]);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-dashed border-[#d5d1c7]/[0.12] bg-[#070707] pt-12 pb-10 sm:pt-14 sm:pb-8"
    >
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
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

      {/* Scroll-linked monumental signature watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative mt-8 select-none overflow-hidden px-2 sm:mt-10"
      >
        <motion.p
          style={{ x: wordmarkX, opacity: wordmarkOpacity }}
          className="whitespace-nowrap text-center font-serif text-[clamp(3.25rem,13.5vw,12rem)] italic leading-[0.82] tracking-[-0.03em] text-[#ffd900] will-change-transform"
        >
          {name}
        </motion.p>
      </div>
    </footer>
  );
}
