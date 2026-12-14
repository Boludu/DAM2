// Molecule: label + input + helper or error text. The error replaces the helper text (DESIGN.md).
import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme';
import { Text } from '../atoms/Text';

type Props = {
  label: string;
  children: ReactNode;
  helperText?: string;
  errorText?: string;
};

export function FormField({ label, children, helperText, errorText }: Props) {
  return (
    <View style={styles.field}>
      <Text variant="body-sm" color={colors.onSurfaceVariant}>
        {label}
      </Text>
      {children}
      {errorText ? (
        <Text variant="body-sm" color={colors.error} accessibilityLiveRegion="polite">
          {errorText}
        </Text>
      ) : helperText ? (
        <Text variant="body-sm" color={colors.onSurfaceVariant}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs, marginBottom: spacing.md },
});
