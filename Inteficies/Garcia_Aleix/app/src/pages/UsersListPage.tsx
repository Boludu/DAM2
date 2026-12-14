// S4 (Users, with users). Shows "User added." when it comes from a saved user (param added=1).
import { useCallback, useState } from 'react';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import { Badge } from '../components/atoms/Badge';
import { Button } from '../components/atoms/Button';
import { Banner } from '../components/molecules/Banner';
import { TopBar } from '../components/molecules/TopBar';
import { ItemList } from '../components/organisms/ItemList';
import { MessageBlock } from '../components/organisms/MessageBlock';
import { PageLayout } from '../components/templates/PageLayout';
import { api, User } from '../services/api';

export default function UsersListPage() {
  const router = useRouter();
  const { added } = useLocalSearchParams<{ added?: string }>();
  const [users, setUsers] = useState<User[]>([]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      api.getUsers().then((list) => {
        if (active) setUsers(list);
      });
      return () => {
        active = false;
      };
    }, []),
  );

  return (
    <PageLayout
      topBar={<TopBar onBack={() => router.navigate('/story-2/users')} />}
      actions={<Button label="Add user" onPress={() => router.push('/story-2/users/new')} />}
    >
      {added === '1' ? <Banner variant="info" message="User added." /> : null}
      <MessageBlock title="Users">
        <ItemList
          items={users.map((user) => ({
            id: user.id,
            title: `${user.firstName} ${user.lastName}`,
            subtitle: user.email,
            trailing: <Badge label={user.role} />,
            onPress: () => router.push(`/story-2/users/${user.id}`),
          }))}
        />
      </MessageBlock>
    </PageLayout>
  );
}
