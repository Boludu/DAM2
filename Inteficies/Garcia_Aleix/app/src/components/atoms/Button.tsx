// Atom: button with the variants of DESIGN.md. Touch target is at least 48 px.
import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius, spacing, touchTarget } from '../../theme';
import { Text } from './Text';

export type ButtonVariant = 'filled' | 'tonal' | 'outlined' | 'text' | 'danger';

type Props = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
};

const variants: Record<ButtonVariant, { container: ViewStyle; color: string }> = {
  filled: { container: { backgroundColor: colors.primary }, color: colors.onPrimary },
  tonal: { container: { backgroundColor: colors.secondaryContainer }, color: colors.onSecondaryContainer },
  outlined: {
    container: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.outline },
    color: colors.primary,
  },
  text: { container: { backgroundColor: 'transparent', paddingHorizontal: spacing.sm }, color: colors.primary },
  danger: { container: { backgroundColor: colors.error }, color: colors.onError },
};

const MIN_HEIGHT = 40;

export function Button({ label, onPress, variant = 'filled', disabled = false, style }: Props) {
  const v = variants[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={(touchTarget - MIN_HEIGHT) / 2}
      style={({ pressed }) => [styles.base, v.container, disabled && styles.disabled, pressed && styles.pressed, style]}
    >
      <Text variant="label-lg" color={v.color}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: MIN_HEIGHT,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.38 },
  pressed: { opacity: 0.8 },
});
