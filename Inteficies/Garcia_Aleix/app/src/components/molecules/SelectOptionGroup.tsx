// Molecule: a row of SelectOption. "radio" keeps one value, "checkbox" toggles many. Generic.
import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme';
import { SelectOption } from '../atoms/SelectOption';

type Option = { value: string; label: string };

type Props = {
  kind: 'radio' | 'checkbox';
  options: Option[];
  selected: string[];
  onChange: (next: string[]) => void;
  disabled?: boolean;
  invalid?: boolean;
};

export function SelectOptionGroup({ kind, options, selected, onChange, disabled = false, invalid = false }: Props) {
  const toggle = (value: string) => {
    if (kind === 'radio') {
      onChange([value]);
      return;
    }
    onChange(selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value]);
  };

  return (
    <View style={styles.row}>
      {options.map((option) => (
        <View key={option.value} style={styles.item}>
          <SelectOption
            kind={kind}
            label={option.label}
            selected={selected.includes(option.value)}
            onPress={() => toggle(option.value)}
            disabled={disabled}
            invalid={invalid}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  item: { flexGrow: 1 },
});
