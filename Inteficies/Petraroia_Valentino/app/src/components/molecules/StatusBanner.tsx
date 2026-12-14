import { StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '../../theme/tokens';
import { AppButton } from '../atoms/AppButton';
import { AppText } from '../atoms/AppText';

type Props = { message: string; tone?: 'error' | 'info' | 'success'; actionLabel?: string; onAction?: () => void };

export function StatusBanner({ message, tone = 'info', actionLabel, onAction }: Props) {
  const palette = tone === 'error'
    ? { background: colors.errorContainer, foreground: colors.onErrorContainer }
    : tone === 'success'
      ? { background: colors.successContainer, foreground: colors.onSuccessContainer }
      : { background: colors.primaryContainer, foreground: colors.onPrimaryContainer };
  return (
    <View accessibilityRole={tone === 'error' ? 'alert' : 'summary'} style={[styles.container, { backgroundColor: palette.background }]}>
      <AppText variant="bodyMedium" color={palette.foreground} style={styles.message}>{message}</AppText>
      {actionLabel && onAction ? <AppButton label={actionLabel} variant="text" onPress={onAction} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({ container: { borderRadius: radii.sm, padding: spacing.md, gap: spacing.xs }, message: { flexShrink: 1 } });
