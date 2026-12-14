// S5 (User detail), E6 (the user does not exist).
import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button } from '../components/atoms/Button';
import { Spinner } from '../components/atoms/Spinner';
import { DetailItem } from '../components/molecules/DetailItem';
import { TopBar } from '../components/molecules/TopBar';
import { MessageBlock } from '../components/organisms/MessageBlock';
import { PageLayout } from '../components/templates/PageLayout';
import { api, User } from '../services/api';
import { formatLongDate } from '../utils/formatDate';

type State = { status: 'loading' } | { status: 'found'; user: User } | { status: 'missing' };

export default function UserDetailPage() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [state, setState] = useState<State>({ status: 'loading' });

  useEffect(() => {
    let active = true;
    api
      .getUser(id)
      .then((user) => {
        if (active) setState({ status: 'found', user });
      })
      .catch(() => {
        if (active) setState({ status: 'missing' });
      });
    return () => {
      active = false;
    };
  }, [id]);

  const backToUsers = () => router.navigate('/story-2/users/list');

  let content;
  if (state.status === 'loading') {
    content = <Spinner />;
  } else if (state.status === 'missing') {
    content = <MessageBlock title="This user could not be found" />;
  } else {
    const { user } = state;
    content = (
      <MessageBlock title={`${user.firstName} ${user.lastName}`}>
        <DetailItem label="Email" value={user.email} />
        <DetailItem label="Role" value={user.role} />
        <DetailItem label="Groups" value={user.groups.join(', ')} />
        <DetailItem label="Date added" value={formatLongDate(user.dateAdded)} />
      </MessageBlock>
    );
  }

  return (
    <PageLayout
      topBar={<TopBar onBack={backToUsers} />}
      actions={state.status === 'loading' ? undefined : <Button label="Back to users" onPress={backToUsers} />}
    >
      {content}
    </PageLayout>
  );
}
