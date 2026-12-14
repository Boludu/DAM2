import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../theme/tokens';
import { AppText } from '../atoms/AppText';
import { ProgressIndicator } from '../atoms/ProgressIndicator';

type Props = PropsWithChildren<{ step: number }>;

export function OnboardingTemplate({ step, children }: Props) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.brandBar}><AppText variant="titleMedium" color={colors.primary}>Club Manager</AppText><AppText variant="labelMedium" color={colors.onSurfaceVariant}>SETUP</AppText></View>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <ProgressIndicator currentStep={step} />
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface },
  brandBar: { minHeight: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.md },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: spacing.md, paddingBottom: spacing.xl },
  card: { width: '100%', maxWidth: 480, alignSelf: 'center', padding: spacing.lg, borderRadius: radii.lg, backgroundColor: colors.white, gap: spacing.lg },
});
