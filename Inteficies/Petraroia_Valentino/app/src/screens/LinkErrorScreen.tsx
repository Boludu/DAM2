// E1, E2, E3
import { StyleSheet, View } from 'react-native';
import type { LinkErrorKind } from '../types/onboarding';
import { spacing } from '../theme/tokens';
import { AppButton } from '../components/atoms/AppButton';
import { LinkStatusMessage } from '../components/molecules/LinkStatusMessage';
import { MessageTemplate } from '../components/templates/MessageTemplate';

type Props = { kind: LinkErrorKind; onRequestNewLink: () => void; loading?: boolean };

const copy: Record<LinkErrorKind, { title: string; message: string; canRequest: boolean }> = {
  expired: { title: 'This link has expired', message: '', canRequest: true },
  used: { title: 'This link has already been used', message: '', canRequest: true },
  invalid: { title: 'This link is not valid', message: 'Open the latest email we sent you, or write to support@example.com', canRequest: false },
};

export function LinkErrorScreen({ kind, onRequestNewLink, loading = false }: Props) {
  const content = copy[kind];
  return (
    <MessageTemplate>
      <View style={styles.container}>
        <LinkStatusMessage title={content.title} message={content.message} />
        {content.canRequest ? <AppButton label="Send me a new link" onPress={onRequestNewLink} loading={loading} /> : null}
      </View>
    </MessageTemplate>
  );
}

const styles = StyleSheet.create({ container: { gap: spacing.lg } });
