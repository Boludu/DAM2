// S1
import onboarding from '../mocks/onboarding.json';
import { MessageTemplate } from '../components/templates/MessageTemplate';
import { WelcomeEmailContent } from '../components/organisms/WelcomeEmailContent';

type Props = { onOpenLink: () => void; loading?: boolean };

export function WelcomeEmailScreen({ onOpenLink, loading = false }: Props) {
  return (
    <MessageTemplate>
      <WelcomeEmailContent email={onboarding.owner.email} onOpenLink={onOpenLink} loading={loading} />
    </MessageTemplate>
  );
}
