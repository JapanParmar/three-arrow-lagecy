"use client";

import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import type React from "react";

type SupportedTag = "div" | "h1" | "h2" | "h3" | "p" | "article" | "section" | "span";

const MOTION_TAGS: Record<SupportedTag, React.ElementType> = {
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  article: motion.article,
  section: motion.section,
  span: motion.span,
};

export interface TimelineContentProps<T extends HTMLElement = HTMLDivElement> {
  children?: React.ReactNode;
  animationNum: number;
  className?: string;
  timelineRef: React.RefObject<T | null>;
  as?: SupportedTag;
  customVariants?: Variants;
  once?: boolean;
}

const defaultSequenceVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -16,
    filter: "blur(8px)",
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: i * 0.16,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export function TimelineContent<T extends HTMLElement = HTMLDivElement>({
  children,
  animationNum,
  timelineRef,
  className,
  as = "div",
  customVariants,
  once = true,
}: TimelineContentProps<T>) {
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(timelineRef, {
    once,
    amount: 0.15,
  });

  const MotionTag = MOTION_TAGS[as] || motion.div;
  const sequenceVariants = customVariants || defaultSequenceVariants;

  if (prefersReducedMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  return (
    <MotionTag
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={animationNum}
      variants={sequenceVariants}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
