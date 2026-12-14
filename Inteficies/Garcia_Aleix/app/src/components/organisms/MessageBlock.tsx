// Organism: a title, an optional text and optional actions. Used by messages and the welcome screen.
import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme';
import { Text } from '../atoms/Text';

type Props = {
  title: string;
  body?: string;
  children?: ReactNode;
};

export function MessageBlock({ title, body, children }: Props) {
  return (
    <View style={styles.block}>
      <Text variant="headline-sm" accessibilityRole="header">
        {title}
      </Text>
      {body ? <Text variant="body-lg">{body}</Text> : null}
      {children ? <View style={styles.actions}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  block: { gap: spacing.md },
  actions: { marginTop: spacing.sm },
});
