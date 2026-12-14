// Molecule: read-only pair of label and value. Generic.
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme';
import { Text } from '../atoms/Text';

type Props = { label: string; value: string };

export function DetailItem({ label, value }: Props) {
  return (
    <View style={styles.item}>
      <Text variant="body-sm" color={colors.onSurfaceVariant}>
        {label}
      </Text>
      <Text variant="body-lg">{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: { gap: spacing.xs, marginBottom: spacing.md },
});
