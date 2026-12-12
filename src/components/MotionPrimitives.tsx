"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";

export function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[250] bg-gradient-to-r from-[#0b6e27] via-[#0087ff] to-[#ff4500] pointer-events-none"
    />
  );
}

interface HeroEntranceProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
}

export function HeroEntrance({
  children,
  className = "",
  delay = 0,
  y = 26,
  blur = true,
}: HeroEntranceProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        scale: 0.97,
        ...(blur ? { filter: "blur(8px)" } : {}),
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        ...(blur ? { filter: "blur(0px)" } : {}),
      }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggerGroup({
  children,
  className = "",
  stagger = 0.09,
}: StaggerGroupProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
}

export function StaggerItem({
  children,
  className = "",
  hoverLift = false,
}: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 28, scale: 0.95, filter: "blur(4px)" },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
      whileHover={
        hoverLift
          ? {
              y: -6,
              scale: 1.015,
              transition: { type: "spring", stiffness: 360, damping: 24 },
            }
          : undefined
      }
      whileTap={hoverLift ? { scale: 0.985 } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FloatingAmbient({
  children,
  className = "",
  duration = 5.5,
  amplitude = 8,
}: {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  amplitude?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{
        y: [-amplitude, amplitude, -amplitude],
        rotate: [-0.8, 0.8, -0.8],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxLayer({
  children,
  className = "",
  offset = 32,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

export function HeroParallaxStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [24, 0, -28]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.97, 1, 0.985]);
  const rotateX = useTransform(scrollYProgress, [0, 0.45, 1], [4, 0, -2]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} style={{ perspective: 1200 }} className={className}>
      <motion.div style={{ y, scale, rotateX }}>{children}</motion.div>
    </div>
  );
}

export function AmbientHeroOrbs() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        animate={{
          x: [0, 36, -18, 0],
          y: [0, -24, 18, 0],
          scale: [1, 1.08, 0.95, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-20 w-[420px] h-[420px] rounded-full bg-[#fde99b]/35 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -32, 22, 0],
          y: [0, 28, -16, 0],
          scale: [1, 0.94, 1.07, 1],
        }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-28 -right-24 w-[460px] h-[460px] rounded-full bg-[#9bd8a9]/35 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, 20, -24, 0],
          y: [0, 18, -22, 0],
        }}
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/3 w-[360px] h-[360px] rounded-full bg-[#ffffff]/30 blur-3xl"
      />
    </div>
  );
}
