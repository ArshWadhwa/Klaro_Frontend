/**
 * Motion and Design Tokens Configuration - Klaro Blue Theme
 * All durations, eases, colors, and thresholds exported as constants for easy tuning.
 */

export const MOTION_CONFIG = {
  colors: {
    bg: '#0A0A0C',
    textWhite: '#FFFFFF',
    textMuted: 'rgba(255, 255, 255, 0.60)',
    // Klaro Electric & Ocean Blue Theme
    bluePrimary: '#2563EB',
    blueAccent: '#38BDF8',
    blueGlow: '#60A5FA',
    cyanAccent: '#22D3EE',
    glassBg: 'rgba(15, 23, 42, 0.65)',
    glassBorder: 'rgba(56, 189, 248, 0.20)',
    dimBlue: '#1E293B',
    navPillBorder: 'rgba(255, 255, 255, 0.85)',
  },
  timings: {
    // Intro Timeline (seconds)
    intro: {
      screenHold: 0.15,
      logoMorph: 0.3,
      navPillExpand: 0.45,
      navLabelStagger: 0.05,
      headlineResolve: 0.65,
      colorWipe: 0.5,
      heroMediaRise: 0.9,
      staggerSecondary: 0.08,
      toggleKnobSlide: 0.45,
      totalIntro: 2.2,
    },
    // Idle loops
    aiPulseDuration: 2.0,
    floatDuration: 5.0,
    cursorLerpDuration: 0.25,
  },
  eases: {
    expoOut: 'expo.out',
    backOut: 'back.out(1.7)',
    backInOut: 'back.inOut(1.4)',
    power3Out: 'power3.out',
    power2Out: 'power2.out',
    linear: 'none',
  },
  radii: {
    bigMedia: '44px',
    smallMedia: '32px',
    pill: '9999px',
    glassCard: '24px',
  },
  scroll: {
    heroSkewMax: -10,
    heroBlurMax: 4,
    aboutPinEnd: '+=100%',
    statementPinEnd: '+=150%',
  },
} as const;

export type MotionConfig = typeof MOTION_CONFIG;
