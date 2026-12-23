"use client";

/**
 * Sound Toggle Control (`components/SoundToggle.tsx`)
 * Compact desktop perimeter button with an animated 4-bar equalizer indicator
 * allowing visitors to opt in/out of synthesized UI sound effects.
 */
import React from "react";
import { useSound } from "./SoundProvider";

interface SoundToggleProps {
  className?: string;
}

export function SoundToggle({ className = "" }: SoundToggleProps) {
  const { enabled, toggle } = useSound();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={enabled ? "Mute sound effects" : "Enable sound effects"}
      className={`group inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7e7a72] transition-colors hover:text-[#fffaeb] cursor-pointer ${className}`}
    >
      <span>Sound</span>
      <span className="flex h-3.5 items-center gap-[2px]" aria-hidden="true">
        {[0, 1, 2, 3].map((bar) => (
          <span
            key={bar}
            className={`w-[1.5px] transition-all duration-300 ${
              enabled
                ? "sound-wave-bar bg-[#ffd900]"
                : "h-[2px] bg-[#4c4a44]"
            }`}
            style={
              enabled ? { animationDelay: `${bar * 120}ms` } : undefined
            }
          />
        ))}
      </span>
      <span className={enabled ? "text-[#eae6dc]" : "text-[#4c4a44]"}>
        {enabled ? "On" : "Off"}
      </span>
    </button>
  );
}
