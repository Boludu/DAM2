// E1, E2
import { StyleSheet, View } from 'react-native';
import { spacing } from '../theme/tokens';
import { StatusBanner } from '../components/molecules/StatusBanner';
import { MessageTemplate } from '../components/templates/MessageTemplate';

type Props = { maskedEmail: string };

export function NewLinkConfirmationScreen({ maskedEmail }: Props) {
  return (
    <MessageTemplate>
      <View style={styles.container}>
        <StatusBanner tone="success" message={`We have sent a new link to ${maskedEmail}`} />
      </View>
    </MessageTemplate>
  );
}

const styles = StyleSheet.create({ container: { gap: spacing.lg } });
