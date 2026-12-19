"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { isTouchDevice, prefersReducedMotion } from "@/lib/motion";

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  /** Pull strength (default 0.28) */
  strength?: number;
  /** Cursor label hint if desired */
  cursorLabel?: string;
}

/**
 * Physics-driven GSAP quickTo magnetic attraction wrapper.
 * Automatically disables on touch devices and reduced-motion preferences.
 */
export function Magnetic({
  children,
  className = "",
  strength = 0.28,
  cursorLabel,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || isTouchDevice()) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      const offsetX = (relX - rect.width / 2) * strength;
      const offsetY = (relY - rect.height / 2) * strength;

      xTo(offsetX);
      yTo(offsetY);

      el.style.setProperty("--btn-x", `${(relX / rect.width) * 100}%`);
      el.style.setProperty("--btn-y", `${(relY / rect.height) * 100}%`);
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [strength]);

  return (
    <div
      ref={ref}
      data-cursor={cursorLabel ? "pill" : "magnetic"}
      data-cursor-label={cursorLabel}
      className={`inline-flex will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
