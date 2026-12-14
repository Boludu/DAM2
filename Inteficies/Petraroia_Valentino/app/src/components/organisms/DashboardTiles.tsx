import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '../../theme/tokens';
import { AppText } from '../atoms/AppText';

type Props = { onUsersPress: () => void };

const tiles = [
  { title: 'Calendar', icon: '▦', active: false },
  { title: 'Users', icon: '♙', active: true },
  { title: 'About the club', icon: 'ⓘ', active: false },
  { title: 'Other', icon: '•••', active: false },
] as const;

export function DashboardTiles({ onUsersPress }: Props) {
  return (
    <View style={styles.grid}>
      {tiles.map((tile) => (
        <Pressable
          key={tile.title}
          accessibilityRole="button"
          accessibilityLabel={tile.title}
          accessibilityState={{ disabled: !tile.active }}
          disabled={!tile.active}
          onPress={onUsersPress}
          style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
        >
          <AppText variant="headlineSmall" color={colors.onSurfaceVariant}>{tile.icon}</AppText>
          <AppText variant="labelLarge">{tile.title}</AppText>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  tile: { width: '48%', minHeight: 128, padding: spacing.md, borderWidth: 1, borderColor: colors.outlineVariant, borderRadius: radii.sm, backgroundColor: colors.surface, justifyContent: 'space-between', alignItems: 'center' },
  pressed: { backgroundColor: colors.surfaceContainer },
});
