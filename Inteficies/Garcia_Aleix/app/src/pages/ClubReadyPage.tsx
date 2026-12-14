// S6
import { useRouter } from 'expo-router';
import { Button } from '../components/atoms/Button';
import { MessageBlock } from '../components/organisms/MessageBlock';
import { PageLayout } from '../components/templates/PageLayout';

export default function ClubReadyPage() {
  const router = useRouter();
  return (
    <PageLayout actions={<Button label="Add your first users" onPress={() => router.replace('/story-2')} />}>
      <MessageBlock title="Your club is ready" />
    </PageLayout>
  );
}
