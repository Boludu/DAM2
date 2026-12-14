// Atom: outlined text field. The label is drawn by FormField (molecule).
import { forwardRef } from 'react';
import { StyleSheet, TextInput as RNTextInput, TextInputInstance, TextInputProps } from 'react-native';
import { colors, radius, spacing, touchTarget } from '../../theme';

type Props = TextInputProps & {
  invalid?: boolean;
  readOnly?: boolean;
};

export const TextInput = forwardRef<TextInputInstance, Props>(function TextInput(
  { invalid = false, readOnly = false, style, ...rest },
  ref,
) {
  return (
    <RNTextInput
      ref={ref}
      editable={!readOnly}
      placeholderTextColor={colors.onSurfaceVariant}
      style={[styles.input, readOnly ? styles.readOnly : null, invalid ? styles.invalid : null, style]}
      {...rest}
    />
  );
});

const styles = StyleSheet.create({
  input: {
    minHeight: 56,
    paddingHorizontal: spacing.md,
    borderRadius: radius.xs,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.surface,
    color: colors.onSurface,
    fontFamily: 'Roboto_400Regular',
    fontSize: 16,
    lineHeight: 24,
    minWidth: touchTarget,
  },
  readOnly: { backgroundColor: colors.surfaceContainer },
  invalid: { borderColor: colors.error, borderWidth: 2 },
});
