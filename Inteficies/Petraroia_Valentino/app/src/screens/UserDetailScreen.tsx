// S5, E6
import { StyleSheet, View } from 'react-native';
import type { ClubUser } from '../types/users';
import { colors, spacing } from '../theme/tokens';
import { AppButton } from '../components/atoms/AppButton';
import { AppText } from '../components/atoms/AppText';
import { StoryPageTemplate } from '../components/templates/StoryPageTemplate';

type Props = { user: ClubUser | null; onBack: () => void };

function formatDate(value: string) {
  const date = new Date(`${value}T00:00:00`);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function UserDetailScreen({ user, onBack }: Props) {
  return (
    <StoryPageTemplate title={user ? `${user.firstName} ${user.lastName}` : ''} onBack={onBack}>
      {user ? (
        <View style={styles.details}>
          <Detail label="Email" value={user.email} />
          <Detail label="Role" value={user.role} />
          <Detail label="Groups" value={user.groups.join(', ')} />
          <Detail label="Date added" value={formatDate(user.dateAdded)} />
        </View>
      ) : (
        <View style={styles.notFound}>
          <AppText variant="bodyMedium">This user could not be found</AppText>
        </View>
      )}
      <AppButton label="Back to users" variant="tonal" onPress={onBack} />
    </StoryPageTemplate>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <AppText variant="labelLarge">{label}</AppText>
      <AppText variant="bodyMedium" color={colors.onSurfaceVariant}>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({ details: { gap: spacing.md }, row: { gap: spacing.xs, paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.outlineVariant }, notFound: { flex: 1, minHeight: 280, alignItems: 'center', justifyContent: 'center' } });
