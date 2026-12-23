"use client";

/**
 * Interactive Constellation Canvas (`components/AmbientCanvas.tsx`)
 * Desktop-only (`>= 1024px`) HTML5 2D canvas rendering a drifting algorithmic
 * node graph that reacts to pointer proximity, pulls nodes inward when holding
 * pointer down, and spawns expanding golden sonar ripples on click.
 */
import React, { useEffect, useRef, useState } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
}

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: -9999, y: -9999, down: false };
    interface Ripple {
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      alpha: number;
      speed: number;
    }
    const ripples: Ripple[] = [];

    const spawnRipple = (
      x: number,
      y: number,
      maxRadius = 150,
      alpha = 0.36,
      speed = 6.5,
    ) => {
      if (prefersReducedMotion) return;
      ripples.push({ x, y, radius: 6, maxRadius, alpha, speed });
      if (ripples.length > 6) ripples.shift();
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const nodeCount = Math.min(54, Math.max(26, Math.floor(width / 30)));
    const nodes: NodePoint[] = Array.from({ length: nodeCount }, () => {
      const bvx = (Math.random() - 0.5) * 0.32;
      const bvy = (Math.random() - 0.5) * 0.32;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: bvx,
        vy: bvy,
        baseVx: bvx,
        baseVy: bvy,
        radius: Math.random() * 1.4 + 0.7,
      };
    });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw expanding golden sonar ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        const rp = ripples[r];
        rp.radius += rp.speed;
        rp.alpha *= 0.925;
        if (rp.alpha <= 0.008 || rp.radius >= rp.maxRadius) {
          ripples.splice(r, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(255, 217, 0, ${rp.alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          const dxP = pointer.x - n.x;
          const dyP = pointer.y - n.y;
          const pDist = Math.hypot(dxP, dyP);

          if (pointer.down && pDist < 340 && pDist > 6) {
            // Pull particles smoothly toward pointer while holding
            const force = (1 - pDist / 340) * 0.48;
            n.vx += (dxP / pDist) * force;
            n.vy += (dyP / pDist) * force;
          } else if (pDist < 140 && pDist > 1) {
            // Subtle magnetic drift on hover
            const force = (1 - pDist / 140) * 0.04;
            n.vx += (dxP / pDist) * force;
            n.vy += (dyP / pDist) * force;
          }

          // Ease velocity gently back to calm ambient drift
          n.vx = n.vx * 0.94 + n.baseVx * 0.06;
          n.vy = n.vy * 0.94 + n.baseVy * 0.06;

          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.075;
            ctx.strokeStyle = `rgba(213, 209, 199, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // Luminous pointer filaments
        const pDist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        const maxReach = pointer.down ? 290 : 175;
        if (pDist < maxReach) {
          const alpha = (1 - pDist / maxReach) * (pointer.down ? 0.48 : 0.24);
          ctx.strokeStyle = `rgba(255, 217, 0, ${alpha})`;
          ctx.lineWidth = pointer.down ? 1.05 : 0.85;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }

        ctx.fillStyle =
          pDist < maxReach
            ? pointer.down
              ? "rgba(255, 217, 0, 0.85)"
              : "rgba(255, 217, 0, 0.58)"
            : "rgba(213, 209, 199, 0.22)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, pointer.down && pDist < maxReach ? n.radius * 1.35 : n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onPointerDown = (e: PointerEvent) => {
      // Subtle click ripple anywhere on the page
      spawnRipple(e.clientX, e.clientY, 130, 0.28, 5.5);

      // Only activate gravity pull on non-interactive canvas background or hero area
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, dialog")) return;
      pointer.down = true;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };

    const onPointerUp = () => {
      if (pointer.down) {
        // Larger radial kinetic burst on gravity release
        spawnRipple(pointer.x, pointer.y, 260, 0.48, 8.5);
        for (const n of nodes) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 260 && dist > 1) {
            const burst = (1 - dist / 260) * 5.2;
            n.vx += (dx / dist) * burst;
            n.vy += (dy / dist) * burst;
          }
        }
      }
      pointer.down = false;
    };

    const onMouseLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.down = false;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    drawFrame();

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 hidden opacity-80 lg:block"
    />
  );
}
