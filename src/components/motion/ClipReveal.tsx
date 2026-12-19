"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { MOTION_TOKENS, prefersReducedMotion, registerGsap } from "@/lib/motion";

type ClipVariant = "curtain-up" | "curtain-left" | "iris" | "paper-unfold";

interface ClipRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: ClipVariant;
  delay?: number;
  duration?: number;
  /** Also slightly zooms inner content on reveal */
  scaleContent?: boolean;
  trigger?: "scroll" | "mount";
}

const CLIP_FROM: Record<ClipVariant, string> = {
  "curtain-up": "inset(18% 0% 0% 0% round 20px)",
  "curtain-left": "inset(0% 100% 0% 0% round 20px)",
  iris: "circle(12% at 50% 50%)",
  "paper-unfold": "polygon(0% 14%, 100% 0%, 100% 86%, 0% 100%)",
};

const CLIP_TO: Record<ClipVariant, string> = {
  "curtain-up": "inset(0% 0% 0% 0% round 20px)",
  "curtain-left": "inset(0% 0% 0% 0% round 20px)",
  iris: "circle(100% at 50% 50%)",
  "paper-unfold": "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
};

export function ClipReveal({
  children,
  className = "",
  variant = "curtain-up",
  delay = 0,
  duration = MOTION_TOKENS.duration.slow,
  scaleContent = true,
  trigger = "scroll",
}: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ref.current) return;
      registerGsap();

      const el = ref.current;
      const inner = el.firstElementChild as HTMLElement | null;

      const tl = gsap.timeline({
        delay,
        ...(trigger === "scroll"
          ? {
              scrollTrigger: {
                trigger: el,
                start: MOTION_TOKENS.scrollTrigger.start,
                once: true,
              },
            }
          : {}),
      });

      tl.fromTo(
        el,
        {
          clipPath: CLIP_FROM[variant],
          opacity: 0.4,
        },
        {
          clipPath: CLIP_TO[variant],
          opacity: 1,
          duration,
          ease: MOTION_TOKENS.ease.craftExpo,
          clearProps: "clipPath",
        }
      );

      if (scaleContent && inner) {
        tl.fromTo(
          inner,
          { scale: 1.07 },
          {
            scale: 1,
            duration: duration * 1.15,
            ease: MOTION_TOKENS.ease.craft,
            clearProps: "transform",
          },
          0
        );
      }
    },
    { scope: ref, dependencies: [variant, delay, trigger] }
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
