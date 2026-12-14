// Atom: filter chip (DESIGN.md: chips and filters). Generic, for later stories.
import { Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../../theme';
import { Text } from './Text';

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export function Chip({ label, selected = false, onPress }: Props) {
  const background = selected ? colors.primaryContainer : colors.secondaryContainer;
  const textColor = selected ? colors.onPrimaryContainer : colors.onSecondaryContainer;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.chip, { backgroundColor: background }]}
    >
      <Text variant="label-lg" color={textColor}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 32,
    paddingHorizontal: spacing.sm + spacing.xs,
    borderRadius: radius.sm,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
});
