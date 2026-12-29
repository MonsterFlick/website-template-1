/**
 * Motion & Physics Tokens
 * Combines SoWeBuild Motion Design Tokens v2.0 with Emil Kowalski's UI easing standards.
 */

export const LENIS_CONFIG = {
  duration: 1.15,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: "vertical" as const,
  gestureOrientation: "vertical" as const,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 1.8,
  autoRaf: false, // Driven by gsap.ticker for frame-locked ScrollTrigger sync
} as const;

export const MOTION_DURATION = {
  instant: 0.15,
  fast: 0.24,
  base: 0.45,
  slow: 0.8,
  cinematic: 1.15,
} as const;

export const MOTION_STAGGER = {
  tight: 0.04,
  base: 0.07,
  relaxed: 0.12,
} as const;

export const GSAP_EASINGS = {
  micro: "power2.out",
  ui: "power3.out",
  reveal: "expo.out",
  cinematic: "power4.out",
  inOut: "power3.inOut",
} as const;

export const MOTION_SPRINGS = {
  /** Snappy micro-interactions for filter pills & icons */
  icon: { type: "spring" as const, stiffness: 380, damping: 26, mass: 0.8 },
  /** Tactile cards, drawers, and buttons */
  ui: { type: "spring" as const, stiffness: 280, damping: 28, mass: 0.9 },
  /** Gentle modal & layout transitions */
  soft: { type: "spring" as const, stiffness: 180, damping: 24, mass: 1.0 },
} as const;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
