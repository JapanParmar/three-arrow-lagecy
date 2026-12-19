"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMemo, useRef } from "react";
import { MOTION_TOKENS, prefersReducedMotion, registerGsap } from "@/lib/motion";

/**
 * Scroll-scrubbed editorial manifesto quote:
 * Each word transitions from muted stone (#bebbba) to crisp ink (#030302)
 * directly synced with scroll progress, paired with an animated SVG calligraphic underline.
 */
export function ScrubbedQuote({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !containerRef.current) return;
      registerGsap();

      const wordEls = containerRef.current.querySelectorAll<HTMLElement>("[data-scrub-word]");
      const underline = containerRef.current.querySelector<SVGPathElement>("[data-scrub-line]");

      if (wordEls.length) {
        gsap.fromTo(
          wordEls,
          { color: "#bebbba", opacity: 0.48 },
          {
            color: "#030302",
            opacity: 1,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 82%",
              end: "bottom 55%",
              scrub: 0.6,
            },
          }
        );
      }

      if (underline) {
        const len = underline.getTotalLength();
        gsap.set(underline, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(underline, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 50%",
            scrub: 0.6,
          },
        });
      }
    },
    { scope: containerRef, dependencies: [text] }
  );

  return (
    <div ref={containerRef} className="relative">
      <blockquote className={className}>
        &ldquo;
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} data-scrub-word className="inline-block">
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
        &rdquo;
      </blockquote>

      {/* Subtle SVG calligraphic stroke under the quote */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 14"
        fill="none"
        className="mx-auto mt-4 h-3 w-48 sm:w-64 overflow-visible"
      >
        <path
          data-scrub-line
          d="M4 9C88 2 224 2 316 8"
          stroke="#0087ff"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Scroll-linked methodology track that draws an interactive progress spine
 * across the 4 wealth stages as the user scrolls.
 */
export function MethodologyTrack({
  steps,
}: {
  steps: Array<{
    step: string;
    tint: string;
    title: string;
    desc: string;
  }>;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !trackRef.current) return;
      registerGsap();

      const progressLine = trackRef.current.querySelector<HTMLElement>("[data-method-progress]");
      const cards = trackRef.current.querySelectorAll<HTMLElement>("[data-method-card]");

      if (progressLine) {
        gsap.fromTo(
          progressLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 76%",
              end: "bottom 58%",
              scrub: 0.5,
            },
          }
        );
      }

      if (cards.length) {
        gsap.fromTo(
          cards,
          {
            opacity: 0,
            y: 36,
            rotateX: 10,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: MOTION_TOKENS.duration.base,
            stagger: 0.12,
            ease: MOTION_TOKENS.ease.craftExpo,
            clearProps: "transform",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    },
    { scope: trackRef }
  );

  return (
    <div ref={trackRef} className="relative" style={{ perspective: "1000px" }}>
      {/* Desktop horizontal scrubbed progress rail */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-[2px] bg-[#e1e1e1] z-0"
      >
        <div
          data-method-progress
          className="h-full w-full origin-left bg-gradient-to-r from-[#9bd8a9] via-[#fde99b] to-[#0087ff]"
        />
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map((item, idx) => (
          <div
            key={item.step}
            data-method-card
            className="group rounded-[20px] border border-[#e1e1e1] bg-[#ffffff] p-6 shadow-[var(--shadow-md-2)] hover:shadow-[var(--shadow-xl)] hover:-translate-y-1.5 craft-transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full ${item.tint} px-3 py-1 text-xs font-semibold text-[#030302] transition-transform duration-300 group-hover:scale-105`}
                >
                  {item.step}
                </span>
                <span className="font-mono text-xs font-bold text-[#bebbba] group-hover:text-[#030302] transition-colors">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#030302]">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#41413f]">{item.desc}</p>
            </div>

            <div className="mt-5 pt-3 border-t border-[#efefef] flex items-center gap-2 text-[11px] font-semibold text-[#41413f]">
              <span
                className={`h-2 w-2 rounded-full ${
                  idx === 0
                    ? "bg-[#0b6e27]"
                    : idx === 1
                    ? "bg-[#d97706]"
                    : idx === 2
                    ? "bg-[#0087ff]"
                    : "bg-[#030302]"
                }`}
              />
              <span>Stage {idx + 1} of 4</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Fans out background collage swatches and applies differential parallax depth
 * to the 3 Pillar Showcase cards on scroll.
 */
export function PillarParallaxDeck({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const deckRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !deckRef.current) return;
      registerGsap();

      const cards = deckRef.current.querySelectorAll<HTMLElement>("[data-pillar-card]");
      const swatches = deckRef.current.querySelectorAll<HTMLElement>("[data-pillar-swatch]");

      if (cards.length) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 42, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: MOTION_TOKENS.duration.base,
            stagger: 0.11,
            ease: MOTION_TOKENS.ease.craftExpo,
            clearProps: "transform",
            scrollTrigger: {
              trigger: deckRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );

        // Middle card floats slightly higher on desktop scroll
        const mm = gsap.matchMedia();
        mm.add("(min-width: 768px)", () => {
          if (cards[1]) {
            gsap.fromTo(
              cards[1],
              { y: 22 },
              {
                y: -22,
                ease: "none",
                scrollTrigger: {
                  trigger: deckRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          }
        });
      }

      if (swatches.length) {
        swatches.forEach((swatch, i) => {
          gsap.fromTo(
            swatch,
            { rotate: i % 2 === 0 ? -4 : 3, y: 12 },
            {
              rotate: i % 2 === 0 ? 1.5 : -2,
              y: -10,
              ease: "none",
              scrollTrigger: {
                trigger: deckRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        });
      }
    },
    { scope: deckRef }
  );

  return (
    <div ref={deckRef} className={className}>
      {children}
    </div>
  );
}
