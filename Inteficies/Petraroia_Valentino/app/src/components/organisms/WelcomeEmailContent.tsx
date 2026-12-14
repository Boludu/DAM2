import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme/tokens';
import { AppButton } from '../atoms/AppButton';
import { AppText } from '../atoms/AppText';

type Props = { email: string; onOpenLink: () => void; loading?: boolean };

export function WelcomeEmailContent({ email, onOpenLink, loading = false }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.mailMeta}>
        <AppText variant="labelLarge">Club Manager</AppText>
        <AppText variant="bodySmall" color={colors.onSurfaceVariant}>To: {email}</AppText>
      </View>
      <View style={styles.greeting}>
        <AppText variant="bodyLarge">Hello,</AppText>
        <AppText variant="bodyMedium" color={colors.onSurfaceVariant}>Use this one-time link to log in for the first time.</AppText>
        <AppText variant="bodySmall" color={colors.onSurfaceVariant}>This link can only be used once.</AppText>
      </View>
      <AppButton label="Log in to Club Manager" onPress={onOpenLink} loading={loading} />
      <AppText variant="bodySmall" color={colors.onSurfaceVariant} style={styles.footer}>If the button does not work, open the latest email we sent you.</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.lg },
  mailMeta: { paddingBottom: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant, gap: spacing.xs },
  greeting: { gap: spacing.md, paddingVertical: spacing.sm },
  footer: { textAlign: 'center', marginTop: spacing.sm },
});
