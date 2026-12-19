"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/**
 * Registers GSAP core plugins once on the client.
 * Safe to call repeatedly across components.
 */
export function registerGsap() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.config({
    nullTargetWarn: false,
  });
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
  registered = true;
}

/**
 * Craft-inspired editorial motion tokens for Three Arrows Legacy.
 * Consistent easing curves, durations, and stagger cadences across GSAP and Motion.
 */
export const MOTION_TOKENS = {
  ease: {
    // Smooth editorial deceleration (equivalent to cubic-bezier(0.22, 1, 0.36, 1))
    craft: "power3.out",
    craftExpo: "expo.out",
    craftInOut: "power3.inOut",
    // Tactile spring-like overshoot for micro-interactions
    backSoft: "back.out(1.35)",
    // Motion library tuple
    cubic: [0.22, 1, 0.36, 1] as const,
  },
  duration: {
    micro: 0.24,
    fast: 0.42,
    base: 0.68,
    slow: 0.95,
    hero: 1.05,
  },
  stagger: {
    chars: 0.018,
    words: 0.045,
    lines: 0.09,
    cards: 0.085,
  },
  scrollTrigger: {
    start: "top 86%",
    startEarly: "top 92%",
    once: true,
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: coarse)").matches ||
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0
  );
}
