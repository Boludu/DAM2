// Molecule: error or info banner. Optional children hold an action button.
import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '../../theme';
import { Text } from '../atoms/Text';

type Props = {
  variant?: 'error' | 'info';
  message: string;
  children?: ReactNode;
};

export function Banner({ variant = 'error', message, children }: Props) {
  const isError = variant === 'error';
  return (
    <View
      accessibilityRole={isError ? 'alert' : 'none'}
      style={[styles.banner, { backgroundColor: isError ? colors.errorContainer : colors.primaryContainer }]}
    >
      <Text variant="body-md" color={isError ? colors.onErrorContainer : colors.onPrimaryContainer}>
        {message}
      </Text>
      {children ? <View style={styles.actions}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: radius.sm,
    padding: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  actions: { alignSelf: 'flex-start' },
});
