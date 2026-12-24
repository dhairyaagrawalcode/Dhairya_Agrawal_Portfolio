import React from "react";
import { SOCIAL_LINKS } from "@/lib/constants";

interface FooterProps {
  name: string;
}

export function Footer({ name }: FooterProps) {
  return (
    <footer className="border-t border-zinc-800 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-400 sm:flex-row sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {name} · Newton School of Technology
        </p>

        <div className="flex flex-wrap gap-4">
          {SOCIAL_LINKS.map((soc) => (
            <a
              key={soc.id}
              href={soc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              {soc.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
