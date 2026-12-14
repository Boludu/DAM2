// Global design tokens, taken from DESIGN.md (Material 3 baseline).
// Components use these values; they never hard-code colours or sizes.

export const colors = {
  primary: '#191FD1',
  onPrimary: '#FFFFFF',
  primaryContainer: '#E0E4FF',
  onPrimaryContainer: '#000A6B',
  secondary: '#625B71',
  onSecondary: '#FFFFFF',
  secondaryContainer: '#E8DEF8',
  onSecondaryContainer: '#4A4458',
  tertiary: '#7D5260',
  onTertiary: '#FFFFFF',
  error: '#B3261E',
  onError: '#FFFFFF',
  errorContainer: '#F9DEDC',
  onErrorContainer: '#8C1D18',
  surface: '#FEF7FF',
  onSurface: '#1D1B20',
  surfaceContainer: '#F3EDF7',
  onSurfaceVariant: '#49454F',
  outline: '#79747E',
  outlineVariant: '#CAC4D0',
} as const;

// Roboto loaded in app/_layout.tsx (only the two weights the design uses).
export const fontFamily = {
  regular: 'Roboto_400Regular',
  medium: 'Roboto_500Medium',
} as const;

export const typography = {
  'headline-lg': { fontFamily: fontFamily.regular, fontSize: 32, lineHeight: 40 },
  'headline-sm': { fontFamily: fontFamily.regular, fontSize: 24, lineHeight: 32 },
  'title-lg': { fontFamily: fontFamily.regular, fontSize: 22, lineHeight: 28 },
  'title-md': { fontFamily: fontFamily.medium, fontSize: 16, lineHeight: 24, letterSpacing: 0.15 },
  'body-lg': { fontFamily: fontFamily.regular, fontSize: 16, lineHeight: 24, letterSpacing: 0.5 },
  'body-md': { fontFamily: fontFamily.regular, fontSize: 14, lineHeight: 20, letterSpacing: 0.25 },
  'body-sm': { fontFamily: fontFamily.regular, fontSize: 12, lineHeight: 16, letterSpacing: 0.4 },
  'label-lg': { fontFamily: fontFamily.medium, fontSize: 14, lineHeight: 20, letterSpacing: 0.1 },
  'label-md': { fontFamily: fontFamily.medium, fontSize: 12, lineHeight: 16, letterSpacing: 0.5 },
} as const;

export type TypographyVariant = keyof typeof typography;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  marginMobile: 16,
} as const;

export const radius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 28,
  full: 9999,
} as const;

// Minimum touch target on mobile (DESIGN.md, Components).
export const touchTarget = 48;
