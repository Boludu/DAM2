// S1
import { StyleSheet, View } from 'react-native';
import { spacing } from '../theme/tokens';
import { AppText } from '../components/atoms/AppText';
import { StoryPageTemplate } from '../components/templates/StoryPageTemplate';
import { DashboardTiles } from '../components/organisms/DashboardTiles';

type Props = { onOpenUsers: () => void };

export function DashboardScreen({ onOpenUsers }: Props) {
  return (
    <StoryPageTemplate>
      <View style={styles.container}>
        <AppText variant="headlineSmall">Your club is ready</AppText>
        <DashboardTiles onUsersPress={onOpenUsers} />
      </View>
    </StoryPageTemplate>
  );
}

const styles = StyleSheet.create({ container: { gap: spacing.lg } });
