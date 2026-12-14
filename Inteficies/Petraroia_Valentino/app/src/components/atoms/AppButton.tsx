import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '../../theme/tokens';
import { AppText } from './AppText';

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'filled' | 'tonal' | 'outlined' | 'text';
  disabled?: boolean;
  loading?: boolean;
  accessibilityLabel?: string;
};

export function AppButton({ label, onPress, variant = 'filled', disabled = false, loading = false, accessibilityLabel }: AppButtonProps) {
  const filled = variant === 'filled';
  const tonal = variant === 'tonal';
  const outlined = variant === 'outlined';
  const backgroundColor = filled ? colors.primary : tonal ? colors.secondaryContainer : colors.surface;
  const foregroundColor = filled ? colors.onPrimary : tonal ? colors.onSecondaryContainer : colors.primary;
  const showBorder = outlined;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        variant === 'text' ? styles.textButton : { backgroundColor },
        showBorder && styles.outlined,
        (disabled || loading) && styles.disabled,
        pressed && !disabled && !loading && styles.pressed,
      ]}
    >
      <View style={styles.content}>
        {loading ? <ActivityIndicator size="small" color={foregroundColor} /> : null}
        <AppText variant="labelLarge" color={foregroundColor}>{label}</AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textButton: { backgroundColor: 'transparent', paddingHorizontal: spacing.md },
  outlined: { borderWidth: 1, borderColor: colors.outline },
  disabled: { opacity: 0.55 },
  pressed: { opacity: 0.82 },
  content: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
});
