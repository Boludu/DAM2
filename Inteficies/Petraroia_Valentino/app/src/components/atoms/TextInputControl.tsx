import { forwardRef } from 'react';
import { StyleSheet, TextInput, type TextInputInstance, type TextInputProps } from 'react-native';
import { colors, radii, spacing } from '../../theme/tokens';
import { textStyles } from '../../theme/typography';

type Props = TextInputProps & {
  invalid?: boolean;
};

export const TextInputControl = forwardRef<TextInputInstance, Props>(function TextInputControl({ invalid = false, editable = true, style, ...props }, ref) {
  return (
    <TextInput
      ref={ref}
      {...props}
      editable={editable}
      accessibilityState={{ disabled: !editable }}
      placeholderTextColor={colors.onSurfaceVariant}
      selectionColor={colors.primary}
      style={[styles.input, !editable && styles.readOnly, invalid && styles.invalid, style]}
    />
  );
});

const styles = StyleSheet.create({
  input: {
    minHeight: 56,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: radii.xs,
    backgroundColor: colors.surface,
    color: colors.onSurface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    ...textStyles.bodyLarge,
  },
  readOnly: { backgroundColor: colors.surfaceContainer, color: colors.onSurfaceVariant },
  invalid: { borderColor: colors.error, borderWidth: 2 },
});
