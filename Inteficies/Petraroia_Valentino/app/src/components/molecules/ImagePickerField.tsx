import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { Alert, StyleSheet, View } from 'react-native';
import type { LogoFile } from '../../types/onboarding';
import { colors, spacing } from '../../theme/tokens';
import { AppButton } from '../atoms/AppButton';
import { AppText } from '../atoms/AppText';
import { InlineErrorText } from '../atoms/InlineErrorText';
import { LogoPreview } from '../atoms/LogoPreview';

type Props = { label: string; value: LogoFile | null; onSelect: (file: LogoFile | null) => void; error?: string };

export function ImagePickerField({ label, value, onSelect, error }: Props) {
  const [busy, setBusy] = useState(false);
  const chooseImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(label, 'Permission to access your photos is required to choose a logo.');
      return;
    }
    setBusy(true);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1 });
      if (result.canceled) return;
      const asset = result.assets[0];
      if (!asset) return;
      const fileInfo = asset.fileSize == null ? await FileSystem.getInfoAsync(asset.uri) : null;
      const fileSize = asset.fileSize ?? (fileInfo && 'size' in fileInfo ? fileInfo.size ?? null : null);
      onSelect({
        uri: asset.uri,
        name: asset.fileName ?? asset.uri.split('/').pop() ?? 'club-logo',
        mimeType: asset.mimeType ?? null,
        fileSize,
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.container}>
      <AppText variant="labelLarge" color={colors.onSurfaceVariant}>{label}</AppText>
      <View style={styles.row}>
        <LogoPreview uri={value?.uri} />
        <View style={styles.actions}>
          <AppButton label={value ? 'Change logo' : 'Choose logo'} variant="tonal" onPress={chooseImage} loading={busy} />
          {value ? <AppButton label="Remove logo" variant="text" onPress={() => onSelect(null)} /> : null}
        </View>
      </View>
      <InlineErrorText message={error} />
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: spacing.xs }, row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md }, actions: { flex: 1, alignItems: 'flex-start', gap: spacing.xs } });
