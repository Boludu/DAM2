// E3
import { MessageBlock } from '../components/organisms/MessageBlock';
import { PageLayout } from '../components/templates/PageLayout';

export default function LinkNotValidPage() {
  return (
    <PageLayout>
      <MessageBlock
        title="This link is not valid"
        body="Open the latest email we sent you, or write to support@example.com"
      />
    </PageLayout>
  );
}
