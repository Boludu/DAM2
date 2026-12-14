import { Pressable, StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme/tokens';
import { AppText } from '../atoms/AppText';

type Props = { title: string; onBack: () => void };

export function ScreenHeader({ title, onBack }: Props) {
  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        onPress={onBack}
        hitSlop={8}
        style={styles.backButton}
      >
        <AppText variant="titleLarge" style={styles.arrow}>‹</AppText>
      </Pressable>
      <AppText variant="titleMedium" style={styles.title}>{title}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  backButton: { width: 40, height: 48, justifyContent: 'center' },
  arrow: { fontSize: 32, color: colors.onSurface },
  title: { flex: 1 },
});
