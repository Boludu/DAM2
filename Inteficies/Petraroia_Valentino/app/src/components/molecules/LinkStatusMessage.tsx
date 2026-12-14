import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme/tokens';
import { AppText } from '../atoms/AppText';

type Props = { title: string; message: string; supportEmail?: string };

export function LinkStatusMessage({ title, message, supportEmail }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.icon}><AppText variant="titleLarge" color={colors.onPrimaryContainer}>!</AppText></View>
      <AppText variant="headlineSmall">{title}</AppText>
      {message ? <AppText variant="bodyMedium" color={colors.onSurfaceVariant}>{message}</AppText> : null}
      {supportEmail ? <AppText variant="bodyMedium" color={colors.primary}>{supportEmail}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({ container: { alignItems: 'center', gap: spacing.md }, icon: { width: 48, height: 48, borderRadius: 24, backgroundColor: colors.primaryContainer, alignItems: 'center', justifyContent: 'center' } });
