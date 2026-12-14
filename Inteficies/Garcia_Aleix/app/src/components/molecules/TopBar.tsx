// Molecule: top bar with the back arrow at the top left (DESIGN.md: top app bar, 64 px). Generic.
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme';
import { BackButton } from '../atoms/BackButton';

type Props = { onBack: () => void };

export function TopBar({ onBack }: Props) {
  return (
    <View style={styles.bar}>
      <BackButton onPress={onBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    height: 64,
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.surface,
  },
});
