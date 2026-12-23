"use client";

/**
 * Custom Editorial Cursor (`components/CustomCursor.tsx`)
 * Renders a subtle ring-and-dot pointer (`mix-blend-difference`) plus contextual
 * micro-labels (`data-cursor-label`) on fine-pointer desktop devices only.
 * Automatically disabled on touch devices and when `prefers-reduced-motion` is set.
 */
import React, { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!finePointer || reducedMotion) return;

    const frame = requestAnimationFrame(() => setEnabled(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const labelEl = labelRef.current;
    if (!dot || !ring || !labelEl) return;

    let visible = false;
    let interactive = false;
    let pressed = false;
    let cursorLabel = "";
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const tick = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${pressed ? 0.65 : 1})`;
      dot.style.opacity = visible ? "1" : "0";

      const ringScale = pressed ? 0.72 : interactive ? 1.5 : 1;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      ring.style.opacity = visible ? (interactive || pressed ? "0.95" : "0.45") : "0";

      labelEl.style.transform = `translate3d(${ringX + 18}px, ${ringY - 18}px, 0)`;
      labelEl.style.opacity = visible && cursorLabel ? "1" : "0";
      if (labelEl.textContent !== cursorLabel) {
        labelEl.textContent = cursorLabel;
      }

      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        ringX = targetX;
        ringY = targetY;
        visible = true;
      }
      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest<HTMLElement>(
        'a, button, input, textarea, [data-cursor="interactive"], [data-cursor-label]',
      );
      interactive = Boolean(interactiveEl);
      cursorLabel = interactiveEl?.getAttribute("data-cursor-label") || "";
    };

    const onDown = () => {
      pressed = true;
    };

    const onUp = () => {
      pressed = false;
    };

    const onLeave = () => {
      visible = false;
      pressed = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[120] h-1.5 w-1.5 rounded-full bg-[#fffaeb] opacity-0 mix-blend-difference transition-[opacity] duration-150 will-change-transform"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[119] h-7 w-7 rounded-full border border-[#fffaeb]/85 opacity-0 mix-blend-difference transition-[opacity] duration-200 will-change-transform"
      />
      <div
        ref={labelRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[121] bg-[#ffd900] px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-[#070707] opacity-0 transition-opacity duration-150 will-change-transform"
      />
    </>
  );
}
