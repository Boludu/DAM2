import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { spacing } from '../theme/tokens';
import { AppButton } from '../components/atoms/AppButton';
import { AppText } from '../components/atoms/AppText';

type Props = { onStory1: () => void; onStory2: () => void };

export function AppHomeScreen({ onStory1, onStory2 }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <AppText variant="headlineSmall">Club Manager</AppText>
        <AppButton label="Story 1" onPress={onStory1} />
        <AppButton label="Story 2" onPress={onStory2} variant="tonal" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ safeArea: { flex: 1, justifyContent: 'center', padding: spacing.md }, container: { width: '100%', maxWidth: 480, alignSelf: 'center', gap: spacing.md } });
