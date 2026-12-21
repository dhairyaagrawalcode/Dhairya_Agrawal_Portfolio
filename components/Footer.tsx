import React from "react";
import { ArrowUp } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { SITE_CONFIG } from "@/data/portfolio";

interface FooterProps {
  name: string;
}

export function Footer({ name }: FooterProps) {
  return (
    <footer className="border-t border-[#eae6dc]/[0.09] bg-[#0a0a09] py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <p className="text-xs text-[#9e9a91] tabular-nums">
          &copy; {new Date().getFullYear()} {name} · {SITE_CONFIG.graduationWindow}
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          {SOCIAL_LINKS.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9e9a91] transition-colors hover:text-[#f4f1ea]"
            >
              {soc.name}
            </a>
          ))}

          <a
            href="#about"
            className="inline-flex items-center gap-1 text-[#d8d4ca] transition-colors hover:text-[#ffd900]"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
