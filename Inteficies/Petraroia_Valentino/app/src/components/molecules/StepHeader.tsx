import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme/tokens';
import { AppText } from '../atoms/AppText';

type Props = { title: string; description?: string };

export function StepHeader({ title, description }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.titleGroup}>
        <AppText variant="headlineSmall">{title}</AppText>
        {description ? <AppText variant="bodyMedium" color={colors.onSurfaceVariant}>{description}</AppText> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ container: { gap: spacing.lg }, titleGroup: { gap: spacing.sm } });
