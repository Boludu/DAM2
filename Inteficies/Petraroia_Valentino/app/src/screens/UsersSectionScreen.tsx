// S1b
import { StyleSheet, View } from 'react-native';
import { spacing } from '../theme/tokens';
import { AppButton } from '../components/atoms/AppButton';
import { StoryPageTemplate } from '../components/templates/StoryPageTemplate';

type Props = { onBack: () => void; onAddUsers: () => void; loading?: boolean };

export function UsersSectionScreen({ onBack, onAddUsers, loading = false }: Props) {
  return (
    <StoryPageTemplate title="Users" onBack={onBack}>
      <View style={styles.container}>
        <AppButton label="Add your first users" onPress={onAddUsers} loading={loading} />
      </View>
    </StoryPageTemplate>
  );
}

const styles = StyleSheet.create({ container: { paddingTop: spacing.sm } });
