import { fontFamily, typography } from './tokens';

export const textStyles = {
  headlineLarge: { ...typography.headlineLarge, fontFamily },
  headlineSmall: { ...typography.headlineSmall, fontFamily },
  titleLarge: { ...typography.titleLarge, fontFamily },
  titleMedium: { ...typography.titleMedium, fontFamily },
  bodyLarge: { ...typography.bodyLarge, fontFamily },
  bodyMedium: { ...typography.bodyMedium, fontFamily },
  bodySmall: { ...typography.bodySmall, fontFamily },
  labelLarge: { ...typography.labelLarge, fontFamily },
  labelMedium: { ...typography.labelMedium, fontFamily },
} as const;

export type TextVariant = keyof typeof textStyles;
