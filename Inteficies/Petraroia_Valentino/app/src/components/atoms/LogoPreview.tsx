import { Image, StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '../../theme/tokens';
import { AppText } from './AppText';

type Props = { uri?: string | null; accessibilityLabel?: string };

export function LogoPreview({ uri, accessibilityLabel = 'Club logo preview' }: Props) {
  return (
    <View accessibilityLabel={accessibilityLabel} accessibilityRole="image" style={styles.frame}>
      {uri ? <Image source={{ uri }} resizeMode="cover" style={styles.image} /> : <AppText variant="titleLarge" color={colors.onSurfaceVariant}>＋</AppText>}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: 88,
    height: 88,
    borderRadius: radii.sm,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginTop: spacing.xs,
  },
  image: { width: '100%', height: '100%' },
});
