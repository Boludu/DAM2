import type { PropsWithChildren } from 'react';
import { StyleSheet, Text, type TextProps } from 'react-native';
import { colors, fontFamily } from '../../theme/tokens';
import { textStyles, type TextVariant } from '../../theme/typography';

type AppTextProps = PropsWithChildren<{
  variant?: TextVariant;
  color?: string;
  style?: TextProps['style'];
  accessibilityRole?: TextProps['accessibilityRole'];
  numberOfLines?: number;
}>;

export function AppText({ children, variant = 'bodyMedium', color = colors.onSurface, style, ...props }: AppTextProps) {
  return <Text {...props} style={[styles.base, textStyles[variant], { color }, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  base: { fontFamily, includeFontPadding: false },
});
