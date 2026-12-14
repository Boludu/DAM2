import { StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '../../theme/tokens';
import { AppButton } from '../atoms/AppButton';
import { AppText } from '../atoms/AppText';

type Props = { onAddUsers: () => void };

export function DashboardWelcome({ onAddUsers }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.mark}><AppText variant="headlineSmall" color={colors.onPrimary}>✓</AppText></View>
      <AppText variant="headlineSmall" style={styles.title}>Your club is ready</AppText>
      <AppButton label="Add your first users" onPress={onAddUsers} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: spacing.xl, padding: spacing.lg },
  mark: { width: 72, height: 72, borderRadius: radii.full, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
  title: { textAlign: 'center' },
});
