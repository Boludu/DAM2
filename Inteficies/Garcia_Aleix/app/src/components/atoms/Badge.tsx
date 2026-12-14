// Atom: status badge (DESIGN.md: chips and badges). Generic, for later stories.
import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '../../theme';
import { Text } from './Text';

export function Badge({ label }: { label: string }) {
  return (
    <View style={styles.badge}>
      <Text variant="label-md" color={colors.onTertiary}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.tertiary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
});
