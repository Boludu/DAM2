// Organism: a step of a multi-step form: optional banner, step label, title and the fields.
import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../../theme';
import { Text } from '../atoms/Text';

type Props = {
  stepLabel?: string;
  title: string;
  banner?: ReactNode;
  children: ReactNode;
};

export function OnboardingStepForm({ stepLabel, title, banner, children }: Props) {
  return (
    <View style={styles.form}>
      {banner}
      {stepLabel ? (
        <Text variant="body-sm" color={colors.onSurfaceVariant}>
          {stepLabel}
        </Text>
      ) : null}
      <Text variant="headline-sm" accessibilityRole="header">
        {title}
      </Text>
      <View style={styles.fields}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.xs },
  fields: { marginTop: spacing.lg },
});
