// S1
import { useRouter } from 'expo-router';
import { Button } from '../components/atoms/Button';
import { MessageBlock } from '../components/organisms/MessageBlock';
import { PageLayout } from '../components/templates/PageLayout';

export default function WelcomeEmailPage() {
  const router = useRouter();
  return (
    <PageLayout
      actions={<Button label="Log in to Club Manager" onPress={() => router.push('/story-1/checking')} />}
    >
      <MessageBlock
        title="Welcome to Club Manager"
        body="Your club is registered. Log in with the link in this email to set it up."
      />
    </PageLayout>
  );
}
