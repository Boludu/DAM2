// Molecule: tile of a dashboard (DESIGN.md: card on surface-container). Generic: receives its label.
import { Pressable, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../../theme';
import { Text } from '../atoms/Text';

type Props = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
};

export function DashboardTile({ label, onPress, disabled = false }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.tile, disabled && styles.disabled, pressed && styles.pressed]}
    >
      <Text variant="title-md" style={styles.label}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    minHeight: 120,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceContainer,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { textAlign: 'center' },
  disabled: { opacity: 0.38 },
  pressed: { opacity: 0.8 },
});
