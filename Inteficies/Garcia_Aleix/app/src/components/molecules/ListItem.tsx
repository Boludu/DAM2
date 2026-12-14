// Molecule: row for a list (DESIGN.md: list item, 56 px). Generic, for later stories.
import { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme';
import { Text } from '../atoms/Text';

type Props = {
  title: string;
  subtitle?: string;
  onPress?: () => void;
  trailing?: ReactNode; // optional content on the right (for example a badge)
};

export function ListItem({ title, subtitle, onPress, trailing }: Props) {
  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
      onPress={onPress}
      disabled={!onPress}
      style={styles.row}
    >
      <View style={styles.texts}>
        <Text variant="body-lg">{title}</Text>
        {subtitle ? (
          <Text variant="body-md" color={colors.onSurfaceVariant}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 56,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  texts: { gap: spacing.xs, flex: 1 },
  trailing: { alignItems: 'flex-end' },
});
