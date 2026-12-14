import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme/tokens';
import { AppButton } from '../atoms/AppButton';

type Props = {
  primaryLabel: string;
  onPrimary: () => void;
  secondaryLabel?: string;
  onSecondary?: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export function FormActions({ primaryLabel, onPrimary, secondaryLabel, onSecondary, loading = false, disabled = false }: Props) {
  return (
    <View style={styles.container}>
      {secondaryLabel && onSecondary ? <View style={styles.secondary}><AppButton label={secondaryLabel} variant="text" onPress={onSecondary} /></View> : null}
      <View style={styles.primary}><AppButton label={primaryLabel} onPress={onPrimary} loading={loading} disabled={disabled} /></View>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm }, secondary: { flex: 1 }, primary: { flex: 2 } });
