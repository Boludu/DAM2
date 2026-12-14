// S4
import { StyleSheet, View } from 'react-native';
import type { ClubUser } from '../types/users';
import { AppButton } from '../components/atoms/AppButton';
import { StatusBanner } from '../components/molecules/StatusBanner';
import { StoryPageTemplate } from '../components/templates/StoryPageTemplate';
import { UsersList } from '../components/organisms/UsersList';
import { spacing } from '../theme/tokens';

type Props = { users: ClubUser[]; added: boolean; onBack: () => void; onAddUser: () => void; onSelectUser: (id: string) => void };

export function UsersListScreen({ users, added, onBack, onAddUser, onSelectUser }: Props) {
  return (
    <StoryPageTemplate title="Users" onBack={onBack}>
      {added ? <StatusBanner tone="success" message="User added." /> : null}
      <UsersList users={users} onSelect={onSelectUser} />
      <View style={styles.action}><AppButton label="Add user" onPress={onAddUser} /></View>
    </StoryPageTemplate>
  );
}

const styles = StyleSheet.create({ action: { paddingTop: spacing.md } });
