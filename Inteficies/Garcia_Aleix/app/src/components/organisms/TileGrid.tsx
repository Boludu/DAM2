// Organism: two-column grid of DashboardTile. Generic: receives its items.
import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme';
import { DashboardTile } from '../molecules/DashboardTile';

type Item = { id: string; label: string; onPress?: () => void; disabled?: boolean };

type Props = { items: Item[] };

export function TileGrid({ items }: Props) {
  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <View key={item.id} style={styles.cell}>
          <DashboardTile label={item.label} onPress={item.onPress} disabled={item.disabled} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  cell: { width: '47%' },
});
