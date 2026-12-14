import type { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../../theme/tokens';
import { AppText } from '../atoms/AppText';

type Props = PropsWithChildren;

export function DashboardTemplate({ children }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topBar}><AppText variant="titleMedium" color={colors.primary}>Club Manager</AppText><AppText variant="labelMedium" color={colors.onSurfaceVariant}>DASHBOARD</AppText></View>
      <View style={styles.content}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ safeArea: { flex: 1, backgroundColor: colors.surface }, topBar: { minHeight: 60, paddingHorizontal: spacing.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: colors.outlineVariant }, content: { flex: 1, padding: spacing.md } });
