/**
 * Project Aurora - Central Constants
 * Color palette, animation timings, routes, and global configuration.
 */

export const COLORS = {
  primary: "#FF4D8D",
  secondary: "#7C3AED",
  accent: "#FFD166",
  background: "#09090B",
  surface: "#18181B",
  surfaceBorder: "rgba(255, 255, 255, 0.08)",
  glassBackground: "rgba(24, 24, 27, 0.65)",
  glassBorder: "rgba(255, 255, 255, 0.12)",
  text: "#FFFFFF",
  muted: "#A1A1AA",
  glowPrimary: "rgba(255, 77, 141, 0.25)",
  glowSecondary: "rgba(124, 58, 237, 0.25)",
} as const;

export const ANIMATION_CONFIG = {
  duration: {
    fast: 0.3,
    medium: 0.6,
    slow: 1.0,
    cinematic: 1.4,
  },
  easing: {
    smooth: [0.25, 0.1, 0.25, 1.0],
    bounce: [0.34, 1.56, 0.64, 1],
    apple: [0.16, 1, 0.3, 1],
    outExpo: [0.19, 1, 0.22, 1],
  },
} as const;

export const APP_ROUTES = {
  home: "/",
  admin: "/admin",
} as const;

export const APP_SETTINGS = {
  title: "Project Aurora — A Living Digital Memory",
  description: "An interactive storytelling experience built with love.",
  anniversaryDate: "2026-08-07",
  birthdayDate: "2026-08-22",
} as const;
