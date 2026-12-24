"use client";

// Handles Vertical (default) vs Horizontal (desktop) layout modes

/**
 * Dual-Mode Layout Stage (`components/HorizontalStage.tsx`)
 * Orchestrates Vertical (default, mobile/tablet + optional desktop) and
 * Horizontal Exhibition (optional desktop mode) scrolling. In Horizontal mode,
 * maps native vertical scroll progress through a damped Framer Motion spring
 * to translate a 6-panel 100vw track sideways without breaking native scroll inertia.
 */
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { EditorialDivider } from "./EditorialDivider";
import { useSound } from "./SoundProvider";

export interface ChapterMeta {
  id: string;
  index: string;
  label: string;
}

export const PORTFOLIO_CHAPTERS: ChapterMeta[] = [
  { id: "about", index: "00", label: "Intro" },
  { id: "projects", index: "01", label: "Projects" },
  { id: "submissions", index: "02", label: "Codeforces" },
  { id: "background", index: "03", label: "Skills" },
  { id: "chronicle", index: "04", label: "About" },
  { id: "contact", index: "05", label: "Contact" },
];

export type LayoutMode = "horizontal" | "vertical";

interface HorizontalNavContextValue {
  isDesktop: boolean;
  isHorizontal: boolean;
  layoutMode: LayoutMode;
  activeChapter: number;
  toggleLayoutMode: () => void;
  scrollToChapter: (idOrIndex: string | number) => void;
}

const HorizontalNavContext = createContext<HorizontalNavContextValue>({
  isDesktop: false,
  isHorizontal: false,
  layoutMode: "vertical",
  activeChapter: 0,
  toggleLayoutMode: () => {},
  scrollToChapter: () => {},
});

export function useHorizontalNav() {
  return useContext(HorizontalNavContext);
}

/**
 * Dedicated mounted-only-when-horizontal exhibition component.
 * Because it mounts cleanly with trackRef always present, Framer Motion's
 * useScroll({ target: trackRef }) is 100% bound on first paint and after mode switches.
 */
function HorizontalExhibition({
  panels,
  activeChapter,
  setActiveChapter,
  onRegisterScroller,
}: {
  panels: { id: string; content: React.ReactNode }[];
  activeChapter: number;
  setActiveChapter: React.Dispatch<React.SetStateAction<number>>;
  onRegisterScroller: (fn: (idx: number) => void) => void;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { playClick, playHover } = useSound();
  const panelCount = panels.length;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 62,
    damping: 22,
    mass: 0.48,
    restDelta: 0.0001,
  });

  const x = useTransform(
    smoothProgress,
    [0, 1],
    ["0vw", `-${(panelCount - 1) * 100}vw`],
  );

  const watermarkX = useTransform(
    smoothProgress,
    [0, 1],
    ["0vw", `-${(panelCount - 1) * 32}vw`],
  );

  // Reset cleanly to 00 Hero whenever HorizontalExhibition mounts
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    smoothProgress.jump(0);
    setActiveChapter(0);
  }, [smoothProgress, setActiveChapter]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      panelCount - 1,
      Math.max(0, Math.round(latest * (panelCount - 1))),
    );
    setActiveChapter(idx);
  });

  const scrollToIndex = useCallback(
    (targetIdx: number) => {
      const clamped = Math.min(panelCount - 1, Math.max(0, targetIdx));
      const trackEl = trackRef.current;
      const maxScroll = trackEl
        ? Math.max(trackEl.offsetHeight - window.innerHeight, 1)
        : Math.max(
            document.documentElement.scrollHeight - window.innerHeight,
            1,
          );
      const trackTop = trackEl
        ? trackEl.getBoundingClientRect().top + window.scrollY
        : 0;
      const targetY = Math.round(
        trackTop + (clamped / Math.max(panelCount - 1, 1)) * maxScroll,
      );

      // Ensure overflow is never stuck locked
      if (document.body.style.overflow === "hidden") {
        document.body.style.overflow = "";
      }
      if (document.documentElement.style.overflow === "hidden") {
        document.documentElement.style.overflow = "";
      }

      setActiveChapter(clamped);
      window.scrollTo({ top: targetY, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = targetY;
    },
    [panelCount, setActiveChapter],
  );

  useEffect(() => {
    onRegisterScroller(scrollToIndex);
  }, [onRegisterScroller, scrollToIndex]);

  // Keyboard ArrowLeft / ArrowRight navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName;
      if (
        activeTag === "INPUT" ||
        activeTag === "TEXTAREA" ||
        document.querySelector("dialog[open]")
      ) {
        return;
      }
      if (e.key === "ArrowRight" && activeChapter < panelCount - 1) {
        e.preventDefault();
        playClick(1.08);
        scrollToIndex(activeChapter + 1);
      } else if (e.key === "ArrowLeft" && activeChapter > 0) {
        e.preventDefault();
        playClick(0.95);
        scrollToIndex(activeChapter - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeChapter, panelCount, scrollToIndex, playClick]);

  // Native horizontal trackpad swipes (deltaX)
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (document.querySelector("dialog[open]")) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault();
        window.scrollBy({ top: e.deltaX * 1.15, behavior: "instant" });
      }
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  // Intercept in-page hash anchor clicks so #projects / #contact glide horizontally
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const idx = panels.findIndex((p) => p.id === href.slice(1));
      if (idx !== -1) {
        e.preventDefault();
        scrollToIndex(idx);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [panels, scrollToIndex]);

  return (
    <>
      <motion.div
        ref={trackRef}
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        style={{ height: `${panelCount * 155}vh` }}
        className="relative z-10 w-full"
      >
        <div className="sticky top-0 h-dvh w-screen overflow-hidden">
          {/* Textured engraved parallax chapter numerals */}
          <motion.div
            aria-hidden="true"
            style={{ x: watermarkX }}
            className="pointer-events-none absolute inset-0 z-0 flex items-center select-none will-change-transform"
          >
            {PORTFOLIO_CHAPTERS.map((ch) => (
              <div
                key={ch.id}
                className="flex h-full w-[42vw] shrink-0 items-center justify-center"
              >
                <span className="watermark-textured font-mono text-[22vw] font-bold leading-none tracking-[-0.06em]">
                  {ch.index}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Horizontal Sliding Gallery Track */}
          <motion.div
            style={{ x }}
            className="relative z-10 flex h-full w-max will-change-transform"
          >
            {panels.map((panel, idx) => (
              <div
                key={panel.id}
                className="horizontal-panel relative flex h-dvh w-screen shrink-0 flex-col justify-center overflow-y-auto px-12 pt-20 pb-20 xl:px-20"
              >
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-20 bottom-20 left-0 w-px bg-gradient-to-b from-transparent via-[#ffd900]/20 to-transparent"
                  />
                )}
                <div className="mx-auto w-full max-w-6xl">{panel.content}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Sleek Borderless Bottom Chapter Bar with generous hit area */}
      <nav
        aria-label="Gallery chapters"
        className="fixed inset-x-0 bottom-4 z-50 mx-auto hidden max-w-2xl flex-col items-center gap-2 px-6 lg:flex xl:max-w-3xl"
      >
        <div className="flex w-full items-center justify-between gap-2">
          {PORTFOLIO_CHAPTERS.map((ch, idx) => {
            const isActive = activeChapter === idx;
            return (
              <button
                key={ch.id}
                type="button"
                onMouseEnter={() => playHover(0.95 + idx * 0.05)}
                onClick={() => {
                  playClick(1.05);
                  scrollToIndex(idx);
                }}
                className={`group flex items-center gap-1.5 px-2 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer outline-none ${
                  isActive
                    ? "font-semibold text-[#ffd900]"
                    : "text-[#a6a298] hover:text-[#fffaeb]"
                }`}
              >
                <span className="tabular-nums">{ch.index}</span>
                <span>{ch.label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative h-[2px] w-full bg-[#d5d1c7]/[0.2]">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "left" }}
            className="h-full w-full bg-gradient-to-r from-[#ffd900] via-[#ffe666] to-[#fffaeb] shadow-[0_0_12px_rgba(255,217,0,0.45)]"
          />
        </div>
      </nav>
    </>
  );
}

export function HorizontalStageProvider({
  panels,
  header,
  footer,
}: {
  panels: { id: string; content: React.ReactNode }[];
  header: React.ReactNode;
  footer: React.ReactNode;
}) {
  const [isDesktop, setIsDesktop] = useState(false);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("vertical");
  const [switchingTo, setSwitchingTo] = useState<LayoutMode | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const horizontalScrollerRef = useRef<((idx: number) => void) | null>(null);
  const switchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { playModalOpen } = useSound();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const isHorizontal = isDesktop && layoutMode === "horizontal";

  const registerScroller = useCallback((fn: (idx: number) => void) => {
    horizontalScrollerRef.current = fn;
  }, []);

  const scrollToChapter = useCallback(
    (idOrIndex: string | number) => {
      const targetIdx =
        typeof idOrIndex === "number"
          ? idOrIndex
          : panels.findIndex((p) => p.id === idOrIndex.replace(/^#/, ""));

      if (targetIdx < 0) return;

      if (isHorizontal && horizontalScrollerRef.current) {
        horizontalScrollerRef.current(targetIdx);
      } else {
        const id = panels[targetIdx]?.id;
        if (!id) return;
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    [isHorizontal, panels],
  );

  const toggleLayoutMode = useCallback(() => {
    if (!isDesktop || switchingTo) return;
    const next: LayoutMode =
      layoutMode === "horizontal" ? "vertical" : "horizontal";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      setActiveChapter(0);
      setLayoutMode(next);
      return;
    }

    playModalOpen();
    setSwitchingTo(next);

    if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
    if (clearTimerRef.current) clearTimeout(clearTimerRef.current);

    switchTimerRef.current = setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      setActiveChapter(0);
      setLayoutMode(next);
    }, 200);

    clearTimerRef.current = setTimeout(() => {
      setSwitchingTo(null);
    }, 520);
  }, [isDesktop, layoutMode, switchingTo, playModalOpen]);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
      if (clearTimerRef.current) clearTimeout(clearTimerRef.current);
    };
  }, []);

  return (
    <HorizontalNavContext.Provider
      value={{
        isDesktop,
        isHorizontal,
        layoutMode,
        activeChapter,
        toggleLayoutMode,
        scrollToChapter,
      }}
    >
      {header}

      {isHorizontal ? (
        <HorizontalExhibition
          key="horizontal-exhibition"
          panels={panels}
          activeChapter={activeChapter}
          setActiveChapter={setActiveChapter}
          onRegisterScroller={registerScroller}
        />
      ) : (
        <motion.div
          key="vertical-mode"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex min-h-screen flex-col"
        >
          <main className="flex-1 pt-16">
            {panels.map((panel, idx) => (
              <React.Fragment key={panel.id}>
                {idx > 1 && <EditorialDivider />}
                <div>{panel.content}</div>
              </React.Fragment>
            ))}
          </main>
          {footer}
        </motion.div>
      )}

      {/* Cinematic Mode-Switch Shutter Transition */}
      <AnimatePresence>
        {switchingTo && (
          <motion.div
            key="mode-transition-veil"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#070707]/92 backdrop-blur-md"
          >
            {switchingTo === "horizontal" ? (
              <motion.div
                initial={{ scaleX: 0, opacity: 0.4 }}
                animate={{ scaleX: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="mb-5 h-[2px] w-48 bg-gradient-to-r from-[#ffd900] via-[#ffe666] to-[#fffaeb]"
              />
            ) : (
              <motion.div
                initial={{ scaleY: 0, opacity: 0.4 }}
                animate={{ scaleY: 1, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "top" }}
                className="mb-5 h-16 w-[2px] bg-gradient-to-b from-[#ffd900] via-[#ffe666] to-[#fffaeb]"
              />
            )}

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#ffd900]"
            >
              {switchingTo === "horizontal"
                ? "// Horizontal Exhibition"
                : "// Vertical Chronicle"}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </HorizontalNavContext.Provider>
  );
}
