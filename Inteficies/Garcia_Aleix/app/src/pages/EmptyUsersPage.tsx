// S2 (Users, empty list). If users exist when the screen is shown (for example after saving and going back), it shows S4.
import { useCallback } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import { Button } from '../components/atoms/Button';
import { Text } from '../components/atoms/Text';
import { TopBar } from '../components/molecules/TopBar';
import { MessageBlock } from '../components/organisms/MessageBlock';
import { PageLayout } from '../components/templates/PageLayout';
import { api } from '../services/api';
import { colors } from '../theme';

export default function EmptyUsersPage() {
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      let active = true;
      api.getUsers().then((users) => {
        if (active && users.length > 0) router.replace('/story-2/users/list');
      });
      return () => {
        active = false;
      };
    }, [router]),
  );

  return (
    <PageLayout
      topBar={<TopBar onBack={() => router.navigate('/story-2/users')} />}
      actions={<Button label="Add your first user" onPress={() => router.push('/story-2/users/new')} />}
    >
      <MessageBlock title="Users">
        <Text variant="body-lg" color={colors.onSurfaceVariant}>
          No users yet
        </Text>
      </MessageBlock>
    </PageLayout>
  );
}
