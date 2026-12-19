"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

interface HeroCanvasFieldProps {
  variant?: "sky" | "dark";
  className?: string;
}

interface TrajectoryParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  phase: number;
}

/**
 * Lightweight, 60fps interactive Canvas2D field rendering flowing wealth-trajectory curves
 * and cursor-reactive particles inspired by Three Arrows' directional geometry.
 * Automatically pauses when scrolled out of viewport via IntersectionObserver.
 */
export function HeroCanvasField({
  variant = "sky",
  className = "",
}: HeroCanvasFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let time = 0;

    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false };

    const palette =
      variant === "dark"
        ? ["#fde99b", "#9bd8a9", "#9ed4ef", "#b8caf5"]
        : ["#ffffff", "#fde99b", "#9bd8a9", "#0087ff"];

    const particles: TrajectoryParticle[] = [];

    const initParticles = () => {
      particles.length = 0;
      const count = width < 768 ? 22 : 42;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0.22 + Math.random() * 0.35,
          vy: -0.18 - Math.random() * 0.25,
          size: 1.5 + Math.random() * 2.4,
          alpha: variant === "dark" ? 0.28 + Math.random() * 0.4 : 0.35 + Math.random() * 0.4,
          color: palette[i % palette.length],
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.targetX = e.clientX - rect.left;
        pointer.targetY = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    const drawRibbon = (
      baseYRatio: number,
      amplitude: number,
      freq: number,
      speed: number,
      strokeColor: string,
      lineWidth: number
    ) => {
      ctx.beginPath();
      const baseY = height * baseYRatio;
      const step = 28;
      for (let x = -step; x <= width + step; x += step) {
        let wave =
          Math.sin(x * freq + time * speed) * amplitude +
          Math.cos(x * freq * 0.55 - time * speed * 0.7) * (amplitude * 0.45);

        if (pointer.active) {
          const dx = x - pointer.x;
          const dy = baseY + wave - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220) {
            const influence = (1 - dist / 220) * 28;
            wave += dy > 0 ? influence : -influence;
          }
        }

        const y = baseY + wave - (x / Math.max(width, 1)) * (height * 0.14) + height * 0.07;
        if (x === -step) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    const tick = () => {
      rafId = window.requestAnimationFrame(tick);
      if (!isVisible || width === 0 || height === 0) return;

      time += 0.016;

      if (pointer.active) {
        if (pointer.x < -1000) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
        } else {
          pointer.x += (pointer.targetX - pointer.x) * 0.09;
          pointer.y += (pointer.targetY - pointer.y) * 0.09;
        }
      }

      ctx.clearRect(0, 0, width, height);

      // Three flowing directional trajectory curves ("Three Arrows" motif)
      if (variant === "dark") {
        drawRibbon(0.32, 24, 0.0042, 0.7, "rgba(253, 233, 155, 0.14)", 1.3);
        drawRibbon(0.52, 30, 0.0036, 0.55, "rgba(155, 216, 169, 0.13)", 1.4);
        drawRibbon(0.72, 20, 0.0048, 0.85, "rgba(184, 202, 245, 0.12)", 1.2);
      } else {
        drawRibbon(0.28, 22, 0.004, 0.65, "rgba(255, 255, 255, 0.42)", 1.5);
        drawRibbon(0.48, 28, 0.0033, 0.52, "rgba(253, 233, 155, 0.48)", 1.4);
        drawRibbon(0.68, 20, 0.0046, 0.78, "rgba(155, 216, 169, 0.42)", 1.3);
      }

      // Soft cursor glow halo
      if (pointer.active) {
        const grad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          170
        );
        if (variant === "dark") {
          grad.addColorStop(0, "rgba(253, 233, 155, 0.11)");
          grad.addColorStop(1, "rgba(253, 233, 155, 0)");
        } else {
          grad.addColorStop(0, "rgba(255, 255, 255, 0.25)");
          grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 170, 0, Math.PI * 2);
        ctx.fill();
      }

      // Drifting particles + subtle constellation links near pointer
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy + Math.sin(time + p.phase) * 0.14;

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150 && dist > 1) {
            p.x -= (dx / dist) * 0.45;
            p.y -= (dy / dist) * 0.45;
          }
        }

        if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Subtle connecting threads between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 105) {
            ctx.globalAlpha = (1 - d / 105) * (variant === "dark" ? 0.12 : 0.16);
            ctx.strokeStyle = variant === "dark" ? "#9bd8a9" : "#ffffff";
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handlePointerMove);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
