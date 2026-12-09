import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ImagePermissions } from '@/components/permisos/image-permissions';
import { ImageProcessing } from '@/components/permisos/image-processing';
import { AudioPermissions } from '@/components/permisos/audio-permissions';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';

export default function HomeScreen() {
  const [original, setOriginal] = useState<ImagePicker.ImagePickerAsset | null>(null);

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
          <ImagePermissions onImageSelected={setOriginal} />
          {original && <ImageProcessing key={original.uri} original={original} />}
          <AudioPermissions />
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
