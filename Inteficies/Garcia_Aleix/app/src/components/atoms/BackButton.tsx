// Atom: back arrow for the top bar. Drawn with Views (no icon library). Touch target 48 px.
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, touchTarget } from '../../theme';

type Props = { onPress: () => void };

export function BackButton({ onPress }: Props) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onPress} style={styles.target}>
      <View style={styles.chevron} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  target: { width: touchTarget, height: touchTarget, alignItems: 'center', justifyContent: 'center' },
  chevron: {
    width: 12,
    height: 12,
    marginLeft: 6,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: colors.onSurface,
    transform: [{ rotate: '45deg' }],
  },
});
