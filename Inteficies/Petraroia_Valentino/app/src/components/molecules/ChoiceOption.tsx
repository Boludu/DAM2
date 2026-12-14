import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radii, spacing } from '../../theme/tokens';
import { AppText } from '../atoms/AppText';

type Props = {
  label: string;
  selected: boolean;
  disabled?: boolean;
  selectionMode: 'radio' | 'checkbox';
  onPress: () => void;
};

export function ChoiceOption({ label, selected, disabled = false, selectionMode, onPress }: Props) {
  const mark = selectionMode === 'radio' ? styles.radioMark : styles.checkboxMark;
  return (
    <Pressable
      accessibilityRole={selectionMode}
      accessibilityLabel={label}
      accessibilityState={{ checked: selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.option, selected && styles.selected, disabled && styles.disabled, pressed && !disabled && styles.pressed]}
    >
      <View style={[styles.indicator, mark, selected && styles.indicatorSelected]}>
        {selected ? <View style={[styles.dot, selectionMode === 'checkbox' && styles.check]} /> : null}
      </View>
      <AppText variant="bodyMedium">{label}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, borderWidth: 1, borderColor: colors.outline, borderRadius: radii.sm, backgroundColor: colors.surface },
  selected: { borderColor: colors.primary, backgroundColor: colors.primaryContainer },
  disabled: { opacity: 0.5 },
  pressed: { opacity: 0.8 },
  indicator: { width: 20, height: 20, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: colors.outline, backgroundColor: colors.surface },
  radioMark: { borderRadius: radii.full },
  checkboxMark: { borderRadius: radii.xs },
  indicatorSelected: { borderColor: colors.primary },
  dot: { width: 10, height: 10, borderRadius: radii.full, backgroundColor: colors.primary },
  check: { width: 10, height: 6, borderRadius: 0, borderLeftWidth: 2, borderBottomWidth: 2, borderColor: colors.primary, backgroundColor: 'transparent', transform: [{ rotate: '-45deg' }], marginTop: -2 },
});
