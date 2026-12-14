// S2, E1, E2, E3
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { Spinner } from '../components/atoms/Spinner';
import { Text } from '../components/atoms/Text';
import { CenteredLayout } from '../components/templates/CenteredLayout';
import { api } from '../services/api';
import { routeForBlockedLink, routeForStep } from '../utils/routes';

export default function CheckingLinkPage() {
  const router = useRouter();

  useEffect(() => {
    let active = true;
    api.openLink().then(({ status, step }) => {
      if (!active) return;
      if (status === 'valid') router.replace(routeForStep(step));
      else router.replace(routeForBlockedLink[status]);
    });
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <CenteredLayout>
      <Spinner />
      <Text variant="body-lg">Checking your link…</Text>
    </CenteredLayout>
  );
}
