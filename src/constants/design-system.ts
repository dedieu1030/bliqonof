// Design System Constants - 4pt Grid System
export const SPACING = {
  // 4pt Grid System
  xs: 4,    // 4pt
  sm: 8,    // 8pt
  md: 12,   // 12pt
  lg: 16,   // 16pt
  xl: 20,   // 20pt
  '2xl': 24, // 24pt
  '3xl': 28, // 28pt
  '4xl': 32, // 32pt
  '5xl': 36, // 36pt
  '6xl': 40, // 40pt
  '7xl': 48, // 48pt
  '8xl': 64, // 64pt
  '9xl': 80, // 80pt
  '10xl': 96, // 96pt
} as const;

// Typography System
export const TYPOGRAPHY = {
  // Headlines
  headline: {
    '4xl': {
      fontSize: 32,
      lineHeight: 40,
      letterSpacing: -0.02, // -2%
      fontWeight: '600' as const,
    },
    '3xl': {
      fontSize: 28,
      lineHeight: 36,
      letterSpacing: -0.02, // -2%
      fontWeight: '600' as const,
    },
    '2xl': {
      fontSize: 24,
      lineHeight: 32,
      letterSpacing: -0.02, // -2%
      fontWeight: '600' as const,
    },
    xl: {
      fontSize: 20,
      lineHeight: 28,
      letterSpacing: -0.01, // -1%
      fontWeight: '600' as const,
    },
    lg: {
      fontSize: 18,
      lineHeight: 26,
      letterSpacing: -0.01, // -1%
      fontWeight: '600' as const,
    },
    base: {
      fontSize: 16,
      lineHeight: 24,
      letterSpacing: -0.01, // -1%
      fontWeight: '600' as const,
    },
  },
  // Body Text
  body: {
    lg: {
      fontSize: 16,
      lineHeight: 24,
      letterSpacing: 0, // 0%
      fontWeight: '400' as const,
    },
    base: {
      fontSize: 14,
      lineHeight: 20,
      letterSpacing: 0, // 0%
      fontWeight: '400' as const,
    },
  },
  // Labels & Captions
  label: {
    base: {
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0.01, // +1%
      fontWeight: '500' as const,
    },
    sm: {
      fontSize: 10,
      lineHeight: 14,
      letterSpacing: 0.01, // +1%
      fontWeight: '500' as const,
    },
  },
} as const;

// Color System
export const COLORS = {
  // Neutral Palette
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
  // Primary Blue
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
  // Success Green
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  // Warning Orange
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  // Error Red
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
} as const;

// Border Radius
export const BORDER_RADIUS = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  full: 9999,
} as const;

// Shadows
export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.1,
    shadowRadius: 25,
    elevation: 8,
  },
} as const;

// Layout Constants
export const LAYOUT = {
  // Single Grid Layout (16px padding)
  singleGrid: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  // Dual Grid Layout (6-12px/16px padding)
  dualGrid: {
    paddingHorizontal: {
      tight: 6,
      normal: 12,
      loose: 16,
    },
    paddingVertical: 16,
  },
  // Container max widths
  container: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
} as const;

// Component Sizes
export const COMPONENT_SIZES = {
  button: {
    sm: {
      height: 32,
      paddingHorizontal: 12,
      fontSize: 12,
    },
    md: {
      height: 40,
      paddingHorizontal: 16,
      fontSize: 14,
    },
    lg: {
      height: 48,
      paddingHorizontal: 20,
      fontSize: 16,
    },
  },
  input: {
    sm: {
      height: 32,
      paddingHorizontal: 12,
      fontSize: 12,
    },
    md: {
      height: 40,
      paddingHorizontal: 12,
      fontSize: 14,
    },
    lg: {
      height: 48,
      paddingHorizontal: 16,
      fontSize: 16,
    },
  },
  card: {
    padding: 16,
    borderRadius: 12,
  },
} as const;

// Animation Constants
export const ANIMATIONS = {
  duration: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
  easing: {
    easeInOut: 'ease-in-out',
    easeOut: 'ease-out',
    easeIn: 'ease-in',
  },
} as const;

// Status Colors
export const STATUS_COLORS = {
  success: COLORS.success[500],
  warning: COLORS.warning[500],
  error: COLORS.error[500],
  info: COLORS.primary[500],
} as const;

// User Role Colors
export const ROLE_COLORS = {
  admin: COLORS.error[500],
  manager: COLORS.warning[500],
  operator: COLORS.primary[500],
} as const;

// Movement Type Colors
export const MOVEMENT_COLORS = {
  in: COLORS.success[500],
  out: COLORS.error[500],
  adjustment: COLORS.warning[500],
  transfer: COLORS.primary[500],
} as const;

