// Atom: loading indicator.
import { ActivityIndicator } from 'react-native';
import { colors } from '../../theme';

export function Spinner() {
  return <ActivityIndicator size="large" color={colors.primary} accessibilityLabel="Loading" />;
}
