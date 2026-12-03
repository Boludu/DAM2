import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ImagePermissions } from '@/components/permisos/image-permissions';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText type="title" style={styles.heading}>
            Permisos
          </ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.intro}>
            Demostració dels permisos de fotos i càmera.
          </ThemedText>
          <ImagePermissions />
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    padding: Spacing.four,
    gap: Spacing.three,
  },
  heading: {
    alignSelf: 'flex-start',
    fontSize: 34,
    lineHeight: 40,
  },
  intro: {
    alignSelf: 'flex-start',
    marginBottom: Spacing.two,
  },
});
