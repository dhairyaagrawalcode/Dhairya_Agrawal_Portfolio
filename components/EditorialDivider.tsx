"use client";

/**
 * Self-Drawing Section Divider (`components/EditorialDivider.tsx`)
 * Horizontal golden-to-bone hairline that animates left-to-right (`scaleX: 0 -> 1`)
 * once as it enters the viewport in vertical scroll mode.
 */
import React from "react";
import { motion } from "framer-motion";

interface EditorialDividerProps {
  className?: string;
}

export function EditorialDivider({ className = "" }: EditorialDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto flex max-w-6xl items-center px-5 sm:px-8 ${className}`}
    >
      <motion.span
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="h-1.5 w-1.5 shrink-0 bg-[#ffd900]"
      />
      <div className="relative h-px flex-1 overflow-hidden bg-[#d5d1c7]/[0.08]">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "left" }}
          className="h-full w-full bg-gradient-to-r from-[#ffd900]/70 via-[#d5d1c7]/25 to-transparent"
        />
      </div>
    </div>
  );
}
