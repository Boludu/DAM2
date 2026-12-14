import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme/tokens';
import { AppText } from '../atoms/AppText';

type Props = { password: string };

export function PasswordRules({ password }: Props) {
  const rules = [
    { label: 'At least 8 characters', valid: password.length >= 8 },
    { label: 'At least one letter', valid: /[A-Za-z]/.test(password) },
    { label: 'At least one number', valid: /\d/.test(password) },
  ];
  return (
    <View accessibilityLabel="Password rules" style={styles.container}>
      <AppText variant="labelLarge">Password rules</AppText>
      {rules.map((rule) => (
        <View key={rule.label} style={styles.row}>
          <AppText variant="bodyMedium" color={rule.valid ? colors.onSuccessContainer : colors.onSurfaceVariant}>{rule.valid ? '✓' : '○'}</AppText>
          <AppText variant="bodySmall" color={rule.valid ? colors.onSuccessContainer : colors.onSurfaceVariant}>{rule.label}</AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: spacing.sm }, row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm } });
