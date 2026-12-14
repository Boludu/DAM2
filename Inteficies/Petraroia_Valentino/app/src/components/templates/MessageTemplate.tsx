import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radii, spacing } from '../../theme/tokens';
import { AppText } from '../atoms/AppText';

type Props = PropsWithChildren<{ footer?: React.ReactNode }>;

export function MessageTemplate({ children, footer }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.brandBar}><AppText variant="titleMedium" color={colors.primary}>Club Manager</AppText></View>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>{children}</View>
        {footer ? <View style={styles.footer}>{footer}</View> : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ safeArea: { flex: 1, backgroundColor: colors.surface }, brandBar: { minHeight: 56, justifyContent: 'center', paddingHorizontal: spacing.md }, scrollContent: { flexGrow: 1, justifyContent: 'center', padding: spacing.md, gap: spacing.md }, card: { width: '100%', maxWidth: 480, alignSelf: 'center', padding: spacing.lg, borderRadius: radii.lg, backgroundColor: colors.white, gap: spacing.lg }, footer: { alignSelf: 'center' } });
