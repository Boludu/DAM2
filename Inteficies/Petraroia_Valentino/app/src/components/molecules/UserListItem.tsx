import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '../../theme/tokens';
import type { ClubUser } from '../../types/users';
import { AppText } from '../atoms/AppText';

 type Props = { user: ClubUser; onPress: () => void };

export function UserListItem({ user, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${user.firstName} ${user.lastName}, ${user.role}, ${user.email}`}
      onPress={onPress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
    >
      <View style={styles.copy}>
        <View style={styles.titleRow}>
          <AppText variant="titleMedium" numberOfLines={1} style={styles.name}>{user.firstName} {user.lastName}</AppText>
          <View style={styles.roleBadge}><AppText variant="labelMedium" color={colors.onSecondaryContainer}>{user.role}</AppText></View>
        </View>
        <AppText variant="bodySmall" color={colors.onSurfaceVariant} numberOfLines={1}>{user.email}</AppText>
      </View>
      <AppText variant="titleLarge" color={colors.onSurfaceVariant}>›</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant },
  copy: { flex: 1, gap: spacing.xs },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  name: { flexShrink: 1 },
  roleBadge: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs, borderRadius: radii.full, backgroundColor: colors.secondaryContainer },
  pressed: { backgroundColor: colors.surfaceContainer },
});
