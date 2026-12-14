// S4, E6, E7
import type { FieldErrors } from '../types/onboarding';
import { OnboardingTemplate } from '../components/templates/OnboardingTemplate';
import { ProfileForm } from '../components/organisms/ProfileForm';

type Props = {
  firstName: string;
  lastName: string;
  mobilePhone: string;
  errors: FieldErrors;
  onFirstNameChange: (value: string) => void;
  onLastNameChange: (value: string) => void;
  onMobilePhoneChange: (value: string) => void;
  onBack: () => void;
  onSubmit: () => void;
  loading?: boolean;
};

export function ProfileStepScreen(props: Props) {
  return <OnboardingTemplate step={2}><ProfileForm {...props} /></OnboardingTemplate>;
}
