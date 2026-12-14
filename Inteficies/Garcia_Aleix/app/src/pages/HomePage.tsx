// Home (no story ID): launcher with one button per story.
import { useRouter } from 'expo-router';
import { Button } from '../components/atoms/Button';
import { MessageBlock } from '../components/organisms/MessageBlock';
import { PageLayout } from '../components/templates/PageLayout';

export default function HomePage() {
  const router = useRouter();
  return (
    <PageLayout>
      <MessageBlock title="Athletics Club App" body="Choose a story to try.">
        <Button label="Story 1" onPress={() => router.push('/story-1')} />
        <Button label="Story 2" variant="tonal" onPress={() => router.push('/story-2')} />
      </MessageBlock>
    </PageLayout>
  );
}
