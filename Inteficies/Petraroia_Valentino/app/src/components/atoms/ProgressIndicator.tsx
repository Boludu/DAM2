import { StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '../../theme/tokens';
import { AppText } from './AppText';

type Props = { currentStep: number; totalSteps?: number };

export function ProgressIndicator({ currentStep, totalSteps = 3 }: Props) {
  return (
    <View accessibilityLabel={`Step ${currentStep} of ${totalSteps}`} style={styles.container}>
      <View style={styles.track}>
        {Array.from({ length: totalSteps }, (_, index) => (
          <View key={index} style={[styles.segment, index < currentStep && styles.active]} />
        ))}
      </View>
      <AppText variant="labelMedium" color={colors.onSurfaceVariant}>Step {currentStep} of {totalSteps}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  track: { flexDirection: 'row', gap: spacing.xs },
  segment: { flex: 1, height: 4, borderRadius: radii.full, backgroundColor: colors.outlineVariant },
  active: { backgroundColor: colors.primary },
});
