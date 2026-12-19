"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { isTouchDevice, prefersReducedMotion } from "@/lib/motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum tilt degrees on X/Y axes */
  maxTilt?: number;
  /** Dark surface uses subtle gold/sky spotlight */
  dark?: boolean;
  /** Optional cursor pill text on hover */
  cursorLabel?: string;
  /** Enable inner spotlight glare */
  glare?: boolean;
}

/**
 * 3D perspective interactive card with GSAP quickTo tilt and CSS-variable spotlight glare.
 * Zero React state updates during pointer movement.
 */
export function TiltCard({
  children,
  className = "",
  maxTilt = 6,
  dark = false,
  cursorLabel,
  glare = true,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || prefersReducedMotion() || isTouchDevice()) return;

    const rxTo = gsap.quickTo(el, "rotateX", { duration: 0.45, ease: "power3.out" });
    const ryTo = gsap.quickTo(el, "rotateY", { duration: 0.45, ease: "power3.out" });

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotY = (px - 0.5) * maxTilt * 2;
      const rotX = (0.5 - py) * maxTilt * 2;

      rxTo(rotX);
      ryTo(rotY);

      el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    };

    const handleLeave = () => {
      rxTo(0);
      ryTo(0);
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [maxTilt]);

  return (
    <div style={{ perspective: "1000px" }} className="h-full">
      <div
        ref={cardRef}
        data-cursor={cursorLabel ? "pill" : undefined}
        data-cursor-label={cursorLabel}
        className={`tal-tilt-card h-full ${className}`}
      >
        {glare && (
          <div
            aria-hidden="true"
            className={`tal-tilt-glare ${dark ? "tal-tilt-glare-dark" : ""}`}
          />
        )}
        {children}
      </div>
    </div>
  );
}
