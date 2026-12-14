import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '../../theme/tokens';
import { ScreenHeader } from '../molecules/ScreenHeader';

type Props = PropsWithChildren<{ title?: string; onBack?: () => void }>;

export function StoryPageTemplate({ title, onBack, children }: Props) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {onBack ? <ScreenHeader title={title ?? ''} onBack={onBack} /> : title ? <ScreenHeader title={title} onBack={() => undefined} /> : null}
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.content}>
        <View style={styles.inner}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.surface },
  content: { flexGrow: 1, paddingHorizontal: spacing.md, paddingBottom: spacing.xl },
  inner: { flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center', gap: spacing.lg },
});
