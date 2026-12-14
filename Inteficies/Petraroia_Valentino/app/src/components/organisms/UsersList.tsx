import { ScrollView, StyleSheet } from 'react-native';
import { spacing } from '../../theme/tokens';
import type { ClubUser } from '../../types/users';
import { UserListItem } from '../molecules/UserListItem';

type Props = { users: ClubUser[]; onSelect: (id: string) => void };

export function UsersList({ users, onSelect }: Props) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {users.map((user) => <UserListItem key={user.id} user={user} onPress={() => onSelect(user.id)} />)}
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { paddingBottom: spacing.md } });
