"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { isTouchDevice, prefersReducedMotion } from "@/lib/motion";

type CursorMode = "default" | "pointer" | "magnetic" | "pill" | "text";

/**
 * Context-sensitive editorial cursor driven by GSAP quickTo.
 * Automatically disabled on touch devices, narrow viewports, or reduced-motion.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (prefersReducedMotion() || isTouchDevice()) return;
    setEnabled(true);
    document.documentElement.classList.add("tal-custom-cursor");

    return () => {
      document.documentElement.classList.remove("tal-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled || !dotRef.current || !ringRef.current) return;

    const dot = dotRef.current;
    const ring = ringRef.current;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.36, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.36, ease: "power3.out" });

    let visible = false;

    const showCursor = () => {
      if (visible) return;
      visible = true;
      gsap.to([dot, ring], { opacity: 1, duration: 0.2 });
    };

    const hideCursor = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 });
    };

    const handleMove = (e: MouseEvent) => {
      showCursor();
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const customEl = target.closest<HTMLElement>("[data-cursor]");
      if (customEl) {
        const cursorType = customEl.dataset.cursor as CursorMode | undefined;
        const customLabel = customEl.dataset.cursorLabel || "";
        if (cursorType === "pill" && customLabel) {
          setMode("pill");
          setLabel(customLabel);
          return;
        }
        if (cursorType === "magnetic") {
          setMode("magnetic");
          setLabel("");
          return;
        }
      }

      if (target.closest("input, textarea, select")) {
        setMode("text");
        setLabel("");
        return;
      }

      if (target.closest("a, button, [role='button'], [role='tab']")) {
        setMode("pointer");
        setLabel("");
        return;
      }

      setMode("default");
      setLabel("");
    };

    const handleDown = () => {
      gsap.to(ring, { scale: 0.85, duration: 0.12, ease: "power2.out" });
    };
    const handleUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.24, ease: "back.out(1.6)" });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", hideCursor);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", hideCursor);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Inner precision dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-[width,height,background-color] duration-200 ${
          mode === "pill" || mode === "magnetic"
            ? "h-1.5 w-1.5 bg-transparent"
            : mode === "text"
            ? "h-5 w-0.5 rounded-none bg-[#030302]"
            : "h-2 w-2 bg-[#030302] ring-1 ring-[#fff3e7]/70"
        }`}
      />

      {/* Outer morphing ring / editorial pill */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full opacity-0 transition-[width,height,background-color,border-color,backdrop-filter] duration-250 ease-out ${
          mode === "pill"
            ? "h-9 px-3.5 bg-[#030302] text-[#fde99b] border border-[#fde99b]/40 shadow-lg"
            : mode === "magnetic"
            ? "h-12 w-12 bg-[#fde99b]/25 border border-[#030302]/40 backdrop-blur-[1px]"
            : mode === "pointer"
            ? "h-10 w-10 bg-[#9bd8a9]/20 border border-[#030302]/45"
            : mode === "text"
            ? "h-0 w-0 border-transparent"
            : "h-8 w-8 border border-[#030302]/35 bg-transparent"
        }`}
      >
        {mode === "pill" && (
          <span
            ref={labelRef}
            className="text-[11px] font-semibold tracking-wide whitespace-nowrap"
          >
            {label}
          </span>
        )}
      </div>
    </>
  );
}
