"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useMemo, useRef } from "react";
import { MOTION_TOKENS, prefersReducedMotion, registerGsap } from "@/lib/motion";

type SupportedHeadingTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "blockquote" | "div";

interface SplitTextProps {
  text: string;
  as?: SupportedHeadingTag;
  className?: string;
  /** "words" masks each word cleanly; "chars" reveals character-by-character */
  mode?: "words" | "chars";
  /** "mount" runs immediately (for hero); "scroll" triggers via ScrollTrigger */
  trigger?: "mount" | "scroll";
  delay?: number;
  stagger?: number;
  duration?: number;
  /** Optional words to style in italic serif or accent color */
  highlightWords?: string[];
  highlightClassName?: string;
}

export function SplitText({
  text,
  as: Tag = "h2",
  className = "",
  mode = "words",
  trigger = "scroll",
  delay = 0,
  stagger,
  duration = MOTION_TOKENS.duration.base,
  highlightWords = [],
  highlightClassName = "italic text-[#030302]",
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement>(null);

  const tokens = useMemo(() => {
    const words = text.split(/\s+/).filter(Boolean);
    return words.map((word) => {
      const clean = word.replace(/[.,!?;:'"()—–]/g, "").toLowerCase();
      const isHighlighted = highlightWords.some((hw) => hw.toLowerCase() === clean);
      return {
        word,
        isHighlighted,
        chars: Array.from(word),
      };
    });
  }, [text, highlightWords]);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !containerRef.current) return;
      registerGsap();

      const targets = containerRef.current.querySelectorAll<HTMLElement>("[data-split-unit]");
      if (!targets.length) return;

      const resolvedStagger =
        stagger ??
        (mode === "chars" ? MOTION_TOKENS.stagger.chars : MOTION_TOKENS.stagger.words);

      const animVars: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        rotateX: 0,
        duration,
        delay,
        stagger: resolvedStagger,
        ease: MOTION_TOKENS.ease.craftExpo,
        clearProps: "transform,will-change",
      };

      if (trigger === "scroll") {
        animVars.scrollTrigger = {
          trigger: containerRef.current,
          start: MOTION_TOKENS.scrollTrigger.start,
          once: true,
        };
      }

      gsap.fromTo(
        targets,
        {
          yPercent: 112,
          opacity: 0,
          rotateX: -18,
        },
        animVars
      );
    },
    { scope: containerRef, dependencies: [text, mode, trigger, delay] }
  );

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      aria-label={text}
      className={className}
    >
      {tokens.map((item, wIdx) => (
        <React.Fragment key={`${item.word}-${wIdx}`}>
          <span
            aria-hidden="true"
            className={`inline-block overflow-hidden align-bottom py-[0.06em] -my-[0.06em] ${
              item.isHighlighted ? highlightClassName : ""
            }`}
            style={{ perspective: "600px" }}
          >
            {mode === "words" ? (
              <span
                data-split-unit
                className="inline-block will-change-transform origin-bottom"
              >
                {item.word}
              </span>
            ) : (
              item.chars.map((char, cIdx) => (
                <span
                  key={`${wIdx}-${cIdx}`}
                  data-split-unit
                  className="inline-block will-change-transform origin-bottom"
                >
                  {char}
                </span>
              ))
            )}
          </span>
          {wIdx < tokens.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </Tag>
  );
}
