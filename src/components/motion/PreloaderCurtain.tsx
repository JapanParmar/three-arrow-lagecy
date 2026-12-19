"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";

const SESSION_KEY = "tal_intro_played_v1";

/**
 * Fast, cinematic paper-curtain preloader (~750ms total) with SVG Three Arrows stroke draw.
 * Plays once per session so repeat visits/navigation stay instantaneous.
 */
export function PreloaderCurtain() {
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (prefersReducedMotion()) {
      setDismissed(true);
      return;
    }
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        setDismissed(true);
        return;
      }
      setMounted(true);
    } catch {
      setDismissed(true);
    }
  }, []);

  useGSAP(
    () => {
      if (!mounted || dismissed || !containerRef.current) return;
      const root = containerRef.current;

      const strokes = root.querySelectorAll<SVGPathElement>("[data-arrow-stroke]");
      strokes.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({
        onComplete: () => {
          try {
            window.sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            // ignore storage errors
          }
          setDismissed(true);
        },
      });

      tl.to(strokes, {
        strokeDashoffset: 0,
        duration: 0.42,
        stagger: 0.08,
        ease: "power3.out",
      })
        .fromTo(
          "[data-loader-word]",
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.36, stagger: 0.05, ease: "power3.out" },
          0.12
        )
        .to(
          "[data-loader-content]",
          { y: -18, opacity: 0, duration: 0.24, ease: "power2.in" },
          "+=0.12"
        )
        .to(
          root,
          {
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.55,
            ease: "expo.inOut",
          },
          "-=0.06"
        );
    },
    { scope: containerRef, dependencies: [mounted, dismissed] }
  );

  if (dismissed || !mounted) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[500] flex flex-col items-center justify-center bg-[#030302] text-[#fff3e7] pointer-events-none select-none"
    >
      <div data-loader-content className="flex flex-col items-center gap-4 px-6 text-center">
        {/* Stylized Three Arrows Vector Crest */}
        <svg
          width="58"
          height="58"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          <path
            data-arrow-stroke
            d="M14 48L28 16M28 16L20 20M28 16L33 24"
            stroke="#9bd8a9"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-arrow-stroke
            d="M28 50L42 14M42 14L34 18M42 14L47 22"
            stroke="#fde99b"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            data-arrow-stroke
            d="M42 52L54 22M54 22L46 25M54 22L58 30"
            stroke="#9ed4ef"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className="overflow-hidden">
          <div className="flex items-center gap-2 font-serif-display text-2xl sm:text-3xl tracking-tight text-[#ffffff]">
            {["Three", "Arrows", "Legacy"].map((w) => (
              <span key={w} data-loader-word className="inline-block">
                {w}
              </span>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <p
            data-loader-word
            className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#fde99b]"
          >
            Three Directions • One Vision
          </p>
        </div>
      </div>
    </div>
  );
}
