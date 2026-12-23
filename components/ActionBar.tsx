"use client";

/**
 * Signature Frosted Action Bar (`components/ActionBar.tsx`)
 * Polymorphic CTA component (`<a>` or `<button>`) featuring a sharp 0px-radius
 * left-accented frame, smooth CSS left-to-right fill wipe on hover, Framer Motion
 * magnetic pointer pull, and optional Web Audio hover/click feedback.
 */
import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { useSound } from "./SoundProvider";

type ArrowType = "right" | "up-right" | "down-right" | "none";

interface BaseActionBarProps {
  children: React.ReactNode;
  variant?: "default" | "primary";
  arrow?: ArrowType;
  meta?: string;
  className?: string;
  icon?: React.ReactNode;
}

type ActionBarLinkProps = BaseActionBarProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ActionBarButtonProps = BaseActionBarProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type ActionBarProps = ActionBarLinkProps | ActionBarButtonProps;

function renderArrow(arrow: ArrowType) {
  if (arrow === "none") return null;
  if (arrow === "up-right") {
    return (
      <ArrowUpRight
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out group-hover/bar:translate-x-0.5 group-hover/bar:-translate-y-0.5"
        aria-hidden="true"
      />
    );
  }
  if (arrow === "down-right") {
    return (
      <ArrowDownRight
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out group-hover/bar:translate-x-0.5 group-hover/bar:translate-y-0.5"
        aria-hidden="true"
      />
    );
  }
  return (
    <ArrowRight
      className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out group-hover/bar:translate-x-1"
      aria-hidden="true"
    />
  );
}

export function ActionBar(props: ActionBarProps) {
  const {
    children,
    variant = "default",
    arrow = "right",
    meta,
    className = "",
    icon,
    ...rest
  } = props;

  const { playHover, playClick } = useSound();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 320, damping: 24 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(relX * 7);
    rawY.set(relY * 5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseClass = `group/bar action-bar ${
    variant === "primary" ? "action-bar-primary" : ""
  } inline-flex min-h-11 w-full items-center justify-between gap-5 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#fffaeb] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070707] cursor-pointer`;

  const inner = (
    <>
      <span className="relative z-10 inline-flex min-w-0 items-center gap-2.5">
        {icon && <span className="shrink-0 opacity-80">{icon}</span>}
        <span className="truncate font-medium">{children}</span>
      </span>
      <span className="relative z-10 inline-flex shrink-0 items-center gap-2.5">
        {meta && (
          <span className="hidden text-[10px] tracking-[0.12em] opacity-60 sm:inline tabular-nums">
            {meta}
          </span>
        )}
        {renderArrow(arrow)}
      </span>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { onMouseEnter, onClick, ...linkProps } =
      rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <motion.div
        ref={wrapperRef}
        style={{ x: springX, y: springY }}
        whileTap={{ scale: 0.98 }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`inline-flex ${className}`}
      >
        <a
          href={props.href}
          className={baseClass}
          onMouseEnter={(e) => {
            playHover(variant === "primary" ? 1.08 : 1);
            onMouseEnter?.(e);
          }}
          onClick={(e) => {
            playClick(variant === "primary" ? 1.12 : 1);
            onClick?.(e);
          }}
          {...linkProps}
        >
          {inner}
        </a>
      </motion.div>
    );
  }

  const { onMouseEnter, onClick, ...buttonProps } =
    rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <motion.div
      ref={wrapperRef}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.98 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-flex ${className}`}
    >
      <button
        type={buttonProps.type ?? "button"}
        className={baseClass}
        onMouseEnter={(e) => {
          playHover(variant === "primary" ? 1.08 : 1);
          onMouseEnter?.(e);
        }}
        onClick={(e) => {
          playClick(variant === "primary" ? 1.12 : 1);
          onClick?.(e);
        }}
        {...buttonProps}
      >
        {inner}
      </button>
    </motion.div>
  );
}
