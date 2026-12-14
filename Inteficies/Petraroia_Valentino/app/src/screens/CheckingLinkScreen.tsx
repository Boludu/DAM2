// S2
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { colors, spacing } from '../theme/tokens';
import { AppText } from '../components/atoms/AppText';
import { MessageTemplate } from '../components/templates/MessageTemplate';

export function CheckingLinkScreen() {
  return (
    <MessageTemplate>
      <View accessibilityRole="progressbar" style={styles.container}>
        <ActivityIndicator size="large" color={colors.primary} />
        <AppText variant="titleMedium">Checking your link…</AppText>
      </View>
    </MessageTemplate>
  );
}

const styles = StyleSheet.create({ container: { alignItems: 'center', justifyContent: 'center', gap: spacing.lg, minHeight: 240 } });
