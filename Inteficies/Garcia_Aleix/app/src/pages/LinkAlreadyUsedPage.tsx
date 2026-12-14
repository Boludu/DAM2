// E2
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Button } from '../components/atoms/Button';
import { MessageBlock } from '../components/organisms/MessageBlock';
import { PageLayout } from '../components/templates/PageLayout';
import { api } from '../services/api';

export default function LinkAlreadyUsedPage() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onSendNewLink() {
    setBusy(true);
    await api.requestNewLink();
    router.replace('/story-1/new-link-sent');
  }

  return (
    <PageLayout
      actions={<Button label="Send me a new link" disabled={busy} onPress={onSendNewLink} />}
    >
      <MessageBlock title="This link has already been used" />
    </PageLayout>
  );
}
