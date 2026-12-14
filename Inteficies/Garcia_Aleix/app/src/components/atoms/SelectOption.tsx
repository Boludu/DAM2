// Atom: selectable box with a radio or checkbox indicator. Generic: no story text, receives its label.
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radius, spacing, touchTarget } from '../../theme';
import { Text } from './Text';

type Props = {
  kind: 'radio' | 'checkbox';
  label: string;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
  invalid?: boolean;
};

export function SelectOption({ kind, label, selected, onPress, disabled = false, invalid = false }: Props) {
  return (
    <Pressable
      accessibilityRole={kind}
      accessibilityLabel={label}
      accessibilityState={{ checked: selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[styles.box, selected && styles.selected, invalid && styles.invalid, disabled && styles.disabled]}
    >
      <View
        style={[
          styles.indicator,
          kind === 'radio' ? styles.radio : styles.checkbox,
          selected && (kind === 'checkbox' ? styles.checkboxOn : styles.radioOn),
        ]}
      >
        {selected && kind === 'radio' ? <View style={styles.dot} /> : null}
        {selected && kind === 'checkbox' ? (
          <Text variant="label-md" color={colors.onPrimary}>
            ✓
          </Text>
        ) : null}
      </View>
      <Text variant="body-lg">{label}</Text>
    </Pressable>
  );
}

const INDICATOR = 20;

const styles = StyleSheet.create({
  box: {
    minHeight: touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: colors.surface,
  },
  selected: { borderColor: colors.primary },
  invalid: { borderColor: colors.error, borderWidth: 2 },
  disabled: { opacity: 0.38 },
  indicator: {
    width: INDICATOR,
    height: INDICATOR,
    borderWidth: 2,
    borderColor: colors.onSurfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radio: { borderRadius: radius.full },
  checkbox: { borderRadius: radius.xs },
  radioOn: { borderColor: colors.primary },
  checkboxOn: { borderColor: colors.primary, backgroundColor: colors.primary },
  dot: { width: 10, height: 10, borderRadius: radius.full, backgroundColor: colors.primary },
});
