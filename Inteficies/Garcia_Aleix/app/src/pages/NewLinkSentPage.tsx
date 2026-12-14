// E1, E2 (confirmation after "Send me a new link")
import { MessageBlock } from '../components/organisms/MessageBlock';
import { PageLayout } from '../components/templates/PageLayout';
import owner from '../mocks/owner.json';
import { maskEmail } from '../utils/maskEmail';

export default function NewLinkSentPage() {
  return (
    <PageLayout>
      <MessageBlock title={`We have sent a new link to ${maskEmail(owner.email)}`} />
    </PageLayout>
  );
}
