// S1b (Users section). "Add your first users" opens S2 if the club has no users, S4 if it has some.
import { useRouter } from 'expo-router';
import { Button } from '../components/atoms/Button';
import { TopBar } from '../components/molecules/TopBar';
import { MessageBlock } from '../components/organisms/MessageBlock';
import { PageLayout } from '../components/templates/PageLayout';
import { api } from '../services/api';

export default function UsersSectionPage() {
  const router = useRouter();

  async function onAddFirstUsers() {
    const users = await api.getUsers();
    router.push(users.length > 0 ? '/story-2/users/list' : '/story-2/users/empty');
  }

  return (
    <PageLayout
      topBar={<TopBar onBack={() => router.navigate('/story-2')} />}
      actions={<Button label="Add your first users" onPress={onAddFirstUsers} />}
    >
      <MessageBlock title="Users" />
    </PageLayout>
  );
}
