import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme/tokens';
import { AppText } from './AppText';

type Props = { message?: string; accessibilityLiveRegion?: 'none' | 'polite' | 'assertive' };

export function InlineErrorText({ message, accessibilityLiveRegion = 'polite' }: Props) {
  if (!message) return null;
  return (
    <View accessibilityLiveRegion={accessibilityLiveRegion} accessibilityRole="alert" style={styles.container}>
      <AppText variant="bodySmall" color={colors.error}>{message}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({ container: { marginTop: spacing.xs } });
