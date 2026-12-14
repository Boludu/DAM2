// S1 (dashboard, S6 of Story 01). Entry of Story 02: "Story 2" in Home opens it directly.
// Guard from Story 01: an owner who opened the link and has not finished the onboarding goes back to that step.
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { Spinner } from '../components/atoms/Spinner';
import { MessageBlock } from '../components/organisms/MessageBlock';
import { TileGrid } from '../components/organisms/TileGrid';
import { CenteredLayout } from '../components/templates/CenteredLayout';
import { PageLayout } from '../components/templates/PageLayout';
import { api } from '../services/api';
import { routeForStep } from '../utils/routes';

export default function DashboardPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    api.getStep().then(({ linkOpened, step }) => {
      if (!active) return;
      if (linkOpened && step !== 'done') router.replace(routeForStep(step));
      else setReady(true);
    });
    return () => {
      active = false;
    };
  }, [router]);

  if (!ready) {
    return (
      <CenteredLayout>
        <Spinner />
      </CenteredLayout>
    );
  }

  return (
    <PageLayout>
      <MessageBlock title="Your club is ready">
        <TileGrid
          items={[
            { id: 'calendar', label: 'Calendar', disabled: true },
            { id: 'users', label: 'Users', onPress: () => router.push('/story-2/users') },
            { id: 'about', label: 'About the club', disabled: true },
            { id: 'other', label: 'Other', disabled: true },
          ]}
        />
      </MessageBlock>
    </PageLayout>
  );
}
