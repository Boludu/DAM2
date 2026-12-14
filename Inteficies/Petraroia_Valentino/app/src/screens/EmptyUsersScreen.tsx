// S2
import { StyleSheet, View } from 'react-native';
import { colors, spacing } from '../theme/tokens';
import { AppButton } from '../components/atoms/AppButton';
import { AppText } from '../components/atoms/AppText';
import { StoryPageTemplate } from '../components/templates/StoryPageTemplate';

type Props = { onBack: () => void; onAddUser: () => void };

export function EmptyUsersScreen({ onBack, onAddUser }: Props) {
  return (
    <StoryPageTemplate title="Users" onBack={onBack}>
      <View style={styles.container}>
        <AppText variant="bodyMedium" color={colors.onSurfaceVariant}>No users yet</AppText>
        <AppButton label="Add your first user" onPress={onAddUser} />
      </View>
    </StoryPageTemplate>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.xl } });
