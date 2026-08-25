/**
 * Project Aurora — Theme Constants
 * Centralized design tokens for the entire application.
 * Never hardcode these values directly in components.
 */

export const THEME = {
  colors: {
    primary: '#FF4D8D',
    secondary: '#7C3AED',
    accent: '#FFD166',
    background: '#09090B',
    surface: '#18181B',
    surfaceElevated: '#27272A',
    text: '#FFFFFF',
    textSecondary: '#E4E4E7',
    muted: '#A1A1AA',
    border: 'rgba(255, 255, 255, 0.08)',
    glass: {
      background: 'rgba(24, 24, 27, 0.65)',
      backgroundHeavy: 'rgba(24, 24, 27, 0.85)',
      border: 'rgba(255, 255, 255, 0.12)',
    },
    glow: {
      primary: 'rgba(255, 77, 141, 0.25)',
      secondary: 'rgba(124, 58, 237, 0.25)',
      accent: 'rgba(255, 209, 102, 0.15)',
    },
  },

  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
    '4xl': '6rem',
    sectionY: '5rem',
    sectionYMobile: '3rem',
    safeAreaBottom: 'env(safe-area-inset-bottom, 0px)',
    safeAreaTop: 'env(safe-area-inset-top, 0px)',
  },

  borderRadius: {
    sm: '0.5rem',
    md: '0.75rem',
    lg: '1rem',
    xl: '1.5rem',
    '2xl': '2rem',
    full: '9999px',
  },

  shadows: {
    sm: '0 2px 8px rgba(0, 0, 0, 0.3)',
    md: '0 4px 16px rgba(0, 0, 0, 0.4)',
    lg: '0 8px 32px rgba(0, 0, 0, 0.5)',
    glow: {
      primary: '0 0 25px rgba(255, 77, 141, 0.45)',
      secondary: '0 0 25px rgba(124, 58, 237, 0.45)',
      accent: '0 0 25px rgba(255, 209, 102, 0.45)',
    },
  },

  blur: {
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '64px',
    ambient: '128px',
  },

  typography: {
    fontFamily: 'var(--font-outfit), system-ui, -apple-system, sans-serif',
    scale: {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
      '2xl': 'text-2xl',
      '3xl': 'text-3xl',
      '4xl': 'text-4xl',
      '5xl': 'text-5xl',
      '6xl': 'text-6xl',
    },
  },

  zIndex: {
    background: -50,
    content: 1,
    overlay: 10,
    navigation: 40,
    modal: 50,
    toast: 60,
    tooltip: 70,
  },

  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  },

  layout: {
    maxContentWidth: '72rem',
    navigationHeight: '4rem',
    navigationHeightMobile: '4rem',
    headerOffset: '5rem',
    minTouchTarget: '44px',
  },
} as const;

/** Theme variants for different sections */
export type ThemeVariant =
  | 'default'
  | 'dark'
  | 'celebration'
  | 'birthday'
  | 'secret'
  | 'dream';
