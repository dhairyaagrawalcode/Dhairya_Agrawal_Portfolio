import React from "react";
import { SOCIAL_LINKS } from "@/lib/constants";
import { SocialIcon } from "./SocialIcon";

interface FooterProps {
  name: string;
}

export function Footer({ name }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.07] bg-[#07080a] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <p className="text-xs text-zinc-500">
          &copy; {new Date().getFullYear()} {name}. All rights reserved.
        </p>

        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={soc.name}
              className="text-zinc-500 transition-colors hover:text-zinc-200"
            >
              <SocialIcon id={soc.id} size={15} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
